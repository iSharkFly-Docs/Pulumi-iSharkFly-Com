---
title: "AWS"
description: "AWS integration with Pulumi — providers, packages, architecture templates, guides, ESC integrations, cloud account scanning, and pre-built policy packs."
---
# AWS

Build, deploy, and manage AWS infrastructure with Pulumi. This page links to every Pulumi capability for AWS: Infrastructure as Code, Environments, Secrets, and Configuration (ESC), cloud account scanning, and policy packs.

To start from scratch, follow the [get-started guide](https://www.pulumi.com/up/).

## Infrastructure as Code

[Pulumi IaC](/en/docs/iac/) lets you define cloud infrastructure using TypeScript, JavaScript, Python, Go, .NET, Java, YAML, or HCL — with deterministic deployments, a state backend, and a rich ecosystem of packages.

Pulumi provides several packages for working with AWS. Most projects combine more than one. For a deeper comparison, see [Choosing a Pulumi AWS provider](/en/docs/iac/guides/clouds/aws/providers/).

- [AWS provider](https://www.pulumi.com/registry/packages/aws/) — the default AWS provider. Uses the AWS SDK to manage all AWS services.
- [AWS Cloud Control provider](https://www.pulumi.com/registry/packages/aws-native/) — full coverage of resources available in the AWS Cloud Control API.
- [AWSx](https://www.pulumi.com/registry/packages/awsx/) — higher-level components that encapsulate AWS best practices.
- [AWS API Gateway](https://www.pulumi.com/registry/packages/aws-apigateway/) — simplified construction of AWS API Gateway REST APIs.
- [Amazon EKS](https://www.pulumi.com/registry/packages/eks/) — create and manage Amazon Elastic Kubernetes Service clusters with sensible defaults.
- [Docker](https://www.pulumi.com/registry/packages/docker/) — build and push Docker images to Amazon ECR or other registries.
- [Kubernetes](https://www.pulumi.com/registry/packages/kubernetes/) — deploy application workloads to Amazon EKS or any Kubernetes cluster.

## Tutorials, templates, and examples

The [Pulumi Dev Center](https://www.pulumi.com/dev/cloud/aws/) collects hands-on AWS content, filterable by language and topic:

- [Tutorials](https://www.pulumi.com/dev/browse/?type=tutorial&cloud=aws) — step-by-step guides to building on AWS with Pulumi.
- [Templates](https://www.pulumi.com/dev/browse/?type=template&cloud=aws) — ready-to-deploy starting points for common architectures. Run <code v-pre>pulumi new &lt;template&gt;</code> to bootstrap a project.
- [Examples](https://www.pulumi.com/dev/browse/?type=example&cloud=aws) — complete Pulumi programs you can read, run, and adapt.
- [Workshops](https://www.pulumi.com/dev/browse/?type=workshop&cloud=aws) — instructor-led workshops, live and on demand.

## Guides

- [Pulumi CDK Adapter for AWS](/en/docs/iac/guides/migration/migrating-to-pulumi/migrating-from-cdk/using-pulumi-cdk/) — use AWS CDK constructs inside a Pulumi program.
- [AWS CodePipeline & CodeDeploy](/en/docs/iac/operations/continuous-delivery/aws-code-services/) — drive Pulumi stack updates from AWS developer tools.

## Secrets & configuration (ESC)

[Pulumi ESC (Environments, Secrets, and Configuration)](/en/docs/esc/) is a centralized service for managing secrets, configuration, and short-lived credentials. It composes values from many sources — including AWS — into environments that Pulumi programs, CLIs, and CI/CD workflows can consume.

ESC integrates directly with AWS for short-lived credentials and secret retrieval:

- [AWS OIDC login](/en/docs/esc/providers/login/aws-login/) — generate short-lived AWS credentials for Pulumi programs and workflows.
- [AWS Secrets Manager](/en/docs/esc/providers/secrets/aws-secrets/) — pull secrets from Secrets Manager into ESC environments.
- [AWS Systems Manager Parameter Store](/en/docs/esc/providers/secrets/aws-parameter-store/) — pull configuration and secrets from Parameter Store into ESC environments.
- [AWS IAM credential rotation](/en/docs/esc/providers/rotators/aws-iam/) — rotate IAM access keys on a schedule.
- [AWS Lambda rotator](/en/docs/esc/operations/rotation/aws-lambda/) — rotate arbitrary secrets via an AWS Lambda function.

## Discovery

[Pulumi Discovery](/en/docs/discovery-governance/) continuously scans your clouds to build a searchable inventory of every resource — whether created by Pulumi or not — so you can find, audit, and govern cloud infrastructure across accounts, regions, and providers.

For AWS, Discovery connects AWS accounts (including AWS Partitions) to inventory existing resources, search across accounts, and export data. See [Add an AWS account](/en/docs/discovery-governance/get-started/create-a-discovery-account/) for a step-by-step setup guide and [Discovery overview](/en/docs/discovery-governance/concepts/discovery/) for background.

## Policy packs

[Pulumi Policies](/en/docs/discovery-governance/concepts/policy-as-code/) lets you enforce rules on infrastructure at preview and update time, rejecting stacks that violate security, cost, or compliance standards. [Pre-built policy packs](/en/docs/discovery-governance/guides/pre-built-policy-packs/) are maintained by Pulumi and cover common regulatory and best-practice frameworks.

For AWS:

- [Pulumi best practices for AWS](https://www.pulumi.com/docs/reference/pre-built-policy-packs/pulumi-best-practices/aws/) — Pulumi-authored policies for common AWS misconfigurations.
- [CIS AWS Foundations Benchmark](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cis/aws/)
- [NIST 800-53 for AWS](https://www.pulumi.com/docs/reference/pre-built-policy-packs/nist/aws/)
- [PCI DSS for AWS](https://www.pulumi.com/docs/reference/pre-built-policy-packs/pci-dss/aws/)
- [HITRUST CSF for AWS](https://www.pulumi.com/docs/reference/pre-built-policy-packs/hitrust/aws/)
- [ISO/IEC 27001 for AWS](https://www.pulumi.com/docs/reference/pre-built-policy-packs/iso-27001/aws/)
- [CMMC 2.0 for AWS](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cmmc/aws/)
- [CIS Kubernetes Benchmark on AWS](https://www.pulumi.com/docs/reference/pre-built-policy-packs/cis-kubernetes/aws/) — for EKS clusters.
- [AWS Organizations Tag Policies](/en/docs/reference/pre-built-policy-packs/aws-organizations-tag-policies/aws/) — enforce Organizations tagging standards on Pulumi-managed resources.
- [AWS Organizations tag policies in Discovery](/en/docs/discovery-governance/guides/aws-organizations-tag-policies/) — integration with Pulumi Discovery.

## Migration

Migrate existing AWS infrastructure from another IaC tool to Pulumi. The guides below walk through converting or coexisting with each source format.

- [From CloudFormation](/en/docs/iac/guides/migration/migrating-to-pulumi/from-cloudformation/) — convert CloudFormation templates to Pulumi.
- [From AWS CDK](/en/docs/iac/guides/migration/migrating-to-pulumi/from-cdk/) — move from AWS CDK to Pulumi, or use CDK constructs inside Pulumi programs.
- [From Terraform](/en/docs/iac/guides/migration/migrating-to-pulumi/from-terraform/) — convert Terraform HCL and state to Pulumi.
