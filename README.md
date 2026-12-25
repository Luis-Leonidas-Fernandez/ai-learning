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
│   ├── catalogo_bibliografico.csv
│   ├── correspondencias_curriculo_biblioteca.csv
│   ├── profundidad_referencias_b030_b040.csv
│   ├── resumen_cobertura_temas.csv
│   ├── resumen_ejecutivo_t62.md
│   ├── resumen_ejecutivo_t64.md
│   ├── resumen_ejecutivo_t64_v13_b040.md
│   └── itinerario/
│       ├── etapas_y_modulos.csv
│       ├── secuencia_temas.csv
│       ├── itinerario_aprendizaje.md
│       ├── generar_v13.py
│       └── s2..s6_decisiones_y_metricas.md
├── temas/
│   └── A01-matematicas/ ... A08-ia-aplicada/
│       └── A02-ciencias-computacion/A02-M09-programacion-computacion-cientifica/A02-M09-T05-vectorizacion/
├── proyectos/
│   ├── machine-learning/
│   └── deeplearning/
├── web/
│   ├── astro.config.mjs
│   ├── package.json
│   ├── package-lock.json
│   ├── src/
│   │   ├── components/
│   │   ├── lib/curriculum.ts
│   │   ├── pages/
│   │   └── styles/custom.css
│   └── tests/curriculum.test.ts
├── requirements-temas.txt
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
- **700 obligatory dependencies** (**0 cycles**), **372 recommended dependencies**, **105 hierarchical relations** (`padre_id`), and **22 validated topic relations**.

## Web Platform Architecture

AI Learning includes a static hybrid web platform under `web/` built with **Astro**, **Starlight**, **TypeScript**, **MDX**, **KaTeX**, and **Pagefind**:

- **Single source of truth:** `web/src/lib/curriculum.ts` reads the five core curriculum, coverage, and itinerary CSV artifacts in `programa/` directly at build time, plus optionally `catalogo_bibliografico.csv` for enriched book metadata and `profundidad_referencias_b030_b040.csv` for B030–B040 reference depth notes. No database or duplicated curriculum JSON is maintained.
- **Six implemented views:** Home (`/`), Academic Areas (`/areas/`, `/areas/[area_id]/`), Subjects (`/materias/[materia_id]/`), Individual Topics (`/temas/[tema_id]/` — 577 canonical URLs, excluding the 31 grouping nodes), Pedagogical Itinerary (`/itinerario/`), and Projects (`/proyectos/`).
- **Content availability vs. learning progress:** educational files under `temas/` are detected automatically from YAML `tema_id` frontmatter; file existence never marks a topic as learned or mastered.
- **Offline search and math:** static Pagefind search index across all generated routes and build-time KaTeX rendering with zero runtime math JS.
- **Code without duplication:** topic MDX files embed real Python source, test, and benchmark files directly via Vite `?raw` imports.

### Prerequisites

- **Node.js** `>= 22.23.4` and **npm** `>= 9.6.5` (for `web/`).
- **Python** `3.11+` or `3.12+` recommended for topic practices (the historical W4.4 pilot benchmark was executed on macOS system Python `3.9.6` with `numpy 2.0.2` and `pytest 8.4.2`).

### Install, Run, Build, and Test (Web)

```bash
cd web
npm ci              # Reproducible install from package-lock.json
npm run dev         # Local development server
npm test            # Curriculum integrity and availability/progress tests
npm run check       # Astro and TypeScript diagnostics
npm run build       # Static build in web/dist/ + Pagefind search index
npm run preview     # Local preview of the production build
```

### Python Virtual Environment and Topic Practice

Dependencies for topic practices are listed in `requirements-temas.txt` (`numpy` and `pytest`). Use a local virtual environment (`.venv/` is ignored by Git):

```bash
# From repository root
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
python -m pip install -r requirements-temas.txt

# Pilot topic tests (A02-M09-T05: Vectorización)
cd temas/A02-ciencias-computacion/A02-M09-programacion-computacion-cientifica/A02-M09-T05-vectorizacion
python -m pytest -v tests/test_vectorizacion.py

# Reproducible benchmark (writes to a temporary directory by default;
# does NOT overwrite historical W4.4 artifacts in resultados/ or assets/)
python practica/benchmark.py

# Or choose an explicit output directory
python practica/benchmark.py --output-dir /tmp/vectorizacion-replica
```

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

**LLM Wiki** is an independent project serving strictly as an external read-only bibliographic knowledge provider via MCP (`biblioteca-ia`). LLM Wiki handles book processing, inventories, search, and chapter/section retrieval; it is **not** a build or runtime dependency of AI Learning. AI Learning owns the curriculum, itinerary, educational content, code, experiments, projects, and web platform. Books, databases, and agent memories are never copied or mixed across projects.

## Engineering Principles

All decisions follow **KISS** (keep solutions simple), **YAGNI** (avoid speculative infrastructure and unused scaffolds), and **DRY** (reuse source code and structured CSVs without manual duplication).

## Version Control

This repository is **public**. It tracks approved curriculum CSVs, documentation, original notes, code, tests, lockfiles, and legitimate project assets. It excludes credentials, virtual environments, installed dependencies (`node_modules/`), build outputs (`dist/`), caches, large datasets, model weights, local IDE/agent configuration, independent nested repositories, and restricted third-party books.

## Current Status

- **Completed:** `T6.1`–`T6.5` & **`B001–B040` v1.3 curriculum contrast integration** (40-book catalog and approved deliverables from `t6-4-v13-b040`: **374 complete**, **6 complete combined** [`380` total complete], **102 partial**, **95 uncovered**, **482/577 = 83.5%** total coverage, **1,671 real correspondences**; active path `E0–E5`: **86.6%** covered, `58` uncovered; verification aligned to `principal`: `206` reading / `371` structure / `31` n/a), `S1–S6` (pedagogical sequencing and immutable curriculum `v1.3`), and `W4` (`W4.1`–`W4.5`: Astro + Starlight platform, curriculum engine, six approved visual views, pilot topic `A02-M09-T05 — Vectorización`, and integral validation).
- **Content availability:** `1 of 577` assessable topics published (`A02-M09-T05`). Approving educational content does **not** record learning completion; student progress remains independent and unregistered.
- **Not yet started:** `W5` (progressive topic expansion and future learning-progress tracking) and GitHub Pages publication configuration.
