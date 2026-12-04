---
title: "Delivery"
description: "Pulumi Delivery lets you write your release pipeline as a Pulumi program and promote each release through stages, stacks, jobs, and approval gates."
---
# Pulumi Delivery



## Learn Delivery

- [Concepts](/en/docs/delivery/concepts/) — How pipelines, runs, stages, stacks, jobs, artifacts, sources, and releases fit together.
- [Sources and triggers](/en/docs/delivery/concepts/sources-and-triggers/) — Decide which repositories make up a release and which changes start a run.
- [Stages and gates](/en/docs/delivery/concepts/stages-and-gates/) — Order promotion between environments, hold a release for approval or an AI decision, and publish artifacts for other pipelines.
- [Stacks and jobs](/en/docs/delivery/concepts/stacks-and-jobs/) — Update stacks and run commands inside a stage.
- [Agents](/en/docs/delivery/concepts/agents/) — Run a custom agent in a stage and use its structured response.

## Build and operate pipelines

- [Cloud credentials](/en/docs/delivery/guides/cloud-credentials/) — Give each stage the cloud credentials it needs to deploy your stacks.
- [Pipeline patterns](/en/docs/delivery/guides/pipeline-patterns/) — Per-environment helper functions, smoke tests after each deploy, and container image building.
- [Connecting pipelines](/en/docs/delivery/guides/multiple-pipelines/) — Pass values from an upstream pipeline to a downstream one.
- [Limits](/en/docs/delivery/limits/) — Size and time limits for pipelines and runs.

## Have questions?

Pulumi Delivery is in public preview. For questions or feedback, reach out on community Slack or contact support.
