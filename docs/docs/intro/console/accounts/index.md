---
title: "Accounts"
description: "An overview of Accounts within the Pulumi Cloud Service."
---
# 账户

如果您还没有 Pulumi 账户，请访问 [app.pulumi.com](https://app.pulumi.com) 进行注册。您可以使用以下任一身份注册：

* GitHub
* GitLab
* Atlassian
* [邮箱](https://app.pulumi.com/signin/email)
* [单点登录（SSO）](https://app.pulumi.com/signin/sso)

您的账户可用于登录 Pulumi 控制台，在控制台中您可以执行以下操作：

* 管理个人资料设置，包括账户密码、访问令牌和订阅
* [添加组织](/docs/intro/console/organizations/)，该组织可使用 Atlassian、GitHub、GitLab，或兼容 SAML 2.0 的身份提供商（例如 Active Directory、Okta 或 G Suite）进行身份验证
* [管理项目和堆栈](/docs/intro/console/project-and-stack-management/)

## 个人资料{#profile}

您的 Pulumi 用户账户资料用于在 Pulumi 控制台中标识您的身份。账户显示名称、头像 URL 和邮箱地址均从您注册时所使用的身份提供商获取，例如您的 GitHub 身份信息。

要编辑个人资料信息，请点击头像，进入 **Profile Settings**，然后选择 **Settings**。默认显示 **Profile** 标签页。

![用户个人资料页面](/images/docs/reference/service/user-profile-page.png)

在此标签页中，您可以：

* 更新显示名称和头像 URL
* 更新与 Pulumi 账户关联的邮箱地址
* 添加第三方身份，以便[与其他开发者协作](/docs/intro/console/organization-roles/)

### 添加新身份{#adding-new-identities}

您可以将 Pulumi 账户关联多个身份。除了最初配置的身份外，您还可以添加以下第三方提供商的身份：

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

关联这些额外身份后，您即可加入由这些系统提供身份验证的 Pulumi 组织。请注意，只有组织管理员才能向 Pulumi 组织添加成员。

要被邀请成为 Pulumi 组织的成员，您必须将账户与该组织的身份提供商进行关联。账户关联第三方身份后，您就会出现在组织管理员可邀请的用户列表中。

## 账户安全{#account-security}

此标签页可用于修改密码。请注意，密码长度至少须为六个字符。

## 访问令牌{#access-tokens}

此标签页用于管理[访问令牌](https://en.wikipedia.org/wiki/Access_token)，这些令牌用于登录 Pulumi 服务。页面会列出与您账户关联的所有访问令牌，并显示每个令牌的描述和最近使用信息。

在命令行中运行 [`pulumi login`](https://www.pulumi.com/docs/reference/cli/pulumi_login/) 时，系统会提示您输入访问令牌。获取访问令牌后，即可通过它登录 Pulumi 控制台，与 Pulumi 服务交互并管理您的堆栈。

![访问令牌](/images/docs/reference/service/access-tokens.png)

您可以在此标签页中点击 **Create token** 创建新的访问令牌。同样，如果某个令牌不再使用，您可以在列表中选中它，然后选择 "Remove access token" 将其删除。

## 订阅{#subscription}

此标签页提供订阅详情，默认为 Pulumi Community Edition。您还可以通过此页面联系 Pulumi 获取更多支持。

## 集成{#integrations}

此标签页列出了 Pulumi 的持续交付（Continuous Delivery）指南。选择您常用的 CI/CD 平台，即可进一步了解如何将其与 Pulumi 集成。
