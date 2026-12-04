---
title: "deleteBeforeReplace"
description: "Setting the deleteBeforeReplace option to true means that Pulumi will delete the existing resource before creating its replacement."
---
# Resource option: deleteBeforeReplace

A resource may need to be replaced if an immutable property changes. In these cases, cloud providers do not support updating an existing resource so a new instance will be created and the old one deleted. By default, to minimize downtime, Pulumi creates new instances of resources before deleting old ones.


Setting the `deleteBeforeReplace` option to true means that Pulumi will delete the existing resource before creating its replacement. This option may be necessary for resources that manage scarce resources or resources that cannot exist side-by-side. However, it's important to note that it can cascade to dependent resources, potentially causing more replacements and downtime. Additionally, eventual consistency in cloud APIs (like AWS) may lead to corrupted dependent resources if deletion hasn't fully propagated before creation begins.

This example deletes a database entirely before its replacement is created:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
let db = new Database("db", {/*...*/},
    { deleteBeforeReplace: true});
```


</Choosable>
<Choosable type="language" values="python">


```python
db = Database("db",
    opts=ResourceOptions(delete_before_replace=True))
```


</Choosable>
<Choosable type="language" values="go">


```go
db, err := NewDatabase(ctx, "db", &DatabaseArgs{ /*...*/ },
    pulumi.DeleteBeforeReplace(true))
```


</Choosable>
<Choosable type="language" values="csharp">


```csharp
// The resource will be deleted before its replacement is created
var db = new Database("db", new DatabaseArgs(),
    new CustomResourceOptions { DeleteBeforeReplace = true });
```


</Choosable>
<Choosable type="language" values="java">


```java
// The resource will be deleted before its replacement is created
var db = new Database("db",
    DatabaseArgs.Empty,
    CustomResourceOptions.builder()
        .deleteBeforeReplace(true)
        .build());
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
# The resource will be deleted before its replacement is created
resources:
  db:
    type: Database
    options:
      deleteBeforeReplace: true
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
# The HCL equivalent of deleteBeforeReplace: true is
# create_before_destroy = false, shown explicitly here. HCL follows
# Terraform's replacement semantics, where deleting before creating is
# already the default; set create_before_destroy = true to opt into
# Pulumi's default create-first behavior instead.
resource "database" "db" {
  # ...

  lifecycle {
    create_before_destroy = false
  }
}
```


</Choosable>
