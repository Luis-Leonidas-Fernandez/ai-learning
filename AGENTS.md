# AGENTS.md — AI Learning

Repository-specific rules for AI agents (global workflow and memory rules are inherited from Gentle AI):

- Keep `ai-learning` strictly independent from `llmwiki`; never modify `llmwiki` files, DB, or memory.
- Before saving to Engram, verify `mem_current_project` resolves to `ai-learning` (never guess or fall back to another project).
- Use the `llmwiki` MCP server (`biblioteca-ia`) strictly as an external read-only bibliographic provider; do not copy books or databases here.
- Treat `programa/*.csv`, `programa/resumen_ejecutivo_t62.md`, and closed S1–S6 outputs as approved artifacts; do not regenerate or edit them without explicit approval.
- Use `tema_id` from the approved CSVs as the stable academic identifier across notes, exercises, code, and projects.
- Create topic directories and content progressively as study advances; never pre-generate all 577 topic directories.
- Follow `docs/metodo-generacion-temas.md` as the approved reusable method for generating topic content (`v1.4`, `B001–B040`, 10-section contract, adaptive profiles, `LLM Wiki` read-only protocol).
- Separate individual topic practices (`temas/`) from multi-topic integrative projects (`proyectos/`).
- Avoid duplicating implementations; reference original source files and CSVs directly.
- Keep `proyectos/deeplearning/proyectos/MINIST-PROJECT/mnist-neural-network-numpy/` independent; do not absorb it, add submodules, or modify its repo.
- Apply KISS, YAGNI, and DRY; avoid premature infrastructure (DB, Docker, cloud, unused dependencies).
- Request explicit approval before major architectural changes, public releases, or `git commit`/`git push`.
