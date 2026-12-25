# Informe Comparativo — Contraste Curricular v1.3 sobre 40 Obras (`B001–B040`)

- **Estado:** **`CERRADA Y APROBADA DEFINITIVAMENTE`** (`2026-12-25`).
- **Fecha de generación y cierre:** 2026-12-25
- **Programa curricular vigente analizado (sin modificar):** `programa/Programa_IA_temas_v1.3.csv` (`SHA-256: 8d25293d5c319e2485a17fbd4bbf8d0b944b37d98361941f735c1b028062c5bf`).
- **Líneas base preservadas bit a bit:** `odd/outputs/t6-2/` (20 obras, `B001–B020`) y `odd/outputs/t6-4/` (29 obras, `B001–B029`).
- **Nuevas obras contrastadas:** `11` obras inventariadas (`B030–B040`, `5.607` nodos estructurales totales, `5.585` nodos no-parte).
- **Política estratégica aplicada:** `#6067` (evaluación exhaustiva 4D opcional bajo demanda; solo se citan puntajes 4D persistidos en `B001`, `B030` y `B031`, sin inventar 4D en `B002–B029` ni `B032–B040`).
- **Universo curricular:** `608` registros (`577` temas evaluables en `60` materias, `65` módulos y `8` áreas + `31` agrupadores `no aplica: agrupador`).

## 1. Distinción entre cambios del programa curricular y mejoras bibliográficas

### 1.1 Cambios propios del programa curricular (`v1.2 → v1.3`, historial Engram)

Tras auditar Engram (`project: "ai-learning"` y `all_projects`), el repositorio `ai-learning` (`HEAD == origin/main == 4096f21caaf528f2aa65f8560e62a32c614263d9`), y el sistema de archivos local, se confirmó que **no existe ninguna versión `v1.4` ni posterior** al archivo vigente `Programa_IA_temas_v1.3.csv`:

- **`#5693` (S1–S6, 2026-12-20):** Secuenciación pedagógica aprobada que generó `Programa_IA_temas_v1.3.csv` mediante `generar_v13.py`, añadiendo `5` columnas (`etapa_id`, `modulo_id`, `orden_modulo`, `orden_tema`, `orden_global`).
- **`#5692` (2026-12-20):** Aprobación formal de `v1.3` como línea base inmutable.
- **`#5731` (T6.5, commit `91caf7a`):** Actualización bibliográfica `20 → 29` obras sin modificar `v1.3`.
- **`#5734` (commit `4096f21`):** Mejora de UI bibliográfica sin modificar `v1.3`.
- **`#5736` (2026-12-21):** Diagnóstico de brechas sobre 29 obras (`152 SC + 109 P = 261`, 26 familias) sin modificar `v1.3`.

**Resultado del diff exacto `v1.2` vs `v1.3`:**

| Dimensión del programa | `v1.2` (T6.2 / T6.4) | `v1.3` (vigente) | Diferencia |
|---|---:|---:|---:|
| Registros totales | 608 | 608 | 0 |
| Temas evaluables / agrupadores | 577 / 31 | 577 / 31 | 0 / 0 |
| Temas agregados / eliminados / renombrados | — | — | **0 / 0 / 0** |
| Diferencias en las 16 columnas base | — | — | **0** |
| Columnas totales | 16 | 21 | **+5** (secuenciación S1–S6) |

> **Conclusión clave:** El **100%** de las mejoras de cobertura reportadas en esta etapa provienen exclusivamente de la **expansión bibliográfica (`B030–B040`)** y su verificación documental, **no** de altas, bajas ni cambios de alcance en el programa curricular. El único aporte de `v1.3` es la **estratificación pedagógica** (`434` temas en ruta activa `E0–E5`, `72` `ON_DEMAND`, `71` `DEFERRED`), que ahora permite priorizar dónde impactan los avances y las brechas restantes.

### 1.2 Mejoras de cobertura bibliográfica (`T6.2 [20] → T6.4 [29] → Actual [40]`)

| Métrica global (`577` evaluables) | T6.2 (`B001–B020`) | T6.4 (`B001–B029`) | Actual (`B001–B040`) | Δ vs T6.4 | Δ vs T6.2 |
|---|---:|---:|---:|---:|---:|
| `completa` | 291 (50,4%) | 316 (54,8%) | **374 (64,8%)** | **+58** | +83 |
| `completa_combinada` | 0 (0,0%) | 0 (0,0%) | **6 (1,0%)** | **+6** | +6 |
| **Total completa (`C + CC`)** | 291 (50,4%) | 316 (54,8%) | **380 (65,9%)** | **+64** | +89 |
| `parcial` | 119 (20,6%) | 109 (18,9%) | **102 (17,7%)** | **-7** | -17 |
| `sin_cobertura` | 167 (28,9%) | 152 (26,3%) | **95 (16,5%)** | **-57** | -72 |
| **Total con cobertura (`C + CC + P`)** | 410 (71,1%) | 425 (73,7%) | **482 (83,5%)** | **+57** | +72 |
| Agrupadores (`no aplica: agrupador`) | 31 | 31 | 31 | 0 | 0 |
| Correspondencias reales | 832 | 1.103 | **1.671** | **+568** | +839 |
| Filas placeholder `sin_cobertura` | 167 | 152 | **95** | **-57** | -72 |
| **Filas totales CSV correspondencias** | 999 | 1.255 | **1.766** | **+511** | +767 |
| Obras vinculadas / inventariadas | 20 / 20 | 29 / 29 | **40 / 40** | **+11** | +20 |
| Verificación por tema (`lectura` / `estructura` / `n/a`, según lectura `principal`) | 116 / 461 / 31 | 121 / 456 / 31 | **206 / 371 / 31** | +85 / -85 / 0 | — |
| Verificación por fila (`lectura` / `estructura`) | 133 / 866 | 141 / 1.114 | **531 / 1235** | +390 / +121 | — |

