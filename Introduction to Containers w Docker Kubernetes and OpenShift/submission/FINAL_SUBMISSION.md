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

The IBM Cloud CLI is not installed in this environment. No registry push, image listing, or IBM registry digest is claimed. The course lab uses `us.icr.io`; the account-authorized namespace must be read from the authenticated lab account.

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

## 4. Deploy v1 and capture initial HPA — BLOCKED (0/1)

The old `kind-kind` kubeconfig points to a stopped API. Docker has no Kind cluster containers, and `kind get clusters` reports none. No v1 deployment or HPA was created; therefore there is no genuine initial replica count to report.

```text
$ kind get clusters
No kind clusters found.

$ kubectl config current-context
kind-kind

$ kubectl get hpa -o wide
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1
```

## 5. Generate traffic and verify autoscaling — BLOCKED (0/2)

No authorized live Kubernetes cluster is available, so no traffic was generated against a deployment and no replica increase or CPU utilization is claimed. The Metrics API could not be queried.

```text
$ kubectl top pods
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1
```

## 6. Push v2 to IBM Cloud Container Registry — BLOCKED (0/2)

The local v2 Docker build exists, but there is no authenticated IBM registry session or authorized namespace. No push or registry digest is claimed.

```text
$ ibmcloud cr images
/bin/bash: line 1: ibmcloud: command not found
EXIT_STATUS=127
```

## 7. Update deployment to the v2 registry image — BLOCKED (0/1)

`kubectl apply -f deployment.yml` was attempted from `guestbook/`. The API endpoint refused the request; deployment and rollout success are not claimed. The manifest remains on `guestbook:v2` because the authorized IBM registry image name is not yet known.

```text
$ kubectl apply -f deployment.yml
error: error validating "deployment.yml": error validating data: failed to download openapi: Get "https://127.0.0.1:33607/openapi/v2?timeout=32s": dial tcp 127.0.0.1:33607: connect: connection refused; if you choose to ignore these errors, turn validation off with --validate=false
EXIT_STATUS=1
```

## 8. Updated Guestbook v2 HTML — PASS (2/2)

The updated local source and previously verified local v2 image both show title and heading `Guestbook - v2`; see `submission/evidence/docker-run-v2.txt` for the HTTP check.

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

## 9. CPU changes and rollout history — BLOCKED (0/2)

The manifest contains the lab CPU request (3m), CPU limit (30m), and 1% HPA target, but no live Kubernetes revisions or change causes exist because the API is unavailable.

```text
$ kubectl rollout history deployment/guestbook
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1
```

## 10. Roll back and capture ReplicaSets — BLOCKED (0/2)

No rollback was run because no cluster is available. There is no actual post-rollback ReplicaSet table to submit.

```text
$ kubectl get rs
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1
```\n
