---
title: "AzureDevOps"
description: "This page provides an overview of the AzureDevOps Provider for Pulumi."
---
# AzureDevOps

<img src="/logos/tech/azuredevops.png" align="right" class="h-16 px-8 pb-4">

The AzureDevOps provider for Pulumi can be used to provision any of the cloud resources available in [AzureDevOps](https://azure.microsoft.com/en-us/services/devops/).
The AzureDevOps provider must be configured with credentials to deploy and update resources in AzureDevOps.

See the [full API documentation](https://www.pulumi.com/docs/reference/pkg/azuredevops/) for complete details of the available AzureDevOps provider APIs.

## Setup

The AzureDevOps provider supports several options for providing access to AzureDevOps credentials.  See the [AzureDevOps setup page](/docs/intro/cloud-providers/azuredevops/setup/) for details.

## Example

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

```javascript
const ado = require("@pulumi/azuredevops")

const project = new ado.Core.Project("demo-project", {
    projectName: "my-project",
});
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
import * as ado from "@pulumi/azuredevops";

const project = new ado.Core.Project("demo-project", {
    projectName: "my-project",
});
```

</Choosable>
<Choosable type="language" values="python">

```python
import pulumi_azuredevops as ado

project = ado.core.Project("demo-project",
                           project_name="my-project")
```

</Choosable>
<Choosable type="language" values="go">

```go
import (
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
	ado "github.com/pulumi/pulumi-azuredevops/sdk/v2/go/azuredevops"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		project, err := ado.NewProject(ctx, "test", &ado.ProjectArgs{
			ProjectName: pulumi.String("my-project"),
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
using Pulumi.AzureDevOps.Core;

class Program
{
    static Task Main() =>
        Deployment.Run(() => {
            var project = new Project("test", new ProjectArgs
            {
                ProjectName = "my-project",
            });
        });
}
```

</Choosable>

## Libraries

The following packages are available in packager managers:

* JavaScript/TypeScript: [`@pulumi/azuredevops`](https://www.npmjs.com/package/@pulumi/azuredevops)
* Python: [`pulumi-azuredevops`](https://pypi.org/project/pulumi-azuredevops/)
* Go: [`github.com/pulumi/pulumi-azuredevops/sdk/v2/go/azuredevops`](https://github.com/pulumi/pulumi-azuredevops)
* .NET: [`Pulumi.AzureDevOps`](https://www.nuget.org/packages/Pulumi.AzureDevOps)

The AzureDevOps provider is open source and available in the [pulumi/pulumi-azuredevops](https://github.com/pulumi/pulumi-azuredevops) repo.
