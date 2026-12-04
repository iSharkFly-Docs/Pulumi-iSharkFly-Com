---
title: "Microsoft Entra ID"
description: "This page provides a walkthrough important aspects of configuring Entra ID as a SAML SSO identity provider (IDP)."
---
# SAML: Configuring Microsoft Entra ID

This guide walks you through configuring Microsoft Entra ID as a [SAML SSO](/en/docs/administration/guides/saml/) identity provider
(IDP) for Pulumi Cloud.

## Configuring Microsoft Entra ID

### Add an application to your Entra ID tenant

1. In the Azure portal, on the left navigation panel, select **Microsoft Entra ID**.

1. Select **Add** then in the dropdown, select **Enterprise application**. It will take you to the Microsoft Entra Gallery.

    ![New application](/en/static/images/docs/reference/service/saml-aad/new-application.png)

1. Select **Create your own application** and in the **Create your own application** panel, enter
   _Pulumi Cloud_ as the application name. Make sure the **Non-gallery** option is selected, then select **Create**.

    ![Non-gallery application](/en/static/images/docs/reference/service/saml-aad/non-gallery-application.png)

1. In the new _Pulumi Cloud_ application, navigate to the **Single sign-on** section, and
  select **SAML**.

    ![Single sign-on settings](/en/static/images/docs/reference/service/saml-aad/single-sign-on.png)

1. Select the **Edit** icon on the **Basic SAML Configuration** panel.

    ![SAML configuration](/en/static/images/docs/reference/service/saml-aad/saml-configuration.png)

### Enter Pulumi configuration into your Entra ID application

> **Note:** The values you need to use are dependent upon your Pulumi organization name. Be sure to replace `acmecorp` with your actual organization name.

| SAML Setting | Value |
| --------------- | ----- |
| Identifier (Entity ID) | <code v-pre>https://api.pulumi.com/login/&lt;acmecorp&gt;/sso/saml/metadata</code> |
| Reply URL | <code v-pre>https://api.pulumi.com/login/&lt;acmecorp&gt;/sso/saml/acs</code> |
| Relay State | <code v-pre>https://api.pulumi.com/login/&lt;acmecorp&gt;/sso</code> |

![Edited SAML configuration](/en/static/images/docs/reference/service/saml-aad/edited-saml-configuration.png)

### Configure the name identifier format

1. Select the **Edit** icon on the **Attributes & Claims** panel.

    ![User Attributes & Claims Panel](/en/static/images/docs/reference/service/saml-aad/attributes-and-claims-panel.png)

1. Then, select **Unique User Identifier (Name ID)** under **Required claim**.

    ![User Attributes & Claims](/en/static/images/docs/reference/service/saml-aad/attributes-and-claims.png)

1. In the **Manage User Claims** panel, expand **Choose name identifier format** and select **Email address**.

    ![Manage Name Identifier Format](/en/static/images/docs/reference/service/saml-aad/name-identifier-format.png)

1. Finally, select **Save** at the bottom of the **Manage User Claims** panel.

> **Important:** Do not change the value of Name ID Format value once your users have started using Pulumi---not even switching its value between Email or Persistent.
<br />
> **Note:** Be sure to assign users and groups to use your new _Pulumi Cloud_ SAML application.
> That is how you can control membership access to your Pulumi organization. See the
> [Entra ID documentation](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal)
> for more information.

Now that the Entra ID side of the SAML SSO configuration is complete, you will need
to configure Pulumi Cloud to receive SAML SSO requests from your
Entra ID application.

## Configuring your Pulumi organization


::: info
The admin who makes this change can't belong to other, unrelated Pulumi organizations. Pulumi rejects the switch to SAML otherwise, and the error surfaces at the last step of setup. Either have an admin who belongs only to this organization make the change, or leave the other organizations first.
:::


To configure your Pulumi organization to accept SAML SSO requests from Entra ID, you will need to
download the SAML application's configuration data and then pass that to Pulumi.

1. Back on the Entra ID application's settings page, select the **SAML Certificates** panel.
  Then select **Download** next to **Federated Metadata XML** and save the resulting file.

    ![Download XML](/en/static/images/docs/reference/service/saml-aad/download-xml.png)

1. Sign in to Pulumi Cloud and navigate to your organization.
1. Select **Settings** > **Access Management**.
1. Select the **Other** tab.
1. In the **Membership Requirements** section, select **Change requirements**.
1. Select **SAML SSO** and then **Next**.
1. Open the XML document you downloaded from the Entra ID portal and paste its full contents into the text area.
1. Select **Apply changes**.

## Signing in to Pulumi using Entra ID

Once your Entra ID application is created and its configuration data passed to Pulumi, you can sign in to
Pulumi Cloud using your SAML SSO credentials. Navigate to
[https://app.pulumi.com/signin/sso/](https://app.pulumi.com/signin/sso/) and enter the
name of your Pulumi organization. If everything is configured correctly, you should be prompted to
sign in to your Entra ID instance, and then immediately be redirected back to Pulumi Cloud.

## Troubleshooting

For help resolving SAML SSO configuration issues, see the [SAML SSO troubleshooting guide](/en/docs/administration/guides/saml/troubleshooting/) or [contact support](https://www.pulumi.com/support/new/).
