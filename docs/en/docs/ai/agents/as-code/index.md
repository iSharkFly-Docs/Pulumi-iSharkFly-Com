---
title: "Define an agent in code"
description: "Define a Pulumi Cloud agent and a failed stack update trigger in a Pulumi program."
---
# Define an agent in code

Define an agent and its trigger in the same Pulumi program so your team can review changes to both in a pull request. In this example, a failed stack update starts a task for the deployment troubleshooting agent. The agent reads the update and records what failed and what to try next in the task.

<span id="define-the-agent"></span>
<span id="add-a-schedule-or-event"></span>

The program reads three values from the stack's [Pulumi ESC environment](/en/docs/esc/guides/pulumi-iac/). `watchedProject` and `watchedStack` identify the stack to monitor. `agentRoleId` identifies the Pulumi Cloud role that lets the agent read the stack's updates.

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">

```ts
import * as pulumi from "@pulumi/pulumi";
import * as pulumiservice from "@pulumi/pulumiservice";

const config = new pulumi.Config();
const orgName = pulumi.getOrganization();

const agent = new pulumiservice.api.agents.Definition("agent", {
    orgName,
    name: "deployment-troubleshooting",
    displayName: "Deployment Troubleshooting",
    purpose: "Explain why a stack update failed and suggest the next step.",
    customInstructions: [
        "Read the failed update that triggered this task and quote the error that explains the failure.",
        "Identify the affected resource if the update names one.",
        "Suggest a fix, or say what additional information you need to diagnose the failure.",
    ].join(" "),
    roleId: config.require("agentRoleId"),
});

new pulumiservice.api.AgentAutomationV2("failed-update", {
    orgName,
    name: "diagnose-failed-updates",
    kind: "triggered",
    trigger: {
        type: "stack_operation",
        quietPeriodSeconds: 30,
        stacks: [{
            routingProject: config.require("watchedProject"),
            name: config.require("watchedStack"),
        }],
        operations: ["update"],
        results: ["failed"],
    },
    task: {
        agentDefinitionId: agent.definitionID,
        toolExecutionMode: "cloud",
        message: {
            type: "user_message",
            content: "Diagnose the failed stack update.",
        },
    },
});
```

</Choosable>

<Choosable type="language" values="python">

```python
import pulumi
import pulumi_pulumiservice as pulumiservice

config = pulumi.Config()
org_name = pulumi.get_organization()

agent = pulumiservice.api.agents.Definition("agent",
    org_name=org_name,
    name="deployment-troubleshooting",
    display_name="Deployment Troubleshooting",
    purpose="Explain why a stack update failed and suggest the next step.",
    custom_instructions=" ".join([
        "Read the failed update that triggered this task and quote the error that explains the failure.",
        "Identify the affected resource if the update names one.",
        "Suggest a fix, or say what additional information you need to diagnose the failure.",
    ]),
    role_id=config.require("agentRoleId"))

pulumiservice.api.AgentAutomationV2("failed-update",
    org_name=org_name,
    name="diagnose-failed-updates",
    kind="triggered",
    trigger={
        "type": "stack_operation",
        "quietPeriodSeconds": 30,
        "stacks": [{
            "routingProject": config.require("watchedProject"),
            "name": config.require("watchedStack"),
        }],
        "operations": ["update"],
        "results": ["failed"],
    },
    task={
        "agentDefinitionId": agent.definition_id,
        "toolExecutionMode": "cloud",
        "message": {
            "type": "user_message",
            "content": "Diagnose the failed stack update.",
        },
    })
```

</Choosable>

<Choosable type="language" values="go">

