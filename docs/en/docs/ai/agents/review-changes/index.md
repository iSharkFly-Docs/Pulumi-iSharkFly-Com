---
title: "Review proposed changes"
description: "Review an agent's proposed code, preview results, and pull request before deploying through your team's workflow."
---
# Review proposed changes

Ask an agent to prepare a pull request when an assignment requires an infrastructure code change. Review and merge the pull request, then use your team's deployment workflow to apply it.

<span id="specify-the-change"></span>

For repository and credential setup, see [Integrations](/en/docs/ai/agents/integrations/) and [Permissions and approvals](/en/docs/ai/agents/permissions/).

## Check the code and preview

Read the proposed diff and confirm that it addresses the assignment without unrelated changes. Check the preview for resource creations, updates, deletions, and replacements. Review any policy results and test output alongside the code.

Some preview values, such as the IDs of new resources, can remain unknown until an update. If the preview fails or is unavailable, ask the agent to explain what it could not validate before deciding whether to proceed.

See [Run previews](/en/docs/ai/agents/previews/) for setup and approval controls, and [Prepare pull requests](/en/docs/ai/agents/pull-requests/) for the version control workflow.

## Request revisions

Reply in the task with the specific change you need. Identify the file, resource, or preview result that needs attention. Ask for another preview when a revision changes the infrastructure plan.

For shared agents, teammates need [permission to contribute](/en/docs/ai/agents/permissions/#give-teammates-access). A Neo task shared through a read-only link does not let viewers direct the agent; send feedback to the task owner.

## Merge and deploy

Run a final preview against the code you intend to merge. An earlier preview may no longer reflect changes to the code, configuration, or infrastructure, and does not guarantee that an update will succeed.

Use your repository's review and merge requirements. After merging, deploy through the workflow your team uses to validate and apply infrastructure changes. Approving an action in an agent task does not replace repository reviews or deployment approvals.
