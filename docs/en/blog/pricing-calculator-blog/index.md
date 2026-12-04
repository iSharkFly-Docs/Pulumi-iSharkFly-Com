---
title: "Introducing the Pulumi Cloud Team Edition Cost Calculator"
description: "Introducing the new Pulumi Cloud Team edition pricing calculator to make estimating new costs for prospective customers easier than ever."
date: 2023-12-15
authors: ["meagan-cojocar"]
tags: ["features", "pricing"]
---
# Introducing the Pulumi Cloud Team Edition Cost Calculator

<p class="blog-meta">2023-12-15 · meagan-cojocar</p>

Pulumi Cloud pricing is straightforward- a charge per resource hour for every resource managed by Pulumi Cloud and a charge for every deployment minute (only applicable if using Pulumi Deployments). However, when prospective customers first look at Pulumi Cloud costs it can be overwhelming to determine what your workload will look like and then do the math.

Today we are making available a simple tool for estimating your cost on the Team Edition of Pulumi Cloud to get prospective customers to the information as quickly as possible.

Just input the number of resources in all your cloud accounts and the percentage of time they will be up (12 hours a day would be 50% of the time) and you have an estimate of your costs! If you are already using Pulumi for your infrastructure as code (IaC) you can run a `pulumi preview` to see the resource count in a stack. Add your estimated deployment minutes to see Pulumi Deployments costs included. The amount of time it takes to run an update on a stack locally is a good starting place for estimating deployment costs. Toggle from Per Month to Per Day to see your daily cost estimate instead of monthly.

<p><a class="cta-button" href="https://www.pulumi.com/pricing/#calculator">Calculate Pulumi Cloud Costs</a></p>

![Screenshot of the pricing calculator](/en/blog/pricing-calculator-blog/pricing_calc.png)

What inputs are required:

- Number of resources
- Utilization
- Deployment minutes (optional)

The pricing calculator then provides:

- Estimated cost per month or day
- Free credits included
- Cost per credit

And just like that you have your estimate! For customers who will be spending over $20,000 a year, please [contact sales](https://www.pulumi.com/contact) to see what bulk discount options are available for your organization.
