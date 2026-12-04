---
title: "Deployments"
description: "Deployments are available on Self-hosting. Self-hosting is available as part of the Pulumi Enterprise edition."
---
# Pulumi Cloud self-hosted Deployments

> **Note:** If you would like to evaluate the self-hosted Pulumi Cloud, [request a Proof of Concept (PoC)](https://www.pulumi.com/product/self-hosted/#self-hosted-trial) or [contact us](https://www.pulumi.com/contact/).
To manage your state with a self-managed backend, such as a cloud storage bucket, see [State and Backends](/en/docs/iac/concepts/state-and-backends/).


[Pulumi Deployments](/en/docs/deployments/concepts/) is fully supported in Kubernetes-managed self-hosted environments. If you're using Kubernetes to manage your self-hosted Pulumi Cloud installation, you can enable Pulumi Deployments features by configuring a Kubernetes-native workflow runner pool in Pulumi Cloud and installing one or more [customer-managed runners](/en/docs/administration/concepts/customer-managed-runners/) into your installation's Kubernetes cluster. Besides deployments, customer-managed runners also support [Discovery](/en/docs/discovery-governance/concepts/discovery/) scans and [policy evaluations](/en/docs/discovery-governance/concepts/policy-as-code/).

To do so, follow these steps:

1. Create a new pool. In the left nav, open the **Settings** dropdown and select **Organization**, then choose the **Workflow runner pools** tab, select **Add new pool**, and copy the generated access token.

1. Select the **Kubernetes** tab and follow the on-screen instructions to install and configure your Kubernetes-native runner.

1. Set any environment variables directly on your Kubernetes deployment. The following environment variables are supported and may be set on the container running the Pulumi Cloud API service:

    | Variable Name                           | Description                            | Default         |
    |-----------------------------------------|-----------------------------------------| --------------- |
    | `PULUMI_DEPLOY_DEFAULT_IMAGE_REFERENCE` | The Docker image to use for the runner. | `pulumi/pulumi` |

1. Configure your stacks individually to use the deployment pool by navigating to **Settings > Deploy** and choosing the pool from the **Deployment runner pool** dropdown. Select **Save deployment configuration** to apply your settings.
