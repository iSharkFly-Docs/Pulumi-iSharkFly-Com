---
title: "Use Anthropic with Pulumi Agents"
description: "Connect your Anthropic workspace to run Pulumi Agents on Claude models and bill model requests to your Anthropic account."
---
# Use Anthropic with Pulumi Agents

Connect your Anthropic workspace to run Pulumi Agents on Claude and have Anthropic bill the workspace for usage. Create an [Anthropic API key](https://platform.claude.com/docs/en/get-api-key) in the workspace you want Pulumi to use. The workspace needs access to the same Claude models as Pulumi's built-in provider.

If you access Claude through [Amazon Bedrock](/en/docs/ai/agents/model-providers/amazon-bedrock/) or [Azure Foundry](/en/docs/ai/agents/model-providers/azure-foundry/), follow the guide for that account.

## Connect Anthropic


Enter your workspace's **API key**. Pulumi supplies the base URL, the `x-api-key` header name, and the model mapping.

## Test and use the provider
