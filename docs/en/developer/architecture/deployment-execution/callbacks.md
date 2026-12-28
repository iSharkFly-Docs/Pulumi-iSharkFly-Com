# Callbacks {#callbacks}

The *callback system* allows programs, or even component libraries, to expose user-authored functions to the engine and call them across process boundaries. These functions are defined alongside the rest of the Pulumi program, and run in the same process, but are typically not called directly by user code. Instead they are called by the engine at specific moments of the deployment. This mechanism enables features like [resource transforms](https://www.pulumi.com/docs/concepts/options/transforms/) and [resource hooks](https://www.pulumi.com/docs/iac/concepts/resources/options/hooks/).

The language SDKs start a gRPC server implementing the [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/callback.proto#L22) service (for example, [_callbacks.py](https://github.com/pulumi/pulumi/blob/master/sdk/python/lib/pulumi/runtime/_callbacks.py#L68)). This server exposes a single method: [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/callback.proto#L24). User-authored functions are registered with this server, and a callback reference is passed to the engine through the relevant resource-monitor request, such as [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L50), [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L56), or [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L46).

The [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/callback.proto#L27) message is used to register a callback. It represents a callback reference and contains two essential pieces of information:

* **target**: The gRPC address of the callback service (e.g., the gRPC server started by the language SDK).
* **token**: A unique identifier for the specific function to invoke within that service. Language SDKs typically use UUIDs to ensure uniqueness.

When the engine needs to invoke a callback, it calls [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/callback.proto#L24) with a [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/callback.proto#L38). This message contains the token used to identify a function registered with an SDK's gRPC callback server.

* **token**  The token identifying which function to invoke.
* **request**: A serialized protobuf message containing the arguments. The specific message type depends on the callback type (e.g., [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L482) for transforms).

The language host receives the request, looks up the function associated with the token, deserializes the request bytes, invokes the function, and returns a [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/callback.proto#L45):

* **response**: A serialized protobuf message containing the result (e.g., [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L491) for transforms).

The callback [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/callback.proto#L38) and [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/callback.proto#L45) are intentionally generic and untyped at the gRPC layer. This allows the system to support multiple callback types, each with their own request/response message formats serialized into the `bytes` fields.

The system supports multiple callback types, each with their own request/response message formats:

* **Resource transforms**: [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L482) and [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L491)
* **Invoke transforms**: [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L497) and [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L504)
* **Resource hooks**: [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L540) and [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L554)
* **[Component state migrations](/en/developer/architecture/deployment-execution/state-migrations)**: [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L519) and [](https://github.com/pulumi/pulumi/blob/e3d0a4128163f9d42ebd5671bc873e28b31582b5/proto/pulumi/resource.proto#L528)
