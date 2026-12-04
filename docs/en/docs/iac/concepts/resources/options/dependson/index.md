---
title: "dependsOn"
description: "The dependsOn resource option specifies additional resource dependencies in addition to those in the dependency graph."
---
# Resource option: dependsOn

The `dependsOn` resource option creates a list of explicit dependencies between resources.


Pulumi automatically tracks dependencies between resources when you supply an input argument that came from another resource’s output properties. In some cases, however, you may need to explicitly specify additional dependencies that Pulumi doesn’t know about but must still respect. This might happen if a dependency is external to the infrastructure itself—such as an application dependency—or is implied due to an ordering or eventual consistency requirement. The `dependsOn` option ensures that resource creation, update, and deletion operations are executed in the correct order.

This example demonstrates how to make `res2` dependent on `res1`, even if there is no property-level dependency:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
let res1 = new MyResource("res1", {/*...*/});
let res2 = new MyResource("res2", {/*...*/}, { dependsOn: [res1] });
```


</Choosable>
<Choosable type="language" values="python">


```python
res1 = MyResource("res1")
res2 = MyResource("res2", opts=ResourceOptions(depends_on=[res1]))
```


</Choosable>
<Choosable type="language" values="go">


```go
res1, _ := NewMyResource(ctx, "res1", &MyResourceArgs{/*...*/})
res2, _ := NewMyResource(ctx, "res2", &MyResourceArgs{/*...*/}, pulumi.DependsOn([]pulumi.Resource{res1}))
```


</Choosable>
<Choosable type="language" values="csharp">


```csharp
var res1 = new MyResource("res1", new MyResourceArgs());
var res2 = new MyResource("res2", new MyResourceArgs(),
    new CustomResourceOptions { DependsOn = { res1 } });
```


</Choosable>
<Choosable type="language" values="java">


```java
var res1 = new MyResource("res1", MyResourceArgs.Empty);
var res2 = new MyResource("res2",
    MyResourceArgs.Empty,
    CustomResourceOptions.builder()
        .dependsOn(res1)
        .build());
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
resources:
  res1:
    type: MyResource
  res2:
    type: MyResource
    options:
      dependsOn:
        - ${res1}
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
resource "my_resource" "res1" {
  # ...
}

resource "my_resource" "res2" {
  # ...

  depends_on = [my_resource.res1]
}
```

In HCL, explicit dependencies use the standard Terraform `depends_on` meta-argument rather than a `pulumi` option.


</Choosable>