## 2. Cobertura por área académica (`T6.2 → T6.4 → Actual B001–B040`)

| Área | Eval. | C T6.4 | C+CC Actual (Δ) | P T6.4 | P Actual (Δ) | SC T6.4 | SC Actual (Δ) | Temas tocados | Nuevas corr. |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A01 | 64 | 40 | 54 (52+2CC) (+14) | 17 | 9 (-8) | 7 | 1 (-6) | 63 | 113 |
| A02 | 66 | 22 | 38 (+16) | 9 | 17 (+8) | 35 | 11 (-24) | 44 | 98 |
| A03 | 72 | 45 | 53 (+8) | 15 | 15 (+0) | 12 | 4 (-8) | 63 | 86 |
| A04 | 92 | 66 | 76 (75+1CC) (+10) | 14 | 8 (-6) | 12 | 8 (-4) | 65 | 82 |
| A05 | 133 | 74 | 77 (+3) | 19 | 21 (+2) | 40 | 35 (-5) | 33 | 40 |
| A06 | 70 | 42 | 45 (42+3CC) (+3) | 14 | 14 (+0) | 14 | 11 (-3) | 37 | 62 |
| A07 | 36 | 15 | 24 (+9) | 10 | 6 (-4) | 11 | 6 (-5) | 21 | 39 |
| A08 | 44 | 12 | 13 (+1) | 11 | 12 (+1) | 21 | 19 (-2) | 22 | 48 |
| **Total** | **577** | **316** | **380 (374+6CC) (+64)** | **109** | **102 (-7)** | **152** | **95 (-57)** | **348** | **568** |

## 3. Cobertura por etapa del itinerario pedagógico (`v1.3`)

| Etapa | Eval. | C+CC T6.4 | C+CC Actual (Δ) | P T6.4 | P Actual (Δ) | SC T6.4 | SC Actual (Δ) | % Cubierto Actual |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `E0` | 42 | 35 | 37 (+2) | 5 | 4 (-1) | 2 | 1 (-1) | 97,6% |
| `E1` | 60 | 40 | 49 (+9) | 15 | 9 (-6) | 5 | 2 (-3) | 96,7% |
| `E2` | 51 | 41 | 42 (+1) | 6 | 5 (-1) | 4 | 4 (+0) | 92,2% |
| `E3` | 55 | 34 | 44 (+10) | 12 | 6 (-6) | 9 | 5 (-4) | 90,9% |
| `E4-RLB` | 27 | 18 | 21 (+3) | 3 | 5 (+2) | 6 | 1 (-5) | 96,3% |
| `E4-CVM` | 52 | 20 | 20 (+0) | 9 | 9 (+0) | 23 | 23 (+0) | 55,8% |
| `E4-GEN` | 26 | 15 | 17 (+2) | 2 | 4 (+2) | 9 | 5 (-4) | 80,8% |
| `E4-LLM` | 45 | 34 | 34 (+0) | 7 | 8 (+1) | 4 | 3 (-1) | 93,3% |
| `E4-SYS` | 38 | 26 | 28 (+2) | 5 | 6 (+1) | 7 | 4 (-3) | 89,5% |
| `E5` | 38 | 12 | 21 (+9) | 11 | 7 (-4) | 15 | 10 (-5) | 73,7% |
| `ON_DEMAND` | 72 | 24 | 33 (+9) | 23 | 24 (+1) | 25 | 15 (-10) | 79,2% |
| `DEFERRED` | 71 | 17 | 34 (+17) | 11 | 15 (+4) | 43 | 22 (-21) | 69,0% |
| **Subtotal Ruta Activa (`E0–E5`)** | **434** | **275** | **313 (+38)** | **75** | **63 (-12)** | **84** | **58 (-26)** | **86,6%** |

## 4. Aporte individual de cada obra nueva (`B030–B040`)

| ID | Título corto | Año | Nodos (no-parte) | Nuevas corr. | Temas únicos | Como `principal` | `completa` | `parcial` | Áreas impactadas |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| `B030` | Adversarial AI Threat Response | 2026 | 303 | 32 | 24 | 0 | 3 | 29 | A02, A05, A06, A07, A08 |
| `B031` | Breaking the Model Context Protocol | 2026 | 230 | 20 | 15 | 0 | 0 | 20 | A02, A05, A08 |
| `B032` | State-space modeling (survey) | 2026 | 25 | 14 | 12 | 3 | 5 | 9 | A01, A04, A05, A06 |
| `B033` | AI-Generated Image and Video Synthesis | 2026 | 250 | 26 | 21 | 2 | 0 | 26 | A04, A05, A06, A07, A08 |
| `B034` | Accelerating Deep Neural Networks | 2026 | 149 | 60 | 47 | 1 | 13 | 47 | A01, A02, A03, A04, A05, A06, A07, A08 |
| `B035` | AI at the Edge | 2023 | 260 | 25 | 19 | 4 | 1 | 24 | A02, A03, A06, A07, A08 |
| `B036` | Modern Time Series Forecasting with Python | 2026 | 788 | 30 | 27 | 2 | 5 | 25 | A01, A02, A03, A04, A05, A07, A08 |
| `B037` | Engineering a Compiler (3rd Ed.) | 2023 | 352 | 41 | 18 | 15 | 27 | 14 | A02 |
| `B038` | Probabilistic ML: An Introduction | 2022 | 1078 | 141 | 136 | 4 | 49 | 92 | A01, A02, A03, A04, A05, A06, A07, A08 |
| `B039` | Mathematics for Computer Science | 2015 | 441 | 42 | 24 | 11 | 14 | 28 | A01, A02, A03, A04 |
| `B040` | Probabilistic ML: Advanced Topics | 2023 | 1709 | 137 | 116 | 15 | 52 | 85 | A01, A02, A03, A04, A05, A06, A07, A08 |

