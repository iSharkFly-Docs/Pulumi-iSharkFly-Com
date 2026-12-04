---
title: "Okta"
description: "This page provides a walkthrough important aspects of configuring Okta as a SAML SSO identity provider (IdP)."
---
# SAML: Configuring Okta

This guide walks you through configuring Okta as a [SAML SSO](/en/docs/administration/guides/saml/) identity provider (IdP) for Pulumi Cloud.

## Creating the Okta application

The first step is to create a new Okta Application Integration. Of the various "sign-in methods"
available, choose **SAML 2.0**.

![Creating an Okta Application](/en/static/images/docs/reference/service/saml-okta/create-okta-application.png)

### Configuring the application

Next you will be guided through a wizard to configure the Okta application. The first step is to
give it a name---Pulumi Cloud for example---and an [icon](https://www.pulumi.com/brand/).

![Configuring a SAML Integration](/en/static/images/docs/reference/service/saml-okta/create-saml-integration.png)

The next step is to configure the SAML application's settings.


::: info
The values you need to use are dependent upon your Pulumi organization name. Be sure to replace <code v-pre>&lt;orgName&gt;</code> with your actual organization name.
:::


| SAML Setting | Value |
| --------------- | ----- |
| Single Sign-on URL | <code v-pre>https://api.pulumi.com/login/&lt;orgName&gt;/sso/saml/acs</code> |
| Audience URI | <code v-pre>https://api.pulumi.com/login/&lt;orgName&gt;/sso/saml/metadata</code> |
| Default Relay State | <code v-pre>https://api.pulumi.com/login/&lt;orgName&gt;/sso</code> |
| Name ID Format | `Persistent` |
| App username | `Email` |


::: warning
**Important:** Do not change the value of the Name ID Format once your users have started using Pulumi. Once a given SAML identity has been associated with a user, any change to the username sent by Okta will result in login failures for that user.
:::


In addition, you can optionally provide two attribute statements so that users
who sign in with their Okta credentials will have proper user names.

| Attribute | Value |
| --------- | ----- |
| firstName | user.firstName |
| lastName  | user.lastName  |

If you plan on using [SCIM](/en/docs/administration/guides/scim/okta/), you will need to provide the above attributes, in addition to the `email` attribute.

| Attribute | Value |
| --------- | ----- |
| email     | user.email |

![Configuration Settings](/en/static/images/docs/reference/service/saml-okta/configure-saml-settings.png)

### User assignments

After the Pulumi SAML application has been created in Okta, the next step is to assign users to it.
This will grant specific users or groups access to sign into Pulumi with their Okta-provided
credentials.

To assign users or groups to the application, navigate to the **Assignments** tab on the application
page.

![User Assignments](/en/static/images/docs/reference/service/saml-okta/user-assignments.png)

## Configuring your Pulumi organization


::: info
The admin who makes this change can't belong to other, unrelated Pulumi organizations. Pulumi rejects the switch to SAML otherwise, and the error surfaces at the last step of setup. Either have an admin who belongs only to this organization make the change, or leave the other organizations first.
:::


To configure Pulumi Cloud with details on your new Okta-based SAML application, you need to
obtain the IdP metadata document from Okta and then provide it to Pulumi.

First, navigate to the **Sign On** tab on the application page and click the
**"View SAML setup instructions"** link in the right column.

![View Setup Instructions](/en/static/images/docs/reference/service/saml-okta/view-setup-instructions.png)

Next, scroll to the bottom of the setup instructions and select the value in the large text box
with the heading "Provide the following IDP metadata to your SP provider". That's the full SAML
Identity Provider SSO descriptor, which contains all of the settings Pulumi needs to verify
a user's identity.

![SAML Application Metadata](/en/static/images/docs/reference/service/saml-okta/okta-xml-descriptor.png)

With the block of XML text in your clipboard:

1. Sign in to Pulumi Cloud and navigate to your organization.
1. Select **Settings** > **Access Management**.
1. Select the **Other** tab.
1. In the **Membership Requirements** section, select **Change requirements**.
1. Select **SAML SSO** and then **Next**.
1. Paste the IdP metadata descriptor into the text area.
1. Select **Apply changes**.

## Optional: configure session lifetime

This step is optional. If you skip it, Pulumi Cloud uses the default session lifetime of 12 hours. For details, see [Session lifetime](/en/docs/administration/guides/saml/sso/#session-lifetime).

Pulumi Cloud uses the `SessionNotOnOrAfter` attribute in the `AuthnStatement` element to set the session lifetime. To set this attribute in Okta, use a [SAML assertion inline hook](https://developer.okta.com/docs/guides/saml-inline-hook/main/).

The JSON payload the inline hook sends to Okta should contain the following:

```json
{
  "commands": [
    {
      "type": "com.okta.assertion.patch",
      "value": [
        {
          "op": "add",
          "path": "/authentication/sessionLifetime",
          "value": 21600 // Lifetime in seconds
        }
      ]
    }
  ]
}
```

## Signing in to Pulumi using Okta

Members of your Okta application can now sign in to Pulumi. Navigate to
[https://app.pulumi.com/signin/sso/](https://app.pulumi.com/signin/sso/) and enter the
name of your Pulumi organization.

## Troubleshooting

For help resolving SAML SSO configuration issues, see the [SAML SSO troubleshooting guide](/en/docs/administration/guides/saml/troubleshooting/) or [contact support](https://www.pulumi.com/support/new/).
