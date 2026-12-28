# The built-in provider {#built-in-provider}

The built-in provider is a special provider that is always available to Pulumi
programs (see [](https://github.com/pulumi/pulumi/blob/master/pkg/resource/deploy/builtins.go) for its
definition and [](https://github.com/pulumi/pulumi/blob/34d2aa32b0a3e41a13e49d83ae48e498459ef96a/pkg/resource/deploy/deployment.go#L489) for its
injection into deployments as part of the provider registry). It is used to
manage resources and functionality that are core to the Pulumi programming
model, such as [stack
references](https://www.pulumi.com/tutorials/building-with-pulumi/stack-references/)
and rehydrating [resource references](/en/developer/architecture/types/#res-refs). It exposes the `pulumi` package
and provider instances thus belong to the package `pulumi:providers:pulumi`.