*Nota:* La suma de temas únicos por libro supera el total global de temas tocados (`348`) porque un mismo tema puede recibir referencias de múltiples obras nuevas. Las `11/11` obras aportaron correspondencias verificadas (`40/40` obras reales vinculadas).

## 5. Profundidad bibliográfica (respetando decisión estratégica `#6067`)

De acuerdo con `#6067`, **no** se replicó ni inventó evaluación 4D exhaustiva para `B032–B040` ni para `B002–B029`. En `profundidad_referencias_b030_b040.csv` y `resumen_cobertura_temas.csv` se distingue explícitamente:

### 5.1 Distribución de profundidad en las `568` correspondencias nuevas (`B030–B040`)

- **`profunda/matematica`:** 121 correspondencias
- **`amplia/estructurada`:** 183 correspondencias
- **`intermedia/aplicada`:** 187 correspondencias
- **`introductoria/conceptual`:** 77 correspondencias

### 5.2 Profundidad consolidada máxima por tema (`577` evaluables)

- **`amplia/estructurada`:** 115 temas
- **`cobertura_estructural: completa`:** 109 temas
- **`profunda/matematica`:** 102 temas
- **`intermedia/aplicada`:** 100 temas
- **`sin_cobertura`:** 95 temas
- **`introductoria/conceptual`:** 31 temas
- **`cobertura_estructural: parcial`:** 25 temas

*(Los puntajes 4D persistidos se citan textualmente **solo por coincidencia exacta de `seccion_id`** —sin fallback de capítulo— en las 3 obras que los poseen: `B001`, `B030` y `B031`, totalizando **51 temas** con vinculación 4D exacta y pertinente.)*

## 6. Transiciones de estado (`B001–B029 → B001–B040`)

### 6.1 `sin_cobertura` → `completa` (27 temas)

| `tema_id` | Tema | Materia | Etapa | Libros nuevos |
|---|---|---|---|---|
| `A01-M01-T02` | lógica | A01-M01 | `ON_DEMAND` | B039 |
| `A01-M01-T07` | demostraciones (desarrollo propuesto de la asignatura) | A01-M01 | `ON_DEMAND` | B039 |
| `A02-M11-X01` | Autómatas finitos deterministas | A02-M11 | `DEFERRED` | B037 |
| `A02-M11-X02` | Autómatas finitos no deterministas | A02-M11 | `DEFERRED` | B037 |
| `A02-M11-X05` | Gramáticas libres de contexto | A02-M11 | `DEFERRED` | B037 |
| `A02-M12-X02` | Sistemas de tipos | A02-M12 | `DEFERRED` | B037 |
| `A02-M12-X03` | Ámbito y bindings | A02-M12 | `DEFERRED` | B037 |
| `A02-M12-X06` | Gestión de memoria en lenguajes | A02-M12 | `DEFERRED` | B037 |
| `A02-M17-X01` | Análisis léxico | A02-M17 | `DEFERRED` | B037 |
| `A02-M17-X02` | Análisis sintáctico | A02-M17 | `DEFERRED` | B037 |
| `A02-M17-X03` | Análisis semántico | A02-M17 | `DEFERRED` | B037 |
| `A02-M17-X04` | Representación intermedia | A02-M17 | `DEFERRED` | B037 |
| `A02-M17-X05` | Optimización de código | A02-M17 | `DEFERRED` | B037 |
| `A02-M17-X06` | Generación de código | A02-M17 | `DEFERRED` | B037 |
| `A02-M18-X01` | Lógica proposicional y de predicados | A02-M18 | `DEFERRED` | B039 |
| `A02-M18-X02` | Sistemas de transición | A02-M18 | `DEFERRED` | B039 |
| `A02-M18-X03` | Invariantes | A02-M18 | `DEFERRED` | B039 |
| `A03-M22-T03` | Naive Bayes | A03-M22 | `E1` | B038, B040 |
| `A03-M22-T04.02` | QDA | A03-M22 | `E1` | B038 |
| `A03-M24-T06` | Bayesian Neural Networks | A03-M24 | `E4-RLB` | B038, B040 |
| `A03-M25-T13` | imitación | A03-M25 | `E4-RLB` | B040 |
| `A03-M25-T17` | model-based RL | A03-M25 | `E4-RLB` | B040 |
| `A04-M29-T11` | dinámica de estados | A04-M29 | `E3` | B032 |
| `A04-M29-T18` | Comparación sistemática SSM/Transformer (Berkeley) | A04-M29 | `E3` | B032, B034 |
| `A04-M32-T04` | meta-learning | A04-M32 | `E3` | B038, B040 |
| `A07-M52-T13.02` | Inferencia causal | A07-M52 | `E5` | B040 |
| `A07-M53-T04` | calibración | A07-M53 | `E5` | B038, B040 |

