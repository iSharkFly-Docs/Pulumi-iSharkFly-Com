---
title: "Integrations"
description: "Connect Pulumi Agents to repositories, cloud providers, monitoring tools, and issue trackers."
---
# Integrations

Connect the tools an agent needs to do its work, such as a repository for code changes or Datadog for an investigation. See [Permissions](/en/docs/ai/agents/permissions/#scope-credentials-for-connected-tools) to choose the access to grant.

Connections belong to your organization and can be used by more than one agent. Give each agent access to the connections it needs.

## Connect your tools

### Repositories


### Cloud accounts and Kubernetes


For AWS, Google Cloud, Azure, and Kubernetes, store the credential settings in [Pulumi ESC](/en/docs/esc/), then [connect the environment to a CLI tool](/en/docs/ai/integrations/cli-integrations/#setting-up-a-cli-integration).

### Monitoring and issue tracking


## Give an agent access

After connecting a tool, [select it for the agent](/en/docs/ai/agents/configure/#select-integrations). Cloud CLI connections instead require [permission to open their ESC environments](/en/docs/ai/agents/permissions/#scope-pulumi-cloud-access). For Neo, see [CLI connection selection](/en/docs/ai/integrations/cli-integrations/#per-task-selection).

The connected credentials determine what the agent can do in that system. Selecting an integration does not narrow those credentials; [configure their permissions](/en/docs/ai/agents/permissions/#scope-credentials-for-connected-tools) for the agent's work.
