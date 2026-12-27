---
name: weekly-check
description: Run the project's weekly health check now - all checks, GitHub Actions, chat API drift, a few refreshed tests, and one PR with suggestions. Use when asked for a health check or weekly check of the project.
---

# Weekly check

1. Run the `weekly-check` agent (`.claude/agents/weekly-check.md`). If agents can't be started here, follow that file yourself.
2. Pass on its report: status first, then bugs, suggestions and the PR link. Say what it could not check.

A cloud scheduled task runs the same agent file every Monday at 9:00 (Asia/Yerevan). To change what is checked, edit the agent file on `main`; to change the time, edit the scheduled task on https://claude.ai/code/routines.
