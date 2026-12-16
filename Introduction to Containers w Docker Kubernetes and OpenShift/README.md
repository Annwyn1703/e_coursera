# Guestbook — IBM Containers and Kubernetes Final Project

Course: Introduction to Containers w/ Docker, Kubernetes & OpenShift
Student: Duong Binh An
Permanent coursework repository: https://github.com/Annwyn1703/e_coursera

This project uses the official IBM Guestbook application from the `ver1` branch of [ibm-developer-skills-network/guestbook](https://github.com/ibm-developer-skills-network/guestbook/tree/ver1/v1/guestbook), source commit `fbea197bddf7f41e37060116ed6e7fbbc2202214`. The original Go application and static assets are retained; the upstream Apache-2.0 license is included in `guestbook/LICENSE`.

Official Skills Network lab instructions: [Final Project](https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/cc201/labs/5_FinalProject_Coursera/instructions.md). The Deployment uses the Q9 required CPU request of 2m and limit of 5m; the HPA uses a 1% CPU target with one-to-three replicas.

The Go server listens on port 3000. Version 1 source is preserved in `submission/evidence/03-index-v1.html`; the checked-in `guestbook/public/index.html` is changed to the requested v2 title and heading. Docker images can be built locally as `guestbook:v1` and `guestbook:v2`.

## Local Docker

From `guestbook/`:

```sh
docker build -t guestbook:v1 .
docker run --rm -p 13000:3000 guestbook:v1
```

Then open `http://127.0.0.1:13000`. The app keeps entries in process memory unless Redis is configured, consistent with the official v1 starter.

## Course submission

- Answers: [`submission/FINAL_SUBMISSION.md`](submission/FINAL_SUBMISSION.md)
- Verification: [`submission/VERIFICATION_REPORT.md`](submission/VERIFICATION_REPORT.md)
- Evidence links: [`submission/SUBMISSION_LINKS.md`](submission/SUBMISSION_LINKS.md)

Cloud/cluster requirements are only marked complete when supported by real IBM registry/OpenShift or Kubernetes output. Local Docker results are reported separately.
