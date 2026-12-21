"""Pruebas automatizadas del tema A02-M09-T05 (Vectorización)."""

from __future__ import annotations

import pathlib
import sys

import numpy as np
import pytest

TEMA_DIR = pathlib.Path(__file__).resolve().parents[1]
if str(TEMA_DIR) not in sys.path:
    sys.path.insert(0, str(TEMA_DIR))

from practica.vectorizacion import (  # noqa: E402
    add_scaled_loop,
    add_scaled_vectorized,
    dot_loop,
    dot_vectorized,
    inspect_layout,
    l2_norm_loop,
    l2_norm_vectorized,
    relu_loop,
    relu_vectorized,
)


def test_relu_equivalence_and_shape() -> None:
    rng = np.random.default_rng(42)
    x = rng.normal(loc=0.0, scale=3.0, size=256)
    expected = np.array(relu_loop(x.tolist()), dtype=np.float64)
    actual = relu_vectorized(x)
    assert actual.shape == x.shape
    assert actual.dtype == np.float64
    assert np.allclose(actual, expected)


def test_relu_out_buffer_in_place() -> None:
    x = np.array([-4.0, -0.5, 0.0, 2.5, 9.0], dtype=np.float64)
    buf = np.empty_like(x)
    result = relu_vectorized(x, out=buf)
    assert result is buf
    assert np.allclose(buf, np.array([0.0, 0.0, 0.0, 2.5, 9.0]))


def test_relu_edge_cases() -> None:
    empty = np.array([], dtype=np.float64)
    assert relu_vectorized(empty).shape == (0,)
    assert relu_loop([]) == []

    single_neg = np.array([-1.5], dtype=np.float64)
    assert np.allclose(relu_vectorized(single_neg), np.array([0.0]))

    zeros = np.zeros(5, dtype=np.float64)
    assert np.allclose(relu_vectorized(zeros), zeros)


def test_relu_special_ieee_values() -> None:
    vals = [float("nan"), float("inf"), float("-inf"), -0.0, 0.0, 1.5, -2.5]
    expected = np.array(relu_loop(vals), dtype=np.float64)
    actual = relu_vectorized(np.array(vals, dtype=np.float64))
    assert np.allclose(actual, expected, equal_nan=True)
    assert np.isnan(actual[0])
    assert np.isposinf(actual[1])
    assert actual[2] == 0.0
    assert actual[3] == 0.0 and not np.signbit(actual[3])


def test_relu_float32_and_dtype_validation() -> None:
    x32 = np.array([-2.0, 0.0, 3.5, np.nan, np.inf, -np.inf], dtype=np.float32)
    out32 = np.empty_like(x32)
    res32 = relu_vectorized(x32)
    res32_out = relu_vectorized(x32, out=out32)

    assert res32.dtype == np.float32
    assert res32_out is out32
    assert res32_out.dtype == np.float32
    assert np.allclose(
        res32, np.array(relu_loop(x32.tolist()), dtype=np.float32), equal_nan=True
    )

    with pytest.raises(ValueError):
        relu_vectorized(np.zeros(4, dtype=np.float64), out=np.zeros(4, dtype=np.float32))
    with pytest.raises(ValueError):
        relu_vectorized(np.zeros(4, dtype=np.float32), out=np.zeros(4, dtype=np.float64))
    with pytest.raises(TypeError):
        relu_vectorized(np.array([1, 2, 3], dtype=np.int64))


def test_relu_validation_errors() -> None:
    with pytest.raises(ValueError):
        relu_vectorized(np.zeros((2, 3), dtype=np.float64))
    with pytest.raises(ValueError):
        relu_vectorized(np.zeros(4), out=np.zeros(3))


def test_add_scaled_equivalence_and_validation() -> None:
    rng = np.random.default_rng(7)
    x = rng.uniform(-5.0, 5.0, size=128)
    y = rng.uniform(-5.0, 5.0, size=128)
    alpha = -0.75
    expected = np.array(add_scaled_loop(x.tolist(), y.tolist(), alpha))
    actual = add_scaled_vectorized(x, y, alpha)
    assert actual.shape == x.shape
    assert actual.dtype == np.float64
    assert np.allclose(actual, expected)

    # float32 preservado + propagación NaN/inf
    x32 = np.array([1.0, np.nan, np.inf, -np.inf], dtype=np.float32)
    y32 = np.array([2.0, 1.0, 1.0, np.inf], dtype=np.float32)
    res32 = add_scaled_vectorized(x32, y32, 0.5)
    assert res32.dtype == np.float32
    assert np.allclose(
        res32,
        np.array(add_scaled_loop(x32.tolist(), y32.tolist(), 0.5), dtype=np.float32),
        equal_nan=True,
    )

    with pytest.raises(ValueError):
        add_scaled_vectorized(np.ones(3), np.ones(4), 1.0)
    with pytest.raises(ValueError):
        add_scaled_loop([1.0, 2.0], [1.0], 1.0)
    with pytest.raises(TypeError):
        add_scaled_vectorized(np.ones(3, dtype=np.int64), np.ones(3, dtype=np.int64), 1.0)


