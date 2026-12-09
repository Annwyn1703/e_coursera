# Verification Report — Tax Calculator

| Question | Requirement | Evidence | Status | Points |
|---|---|---|---|---:|
| 1 | Jasmine unit tests | `evidence/environment-check.txt` | BLOCKED | 0/1 |
| 2 | Dockerfile | `evidence/environment-check.txt` | BLOCKED | 0/1 |
| 3 | Docker image build | `evidence/environment-check.txt` | BLOCKED | 0/1 |
| 4 | Local Docker deployment | `evidence/environment-check.txt` | BLOCKED | 0/1 |
| 5 | IBM Cloud Registry push | `evidence/environment-check.txt` | BLOCKED | 0/1 |
| 6 | IBM Cloud deployment | `evidence/environment-check.txt` | BLOCKED | 0/1 |
| 7 | Tekton tasks | `evidence/environment-check.txt` | BLOCKED | 0/1 |
| 8 | Tekton pipeline | `evidence/environment-check.txt` | BLOCKED | 0/1 |
| 9 | Successful Tekton PipelineRun | `evidence/environment-check.txt` | BLOCKED | 0/1 |
| 10 | Pipeline-built image deployment | `evidence/environment-check.txt` | BLOCKED | 0/1 |

Repository: https://github.com/Annwyn1703/tax-calculator (public, `main`).

Estimated verified rubric coverage: **0/10 points**. Agile planning artifacts exist, but they are not one of the ten scored execution tasks. No Coursera grade is claimed.

## Completed independently

- Added `agile/EPIC.md` and `agile/USER_STORIES.md` with ten scoped stories.
- Recorded real environment checks in `evidence/environment-check.txt`.

## Blockers

- The official Tax Calculator starter source and lab instructions are not in this workspace; no official starter repository URL was supplied or inferred.
- `ibmcloud` and `tkn` are unavailable; no authorized IBM Cloud account, registry namespace, course cluster, or deployment route was provided.
- `kubectl` points to local `kind-kind`, which cannot prove IBM Cloud or Skills Network deployment.
- No Docker build, cloud push, deployment, Tekton resource, screenshot, or success output is claimed. Provide the official starter/lab workspace plus authorized IBM Cloud and Tekton access to continue.
