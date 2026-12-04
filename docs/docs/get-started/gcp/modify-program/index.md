---
title: "Modify the Program | GCP"
description: "This page provides an overview on how to update Google Cloud (GCP) project from a Pulumi program."
---
# Modify the Program

Now that your storage bucket is provisioned, let's add an object to it. First, from within your project directory, create a new `index.html` file with some content in it.

<Chooser type="os" options="macos,linux,windows" />

<Choosable type="os" values="macos">

```bash
cat <<EOT > index.html
<html>
    <body>
        <h1>Hello, Pulumi!</h1>
    </body>
</html>
EOT
```

</Choosable>

<Choosable type="os" values="linux">

```bash
cat <<EOT > index.html
<html>
    <body>
        <h1>Hello, Pulumi!</h1>
    </body>
</html>
EOT
```

</Choosable>

<Choosable type="os" values="windows">

```powershell
@"
<html>
  <body>
    <h1>Hello, Pulumi!</h1>
  </body>
</html>
"@ | Out-File -FilePath index.html
```

</Choosable>

Now that you have your new `index.html` with some content, open your program file and modify it to add the contents of your `index.html` file to your storage bucket.

To accomplish this, you will use Pulumi's `FileAsset` class to assign the content of the file to a new  `BucketObject`.

<Chooser type="language" options="javascript,typescript,python,go,csharp" />

<Choosable type="language" values="javascript">

In `index.js`, create the `BucketObject` right after creating the bucket itself.

```javascript
const bucketObject = new gcp.storage.BucketObject("index.html", {
    bucket: bucket.name,
    source: new pulumi.asset.FileAsset("index.html")
});
```

</Choosable>

<Choosable type="language" values="typescript">

In `index.ts`, create the `BucketObject` right after creating the bucket itself.

```typescript
const bucketObject = new gcp.storage.BucketObject("index.html", {
    bucket: bucket.name,
    source: new pulumi.asset.FileAsset("index.html")
});
```

</Choosable>

<Choosable type="language" values="python">

In `__main__.py`, create a new bucket object by adding the following right after creating the bucket itself:

```python
bucketObject = storage.BucketObject(
    'index.html',
    bucket=bucket,
    source=pulumi.FileAsset('index.html')
)
```

</Choosable>

<Choosable type="language" values="go">

In `main.go`, create the `BucketObject` right after creating the bucket itself.

```go
bucketObject, err := storage.NewBucketObject(ctx, "index.html", &storage.BucketObjectArgs{
    Bucket: bucket.Name,
    Source: pulumi.NewFileAsset("index.html"),
})
if err != nil {
    return err
}
```

</Choosable>

<Choosable type="language" values="csharp">

In `MyStack.cs`, create the `BucketObject` right after creating the bucket itself.

```csharp
var bucketObject = new BucketObject("index.html", new BucketObjectArgs
{
    Bucket = bucket.Name,
    Source = new FileAsset("index.html")
});
```

</Choosable>

Notice how you provide the bucket you created earlier as an input to your new `BucketObject`. This is so Pulumi knows what storage bucket the object should live in.

Next, you'll deploy your changes.

