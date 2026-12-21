# Resumen Ejecutivo — T6.4 Contraste Curricular Incremental (B021–B029)

- **Fecha de cierre de generación:** 2026-12-21 12:02:28 -0300
- **Inicio registrado:** `2026-12-21T11:54:54-03:00`
- **Tiempo empleado:** 7 min 34 s
- **Línea base preservada (sin modificar):** `odd/outputs/t6-2/` (20 libros `B001–B020`, 832 correspondencias reales + 167 filas `sin_cobertura` = 999 filas).
- **Nuevos libros contrastados:** 9 libros (`B021–B029`, 3.781 páginas, 2.249 nodos estructurales no-parte verificados contra SQLite `inventory_sections`).
- **Universo curricular:** 608 registros (577 temas evaluables en 60 materias y 8 áreas + 31 agrupadores `no aplica: agrupador`).

## 1. Resumen global antes vs. después (T6.2 → T6.4)

| Métrica | T6.2 (20 libros) | T6.4 (29 libros) | Diferencia |
|---|---:|---:|---:|
| Cobertura `completa` | 291 (50,4%) | 316 (54,8%) | +25 |
| Cobertura `parcial` | 119 (20,6%) | 109 (18,9%) | -10 |
| Cobertura `sin_cobertura` | 167 (28,9%) | 152 (26,3%) | -15 |
| Agrupadores (`no aplica: agrupador`) | 31 | 31 | 0 |
| **Total con cobertura (`C + P`)** | **410 (71,1%)** | **425 (73,7%)** | **+15** |
| Correspondencias reales | 832 | 1103 | +271 |
| Filas `sin_cobertura` (placeholder) | 167 | 152 | -15 |
| **Filas totales CSV de correspondencias** | **999** | **1255** | **+256** |
| Temas tocados por B021–B029 | 0 | 121 | +121 |
| Temas `completa` enriquecidos | — | 69 | +69 |
| Temas `parcial` enriquecidos (sin cambio de estado) | — | 19 | +19 |
| Verificación consolidada (`verificada_lectura` / `verificada_estructura` / `no_aplica`) | 116 / 461 / 31 | 121 / 456 / 31 | +5 / -5 / 0 |
| Verificación por fila (`verificada_lectura` / `verificada_estructura`) | 133 / 866 | 141 / 1114 | +8 / +248 |

## 2. Cobertura por área académica (T6.2 → T6.4)

| Área | Evaluables | C T6.2 | C T6.4 (Δ) | P T6.2 | P T6.4 (Δ) | SC T6.2 | SC T6.4 (Δ) | Temas tocados | Nuevas corr. |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A01 | 64 | 39 | 40 (+1) | 18 | 17 (-1) | 7 | 7 (+0) | 6 | 8 |
| A02 | 66 | 14 | 22 (+8) | 14 | 9 (-5) | 38 | 35 (-3) | 12 | 44 |
| A03 | 72 | 45 | 45 (+0) | 15 | 15 (+0) | 12 | 12 (+0) | 3 | 8 |
| A04 | 92 | 65 | 66 (+1) | 14 | 14 (+0) | 13 | 12 (-1) | 12 | 18 |
| A05 | 133 | 70 | 74 (+4) | 21 | 19 (-2) | 42 | 40 (-2) | 29 | 54 |
| A06 | 70 | 33 | 42 (+9) | 17 | 14 (-3) | 20 | 14 (-6) | 34 | 79 |
| A07 | 36 | 14 | 15 (+1) | 10 | 10 (+0) | 12 | 11 (-1) | 12 | 33 |
| A08 | 44 | 11 | 12 (+1) | 10 | 11 (+1) | 23 | 21 (-2) | 13 | 27 |
| **Total** | **577** | **291** | **316 (+25)** | **119** | **109 (-10)** | **167** | **152 (-15)** | **121** | **271** |

## 3. Transiciones de estado

### 3.1 `sin_cobertura` → `completa` (7 temas)

