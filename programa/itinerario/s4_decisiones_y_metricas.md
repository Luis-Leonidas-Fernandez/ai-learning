# S4 — Secuenciación de `E2 + E3`: decisiones, validaciones, esquema `v1.3` y métricas

- **Estado:** S4 completada y validada (`ERRORS=0`, `S3_PRESERVED_VERBATIM=True`, `0` ciclos, `0` violaciones intra-módulo ni inter-etapa). Pendiente de aprobación explícita antes de iniciar S5.
- **Entregable acumulado:** `secuencia_temas.csv` (`217` filas: `208` temas evaluables + `9` agrupadores preservados; `38,496` bytes, UTF-8 BOM, SHA-256 `1b1064fe92b9d7303d84ba40043500b4863ea82f867ef973b748ea38b996048d`).
- **Pendientes para S5–S6:** `369` temas evaluables + `22` agrupadores (`391` filas).
- **Engram:** `0` escrituras (las decisiones de AI Learning permanecen únicamente aquí).

## 1. Distribución exacta de los `106` temas evaluables añadidos en S4

- **`E2` (`51` temas):** `M-A04-M26` (`10`), `M-A06-M44` (`14`), `M-A04-M27` (`17`), `M-A04-M28` (`10`).
- **`E3` (`55` temas):** `M-A04-M29-A` (`12`), `M-A04-M29-B` (`10`), `M-A04-M30` (`5`), `M-A04-M31` (`16`), `M-A04-M32` (`12`).
- **Agrupadores añadidos (`5`):** `A04-M26-T03`, `A04-M27-T03`, `A04-M27-T04`, `A04-M29-T02`, `A04-M29-T07`.
- **Por rol (`rol_tema`):** `teoria=56`, `practica=29`, `evaluacion=7`, `investigacion=14`.
- **Por prioridad pedagógica:** `critica=35`, `alta=42`, `media=24`, `baja_diferida=5`.
- **Por estado de recurso (`estado_recurso`):** `cubierto=73`, `parcial=19`, `hueco_nucleo_por_cubrir=13`, `externo_registrado=1` (`A04-M32-T11`, `R042`).

## 2. Asignación individual de la materia dividida `A04-M29`

| Submódulo | Cantidad | Temas exactos |
|---|---:|---|
| **`M-A04-M29-A`** (núcleo Transformer) | `12` | `T01`, `T02.01`, `T02.02`, `T05`, `T06`, `T04`, `T03`, `T07.01`, `T07.02`, `T19`, `T20`, `T09` (+ agrupadores `T02` y `T07`) |
| **`M-A04-M29-B`** (alternativas SSM/Mamba/MoE) | `10` | `T12`, `T08`, `T10`, `T11`, `T13`, `T14`, `T15`, `T16`, `T17`, `T18` |

## 3. Dependencias acumuladas (`S3 + S4`) y auditoría micro vs. macro

- **Aristas acumuladas:** `246` obligatorias, `194` recomendadas, `13` relaciones temáticas validadas (`0` falsos positivos en `S3+S4`). `0` ciclos; `11` niveles topológicos (`0..10`).
- **`0` aristas inversas entre etapas** (`E0 → E1 → E2 → E3`).
- **`1` arista micro inter-módulo más fina que el DAG macro S2:** `A01-M08-T06` (descenso de gradiente, `M-A01-M08-A`) → `A06-M44-T11` (optimizadores, `M-A06-M44`). Mantiene coherencia real sin modificar `etapas_y_modulos.csv`.
- **Corrección de bloqueos artificiales:** `cross-entropy` (`A01-M07-T02`) sigue siendo `recomendado` (no obligatorio) para `pérdidas` (`A04-M26-T07`); `M-A04-M26` (DL) y `M-A06-M44` (autograd/NDArray) avanzan en paralelo sin ciclo.

## 4. Temas `sin_cobertura` en S4 (`14`, prioridad intacta)

