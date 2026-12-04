---
title: "Preview ESC Changes with Environment Overrides"
description: "Preview a proposed ESC environment change against your stack before you promote it, using draft references and the new --override-env flag."
date: 2026-07-23
authors: ["sean-yeh"]
tags: ["esc", "features", "configuration-management"]
---
# Preview ESC Changes with Environment Overrides

<p class="blog-meta">2026-07-23 · sean-yeh</p>

[Pulumi ESC](/en/docs/esc/) makes it easy to store configuration and secrets for your Pulumi programs, and with [Approvals for ESC](/en/docs/esc/concepts/approvals/) you can review and approve changes before they go live. The new `--override-env` flag lets you preview any environment change, including an unapproved draft, to see exactly how it would affect your stack before it becomes the latest version.


## Example scenario

Your team stores production app configuration in ESC and has enabled [Approvals](/en/docs/esc/concepts/approvals/) to keep bad values out of critical infrastructure. But one important question remains: how can reviewers properly validate a configuration change before approving it?

## Introducing: draft references and the --override-env flag

We are introducing a new `--override-env` flag to the Pulumi CLI that works with every Pulumi operation that can consume ESC environments: `preview`, `up`, `refresh`, and `destroy`. This makes it easy to test configuration changes on the fly, giving your team the confidence to validate them as part of the review process.

### Example usages

The basic usage is <code v-pre>--override-env &lt;env&gt;=&lt;replacement&gt;</code>, and you can override multiple environments at once!
In this example, we are running a `pulumi preview` with environments `app/myenv` and `app/myenv2` replaced by their draft versions (denoted by <code v-pre>@draft:&lt;draft-id&gt;</code>).

```
pulumi preview \
  --override-env "app/myenv=app/myenv@draft:123e4567-e89b-12d3-a456-426614174000" \
  --override-env "app/myenv2=app/myenv2@draft:123e4567-e89b-12d3-a456-426614174000"
```

The `--override-env` flag not only works with draft references, but for any environment too! Here is an example of deploying your stack with your AWS test environment:

```
pulumi up --override-env "aws-login/prod=aws-login/testing"
```

Note: `--override-env` can also override environments that are imported (directly or indirectly) from the ESC environment in your stack config. This allows you to override any environment in the import chain for full flexibility.

## Ways to use it

- Validate a draft ESC environment with your stack before approving
- One-off debugging without editing stack config

## Get started

Draft references and `--override-env` are available today in the Pulumi CLI. Upgrade to the [latest release](/en/docs/install/) and try it out! To learn more:

- [Pulumi ESC documentation](/en/docs/esc/)
- [Approvals for ESC](/en/docs/esc/concepts/approvals/)
- [Get started with Pulumi ESC](/en/docs/esc/get-started/)
