---
title: "Concepts"
description: "The Pulumi Cloud organization and access model: organizations, SAML SSO, SCIM, accounts, access tokens, RBAC, audit logs, and customer-managed keys."
---
# Concepts

How Pulumi Cloud models your organization and who can do what inside it. Read these to understand the system; see [Guides](/en/docs/administration/guides/) for the procedures that configure it.

## Organization and identity

- [Organizations](/en/docs/administration/concepts/organizations/) — the top-level container that owns your stacks, environments, and settings.
- [Identity providers and SSO](/en/docs/administration/concepts/identity-providers/) — SAML 2.0 single sign-on, GitHub, GitLab, or Bitbucket: the provider that governs who can be a member of your organization.
- [SCIM provisioning](/en/docs/administration/concepts/scim/) — how a SAML-backed organization synchronizes users and teams from its identity provider, and the behavior to plan for.
- [Accounts](/en/docs/administration/concepts/accounts/) — individual user accounts, profiles, and identity providers.
- [Organization-managed users](/en/docs/administration/concepts/org-managed-users/) — accounts an organization creates and controls through SAML or SCIM, and the restrictions that come with them.
- [Agent accounts](/en/docs/administration/concepts/agent-accounts/) — accounts for AI agents and automation acting on your organization's behalf.
- [Billing managers](/en/docs/administration/concepts/billing-managers/) — the role that delegates billing access without granting admin rights.
- [Access tokens](/en/docs/administration/concepts/access-tokens/) — personal, team, and organization tokens for authenticating the CLI, CI/CD, and the REST API.
- [OIDC issuers](/en/docs/administration/concepts/oidc-issuers/) — trust relationships that let CI/CD systems and Kubernetes workloads exchange their own OIDC tokens for short-lived Pulumi access tokens.

## Access control

- [Role-based access control (RBAC)](/en/docs/administration/concepts/rbac/) — entities, scopes, permission sets, roles, and teams, and how permissions accumulate across them.

## Security and compliance

- [Audit logs](/en/docs/administration/concepts/audit-logs/) — the record of user and system activity in your organization.
- [Customer managed keys](/en/docs/administration/concepts/customer-managed-keys/) — using your own encryption keys to protect data at rest, currently for Pulumi ESC with AWS KMS.

## Compute

- [Customer-managed runners](/en/docs/administration/concepts/customer-managed-runners/) — runners you host in your own infrastructure for deployments, Discovery scans, and audit policy evaluations.
