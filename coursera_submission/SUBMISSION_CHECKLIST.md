# SecondChance peer-graded assignment checklist

Status is COMPLETE only when implementation and the requested verification evidence both exist.

| # | Requirement | Implementation | Verification/evidence | Status | Remaining action |
|---:|---|---|---|---|---|
| 1 | User story template, at least eight stories, required labels | [Template](../.github/ISSUE_TEMPLATE/user-story.md); ten drafts in [USER_STORIES.md](USER_STORIES.md) | Local files only; GitHub CLI credentials are invalid, so remote Issues and labels were not created/verified | PARTIAL | Restore GitHub write access and create Issues/labels |
| 2 | Import 36 MongoDB documents with terminal evidence | `compose.yaml`; `secondChance-backend/util/import-mongo/` | Actual import inserted 16 of the 16 available seed documents; terminal output: [mongodb-import.txt](screenshots/mongodb-import.txt) | BLOCKED | Supply the expected 36-record dataset; do not pad the seed with fabricated records |
| 3 | Mongo connection uses `await client.connect()` | `secondChance-backend/models/db.js` | Docker MongoDB connection and API smoke checks passed | COMPLETE | — |
| 4 | Item routes connect using `connectToDatabase()` | `secondChance-backend/routes/secondChanceItemsRoutes.js` | Backend API checks passed against local MongoDB | COMPLETE | — |
| 5 | List and detail item endpoints | `secondChance-backend/routes/secondChanceItemsRoutes.js` | GET list and GET by ID passed in test suite and live smoke check | COMPLETE | — |
| 6 | Category filtering | `secondChance-backend/routes/searchRoutes.js` | Matching category search passed in test suite and live smoke check | COMPLETE | — |
| 7 | Search route mounted at `/api/secondchance/search` | `secondChance-backend/app.js` | Live category-search request passed through Nginx | COMPLETE | — |
| 8 | `natural` sentiment analysis | `sentiment/index.js` | Unit test and live positive-sentiment request passed | COMPLETE | — |
| 9 | Registration, login, profile update | `secondChance-backend/routes/authRoutes.js`; `middleware/authenticate.js` | Test suite and live register/login/profile update passed; test accounts removed | COMPLETE | — |
| 10 | Delete item by ID | `secondChance-backend/routes/secondChanceItemsRoutes.js` | Authenticated upload/delete smoke check passed; deleted item returned 404 | COMPLETE | — |
| 11 | Multipart upload middleware | `secondChance-backend/routes/secondChanceItemsRoutes.js` | Authenticated image upload and cleanup passed; 5 MB limit and file type checks are enabled | COMPLETE | — |
| 12 | Deployed landing page with deployment URL visible | `compose.yaml`; `secondChance-frontend/public/home.html` | Local landing capture at `http://127.0.0.1:8080`: [landing-local.png](screenshots/landing-local.png) | BLOCKED | Provide hosting access/secrets to publish a public deployment and capture its URL |
| 13 | Main page before login showing items | `secondChance-frontend/src/` | Actual unauthenticated local browser capture: [main-before-login.png](screenshots/main-before-login.png), displaying seeded items | COMPLETE | — |
| 14 | Register page with fields | `secondChance-frontend/src/` | Actual local browser capture: [register-page.png](screenshots/register-page.png) | COMPLETE | — |
| 15 | Logged-in page showing username | `secondChance-frontend/src/context/AppContext.js` and auth pages | Actual local browser capture: [logged-in-username.png](screenshots/logged-in-username.png) | COMPLETE | — |
| 16 | Item details page | `secondChance-frontend/src/` | Actual local browser capture: [item-details.png](screenshots/item-details.png) | COMPLETE | — |
| 17 | Search results with matching items | Frontend search page and `secondChance-backend/routes/searchRoutes.js` | Actual local browser capture: [search-results.png](screenshots/search-results.png); category API check passed | COMPLETE | — |
| 18 | Successful CI/CD workflow run | `.github/workflows/ci.yml` | Workflow was pushed to `main` at commit `d3fd6a2`; the connected GitHub API returns 404 for private Actions runs, so no run result was verifiable | BLOCKED | Check the Actions tab with repository access and capture the actual run result |

## Verification summary

- `npm test` passed in `secondChance-backend` and `sentiment`.
- `npm run build` passed for the frontend.
- Docker Compose built and ran MongoDB, backend, sentiment, and frontend; browser and API smoke checks passed at `http://127.0.0.1:8080`.
- The full live smoke result and successful Mongo import output are recorded in this package.
- No public deployment or successful GitHub Actions run is claimed. The push succeeded, but Actions run details were inaccessible through the connected GitHub API.
- The legacy Create React App dependency tree still reports 61 npm audit findings including one critical issue; `npm audit fix --force` would replace its build tool with an incompatible version.
