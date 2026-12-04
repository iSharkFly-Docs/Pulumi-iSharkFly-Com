---
title: "Introducing Automatic API Docs in Private Registry"
description: "Auto-generate API docs for infrastructure components in Pulumi Private Registry."
date: 2025-08-27
authors: ["idp-team"]
tags: ["internal-developer-platform", "private-registry", "infrastructure-components", "platform-engineering"]
---
# Introducing Automatic API Docs in Private Registry

<p class="blog-meta">2025-08-27 · idp-team</p>

Building and maintaining reusable infrastructure has always been about more than just writing good code. It's about making that code discoverable, understandable, and easy to adopt across your organization. Today, we're excited to announce a new feature that removes significant friction from sharing and consuming [infrastructure components](/en/docs/iac/concepts/components/): automatic multi-language API documentation in [Pulumi Private Registry](/en/docs/idp/concepts/private-registry/).


## The Challenge of Sharing Infrastructure at Scale

[Platform teams](https://www.pulumi.com/product/internal-developer-platforms/) invest significant effort in creating [reusable infrastructure components](/en/docs/idp/guides/best-practices/patterns/). But creating the infrastructure is only half the battle. The real challenge comes in making these resources discoverable and usable by development teams across the organization.

Until now, platform teams publishing components faced a discovery challenge. While developers get excellent IDE support with autocomplete once they're coding, teams first need to know what components exist, understand their capabilities, and evaluate which one fits their needs. Without browsable API documentation in the registry, developers couldn't easily discover available components or compare versions. Security and compliance teams lacked visibility into what infrastructure patterns were being shared. And platform teams had no central place to showcase their catalog of approved, battle-tested components that encode organizational best practices.

## From Code to Comprehensive Docs

Starting today, whenever you publish a component to your Pulumi private registry, whether it's a brand new component or an updated version, Pulumi automatically generates comprehensive API documentation for all of the component's resources.

### How It Works

When you run `pulumi package publish` for your component, we analyze your component's structure, inputs, outputs, and resources to generate rich, interactive API documentation. This documentation is immediately available in your private registry, formatted consistently across all Pulumi-supported languages.

### Multi-Language Support Out of the Box

One of Pulumi's core strengths is our [multi-language components](/en/blog/pulumi-components/): write once in your preferred language, and teams can consume the component in [Python, TypeScript, Go, .NET, Java, or YAML](/en/docs/iac/languages-sdks/). The automatic documentation generation embraces this philosophy.

When you [publish a component](/en/docs/idp/guides/publishing-from-github-actions/) written in Python, developers using TypeScript can view the TypeScript-specific documentation. The same component shows Go developers idiomatic Go code. This language-specific documentation removes the last barrier to [cross-team component adoption](/en/docs/idp/guides/best-practices/patterns/components-using-other-components/).

![Multi-language component support](/en/blog/registry-component-api-docs/multi-lang-apis.jpg)

### Improving Discoverability and Adoption

With automatic API documentation, your [private registry](/en/blog/announcing-pulumi-private-registry/) transforms from a simple package repository into a comprehensive catalog. Developers can:

* Browse available components and immediately understand their purpose and usage
* See all available configuration options with type information  
* Evaluate what infrastructure each component provisions before choosing to adopt it

This dramatically reduces the time from component discovery to successful deployment, accelerating your organization's [infrastructure velocity](/en/blog/platform-engineering-pillars-2/).

## Getting Started

Automatic API docs are available today for all [Pulumi Cloud](https://www.pulumi.com/product/) customers with access to private registry. To start generating docs, simply [publish your component](/en/docs/idp/concepts/private-registry/#publish-a-component). Documentation generation happens automatically with no configuration required, and docs will automatically appear for existing components.

## Looking Ahead

Automatic API docs represent our continued investment in making Pulumi the most productive platform for infrastructure teams. By removing friction from the component lifecycle, we're enabling platform teams to focus on what matters most: building robust, secure, and scalable [infrastructure patterns](/en/docs/idp/guides/best-practices/patterns/) that accelerate their entire organization.

We're excited to see how teams use them to build more effective [internal developer platforms](/en/blog/announcing-pulumi-idp/). As always, we'd love to hear your feedback and learn about your use cases on our [Pulumi Cloud requests repository](https://github.com/pulumi/pulumi-cloud-requests).

Ready to streamline your infrastructure development workflow? Get started with [Pulumi Cloud](https://app.pulumi.com/signup) or check out our [IDP documentation](/en/docs/idp/concepts/) to learn more about [building with components](/en/docs/idp/guides/best-practices/four-factors/) and [workflows](/en/docs/idp/concepts/no-code-stacks/).
