---
title: "Projects"
description: "A Pulumi project is any folder which contains a Pulumi.yaml file. Learn about how to use Pulumi projects, as well as example use cases."
---
# Projects

A Pulumi project is any folder that contains a `Pulumi.yaml` project file. At runtime, the nearest parent folder containing a `Pulumi.yaml` file determines the current project. Projects are created with the [`pulumi new`](/docs/iac/cli/commands/pulumi_new/) command.

## The project file (Pulumi.yaml) {#pulumi-yaml}

The project file specifies which runtime to use and determines where to look for the program that should be executed during deployments. Supported runtimes are `nodejs`, `python`, `dotnet`, `go`, `java`, `yaml`, and `hcl`.

Project files also contain metadata about your project. The project file must begin with a capital `P`, although either `.yml` or `.yaml` extension will work.

A typical `Pulumi.yaml` file looks like the following. The `runtime` value depends on the language you choose:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```yaml
name: webserver
runtime: nodejs
description: A minimal Pulumi program.
```


</Choosable>
<Choosable type="language" values="python">


```yaml
name: webserver
runtime: python
description: A minimal Pulumi program.
```


</Choosable>
<Choosable type="language" values="go">


```yaml
name: webserver
runtime: go
description: A minimal Pulumi program.
```


</Choosable>
<Choosable type="language" values="csharp">


```yaml
name: webserver
runtime: dotnet
description: A minimal Pulumi program.
```


</Choosable>
<Choosable type="language" values="java">


```yaml
name: webserver
runtime: java
description: A minimal Pulumi program.
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
name: webserver
runtime: yaml
description: A minimal Pulumi program.
```


</Choosable>
<Choosable type="language" values="hcl">


```yaml
name: webserver
runtime: hcl
description: A minimal Pulumi program.
```


</Choosable>


Each language has its own conventions for locating the program's entrypoint. For TypeScript, the working directory should contain a `package.json` file that points to an entrypoint such as `index.ts`. For Python, the entrypoint is a `__main__.py` file. Go, .NET, and Java follow the conventions of their respective build tools. For HCL, the working directory should contain one or more `.tf` files.

The following are other examples of `Pulumi.yaml` files that define project configurations for other use cases.

### Compiled languages with a pre-built executable

For Go, .NET, and Java, you can point the runtime at a pre-built executable or assembly with the `binary` option. This skips the build step at deployment time:

<Chooser type="language" options="go,csharp,java" />

<Choosable type="language" values="go">


```yaml
name: my-project
description: A precompiled Go Pulumi program.
runtime:
  name: go
  options:
    binary: mybinary
```


</Choosable>
<Choosable type="language" values="csharp">


```yaml
name: my-project
description: A precompiled .NET Pulumi program.
runtime:
  name: dotnet
  options:
    binary: bin/MyInfra.dll
```


</Choosable>
<Choosable type="language" values="java">


```yaml
name: my-project
description: A precompiled Java Pulumi program.
runtime:
  name: java
  options:
    binary: target/my-project-1.0-SNAPSHOT.jar
```

