---
title: "Operations"
description: "Run Pulumi ESC day-to-day — review environment changes, rotate credentials, deploy rotation connectors, and inject environment values into commands and CI jobs."
---
# Operations

Operational guides for running Pulumi ESC day-to-day: reviewing changes to existing environments, rotating credentials, deploying rotation connectors into private networks, and injecting environment values into commands and CI pipelines.

If you are looking for *what* ESC is rather than *how to run it*, start with [Concepts](/en/docs/esc/concepts/). For reference on the YAML syntax that defines an environment, see [Environments](/en/docs/esc/concepts/environments/).

## Working with environments

- [Approvals](/en/docs/esc/concepts/approvals/) — require explicit review and sign-off before applying changes to environments.

To add, read, and organize the secrets inside an environment, see [Environments](/en/docs/esc/concepts/environments/) and [`fn::secret`](/docs/esc/concepts/builtin-functions/fn-secret/).

## Rotation

- [Rotating secrets](/en/docs/esc/operations/rotation/) — best practices for rotation, and deploying connectors so rotators can reach databases and services in private networks.

## CI/CD

For continuous integration, the [GitHub Actions integration](/en/docs/esc/guides/integrate-with/github-actions/) wires ESC short-lived credentials into your workflows. See also the [`gh-login` provider](/docs/esc/providers/login/gh-login/) for ESC-issued GitHub App credentials.
