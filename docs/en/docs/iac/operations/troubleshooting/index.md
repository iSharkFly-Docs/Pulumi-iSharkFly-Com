---
title: "Troubleshooting"
description: "Comprehensive troubleshooting guides for common issues with Pulumi infrastructure, deployments, and configuration."
---
# Troubleshooting Guide



## Common issues

- [Update Conflicts](/en/docs/iac/operations/troubleshooting/update-conflicts/) — Resolve "409 conflict: Another update is currently in progress" errors.
- [Server Errors](/en/docs/iac/operations/troubleshooting/server-errors/) — Handle 500 internal server errors from Pulumi Cloud.
- [Post-step Errors](/en/docs/iac/operations/troubleshooting/post-step-errors/) — Troubleshoot post-step event failures and engine bugs.
- [Connection Issues](/en/docs/iac/operations/troubleshooting/connection-issues/) — Fix network connectivity and proxy problems.
- [DIY Backend Access Errors](/en/docs/iac/operations/stack-management/using-a-diy-backend/#error-reading-pulumimetayaml) — Resolve `read ".pulumi/meta.yaml"` errors when the CLI can't access a self-managed state backend.
- [Destroy Failures](/en/docs/iac/operations/troubleshooting/destroy-failures/) — Handle scenarios when `pulumi destroy` fails.
- [Interrupted Updates](/en/docs/iac/operations/troubleshooting/interrupted-updates/) — Recover from interrupted deployments.
- [macOS Architecture Mismatch](/en/docs/iac/operations/troubleshooting/architecture-mismatch/) — Fix crashes or hangs on Apple Silicon caused by x86_64 binaries running under Rosetta 2.
- [Output Value Errors](/en/docs/iac/operations/troubleshooting/output-values/) — Diagnose errors from stringifying, branching on, or reading an output value like a plain value.

## Related

- [CI/CD Troubleshooting](/en/docs/iac/operations/continuous-delivery/troubleshooting/) — Resolve continuous integration and deployment pipeline issues.
- [Editing State Files](/en/docs/iac/operations/stack-management/editing-state-files/) — Safe techniques for modifying Pulumi state files when necessary.
- [Restoring Deleted Stacks](/en/docs/iac/operations/stack-management/restoring-deleted-stacks/) — Recover a recently deleted stack from the Pulumi Cloud console, including after an accidental `pulumi stack rm --force`.
- [Targeted Updates](/en/docs/iac/operations/stack-management/targeted-updates/) — Limit operations to specific resources with `--target` and `--exclude` when a stuck or misbehaving resource is blocking a wider update.
- [Logging](/en/docs/iac/operations/debugging/logging/) — Automatic logging, CLI verbose logging, and program logging for debugging and diagnostics.
- [Using Dev Builds](/en/docs/iac/operations/debugging/using-dev-builds/) — Install pre-release builds to access bug fixes that haven't shipped in a stable release yet.

## Need more help?


## Have questions?

For questions or feedback, reach out on community Slack, GitHub, or contact support.
