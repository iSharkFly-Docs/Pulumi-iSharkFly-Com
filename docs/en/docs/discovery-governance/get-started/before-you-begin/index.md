---
title: "Before you begin"
description: "This page provides an overview on how to get started with cloud accounts in Pulumi."
---
# Before you begin

## Before you begin

Before connecting your first cloud account, confirm the following prerequisites are in place.

- Ensure you’re an admin of your Pulumi organization, or have permission to connect cloud accounts and create [Pulumi ESC (Environments, Secrets, and Configuration)](/en/docs/esc/) environments.
- You have administrative access to the cloud account or organization you want to connect: the ability to authorize applications and create IAM resources in AWS, grant admin consent in Microsoft Entra ID, or grant organization-level roles in Google Cloud.

If you're new to Pulumi you can click here to [start a free trial](https://app.pulumi.com/signup?create-organization).

## How authentication works

You don't need to create credentials or ESC environments ahead of time. The **Connect cloud accounts** wizard authenticates to AWS, Azure, and Google Cloud with a browser-based sign-in using OpenID Connect (OIDC), then creates the trust roles and ESC environments each account needs. With these recommended flows, no long-lived cloud secrets are stored in Pulumi Cloud.


::: info
Discovery uses Pulumi ESC to securely manage the credentials required to scan your infrastructure. The wizard generates these environments for you, following the same best practices as the manual OIDC guides for [AWS](/en/docs/esc/guides/configuring-oidc/aws/), [Azure](/en/docs/esc/guides/configuring-oidc/azure/), and [Google Cloud](/en/docs/esc/guides/configuring-oidc/gcp/).
:::


Oracle Cloud and Kubernetes accounts connect through an ESC environment that you configure yourself. If you're connecting one of those providers, set up the environment first by following [Create and manage cloud accounts](/en/docs/discovery-governance/concepts/discovery/cloud-accounts/#configure-esc-credentials).

Next, you'll connect a cloud account and kick off your first discovery scan.
