---
title: "Concepts"
description: "Learn how Pulumi's SDK, CLI, deployment engine, providers, and Pulumi Cloud work together to provision and manage cloud infrastructure as code."
---
# Concepts

Pulumi is a modern [infrastructure as code](https://www.pulumi.com/topics/infrastructure-as-code/) platform. It uses existing programming languages---TypeScript, JavaScript, Python, Go, .NET, Java, and markup languages like YAML---and their native ecosystems to interact with cloud resources. A [downloadable CLI](/en/docs/install/), runtime, libraries, and a hosted service work together to deliver a robust platform for provisioning, updating, and managing cloud infrastructure.


::: info
If this is your first time using Pulumi, you likely want to begin with [the get-started guide](https://www.pulumi.com/up/). It will walk you through an AWS, Azure, Google Cloud, or Kubernetes deployment from start to finish.
:::


Pulumi is free and [open source](https://github.com/pulumi/pulumi). It optionally pairs with [Pulumi Cloud](/en/docs/iac/concepts/pulumi-cloud/), a managed backend that stores your state and adds access control, reusable configuration and secrets, policy enforcement, and drift detection for teams.

## Supported languages and SDKs

As a multi-language infrastructure as code tool, Pulumi supports many of today's most common general-purpose programming and markup languages. Every Pulumi-supported language is equally capable of provisioning and managing infrastructure across all major clouds, though some languages may provide functionality that's not yet available in others. The following languages and runtimes are currently supported:

- [TypeScript & JavaScript (Node.js)](/en/docs/iac/languages-sdks/javascript/)
- [Python](/en/docs/iac/languages-sdks/python/)
- [Go](/en/docs/iac/languages-sdks/go/)
- [C#, VB, F# (.NET)](/en/docs/iac/languages-sdks/dotnet/)
- [Java](/en/docs/iac/languages-sdks/java/)
- [Pulumi YAML](/en/docs/iac/languages-sdks/yaml/)
- [HCL](/en/docs/iac/languages-sdks/hcl/)


::: info
If you don't see your favorite language listed, it may be on its way soon. [Pulumi is open source](https://github.com/pulumi/pulumi), and it is possible to add your own language. For additional language questions, visit [Pulumi's languages and SDK docs](/en/docs/iac/languages-sdks/).
:::


## How does Pulumi work?

You write a Pulumi program against a language SDK and run it with the Pulumi CLI, which drives a deployment engine. Three components do the work:

- **Software development kit (SDK)**: The Pulumi SDK provides bindings for each resource type that a [resource provider](/en/docs/iac/concepts/providers/) can manage (a provider handles communication with a cloud service to create, read, update, and delete resources), along with the libraries you use to define and manage cloud resources on any cloud and with any provider.

- **Command-line interface (CLI)**: You control Pulumi primarily through the [CLI](/en/docs/iac/cli/). It works with [Pulumi Cloud](/en/docs/iac/concepts/pulumi-cloud/) to deploy changes to your cloud apps and infrastructure, and it records who on your team updated what, and when. The CLI is designed both for a fast inner development loop and for continuous integration and delivery.

- **Deployment engine**: The deployment engine computes the set of operations needed to drive the current state of your infrastructure into the desired state expressed by your program.

For a step-by-step account of how these pieces interact at runtime — including the language host and resource providers — see [How Pulumi IaC works](/en/docs/iac/guides/basics/how-pulumi-works/).

The following diagram shows how the building blocks you write relate to each other: a project holding a program, the resources that program declares, and the stacks it deploys into.

![Diagram of the Pulumi programming model: a project contains a program that declares three resources chained by inputs and outputs, deployed into dev, qa, and prod stacks.](/en/static/images/docs/pulumi-programming-model-diagram.svg)

Pulumi *programs*, written in general-purpose [programming languages](/en/docs/iac/languages-sdks/), describe how your cloud infrastructure should be composed. To declare new infrastructure in your program, you allocate *resource* objects whose properties correspond to the desired state of your infrastructure. These properties are also used between resources to handle any necessary dependencies and can be exported as outputs, if needed.

Programs live in a *project*, which is a directory that contains source code for the program and metadata on how to run the program. After writing your program, you run the [Pulumi CLI](/en/docs/iac/cli/) command `pulumi up` from within your project directory. This command creates or updates resources in a *stack*, an isolated and independently configurable instance of your program. Stacks are similar to different deployment environments that you use when testing and rolling out application updates. For instance, you can have distinct development, staging, and production stacks that you create and test against.

### Example

To illustrate these concepts, the following program shows how to create an AWS EC2 security group named `web-sg` with a single ingress rule and a `t2.micro`-sized EC2 instance using that security group.

To use the security group, the EC2 resource requires the security group's ID. Pulumi enables this through the output property `id` on the security group resource. Pulumi tracks the dependencies between resources and uses them to maximize parallelism while preserving correct ordering when a stack is deployed.

Finally, the server's resulting IP address and DNS name are exported as stack outputs so that their values can be accessed through either a CLI command or by another stack.

<Chooser type="language" options="typescript,python,go,csharp,java,yaml" />

<Choosable type="language" values="typescript">

```ts
import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";

const group = new aws.ec2.SecurityGroup("web-sg", {
    description: "Enable HTTP access",
    ingress: [
        {
            protocol: "tcp",
            fromPort: 80,
            toPort: 80,
            cidrBlocks: ["0.0.0.0/0"],
        },
    ],
});

const server = new aws.ec2.Instance("web-server", {
    ami: "ami-0319ef1a70c93d5c8",
    instanceType: "t2.micro",
    vpcSecurityGroupIds: [group.id],
});

export const publicIp = server.publicIp;
export const publicDns = server.publicDns;
```

</Choosable>

<Choosable type="language" values="python">

```python
import pulumi
import pulumi_aws as aws

group = aws.ec2.SecurityGroup(
    "web-sg",
    description="Enable HTTP access",
    ingress=[
        {
            "protocol": "tcp",
            "from_port": 80,
            "to_port": 80,
            "cidr_blocks": ["0.0.0.0/0"],
        }
    ],
)

server = aws.ec2.Instance(
    "web-server",
    ami="ami-0319ef1a70c93d5c8",
    instance_type="t2.micro",
    vpc_security_group_ids=[group.id],
)

pulumi.export("public_ip", server.public_ip)
pulumi.export("public_dns", server.public_dns)
```

</Choosable>

<Choosable type="language" values="go">

```go
package main

import (
	"github.com/pulumi/pulumi-aws/sdk/v7/go/aws/ec2"
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		group, err := ec2.NewSecurityGroup(ctx, "web-sg", &ec2.SecurityGroupArgs{
			Description: pulumi.String("Enable HTTP access"),
			Ingress: ec2.SecurityGroupIngressArray{
				ec2.SecurityGroupIngressArgs{
					Protocol:   pulumi.String("tcp"),
					FromPort:   pulumi.Int(80),
					ToPort:     pulumi.Int(80),
					CidrBlocks: pulumi.StringArray{pulumi.String("0.0.0.0/0")},
				},
			},
		})
		if err != nil {
			return err
		}
		server, err := ec2.NewInstance(ctx, "web-server", &ec2.InstanceArgs{
			Ami:                 pulumi.String("ami-0319ef1a70c93d5c8"),
			InstanceType:        pulumi.String("t2.micro"),
			VpcSecurityGroupIds: pulumi.StringArray{group.ID()},
		})
		if err != nil {
			return err
		}

		ctx.Export("publicIp", server.PublicIp)
		ctx.Export("publicHostName", server.PublicDns)
		return nil
	})
}
```

</Choosable>

<Choosable type="language" values="csharp">

```csharp
using Pulumi;
using Pulumi.Aws.Ec2;
using Pulumi.Aws.Ec2.Inputs;
using System.Collections.Generic;

return await Deployment.RunAsync(() =>
{
    var group = new SecurityGroup("web-sg", new SecurityGroupArgs {
        Description = "Enable HTTP access",
        Ingress = {
            new SecurityGroupIngressArgs {
                Protocol = "tcp",
                FromPort = 80,
                ToPort = 80,
                CidrBlocks = { "0.0.0.0/0" }
            }
        }
    });

    var server = new Instance("web-server", new InstanceArgs {
        Ami = "ami-0319ef1a70c93d5c8",
        InstanceType = "t2.micro",
        VpcSecurityGroupIds = { group.Id }
    });

    return new Dictionary<string, object?>
    {
        ["publicIp"] = server.PublicIp,
        ["publicDns"] = server.PublicIp,
    };
});
```

</Choosable>

<Choosable type="language" values="java">

```java
package myproject;

import com.pulumi.Context;
import com.pulumi.Pulumi;
import com.pulumi.aws.ec2.Instance;
import com.pulumi.aws.ec2.InstanceArgs;
import com.pulumi.aws.ec2.SecurityGroup;
import com.pulumi.aws.ec2.SecurityGroupArgs;
import com.pulumi.aws.ec2.inputs.SecurityGroupIngressArgs;

import java.util.List;


public class App {
    public static void main(String[] args) {
        Pulumi.run(App::stack);
    }

    public static void stack(Context ctx) {

        var group = new SecurityGroup("web-sg",
            SecurityGroupArgs.builder()
            .description("Enable HTTP access")
            .ingress(SecurityGroupIngressArgs.builder()
                .protocol("tcp")
                .fromPort(80)
                .toPort(80)
                .cidrBlocks("0.0.0.0/0")
                .build())
            .build());

        var server = new Instance("web-server",
            InstanceArgs.builder()
                .ami("ami-0319ef1a70c93d5c8")
                .instanceType("t2.micro")
                .vpcSecurityGroupIds(group.id().applyValue(List::of))
                .build());

        ctx.export("publicIp", server.publicIp());
        ctx.export("publicDns", server.publicDns());
    }
}
```

</Choosable>

<Choosable type="language" values="yaml">

```yaml
name: aws-ec2-instance-with-sg-yaml
runtime: yaml
description: An example that shows how to create an EC2 instance and security group.
resources:
  group:
    type: aws:ec2:SecurityGroup
    properties:
      description: Enable HTTP access
      ingress:
        - protocol: tcp
          fromPort: 80
          toPort: 80
          cidrBlocks:
            - 0.0.0.0/0
  server:
    type: aws:ec2:Instance
    properties:
      ami: ami-0319ef1a70c93d5c8
      instanceType: t2.micro
      vpcSecurityGroupIds:
        - ${group.id}
outputs:
  publicIp: ${server.publicIp}
  publicDns: ${server.publicDns}
```

</Choosable>

## Concepts in depth

### Core concepts

- [How Pulumi IaC Works](/en/docs/iac/guides/basics/how-pulumi-works/) — Learn how the language host, deployment engine, and resource providers work together under the hood.
- [Pulumi Cloud](/en/docs/iac/concepts/pulumi-cloud/) — Learn how Pulumi Cloud relates to the open source tool and what it offers for teams.
- [Projects](/en/docs/iac/concepts/projects/) — Learn how Pulumi projects are organized and configured.
- [Stacks](/en/docs/iac/concepts/stacks/) — Learn how to create and deploy stacks.
- [Resources](/en/docs/iac/concepts/resources/) — Learn more about how to use and manage resources in your programs.
- [Resource options](/en/docs/iac/concepts/resources/options/) — Learn more about how to use and manage resource options in your program.
- [Inputs and outputs](/en/docs/iac/concepts/inputs-outputs/) — Learn how to use resource properties to handle dependencies between resources.
- [Assets and archives](/en/docs/iac/concepts/assets-archives/) — Learn how to pass files and folders from your program to resources that accept them.

### Configuration and state

- [Configuration](/en/docs/iac/concepts/config/) — Learn how to configure stacks for different deployment scenarios.
- [Secrets](/en/docs/iac/concepts/secrets/) — Learn how to handle sensitive data and store secret encrypted settings in Pulumi.
- [Environments (ESC)](/en/docs/esc/concepts/) — Learn how to configure your deployment environments with Pulumi ESC.
- [State and backends](/en/docs/iac/concepts/state-and-backends/) — Learn how Pulumi stores state and which backend options it supports.
- [Update plans](/en/docs/iac/operations/stack-management/update-plans/) — Learn about how to constrain your deployments with update plans.

### Reference

- [Glossary](/en/docs/reference/glossary/) — Look up definitions for commonly used terms.
- [Comparisons](/en/docs/iac/comparisons/) — Learn about how Pulumi compares to other infrastructure tools.
- [Converters](/en/docs/iac/concepts/converters/) — Learn how to translate IaC from other tools into Pulumi programs.
