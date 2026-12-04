---
title: "Logging"
description: "An overview of the Pulumi logging functionality used for debugging and diagnostics."
---
# Logging

The <Choosable inline type="language" values="javascript"><code class="language-javascript"><a href="/docs/reference/pkg/nodejs/pulumi/pulumi/log/">pulumi.log.debug/info/warn/error</a></code></Choosable><Choosable inline type="language" values="typescript"><code class="language-typescript"><a href="/docs/reference/pkg/nodejs/pulumi/pulumi/log/">pulumi.log.debug/info/warn/error</a></code></Choosable><Choosable inline type="language" values="python"><code class="language-python"><a href="/docs/reference/pkg/python/pulumi/#logging">pulumi.debug/info/warn/error</a></code></Choosable><Choosable inline type="language" values="go"><code class="language-go">log</code></Choosable><Choosable inline type="language" values="csharp"><code class="language-csharp">Log.Debug/Info/Warn/Error</code></Choosable> collection of functions allow you to log diagnostics, warnings, or errors with the Pulumi engine. These are displayed, alongside all other Pulumi output, in the CLI and in the Pulumi Console. Events are logged and kept for historical purposes in case you want to audit or diagnose a past event.

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

```javascript
pulumi.log.info("message")
pulumi.log.info("message", resource)
pulumi.log.debug("hidden by default")
pulumi.log.warn("warning")
pulumi.log.error("fatal error")
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
pulumi.log.info("message")
pulumi.log.info("message", resource)
pulumi.log.debug("hidden by default")
pulumi.log.warn("warning")
pulumi.log.error("fatal error")
```

</Choosable>
<Choosable type="language" values="python">

```python
log.info("message")
log.info("message", resource)
log.debug("hidden by default")
log.warn("warning")
log.error("fatal error")
```

</Choosable>
<Choosable type="language" values="go">

```go
// Optional arguments for logging.
args := &pulumi.LogArgs{
    Resource: resource,
    StreamID: 0,
    Ephemeral: false,
}

ctx.Log.Info("message", nil)
ctx.Log.Info("message", args)
ctx.Log.Debug("hidden by default", nil)
ctx.Log.Warn("warning", nil)
ctx.Log.Error("fatal error", nil)
```

</Choosable>
<Choosable type="language" values="csharp">

```csharp
Pulumi.Log.Info("message");
Pulumi.Log.Info("message", resource);
Pulumi.Log.Debug("hidden by default");
Pulumi.Log.Warn("warning");
Pulumi.Log.Error("fatal error");
```

</Choosable>

For information on how to use diagnostic information for troubleshooting, see [Diagnosing Issues](/docs/troubleshooting/#diagnosing-issues).
