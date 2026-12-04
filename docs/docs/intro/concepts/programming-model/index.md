---
title: "Programming Model"
---
# Programming Model

<script setup>
import { onMounted } from "vue"

onMounted(() => {
    // The following list maps the headings that previously appeared on this page to their new locations.
    // We use this list to determine whether we can redirect visitors from the old content to the new.
    var redirects = {
        "#additionalsecretoutputs": "/docs/intro/concepts/resources/#additionalsecretoutputs",
        "#aliases": "/docs/intro/concepts/resources/#aliases",
        "#all": "/docs/intro/concepts/inputs-outputs/#all",
        "#apply": "/docs/intro/concepts/inputs-outputs/#apply",
        "#assets-and-archives": "/docs/intro/concepts/assets-archives",
        "#autonaming": "/docs/intro/concepts/resources/#autonaming",
        "#components": "/docs/intro/concepts/resources/#components",
        "#config": "/docs/intro/concepts/config",
        "#custom-resources": "/docs/intro/concepts/resources/#custom-resources",
        "#declaring-infrastructure": "/docs/intro/concepts/#overview",
        "#deletebeforereplace": "/docs/intro/concepts/resources/#deletebeforereplace",
        "#dependson": "/docs/intro/concepts/resources/#dependson",
        "#dynamicproviders": "/docs/intro/concepts/resources/#dynamicproviders",
        "#explicit-provider-configuration": "/docs/intro/concepts/resources/#explicit-provider-configuration",
        "#import": "/docs/intro/concepts/resources/#import",
        "#introduction": "/docs/intro/concepts",
        "#lifting": "/docs/intro/concepts/inputs-outputs/#lifting",
        "#names": "/docs/intro/concepts/resources/#names",
        "#outputs": "/docs/intro/concepts/inputs-outputs",
        "#outputs-and-strings": "/docs/intro/concepts/inputs-outputs/#outputs-and-strings",
        "#program-structure": "/docs/intro/concepts/#overview",
        "#programs": "/docs/intro/concepts/#overview",
        "#providers": "/docs/intro/concepts/resources/#providers",
        "#reading-configuration-values": "/docs/intro/concepts/config/#code",
        "#resource-get": "/docs/intro/concepts/resources/#resource-get",
        "#resource-providers": "/docs/intro/concepts/resources/#providers",
        "#resourceoptions": "/docs/intro/concepts/resources/#options",
        "#resources": "/docs/intro/concepts/resources",
        "#runtime": "/docs/intro/concepts/",
        "#runtime-functions": "/docs/intro/concepts/",
        "#secrets": "/docs/intro/concepts/secrets",
        "#stack-outputs": "/docs/intro/concepts/stack/#outputs",
        "#stack-references": "/docs/intro/concepts/stack/#stack-references",
        "#transformations": "/docs/intro/concepts/resources/#transformations",
    };

    // Fall back to the concepts overview after a few seconds when the old anchor is unknown.
    const redirect = redirects[location.hash];
    if (redirect) location.href = redirect;
    else setTimeout(() => { location.href = "/docs/intro/concepts/" }, 4000);
})
</script>


This content has moved. Redirecting to [Architecture &amp; Concepts](/docs/intro/concepts/)...
