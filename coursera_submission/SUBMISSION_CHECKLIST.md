# SecondChance peer-graded assignment checklist

Status is marked COMPLETE only when implementation and the requested verification evidence both exist. The available repository currently contains Coursera notebooks and previous audit documents, not the SecondChance app.

| # | Requirement | Implementation/source | Verification/evidence | Status | Remaining action |
|---:|---|---|---|---|---|
| 1 | Public GitHub repository, user-story template, eight stories, required labels | `.github/ISSUE_TEMPLATE/user-story.md` (local); stories in `USER_STORIES.md` | Remote is private; GitHub CLI token invalid; no remote issues or labels verified | BLOCKED | Restore GitHub write access, publish template, create eight Issues and labels; make repository public only if appropriate for submission |
| 2 | Import 36 MongoDB documents and capture terminal evidence | No MongoDB config, seed data, or app source | No database connection/import/count evidence | BLOCKED | Obtain SecondChance source and database access; import and verify all 36 documents |
| 3 | `db.js` uses `await client.connect()` | `secondChance-backend/models/db.js` absent | Not run | BLOCKED | Provide/restore application source |
| 4 | Item routes use `connectToDatabase()` | `secondChance-backend/routes/secondChanceItemsRoutes.js` absent | Not run | BLOCKED | Provide/restore application source |
| 5 | List items and retrieve item by ID APIs | Backend source absent | No API server or endpoint tests | BLOCKED | Implement and test both endpoints |
| 6 | Category filtering in search route | `secondChance-backend/routes/searchRoutes.js` absent | Not run | BLOCKED | Implement and verify category filtering |
| 7 | Register `/api/secondchance/search` in `app.js` | Backend `app.js` absent | Not run | BLOCKED | Mount and request-test search router |
| 8 | `natural` sentiment analysis | `sentiment/index.js` absent | No package manifest or test | BLOCKED | Implement and test sentiment API |
| 9 | Login, registration, profile update APIs | Auth routes absent | No auth/JWT tests | BLOCKED | Implement APIs with hashing, validation, and JWT verification |
| 10 | Delete item by ID | Item routes absent | No deletion test/evidence | BLOCKED | Implement and test deletion behavior |
| 11 | POST file upload with middleware | Upload route/middleware absent | No upload test/evidence | BLOCKED | Implement and test multipart upload |
| 12 | Deployed landing page with URL visible | No frontend/deployment config | No deployment URL or screenshot | BLOCKED | Restore source and deployment credentials; deploy and capture the live page |
| 13 | Main page before login showing all items | No frontend | No screenshot or running app | BLOCKED | Implement/run page and capture it |
| 14 | Register page with fields | No frontend | No screenshot or running app | BLOCKED | Implement/run page and capture it |
| 15 | Logged-in page showing username | No frontend/auth flow | No screenshot or running app | BLOCKED | Implement/test auth flow and capture it |
| 16 | Item details page | No frontend | No screenshot or running app | BLOCKED | Implement/run page and capture it |
| 17 | Search results with matching items | No frontend | No screenshot or running app | BLOCKED | Implement/test search and capture matching results |
| 18 | Successful CI/CD run | No workflow in remote tree | GitHub CLI token invalid; no run evidence | BLOCKED | Restore GitHub access, add workflow, execute it, capture successful run |

## Scope and verification note

The local and remote Git tree contain Coursera notebooks plus `mb/reports` and `mb/submission` audit material. They contain no JavaScript package manifest, SecondChance frontend/backend, MongoDB seed/configuration, Docker/Kubernetes files, or `.github/workflows`. `git ls-remote origin` succeeded and showed `main` at `db67bf103aa9f3df2806ec39d5e844299bc44866`; GitHub CLI reported the saved `Annwyn1703` token invalid. No application, database, deployment, or CI tests were claimed or run.