| Tema ID | Tema | Materia | Transición | Libros nuevos |
|---|---|---|---|---|
| `A02-M19-X05` | Seguridad de sistemas | A02-M19 | sin_cobertura → completa | B028, B029 |
| `A05-M35-T04` | RLVR | A05-M35 | sin_cobertura → completa | B022 |
| `A06-M45-T03` | Kernels computacionales de IA | A06-M45 | sin_cobertura → completa | B023 |
| `A06-M45-T05` | CUDA | A06-M45 | sin_cobertura → completa | B023 |
| `A06-M45-T06` | coalescing | A06-M45 | sin_cobertura → completa | B023 |
| `A06-M45-T07` | tiling | A06-M45 | sin_cobertura → completa | B023 |
| `A06-M48-T02` | federated learning | A06-M48 | sin_cobertura → completa | B026, B027, B029 |

### 3.2 `sin_cobertura` → `parcial` (8 temas)

| Tema ID | Tema | Materia | Transición | Libros nuevos |
|---|---|---|---|---|
| `A02-M19-X03` | Criptografía básica | A02-M19 | sin_cobertura → parcial | B028, B029 |
| `A02-M19-X04` | Modelado de amenazas | A02-M19 | sin_cobertura → parcial | B026, B027, B028 |
| `A04-M32-T12` | personalización | A04-M32 | sin_cobertura → parcial | B025, B029 |
| `A05-M35-T06` | KTO | A05-M35 | sin_cobertura → parcial | B025 |
| `A06-M46-T02` | hardware-software co-design | A06-M46 | sin_cobertura → parcial | B023 |
| `A07-M53-T15` | Evaluación multimodal | A07-M53 | sin_cobertura → parcial | B024, B025 |
| `A08-M56-X06` | Privacidad de datos médicos | A08-M56 | sin_cobertura → parcial | B029 |
| `A08-M57-X05` | Evaluación de interfaces | A08-M57 | sin_cobertura → parcial | B024 |

### 3.3 `parcial` → `completa` (18 temas)

| Tema ID | Tema | Materia | Transición | Libros nuevos |
|---|---|---|---|---|
| `A01-M02-T13` | operaciones matriciales eficientes | A01-M02 | parcial → completa | B023 |
| `A02-M13-T02` | GPU | A02-M13 | parcial → completa | B023, B025 |
| `A02-M15-T02` | paralelismo | A02-M15 | parcial → completa | B023 |
| `A02-M15-T03` | programación paralela | A02-M15 | parcial → completa | B023 |
| `A02-M19-T01` | Computer Security | A02-M19 | parcial → completa | B026, B027, B028 |
| `A02-M19-X02` | Autenticación y autorización | A02-M19 | parcial → completa | B028, B029 |
| `A02-M19-X06` | Privacidad diferencial | A02-M19 | parcial → completa | B026, B029 |
| `A02-M19-X07` | Protección de datos | A02-M19 | parcial → completa | B025, B028, B029 |
| `A04-M29-T04` | Máscaras de padding | A04-M29 | parcial → completa | B022 |
| `A05-M35-T07` | regularización KL | A05-M35 | parcial → completa | B022, B025 |
| `A05-M35-T10` | test-time scaling | A05-M35 | parcial → completa | B022 |
| `A05-M35-T13` | Verificación de respuestas de LLM | A05-M35 | parcial → completa | B022 |
| `A06-M44-T13` | extensión de frameworks | A06-M44 | parcial → completa | B023 |
| `A06-M48-T04` | Acumulación de gradientes | A06-M48 | parcial → completa | B025 |
| `A06-M49-T11.02` | Compresión de KV cache | A06-M49 | parcial → completa | B025 |
| `A06-M50-T03` | profiling | A06-M50 | parcial → completa | B023 |
| `A07-M53-T08` | privacidad aplicada | A07-M53 | parcial → completa | B026, B027, B029 |
| `A08-M59-X05` | Gobernanza de IA | A08-M59 | parcial → completa | B026, B028, B029 |

### 3.4 Temas ya `completa` que reciben nuevas referencias (69 temas)

