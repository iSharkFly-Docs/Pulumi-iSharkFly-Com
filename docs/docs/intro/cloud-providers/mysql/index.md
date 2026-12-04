---
title: "MySQL"
description: "This page provides an overview of the MySQL Provider for Pulumi."
---
# MySQL

<img src="/logos/tech/mysql.png" align="right" class="h-16 px-8 pb-4">

The MySQL provider for Pulumi can be used to provision any of the resources available for MySQL.
The MySQL provider must be configured with credentials to deploy and update resources in MySQL.

See the [full API documentation](https://www.pulumi.com/docs/reference/pkg/mysql/) for complete details of the available MySQL provider APIs.

## Setup

The MySQL provider supports several options for providing access to MySQL credentials.  See the [MySQL setup page](/docs/intro/cloud-providers/mysql/setup/) for details.

## Example

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

```javascript
const mysql = require("@pulumi/mysql")

const myDb = new mysql.Database("my-database");
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
import * as mysql from "@pulumi/mysql";

const myDb = new mysql.Database("my-database");
```

</Choosable>
<Choosable type="language" values="python">

```python
import pulumi_mysql as mysql

my_db = mysql.Database("my-database")
```

</Choosable>
<Choosable type="language" values="go">

```go
import (
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
	mysql "github.com/pulumi/pulumi-mysql/sdk/v3/go/mysql"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		myDb, err := mysql.NewDatabase(ctx, "my-database", &mysql.DatabaseArgs{})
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
using Pulumi.Mysql;

class Program
{
    static Task Main() =>
        Deployment.Run(() => {
            mydatabase = new Database("my-database", new DatabaseArgs{});
        });
}
```

</Choosable>

## Libraries

The following packages are available in packager managers:

* JavaScript/TypeScript: [`@pulumi/mysql`](https://www.npmjs.com/package/@pulumi/mysql)
* Python: [`pulumi-mysql`](https://pypi.org/project/pulumi-mysql/)
* Go: [`github.com/pulumi/pulumi-mysql/sdk/v3/go/mysql`](https://github.com/pulumi/pulumi-mysql)
* .NET: [`Pulumi.Mysql`](https://www.nuget.org/packages/Pulumi.Mysql)

The MySQL provider is open source and available in the [pulumi/pulumi-mysql](https://github.com/pulumi/pulumi-mysql) repo.
