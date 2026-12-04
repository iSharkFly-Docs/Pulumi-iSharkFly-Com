---
title: "fn::join"
description: "Use fn::join in Pulumi ESC to join a list of strings with a delimiter into a single string. Secret inputs yield a secret result. See syntax and examples."
---
# fn::join

The `fn::join` built-in function joins the elements of a list of strings using a given delimiter. If any input to `fn::join` is a secret, the result is also a secret.

## Declaration

```yaml
fn::join: [ delimiter, values ]
```

### Parameters

| Property    | Type         | Description                                                       |
|-------------|--------------|-------------------------------------------------------------------|
| `delimiter` | string       | The delimiter to use when joining values
| `values`    | List&lt;string> | The list of strings to join

### Returns

The elements of `values` joined by `delimiter`.