def test_dot_product_equivalence_and_edges() -> None:
    rng = np.random.default_rng(123)
    x = rng.normal(size=512)
    y = rng.normal(size=512)
    expected = dot_loop(x.tolist(), y.tolist())
    actual = dot_vectorized(x, y)
    assert isinstance(actual, float)
    assert np.allclose(actual, expected, rtol=1e-12, atol=1e-12)

    # float32
    x32 = x.astype(np.float32)
    y32 = y.astype(np.float32)
    assert np.allclose(
        dot_vectorized(x32, y32), dot_loop(x32.tolist(), y32.tolist()), rtol=1e-5, atol=1e-6
    )

    # NaN e infinitos
    assert np.isnan(dot_vectorized(np.array([np.nan, 1.0]), np.array([1.0, 2.0])))
    assert np.isnan(dot_loop([float("nan"), 1.0], [1.0, 2.0]))
    assert np.isposinf(dot_vectorized(np.array([np.inf, 0.0]), np.array([1.0, 1.0])))
    assert np.isposinf(dot_loop([float("inf"), 0.0], [1.0, 1.0]))
    assert np.isnan(dot_vectorized(np.array([np.inf, 1.0]), np.array([0.0, 1.0])))
    assert np.isnan(dot_loop([float("inf"), 1.0], [0.0, 1.0]))

    assert dot_vectorized(np.array([]), np.array([])) == 0.0
    assert dot_loop([], []) == 0.0

    # Vectores ortogonales
    assert np.allclose(
        dot_vectorized(np.array([1.0, 0.0]), np.array([0.0, 1.0])), 0.0
    )

    with pytest.raises(ValueError):
        dot_vectorized(np.ones(2), np.ones(3))
    with pytest.raises(ValueError):
        dot_vectorized(np.ones((2, 2)), np.ones((2, 2)))
    with pytest.raises(TypeError):
        dot_vectorized(np.ones(2, dtype=np.complex128), np.ones(2, dtype=np.complex128))


def test_l2_norm_equivalence_and_edges() -> None:
    sample = np.array([3.0, 4.0], dtype=np.float64)
    assert np.allclose(l2_norm_vectorized(sample), 5.0)
    assert np.allclose(l2_norm_loop(sample.tolist()), 5.0)

    sample32 = sample.astype(np.float32)
    assert np.allclose(l2_norm_vectorized(sample32), 5.0, rtol=1e-6)

    assert l2_norm_vectorized(np.array([])) == 0.0
    assert l2_norm_vectorized(np.zeros(10)) == 0.0

    # NaN e infinitos
    assert np.isnan(l2_norm_vectorized(np.array([np.inf, np.nan])))
    assert np.isnan(l2_norm_loop([float("inf"), float("nan")]))
    assert np.isposinf(l2_norm_vectorized(np.array([np.inf, -1.0])))
    assert np.isposinf(l2_norm_loop([float("inf"), -1.0]))

    rng = np.random.default_rng(99)
    v = rng.normal(size=300)
    assert np.allclose(l2_norm_vectorized(v), l2_norm_loop(v.tolist()))

    with pytest.raises(ValueError):
        l2_norm_vectorized(np.ones((2, 3)))
    with pytest.raises(TypeError):
        l2_norm_vectorized(np.ones(3, dtype=np.int64))


def test_memory_layout_and_contiguity_flags() -> None:
    arr_c = np.ones((10, 20), dtype=np.float64, order="C")
    info_c = inspect_layout(arr_c)
    assert info_c["c_contiguous"] is True
    assert info_c["f_contiguous"] is False
    assert info_c["strides"] == (160, 8)
    assert info_c["nbytes"] == 10 * 20 * 8

    arr_f = np.ones((10, 20), dtype=np.float64, order="F")
    info_f = inspect_layout(arr_f)
    assert info_f["c_contiguous"] is False
    assert info_f["f_contiguous"] is True
    assert info_f["strides"] == (8, 80)

    # Vista por columnas sobre un arreglo C-contiguo: no contigua en C ni en F
    subview = arr_c[:, :5]
    info_view = inspect_layout(subview)
    assert info_view["c_contiguous"] is False
    assert info_view["f_contiguous"] is False
    assert info_view["owndata"] is False
