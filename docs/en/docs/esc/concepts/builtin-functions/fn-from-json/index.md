---
title: "fn::fromJSON"
description: "Use fn::fromJSON in Pulumi ESC to decode a JSON string into structured values inside an environment. Secret inputs stay secret. See syntax and examples."
---
# fn::fromJSON

The `fn::fromJSON` built-in function decodes a value from its JSON representation. This can be used to expand JSON values that are stored as scalar strings into complex values. If the input to `fn::fromJSON` is a secret, all of the decoded values are also secrets.

## Declaration

```yaml
fn::fromJSON: value-to-decode
```

### Parameters

| Property          | Type   | Description                                                       |
|-------------------|--------|-------------------------------------------------------------------|
| `value-to-decode` | string | The JSON value to decode.

### Returns

The decoded value.
