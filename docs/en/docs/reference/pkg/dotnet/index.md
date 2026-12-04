---
title: "Pulumi .NET SDK API Reference"
description: "API reference for the Pulumi .NET SDK (Pulumi) for C#, F#, and VB, including the Pulumi.FSharp and Pulumi.Automation packages."
---
# Pulumi .NET SDK API Reference

### General Purpose Packages

The Pulumi SDK package is used for accessing the core programming model around resources, configuration, and other components
directly. Additional general purpose packages can be used across all cloud platforms:

* [**Pulumi SDK** (`Pulumi`)](/docs/reference/pkg/dotnet/pulumi/pulumi.html)
* [**Pulumi F# SDK** (`Pulumi.FSharp`)](/docs/reference/pkg/dotnet/pulumi.fsharp/pulumi.fsharp.html)
* [**Pulumi Automation API SDK** (`Pulumi.Automation`)](/docs/reference/pkg/dotnet/pulumi.automation/pulumi.automation.html)
* [**Pulumi Cloud SDK** (`Pulumi.Cloud.Sdk`)](/docs/reference/pkg/dotnet/cloud-sdk/pulumi.cloud.sdk/pulumi.cloud.sdk.html): for calling the [Pulumi Cloud REST API](/en/docs/reference/cloud-rest-api/) from your own code. See [Pulumi Cloud SDK](/en/docs/administration/concepts/cloud-sdk/) for an overview.

## Related guides and concepts

- [C#, F#, and VB (.NET) language guide](/en/docs/iac/languages-sdks/dotnet/): install, set up a project, and write your first program.
- [Inputs and outputs](/en/docs/iac/concepts/inputs-outputs/): how resource values flow through a program.
- [Resources](/en/docs/iac/concepts/resources/), [configuration](/en/docs/iac/concepts/config/), [secrets](/en/docs/iac/concepts/secrets/), and [stacks](/en/docs/iac/concepts/stacks/): the core programming model.
- [Automation API](/en/docs/iac/concepts/automation-api/): run Pulumi programmatically from your own code. The `Pulumi.Automation` package listed above provides it for .NET.
- [Pulumi Registry](https://www.pulumi.com/registry/): API documentation for cloud provider packages such as [AWS](https://www.pulumi.com/registry/packages/aws/api-docs/), [Azure Native](https://www.pulumi.com/registry/packages/azure-native/api-docs/), and [Kubernetes](https://www.pulumi.com/registry/packages/kubernetes/api-docs/).

## Other SDK references

- [Python SDK reference](/en/docs/reference/pkg/python/)
- [Node.js SDK reference](/en/docs/reference/pkg/nodejs/)
- [Go SDK reference](https://pkg.go.dev/github.com/pulumi/pulumi/sdk/v3/go/pulumi) on pkg.go.dev
- [Java language guide](/en/docs/iac/languages-sdks/java/)
