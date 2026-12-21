# S3 — Piloto vertical de secuenciación (`E0 + E1`): decisiones, validaciones y métricas

- **Estado:** S3 completada y validada (`ERRORS=0`, `0` ciclos, `0` violaciones intra-módulo, `0` aristas inversas `E1 → E0`). Pendiente de aprobación explícita antes de iniciar S4.
- **Entregable parcial:** `secuencia_temas.csv` (`106` filas: `102` temas evaluables + `4` agrupadores preservados; `19,134` bytes, UTF-8 BOM, SHA-256 `b6846e2a65f5e0f680b2cd8e74d7bddfc7e7e49018be46c334b7e28bbfb3cd1d`).
- **Pendientes para S4–S6:** `475` temas evaluables + `27` agrupadores (`502` filas).
- **Engram:** `0` escrituras (todas las decisiones de AI Learning permanecen dentro de `~/Desktop/ai-learning/programa/itinerario/`).

## 1. Distribución exacta de los `102` temas evaluables de S3

- **`E0` (`42` temas):** `M-A02-M09` (`10`), `M-A01-M02` (`13`), `M-A01-M03` (`10`), `M-A01-M05` (`9`).
- **`E1` (`60` temas):** `M-A01-M06` (`6`), `M-A01-M07` (`4`), `M-A01-M08-A` (`4`), `M-A03-M21` (`6`), `M-A03-M22` (`25`), `M-A03-M23` (`8`), `M-A07-M53-A` (`3`), `M-A08-M60-A` (`4`).
- **Agrupadores incluidos en esta versión parcial (`4`):** `A01-M06-T05`, `A03-M21-T04`, `A03-M22-T01`, `A03-M22-T04`. *(El agrupador `A01-M08-T05` divide sus dos hijos entre `M-A01-M08-A` y `M-A01-M08-B`, por lo que se registrará en S6 con `etapa_id=no_aplica`.)*
- **Por rol (`rol_tema`):** `teoria=68`, `practica=25`, `evaluacion=7`, `investigacion=2`.
- **Por prioridad pedagógica:** `critica=41`, `alta=43`, `media=17`, `baja_diferida=1` (`A03-M21-T04.02` minería clásica de datos).
- **Por estado de recurso (`estado_recurso`):** `cubierto=74`, `parcial=21`, `hueco_nucleo_por_cubrir=7`.

## 2. Asignación individual de temas en las `3` materias divididas que tocan `E0–E1`

| Materia | Asignados en S3 (Submódulo `A`, `E1`) | Reservados para `B` (S5–S6) |
|---|---|---|
| `A01-M08` | `M-A01-M08-A` (`4`): `T06` (descenso de gradiente), `T05.01` (1.er orden), `T07` (estocásticos), `T08` (convergencia) | `M-A01-M08-B` (`5`, S6/`ON_DEMAND`): `T01`, `T02`, `T03`, `T04`, `T05.02` + agrupador `A01-M08-T05` |
| `A07-M53` | `M-A07-M53-A` (`3`): `T02` (métricas eval. IA), `T03` (validación offline), `T01` (análisis de errores) | `M-A07-M53-B` (`17`, S5/`E5`): `T04–T19` + agrupador `A07-M53-T12` |
| `A08-M60` | `M-A08-M60-A` (`4`): `T01` (lectura científica), `T02` (diseño exp.), `T03` (reproducibilidad), `T06` (documentación) | `M-A08-M60-B` (`5`, S5/`E5`): `T04`, `T05`, `T07`, `T08`, `T09` |

## 3. Dependencias y hallazgo micro vs. macro

