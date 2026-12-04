---
title: "infisical-secrets"
description: "The infisical-secrets Pulumi ESC Provider enables you to dynamically import secrets from Infisical into your environment."
---
# infisical-secrets

The `infisical-secrets` provider enables you to dynamically import Secrets from Infisical Secrets into
your Environment. The provider will return a map of names to Secrets.

## Example

```yaml
values:
  infisical:
    login:
      fn::open::infisical-login:
        oidc:
          identityId: aaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee
    secrets:
      fn::open::infisical-secrets:
        login: ${infisical.login}
        get:
          api-key:
            projectId: xxxxxxx-bbbb-cccc-dddd-eeeeeeeeeeee
            environment: prod
            secretKey: api-key
          app-secret:
            projectId: xxxxxxx-bbbb-cccc-dddd-eeeeeeeeeeee
            environment: dev
            secretKey: app-secret
  pulumiConfig:
    apiKey: ${infisical.secrets.api-key}
    appSecret: ${infisical.secrets.app-secret}
```

## Schema reference


### Inputs


### Outputs


## Configuring OIDC

To learn how to configure OpenID Connect (OIDC) between Pulumi Cloud and Infisical, see
the [OpenID Connect integration](/en/docs/esc/guides/configuring-oidc/infisical/) documentation. Once you have completed
these steps, you can validate that your configuration is working by running either of the following:

* <code v-pre>pulumi env open &lt;org&gt;/&lt;project&gt;/&lt;environment&gt;</code> command of the [Pulumi CLI](/en/docs/iac/cli/commands/pulumi_env_open/)
* <code v-pre>pulumi env open &lt;org&gt;/&lt;project&gt;/&lt;environment&gt;</code> command of the [Pulumi CLI](/en/docs/install/)

Make sure to replace <code v-pre>&lt;org&gt;</code>, <code v-pre>&lt;project&gt;</code>, and <code v-pre>&lt;environment&gt;</code> with the values of your Pulumi organization and
environment identifier respectively. You should see output similar to the following:

```json
{
  "infisical": {
    "login": {
      "accessToken": "eyJh...."
    },
    "secrets": {
      "api-key": "my-api-key",
      "app-secret": "my-app-secret"
    }
  }
}
```
