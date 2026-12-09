# SecondChance current-rubric completion report

## Completed

- Created ten real GitHub Issues from `USER_STORIES.md` and applied the requested labels. Captured the actual Issues page in `github-issues.png`.
- Preserved the actual 16-record MongoDB import output in `inserted_items`.
- Aligned `secondChance-backend/models/db.js` to `await client.connect()` without changing the connection lifecycle; rebuilt the Docker app and passed backend tests.
- Executed real cURL requests against the Compose app for list, register, login, item detail, and search. Responses are saved in `mainpage`, `register`, `login`, `item_detail`, and `search_item`; credentials and auth tokens are redacted. The disposable account was removed.
- Retrieved successful GitHub Actions run 48257150612 logs for all three jobs into `CICD`.
- Replaced the old 18-item answer sheet with exactly 16 numbered answers in `FINAL_SUBMISSION.md`.

## Blocker

The app runs locally through Docker Compose at `http://127.0.0.1:8080`, but no cloud deployment credential or public deployment URL is configured. `ibmcloud` is unavailable, and the available Kubernetes context is local `kind-kind`; it is not a public hosting target. Therefore `deployed_landingpage.png` was not created and no live deployment is claimed.

## Verification

- GitHub repository visibility: public; default branch: `main`.
- Ten Issues are open with the expected labels; screenshot shows the actual Issues page.
- Mongo import evidence states: `Import complete. Inserted 16 of 16 seed documents; collection count: 16.`
- Live cURL statuses: list 200, registration 201, login 200, item detail 200, category search 200.
- CI run [48257150612](https://github.com/Annwyn1703/e_coursera/actions/runs/48257150612) concluded successfully; all frontend, backend, and sentiment jobs succeeded.
- Existing browser captures for local main, register, signed-in, details, search, and landing pages remain under `screenshots/`.

The repository and all implementation links are in `FINAL_SUBMISSION.md` and `SUBMISSION_LINKS.md`. No Coursera submission was made.
