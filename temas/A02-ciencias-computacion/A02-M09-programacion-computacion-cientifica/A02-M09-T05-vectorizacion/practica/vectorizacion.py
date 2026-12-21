"""Implementaciones comparativas para el tema A02-M09-T05 (Vectorización).

Código original de AI Learning. Contrasta bucles explícitos en Python puro
con operaciones vectorizadas y funciones universales (ufuncs) de NumPy.

Contrato numérico declarado:
- Dimensiones: arreglos y secuencias unidimensionales (ndim == 1); en pares
  de entrada, shape/longitud idéntica (ValueError en caso contrario).
- Tipos NumPy admitidos: float32 y float64 (TypeError en otros dtypes).
  Se preserva float32 cuando corresponde; operaciones mixtas float32/float64
  se promueven a float64.
- Parámetro out=: solo en relu_vectorized; debe coincidir en shape y dtype
  con el tipo objetivo (ValueError en caso contrario).
- Valores especiales IEEE-754:
  * ReLU: conserva NaN (NaN -> NaN) y +inf (+inf -> +inf); mapea -inf y
    valores <= 0.0 (incluido -0.0) a +0.0, alineado con np.maximum(x, 0.0).
  * add_scaled, dot y l2_norm: propagan NaN e infinitos según IEEE-754.
  * Nota: l2_norm_loop usa math.sqrt(sum(v * v)) para mantener paridad con
    NaN frente a np.linalg.norm; para magnitudes finitas extremas (>1e154 en
    float64) puede desbordar a +inf mientras BLAS dnrm2 escala internamente.
"""

from __future__ import annotations

import math
from typing import Any, Dict, List, Optional, Sequence

import numpy as np

SUPPORTED_DTYPES = (np.dtype(np.float32), np.dtype(np.float64))


def _check_float_dtype(arr: np.ndarray, name: str = "x") -> np.dtype:
    """Valida que un ndarray use float32 o float64."""
    if arr.dtype not in SUPPORTED_DTYPES:
        raise TypeError(
            f"Se esperaba dtype float32 o float64 para `{name}`, recibido {arr.dtype}."
        )
    return arr.dtype


def _check_1d_pair(x: np.ndarray, y: np.ndarray) -> None:
    """Valida que dos arreglos NumPy sean 1D, del mismo shape y dtype admitido."""
    if x.ndim != 1 or y.ndim != 1:
        raise ValueError("Se esperan arreglos unidimensionales (ndim == 1).")
    if x.shape != y.shape:
        raise ValueError(
            f"Las dimensiones no coinciden: {x.shape} vs {y.shape}."
        )
    _check_float_dtype(x, "x")
    _check_float_dtype(y, "y")


def _check_1d_seq_pair(x: Sequence[float], y: Sequence[float]) -> None:
    """Valida que dos secuencias Python tengan exactamente la misma longitud."""
    if len(x) != len(y):
        raise ValueError(
            f"Las longitudes no coinciden: {len(x)} vs {len(y)}."
        )


def relu_loop(x: Sequence[float]) -> List[float]:
    """Aplica ReLU elemento a elemento preservando NaN y +inf (paridad np.maximum)."""
    return [v if (v > 0.0 or math.isnan(v)) else 0.0 for v in x]


def relu_vectorized(
    x: np.ndarray, out: Optional[np.ndarray] = None
) -> np.ndarray:
    """Aplica ReLU con np.maximum preservando float32/float64 y validando `out`."""
    if x.ndim != 1:
        raise ValueError("Se espera un arreglo unidimensional (ndim == 1).")
    target_dtype = _check_float_dtype(x, "x")
    zero = target_dtype.type(0.0)
    if out is None:
        return np.maximum(x, zero, dtype=target_dtype)
    if out.shape != x.shape:
        raise ValueError(
            f"El buffer `out` debe tener shape {x.shape}, recibido {out.shape}."
        )
    if out.dtype != target_dtype:
        raise ValueError(
            f"El buffer `out` debe tener dtype {target_dtype}, recibido {out.dtype}."
        )
    return np.maximum(x, zero, out=out)


def add_scaled_loop(
    x: Sequence[float], y: Sequence[float], alpha: float
) -> List[float]:
    """Calcula x_i + alpha * y_i elemento a elemento con bucle explícito."""
    _check_1d_seq_pair(x, y)
    return [a + alpha * b for a, b in zip(x, y)]


def add_scaled_vectorized(
    x: np.ndarray, y: np.ndarray, alpha: float
) -> np.ndarray:
    """Calcula x + alpha * y preservando float32 cuando ambas entradas son float32."""
    _check_1d_pair(x, y)
    target_dtype = np.result_type(x.dtype, y.dtype)
    return x + target_dtype.type(alpha) * y


def dot_loop(x: Sequence[float], y: Sequence[float]) -> float:
    """Producto escalar euclídeo mediante suma iterativa en Python puro."""
    _check_1d_seq_pair(x, y)
    acc = 0.0
    for a, b in zip(x, y):
        acc += a * b
    return acc


def dot_vectorized(x: np.ndarray, y: np.ndarray) -> float:
    """Producto escalar euclídeo usando np.dot sobre arreglos 1D (float32/float64)."""
    _check_1d_pair(x, y)
    if x.size == 0:
        return 0.0
    return float(np.dot(x, y))


def l2_norm_loop(x: Sequence[float]) -> float:
    """Norma euclídea (L2) mediante bucle explícito (propaga NaN e infinitos)."""
    acc = 0.0
    for v in x:
        acc += v * v
    return math.sqrt(acc)


def l2_norm_vectorized(x: np.ndarray) -> float:
    """Norma euclídea (L2) usando np.linalg.norm sobre un arreglo 1D (float32/float64)."""
    if x.ndim != 1:
        raise ValueError("Se espera un arreglo unidimensional (ndim == 1).")
    _check_float_dtype(x, "x")
    if x.size == 0:
        return 0.0
    return float(np.linalg.norm(x))


def inspect_layout(arr: np.ndarray) -> Dict[str, Any]:
    """Resume metadatos de organización en memoria de un ndarray."""
    return {
        "shape": tuple(arr.shape),
        "dtype": str(arr.dtype),
        "itemsize": int(arr.itemsize),
        "nbytes": int(arr.nbytes),
        "strides": tuple(arr.strides),
        "c_contiguous": bool(arr.flags.c_contiguous),
        "f_contiguous": bool(arr.flags.f_contiguous),
        "owndata": bool(arr.flags.owndata),
    }
