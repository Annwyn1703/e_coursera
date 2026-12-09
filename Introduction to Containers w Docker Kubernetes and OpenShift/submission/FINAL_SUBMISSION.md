# Guestbook Application — Coursera Final Submission

Course: Introduction to Containers w/ Docker, Kubernetes & OpenShift

## Question 1 — Updated Dockerfile

**Status: PASS.** Dockerfile source is complete and the local v1 image build succeeded.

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

## Question 2 — IBM Cloud Container Registry v1

**Status: BLOCKED.** Local v1 build succeeded, but IBM Cloud CLI/account/namespace are unavailable. The output below is genuine local build/image inspection and actual CLI errors; no registry push or registry digest is claimed.

```text
# Local Docker v1 build evidence (not an IBM registry push)

$ docker build -t guestbook:v1 .
#0 building with "default" instance using docker driver

#1 [internal] load build definition from Dockerfile
#1 transferring dockerfile: 488B done
#1 DONE 0.0s

#2 [internal] load metadata for docker.io/library/golang:1.18-alpine
#2 DONE 1.6s

#3 [internal] load metadata for docker.io/library/ubuntu:22.04
#3 DONE 1.6s

#4 [internal] load .dockerignore
#4 transferring context: 61B done
#4 DONE 0.0s

#5 [builder 1/4] FROM docker.io/library/golang:1.18-alpine@sha256:77f25981bd57e60a510165f3be89c901aec90453fd0f1c5a45691f6cb1528807
#5 DONE 0.0s

#6 [stage-1 1/7] FROM docker.io/library/ubuntu:22.04@sha256:b000e69a50ff940390233025e7a337fb8469b509e2334fa4d018ac30f3e18cdb
#6 DONE 0.0s

#7 [stage-1 2/7] WORKDIR /app
#7 CACHED

#8 [internal] load build context
#8 transferring context: 5.08kB done
#8 DONE 0.0s

#9 [builder 2/4] WORKDIR /app
#9 CACHED

#10 [builder 3/4] COPY main.go .
#10 DONE 0.0s

#11 [builder 4/4] RUN go mod init guestbook && go mod tidy && CGO_ENABLED=0 go build -o /guestbook main.go
#11 0.157 go: creating new go.mod: module guestbook
#11 0.157 go: to add module requirements and sums:
#11 0.157 	go mod tidy
#11 0.179 go: finding module for package github.com/codegangsta/negroni
#11 0.179 go: finding module for package github.com/gorilla/mux
#11 0.179 go: finding module for package github.com/xyproto/simpleredis/v2
#11 1.494 go: downloading github.com/codegangsta/negroni v1.0.0
#11 2.003 go: downloading github.com/gorilla/mux v1.8.1
#11 2.581 go: downloading github.com/xyproto/simpleredis v2.9.0+incompatible
#11 2.581 go: downloading github.com/xyproto/simpleredis/v2 v2.9.0
#11 2.737 go: found github.com/codegangsta/negroni in github.com/codegangsta/negroni v1.0.0
#11 2.737 go: found github.com/gorilla/mux in github.com/gorilla/mux v1.8.1
#11 2.737 go: found github.com/xyproto/simpleredis/v2 in github.com/xyproto/simpleredis/v2 v2.9.0
#11 2.740 go: downloading github.com/gomodule/redigo v1.9.3
#11 2.740 go: downloading github.com/xyproto/pinterface/v2 v2.1.2
#11 3.745 go: downloading github.com/stretchr/testify v1.8.4
#11 4.613 go: downloading github.com/davecgh/go-spew v1.1.1
#11 4.613 go: downloading github.com/pmezard/go-difflib v1.0.0
#11 4.613 go: downloading gopkg.in/yaml.v3 v3.0.1
#11 DONE 7.7s

#12 [stage-1 3/7] COPY --from=builder /guestbook /app/guestbook
#12 DONE 0.0s

#13 [stage-1 4/7] COPY public/index.html /app/public/index.html
#13 DONE 0.0s

#14 [stage-1 5/7] COPY public/script.js /app/public/script.js
#14 DONE 0.0s

#15 [stage-1 6/7] COPY public/style.css /app/public/style.css
#15 DONE 0.0s

#16 [stage-1 7/7] COPY public/jquery.min.js /app/public/jquery.min.js
#16 DONE 0.0s

#17 exporting to image
#17 exporting layers 0.0s done
#17 writing image sha256:f9996bac0eae31cd8f7901f5d58e458a33dc3ba84aea12d4b93267bb6bcaaf0c done
#17 naming to docker.io/library/guestbook:v1 done
#17 DONE 0.0s

$ docker image ls guestbook
REPOSITORY   TAG       IMAGE ID       CREATED              SIZE
guestbook    v2        c27e048102d6   47 seconds ago       87.5MB
guestbook    v1        f9996bac0eae   About a minute ago   87.5MB

$ docker image inspect guestbook:v1 --format "ID={{.Id}} RepoDigests={{json .RepoDigests}}"
ID=sha256:f9996bac0eae31cd8f7901f5d58e458a33dc3ba84aea12d4b93267bb6bcaaf0c RepoDigests=[]

# IBM Cloud registry checks

$ ibmcloud version
bash: line 1: ibmcloud: command not found
EXIT_STATUS=127

$ ibmcloud target
bash: line 1: ibmcloud: command not found
EXIT_STATUS=127

$ ibmcloud cr region
bash: line 1: ibmcloud: command not found
EXIT_STATUS=127

$ ibmcloud cr namespace-list
bash: line 1: ibmcloud: command not found
EXIT_STATUS=127

$ ibmcloud cr images
bash: line 1: ibmcloud: command not found
EXIT_STATUS=127

BLOCKED: No IBM Cloud CLI/account/authorized namespace was available; no registry push was attempted.
```

