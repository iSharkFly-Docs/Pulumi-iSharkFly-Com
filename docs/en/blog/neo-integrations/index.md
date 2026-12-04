---
title: "Neo Integrations: MCP Servers and Cloud CLIs"
description: "Connect Pulumi Neo to services like Datadog, Linear, and PagerDuty through MCP, and to AWS, Google Cloud, Azure, and Kubernetes through Pulumi ESC."
date: 2026-05-20
authors: ["neo-team"]
tags: ["ai", "ai-agents", "features", "pulumi-neo", "esc"]
---
# Neo Integrations: MCP Servers and Cloud CLIs

<p class="blog-meta">2026-05-20 · neo-team</p>

[Pulumi Neo](https://www.pulumi.com/product/neo/) already understands your infrastructure: your code, your stacks, your state. Today we're launching new capabilities that extend Neo's reach in two directions: into the third-party systems your team uses to plan and observe, and out to the cloud CLIs that actually drive your infrastructure.

The first half is MCP integrations: connections to [Atlassian](/en/docs/ai/integrations/external-mcp-servers/#atlassian-jira-and-confluence), [Datadog](/en/docs/ai/integrations/external-mcp-servers/#datadog), [Honeycomb](/en/docs/ai/integrations/external-mcp-servers/#honeycomb), [Linear](/en/docs/ai/integrations/external-mcp-servers/#linear), [PagerDuty](/en/docs/ai/integrations/external-mcp-servers/#pagerduty), and [Supabase](/en/docs/ai/integrations/external-mcp-servers/#supabase) that show up as tools Neo can call during a [task](/en/docs/ai/agents/tasks/). The second half is CLI integrations: scopable access to [`aws`](/docs/ai/integrations/cli-integrations/#supported-clis), [`gcloud`](/docs/ai/integrations/cli-integrations/#supported-clis), [`az`](/docs/ai/integrations/cli-integrations/#supported-clis), and [`kubectl`](/docs/ai/integrations/cli-integrations/#supported-clis). Both are configured once at the org level and available to every Neo task in the organization.


## Integrations in action

A PagerDuty alert just fired: RDS storage on `payments-prod` is at 90% and climbing. You want to know how fast, and whether you can buy yourself any runway before it fills.

> **You:** Neo, RDS storage on `payments-prod` just paged at 90%. How fast is it growing, and what do we have configured?

Neo pulls the active incident from PagerDuty, decides on its own to check Datadog for the storage-utilization curve over the last 30 days, and runs `aws rds describe-db-instances --db-instance-identifier payments-prod` through your `production-aws` CLI integration (the name your org gave its production AWS credentials). The database has been growing about 5 GB a day. The instance has `AllocatedStorage` at 200 GB and `MaxAllocatedStorage` also at 200, so storage autoscaling is effectively disabled. At current growth, the disk fills in three days.

> **You:** Bump max allocated storage to 500. Open a PR.

Neo edits the `payments` stack's Pulumi program to raise `maxAllocatedStorage` from 200 to 500 on the RDS instance, runs `pulumi preview` to confirm the change is scoped to that one resource, and opens a pull request with the diff, the preview output, and links to the PagerDuty incident and the Datadog graph. You review the PR and merge it. Pulumi applies the change, and Neo posts the resolution back to PagerDuty.

With three integrations and one conversation, the change is reviewed, shipped, and the alert resolved a few minutes later.

## MCP integrations: context from your existing tools

The launch catalog covers six services that show up most often in infrastructure investigations: [Atlassian](/en/docs/ai/integrations/external-mcp-servers/#atlassian-jira-and-confluence) for Jira issues and Confluence runbooks, [Datadog](/en/docs/ai/integrations/external-mcp-servers/#datadog) for metrics and logs, [Honeycomb](/en/docs/ai/integrations/external-mcp-servers/#honeycomb) for traces, [Linear](/en/docs/ai/integrations/external-mcp-servers/#linear) for issue tracking, [PagerDuty](/en/docs/ai/integrations/external-mcp-servers/#pagerduty) for incidents and on-call schedules, and [Supabase](/en/docs/ai/integrations/external-mcp-servers/#supabase) for managed database changes. Each connects Neo to a remote MCP server hosted by the provider, so the agent has access to the full set of tools the vendor chooses to expose.

Integrations can be enabled by organization administrators on the Neo Settings page. Once configured, they're available to every Neo task in your organization.

![Neo Settings showing the six available MCP integrations: Atlassian, Datadog, Honeycomb, Linear, PagerDuty, and Supabase](/en/blog/neo-integrations/mcp-integrations.png)

## CLI integrations: live cloud insights

CLI integrations cover what MCP doesn't reach: live cloud insights. With AWS, GCP, Azure, or Kubernetes connected, Neo can check live database utilization, look up the current state of a running service, verify a service quota before scaling, or reach into resources that aren't managed by any Pulumi stack.

An admin enables a CLI integration the same way as an MCP one, from your org's Neo settings. Each integration gets a name your team chooses, like `production-aws` or `staging-gcloud`, and tasks reference that name to tell Neo which environment to reach into. You can connect multiple instances of the same CLI (for example, `production-aws` and `staging-aws`) so Neo can investigate staging without touching production. Credentials are backed by [Pulumi ESC](/en/docs/esc/) environments your org owns; the [CLI integrations docs](/en/docs/ai/integrations/cli-integrations/) walk through setup.

![Neo Settings CLI tools tab with two connected AWS and Kubernetes integrations and four available CLI types: AWS, Google Cloud, Azure, and Kubernetes](/en/blog/neo-integrations/cli-integrations.png)

## Per-task control and failure handling

Both surfaces default to org-wide availability, with per-task overrides. Before starting a task, you can toggle individual MCP integrations off. The toggles only affect that task; the org-level configuration is unchanged.

![Neo task composer showing the Integrations menu with toggles for the Linear MCP server and two connected CLI integrations](/en/blog/neo-integrations/per-task-toggles.png)

Failures behave the same way for both. If an integration can't be reached, Neo logs a warning, skips it, and continues with the rest. A single broken integration doesn't stop a task. CLI integration connect and disconnect events go to your organization's audit log, and Neo's individual CLI calls appear in the task transcript alongside its other tool calls.

## Try it out

Both MCP and CLI integrations are available now for Neo-enabled organizations. Open your org's Neo settings, connect the MCP server or CLI of your choice, and let Neo do the next investigation against the tools you already use. The [MCP integrations docs](/en/docs/ai/integrations/external-mcp-servers/) and [CLI integrations docs](/en/docs/ai/integrations/cli-integrations/) walk through credential setup for each one, and the [Neo integrations hub](/en/docs/ai/agents/integrations/) ties it all together.

Today's launch is part of a [bigger story](https://www.pulumi.com/releases/agentic-infrastructure-era/). Read our launch-day piece on [the agentic infrastructure era](/en/blog/the-agentic-infrastructure-era/) for the broader vision, and the [Neo CLI launch post](/en/blog/pulumi-neo-cli/) for Neo's new home in the terminal.

As always, we'd love to hear what you think — and if you have any suggestions for integrations that'd make Neo even better, file an issue in [pulumi-cloud-requests](https://github.com/pulumi/pulumi-cloud-requests/issues/new/choose).
