---
title: "Pulumi ESC: Discovering Environment Imports"
description: "The new Pulumi ESC Environment imports discoverability features empower you to manage and update your secrets and configuration with confidence."
date: 2024-12-13
authors: ["sean-yeh", "arun-loganathan"]
tags: ["esc", "secrets", "configuration-management", "features", "releases"]
---
# Pulumi ESC: Discovering Environment Imports

<p class="blog-meta">2024-12-13 · sean-yeh, arun-loganathan</p>

Managing secrets and configuration across multiple environments and stacks can easily become complex, leading to duplicated values, inconsistencies, and security risks. [Pulumi ESC](https://www.pulumi.com/product/secrets-management/) solves this with composable environments via [imports](/en/docs/esc/concepts/imports/), allowing you to define configuration once and reuse it organization-wide.  Now, with the new capabilities to discover environment imports, you gain unprecedented visibility and control, simplifying the management of even the most complex infrastructure and applications.


## Understanding Pulumi ESC Imports

Pulumi ESC lets you define secrets and configuration as code collections called [environments](/en/docs/esc/concepts/environments/). These environments can import other environments, creating a hierarchical structure that promotes reusability, and reduces duplication and sprawl. You can centralize secrets and configuration within ESC and use them across [Pulumi IaC Stacks](/en/docs/esc/guides/pulumi-iac/), [Pulumi Insights Accounts](/en/docs/discovery-governance/concepts/discovery/cloud-accounts/), and various other platforms through our [integrations](/en/docs/esc/integrations/).

By using [version tags](/en/docs/esc/concepts/versioning/#tagging-versions), imports can target specific versions of an environment. This locks down the configuration used by dependents, ensuring stability and preventing unintended changes from rolling out to your critical environments.

## What's New?

We've added powerful discoverability features to give you clear insight into your environment dependencies:

- **New "Imported By" tab**: Easily understand downstream dependencies by clicking the "Imported By" tab for each environment. This tab shows all environments and stacks that import a specific environment, including the specific tagged version used. Filter and sort by imported versions and downstream resources to narrow in on the resources that will be affected by a change you are trying to make.
- **Warnings for deletions and tag movements**: Pulumi ESC now warns you about the potential impact of deleting an environment or modifying version tags before you make the change, helping you avoid disruptions.
- **Enhanced environment page**: The Environments page now clearly indicates if an environment is used by other environments, stacks, or insights accounts, providing valuable relationship context at a glance.
- **Pulumi IaC stack visibility**: Environment import information is also available on the Stacks page and within individual stack overview pages.

![Screenshot of the Pulumi ESC 'Imported By' tab showing environment dependencies](/en/blog/esc-imports-discoverability/imported-by.png)

## Conclusion

Pulumi ESC's import feature is a paradigm shift in how you manage your secrets and configuration. The new suite of import discoverability features gives you the confidence to manage complex deployments with ease. Explore the new features and share your feedback through our [Community Slack](https://www.pulumi.com/community/) or [GitHub Repo](https://github.com/pulumi/esc/issues/new/choose).