### 6.2 `sin_cobertura` → `completa_combinada` (2 temas)

| `tema_id` | Tema | Materia | Etapa | Libros nuevos |
|---|---|---|---|---|
| `A01-M01-T03` | relaciones | A01-M01 | `ON_DEMAND` | B039 |
| `A06-M49-T13` | TinyML | A06-M49 | `E4-SYS` | B035 |

### 6.3 `sin_cobertura` → `parcial` (28 temas)

| `tema_id` | Tema | Materia | Etapa | Libros nuevos |
|---|---|---|---|---|
| `A01-M02-T11` | mínimos cuadrados ponderados | A01-M02 | `E0` | B038, B040 |
| `A01-M04-T01` | ODE | A01-M04 | `ON_DEMAND` | B032, B040 |
| `A01-M04-T02` | SDE | A01-M04 | `ON_DEMAND` | B040 |
| `A02-M10-T02.01` | Diseño de algoritmos | A02-M10 | `ON_DEMAND` | B039 |
| `A02-M10-T02.02` | Análisis de algoritmos | A02-M10 | `ON_DEMAND` | B039 |
| `A02-M10-T03` | complejidad | A02-M10 | `ON_DEMAND` | B039 |
| `A02-M11-X04` | Lenguajes regulares | A02-M11 | `DEFERRED` | B037 |
| `A02-M11-X08` | Decidibilidad | A02-M11 | `DEFERRED` | B039 |
| `A02-M12-X01` | Sintaxis y semántica | A02-M12 | `DEFERRED` | B037 |
| `A02-M13-T04` | NPU | A02-M13 | `ON_DEMAND` | B035 |
| `A02-M13-T06` | arquitectura computacional | A02-M13 | `ON_DEMAND` | B035, B037 |
| `A02-M18-X06` | Verificación de programas | A02-M18 | `DEFERRED` | B039 |
| `A03-M23-T01` | PAC | A03-M23 | `E1` | B034, B038, B040 |
| `A03-M25-T06` | punto fijo | A03-M25 | `E4-RLB` | B040 |
| `A03-M25-T14` | behavioral cloning | A03-M25 | `E4-RLB` | B040 |
| `A04-M29-T15` | Arquitecturas híbridas Transformer/SSM | A04-M29 | `E3` | B032 |
| `A05-M33-T05` | parsing | A05-M33 | `E4-LLM` | B040 |
| `A05-M36-T07` | Generación de video | A05-M36 | `E4-GEN` | B033, B040 |
| `A05-M37-T10` | rectified flow | A05-M37 | `E4-GEN` | B040 |
| `A05-M37-T15` | diffusion language models | A05-M37 | `E4-GEN` | B040 |
| `A05-M37-T17` | destilación de modelos generativos (UNIST) | A05-M37 | `E4-GEN` | B033, B040 |
| `A06-M49-T14` | on-device fine-tuning | A06-M49 | `E4-SYS` | B035 |
| `A06-M49-T15.01` | Aceleración de modelos de video | A06-M49 | `E4-SYS` | B033 |
| `A07-M53-T10` | machine unlearning | A07-M53 | `E5` | B034 |
| `A07-M53-T13` | evaluación temporal | A07-M53 | `E5` | B033, B036 |
| `A07-M53-T19` | OOD Detection (Yonsei) | A07-M53 | `E5` | B030, B040 |
| `A08-M55-X02` | Datos de sensores industriales | A08-M55 | `DEFERRED` | B035, B036 |
| `A08-M55-X05` | Mantenimiento predictivo | A08-M55 | `DEFERRED` | B036 |

### 6.4 `parcial` → `completa` (31 temas)

