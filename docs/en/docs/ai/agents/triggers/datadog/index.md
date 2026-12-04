---
title: "Datadog webhook"
description: "Start Pulumi Agents tasks from Datadog monitor notifications with a webhook, custom payload, and the required Pulumi header."
---
# Datadog webhook

After [creating a webhook automation](/en/docs/ai/agents/triggers/#connect-an-external-webhook) with the **Datadog** preset, keep the Pulumi setup panel open.

## Configure Datadog

1. In Datadog, open **Integrations** and select **Webhooks**. On the **Configuration** tab, select **New** under **Webhooks** and enter a name.
1. Paste the Pulumi webhook URL into **URL**.
1. Replace **Payload** with the template below, also available through **Copy payload** in the Pulumi setup panel. It extends Datadog's default payload with monitor fields that identify the alert.

    ```json
    {
        "body": "$EVENT_MSG",
        "last_updated": "$LAST_UPDATED",
        "event_type": "$EVENT_TYPE",
        "title": "$EVENT_TITLE",
        "date": "$DATE",
        "org": {"id": "$ORG_ID", "name": "$ORG_NAME"},
        "id": "$ID",
        "alert_id": "$ALERT_ID",
        "alert_transition": "$ALERT_TRANSITION",
        "alert_priority": "$ALERT_PRIORITY",
        "alert_query": "$ALERT_QUERY",
        "alert_scope": "$ALERT_SCOPE",
        "hostname": "$HOSTNAME",
        "tags": "$TAGS",
        "link": "$LINK"
    }
    ```

1. Under **Custom Headers**, paste the JSON from the setup panel: `{"X-Pulumi-Trigger-Secret":""}`. Replace `` with the displayed Pulumi secret.
1. Select **Save** in Datadog.
1. Add <code v-pre>@webhook-&lt;name&gt;</code> to the notification message of each monitor that should invoke the agent, replacing <code v-pre>&lt;name&gt;</code> with the webhook's name.
1. Return to Pulumi and select **Done**.

## Test the connection

Test a Datadog monitor whose notification message includes <code v-pre>@webhook-&lt;name&gt;</code>, replacing <code v-pre>&lt;name&gt;</code> with the webhook's name.

Follow [Test a webhook](/en/docs/ai/agents/triggers/#test-a-webhook) to check delivery and task results. Test deliveries can run the agent.
