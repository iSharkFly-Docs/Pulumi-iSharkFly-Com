---
title: "Administration"
description: "Administer Pulumi ESC alongside the rest of your Pulumi Cloud organization, with audit logs, deletion protection, and customer managed keys."
---
# Administration

Pulumi ESC is built on [Pulumi Cloud](/en/docs/administration/) and is administered through the same organization as the rest of Pulumi. Organizations, teams and role-based access control, access tokens, SAML SSO, SCIM, OIDC issuers, and self-hosting are all documented under [Administration](/en/docs/administration/) and apply to environments exactly as they do to stacks; the permissions that govern environment access are catalogued in [Environment scopes](/en/docs/administration/reference/rbac-scopes/environments/). Self-hosted Pulumi Cloud deployments include ESC.

The pages below cover what is specific to ESC:

- [Audit logs](/en/docs/esc/administration/audit-logs/): How environment activity is recorded in your organization's audit log.
- [Deletion protection](/en/docs/esc/administration/deletion-protection/): Prevent accidental deletion of environments holding critical configuration.
- [Customer managed keys](/en/docs/esc/concepts/customer-managed-keys/): Bring your own encryption keys to protect the secrets ESC stores.
