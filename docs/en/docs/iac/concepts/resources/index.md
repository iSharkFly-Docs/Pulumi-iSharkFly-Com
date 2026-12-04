---
title: "Resources"
description: "Resources represent the fundamental units that make up your cloud infrastructure. Learn how Pulumi resources work and how to use them in this guide."
---
# Resources

Resources represent the fundamental units that make up your cloud infrastructure, such as a compute instance, a storage bucket, or a Kubernetes cluster.

All infrastructure resources are described by one of two subclasses of the `Resource` class. These two subclasses are:

- `CustomResource`: A custom resource is a cloud resource managed by a [resource provider](/en/docs/iac/concepts/providers/) such as AWS, Microsoft Azure, Google Cloud or Kubernetes.
- `ComponentResource`: A [component resource](/en/docs/iac/concepts/components/) is a logical grouping of other resources that creates a larger, higher-level abstraction that encapsulates its implementation details.

A resource’s desired state is declared by constructing an instance of the resource:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
let res = new Resource(name, args, options);
```


</Choosable>
<Choosable type="language" values="python">


```python
res = Resource(name, args, options)
```


</Choosable>
<Choosable type="language" values="go">


```go
res, err := NewResource(ctx, name, args, opt1, opt2)
```


</Choosable>
<Choosable type="language" values="csharp">


```csharp
var res = new Resource(name, args, options);
```


</Choosable>
<Choosable type="language" values="java">


```java
var res = new Resource(name, args, options);
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
resources:
  res:
    type: the:resource:Type
    properties: ...args
    options: ...options
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
resource "the_resource_type" "res" {
  # ...args

  pulumi {
    # ...options
  }
}
```


</Choosable>


All resources have a required [`name`](/docs/iac/concepts/resources/names/) argument, which must be unique across resources of the same kind in a [`stack`](/docs/iac/concepts/stacks/). This *logical name* influences the *physical name* assigned by your infrastructure’s cloud provider. Pulumi [auto-names](/en/docs/iac/concepts/resources/names/#autonaming) physical resources by default, so the physical name and the logical name may differ. This auto-naming behavior can be overridden, if required.

The `args` argument is an object with a set of named property input values that are used to initialize the resource. These can be normal raw values—such as strings, integers, lists, and maps—or [outputs](/en/docs/iac/concepts/inputs-outputs/) from other resources. Each resource has a number of named input properties that control the behavior of the resulting infrastructure. To determine what arguments a resource supports, refer to that resource’s API documentation in the [Registry](https://www.pulumi.com/registry/).

The [`options`](/docs/iac/concepts/resources/options/) argument is optional, but lets you control certain aspects of the resource. For example, you can show explicit dependencies, use a custom provider configuration, or import existing infrastructure.

## Related topics

- [Resource Names](/en/docs/iac/concepts/resources/names/) - Learn more about resource names and how to use them.
- [Resource Options](/en/docs/iac/concepts/resources/options/) - Learn how to use resource options to modify the way that resources are managed by Pulumi.
- [Components](/en/docs/iac/concepts/components/) - Learn what a component resource is, how to author a new component resource, how to create child resources, and more.
- [Providers](/en/docs/iac/concepts/providers/) - Learn how a resource provider handles communications with a cloud service to create, read, update, and delete the resources you define in your Pulumi programs.
- [Dynamic Providers](/en/docs/iac/concepts/providers/dynamic-providers/) - Learn how to use dynamic providers and use cases for them.
- [Getter Functions](/en/docs/iac/concepts/functions/get-functions/) - Learn how a Pulumi resource uses its `get` function to retrieve a reference to an existing instance of the resource.
- [Provider Functions](/en/docs/iac/concepts/functions/provider-functions/) - Learn how to use the functions included with Pulumi packages.
