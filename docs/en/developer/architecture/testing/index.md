# Testing {#testing}

The surface area of `pulumi/pulumi` is *large*. A single release of "Pulumi"
encapsulates both a version of the deployment engine and CLI, for multiple
platforms (e.g. Linux, macOS and Windows), and a full set of language SDKs
(across TypeScript/NodeJS, Python, Go, .Net, Java, YAML, and maybe more by the
time you are reading this). Automated testing is a critical part of making sure
that things work as expected without requiring undue manual intervention. Within
the repository there are a number of different types of tests that are run as
part of the development, CI/CD and release processes.

## Code generation tests {#codegen-tests}

* [architecture/testing/unit.md](/en/developer/architecture/testing/unit)
* [From the repository root, build the Pulumi CLI and the Go, Python and Node.js language runtimes.](/en/developer/architecture/testing/integration)
* [pkg/engine/lifecycletest/README](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/pkg/engine/lifecycletest/README.md)
* [pkg/testing/pulumi-test-language/README](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/pkg/testing/pulumi-test-language/README.md)