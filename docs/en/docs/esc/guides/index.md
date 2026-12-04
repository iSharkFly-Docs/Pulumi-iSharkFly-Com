---
title: "Guides"
description: "Step-by-step guides for using Pulumi ESC with Docker, direnv, GitHub Actions, Kubernetes, Cloudflare, and Pulumi IaC."
---
# Guides

How-to guides for consuming Pulumi ESC from the tools you already use. Each page is a self-contained walkthrough — install steps, the YAML or commands you need, and where ESC fits in the flow.

For first-party ESC integrations (the Pulumi Service Provider, Automation API, the VS Code extension, the External Secrets Operator, and the Secrets Store CSI Driver), see [Integrations](/en/docs/esc/integrations/).

## Authentication

- [Configuring OIDC](/en/docs/esc/guides/configuring-oidc/) — set up OpenID Connect trust between ESC and AWS, Azure, GCP, Doppler, Infisical, or Vault.
- [Custom audiences](/en/docs/esc/guides/configuring-oidc/custom-audience/) — configure any other service that accepts OpenID Connect tokens, such as Anthropic, Cloudsmith, JFrog Artifactory, or Aembit, to trust tokens from the [`oidc` provider](/docs/esc/providers/login/oidc/).

## Use with Pulumi IaC

- [Use ESC with Pulumi IaC](/en/docs/esc/guides/pulumi-iac/) — how the integration works, plus guides for adopting ESC and migrating existing patterns to it.
- [Adopt ESC for config and secrets](/en/docs/esc/guides/pulumi-iac/adopt-esc-for-config-and-secrets/) — move the config and secrets in your stack files into ESC, safely and at scale.
- [Migrate from stack references to `pulumi-stacks`](/docs/esc/guides/pulumi-iac/migrate-from-stack-references/) — replace `StackReference` resources with the ESC `pulumi-stacks` provider.
- [Sync secrets to external platforms](/en/docs/esc/guides/sync-secrets-to-external-platforms/) — push ESC secrets and config to AWS Secrets Manager, Azure Key Vault, GitHub, Vault, and more.

## Use from application code

- [Fetch secrets at runtime with the ESC SDK](/en/docs/esc/guides/fetch-secrets-at-runtime/) — read secrets and configuration from an environment inside a running application.

## Run commands

- [Run commands with pulumi env run](/en/docs/esc/guides/running-commands/) — inject environment values into any command or script.
- [Migrate from the ESC CLI](/en/docs/esc/guides/migrate-from-esc-cli/) — map every `esc` command to its `pulumi env` equivalent now that the standalone CLI is retired.

## Integrate with external tools

Use ESC with tools that don't have a dedicated Pulumi-built integration component:

- [GitHub Actions](/en/docs/esc/guides/integrate-with/github-actions/) — inject ESC values and short-lived cloud credentials into workflows.
- [Docker](/en/docs/esc/guides/integrate-with/docker/) — load environment variables and secrets into Docker workflows.
- [direnv](/en/docs/esc/guides/integrate-with/direnv/) — load ESC values automatically when you `cd` into a directory.
- [Terraform](/en/docs/esc/guides/integrate-with/terraform/) — supply temporary credentials and input variables to the Terraform CLI via `pulumi env run`.
- [Cloudflare](/en/docs/esc/guides/integrate-with/cloudflare/) — manage Cloudflare Workers secrets via ESC.
- [Kubernetes cluster access](/en/docs/esc/guides/integrate-with/kubernetes-cluster-access/) — store and consume `kubeconfig` files and cluster credentials in ESC.
