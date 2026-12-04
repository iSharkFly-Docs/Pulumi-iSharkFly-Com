---
title: "Audit log events"
description: "The complete catalog of events Pulumi Cloud records in an organization's audit log, grouped by the product area each event belongs to."
---
# Audit log events

Every event Pulumi Cloud can record in an organization's [audit log](/en/docs/administration/concepts/audit-logs/), grouped by the product area it belongs to. To view or export your organization's log, see [Audit logs](/en/docs/administration/concepts/audit-logs/).

Each entry lists:

- **Event** — the name shown in the Pulumi Cloud console and in the `event` field of an exported log.
- **Event ID** — the stable identifier to match on when you process an exported log programmatically.
- **Description** — what the event records, followed where applicable by the permission level the action required, or a note that the event was raised by a failed authentication or authorization check.


This list is generated from the Pulumi Cloud API, so it stays in step with what your organization's log actually records.
