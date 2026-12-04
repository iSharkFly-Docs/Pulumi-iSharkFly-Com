---
title: "Civo"
description: "This page provides an overview of the Civo Provider for Pulumi."
---
# Civo

<img src="/logos/tech/civo.png" align="right" class="h-16 px-8 pb-4">

The Civo provider for Pulumi can be used to provision any of the cloud resources available in [Civo](https://www.civo.com/).
The Civo provider must be configured with credentials to deploy and update resources in Civo.

See the [full API documentation](https://www.pulumi.com/docs/reference/pkg/civo/) for complete details of the available Civo provider APIs.

## Setup

The Civo provider supports several options for providing access to Civo credentials.  See the [Civo setup page](/docs/intro/cloud-providers/civo/setup/) for details.

## Example

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

```javascript
const civo = require("@pulumi/civo")

const network = new civo.Network("demo", {
    label: "demo-network"
});
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
import * as civo from "@pulumi/civo";

const network = new civo.Network("demo", {
    label: "demo-network-typescript"
});

```

</Choosable>
<Choosable type="language" values="python">

```python
import pulumi_civo as civo

network = civo.Network("demo",
  label="demo-network")
```

</Choosable>
<Choosable type="language" values="go">

```go
import (
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
	"github.com/pulumi/pulumi-civo/sdk/go/civo"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		network, err := civo.NewNetwork(ctx, "demo", &civo.NetworkArgs{
			Label: pulumi.String("demo-network"),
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
using Pulumi.Civo;

class Program
{
    static Task Main() =>
        Deployment.Run(() => {
            var network = new Network("demo", new NetworkArgs
            {
                Label = "demo-network",
            });
        });
}
```

</Choosable>

## Libraries

The following packages are available in packager managers:

* JavaScript/TypeScript: [`@pulumi/civo`](https://www.npmjs.com/package/@pulumi/civo)
* Python: [`pulumi-civo`](https://pypi.org/project/pulumi-civo/)
* Go: [`github.com/pulumi/pulumi-civo/sdk/go/civo`](https://github.com/pulumi/pulumi-civo)
* .NET: [`Pulumi.Civo`](https://www.nuget.org/packages/Pulumi.Civo)

The Civo provider is open source and available in the [pulumi/pulumi-civo](https://github.com/pulumi/pulumi-civo) repo.
