---
title: "Google Cloud"
description: "Google Cloud integration with Pulumi — providers, packages, architecture templates, ESC integrations, cloud account scanning, and pre-built policy packs."
---
# Google Cloud

Build, deploy, and manage Google Cloud infrastructure with Pulumi. This page links to every Pulumi capability for Google Cloud: Infrastructure as Code, Environments, Secrets, and Configuration (ESC), cloud account scanning, and policy packs.

To start from scratch, follow the [get-started guide](https://www.pulumi.com/up/).

## Infrastructure as Code

[Pulumi IaC](/en/docs/iac/) lets you define cloud infrastructure using TypeScript, JavaScript, Python, Go, .NET, Java, YAML, or HCL — with deterministic deployments, a state backend, and a rich ecosystem of packages.

- [Google Cloud provider](https://www.pulumi.com/registry/packages/gcp/) — the default Google Cloud provider. Manages a broad set of Google Cloud resources.
- [Docker](https://www.pulumi.com/registry/packages/docker/) — build and push Docker images to Artifact Registry, Container Registry, or other registries.
- [Kubernetes](https://www.pulumi.com/registry/packages/kubernetes/) — deploy application workloads to GKE or any Kubernetes cluster.

## Tutorials, templates, and examples

The [Pulumi Dev Center](https://www.pulumi.com/dev/cloud/google-cloud/) collects hands-on Google Cloud content, filterable by language and topic:

- [Tutorials](https://www.pulumi.com/dev/browse/?type=tutorial&cloud=google-cloud) — step-by-step guides to building on Google Cloud with Pulumi.
- [Templates](https://www.pulumi.com/dev/browse/?type=template&cloud=google-cloud) — ready-to-deploy starting points for common architectures. Run <code v-pre>pulumi new &lt;template&gt;</code> to bootstrap a project.
- [Examples](https://www.pulumi.com/dev/browse/?type=example&cloud=google-cloud) — complete Pulumi programs you can read, run, and adapt.
- [Workshops](https://www.pulumi.com/dev/browse/?type=workshop&cloud=google-cloud) — instructor-led workshops, live and on demand.

## Guides

- [Google Cloud Build CI/CD](/en/docs/iac/operations/continuous-delivery/google-cloud-build/) — drive Pulumi stack updates from Cloud Build pipelines.

## Secrets & configuration (ESC)

[Pulumi ESC (Environments, Secrets, and Configuration)](/en/docs/esc/) is a centralized service for managing secrets, configuration, and short-lived credentials. It composes values from many sources — including Google Cloud — into environments that Pulumi programs, CLIs, and CI/CD workflows can consume.

ESC integrates directly with Google Cloud for short-lived credentials and secret retrieval:

- [Google Cloud OIDC login](/en/docs/esc/providers/login/gcp-login/) — generate short-lived Google Cloud credentials for Pulumi programs and workflows.
- [Google Cloud Secret Manager](/en/docs/esc/providers/secrets/gcp-secrets/) — pull secrets from Secret Manager into ESC environments.

## Discovery

[Pulumi Discovery](/en/docs/discovery-governance/) continuously scans your clouds to build a searchable inventory of every resource — whether created by Pulumi or not — so you can find, audit, and govern cloud infrastructure across accounts, regions, and providers.

For Google Cloud, Discovery connects projects to inventory existing resources, search across projects, and export data. See [Add a Google Cloud account](/en/docs/discovery-governance/get-started/create-a-discovery-account/) for a step-by-step setup guide and [Discovery overview](/en/docs/discovery-governance/concepts/discovery/) for background.

## Policy packs

[Pulumi Policies](/en/docs/discovery-governance/concepts/policy-as-code/) lets you enforce rules on infrastructure at preview and update time, rejecting stacks that violate security, cost, or compliance standards. [Pre-built policy packs](/en/docs/discovery-governance/guides/pre-built-policy-packs/) are maintained by Pulumi and cover common regulatory and best-practice frameworks.

For Google Cloud:

- [Pulumi best practices for Google Cloud](https://www.pulumi.com/docs/reference/pre-built-policy-packs/pulumi-best-practices/google-cloud/) — Pulumi-authored policies for common Google Cloud misconfigurations.
- [CIS Google Cloud Platform Foundations Benchmark](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cis/google-cloud/)
- [NIST 800-53 for Google Cloud](https://www.pulumi.com/docs/reference/pre-built-policy-packs/nist/google-cloud/)
- [PCI DSS for Google Cloud](https://www.pulumi.com/docs/reference/pre-built-policy-packs/pci-dss/google-cloud/)
- [HITRUST CSF for Google Cloud](https://www.pulumi.com/docs/reference/pre-built-policy-packs/hitrust/google-cloud/)
- [ISO/IEC 27001 for Google Cloud](https://www.pulumi.com/docs/reference/pre-built-policy-packs/iso-27001/google-cloud/)
- [CMMC 2.0 for Google Cloud](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cmmc/google-cloud/)
- [CIS Kubernetes Benchmark on Google Cloud](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cis-kubernetes/google-cloud/) — for GKE clusters.

## Migration

Migrate existing Google Cloud infrastructure from another IaC tool to Pulumi.

- [From Terraform](/en/docs/iac/guides/migration/migrating-to-pulumi/from-terraform/) — convert Terraform HCL and state to Pulumi.
