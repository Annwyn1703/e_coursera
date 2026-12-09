# Verification Report — Guestbook

- Repository: https://github.com/Annwyn1703/e_coursera
- Course folder: Introduction to Containers w Docker Kubernetes and OpenShift/
- Official source: https://github.com/ibm-developer-skills-network/guestbook/tree/ver1/v1/guestbook
- Official starter branch commit: fbea197bddf7f41e37060116ed6e7fbbc2202214
- Runtime: Go; application port: 3000.
- Dockerfile builds with golang:1.18-alpine and ubuntu:22.04; Docker build v1 and v2 succeeded.
- Local v1 image ID: sha256:f9996bac0eae31cd8f7901f5d58e458a33dc3ba84aea12d4b93267bb6bcaaf0c (not a registry digest).
- Local v2 image ID: sha256:c27e048102d6aaf59b7a8a3c5bb615c044ff7536b2c096bfd6c28631e41524bb (not a registry digest).
- Local runtime: v1/v2 containers started on 127.0.0.1:13000, returned HTTP 200 for HTML and list endpoints, then were stopped and removed.
- HPA configuration follows the course lab: CPU request 3m, memory request 40Mi, CPU limit 30m, memory limit 100Mi, target 1%, min 1, max 3.
- Environment: Docker server available; kubectl client v1.34.2; context kind-kind; API https://127.0.0.1:33607 refused connections. ibmcloud and oc are not installed.
- Existing Docker workloads were inspected only; no unrelated container was modified.
- No cloud credentials or registry secrets were available or committed.

| Question | Requirement | Evidence | Status | Points |
|---|---|---|---|---:|
| 1 | Dockerfile COPY and EXPOSE | evidence/01-* / source | PASS | 1 |
| 2 | IBM Registry v1 | evidence/02-* / source | BLOCKED | 1 |
| 3 | Default HTML | evidence/03-* / source | PASS | 1 |
| 4 | Initial HPA | evidence/04-* / source | BLOCKED | 1 |
| 5 | Increased replicas | evidence/05-* / source | BLOCKED | 2 |
| 6 | Docker push v2 | evidence/06-* / source | BLOCKED | 2 |
| 7 | Updated deployment | evidence/07-* / source | BLOCKED | 1 |
| 8 | Updated HTML v2 | evidence/08-* / source | PASS | 2 |
| 9 | Rollout history | evidence/09-* / source | BLOCKED | 2 |
| 10 | ReplicaSets after rollback | evidence/10-* / source | BLOCKED | 2 |

Verified rubric support: **4/15 points (26.7%)**, based only on Q1, Q3, and Q8. This is not a guaranteed Coursera score and is below the stated 70% passing threshold.

## Test details

- docker build -t guestbook:v1 .: PASS; Go dependency resolution and build completed.
- v1 container: GET / 200 with original HTML, GET /hello 200, GET /rpush/course/hello 200, and GET /lrange/course 200 with the saved entry.
- docker build -t guestbook:v2 .: PASS; local image created with the v2 source.
- v2 container: HTML title and h1 both matched Guestbook - v2; /rpush/course/v2-entry and /lrange/course returned 200.
- YAML parser check: deployment, service, and HPA files parse with PyYAML 6.0.2. This is syntax validation only, not API-server validation or deployment.
- No automated test suite was supplied by the official v1 starter.
- Build history: the first attempt exposed the upstream legacy simpleredis import path; it was updated to /v2 and the subsequent build passed. The first v2 build command was accidentally run one directory above the Dockerfile and failed; it was rerun in guestbook/ and passed. The evidence log retains the failed attempt and successful retry.
- The upstream /env diagnostic route returns process environment variables. No secrets were configured; do not inject credentials into this app unless that diagnostic endpoint is removed or restricted.

## Blockers and remaining work

- IBM Cloud Registry: install/authenticate ibmcloud, obtain the authorized registry region and namespace, then push guestbook:v1 and guestbook:v2 and capture actual digests.
- Kubernetes/OpenShift: provide an authorized live Skills Network/OpenShift cluster or working kubeconfig. Current kind-kind endpoint is down; oc is absent. HPA/autoscaling, deployment update, rollout history, and rollback remain unexecuted.
- No initial replica count, maximum observed replicas, rollout revisions, rollback result, registry image references, or registry digests are claimed.
- Source change for build compatibility: upstream v1 imports github.com/xyproto/simpleredis; updated the import to the maintained /v2 module path after the first real build exposed the missing legacy package path. No app routes or behavior were changed.
- Guestbook implementation commit: a465fd2 (main). The verification report update is committed separately in the following commit.
