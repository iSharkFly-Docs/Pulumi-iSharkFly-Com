---
title: "Concepts"
description: "Learn about the concepts and components of Pulumi IDP."
---
# Pulumi IDP Concepts

An Internal Developer Platform (IDP) is a tool platform teams use to provide self-service golden path workflows for users to perform Day 1 and Day 2 activities. Platform engineers codify golden paths by incorporating security, compliance, cost, and other requirements in infrastructure building blocks.

Pulumi IDP is a bottom-up approach for platform teams to provide self-service workflows to their users, from Day 0 to Day 2. Unlike an Internal Developer Portal, Pulumi IDP facilitates concrete outcomes, not just information consumption.

Pulumi IDP can facilitate workflows across the Day 0-2 spectrum thanks to powerful features like [Private Registry](/en/docs/idp/concepts/private-registry/), [Components](/en/docs/iac/concepts/components/), [Templates](/en/docs/idp/concepts/organization-templates/), [Services](/en/docs/idp/concepts/services/), and more. By using a bottom-up approach, platform engineers can codify security, compliance, and operational requirements in their golden paths without additional effort.

## Day 0 - Establish a central source of truth for golden paths

Platform engineers and other centralized teams curate an infrastructure source of truth by authoring and publishing components and templates to the private registry. Templates and components are codified with security, compliance, and operational standards to ensure golden paths are hardened from the beginning.

Learn more about [Pulumi Private Registry](/en/docs/idp/concepts/private-registry/), [Pulumi Components](/en/docs/iac/concepts/components/), and [Pulumi Templates](/en/docs/idp/concepts/organization-templates/). You can also learn about securing artifacts with [Pulumi ESC](/en/docs/esc/) and ensuring compliance and standards with [Pulumi Policies](/en/docs/discovery-governance/get-started/add-policies/).

## Day 1 - Provision infrastructure through flexible workflows

Depending on their use case and the available golden paths, developers may choose to scaffold several components in a Pulumi YAML program. Alternatively, they can point and click to deploy a no-code workload directly from the Pulumi console using the [New Project Wizard](/en/docs/idp/concepts/new-project-wizard/). Or, in custom use cases, they may write a Pulumi program in their preferred programming language. Regardless, thanks to the bottom-up approach of the Pulumi IDP, workloads are deployed via golden paths, leveraging artifacts that have been authored and approved by platform teams.

Learn more about the [Pulumi Private Registry](/en/docs/idp/concepts/private-registry/), [no-code workflows](/en/docs/idp/concepts/no-code-stacks/), and [Pulumi Deployments](/en/docs/deployments/concepts/).

## Day 2 - Confidently maintain and extend infrastructure

Users can easily model their infrastructure using Pulumi Services, logical groupings of Pulumi entities, such as stacks and ESC environments. Users can also adjust configuration and redeploy stacks directly from the Pulumi Cloud console when using no-code workflows.

Learn more about [no-code workflows](/en/docs/idp/concepts/no-code-stacks/) and [Pulumi Services](/en/docs/idp/concepts/services/).

## Custom IDP

Pulumi's flexible building blocks can support organizations with bespoke needs who need to build their own IDP. You can integrate Pulumi with your existing developer portal using [Organization Templates](/en/docs/idp/concepts/organization-templates/), the [Pulumi Backstage Plugin](/en/docs/idp/integrations/backstage-plugin/), or by [publishing from GitHub Actions](/en/docs/idp/guides/publishing-from-github-actions/).
