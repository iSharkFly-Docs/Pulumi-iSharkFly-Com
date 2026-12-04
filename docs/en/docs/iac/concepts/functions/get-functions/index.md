---
title: "Get functions"
description: "Each Pulumi resource has a `get` function to get a reference to an existing instance of the resource. Learn more about these `get` functions in this guide."
---
# Get functions

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript,python,csharp,java">


You can use the static `get` method, which is available on all resource classes, to look up an existing resource that is not managed by Pulumi.


</Choosable>

<Choosable type="language" values="go">


You can use the `Get` function (e.g., `ec2.GetSecurityGroup`), which is available as a package-level function for all resource types, to look up an existing resource that is not managed by Pulumi.


</Choosable>

<Choosable type="language" values="yaml">


You can use the `get` stanza, which is available on all resource types, to look up an existing resource that is not managed by Pulumi.


</Choosable>

<Choosable type="language" values="hcl">


Pulumi HCL has no `get` function. To look up an existing resource that is not managed by Pulumi, use a `data` block, which calls the [provider function](/en/docs/iac/concepts/functions/provider-functions/) behind that data source. A `data` block takes the data source's own lookup arguments, such as `id`, rather than a logical name and physical ID.


</Choosable>


The `get` function is different from the [`import` CLI command](/docs/iac/cli/commands/pulumi_import/): `pulumi import` is used to bring an existing resource under management by Pulumi. `get` is used to allow the attributes of an existing resource to be used within a Pulumi program. A resource read with the `get` function will never be updated or deleted by Pulumi during an update.

Two values are passed to the `get` function:

1. The **logical name** Pulumi will use to refer to the resource.
1. The **physical ID** that the resource has in the target cloud.

You can use the `get` function to consume properties from a resource that was provisioned elsewhere. For example, this program reads an existing EC2 Security Group whose ID is `sg-0dfd33cdac25b1ec9` and uses the result as input to create an EC2 Instance that Pulumi will manage:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
import * as aws from "@pulumi/aws";

let group = aws.ec2.SecurityGroup.get("group", "sg-0dfd33cdac25b1ec9");

let server = new aws.ec2.Instance("web-server", {
    ami: "ami-6869aa05",
    instanceType: "t2.micro",
    securityGroups: [ group.name ], // reference the security group resource above
});
```


</Choosable>
<Choosable type="language" values="python">


```python
import pulumi_aws as aws

group = aws.ec2.SecurityGroup.get('group', 'sg-0dfd33cdac25b1ec9')

server = aws.ec2.Instance('web-server',
    ami='ami-6869aa05',
    instance_type='t2.micro',
    security_groups=[group.name]) # reference the security group resource above
```


</Choosable>
<Choosable type="language" values="go">


```go
import (
    "github.com/pulumi/pulumi-aws/sdk/v7/go/aws/ec2"
    "github.com/pulumi/pulumi/sdk/v3/go/pulumi"
)

func main() {
    pulumi.Run(func(ctx *pulumi.Context) error {
        group, err := ec2.GetSecurityGroup(ctx, "group", pulumi.ID("sg-0dfd33cdac25b1ec9"), nil)
        if err != nil {
            return err
        }
        _, err = ec2.NewInstance(ctx, "web-server", &ec2.InstanceArgs{
            Ami:            pulumi.String("ami-6869aa05"),
            InstanceType:   pulumi.String("t2.micro"),
            SecurityGroups: pulumi.StringArray{group.Name},
        })
        if err != nil {
            return err
        }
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

class MyStack : Stack
{
    public MyStack()
    {
        var group = SecurityGroup.Get("group", "sg-0dfd33cdac25b1ec9");

        var server = new Instance("web-server", new InstanceArgs {
            Ami = "ami-6869aa05",
            InstanceType = "t2.micro",
            SecurityGroups = { group.Name }
        });
    }
}
```


</Choosable>
<Choosable type="language" values="java">


```java
public static void stack(Context ctx) {
    var group = SecurityGroup.get("group", Output.of("sg-0dfd33cdac25b1ec9"), null, null);

    var server = new Instance("web-server", InstanceArgs.builder()
        .ami("ami-6869aa05")
        .instanceType("t2.micro")
        .securityGroups(
            group.name().applyValue(v -> List.of(v)))
        .build());
}
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
resources:
  group:
    type: aws:ec2:SecurityGroup
    get:
      id: sg-0dfd33cdac25b1ec9
  web-server:
    type: aws:ec2:Instance
    properties:
      ami: ami-6869aa05
      instanceType: t2.micro
      securityGroups:
        - ${group.name}
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
data "aws_security_group" "group" {
  id = "sg-0dfd33cdac25b1ec9"
}

resource "aws_instance" "web_server" {
  ami             = "ami-6869aa05"
  instance_type   = "t2.micro"
  security_groups = [data.aws_security_group.group.name] # reference the security group above
}
```


</Choosable>


In the example above, Pulumi will never attempt to modify the security group. It queries the attributes of the security group from your cloud account and then uses its name as an input for the new EC2 Instance.


::: warning
If the resource that you are trying to look up does not exist, Pulumi will throw an exception or error (depending on the language being used) and the program will terminate.
:::
