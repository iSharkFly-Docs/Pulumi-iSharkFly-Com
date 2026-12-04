---
title: "Integrations"
description: "First-party Pulumi ESC integrations — Pulumi Service Provider, Automation API, VS Code extension, External Secrets Operator, and Secrets Store CSI Driver."
---
# Integrations

Integrations with a dedicated ESC component — a Pulumi-built provider, extension, operator, or driver — that consumes environments. For "use ESC with X" walkthroughs of tools without a dedicated integration component (Docker, direnv, GitHub Actions, Cloudflare, Kubernetes cluster access, Pulumi IaC), see [Guides](/en/docs/esc/guides/) instead.

For built-in plugins that run *inside* an environment definition with `fn::open::*` or `fn::rotate::*`, see [Providers](/en/docs/esc/providers/).

## Programmatic access from Pulumi

- [Pulumi Service Provider](/en/docs/esc/integrations/pulumi-service-provider/) — define environments, permissions, and version tags from a Pulumi program.
- [Automation API](/en/docs/esc/integrations/automation-api/) — drive ESC operations alongside Pulumi IaC deployments.

## Editor

- [VS Code](/en/docs/integrations/vs-code/) — browse and edit environments from inside the editor.

## Kubernetes

- [External Secrets Operator (ESO)](/en/docs/esc/integrations/kubernetes/external-secrets-operator/) — project ESC values into Kubernetes `Secret` objects via ESO.
- [Secrets Store CSI Driver](/en/docs/esc/integrations/kubernetes/secret-store-csi-driver/) — mount ESC values directly into pods.
