---
title: "Neo: Share Tasks for Collaborative AI Infrastructure Operations"
description: "Collaborate on infrastructure operations by sharing Neo tasks with teammates for review and assistance."
date: 2026-02-04
authors: ["neo-team"]
tags: ["pulumi-neo", "ai", "features"]
---
# Neo: Share Tasks for Collaborative AI Infrastructure Operations

<p class="blog-meta">2026-02-04 · neo-team</p>

Neo shows its work, but until now that context was only viewable by the user that initiated the conversation. When you wanted a teammate's input on a decision Neo made, you had to describe it in Slack or screenshot fragments of the conversation. Today we're introducing task sharing: share a read-only view of any Neo task with anyone in your organization, full context preserved.


To share a Neo task, click the share button to generate a read-only link, then send it to a teammate. They see the complete picture: the original prompt, Neo's reasoning process, the actions it took, and the outcome. Instead of writing up what happened and losing detail in the retelling, you share the task itself.

<video controls src="https://www.pulumi.com/en/blog/neo-task-sharing/neo-task-share.mp4"></video>

We built this with security as a core constraint. The original task system enforced strict RBAC, ensuring users could only see and act on resources they had permission to access. Task sharing preserves these guarantees. Viewers can see the conversation with Neo, but they cannot trigger any actions, and links within the shared task to stacks or resources still enforce the viewer's existing permissions.

The feature is available now. The next time you want a second opinion or need to show a colleague how you solved something, share the task. You're no longer working alone.
