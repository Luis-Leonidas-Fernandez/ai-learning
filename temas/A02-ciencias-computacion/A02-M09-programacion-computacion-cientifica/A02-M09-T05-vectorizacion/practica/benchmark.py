"""Benchmark reproducible y portable para A02-M09-T05 (Vectorización).

Mide tiempos reales de bucles Python frente a operaciones vectorizadas de NumPy
(ReLU elemento a elemento y producto escalar), consumo aproximado de memoria y
efecto de contigüidad C vs Fortran en sumas por fila.

Usa exclusivamente la biblioteca estándar para detectar hardware y sistema
operativo en macOS, Linux y Windows. Cuando un dato no puede determinarse se
registra como null (None), nunca con un valor ficticio.

Por defecto escribe en un directorio temporal nuevo para no sobrescribir los
resultados históricos de W4.4 ni los gráficos publicados del tema. Usa
`--output-dir` para elegir una carpeta explícita.
"""

from __future__ import annotations

import argparse
import ctypes
import datetime as dt
import json
import math
import pathlib
import platform
import shutil
import statistics
import subprocess
import sys
import tempfile
import time
from typing import Any, Callable, Dict, List, Optional

import numpy as np

TEMA_DIR = pathlib.Path(__file__).resolve().parents[1]
if str(TEMA_DIR) not in sys.path:
    sys.path.insert(0, str(TEMA_DIR))

from practica.vectorizacion import (  # noqa: E402
    dot_loop,
    dot_vectorized,
    relu_loop,
    relu_vectorized,
)

SEED = 42
SIZES = [100, 1_000, 10_000, 100_000, 500_000]
WARMUP_RUNS = 3
MEASURED_RUNS = 11


def _sysctl_value(key: str) -> Optional[str]:
    """Consulta sysctl en macOS usando ruta resuelta por PATH o /usr/sbin."""
    sysctl_bin = shutil.which("sysctl") or "/usr/sbin/sysctl"
    if not pathlib.Path(sysctl_bin).exists():
        return None
    try:
        out = subprocess.check_output(
            [sysctl_bin, "-n", key],
            stderr=subprocess.DEVNULL,
            text=True,
        ).strip()
        return out or None
    except Exception:
        return None


def _cpu_model() -> Optional[str]:
    """Detecta modelo de CPU en macOS, Linux o Windows usando solo stdlib."""
    system = platform.system()
    if system == "Darwin":
        brand = _sysctl_value("machdep.cpu.brand_string")
        if brand:
            return brand
    elif system == "Linux":
        try:
            cpuinfo = pathlib.Path("/proc/cpuinfo").read_text(encoding="utf-8")
            for line in cpuinfo.splitlines():
                if line.startswith(("model name", "Hardware", "Processor")):
                    parts = line.split(":", 1)
                    if len(parts) == 2 and parts[1].strip():
                        return parts[1].strip()
        except Exception:
            pass
    proc = platform.processor().strip()
    return proc or None


def _ram_gb() -> Optional[float]:
    """Detecta memoria RAM total (GiB) en macOS, Linux o Windows usando stdlib."""
    system = platform.system()
    if system == "Darwin":
        raw = _sysctl_value("hw.memsize")
        if raw and raw.isdigit():
            return round(int(raw) / (1024 ** 3), 1)
        return None
    if system == "Linux":
        try:
            meminfo = pathlib.Path("/proc/meminfo").read_text(encoding="utf-8")
            for line in meminfo.splitlines():
                if line.startswith("MemTotal:"):
                    parts = line.split()
                    if len(parts) >= 2 and parts[1].isdigit():
                        return round(int(parts[1]) / (1024 ** 2), 1)
        except Exception:
            pass
        return None
    if system == "Windows":
        try:
            class _MemoryStatusEx(ctypes.Structure):
                _fields_ = [
                    ("dwLength", ctypes.c_ulong),
                    ("dwMemoryLoad", ctypes.c_ulong),
                    ("ullTotalPhys", ctypes.c_ulonglong),
                    ("ullAvailPhys", ctypes.c_ulonglong),
                    ("ullTotalPageFile", ctypes.c_ulonglong),
                    ("ullAvailPageFile", ctypes.c_ulonglong),
                    ("ullTotalVirtual", ctypes.c_ulonglong),
                    ("ullAvailVirtual", ctypes.c_ulonglong),
                    ("ullAvailExtendedVirtual", ctypes.c_ulonglong),
                ]

            stat = _MemoryStatusEx()
            stat.dwLength = ctypes.sizeof(_MemoryStatusEx)
            if ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(stat)):
                return round(stat.ullTotalPhys / (1024 ** 3), 1)
        except Exception:
            pass
        return None
    return None


