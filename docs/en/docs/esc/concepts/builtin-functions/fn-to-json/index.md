---
title: "fn::toJSON"
description: "Use fn::toJSON in Pulumi ESC to encode a value as a JSON string for fields that only accept strings. Secret inputs stay secret. See syntax and examples."
---
# fn::toJSON

The `fn::toJSON` built-in function encodes a value as its JSON representation. This can be used to encode values for use in positions that only accept strings. If any input to `fn::toJSON` is a secret, the encoded values is also a secret.

## Declaration

```yaml
fn::toJSON: value-to-encode
```

### Parameters

| Property          | Type   | Description                                                       |
|-------------------|--------|-------------------------------------------------------------------|
| `value-to-encode` | any    | The value to encode as JSON.

### Returns

The encoded value.
