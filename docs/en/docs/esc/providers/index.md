---
title: "Providers"
description: "Reference catalog of Pulumi ESC login providers and secrets and configuration providers."
---
# Providers

Reference catalog of the login and secrets/configuration provider plugins shipped with Pulumi ESC. All providers are invoked through <code v-pre>fn::open::&lt;name&gt;</code>. For an introduction to how providers work — when they run and how they fit into the evaluation flow — see [Providers](/en/docs/esc/concepts/providers/).

## Login providers

Issue short-lived credentials for downstream services. Prefer OpenID Connect over static keys where supported; see [OIDC setup](/en/docs/esc/guides/configuring-oidc/) for per-provider trust configuration.

| Provider | Description |
|---|---|
| [aws-login](/en/docs/esc/providers/login/aws-login/) | Log in to AWS using OIDC or static credentials. |
| [azure-login](/en/docs/esc/providers/login/azure-login/) | Log in to Azure using OIDC or static credentials. |
| [debug-oidc-claims](/en/docs/esc/providers/login/debug-oidc-claims/) | Preview the claims of an OIDC token without signing one. |
| [doppler-login](/en/docs/esc/providers/login/doppler-login/) | Log in to Doppler using OIDC. |
| [gcp-login](/en/docs/esc/providers/login/gcp-login/) | Log in to Google Cloud using OIDC or static credentials. |
| [gh-login](/en/docs/esc/providers/login/gh-login/) | Log in to GitHub using app credentials. |
| [infisical-login](/en/docs/esc/providers/login/infisical-login/) | Log in to Infisical using OIDC or static credentials. |
| [oidc](/en/docs/esc/providers/login/oidc/) | Mint an OIDC token for an audience you choose. |
| [snowflake-login](/en/docs/esc/providers/login/snowflake-login/) | Authenticate to Snowflake using OIDC. |
| [vault-login](/en/docs/esc/providers/login/vault-login/) | Log in to HashiCorp Vault using OIDC or static credentials. |

## Secrets and configuration providers

Dynamically import values from an external system of record into your environment.

| Provider | Description |
|---|---|
| [1password-secrets](/en/docs/esc/providers/secrets/1password-secrets/) | Import secrets from 1Password. |
| [aws-parameter-store](/en/docs/esc/providers/secrets/aws-parameter-store/) | Import parameters from AWS Systems Manager Parameter Store. |
| [aws-secrets](/en/docs/esc/providers/secrets/aws-secrets/) | Import secrets from AWS Secrets Manager. |
| [azure-secrets](/en/docs/esc/providers/secrets/azure-secrets/) | Import secrets from Azure Key Vault. |
| [doppler-secrets](/en/docs/esc/providers/secrets/doppler-secrets/) | Import secrets from Doppler. |
| [gcp-secrets](/en/docs/esc/providers/secrets/gcp-secrets/) | Import secrets from Google Cloud Secret Manager. |
| [infisical-secrets](/en/docs/esc/providers/secrets/infisical-secrets/) | Import secrets from Infisical. |
| [vault-secrets](/en/docs/esc/providers/secrets/vault-secrets/) | Import secrets from HashiCorp Vault. |
| [external](/en/docs/esc/providers/secrets/external/) | Import secrets from a custom service adapter. |

## Infrastructure as code providers

Import the outputs of an existing Pulumi stack or Terraform state file into your environment.

| Provider | Description |
|---|---|
| [pulumi-stacks](/en/docs/esc/providers/iac/pulumi-stacks/) | Import outputs from a Pulumi stack (includes Terraform state stored in Pulumi Cloud). |
| [terraform-state](/en/docs/esc/providers/iac/terraform-state/) | Import outputs from a Terraform state file in S3 or Terraform Cloud. |
