"""Pruebas automatizadas del notebook ejecutable A02-M09-T04 (Jupyter).

Valida la estructura nbformat v4.5, el orden monótono de `execution_count`
(ausencia de estado oculto fuera de orden) y la re-ejecución secuencial real
en un espacio de nombres limpio.
"""

from __future__ import annotations

import ast
import contextlib
import io
import json
import pathlib

NB_PATH = pathlib.Path(__file__).resolve().parents[1] / "practica" / "introduccion_jupyter.ipynb"


def _load_nb() -> dict:
    return json.loads(NB_PATH.read_text(encoding="utf-8"))


def _execute_code_cells(nb: dict) -> list[tuple[int, str, object, bool]]:
    ns: dict = {}
    results: list[tuple[int, str, object, bool]] = []
    for cell in nb["cells"]:
        if cell["cell_type"] != "code":
            continue
        src = "".join(cell["source"])
        tree = ast.parse(src, filename=f"<{cell['id']}>", mode="exec")
        last_expr = None
        if tree.body and isinstance(tree.body[-1], ast.Expr):
            last_expr = ast.Expression(tree.body.pop().value)

        buf = io.StringIO()
        val = None
        has_result = False
        with contextlib.redirect_stdout(buf):
            if tree.body:
                exec(compile(tree, f"<{cell['id']}>", "exec"), ns)
            if last_expr is not None:
                val = eval(compile(last_expr, f"<{cell['id']}>", "eval"), ns)
                has_result = val is not None
        results.append((cell["execution_count"], buf.getvalue(), val, has_result))
    return results


def test_nbformat_v45_schema_and_ids() -> None:
    nb = _load_nb()
    assert nb["nbformat"] == 4
    assert nb["nbformat_minor"] == 5
    assert "kernelspec" in nb["metadata"]
    assert "language_info" in nb["metadata"]
    assert isinstance(nb["cells"], list) and len(nb["cells"]) >= 10

    seen_ids: set[str] = set()
    for cell in nb["cells"]:
        assert cell["cell_type"] in ("markdown", "code")
        assert isinstance(cell["id"], str) and cell["id"] not in seen_ids
        seen_ids.add(cell["id"])
        assert isinstance(cell["source"], list) and len(cell["source"]) > 0
        assert "".join(cell["source"]).strip() != ""

    try:
        import nbformat
    except ImportError:
        return
    nbformat.validate(nbformat.read(NB_PATH, as_version=4))


def test_monotonic_execution_counts_no_hidden_state() -> None:
    nb = _load_nb()
    code_cells = [c for c in nb["cells"] if c["cell_type"] == "code"]
    assert len(code_cells) == 7
    counts = [c["execution_count"] for c in code_cells]
    assert counts == list(range(1, len(code_cells) + 1))


def test_fresh_sequential_reexecution_matches_stored_outputs() -> None:
    nb = _load_nb()
    code_cells = [c for c in nb["cells"] if c["cell_type"] == "code"]
    run_results = _execute_code_cells(nb)

    assert len(run_results) == len(code_cells)
    for cell, (exec_count, stdout_text, val, has_result) in zip(code_cells, run_results):
        stored_stdout = "".join(
            "".join(out["text"])
            for out in cell["outputs"]
            if out.get("output_type") == "stream" and out.get("name") == "stdout"
        )
        if cell["id"] == "c02-entorno":
            # Runtime version and executable path vary across virtualenvs/hosts.
            lines = stdout_text.strip().splitlines()
            assert len(lines) == 4
            assert lines[0].startswith("Python: ")
            assert lines[1].startswith("Implementación: ")
            assert lines[2].startswith("Ejecutable: ")
            assert lines[3] == "Entorno listo para ejecución secuencial."
        else:
            assert stdout_text == stored_stdout, f"Stdout mismatch in {cell['id']}"

        stored_results = [
            out for out in cell["outputs"] if out.get("output_type") == "execute_result"
        ]
        if has_result:
            assert len(stored_results) == 1, f"Missing execute_result in {cell['id']}"
            assert stored_results[0]["execution_count"] == exec_count
            assert "".join(stored_results[0]["data"]["text/plain"]) == repr(val)
        else:
            assert len(stored_results) == 0, f"Unexpected execute_result in {cell['id']}"


def test_deterministic_outputs_and_markdown_presence() -> None:
    nb = _load_nb()
    md_cells = [c for c in nb["cells"] if c["cell_type"] == "markdown"]
    assert len(md_cells) == 7

    run_one = _execute_code_cells(nb)
    run_two = _execute_code_cells(nb)
    # Deterministic cells (all except c12-timeit elapsed timing, which is not printed)
    for (n1, out1, val1, has1), (n2, out2, val2, has2) in zip(run_one, run_two):
        assert n1 == n2
        assert out1 == out2
        assert has1 == has2
        assert val1 == val2
