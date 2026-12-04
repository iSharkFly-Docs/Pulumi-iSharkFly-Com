---
title: "Before You Begin | AWS"
description: "This page provides an overview on how to get started with Pulumi when starting an AWS project."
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

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript,typescript">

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

Finally, configure Pulumi with AWS.

### Configure Pulumi to access your AWS account

Pulumi requires cloud credentials to manage and provision resources. You must use an IAM user account that has **Programmatic access** with rights to deploy and manage resources handled through Pulumi. In this guide, your IAM user must have the `s3:CreateBucket` IAM policy action granted.

If you have previously <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-install.html" target="_blank">installed</a> and <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-configure.html" target="_blank">configured</a> the AWS CLI, Pulumi will respect and use your configuration settings.

If you do not have the AWS CLI installed or plan on using Pulumi from within a CI/CD pipeline, <a href="https://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys" target="_blank">retrieve your access key ID and secret access key</a> and then set the `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` environment variables on your workstation.

<Chooser type="os" options="linux,macos,windows" />

<Choosable type="os" values="linux">

```bash
$ export AWS_ACCESS_KEY_ID=<YOUR_ACCESS_KEY_ID>
$ export AWS_SECRET_ACCESS_KEY=<YOUR_SECRET_ACCESS_KEY>
```

</Choosable>

<Choosable type="os" values="macos">

```bash
$ export AWS_ACCESS_KEY_ID=<YOUR_ACCESS_KEY_ID>
$ export AWS_SECRET_ACCESS_KEY=<YOUR_SECRET_ACCESS_KEY>
```

</Choosable>

<Choosable type="os" values="windows">

```powershell
> $env:AWS_ACCESS_KEY_ID = "<YOUR_ACCESS_KEY_ID>"
> $env:AWS_SECRET_ACCESS_KEY = "<YOUR_SECRET_ACCESS_KEY>"
```

</Choosable>

For additional information on setting and using AWS credentials, see [AWS Setup](/docs/intro/cloud-providers/aws/setup/).

Next, you'll create a new project.

