# Ejercicios — A02-M09-T05: Vectorización

Actividades **sin resolver** para practicar de forma autónoma. No forman parte de los ejemplos ilustrativos de la lección. Verifica cada implementación con pruebas (`pytest`) antes de darla por cerrada.

1. **Normalización min-max vectorizada.**
   Implementa una función `minmax_loop(x)` en Python puro y su equivalente `minmax_vectorized(x)` en NumPy que mapeen un vector 1D al intervalo `[0, 1]`. Decide y documenta cómo tratar el caso límite en que todos los valores son iguales (`max == min`) y el vector vacío. Verifica equivalencia con `np.allclose`.

2. **Reutilización de memoria con `out=`.**
   Escribe una función que calcule `np.exp(x)` en un buffer preasignado `buf` de tipo `float64` mediante el parámetro `out`. Comprueba con `result is buf` que no se creó un nuevo arreglo y compara el tiempo para `n = 200_000` frente a `np.exp(x)` sin `out`.

3. **Similitud coseno.**
   Implementa `cosine_loop(x, y)` y `cosine_vectorized(x, y)` usando producto escalar y norma euclídea. Añade pruebas para: vectores idénticos (`1.0`), vectores opuestos (`-1.0`), vectores ortogonales (`0.0`), tamaños incompatibles (`ValueError`) y al menos un vector nulo.

4. **Lógica condicional orientada a arreglos.**
   Reemplaza un bucle que recorte los valores de un vector al rango `[a, b]` (*clipping*) por dos alternativas vectorizadas: una usando `np.where` (inspirada en `B016` §4.4) y otra usando `np.clip`. Comprueba equivalencia numérica y verifica el `shape` de salida.

5. **Inspección de `strides` y contigüidad.**
   Crea una matriz `A` de shape `(100, 1000)` en orden `'C'`. Inspecciona `flags` y `strides` para:
   - `A`
   - `A.T` (transpuesta)
   - `A[:, ::2]` (vista con paso 2 en columnas)
   - `A[:, ::2].copy(order='C')`
   Explica con tus palabras por qué la vista `A[:, ::2]` no es contigua ni en C ni en Fortran.

6. **Réplica y análisis crítico del benchmark.**
   Ejecuta `python3 practica/benchmark.py` en tu propia máquina o añade una nueva operación (por ejemplo, `np.sin` o suma de arreglos en `float32`). Registra CPU, versión de NumPy, tamaños probados y explica:
   - ¿Para qué tamaño `n` pequeño deja de ser dominante la ventaja de NumPy?
   - ¿Por qué el consumo de memoria de una cadena de expresiones como `(x * 2 + 1) ** 2` difiere de reutilizar buffers?