```go
package main

import (
	"strings"

	"github.com/pulumi/pulumi-pulumiservice/sdk/go/pulumiservice/api"
	"github.com/pulumi/pulumi-pulumiservice/sdk/go/pulumiservice/api/agents"
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi/config"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		cfg := config.New(ctx, "")
		orgName := pulumi.String(ctx.Organization())

		agent, err := agents.NewDefinition(ctx, "agent", &agents.DefinitionArgs{
			OrgName:     orgName,
			Name:        pulumi.String("deployment-troubleshooting"),
			DisplayName: pulumi.String("Deployment Troubleshooting"),
			Purpose:     pulumi.String("Explain why a stack update failed and suggest the next step."),
			CustomInstructions: pulumi.String(strings.Join([]string{
				"Read the failed update that triggered this task and quote the error that explains the failure.",
				"Identify the affected resource if the update names one.",
				"Suggest a fix, or say what additional information you need to diagnose the failure.",
			}, " ")),
			RoleId: pulumi.String(cfg.Require("agentRoleId")),
		})
		if err != nil {
			return err
		}

		_, err = api.NewAgentAutomationV2(ctx, "failed-update", &api.AgentAutomationV2Args{
			OrgName: orgName,
			Name:    pulumi.String("diagnose-failed-updates"),
			Kind:    pulumi.String("triggered"),
			Trigger: pulumi.Any(map[string]interface{}{
				"type":               "stack_operation",
				"quietPeriodSeconds": 30,
				"stacks": []map[string]string{{
					"routingProject": cfg.Require("watchedProject"),
					"name":           cfg.Require("watchedStack"),
				}},
				"operations": []string{"update"},
				"results":    []string{"failed"},
			}),
			Task: pulumi.Any(map[string]interface{}{
				"agentDefinitionId": agent.DefinitionID,
				"toolExecutionMode": "cloud",
				"message": map[string]string{
					"type":    "user_message",
					"content": "Diagnose the failed stack update.",
				},
			}),
		})
		return err
	})
}
```

</Choosable>

<Choosable type="language" values="csharp">

```csharp
using System.Collections.Generic;
using Pulumi;
using PulumiService = Pulumi.PulumiService;

return await Deployment.RunAsync(() =>
{
    var config = new Config();
    var orgName = Deployment.Instance.OrganizationName;

    var agent = new PulumiService.Api.Agents.Definition("agent", new()
    {
        OrgName = orgName,
        Name = "deployment-troubleshooting",
        DisplayName = "Deployment Troubleshooting",
        Purpose = "Explain why a stack update failed and suggest the next step.",
        CustomInstructions = string.Join(" ", new[]
        {
            "Read the failed update that triggered this task and quote the error that explains the failure.",
            "Identify the affected resource if the update names one.",
            "Suggest a fix, or say what additional information you need to diagnose the failure.",
        }),
        RoleId = config.Require("agentRoleId"),
    });

    new PulumiService.Api.AgentAutomationV2("failed-update", new()
    {
        OrgName = orgName,
        Name = "diagnose-failed-updates",
        Kind = "triggered",
        Trigger = new Dictionary<string, object?>
        {
            ["type"] = "stack_operation",
            ["quietPeriodSeconds"] = 30,
            ["stacks"] = new[]
            {
                new Dictionary<string, object?>
                {
                    ["routingProject"] = config.Require("watchedProject"),
                    ["name"] = config.Require("watchedStack"),
                },
            },
            ["operations"] = new[] { "update" },
            ["results"] = new[] { "failed" },
        },
        Task = new Dictionary<string, object?>
        {
            ["agentDefinitionId"] = agent.DefinitionID,
            ["toolExecutionMode"] = "cloud",
            ["message"] = new Dictionary<string, object?>
            {
                ["type"] = "user_message",
                ["content"] = "Diagnose the failed stack update.",
            },
        },
    });
});
```

</Choosable>

<Choosable type="language" values="java">

