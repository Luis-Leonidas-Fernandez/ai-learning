# Ejercicios — A02-M09-T04: Jupyter

Actividades **progresivas y sin resolver** para practicar de forma autónoma con `practica/introduccion_jupyter.ipynb`. No modifican el archivo original: haz una copia local antes de experimentar.

1. **Celda Markdown y navegación básica.**
   Crea una copia del notebook llamada `mi_practica_jupyter.ipynb`. Añade al principio una celda *Markdown* con título, objetivo del día, una lista de 3 ítems y una fórmula simple en LaTeX (`$a^2 + b^2 = c^2$`). Practica cambiar entre modo *comando* (`Esc`) y modo *edición* (`Enter`), y ejecutar con `Shift + Enter`.

2. **Cerrar pestaña vs. apagar el kernel.**
   Si abres Jupyter localmente en un entorno virtual, abre el notebook, ejecuta una celda que defina `contador = 1`, cierra solo la pestaña del navegador y vuelve a abrir el mismo `.ipynb` desde la página principal. Comprueba si `contador` sigue existiendo en memoria y explica la diferencia entre cerrar la pestaña y usar *Shutdown Kernel* / *Close and Halt* (`B016`, p. 40).

3. **Última expresión (`Out[n]`) vs. `print()`.**
   En una celda nueva escribe `a = 10` seguido de `a * 2` y luego otra celda con `print(a * 2)`. Observa la diferencia entre un resultado `Out[n]` (`execute_result`) y una salida en `stdout` (`stream`). ¿Qué ocurre cuando hay dos expresiones seguidas sin `print()`?

4. **Autocompletado e introspección en vivo (`B016`, pp. 41–43).**
   En una celda de código escribe `mi_variable_larga = [1, 2, 3]` y pruébala con:
   - `mi_v<Tab>` (autocompletado de nombres),
   - `mi_variable_larga.<Tab>` (métodos disponibles),
   - `mi_variable_larga?` y `print?` (introspección).
   Anota qué ocurre cuando usas `??` sobre una función propia frente a una función integrada (*built-in*).

5. **Diagnóstico de estado oculto.**
   Reproduce deliberadamente el error clásico:
   - Celda A: `x = 100` (ejecuta).
   - Celda B: `y = x + 5` (ejecuta; guarda `105`).
   - Edita la Celda A a `x = 1` **sin** volver a ejecutarla, o bórrala.
   - Guarda el archivo, reinicia el kernel y pulsa *Restart & Run All*.
   Documenta qué falla (o qué resultado cambia) y por qué ocurrió.

6. **Auditoría de reproducibilidad y diffs JSON.**
   Ejecuta `python3 -m pytest -v tests/test_jupyter_notebook.py` sobre la carpeta del tema. Luego abre `practica/introduccion_jupyter.ipynb` en un editor de texto plano y localiza:
   - `nbformat` y `nbformat_minor`,
   - `execution_count` de una celda de código,
   - `outputs` de la celda `c04-expr`.
   Explica con tus palabras por qué modificar una salida o una imagen en un `.ipynb` suele generar *diffs* grandes en Git.

7. **Script externo con `%run` (puente hacia `002 Python`).**
   Crea un archivo local `saludo.py` con una función sencilla `saludar(nombre)` y ejecútalo desde IPython o Jupyter con `%run saludo.py` (`B016`, p. 37). Comprueba que `saludar` queda disponible en el espacio de nombres interactivo y anota qué riesgo de reproducibilidad aparece si luego editas `saludo.py` sin reiniciar el kernel.
