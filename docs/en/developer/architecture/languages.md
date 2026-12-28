<a id="language-hosts"></a>

# Language hosts {#languages}

*Language hosts*, or *language runtimes*, are the means by which Pulumi is able
to support a variety of programming languages. Officially, the term "language
host" refers to the combination of two parts:

* A runtime, which is a Pulumi [plugin](/en/developer/architecture/plugins#plugins) that exposes the ability to
  execute programs written in a particular language according to a [standardized
  gRPC interface](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/language.proto#L29). The plugin will be named
  `pulumi-language-<language>` (e.g. `pulumi-language-nodejs` for NodeJS, or
  `pulumi-language-python` for Python).
* An SDK, which is a set of libraries that provide the necessary abstractions
  and utilities for writing Pulumi programs in that language (e.g.
  `@pulumi/pulumi` in NodeJS, or `pulumi` in Python).

Often however, the term "language host" is used to refer to the runtime alone.
Aside from providing the ability to [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/language.proto#L61) programs,
the runtime also supports a number of other operations:

* *Code generation* methods enable callers to generate both [SDKs](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/pkg/codegen/sdks.md)
  ([](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/language.proto#L113)) and [programs](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/pkg/codegen/programs.md)
  ([](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/language.proto#L109)) in the language.
* *Query* endpoints allow callers to calculate the set of language-specific
  dependencies ([](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/language.proto#L87)) or Pulumi
  plugins ([](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/language.proto#L44)) that might be
  required by a program.
* The *[](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/language.proto#L120)* method allows callers to package up
  bundles of code written in the language into a format suitable for consumption
  by other code (for instance, packaging an SDK for use as a dependency, or
  packaging a program for execution).
