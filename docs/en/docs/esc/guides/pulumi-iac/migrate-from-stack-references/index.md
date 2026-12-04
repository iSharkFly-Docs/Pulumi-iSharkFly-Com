---
title: "Migrate from stack references to pulumi-stacks"
description: "Replace Pulumi StackReference resources with the ESC pulumi-stacks provider, feeding another stack's outputs into your program as ordinary configuration."
---
# Migrate from stack references to the pulumi-stacks provider

[Stack references](/en/docs/iac/concepts/stacks/#stackreferences) let one stack read another stack's outputs through the `StackReference` resource in your program. The ESC [`pulumi-stacks` provider](/docs/esc/providers/iac/pulumi-stacks/) does the same job from an environment instead: it reads another stack's outputs and exposes them to your program as ordinary [stack configuration](/en/docs/iac/concepts/config/). Your consuming program no longer instantiates a `StackReference` — it just reads config — and the cross-stack wiring lives in ESC, where it can be composed, pinned, and shared like any other configuration.

This guide shows how to migrate one consumer from `StackReference` to `pulumi-stacks`, then how to work through a chain of stacks safely.


::: info
**This guide is for existing Pulumi IaC users** who already read outputs across stacks. If you haven't used ESC with Pulumi IaC before, read [Use with Pulumi IaC](/en/docs/esc/guides/pulumi-iac/) first.
:::


## Prerequisites

- [Pulumi CLI](/en/docs/install/) installed
- A [Pulumi account](https://app.pulumi.com/signup) — ESC requires the [Pulumi Cloud backend](/en/docs/iac/concepts/state-and-backends/)
- Two stacks where one reads the other's outputs via `StackReference`

## The starting point

Suppose an application stack reads networking details from a `vpc-infra` stack using a `StackReference`:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
import * as pulumi from "@pulumi/pulumi";

const infra = new pulumi.StackReference("acmecorp/vpc-infra/prod");
const vpcId = infra.requireOutput("vpcId");
const publicSubnetIds = infra.requireOutput("publicSubnetIds");

// ... use vpcId and publicSubnetIds to create resources
```


</Choosable>
<Choosable type="language" values="python">


```python
import pulumi

infra = pulumi.StackReference("acmecorp/vpc-infra/prod")
vpc_id = infra.require_output("vpcId")
public_subnet_ids = infra.require_output("publicSubnetIds")

# ... use vpc_id and public_subnet_ids to create resources
```


</Choosable>
<Choosable type="language" values="go">


```go
infra, err := pulumi.NewStackReference(ctx, "acmecorp/vpc-infra/prod", nil)
if err != nil {
    return err
}
vpcId := infra.RequireOutput(pulumi.String("vpcId"))
publicSubnetIds := infra.RequireOutput(pulumi.String("publicSubnetIds"))

// ... use vpcId and publicSubnetIds to create resources
```


</Choosable>
<Choosable type="language" values="csharp">


```csharp
var infra = new StackReference("acmecorp/vpc-infra/prod");
var vpcId = infra.RequireOutput("vpcId");
var publicSubnetIds = infra.RequireOutput("publicSubnetIds");

// ... use vpcId and publicSubnetIds to create resources
```


</Choosable>
<Choosable type="language" values="java">


```java
var infra = new StackReference("acmecorp/vpc-infra/prod");
Output<Object> vpcId = infra.requireOutput("vpcId");
Output<Object> publicSubnetIds = infra.requireOutput("publicSubnetIds");

// ... use vpcId and publicSubnetIds to create resources
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
resources:
  infra:
    type: pulumi:pulumi:StackReference
    properties:
      name: acmecorp/vpc-infra/prod

variables:
  vpcId: ${infra.outputs["vpcId"]}
  publicSubnetIds: ${infra.outputs["publicSubnetIds"]}
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
resource "pulumi_stack_reference" "infra" {
  name = "acmecorp/vpc-infra/prod"
}

locals {
  vpc_id            = pulumi_stack_reference.infra.outputs["vpcId"]
  public_subnet_ids = pulumi_stack_reference.infra.outputs["publicSubnetIds"]
}

# ... use local.vpc_id and local.public_subnet_ids to create resources
```


</Choosable>


The producer stack, `vpc-infra`, exports those values as [stack outputs](/en/docs/iac/concepts/stacks/#outputs); nothing about the producer changes in this migration.

## Read the outputs through pulumi-stacks

Create (or edit) the environment that your application stack imports and add a `pulumi-stacks` block that pulls in the producer's outputs, then map them into `pulumiConfig`:

```yaml
# acmecorp/app/prod
values:
  stackRefs:
    fn::open::pulumi-stacks:
      stacks:
        vpcInfra:
          stack: vpc-infra/prod
  pulumiConfig:
    vpcId: ${stackRefs.vpcInfra.vpcId}
    publicSubnetIds: ${stackRefs.vpcInfra.publicSubnetIds}
```

The `stack` property takes the project-qualified stack name (<code v-pre>&lt;project&gt;/&lt;stack&gt;</code>); the outputs are read with no additional tokens or credentials. Confirm they resolve:

```bash
pulumi env open acmecorp/app/prod
```

If the application stack doesn't already import this environment, add it to `Pulumi.prod.yaml`:

```yaml
environment:
  - app/prod
```

## Update the consuming program

With the outputs arriving as configuration, replace the `StackReference` in your program with ordinary config reads:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
import * as pulumi from "@pulumi/pulumi";

const config = new pulumi.Config();
const vpcId = config.require("vpcId");
const publicSubnetIds = config.requireObject<string[]>("publicSubnetIds");

// ... use vpcId and publicSubnetIds to create resources
```


</Choosable>
<Choosable type="language" values="python">


```python
import pulumi

config = pulumi.Config()
vpc_id = config.require("vpcId")
public_subnet_ids = config.require_object("publicSubnetIds")

# ... use vpc_id and public_subnet_ids to create resources
```


</Choosable>
<Choosable type="language" values="go">


```go
conf := config.New(ctx, "")
vpcId := conf.Require("vpcId")
var publicSubnetIds []string
conf.RequireObject("publicSubnetIds", &publicSubnetIds)

// ... use vpcId and publicSubnetIds to create resources
```


</Choosable>
<Choosable type="language" values="csharp">


```csharp
var config = new Pulumi.Config();
var vpcId = config.Require("vpcId");
var publicSubnetIds = config.RequireObject<string[]>("publicSubnetIds");

// ... use vpcId and publicSubnetIds to create resources
```


</Choosable>
<Choosable type="language" values="java">


```java
var config = ctx.config();
var vpcId = config.require("vpcId");
var publicSubnetIds = config.requireObject("publicSubnetIds", List.class);

// ... use vpcId and publicSubnetIds to create resources
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
config:
  vpcId:
    type: string
  publicSubnetIds:
    type: array
    items:
      type: string
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
variable "vpcId" {
  type = string
}

variable "publicSubnetIds" {
  type = list(string)
}

# ... use var.vpcId and var.publicSubnetIds to create resources
```


</Choosable>


Use the accessor that matches each output's type: a string accessor (`require` / `Require`) for `vpcId`, an object accessor (`requireObject` / `RequireObject`) for the `publicSubnetIds` list, and a secret accessor (`requireSecret` / `RequireSecret`) for any value that was secret in the producer stack. In HCL, each `variable` block reads the config key with the same name, and its `type` does the accessor's job (`list(string)` for `publicSubnetIds`). A value that arrives as a secret stays secret without any extra declaration.

## Verify the migration is a no-op

The whole point is that the resources don't change — only where their inputs come from. Preview before applying:

```bash
pulumi preview --stack prod
```

The values feeding your resources are the same, so the plan should show no changes. Once you see a clean preview, run `pulumi up`, then delete the now-unused `StackReference` code.


::: info
`StackReference.requireOutput` marks secret outputs as secret automatically. When you map an output that was secret through `pulumiConfig`, wrap it in [`fn::secret`](/docs/esc/concepts/builtin-functions/fn-secret/) so it stays encrypted as it flows into your stack.
:::


## Migrate a chain at scale

Real projects often have a chain of stacks — networking feeds a cluster, which feeds an application. Migrate it incrementally rather than all at once, and let each step prove itself with a no-op preview:

1. **Start at the end of the chain.** Begin with a stack that only *consumes* outputs and isn't referenced by anything downstream. Migrating a leaf consumer can't break anything upstream, so it's the safest place to validate your environment structure.

1. **Get one consumer working end to end.** Move that stack's `StackReference` reads into a `pulumi-stacks` block, verify a no-op preview, and deploy. Now you have a proven pattern to repeat.

1. **Work backward through the chain.** Move to the next stack up — the one whose outputs the stack you just migrated consumes. A stack can be both a producer (still exporting outputs) and a consumer (now reading its own upstream inputs through `pulumi-stacks`); migrating its consumer side doesn't affect the stacks that read *its* outputs.

1. **Keep every step a no-op.** For each stack, the switch should change only the source of its inputs, never its resources. If a preview shows a diff, reconcile it before deploying. Promoting to production as a series of no-ops means you can stop at any point with a working system.

Because the producer's outputs are unchanged throughout, you can run `StackReference` and `pulumi-stacks` side by side during the transition and cut each consumer over independently.

## Next steps

- [`pulumi-stacks` provider reference](/docs/esc/providers/iac/pulumi-stacks/) - Full input and output schema
- [Adopt ESC for config and secrets](/en/docs/esc/guides/pulumi-iac/adopt-esc-for-config-and-secrets/) - Move stack-file config and secrets into ESC with the same incremental approach
- [Importing environments](/en/docs/esc/concepts/imports/) - Compose cross-stack outputs with other configuration
- [Stack references](/en/docs/iac/concepts/stacks/#stackreferences) - The `StackReference` model you're migrating from
