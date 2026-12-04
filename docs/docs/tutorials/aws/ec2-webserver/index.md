---
title: "Deploy a Webserver to AWS EC2"
description: "This tutorial will teach you how to deploy a simple webserver to an AWS EC2 instance."
---
# Deploy a Webserver to AWS EC2

[查看 JS 代码](https://github.com/pulumi/examples/tree/master/aws-js-webserver) · [查看 Python 代码](https://github.com/pulumi/examples/tree/master/aws-py-webserver)

In this tutorial, we will show you how to use JavaScript or Python to deploy a simple webserver using an Amazon EC2 instance.

<h2 id="prerequisites">Prerequisites</h2>
<ol>
<li><a href="/docs/get-started/install/">Install Pulumi</a></li>
<li><a href="/docs/intro/cloud-providers/aws/setup/">Configure AWS credentials</a></li>
<li>Choose your language and install the required version</li>
</ol>

<Chooser type="language" options="javascript,typescript,python,csharp" />

<Choosable type="language" values="javascript,typescript">

<p class="mt-4">
Install <a href="https://nodejs.org/en/download/" target="_blank">Node.js</a>.
</p>
<div class="note note-info" role="alert">
<div class="note-heading">
<span>Note</span>
</div>
<div class="note-body">
<p>
If you're having trouble setting up Node.js up on your machine, see <a
href="https://nodejs.org/en/download/package-manager/">Installing
Node.js via Package Manager</a> for alternative installation options.
</p>
</div>
</div>

</Choosable>

<Choosable type="language" values="python">

<p class="mt-4">
Install
<a href="https://www.python.org/downloads/" target="_blank" rel="noopener">Python version 3.6 or later</a>.
To reduce potential issues with setting up your Python environment on Windows or macOS, you should install Python through the official Python installer.
</p>
<div class="note note-info" role="alert">
<div class="note-heading">
<span>Note</span>
</div>
<div class="note-body">
<p>
<code>pip</code> is required to install dependencies. If you installed Python from source, with an installer
from <a href="https://python.org/" target="_blank" rel="noopener">python.org</a>, or via
<a href="https://brew.sh/" target="_blank" rel="noopener">Homebrew</a> you should already have <code>pip</code>.
If Python is installed using your OS package manager, you may have to install <code>pip</code> separately,
see <a href="https://packaging.python.org/guides/installing-using-linux-tools/" target="_blank" rel="noopener">
Installing pip/setuptools/wheel with Linux Package Managers</a>. For example, on Debian/Ubuntu you must run
<code>sudo apt install python3-venv python3-pip</code>.
</p>
</div>
</div>
<div class="note note-info" role="alert">
<div class="note-heading">
<span>Note</span>
</div>
<div class="note-body">
<p>
If you're having trouble setting up Python on your machine, see
<a href="https://realpython.com/installing-python/">Python
3 Installation & Setup Guide</a> for detailed installation instructions on
various operating systems and distributions.
</p>
</div>
</div>

</Choosable>

<Choosable type="language" values="csharp,fsharp,visualbasic">

<p class="mt-4">
Install <a href="https://dotnet.microsoft.com/download" target="_blank" rel="noopener">.NET Core 3.1 SDK or later</a>.
</p>
<div class="note note-info" role="alert">
<div class="note-heading">
<span>Note</span>
</div>
<div class="note-body">
<p>
Pulumi will need the <code>dotnet</code> executable in order to build and run your Pulumi .NET
application. Ensure that the <code>dotnet</code> executable can be found on your path after
installation.
</p>
</div>
</div>

</Choosable>

## Deploy the App

### Step 1: Create a new project from a template

Create a project directory, `webserver`, and change into it. Run [`pulumi new aws-<language> --name myproject`](https://www.pulumi.com/docs/reference/cli/pulumi_new/) to create a new project using the AWS template for your chosen language. Replace `myproject` with your desired project name.

<Chooser type="language" options="javascript,typescript,python,csharp" />

<Choosable type="language" values="javascript">

```bash
$ mkdir webserver && cd webserver
$ pulumi new aws-javascript --name myproject
```

</Choosable>
<Choosable type="language" values="typescript">

```bash
$ mkdir webserver && cd webserver
$ pulumi new aws-typescript --name myproject
```

</Choosable>
<Choosable type="language" values="python">

```bash
$ mkdir webserver && cd webserver
$ pulumi new aws-python --name myproject
```

</Choosable>
<Choosable type="language" values="csharp">

```bash
$ mkdir webserver && cd webserver
$ pulumi new aws-csharp --name myproject
```

</Choosable>

### Step 2: Create an EC2 instance with SSH access

Open <Choosable inline type="language" values="javascript"><code>index.js</code></Choosable><Choosable inline type="language" values="typescript"><code>index.ts</code></Choosable><Choosable inline type="language" values="python"><code>__main__.py</code></Choosable><Choosable inline type="language" values="go"><code>main.go</code></Choosable><Choosable inline type="language" values="csharp"><code>MyStack.cs</code></Choosable><Choosable inline type="language" values="fsharp"><code>Program.fs</code></Choosable><Choosable inline type="language" values="visualbasic"><code>MyStack.vb</code></Choosable> and replace the contents with the following:

<Chooser type="language" options="javascript,typescript,python,csharp" />

<Choosable type="language" values="javascript">

```javascript
const aws = require("@pulumi/aws");
const pulumi = require("@pulumi/pulumi");

let size = "t2.micro";     // t2.micro is available in the AWS free tier
let ami = pulumi.output(aws.getAmi({
    filters: [{
      name: "name",
      values: ["amzn-ami-hvm-*"],
    }],
    owners: ["137112412989"], // This owner ID is Amazon
    mostRecent: true,
}));

let group = new aws.ec2.SecurityGroup("webserver-secgrp", {
    ingress: [
        { protocol: "tcp", fromPort: 22, toPort: 22, cidrBlocks: ["0.0.0.0/0"] },
    ],
});

let server = new aws.ec2.Instance("webserver-www", {
    instanceType: size,
    vpcSecurityGroupIds: [ group.id ], // reference the security group resource above
    ami: ami.id,
});

exports.publicIp = server.publicIp;
exports.publicHostName = server.publicDns;
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
import * as aws from "@pulumi/aws";
import * as pulumi from "@pulumi/pulumi";

const size = "t2.micro";     // t2.micro is available in the AWS free tier
const ami = pulumi.output(aws.getAmi({
    filters: [{
        name: "name",
        values: ["amzn-ami-hvm-*"],
    }],
    owners: ["137112412989"], // This owner ID is Amazon
    mostRecent: true,
}));

const group = new aws.ec2.SecurityGroup("webserver-secgrp", {
    ingress: [
        { protocol: "tcp", fromPort: 22, toPort: 22, cidrBlocks: ["0.0.0.0/0"] },
    ],
});

const server = new aws.ec2.Instance("webserver-www", {
    instanceType: size,
    vpcSecurityGroupIds: [ group.id ], // reference the security group resource above
    ami: ami.id,
});

export const publicIp = server.publicIp;
export const publicHostName = server.publicDns;
```

</Choosable>
<Choosable type="language" values="python">

```python
import pulumi
import pulumi_aws as aws

size = 't2.micro'
ami = aws.get_ami(most_recent="true",
                  owners=["137112412989"],
                  filters=[{"name":"name","values":["amzn-ami-hvm-*"]}])

group = aws.ec2.SecurityGroup('webserver-secgrp',
    description='Enable HTTP access',
    ingress=[
        { 'protocol': 'tcp', 'from_port': 22, 'to_port': 22, 'cidr_blocks': ['0.0.0.0/0'] }
    ])

server = aws.ec2.Instance('webserver-www',
    instance_type=size,
    vpc_security_group_ids=[group.id], # reference security group from above
    ami=ami.id)

pulumi.export('publicIp', server.public_ip)
pulumi.export('publicHostName', server.public_dns)
```

</Choosable>
<Choosable type="language" values="csharp">

```csharp
using Pulumi;
using Pulumi.Aws;
using Pulumi.Aws.Ec2;
using Pulumi.Aws.Ec2.Inputs;
using Pulumi.Aws.Inputs;

class MyStack : Stack
{
    public MyStack()
    {
        var ami = Output.Create(GetAmi.InvokeAsync(new GetAmiArgs
        {
            Filters =
                {
                    new GetAmiFilterArgs
                    {
                        Name = "name",
                        Values =  { "amzn-ami-hvm-*" },
                    },
                },
            Owners = { "137112412989" }, // This owner ID is Amazon
            MostRecent = true,
        }));

        var group = new SecurityGroup("webserver-secgrp", new SecurityGroupArgs
        {
            Ingress = new SecurityGroupIngressArgs
            {
                Protocol = "tcp",
                FromPort = 80,
                ToPort = 80,
                CidrBlocks = { "0.0.0.0/0" }
            },
        });

        var userData = @"
                    #!/bin/bash
                    echo ""Hello, World!"" > index.html
                    nohup python -m SimpleHTTPServer 80 &
                    ";

        var server = new Instance("webserver-www", new InstanceArgs
        {
            InstanceType = Size,
            VpcSecurityGroupIds = { group.Id }, // reference the security group resource above
            UserData = userData,
            Ami = ami.Apply(x => x.Id),
        }); ;

        PublicIp = server.PublicIp;
        PublicDns = server.PublicDns;
    }

    [Output]
    public Output<string> PublicIp { get; set; }

    [Output]
    public Output<string> PublicDns { get; set; }

    private const string Size = "t2.micro"; // t2.micro is available in the AWS free tier
}
```

</Choosable>

> **Note:** The example configuration is designed to work on most EC2 accounts, with access to a default VPC. For EC2 Classic users, please use t1.micro for `size`.

This example uses the [`ec2` module of the `aws` package](https://www.pulumi.com/docs/reference/pkg/aws/ec2/) to create two resources:

| AWS Resource | Description | Resource |
|--------------|-------------|----------|
| Security Group | Created for allowing incoming SSH access | [aws.ec2.SecurityGroup][Security Group] |
| EC2 Instance | Created in that security group using the appropriate Amazon Machine Image (AMI) for the region where you deploy the program | [aws.ec2.Instance][EC2 Instance] |

### Step 3: Preview and deploy your resources

To preview your Pulumi program, run [`pulumi up`](https://www.pulumi.com/docs/reference/cli/pulumi_up/). The command shows a preview of the resources that will be created and prompts you to proceed with the deployment.  Note that the stack itself is counted as a resource, though it does not correspond to a physical cloud resource.

```bash
Previewing update (webserver-dev):

     Type                      Name                     Plan
 +   pulumi:pulumi:Stack       myproject-webserver-dev  create
 +   ├─ aws:ec2:SecurityGroup  webserver-secgrp         create
 +   └─ aws:ec2:Instance       webserver-www            create

Resources:
    + 3 to create

Do you want to perform this update?
  yes
> no
  details
```

Next, proceed with the deployment, which takes about 40 seconds to complete.

```bash
Do you want to perform this update? yes
Updating (webserver-dev):

     Type                      Name                     Status
 +   pulumi:pulumi:Stack       myproject-webserver-dev  created
 +   ├─ aws:ec2:SecurityGroup  webserver-secgrp         created
 +   └─ aws:ec2:Instance       webserver-www            created

Outputs:
    publicHostName: "ec2-34-217-110-29.us-west-2.compute.amazonaws.com"
    publicIp      : "34.217.110.29"

Resources:
    + 3 created

Duration: 40s

Permalink: https://app.pulumi.com/bermudezmt/myproject/webserver-dev/updates/1
```

### Step 4: View your stack resources

#### **Pulumi Console**

To see the full details of the deployment and the resources that are now part of the stack, open the update link in a browser. The **Resources** tab on the Pulumi Console has a link to the AWS console for the provisioned EC2 instance.

#### **Pulumi CLI**

To view the provisioned resources on the command line, run [`pulumi stack`](https://www.pulumi.com/docs/reference/cli/pulumi_stack/). You'll also see two [stack outputs](/docs/intro/concepts/stack/#outputs) corresponding to the IP and the fully qualified domain name (FQDN) of the EC2 instance we've created.

```
Current stack is webserver-dev:
    Owner: <your-org-name>
    Last updated: 10 minutes ago (2019-09-20 11:57:55.90881794 -0700 PDT)
    Pulumi version: v1.1.0
Current stack resources (4):
    TYPE                                 NAME
    pulumi:pulumi:Stack                  myproject-webserver-dev
    pulumi:providers:aws                 default_1_2_1
    aws:ec2/securityGroup:SecurityGroup  webserver-secgrp
    aws:ec2/instance:Instance            webserver-www

More information at: https://app.pulumi.com/<your-org-name>/myproject/webserver-dev

Use `pulumi stack select` to change stack; `pulumi stack ls` lists known ones
```

### Step 5: Update the Pulumi program

Now that you have an instance of the Pulumi program deployed, you may want to make changes. You do so by updating the
Pulumi program to define the new state you want your infrastructure to be in, and then running `pulumi up` to commit the changes.

Replace the creation of the two resources with the following code. This exposes an additional port, `80`, and adds a startup
script to run a simple HTTP server at startup.

<Chooser type="language" options="javascript,typescript,python,csharp" />

<Choosable type="language" values="javascript">

```javascript
...

let group = new aws.ec2.SecurityGroup("webserver-secgrp", {
    ingress: [
        { protocol: "tcp", fromPort: 22, toPort: 22, cidrBlocks: ["0.0.0.0/0"] },
        { protocol: "tcp", fromPort: 80, toPort: 80, cidrBlocks: ["0.0.0.0/0"] },
        // ^-- ADD THIS LINE
    ],
});

let userData = // <-- ADD THIS DEFINITION
`#!/bin/bash
echo "Hello, World!" > index.html
nohup python -m SimpleHTTPServer 80 &`;

let server = new aws.ec2.Instance("web-server-www", {
    instanceType: size,
    vpcSecurityGroupIds: [ group.id ], // reference the group object above
    ami: ami.id,
    userData: userData,             // <-- ADD THIS LINE
});

...
```

</Choosable>
<Choosable type="language" values="typescript">

```typescript
...

const group = new aws.ec2.SecurityGroup("webserver-secgrp", {
    ingress: [
        { protocol: "tcp", fromPort: 22, toPort: 22, cidrBlocks: ["0.0.0.0/0"] },
        { protocol: "tcp", fromPort: 80, toPort: 80, cidrBlocks: ["0.0.0.0/0"] },
        // ^-- ADD THIS LINE
    ],
});

const userData = // <-- ADD THIS DEFINITION
`#!/bin/bash
echo "Hello, World!" > index.html
nohup python -m SimpleHTTPServer 80 &`;

const server = new aws.ec2.Instance("webserver-www", {
    instanceType: size,
    vpcSecurityGroupIds: [ group.id ], // reference the security group resource above
    ami: ami.id,
    userData: userData,             // <-- ADD THIS LINE
});

...
```

</Choosable>
<Choosable type="language" values="python">

```python
...

group = ec2.SecurityGroup('webserver-secgrp',
    description='Enable HTTP access',
    ingress=[
        { 'protocol': 'tcp', 'from_port': 22, 'to_port': 22, 'cidr_blocks': ['0.0.0.0/0'] },
        { 'protocol': 'tcp', 'from_port': 80, 'to_port': 80, 'cidr_blocks': ['0.0.0.0/0'] }
        # ^-- ADD THIS LINE
    ])

user_data = """
#!/bin/bash
echo "Hello, World!" > index.html
nohup python -m SimpleHTTPServer 80 &
"""
# ^-- ADD THIS DEFINITION

server = ec2.Instance('webserver-www',
    instance_type=size,
    vpc_security_group_ids=[group.id], # reference security group from above
    user_data=user_data, # <-- ADD THIS LINE
    ami=ami.id)

...
```

</Choosable>
<Choosable type="language" values="csharp">

```csharp
//...
var group = new Aws.Ec2.SecurityGroup("webserver-secgrp", new Aws.Ec2.SecurityGroupArgs
{
    Ingress =
    {
        new Aws.Ec2.SecurityGroupIngressArgs
        {
            Protocol = "tcp",
            FromPort = 22,
            ToPort = 22,
            CidrBlocks = { "0.0.0.0/0" },
        },
        new Aws.Ec2.SecurityGroupIngressArgs
        {
            Protocol = "tcp",
            FromPort = 80,
            ToPort = 90,
            CidrBlocks = { "0.0.0.0/0" },
        },
        // ^-- ADD THIS item
    },
});

var userData = // <-- ADD THIS DEFINITION
@"#!/bin/bash
echo ""Hello, World!"" > index.html
nohup python -m SimpleHTTPServer 80 &";

var server = new Aws.Ec2.Instance("webserver-www", new Aws.Ec2.InstanceArgs
{
    InstanceType = size,
    VpcSecurityGroupIds = { group.Id }, // reference the security group resource above
    Ami = Ami.Id,
    UserData = userData,             // <-- ADD THIS LINE
});
```

</Choosable>

> Note that the `userData` script is defined inline in a string. In this example, `index.html` will be created in the root directory `/`. Because you are using a programming language to write your Pulumi program, you could also read this from a file, construct this string programmatically, or even build up a string that depends on other resources
defined in your program.  You'll see in later sections how to deploy and version the application code of your
program in a variety of different ways using Pulumi.

Run `pulumi up` to preview and deploy the changes. You'll see two changes: the `ingress` property of the `SecurityGroup` will be _updated_ in-place.  Secondly, the `Instance` will be _replaced_ with a new EC2 instance which will run the new script on startup. Pulumi understands which changes to a given cloud resource can be made in place, which require replacement, and computes the minimally disruptive change to achieve the desired state.

```bash
Previewing update (webserver-dev):

     Type                      Name                     Plan        Info
     pulumi:pulumi:Stack       myproject-webserver-dev
 ~   ├─ aws:ec2:SecurityGroup  webserver-secgrp         update      [diff: ~ingress]
 +-  └─ aws:ec2:Instance       webserver-www            replace     [diff: +userData~securityGroups]

Resources:
    ~ 1 to update
    +-1 to replace
    2 changes. 1 unchanged
```

When prompted to confirm your update, you may review the planned changes to your stack resources by selecting `details`.

```bash
Do you want to perform this update? details
  pulumi:pulumi:Stack: (same)
    [urn=urn:pulumi:webserver-dev::myproject::pulumi:pulumi:Stack::myproject-webserver-dev]
    ~ aws:ec2/securityGroup:SecurityGroup: (update)
        [id=sg-0317c16c7015d7fd0]
        [urn=urn:pulumi:webserver-dev::myproject::aws:ec2/securityGroup:SecurityGroup::webserver-secgrp]
        [provider=urn:pulumi:webserver-dev::myproject::pulumi:providers:aws::default_1_2_1::eec9bbfb-0881-4f75-a0cb-35395a0240e2]
      ~ ingress: [
          ~ [0]: {
                  ~ cidrBlocks : [
                      ~ [0]: "0.0.0.0/0" => "0.0.0.0/0"
                    ]
                  - description: ""
                  ~ fromPort   : 22 => 22
                  ~ protocol   : "tcp" => "tcp"
                  ~ self       : false => false
                  ~ toPort     : 22 => 22
                }
          + [1]: {
                  + cidrBlocks: [
                  +     [0]: "0.0.0.0/0"
                    ]
                  + fromPort  : 80
                  + protocol  : "tcp"
                  + self      : false
                  + toPort    : 80
                }
        ]
    ++aws:ec2/instance:Instance: (create-replacement)
        [id=i-0a639b62c37bf712c]
        [urn=urn:pulumi:webserver-dev::myproject::aws:ec2/instance:Instance::webserver-www]
        [provider=urn:pulumi:webserver-dev::myproject::pulumi:providers:aws::default_1_2_1::eec9bbfb-0881-4f75-a0cb-35395a0240e2]
      ~ securityGroups: [
          ~ [0]: "webserver-secgrp-2398ba7" => output<string>
        ]
      + userData      : "#!/bin/bash\necho \"Hello, World!\" > index.html\nnohup python -m SimpleHTTPServer 80 &"
    +-aws:ec2/instance:Instance: (replace)
        [id=i-0a639b62c37bf712c]
        [urn=urn:pulumi:webserver-dev::myproject::aws:ec2/instance:Instance::webserver-www]
        [provider=urn:pulumi:webserver-dev::myproject::pulumi:providers:aws::default_1_2_1::eec9bbfb-0881-4f75-a0cb-35395a0240e2]
      ~ securityGroups: [
          ~ [0]: "webserver-secgrp-2398ba7" => output<string>
        ]
      + userData      : "#!/bin/bash\necho \"Hello, World!\" > index.html\nnohup python -m SimpleHTTPServer 80 &"
    --aws:ec2/instance:Instance: (delete-replaced)
        [id=i-0a639b62c37bf712c]
        [urn=urn:pulumi:webserver-dev::myproject::aws:ec2/instance:Instance::webserver-www]
        [provider=urn:pulumi:webserver-dev::myproject::pulumi:providers:aws::default_1_2_1::eec9bbfb-0881-4f75-a0cb-35395a0240e2]
```

Select `yes` to confirm the update.

You can use `pulumi stack output` to get the value of stack outputs from the CLI.  To do so, `curl` the EC2 instance to confirm that the HTTP server is running. Stack outputs can also be viewed on the Pulumi Console.

```bash
$ curl $(pulumi stack output publicHostName)
Hello, World!
```

## Clean Up

<p>Before moving on, tear down the resources that are part of your stack to avoid incurring any charges.
</p>
<ol>
<li>Run <code>pulumi destroy</code> to tear down all resources. You'll be prompted to make sure you really want to delete these resources. A destroy operation may take some time, since Pulumi waits for the resources to finish shutting down before it considers the destroy operation to be complete.
</li>
<li>To delete the stack itself, run <code>pulumi stack rm</code>. Note that this command deletes all deployment history from the Pulumi Console.</li>
</ol>

## Summary

In this tutorial, we showed you how to use Pulumi programs to create and manage cloud resources in AWS, using TypeScript, JavaScript, or Python (and its corresponding package manager).
<p>
You also learned how to work with the Pulumi CLI. To recap:
</p>
<ul>
<li>Run <code>pulumi new &lt;cloud&gt;-&lt;language&gt; --name myproject</code> to create a new project from a language and cloud template.</li>
<li>Run <code>pulumi up</code> to preview and update your infrastructure.</li>
<li>Run <code>pulumi destroy</code> to clean up your resources.</li>
<li>Run <code>pulumi stack rm</code> to delete your stack.</li>
</ul>
<p>
For a similar example in other languages and clouds, see the <a href="https://github.com/pulumi/examples" target="_blank">Pulumi examples repo</a>.
</p>

<!-- Common links -->
[EC2 Instance]: https://www.pulumi.com/docs/reference/pkg/aws/ec2/instance/
[Security Group]: https://www.pulumi.com/docs/reference/pkg/aws/ec2/securitygroup/
<!-- End common links -->

## Next Steps

- [Containers on ECS Fargate](/docs/tutorials/aws/ecs-fargate/)
- [API Gateways and Lambda](/docs/tutorials/aws/rest-api/)
- [Serve a Static Website from S3](/docs/tutorials/aws/s3-website/)
