# S6 — Auditoría global, integración `v1.3` y cierre técnico de secuenciación

- **Estado:** **`CERRADA Y APROBADA`** (cierre formal S1–S6 tras corrección menor autorizada en `A05-M34-T03`, script reproducible `generar_v13.py` y validaciones globales con `ERRORS=0`).
- **Engram:** `0` escrituras en todo S2–S6 (separación estricta respecto de `llmwiki`).

## 1. Conteos y verificaciones globales (`ERRORS=0`)

| Verificación | Esperado | Observado | Estado |
|---|---:|---:|---|
| Áreas originales | `8` | `8` | **OK** |
| Materias originales | `60` | `60` | **OK** |
| Módulos pedagógicos (`orden_modulo 1..65`) | `65` | `65` | **OK** |
| Temas evaluables | `577` | `577` | **OK** |
| Agrupadores preservados | `31` | `31` | **OK** |
| Registros totales en `v1.3` y `secuencia_temas.csv` | `608` | `608` | **OK** |
| Relaciones jerárquicas `padre_id` | `105` | `105` | **OK** |
| Columnas en `Programa_IA_temas_v1.3.csv` | `21` (`16+5`) | `21` (`16` exactas + `5`) | **OK** |
| Temas `sin_cobertura` reconciliados | `167` | `167` | **OK** |
| Materias divididas | `5` | `5` | **OK** |
| Aristas obligatorias (`ciclos`) | `0` ciclos | `700` obligatorias / `372` recomendadas (`0` ciclos) | **OK** |
| Aristas obligatorias de `E0–E5` hacia `ON_DEMAND`/`DEFERRED` | `0` | `0` | **OK** |
| Violaciones de `orden_global` (`1..434`) y `orden_modulo` (`1..65`) | `0` | `0` / `0` | **OK** |
| `orden_global` en `ON_DEMAND`, `DEFERRED` y agrupadores | vacío | vacío | **OK** |
| Coherencia cruzada `v1.3 ↔ secuencia_temas ↔ etapas_y_modulos` | `0` drift | `0` drift | **OK** |
| Preservación SHA-256 de los `4` archivos originales (`v1.2` + T6.2) | `4/4 OK` | `4/4 OK` | **OK** |

## 2. Reconciliación exacta de los `577` temas y los `167` `sin_cobertura`

- **Por etapa:** `E0=42`, `E1=60`, `E2=51`, `E3=55`, `E4-RLB=27`, `E4-CVM=52`, `E4-GEN=26`, `E4-LLM=45`, `E4-SYS=38`, `E5=38` *(ruta activa = **`434`**)*; `ON_DEMAND=72`, `DEFERRED=71` *(fuera de `orden_global` = **`143`**)*.
- **Por rol (`rol_tema`):** `teoria=306`, `practica=141`, `investigacion=86`, `evaluacion=44`.
- **Por prioridad pedagógica:** `critica=125`, `alta=195`, `media=159`, `baja_diferida=98`.
- **Por estado de recurso (`estado_recurso`):**
  - `cubierto`: `291`
  - `parcial`: `119`
  - `hueco_nucleo_por_cubrir`: `69` (`E0–E5`, sin `Rxxx`)
  - `externo_registrado`: `17` (`E0–E5`, con `Rxxx`)
  - `actividad_investigacion_sin_libro`: `3` (`A08-M60-T07/T08/T09`)
  - `hueco_bajo_demanda`: `30` (`ON_DEMAND`, `v1.1/des`)
  - `diferido_ampliacion`: `48` (`DEFERRED`, `ampliación propuesta`)
  - Suma `sin_cobertura`: `69 + 17 + 3 + 30 + 48 = 167` (`+ 291 + 119 = 577`).
  - *Nota respecto de la estimación preliminar de S1 (`85` núcleo / `14` bajo demanda): al asignar definitivamente `A01-M01`, `A01-M04`, `A03-M20`, `A05-M41`, `A06-M45` y `A06-M46` a `ON_DEMAND`, `16` temas pasaron de `hueco_nucleo_por_cubrir` (`85-16=69`) a `hueco_bajo_demanda` (`14+16=30`).*

## 3. Auditoría pedagógica y depuraciones

