# Providers {#providers}

The term "provider" can mean different things in different contexts. When we
talk about Pulumi programs, we often talk about *provider resources* such as
that provided by the `aws.Provider` class in the `@pulumi/aws` NodeJS/TypeScript
package. Or, we might simply mean a cloud provider, such as AWS or GCP. In the
context of the wider Pulumi architecture though, a provider (specifically, a
*resource provider*) is a Pulumi [plugin](/en/developer/architecture/plugins#plugins) that implements [a
standardized gRPC interface](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L30) for handling
communication with a third-party service (usually a cloud service, such as AWS,
GCP, or Azure):

* *Configuration* methods are designed to allow a consumer to configure a
  provider instance in some way. The [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L137)
  call is the most common example of this, allowing a caller to e.g. specify the
  AWS region that a provider should operate in.
  [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L65) is a similar method that operates
  at a higher level, allowing a caller to influence more deeply how a provider
  works (see [the section on parameterized providers](/en/developer/architecture/providers/parameterized#parameterized-providers)
  for more).
* *Schema* endpoints allow a caller to interrogate the resources and functions
  that a provider exposes. The [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L68) method
  returns a provider's schema, which includes the set of resources and functions
  that the provider supports, as well as the properties and inputs that each
  resource and function expects. This is the primary driver for the various code
  generation processes that Pulumi uses, such as that underpinning SDK
  generation.
* *Lifecycle* methods expose the typical [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L174),
  [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L179), [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L186),
  and [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L191) (CRUD) operations that allow clients
  to manage provider resources. The [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L157),
  [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L164), and
  [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L207) methods also fall into this category,
  as discussed in [resource registration](/en/developer/architecture/deployment-execution/resource-registration#resource-registration).
* *Functions* can be invoked on a provider through the
  [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L140) call, or on specific resources by using
  the [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L143) operation. Functions are typically
  used to perform operations that don't fit into the CRUD model, such as
  retrieving a list of availability zones, or available regions, etc.

While any program which implements the [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L30) interface
can be interfaced with by the Pulumi engine, in practice most Pulumi providers
are built in a handful of ways:

* *Bridged providers* wrap a Terraform provider using the [Pulumi Terraform
  bridge](https://github.com/pulumi/pulumi-terraform-bridge). The majority of
  Pulumi providers are built in this way.
* The [`pulumi-go-provider`](https://github.com/pulumi/pulumi-go-provider)
  library provides a high-level API for writing a provider in Go, without having
  to worry about low-level gRPC details.
* *Dynamic providers* can be written as part of a Pulumi program. They are
  discussed in more detail [in their own section of this
  documentation](/en/developer/architecture/providers/dynamic#dynamic-providers).
* Each language SDK provides a `provider` package that offers low-level
  primitives for writing a provider in that language (e.g.
  [pulumi#sdk/nodejs/provider](https://github.com/pulumi/pulumi/blob/master/sdk/nodejs/provider) for NodeJS,
  [pulumi#sdk/python/lib/pulumi/provider](https://github.com/pulumi/pulumi/blob/master/sdk/python/lib/pulumi/provider) for Python, and
  [pulumi#sdk/go/pulumi/provider](https://github.com/pulumi/pulumi/blob/master/sdk/go/pulumi/provider) for Go). These packages are in varying
  states of completeness and neatness and are generally only used for building
  [component providers](/en/developer/architecture/providers/components#component-providers).

A provider binary is typically named `pulumi-resource-<provider-name>`;
`pulumi-resource-aws` is one example. The following pages provide more
information on the various types of providers, their modes of operation, and
their implementation:

* [The built-in provider](/en/developer/architecture/providers/built-in)
* [Default providers](/en/developer/architecture/providers/default)
* [Component providers](/en/developer/architecture/providers/components)
* [Dynamic providers](/en/developer/architecture/providers/dynamic)
* [Parameterized Providers](/en/developer/architecture/providers/parameterized)
* [Resource Provider Implementer's Guide](/en/developer/architecture/providers/implementers-guide)