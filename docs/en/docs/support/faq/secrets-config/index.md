---
title: "Secrets & Configuration FAQ"
description: "Frequently asked questions about Pulumi ESC, pricing and self-hosting."
---
# Secrets & Configuration FAQ

## Why did Pulumi launch ESC?

We launched Pulumi ESC in response to customer feedback about their difficulties in managing config and secrets, causing sprawl and duplications across stacks. Pulumi ESC brings the same Pulumi IaC-like software engineering approach to secrets and configuration, allowing [hierarchical](/en/docs/esc/concepts/) configurations that eliminate copy/paste. It can be used for all applications and infrastructure - with or without Pulumi IaC.

## What is the pricing of Pulumi ESC?

See our [pricing page](https://www.pulumi.com/pricing) for details.

## What counts as a secret towards pricing?

Secrets include [static secrets](/en/docs/esc/concepts/builtin-functions/fn-secret/), [dynamic login credentials](/en/docs/esc/providers/login/) and [dynamic secrets](/en/docs/esc/providers/secrets/).

In other words, when using Pulumi ESC's document editor, each definition of `fn::secret` and `fn::open::*` (except with the [pulumi-stacks provider](/en/docs/esc/providers/iac/pulumi-stacks/)) is counted as a secret.

Only the secrets from the latest environment revision are counted towards your bill.

## Can I self-host Pulumi ESC?

Yes. [Contact sales](https://www.pulumi.com/contact/?form=sales) for a demo or trial of self-hosted Pulumi ESC.

## Learn more

- [Pulumi IaC FAQ](/en/docs/support/faq/infrastructure/)
- [Pulumi Cloud FAQ](/en/docs/support/faq/pulumi-cloud/)
- [Pulumi Policies FAQ](/en/docs/support/faq/policies/)
