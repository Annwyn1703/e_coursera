# Epic: Modernize the Tax Calculator Application Using Cloud Native and DevOps Practices

## Business objective

Make the course-provided Tax Calculator easier to validate, package, publish, and deploy through repeatable cloud-native delivery practices.

## Current application context

The Coursera course describes a supplied JavaScript Tax Calculator boilerplate. That starter is not present in this workspace yet. Its formula, interface contract, and deployment port must be inspected before implementation begins.

## Expected improvements

- Verify the existing calculation behavior with Jasmine unit tests.
- Package the existing application in a reproducible Docker image.
- Publish the image to the authorized IBM Cloud Container Registry namespace.
- Deploy the verified application to the service required by the course lab.
- Automate test, build, publish, and deployment steps in Tekton.

## Scope

Only the course Tax Calculator starter, its Jasmine tests, Docker configuration, IBM Cloud Registry configuration, required deployment manifests, and Tekton resources. No replacement tax formula or alternate registry/pipeline platform is in scope.

## Acceptance criteria

- Jasmine tests cover the starter's actual tax calculation contract and pass.
- The built container starts and responds using the starter's actual port.
- The image is verified in IBM Cloud Container Registry.
- The required cloud deployment serves the same application and returns a successful response.
- Tekton runs tests before publishing the image and completes deployment from the pipeline-built image.
- Evidence contains real commands, outputs, resource identifiers, and URLs with secrets removed.

## Definition of Done

All scoped acceptance criteria are implemented against the official starter, executed in the authorized course environment, and backed by verifiable source links and genuine terminal/browser evidence. Unavailable credentials or lab resources are recorded as blockers rather than represented as successful deployment.