```java
package myproject;

import com.pulumi.Context;
import com.pulumi.Pulumi;
import com.pulumi.deployment.Deployment;
import com.pulumi.pulumiservice.api.AgentAutomationV2;
import com.pulumi.pulumiservice.api.AgentAutomationV2Args;
import com.pulumi.pulumiservice.api_agents.Definition;
import com.pulumi.pulumiservice.api_agents.DefinitionArgs;
import java.util.List;
import java.util.Map;

public class App {
    public static void main(String[] args) {
        Pulumi.run(App::stack);
    }

    public static void stack(Context ctx) {
        final var config = ctx.config();
        final var orgName = Deployment.getInstance().getOrganizationName();

        final var agent = new Definition("agent", DefinitionArgs.builder()
            .orgName(orgName)
            .name("deployment-troubleshooting")
            .displayName("Deployment Troubleshooting")
            .purpose("Explain why a stack update failed and suggest the next step.")
            .customInstructions(String.join(" ",
                "Read the failed update that triggered this task and quote the error that explains the failure.",
                "Identify the affected resource if the update names one.",
                "Suggest a fix, or say what additional information you need to diagnose the failure."))
            .roleId(config.require("agentRoleId"))
            .build());

        new AgentAutomationV2("failed-update", AgentAutomationV2Args.builder()
            .orgName(orgName)
            .name("diagnose-failed-updates")
            .kind("triggered")
            .trigger(Map.of(
                "type", "stack_operation",
                "quietPeriodSeconds", 30,
                "stacks", List.of(Map.of(
                    "routingProject", config.require("watchedProject"),
                    "name", config.require("watchedStack"))),
                "operations", List.of("update"),
                "results", List.of("failed")))
            .task(Map.of(
                "agentDefinitionId", agent.definitionID(),
                "toolExecutionMode", "cloud",
                "message", Map.of(
                    "type", "user_message",
                    "content", "Diagnose the failed stack update.")))
            .build());
    }
}
```

</Choosable>

<Choosable type="language" values="yaml">

```yaml
name: agents-as-code-yaml
runtime: yaml
description: Define a Pulumi Cloud agent and a failed stack update trigger.
config:
  agentRoleId:
    type: string
  watchedProject:
    type: string
  watchedStack:
    type: string
resources:
  agent:
    type: pulumiservice:api/agents:Definition
    properties:
      orgName: ${pulumi.organization}
      name: deployment-troubleshooting
      displayName: Deployment Troubleshooting
      purpose: Explain why a stack update failed and suggest the next step.
      customInstructions: >-
        Read the failed update that triggered this task and quote the error that explains the failure.
        Identify the affected resource if the update names one.
        Suggest a fix, or say what additional information you need to diagnose the failure.
      roleId: ${agentRoleId}
  failed-update:
    type: pulumiservice:api:AgentAutomationV2
    properties:
      orgName: ${pulumi.organization}
      name: diagnose-failed-updates
      kind: triggered
      trigger:
        type: stack_operation
        quietPeriodSeconds: 30
        stacks:
          - routingProject: ${watchedProject}
            name: ${watchedStack}
        operations:
          - update
        results:
          - failed
      task:
        agentDefinitionId: ${agent.definitionID}
        toolExecutionMode: cloud
        message:
          type: user_message
          content: Diagnose the failed stack update.
```

</Choosable>

<Choosable type="language" values="hcl">

```hcl
terraform {
  required_providers {
    pulumiservice = {
      source  = "pulumi/pulumi/pulumiservice"
      version = "1.10.1"
    }
  }
}

variable "agentRoleId" {
  type = string
}

variable "watchedProject" {
  type = string
}

variable "watchedStack" {
  type = string
}

resource "pulumiservice_api_agents_definition" "agent" {
  org_name     = pulumi.organization
  name         = "deployment-troubleshooting"
  display_name = "Deployment Troubleshooting"
  purpose      = "Explain why a stack update failed and suggest the next step."
  custom_instructions = join(" ", [
    "Read the failed update that triggered this task and quote the error that explains the failure.",
    "Identify the affected resource if the update names one.",
    "Suggest a fix, or say what additional information you need to diagnose the failure.",
  ])
  role_id = var.agentRoleId
}

resource "pulumiservice_api_agent_automation_v2" "failed-update" {
  org_name = pulumi.organization
  name     = "diagnose-failed-updates"
  kind     = "triggered"
  trigger = {
    "type"               = "stack_operation"
    "quietPeriodSeconds" = 30
    "stacks" = [{
      "routingProject" = var.watchedProject
      "name"           = var.watchedStack
    }]
    "operations" = ["update"]
    "results"    = ["failed"]
  }
  task = {
    "agentDefinitionId" = pulumiservice_api_agents_definition.agent.definition_id
    "toolExecutionMode" = "cloud"
    "message" = {
      "type"    = "user_message"
      "content" = "Diagnose the failed stack update."
    }
  }
}
```

</Choosable>

<span id="deploy-and-update-the-agent"></span>

Run `pulumi up` to create both resources. After the next failed update, open **diagnose-failed-updates** under **Agents** > **Automations** in Pulumi Cloud. Select the task under **All runs** to read the diagnosis.
