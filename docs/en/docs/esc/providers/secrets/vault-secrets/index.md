---
title: "vault-secrets"
description: "The `vault-secrets` provider enables you to dynamically import secrets from HashiCorp Vault into your environment."
---
# vault-secrets

The `vault-secrets` provider enables you to dynamically import Secrets from HashiCorp Vault into your Environment. The provider will return a map of names to Secrets.

## Example

```yaml
values:
  vault:
    login:
      fn::open::vault-login:
        address: https://127.0.0.1:8200/
        jwt:
          role: example-role
    secrets:
      fn::open::vault-secrets:
        login: ${vault.login}
        read:
          api-key:
            path: api-key
            # Read a single field so the output is a scalar value
            field: value
          app-secret:
            path: app-secret
            field: value
  pulumiConfig:
    apiKey: ${vault.secrets.api-key}
    appSecret: ${vault.secrets.app-secret}
```

## Schema reference


### Inputs


### Outputs


## Configuring OIDC

To learn how to configure OpenID Connect (OIDC) between Pulumi Cloud and Vault, see the [OpenID Connect integration](/en/docs/esc/guides/configuring-oidc/vault/) documentation. Once you have completed these steps, you can validate that your configuration is working by running either of the following:

* <code v-pre>pulumi env open &lt;org&gt;/&lt;project&gt;/&lt;environment&gt;</code> command of the [Pulumi CLI](/en/docs/iac/cli/commands/pulumi_env_open/)
* <code v-pre>pulumi env open &lt;org&gt;/&lt;project&gt;/&lt;environment&gt;</code> command of the [Pulumi CLI](/en/docs/install/)

Make sure to replace <code v-pre>&lt;org&gt;</code>, <code v-pre>&lt;project&gt;</code>, and <code v-pre>&lt;environment&gt;</code> with the values of your Pulumi organization and environment identifier respectively. You should see output similar to the following:

```json
{
  "vault": {
    "login": {
      "address": "***",
      "token": "***"
    },
    "secrets": {
      "test1": {
        "data": {
          "keyA": "valA",
          "keyB": "valB"
        },
        "metadata": {
          "created_time": "2023-11-06T18:24:05.784222Z",
          "custom_metadata": null,
          "deletion_time": "",
          "destroyed": false,
          "version": 1
        }
      }
    }
  }
}
```
