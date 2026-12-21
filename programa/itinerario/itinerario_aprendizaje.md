# Itinerario pedagógico de aprendizaje — AI Learning

Guía de estudio del programa curricular unificado (**8 áreas, 60 materias, 65 módulos, 577 temas evaluables + 31 agrupadores**), integrada en **`Programa_IA_temas_v1.3.csv`** sin modificar el archivo original `Programa_IA_temas_v1.2.csv` ni los inventarios de LLM Wiki.

> **Principio rector:** *aprendizaje en espiral + investigación progresiva* (alineado con `bucle-aprendizaje.docx`). Primero dominás lo operativo para implementar y experimentar; profundizás cuando un modelo, proyecto o paper lo exige.

---

## 1. Mapa general de etapas y ruta activa (`434` temas en `E0–E5`)

| Etapa | `orden_modulo` | Módulos | Temas eval. | Foco |
|---|---|---:|---:|---|
| **`E0`** — Arranque operativo | `1–4` | `4` | `42` | Cómputo científico y matemática instrumental mínima |
| **`E1`** — ML, estadística y método experimental | `5–12` | `8` | `60` | ML clásico, optimización base, evaluación y lectura científica |
| **`E2`** — Núcleo de Deep Learning y frameworks | `13–16` | `4` | `51` | MLP, backprop, autograd, entrenamiento DL, CNN/RNN |
| **`E3`** — Arquitecturas modernas y representaciones | `17–21` | `5` | `55` | Transformers núcleo, representaciones, GNN, adaptación, SSM/Mamba/MoE |
| **`E4-RLB`** — Bayesiano y RL | `22–24` | `3` | `27` | Inferencia bayesiana/PGM y RL *(desbloqueable desde `E1–E2`)* |
| **`E4-CVM`** — Visión, Video, 3D y Multimodal | `25–28` | `4` | `52` | CV *(tras `E2`)*, video, 3D y multimodalidad *(tras `E3`)* |
| **`E4-GEN`** — Modelos generativos y difusión | `29–30` | `2` | `26` | VAE/flows/GAN, DDPM/DDIM, score/flow matching, DiT |
| **`E4-LLM`** — NLP, LLMs y post-training | `31–33` | `3` | `45` | Tokenización/NLP, pre-training/SFT, RLHF/DPO/RLVR y agentes |
| **`E4-SYS`** — Sistemas, eficiencia y Edge AI | `34–36` | `3` | `38` | Profiling/MLOps, distribuido/mixed precision, LoRA/PTQ/KV cache |
| **`E5`** — Interpretabilidad, eval. avanzada e investigación | `37–39` | `3` | `38` | Causalidad/probing/SAE, calibración/OOD/eval. automática, ablaciones y capstone |
| **Total ruta activa (`E0–E5`)** | **`1–39`** | **`39`** | **`434`** | Numerados en `orden_global` (`1..434`) |
| **`ON_DEMAND`** — Bajo demanda | `40–54` | `15` | `72` | Se activan por proyecto/track; **`orden_global` vacío** |
| **`DEFERRED`** — Ampliación diferida | `55–65` | `11` | `71` | CS formal, semiconductores y dominios; **`orden_global` vacío** |
| **TOTAL** | **`1–65`** | **`65`** | **`577`** | *(+ `31` agrupadores preservados en `v1.3`)* |

---

## 2. Orden recomendado de los `65` módulos

### Ruta activa (`E0–E5`)
- **E0 (1–4):** `1` `M-A02-M09` (`B016`, 10) · `2` `M-A01-M02` (`B001`, 13) · `3` `M-A01-M03` (`B001`, 10, `P01*`) · `4` `M-A01-M05` (`B001`, 9)
- **E1 (5–12):** `5` `M-A08-M60-A` (4, `P29*`) · `6` `M-A01-M06` (`B001`, 6) · `7` `M-A01-M07` (`B010`, 4) · `8` `M-A01-M08-A` (`B001`, 4, `P02*`) · `9` `M-A03-M21` (`B016`, 6) · `10` `M-A07-M53-A` (3, `P27*`) · `11` `M-A03-M22` (`B014`, 25, `P03*`) · `12` `M-A03-M23` (`B001`, 8, `P04*`)
- **E2 (13–16):** `13` `M-A04-M26` (`B002`, 10, `P07*`) · `14` `M-A06-M44` (`B015`, 14, `P22*`) · `15` `M-A04-M27` (`B002`, 17, `P08*`) · `16` `M-A04-M28` (`B010`, 10, `P09*`)
- **E3 (17–21):** `17` `M-A04-M29-A` (`B002`, 12, `P10*`) · `18` `M-A04-M31` (`B010`, 16, `P12*`) · `19` `M-A04-M30` (`B002`, 5, `P11*`) · `20` `M-A04-M32` (`B012`, 12, `P13*`) · `21` `M-A04-M29-B` (`B003`, 10, `P10*`)
- **E4-RLB (22–24):** `22` `M-A03-M24` (`B010`, 9, `P05*`) · `23` `M-A03-M25-A` (`B002`, 9, `P06*`) · `24` `M-A03-M25-B` (`B002`, 9, `P06*`)
- **E4-CVM (25–28):** `25` `M-A05-M38` (`B012`, 12, `P18*`) · `26` `M-A05-M40` (`B012`, 13, `P19*`) · `27` `M-A05-M42` (`B012`, 9, `P20*`) · `28` `M-A05-M43` (`B017`, 18, `P21*`)
- **E4-GEN (29–30):** `29` `M-A05-M36` (`B002`, 8, `P16*`) · `30` `M-A05-M37` (`B006`, 18, `P17*`)
- **E4-LLM (31–33):** `31` `M-A05-M33` (`B017`, 13) · `32` `M-A05-M34` (`B003`, 14, `P14*`) · `33` `M-A05-M35` (`B007`, 18, `P15*`)
- **E4-SYS (34–36):** `34` `M-A06-M50` (`B007`, 11, `P25*`) · `35` `M-A06-M48` (`B008`, 8, `P23*`) · `36` `M-A06-M49` (`B005`, 19, `P24*`)
- **E5 (37–39):** `37` `M-A07-M52` (`B004`, 16, `P26*`) · `38` `M-A07-M53-B` (`B007`, 17, `P27*`) · `39` `M-A08-M60-B` (5, `P29*`)

