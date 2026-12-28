# Deployment execution {#deployments}

The Pulumi engine is responsible for orchestrating *deployments*. A deployment
typically comprises a single *operation*, such as an update or destroy, though
it may conceptually execute more than one (if `--refresh` is passed to an
`up`, for example). Internally, a deployment is an event-driven process whose
lifecycle looks roughly as follows:

* The engine starts and collects necessary configuration values to construct a
  deployment (the stack to operate on, whether it should continue when it
  encounters errors, and so on).
* As part of this process, the engine decides upon a *source* that will provide
  events to drive the deployment. Events represent things like resources that
  need to be managed ("I want to declare an S3 bucket"), or functions that need
  to be called ("I want to look up the EC2 instance with this ID").
* Once the deployment has been instantiated and configured with a source, the
  engine *iterates* over the source and the events it provides in order to drive
  the deployment.
* [Resource events](/en/developer/architecture/deployment-execution/resource-registration#resource-registration) result in [steps](/en/developer/architecture/deployment-execution/resource-registration#step-generation), which
  correspond to actions that must be taken in order to arrive at the desired
  state for a given resource -- e.g. by calling a [provider](/en/developer/architecture/providers/#providers)
  [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/provider.proto#L174) method in order to create a new
  resource.
* When all steps have been executed, the (hopefully desired)
  [state](/en/developer/architecture/deployment-execution/state#state-snapshots) of the infrastructure is persisted to the configured
  backend and the deployment is completed.

The choice of source depends on the operation.

## Operations that do not always execute the program

`refresh` and `destroy` operations historically did not result in program execution.
Whether or not this is desirable/useful arguably depends on the context, but as
far as the implementation is concerned at present, these operations are driven
as follows:

* `destroy` uses a *null source*
  ([pulumi#pkg/resource/deploy/source_null.go](https://github.com/pulumi/pulumi/blob/master/pkg/resource/deploy/source_null.go)), which simply returns no
  events. This effectively simulates an empty program, which is exactly what
  we'd write if we wanted to destroy all our resources.
* `refresh` uses an *error source*
  ([pulumi#pkg/resource/deploy/source_error.go](https://github.com/pulumi/pulumi/blob/master/pkg/resource/deploy/source_error.go)), which returns an error
  event if it is iterated. This is to capture the invariant that a `refresh`
  operation should not consult its source, since it is only concerned with
  changes in the various providers, and not the program.
  As such it doesn't call into the step generator, instead it just creates a RefreshStep for
  each resource in state, sends them all in parallel to the step executor and then re-writes the
  state snapshot to handle any deletions.

Both these operations now take a `--run-program` option, which currently defaults to false. When set to true
these operations will run the step generator in either `destroy` or `refresh` mode. This changes how the step
generator generates steps for custom resources. Note that providers and component resources behave similarly
in `destroy`, `refresh`, and `up`.

In `refresh` mode the step generator generates a `RefreshStep` or `SkippedCreateStep` for each custom
resource. `SkippedCreateStep` is generated for custom resources that aren't currently in state, as we're doing
a refresh we can't actually create them so we treat them similarly to when running with `--target`. Component
resources and providers are created and updated as if `up` had been run. Note that while we could have
`refresh` also delete removed providers and components, currently it just leaves them in state as is. The
means things like stack outputs get fully updated by the operation.

In `destroy` mode the step generator initially generates a `SameStep` or `SkippedCreateStep` for each custom
resource. This is so the resource registration is returned to the program with the current state of the
resource. It wouldn't be useful for the program to get the post-delete state of nothing. Component resources
and providers are created and updated as if `up` had been run. However at the end of the program the
step generator generates `DeleteStep`s for everything even though we've already done other steps for them.
This differs from a normal run of the step generator where it would only generate `DeleteStep`s for resources
that had not yet had any other step generated for them.

## Operations that execute the program

For `preview` and `update` operations, the Pulumi program specifies the desired
state of a user's infrastructure in a manner idiomatic to the language in which
the program is written, e.g. `new Resource(...)` in TypeScript, or
`Resource(...)` in Python. When performing these operations, the engine
instantiates an *evaluation source*
([pulumi#pkg/resource/deploy/source_eval.go](https://github.com/pulumi/pulumi/blob/master/pkg/resource/deploy/source_eval.go)) that boots up a language
host to run the program. The classes, function calls, and so on exposed by the
particular language SDK are implemented using gRPC calls under the hood that
enable communication between the language host and the engine. Specifically:

* [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L29) is the primary interface used to manage
  resources. A resource monitor supports [registering
  resources](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L46), [reading
  resources](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L44), [invoking
  functions](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L42), and many more operations key to
  the operation of a Pulumi program. An evaluation source contains a
  `ResourceMonitor` instance that enqueues events to be returned when it is
  iterated over, so the deployment ends up being driven by the program
  evaluation.
* [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/codegen/loader.proto#L23) provides methods for loading schemata.
* [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/engine.proto#L27) exposes auxiliary operations that are not specific to a
  particular resource, such as [logging](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/engine.proto#L29) and [state
  management](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/engine.proto#L36).
* [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/callback.proto#L22) allows callers to [execute
  functions](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/callback.proto#L24) in the language host, such as
  [transforms](https://www.pulumi.com/docs/concepts/options/transforms/), which
  are specified as part of the program but whose execution is driven by the
  engine.

The engine hosts services implementing `ResourceMonitor`, `Loader`, and
`Engine`, while language hosts implement `Callbacks`. All of these come together
in a number of processes to execute a Pulumi program, as elucidated in the
following pages.

* [Resource registration](/en/developer/architecture/deployment-execution/resource-registration)
* [State management and snapshots](/en/developer/architecture/deployment-execution/state)
* [Importing resources](/en/developer/architecture/deployment-execution/import)
* [Deployment Steps](/en/developer/architecture/deployment-execution/steps)
* [Callbacks](/en/developer/architecture/deployment-execution/callbacks)
* [Component state migrations](/en/developer/architecture/deployment-execution/state-migrations)