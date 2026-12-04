---
title: "Connect Supabase"
description: "Connect Supabase to Pulumi Agents using a Supabase access token for your account."
---
# Connect Supabase

Connect Supabase so an agent can work with your databases, authentication, and edge functions. You need a Supabase access token.


::: info
Supabase Access Tokens are tied to a single user account. Supabase does not offer service-account credentials for the MCP server. All actions an agent takes through this integration are attributed to the user who created the token, regardless of who creates the task. For shared use, consider creating a dedicated Supabase user (for example, `pulumi-bot`) whose token agents can use.
:::


## Create the credentials

1. On **supabase.com**, open **Account Preferences**, then **Access Tokens**.
1. Select **Generate New Token**, give it a name, and copy the token.

## Connect Supabase

To connect Supabase, you need permission to manage organization integrations (`org_integrations:update`):

1. Open **Agent settings** > **Integrations** > **MCP servers**.
1. Find **Supabase** under **Available** and select **Authorize**.
1. Enter the **Access Token**, then select **Save**.

Before you assign a task to an agent your team created, [select Supabase in the agent's integrations](/en/docs/ai/agents/configure/#select-integrations). Neo tasks have access to Supabase by default; turn it off in the task composer when a task doesn't need it.
