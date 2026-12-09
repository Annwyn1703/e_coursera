# SecondChance completion report

## Result

The SecondChance application and verifiable Coursera submission cannot be completed from the repository currently mounted at `/home/andb/Downloads/coursera`. Its `main` branch resolves to `db67bf103aa9f3df2806ec39d5e844299bc44866` and contains Coursera notebooks plus audit notes; the required SecondChance source, package manifests, tests, database setup, deployment configuration, and CI workflow are absent.

The linked GitHub repository exists and is private. A read-only `git ls-remote origin` succeeded, but `gh auth status` reports the saved `Annwyn1703` token is invalid. The connected GitHub API also returned 404 for the private repository. Therefore remote Issues/labels, workflow runs, and repository changes could not be verified or published.

## Work prepared locally

- Added `.github/ISSUE_TEMPLATE/user-story.md`.
- Drafted ten candidate stories in `USER_STORIES.md` for later creation as GitHub Issues.
- Created this submission package, a criterion-by-criterion checklist, and the links inventory.
- Created `screenshots/` but left it without fabricated evidence.

## Verification performed

- Confirmed the remote `main` ref exists with `git ls-remote`.
- Inspected the remote tracked file tree; no SecondChance source or app infrastructure is present.
- Checked GitHub CLI authentication; stored tokens are invalid.
- No application tests, dependency installation, database import, deployment, screenshot capture, or CI run was performed because the corresponding source/services/credentials are unavailable.

## Blockers to resume

1. Restore valid GitHub authentication and ensure this repository is the intended SecondChance repository (the current tree is a notebooks collection).
2. Provide or restore the actual SecondChance starter/source tree.
3. Provide the non-secret MongoDB service/configuration details and confirm the expected 36-record seed dataset.
4. Provide deployment access/secrets if a public deployment is required.
5. Enable/run GitHub Actions after the app and workflow are present.

No Coursera submission was made. See `SUBMISSION_CHECKLIST.md` for all 18 statuses and `SUBMISSION_LINKS.md` for repository links.
