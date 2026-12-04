---
title: "Review the New Project | AWS"
description: "This page provides an overview on how to a review a new AWS project."
---
# Review the New Project

Let's review some of the generated project files:

- `Pulumi.yaml` defines the [project](/docs/intro/concepts/project/).
- `Pulumi.dev.yaml` contains [configuration](/docs/intro/concepts/config/) values for the [stack](/docs/intro/concepts/stack/) you initialized.

<Choosable type="language" values="csharp">

- `Program.cs` with a simple entry point.

</Choosable>

- <Choosable inline type="language" values="javascript"><code>index.js</code></Choosable><Choosable inline type="language" values="typescript"><code>index.ts</code></Choosable><Choosable inline type="language" values="python"><code>__main__.py</code></Choosable><Choosable inline type="language" values="go"><code>main.go</code></Choosable><Choosable inline type="language" values="csharp"><code>MyStack.cs</code></Choosable><Choosable inline type="language" values="fsharp"><code>Program.fs</code></Choosable><Choosable inline type="language" values="visualbasic"><code>MyStack.vb</code></Choosable> is the Pulumi program that defines your stack resources. Let's examine it.

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

```javascript
"use strict";
const pulumi = require("@pulumi/pulumi");
const aws = require("@pulumi/aws");
const awsx = require("@pulumi/awsx");

// Create an AWS resource (S3 Bucket)
const bucket = new aws.s3.Bucket("my-bucket");

// Export the name of the bucket
exports.bucketName = bucket.id;
```

</Choosable>

<Choosable type="language" values="typescript">

```typescript
import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";
import * as awsx from "@pulumi/awsx";

// Create an AWS resource (S3 Bucket)
const bucket = new aws.s3.Bucket("my-bucket");

// Export the name of the bucket
export const bucketName = bucket.id;
```

</Choosable>

<Choosable type="language" values="python">

```python
import pulumi
from pulumi_aws import s3

# Create an AWS resource (S3 Bucket)
bucket = s3.Bucket('my-bucket')

# Export the name of the bucket
pulumi.export('bucket_name',  bucket.id)
```

</Choosable>

<Choosable type="language" values="go">

```go
package main

import (
    "github.com/pulumi/pulumi-aws/sdk/v4/go/aws/s3"
    "github.com/pulumi/pulumi/sdk/v3/go/pulumi"
)

func main() {
    pulumi.Run(func(ctx *pulumi.Context) error {
        // Create an AWS resource (S3 Bucket)
        bucket, err := s3.NewBucket(ctx, "my-bucket", nil)
        if err != nil {
            return err
        }

        // Export the name of the bucket
        ctx.Export("bucketName", bucket.ID())
        return nil
    })
}
```

</Choosable>

<Choosable type="language" values="csharp">

```csharp
using Pulumi;
using Pulumi.Aws.S3;

class MyStack : Stack
{
    public MyStack()
    {
        // Create an AWS resource (S3 Bucket)
        var bucket = new Bucket("my-bucket");

        // Export the name of the bucket
        this.BucketName = bucket.Id;
    }

    [Output]
    public Output<string> BucketName { get; set; }
}
```

</Choosable>

This Pulumi program creates a new S3 bucket and exports the name of the bucket.

<Choosable type="language" values="javascript">

```javascript
exports.bucketName = bucket.id;
```

</Choosable>

<Choosable type="language" values="typescript">

```typescript
export const bucketName = bucket.id;
```

</Choosable>

<Choosable type="language" values="python">

```python
pulumi.export('bucket_name',  bucket.id)
```

</Choosable>

<Choosable type="language" values="go">

```go
ctx.Export("bucketName", bucket.ID())
```

</Choosable>

<Choosable type="language" values="csharp">

```csharp
[Output]
public Output<string> BucketName { get; set; }
```

</Choosable>

Next, you'll deploy your stack, which will provision your S3 bucket.

