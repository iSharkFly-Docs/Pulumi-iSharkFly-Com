---
title: "Pulumi Cloud"
description: "Pulumi Cloud is Pulumi's default state backend and adds access control, secrets, policy enforcement, and drift detection for teams operating at scale."
---
# Pulumi Cloud

Pulumi Cloud is the default [state backend](/en/docs/iac/concepts/state-and-backends/) for the Pulumi CLI. It is also a managed platform that adds the capabilities teams need to operate Pulumi at scale: access control, reusable configuration and secrets, policy enforcement, cloud resource inventory, scheduled drift detection, managed deployments, and an AI agent. Using Pulumi Cloud is optional; Pulumi also works with a [self-managed (DIY) backend](/en/docs/iac/operations/stack-management/using-a-diy-backend/). Pulumi Cloud is the default because it removes the work of running, securing, and scaling a backend yourself.

On top of state, Pulumi Cloud adds:

- **[Role-based access control](/en/docs/administration/concepts/rbac/teams/)** with SAML/SSO integration and fine-grained [access tokens](/en/docs/administration/concepts/access-tokens/) for automation.
- **Reusable configuration and secrets** via [Pulumi ESC](/en/docs/esc/), so environments can be defined once and consumed across stacks.
- **[Policy as code](/en/docs/discovery-governance/concepts/policy-as-code/)** enforcement applied centrally to every update, with pre-built policy packs for common security, compliance, and cost rules.
- **[Cloud resource inventory](/en/docs/discovery-governance/)** that discovers resources across your cloud accounts, including resources not managed by Pulumi.
- **Scheduled [drift detection](/en/docs/deployments/concepts/drift/)** that alerts you or remediates automatically when deployed infrastructure diverges from its declared state.
- **Managed [deployments](/en/docs/deployments/concepts/)** that run Pulumi operations remotely, for example in response to Git pushes, and emit [webhooks](/en/docs/deployments/concepts/webhooks/) for event-driven workflows.
- **[Pulumi Neo](/en/docs/ai/)**, an AI agent that helps debug deployments, write infrastructure as code, and answer questions about your environment.
- **Ephemeral environments** such as Review Stacks and TTL Stacks.

Pulumi Cloud is available as a hosted SaaS and as a [self-hosted](/en/docs/administration/self-hosting/) edition you can run in your own environment. The Free edition costs nothing. [Sign up for a Pulumi account](https://app.pulumi.com/signup) to get started.

For a detailed, capability-by-capability comparison of Pulumi Cloud and open source Pulumi, including which features are available with each option and what operational concerns each one entails, see [Pulumi Cloud vs. OSS](/en/docs/iac/guides/basics/pulumi-cloud-vs-oss/).

## Organizations

An organization is the top-level account in Pulumi Cloud that groups related projects, stacks, and people. It is the primary unit of collaboration: [teams](/en/docs/administration/concepts/rbac/teams/) and [role-based access control](/en/docs/administration/concepts/rbac/), billing, and shared [Pulumi ESC](/en/docs/esc/) environments all belong to an organization. The organization name is also the first segment of a stack's fully qualified name, in the form <code v-pre>&lt;organization&gt;/&lt;project&gt;/&lt;stack&gt;</code>.

When you sign up for Pulumi Cloud, you create your first organization: either one on the Free edition for a personal project, or one that starts a free trial for working with your team. You can also create more organizations or be invited to existing ones. See [Accounts and organizations](/en/docs/administration/concepts/accounts/#accounts-and-organizations). You can be a member of multiple organizations at once, and you switch between them in the Pulumi Cloud console or with the [`pulumi org`](/docs/iac/cli/commands/pulumi_org/) CLI commands.

### Getting the current organization programmatically

Your program can read the name of the organization it is deploying into at runtime, which is useful for naming or tagging resources or for constructing references to other stacks.

<Chooser type="language" options="typescript,python,go,csharp,java,yaml,hcl" />

<Choosable type="language" values="typescript">


```typescript
const organization = pulumi.getOrganization();
```


</Choosable>
<Choosable type="language" values="python">


```python
organization = pulumi.get_organization()
```


</Choosable>
<Choosable type="language" values="go">


```go
organization := ctx.Organization()
```


</Choosable>
<Choosable type="language" values="csharp">


```csharp
var organization = Deployment.Instance.OrganizationName;
```


</Choosable>
<Choosable type="language" values="java">


```java
var organization = ctx.organizationName();
```


</Choosable>
<Choosable type="language" values="yaml">


```yaml
variables:
  organization: ${pulumi.organization}
```


</Choosable>
<Choosable type="language" values="hcl">


```hcl
locals {
  organization = pulumi.organization
}
```


</Choosable>
