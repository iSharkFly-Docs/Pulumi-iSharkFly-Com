---
title: "Concepts"
description: "Core concepts behind Pulumi Discovery, Pulumi Policies, and the Context API, including cloud accounts, discovered stacks, policy packs, and policy groups."
---
# Concepts

These pages explain how Discovery, Pulumi Policies, and the Context API work. To set something up, see [Guides](/en/docs/discovery-governance/guides/). To try it end to end, start with [Get started](/en/docs/discovery-governance/get-started/).

## Discovery

- [Discovery](/en/docs/discovery-governance/concepts/discovery/): How Discovery scans your cloud accounts and organizes the resources it finds.
  - [Cloud accounts](/en/docs/discovery-governance/concepts/discovery/cloud-accounts/): The accounts Discovery scans, how account hierarchies work, and the credentials each one uses.
  - [Querying resources](/en/docs/discovery-governance/concepts/discovery/querying-resources/): How to search Pulumi-managed and discovered resources in one place.
  - [Visual Import](/en/docs/discovery-governance/concepts/discovery/visual-import/): How Visual Import turns discovered resources into Pulumi IaC code.
  - [Discovered stacks](/en/docs/discovery-governance/concepts/discovery/discovered-stacks/): How Discovery models CloudFormation, AWS CDK, and ARM deployments as stacks.

## Policy as code

- [Policy as code](/en/docs/discovery-governance/concepts/policy-as-code/): How Pulumi Policies checks IaC-managed and discovered resources, and the enforcement modes.
  - [Policies](/en/docs/discovery-governance/concepts/policy-as-code/policies/): Resource and stack validation policies, enforcement levels, remediation, and configuration.
  - [Policy packs](/en/docs/discovery-governance/concepts/policy-as-code/policy-packs/): How policies are packaged, versioned, configured, and run.
  - [Policy groups](/en/docs/discovery-governance/concepts/policy-as-code/policy-groups/): How policy packs are applied to stacks and cloud accounts in preventative or audit mode.

## Context API

- [Context API](/en/docs/discovery-governance/concepts/context-api/): How graph queries answer dependency, ownership, and change-impact questions about your infrastructure.