| Tema ID | Tema | Materia | Estado | Libros nuevos |
|---|---|---|---|---|
| `A01-M07-T01` | Entropía | A01-M07 | completa → completa | B022 |
| `A01-M07-T04` | divergencia KL | A01-M07 | completa → completa | B022, B025 |
| `A02-M19-T02` | Data Privacy | A02-M19 | completa → completa | B029 |
| `A03-M21-T01` | Preparación de datasets | A03-M21 | completa → completa | B021, B025 |
| `A03-M25-T10` | policy gradient | A03-M25 | completa → completa | B022 |
| `A04-M26-T06` | backpropagation | A04-M26 | completa → completa | B023 |
| `A04-M27-T04.02` | Layer Normalization | A04-M27 | completa → completa | B022, B023 |
| `A04-M27-T10` | Gradient clipping | A04-M27 | completa → completa | B025 |
| `A04-M27-T12` | Learning rate scheduling | A04-M27 | completa → completa | B025 |
| `A04-M28-T04` | convolución | A04-M28 | completa → completa | B023 |
| `A04-M28-T05` | pooling | A04-M28 | completa → completa | B023 |
| `A04-M29-T02.02` | Multi-head attention | A04-M29 | completa → completa | B022, B025 |
| `A04-M29-T06` | RoPE | A04-M29 | completa → completa | B022, B025 |
| `A04-M29-T16` | MoE | A04-M29 | completa → completa | B025, B029 |
| `A05-M33-T01` | Tokenización | A05-M33 | completa → completa | B025 |
| `A05-M33-T02` | subwords | A05-M33 | completa → completa | B025 |
| `A05-M34-T04` | decodificación autoregresiva | A05-M34 | completa → completa | B022 |
| `A05-M34-T06` | Datos para entrenamiento de LLM | A05-M34 | completa → completa | B025 |
| `A05-M34-T10` | SFT | A05-M34 | completa → completa | B025 |
| `A05-M34-T11` | Instruction tuning | A05-M34 | completa → completa | B025 |
| `A05-M34-T13` | Limitaciones de LLM | A05-M34 | completa → completa | B026 |
| `A05-M35-T03` | RLHF | A05-M35 | completa → completa | B022, B025 |
| `A05-M35-T05` | DPO | A05-M35 | completa → completa | B025 |
| `A05-M35-T08` | Razonamiento de LLM | A05-M35 | completa → completa | B022 |
| `A05-M35-T09` | inference-time computation | A05-M35 | completa → completa | B022 |
| `A05-M35-T14` | RAG | A05-M35 | completa → completa | B021, B024, B028 |
| `A05-M35-T15` | Grounding de LLM y agentes | A05-M35 | completa → completa | B021 |
| `A05-M35-T16` | tool use | A05-M35 | completa → completa | B021, B024 |
| `A05-M35-T18` | agentes | A05-M35 | completa → completa | B021, B024, B028 |
| `A05-M37-T02` | DDPM | A05-M37 | completa → completa | B025 |
| `A05-M37-T05` | latent diffusion | A05-M37 | completa → completa | B025 |
| `A05-M37-T08` | guidance | A05-M37 | completa → completa | B025 |
| `A05-M37-T11` | U-Net | A05-M37 | completa → completa | B025 |
| `A05-M38-T12` | transferencia de estilo | A05-M38 | completa → completa | B025 |
| `A05-M43-T01` | VLM | A05-M43 | completa → completa | B025 |
| `A05-M43-T02` | MLLM | A05-M43 | completa → completa | B025 |
| `A06-M44-T07` | strides | A06-M44 | completa → completa | B023 |
| `A06-M48-T01.01` | Data parallelism | A06-M48 | completa → completa | B023, B025 |
| `A06-M48-T01.02` | Model parallelism | A06-M48 | completa → completa | B023 |
| `A06-M48-T06` | mixed precision | A06-M48 | completa → completa | B025 |
| `A06-M48-T07` | low-precision training | A06-M48 | completa → completa | B023, B025 |
| `A06-M49-T01` | LoRA | A06-M49 | completa → completa | B025 |
| `A06-M49-T02` | PEFT | A06-M49 | completa → completa | B025, B029 |
| `A06-M49-T04.01` | Post-training quantization (PTQ) | A06-M49 | completa → completa | B023, B025 |
| `A06-M49-T04.02` | Quantization-aware training (QAT) | A06-M49 | completa → completa | B023, B025 |
| `A06-M49-T09` | distillation | A06-M49 | completa → completa | B022, B024 |
| `A06-M49-T10` | model merging | A06-M49 | completa → completa | B025 |
| `A06-M49-T11.01` | KV cache | A06-M49 | completa → completa | B022, B025 |
| `A06-M49-T15.02` | Aceleración de LLM | A06-M49 | completa → completa | B023, B025 |
| `A06-M50-T02` | Consumo de memoria computacional | A06-M50 | completa → completa | B025 |
| `A06-M50-T04` | latencia | A06-M50 | completa → completa | B021, B023 |
| `A06-M50-T05` | throughput | A06-M50 | completa → completa | B022, B023 |
| `A06-M50-T06` | caching | A06-M50 | completa → completa | B021, B025 |
| `A06-M50-T09` | LLM serving | A06-M50 | completa → completa | B023, B025 |
| `A06-M50-T10` | inferencia a escala | A06-M50 | completa → completa | B024, B025 |
| `A06-M50-T11` | evaluación de rendimiento | A06-M50 | completa → completa | B021, B023 |
| `A07-M53-T01` | Análisis de errores | A07-M53 | completa → completa | B024 |
| `A07-M53-T02` | Métricas de evaluación de IA | A07-M53 | completa → completa | B021, B024 |
| `A07-M53-T03` | Validación de modelos de IA | A07-M53 | completa → completa | B021, B024, B025 |
| `A07-M53-T07` | adversarial learning | A07-M53 | completa → completa | B026, B027, B029 |
| `A07-M53-T09` | trustworthy AI | A07-M53 | completa → completa | B027, B028, B029 |
| `A07-M53-T17` | evaluación automatizada | A07-M53 | completa → completa | B021, B024 |
| `A07-M53-T18` | LLM-as-a-Judge | A07-M53 | completa → completa | B021, B022, B024, B025 |
| `A08-M58-X01` | Agentes autónomos | A08-M58 | completa → completa | B027, B028 |
| `A08-M59-X01` | Equidad y sesgos | A08-M59 | completa → completa | B029 |
| `A08-M59-X02` | Responsabilidad y transparencia | A08-M59 | completa → completa | B028, B029 |
| `A08-M59-X03` | Privacidad y consentimiento | A08-M59 | completa → completa | B028, B029 |
| `A08-M59-X04` | Propiedad intelectual | A08-M59 | completa → completa | B026, B029 |
| `A08-M60-T03` | reproducibilidad | A08-M60 | completa → completa | B025 |