def _os_description() -> Optional[str]:
    system = platform.system()
    if not system:
        return None
    if system == "Darwin":
        version = platform.mac_ver()[0] or platform.release()
    else:
        version = platform.release()
    return f"{system} {version}".strip()


def _measure_ms(
    fn: Callable[[], Any],
    warmup: int = WARMUP_RUNS,
    runs: int = MEASURED_RUNS,
) -> Dict[str, float]:
    for _ in range(warmup):
        fn()
    samples_ms: List[float] = []
    for _ in range(runs):
        t0 = time.perf_counter()
        fn()
        t1 = time.perf_counter()
        samples_ms.append((t1 - t0) * 1000.0)
    return {
        "median_ms": round(statistics.median(samples_ms), 5),
        "min_ms": round(min(samples_ms), 5),
        "max_ms": round(max(samples_ms), 5),
        "stdev_ms": round(
            statistics.stdev(samples_ms) if len(samples_ms) > 1 else 0.0, 5
        ),
    }


def _estimate_memory(n: int) -> Dict[str, Any]:
    """Compara tamaño aproximado de una lista Python de floats vs ndarray float64."""
    arr = np.zeros(n, dtype=np.float64)
    py_list = [float(i) for i in range(n)]
    list_container_bytes = sys.getsizeof(py_list)
    unique_float_bytes = sum(sys.getsizeof(item) for item in py_list)
    return {
        "n": n,
        "ndarray_nbytes": int(arr.nbytes),
        "ndarray_total_bytes": int(sys.getsizeof(arr)),
        "list_container_bytes": int(list_container_bytes),
        "list_plus_floats_bytes": int(list_container_bytes + unique_float_bytes),
        "ratio_list_over_ndarray": round(
            (list_container_bytes + unique_float_bytes) / sys.getsizeof(arr), 2
        ),
    }


