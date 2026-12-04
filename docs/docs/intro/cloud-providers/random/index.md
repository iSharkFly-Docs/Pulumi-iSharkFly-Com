---
title: "Random"
description: "This page provides an overview of the Random Provider for Pulumi."
---
# Random

The Random provider for Pulumi can be used to help introduce random values when dealing with Pulumi resources.

See the [full API documentation](https://www.pulumi.com/docs/reference/pkg/random/) for complete details of the available Random provider APIs.

## Example

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

```javascript
const random = require("@pulumi/random")

const username = new random.RandomPet("my-user-name");
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
import * as random from "@pulumi/random";

const username = new random.RandomPet("my-user-name");
```

</Choosable>
<Choosable type="language" values="python">

```python
import pulumi_random as random

username = random.RandomPet("my-user-name")
```

</Choosable>
<Choosable type="language" values="go">

```go
import (
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
	random "github.com/pulumi/pulumi-random/sdk/v4/go/random"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		username, err := random.NewRandomPet(ctx, "my-user-name", &random.RandomPetArgs{})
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
using Pulumi.Random;

class Program
{
    static Task Main() =>
        Deployment.Run(() => {
            var username = new RandomPet("my-user-name", new RandomPetArgs{});
        });
}
```

</Choosable>

## Libraries

The following packages are available in packager managers:

* JavaScript/TypeScript: [`@pulumi/random`](https://www.npmjs.com/package/@pulumi/random)
* Python: [`pulumi-random`](https://pypi.org/project/pulumi-random/)
* Go: [`github.com/pulumi/pulumi-random/sdk/v4/go/random`](https://github.com/pulumi/pulumi-random)
* .NET: [`Pulumi.Random`](https://www.nuget.org/packages/Pulumi.Random)

The Random provider is open source and available in the [pulumi/pulumi-random](https://github.com/pulumi/pulumi-random) repo.
