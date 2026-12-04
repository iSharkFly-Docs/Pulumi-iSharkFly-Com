---
title: "doppler-login"
description: "The doppler-login Pulumi ESC Provider enables you to log in to Doppler using OIDC."
---
# doppler-login

The `doppler-login` provider enables you to log in to Doppler using OpenID Connect.
The provider will return a set of credentials that can be used to run Doppler CLI commands using
the [pulumi env run](/en/docs/iac/cli/commands/pulumi_env_run/) command and also pull in secrets from Doppler using the
`doppler-secrets` provider.

## Example

```yaml
values:
  doppler:
    login:
      fn::open::doppler-login:
        oidc:
          identityId: 00000000-0000-0000-0000-000000000000
  environmentVariables:
    # Consumed by the Doppler CLI for authentication
    DOPPLER_TOKEN: ${doppler.login.accessToken}
```

## Schema reference


### Inputs


### Outputs


## Configuring OIDC

To learn how to configure OpenID Connect (OIDC) between Pulumi Cloud and Doppler, see
the [OpenID Connect integration](/en/docs/esc/guides/configuring-oidc/doppler/) documentation.
