---
title: "Convert code"
description: "Pulumi convert allows you to convert Terraform, Kubernetes YAML, ARM, Bicep, and Pulumi YAML to Pulumi."
---
# Convert code to Pulumi

The `pulumi convert` command allows you to translate supported sources to the [languages that Pulumi supports](/en/docs/iac/languages-sdks/), such as Python, TypeScript, JavaScript, Go, .NET, and Java. Conversion sources are supported via [Pulumi plugins](/en/docs/iac/concepts/plugins/#converter-plugins), and include the ability to convert code from other IaC tools like Terraform and Azure Bicep. Pulumi YAML programs can also be converted to any other supported Pulumi language.

For the detailed usage of this command and options, refer to the [pulumi convert CLI documentation.](/en/docs/iac/cli/commands/pulumi_convert/)

### Supported source languages

* [YAML](/en/docs/iac/languages-sdks/yaml/)
* [Terraform](/en/docs/iac/guides/migration/migrating-to-pulumi/from-terraform/)
* [Kubernetes](/en/docs/iac/guides/migration/migrating-to-pulumi/from-kubernetes/)
* [ARM](/en/docs/iac/guides/migration/migrating-to-pulumi/from-arm/)
* [Bicep](/en/docs/iac/guides/migration/migrating-to-pulumi/from-arm/)

### Supported destination languages

* [TypeScript/JavaScript](/en/docs/iac/languages-sdks/javascript/)
* [Go](/en/docs/iac/languages-sdks/go/)
* [Python](/en/docs/iac/languages-sdks/python/)
* [.NET](/en/docs/iac/languages-sdks/dotnet/)
* [Java](/en/docs/iac/languages-sdks/java/)
* [YAML](/en/docs/iac/languages-sdks/yaml/)

### Use cases for using pulumi convert

The `pulumi convert` command is designed to address a variety of migration and conversion scenarios where IaC practices evolve alongside your project needs. Here are some common use cases:

* **Migrating from other IaC tools:** If you're looking to transition your infrastructure definitions from tools like Terraform, Bicep, or ARM templates into Pulumi.
* **Converting from Pulumi YAML:** If you started your project with Pulumi YAML and find your requirements have evolved, you can convert and take advantage of the benefits offered by popular programming languages, such as complex logic capabilities and the flexibility to create modular and reusable components.

### Additional conversion tools and resources

In addition to the converter plugins, Pulumi offers the following tools and resources:

* [Generate typed Pulumi SDKs for Kubernetes CustomResources](/en/docs/integrations/clouds/kubernetes/crd2pulumi/)
* [Migrate from AWS CloudFormation to Pulumi](/en/docs/iac/guides/migration/migrating-to-pulumi/from-cloudformation/)
