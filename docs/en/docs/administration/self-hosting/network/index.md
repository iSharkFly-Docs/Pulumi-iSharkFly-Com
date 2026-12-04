---
title: "Network reqs"
description: "The Pulumi Cloud networking ingress and egress information."
---
# Pulumi Cloud self-hosted network requirements

> **Note:** If you would like to evaluate the self-hosted Pulumi Cloud, [request a Proof of Concept (PoC)](https://www.pulumi.com/product/self-hosted/#self-hosted-trial) or [contact us](https://www.pulumi.com/contact/).

Self-hosted Pulumi Cloud comprises [three containers](/en/docs/administration/self-hosting/components/): the API, Console, and Migrations. These containers require several kinds of incoming and outgoing network access as well as access to various services depending on where you're deploying it to.

Although these containers require networking access by default, self-hosted Pulumi Cloud can configured to run in an air-gapped environment without external ingress and egress. Learn more in the [Deploying Pulumi Self-Hosted in Air-Gapped Environments guide](/en/docs/administration/self-hosting/airgapped/).

## Ingress

### Source - CLI/end user

- *443*: Access to the self-hosted Pulumi Cloud application (HTTPS)
- *80*: Redirect to port 443 (HTTP to HTTPS)

### Source - Console component

- *8080*: Access to API component (HTTP)

## Egress

### Destination - state storage

- Relevant storage medium
    - AWS S3 Service
    - Azure Blob Storage Service
    - Google Cloud Storage
    - S3 compatible storage

### Destination - MySQL Database

- *3306*: MySQL database
- *25*: SMTP for outgoing email (if used)
- *465*: SMTP over TLS for outgoing email (if used)
- *587*: SMTP over TLS for outgoing email (if used)

### Destination - Docker Services

- hub.docker.com
- index.docker.io
- auth.docker.io
- registry-1.docker.io
- download.docker.com
- production.cloudflare.docker.com

### Destination - OpenSearch

- *9200*: OpenSearch HTTP API (used for resource search)

### Destination - Additional outbound targets

These depend on what services you are using:

- Login/Auth services if SAML is configured

## Operations guide

For VPC architecture, multi-AZ networking, load balancing, auto-scaling, and DNS configuration best practices, see the [Networking operations guide](/en/docs/administration/self-hosting/operations/networking/).