### 3.5 Temas ya `parcial` enriquecidos sin cambio de estado (19 temas)

| Tema ID | Tema | Materia | Estado | Libros nuevos |
|---|---|---|---|---|
| `A01-M06-T01` | Inferencia | A01-M06 | parcial → parcial | B024 |
| `A01-M06-T05.01` | Análisis estadístico | A01-M06 | parcial → parcial | B024 |
| `A01-M06-T05.02` | Incertidumbre predictiva | A01-M06 | parcial → parcial | B024 |
| `A02-M13-T05` | jerarquía de memoria | A02-M13 | parcial → parcial | B023 |
| `A03-M20-T04` | razonamiento | A03-M20 | parcial → parcial | B022, B026 |
| `A04-M32-T08` | catastrophic forgetting | A04-M32 | parcial → parcial | B025 |
| `A05-M33-T10.02` | Generación de código | A05-M33 | parcial → parcial | B026 |
| `A05-M35-T17` | function calling | A05-M35 | parcial → parcial | B028 |
| `A06-M44-T08` | layouts | A06-M44 | parcial → parcial | B023 |
| `A06-M45-T01` | Optimización de grafos | A06-M45 | parcial → parcial | B022, B023 |
| `A06-M45-T02` | runtime | A06-M45 | parcial → parcial | B023 |
| `A06-M45-T04` | C++ | A06-M45 | parcial → parcial | B023 |
| `A07-M52-T01` | XAI | A07-M52 | parcial → parcial | B027, B029 |
| `A07-M53-T05` | incertidumbre | A07-M53 | parcial → parcial | B024 |
| `A07-M53-T06` | Generalización fuera de distribución (OOD) | A07-M53 | parcial → parcial | B029 |
| `A08-M57-X06` | Interacción humano-IA | A08-M57 | parcial → parcial | B021, B024, B028 |
| `A08-M58-X06` | Evaluación de sistemas multiagente | A08-M58 | parcial → parcial | B021, B024, B028 |
| `A08-M59-X06` | Regulación de IA y jurisdicciones | A08-M59 | parcial → parcial | B028, B029 |
| `A08-M60-T02` | diseño experimental | A08-M60 | parcial → parcial | B021, B025 |

