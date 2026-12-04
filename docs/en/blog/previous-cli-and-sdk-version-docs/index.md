---
title: "New: Versioned CLI and SDK Docs"
description: "The Pulumi CLI command reference and SDK API docs now include a version selector, so you can browse the docs that match the release you're running."
date: 2026-07-07
authors: ["cam-soper"]
tags: ["pulumi-cli", "features", "announcements"]
---
# New: Versioned CLI and SDK Docs

<p class="blog-meta">2026-07-07 · cam-soper</p>

Pinned to an older Pulumi CLI or SDK version and finding that the docs describe a newer release? The [Pulumi CLI command reference](/en/docs/iac/cli/commands/) and the SDK API docs now include a version selector, so the documentation you're reading matches the version you're actually running.


## How it works

When you open the [CLI command reference](/en/docs/iac/cli/commands/), you'll see a version dropdown near the top of the page, below the title. The SDK API docs carry the same dropdown in the upper-right corner. Choose a release, and the page loads the documentation generated for that exact version.

![Version selector near the top of the Pulumi CLI command reference](/en/blog/previous-cli-and-sdk-version-docs/cli-version-selector.png)

![Version selector in the upper-right corner of the Pulumi Node.js SDK API docs](/en/blog/previous-cli-and-sdk-version-docs/sdk-version-selector.png)

## What's available

Alongside the latest release, we keep immutable snapshots of previous versions going back to v3.150.0 (early 2025). The CLI command reference and the Node.js, Python, .NET, and Java SDK API docs are all covered, so the docs you need are only a dropdown away. (The Go SDK is versioned on [pkg.go.dev](https://pkg.go.dev/github.com/pulumi/pulumi/sdk/v3), so its documentation lives there rather than in the Pulumi docs.)

## Get started

Head to the [CLI command reference](/en/docs/iac/cli/commands/) or the [SDK API docs](/en/docs/reference/) and try the version dropdown. Selections are sticky, so when you navigate into a version, you'll be able to click around within that same version without having to choose it again.

Have feedback? Let us know in the [Pulumi Community Slack](https://slack.pulumi.com) or by opening an issue on [GitHub](https://github.com/pulumi/docs).

<p><a class="cta-button" href="https://www.pulumi.com/en/docs/iac/cli/commands/">Browse the CLI command reference</a></p>
