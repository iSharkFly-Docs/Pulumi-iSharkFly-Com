---
title: "Login providers"
description: "Pulumi ESC login providers issue short-lived credentials for AWS, Azure, GCP, GitHub, and other services using OpenID Connect or static credentials."
---
# Login providers

Login providers issue short-lived credentials for downstream services. You invoke most of them through <code v-pre>fn::open::&lt;name&gt;-login</code> in an environment definition, and they return credentials that other providers and your own code can consume. The `oidc` provider instead returns a raw OpenID Connect (OIDC) token for an audience you choose, and `debug-oidc-claims` previews a token's claims without signing one.

OIDC is the recommended authentication mode wherever supported. See [Configuring OIDC](/en/docs/esc/guides/configuring-oidc/) for per-provider setup.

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