## 4. Aporte individual de cada libro nuevo (`B021–B029`)

| ID | Título corto | Nuevas corr. | Temas únicos | Como principal | `completa` | `parcial` | Áreas impactadas |
|---|---|---:|---:|---:|---:|---:|---|
| B021 | AI Evals in Practice | 17 | 15 | 0 | 7 | 10 | A03, A05, A06, A07, A08 |
| B022 | Build a Reasoning Model (From Scratch) | 33 | 21 | 1 | 23 | 10 | A01, A03, A04, A05, A06, A07 |
| B023 | CUDA for LLMs | 58 | 31 | 5 | 26 | 32 | A01, A02, A04, A06 |
| B024 | Evals for AI Engineers | 20 | 18 | 1 | 7 | 13 | A01, A05, A06, A07, A08 |
| B025 | Fine-Tuning AI | 61 | 48 | 3 | 29 | 32 | A01, A02, A03, A04, A05, A06, A07, A08 |
| B026 | Large Language Models in Cybersecurity | 13 | 11 | 0 | 3 | 10 | A02, A03, A05, A06, A07, A08 |
| B027 | Adversarial Machine Learning | 11 | 8 | 1 | 5 | 6 | A02, A06, A07, A08 |
| B028 | Jailbreaking LLMs | 27 | 17 | 1 | 4 | 23 | A02, A05, A07, A08 |
| B029 | Privacy and Security for Large Language Models | 31 | 22 | 3 | 12 | 19 | A02, A04, A06, A07, A08 |

*Nota:* Un tema puede recibir referencias de varios libros nuevos; por ello la suma de "Temas únicos" por libro supera el total global de temas tocados (121).

## 5. Brechas bibliográficas restantes (`sin_cobertura`: 152 temas)

### A01 (7 temas sin cobertura)

- **A01-M01 (Matemática discreta)** (3): `A01-M01-T02` lógica, `A01-M01-T03` relaciones, `A01-M01-T07` demostraciones (desarrollo propuesto de la asignatura)
- **A01-M02 (Álgebra lineal y computacional)** (1): `A01-M02-T11` mínimos cuadrados ponderados
- **A01-M03 (Cálculo diferencial, integral y matricial)** (1): `A01-M03-T03` integrales
- **A01-M04 (Ecuaciones diferenciales y métodos numéricos)** (2): `A01-M04-T01` ODE, `A01-M04-T02` SDE

### A02 (35 temas sin cobertura)

- **A02-M10 (Estructuras de datos y algoritmos)** (4): `A02-M10-T02.01` Diseño de algoritmos, `A02-M10-T02.02` Análisis de algoritmos, `A02-M10-T03` complejidad, `A02-M10-T04` algoritmos avanzados
- **A02-M11 (Autómatas y lenguajes formales)** (7): `A02-M11-X01` Autómatas finitos deterministas, `A02-M11-X02` Autómatas finitos no deterministas, `A02-M11-X04` Lenguajes regulares, `A02-M11-X05` Gramáticas libres de contexto, `A02-M11-X06` Autómatas de pila, `A02-M11-X07` Máquinas de Turing, `A02-M11-X08` Decidibilidad
- **A02-M12 (Teoría de lenguajes de programación)** (6): `A02-M12-X01` Sintaxis y semántica, `A02-M12-X02` Sistemas de tipos, `A02-M12-X03` Ámbito y bindings, `A02-M12-X04` Paradigmas de programación, `A02-M12-X05` Semántica operacional, `A02-M12-X06` Gestión de memoria en lenguajes
- **A02-M13 (Arquitectura de computadores)** (2): `A02-M13-T04` NPU, `A02-M13-T06` arquitectura computacional
- **A02-M14 (Sistemas operativos y programación de sistemas)** (3): `A02-M14-T01` Procesos del sistema operativo, `A02-M14-T02` Gestión de memoria del sistema operativo, `A02-M14-T04` programación de sistemas
- **A02-M15 (Computación paralela)** (1): `A02-M15-T01` Multicore
- **A02-M17 (Diseño de compiladores)** (6): `A02-M17-X01` Análisis léxico, `A02-M17-X02` Análisis sintáctico, `A02-M17-X03` Análisis semántico, `A02-M17-X04` Representación intermedia, `A02-M17-X05` Optimización de código, `A02-M17-X06` Generación de código
- **A02-M18 (Fundamentos matemáticos y verificación formal)** (5): `A02-M18-X01` Lógica proposicional y de predicados, `A02-M18-X02` Sistemas de transición, `A02-M18-X03` Invariantes, `A02-M18-X05` Demostración de teoremas, `A02-M18-X06` Verificación de programas
- **A02-M19 (Seguridad informática y privacidad)** (1): `A02-M19-X01` Confidencialidad, integridad y disponibilidad