## Question 3 — Default index.html v1

**Status: PASS.** The official v1 starter file is preserved. Its actual title is “Lavanya's Guestbook - v1” and its h1 is “Guestbook - v1”. Source branch commit: fbea197bddf7f41e37060116ed6e7fbbc2202214.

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

## Question 4 — Initial Horizontal Pod Autoscaler

**Status: BLOCKED.** The current kube context is kind-kind, and its API refuses connections. No HPA was created and no replica state is claimed.

```text
$ kubectl config current-context
kind-kind

$ kubectl get hpa -o wide
E1209 22:32:21.038362  619489 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.039541  619489 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.041261  619489 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.041469  619489 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.042755  619489 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1
```

## Question 5 — Horizontal Pod Autoscaling

**Status: BLOCKED.** HPA, pod, deployment, metrics, and autoscaling evidence could not be retrieved from an unavailable cluster. No load generator or manual scale command was run.

```text

$ kubectl get hpa -o wide
E1209 22:32:21.070405  619501 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.070658  619501 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.071903  619501 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.072094  619501 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.073367  619501 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1

$ kubectl get deployment guestbook -o wide
E1209 22:32:21.101627  619510 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.101936  619510 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.103182  619510 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.103359  619510 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.104649  619510 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1

$ kubectl get pods -o wide
E1209 22:32:21.130705  619520 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.131090  619520 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.132954  619520 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.133367  619520 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.134435  619520 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1

$ kubectl top pods
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1

$ kubectl describe hpa guestbook-hpa
E1209 22:32:21.184274  619539 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.184644  619539 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.185789  619539 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.185875  619539 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.187086  619539 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1

No load generator was started because the authorized course cluster is unavailable.
```

## Question 6 — Docker Push Updated Image v2

**Status: BLOCKED.** The local v2 image build succeeded and its local image ID is shown below. IBM Cloud push was not attempted because no authenticated registry or namespace is available; RepoDigests=[] is not a registry digest.

