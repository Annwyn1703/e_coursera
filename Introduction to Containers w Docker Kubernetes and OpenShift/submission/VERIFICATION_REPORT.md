# Verification Report — Guestbook Final Project

- Repository: https://github.com/Annwyn1703/e_coursera
- Course folder: `Introduction to Containers w Docker Kubernetes and OpenShift/`
- Verification date: 2026-12-16
- Official v1 source: https://github.com/ibm-developer-skills-network/guestbook/tree/ver1/v1/guestbook
- Application runtime: Go; port 3000.
- Existing Docker builds for `guestbook:v1` and `guestbook:v2` succeeded and are recorded in `evidence/docker-build-v1.txt` and `docker-build-v2.txt`. The local images remain present. These are local Docker images, not IBM registry images or digests.
- Existing local runtime logs verify HTTP 200 and v1/v2 page content in `evidence/docker-run-v1.txt` and `docker-run-v2.txt`.
- HPA manifest follows the lab settings: CPU request 3m, CPU limit 30m, target 1%, minimum 1 replica, maximum 3. YAML syntax was previously checked with PyYAML.
- Current Kubernetes context is `kind-kind`, configured at `https://127.0.0.1:33607`. The API refuses connections. Docker showed no Kind containers and `kind get clusters` returned `No kind clusters found.` The kubeconfig is stale because its cluster no longer exists.
- A replacement local cluster was not created: the required public `kindest/node:v1.34.0` image pull stalled without layer progress and was stopped. No cloud or paid resources were created.
- `kubectl top pods` could not connect to the API. Metrics API availability cannot be verified until an authorized cluster is available.
- IBM Cloud CLI (`ibmcloud`) and OpenShift CLI (`oc`) are not installed. Authentication could not be checked because the IBM CLI is absent. The official lab uses registry host `us.icr.io`; the authorized namespace must be obtained from the logged-in Skills Network/IBM Cloud account.
- No cloud credentials, API keys, namespaces, registry digests, replica counts, rollout revisions, or rollback results were invented or added.
- The app's `/env` diagnostic route returns process environment variables. No IBM credentials were placed in the app or its environment.

| Question | Requirement | Status | Points |
|---:|---|---|---:|
| 1 | Dockerfile and local image build | PASS | 1 |
| 2 | Push v1 to IBM registry and list image | BLOCKED | 1 |
| 3 | Original v1 HTML | PASS | 1 |
| 4 | Deploy v1 and capture initial HPA | BLOCKED | 1 |
| 5 | Traffic, CPU utilization, autoscaled replicas | BLOCKED | 2 |
| 6 | Push v2 and capture registry digest | BLOCKED | 2 |
| 7 | Apply v2 registry image and verify rollout | BLOCKED | 1 |
| 8 | Updated v2 HTML | PASS | 2 |
| 9 | CPU-related changes and rollout revisions | BLOCKED | 2 |
| 10 | Rollback completion and ReplicaSet table | BLOCKED | 2 |

Verified rubric support: **4/15 points (26.7%)**. Only Q1, Q3, and Q8 have supporting evidence; this is not a predicted Coursera score.

## Current blocker checks

- `docker ps -a`: Docker daemon responds; no Kind cluster container is present.
- `kind get clusters`: `No kind clusters found.`
- `kubectl get nodes`, `kubectl get hpa -o wide`, `kubectl rollout history deployment/guestbook`, and `kubectl get rs`: API endpoint connection refused.
- `kubectl top pods`: API endpoint connection refused; Metrics API state unknown.
- `ibmcloud cr images`: `ibmcloud: command not found`; no IBM account/session was queried.
- `kubectl apply -f deployment.yml`: attempted from `guestbook/`; client could not download the API schema because the Kubernetes API endpoint refused the connection. No deployment was applied.

## Remaining actions requiring an authorized lab session

This computer has no IBM Cloud CLI. On Linux, install it from IBM's official installer if you choose to use this machine; in the Skills Network lab, use the provided CLI and login flow. For an IBM federated ID, run:

```sh
curl -fsSL https://clis.cloud.ibm.com/install/linux | sh
ibmcloud login --sso
ibmcloud cr region
ibmcloud cr namespace-list
ibmcloud cr login
```

Enter the one-time passcode shown by `ibmcloud login --sso`. Use the exact namespace listed by `ibmcloud cr namespace-list`; the course lab commonly names it `sn-labs-$USERNAME`. The official lab build path uses `us.icr.io`; verify the allowed region/host for the active account before pushing.

From `guestbook/`, after setting `MY_NAMESPACE` to the namespace returned above:

```sh
export MY_NAMESPACE='<namespace-from-ibmcloud-cr-namespace-list>'
docker build -t us.icr.io/$MY_NAMESPACE/guestbook:v1 .
docker push us.icr.io/$MY_NAMESPACE/guestbook:v1
ibmcloud cr images
```

Repeat with tag `v2` after the v2 HTML source is present. Then use an active course Kubernetes/OpenShift context to apply the deployment and HPA, generate traffic, capture rollout history, and perform rollback. Do not submit local image IDs as registry digests. See [IBM Cloud CLI login](https://cloud.ibm.com/docs/cli?topic=cli-ibmcloud_cli) and [IBM Container Registry setup](https://cloud.ibm.com/docs/Registry?topic=Registry-getting-started).\n