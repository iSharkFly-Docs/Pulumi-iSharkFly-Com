<a id="component-providers"></a>

# Component providers {#mlcs}

Authors of Pulumi programs can use [component resources](/en/developer/architecture/types/#component-resources) to
logically group related resources together. For instance, a TypeScript program
might specify a component that combines AWS and PostgreSQL providers to abstract
the management of an RDS database and logical databases within it:

```typescript
import * as aws from "@pulumi/aws"
import * as postgresql from "@pulumi/postgresql"

class Database extends pulumi.ComponentResource {
  constructor(name: string, args: DatabaseArgs, opts?: pulumi.ComponentResourceOptions) {
    super("my:database:Database", name, args, opts)

    const rds = new aws.rds.Instance("my-rds", { ... }, { parent: this })
    const pg = new postgresql.Database("my-db", { ... }, { parent: this })

    ...
  }
}
```

This component can then be used just like any other Pulumi resource:

```typescript
const db = new Database("my-db", { ... })
```

...if the program is written in the same language as the component (in this
case, TypeScript). In some cases however it would be great if components could
be reused in multiple languages, since components provide a natural means to
abstract and reuse infrastructure.

Enter *component providers* (also known as *multi-language components*, or
MLCs). Component providers allow components to be written in one language and
used in another (or rather, any other). Typically we refer to such components as
*remote*, in contrast with *local* components written directly in and alongside
the user's program as above.

Under the hood, component providers expose remote components by implementing the
[](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L207) method. The engine automatically calls
`Construct` when it sees a request to create a remote
component.[^engine-construct] Indeed, since providers and gRPC calls are the key
to making custom resources consumable in any language, exposing components
through the same interface is a natural extension of the Pulumi model.

[^engine-construct]:
    See [resource registration](/en/developer/architecture/deployment-execution/resource-registration#resource-monitor) for more information.

Just as the body of a component resource is largely concerned with instantiating
other resources, so is the implementation of `Construct` for a component
provider. Whereas a custom resource's [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L174)
method can be expected to make a "raw" call to some underlying cloud provider
API (for instance), [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L207) is generally only
concerned with registering child resources and their desired state. For this
reason, [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L1215) includes a `monitorEndpoint` so that the
component provider can itself make
[](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L46) calls *back* to the [deployment's
resource monitor](/en/developer/architecture/deployment-execution/resource-registration#resource-monitor) to register these child resources. Child
resources registered by `Construct` consequently end up in the calling program's
state just like any other resource, and proceed through [step
generation](/en/developer/architecture/deployment-execution/resource-registration#step-generation), etc. in exactly the same way. That is to say, once
`Construct` has been called, the engine does not really care whether or not a
resource registration came from the program or a remote component.

```mermaid
flowchart TB
runprogram[Pulumi Program] -->|RegisterResource| engine
engine[Engine] --> component
component{Is the resource a Component?} --> |YES|construct
component --> |NO|emit
emit[Emit RegisterResource Event]
construct[Construct]
construct --> |Child Resources: RegisterResource| engine
```

::: info
"Ordinary" resource providers and component providers are not mutually exclusive
-- it is perfectly sensible for a provider to implement both the
[](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L207) and
[](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L174)/[](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L179)/...
methods.
:::
