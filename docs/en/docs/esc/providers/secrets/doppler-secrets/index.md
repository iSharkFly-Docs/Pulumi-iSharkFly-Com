---
title: "doppler-secrets"
description: "The doppler-secrets Pulumi ESC Provider enables you to dynamically import secrets from Doppler into your environment."
---
# doppler-secrets

The `doppler-secrets` provider enables you to dynamically import Secrets from Doppler into
your Environment. The provider will return a map of names to Secrets.

## Example

```yaml
values:
  doppler:
    login:
      fn::open::doppler-login:
        oidc:
          identityId: 00000000-0000-0000-0000-000000000000
    secrets:
      fn::open::doppler-secrets:
        login: ${doppler.login}
        project: example-project
        config: dev
        get:
          api-key:
            name: API_KEY
          app-secret:
            name: APP_SECRET
  pulumiConfig:
    apiKey: ${doppler.secrets.api-key}
    appSecret: ${doppler.secrets.app-secret}
```

## Schema reference


### Inputs


### Outputs


## Configuring OIDC

To learn how to configure OpenID Connect (OIDC) between Pulumi Cloud and Doppler, see
the [OpenID Connect integration](/en/docs/esc/guides/configuring-oidc/doppler/) documentation. Once you have completed
these steps, you can validate that your configuration is working by running either of the following:

* <code v-pre>pulumi env open &lt;org&gt;/&lt;project&gt;/&lt;environment&gt;</code> command of the [Pulumi CLI](/en/docs/iac/cli/commands/pulumi_env_open/)
* <code v-pre>pulumi env open &lt;org&gt;/&lt;project&gt;/&lt;environment&gt;</code> command of the [Pulumi CLI](/en/docs/install/)

Make sure to replace <code v-pre>&lt;org&gt;</code>, <code v-pre>&lt;project&gt;</code>, and <code v-pre>&lt;environment&gt;</code> with the values of your Pulumi organization and
environment identifier respectively. You should see output similar to the following:

```json
{
  "doppler": {
    "login": {
      "accessToken": "dp.said.XXX..."
    },
    "secrets": {
      "api-key": "my-api-key",
      "app-secret": "my-app-secret"
    }
  }
}
```