| `tema_id` | Tema | Materia | Etapa | Libros nuevos |
|---|---|---|---|---|
| `A01-M01-T01` | Conjuntos | A01-M01 | `ON_DEMAND` | B039 |
| `A01-M01-T05` | combinatoria | A01-M01 | `ON_DEMAND` | B039 |
| `A01-M01-T06` | grafos | A01-M01 | `ON_DEMAND` | B039 |
| `A01-M03-T09` | VJP | A01-M03 | `E0` | B038, B040 |
| `A01-M04-T06` | transporte óptimo | A01-M04 | `ON_DEMAND` | B040 |
| `A01-M05-T09` | cadenas de Markov | A01-M05 | `E0` | B039, B040 |
| `A01-M06-T01` | Inferencia | A01-M06 | `E1` | B038, B040 |
| `A01-M06-T05.01` | Análisis estadístico | A01-M06 | `E1` | B036, B038, B040 |
| `A01-M06-T05.02` | Incertidumbre predictiva | A01-M06 | `E1` | B040 |
| `A01-M07-T03` | información mutua | A01-M07 | `E1` | B038, B040 |
| `A02-M11-X03` | Expresiones regulares | A02-M11 | `DEFERRED` | B037 |
| `A03-M21-T03` | selección de características | A03-M21 | `E1` | B036, B040 |
| `A03-M22-T04.01` | LDA | A03-M22 | `E1` | B038 |
| `A03-M22-T05` | KNN | A03-M22 | `E1` | B038 |
| `A04-M29-T10` | SSM | A04-M29 | `E3` | B032, B034 |
| `A04-M31-T13` | Geometría de representaciones | A04-M31 | `E3` | B040 |
| `A04-M31-T15` | Colapso de representaciones | A04-M31 | `E3` | B040 |
| `A04-M31-T16` | conocimiento previo | A04-M31 | `E3` | B038, B040 |
| `A04-M32-T07` | test-time adaptation | A04-M32 | `E3` | B040 |
| `A04-M32-T08` | catastrophic forgetting | A04-M32 | `E3` | B040 |
| `A05-M37-T06` | difusión continua | A05-M37 | `E4-GEN` | B033, B040 |
| `A05-M37-T16` | Aceleración de difusión (POSTECH) | A05-M37 | `E4-GEN` | B033, B040 |
| `A05-M41-T03` | SSM/Mamba | A05-M41 | `ON_DEMAND` | B032, B034 |
| `A07-M52-T01` | XAI | A07-M52 | `E5` | B030, B040 |
| `A07-M52-T13.01` | Intervención causal | A07-M52 | `E5` | B040 |
| `A07-M53-T05` | incertidumbre | A07-M53 | `E5` | B040 |
| `A07-M53-T06` | Generalización fuera de distribución (OOD) | A07-M53 | `E5` | B040 |
| `A07-M53-T11` | evaluación de representaciones | A07-M53 | `E5` | B040 |
| `A07-M53-T12.01` | Fidelidad generativa | A07-M53 | `E5` | B033, B040 |
| `A07-M53-T12.02` | Diversidad generativa | A07-M53 | `E5` | B033, B040 |
| `A08-M59-X06` | Regulación de IA y jurisdicciones | A08-M59 | `DEFERRED` | B030 |

### 6.5 `parcial` → `completa_combinada` (4 temas)

| `tema_id` | Tema | Materia | Etapa | Libros nuevos |
|---|---|---|---|---|
| `A01-M01-T04` | funciones | A01-M01 | `ON_DEMAND` | B039 |
| `A04-M29-T13` | Mamba | A04-M29 | `E3` | B032, B034 |
| `A06-M44-T05` | operadores diferenciables | A06-M44 | `E2` | B038, B040 |
| `A06-M49-T06` | sparsity | A06-M49 | `E4-SYS` | B034 |

### 6.6 Temas ya cubiertos enriquecidos sin cambio de estado

- **`completa` enriquecidos:** 207 temas
- **`parcial` enriquecidos (mantienen estado `parcial`):** 49 temas

## 7. Brechas bibliográficas restantes (`sin_cobertura`: 95 temas)

Distribución de los `95` temas sin cobertura por etapa pedagógica `v1.3`:

- `E0`: **1** temas
- `E1`: **2** temas
- `E2`: **4** temas
- `E3`: **5** temas
- `E4-RLB`: **1** temas
- `E4-CVM`: **23** temas
- `E4-GEN`: **5** temas
- `E4-LLM`: **3** temas
- `E4-SYS`: **4** temas
- `E5`: **10** temas
- `ON_DEMAND`: **15** temas
- `DEFERRED`: **22** temas

### A01 (1 temas sin cobertura)

- **A01-M03 (Cálculo diferencial, integral y matricial)** (1): `A01-M03-T03` integrales (`E0`)

### A02 (11 temas sin cobertura)

- **A02-M10 (Estructuras de datos y algoritmos)** (1): `A02-M10-T04` algoritmos avanzados (`ON_DEMAND`)
- **A02-M11 (Autómatas y lenguajes formales)** (2): `A02-M11-X06` Autómatas de pila (`DEFERRED`); `A02-M11-X07` Máquinas de Turing (`DEFERRED`)
- **A02-M12 (Teoría de lenguajes de programación)** (2): `A02-M12-X04` Paradigmas de programación (`DEFERRED`); `A02-M12-X05` Semántica operacional (`DEFERRED`)
- **A02-M14 (Sistemas operativos y programación de sistemas)** (3): `A02-M14-T01` Procesos del sistema operativo (`ON_DEMAND`); `A02-M14-T02` Gestión de memoria del sistema operativo (`ON_DEMAND`); `A02-M14-T04` programación de sistemas (`ON_DEMAND`)
- **A02-M15 (Computación paralela)** (1): `A02-M15-T01` Multicore (`ON_DEMAND`)
- **A02-M18 (Fundamentos matemáticos y verificación formal)** (1): `A02-M18-X05` Demostración de teoremas (`DEFERRED`)
- **A02-M19 (Seguridad informática y privacidad)** (1): `A02-M19-X01` Confidencialidad, integridad y disponibilidad (`DEFERRED`)

### A03 (4 temas sin cobertura)

- **A03-M20 (Fundamentos de inteligencia artificial)** (2): `A03-M20-T02` búsqueda (`ON_DEMAND`); `A03-M20-T06` modelos neuro-simbólicos (`ON_DEMAND`)
- **A03-M21 (Ciencia de datos, minería de datos y Big Data)** (1): `A03-M21-T04.02` Minería de datos (`E1`)
- **A03-M25 (Reinforcement Learning)** (1): `A03-M25-T18` multitask RL (`E4-RLB`)

### A04 (8 temas sin cobertura)

