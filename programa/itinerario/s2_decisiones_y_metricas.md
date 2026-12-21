# S2 — Decisiones de diseño, validaciones y métricas (AI Learning)

- **Estado:** S2 completada y validada (`ERRORS=0`). Pendiente de aprobación explícita antes de iniciar S3.
- **Metodología aplicada:** Opción D v1.1 (híbrida en 2 niveles: macro etapas/módulos + micro temas *just-in-time*).
- **Entregable principal:** `etapas_y_modulos.csv` (`23,402` bytes, UTF-8 BOM, SHA-256 `15876ca58454176cf03c665dae29012422a79249791ad021cf907ab1ea04664d`).
- **Engram:** `0` escrituras (intencional: las decisiones de AI Learning se conservan aquí y no en el proyecto `llmwiki`).

## 1. Distribución final (`65` módulos / `60` materias)

| Etapa | Módulos | Descripción |
|---|---:|---|
| `E0` | `4` | Arranque operativo (`M-A02-M09`, `M-A01-M02`, `M-A01-M03`, `M-A01-M05`) |
| `E1` | `8` | ML, estadística, optimización núcleo, evaluación base e investigación temprana (`M-A01-M06`, `M-A01-M07`, `M-A01-M08-A`, `M-A03-M21`, `M-A03-M22`, `M-A03-M23`, `M-A07-M53-A`, `M-A08-M60-A`) |
| `E2` | `4` | Núcleo DL y frameworks (`M-A04-M26`, `M-A06-M44`, `M-A04-M27`, `M-A04-M28`) |
| `E3` | `5` | Arquitecturas modernas y representaciones (`M-A04-M29-A`, `M-A04-M29-B`, `M-A04-M30`, `M-A04-M31`, `M-A04-M32`) |
| `E4-RLB` | `3` | Bayesiano y RL (`M-A03-M24`, `M-A03-M25-A`, `M-A03-M25-B`) |
| `E4-CVM` | `4` | Visión, Video, 3D y Multimodal (`M-A05-M38`, `M-A05-M40`, `M-A05-M42`, `M-A05-M43`) |
| `E4-GEN` | `2` | Generativos y difusión (`M-A05-M36`, `M-A05-M37`) |
| `E4-LLM` | `3` | NLP, LLMs y post-training (`M-A05-M33`, `M-A05-M34`, `M-A05-M35`) |
| `E4-SYS` | `3` | Sistemas, eficiencia y Edge AI (`M-A06-M50`, `M-A06-M48`, `M-A06-M49`) |
| `E5` | `3` | Interpretabilidad, evaluación avanzada e investigación integradora (`M-A07-M52`, `M-A07-M53-B`, `M-A08-M60-B`) |
| `ON_DEMAND` | `15` | Profundización y soporte bajo demanda |
| `DEFERRED` | `11` | Ampliación curricular diferida (conservada intacta) |
| **Total** | **`65`** | **`60/60` materias** (`577` evaluables + `31` agrupadores preservados en origen) |

Distribución de `prioridad_pedagogica` (estrictamente separada de cobertura bibliográfica): `critica=16`, `alta=19`, `media=15`, `baja_diferida=15`.

## 2. Materias divididas (`5` particiones mínimas justificadas)

| Materia | Módulos | Justificación pedagógica |
|---|---|---|
| `A08-M60` | `M-A08-M60-A` (`E1`), `M-A08-M60-B` (`E5`) | Lectura científica, diseño experimental, reproducibilidad y documentación arrancan desde `E1`; ablaciones, reproducción de papers, investigación individual, capstone y tesis cierran en `E5`. Ambos conservan FK `P29` (cierra en `B`). |
| `A01-M08` | `M-A01-M08-A` (`E1`), `M-A01-M08-B` (`ON_DEMAND`) | Separa optimización operativa (GD, primer orden, estocástico) de teoría avanzada (convexidad, restricciones, Lagrange, dualidad, segundo orden). Evita bloquear ML/DL con dualidad y Newton. |
| `A07-M53` | `M-A07-M53-A` (`E1`), `M-A07-M53-B` (`E5`) | Introduce análisis de errores, métricas y validación offline desde las primeras implementaciones; deja calibración, OOD, adversarial, privacidad aplicada, unlearning, evaluación multimodal y LLM-as-a-Judge para `E5`. |
| `A03-M25` | `M-A03-M25-A` (`E4-RLB`), `M-A03-M25-B` (`E4-RLB`) | `M-A05-M35` (RLHF/RLVR/agentes) necesita RL núcleo (MDP, recompensa, política, Bellman, policy gradient), no offline RL, SAC, behavioral cloning, model-based ni multitask RL. |
| `A04-M29` | `M-A04-M29-A` (`E3`), `M-A04-M29-B` (`E3`) | `A05-M34/M35/M43` dependen del Transformer núcleo, no de SSM/Mamba/híbridos/MoE routing ni comparación Berkeley. |

## 3. Regla de libros ancla y módulos sin ancla único (`14/65`)

