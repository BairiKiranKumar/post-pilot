# {{TICKET_ID}} — {{TITLE}}

- **Status:** Planned | In progress | In review | Done | Reverted
- **Source:** Jira | Design | Plain prompt
- **Created:** {{DATE}}
- **Updated:** {{DATE}}
- **Branch:** {{BRANCH}}
- **Base ref:** {{COMMIT_SHA — recorded at the start of execute, with a clean tree; the
  target `revert` restores to}}

## Requirement

{{One or two sentences: what the user actually wants.}}

## Acceptance criteria

Precise, testable statements (EARS). Each must be checkable against real evidence at review.

- [ ] When {{trigger}}, the system shall {{observable response}}.
- [ ] While {{state}}, the system shall {{observable response}}.
- [ ] If {{error condition}}, then the system shall {{handling}}.

Example: "When I submit the form with a valid email, the entry is saved and shown in the
list within 1s." Avoid vague criteria like "saving should work". For a plain-prompt task,
infer these and confirm with the user before planning.

## Design references

{{Figma node ids / links, screenshots, or "none". If a Figma MCP is connected, pull full
specs before implementing.}}

## Dependencies & pre-steps

{{Codegen, schema/migration, an API or fragment that must change first, related tickets,
backend coordination. Flag anything unknown and resolve before coding.}}

## Plan

{{The minimal, reviewable plan: which files change and what each change does. Keep it
small enough to review at a glance — e.g. "3-line diff across 2 files".}}

## Files to touch

- `path/to/file` — {{what changes}}

## Change log

{{Filled during execution. Every file created, modified, or deleted — file by file. This
plus the base ref above is what /revert uses to undo the task cleanly. Note any non-file
effects (e.g. a migration run) and whether they have a safe undo.}}

## Verification

Show the exact command and its real output/exit status, or "NOT RUN — your step". Never a
bare "tests pass".

```
$ {{command, e.g. npm test}}
{{real output / exit status}}
```

- Typecheck: {{command + result, or NOT RUN}}
- Build: {{command + result, or NOT RUN}}
- Tests: {{command + result, or NOT RUN}}
- Lint: {{command + result, or NOT RUN}}

## Effort signal

Cheap metric to see whether memory is reducing rediscovery over time (lower is better):

- **Files inspected:** {{count}}
- **Rework cycles:** {{times this task went review → execute again}}
- **Notes:** {{optional — anything that made this task slow or fast}}

## Handoff note

{{Filled by /handoff: a ready-to-paste PR / Jira comment — what changed and why in plain
language, plus a step-by-step "How to test".}}

## Notes & decisions

{{Deviations from the plan, trade-offs, anything a reviewer should know.}}
