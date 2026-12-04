---
title: "Guides"
description: "Task-oriented guides for Pulumi Delivery, covering cloud credentials for each stage, common pipeline patterns, and connecting pipelines."
---
# Guides

These guides walk through common Pulumi Delivery tasks:

- [Cloud credentials](/en/docs/delivery/guides/cloud-credentials/): Give each stage the cloud credentials it needs, either through the pipeline or with Pulumi ESC and OpenID Connect (OIDC).
- [Pipeline patterns](/en/docs/delivery/guides/pipeline-patterns/): Build stages from a helper function, smoke-test each deploy, and build container images once.
- [Connecting pipelines](/en/docs/delivery/guides/multiple-pipelines/): Pass values from an upstream pipeline to a downstream one, and run several pipelines from one repository.
