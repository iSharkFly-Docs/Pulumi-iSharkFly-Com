---
title: "Python"
description: "An overview of how to use Python for infrastructure as code on any cloud (AWS, Azure, GCP, Kubernetes, etc.)."
---
# Python

<img src="/logos/tech/logo-python.svg" align="right" width="150" style="padding:8px; margin-top: -64px">

Pulumi supports programs written in Python 3. Python version 3.6 or later is required.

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

## Getting Started

The fastest way to get started with Pulumi Python is by using a template.  From an empty directory in which you'd like to create a new project:

```bash
$ mkdir myproject && cd myproject
$ pulumi new python
```

This creates a `Pulumi.yaml` file, containing minimal metadata about your project (including a name and description, which you may wish to change), a `requirements.txt` file, where you will specify your dependencies (see [Using Pulumi PyPI Packages](#pypi-packages) below), and a `__main__.py` file, containing your program.

::: info 注意
Although the template uses a very simple package structure, by placing `__main__.py` in the root directory, Pulumi fully supports [properly modularized Python programs](http://docs.python-guide.org/en/latest/writing/structure/) and `setup.py` files.  This is important if you ever decide to turn your Pulumi program into a library.

:::

::: info 注意
Pulumi looks for a `python3` executable to use on `PATH`. If not found, it looks for a `python` executable. It expects the executable it finds to refer to Python 3.6 or above. This can be overridden by explicitly setting the `PULUMI_PYTHON_CMD` environment variable to the name of the Python executable to use.

:::

## Pulumi Programming Model

The Pulumi programming model includes a core concept of `Input` and `Output` values, which are used to track how outputs of one resource flow in as inputs to another resource.  This concept is important to understand when getting started with Python and Pulumi, and the [Inputs and Outputs](/docs/intro/concepts/inputs-outputs/) documentation is recommended to get a feel for how to work with this core part of Pulumi in common cases.

## Using Pulumi PyPI Packages {#pypi-packages}

### Virtual Environments

It is not required, but we recommend using a virtual environment to isolate the dependencies of your projects and ensure reproducibility between machines.

As of Pulumi 2.4.0, new Python projects created with `pulumi new` will have a virtual environment created in a `venv` directory with required dependencies from `requirements.txt` installed in it, and Pulumi will automatically use this virtual environment when running the program.

This behavior is controlled by the following `virtualenv` `runtime` option in `Pulumi.yaml`:

```yaml
runtime:
  name: python
  options:
    virtualenv: venv
```

`virtualenv` is the path to a virtual environment to use.

Existing Python projects can opt-in to using the built-in virtual environment support by setting the `virtualenv` option. To manually create a virtual environment and install dependencies, run the following commands in your project directory:

<Chooser type="os" options="macos,windows,linux" />

<Choosable type="os" values="macos">

```bash
$ python3 -m venv venv
$ venv/bin/pip install -r requirements.txt
```

</Choosable>

<Choosable type="os" values="linux">

```bash
$ python3 -m venv venv
$ venv/bin/pip install -r requirements.txt
```

</Choosable>

<Choosable type="os" values="windows">

```bat
> python -m venv venv
> venv\Scripts\pip install -r requirements.txt
```

</Choosable>

If you prefer to manage the virtual environment on your own (for example, using a tool like [Pipenv](https://github.com/pypa/pipenv)), you can delete the local `venv` directory and unset the `virtualenv` option in `Pulumi.yaml`:

```yaml
runtime: python
```

When managing the virtual environment on your own, you'll need to run any `pulumi` commands (such as `pulumi up`) from an activated virtual environment shell (or, if using a tool like [Pipenv](https://github.com/pypa/pipenv), prefix any `pulumi` commands with `pipenv run pulumi ...`).

### Adding a new dependency {#packages}

There are many [Pulumi Python packages](/docs/reference/pkg/) available.

To install a new dependency in the virtual environment, add an entry to `requirements.txt`, and run the following in your project directory:

<Chooser type="os" options="macos,windows,linux" />

<Choosable type="os" values="macos">

```bash
$ venv/bin/pip install -r requirements.txt
```

</Choosable>

<Choosable type="os" values="linux">

```bash
$ venv/bin/pip install -r requirements.txt
```

</Choosable>

<Choosable type="os" values="windows">

```bat
> venv\Scripts\pip install -r requirements.txt
```

</Choosable>

