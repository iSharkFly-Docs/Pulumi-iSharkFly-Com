---
title: "gcp-secrets"
description: "The gcp-secrets Pulumi ESC provider enables you to dynamically import secrets from Google Cloud Secrets Manager into your environment."
---
# gcp-secrets

The `gcp-secrets` provider enables you to dynamically import Secrets from Google Cloud Secrets Manager into your Environment. The provider will return a map of names to Secrets.

## Example

```yaml
values:
  gcp:
    login:
      fn::open::gcp-login:
        project: 123456789
        oidc:
          workloadPoolId: pulumi-esc
          providerId: pulumi-esc
          serviceAccount: pulumi-esc@foo-bar-123456.iam.gserviceaccount.com
    secrets:
      fn::open::gcp-secrets:
        login: ${gcp.login}
        access:
          api-key:
            name: api-key
          app-secret:
            name: app-secret
  pulumiConfig:
    apiKey: ${gcp.secrets.api-key}
    appSecret: ${gcp.secrets.app-secret}
```

## Schema reference


### Inputs


### Outputs


## Configuring OIDC

To learn how to configure OpenID Connect (OIDC) between Pulumi Cloud and Google Cloud, see the [OpenID Connect integration](/en/docs/esc/guides/configuring-oidc/gcp/) documentation. Once you have completed these steps, you can validate that your configuration is working by running either of the following:

* <code v-pre>pulumi env open &lt;org&gt;/&lt;project&gt;/&lt;environment&gt;</code> command of the [Pulumi CLI](/en/docs/iac/cli/commands/pulumi_env_open/)
* <code v-pre>pulumi env open &lt;org&gt;/&lt;project&gt;/&lt;environment&gt;</code> command of the [Pulumi CLI](/en/docs/install/)

Make sure to replace <code v-pre>&lt;org&gt;</code>, <code v-pre>&lt;project&gt;</code>, and <code v-pre>&lt;environment&gt;</code> with the values of your Pulumi organization and environment identifier respectively. You should see output similar to the following:

```json
{
  "gcp": {
    "login": {
      "accessToken": "ya29.....",
      "expiry": "2023-11-09T11:12:41Z",
      "project": 123456789,
      "tokenType": "Bearer"
    },
    "secrets": {
      "api-key": "my-api-key",
      "app-secret": "my-app-secret"
    }
  }
}
```