- **Orden global verificado por Kahn con cola de prioridad (`heapq`):** los `434` temas activos respetan el `100%` de sus dependencias obligatorias (intra-módulo, inter-módulo e inter-especialización). Se observó `TOPO_MOVED_VS_NAIVE_CONCAT=0/434`, lo cual **confirma** que la secuencia `orden_modulo 1..39` elegida ya estaba libre de inversiones respecto de todas las aristas obligatorias (no fue una concatenación ciega).
- **Depuración heredada:** eliminado el par falso positivo por homonimia `A05-M33-T10.02` (*generación de código* NLP/LLM) ↔ `A02-M17-X06` (*generación de código* en compiladores clásicos). Restan `22` relaciones temáticas validadas.
- **Sin bloqueos artificiales:** `cross-entropy` es recomendada (no obligatoria) para pérdidas generales; `regla de la cadena` es obligatoria para `backpropagation` (no para GD escalar); `M-A01-M08-B` (Lagrange/dualidad) es opcional para `SVM`; `M-A04-M26` y `M-A06-M44` corren en paralelo; ningún tema `ON_DEMAND`/`DEFERRED` bloquea `E0–E5`.
- **Corrección menor previa al cierre:** se degradó `A04-M29-T07.02` (*Transformer decoder*) → `A05-M34-T03` (*language modeling*) de obligatoria a recomendada (`701 → 700` obligatorias, `371 → 372` recomendadas). `A05-M34-T02` (*GPT*) conserva como obligatorias `A05-M34-T03|A04-M29-T07.02`. La regeneración mediante `generar_v13.py` produjo exactamente el mismo `Programa_IA_temas_v1.3.csv` (mismo SHA-256).

## 4. Hashes SHA-256 finales

**Originales intactos (`~/Desktop/ai-learning/programa/`):**
- `Programa_IA_temas_v1.2.csv`: `b8092c4b35cb0dc30fb7e0471de5926d7008fdacb0fbb431e473fee3ce08294e`
- `correspondencias_curriculo_biblioteca.csv`: `882c393996390e0720a091d77ea80827e18eb25d60de0bf6f7fadb16f225fefa`
- `resumen_cobertura_temas.csv`: `e56a7bb429402f36529f11b77c54cffd64ebd6aeefde1734706b936f71880ff8`
- `resumen_ejecutivo_t62.md`: `ec6d861c0d36068772f15566c8013d85b5cb7e347638edf1c295e55d38d22d42`

**Generados en S2–S6:**
- `Programa_IA_temas_v1.3.csv`: `125,898` B · `8d25293d5c319e2485a17fbd4bbf8d0b944b37d98361941f735c1b028062c5bf`
- `itinerario/etapas_y_modulos.csv`: `23,601` B · `a4811aff74a481ba8d507f46eacaa4cf2390f6ed80e50076980e703509bebe44`
- `itinerario/secuencia_temas.csv`: `106,405` B · `da1abda48529c827b6f78fc8e246e1d17873e0b8bdc516352c13e893d7e5eefc`
- `itinerario/generar_v13.py`: `10,876` B · `029996f731a22e7158897051266728d36b9c4dad49526d321ec234801d16a908`

## 5. Métricas reales individuales y acumuladas (`S2–S6`)

| Fase | Alcance | Ventana total (ejecución) | Gen. Python | Validación | MCP (`llmwiki`/`engram`) | Errores/corr. | Tokens |
|---|---|---:|---:|---:|---|---:|---|
| **S2** | `60` mat. → `65` mód. | `105.1 s` | `0.0173 s` | `0.0095 s` | `0 / 0` | `3` (auto-detect.) | `N/D` |
| **S3** | `102` eval. + `4` agrup. (`E0–E1`) | `70.2 s` | `0.0057 s` | `0.0011 s` | `0 / 0` | `0` | `N/D` |
| **S4** | `106` eval. + `5` agrup. (`E2–E3`) | `60.6 s` | `0.0061 s` | `0.0018 s` | `0 / 0` | `0` | `N/D` |
| **S5** | `226` eval. + `10` agrup. (`E4–E5`) | `86.0 s` | `0.0066 s` | `0.0030 s` | `0 / 0` | `0` | `N/D` |
| **S6** | `143` eval. + `12` agrup. + `v1.3` + audit | `84.2 s` | `0.0109 s` | `0.0081 s` | `0 / 0` | `0` | `N/D` |
| **TOTAL** | **`65` mód. / `577` eval. / `31` agrup. / `v1.3`** | **`406.1 s` (`~6.77 min`)** | **`0.0466 s`** | **`0.0235 s`** | **`0 / 0`** | **`3` (resueltos en S2)** | **`N/D`** |

*(Las ventanas miden desde el inicio de cada script de inspección hasta el cierre de la validación automática; excluyen redacción de los informes Markdown y pausas entre turnos de aprobación humana.)*

## 6. Limitaciones pendientes (no bloqueantes para el cierre)

- Catálogos `R001..Rxxx` (`118` IDs), `P01..P29` (`34/60` materias) y programas universitarios originales siguen sin localizar (referencias conservadas sin inventar contenido; no bloquean el cierre de S1–S6).
- Proyecto `ai-learning` en Engram y repositorio Git aún pendientes de inicialización cuando se trabaje directamente desde `~/Desktop/ai-learning/`.
- Desarrollo web (Astro/Starlight) no iniciado.
