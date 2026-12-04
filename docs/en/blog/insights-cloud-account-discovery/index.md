---
title: "Announcing Public Preview of Insights Account Discovery"
description: "Insights Account Discovery makes it easy for you to gain visibility of your entire infrastructure regardless of how it is managed"
date: 2024-12-02
authors: ["craig-symonds"]
tags: ["insights", "resources"]
---
# Announcing Public Preview of Insights Account Discovery

<p class="blog-meta">2024-12-02 · craig-symonds</p>

::: info
Note: This post discusses Pulumi Copilot, which Pulumi Neo has replaced. [Learn about Neo →](/en/docs/ai/)
:::


Enterprise cloud infrastructures are complex environments that are evolved over time and made up of thousands of different kinds of resources. Enabling customers to wrap their arms around this complexity and get a complete understanding of the scope and structure is the goal of the Pulumi Insights 2.0 product.


<div class="video-container"><iframe src="https://www.youtube.com/embed/fa7s5_oYnaM" title="YouTube video" frameborder="0" allowfullscreen></iframe></div>

We are excited to announce the public preview of Insights Account Discovery that makes it easy for you to gain visibility of your entire infrastructure regardless of how it is managed. Insights provides the tools to find, group and drill into your resources as needed to make sense of all aspects of your cloud infrastructure. In addition Copilot AI gives you the ability to get answers about your infrastructure that can be challenging to get in other ways, dramatically simplifying the work needed to move your infrastructure forward.

### Account Management

To get started, Insights Account Discovery provides a simple UI approach to setting up all of your infrastructure accounts to be scanned and read into the Insights supergraph. Once discovered, all of your infrastructure resources can then be seen in the Resource Explorer and accessed by Pulumi Copilot and Resource Search, providing you the tools needed to deliver on your strategic infrastructure goals.

Account Discovery starts with the new Accounts page to provide a list of all accounts created along with the current status of the latest account scans. The Accounts page is the single place to go to manage all aspects of the Insights Account Discovery process.

<video controls src="https://www.pulumi.com/en/blog/insights-cloud-account-discovery/accounts.mp4"></video>

### Account Creation

From this page you can create new Accounts to provide the configuration and credentials needed for Insights to regularly scan and manage your infrastructure. Once you create a new top level Account, Insights will automatically create child accounts, based on the underlying platform model, for each group you enabled. These child accounts enable you to control the discovery behavior for each group separately. For example, AWS enables you to divide you infrastructure into regions and Insights will create separate child accounts for each region you specify.


::: info
Account Discovery leverages Pulumi ESC to enter and manage the credentials needed for the Discovery process to find and read all of the infrastructure resources. By relying on ESC, Insights aligns with enterprise best practices for creating and handling application secrets.
:::


<video controls src="https://www.pulumi.com/en/blog/insights-cloud-account-discovery/create-account.mp4"></video>

### Understanding Your Infrastructure

Once each of your Accounts have started scanning, your resources will be displayed in the Insights Resources Explorer along with all infrastructure as code resources that you have imported. The Resources Explorer and Resources Search enables you to ask questions and factor your resources into logical groupings that significantly improves the process for managing your infrastructure and getting answers to key questions needed for your projects. For example, you can ask the AI Resource Search to 'Find all public IP addresses' and any other question you might have about your infrastructure.

<video controls src="https://www.pulumi.com/en/blog/insights-cloud-account-discovery/resources.mp4"></video>

### More to Come

We are excited about the potential of Pulumi Insights and are working hard to bring additional capabilities to continue to simplify the experience of managing today's complex cloud environments. Watch for additional features like Pulumi Crossguard Policy support for Discovered resources, along with additional platform support, and more, coming soon.

Insights Account Discovery is free while in public preview, with per-resource pricing for Team, Enterprise and Business Critical tiers coming in Q1 2025.

### Conclusion

The addition of Account Discovery significantly expands the scope of Pulumi Insights. You can now leverage the capabilities of Insights 2.0, not just for your Pulumi IaC managed resources, but for all resources in your infrastructure regardless of how they are managed. With Pulumi Copilot and Resource Search, you are able to gain insights and ask questions about your infrastructure that would otherwise be challenging to answer, saving time and providing the critical information needed.

For additional information about Pulumi Insights please refer to: [Pulumi Insights](https://www.pulumi.com/product/discovery-governance/)
