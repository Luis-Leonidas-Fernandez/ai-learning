# S5 — Secuenciación de `E4 + E5`: decisiones, validaciones, propuesta `v1.3` y métricas

- **Estado:** S5 completada y validada (`ERRORS=0`, `PREV_S3_S4_PRESERVED=217 rows OK`, `0` ciclos, `0` violaciones intra-módulo). Pendiente de aprobación explícita antes de iniciar S6.
- **Entregable acumulado:** `secuencia_temas.csv` (`453` filas: `434` temas evaluables + `19` agrupadores preservados; `80,382` bytes, UTF-8 BOM, SHA-256 `d526bfcaa57247c4540ed67741e07f06c9c1f715520c1ef03e144ff9b69ee718`).
- **Pendientes para S6:** `143` temas evaluables + `12` agrupadores (`155` filas; incluye `5` de `M-A01-M08-B` + agrupador `A01-M08-T05`).
- **Engram:** `0` escrituras (las decisiones de AI Learning permanecen únicamente aquí).

## 1. Distribución exacta de los `226` temas evaluables añadidos en S5

- **`E4-RLB` (`27`):** `M-A03-M24` (`9`), `M-A03-M25-A` (`9`), `M-A03-M25-B` (`9`).
- **`E4-CVM` (`52`):** `M-A05-M38` (`12`), `M-A05-M40` (`13`), `M-A05-M42` (`9`), `M-A05-M43` (`18`).
- **`E4-GEN` (`26`):** `M-A05-M36` (`8`), `M-A05-M37` (`18`).
- **`E4-LLM` (`45`):** `M-A05-M33` (`13`), `M-A05-M34` (`14`), `M-A05-M35` (`18`).
- **`E4-SYS` (`38`):** `M-A06-M50` (`11`), `M-A06-M48` (`8`), `M-A06-M49` (`19`).
- **`E5` (`38`):** `M-A07-M52` (`16`), `M-A07-M53-B` (`17`), `M-A08-M60-B` (`5`).
- **Agrupadores añadidos (`10`):** `A05-M40-T02`, `A05-M43-T05`, `A05-M37-T01`, `A05-M33-T10`, `A06-M48-T01`, `A06-M49-T04`, `A06-M49-T11`, `A06-M49-T15`, `A07-M52-T13`, `A07-M53-T12`.
- **Por rol (`rol_tema`):** `teoria=74`, `practica=67`, `investigacion=59`, `evaluacion=26`.
- **Por prioridad pedagógica:** `critica=49`, `alta=108`, `media=61`, `baja_diferida=8`.
- **Por estado de recurso (`estado_recurso`):** `cubierto=116`, `parcial=42`, `hueco_nucleo_por_cubrir=49`, `externo_registrado=16`, `actividad_investigacion_sin_libro=3`.
  - *(Verificación global de `sin_cobertura`: `7` S3 + `14` S4 + `68` S5 + `78` pendientes S6 = **`167`** exactos. `externo_registrado`: `1` S4 + `16` S5 = **`17/17`** exactos. `actividad_investigacion_sin_libro`: **`3/3`** exactos.)*

## 2. Asignación individual en las `3` materias divididas que intervienen en S5

- **`A03-M25`:**
  - `M-A03-M25-A` (`9`, RL núcleo): `T01, T02, T03, T04, T05, T07, T15, T08, T10`.
  - `M-A03-M25-B` (`9`, RL profundización): `T06, T09, T11, T12, T13, T14, T16, T17, T18`.
- **`A07-M53`:** `M-A07-M53-B` (`17`, S5/`E5`): `T05, T04, T06, T19, T07, T08, T10, T09, T11, T12.01, T12.02, T13, T15, T14, T16, T18, T17` (+ agrupador `T12`). *(Los `3` base `T01–T03` quedaron en S3/`M-A07-M53-A`.)*
- **`A08-M60`:** `M-A08-M60-B` (`5`, S5/`E5`): `T04, T05, T07, T08, T09`. *(Los `4` base `T01–T03, T06` quedaron en S3/`M-A08-M60-A`.)*

## 3. Depuración y auditoría de dependencias

- **Falso positivo heredado eliminado:** `A05-M33-T10.02` (*Generación de código* en NLP/LLMs) ya **no** enlaza a `A02-M17-X06` (*Generación de código* en compiladores clásicos).
- **Aristas acumuladas (`S3+S4+S5`):** `574` obligatorias, `320` recomendadas, `20` relaciones validadas, **`0` ciclos**, `19` niveles topológicos (`0..18`).
- **`19` aristas micro inter-módulo más finas que el DAG macro S2:** todas reflejan dependencias reales de tema puntual (p. ej. `KL → VI/VAE/RLHF`, `cross-entropy → LM`, `GD → policy gradient`, `ViT → Video Transformers`, `contrastivo → CLIP`, `autoencoder → SAE`, `Transfer → PEFT`, `convolución → convoluciones separables`), sin bloquear el inicio de cada módulo ni generar ciclos.

## 4. Verificación SHA-256 (originales + S2 intactos)

- `Programa_IA_temas_v1.2.csv`: `OK` (`b8092c4b35cb0dc30fb7e0471de5926d7008fdacb0fbb431e473fee3ce08294e`)
- `correspondencias_curriculo_biblioteca.csv`: `OK` (`882c393996390e0720a091d77ea80827e18eb25d60de0bf6f7fadb16f225fefa`)
- `resumen_cobertura_temas.csv`: `OK` (`e56a7bb429402f36529f11b77c54cffd64ebd6aeefde1734706b936f71880ff8`)
- `resumen_ejecutivo_t62.md`: `OK` (`ec6d861c0d36068772f15566c8013d85b5cb7e347638edf1c295e55d38d22d42`)
- `itinerario/etapas_y_modulos.csv`: `OK` (`15876ca58454176cf03c665dae29012422a79249791ad021cf907ab1ea04664d`)

## 5. Métricas reales de ejecución de S5

- **Ventana total (primera inspección → validación final):** `2026-12-21T00:14:57Z` → `2026-12-21T00:16:23Z` = **`86.0 s` (`~1.43 min`)** (excluye redacción de este informe y respuesta final).
- **Interrupciones identificables:** `0`.
- **Generación Python:** `0.0066 s` · **Validación acumulada (`453` filas):** `0.0030 s`.
- **Llamadas MCP (`llmwiki` / `engram`):** `0` / `0`.
- **Errores / reintentos:** `0`.
- **Unidades procesadas:** `17` materias (`19` módulos; `226` temas evaluables + `10` agrupadores = `236` filas).
- **Consumo de tokens:** `N/D` (sin telemetría expuesta).

## 6. Propuesta simplificada de `Programa_IA_temas_v1.3.csv` (para aprobar antes de S6)

- **Recomendación:** **`5` columnas** añadidas (`16 + 5 = 21` columnas totales, **NO** 29):
  `etapa_id`, `modulo_id`, `orden_modulo`, `orden_tema`, `orden_global` *(numerado `1..434` solo en ruta activa `E0–E5`; vacío en `ON_DEMAND`, `DEFERRED` y los `31` agrupadores)*.
- **Descartadas:** `orden_materia` (engañosa para las `5` materias divididas y derivable vía `MIN(orden_modulo)`), más las `7` columnas que ya viven en `secuencia_temas.csv` y `etapas_y_modulos.csv` (DRY).
- **Generación:** automática mediante script efímero de solo lectura haciendo `JOIN` por `tema_id` y `modulo_id` (sin sincronización manual ni bases de datos).
