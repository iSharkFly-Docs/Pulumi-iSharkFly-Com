---
title: "protect"
description: "The protect resource option prevents accidental deletion of a resource by marking it as protected."
---
# Resource option: protect

The `protect` resource option marks a resource as protected. A protected resource cannot be deleted directly, and it will be an error to do a Pulumi deployment which tries to delete a protected resource for any reason.

`protect` is a Pulumi-engine construct, enforced entirely within Pulumi and never sent to the cloud provider. Many cloud resources also carry their own, separate deletion-protection attributes, such as `deletionProtection` on a GCP Cloud SQL instance or an AWS RDS instance, which the cloud provider enforces independently of anything Pulumi knows about. A resource can be unprotected in Pulumi and still refuse to delete, or vice versa. See [Deletion protection on the resource itself](/en/docs/iac/operations/troubleshooting/destroy-failures/#deletion-protection-on-the-resource-itself) for how to tell the two apart and resolve each.


To delete a protected resource, it must first be *unprotected*. There are two ways to unprotect a resource:

* Set `protect: false` and then run `pulumi up`
* Use the [`pulumi state unprotect`](/docs/iac/cli/commands/pulumi_state_unprotect/) command

Once the resource is unprotected, it can be deleted as part of a following update.

The default is to inherit this value from the parent resource, and `false` for resources without a parent.

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
let db = new Database("db", {}, { protect: true });
```


</Choosable>
<Choosable type="language" values="python">


```python
db = Database("db", opts=ResourceOptions(protect=True))
```


</Choosable>
<Choosable type="language" values="go">


```go
db, _ := NewDatabase(ctx, "db", &DatabaseArgs{}, pulumi.Protect(true))
```


</Choosable>
<Choosable type="language" values="csharp">


```csharp
var db = new Database("db", new DatabaseArgs(),
    new CustomResourceOptions { Protect = true });
```


</Choosable>
<Choosable type="language" values="java">


```java
var db = new Database("db",
    DatabaseArgs.Empty,
    CustomResourceOptions.builder()
        .protect(true)
        .build());
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
resources:
  db:
    type: Database
    options:
      protect: true
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
resource "database" "db" {
  # ...

  pulumi {
    protect = true
  }
}
```


</Choosable>


## Overriding inherited protection

Child resources inherit the `protect` option from their [parent resource](/en/docs/iac/concepts/resources/options/parent/). When a parent resource has `protect: true`, all of its children are also protected by default. To allow a specific child resource to be deleted independently of its protected parent, explicitly set `protect: false` on that child.

The following example creates a protected parent resource alongside a child resource with protection explicitly disabled:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
const parent = new MyResource("parent", {}, { protect: true });
const child = new MyResource("child", {}, { parent: parent, protect: false });
```


</Choosable>
<Choosable type="language" values="python">


```python
parent = MyResource("parent", opts=ResourceOptions(protect=True))
child = MyResource("child", opts=ResourceOptions(parent=parent, protect=False))
```


</Choosable>
<Choosable type="language" values="go">


```go
parent, _ := NewMyResource(ctx, "parent", &MyResourceArgs{}, pulumi.Protect(true))
child, _ := NewMyResource(ctx, "child", &MyResourceArgs{}, pulumi.Parent(parent), pulumi.Protect(false))
```


</Choosable>
<Choosable type="language" values="csharp">


```csharp
var parent = new MyResource("parent", new MyResourceArgs(),
    new CustomResourceOptions { Protect = true });
var child = new MyResource("child", new MyResourceArgs(),
    new CustomResourceOptions { Parent = parent, Protect = false });
```


</Choosable>
<Choosable type="language" values="java">


```java
var parent = new MyResource("parent",
    MyResourceArgs.Empty,
    CustomResourceOptions.builder()
        .protect(true)
        .build());
var child = new MyResource("child",
    MyResourceArgs.Empty,
    CustomResourceOptions.builder()
        .parent(parent)
        .protect(false)
        .build());
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
resources:
  parent:
    type: MyResource
    options:
      protect: true
  child:
    type: MyResource
    options:
      parent: ${parent}
      protect: false
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
resource "my_resource" "parent" {
  pulumi {
    protect = true
  }
}

resource "my_resource" "child" {
  pulumi {
    parent  = my_resource.parent
    protect = false
  }
}
```


</Choosable>


## Applying protection to all resources

There is no built-in configuration flag to mark every resource in a stack as protected. To apply `protect: true` to all resources in a stack, use [stack transforms](/en/docs/iac/concepts/resources/options/transforms/#stack-transforms). A stack transform is a callback that the Pulumi engine invokes for every resource during deployment; it can inspect and modify resource options, including `protect`, before the resource is created or updated.

## See also

`protect` is one of several safeguards for keeping production infrastructure safe. For the full workflow, including reviewing previews, update plans, policy as code, and CI/CD gating, see [Protecting against undesired changes](/en/docs/iac/operations/stack-management/protecting-against-undesired-changes/).