def _render_svg_chart(data: Dict[str, Any], out_path: pathlib.Path) -> None:
    """Genera un gráfico SVG limpio en escala log-log desde mediciones reales."""
    width, height = 760, 330
    margin = {"top": 48, "right": 32, "bottom": 58, "left": 74}
    inner_w = width - margin["left"] - margin["right"]
    inner_h = height - margin["top"] - margin["bottom"]

    sizes = [row["n"] for row in data["relu"]]
    all_times = [
        v
        for op in ("relu", "dot")
        for row in data[op]
        for v in (row["loop"]["median_ms"], row["vectorized"]["median_ms"])
        if v > 0
    ]
    log_x_min, log_x_max = math.log10(min(sizes)), math.log10(max(sizes))
    y_floor = math.floor(math.log10(min(all_times)))
    y_ceil = math.ceil(math.log10(max(all_times)))
    if y_ceil == y_floor:
        y_ceil += 1

    def sx(n: int) -> float:
        return margin["left"] + (
            (math.log10(n) - log_x_min) / (log_x_max - log_x_min)
        ) * inner_w

    def sy(ms: float) -> float:
        return (
            margin["top"]
            + inner_h
            - ((math.log10(max(ms, 10 ** y_floor)) - y_floor) / (y_ceil - y_floor))
            * inner_h
        )

    def polyline(points: List[tuple]) -> str:
        return " ".join(f"{x:.1f},{y:.1f}" for x, y in points)

    series = [
        (
            "relu",
            "loop",
            "ReLU — bucle Python",
            "#dc2626",
            "6 3",
            [(sx(r["n"]), sy(r["loop"]["median_ms"])) for r in data["relu"]],
        ),
        (
            "dot",
            "loop",
            "Producto escalar — bucle Python",
            "#d97706",
            "6 3",
            [(sx(r["n"]), sy(r["loop"]["median_ms"])) for r in data["dot"]],
        ),
        (
            "relu",
            "vectorized",
            "ReLU — NumPy vectorizado",
            "#059669",
            "",
            [(sx(r["n"]), sy(r["vectorized"]["median_ms"])) for r in data["relu"]],
        ),
        (
            "dot",
            "vectorized",
            "Producto escalar — np.dot",
            "#0284c7",
            "",
            [(sx(r["n"]), sy(r["vectorized"]["median_ms"])) for r in data["dot"]],
        ),
    ]

    cpu_label = data["environment"]["cpu"] or "CPU no disponible"
    lines: List[str] = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {height}" role="img" aria-labelledby="bench-title bench-desc">',
        '  <title id="bench-title">Tiempo mediano de ejecución: bucle Python vs NumPy (escala log-log)</title>',
        f'  <desc id="bench-desc">Mediciones reales en {cpu_label} con Python {data["environment"]["python"]} y NumPy {data["environment"]["numpy"]}.</desc>',
        '  <rect x="0.5" y="0.5" width="759" height="329" rx="10" fill="#fafafa" stroke="#e4e4e7"/>',
        f'  <text x="{margin["left"]}" y="26" font-family="Inter, system-ui, sans-serif" font-size="13.5" font-weight="600" fill="#09090b">Tiempo mediano (ms) por tamaño de entrada n — escala log-log</text>',
    ]

    for exp in range(y_floor, y_ceil + 1):
        val = 10 ** exp
        yy = sy(val)
        label = f"{val:g}"
        lines.append(
            f'  <line x1="{margin["left"]}" y1="{yy:.1f}" x2="{width - margin["right"]}" y2="{yy:.1f}" stroke="#e4e4e7" stroke-width="1"/>'
        )
        lines.append(
            f'  <text x="{margin["left"] - 10}" y="{yy + 4:.1f}" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="10.5" fill="#52525b">{label}</text>'
        )

    for n in sizes:
        xx = sx(n)
        label = f"{n:,}".replace(",", " ")
        lines.append(
            f'  <line x1="{xx:.1f}" y1="{margin["top"]}" x2="{xx:.1f}" y2="{margin["top"] + inner_h}" stroke="#e4e4e7" stroke-width="1" stroke-dasharray="2 3"/>'
        )
        lines.append(
            f'  <text x="{xx:.1f}" y="{margin["top"] + inner_h + 18}" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="10.5" fill="#52525b">{label}</text>'
        )

    lines.append(
        f'  <line x1="{margin["left"]}" y1="{margin["top"]}" x2="{margin["left"]}" y2="{margin["top"] + inner_h}" stroke="#a1a1aa" stroke-width="1.2"/>'
    )
    lines.append(
        f'  <line x1="{margin["left"]}" y1="{margin["top"] + inner_h}" x2="{width - margin["right"]}" y2="{margin["top"] + inner_h}" stroke="#a1a1aa" stroke-width="1.2"/>'
    )
    lines.append(
        f'  <text x="{margin["left"] + inner_w / 2:.1f}" y="{height - 14}" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" fill="#52525b">Tamaño del vector n (elementos float64)</text>'
    )
    lines.append(
        f'  <text transform="rotate(-90 22 {margin["top"] + inner_h / 2:.1f})" x="22" y="{margin["top"] + inner_h / 2:.1f}" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" fill="#52525b">Tiempo mediano (ms)</text>'
    )

    for _op, _kind, _label, color, dash, pts in series:
        dash_attr = f' stroke-dasharray="{dash}"' if dash else ""
        lines.append(
            f'  <polyline fill="none" stroke="{color}" stroke-width="2.2"{dash_attr} points="{polyline(pts)}"/>'
        )
        for px, py in pts:
            lines.append(
                f'  <circle cx="{px:.1f}" cy="{py:.1f}" r="3.2" fill="{color}"/>'
            )

    lx, ly = margin["left"] + 8, margin["top"] + 10
    lines.append(
        f'  <rect x="{lx - 6}" y="{ly - 8}" width="218" height="72" rx="6" fill="#ffffff" stroke="#e4e4e7"/>'
    )
    for idx, (_op, _kind, label, color, dash, _pts) in enumerate(series):
        yy = ly + idx * 16 + 4
        dash_attr = f' stroke-dasharray="{dash}"' if dash else ""
        lines.append(
            f'  <line x1="{lx + 2}" y1="{yy}" x2="{lx + 20}" y2="{yy}" stroke="{color}" stroke-width="2.2"{dash_attr}/>'
        )
        lines.append(
            f'  <text x="{lx + 26}" y="{yy + 3.5}" font-family="Inter, system-ui, sans-serif" font-size="10.2" fill="#09090b">{label}</text>'
        )

    lines.append("</svg>")
    out_path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def run_benchmark(output_dir: Optional[pathlib.Path] = None) -> Dict[str, Any]:
    rng = np.random.default_rng(SEED)
    relu_results: List[Dict[str, Any]] = []
    dot_results: List[Dict[str, Any]] = []

    for n in SIZES:
        x_np = rng.normal(loc=0.0, scale=1.0, size=n).astype(np.float64)
        y_np = rng.normal(loc=0.0, scale=1.0, size=n).astype(np.float64)
        x_list = x_np.tolist()
        y_list = y_np.tolist()
        out_buf = np.empty_like(x_np)

        assert np.allclose(relu_vectorized(x_np), relu_loop(x_list), equal_nan=True)
        assert np.allclose(dot_vectorized(x_np, y_np), dot_loop(x_list, y_list))

        t_relu_loop = _measure_ms(lambda: relu_loop(x_list))
        t_relu_vec = _measure_ms(lambda: relu_vectorized(x_np))
        t_relu_out = _measure_ms(lambda: relu_vectorized(x_np, out=out_buf))
        relu_results.append(
            {
                "n": n,
                "loop": t_relu_loop,
                "vectorized": t_relu_vec,
                "vectorized_out": t_relu_out,
                "speedup_vec": round(
                    t_relu_loop["median_ms"] / t_relu_vec["median_ms"], 2
                ),
                "speedup_out": round(
                    t_relu_loop["median_ms"] / t_relu_out["median_ms"], 2
                ),
            }
        )

        t_dot_loop = _measure_ms(lambda: dot_loop(x_list, y_list))
        t_dot_vec = _measure_ms(lambda: dot_vectorized(x_np, y_np))
        dot_results.append(
            {
                "n": n,
                "loop": t_dot_loop,
                "vectorized": t_dot_vec,
                "speedup": round(
                    t_dot_loop["median_ms"] / t_dot_vec["median_ms"], 2
                ),
            }
        )

    rows, cols = 200, 5_000
    arr_c = np.ones((rows, cols), dtype=np.float64, order="C")
    arr_f = np.ones((rows, cols), dtype=np.float64, order="F")
    t_c = _measure_ms(lambda: arr_c.sum(axis=1), warmup=5, runs=25)
    t_f = _measure_ms(lambda: arr_f.sum(axis=1), warmup=5, runs=25)

    target_dir = (
        pathlib.Path(output_dir).expanduser().resolve()
        if output_dir is not None
        else pathlib.Path(tempfile.mkdtemp(prefix="ai-learning-benchmark-"))
    )
    target_dir.mkdir(parents=True, exist_ok=True)

    results: Dict[str, Any] = {
        "tema_id": "A02-M09-T05",
        "timestamp": dt.datetime.now(dt.timezone.utc).isoformat(),
        "environment": {
            "cpu": _cpu_model(),
            "ram_gb": _ram_gb(),
            "os": _os_description(),
            "machine": platform.machine() or None,
            "python": platform.python_version(),
            "numpy": np.__version__,
        },
        "methodology": {
            "timer": "time.perf_counter()",
            "seed": SEED,
            "dtype": "float64",
            "warmup_runs": WARMUP_RUNS,
            "measured_runs": MEASURED_RUNS,
            "statistic": "median_ms",
            "sizes": SIZES,
        },
        "relu": relu_results,
        "dot": dot_results,
        "contiguity_row_sum": {
            "shape": [rows, cols],
            "dtype": "float64",
            "c_contiguous": t_c,
            "f_contiguous": t_f,
            "ratio_f_over_c": round(t_f["median_ms"] / t_c["median_ms"], 2),
        },
        "memory_comparison_100k": _estimate_memory(100_000),
    }

    json_path = target_dir / "benchmark-resultados.json"
    svg_path = target_dir / "benchmark-vectorizacion.svg"
    json_path.write_text(
        json.dumps(results, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    _render_svg_chart(results, svg_path)
    print(f"Resultados escritos en: {target_dir}", file=sys.stderr)
    return results


def _parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Benchmark reproducible de A02-M09-T05 (no sobrescribe W4.4 por defecto)."
    )
    parser.add_argument(
        "--output-dir",
        type=pathlib.Path,
        default=None,
        help="Directorio de salida para JSON y SVG (por defecto crea un directorio temporal).",
    )
    return parser.parse_args()


if __name__ == "__main__":
    args = _parse_args()
    summary = run_benchmark(output_dir=args.output_dir)
    print(json.dumps(summary, indent=2, ensure_ascii=False))
