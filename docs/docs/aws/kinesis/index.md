---
title: "How to create an AWS Kinesis data service with Pulumi"
description: "Use Pulumi to code, deploy, and manage cloud, serverless, and container apps and infrastructure"
---
# How to create an AWS Kinesis data service with Pulumi

## Create an AWS Kinesis resource using `@pulumi/aws`

The `@pulumi/aws` library enables fine-grained control over the AWS Kinesis resource meaning it can be coded, deployed, and managed entirely in code.

```javascript
const aws = require("@pulumi/aws");

const stream = new aws.kinesis.Stream("mystream", {
    shardCount: 1
});
```
