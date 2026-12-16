# Guestbook Verification Report

- Repository: https://github.com/Annwyn1703/e_coursera
- Course folder: `Introduction to Containers w Docker Kubernetes and OpenShift/`
- Latest actual Coursera evaluation: **10/15 (67%, FAILED)**. Q4 was awarded 1/1; Q9 remains 0/2.
- Final score after any future submission: **unknown until Coursera grades it**.

## Actual Coursera results

| Question | Awarded in latest evaluation | Result |
|---:|---:|---|
| 1 | 1/1 | Accepted |
| 2 | 0/1 | Failed; IBM Registry v1 listing missing |
| 3 | 1/1 | Accepted |
| 4 | 1/1 | Accepted; initial HPA output showed 0 replicas |
| 5 | 2/2 | Accepted |
| 6 | 0/2 | Failed; successful v2 Docker push digest/size output missing |
| 7 | 1/1 | Accepted |
| 8 | 2/2 | Accepted |
| 9 | 0/2 | Failed despite a submitted revision detail showing CPU limit and request; expanded criterion feedback was not included |
| 10 | 2/2 | Accepted |
| **Total** | **10/15** | **67% — FAILED** |

## Evidence and latest grading outcomes

| Question | New evidence | Regrade status |
|---:|---|---|
| 4 | Recreated the HPA from the existing manifest while Guestbook remained running. A watcher started before creation captured `guestbook-hpa` at AGE 0s with CPU `<unknown>/1%`, min 1, max 3, and **REPLICAS 0**. Coursera awarded this answer 1/1. | Accepted, 1/1 |
| 9 | Executed `kubectl rollout history deployment/guestbook --revision=3`. Actual output contains the full Pod Template, `guestbook:v2`, CPU limit 50m, CPU request 5m, memory values, and change-cause annotation. The latest evaluation still awarded 0/2. | Not accepted; expanded rubric feedback needed |

Q4 and Q9 work left the previously accepted Q1, Q3, Q5, Q7, Q8, and Q10 answer/evidence content unchanged. Q5 and Q10 evidence files were not modified during the Q4 HPA recreation.

## Score accounting

- `ACTUAL_GRADED_SCORE`: **10/15 (67%, FAILED)**, from the latest Coursera evaluation.
- `CORRECTED_EVIDENCE`: Q4 was accepted. The detailed Q9 revision answer was submitted but received 0/2.
- `PROJECTED_SCORE`: **12/15** if Q9 receives 2/2 in a future evaluation.
- `FINAL_GRADED_SCORE`: unknown until Coursera evaluates a future submission.
- Passing threshold: 70% (at least 11/15). Q9 must receive at least one point to reach 11/15.
- The supplied grading report does not show Q9's expanded criterion feedback. Do not guess a different CPU configuration without that detail.

## Environment and IBM Registry blocker

- Docker and the dedicated local Kind cluster `kind-e-coursera` are available. Kubernetes v1.34.0 node is Ready.
- Metrics Server v0.9.1 is installed on local Kind; Metrics API discovery and `kubectl top nodes` succeeded. For this local Kind test only, Metrics Server uses `--kubelet-insecure-tls` because the kubelet certificate is self-signed. Do not use this setting in production.
- The HPA manifest remains at CPU target 1%, min 1, max 3.
- Q5's accepted traffic/HPA evidence remains in `evidence/05-hpa-autoscaling.txt`; its load generator is `evidence/traffic-load.py`.
- Q7 and Q10 remain previously accepted local Kind evidence; their evidence files were not changed.
- IBM Cloud CLI is not installed. The official installer downloaded and verified its archive but could not install system-wide because it requires a sudo password in a terminal. `IBMCLOUD_API_KEY` is unset, and the repository owner reported having Kubernetes access but no IBM Cloud login.
- The course lab documents registry host `us.icr.io`; the actual authorized namespace must be obtained from the account. No namespace, IBM image listing, Docker push digest, or image size is fabricated.
- Q2 and Q6 remain blocked; their submission code blocks are intentionally empty until genuine authorized registry output exists.
- No cloud/paid resources were created and no credentials were added to the app/repository. The app's `/env` route returns process environment variables; do not put credentials in its environment.

When authorized IBM Cloud access is available, use IBM Cloud Shell or the Skills Network environment with registry access; authenticate there, inspect `ibmcloud cr region` and `ibmcloud cr namespace-list`, then run `ibmcloud cr login`. See [IBM Cloud CLI login](https://cloud.ibm.com/docs/cli?topic=cli-ibmcloud_cli) and [the official Skills Network lab](https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/cc201/labs/5_FinalProject_Coursera/instructions.md).
