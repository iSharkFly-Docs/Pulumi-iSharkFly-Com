---
title: "additionalSecretOutputs"
description: "The additionalSecretOutputs resource option specifies a list of named output properties that should be treated as secrets."
---
# Resource option: additionalSecretOutputs

The `additionalSecretOutputs` resource option specifies a list of named output properties that should be treated as [secrets](/en/docs/iac/concepts/secrets/), which means they will be encrypted. It augments the list of values that Pulumi detects, based on secret inputs to the resource.


This example ensures that the password generated for a database resource is an encrypted secret:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
let db = new Database("new-name-for-db", { /*...*/ },
    { additionalSecretOutputs: ["password"] });
```


</Choosable>
<Choosable type="language" values="python">


```python
db = Database('db',
    opts=ResourceOptions(additional_secret_outputs=['password']))
```


</Choosable>
<Choosable type="language" values="go">


```go
db, err := NewDatabase(ctx, "db", &DatabaseArgs{ /*...*/ },
    pulumi.AdditionalSecretOutputs([]string{"password"}))
```


</Choosable>
<Choosable type="language" values="csharp">


```csharp
var db = new Database("new-name-for-db", new DatabaseArgs(),
    new CustomResourceOptions { AdditionalSecretOutputs = { "password" } });
```


</Choosable>
<Choosable type="language" values="java">


```java
var db = new Database("new-name-for-db",
    DatabaseArgs.Empty,
    CustomResourceOptions.builder()
        .additionalSecretOutputs("password")
        .build());
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
resources:
  db:
    type: Database
    options:
      additionalSecretOutputs:
        - password
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
resource "database" "db" {
  # ...

  pulumi {
    additional_secret_outputs = [password]
  }
}
```

In HCL, each entry is a bare attribute name (in the provider's `snake_case` form), not a quoted string.


</Choosable>


Only top-level resource properties can be designated secret. If sensitive data is nested inside of a property, you must mark the entire top-level output property as secret.


::: warning
A resource's [physical ID](/en/docs/iac/concepts/resources/names/#physicalid) (the `id` output property) cannot be included in `additionalSecretOutputs`. The `id` is a special property, not a regular output, so it is always stored in plain text in the state file. See [The resource ID cannot be made secret](/en/docs/iac/concepts/secrets/#the-resource-id-cannot-be-made-secret) for the implications and a workaround.
:::