- **A04-M27 (Teoría y entrenamiento avanzado de Deep Learning)** (2): `A04-M27-T09` Muon (`E2`); `A04-M27-T11` μP (`E2`)
- **A04-M28 (Arquitecturas convolucionales y secuenciales)** (1): `A04-M28-T10` Neural Turing Machines (`E2`)
- **A04-M29 (Transformers y arquitecturas modernas)** (2): `A04-M29-T14` Visual Mamba (`E3`); `A04-M29-T20` verificación de máscaras (CMU) (`E3`)
- **A04-M32 (Adaptación y aprendizaje continuo)** (3): `A04-M32-T09` test-time prompt tuning (`E3`); `A04-M32-T10` dynamic prefix weighting (`E3`); `A04-M32-T11` probabilistic prompting (`E3`)

### A05 (35 temas sin cobertura)

- **A05-M33 (Natural Language Processing)** (2): `A05-M33-T06` correferencia (`E4-LLM`); `A05-M33-T11` Neural Dependency Parsing (`E4-LLM`)
- **A05-M34 (LLM y modelos fundacionales)** (1): `A05-M34-T14` decodificación contrastiva (`E4-LLM`)
- **A05-M37 (Diffusion Models y Flow Matching)** (5): `A05-M37-T07` DPM-Solver (`E4-GEN`); `A05-M37-T09` score distillation (`E4-GEN`); `A05-M37-T12` DiT (`E4-GEN`); `A05-M37-T13` muestreo paralelo (`E4-GEN`); `A05-M37-T14` feature reuse (`E4-GEN`)
- **A05-M40 (Comprensión y procesamiento de video)** (9): `A05-M40-T02.01` Point tracking (`E4-CVM`); `A05-M40-T04` Reconocimiento de acciones (`E4-CVM`); `A05-M40-T05` Segmentación de acciones (`E4-CVM`); `A05-M40-T06` anticipación de acciones (`E4-CVM`); `A05-M40-T07` event boundaries (`E4-CVM`); `A05-M40-T08` temporal localization (`E4-CVM`); `A05-M40-T09` video summarization (`E4-CVM`); `A05-M40-T10` Video QA (`E4-CVM`); `A05-M40-T12` superresolución temporal (`E4-CVM`)
- **A05-M41 (Machine Learning para series temporales)** (4): `A05-M41-T01` Time series foundation models (`ON_DEMAND`); `A05-M41-T02` Transformers temporales (`ON_DEMAND`); `A05-M41-T04` channel masking (`ON_DEMAND`); `A05-M41-T06` adaptación de señales (`ON_DEMAND`)
- **A05-M42 (Visión 3D y representaciones neuronales)** (5): `A05-M42-T01` Nubes de puntos (`E4-CVM`); `A05-M42-T02` PointNet (`E4-CVM`); `A05-M42-T04` Gaussian Splatting (`E4-CVM`); `A05-M42-T06` Moving Least Squares (`E4-CVM`); `A05-M42-T07` Marching Squares (`E4-CVM`)
- **A05-M43 (Multimodal Machine Learning)** (9): `A05-M43-T03` tensor fusion (`E4-CVM`); `A05-M43-T09` audio-video (`E4-CVM`); `A05-M43-T10` co-learning (`E4-CVM`); `A05-M43-T11` distillation cross-modal (`E4-CVM`); `A05-M43-T12` razonamiento modular (`E4-CVM`); `A05-M43-T13` cuantificación (`E4-CVM`); `A05-M43-T14` omni any-to-any (`E4-CVM`); `A05-M43-T15` post-training multimodal (`E4-CVM`); `A05-M43-T16` Agentes multimodales (POSTECH) (`E4-CVM`)

### A06 (11 temas sin cobertura)

- **A06-M44 (Diseño e implementación de frameworks neuronales)** (1): `A06-M44-T14` Implementación de operadores tensoriales (UNIST) (`E2`)
- **A06-M47 (Dispositivos semiconductores para IA)** (6): `A06-M47-X01` Física de semiconductores (`DEFERRED`); `A06-M47-X02` Diodos y transistores MOSFET (`DEFERRED`); `A06-M47-X03` Tecnología CMOS (`DEFERRED`); `A06-M47-X04` Memorias semiconductoras (`DEFERRED`); `A06-M47-X05` Consumo y disipación térmica (`DEFERRED`); `A06-M47-X06` Dispositivos para computación en memoria (`DEFERRED`)
- **A06-M48 (Entrenamiento distribuido y eficiente)** (2): `A06-M48-T03` gradient compression (`E4-SYS`); `A06-M48-T05` adaptive batching (`E4-SYS`)
- **A06-M49 (Optimización de modelos y Edge AI)** (2): `A06-M49-T04.03` Zero-shot quantization (`E4-SYS`); `A06-M49-T12` reducción de tokens visuales (`E4-SYS`)

### A07 (6 temas sin cobertura)

- **A07-M52 (Interpretabilidad, causalidad e ingeniería inversa)** (5): `A07-M52-T02` LRP (`E5`); `A07-M52-T09` SAE (`E5`); `A07-M52-T10` steering (`E5`); `A07-M52-T11` dictionary-based interpretability (`E5`); `A07-M52-T15` weight-space learning (`E5`)
- **A07-M53 (Evaluación, robustez y seguridad de IA)** (1): `A07-M53-T14` Evaluación de Video-LLM (`E5`)

### A08 (19 temas sin cobertura)

