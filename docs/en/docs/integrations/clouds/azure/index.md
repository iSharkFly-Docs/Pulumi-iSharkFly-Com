---
title: "Azure"
description: "Azure integration with Pulumi — providers, packages, templates, ARM conversion, ESC integrations, Discovery, and policy packs."
---
# Azure

Build, deploy, and manage Azure infrastructure with Pulumi. This page links to every Pulumi capability for Azure: Infrastructure as Code, Environments, Secrets, and Configuration (ESC), cloud account scanning, and policy packs.

To start from scratch, follow the [get-started guide](https://www.pulumi.com/up/).

## Infrastructure as Code

[Pulumi IaC](/en/docs/iac/) lets you define cloud infrastructure using TypeScript, JavaScript, Python, Go, .NET, Java, YAML, or HCL — with deterministic deployments, a state backend, and a rich ecosystem of packages.

Pulumi provides several packages for Azure. For core infrastructure, Azure Native is the recommended choice; Azure Classic is the older alternative. Additional packages cover identity (azuread), Azure DevOps, and static websites. For a deeper comparison, see [Choosing a Pulumi Azure provider](/en/docs/iac/guides/clouds/azure/).

- [Azure Native provider](https://www.pulumi.com/registry/packages/azure-native/) — always up to date; covers 100% of the resources in Azure Resource Manager.
- [Azure Classic provider](https://www.pulumi.com/registry/packages/azure/) — older provider with fewer resources and slower feature coverage.
- [Azure Active Directory (Azure AD)](https://www.pulumi.com/registry/packages/azuread/) — manage Azure AD identities, groups, and applications.
- [Azure DevOps](https://www.pulumi.com/registry/packages/azuredevops/) — provision Azure DevOps projects, pipelines, and repositories.
- [Azure Static Website](https://www.pulumi.com/registry/packages/azure-static-website/) — high-level component for static sites on Azure.
- [Docker](https://www.pulumi.com/registry/packages/docker/) — build and push Docker images to Azure Container Registry or other registries.
- [Kubernetes](https://www.pulumi.com/registry/packages/kubernetes/) — deploy application workloads to AKS or any Kubernetes cluster.

## Tutorials, templates, and examples

The [Pulumi Dev Center](https://www.pulumi.com/dev/cloud/azure/) collects hands-on Azure content, filterable by language and topic:

- [Tutorials](https://www.pulumi.com/dev/browse/?type=tutorial&cloud=azure) — step-by-step guides to building on Azure with Pulumi.
- [Templates](https://www.pulumi.com/dev/browse/?type=template&cloud=azure) — ready-to-deploy starting points for common architectures. Run <code v-pre>pulumi new &lt;template&gt;</code> to bootstrap a project.
- [Examples](https://www.pulumi.com/dev/browse/?type=example&cloud=azure) — complete Pulumi programs you can read, run, and adapt.
- [Workshops](https://www.pulumi.com/dev/browse/?type=workshop&cloud=azure) — instructor-led workshops, live and on demand.

## Guides

- [Azure DevOps CI/CD](/en/docs/iac/operations/continuous-delivery/azure-devops/) — drive Pulumi stack updates from Azure DevOps pipelines.

## Secrets & configuration (ESC)

[Pulumi ESC (Environments, Secrets, and Configuration)](/en/docs/esc/) is a centralized service for managing secrets, configuration, and short-lived credentials. It composes values from many sources — including Azure — into environments that Pulumi programs, CLIs, and CI/CD workflows can consume.

ESC integrates directly with Azure for short-lived credentials and secret retrieval:

- [Azure OIDC login](/en/docs/esc/providers/login/azure-login/) — generate short-lived Azure credentials for Pulumi programs and workflows.
- [Azure Key Vault](/en/docs/esc/providers/secrets/azure-secrets/) — pull secrets from Key Vault into ESC environments.
- [Azure application secret rotation](/en/docs/esc/providers/rotators/azure-app-secret/) — rotate Azure AD application secrets on a schedule.

## Discovery

[Pulumi Discovery](/en/docs/discovery-governance/) continuously scans your clouds to build a searchable inventory of every resource — whether created by Pulumi or not — so you can find, audit, and govern cloud infrastructure across accounts, regions, and providers.

For Azure, Discovery connects subscriptions to inventory existing resources, search across subscriptions, and export data. See [Add an Azure account](/en/docs/discovery-governance/get-started/create-a-discovery-account/) for a step-by-step setup guide and [Discovery overview](/en/docs/discovery-governance/concepts/discovery/) for background.

## Policy packs

[Pulumi Policies](/en/docs/discovery-governance/concepts/policy-as-code/) lets you enforce rules on infrastructure at preview and update time, rejecting stacks that violate security, cost, or compliance standards. [Pre-built policy packs](/en/docs/discovery-governance/guides/pre-built-policy-packs/) are maintained by Pulumi and cover common regulatory and best-practice frameworks.

For Azure:

- [Pulumi best practices for Azure](https://www.pulumi.com/docs/reference/pre-built-policy-packs/pulumi-best-practices/azure/) — Pulumi-authored policies for common Azure misconfigurations.
- [CIS Microsoft Azure Foundations Benchmark](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cis/azure/)
- [NIST 800-53 for Azure](https://www.pulumi.com/docs/reference/pre-built-policy-packs/nist/azure/)
- [PCI DSS for Azure](https://www.pulumi.com/docs/reference/pre-built-policy-packs/pci-dss/azure/)
- [HITRUST CSF for Azure](https://www.pulumi.com/docs/reference/pre-built-policy-packs/hitrust/azure/)
- [ISO/IEC 27001 for Azure](https://www.pulumi.com/docs/reference/pre-built-policy-packs/iso-27001/azure/)
- [CIS Kubernetes Benchmark on Azure](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cis-kubernetes/azure/) — for AKS clusters.

## Migration

Migrate existing Azure infrastructure from another IaC tool to Pulumi. The guides below walk through converting or coexisting with each source format.

- [From ARM and Bicep](/en/docs/iac/guides/migration/migrating-to-pulumi/from-arm/) — convert ARM templates and Bicep files to Pulumi in your preferred language.
- [From Terraform](/en/docs/iac/guides/migration/migrating-to-pulumi/from-terraform/) — convert Terraform HCL and state to Pulumi.
