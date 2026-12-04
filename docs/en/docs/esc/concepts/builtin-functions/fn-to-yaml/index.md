---
title: "fn::toYAML"
description: "Use fn::toYAML in Pulumi ESC to encode a value as a YAML string for fields that only accept strings. Secret inputs stay secret. See syntax and examples."
---
# fn::toYAML

The `fn::toYAML` built-in function encodes a value as its YAML representation. This can be used to encode values for use in positions that only accept strings. If any input to `fn::toYAML` is a secret, the encoded value is also a secret.

## Declaration

```yaml
fn::toYAML: value-to-encode
```

### Parameters

| Property          | Type   | Description                                                       |
|-------------------|--------|-------------------------------------------------------------------|
| `value-to-encode` | any    | The value to encode as YAML.

### Returns

The encoded value.
