---
title: "Guides"
description: "Task-oriented guides for administering Pulumi Cloud — SAML SSO, SCIM, OIDC issuers, audit log export, customer-managed keys, and least privilege."
---
# Guides

Procedures for setting up and running a Pulumi Cloud organization. Each guide is self-contained, so start with whichever matches what you are trying to do. For the model these guides configure, see [Concepts](/en/docs/administration/concepts/).

## Identity and single sign-on

- [SAML SSO](/en/docs/administration/guides/saml/) — connect Pulumi Cloud to Microsoft Entra ID, Okta, Google Workspace, Auth0, JumpCloud, or OneLogin.
- [SCIM](/en/docs/administration/guides/scim/) — automate user and team provisioning from your identity provider.
- [OIDC issuers](/en/docs/administration/guides/oidc-issuers/) — let GitHub, GitLab, or a Kubernetes cluster exchange its own OIDC tokens for Pulumi Cloud credentials.

## Security and compliance

- [Audit logs](/en/docs/administration/guides/audit-logs/) — download your organization's audit log on demand, or stream it to AWS S3 or Microsoft Sentinel.
- [Customer managed keys](/en/docs/administration/guides/customer-managed-keys/) — bring your own encryption key from an external key management system.
- [Least privilege](/en/docs/administration/guides/least-privilege/) — apply least-privilege access across IaC, ESC, and CI/CD.

## Compute

- [Customer-managed runners](/en/docs/administration/guides/customer-managed-runners/) — set up, scale, and assign runner pools that run deployments, Discovery scans, and audit policy evaluations in your own infrastructure.