- **A08-M54 (Scientific Machine Learning)** (4): `A08-M54-T01` PINN (`ON_DEMAND`); `A08-M54-T02` Deep Neural Operators (`ON_DEMAND`); `A08-M54-T03` Fourier Neural Operators (`ON_DEMAND`); `A08-M54-T05` restricciones físicas (`ON_DEMAND`)
- **A08-M55 (IA aplicada a ingeniería)** (2): `A08-M55-X01` Modelado de sistemas físicos (`DEFERRED`); `A08-M55-X06` Validación física de modelos (`DEFERRED`)
- **A08-M57 (Interacción humano-computadora)** (4): `A08-M57-X01` Diseño centrado en usuarios (`DEFERRED`); `A08-M57-X02` Usabilidad (`DEFERRED`); `A08-M57-X03` Accesibilidad (`DEFERRED`); `A08-M57-X04` Prototipado (`DEFERRED`)
- **A08-M58 (Sistemas multiagente y computación social)** (4): `A08-M58-X02` Coordinación y comunicación (`DEFERRED`); `A08-M58-X03` Cooperación y competencia (`DEFERRED`); `A08-M58-X04` Sistemas multiagente distribuidos (`DEFERRED`); `A08-M58-X05` Simulación social (`DEFERRED`)
- **A08-M60 (Metodología de investigación y proyecto integrador)** (5): `A08-M60-T01` Lectura científica (`E1`); `A08-M60-T05` reproducción de papers (`E5`); `A08-M60-T07` investigación individual (`E5`); `A08-M60-T08` capstone (`E5`); `A08-M60-T09` tesis (`E5`)

## 8. Verificaciones clave, homónimos descartados y hallazgos técnicos

- **Integridad de línea base:** Los `1.103` enlaces reales de T6.4 (`B001–B029`) pasaron validación `missing_sec=0` y `page_diffs=0` contra la base SQLite de 40 obras y fueron preservados bit a bit (incluidas las `121` filas históricas de capítulo con `seccion_id` vacío; `0` duplicados por clave completa `(tema_id, libro_id, capitulo_id, seccion_id)`).
- **Unicidad de lectura `principal` y criterio de verificación consolidada:** Exactamente `1` fila `principal` en cada uno de los `482` temas cubiertos y `0` en los `95` `sin_cobertura`. Solo se asignó `principal` desde `B030–B040` en los `57` temas que antes eran `sin_cobertura`. `estado_verificacion_consolidado` refleja estrictamente el estado de la lectura `principal` (en `sin_cobertura`, el de su fila única `no_aplica`): **`206` `verificada_lectura`, `371` `verificada_estructura`, `31` `no_aplica`**, preservando de forma independiente el `estado_verificacion` de cada referencia complementaria (`531` filas `verificada_lectura` y `1.235` `verificada_estructura`).
- **Criterio aprobado para `completa_combinada` (`6` temas):** Se conserva `completa_combinada` tanto para combinaciones de secciones del mismo libro (`A01-M01-T03` en `B039`, `A06-M49-T13` en `B035`) como entre libros distintos (`A01-M01-T04`, `A04-M29-T13`, `A06-M44-T05`, `A06-M49-T06`) cuando conjuntamente cubren el alcance curricular del tema.
- **Atribución 4D exacta (sin fallback de capítulo):** De los **`84` temas** que inicialmente mostraban `4D persistida` (`40` solo exactos + **`11` mixtos** con enlace exacto y otro enlace por fallback + **`33` solo por fallback**): se limpiaron las **`44` entradas con fallback de capítulo (`50` ocurrencias de fila)**. En los `33` temas que *únicamente* tenían fallback se retiró completamente la línea `4D persistida` (`84 − 33 = 51`), y en los **`11` temas mixtos** se removió el `K` ajeno del fallback conservando únicamente su vinculación exacta por `seccion_id`. Resultado final: **`51` temas** (`40 + 11`) con `4D persistida (sección exacta)` pertinente en `B001`, `B030` y `B031` (`#6067` respetada).
- **Resolución de `35` discrepancias de paginación en `fuente_evidencia` contra fuentes originales (`document_pages`):** `8` citas fueron corregidas/precisadas directamente (incluyendo el error `A02-M17-X04` / `B037-C004`: `p. 279` → `p. 185`; `A01-M01-T04`: `pp. 96-97`; `A03-M22-T03`: `p. 198`; y `5` aclaraciones de página introductoria/Tabla 7.3), y `27` continuaciones legítimas de `+1` página fueron verificadas en el texto fuente y etiquetadas como `[cont. verif. en fuente; inv=X-Y]` conservando sin cambios los límites exportados del inventario SQLite.
- **Paginación impresa en obras reflowed:** Se acepta la ausencia justificada de `pagina_impresa` en `B035` (`25` filas) y `B036` (`30` filas), manteniendo páginas físicas completas y verificadas (`0` vacías, `0` invertidas), consistente con el criterio histórico de T6.4 (`B024`/`B025`).
- **Calibración probabilística (`A07-M53-T04`) finalmente cerrada (`SC → C`):** Verificada lectura de `B040-C014-S002-S002` (pp. 612–616: ECE, MCE, reliability diagrams, Platt/matrix/temperature scaling, histogram binning, isotonic regression, label smoothing, calibración bayesiana) + `B038-C017-S003-S005` (Platt scaling para SVMs).
- **Inferencia causal (`A07-M52-T13.02`) cerrada (`SC → C`):** `B040-C036` (`36 Causality`, pp. 1213–1261).
- **Machine unlearning (`A07-M53-T10`) acotado honestamente (`SC → P`):** `B034-C009-S002-S003` (negación de task vectors, Ilharco et al. 2023); no cubre SISA/GDPR ni auditoría forget-set.
- **Homónimos descartados explícitamente:** `B037` compilación/tilings/DFS clásicos vs ML/GPU; `B040-C029` SSMs probabilísticos (Kalman/HMM) vs S4/Mamba; `B040` p. 849 `VIM` vs Visual Mamba; `B040` p. 1284 mención bibliográfica `LRP`; `B040` `Variational pruning` vs poda de pesos; `B034` `Prompt Compression` vs reducción de tokens visuales; `B031` `"Causal Invariants"` (HMAC ledger) vs inferencia causal; `B033` `GEN-HAR` (IMU sensores) vs reconocimiento de acciones en video; `B032` agradecimiento `"Neuro-Symbolic"`; `B039` `"LCM"` (mínimo común múltiplo); `B030`/`B031` `0` coincidencias de tríada CIA (`A02-M19-X01` sigue `SC`).
- **Hallazgo técnico SQLite FTS5:** En el índice SQLite FTS5 de búsqueda, `chunks_fts` usa `content_rowid='rowid'`, por lo que los joins deben hacerse por `document_chunks.rowid = chunks_fts.rowid` (no por `document_chunks.id` UUID). Todas las verificaciones negativas de los `95` `sin_cobertura` se corroboraron sobre texto completo de `document_pages`.

