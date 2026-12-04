---
title: "Secrets & Configuration"
description: "Learn how to tame secrets sprawl and configuration complexity securely across all your cloud infrastructure and applications."
---
# Secrets & Configuration



## Secrets Integrations

Integrate with popular secrets stores to pull and synchronize secrets and configuration data, including AWS Secrets Manager, Azure Key Vault, GCP Secret Manager, HashiCorp Vault, and 1Password.


## Languages & SDKs

Use the ESC SDKs to retrieve environment values from your application workloads at runtime and to manage environments programmatically. To consume an environment from a Pulumi IaC program, use config instead.


## Operations

Day-to-day workflows for running Pulumi ESC.

- [Manage secrets](/en/docs/esc/concepts/environments/) — Store, retrieve, and organize secrets in ESC environments.
- [Run commands with pulumi env run](/en/docs/esc/guides/running-commands/) — Inject environment values into any command or script.
- [Use ESC with Pulumi IaC](/en/docs/esc/guides/pulumi-iac/) — Consume environments from a Pulumi program.
- [Compose environments](/en/docs/esc/concepts/imports/) — Import environments to share configuration across teams.

## Capabilities

- [Pulumi CLI](/en/docs/iac/cli/commands/pulumi_env/) — Command-line interface for managing environments, secrets, and configuration.
- [Login providers](/en/docs/esc/providers/login/) — Issue short-lived credentials for AWS, Azure, GCP, and GitHub, or mint an OIDC token any service can trust.
- [Secrets providers](/en/docs/esc/providers/secrets/) — Dynamically import secrets from external stores into your environment.
- [Webhooks](/en/docs/esc/concepts/webhooks/) — Automate processes with environment event webhooks.

## Resources

- [Concepts](/en/docs/esc/concepts/) — Understand core ESC concepts including environments, providers, built-in properties, and SDKs.
- [Environments](/en/docs/esc/concepts/environments/) — Reference for the ESC YAML syntax, imports, and versioning.
- [Guides](/en/docs/esc/guides/) — Use ESC with Docker, direnv, GitHub Actions, Kubernetes, Cloudflare, and Pulumi IaC.
- [Languages & SDKs](/en/docs/esc/languages-sdks/) — Manage ESC programmatically from .NET, Go, JavaScript, and Python.
- [FAQ](/en/docs/support/faq/secrets-config/) — Answers to common questions about Pulumi ESC, secrets management, and pricing.

## Have questions?

For questions or feedback, reach out on community Slack, GitHub, or contact support.
