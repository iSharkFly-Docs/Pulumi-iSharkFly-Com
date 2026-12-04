---
title: "Guides"
description: "Task-oriented guides for Discovery & governance, including connecting cloud accounts, importing resources, writing policy packs, and querying the Context API."
---
# Guides

These guides walk through common Discovery & governance tasks. Each one is self-contained, so start with whichever matches what you're trying to do.

## Discovery

- [Connect cloud accounts](/en/docs/discovery-governance/guides/connect-cloud-accounts/): Onboard AWS, Azure, and Google Cloud accounts in bulk with the connection wizard.
- [Search resources](/en/docs/discovery-governance/guides/search-resources/): Find resources with structured queries or natural language.
- [Import resources with Visual Import](/en/docs/discovery-governance/guides/visual-import/): Generate Pulumi IaC code for discovered resources.
- [Migrate a discovered stack](/en/docs/discovery-governance/guides/migrate-discovered-stack/): Move CloudFormation and ARM resources from a discovered stack to Pulumi IaC.
- [Export resource data](/en/docs/discovery-governance/guides/export-resource-data/): Export resource data to CSV or read it through the REST API.

## Policies

- [Use pre-built policy packs](/en/docs/discovery-governance/guides/pre-built-policy-packs/): Apply ready-made compliance packs for frameworks such as CIS, PCI DSS, and HITRUST.
- [Enforce AWS Organizations tag policies](/en/docs/discovery-governance/guides/aws-organizations-tag-policies/): Block deployments that are missing the tags your AWS Organizations tag policies require.
- [Write a policy pack](/en/docs/discovery-governance/guides/write-a-policy-pack/): Author custom policies in TypeScript, Python, or OPA.
- [Write OPA policies](/en/docs/discovery-governance/guides/write-opa-policies/): Write policies in Rego with Open Policy Agent.
- [Enforce policies in CI/CD](/en/docs/discovery-governance/guides/policies-in-ci-cd/): Run policy checks in your pipelines before changes deploy.

## Context API

- [Query the Context API](/en/docs/discovery-governance/guides/context-api/): Build selectors, follow relationships, and interpret graph query results.