`A04-M27-T09` (Muon, `media`), `A04-M27-T11` (μP, `media`), `A04-M28-T10` (NTM, `baja_diferida`), `A04-M29-T11` (dinámica de estados, `media`), `A04-M29-T14` (Visual Mamba, `media`), `A04-M29-T15` (híbridos Transformer/SSM, `media`), `A04-M29-T18` (comparación Berkeley, `media`), `A04-M29-T20` (verificación de máscaras CMU, **`critica`**), `A04-M32-T04` (meta-learning, `media`), `A04-M32-T09` (test-time prompt tuning, `media`), `A04-M32-T10` (dynamic prefix weighting, `baja_diferida`), `A04-M32-T11` (probabilistic prompting, `baja_diferida`, `externo_registrado: R042`), `A04-M32-T12` (personalización, `media`), `A06-M44-T14` (operadores tensoriales UNIST, `media`).

## 5. Auditoría del esquema para la integración en `Programa_IA_temas_v1.3.csv` (cierre S6)

- **Diagnóstico actual:** `etapas_y_modulos.csv` (S2) aún **no** contiene `orden_modulo_recomendado` explícito ni `grupo_paralelo`. `secuencia_temas.csv` (S3–S4) contiene `orden_en_modulo`, pero **no** `orden_global_recomendado`, `orden_modulo_recomendado` ni `orden_materia_recomendado`.
- **Modificación mínima aprobada para ejecutar en S6 (sin alterar `v1.2`, S2, S3 ni S4 hoy):**
  1. Incorporar en `etapas_y_modulos.csv` únicamente `orden_modulo_recomendado` (`1..65`) y `grupo_paralelo`.
  2. Generar un nuevo archivo **`Programa_IA_temas_v1.3.csv`** (`608` filas, preservando el orden taxonómico original por áreas/materias y las `16` columnas de `v1.2` intactas), añadiendo únicamente:
     `etapa_id`, `modulo_id`, `orden_materia_recomendado` (primera aparición de la materia), `orden_modulo_recomendado` (`1..65`, refleja cuándo se retoma el submódulo `B` de las `5` materias divididas), `orden_en_modulo` (`1..N`), `orden_global_recomendado` (`1..577`, vacío para los `31` agrupadores), `grupo_paralelo`, `prioridad_pedagogica`, `rol_tema`, `prerreq_obligatorios_ids`, `prerreq_recomendados_ids`, `relacionados_validados_ids`, `estado_recurso`.
  3. **`Programa_IA_temas_v1.2.csv` permanece intacto.**

## 6. Verificación SHA-256

- `Programa_IA_temas_v1.2.csv`: `OK` (`b8092c4b35cb0dc30fb7e0471de5926d7008fdacb0fbb431e473fee3ce08294e`)
- `correspondencias_curriculo_biblioteca.csv`: `OK` (`882c393996390e0720a091d77ea80827e18eb25d60de0bf6f7fadb16f225fefa`)
- `resumen_cobertura_temas.csv`: `OK` (`e56a7bb429402f36529f11b77c54cffd64ebd6aeefde1734706b936f71880ff8`)
- `resumen_ejecutivo_t62.md`: `OK` (`ec6d861c0d36068772f15566c8013d85b5cb7e347638edf1c295e55d38d22d42`)
- `itinerario/etapas_y_modulos.csv`: `OK` (`15876ca58454176cf03c665dae29012422a79249791ad021cf907ab1ea04664d`)

## 7. Métricas reales de ejecución de S4

- **Ventana total (primera inspección → validación final):** `2026-12-21T00:08:45Z` → `2026-12-21T00:09:45Z` = **`60.6 s` (`~1.01 min`)** (excluye redacción de este informe y respuesta final).
- **Interrupciones identificables:** `0`.
- **Generación Python:** `0.0061 s` · **Validación automática acumulada (`S3+S4`):** `0.0018 s`.
- **Llamadas MCP (`llmwiki` / `engram`):** `0` / `0`.
- **Errores / reintentos:** `0`.
- **Unidades procesadas en S4:** `9` módulos (`106` temas evaluables + `5` agrupadores = `111` filas; acumulado `217` filas).
- **Consumo de tokens:** `N/D` (sin telemetría expuesta).
