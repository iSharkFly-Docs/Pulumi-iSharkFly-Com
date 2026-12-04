---
title: "Permission Sets"
description: "Learn about permission sets in Pulumi Cloud and how they control access to resources"
---
# Permission Sets

Permission sets in Pulumi Cloud are predefined bundles of [scopes](/en/docs/administration/concepts/rbac/scopes/) that are commonly used together. They provide a convenient way to grant related access rights to an [entity](/en/docs/administration/concepts/rbac/entities/) (resource) or set of entities (resources).

Every permission set belongs to a specific [entity type](/en/docs/administration/concepts/rbac/entities/#entity-types) (stacks, environments, or cloud accounts) and can only include scopes of that same type.

## Default permission sets

Pulumi Cloud provides several default permission sets that you can use to quickly get started.


### Stack permission sets


### Environment permission sets


### Cloud account permission sets


### Organization settings permission sets

These permission sets bundle organization-level (global) scopes. Rather than granting access to a specific [entity](/en/docs/administration/concepts/rbac/entities/), they set a role's [organization access level](/en/docs/administration/concepts/rbac/entities/#organization-level-access) — the permissions for org-wide operations such as billing, member management, and creating resources.


## Custom permission sets

### Creating custom permission sets

To create a custom permission set, you must be an organization admin.

1. Visit **Settings** > **Access management** and select the **Permission sets** tab.
1. To create a new permission set, select **Create custom permission set** within the associated entity group.
1. Provide a unique name for the permission set. Optionally, but recommended, provide a description to contextualize the permission set and its purpose.
1. Select the scopes you would like to bundle within this permission set.
1. Select **Create permission set**. The panel closes and your new permission set appears on the permission sets page.

You can now assign this custom permission set to roles within your organization.


::: info
A custom permission set cannot be deleted while it is in use by one or more roles. Remove the permission set from those roles before deleting it.
:::


## Related resources

* [Scopes](/en/docs/administration/concepts/rbac/scopes/): The most granular access rights in Pulumi Cloud, written as `object:action`. Each scope belongs to one entity type and is the building block of permission sets.
* [Entities and organization-level access](/en/docs/administration/concepts/rbac/entities/): The objects that permission sets are granted on (stacks, environments, and cloud accounts), plus the organization-level access that governs org-wide operations.
* [Roles](/en/docs/administration/concepts/rbac/roles/): Collections of permission sets applied to entities and combined with an organization access level. You assign a role to users, teams, and machine tokens.
* [Teams](/en/docs/administration/concepts/rbac/teams/): Groups of users that can be assigned roles and entity access. Each member inherits the union of the team's roles on top of their own role.
