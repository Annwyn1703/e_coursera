# Coursera submission links

Repository: [Annwyn1703/e_coursera](https://github.com/Annwyn1703/e_coursera) (private at last check). File links below point to the pushed `main` branch at commit `d3fd6a2`.

| Task | GitHub link | Status |
|---|---|---|
| 1 | [User story template](https://github.com/Annwyn1703/e_coursera/blob/main/.github/ISSUE_TEMPLATE/user-story.md) · [Ten story drafts](https://github.com/Annwyn1703/e_coursera/blob/main/coursera_submission/USER_STORIES.md) | Local files prepared; remote Issues and required labels remain unverified |
| 3 | [MongoDB connection](https://github.com/Annwyn1703/e_coursera/blob/main/secondChance-backend/models/db.js) | Implemented and locally verified |
| 4 | [Item routes](https://github.com/Annwyn1703/e_coursera/blob/main/secondChance-backend/routes/secondChanceItemsRoutes.js) | Implemented and locally verified |
| 5 | [Item API endpoints](https://github.com/Annwyn1703/e_coursera/blob/main/secondChance-backend/routes/secondChanceItemsRoutes.js) | List and detail requests passed |
| 6 | [Search category filtering](https://github.com/Annwyn1703/e_coursera/blob/main/secondChance-backend/routes/searchRoutes.js) | Local category request passed |
| 7 | [Search route mount](https://github.com/Annwyn1703/e_coursera/blob/main/secondChance-backend/app.js) | Local search request passed |
| 8 | [Sentiment analysis](https://github.com/Annwyn1703/e_coursera/blob/main/sentiment/index.js) | Unit and live request passed |
| 9 | [Authentication routes](https://github.com/Annwyn1703/e_coursera/blob/main/secondChance-backend/routes/authRoutes.js) · [JWT middleware](https://github.com/Annwyn1703/e_coursera/blob/main/secondChance-backend/middleware/authenticate.js) | Register, login, and profile update passed |
| 10 | [Item delete endpoint](https://github.com/Annwyn1703/e_coursera/blob/main/secondChance-backend/routes/secondChanceItemsRoutes.js) | Upload/delete smoke check passed |
| 11 | [Item upload endpoint](https://github.com/Annwyn1703/e_coursera/blob/main/secondChance-backend/routes/secondChanceItemsRoutes.js) | Multipart upload smoke check passed |

Evidence files are in [`screenshots/`](screenshots/). They are actual local execution captures; none represents a public deployment or GitHub Actions run. The workflow was pushed, but the connected GitHub API returns 404 for this private repository's Actions runs. Task 2 imported the 16 records present in the available seed file, while the rubric asks for 36; see [import output](screenshots/mongodb-import.txt).
