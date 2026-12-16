# Verification Report — Guestbook Final Project

- Repository: https://github.com/Annwyn1703/e_coursera
- Course folder: `Introduction to Containers w Docker Kubernetes and OpenShift/`
- Verification date: 2026-12-16
- Official v1 source: https://github.com/ibm-developer-skills-network/guestbook/tree/ver1/v1/guestbook
- Runtime: Go application on port 3000.
- Existing Docker build and runtime evidence for local `guestbook:v1` and `guestbook:v2` is retained under `submission/evidence/`. These are local images, not IBM registry images or digests.
- HPA manifest uses the course settings: CPU request 3m, limit 30m, target 1%, minimum 1 and maximum 3 replicas.
- The stale `kind-kind` kubeconfig pointed to a refused API endpoint and Docker had no Kind cluster. A separate local Kind cluster, `kind-e-coursera`, was created without touching unrelated containers or cloud resources.
- Local node `e-coursera-control-plane` became Ready on Kubernetes v1.34.0. Metrics Server v0.9.1 was installed from its official release manifest; Metrics API discovery succeeded and `kubectl top nodes` returned CPU/memory metrics.
- For this local Kind test only, Metrics Server uses `--kubelet-insecure-tls` because Kind's kubelet certificates are self-signed. Metrics Server documents this option for testing; do not carry it into a production cluster.
- Q4 initial HPA output: CPU 0%/1%, one replica.
- Q5 controlled load: 10 workers for 45 seconds, 4,183 HTTP 200 responses, zero failures. HPA reported 333% CPU/1% target and automatically set three replicas; deployment showed 3/3 ready. The traffic generator source is `evidence/traffic-load.py`.
- Q7 applied `deployment.yml` and verified rollout on local Kind using local image `guestbook:v2`. This is not an IBM registry-backed rollout.
- Q9 changed local CPU request 3m→5m and limit 30m→50m. Rollout history recorded the CPU cause.
- Q10 rollback completed; final local deployment uses `guestbook:v2`, CPU request 3m and limit 30m. The post-rollback ReplicaSet table is captured.
- IBM Cloud CLI (`ibmcloud`) and OpenShift CLI (`oc`) are not installed. IBM's official installer downloaded and verified its CLI archive, then failed because system installation requires a sudo password in a terminal. `IBMCLOUD_API_KEY` is unset, so this environment could not authenticate or inspect the account. The course instructions use registry host `us.icr.io`; actual account namespace and registry listing remain unavailable.
- No registry push, registry digest, IBM namespace, or cloud resource is claimed. No credentials were added to the app or repository.
- The app's `/env` route returns process environment variables; do not place credentials in the app environment.

| Question | Requirement | Status | Points |
|---:|---|---|---:|
| 1 | Dockerfile and local image build | PASS | 1 |
| 2 | Push v1 to IBM registry and list image | BLOCKED | 1 |
| 3 | Original v1 HTML | PASS | 1 |
| 4 | Deploy v1 and capture initial HPA | LOCAL PASS | 1 |
| 5 | Traffic, CPU utilization, autoscaled replicas | LOCAL PASS | 2 |
| 6 | Push v2 and capture registry digest | BLOCKED | 2 |
| 7 | Apply v2 image and verify rollout | LOCAL PASS | 1 |
| 8 | Updated v2 HTML | PASS | 2 |
| 9 | CPU changes and rollout revisions | LOCAL PASS | 2 |
| 10 | Rollback and ReplicaSet table | LOCAL PASS | 2 |

Verified evidence coverage: **12/15 points** including local Kubernetes results. Q2 and Q6 remain blocked; this is not a guaranteed Coursera score.

## Remaining IBM Cloud access

The official Skills Network lab uses `us.icr.io` and an account-specific namespace, commonly `sn-labs-$USERNAME`. Confirm the active account's registry region and namespace after authenticating; do not assume the namespace.

If the CLI is not available on the authorized Linux host, IBM documents this installer: `curl -fsSL https://clis.cloud.ibm.com/install/linux | sh`. For a federated IBM ID, run `ibmcloud login --sso` and enter the one-time passcode only in that terminal. Then run `ibmcloud cr region`, `ibmcloud cr namespace-list`, and `ibmcloud cr login`. See [IBM Cloud CLI login](https://cloud.ibm.com/docs/cli?topic=cli-ibmcloud_cli), [CLI installation](https://cloud.ibm.com/docs/cli?topic=cli-getting-started), and [the official Skills Network lab](https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/cc201/labs/5_FinalProject_Coursera/instructions.md).

## Authorized kubeconfig handoff

If using the Skills Network/OpenShift cluster instead of local Kind, use the lab's **Copy login command** in its terminal or OpenShift console. Run that login command only in the authorized terminal; do not paste the token into chat. Confirm access there with:

```sh
kubectl config current-context
kubectl get nodes
kubectl get --raw /apis/metrics.k8s.io/v1beta1
```

If the authorized kubeconfig is already on this shared host, place it outside the Git repository (for example `/tmp/guestbook-authorized.kubeconfig`), restrict it with `chmod 600`, and provide only the path and context name. Never commit it. If it is only in the remote lab, run the required Kubernetes commands there and provide the genuine outputs for the evidence files.
