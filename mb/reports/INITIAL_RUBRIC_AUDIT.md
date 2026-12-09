# SecondChance Initial Rubric Audit

**Audit date:** 2026-12-09  
**Workspace checked:** `/home/andb/Downloads/coursera/mb`  
**Git root:** `/home/andb/Downloads/coursera`  
**Branch:** `main`  
**Configured origin:** `https://github.com/Annwyn1703/coursera.git`  
**Current HEAD:** `a713946` (`Refactor code structure for improved readability and maintainability`)  
**Workspace status:** `mb/` contains only the audit/submission blocker documents. The parent repository has a pre-existing modified `C1_W3_Logistic_Regression.ipynb`; it was not changed.

## Scope finding

The current writable directory is not the SecondChance application repository. `git rev-parse --show-toplevel` resolves to the parent Coursera repository, outside the writable root. Git reports only `main` and `origin/main`; the local branch is one commit ahead of origin. The configured remote is `https://github.com/Annwyn1703/coursera.git`. No project source, package manifests, tests, Docker/Kubernetes configuration, or workflows are present in `mb/`, and a nearby directory scan found no `SecondChance` directory or Node project manifest. The connected GitHub account query returned no repositories for `Annwyn1703`, and repository search returned no `SecondChance` repository for that owner. Search of the verified IBM Developer Skills Network organization also returned no `SecondChance`/`backend-nodejs-capstone` starter. Search did surface similarly named public capstone/student repositories, but they are third-party submissions and are not confirmed as the user's source or an authorized starter. They were not cloned or modified. The user has said that running locally is acceptable, so a local app run can be used once source is available; it does not resolve the missing source or MongoDB configuration. Implementation, database verification, CI, and screenshots remain blocked. This audit does not treat absent files as passing implementations.

## Criterion audit

| Criterion | Points | Requirement | Existing implementation | Status | Missing work | Verification | Action |
|---|---:|---|---|---|---|---|---|
| 1 | 6 | Public GitHub project repository; issue template; at least eight correctly formatted, labeled user stories/issues | No `.github/ISSUE_TEMPLATE/user-story.md` or project files in writable workspace. Configured remote is `Annwyn1703/coursera` | BLOCKED | Locate the actual SecondChance repository and inspect its public access, issue template, issues, and labels | Local remote/branches inspected; GitHub connector search for `Annwyn1703` returned no repositories | Share/connect the repository or open its checkout in the writable workspace; then inspect issues before making changes |
| 2 | 2 | MongoDB has 16 valid SecondChance item documents and authentic count evidence | No seed data, MongoDB configuration, or accessible database details | BLOCKED | Database access, import/count verification, real screenshot | No database connection attempted; no credentials supplied | Provide/access the project’s configured MongoDB service and non-secret connection setup |
| 3 | 2 | `secondChance-backend/models/db.js` connects with `await client.connect()`, environment config, error handling, reuse, and focused test | File absent | BLOCKED | Source implementation and test | File inspection | Provide the project checkout |
| 4 | 2 | Item routes initialize DB through `connectToDatabase()` and handle async operations | `secondChance-backend/routes/secondChanceItemsRoutes.js` absent | BLOCKED | Route implementation and verification | File inspection | Provide the project checkout |
| 5 | 2 | List and product-ID item retrieval APIs, JSON/status handling, success/failure tests | Backend absent | BLOCKED | API implementation and tests | No application to start | Provide the project checkout and its runtime configuration |
| 6 | 2 | Category search router queries MongoDB and handles empty/invalid criteria | `secondChance-backend/routes/searchRoutes.js` absent | BLOCKED | Search implementation and integration test | File inspection | Provide the project checkout |
| 7 | 2 | Search router mounted at `/api/secondchance/search` without route conflicts | `secondChance-backend/app.js` absent | BLOCKED | Router registration and actual request verification | File inspection | Provide the project checkout |
| 8 | 2 | `sentiment/index.js` uses `natural`, expected response, input validation, error handling | `sentiment/index.js` absent | BLOCKED | Required package implementation and tests | File inspection | Provide original lab starter/instructions with the project checkout |
| 9 | 2 | Registration, login, profile update, validation, password hashing, JWT protection, safe responses | Authentication source absent | BLOCKED | Auth implementation and flow tests | File inspection | Provide the project checkout and expected API contract |
| 10 | 2 | Validated, authorized item deletion and missing-item responses; isolated test data | Item routes absent | BLOCKED | Delete route and safe isolated test | File inspection | Provide the project checkout and auth/ownership rules |
| 11 | 2 | Validated multipart image upload using the lab’s middleware/storage contract | Item routes and upload middleware absent | BLOCKED | Upload implementation, sample-image test | File inspection | Provide the project checkout and lab upload specification |
| 12 | 2 | Landing page loads with expected content and working navigation | Frontend absent | BLOCKED | Frontend and deployed accessible URL | No app/deployment available | Provide project checkout and deployment access/configuration |
| 13 | 2 | Unauthenticated MainPage fetches all items and handles loading/errors | Frontend absent | BLOCKED | Page/API integration and runtime evidence | No app to run | Provide project checkout and backend configuration |
| 14 | 2 | Registration page validates and integrates registration API | Frontend absent | BLOCKED | Registration UI and duplicate-email behavior | No app to run | Provide project checkout |
| 15 | 2 | Successful login persists JWT state and displays authenticated name | Frontend/auth absent | BLOCKED | Integrated login flow and real evidence | No app to run | Provide project checkout and test account strategy |
| 16 | 2 | Item details fetch correct record and handles invalid IDs | Frontend/backend absent | BLOCKED | Details UI/API and evidence | No app to run | Provide project checkout |
| 17 | 2 | Search UI calls category API, displays matching results and empty state | Frontend/backend absent | BLOCKED | Search UI/API integration and evidence | No app to run | Provide project checkout |
| 18 | 2 | Required CI/CD workflow executes successfully and has authentic run evidence | No `.github/workflows`, build config, or deployment manifests in writable workspace | BLOCKED | Workflow and remote execution permissions/credentials | File inspection; no GitHub run can be started from this non-project workspace | Provide project checkout and authorize/configure required GitHub/deployment secrets |

## Initial result

**Verified: 0 / 40 points.** This is an access/scope assessment, not a claim that an upstream project fails. No application test was run because no application source or manifest exists in the selected workspace. The configured parent repository already contains an unrelated modified notebook and is outside this task's writable root; it was preserved. Repository discovery was attempted locally and through the connected GitHub search; only third-party submissions were found, with no confirmed user-owned source or official starter. Local execution is acceptable to the user after the source is provided.

## Required next step

Provide the exact URL of the user's SecondChance GitHub repository and connect or place its checkout under `/home/andb/Downloads/coursera/mb`. If no user repository exists, provide the official IBM/Coursera starter URL (the verified organization search did not locate one) or attach the starter files. Include original lab requirements if available. After source is accessible, code-level work and local app verification can resume; MongoDB population and CI evidence additionally require their service access and permissions. A local run can verify functionality but may not satisfy a rubric field that explicitly requires a public deployment URL.
