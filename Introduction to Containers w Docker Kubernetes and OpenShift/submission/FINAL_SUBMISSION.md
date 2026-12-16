# Guestbook Application — Final Submission

Course: Introduction to Containers w/ Docker, Kubernetes & OpenShift
Repository: https://github.com/Annwyn1703/e_coursera

## 1. Updated Dockerfile — PASS (1/1)

The multi-stage Dockerfile builds the Go app, copies its static files, and exposes port 3000. Local v1 and v2 builds succeeded; see `submission/evidence/docker-build-v1.txt` and `docker-build-v2.txt`.

```dockerfile
FROM golang:1.18-alpine AS builder

WORKDIR /app
COPY main.go .
RUN go mod init guestbook && go mod tidy && CGO_ENABLED=0 go build -o /guestbook main.go

FROM ubuntu:22.04
WORKDIR /app
COPY --from=builder /guestbook /app/guestbook
COPY public/index.html /app/public/index.html
COPY public/script.js /app/public/script.js
COPY public/style.css /app/public/style.css
COPY public/jquery.min.js /app/public/jquery.min.js
EXPOSE 3000
CMD ["./guestbook"]
```

## 2. Push v1 to IBM Cloud Container Registry — BLOCKED (0/1)

The IBM Cloud CLI is not installed in this environment. No registry push, successful IBM image listing, or IBM registry digest is claimed. The course lab uses `us.icr.io`; the authorized namespace must come from the authenticated lab account.

```text
$ ibmcloud cr images
/bin/bash: line 1: ibmcloud: command not found
EXIT_STATUS=127
```

## 3. Default Guestbook v1 HTML — PASS (1/1)

This is the preserved upstream v1 page, with title `Lavanya's Guestbook - v1` and heading `Guestbook - v1`.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta content="text/html; charset=utf-8" http-equiv="Content-Type">
    <meta charset="utf-8">
    <meta content="width=device-width" name="viewport">
    <link href="style.css" rel="stylesheet">
    <title>Lavanya's Guestbook - v1</title>
  </head>
  <body>
    <div id="header">
      <h1>Guestbook - v1</h1>
    </div>

    <div id="guestbook-entries">
      <link href="https://afeld.github.io/emoji-css/emoji.css" rel="stylesheet">
      <p>Waiting for database connection... <i class='em em-boat'></i></p>

    </div>

    <div>
      <form id="guestbook-form">
        <input autocomplete="off" id="guestbook-entry-content" type="text">
        <a href="#" id="guestbook-submit">Submit</a>
      </form>
    </div>

    <div>
      <p><h2 id="guestbook-host-address"></h2></p>
      <p><a href="env">/env</a>
      <a href="info">/info</a></p>
    </div>
    <script src="jquery.min.js"></script>
    <script src="script.js"></script>
  </body>
</html>
```

## 4. Deploy v1 and capture initial HPA — LOCAL PASS (1/1)

Verified on local Kind cluster `kind-e-coursera`. Immediately after HPA creation, the deployment had one replica and CPU was reported as 0% against the 1% target.

```text
$ kubectl apply --context kind-e-coursera -f deployment.yml
deployment.apps/guestbook created

$ kubectl apply --context kind-e-coursera -f service.yml
service/guestbook created

$ kubectl rollout status deployment/guestbook --context kind-e-coursera --timeout=120s
deployment "guestbook" successfully rolled out

$ kubectl apply --context kind-e-coursera -f hpa.yml
horizontalpodautoscaler.autoscaling/guestbook-hpa created

$ kubectl get hpa guestbook-hpa --context kind-e-coursera -o wide
NAME            REFERENCE              TARGETS      MINPODS   MAXPODS   REPLICAS   AGE
guestbook-hpa   Deployment/guestbook   cpu: 0%/1%   1         3         1          24s
```

## 5. Generate traffic and verify autoscaling — LOCAL PASS (2/2)

The bounded load run made 4,183 successful HTTP requests. HPA reported 333% CPU against a 1% target and automatically scaled the deployment to three ready replicas. The reusable load script is in `submission/evidence/traffic-load.py`.

```text
$ python3 /tmp/guestbook-load.py
duration=45s workers=10 HTTP_200=4183 failures=0

$ kubectl get hpa guestbook-hpa --context kind-e-coursera -o wide
NAME            REFERENCE              TARGETS        MINPODS   MAXPODS   REPLICAS   AGE
guestbook-hpa   Deployment/guestbook   cpu: 333%/1%   1         3         3          2m52s

