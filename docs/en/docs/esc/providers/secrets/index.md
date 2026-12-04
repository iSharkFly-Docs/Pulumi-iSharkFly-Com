---
title: "Secrets and configuration providers"
description: "Pulumi ESC secrets and configuration providers dynamically import secrets and configuration from external systems of record into your environment."
---
# Secrets and configuration providers

Secrets and configuration providers dynamically import values from an external system of record into your environment. Each provider is invoked through <code v-pre>fn::open::&lt;name&gt;</code> and the returned values are evaluated lazily — secrets are fetched at open time, not at definition time.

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

To import outputs from a Pulumi stack or a Terraform state file, see the [infrastructure as code providers](/en/docs/esc/providers/iac/).
