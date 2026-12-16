# Guestbook Verification Report

- Repository: https://github.com/Annwyn1703/e_coursera
- Course folder: `Introduction to Containers w Docker Kubernetes and OpenShift/`
- Latest actual Coursera evaluation: **9/15 (60%, FAILED)**. This is the awarded score before the evidence corrections below.
- Final score after the new submission: **unknown until Coursera regrades**.

## Actual Coursera results

| Question | Awarded in latest evaluation | Result |
|---:|---:|---|
| 1 | 1/1 | Accepted |
| 2 | 0/1 | Failed; IBM Registry v1 listing missing |
| 3 | 1/1 | Accepted |
| 4 | 0/1 | Failed; submitted HPA row showed 1 replica |
| 5 | 2/2 | Accepted |
| 6 | 0/2 | Failed; successful v2 Docker push digest/size output missing |
| 7 | 1/1 | Accepted |
| 8 | 2/2 | Accepted |
| 9 | 0/2 | Failed; submitted rollout summary lacked a revision's Pod Template CPU details |
| 10 | 2/2 | Accepted |
| **Total** | **9/15** | **60% — FAILED** |

## Corrected evidence collected after that evaluation

| Question | New evidence | Regrade status |
|---:|---|---|
| 4 | Recreated the HPA from the existing official manifest while Guestbook remained running. A watcher started before creation captured `guestbook-hpa` at AGE 0s with CPU `<unknown>/1%`, min 1, max 3, and **REPLICAS 0**. After 21 seconds it reconciled to 3 replicas with CPU 0%/1%; Deployment remained 3/3 ready. | Corrected, awaiting regrade |
| 9 | Executed `kubectl rollout history deployment/guestbook --revision=3`. Actual output contains the full Pod Template, `guestbook:v2`, CPU limit 50m, CPU request 5m, memory values, and the change-cause annotation. | Corrected, awaiting regrade |

Q4 and Q9 corrections leave the previously accepted Q1, Q3, Q5, Q7, Q8, and Q10 answer/evidence content unchanged. Q5 and Q10 evidence files were not modified during the Q4 HPA recreation.

## Score accounting

- `ACTUAL_GRADED_SCORE`: **9/15**, from the latest Coursera result above.
- `CORRECTED_EVIDENCE`: Q4 and Q9 are collected and committed; neither has been regraded.
- `PROJECTED_SCORE`: **11/15** if Q9 receives 2/2; **12/15** if both Q4 and Q9 receive full credit.
- `FINAL_GRADED_SCORE`: unknown until Coursera evaluates the corrected submission.
- Passing threshold: 70% (at least 11/15). Q9 alone would reach that threshold only if Coursera awards the full two points.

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
