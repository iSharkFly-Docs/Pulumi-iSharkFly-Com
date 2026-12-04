---
title: "Review the New Project | GCP"
description: "This page provides an overview on how to a review a new Google Cloud project."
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
const gcp = require("@pulumi/gcp");

// Create a GCP resource (Storage Bucket)
const bucket = new gcp.storage.Bucket("my-bucket");

// Export the DNS name of the bucket
exports.bucketName = bucket.url;
```

</Choosable>

<Choosable type="language" values="typescript">

```typescript
import * as pulumi from "@pulumi/pulumi";
import * as gcp from "@pulumi/gcp";

// Create a GCP resource (Storage Bucket)
const bucket = new gcp.storage.Bucket("my-bucket");

// Export the DNS name of the bucket
export const bucketName = bucket.url;
```

</Choosable>

<Choosable type="language" values="python">

```python
import pulumi
from pulumi_gcp import storage

# Create a GCP resource (Storage Bucket)
bucket = storage.Bucket('my-bucket')

# Export the DNS name of the bucket
pulumi.export('bucket_name',  bucket.url)
```

</Choosable>

<Choosable type="language" values="go">

```go
package main

import (
    "github.com/pulumi/pulumi-gcp/sdk/v5/go/gcp/storage"
    "github.com/pulumi/pulumi/sdk/v3/go/pulumi"
)

func main() {
    pulumi.Run(func(ctx *pulumi.Context) error {
        // Create a GCP resource (Storage Bucket)
        bucket, err := storage.NewBucket(ctx, "my-bucket", nil)
        if err != nil {
            return err
        }

        // Export the DNS name of the bucket
        ctx.Export("bucketName", bucket.Url)
        return nil
    })
}
```

</Choosable>

<Choosable type="language" values="csharp">

```csharp
using Pulumi;
using Pulumi.Gcp.Storage;

class MyStack : Stack
{
    public MyStack()
    {
        // Create a GCP resource (Storage Bucket)
        var bucket = new Bucket("my-bucket");

        // Export the DNS name of the bucket
        this.BucketName = bucket.Url;
    }

    [Output]
    public Output<string> BucketName { get; set; }
}
```

</Choosable>

This Pulumi program creates a new storage bucket and exports the DNS name of the bucket.

<Choosable type="language" values="javascript">

```javascript
exports.bucketName = bucket.url;
```

</Choosable>

<Choosable type="language" values="typescript">

```typescript
export const bucketName = bucket.url;
```

</Choosable>

<Choosable type="language" values="python">

```python
pulumi.export('bucket_name',  bucket.url)
```

</Choosable>

<Choosable type="language" values="go">

```go
ctx.Export("bucketName", bucket.Url)
```

</Choosable>

<Choosable type="language" values="csharp">

```csharp
[Output]
public Output<string> BucketName { get; set; }
```

</Choosable>

Next, you'll deploy your stack, which will provision your storage bucket.