*(Los identificadores `Pxx*` provienen de `proyectos_materia_ids` del CSV original; sus enunciados detallados siguen pendientes de catálogo.)*

### Banco bajo demanda (`ON_DEMAND`, `40–54`) — NO son obligatorios tras `E5`
`40` `M-A01-M01` (Matemática discreta, 7) · `41` `M-A01-M04` (ODE/SDE/numéricos, 6) · `42` `M-A01-M08-B` (Optimización convexa/Lagrange/dualidad/2.º orden, 5) · `43` `M-A02-M10` (Estructuras/algoritmos, 5) · `44` `M-A02-M13` (Arquitectura CPU/GPU/TPU/NPU, 6) · `45` `M-A02-M14` (SO/concurrencia, 4) · `46` `M-A02-M15` (Computación paralela, 3) · `47` `M-A02-M16` (Distribuidos/nube, 3) · `48` `M-A03-M20` (IA clásica, 6) · `49` `M-A05-M39` (Señales/Fourier, 4) · `50` `M-A05-M41` (Series temporales, 6) · `51` `M-A06-M45` (Compiladores IA/CUDA, 7) · `52` `M-A06-M46` (Aceleradores, 2) · `53` `M-A06-M51` (AutoML/NAS, 3) · `54` `M-A08-M54` (Scientific ML, 5).

### Ampliación diferida (`DEFERRED`, `55–65`) — conservada intacta
`55` `M-A02-M11` (Autómatas, 8) · `56` `M-A02-M12` (Teoría de lenguajes, 6) · `57` `M-A02-M17` (Compiladores clásicos, 6) · `58` `M-A02-M18` (Verificación formal, 6) · `59` `M-A02-M19` (Seguridad/privacidad, 9) · `60` `M-A06-M47` (Semiconductores, 6) · `61` `M-A08-M55` (IA ingeniería, 6) · `62` `M-A08-M56` (Imágenes médicas, 6) · `63` `M-A08-M57` (HCI, 6) · `64` `M-A08-M58` (Multiagente social, 6) · `65` `M-A08-M59` (Ética y derecho de la IA, 6 — *con buena cobertura en `B002/B020/B003`, consultable en paralelo a `E5`*).

---

## 3. Posibilidades reales de estudio en paralelo

El orden numérico `1..39` es una **secuencia guía**, pero varias parejas se estudian mejor **en paralelo** (sin violar prerrequisitos obligatorios):
- **En `E0`:** `M-A02-M09` (código/NumPy) en paralelo con `M-A01-M02` (álgebra), `M-A01-M03` (cálculo) y `M-A01-M05` (probabilidad).
- **En `E1`:** `M-A08-M60-A` (lectura/reproducibilidad) y `M-A07-M53-A` (métricas/validación/análisis de errores) acompañan a `M-A03-M22` (ML clásico).
- **En `E2`:** `M-A04-M26` (MLP/backprop) y `M-A06-M44` (autograd/NDArray) se refuerzan mutuamente en paralelo.
- **En `E3`:** tras `M-A04-M29-A` (Transformer núcleo), `M-A04-M30` (GNN), `M-A04-M31` (Representaciones) y `M-A04-M32` (Adaptación) no se bloquean entre sí.
- **Desbloqueos tempranos de `E4`:**
  - `M-A03-M24` (Bayesiano) y `M-A03-M25-A` (RL núcleo) pueden cursarse **ya desde el cierre de `E1`** (y `M-A03-M25-A` alimenta luego a `M-A05-M35`).
  - `M-A05-M38` (CV) puede arrancar **justo tras `E2`** (`M-A04-M28`).
  - `M-A06-M50` (MLOps/profiling) puede arrancar **tras `M-A03-M22` + `M-A08-M60-A`**.
  - Los tracks `E4-CVM`, `E4-GEN`, `E4-LLM` y `E4-SYS` son **paralelizables entre sí** tras `E3` (salvo `M-A05-M35`, que requiere `M-A03-M25-A`).