- **Aristas en S3:** `107` obligatorias (`76` intra-módulo + `31` inter-módulo), `107` recomendadas, `4` relaciones temáticas validadas (`A02-M09-T08 ↔ A03-M21-T02`; `A01-M07-T02 → A04-M26-T07`; `A01-M08-T06 → A04-M27-T06`). `0` ciclos; `8` niveles topológicos (`0` a `7`).
- **`0` aristas obligatorias inversas (`E1 → E0`).**
- **11 aristas micro inter-módulo más finas que el DAG macro de S2 (sin modificar `etapas_y_modulos.csv`):**
  - Dentro de `E0`: `A02-M09-T02` (NumPy) → `A01-M02-T13` (operaciones matriciales eficientes); `A01-M02-T02` (matrices) → `A01-M03-T05/T06/T08` (jacobianos, hessianos, derivadas matriciales).
  - De `E0` (`M-A01-M05`) y `E1` (`M-A01-M06`) hacia temas puntuales de `M-A03-M22`: `Bayes` → `Naive Bayes`/`LDA`; `covarianza` → `LDA`/`PCA`/`GMM`; `distribuciones` → `GMM`; `MLE` → `EM`. *Esto confirma que `M-A03-M22` puede arrancar con regresión/clasificación sin esperar a toda la estadística o probabilidad, mientras sus temas probabilísticos puntuales respetan sus prerrequisitos micro.*

## 4. Temas `sin_cobertura` dentro de S3 (`7`, prioridad intacta)

`A01-M02-T11` (`media`), `A01-M03-T03` (`alta`), `A03-M21-T04.02` (`baja_diferida` por relevancia, no por cobertura), `A03-M22-T03` (`media`), `A03-M22-T04.02` (`media`), `A03-M23-T01` (`media`), `A08-M60-T01` (`critica`). Ninguno perdió prioridad ni posición por ausencia de libro en T6.2.

## 5. Verificación SHA-256 (originales + S2 intactos)

- `Programa_IA_temas_v1.2.csv`: `OK` (`b8092c4b35cb0dc30fb7e0471de5926d7008fdacb0fbb431e473fee3ce08294e`)
- `correspondencias_curriculo_biblioteca.csv`: `OK` (`882c393996390e0720a091d77ea80827e18eb25d60de0bf6f7fadb16f225fefa`)
- `resumen_cobertura_temas.csv`: `OK` (`e56a7bb429402f36529f11b77c54cffd64ebd6aeefde1734706b936f71880ff8`)
- `resumen_ejecutivo_t62.md`: `OK` (`ec6d861c0d36068772f15566c8013d85b5cb7e347638edf1c295e55d38d22d42`)
- `itinerario/etapas_y_modulos.csv`: `OK` (`15876ca58454176cf03c665dae29012422a79249791ad021cf907ab1ea04664d`)

## 6. Métricas reales de ejecución de S3

- **Ventana total (primera inspección → validación final):** `2026-12-21T00:04:06Z` → `2026-12-21T00:05:16Z` = **`70.2 s` (`~1.17 min`)** (excluye la redacción de este informe y la respuesta final).
- **Interrupciones identificables:** `0`.
- **Tiempo de generación Python:** `0.0057 s`.
- **Tiempo de validación automática:** `0.0011 s` (+ auditoría micro vs. macro adicional < `0.1 s`).
- **Llamadas MCP (`llmwiki` / `engram`):** `0` / `0`.
- **Errores / reintentos en generación:** `0`.
- **Unidades procesadas:** `12` módulos (`102` temas evaluables + `4` agrupadores = `106` filas; `107` hard + `107` soft + `4` rel).
- **Consumo de tokens:** `N/D` (sin telemetría expuesta).

## 7. Limitaciones y decisiones pendientes

- Los catálogos `Rxxx`/`Pxx` y syllabi universitarios originales continúan sin localizar (no se inventó su contenido).
- `A01-M08-T04` (dualidad, en `M-A01-M08-B`/S6) y `A04-M26-T07`/`A04-M27-T06` (en S4) aparecen referenciados únicamente como `recomendado` o `relacionado` (no como `obligatorio`), por lo que no bloquean S3.