## 9. Integridad de archivos y artefactos generados

**Archivos preservados sin modificar (SHA-256 verificados):**
- `Programa_IA_temas_v1.3.csv`: `8d25293d5c319e2485a17fbd4bbf8d0b944b37d98361941f735c1b028062c5bf`
- `Programa_IA_temas_v1.2.csv`: `b8092c4b35cb0dc30fb7e0471de5926d7008fdacb0fbb431e473fee3ce08294e`
- `odd/outputs/t6-2/correspondencias_curriculo_biblioteca.csv`: `882c393996390e0720a091d77ea80827e18eb25d60de0bf6f7fadb16f225fefa`
- `odd/outputs/t6-4/correspondencias_curriculo_biblioteca.csv`: `ed36a4e8385e6d8c3d55f363d3656dbc3b4f70a44492a02869e5e0bd2f94dd09`

**Nuevos artefactos generados en `odd/outputs/t6-4-v13-b040/` (UTF-8 con BOM en CSVs):**
- `correspondencias_curriculo_biblioteca.csv` (`1.766` filas de datos, `19` columnas — contrato idéntico a T6.2/T6.4).
- `resumen_cobertura_temas.csv` (`608` filas de datos, `29` columnas — `21` columnas exactas de `v1.3` + `5` columnas T6.4 + `3` columnas de profundidad/delta).
- `profundidad_referencias_b030_b040.csv` (`568` filas de datos, `13` columnas — profundidad y evidencia detallada por enlace nuevo).
- `resumen_ejecutivo_t64_v13_b040.md` (este informe).

**Estado de integración en `ai-learning`:** Al cierre de la etapa de contraste en LLM Wiki ningún archivo de `ai-learning` fue modificado; la etapa quedó **CERRADA Y APROBADA DEFINITIVAMENTE** (`2026-12-25`). Esta copia pública preserva íntegramente las métricas y decisiones aprobadas (rutas locales absolutas normalizadas; entregable fuente SHA-256: `ce5dbfcda714dc515bf3afd63cbd7e552030027305d5bd11bdf9853ead27a396`). En su integración en `ai-learning` se respetan:
1. Mantener `Programa_IA_temas_v1.3.csv` intacto y `completa_combinada` (`6` temas: `2` mismo libro + `4` multi-libro).
2. Mantener `estado_verificacion_consolidado` alineado con la lectura `principal` y la verificación independiente por fila.
3. Mantener `#6067` (sin inventar 4D en `B002–B029`/`B032–B040`; 4D exacto por `seccion_id` solo en `B001`/`B030`/`B031`) y aceptar paginación impresa ausente en obras reflowed (`B024`, `B025`, `B035`, `B036`).
4. **Requisitos de compatibilidad en `ai-learning` (`web/src/lib/curriculum.ts`):**
   - Ampliar `export type TipoCobertura` (L21) para incluir **`'completa_combinada'`** (actualmente `'completa' | 'parcial' | 'sin_cobertura'`).
   - Actualizar `expectedCounts` (L988–L1011): `correspondenciasBibliograficas: 1255 → 1766`, `correspondenciasConLibro: 1103 → 1671`, `correspondenciasSinCobertura: 152 → 95`, `librosReferenciados: 29 → 40`, `temasCoberturaCompleta: 316 → 374` (y añadir `temasCoberturaCompletaCombinada: 6`, o distinguir `380` = `C+CC`), `temasCoberturaParcial: 109 → 102`, `temasSinCobertura: 152 → 95` (los otros `13` conteos estructurales de `v1.3` permanecen iguales).
   - Actualizar `programa/catalogo_bibliografico.csv` (`29 → 40` obras, metadatos públicos únicamente) y `web/tests/curriculum.test.ts`; las `8` columnas extra de `resumen_cobertura_temas.csv` no rompen el parseo por nombre.
