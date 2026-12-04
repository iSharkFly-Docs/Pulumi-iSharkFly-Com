---
title: "Author a Dynamic Provider"
description: "Author a dynamic provider inside a Pulumi program: when to choose one, the resource provider interface, and complete TypeScript and Python examples."
---
# Author a Dynamic Provider

A dynamic provider lets you implement a resource's create, read, update, and delete (CRUD) logic directly inside a Pulumi program, without building and publishing a separate provider package. This guide walks through when to choose a dynamic provider, the interface you implement, and complete working examples in TypeScript and Python.

For a conceptual overview of what dynamic providers are and how they execute, see [Dynamic providers](/en/docs/iac/concepts/providers/dynamic-providers/) in the concepts documentation.


::: info
Dynamic providers are supported only in TypeScript and Python. For other languages, build a [full provider](/en/docs/iac/guides/building-extending/providers/build-a-provider/).
:::


## When to use a dynamic provider

A dynamic provider is the right tool when you need to manage a resource that no existing Pulumi provider supports, the logic is specific to a single program, and you don't need to share it across languages or teams. Before reaching for one, consider the alternatives:

- **An existing provider.** Search the [Pulumi Registry](https://www.pulumi.com/registry/) first. If a well-maintained provider already covers your resource, use it. If a Terraform or OpenTofu provider exists, [Any Terraform Provider](/en/docs/iac/concepts/providers/any-terraform-provider/) lets you consume it directly.
- **The Command provider.** If you only need to run a command or script as part of provisioning — rather than model a resource with a real lifecycle — the [Command provider](https://www.pulumi.com/registry/packages/command/) is lighter weight.
- **A full provider.** If the provider should be reusable across languages, shared with other teams, published to the Registry, or needs `import` support, build a [full provider](/en/docs/iac/guides/building-extending/providers/build-a-provider/) instead.

```mermaid
flowchart TD
    A{Does an existing provider<br/>cover the resource?} -->|Yes| B[Use the existing provider]
    A -->|No| C{Do you just need to run<br/>a command or script<br/>during deployment?}
    C -->|Yes| D[Use the Command provider]
    C -->|No| E{Will it be shared across<br/>languages or teams, or<br/>published to the Registry?}
    E -->|Yes| F[Build a full provider]
    E -->|No| G[Author a dynamic provider]
```

Keep these constraints in mind when choosing a dynamic provider:

- A dynamic provider can only be used from programs written in the same language as the provider.
- The `read` method is not currently functional, so `pulumi import` and the static `get` method are unsupported. See [`read(id, props)`](#readid-props).
- Provider methods are serialized to run in a separate process, which limits what code they can capture. See [function serialization](/en/docs/iac/concepts/functions/function-serialization/).

## The resource provider interface

You author a dynamic provider by implementing the `pulumi.dynamic.ResourceProvider` interface. Only `create` is required; in practice you will usually implement `update` and `delete` as well, and often `check` and `diff`. Each method can be asynchronous, and most implementations perform network I/O to provision resources in a backing API.

Pulumi calls these methods at well-defined points in a deployment:

1. In all cases, Pulumi first calls `check` with the resource arguments to give the provider a chance to verify that the arguments are valid.
1. If Pulumi determines the resource has not yet been created, it calls `create`.
1. If another deployment happens and the resource already exists, Pulumi calls `diff` to determine whether a change can be made in place or whether a replacement is needed.
1. If no replacement is needed, Pulumi calls `update`.
1. If a replacement is needed, Pulumi calls `create` for the new resource and then `delete` for the old one.
1. If Pulumi needs to read an existing resource without managing it directly, it calls `read`. (Note: `read` is not currently functional for dynamic providers.)

### configure(ConfigureRequest)

The `configure` method is invoked once after the provider is loaded, before any other method. It receives a `ConfigureRequest` containing the current stack's configuration. Use it to perform setup and to read [configuration values](/en/docs/iac/concepts/config/) — such as credentials — for use in the other methods. This method is optional.

### check(olds, news)

The `check` method is invoked before any other method. It receives the old input properties stored in state after the previous update, and the new inputs from the current deployment. It has two jobs:

1. Verify that the inputs are valid, returning useful error messages if they are not.
1. Return a set of checked inputs.

The inputs returned from `check` are the inputs Pulumi uses for all further processing of the resource, including the values passed to `diff`, `create`, and `update`. Often the new inputs can be returned unchanged. When the provider needs to populate defaults or normalize values, do so in `check` so the data is complete before it reaches the other methods.

### create(inputs)

The `create` method is invoked when the resource's URN is not found in the existing state. The engine passes it the checked inputs returned from `check`. The method creates the resource in the backing API and returns:

1. An `id` that uniquely identifies the resource in the backing provider for later lookups.
1. A set of `outputs` that are returned to the user code as properties on the resource and stored in state.

If an error occurs, throw an exception to surface it to the user.

### diff(id, olds, news)

The `diff` method is invoked when the resource's URN already exists. It receives the `id` returned by `create`, the old outputs from state, and the checked inputs from the current deployment. It returns four optional values:

- `changes`: `true` if the provider believes there is a difference between the old and new values that should trigger an update or replace.
- `replaces`: an array of property names whose change should force a replacement instead of an in-place update. Replacements might involve downtime, so use this only when a diff cannot be implemented as an in-place update.
- `stables`: an array of property names known not to change between updates. Pulumi uses this to process some [`apply`](/docs/iac/concepts/inputs-outputs/#working-with-outputs) calls during previews.
- `deleteBeforeReplace`: `true` if a replacement requires deleting the existing resource before creating the new one. By default, Pulumi creates the new resource before deleting the old one to avoid downtime.

### update(id, olds, news)

The `update` method is invoked when `diff` indicates a replacement is unnecessary. It receives the `id` of the resource, the old outputs from state, and the new checked inputs. It updates the existing resource in the backing API and returns a new set of `outputs`. If an error occurs, throw an exception to surface it to the user.

### delete(id, props)

The `delete` method is invoked when the URN exists in the previous state but not in the new desired state, or when a replacement is needed. It receives the `id` of the resource and the old outputs from state, and deletes the corresponding resource from the backing API. Nothing needs to be returned.

### read(id, props)


::: warning
The `read` method is not currently functional for dynamic providers. Attempting to invoke it — for example, by running `pulumi import` or using the static `get` method on a dynamic resource — results in an unimplemented exception. This is tracked in [pulumi/pulumi#16175](https://github.com/pulumi/pulumi/issues/16175). If your use case requires importing existing resources, implement a [component resource](/en/docs/iac/concepts/components/) backed by a [native provider](/en/docs/iac/guides/building-extending/providers/build-a-provider/) instead.
:::


When functional, `read` looks up an existing resource by `id` and returns its canonical `id` and output properties, backing the static [`get` method](/docs/iac/concepts/functions/get-functions/), [`pulumi import`](/docs/iac/cli/commands/pulumi_import/), and [`pulumi refresh`](/docs/iac/cli/commands/pulumi_refresh/).

## Strongly typed inputs

Although the input properties passed to a `pulumi.dynamic.Resource` are usually [Input values](/en/docs/iac/concepts/inputs-outputs/), your provider's methods are invoked with the *fully resolved* input values. In statically typed languages, model this with two interfaces: one for the resource constructor, using <code v-pre>Input&lt;T&gt;</code> types, and one for the provider methods, using the un-wrapped `T` types.

<Chooser type="language" options="typescript,python" />

<Choosable type="language" values="typescript">


```typescript
// Exported type used by the resource constructor.
export interface MyResourceInputs {
    myStringProp: pulumi.Input<string>;
    myBoolProp: pulumi.Input<boolean>;
}

// Non-exported type used by the provider methods.
// The same inputs, but as un-wrapped types.
interface MyResourceProviderInputs {
    myStringProp: string;
    myBoolProp: boolean;
}

class MyResourceProvider implements pulumi.dynamic.ResourceProvider {
    async create(inputs: MyResourceProviderInputs): Promise<pulumi.dynamic.CreateResult> {
        // ...
    }
}

class MyResource extends pulumi.dynamic.Resource {
    constructor(name: string, props: MyResourceInputs, opts?: pulumi.CustomResourceOptions) {
        super(new MyResourceProvider(), name, props, opts);
    }
}
```


</Choosable>
<Choosable type="language" values="python">


```python
from pulumi import Input, ResourceOptions
from pulumi.dynamic import Resource, ResourceProvider, CreateResult
from typing import Optional

# Type used by the resource constructor.
class MyResourceInputs(object):
    my_string_prop: Input[str]
    my_bool_prop: Input[bool]

    def __init__(self, my_string_prop, my_bool_prop):
        self.my_string_prop = my_string_prop
        self.my_bool_prop = my_bool_prop

# The same inputs, but as un-wrapped types, used by the provider methods.
class _MyResourceProviderInputs(object):
    my_string_prop: str
    my_bool_prop: bool

    def __init__(self, my_string_prop: str, my_bool_prop: bool):
        self.my_string_prop = my_string_prop
        self.my_bool_prop = my_bool_prop

class MyResourceProvider(ResourceProvider):
    def create(self, inputs: _MyResourceProviderInputs) -> CreateResult:
        # ...
        return CreateResult(id_="...", outs={})

class MyResource(Resource):
    def __init__(self, name: str, props: MyResourceInputs, opts: Optional[ResourceOptions] = None):
        super().__init__(MyResourceProvider(), name, {**vars(props)}, opts)
```


</Choosable>


::: warning
How data is passed between the core Pulumi program and your dynamic provider has some nuances. Learn more in [pulumi/pulumi#16582](https://github.com/pulumi/pulumi/issues/16582).
:::


## Strongly typed outputs

Any values returned in the `outs` property of your `create` (or `update`) result become outputs on the resource. By default these outputs are *not* type-safe: the base `pulumi.dynamic.Resource` class knows nothing about them. To access them with strong typing, declare each output as a class member on your `pulumi.dynamic.Resource` subclass. The member name must match the output property name returned by `create`.

<Chooser type="language" options="typescript,python" />

<Choosable type="language" values="typescript">


In TypeScript, declare each output with the `declare` keyword and the type <code v-pre>pulumi.Output&lt;T&gt;</code>:

```typescript
interface MyResourceProviderOutputs {
    myNumberOutput: number;
    myStringOutput: string;
}

class MyResourceProvider implements pulumi.dynamic.ResourceProvider {
    async create(inputs: MyResourceProviderInputs): Promise<pulumi.dynamic.CreateResult> {
        // Values are for illustration only.
        return { id: "...", outs: { myNumberOutput: 12, myStringOutput: "some value" } };
    }
}

export class MyResource extends pulumi.dynamic.Resource {
    declare readonly myStringOutput: pulumi.Output<string>;
    declare readonly myNumberOutput: pulumi.Output<number>;

    constructor(name: string, props: MyResourceInputs, opts?: pulumi.CustomResourceOptions) {
        super(new MyResourceProvider(), name, { myStringOutput: undefined, myNumberOutput: undefined, ...props }, opts);
    }
}
```


::: warning
Use the `declare` keyword rather than `public readonly` for output properties. Using `public readonly` with the definite assignment assertion (`!`) can cause outputs to be `undefined` in some TypeScript configurations. The `declare` keyword tells TypeScript the property exists without emitting any JavaScript, which is correct because Pulumi sets these properties dynamically.
:::


</Choosable>
<Choosable type="language" values="python">


In Python, declare each output as a typed class member of type `Output[T]`, and seed it as `None` in the inputs passed to `super().__init__`:

```python
from pulumi import ResourceOptions, Output
from pulumi.dynamic import Resource, ResourceProvider, CreateResult
from typing import Optional

class MyResourceProvider(ResourceProvider):
    def create(self, inputs):
        # Values are for illustration only.
        return CreateResult(id_="foo", outs={"my_number_output": 12, "my_string_output": "some value"})

class MyResource(Resource):
    my_string_output: Output[str]
    my_number_output: Output[int]

    def __init__(self, name: str, props: MyResourceInputs, opts: Optional[ResourceOptions] = None):
        super().__init__(MyResourceProvider(), name, {"my_string_output": None, "my_number_output": None, **vars(props)}, opts)
```


</Choosable>


## A minimal example: a stable random ID

This example generates a random ID once, when the resource is created, and keeps it stable across later deployments by storing it in state. Generating the value in regular program code instead would produce a new value on every run. It implements only `create`, producing something like the [`random` provider](/registry/packages/random/) but specific to your program and language.

<Chooser type="language" options="typescript,python" />

<Choosable type="language" values="typescript">


```typescript
import * as pulumi from "@pulumi/pulumi";
import * as crypto from "crypto";

const randomprovider: pulumi.dynamic.ResourceProvider = {
    async create(inputs) {
        return { id: crypto.randomBytes(16).toString("hex"), outs: {} };
    },
};

export class Random extends pulumi.dynamic.Resource {
    constructor(name: string, opts?: pulumi.CustomResourceOptions) {
        super(randomprovider, name, {}, opts);
    }
}

const random = new Random("myRandom");

export const randomId = random.id;
```


</Choosable>

<Choosable type="language" values="python">


```python
from pulumi import ResourceOptions
from pulumi.dynamic import Resource, ResourceProvider, CreateResult
from typing import Optional
import binascii
import os
import pulumi

class RandomProvider(ResourceProvider):
    def create(self, inputs):
        return CreateResult(id_=binascii.b2a_hex(os.urandom(16)), outs={})

class Random(Resource):
    def __init__(self, name: str, opts: Optional[ResourceOptions] = None):
        super().__init__(RandomProvider(), name, {}, opts)

random = Random("myRandom")

pulumi.export("random_id", random.id)
```


</Choosable>


## A complete example: managing GitHub labels

This example manages GitHub repository labels through the GitHub REST API. It demonstrates the full interface — `configure`, `check`, `create`, `diff`, `update`, and `delete` — and the strongly typed inputs and outputs patterns described above.

A few things to note as you read it:

- `configure` reads the GitHub token from [Pulumi config](/en/docs/iac/concepts/config/) once, so individual resource declarations don't have to pass credentials.
- `check` validates the label color before any other method runs, returning a clear failure message for invalid input.
- `diff` reports whether the resource changed. Because GitHub labels can be updated in place, it never forces a replacement.
- The REST client is constructed inside each method rather than shared, because the methods are serialized and run in a separate process.

<Chooser type="language" options="typescript,python" />

<Choosable type="language" values="typescript">


```typescript
import * as pulumi from "@pulumi/pulumi";
import { Octokit } from "@octokit/rest";

export interface LabelResourceInputs {
    owner: pulumi.Input<string>;
    repo: pulumi.Input<string>;
    name: pulumi.Input<string>;
    color: pulumi.Input<string>;
    description?: pulumi.Input<string>;
}

interface LabelInputs {
    owner: string;
    repo: string;
    name: string;
    color: string;
    description?: string;
}

class githubLabelProvider implements pulumi.dynamic.ResourceProvider {
    private auth: string = "";

    async configure(req: pulumi.dynamic.ConfigureRequest): Promise<void> {
        // Set a stack config variable named githubToken (e.g. pulumi config set githubToken <VALUE> --secret)
        this.auth = req.config.require("githubToken");
    }
    // check runs before any other method and validates the user's inputs.
    async check(olds: LabelInputs, news: LabelInputs): Promise<pulumi.dynamic.CheckResult> {
        const failures: pulumi.dynamic.CheckFailure[] = [];
        // GitHub label colors are six hexadecimal digits with no leading "#".
        if (!/^[0-9a-fA-F]{6}$/.test(news.color)) {
            failures.push({
                property: "color",
                reason: `invalid color "${news.color}": expected six hexadecimal digits with no leading "#"`,
            });
        }
        return { inputs: news, failures };
    }
    async create(inputs: LabelInputs) {
        const octokit = new Octokit({ auth: this.auth });
        const label = await octokit.issues.createLabel({
            owner: inputs.owner,
            repo: inputs.repo,
            name: inputs.name,
            color: inputs.color,
        });
        return { id: label.data.id.toString(), outs: label.data };
    }
    // diff reports whether the resource needs to change. GitHub labels can be
    // updated in place, so a change never forces a replacement.
    async diff(id: string, olds: LabelInputs, news: LabelInputs): Promise<pulumi.dynamic.DiffResult> {
        const changed =
            olds.name !== news.name ||
            olds.color !== news.color ||
            olds.description !== news.description;
        return { changes: changed };
    }
    async update(id: string, olds: LabelInputs, news: LabelInputs) {
        const octokit = new Octokit({ auth: this.auth });
        const label = await octokit.issues.updateLabel({
            owner: news.owner,
            repo: news.repo,
            current_name: olds.name,
            name: news.name,
            color: news.color,
        });
        return { outs: label.data };
    }
    async delete(id: string, props: LabelInputs) {
        const octokit = new Octokit({ auth: this.auth });
        await octokit.issues.deleteLabel({ owner: props.owner, repo: props.repo, name: props.name });
    }
}

export class Label extends pulumi.dynamic.Resource {
    declare readonly color: pulumi.Output<string>;
    declare readonly url: pulumi.Output<string>;

    constructor(name: string, args: LabelResourceInputs, opts?: pulumi.CustomResourceOptions) {
        super(new githubLabelProvider(), name, { color: undefined, url: undefined, ...args }, opts);
    }
}

const label = new Label("myLabel", {
    owner: "my-org",
    repo: "my-repo",
    name: "my-label",
    color: "d94f0b",
});

export const labelColor = label.color;
export const labelUrl = label.url;
```


</Choosable>

<Choosable type="language" values="python">


```python
import re
import pulumi
from pulumi import Input, Output
from pulumi.dynamic import (Resource, ResourceProvider, CreateResult, UpdateResult,
                            ConfigureRequest, CheckResult, CheckFailure, DiffResult)
from typing import Optional
from github import Github, GithubObject

class GithubLabelArgs(object):
    owner: Input[str]
    repo: Input[str]
    name: Input[str]
    color: Input[str]
    description: Optional[Input[str]]
    def __init__(self, owner, repo, name, color, description=None):
        self.owner = owner
        self.repo = repo
        self.name = name
        self.color = color
        self.description = description

class GithubLabelProvider(ResourceProvider):
    auth: str
    def configure(self, req: ConfigureRequest):
        # Set a stack config variable named githubToken (e.g. pulumi config set githubToken <VALUE> --secret)
        self.auth = req.config.require("githubToken")

    def check(self, _olds, news):
        # check runs before any other method and validates the user's inputs.
        failures = []
        color = news.get("color") or ""
        # GitHub label colors are six hexadecimal digits with no leading "#".
        if not re.fullmatch(r"[0-9a-fA-F]{6}", color):
            failures.append(CheckFailure("color",
                f'invalid color "{color}": expected six hexadecimal digits with no leading "#"'))
        return CheckResult(news, failures)

    def create(self, props):
        g = Github(self.auth)
        l = g.get_user(props["owner"]).get_repo(props["repo"]).create_label(
            name=props["name"],
            color=props["color"],
            description=props.get("description", GithubObject.NotSet))
        return CreateResult(l.name, {**props, **l.raw_data})
    def diff(self, _id, olds, news):
        # GitHub labels can be updated in place, so a change never forces a replacement.
        changed = (olds.get("name") != news.get("name")
                   or olds.get("color") != news.get("color")
                   or olds.get("description") != news.get("description"))
        return DiffResult(changes=changed)
    def update(self, id, _olds, props):
        g = Github(self.auth)
        l = g.get_user(props["owner"]).get_repo(props["repo"]).get_label(id)
        l.edit(name=props["name"],
               color=props["color"],
               description=props.get("description", GithubObject.NotSet))
        return UpdateResult({**props, **l.raw_data})
    def delete(self, id, props):
        g = Github(self.auth)
        l = g.get_user(props["owner"]).get_repo(props["repo"]).get_label(id)
        l.delete()

class GithubLabel(Resource):
    name: Output[str]
    color: Output[str]
    url: Output[str]
    description: Output[str]
    def __init__(self, name, args: GithubLabelArgs, opts = None):
        full_args = {'url':None, 'description':None, 'name':None, 'color':None, **vars(args)}
        super().__init__(GithubLabelProvider(), name, full_args, opts)

label = GithubLabel("myLabel", GithubLabelArgs("my-org", "my-repo", "my-label", "d94f0b"))

pulumi.export("label_color", label.color)
pulumi.export("label_url", label.url)
```


</Choosable>


## Managing credentials

A dynamic provider that calls an API needs credentials. Passing credentials as resource inputs is an antipattern — it puts secrets in your resource declarations and in state. Instead, supply them to the provider out of band, in one of two ways:

- **Pulumi config**, read in `configure`, as the GitHub labels example does above. Set the value with <code v-pre>pulumi config set githubToken &lt;VALUE&gt; --secret</code>.
- **Environment variables**, read inside each provider method. A benefit of this approach is that if the credentials change before `pulumi destroy` runs, there is no need to first run `pulumi up` to refresh them.

The following example manages a fictional widget service through its REST API at `https://api.example.com`. It reuses the same `create`/`delete` shape as the GitHub labels example above; the only new idea is where the credential comes from — an API token read from the `WIDGET_API_TOKEN` environment variable. Each method reads the variable itself, rather than sharing a client, because the methods are serialized and run in a separate process:

<Chooser type="language" options="typescript,python" />

<Choosable type="language" values="typescript">


```typescript
import * as pulumi from "@pulumi/pulumi";

interface WidgetInputs {
    name: string;
    size: string;
}

const widgetProvider: pulumi.dynamic.ResourceProvider = {
    async create(inputs: WidgetInputs): Promise<pulumi.dynamic.CreateResult> {
        const apiKey = process.env.WIDGET_API_TOKEN;
        if (!apiKey) {
            throw new Error("the WIDGET_API_TOKEN environment variable is not set");
        }

        const response = await fetch("https://api.example.com/widgets", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name: inputs.name, size: inputs.size }),
        });
        if (!response.ok) {
            throw new Error(`failed to create widget: ${response.status} ${response.statusText}`);
        }

        const widget = await response.json();
        return { id: widget.id, outs: { ...inputs, ...widget } };
    },

    async delete(id: string, props: WidgetInputs): Promise<void> {
        const apiKey = process.env.WIDGET_API_TOKEN;
        if (!apiKey) {
            throw new Error("the WIDGET_API_TOKEN environment variable is not set");
        }

        const response = await fetch(`https://api.example.com/widgets/${id}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${apiKey}` },
        });
        if (!response.ok) {
            throw new Error(`failed to delete widget: ${response.status} ${response.statusText}`);
        }
    },
};

export class Widget extends pulumi.dynamic.Resource {
    constructor(name: string, props: WidgetInputs, opts?: pulumi.CustomResourceOptions) {
        super(widgetProvider, name, props, opts);
    }
}
```


</Choosable>

<Choosable type="language" values="python">


```python
import os
import requests
import pulumi
from pulumi.dynamic import Resource, ResourceProvider, CreateResult

class WidgetProvider(ResourceProvider):
    def create(self, inputs) -> CreateResult:
        api_key = os.environ.get("WIDGET_API_TOKEN")
        if not api_key:
            raise Exception("the WIDGET_API_TOKEN environment variable is not set")

        response = requests.post(
            "https://api.example.com/widgets",
            headers={"Authorization": f"Bearer {api_key}"},
            json={"name": inputs["name"], "size": inputs["size"]})
        response.raise_for_status()

        widget = response.json()
        return CreateResult(id_=widget["id"], outs={**inputs, **widget})

    def delete(self, id: str, props):
        api_key = os.environ.get("WIDGET_API_TOKEN")
        if not api_key:
            raise Exception("the WIDGET_API_TOKEN environment variable is not set")

        response = requests.delete(
            f"https://api.example.com/widgets/{id}",
            headers={"Authorization": f"Bearer {api_key}"})
        response.raise_for_status()

class Widget(Resource):
    def __init__(self, name, props, opts=None):
        super().__init__(WidgetProvider(), name, props, opts)
```


</Choosable>


## Forcing updates after provider code changes

When you modify the code of a dynamic provider — for example, changing the logic in `create` or `update` — Pulumi does not automatically detect the change. From Pulumi's perspective the resource's inputs haven't changed, so no update is triggered.

To force an update after changing your provider code, use one of these options:

- **Add a version input.** Include a version property in your resource inputs and increment it when you change the provider code. Pulumi sees the difference and triggers an update.
- **Use `diff` to force changes.** Implement a `diff` method that returns `{ changes: true }` when you want to force an update.
- **Delete and recreate.** Remove the resource from your program, run `pulumi up`, then add it back. This recreates the resource with the updated provider code.

## Next steps

- [Dynamic providers](/en/docs/iac/concepts/providers/dynamic-providers/) — the conceptual overview of how dynamic providers execute.
- [Function serialization](/en/docs/iac/concepts/functions/function-serialization/) — what your provider methods can and cannot capture.
- [Build a provider](/en/docs/iac/guides/building-extending/providers/build-a-provider/) — for logic you need to share across languages or teams.
