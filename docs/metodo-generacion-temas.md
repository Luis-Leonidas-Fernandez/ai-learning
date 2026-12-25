# Método Reutilizable de Generación de Contenidos Educativos — AI Learning

> **Estado:** Aprobado (`2026-12-25`) · **Versión curricular vigente:** `programa/Programa_IA_temas_v1.4.csv` (`577` temas evaluables + `31` agrupadores) · **Referencia piloto:** `A02-M09-T05` (*Vectorización*, `W4.4`/`W4.5`).

Este documento formaliza el procedimiento estándar para producir, verificar y publicar cada tema individual bajo `temas/` de forma progresiva, reutilizable y sin duplicaciones ni sobreingeniería.

---

## 1. Principios rectores

1. **Comprensión humana primero:** la `dificultad` (`fundamental` → `especializado`) orienta el **rigor y la complejidad**, **no** limita automáticamente la extensión. Priorizar siempre intuición clara, formalismo cuando corresponda, ejemplos concretos, recursos visuales y ejercicios progresivos.
2. **Progresividad estricta:** crear cada carpeta solo al desarrollar su tema (`temas/<area>/<materia>/<tema_id>-<slug>/`). Nunca pre-generar directorios vacíos.
3. **Fuente única y cero duplicación:** código, tests, scripts y notebooks viven como archivos reales y se incrustan en `index.mdx` mediante imports Vite `?raw` y `<Tabs>`/`<Code>`. Los gráficos SVG se importan con ES static imports (`import img from './assets/...'` + `src={img.src}`).
4. **Honestidad académica y experimental:**
   - Distinguir explícitamente **respaldo bibliográfico** (con libro y páginas verificadas) de **explicación técnica complementaria**.
   - Separar ejemplos resueltos de ejercicios autónomos sin resolver (`ejercicios.md`).
   - Reportar únicamente resultados, salidas y mediciones realmente ejecutadas. Preservar evidencia histórica en `resultados/` sin sobrescribirla.
5. **Desacoplamiento contenido vs. progreso:** publicar o aprobar un tema cambia su disponibilidad (`N/577`), **nunca** el progreso de aprendizaje del estudiante (`no_registrado`).
6. **Aislamiento de proyectos:** `llmwiki` (`biblioteca-ia`) se consulta únicamente en modo lectura vía MCP; no se copian libros ni DBs, ni se mezclan memorias o repositorios independientes (`mnist-neural-network-numpy`).

---

## 2. Contrato de 10 secciones por tema

El archivo `index.mdx` (detectado por `web/src/content.config.ts` vía `**/index.{md,mdx}`) implementa las secciones `01–08`; las secciones `09–10` se generan automáticamente desde `web/src/lib/curriculum.ts`:

| # | Sección | Origen | Contenido esperado |
|---|---|---|---|
| `01` | Introducción y objetivos | `index.mdx` | Motivación, alcance exacto (frontera con temas vecinos) y objetivos verificables. |
| `02` | Fundamentación teórica | `index.mdx` | Intuición, conceptos clave, diagramas SVG originales y distinción bibliografía vs. complemento. |
| `03` | Desarrollo matemático / conceptual | `index.mdx` | Ecuaciones KaTeX cuando aplique; si es una herramienta sin formalismo, nota conceptual o modelo formal ligero (ej. flujo de estado/kernel). |
| `04` | Ejemplos y recursos gráficos | `index.mdx` | Ejemplos resueltos e ilustrativos, tablas comparativas y figuras, separados de los ejercicios. |
| `05` | Implementación / artefacto práctico | `index.mdx` | Código Python, notebooks `.ipynb` u otros artefactos reales embebidos con `?raw` sin duplicar. |
| `06` | Ejercicios | `index.mdx` + `ejercicios.md` | Enlace/resumen breve en `index.mdx` y enunciados progresivos completos sin resolver en `ejercicios.md` (evitar duplicar párrafos largos). |
| `07` | Pruebas automatizadas / verificación | `index.mdx` | Ejecución real (`pytest`, validación de notebook o contrato numérico) con versiones exactas y casos límite. |
| `08` | Experimentos, práctica verificada y límites | `index.mdx` | Resultados reales reproducibles, entorno exacto, interpretación y limitaciones honestas. |
| `09` | Prerrequisitos y desbloqueos | Automático (`curriculum.ts`) | Obligatorios, recomendados, desbloqueos y temas relacionados validados. |
| `10` | Referencias bibliográficas verificadas | Automático (`curriculum.ts`) | `BookMeta.astro` deduplicado, capítulos/secciones, páginas físicas/impresas, rol de lectura, verificación y profundidad (`B030–B040`). |

---

## 3. Perfiles pedagógicos adaptativos (`v1.4`)

La selección de artefactos y énfasis se adapta a `dificultad`, `(C, M, T, P)` y `rol_tema` en `Programa_IA_temas_v1.4.csv` (sin recortar claridad en temas `fundamental`):

