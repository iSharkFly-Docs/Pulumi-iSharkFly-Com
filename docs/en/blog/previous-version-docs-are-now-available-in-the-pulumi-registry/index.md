---
title: "New: Previous Provider Version Docs in Pulumi Registry"
description: "The Pulumi Registry now includes documentation for previous provider versions, making it easier to find the right docs for the version you're using."
date: 2026-03-11
authors: ["cam-soper", "fausto-nunez-alberro"]
tags: ["registry", "features"]
---
# New: Previous Provider Version Docs in Pulumi Registry

<p class="blog-meta">2026-03-11 · cam-soper, fausto-nunez-alberro</p>

The [Pulumi Registry](https://www.pulumi.com/registry/) now supports browsing documentation for previous versions of first-party Pulumi providers. If you've ever needed to look up the API docs for an older provider version, you no longer have to dig through Git history or guess at changes — the docs are right there in the Registry. These docs also help [Pulumi Neo](/en/docs/ai/) and other agents more accurately assist you with your Pulumi code and operations.


## How it works

When you visit a first-party provider's page in the Pulumi Registry, you'll now see a version dropdown selector that lets you switch between the current version and previous versions.

![Version selector dropdown in the Pulumi Registry](/en/blog/previous-version-docs-are-now-available-in-the-pulumi-registry/registry-version-picker.png)

Select a previous version from the dropdown, and the Registry loads the full API documentation for that version.

## What's available

This feature currently includes documentation for the latest release of each previous major version, going back two major versions. For example, if a provider is on v7.x, you'll be able to view docs for the latest v6.x and v5.x releases in addition to the current version.

## Get started

Head over to the [Pulumi Registry](https://www.pulumi.com/registry/) and try it out. Pick any first-party provider with multiple major versions and use the version dropdown to browse its history.

We'd love to hear your feedback — let us know what you think in the [Pulumi Community Slack](https://slack.pulumi.com) or by opening an issue on [GitHub](https://github.com/pulumi/registry).

<p><a class="cta-button" href="https://www.pulumi.com/registry/">Explore the Pulumi Registry</a></p>
