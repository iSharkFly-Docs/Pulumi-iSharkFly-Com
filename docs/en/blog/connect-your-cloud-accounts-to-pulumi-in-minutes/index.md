---
title: "Connect Your Cloud Accounts to Pulumi in Minutes"
description: "Onboard your AWS, Azure, and Google Cloud accounts to Pulumi Insights in bulk with the new Connect cloud accounts wizard. OIDC-based, no long-lived secrets."
date: 2026-07-15
authors: ["levi-blackstone"]
tags: ["insights", "esc", "pulumi-cloud"]
---
# Connect Your Cloud Accounts to Pulumi in Minutes

<p class="blog-meta">2026-07-15 · levi-blackstone</p>

[Pulumi Insights](/en/docs/discovery-governance/) gives you visibility and governance across your entire cloud footprint, but that visibility is only as complete as the set of accounts you've connected. Until now, connecting an account meant repeating a manual setup for each one: OIDC configuration, hand-written [Pulumi ESC](/en/docs/esc/) environments, and per-account scan and policy setup. For an organization with dozens or hundreds of AWS accounts, Azure subscriptions, or Google Cloud projects, that per-account friction was the biggest obstacle to getting a complete picture. Today, the new **Connect cloud accounts** wizard removes it: discover every account in your cloud organization, select the ones you want, and onboard them all in a single guided flow.


## From hours of setup to a single flow

The time savings are real: connecting a batch of accounts across AWS, Azure, and Google Cloud takes about three minutes end to end. Setting up those same accounts with the manual per-account workflow would take hours to days.

The wizard handles the entire onboarding lifecycle for AWS, Microsoft Azure, and Google Cloud:

- **Bulk discovery**: Authenticate once with your cloud organization and the wizard lists every account, subscription, or project you can access. Accounts that are already connected are recognized and skipped.
- **Automatic OIDC setup**: The recommended flows configure each account with short-lived credentials based on OpenID Connect (OIDC) and workload identity federation. No long-lived cloud secrets are stored in Pulumi Cloud.
- **ESC environments, created for you**: The wizard generates [Pulumi ESC](/en/docs/esc/) environments that follow the best practices from the manual OIDC guides — environments that previously had to be authored one by one.
- **Scans and policies from day one**: By default, scheduled discovery scans and a [pre-built policy pack](/en/docs/discovery-governance/guides/pre-built-policy-packs/) are applied to every account as part of setup: the Pulumi Best Practices pack on the Team and Enterprise editions, or a compliance pack (CIS, or NIST 800-53 for AWS and Google Cloud) on Business Critical.

## How it works

The wizard walks you through five steps: choose a provider, authenticate, select accounts, configure discovery and policy, and review the results. You can open it from **Management** > **Accounts** in the Pulumi Cloud console, or from the **Get to know Pulumi** card on the home dashboard.

Authentication uses each provider's native federation mechanism: IAM Identity Center (SSO) for AWS, Microsoft Entra ID workload identity federation for Azure, and Workload Identity Federation for Google Cloud. After you sign in, the wizard discovers the accounts in your organization and pre-selects everything that isn't already connected. You can search, select all, or toggle individual accounts.

![The account picker showing discovered AWS accounts with checkboxes, a search box, and a select all option](/en/blog/connect-your-cloud-accounts-to-pulumi-in-minutes/account-picker.png)

### Choose the right access level for your security posture

Not every team wants to grant write access on day one. The wizard offers two access levels, and you can set them per account:

- **Build & Manage (read and write)**: Enables the full platform: [Pulumi Neo](https://www.pulumi.com/product/neo/), infrastructure as code, deployments, and policies that remediate issues automatically (Business Critical).
- **Discovery & Policy (read-only)**: Limited to discovery scanning and inventory. Pulumi can't modify your infrastructure.

If your security review requires it, start everything read-only and raise access for specific accounts later.

![The accounts step showing the selected accounts summary, the Build and Manage access level card, and per account access controls](/en/blog/connect-your-cloud-accounts-to-pulumi-in-minutes/access-level.png)

### Everything set up, nothing hidden

When setup completes, the summary shows exactly what was created: the ESC environments grouped by access level, the state of discovery scanning, and the policy pack applied. If any account fails to connect, the summary lists it with the specific error so you can fix the cause and re-run the wizard. Accounts that connected successfully are skipped on retry.

![The summary step showing setup complete with discovery running, the policy pack applied, and the list of created ESC environments](/en/blog/connect-your-cloud-accounts-to-pulumi-in-minutes/summary.png)

For security reviewers, the docs include a full accounting of [what the wizard creates](/en/docs/discovery-governance/guides/connect-cloud-accounts/#what-the-wizard-creates) in your cloud provider and in Pulumi Cloud: the IAM roles, app registrations, and service accounts on the cloud side, and the ESC environments and Insights accounts on the Pulumi side.

## Get started

The Connect cloud accounts wizard is available now for all Pulumi Cloud organizations. To connect your first accounts:

1. Navigate to [**Management** > **Accounts**](https://app.pulumi.com/) in the Pulumi Cloud console and select **Connect cloud accounts**.
1. Follow the guided flow for AWS, Azure, or Google Cloud.
1. Explore your [discovered resources](/en/docs/discovery-governance/guides/search-resources/) and [policy findings](/en/docs/discovery-governance/operations/policy-findings/).

To learn more:

- [Connect cloud accounts documentation](/en/docs/discovery-governance/guides/connect-cloud-accounts/) — prerequisites, each wizard step in detail, and troubleshooting
- [Insights & Governance overview](/en/docs/discovery-governance/) — full documentation for discovery and policy capabilities
- [Pulumi ESC](/en/docs/esc/) — how the generated environments manage cloud credentials with OIDC
