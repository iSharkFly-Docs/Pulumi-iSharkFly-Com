---
title: "Kubernetes"
description: "Kubernetes integration with Pulumi — providers, packages, the Pulumi Kubernetes Operator, architecture templates, and ESC integrations."
---
# Kubernetes

Manage Kubernetes clusters, deploy application workloads, and drive in-cluster automation with Pulumi. This page links to every Pulumi capability for Kubernetes: Infrastructure as Code, the Pulumi Kubernetes Operator, and ESC integrations.

To start from scratch, follow the [get-started guide](https://www.pulumi.com/up/).

## Infrastructure as Code

[Pulumi IaC](/en/docs/iac/) lets you define cloud infrastructure using TypeScript, JavaScript, Python, Go, .NET, Java, YAML, or HCL — with deterministic deployments, a state backend, and a rich ecosystem of packages.

- [Kubernetes provider](https://www.pulumi.com/registry/packages/kubernetes/) — provision any resource available in the Kubernetes API.
- [Helm charts](https://www.pulumi.com/registry/packages/kubernetes/api-docs/helm/v4/chart/) — deploy Helm charts via the Kubernetes provider, with full lifecycle management and value inputs as typed Pulumi resources.
- [Kubernetes YAML manifests](https://www.pulumi.com/registry/packages/kubernetes/api-docs/yaml/v2/configfile/) — apply existing YAML manifests (single file or [a whole directory](https://www.pulumi.com/registry/packages/kubernetes/api-docs/yaml/v2/configgroup/)) through the Kubernetes provider without rewriting them.
- [Kubernetes Cert Manager](https://www.pulumi.com/registry/packages/kubernetes-cert-manager/) — higher-level component for installing cert-manager.
- [Kubernetes CoreDNS](https://www.pulumi.com/registry/packages/kubernetes-coredns/) — higher-level component for installing CoreDNS.
- [Docker](https://www.pulumi.com/registry/packages/docker/) — build and push Docker images to any registry.
- [crd2pulumi](/en/docs/integrations/clouds/kubernetes/crd2pulumi/) — generate typed SDKs for Kubernetes Custom Resource Definitions.

### Cluster management packages

Use a cloud provider package to create and manage Kubernetes clusters on your preferred infrastructure:

- [Amazon EKS](https://www.pulumi.com/registry/packages/eks/) — high-level EKS component.
- [AWS provider](https://www.pulumi.com/registry/packages/aws/) — lower-level EKS resources.
- [Azure Native provider](https://www.pulumi.com/registry/packages/azure-native/) — for AKS.
- [Google Cloud provider](https://www.pulumi.com/registry/packages/gcp/) — for GKE.
- [DigitalOcean provider](https://www.pulumi.com/registry/packages/digitalocean/) — for DigitalOcean Kubernetes.

## Pulumi Kubernetes Operator

The [Pulumi Kubernetes Operator](/en/docs/integrations/clouds/kubernetes/pulumi-kubernetes-operator/) enables Kubernetes users to create a Pulumi `Stack` as a first-class API resource, with a controller that drives updates to success. This lets you build CI/CD and automation into your clusters and manage infrastructure alongside your Kubernetes workloads. See the [GitHub repository](https://github.com/pulumi/pulumi-kubernetes-operator) for source and releases.

## Tutorials, templates, and examples

The [Pulumi Dev Center](https://www.pulumi.com/dev/cloud/kubernetes/) collects hands-on Kubernetes content, filterable by language and topic:

- [Tutorials](https://www.pulumi.com/dev/browse/?type=tutorial&cloud=kubernetes) — step-by-step guides to building on Kubernetes with Pulumi.
- [Templates](https://www.pulumi.com/dev/browse/?type=template&cloud=kubernetes) — ready-to-deploy starting points for common architectures. Run <code v-pre>pulumi new &lt;template&gt;</code> to bootstrap a project.
- [Examples](https://www.pulumi.com/dev/browse/?type=example&cloud=kubernetes) — complete Pulumi programs you can read, run, and adapt.
- [Workshops](https://www.pulumi.com/dev/browse/?type=workshop&cloud=kubernetes) — instructor-led workshops, live and on demand.

## Secrets & configuration (ESC)

[Pulumi ESC (Environments, Secrets, and Configuration)](/en/docs/esc/) is a centralized service for managing secrets, configuration, and short-lived credentials. It integrates with Kubernetes to deliver ESC-managed values into cluster workloads.

- [Kubernetes cluster access](/en/docs/esc/guides/integrate-with/kubernetes-cluster-access/) — centrally manage kubeconfig files and cluster credentials for `kubectl`, `helm`, and Pulumi programs.
- [Kubernetes External Secrets Operator integration](/en/docs/esc/integrations/kubernetes/external-secrets-operator/) — sync Pulumi ESC values into Kubernetes secrets via External Secrets Operator.
- [Kubernetes Secret Store CSI driver integration](/en/docs/esc/integrations/kubernetes/secret-store-csi-driver/) — mount ESC values into pods via the Secret Store CSI driver.

## Policy packs

[Pulumi Policies](/en/docs/discovery-governance/concepts/policy-as-code/) lets you enforce rules on infrastructure at preview and update time, rejecting stacks that violate security, cost, or compliance standards. [Pre-built policy packs](/en/docs/discovery-governance/guides/pre-built-policy-packs/) are maintained by Pulumi and cover common regulatory and best-practice frameworks.

For Kubernetes:

- [CIS Kubernetes Benchmark on AWS](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cis-kubernetes/aws/) — for EKS.
- [CIS Kubernetes Benchmark on Azure](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cis-kubernetes/azure/) — for AKS.
- [CIS Kubernetes Benchmark on Google Cloud](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cis-kubernetes/google-cloud/) — for GKE.

## Migration

Migrate existing Kubernetes infrastructure from another IaC tool to Pulumi.

- [From Kubernetes YAML](/en/docs/iac/guides/migration/migrating-to-pulumi/from-kubernetes/) — convert YAML manifests to Pulumi programs in your preferred language.
- [From Terraform](/en/docs/iac/guides/migration/migrating-to-pulumi/from-terraform/) — convert Terraform HCL and state to Pulumi.
