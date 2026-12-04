---
title: "Accessing multiple outputs with All"
description: "Learn how to access multiple output values using the All method in Pulumi."
---
# Accessing multiple outputs with All

If you need to access and use multiple outputs together, the `all` function acts like an [`apply`](/docs/iac/concepts/inputs-outputs/apply/) across many resources, allowing you to retrieve and use multiple outputs at the same time. The `all` function waits for all output values to become available and then provides them as _plain values_ to the <!-- chooser: language -->
<!-- option: javascript -->
[`apply`](/docs/reference/pkg/nodejs/pulumi/pulumi/interfaces/OutputInstance.html#apply)
<!-- /option -->
<!-- option: typescript -->
[`apply`](/docs/reference/pkg/nodejs/pulumi/pulumi/interfaces/OutputInstance.html#apply)
<!-- /option -->
<!-- option: python -->
[`apply`](/docs/reference/pkg/python/pulumi/#pulumi.Output.apply)
<!-- /option -->
<!-- option: go -->
[`Apply`](https://godoc.org/github.com/pulumi/pulumi/sdk/v3/go/pulumi#Output.Apply)
<!-- /option -->
<!-- option: csharp -->
`Apply`
<!-- /option -->
<!-- /chooser --> function.

This can be used to compute an entirely new output value, such as creating a new string by adding or concatenating outputs from two different resources together, or by creating a new data structure that uses their values. Just like with `apply`, the result of `all` is itself an Output&lt;T>.


::: warning
Creating resources inside an `all` callback should be avoided whenever possible. Resources created inside `all` will not appear in `pulumi preview` unless all output values are already known. This means the preview output may not match the actual changes when `pulumi up` is run, making it difficult to understand what changes will be made to your infrastructure.

If you need to create a resource that depends on output values, pass the outputs directly as inputs to the resource instead of using `all`. Pulumi will automatically handle the dependency tracking and ensure resources are created in the correct order.
:::


## Creating a new string

Outputs that return to the engine as strings cannot be used directly in operations such as string concatenation until the output value has returned to Pulumi. In these scenarios, you'll need to wait for the value to return using [`apply`](/docs/iac/concepts/inputs-outputs/apply/).

To demonstrate, let’s say you have created a server resource and a database resource, and their output values are as follows:

```python
# Example outputs for the server resource
{
    "name": "myDbServer",
    "ipAddress": "10.0.0.0/24"
}

# Example outputs for the database resource
{
    "name": "myExampleDatabase",
    "engine": "sql-db"
}
```

From the outputs of these resources, you want to create a database connection string that uses the following format:

```bash
Server=tcp:<YourServerName>.database.windows.net;initial catalog=<YourDatabaseName>;
```

In the following example, you provide the name of the server and the name of the database as arguments to `all()`. Those arguments are made available to the <!-- chooser: language -->
<!-- option: javascript -->
[`apply`](/docs/reference/pkg/nodejs/pulumi/pulumi/interfaces/OutputInstance.html#apply)
<!-- /option -->
<!-- option: typescript -->
[`apply`](/docs/reference/pkg/nodejs/pulumi/pulumi/interfaces/OutputInstance.html#apply)
<!-- /option -->
<!-- option: python -->
[`apply`](/docs/reference/pkg/python/pulumi/#pulumi.Output.apply)
<!-- /option -->
<!-- option: go -->
[`Apply`](https://godoc.org/github.com/pulumi/pulumi/sdk/v3/go/pulumi#Output.Apply)
<!-- /option -->
<!-- option: csharp -->
`Apply`
<!-- /option -->
<!-- /chooser --> function and subsequently used to create the database connection string:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml" />

<Choosable type="language" values="typescript">


```typescript
import * as pulumi from "@pulumi/pulumi";
// ...
let connectionString = pulumi.all([sqlServer.name, database.name])
    .apply(([server, db]) => `Server=tcp:${server}.database.windows.net;initial catalog=${db};`);
```


</Choosable>

<Choosable type="language" values="python">


In Python, you can pass in unnamed arguments to `Output.all` to create an Output list, for example:

```python
from pulumi import Output
# ...
connection_string = Output.all(sql_server.name, database.name) \
    .apply(lambda args: f"Server=tcp:{args[0]}.database.windows.net;initial catalog={args[1]};")
```

Or, you can pass in named (keyword) arguments to `Output.all` to create an Output dictionary, for example:

```python
from pulumi import Output
# ...
connection_string = Output.all(server=sql_server.name, db=database.name) \
    .apply(lambda args: f"Server=tcp:{args['server']}.database.windows.net;initial catalog={args['db']};")
```


</Choosable>

<Choosable type="language" values="go">


```go
// ...
connectionString := pulumi.All(sqlServer.Name, database.Name).ApplyT(
    func (args []interface{}) pulumi.StringOutput  {
        server := args[0]
        db := args[1]
        return pulumi.Sprintf("Server=tcp:%s.database.windows.net;initial catalog=%s;", server, db)
    },
)
```


</Choosable>

<Choosable type="language" values="csharp">


```csharp
//...

// When all the input values have the same type, Output.All can be used and produces an ImmutableArray.
var connectionString = Output.All(sqlServer.Name, database.Name)
    .Apply(t => $"Server=tcp:{t[0]}.database.windows.net;initial catalog={t[1]};");

// For more flexibility, 'Output.Tuple' is used so that each unwrapped value will preserve their distinct type.
var connectionString2 = Output.Tuple(sqlServer.Name, database.Name)
    .Apply(t => $"Server=tcp:{t.Item1}.database.windows.net;initial catalog={t.Item2};");

// Or using a more natural Tuple syntax and a statement lambda expression.
var connectionString3 = Output.Tuple(sqlServer.Name, database.Name).Apply(t =>
{
    var (serverName, databaseName) = t;
    return $"Server=tcp:{serverName}.database.windows.net;initial catalog={databaseName};";
});
```


</Choosable>

<Choosable type="language" values="java">


```java
// ...

// When all the input values have the same type, Output.all can be used
var connectionString = Output.all(sqlServer.name(), database.name())
        .applyValue(t -> String.format("Server=tcp:%s.database.windows.net;initial catalog=%s;", t.get(0), t.get(1)));

// For more flexibility, 'Output.tuple' is used so that each unwrapped value will preserve their distinct type.
var connectionString2 = Output.tuple(sqlServer.name(), database.name())
        .applyValue(t -> String.format("Server=tcp:%s.database.windows.net;initial catalog=%s;", t.t1, t.t2));
```


</Choosable>

<Choosable type="language" values="yaml">


YAML does not have the `Apply` or `All` functions. Instead, you can access property values directly.

```yaml
variables:
  connectionString: Server=tcp:${sqlServer.name}.database.windows.net;initial catalog=${database.name};
```


</Choosable>


The `all` function works by returning an output that represents the combination of multiple outputs. Based on the example output values provided above, the final value of the generated connection string will resemble the following:

```bash
Server=tcp:myDbServer.database.windows.net;initial catalog=myExampleDatabase;
```

### Using string interpolation

For the common case of constructing a string from output values, Pulumi's string interpolation helpers offer a more concise alternative to `all`. These helpers accept both single and multiple outputs, and their interfaces closely mirror each language's native string formatting functions. The following example shows how to build an S3 URL from bucket output values using each language's interpolation helper.

<Chooser type="language" options="typescript,python,go,csharp,java,yaml" />

<Choosable type="language" values="typescript">

```ts
import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";

const bucket = new aws.s3.Bucket("bucket");

const file = new aws.s3.BucketObject("bucket-object", {
    bucket: bucket.id,
    key: "some-file.txt",
    content: "some-content",
});

// concat takes a list of args and concatenates all of them into a single output:
export const s3Url1: pulumi.Output<string> = pulumi.concat("s3://", bucket.bucket, "/", file.key);

// interpolate takes a JavaScript template literal and expands outputs correctly:
export const s3Url2: pulumi.Output<string> = pulumi.interpolate`s3://${bucket.bucket}/${file.key}`;
```

</Choosable>

<Choosable type="language" values="python">

```python
import pulumi
import pulumi_aws as aws

bucket = aws.s3.Bucket("bucket")

file = aws.s3.BucketObject("bucket-object",
    bucket=bucket.id,
    key="some-file.txt",
    content="some-content",
)

# concat takes a list of args and concatenates all of them into a single output:
s3Url1 = pulumi.Output.concat("s3://", bucket.bucket, "/", file.key)

# format takes a template string and a list of args or keyword args and formats the string, expanding outputs correctly:
s3Url2 = pulumi.Output.format("s3://{0}/{1}", bucket.bucket, file.key)
```

</Choosable>

<Choosable type="language" values="go">

```go
package main

import (
	"github.com/pulumi/pulumi-aws/sdk/v7/go/aws/s3"
	"github.com/pulumi/pulumi/sdk/v3/go/pulumi"
)

func main() {
	pulumi.Run(func(ctx *pulumi.Context) error {
		bucket, err := s3.NewBucket(ctx, "bucket", nil)
		if err != nil {
			return err
		}

		file, err := s3.NewBucketObject(ctx, "bucket-object", &s3.BucketObjectArgs{
			Bucket:  bucket.ID(),
			Key:     pulumi.String("some-file.txt"),
			Content: pulumi.String("some-content"),
		})
		if err != nil {
			return err
		}

		s3Url := pulumi.Sprintf("s3://%s/%s", bucket.ID(), file.Key)
		ctx.Export("s3Url", s3Url)

		return nil
	})
}
```

</Choosable>

<Choosable type="language" values="csharp">

```csharp
using System.Collections.Generic;
using Pulumi;
using Pulumi.Aws.S3;

return await Deployment.RunAsync(() =>
{
    var bucket = new Bucket("bucket");

    var file = new BucketObject("bucket-object", new BucketObjectArgs
    {
        Bucket = bucket.Id,
        Key = "some-file.txt",
        Content = "some-content",
    });

    var s3Url = Output.Format($"s3://{bucket.Id}/{file.Key}");

    return new Dictionary<string, object?>
    {
        ["s3Url"] = s3Url,
    };
});
```

</Choosable>

<Choosable type="language" values="java">

```java
package myproject;

import com.pulumi.Context;
import com.pulumi.Pulumi;
import com.pulumi.aws.s3.Bucket;
import com.pulumi.aws.s3.BucketObject;
import com.pulumi.aws.s3.BucketObjectArgs;
import com.pulumi.core.Output;

public class App {
    public static void main(String[] args) {
        Pulumi.run(App::stack);
    }

    public static void stack(Context ctx) {
        var bucket = new Bucket("bucket");

        var file = new BucketObject("bucket-object", BucketObjectArgs.builder()
            .bucket(bucket.id())
            .key("some-file.txt")
            .content("some-content")
            .build());

        var s3Url = Output.format("s3://%s/%s", bucket.bucket(), file.key());

        ctx.export("s3Url", s3Url);
    }
}
```

</Choosable>

<Choosable type="language" values="yaml">

```yaml
name: aws-s3bucket-bucketobject-interpolate-yaml
runtime: yaml
description: An example that creates an S3 bucket and bucket object

resources:
  bucket:
    type: aws:s3:Bucket
    name: bucket

  bucketObject:
    type: aws:s3/bucketObject:BucketObject
    name: bucket-object
    properties:
      bucket: ${bucket.id}
      key: some-file.txt
      content: some-content

outputs:
  s3Url: s3://${bucket.id}/${bucketObject.key}
```

</Choosable>

You can use string interpolation to do things like export a [stack output](/en/docs/iac/concepts/stacks/#outputs) or provide a dynamically computed string as a new resource argument. For a full reference of the interpolation helpers available in each language, see [Using output helpers](/en/docs/iac/concepts/inputs-outputs/helpers/).

## Creating a new data structure

In addition to strings, the `all` function can also be used to create new data structures such as:

- Lists | Arrays | Slices
- Dicts | Objects | Maps

Using the same example server and database resources and their corresponding output values, you can see this demonstrated in the example below:

<Chooser type="language" options="typescript,python,go,csharp,java,yaml" />

<Choosable type="language" values="typescript">


```typescript
import * as pulumi from "@pulumi/pulumi";
// ...

// An example of creating a new Output of type Dictionary
let connectionDetails = pulumi.all([server.ipAddress, database.port])
    .apply(([ip, port]) => {
        return {
            serverIp: ip,
            databasePort: port,
        };
    }
);

// An example of creating a new Output of type Array
let connectionDetails2 = pulumi.all([server.ipAddress, database.port])
    .apply(([ip, port]) => {
        return [ip, port];
    }
);
```


</Choosable>

<Choosable type="language" values="python">


```python
from pulumi import Output
# ...

# An example of creating an Output of type Dict
connection_details = Output.all(sql_server.ip_address, database.port) \
    .apply(lambda args: {
        "server_ip": args[0],
        "database_port": args[1]
    })

# An example of creating an Output of type List
connection_details = Output.all(sql_server.ip_address, database.port) \
    .apply(lambda args: [args[0], args[1]])
```


</Choosable>

<Choosable type="language" values="go">


```go
// ...

// An example of creating an Output of type Map
connectionDetails := pulumi.All(sqlServer.IpAddress, database.Port).ApplyT(
	func(args []interface{}) map[string]interface{} {
		ipAddress := args[0].(string)
		port := args[1].(string)
		return map[string]interface{}{
			"server_ip":     ipAddress,
			"database_port": port,
		}
	},
)

// An example of creating an Output of type Array
connectionDetails2 := pulumi.All(sqlServer.IpAddress, database.Port).ApplyT(
	func(args []interface{}) []interface{} {
		return args
	}).(pulumi.ArrayOutput)
```


</Choosable>

<Choosable type="language" values="csharp">


```csharp
//...

// An example of creating an Output of type Dictionary
var connectionDetails = Output.All(sqlServer.IpAddress, database.Port).Apply(values =>
{
    var ipAddress = values[0];
    var port = values[1];
    return new Dictionary<string, object>
    {
        {"serverIp", ipAddress},
        {"port", port}
    };
});

// An example of creating an Output of type List
var connectionDetails2 = Output.All(sqlServer.IpAddress, database.Port).Apply(values =>
{
    var ipAddress = values[0];
    var port = values[1];
    return new List<object> { ipAddress, port };
});
```


</Choosable>

<Choosable type="language" values="java">


```java
// ...

// An example of creating an Output of type Map
var connectionDetails = Output.tuple(sqlServer.ipAddress(), database.port())
    .applyValue(t -> Map.of("ServerIp", t.t1, "DatabasePort", t.t2));

// An example of creating an Output of type List
var connectionDetails2 = Output.tuple(sqlServer.ipAddress(), database.port())
    .applyValue(t -> List.of(t.t1, t.t2));
```


</Choosable>

<Choosable type="language" values="yaml">


YAML does not have the `Apply` or `All` functions. Instead, you can access property values directly.

```yaml
variables:
  # An example of creating a map
  connectionDetails:
    serverIp: ${sqlServer.ipAddress}
    databasePort: ${database.port}
  # An example of creating a list
  connectionDetails2:
    - ${sqlServer.ipAddress}
    - ${database.port}
```


</Choosable>
