---
title: "Projects"
description: "An in depth look at Pulumi projects and their usage."
---
# Projects

A Pulumi project is any folder which contains a `Pulumi.yaml` file.  When in a subfolder, the closest enclosing folder with a `Pulumi.yaml` file determines the current project. A new project can be created with `pulumi new`. A project specifies which runtime to use and determines where to look for the program that should be executed during deployments. Supported runtimes are `nodejs`, `python`, `dotnet`, and `go`.

## Project file {#pulumi-yaml}

The `Pulumi.yaml` project file specifies metadata about your project. The project file must begin with a capitalized `P`, although either `.yml` or `.yaml` extension will work.

A typical `Pulumi.yaml` file looks like the following:

```yaml
name: webserver
runtime: nodejs
description: Basic example of an AWS web server accessible over HTTP.
```

In addition, when using JavaScript, the working directory for the project should contain a `package.json` that points to a file such as `index.js`. In Python, there should either be a `__main__.py` file or a `setup.py` file that defines the entry point.

The following are other examples of `Pulumi.yaml` files that define project configurations for other use cases:

* A `Pulumi.yaml` file for a `nodejs` program that uses JavaScript rather than TypeScript.

    ```yaml
    name: my-project
    description: A minimal JavaScript Pulumi program.
    runtime:
        name: nodejs
        options:
            typescript: false
    ```

* A `Pulumi.yaml` file for a `go` program that will only use a pre-built executable by the name `mybinary`.

    ```yaml
    name: my-project
    runtime:
        name: go
        options:
            binary: mybinary
    description: A minimal Go Pulumi program
    ```

* A `Pulumi.yaml` file for a `dotnet` program that will use a pre-built assembly `MyInfra.dll` under the `bin` directory.

    ```yaml
    name: my-project
    runtime:
        name: dotnet
        options:
            binary: bin/MyInfra.dll
    description: A precompiled .NET Pulumi program
    ```

For more information on valid Pulumi project metadata, see [Pulumi Configuration Reference](/docs/reference/pulumi-yaml/).

## Paths

When your Pulumi program references resources in the local filesystem, they are always relative to the working directory. The following example code references a subfolder `app` of the working directory, which would contain a `Dockerfile` and application code:

<Chooser type="language" options="javascript,typescript,python,csharp" />

<Choosable type="language" values="javascript">

```javascript
const myTask = new cloud.Task("myTask", {
    build: "./app", // subfolder of working directory
    ...
});
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
const myTask = new cloud.Task("myTask", {
    build: "./app", // subfolder of working directory
    ...
});
```

</Choosable>
<Choosable type="language" values="python">

```python
myTask = Task('myTask',
    spec={
        'build': './app' # subfolder of working directory
        ...
    }
)
```

</Choosable>
<Choosable type="language" values="csharp">

```csharp
var myTask = new Task("myTask", new TaskArgs
{
    Build = "./app", // subfolder of working directory
    ...
});
```

</Choosable>

## Getting the Current Project Programmatically

The <Choosable inline type="language" values="javascript"><code class="language-javascript"><a href="/docs/reference/pkg/nodejs/pulumi/pulumi#getProject">getProject</a></code></Choosable><Choosable inline type="language" values="typescript"><code class="language-typescript"><a href="/docs/reference/pkg/nodejs/pulumi/pulumi#getProject">getProject</a></code></Choosable><Choosable inline type="language" values="python"><code class="language-python"><a href="/docs/reference/pkg/python/pulumi/#pulumi.get_project">get_project</a></code></Choosable><Choosable inline type="language" values="go"><code class="language-go"><a href="https://godoc.org/github.com/pulumi/pulumi/sdk/v3/go/pulumi#Context.Project">context.Project</a></code></Choosable><Choosable inline type="language" values="csharp"><code class="language-csharp">Deployment.ProjectName</code></Choosable> function returns the name of the currently deploying project. This can be useful for naming or tagging resources.

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

```javascript
let project = pulumi.getProject();
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
let project = pulumi.getProject();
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

## Stack Settings Files {#stack-settings-file}

Each stack that is created in a project will have a file named `Pulumi.<stackname>.yaml` that contains the configuration specific to this stack. This file typically resides in the root of the project directory.

For stacks that are actively developed by multiple members of a team, the recommended practice is to check them into source control as a means of collaboration. Since secret values are encrypted, it is safe to check in these stack settings.

When using ephemeral stacks, the stack settings are typically not checked into source control.

For more information about configuration and how this file is managed using the CLI and programming model, refer to [Configuration](/docs/intro/concepts/config/).