```text
# Local Docker v2 build evidence (not an IBM registry push)

$ docker build -t guestbook:v2 .
#0 building with "default" instance using docker driver

#1 [internal] load build definition from Dockerfile
#1 transferring dockerfile: 2B done
#1 DONE 0.0s
ERROR: failed to build: failed to solve: failed to read dockerfile: open Dockerfile: no such file or directory

$ docker build -t guestbook:v2 . (working directory: guestbook/)
#0 building with "default" instance using docker driver

#1 [internal] load build definition from Dockerfile
#1 transferring dockerfile: 488B done
#1 DONE 0.0s

#2 [internal] load metadata for docker.io/library/golang:1.18-alpine
#2 ...

#3 [internal] load metadata for docker.io/library/ubuntu:22.04
#3 DONE 0.3s

#2 [internal] load metadata for docker.io/library/golang:1.18-alpine
#2 DONE 0.3s

#4 [internal] load .dockerignore
#4 transferring context: 61B done
#4 DONE 0.0s

#5 [builder 1/4] FROM docker.io/library/golang:1.18-alpine@sha256:77f25981bd57e60a510165f3be89c901aec90453fd0f1c5a45691f6cb1528807
#5 DONE 0.0s

#6 [stage-1 1/7] FROM docker.io/library/ubuntu:22.04@sha256:b000e69a50ff940390233025e7a337fb8469b509e2334fa4d018ac30f3e18cdb
#6 DONE 0.0s

#7 [internal] load build context
#7 transferring context: 1.22kB done
#7 DONE 0.0s

#8 [builder 4/4] RUN go mod init guestbook && go mod tidy && CGO_ENABLED=0 go build -o /guestbook main.go
#8 CACHED

#9 [stage-1 2/7] WORKDIR /app
#9 CACHED

#10 [builder 3/4] COPY main.go .
#10 CACHED

#11 [builder 2/4] WORKDIR /app
#11 CACHED

#12 [stage-1 3/7] COPY --from=builder /guestbook /app/guestbook
#12 CACHED

#13 [stage-1 4/7] COPY public/index.html /app/public/index.html
#13 DONE 0.0s

#14 [stage-1 5/7] COPY public/script.js /app/public/script.js
#14 DONE 0.0s

#15 [stage-1 6/7] COPY public/style.css /app/public/style.css
#15 DONE 0.0s

#16 [stage-1 7/7] COPY public/jquery.min.js /app/public/jquery.min.js
#16 DONE 0.0s

#17 exporting to image
#17 exporting layers 0.0s done
#17 writing image sha256:c27e048102d6aaf59b7a8a3c5bb615c044ff7536b2c096bfd6c28631e41524bb done
#17 naming to docker.io/library/guestbook:v2 done
#17 DONE 0.0s

$ docker image inspect guestbook:v2 --format "ID={{.Id}} RepoDigests={{json .RepoDigests}}"
ID=sha256:c27e048102d6aaf59b7a8a3c5bb615c044ff7536b2c096bfd6c28631e41524bb RepoDigests=[]

$ ibmcloud cr images
/bin/bash: line 24: ibmcloud: command not found
EXIT_STATUS=127

BLOCKED: No IBM Cloud CLI/account/authorized namespace was available; no docker push was attempted and no registry digest exists.
```

## Question 7 — Updated Kubernetes Deployment

**Status: BLOCKED.** YAML parses successfully, but the real Kubernetes API is unavailable. kubectl apply -f deployment.yml was not executed.

```text
$ kubectl config current-context
kind-kind

$ kubectl get nodes -o wide
E1209 22:33:05.230990  621034 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:33:05.231128  621034 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:33:05.232304  621034 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:33:05.232371  621034 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:33:05.233603  621034 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1

$ python3 YAML syntax check (PyYAML 6.0.2)
guestbook/deployment.yml: valid YAML; apps/v1 Deployment/guestbook
guestbook/service.yml: valid YAML; v1 Service/guestbook
guestbook/hpa.yml: valid YAML; autoscaling/v2 HorizontalPodAutoscaler/guestbook-hpa

$ kubectl apply -f deployment.yml
NOT EXECUTED: cluster context kind-kind has an unavailable API endpoint and is not a verified course cluster; no workload was applied.
```

## Question 8 — Updated index.html v2

**Status: PASS.** The v2 source and local image both contain the required title and h1 “Guestbook - v2”; HTTP verification returned the exact tags.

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

## Question 9 — Rollout History with CPU Changes

**Status: BLOCKED.** The official CPU settings are present in guestbook/deployment.yml (request 3m/40Mi; limit 30m/100Mi), but no live rollout history exists because the Kubernetes API is unreachable.

```text

$ kubectl rollout history deployment/guestbook
E1209 22:32:21.215007  619550 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.215293  619550 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.216606  619550 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.216686  619550 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1

$ kubectl rollout history deployment/guestbook --revision=1
E1209 22:32:21.244756  619561 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.245093  619561 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.246359  619561 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.246452  619561 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1
```

## Question 10 — ReplicaSets After Rollback

**Status: BLOCKED.** No rollback was run against an unverified/unavailable cluster. The actual read-only ReplicaSet query and API error are shown below.

```text

$ kubectl config current-context
kind-kind
EXIT_STATUS=0

$ kubectl get rs -o wide
E1209 22:32:21.299672  619580 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.299798  619580 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.301072  619580 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.301283  619580 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
E1209 22:32:21.302715  619580 memcache.go:265] "Unhandled Error" err="couldn't get current server API group list: Get \"https://127.0.0.1:33607/api?timeout=32s\": dial tcp 127.0.0.1:33607: connect: connection refused"
The connection to the server 127.0.0.1:33607 was refused - did you specify the right host or port?
EXIT_STATUS=1

Rollback command was not run: kind-kind API is unavailable and is not the authorized course cluster.
```