| Perfil | Indicador en `v1.4` | §03 Matemática | §05 Práctica | §07 Verificación | §08 Evidencia / Límites |
|---|---|---|---|---|---|
| **Herramienta / Fundamental** | `fundamental` y `M=1` (ej. `001 Jupyter`) | Modelo conceptual/estado; sin ecuaciones artificiales | Notebook `.ipynb` ejecutable, comandos o flujo reproducible real | Schema/ejecución secuencial (`pytest`) y checklist reproducible | Salidas reales ejecutadas + trampas comunes y alcance |
| **Práctico / Instrumental** | `basico`–`intermedio`, `rol=practica` (ej. `003`, `004`) | Ecuaciones clave en KaTeX (`EQ-01..`) | `practica/*.py` original (`?raw`) | `pytest` con contratos de `dtype`/shape/IEEE-754 | Benchmarks/comparaciones reales (`--output-dir` temporal por defecto) |
| **Teórico / Matemático** | `rol=teoria` y `M ≥ 3` | Definiciones, intuición, derivaciones y pruebas paso a paso | Verificación numérica/simbólica en Python | Pruebas numéricas y casos degenerados (`pytest`) | Estabilidad, cotas o contraejemplos medidos |
| **Avanzado / Especializado / Investigación** | `avanzado`–`especializado` o `rol=investigacion` | Formulación completa, supuestos y trade-offs | Implementación modular desde cero o baseline reproducible | Tests de invariantes (máscaras, shapes, no fuga) | Ablaciones controladas (incluyendo resultados negativos) |

---

## 4. Protocolo bibliográfico con `LLM Wiki` (`B001–B040`, solo lectura)

1. Leer las correspondencias en `programa/correspondencias_curriculo_biblioteca.csv`, `resumen_cobertura_temas.csv` y (si aplica `B030–B040`) `profundidad_referencias_b030_b040.csv`.
2. Usar MCP `llmwiki` sobre `biblioteca-ia`:
   - `inventory_inspect` sobre el PDF objetivo (páginas, `drift=no`, pistas estructurales).
   - `read(pages=...)` sobre los **rangos físicos exactos** de la lectura `principal` y las `complementarias` pertinentes (incluso si ya figuran como `verificada_lectura`).
   - `search` para verificar términos puntuales o localizar erratas/soporte adicional en las `40` obras.
   - `inventory_query(mode="concept"|"prerequisites")` únicamente en **`B001`, `B030` y `B031`** (únicas obras con extracción 4D persistida; política `#6067`).
   - Páginas `/wiki/concepts/*.md` solo como mapa orientativo: las citas finales apuntan siempre a **páginas primarias verificadas**.
3. Manejo honesto de estados:
   - **`completa` / `completa_combinada`:** explicitar qué aporta cada libro/sección.
   - **`parcial`:** declarar qué cubre el texto y qué es explicación complementaria propia.
   - **`sin_cobertura`:** desarrollar con rigor desde primeros principios sin inventar citas de libros.
   - **Obras *reflowed* sin paginación impresa (`B024`, `B025`, `B035`, `B036`):** citar páginas físicas verificadas.

---

## 5. Flujo operativo en 7 pasos por tema

1. **Contexto y frontera (`v1.4`):** revisar `orden_global`, `etapa_id`, `modulo_id`, `(C,M,T,P)`, `dificultad`, `rol`, prerrequisitos/desbloqueos, referencias `B001–B040` y temas anterior/siguiente para no solapar contenido.
2. **Lectura primaria (`LLM Wiki`):** aplicar §4 y anotar páginas físicas/impresas reales, erratas observadas y separación *bibliografía vs. complemento*.
3. **Diseño pedagógico:** definir objetivos observables, estructura `01–08`, diagramas visuales originales y artefactos mínimos reales según §3.
4. **Producción sin duplicación:** crear `index.mdx` (frontmatter: `title`, `tema_id`, `description`), `ejercicios.md`, artefactos en `practica/` y `tests/`, y SVGs en `assets/`.
5. **Ejecución real y evidencia:** correr tests/notebooks/benchmarks en el entorno local, registrando versiones reales y sin inventar salidas ni herramientas no instaladas.
6. **Validación mínima de integración:**
   - Tests propios del tema (`pytest`).
   - `cd web && npm test && npm run check && npm run build`.
   - Verificación puntual de la ruta generada (enlaces, imágenes, desktop claro/oscuro, móvil `390px`, `<Tabs>`, consola limpia y Pagefind).
7. **Revisión humana y cierre:** reportar artefactos, fuentes verificadas, validaciones y limitaciones. Progreso permanece `no_registrado`. No hacer `git commit`/`push` ni avanzar al tema siguiente dependiente sin aprobación.

---

## 6. Estrategia de agentes paralelos

- **Paralelo intra-tema (cuando aporta valor):**
  - Lectura multilibro en temas con `≥ 3` obras o rangos largos (1 lector read-only por obra).
  - Artefactos independientes en temas `intermedio`–`especializado` con superficies de edición disjuntas (ej. `practica/`+`tests/` vs. diagramas).
- **Secuencial por defecto en temas dependientes consecutivos** (ej. `001 → 002 → 003 → 005`): mantiene coherencia terminológica y fronteras limpias (la lectura bibliográfica sí puede adelantarse en paralelo).
- **Paralelo entre temas:** viable en ramas independientes (`M-A01-M02/M03/M05` o tracks `E4-CVM/GEN/SYS`) con un único escritor por `tema_id`.
- **Integrador único:** un solo agente consolida `index.mdx` final, corre `npm test && npm run check && npm run build` y cuida que `Programa_IA_temas_v1.4.csv` y artefactos cerrados permanezcan intactos.

---

## 7. Convención mínima de `index.mdx`

```mdx
---
title: "Nombre del tema"
tema_id: "AXX-MYY-TZZ"
description: "Resumen conciso del alcance del tema."
---
```

- Mantener los `id` de sección exactos: `intro`, `teoria`, `math`, `ejemplos`, `impl`, `ejercicios`, `tests`, `experimentos` (las secciones `09` `prerreq` y `10` `refs` las añade `[tema_id].astro`).
- No usar Markdown backticks dentro de HTML crudo (`<p>`, `<td>`, etc.); usar `<code>...</code>`.
- Los archivos auxiliares (`ejercicios.md`, notebooks, scripts) quedan excluidos del `glob` de colección por el patrón `**/index.{md,mdx}`.
