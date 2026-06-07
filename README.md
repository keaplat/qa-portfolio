# QA Portfolio

Central index for a QA automation portfolio built to present engineering depth rather than isolated demo tests.

## Portfolio goals

- Show breadth across UI, API, integration, CI/CD and AI-QA.
- Present each repository with clear business value and technical scope.
- Make it easy for recruiters and hiring managers to navigate the work.

## Repositories

| Repository | Focus | Stack |
|---|---|---|
| [`playwright-qa-showcase`](https://github.com/keaplat/playwright-qa-showcase) | Cross-browser web automation with Page Object Model | Playwright, TypeScript, GitHub Actions |
| [`api-test-automation`](https://github.com/keaplat/api-test-automation) | API authentication, CRUD, negative cases and schema validation | Playwright API, TypeScript, Zod |
| [`qa-system-integration-lab`](https://github.com/keaplat/qa-system-integration-lab) | UI + API + DB validation with containerized environment | Playwright, PostgreSQL, Docker Compose |
| [`genai-qa-evals`](https://github.com/keaplat/genai-qa-evals) | LLM evaluation, regression checks and prompt robustness | Python, pytest, evaluation metrics |

## What this portfolio demonstrates

- Test strategy split between smoke, regression and integration.
- Use of reports, traces, and actionable CI artifacts.
- Data factories, fixtures and modular test architecture.
- Reproducible environments with Docker when the system under test needs infrastructure.
- A dedicated AI-QA track instead of generic "prompt usage".

## How this repo is used

- `data/projects.json` is the source of truth for project metadata.
- `npm run validate` checks that required fields and links are present.
- `npm run build` regenerates `index.html` for GitHub Pages or direct hosting.
