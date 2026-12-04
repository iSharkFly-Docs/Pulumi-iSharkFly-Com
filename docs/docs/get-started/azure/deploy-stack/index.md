---
title: "Deploy the Stack | Azure"
description: "This page provides an overview of how deploy changes to an Azure project."
---
# Deploy the Stack

Let's go ahead and deploy your stack:

```bash
$ pulumi up
```

This command evaluates your program and determines the resource updates to make. First, a preview is shown that outlines the changes that will be made when you run the update:

```
Previewing update (dev):

    Type                                              Name             Plan
 +   pulumi:pulumi:Stack                              quickstart-dev   create
 +   ├─ azure-native:resources:ResourceGroup          resourceGroup    create
 +   └─ azure-native:storage:StorageAccount           sa               create

Resources:
    + 3 to create

Do you want to perform this update?
  yes
> no
  details
```

Once the preview has finished, you are given three options to choose from. Choosing `details` will show you a rich diff of the changes to be made. Choosing `yes` will create your new storage account in Azure. Choosing `no` will return you to the user prompt without performing the update operation.

```
Do you want to perform this update? yes
Updating (dev):

     Type                                             Name             Status
 +   pulumi:pulumi:Stack                              quickstart-dev   created
 +   ├─ azure-native:resources:ResourceGroup          resourceGroup    created
 +   └─ azure-native:storage:StorageAccount           sa               created

Outputs:
    primaryStorageKey: "<key_value>"

Resources:
    + 3 created

Duration: 26s
```

Remember the output you defined in the previous step? That [stack output](/docs/intro/concepts/stack/#outputs) can be seen in the `Outputs:` section of your update. You can access your outputs from the CLI by running the `pulumi stack output [property-name]` command. For example you can print the primary key of your bucket with the following command:

<Chooser type="language" options="typescript,python,go,csharp" />

<Choosable type="language" values="typescript">

```bash
$ pulumi stack output primaryStorageKey
```

</Choosable>

<Choosable type="language" values="python">

```bash
$ pulumi stack output primary_storage_key
```

</Choosable>

<Choosable type="language" values="go">

```bash
$ pulumi stack output primaryStorageKey
```

</Choosable>

<Choosable type="language" values="csharp">

```bash
$ pulumi stack output PrimaryStorageKey
```

</Choosable>

Running that command will print out the storage account's primary key.

<a href="/images/getting-started/console-update.png" target="_blank">
<img src="/images/getting-started/console-update.png">
</a>
<div class="note note-info" role="alert">
<div class="note-heading">
<span>Note</span>
</div>
<div class="note-body">
<p>
If you are using the <a href="/docs/intro/console/" target="_blank">Pulumi Service backend</a>,
you can follow the "View Live" link displayed in the CLI output.
This will open the update in the <a href="https://app.pulumi.com/" target="_blank">Pulumi Console</a>,
where you can view the output and explore detailed information about your stack such as its activity, resources,
and configuration.
</p>
</div>
</div>

Now that your storage account has been provisioned, let's modify it to host a static website.

