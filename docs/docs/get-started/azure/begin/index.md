---
title: "Before You Begin | Azure"
description: "This page provides an overview on how to get started with Pulumi when starting an Azure project."
---
# Before You Begin

Before you get started using Pulumi, let's run through a few quick steps to ensure your environment is set up correctly.

### Install Pulumi

<Chooser type="os" options="macos,linux,windows" />
<Choosable type="os" values="macos">
<p>Install Pulumi on macOS through <a href="https://brew.sh/" target="_blank" rel="noopener">Homebrew</a>:</p>
<div class="highlight">
<pre class="chroma"><code class="language-bash" data-lang="bash">$ brew install pulumi</code></pre>
</div>
</Choosable>
<Choosable type="os" values="linux">
<p>Install Pulumi on Linux by running the installation script:</p>
<div class="highlight">
<pre class="chroma"><code class="language-bash" data-lang="bash">$ curl -fsSL https://get.pulumi.com | sh</code></pre>
</div>
</Choosable>
<Choosable type="os" values="windows">
<p>Install Pulumi on Windows using elevated permissions through the <a href="https://chocolatey.org" target="_blank" rel="noopener">Chocolatey package manager</a>:</p>
<div class="highlight">
<pre class="chroma"><code class="language-bat" data-lang="bat"><span class="p">&gt;</span> choco install pulumi</code></pre>
</div>
::: info 注意
All Windows examples in this tutorial assume you are running in PowerShell.
:::
</Choosable>
<p>
<i>For alternative installation instructions (e.g. script-based installation, binaries, etc.) or troubleshooting, see
<a href="/docs/get-started/install/" target="_blank" rel="noopener">Download and Install</a>.</i>
</p>

Next, install the required language runtime, if you have not already.

### Install Language Runtime

#### Choose Your Language

<Chooser type="language" options="typescript,python,go,csharp" />

<Choosable type="language" values="typescript">

<p class="mt-4">
Install <a href="https://nodejs.org/en/download/" target="_blank">Node.js</a>.
</p>
<div class="note note-info" role="alert">
<div class="note-heading">
<span>Note</span>
</div>
<div class="note-body">
<p>
If you're having trouble setting up Node.js up on your machine, see <a
href="https://nodejs.org/en/download/package-manager/">Installing
Node.js via Package Manager</a> for alternative installation options.
</p>
</div>
</div>

</Choosable>

<Choosable type="language" values="python">

<p class="mt-4">
Install
<a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python version 3.6 or later</a>.
To reduce potential issues with setting up your Python environment on Windows or macOS, you should install Python through the official Python installer.
</p>
<div class="note note-info" role="alert">
<div class="note-heading">
<span>Note</span>
</div>
<div class="note-body">
<p>
<code>pip</code> is required to install dependencies. If you installed Python from source, with an installer
from <a href="https://python.org/" target="_blank" rel="noopener">python.org</a>, or via
<a href="https://brew.sh/" target="_blank" rel="noopener">Homebrew</a> you should already have <code>pip</code>.
If Python is installed using your OS package manager, you may have to install <code>pip</code> separately,
see <a href="https://packaging.python.org/guides/installing-using-linux-tools/" target="_blank" rel="noopener">
Installing pip/setuptools/wheel with Linux Package Managers</a>. For example, on Debian/Ubuntu you must run
<code>sudo apt install python3-venv python3-pip</code>.
</p>
</div>
</div>
<div class="note note-info" role="alert">
<div class="note-heading">
<span>Note</span>
</div>
<div class="note-body">
<p>
If you're having trouble setting up Python on your machine, see
<a href="https://realpython.com/installing-python/">Python
3 Installation & Setup Guide</a> for detailed installation instructions on
various operating systems and distributions.
</p>
</div>
</div>

</Choosable>

<Choosable type="language" values="go">

<p class="mt-4">
Install <strong><a href="https://golang.org/doc/install" target="_blank">Go</a></strong>. <br/>
</p>

</Choosable>

<Choosable type="language" values="csharp,fsharp,visualbasic">

<p class="mt-4">
Install <a href="https://dotnet.microsoft.com/download" target="_blank" rel="noopener">.NET Core 3.1 SDK or later</a>.
</p>
<div class="note note-info" role="alert">
<div class="note-heading">
<span>Note</span>
</div>
<div class="note-body">
<p>
Pulumi will need the <code>dotnet</code> executable in order to build and run your Pulumi .NET
application. Ensure that the <code>dotnet</code> executable can be found on your path after
installation.
</p>
</div>
</div>

</Choosable>

Finally, configure Pulumi with Microsoft Azure.

### Configure Pulumi to access your Microsoft Azure account

Pulumi requires cloud credentials to manage and provision resources. Pulumi can authenticate to Azure using a user account or service principal that has **Programmatic access** with rights to deploy and manage your Azure resources.

::: info 注意
Pulumi relies on the Azure SDK to authenticate requests from your computer to Azure. Your credentials are never sent to pulumi.com.

:::

In this guide, you will need a user account with permissions to create and populate Blob storage containers and provide anonymous access to a Blob file.

When developing locally, we recommend that you install the [Azure CLI](https://docs.microsoft.com/en-us/cli/azure/install-azure-cli) and then authorize access with a user account.

```bash
az login
```

After successfully logging in, you are ready to go.

::: info 注意
The Azure CLI, and thus Pulumi, will use the default subscription for the account. You can change the active subscription with the [`az account set`](https://docs.microsoft.com/en-us/cli/azure/account?view=azure-cli-latest#az_account_set) command.

:::

For additional information on authenticating with Azure, or to login with a service principal, see [Azure Setup](/docs/intro/cloud-providers/azure/setup/).

Next, you'll create a new project.