### A03 (12 temas sin cobertura)

- **A03-M20 (Fundamentos de inteligencia artificial)** (2): `A03-M20-T02` búsqueda, `A03-M20-T06` modelos neuro-simbólicos
- **A03-M21 (Ciencia de datos, minería de datos y Big Data)** (1): `A03-M21-T04.02` Minería de datos
- **A03-M22 (Machine Learning y reconocimiento de patrones)** (2): `A03-M22-T03` Naive Bayes, `A03-M22-T04.02` QDA
- **A03-M23 (Teoría del aprendizaje estadístico)** (1): `A03-M23-T01` PAC
- **A03-M24 (Machine Learning probabilístico y bayesiano)** (1): `A03-M24-T06` Bayesian Neural Networks
- **A03-M25 (Reinforcement Learning)** (5): `A03-M25-T06` punto fijo, `A03-M25-T13` imitación, `A03-M25-T14` behavioral cloning, `A03-M25-T17` model-based RL, `A03-M25-T18` multitask RL

### A04 (12 temas sin cobertura)

- **A04-M27 (Teoría y entrenamiento avanzado de Deep Learning)** (2): `A04-M27-T09` Muon, `A04-M27-T11` μP
- **A04-M28 (Arquitecturas convolucionales y secuenciales)** (1): `A04-M28-T10` Neural Turing Machines
- **A04-M29 (Transformers y arquitecturas modernas)** (5): `A04-M29-T11` dinámica de estados, `A04-M29-T14` Visual Mamba, `A04-M29-T15` Arquitecturas híbridas Transformer/SSM, `A04-M29-T18` Comparación sistemática SSM/Transformer (Berkeley), `A04-M29-T20` verificación de máscaras (CMU)
- **A04-M32 (Adaptación y aprendizaje continuo)** (4): `A04-M32-T04` meta-learning, `A04-M32-T09` test-time prompt tuning, `A04-M32-T10` dynamic prefix weighting, `A04-M32-T11` probabilistic prompting

### A05 (40 temas sin cobertura)

- **A05-M33 (Natural Language Processing)** (3): `A05-M33-T05` parsing, `A05-M33-T06` correferencia, `A05-M33-T11` Neural Dependency Parsing
- **A05-M34 (LLM y modelos fundacionales)** (1): `A05-M34-T14` decodificación contrastiva
- **A05-M36 (Modelos generativos)** (1): `A05-M36-T07` Generación de video
- **A05-M37 (Diffusion Models y Flow Matching)** (8): `A05-M37-T07` DPM-Solver, `A05-M37-T09` score distillation, `A05-M37-T10` rectified flow, `A05-M37-T12` DiT, `A05-M37-T13` muestreo paralelo, `A05-M37-T14` feature reuse, `A05-M37-T15` diffusion language models, `A05-M37-T17` destilación de modelos generativos (UNIST)
- **A05-M40 (Comprensión y procesamiento de video)** (9): `A05-M40-T02.01` Point tracking, `A05-M40-T04` Reconocimiento de acciones, `A05-M40-T05` Segmentación de acciones, `A05-M40-T06` anticipación de acciones, `A05-M40-T07` event boundaries, `A05-M40-T08` temporal localization, `A05-M40-T09` video summarization, `A05-M40-T10` Video QA, `A05-M40-T12` superresolución temporal
- **A05-M41 (Machine Learning para series temporales)** (4): `A05-M41-T01` Time series foundation models, `A05-M41-T02` Transformers temporales, `A05-M41-T04` channel masking, `A05-M41-T06` adaptación de señales
- **A05-M42 (Visión 3D y representaciones neuronales)** (5): `A05-M42-T01` Nubes de puntos, `A05-M42-T02` PointNet, `A05-M42-T04` Gaussian Splatting, `A05-M42-T06` Moving Least Squares, `A05-M42-T07` Marching Squares
- **A05-M43 (Multimodal Machine Learning)** (9): `A05-M43-T03` tensor fusion, `A05-M43-T09` audio-video, `A05-M43-T10` co-learning, `A05-M43-T11` distillation cross-modal, `A05-M43-T12` razonamiento modular, `A05-M43-T13` cuantificación, `A05-M43-T14` omni any-to-any, `A05-M43-T15` post-training multimodal, `A05-M43-T16` Agentes multimodales (POSTECH)