To build this JAR, see [Pre-built JAR files](/en/docs/iac/languages-sdks/java/#pre-built-jar-files).


</Choosable>


### Inline resources with the YAML runtime

A `Pulumi.yaml` file for a YAML program can include its resources inline:

```yaml
name: my-project
runtime: yaml
resources:
  bucket:
    type: aws:s3:Bucket
```

For more information on valid Pulumi project metadata, see the [Pulumi.yaml reference](/en/docs/iac/concepts/projects/project-file/).

## Project-relative paths

When your Pulumi program refers to resources in the local filesystem, paths are always relative to the working directory. In the following example, the `aws.ecr.Image` resource refers to a subfolder of the working directory named `app` that contains a `Dockerfile`:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml" />

<Choosable type="language" values="typescript">

```ts
import * as pulumi from "@pulumi/pulumi";
import * as awsx from "@pulumi/awsx";

const repository = new awsx.ecr.Repository("repository", {
    forceDelete: true,
});

const image = new awsx.ecr.Image("image", {
    repositoryUrl: repository.url,
    context: "./app",
    platform: "linux/amd64",
});

export const url = repository.url;
```

</Choosable>

<Choosable type="language" values="python">

```python
import pulumi
import pulumi_awsx as awsx

repository = awsx.ecr.Repository("repository", force_delete=True)

image = awsx.ecr.Image(
    "image",
    repository_url=repository.url,
    context="./app",
    platform="linux/amd64",
)

pulumi.export("url", repository.url)
```

</Choosable>

<Choosable type="language" values="go">

```go
package main

import (
	"github.com/pulumi/pulumi-awsx/sdk/v3/go/awsx/ecr"
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		repository, err := ecr.NewRepository(ctx, "repository", &ecr.RepositoryArgs{
			ForceDelete: pulumi.Bool(true),
		})
		if err != nil {
			return err
		}

		_, err = ecr.NewImage(ctx, "image", &ecr.ImageArgs{
			RepositoryUrl: repository.Url,
			Context:       pulumi.String("./app"),
			Platform:      pulumi.String("linux/amd64"),
		})
		if err != nil {
			return err
		}

		ctx.Export("url", repository.Url)
		return nil
	})
}
```

</Choosable>

<Choosable type="language" values="csharp">

```csharp
﻿using System.Collections.Generic;
using Pulumi;
using Awsx = Pulumi.Awsx;

return await Deployment.RunAsync(() =>
{
    var repository = new Awsx.Ecr.Repository("repository", new()
    {
        ForceDelete = true,
    });

    var image = new Awsx.Ecr.Image("image", new()
    {
        RepositoryUrl = repository.Url,
        Context = "./app",
        Platform = "linux/amd64",
    });

    return new Dictionary<string, object?>
    {
        ["url"] = repository.Url,
    };
});
```

</Choosable>

<Choosable type="language" values="java">

```java
package myproject;

import com.pulumi.Context;
import com.pulumi.Pulumi;
import com.pulumi.awsx.ecr.Repository;
import com.pulumi.awsx.ecr.RepositoryArgs;
import com.pulumi.awsx.ecr.Image;
import com.pulumi.awsx.ecr.ImageArgs;

public class App {
    public static void main(String[] args) {
        Pulumi.run(App::stack);
    }

    public static void stack(Context ctx) {
        var repository = new Repository("repository", RepositoryArgs.builder()
            .forceDelete(true)
            .build());

        var image = new Image("image", ImageArgs.builder()
            .repositoryUrl(repository.url())
            .context("./app")
            .platform("linux/amd64")
            .build());

        ctx.export("url", repository.url());
    }
}
```

</Choosable>

<Choosable type="language" values="yaml">

```yaml
name: awsx-ecr-image-yaml
runtime: yaml

resources:
  repository:
    type: awsx:ecr:Repository
    properties:
      forceDelete: true

image:
  type: awsx:ecr:Image
  properties:
    repositoryUrl: ${repository.url}
    context: "./app"
    platform: "linux/amd64"

outputs:
  url: ${repository.url}
```

</Choosable>

## Root-relative paths

You can get the directory containing the `Pulumi.yaml` file, which may differ from your working directory if the project sets a `main` option (see [main attribute](/en/docs/iac/concepts/projects/project-file/#attributes)). Each language provides its own function to retrieve this path, as shown in the example below.

The path returned is an absolute path. When using this in resource properties, ensure it's relative to the working directory. This prevents diffs from running the project on multiple machines with different roots.

<Chooser type="language" options="typescript,python,go,csharp,java" />

<Choosable type="language" values="typescript">

```ts
import * as awsx from "@pulumi/awsx";
import * as pulumi from "@pulumi/pulumi";
import { join, relative } from "path";

const root = pulumi.getRootDirectory();
const cwd = process.cwd();
const appPath = join(root, "app");
const relativePath = relative(cwd, appPath);

const repository = new awsx.ecr.Repository("repository", {
    forceDelete: true,
});

const image = new awsx.ecr.Image("image", {
    repositoryUrl: repository.url,
    context: relativePath,
    platform: "linux/amd64",
});

export const url = repository.url;
```

</Choosable>

<Choosable type="language" values="python">

```python
import pulumi
import pulumi_awsx as awsx
import os

root = pulumi.get_root_directory()
cwd = os.getcwd()
app_path = os.path.join(root, "app")
relative_path = os.path.relpath(app_path, cwd)

repository = awsx.ecr.Repository("repository", force_delete=True)

image = awsx.ecr.Image(
    "image",
    repository_url=repository.url,
    context=relative_path,
    platform="linux/amd64",
)

pulumi.export("url", repository.url)
```

</Choosable>

<Choosable type="language" values="go">

```go
package main

import (
	"os"
	"path/filepath"

	"github.com/pulumi/pulumi-awsx/sdk/v3/go/awsx/ecr"
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		root := ctx.RootDirectory()
		cwd, err := os.Getwd()
		if err != nil {
			return err
		}
		path := filepath.Join(root, "app")
		path, err = filepath.Rel(cwd, path)
		if err != nil {
			return err
		}

		repository, err := ecr.NewRepository(ctx, "repository", &ecr.RepositoryArgs{
			ForceDelete: pulumi.Bool(true),
		})
		if err != nil {
			return err
		}

		_, err = ecr.NewImage(ctx, "image", &ecr.ImageArgs{
			RepositoryUrl: repository.Url,
			Context:       pulumi.String(path),
			Platform:      pulumi.String("linux/amd64"),
		})
		if err != nil {
			return err
		}

		ctx.Export("url", repository.Url)
		return nil
	})
}
```

</Choosable>

<Choosable type="language" values="csharp">

```csharp
﻿using System.Collections.Generic;
using System.IO;
using Pulumi;
using Awsx = Pulumi.Awsx;

return await Deployment.RunAsync(() =>
{
    var root = Pulumi.Deployment.Instance.RootDirectory;
    var cwd = Directory.GetCurrentDirectory();
    var appPath = Path.Combine(root, "app");
    var relativePath = Path.GetRelativePath(cwd, appPath);

    var repository = new Awsx.Ecr.Repository("repository", new()
    {
        ForceDelete = true,
    });

    var image = new Awsx.Ecr.Image("image", new()
    {
        RepositoryUrl = repository.Url,
        Context = relativePath,
        Platform = "linux/amd64",
    });

    return new Dictionary<string, object?>
    {
        ["url"] = repository.Url,
    };
});
```

</Choosable>

<Choosable type="language" values="java">

```java
package myproject;

import com.pulumi.Context;
import com.pulumi.Pulumi;
import com.pulumi.deployment.Deployment;
import com.pulumi.awsx.ecr.Repository;
import com.pulumi.awsx.ecr.RepositoryArgs;
import com.pulumi.awsx.ecr.Image;
import com.pulumi.awsx.ecr.ImageArgs;
import java.nio.file.Paths;

public class App {
    public static void main(String[] args) {
        Pulumi.run(App::stack);
    }

    public static void stack(Context ctx) {
        var root = Deployment.getInstance().getRootDirectory();
        var cwd = System.getProperty("user.dir");
        var appPath = Paths.get(cwd).relativize(Paths.get(root, "app")).toString();

        var repository = new Repository("repository", RepositoryArgs.builder()
            .forceDelete(true)
            .build());

        var image = new Image("image", ImageArgs.builder()
            .repositoryUrl(repository.url())
            .context(appPath)
            .platform("linux/amd64")
            .build());

        ctx.export("url", repository.url());
    }
}
```

</Choosable>

## Getting the current project programmatically

The <!-- chooser: language -->
<!-- option: javascript -->
[`getProject`](/docs/reference/pkg/nodejs/pulumi/pulumi#getProject)
<!-- /option -->
<!-- option: typescript -->
[`getProject`](/docs/reference/pkg/nodejs/pulumi/pulumi#getProject)
<!-- /option -->
<!-- option: python -->
[`get_project`](/docs/reference/pkg/python/pulumi/#pulumi.get_project)
<!-- /option -->
<!-- option: go -->
[`context.Project`](https://godoc.org/github.com/pulumi/pulumi/sdk/v3/go/pulumi#Context.Project)
<!-- /option -->
<!-- option: csharp -->
[`Deployment.Instance.ProjectName`](/docs/reference/pkg/dotnet/pulumi/pulumi.deploymentinstance.html#Pulumi_DeploymentInstance_ProjectName)
<!-- /option -->
<!-- option: java -->
`context.projectName()`
<!-- /option -->
<!-- option: yaml -->
[`pulumi.project`](/docs/languages-sdks/yaml/yaml-language-reference/#built-in-variables)
<!-- /option -->
<!-- /chooser --> function returns the name of the currently deploying project. This can be useful for naming or tagging resources.

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
const project = pulumi.getProject();
```


</Choosable>
<Choosable type="language" values="python">


```python
project = pulumi.get_project()
```


</Choosable>
<Choosable type="language" values="go">


```go
project := ctx.Project()
```


</Choosable>
<Choosable type="language" values="csharp">


```csharp
var project = Deployment.Instance.ProjectName;
```


</Choosable>
<Choosable type="language" values="java">


```java
var project = ctx.projectName();
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
variables:
  project: ${pulumi.project}
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
locals {
  project = pulumi.project
}
```


</Choosable>


To get the name of the currently deploying stack instead, see [Getting the current stack programmatically](/en/docs/iac/concepts/stacks/#getting-the-current-stack-programmatically).

## Stack settings files {#stack-settings-file}

Each stack that is created in a project will have a file named <code v-pre>Pulumi.&lt;stackname&gt;.yaml</code> that contains the configuration specific to this stack. This file typically resides in the root of the project directory.

For stacks that are actively developed by multiple members of a team, the recommended practice is to check them into source control as a means of collaboration. Since secret values are encrypted, it is safe to check in these stack settings. When using ephemeral stacks, the stack settings are typically not checked into source control.

For more information about configuration and how to manage these files on the command line and programmatically, refer to the [Configuration](/en/docs/iac/concepts/config/) and [Secrets](/en/docs/iac/concepts/secrets/) documentation.
