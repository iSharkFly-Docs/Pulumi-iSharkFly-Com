---
title: "Rotators"
description: "Pulumi ESC rotators replace credentials for AWS IAM, Azure apps, MySQL, PostgreSQL, Snowflake, and custom services on a schedule or on demand."
---
# Rotators

Reference catalog of the credential rotators shipped with Pulumi ESC. For an introduction to how rotators work — the rotation lifecycle, scheduling, permissions, and best practices — see [Rotators](/en/docs/esc/concepts/rotators/). For deploying rotation connectors so a rotator can reach a target inside a private network, see [Rotation connectors](/en/docs/esc/operations/rotation/).

| Rotator | Required connector | Description |
|---|---|---|
| [aws-iam](/en/docs/esc/providers/rotators/aws-iam/) | None | Rotate access credentials for an AWS IAM user. |
| [azure-app-secret](/en/docs/esc/providers/rotators/azure-app-secret/) | None | Rotate client secrets for an Azure app registration. |
| [mysql](/en/docs/esc/providers/rotators/mysql/) | `aws-lambda` (private networks only) | Rotate user credentials for a MySQL database. |
| [password](/en/docs/esc/providers/rotators/password/) | None | Rotate any user-defined key using password generation rules. |
| [passphrase](/en/docs/esc/providers/rotators/passphrase/) | None | Rotate any user-defined key using memorable passphrase generation rules. |
| [postgres](/en/docs/esc/providers/rotators/postgres/) | `aws-lambda` (private networks only) | Rotate user credentials for a PostgreSQL database. |
| [snowflake-user](/en/docs/esc/providers/rotators/snowflake-user/) | None | Rotate RSA keypairs for a Snowflake user. |
| [external](/en/docs/esc/providers/rotators/external/) | None | Rotate credentials using a custom service adapter. |