---

## 4. Las `5` materias divididas (cuándo se inician y cuándo se retoman)

| Materia | Inicio | Retoma |
|---|---|---|
| `A01-M08` Optimización matemática | `M-A01-M08-A` (`E1`, `om=8`, `og=57–60`) | `M-A01-M08-B` (`ON_DEMAND`, `om=42`, `og=""`) |
| `A03-M25` Reinforcement Learning | `M-A03-M25-A` (`E4-RLB`, `om=23`, `og=218–226`) | `M-A03-M25-B` (`E4-RLB`, `om=24`, `og=227–235`) |
| `A04-M29` Transformers y arquitecturas modernas | `M-A04-M29-A` (`E3`, `om=17`, `og=154–165`) | `M-A04-M29-B` (`E3`, `om=21`, `og=199–208`) |
| `A07-M53` Evaluación, robustez y seguridad | `M-A07-M53-A` (`E1`, `om=10`, `og=67–69`) | `M-A07-M53-B` (`E5`, `om=38`, `og=413–429`) |
| `A08-M60` Metodología de investigación y proyecto | `M-A08-M60-A` (`E1`, `om=5`, `og=43–46`) | `M-A08-M60-B` (`E5`, `om=39`, `og=430–434`) |

---

## 5. Cómo consultar `Programa_IA_temas_v1.3.csv` (ejemplos reales)

**En Excel / Google Sheets:**
1. **Ver la ruta activa completa (`1..434`):** filtrar `orden_global` no vacío → ordenar ascendente.
   Primeros resultados reales: `1` `A02-M09-T04` (*Jupyter*), `2` `A02-M09-T01` (*Python*), `3` `A02-M09-T02` (*NumPy*), `4` `A02-M09-T05` (*vectorización*), `5` `A02-M09-T06` (*broadcasting*)...
2. **Ver qué estudiar dentro de una materia dividida (ej. `A01-M08`):** filtrar `materia_id = A01-M08` → ordenar por `orden_modulo`, luego `orden_tema`. Verás `M-A01-M08-A` (`om=8`, `og=57–60`), luego `M-A01-M08-B` (`om=42`, `og=""`), más el agrupador `A01-M08-T05`.
3. **Ver solo temas bajo demanda o diferidos:** filtrar `etapa_id = ON_DEMAND` o `DEFERRED`.

**En Python (solo lectura):**
```python
import pandas as pd
df = pd.read_csv("~/Desktop/ai-learning/programa/Programa_IA_temas_v1.3.csv")

# 1. Orden de inicio de las 60 materias (sin columna redundante orden_materia)
inicio_materias = (
    df[df["tipo"] == "tema"]
    .groupby(["materia_id", "materia"], as_index=False)["orden_modulo"].min()
    .sort_values("orden_modulo")
)

# 2. Ruta activa exacta (434 temas)
ruta_activa = df[df["orden_global"].notna()].sort_values("orden_global")

# 3. Unir con prerrequisitos y bibliografía solo cuando se necesita
seq = pd.read_csv("~/Desktop/ai-learning/programa/itinerario/secuencia_temas.csv")
bib = pd.read_csv("~/Desktop/ai-learning/programa/correspondencias_curriculo_biblioteca.csv")
detalle = ruta_activa.merge(seq[["tema_id", "rol_tema", "prerreq_obligatorios_ids", "estado_recurso"]], on="tema_id")
```

---

## 6. Gestión de temas sin cobertura bibliográfica (`167` exactos)

Ningún tema perdió prioridad pedagógica por falta de libro en `B001–B020`:
- **`69` `hueco_nucleo_por_cubrir`** (ruta activa `E0–E5`, sin `Rxxx`; incluye críticos como `A08-M60-T01` lectura científica, `A04-M29-T20` verificación de máscaras CMU, `A08-M60-T05` reproducción de papers, `A05-M37-T12` DiT, `A07-M52-T09` SAE).
- **`17` `externo_registrado`** (ya referencian `Rxxx` pendientes de verificar catálogo).
- **`3` `actividad_investigacion_sin_libro`** (`A08-M60-T07/T08/T09`: investigación individual, capstone y tesis).
- **`30` `hueco_bajo_demanda`** (`ON_DEMAND`, `v1.1/des`).
- **`48` `diferido_ampliacion`** (`DEFERRED`, `ampliación propuesta`).

**Archivos complementarios:** `etapas_y_modulos.csv` (módulos, dependencias y criterios), `secuencia_temas.csv` (prerrequisitos, roles, prioridades, relaciones validadas y justificaciones), `correspondencias_curriculo_biblioteca.csv` y `resumen_cobertura_temas.csv` (T6.2 intactos).
