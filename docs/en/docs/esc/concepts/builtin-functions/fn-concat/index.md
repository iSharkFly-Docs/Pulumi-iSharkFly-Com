---
title: "fn::concat"
description: "The fn::concat built-in function in Pulumi ESC concatenates two or more arrays into one list. See the declaration, parameters, and an example."
---
# fn::concat

The `fn::concat` built-in function concatenates two or more arrays.

## Declaration

```yaml
fn::concat: array-of-arrays
```

### Parameters

| Property          | Type   | Description                                                       |
|-------------------|--------|-------------------------------------------------------------------|
| `array-of-arrays` | array  | The arrays to concatenate.

### Returns

A new array that concatenates those passed as arguments.