### A06 (14 temas sin cobertura)

- **A06-M44 (Diseño e implementación de frameworks neuronales)** (1): `A06-M44-T14` Implementación de operadores tensoriales (UNIST)
- **A06-M47 (Dispositivos semiconductores para IA)** (6): `A06-M47-X01` Física de semiconductores, `A06-M47-X02` Diodos y transistores MOSFET, `A06-M47-X03` Tecnología CMOS, `A06-M47-X04` Memorias semiconductoras, `A06-M47-X05` Consumo y disipación térmica, `A06-M47-X06` Dispositivos para computación en memoria
- **A06-M48 (Entrenamiento distribuido y eficiente)** (2): `A06-M48-T03` gradient compression, `A06-M48-T05` adaptive batching
- **A06-M49 (Optimización de modelos y Edge AI)** (5): `A06-M49-T04.03` Zero-shot quantization, `A06-M49-T12` reducción de tokens visuales, `A06-M49-T13` TinyML, `A06-M49-T14` on-device fine-tuning, `A06-M49-T15.01` Aceleración de modelos de video

### A07 (11 temas sin cobertura)

- **A07-M52 (Interpretabilidad, causalidad e ingeniería inversa)** (6): `A07-M52-T02` LRP, `A07-M52-T09` SAE, `A07-M52-T10` steering, `A07-M52-T11` dictionary-based interpretability, `A07-M52-T13.02` Inferencia causal, `A07-M52-T15` weight-space learning
- **A07-M53 (Evaluación, robustez y seguridad de IA)** (5): `A07-M53-T04` calibración, `A07-M53-T10` machine unlearning, `A07-M53-T13` evaluación temporal, `A07-M53-T14` Evaluación de Video-LLM, `A07-M53-T19` OOD Detection (Yonsei)

### A08 (21 temas sin cobertura)

- **A08-M54 (Scientific Machine Learning)** (4): `A08-M54-T01` PINN, `A08-M54-T02` Deep Neural Operators, `A08-M54-T03` Fourier Neural Operators, `A08-M54-T05` restricciones físicas
- **A08-M55 (IA aplicada a ingeniería)** (4): `A08-M55-X01` Modelado de sistemas físicos, `A08-M55-X02` Datos de sensores industriales, `A08-M55-X05` Mantenimiento predictivo, `A08-M55-X06` Validación física de modelos
- **A08-M57 (Interacción humano-computadora)** (4): `A08-M57-X01` Diseño centrado en usuarios, `A08-M57-X02` Usabilidad, `A08-M57-X03` Accesibilidad, `A08-M57-X04` Prototipado
- **A08-M58 (Sistemas multiagente y computación social)** (4): `A08-M58-X02` Coordinación y comunicación, `A08-M58-X03` Cooperación y competencia, `A08-M58-X04` Sistemas multiagente distribuidos, `A08-M58-X05` Simulación social
- **A08-M60 (Metodología de investigación y proyecto integrador)** (5): `A08-M60-T01` Lectura científica, `A08-M60-T05` reproducción de papers, `A08-M60-T07` investigación individual, `A08-M60-T08` capstone, `A08-M60-T09` tesis

## 6. Decisiones metodológicas clave y verificaciones de lectura

