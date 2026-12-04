---
title: "How to create an AWS Simple Queue Service (SQS) with Pulumi"
description: "Use Pulumi to code, deploy, and manage cloud, serverless, and container apps and infrastructure"
---
# How to create an AWS Simple Queue Service (SQS) with Pulumi

## Create an AWS SQS resource using `@pulumi/aws`

The `@pulumi/aws` library enables fine-grained control over the AWS SQS resource meaning it can be coded, deployed, and managed entirely in code.

```javascript
const aws = require("@pulumi/aws");

const queue = new aws.sqs.Queue("myqueue");
```
