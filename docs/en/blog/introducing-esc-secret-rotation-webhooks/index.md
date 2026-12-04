---
title: "Introducing ESC Secret Rotation Webhooks"
description: "Pulumi ESC secret rotation webhooks notify your team the moment a rotation happens. Refresh dependent services immediately!"
date: 2026-06-26
authors: ["sean-yeh"]
tags: ["esc", "rotation", "secrets"]
---
# Introducing ESC Secret Rotation Webhooks

<p class="blog-meta">2026-06-26 · sean-yeh</p>

[Pulumi ESC](/en/docs/esc/) centralizes your secrets and configuration, and it can [automatically rotate secrets](/en/docs/esc/concepts/rotators/) on a schedule so credentials never go stale. But a rotation is only useful if the systems that depend on it know it happened. ESC secret rotation webhooks close that gap by notifying you the moment a secret rotates.


## Introducing secret rotation webhooks

With [ESC webhooks](/en/docs/esc/concepts/webhooks/), you can react to rotations automatically. When ESC rotates an environment's secrets, a webhook can be configured to trigger on either success or failure. Use it to notify your team in Slack, refresh services that hold the old credential, or catch a failed rotation before it causes an outage.

## How to configure

### Pulumi Cloud Console

Using the Pulumi Cloud Console, you can now configure webhooks for "Environment rotation succeeded" and "Environment rotation failed" in your ESC Environment's Settings page (under **Settings** -> **Notifications**).

![ESC webhook trigger settings with "Environment rotation succeeded" and "Environment rotation failed" selected](/en/blog/introducing-esc-secret-rotation-webhooks/rotation-webhook-triggers.png)

### Pulumi Service Provider

You can use the Pulumi Service Provider in your Pulumi program to configure webhooks. Here is an example in TypeScript:

```typescript
const environmentWebhook = new service.Webhook("env-webhook", {
  active: true,
  displayName: "env-webhook",
  organizationName: "my-org",
  projectName: environment.project,
  environmentName: environment.name,
  payloadUrl: "https://example.com",
  filters: [WebhookFilters.EnvironmentRotationSucceeded, WebhookFilters.EnvironmentRotationFailed],
})
```

### Pulumi CLI

You can also use the Pulumi CLI to configure the webhook:

```
pulumi env webhook new my-org/project/env env-webhook \
  --url https://example.com \
  --event environment_rotation_succeeded \
  --event environment_rotation_failed
```

## Get started

Secret rotation webhooks are available now for all Pulumi ESC environments. See the [webhooks documentation](/en/docs/esc/concepts/webhooks/) to get started, and share your feedback on our [GitHub repository](https://github.com/pulumi/esc).