Un `libro_ancla_id` se asignó únicamente cuando un libro cubre al menos `2` lecturas principales de la materia en T6.2 (o `1` completa cuando la materia tiene `≤2` temas evaluables, caso `M-A06-M46` con `B007`).
Por honestidad metodológica quedaron sin `libro_ancla_id` único (`14`):
`M-A01-M04`, `M-A02-M10`, `M-A02-M11`, `M-A02-M12`, `M-A02-M14`, `M-A02-M17`, `M-A02-M18`, `M-A05-M41`, `M-A06-M47`, `M-A07-M53-A`, `M-A08-M54`, `M-A08-M57`, `M-A08-M60-A`, `M-A08-M60-B`.

## 4. Capas topológicas (paralelismo por dependencias obligatorias, currículo activo)

Aristas totales del DAG: `70` obligatorias + `95` recomendadas, **`0` ciclos**.

- **Nivel 0 (5):** `M-A01-M02`, `M-A01-M03`, `M-A01-M05`, `M-A02-M09`, `M-A08-M60-A`
- **Nivel 1 (7):** `M-A01-M06`, `M-A01-M07`, `M-A01-M08-A`, `M-A03-M21`, `M-A03-M25-A`, `M-A06-M44`, `M-A07-M53-A`
- **Nivel 2 (4):** `M-A03-M22`, `M-A03-M23`, `M-A03-M24`, `M-A04-M26`
- **Nivel 3 (9):** `M-A03-M25-B`, `M-A04-M27`, `M-A04-M28`, `M-A04-M29-A`, `M-A04-M30`, `M-A04-M31`, `M-A05-M36`, `M-A06-M50`, `M-A07-M53-B`
- **Nivel 4 (10):** `M-A04-M29-B`, `M-A04-M32`, `M-A05-M33`, `M-A05-M34`, `M-A05-M37`, `M-A05-M38`, `M-A06-M48`, `M-A06-M49`, `M-A07-M52`, `M-A08-M60-B`
- **Nivel 5 (4):** `M-A05-M35`, `M-A05-M40`, `M-A05-M42`, `M-A05-M43`

*(Nota: el nivel topológico indica desbloqueo **mínimo** por prerrequisitos obligatorios, no obligación de estudiar 9–10 módulos simultáneos ni reemplaza las dependencias recomendadas de etapa — p. ej. `M-A04-M29-A` se desbloquea en Nivel 3 aunque es recomendable haber cursado `M-A04-M27`/`M-A04-M28`.)*

## 5. Verificación de integridad SHA-256 (archivos originales intactos)

| Archivo | SHA-256 verificado | Estado |
|---|---|---|
| `Programa_IA_temas_v1.2.csv` | `b8092c4b35cb0dc30fb7e0471de5926d7008fdacb0fbb431e473fee3ce08294e` | `OK` |
| `correspondencias_curriculo_biblioteca.csv` | `882c393996390e0720a091d77ea80827e18eb25d60de0bf6f7fadb16f225fefa` | `OK` |
| `resumen_cobertura_temas.csv` | `e56a7bb429402f36529f11b77c54cffd64ebd6aeefde1734706b936f71880ff8` | `OK` |
| `resumen_ejecutivo_t62.md` | `ec6d861c0d36068772f15566c8013d85b5cb7e347638edf1c295e55d38d22d42` | `OK` |

Conteos de origen preservados: `577` evaluables, `31` agrupadores, `105` enlaces `padre_id`. No se creó `secuencia_temas.csv` (S3 no iniciada).

## 6. Métricas reales de ejecución de S2

- **Ventana total (inicio primera extracción → validación final):** `2026-12-20T23:59:41Z` → `2026-12-21T00:01:26Z` = **`105.1 s` (`~1.75 min`)** (excluye la redacción de este informe Markdown y respuesta final).
- **Interrupciones identificables:** `0` durante la ejecución de S2.
- **Tiempo de generación/parcheo en Python:** `0.0173 s` (`0.0091 + 0.0071 + 0.0011 s`).
- **Tiempo de validación automática (3 corridas):** `0.0095 s` (`0.0012 + 0.0013 + 0.0070 s`).
- **Llamadas MCP (`llmwiki` / `engram`):** `0` / `0`.
- **Errores detectados por validación y corregidos antes del cierre:** `3` (`M-A08-M60-A` sin `P29`; anclas débiles en `M-A07-M53-A` y `M-A05-M41`), más `9` anclas débiles depuradas proactivamente tras inspección manual.
- **Unidades procesadas:** `60` materias → `65` módulos (`70` aristas obligatorias, `95` recomendadas).
- **Consumo de tokens:** `N/D` (sin telemetría expuesta al agente).

## 7. Limitaciones y referencias pendientes

- Catálogos `R001..Rxxx` (`118` IDs), `P01..P29` (`34/60` materias) y programas universitarios originales siguen **pendientes de verificación** (se conservaron los IDs `Pxx` sin inventar enunciados).
- Los 577 temas aún **no** están asignados individualmente a submódulos en las 5 materias divididas (esa asignación exacta pertenece a S3–S6).
- La extrapolación temporal hacia S3–S6 no es lineal porque S2 trabajó con `65` módulos macro sin leer detalles de los `577` temas ni depurar `temas_relacionados_ids`.
