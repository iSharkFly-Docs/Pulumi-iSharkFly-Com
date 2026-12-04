---
title: "Pulumi packages"
description: "Pulumi Packages enable you to write infrastructure abstractions once and make them available for use in any Pulumi language."
---
# Pulumi packages

Pulumi Packages are the core technology that enables Pulumi [resources](/en/docs/iac/concepts/resources/), [components](/en/docs/iac/concepts/components/), and [functions](/en/docs/iac/concepts/functions/) to be defined once and used in all Pulumi languages.

## How packages work

Pulumi packages consist of two parts that allow them to be consumed in any Pulumi language:

1. **The [provider plugin](/en/docs/iac/concepts/plugins/#resource-plugins)** which contains Pulumi code and can be written in any language Pulumi supports. The provider plugin contains custom resources, functions, and components. Custom resources define CRUD operations for infrastructure resources. Functions query cloud providers for resource data. Components encapsulate custom resources or other components into reusable abstractions.
1. **An SDK** in the language of the consuming program, which is generated from the provider's schema file. SDKs may be published and hosted on package feeds (npm, PyPI, etc.) or they may be generated locally by the Pulumi CLI (in combination with the package schema) when the package is added to your Pulumi program.

## Consuming packages

You can add Pulumi packages to your program in two ways:

- **Packages with published SDKs**: Use your language's standard package manager. Each [Pulumi Registry](https://www.pulumi.com/registry/) package's Installation & Configuration page lists the package name for each language ([example](https://www.pulumi.com/registry/packages/aws/installation-configuration/)).
- **Local SDKs**: Use [`pulumi package add`](/docs/iac/cli/commands/pulumi_package_add/), which generates an SDK locally and adds a reference to `Pulumi.yaml`. This is used for components, Terraform providers, and other packages without published SDKs. For a Registry package that doesn't have published SDKs, the package's main page shows how to generate an SDK ([example](https://www.pulumi.com/registry/packages/honeycombio/#generate-provider)).

### Installing packages

To install all dependencies, use [`pulumi install`](/docs/iac/cli/commands/pulumi_install/). This is the recommended approach because it handles both standard package manager dependencies (from `package.json`, `requirements.txt`, etc.) and any local SDKs defined in `Pulumi.yaml` in a single command.

Run `pulumi install` when:

- Setting up a project after cloning from source control
- Adding or updating packages
- Ensuring all team members have the same dependencies

### Adding local SDKs

For packages without published SDKs, called [local SDKs](/en/docs/iac/guides/building-extending/packages/local-sdks/), use the [`pulumi package add`](/docs/iac/cli/commands/pulumi_package_add/) command. This downloads the provider plugin, generates a local SDK in your language, and adds the package to your `Pulumi.yaml`:

```bash
# Example: Add a Terraform provider
pulumi package add terraform-provider hashicorp/random

# Example: Add a component from a git repository
pulumi package add example.com/org/repo.git/path@version
```


::: info
Running `pulumi package add` registers the package in your `Pulumi.yaml` file. You should commit this file to source control so that your teammates can run `pulumi install` to install the same packages after cloning the repository.
:::


Some common use cases for local SDKs include:

1. Using the [Any Terraform provider](https://www.pulumi.com/registry/packages/terraform-provider/) to generate a local SDK for a Terraform provider. (This feature allows you to consume any Terraform provider in a Pulumi program.)
1. Using the [Azure Native provider](https://www.pulumi.com/registry/packages/azure-native/) to [generate a local SDK for a specific version of the Azure API](https://www.pulumi.com/registry/packages/azure-native/version-guide/#accessing-any-api-version-via-local-packages).
1. Consuming a Pulumi component published in [Pulumi IDP](/en/docs/idp/), or directly via a Git reference.

### Runtime requirements

Consuming a Pulumi package may have additional runtime requirements, which differ by the language the package is written in:

- TypeScript packages require the Node.js runtime.
- Python packages require a Python interpreter.
- Go packages do not require a runtime if they are compiled. If they are referenced via source (for example, a Pulumi component published via Pulumi IDP), they require a compatible version of the Go language to be installed.
- .NET packages do not require a runtime if they are compiled as runtime-included binaries, which is Pulumi's recommended approach. .NET packages compiled as runtime-dependent binaries require a runtime.
- Java packages require a JVM runtime.
- YAML packages do not have any specific runtime requirements.


::: info
Packages in the Pulumi Registry are typically written in Go and are compiled, and therefore do not require a runtime. This includes all packages for popular cloud and SaaS providers.
:::


## Upgrading packages

How you upgrade a Pulumi package depends on whether the package has published SDKs or uses locally generated SDKs.

### Upgrading published SDK packages

For packages with published SDKs, use your language's standard package manager to upgrade:

<Chooser type="language" options="typescript,python,go,csharp" />
<Choosable type="language" values="typescript">


```bash
npm install @pulumi/aws@latest
```


</Choosable>
<Choosable type="language" values="python">


```bash
pip install --upgrade pulumi-aws
```


</Choosable>
<Choosable type="language" values="go">


```bash
# Replace v7 with the major version used in your go.mod
go get github.com/pulumi/pulumi-aws/sdk/v7@latest
```


</Choosable>
<Choosable type="language" values="csharp">


```bash
dotnet add package Pulumi.Aws
```


</Choosable>


Check each package's page in the [Pulumi Registry](https://www.pulumi.com/registry/) for the latest version and any upgrade notes.

### Upgrading local SDKs

For [local SDKs](/en/docs/iac/guides/building-extending/packages/local-sdks/) (packages added with `pulumi package add`), re-run the `pulumi package add` command with the desired version:

```bash
# Upgrade a Terraform provider to a specific version
pulumi package add terraform-provider hashicorp/random 3.7.1

# Upgrade a component from a git repository to a new tag
pulumi package add example.com/org/repo.git/path@v2.0.0
```

This regenerates the SDK and updates the package entry in your `Pulumi.yaml` file. After upgrading, run `pulumi install` to install the updated dependencies.

To check which versions of local SDKs your project currently uses, inspect the `packages` section of your `Pulumi.yaml` file.

For more details, see [Updating local SDKs](/en/docs/iac/guides/building-extending/packages/local-sdks/#updating-local-sdks).

## Authoring packages

Package authoring usually falls into one of two cases, each covered in its own section below:

1. You are authoring a Pulumi component to be shared within your team, organization, or by anyone in the Pulumi community.
1. You are authoring a Pulumi provider that allows your package's consumers to manage resources for a cloud or SaaS provider. (You might optionally publish this provider in the Pulumi Registry if you intend it for public consumption.)

### Authoring a component for distribution

If you are authoring a Pulumi component to be shared within your team or organization, you will need to decide whether to use local SDKs or publish SDKs. **Most component authors will want consumers to use local SDKs** for the following reasons:

- Publishing SDKs requires significant overhead: your CI/CD process will need to generate SDKs for all Pulumi languages (or at least all the languages your package consumers will use) and you will need package feeds to host those published SDKs.
- If you are authoring **components only** (not custom resources), you can write them in TypeScript, Python, Go, .NET, or Java and distribute them as a [source-based plugin package](/en/docs/iac/guides/building-extending/packages/source-based-plugin/). Pulumi introspects the package to generate a consumer-side SDK in any language, inferring the schema from your types automatically—you do **not** need the [Pulumi Go Provider SDK](/en/docs/iac/guides/building-extending/packages/pulumi-go-provider-sdk/) to do this. By default consumers generate a local SDK at `pulumi package add` time, but you can also [pre-publish SDKs](/en/docs/iac/guides/building-extending/packages/source-based-plugin/#pre-publishing-language-sdks) to language registries (npm, PyPI, etc.) from any authoring language. Pre-publishing adds CI/CD and package-feed overhead, so for components it's usually not worth the effort compared to using local SDKs.

For an example of building a component, see [Build a Component](/en/docs/iac/guides/building-extending/components/build-a-component/).


::: info
You can author a Pulumi package in any language, create a hand-authored schema, then generate and publish SDKs from that schema. However, this approach requires significant effort to manage at scale, as you'll need to maintain the schema manually and ensure it stays synchronized with your provider code.
:::


However, publishing SDKs—and, in some cases, compiling your component to a binary with the [Pulumi Go Provider SDK](/en/docs/iac/guides/building-extending/packages/pulumi-go-provider-sdk/)—might work better when:

- If the component is intended for internal use and your organization has security policies that restrict the ability of developers to install software on their devices (specifically, a required runtime for your package), writing your component in Go and publishing it as a binary with published SDKs hosted in an internal package feed will make it easier for consumers to use your package.
- If you are intending to publish your component(s) in the Pulumi Registry for general public consumption, writing your component in Go and publishing it as a binary with SDKs in the standard public package feeds (such as npm and PyPI) gives consumers the smoothest experience, since they add your package like any other dependency. Published SDKs are preferred but not required: a consumer can always run `pulumi package add` to generate a local SDK from your package's schema.
- Your team is comfortable writing and maintaining code in Go.
- Your organization already has the package feeds necessary to host SDKs in all languages that might consume the component.

### Authoring a Pulumi provider

If you are authoring a Pulumi provider that allows consumers to manage resources for a new cloud or SaaS provider, you should author your provider in Go using the [Pulumi Go Provider SDK](/en/docs/iac/guides/building-extending/packages/pulumi-go-provider-sdk/).

For a guide to authoring your provider, see [Build a Provider](/en/docs/iac/guides/building-extending/providers/build-a-provider/). For a guide to publishing your provider in the Pulumi Registry, see [Publishing Pulumi Packages](/en/docs/iac/guides/building-extending/packages/publishing-packages/).
