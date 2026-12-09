# Verification Report — Express Book Review

- GitHub username: `Annwyn1703`
- Verified source/evidence commit: `ff8ef5aa3d0c95c2db32690984cca0832ec8a77e` (main)
- Public source file checks: `general.js` returned HTTP 200; public fork metadata returned HTTP 200 and confirms public fork relationship.
- Fork: https://github.com/Annwyn1703/expressBookReview
- Upstream: https://github.com/ibm-developer-skills-network/expressBookReviews (requested singular URL was unavailable)
- Local API base used for genuine cURL evidence: `http://127.0.0.1:5000`
- Automated tests: 9 passed, 0 failed (`submission/npm-tests`)
- Package install: `npm ci` succeeded; npm reported 4 high severity advisories (`submission/npm-ci.txt`)
- Book dataset: original 10 records preserved; authentication and review data are in-memory and reset on restart.
- Evidence files: `submission/githubrepo`, `submission/getallbooks`, `submission/getbooksbyISBN`, `submission/getbooksbyauthor`, `submission/getbooksbytitle`, `submission/getbookreview`, `submission/register`, `submission/login`, `submission/reviewadded`, `submission/deletereview`.

| Question | Requirement | Evidence | Status | Maximum points |
|---|---|---|---|---:|
| 1 | Actual IBM repository fork | `githubrepo` | PASS | 2 |
| 2 | Get all books | `getallbooks` | PASS | 2 |
| 3 | Get book by ISBN | `getbooksbyISBN` | PASS | 2 |
| 4 | Get books by author | `getbooksbyauthor` | PASS | 2 |
| 5 | Get books by title | `getbooksbytitle` | PASS | 2 |
| 6 | Initial review | `getbookreview` | PASS | 2 |
| 7 | Register user | `register` | PASS | 3 |
| 8 | Login user | `login` | PASS | 3 |
| 9 | Add or update review | `reviewadded` | PASS | 2 |
| 10 | Delete review | `deletereview` | PASS | 2 |
| 11A | Async get all books | `general.js + npm-tests` | PASS | 2 |
| 11B | Async ISBN search | `general.js + npm-tests` | PASS | 2 |
| 11C | Async author search | `general.js + npm-tests` | PASS | 2 |
| 11D | Async title search | `general.js + npm-tests` | PASS | 2 |

Estimated rubric coverage based on implementation and captured evidence: **30/30 points**. This is not a Coursera grade.

## Scope and limitations

- Registration and reviews are stored in process memory, matching the starter-style application; they are not durable across restarts and are not production-grade concurrent persistence.
- JWT/session secrets are generated at process start if not configured; a restart invalidates issued tokens. Set `JWT_SECRET` and `SESSION_SECRET` securely for stable deployments.
- npm install reported four high-severity advisories. No forced dependency upgrade was applied.
- No browser screenshot was required by this assignment; evidence is terminal/API and public source.
