# User Stories — Tax Calculator modernization

## Story 1 — Run Jasmine unit tests
**As a** developer  
**I need** Jasmine specifications for the existing calculation behavior  
**So that** changes can be checked without changing the tax formula.

### Details and Assumptions
Use the official starter's function and expected values once supplied.

### Acceptance Criteria
Given the official calculator source and test command, when Jasmine runs, then actual calculation, boundary, and invalid-input cases are reported.

## Story 2 — Containerize the Tax Calculator
**As a** developer  
**I need** a Dockerfile for the actual application runtime  
**So that** it can run consistently in the course environment.

### Details and Assumptions
The framework and listening port must come from starter inspection.

### Acceptance Criteria
Given the official source, when the image is built, then the container starts and serves the existing app without source changes to its tax logic.

## Story 3 — Build the Docker image
**As a** developer  
**I need** a repeatable Docker build  
**So that** the application artifact can be inspected and deployed.

### Details and Assumptions
Use the project image name/tag required by the course lab.

### Acceptance Criteria
Given a valid Dockerfile, when the build command completes, then the actual image ID and tag can be verified locally.

## Story 4 — Test the containerized application
**As a** reviewer  
**I need** to exercise the running container  
**So that** I know the image serves the expected calculator.

### Details and Assumptions
Use the exposed port and inputs defined by the starter.

### Acceptance Criteria
Given the running image, when the app is requested and a supported tax calculation is entered, then the page responds and displays the expected result.

## Story 5 — Publish to IBM Cloud Registry
**As a** release owner  
**I need** the image published to the authorized IBM registry namespace  
**So that** the cloud deployment can pull the verified artifact.

### Details and Assumptions
An authorized IBM Cloud account, registry region, namespace, and credentials are required.

### Acceptance Criteria
Given authorized registry access, when the image is tagged and pushed, then the registry lists the pushed tag and digest.

## Story 6 — Deploy to IBM Cloud
**As a** learner  
**I need** the calculator deployed on the course-required IBM Cloud target  
**So that** it can be tested through its real public or lab URL.

### Details and Assumptions
Follow the target service specified in the Skills Network lab.

### Acceptance Criteria
Given a pushed image and deployment access, when the deployment becomes ready, then its actual URL responds and the calculator works.

## Story 7 — Create Tekton tasks
**As a** DevOps engineer  
**I need** reusable Tekton tasks for checkout, tests, image publication, and deployment  
**So that** each delivery step is independently inspectable.

### Details and Assumptions
Use the Tekton API version, workspaces, service account, and builder available in the lab cluster.

### Acceptance Criteria
Given the lab cluster, when task YAML is applied, then each task is listed and can run with the declared workspaces and parameters.

## Story 8 — Configure the Tekton pipeline
**As a** DevOps engineer  
**I need** an ordered pipeline that calls the required tasks  
**So that** tests gate image publication and deployment.

### Details and Assumptions
Credentials are referenced from existing Kubernetes secrets, never embedded in YAML.

### Acceptance Criteria
Given valid task definitions, when the pipeline is applied, then its dependency order is clone, install, test, build/push, deploy.

## Story 9 — Execute the Tekton pipeline
**As a** maintainer  
**I need** a real PipelineRun  
**So that** the end-to-end automation is demonstrated with actual logs.

### Details and Assumptions
The source branch, registry image, workspaces, and service account must be authorized.

### Acceptance Criteria
Given the configured pipeline, when a PipelineRun starts, then each task's real status and logs can be inspected and the run reports its actual result.

## Story 10 — Deploy the pipeline-built image
**As a** release owner  
**I need** deployment to use the exact image produced by Tekton  
**So that** runtime provenance matches the successful pipeline build.

### Details and Assumptions
The immutable digest should be used when the registry and deployment target support it.

### Acceptance Criteria
Given a successful pipeline build, when the deployment is updated, then its image reference/digest matches the pipeline artifact and its endpoint responds.
