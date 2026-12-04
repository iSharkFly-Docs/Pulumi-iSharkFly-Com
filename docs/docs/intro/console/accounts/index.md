---
title: "Accounts"
description: "An overview of Accounts within the Pulumi Cloud Service."
---
# Accounts

If you haven't created your Pulumi account, navigate to [app.pulumi.com](https://app.pulumi.com) and sign
up. You may use any of the following identities to sign up:

* GitHub
* GitLab
* Atlassian
* [Email](https://app.pulumi.com/signin/email)
* [Single Sign-on](https://app.pulumi.com/signin/sso)

Your account lets you authenticate into the Pulumi Console, where you can do the
following:

* Manage your profile settings, including your account password, access tokens, and subscriptions
* [Add an organization](/docs/intro/console/organizations/) backed by Atlassian, GitHub, GitLab, or a SAML
  2.0-compatible identity provider, such as Active Directory, Okta, or G Suite
* [Manage your projects and stacks](/docs/intro/console/project-and-stack-management/)

## Profile

Your Pulumi user account profile is used to identify you across the Pulumi
Console.  Your account display name, avatar URL, and email address are
obtained from the identity provider you used for signing up. For example, your
GitHub identity.

To edit your profile information, navigate to **Profile Settings** by selecting
your avatar, then **Settings**. The **Profile** tab is displayed by default.

![User-profile page](/images/docs/reference/service/user-profile-page.png)

From this tab, you can:

* Update your display name and Avatar URL
* Update the email address associated with your Pulumi account
* Add third party identities for [collaborating with other developers](/docs/intro/console/organization-roles/)

### Adding New Identities{#adding-new-identities}

You can associate your Pulumi account with multiple identities. In addition to the one you have originally configured, you can add your identities with the following third party providers:

<div class="my-4 bg-gray-100 border-t border-b border-gray-300 md:flex justify-between items-center px-4 py-2 max-w-6xl">
<a class="block rounded hover:bg-gray-200 transition-all my-2 py-4 text-center px-6" href="https://id.atlassian.com/login"target="_blank">
<img class="inline-block h-8 w-auto -mb-2" src="/logos/tech/atlassian.svg">
<p>Atlassian</p>
</a>
<a class="block rounded hover:bg-gray-200 transition-all my-2 text-center md:mx-2 py-4 px-6" href="https://github.com/login" target="_blank">
<img class="inline-block h-8 w-auto" src="/logos/tech/github.svg" alt="GitHub">
<p>GitHub</p>
</a>
<a class="block rounded hover:bg-gray-200 transition-all my-2 text-center md:mx-2 py-4 px-6" href="https://gitlab.com/users/sign_in" target="_blank">
<img class="inline-block h-8 w-auto" src="/logos/tech/gitlab.svg">
<p>GitLab</p>
</a>
<a class="block rounded hover:bg-gray-200 transition-all my-2 py-4 text-center px-6" href="/docs/guides/saml/" target="_blank">
<img class="inline-block h-8 w-auto" src="/logos/tech/saml.svg">
<p>SAML 2.0</p>
</a>
</div>

Connecting these additional identities will enable
you to join Pulumi organizations that are backed by those systems. Note that only
organization admins can add members to a Pulumi organization.

In order to be invited as a member of a Pulumi organization, you must connect
your account with the organization's backing identity provider. Once your
account is linked to your third party identity, you will then show up on the
list of users that the organization admin can invite.

## Account Security

This tab lets you change your password. Note that your password must be at least six characters long.

## Access Tokens

This tab lets you manage the [access tokens](https://en.wikipedia.org/wiki/Access_token) used for logging into the Pulumi service. It provides a list of all the access tokens associated with your account, including a description and last used information for each token.

When you run [`pulumi login`](https://www.pulumi.com/docs/reference/cli/pulumi_login/) from the command line, you will be prompted for an access token. Once obtained, the access token logs you into the Pulumi Console and lets you interact with the Pulumi service and manage your stacks.

![Access tokens](/images/docs/reference/service/access-tokens.png)

You can create additional access tokens on this tab by selecting **Create token**. Similarly, you may remove an unused token by highlighting it on the list and selecting "Remove access token".

## Subscription

This tab provides details on your subscription information, which is the Pulumi Community Edition by default. It also provides ways to contact Pulumi for additional support.

## Integrations

This tab provides a list of Pulumi's Continuous Delivery guides. Select your favorite CI/CD platform to learn more about how to integrate it with Pulumi.
