---
title: "Use your coding agent"
description: "Use Pulumi skills, the MCP server, and the CLI with Claude Code, Codex, Cursor, and other coding agents."
---
# Use your coding agent with Pulumi

Use Pulumi from Claude Code, Codex, Cursor, or another coding agent in your repository.

## Set up Pulumi with your agent {#onboarding-prompt}

Paste this prompt into your coding agent. The agent [installs the Pulumi CLI](/en/docs/install/) and skills, asks what you want to build, and builds your first Pulumi project in your own cloud.

```text
Fetch https://www.pulumi.com/onboard.md and follow its instructions to get me started with Pulumi.
```

## Install Pulumi skills {#pulumi-agent-skills}

Skills give your coding agent instructions for work such as writing components, managing secrets, and migrating Terraform projects. [Install the skills for your coding agent](/en/docs/ai/concepts/agent-skills/), then ask it to use the relevant skill on your project.

## Run Pulumi commands {#pulumi-cli}

Your coding agent needs the CLI to run a preview or another Pulumi command. See [CLI for agents](/en/docs/ai/concepts/cli-for-agents/) for installation options and commands to preview changes to your stack.

## Look up cloud resources and schemas {#pulumi-mcp-server}

[Connect the MCP server](/en/docs/ai/guides/set-up-mcp-server/) when your coding agent needs to query stacks and resources in Pulumi Cloud or look up resource schemas in the Pulumi Registry. The setup guide includes configuration for each supported client.

The server also exposes a tool that can start tasks and send approvals. Review [tool access and costs](/en/docs/ai/guides/set-up-mcp-server/#costs-and-edition-requirements) when choosing which tools to enable.
