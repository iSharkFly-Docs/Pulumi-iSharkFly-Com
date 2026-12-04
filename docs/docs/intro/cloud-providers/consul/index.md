---
title: "HashiCorp Consul"
description: "This page provides an overview of the HashiCorp Consul Provider for Pulumi."
---
# HashiCorp Consul

<img src="/logos/tech/consul.png" align="right" class="h-16 px-8 pb-4">

The HashiCorp Consul provider for Pulumi can be used to provision any of the resources available in [Consul](https://www.consul.io/).

See the [full API documentation](https://www.pulumi.com/docs/reference/pkg/consul/) for complete details of the available Consul provider APIs.

## Setup

The Consul provider supports several options for interacting with HashiCorp Consul.  See the [Consul setup page](/docs/intro/cloud-providers/consul/setup/) for details.

## Example

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

```javascript
const consul = require("@pulumi/consul")

const node = new consul.Node("compute", {
  address: "www.google.com"
});
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
import * as consul from "@pulumi/consul";

const node = new consul.Node("compute", {
  address: "www.google.com"
});
```

</Choosable>
<Choosable type="language" values="python">

```python
import pulumi_consul as consul

node = consul.Node("compute",
  address='www.google.com'
)
```

</Choosable>
<Choosable type="language" values="go">

```go
import (
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
	consul "github.com/pulumi/pulumi-consul/sdk/v3/go/consul"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		node, err := consul.NewNode(ctx, "compute", &consul.NodeArgs{
			Address: pulumi.String("www.google.com"),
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
using System.Collections.Generic;
using System.Threading.Tasks;
using Pulumi;
using Pulumi.Consul;

class Program
{
    static Task Main() =>
        Deployment.Run(() => {
            var node = new Consul.Node("compute", new Consul.NodeArgs
            {
                Address = "www.google.com",
            });
        });
}
```

</Choosable>

## Libraries

The following packages are available in packager managers:

* JavaScript/TypeScript: [`@pulumi/consul`](https://www.npmjs.com/package/@pulumi/consul)
* Python: [`pulumi-consul`](https://pypi.org/project/pulumi-consul/)
* Go: [`github.com/pulumi/pulumi-consul/sdk/v3/go/consul`](https://github.com/pulumi/pulumi-consul)
* .NET: [`Pulumi.Consul`](https://www.nuget.org/packages/Pulumi.Consul)

The HashiCorp Consul provider is open source and available in the [pulumi/pulumi-consul](https://github.com/pulumi/pulumi-consul) repo.
