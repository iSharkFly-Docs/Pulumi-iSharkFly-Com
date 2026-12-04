---
title: "Create a New Project | Azure"
description: "This page provides an overview of how to create a new Azure + Pulumi project."
---
# Create a New Project

Now that you have set up your environment by installing Pulumi, installing your preferred language runtime, and configuring your Azure credentials, let's get started with creating your first Pulumi program.

In this guide you will:

- Create a new Pulumi project.
- Provision a new Blob storage container.
- Add an `index.html` file to your container.
- Serve the `index.html` as a static website.
- Destroy the resources you've provisioned.

To get started, first create a new directory and project.

<Chooser type="language" options="typescript,python,go,csharp" />

<Choosable type="language" values="typescript">

```bash
$ mkdir quickstart && cd quickstart
$ pulumi new azure-typescript
```

</Choosable>
<Choosable type="language" values="python">

```bash
$ mkdir quickstart && cd quickstart
$ pulumi new azure-python
```

</Choosable>
<Choosable type="language" values="csharp">

```bash
$ mkdir quickstart && cd quickstart
$ pulumi new azure-csharp
```

</Choosable>
<Choosable type="language" values="go">

```bash
# from within your $GOPATH
$ mkdir quickstart && cd quickstart
$ pulumi new azure-go
```

</Choosable>

The [`pulumi new`](https://www.pulumi.com/docs/reference/cli/pulumi_new/) command creates a new Pulumi project with some basic scaffolding based on the cloud and language specified.

<div class="note note-info">
<div class="note-heading">
<span>Note</span>
</div>
<div class="note-body">
<p>
If this is your first time running <code>pulumi new</code> or most other <code>pulumi</code> commands,
you will be prompted to log in to the <a href="https://app.pulumi.com" target="_blank">Pulumi service</a>.
The <a  href="/docs/reference/cli/">Pulumi CLI</a> works in tandem with the Pulumi service
in order to deliver a reliable experience. It is free for individual use, with
<a href="https://www.pulumi.com/pricing/" target="_blank"> features available for teams</a>. Hitting <code>ENTER</code> at
the prompt opens up a web browser allowing you to either sign in or sign up.
</p>
</div>
</div>

After logging in, the CLI will proceed with walking you through creating a new project.

First, you will be asked for a project name and description. Hit `ENTER` to accept the default values or specify new values.

Next, you will be asked for the name of a stack. Hit `ENTER` to accept the default value of `dev`.

For Azure projects, you will be prompted for the Azure location. You can accept the default value of `WestUS` or choose another location.

To list all available locations, use the `az account list-locations` command.

```bash
$ az account list-locations --output table
```

You can then change the region for your stack by using the `pulumi config set` command as shown below:

```bash
pulumi config set azure-native:location eastus
```

> What are [projects](/docs/intro/concepts/project/) and [stacks](/docs/intro/concepts/stack/)? Pulumi projects and stacks let you organize Pulumi code. Consider a Pulumi _project_ to be analogous to a GitHub repo---a single place for code---and a _stack_ to be an instance of that code with a separate configuration. For instance, _Project Foo_ may have multiple stacks for different development environments (Dev, Test, or Prod), or perhaps for different cloud configurations (geographic region for example). See [Organizing Projects and Stacks](/docs/guides/organizing-projects-stacks/) for some best practices on organizing your Pulumi projects and stacks.

<Choosable type="language" values="typescript">

After some dependency installations from `npm`, the project and stack will be ready.

</Choosable>

<Choosable type="language" values="python">

After the command completes, the project and stack will be ready.

</Choosable>

<Choosable type="language" values="go">

After the command completes, the project and stack will be ready.

</Choosable>

<Choosable type="language" values="csharp,fsharp,visualbasic">

After the command completes, the project and stack will be ready.

</Choosable>

Next, we'll review the generated project files.

