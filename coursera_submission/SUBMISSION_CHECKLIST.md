# SecondChance current-rubric checklist

This version maps the current 16-task, 40-point assignment. Status reflects evidence available in this checkout; no score is claimed.

| # | Requirement | Implementation/evidence | Status | Remaining action |
|---:|---|---|---|---|
| 1 | GitHub user-story issue template | `.github/ISSUE_TEMPLATE/user-story.md`; [GitHub file](https://github.com/Annwyn1703/e_coursera/blob/main/.github/ISSUE_TEMPLATE/user-story.md) | COMPLETE | — |
| 2 | At least eight actual story Issues with required labels | Ten Issues #1–10; labels `new`, `icebox`, `technical debt`, `backlog`; [captured page](github-issues.png) | COMPLETE | — |
| 3 | Import the required 16 MongoDB documents | [`inserted_items`](inserted_items) records the actual 16/16 import | COMPLETE | — |
| 4 | `db.js` uses the rubric spelling `await client.connect()` | `secondChance-backend/models/db.js`; rebuilt Docker backend and live API checks passed | COMPLETE | — |
| 5 | Item routes connect through `connectToDatabase()` | `secondChance-backend/routes/secondChanceItemsRoutes.js`; live Mongo-backed calls passed | COMPLETE | — |
| 6 | List endpoint | [`mainpage`](mainpage): GET `/api/secondchance/items`, HTTP 200 with 16 items | COMPLETE | — |
| 7 | Register endpoint | [`register`](register): POST `/api/auth/register`, HTTP 201; disposable account removed; token/password redacted | COMPLETE | — |
| 8 | Login endpoint | [`login`](login): POST `/api/auth/login`, HTTP 200; token/password redacted | COMPLETE | — |
| 9 | Item detail endpoint | [`item_detail`](item_detail): GET `/api/secondchance/items/875`, HTTP 200 | COMPLETE | — |
| 10 | Search endpoint and category filtering | [`search_item`](search_item): GET `/api/secondchance/search?category=Kitchen`, HTTP 200, two matching items | COMPLETE | — |
| 11 | Sentiment analysis | `sentiment/index.js`; existing sentiment test and live smoke check passed | COMPLETE | — |
| 12 | Profile update API | `secondChance-backend/routes/authRoutes.js`; existing API test passed | COMPLETE | — |
| 13 | Delete item API | `secondChance-backend/routes/secondChanceItemsRoutes.js`; existing API test passed | COMPLETE | — |
| 14 | File upload API | `secondChance-backend/routes/secondChanceItemsRoutes.js`; existing authenticated upload/delete API test passed | COMPLETE | — |
| 15 | Public deployed landing page evidence | Local app is running via Compose; existing local captures are in `screenshots/`. No public deployment URL or hosting credentials are available, so no `deployed_landingpage.png` is claimed | BLOCKED | Provide authorized cloud deployment access/credentials, then capture the deployed page |
| 16 | Successful CI/CD run logs | [`CICD`](CICD) contains run 48257150612 logs for frontend, backend, and sentiment jobs; GitHub reports success | COMPLETE | — |

## Verification

- `npm test` passed in `secondChance-backend` after the `db.js` naming alignment.
- Docker Compose rebuilt and started MongoDB, backend, sentiment, and frontend.
- All five requested live cURL requests returned successful HTTP responses; their actual responses are saved in the named evidence files. Auth tokens and passwords are redacted; the temporary test user was deleted.
- The requested `db.js` source spelling is exactly `await client.connect()`.
- The repository is public and its current branch is `main`.
- No public deployment, URL, or deployed screenshot is claimed.