- **Preservación estricta de T6.2:** Las 832 correspondencias reales previas (`B001–B020`) se conservaron idénticas campo a campo, manteniendo intacta su lectura `principal` cuando el tema ya contaba con cobertura. Las nuevas correspondencias `B021–B029` se registraron como `principal` únicamente en los 15 temas que pasaron de `sin_cobertura` a cubiertos.
- **Unicidad de lectura principal:** Cada uno de los 425 temas con cobertura tiene exactamente 1 fila `tipo_lectura='principal'`.
- **Calibración (`A07-M53-T04`) mantenida como `sin_cobertura`:** Se verificó mediante lectura de `B021` (pp. 67–68) y búsqueda FTS5 que `B021`/`B024` tratan la *calibración de jueces LLM contra humanos* (correlación, MAE, sesgo), no la calibración probabilística clásica (Platt scaling, temperature scaling de calibración, isotonic regression, ECE). Por rigor curricular, esas referencias se vincularon a `A07-M53-T18` (`LLM-as-a-Judge`) y no a `A07-M53-T04`.
- **Verificaciones negativas confirmadas en FTS5:** `machine unlearning`, `CIA triad`, `zero-shot quantization`, `gradient compression`, `TinyML`, `Platt scaling / ECE`, `out of distribution detection OOD` no presentan cobertura sustantiva nueva en `B021–B029`.
- **KTO (`A05-M35-T06`):** Verificado en `B025` p. 317 (`Beyond DPO`): introducción conceptual breve sin derivación ni implementación → `parcial`.
- **Hardware-software co-design (`A06-M46-T02`):** Verificado en `B023` p. 252 (`8.4.4 What this evolution teaches us`): análisis concreto de co-diseño entre Flash Attention 1–4 y Hopper/Blackwell (sin ASIC/FPGA general) → `parcial`.
- **Compresión de KV cache (`A06-M49-T11.02`):** Verificado en `B025` p. 488 (`KV-Cache Quantization` INT8/4-bit + `PagedAttention` + `Prefix Caching`) → `parcial` → `completa`.
- **Máscaras de padding (`A04-M29-T04`):** Verificado en `B022` pp. 394–397 (`E.3 Padding and attention masks`, left-padding + máscara causal) → `parcial` → `completa`.
- **Privacidad de datos médicos (`A08-M56-X06`):** `B029` (`C009-S001`, pp. 282–289) cubre notas clínicas sintéticas, LoRA y DP/RDP sin desarrollar normativa HIPAA detallada → `parcial`.
- **Evaluación de interfaces (`A08-M57-X05`):** `B024` (`C010`, pp. 233–260) cubre interfaces HCI especializadas para revisión humana de trazas (EvalGen, DocWrangler), no usabilidad general → `parcial`.
- **No modificación de fuentes:** No se re-inventariaron libros, no se reprocesaron PDFs, no se alteró `odd/outputs/t6-2/`, no se modificaron los CSV del programa ni `ai-learning`.

## 7. Errores, limitaciones y alcance

- **Limitaciones de extracción previas:** `B024`, `B025` carecen de numeración de página impresa en el inventario (`pagina_impresa_inicio/fin` vacíos en CSV, igual que en T6.2 cuando no existe dato impreso); se conservan páginas físicas exactas.
- **Formato `seccion_nivel`:** En `inventory_sections` los capítulos y apéndices comparten código `C`; al exportar el CSV se normalizó a `'capitulo'` y `'apendice'` según el contrato exacto de T6.2.
- **Sin cambios de esquema ni nuevas categorías:** Se mantuvieron exactamente las 19 columnas de `correspondencias_curriculo_biblioteca.csv` y las 21 columnas de `resumen_cobertura_temas.csv`, codificadas en UTF-8 con BOM.
- **Alcance detenido:** T6.4 concluye aquí a la espera de revisión y aprobación del usuario. No se inició T6.5 ni se actualizó `ai-learning`.

## 8. Artefactos generados

- `odd/outputs/t6-4/correspondencias_curriculo_biblioteca.csv` (1255 filas de datos, 19 columnas).
- `odd/outputs/t6-4/resumen_cobertura_temas.csv` (608 filas de datos, 21 columnas).
- `odd/outputs/t6-4/resumen_ejecutivo_t64.md` (este informe).
