---
title: "Datadog"
description: "This page provides an overview of the Datadog Provider for Pulumi."
---
# Datadog

<img src="/logos/tech/datadog.svg" align="right" class="h-16 px-8 pb-4">

The Datadog provider for Pulumi can be used to provision any of the cloud resources available in [Datadog](https://datadoghq.com/).
The Datadog provider must be configured with credentials to deploy and update resources in Datadog.

See the [full API documentation](https://www.pulumi.com/docs/reference/pkg/datadog/) for complete details of the available Datadog provider APIs.

## Setup

The Datadog provider supports several options for providing access to Datadog credentials.  See the [Datadog setup page](/docs/intro/cloud-providers/datadog/setup/) for details.

## Example

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

```javascript
const datadog = require("@pulumi/datadog")

const user = new datadog.User("my-user", {
  email: "new@example.com",
  handle: "new@example.com",
  name: "New User",
});
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
import * as datadog from "@pulumi/datadog";

const user = new datadog.User("my-policy", {
  email: "new@example.com",
  handle: "new@example.com",
  name: "New User",
});
```

</Choosable>
<Choosable type="language" values="python">

```python
import pulumi_datadog as datadog

user = datadog.User("my-policy",
  email="new@example.com",
  handle="new@example.com",
  name="New User",
)
```

</Choosable>
<Choosable type="language" values="go">

```go
import (
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
	datadog "github.com/pulumi/pulumi-datadog/sdk/v3/go/datadog"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		user, err := datadog.NewUser(ctx, "my-user", &datadog.UserArgs{
			Email:  pulumi.String("new@example.com"),
			Handle: pulumi.String("new@example.com"),
			Name:   pulumi.String("New User"),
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
using Pulumi.Datadog;

class Program
{
    static Task Main() =>
        Deployment.Run(() => {
            var user = new User("my-user", new UserArgs
            {
                Name = "New User",
                Email = "new@example.com",
                Handle = "new@example.com",
            });
        });
}
```

</Choosable>

## Libraries

The following packages are available in packager managers:

* JavaScript/TypeScript: [`@pulumi/datadog`](https://www.npmjs.com/package/@pulumi/datadog)
* Python: [`pulumi-datadog`](https://pypi.org/project/pulumi-datadog/)
* Go: [`github.com/pulumi/pulumi-datadog/sdk/v3/go/datadog`](https://github.com/pulumi/pulumi-datadog)
* .NET: [`Pulumi.Datadog`](https://www.nuget.org/packages/Pulumi.Datadog)

The Datadog provider is open source and available in the [pulumi/pulumi-datadog](https://github.com/pulumi/pulumi-datadog) repo.
