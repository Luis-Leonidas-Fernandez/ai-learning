<img src="assets/ai-learning-universities.webp" alt="AI Learning" width="100%">

# AI Learning

A public, independent repository for the systematic academic and scientific study of artificial intelligence, mathematics, Machine Learning, Deep Learning, modern architectures, and original research.

## Objective

Organize learning and research around an approved curriculum (**v1.3**) spanning **8 academic areas**, **60 subjects**, **65 pedagogical modules**, and **577 assessable topics** (+ **31 grouping nodes**, **608 total records**), connecting each topic with its bibliographic references, theory, mathematical foundations, exercises, original implementations, and experiments.

Curriculum design draws inspiration from nine universities—**Carnegie Mellon University**, **KAIST**, **MIT**, **POSTECH**, **Seoul National University**, **Stanford University**, **UNIST**, **UC Berkeley**, and **Yonsei University**—as academic reference only, with **no institutional affiliation or endorsement**.

## Academic Areas

| ID | Area |
|---|---|
| `A01` | Mathematics |
| `A02` | Computer Science |
| `A03` | Machine Learning |
| `A04` | Deep Learning |
| `A05` | Advanced Models |
| `A06` | AI Systems |
| `A07` | Evaluation and Security |
| `A08` | Applied AI |

## Repository Structure

```text
ai-learning/
├── assets/
│   └── ai-learning-universities.webp
├── bucle-aprendizaje/
│   └── bucle-aprendizaje.docx
├── programa/
│   ├── Programa_IA_temas_v1.2.csv
│   ├── Programa_IA_temas_v1.3.csv
│   ├── correspondencias_curriculo_biblioteca.csv
│   ├── resumen_cobertura_temas.csv
│   ├── resumen_ejecutivo_t62.md
│   └── itinerario/
│       ├── etapas_y_modulos.csv
│       ├── secuencia_temas.csv
│       ├── itinerario_aprendizaje.md
│       ├── generar_v13.py
│       └── s2..s6_decisiones_y_metricas.md
├── temas/
│   └── A01-matematicas/ ... A08-ia-aplicada/
├── proyectos/
│   ├── machine-learning/
│   └── deeplearning/
├── web/
├── AGENTS.md
├── README.md
└── .gitignore
```

Area identifiers, subject names, and `tema_id` values follow the approved CSV files in `programa/`. Topic directories are created progressively as study advances rather than generated in bulk.

## Pedagogical Itinerary

The S1–S6 sequencing organizes the **577 assessable topics** into a spiral itinerary (`programa/itinerario/itinerario_aprendizaje.md`):

- **434 active-path topics** across stages `E0–E5` (modules `1–39`, `orden_global 1..434`).
- **72 `ON_DEMAND` topics** activated as needed by projects or tracks.
- **71 `DEFERRED` topics** preserved for later expansion.
- **700 obligatory dependencies** (**0 cycles**), **372 recommended dependencies**, and **105 hierarchical relations** (`padre_id`).

## Learning and Research Methodology

The project follows two complementary loops documented in `bucle-aprendizaje/bucle-aprendizaje.docx`:

- **Learning loop:** select a topic (`tema_id`), consult bibliographic references in LLM Wiki, study theory and mathematics, solve exercises, write original code, review tests and errors, and consolidate notes.
- **Research and experimentation loop:** formulate clear, falsifiable hypotheses, run reproducible baselines and ablations, measure trade-offs quantitatively, and retain changes only when supported by evidence.

Automation supports experimentation and workflow discipline without replacing human technical understanding.

## Practices, Projects, and External Repositories

- **Topic practices:** theory, exercises, and focused implementations scoped to a single `tema_id` under `temas/`.
- **Integrative projects:** multi-topic implementations under `proyectos/`, referencing relevant `tema_id` entries without duplicating shared code.
- **Independent related project:** [mnist-neural-network-numpy](https://github.com/Luis-Leonidas-Fernandez/mnist-neural-network-numpy) is maintained in its own repository and intentionally excluded from version control here.

## Relationship with LLM Wiki

**LLM Wiki** is an independent project serving strictly as an external bibliographic knowledge provider via MCP (`biblioteca-ia`). LLM Wiki handles book processing, inventories, search, and chapter/section retrieval. AI Learning owns the curriculum, itinerary, educational content, code, experiments, projects, and web platform. Books, databases, and agent memories are never copied or mixed across projects.

## Engineering Principles

All decisions follow **KISS** (keep solutions simple), **YAGNI** (avoid speculative infrastructure and unused scaffolds), and **DRY** (reuse source code and structured CSVs without manual duplication).

## Planned Web Platform

A single multi-section website is planned to present the curriculum, references, topic content, and source code directly from this repository. Candidate technologies—**Astro**, **Starlight**, **TypeScript**, **Markdown/MDX**, and **KaTeX**—will be evaluated during **W2** and are **not yet implemented**.

## Version Control

This repository is **public**. It tracks approved curriculum CSVs, documentation, original notes, code, tests, and legitimate project assets. It excludes credentials, virtual environments, installed dependencies, large datasets, model weights, local IDE/agent configuration, independent nested repositories, and restricted third-party books.

## Current Status

- **Completed:** T6.1 (library inventory), T6.2 (curriculum-to-library mapping), and S1–S6 (pedagogical sequencing and curriculum `v1.3`).
- **In progress (W1/W1.1):** repository initialization, `.gitignore`, documentation, and isolated Engram setup.
- **Pending:** W2 web stack evaluation and progressive topic implementation. No web framework or runtime dependencies are installed yet.
