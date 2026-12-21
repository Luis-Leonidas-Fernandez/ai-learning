#!/usr/bin/env python3
"""Regenera y valida Programa_IA_temas_v1.3.csv a partir de v1.2 e itinerario."""

from __future__ import annotations

import csv
import heapq
import os
import sys
import tempfile
from collections import Counter, defaultdict, deque
from pathlib import Path

ACTIVE_STAGES = {
    "E0", "E1", "E2", "E3",
    "E4-RLB", "E4-CVM", "E4-GEN", "E4-LLM", "E4-SYS",
    "E5",
}


def read_csv(path: Path) -> tuple[list[str], list[dict[str, str]]]:
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        if not reader.fieldnames:
            raise ValueError(f"CSV sin encabezados: {path}")
        return list(reader.fieldnames), list(reader)


def split_ids(raw: str) -> list[str]:
    return [item.strip() for item in raw.split("|") if item.strip()]


def build_and_validate(itin_dir: Path) -> tuple[list[str], list[dict[str, str]], dict[str, int]]:
    prog_dir = itin_dir.parent
    v12_path = prog_dir / "Programa_IA_temas_v1.2.csv"
    mods_path = itin_dir / "etapas_y_modulos.csv"
    seq_path = itin_dir / "secuencia_temas.csv"

    v12_fields, prog = read_csv(v12_path)
    _, mods = read_csv(mods_path)
    _, seq = read_csv(seq_path)

    errors: list[str] = []
    if len(v12_fields) != 16:
        errors.append(f"v1.2 columnas={len(v12_fields)} (esperado 16)")

    # Validar modulos y orden_modulo 1..N
    mod_by_id: dict[str, dict[str, str]] = {}
    ord_mod_map: dict[str, int] = {}
    for m in mods:
        mid = m["modulo_id"]
        if mid in mod_by_id:
            errors.append(f"modulo_id duplicado: {mid}")
        mod_by_id[mid] = m
        try:
            ord_mod_map[mid] = int(m["orden_modulo"])
        except ValueError:
            errors.append(f"orden_modulo inválido en {mid}: {m['orden_modulo']!r}")
    if sorted(ord_mod_map.values()) != list(range(1, len(mods) + 1)):
        errors.append("orden_modulo no es contiguo 1..N")

    # Validar unicidad y correspondencia v1.2 <-> secuencia_temas
    prog_by_id = {r["tema_id"]: r for r in prog}
    seq_ids = [r["tema_id"] for r in seq]
    if len(seq_ids) != len(set(seq_ids)):
        dups = [k for k, v in Counter(seq_ids).items() if v > 1]
        errors.append(f"tema_id duplicado en secuencia_temas.csv: {dups}")
    if set(seq_ids) != set(prog_by_id.keys()):
        errors.append(
            f"Desajuste de IDs v1.2 vs secuencia_temas: "
            f"faltan={len(set(prog_by_id) - set(seq_ids))}, sobran={len(set(seq_ids) - set(prog_by_id))}"
        )
    if errors:
        raise ValueError("\n".join(errors))

    seq_by_id = {r["tema_id"]: r for r in seq}
    eval_map = {t: r for t, r in seq_by_id.items() if r["tipo"] == "tema"}

    # Validar coherencia modulo/etapa/orden_en_modulo
    by_mod: dict[str, list[int]] = defaultdict(list)
    for t, r in eval_map.items():
        m = mod_by_id.get(r["modulo_id"])
        if not m:
            errors.append(f"modulo_id inválido {r['modulo_id']} en {t}")
            continue
        if prog_by_id[t]["materia_id"] != m["materia_id"]:
            errors.append(f"materia_id inconsistente en {t}")
        if r["etapa_id"] != m["etapa_id"]:
            errors.append(f"etapa_id inconsistente en {t}")
        try:
            by_mod[r["modulo_id"]].append(int(r["orden_en_modulo"]))
        except ValueError:
            errors.append(f"orden_en_modulo inválido en {t}")

    for mid, ords in by_mod.items():
        if sorted(ords) != list(range(1, len(ords) + 1)):
            errors.append(f"orden_en_modulo no contiguo en {mid}")

    # Validar DAG global de temas y dependencias obligatorias/recomendadas
    all_adj: dict[str, list[str]] = defaultdict(list)
    all_indeg = {t: 0 for t in eval_map}
    hard_cnt = 0
    soft_cnt = 0
    bad_active_deps: list[tuple[str, str]] = []
    for t, r in eval_map.items():
        hard = split_ids(r["prerreq_obligatorios_ids"])
        soft = split_ids(r["prerreq_recomendados_ids"])
        if set(hard) & set(soft):
            errors.append(f"Solapamiento obligatorio/recomendado en {t}")
        if len(hard) != len(set(hard)) or len(soft) != len(set(soft)):
            errors.append(f"Referencia duplicada en {t}")
        for p in hard:
            if p not in eval_map or p == t:
                errors.append(f"Prerrequisito obligatorio inválido {p} en {t}")
                continue
            hard_cnt += 1
            all_adj[p].append(t)
            all_indeg[t] += 1
            if eval_map[p]["modulo_id"] == r["modulo_id"]:
                if int(eval_map[p]["orden_en_modulo"]) >= int(r["orden_en_modulo"]):
                    errors.append(f"Violación intra-módulo: {p} -> {t}")
            if r["etapa_id"] in ACTIVE_STAGES and eval_map[p]["etapa_id"] not in ACTIVE_STAGES:
                bad_active_deps.append((t, p))
        for p in soft:
            if p not in eval_map or p == t:
                errors.append(f"Prerrequisito recomendado inválido {p} en {t}")
                continue
            soft_cnt += 1

    if bad_active_deps:
        errors.append(f"Ruta activa depende de ON_DEMAND/DEFERRED: {bad_active_deps}")

    q = deque(sorted(t for t in eval_map if all_indeg[t] == 0))
    visited = 0
    while q:
        cur = q.popleft()
        visited += 1
        for nxt in sorted(all_adj[cur]):
            all_indeg[nxt] -= 1
            if all_indeg[nxt] == 0:
                q.append(nxt)
    if visited != len(eval_map):
        errors.append(f"Ciclo detectado en temas ({visited}/{len(eval_map)})")

    # Validar DAG macro de módulos
    m_adj: dict[str, list[str]] = defaultdict(list)
    m_indeg = {mid: 0 for mid in mod_by_id}
    for mid, m in mod_by_id.items():
        for p in split_ids(m["prerreq_modulos_obligatorios"]):
            if p not in mod_by_id or p == mid:
                errors.append(f"Prerrequisito de módulo inválido {p} en {mid}")
                continue
            m_adj[p].append(mid)
            m_indeg[mid] += 1
            if ord_mod_map[p] >= ord_mod_map[mid]:
                errors.append(f"Violación orden_modulo: {p} -> {mid}")
    mq = deque(sorted(mid for mid in mod_by_id if m_indeg[mid] == 0))
    m_vis = 0
    while mq:
        cur = mq.popleft()
        m_vis += 1
        for nxt in sorted(m_adj[cur]):
            m_indeg[nxt] -= 1
            if m_indeg[nxt] == 0:
                mq.append(nxt)
    if m_vis != len(mod_by_id):
        errors.append(f"Ciclo detectado en módulos ({m_vis}/{len(mod_by_id)})")

    if errors:
        raise ValueError("\n".join(errors))

    # Calcular orden_global (1..N activos) con Kahn + min-heap de prioridad pedagógica
    active_ids = [t for t, r in eval_map.items() if r["etapa_id"] in ACTIVE_STAGES]
    act_set = set(active_ids)
    act_adj: dict[str, list[str]] = defaultdict(list)
    act_indeg = {t: 0 for t in active_ids}
    for t in active_ids:
        for p in split_ids(eval_map[t]["prerreq_obligatorios_ids"]):
            if p in act_set:
                act_adj[p].append(t)
                act_indeg[t] += 1

    def prio_key(tid: str) -> tuple[int, int, str]:
        r = eval_map[tid]
        return (ord_mod_map[r["modulo_id"]], int(r["orden_en_modulo"]), tid)

    heap = [(prio_key(t), t) for t in active_ids if act_indeg[t] == 0]
    heapq.heapify(heap)
    topo_global: list[str] = []
    while heap:
        _, cur = heapq.heappop(heap)
        topo_global.append(cur)
        for nxt in act_adj[cur]:
            act_indeg[nxt] -= 1
            if act_indeg[nxt] == 0:
                heapq.heappush(heap, (prio_key(nxt), nxt))

    if len(topo_global) != len(active_ids):
        raise ValueError("Ciclo detectado en subgrafo activo E0-E5")
    orden_global_map = {t: i + 1 for i, t in enumerate(topo_global)}

    # Construir salida v1.3 conservando las 16 columnas y orden original de v1.2
    v13_fields = v12_fields + ["etapa_id", "modulo_id", "orden_modulo", "orden_tema", "orden_global"]
    v13_rows: list[dict[str, str]] = []
    for pr in prog:
        tid = pr["tema_id"]
        sr = seq_by_id[tid]
        out = dict(pr)
        if pr["tipo"] == "agrupador":
            out["etapa_id"] = "no_aplica"
            out["modulo_id"] = "no_aplica"
            out["orden_modulo"] = ""
            out["orden_tema"] = ""
            out["orden_global"] = ""
        else:
            out["etapa_id"] = sr["etapa_id"]
            out["modulo_id"] = sr["modulo_id"]
            out["orden_modulo"] = str(ord_mod_map[sr["modulo_id"]])
            out["orden_tema"] = sr["orden_en_modulo"]
            out["orden_global"] = str(orden_global_map[tid]) if tid in orden_global_map else ""
        v13_rows.append(out)

    # Validar orden_global final y ausencia de drift
    for t in active_ids:
        for p in split_ids(eval_map[t]["prerreq_obligatorios_ids"]):
            if orden_global_map[p] >= orden_global_map[t]:
                raise ValueError(f"Violación orden_global: {p} -> {t}")

    stats = {
        "areas": len({r["area_id"] for r in v13_rows}),
        "materias": len({r["materia_id"] for r in v13_rows}),
        "modulos": len(mods),
        "evaluables": sum(1 for r in v13_rows if r["tipo"] == "tema"),
        "agrupadores": sum(1 for r in v13_rows if r["tipo"] == "agrupador"),
        "registros": len(v13_rows),
        "columnas": len(v13_fields),
        "jerarquias": sum(1 for r in v13_rows if r["padre_id"].strip()),
        "activos": len(active_ids),
        "obligatorias": hard_cnt,
        "recomendadas": soft_cnt,
    }
    return v13_fields, v13_rows, stats


def main() -> int:
    itin_dir = Path(__file__).resolve().parent
    out_path = itin_dir.parent / "Programa_IA_temas_v1.3.csv"
    try:
        fields, rows, stats = build_and_validate(itin_dir)
    except Exception as exc:
        print(f"ERROR: validación fallida; no se sobrescribió {out_path.name}:\n{exc}", file=sys.stderr)
        return 1

    # Escritura atómica en el mismo directorio para evitar corrupción parcial
    fd, tmp_name = tempfile.mkstemp(prefix=".v13_tmp_", suffix=".csv", dir=out_path.parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fieldnames=fields)
            writer.writeheader()
            writer.writerows(rows)
        os.replace(tmp_name, out_path)
    except Exception:
        if os.path.exists(tmp_name):
            os.unlink(tmp_name)
        raise

    print(
        f"OK | {out_path.name} | areas={stats['areas']} mats={stats['materias']} "
        f"mods={stats['modulos']} eval={stats['evaluables']} agr={stats['agrupadores']} "
        f"rows={stats['registros']} cols={stats['columnas']} kids={stats['jerarquias']} "
        f"active={stats['activos']} hard={stats['obligatorias']} soft={stats['recomendadas']} cycles=0"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
