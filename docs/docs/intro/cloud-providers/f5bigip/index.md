---
title: "F5 BIG-IP"
description: "This page provides an overview of the F5 BIG-IP Provider for Pulumi."
---
# F5 BIG-IP

<img src="/logos/tech/f5bigip.svg" align="right" class="h-16 px-8 pb-4">

The F5 BIG-IP provider for Pulumi can be used to provision any of the resources available with [F5 BIG-IP](https://www.f5.com/products/big-ip-services).
The F5 BIG-IP provider must be configured with credentials to deploy and update the resources.

See the [full API documentation](https://www.pulumi.com/docs/reference/pkg/f5bigip/) for complete details of the available F5 BIG-IP provider APIs.

## Setup

The F5 BIG-IP provider supports several options for providing access to F5 BIG-IP credentials.  See the [F5 BIG-IP setup page](/docs/intro/cloud-providers/f5bigip/setup/) for details.

## Example

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

```javascript
const f5bigip = require("@pulumi/f5bigip")

const monitor = new f5bigip.ltm.Monitor("backend", {
    name: "/Common/backend",
    parent: "/Common/http",
    send: "GET /\r\n",
    timeout: 5,
    interval: 10,
});
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
import * as f5bigip from "@pulumi/f5bigip";

const monitor = new f5bigip.ltm.Monitor("backend", {
    name: "/Common/backend",
    parent: "/Common/http",
    send: "GET /\r\n",
    timeout: 5,
    interval: 10,
});
```

</Choosable>
<Choosable type="language" values="python">

```python
import pulumi_f5bigip as f5bigip

monitor = f5bigip.ltm.Monitor("backend",
  name="/Common/backend",
  parent="/Common/http",
  send="GET /\r\n",
  timeout=5,
  interval=10,
)
```

</Choosable>
<Choosable type="language" values="go">

```go
import (
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
	ltm "github.com/pulumi/pulumi-f5bigip/sdk/v3/go/f5bigip/ltm"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		monitor, err := ltm.NewMonitor(ctx, "backend", &ltm.MonitorArgs{
			Name:     pulumi.String("/Common/backend"),
			Parent:   pulumi.String("/Common/http"),
			Send:     pulumi.String("GET /\r\n"),
			Timeout:  pulumi.Int(5),
			Interval: pulumi.Int(10),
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
using Pulumi.F5bigip.Ltm;

class Program
{
    static Task Main() =>
        Deployment.Run(() => {
            var monitor = new Monitor("backend", new MonitorArgs
            {
                Name = "/Common/backend",
                Parent = "/Common/http",
                Send = "GET /\r\n",
                Timeout = 5,
                Interval = 100,
            });
        });
}
```

</Choosable>

## Libraries

The following packages are available in packager managers:

* JavaScript/TypeScript: [`@pulumi/f5bigip`](https://www.npmjs.com/package/@pulumi/f5bigip)
* Python: [`pulumi-f5bigip`](https://pypi.org/project/pulumi-f5bigip/)
* Go: [`github.com/pulumi/pulumi-f5bigip/sdk/v3/go/f5bigip`](https://github.com/pulumi/pulumi-f5bigip)
* .NET: [`Pulumi.F5bigip`](https://www.nuget.org/packages/Pulumi.F5bigip)

The F5 BIG-IP provider is open source and available in the [pulumi/pulumi-f5bigip](https://github.com/pulumi/pulumi-f5bigip) repo.
