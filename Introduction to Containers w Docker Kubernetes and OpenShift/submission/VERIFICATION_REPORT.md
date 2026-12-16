# Guestbook Verification Report

- Repository: https://github.com/Annwyn1703/e_coursera
- Course folder: `Introduction to Containers w Docker Kubernetes and OpenShift/`
- Latest actual Coursera evaluation before the new CPU correction: **10/15 (67%, FAILED)**. Q4 was awarded 1/1; Q9's prior 5m request/50m limit answer received 0/2.
- The corrected Q9 revision 5 has not been graded. Final score remains unknown until Coursera evaluates it.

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
| 9 | 0/2 | Prior answer used request 5m and limit 50m; new correction uses the specified request 2m and limit 5m |
| 10 | 2/2 | Accepted |
| **Total** | **10/15** | **67% — FAILED** |

## Strict rubric audit after local remediation

| Question | Current audit status | Verified detail |
|---:|---|---|
| 1 | PREVIOUSLY_ACCEPTED | Complete multi-stage Dockerfile; existing build evidence retained |
| 2 | BLOCKED | IBM CLI/account/authorized registry namespace unavailable; no v1 registry listing |
| 3 | PREVIOUSLY_ACCEPTED | Original v1 HTML evidence retained |
| 4 | PREVIOUSLY_ACCEPTED | Accepted initial HPA row has REPLICAS 0 |
| 5 | PREVIOUSLY_ACCEPTED | Accepted load and automatic scale-up evidence retained |
| 6 | BLOCKED | No authorized IBM registry session; no successful v2 push/digest/size |
| 7 | PREVIOUSLY_ACCEPTED | Accepted Deployment apply/rollout evidence retained |
| 8 | PREVIOUSLY_ACCEPTED | Accepted v2 HTML evidence retained |
| 9 | VERIFIED LOCALLY | New revision 5 rollout succeeded; limit 5m, request 2m; Coursera regrade pending |
| 10 | PREVIOUSLY_ACCEPTED | Accepted rollback and ReplicaSet evidence retained |

## Evidence and latest grading outcomes

| Question | New evidence | Regrade status |
|---:|---|---|
| 4 | Recreated the HPA from the existing manifest while Guestbook remained running. A watcher started before creation captured `guestbook-hpa` at AGE 0s with CPU `<unknown>/1%`, min 1, max 3, and **REPLICAS 0**. Coursera awarded this answer 1/1. | Accepted, 1/1 |
| 9 | Annotated the Deployment cause, set CPU request to 2m and limit to 5m, and waited for rollout success. Actual history shows revision 5. Its Pod Template includes `guestbook:v2`, limit 5m, request 2m, memory values, and the change-cause annotation. | Corrected, awaiting regrade |

Q4 and Q9 work left the previously accepted Q1, Q3, Q5, Q7, Q8, and Q10 answer/evidence content unchanged. Q5 and Q10 evidence files were not modified during the Q4 HPA recreation.

## Score accounting

- `ACTUAL_GRADED_SCORE`: **10/15 (66.67%, FAILED)**, from the latest Coursera evaluation before this remediation.
- `PROJECTED_SCORE`: **11/15** if Q9 receives 1/2, or **12/15** if Q9 receives 2/2; Q2/Q6 remain unearned.
- `PASS_THRESHOLD`: **11/15 (70%)**.
- `PASSING_SCORE_FEASIBLE`: **YES, conditionally**; Q9 must earn at least one point while the seven previously accepted answers remain credited.
- `ALL_REQUIREMENTS_VERIFIED`: **NO**; IBM Registry requirements Q2 and Q6 are blocked.
- `FULL_SCORE_SUBMISSION_READY`: **NO**; no genuine IBM Registry v1 listing or v2 Docker push output exists.
- `FINAL_COURSERA_SCORE`: **UNKNOWN** until the new evidence is regraded.
- Q9's current CPU values were explicitly specified in the latest remediation instructions and verified against live revision 5.
- Submission readiness: **PASSING SCORE FEASIBLE**, but **NOT READY TO SUBMIT** while Q2 and Q6 evidence is missing.

## Environment and IBM Registry blocker

- Docker and the dedicated local Kind cluster `kind-e-coursera` are available. Kubernetes v1.34.0 node is Ready. Guestbook rollout completed successfully with 3/3 replicas after the Q9 update.
- Metrics Server v0.9.1 is installed on local Kind; Metrics API discovery and `kubectl top nodes` succeeded. For this local Kind test only, Metrics Server uses `--kubelet-insecure-tls` because the kubelet certificate is self-signed. Do not use this setting in production.
- The HPA manifest remains at CPU target 1%, min 1, max 3.
- Q5's accepted traffic/HPA evidence remains in `evidence/05-hpa-autoscaling.txt`; its load generator is `evidence/traffic-load.py`.
- Q7 and Q10 remain previously accepted local Kind evidence; their evidence files were not changed.
- IBM Cloud CLI is not installed (`command -v ibmcloud` returned no path); `IBMCLOUD_API_KEY` is unset. No authenticated IBM Cloud account or authorized registry namespace is available.
- The course lab documents registry host `us.icr.io`; the actual authorized namespace must be obtained from the account. No namespace, IBM image listing, Docker push digest, or image size is fabricated.
- Q2 and Q6 remain blocked; their submission code blocks are intentionally empty until genuine authorized registry output exists.
- No cloud/paid resources were created and no credentials were added to the app/repository. The app's `/env` route returns process environment variables; do not put credentials in its environment.

When authorized IBM Cloud access is available, use IBM Cloud Shell or the Skills Network environment with registry access; authenticate there, inspect `ibmcloud cr region` and `ibmcloud cr namespace-list`, then run `ibmcloud cr login`. Q2 and Q6 cannot be submitted as complete until that account access and actual registry outputs are available. See [IBM Cloud CLI login](https://cloud.ibm.com/docs/cli?topic=cli-ibmcloud_cli) and [the official Skills Network lab](https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/cc201/labs/5_FinalProject_Coursera/instructions.md).