$ kubectl get deployment guestbook --context kind-e-coursera -o wide
NAME        READY   UP-TO-DATE   AVAILABLE   AGE     CONTAINERS   IMAGES         SELECTOR
guestbook   3/3     3            3           5m32s   guestbook    guestbook:v1   app=guestbook

$ kubectl describe hpa guestbook-hpa --context kind-e-coursera
ScalingActive   True    ValidMetricFound   the HPA was able to successfully calculate a replica count from cpu resource utilization (percentage of request)
ScalingLimited  True    TooManyReplicas    the desired replica count is more than the maximum replica count
Normal  SuccessfulRescale  horizontal-pod-autoscaler  New size: 3; reason: cpu resource utilization (percentage of request) above target
```

## 6. Push v2 to IBM Cloud Container Registry — BLOCKED (0/2)

The local v2 build exists, but IBM Cloud CLI/authentication and the authorized namespace are unavailable. No registry push or registry digest is claimed.

```text
$ ibmcloud cr images
/bin/bash: line 1: ibmcloud: command not found
EXIT_STATUS=127
```

## 7. Update deployment to v2 and verify rollout — LOCAL PASS (1/1)

`kubectl apply -f deployment.yml` and rollout succeeded on local Kind using the locally built `guestbook:v2` image. This is local evidence; it does not prove an IBM registry push.

```text
$ kubectl apply -f deployment.yml
deployment.apps/guestbook configured

$ kubectl rollout status deployment/guestbook --context kind-e-coursera --timeout=120s
deployment "guestbook" successfully rolled out

$ kubectl get deployment guestbook --context kind-e-coursera -o wide
NAME        READY   UP-TO-DATE   AVAILABLE   AGE     CONTAINERS   IMAGES         SELECTOR
guestbook   3/3     3            3           9m40s   guestbook    guestbook:v2   app=guestbook
```

## 8. Updated Guestbook v2 HTML — PASS (2/2)

The updated local source and previously verified local v2 image show title and heading `Guestbook - v2`; see `submission/evidence/docker-run-v2.txt` for the HTTP check.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta content="text/html; charset=utf-8" http-equiv="Content-Type">
    <meta charset="utf-8">
    <meta content="width=device-width" name="viewport">
    <link href="style.css" rel="stylesheet">
    <title>Guestbook - v2</title>
  </head>
  <body>
    <div id="header">
      <h1>Guestbook - v2</h1>
    </div>

    <div id="guestbook-entries">
      <link href="https://afeld.github.io/emoji-css/emoji.css" rel="stylesheet">
      <p>Waiting for database connection... <i class='em em-boat'></i></p>

    </div>

    <div>
      <form id="guestbook-form">
        <input autocomplete="off" id="guestbook-entry-content" type="text">
        <a href="#" id="guestbook-submit">Submit</a>
      </form>
    </div>

    <div>
      <p><h2 id="guestbook-host-address"></h2></p>
      <p><a href="env">/env</a>
      <a href="info">/info</a></p>
    </div>
    <script src="jquery.min.js"></script>
    <script src="script.js"></script>
  </body>
</html>
```

## 9. CPU changes and rollout history — LOCAL PASS (2/2)

On local Kind, CPU request changed from 3m to 5m and limit from 30m to 50m. The rollout completed and the current history records the CPU change and the subsequent rollback. The local v2 image change cause identifies the registry limitation.

```text
$ kubectl rollout history deployment/guestbook
deployment.apps/guestbook
REVISION  CHANGE-CAUSE
1         <none>
3         Set guestbook CPU request to 5m and limit to 50m for Q9 CPU rollout
4         Rollback CPU update; restore v2 request 3m and limit 30m
```

## 10. Roll back and capture ReplicaSets — LOCAL PASS (2/2)

Rollback completed on local Kind. The active ReplicaSet is running v2 with its previous 3m CPU request and 30m limit.

```text
$ kubectl rollout undo deployment/guestbook
deployment.apps/guestbook rolled back

$ kubectl rollout status deployment/guestbook --timeout=120s
deployment "guestbook" successfully rolled out

$ kubectl get rs
NAME                   DESIRED   CURRENT   READY   AGE
guestbook-5dcd9dc765   0         0         0       14m
guestbook-747f5df546   0         0         0       2m41s
guestbook-7f4dd6f49d   3         3         3       6m37s
```

Verified evidence coverage: **12/15 points** with local Kubernetes execution clearly identified. Q2 and Q6 remain blocked pending authenticated IBM Cloud registry access; this is not a guaranteed Coursera score.
