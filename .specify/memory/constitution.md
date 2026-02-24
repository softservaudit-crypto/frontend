<!--
Sync Impact Report
- Version change: N/A (template) → 1.0.0
- Modified principles:
	- [PRINCIPLE_1_NAME] → I. Spec-First Documentation
	- [PRINCIPLE_2_NAME] → II. Brownfield Preservation (No Unnecessary UI Rewrites)
	- [PRINCIPLE_3_NAME] → III. Existing Behavior Parity
	- [PRINCIPLE_4_NAME] → IV. Accessibility Baseline (WCAG 2.1 AA)
	- [PRINCIPLE_5_NAME] → V. Audit Traceability & Measurable Acceptance
- Added sections:
	- Operational Constraints
	- Workflow & Quality Gates
- Removed sections:
	- None
- Templates requiring updates:
	- ✅ updated: .specify/templates/plan-template.md
	- ✅ updated: .specify/templates/tasks-template.md
	- ✅ updated: README.md
	- ⚠ pending: .specify/templates/commands/*.md (directory not present in this repo)
- Deferred items:
	- None
-->

# Upload Screenshots for Design Constitution

## Core Principles

### I. Spec-First Documentation
All feature work MUST begin with explicit artifacts generated through the Spec-Kit
flow: constitution, spec, plan, and tasks. Code changes MUST map to written
requirements and acceptance scenarios before implementation starts. This ensures
intent is reviewable and prevents undocumented scope changes.

### II. Brownfield Preservation (No Unnecessary UI Rewrites)
For existing screens, teams MUST treat work as brownfield by default. Existing
UI structure, interaction model, and visual hierarchy MUST be preserved unless a
documented requirement explicitly calls for change. Rebuilds for stylistic
preference alone are prohibited. This protects delivery speed and reduces
regression risk.

### III. Existing Behavior Parity
When refining an already implemented flow, the baseline behavior MUST be
captured in `spec.md` and preserved in `plan.md` and `tasks.md`. Any intentional
behavior change MUST be called out with rationale, impacted scenarios, and
updated acceptance criteria. This keeps historical behavior and new decisions
traceable.

### IV. Accessibility Baseline (WCAG 2.1 AA)
User-facing changes MUST meet WCAG 2.1 AA expectations for contrast, keyboard
navigation, focus visibility, semantic structure, and non-color-only status
communication. Plans and tasks MUST include accessibility verification steps.
Accessibility defects block completion until resolved or explicitly waived.

### V. Audit Traceability & Measurable Acceptance
Every requirement MUST be testable and tied to acceptance scenarios with
measurable outcomes. Tasks MUST reference specific files and user stories.
Artifacts MUST support audit review by showing requirement → plan decision →
execution task mapping. Vague criteria are not acceptable.

## Operational Constraints

- Technology baseline is the current repository stack (Vite + React + TypeScript)
	unless `plan.md` records an approved exception.
- Documentation-only initiatives are valid deliverables when implementation
	already exists.
- Feature branches SHOULD follow `###-short-name` to align with Spec-Kit path
	resolution and generated artifact locations.

## Workflow & Quality Gates

1. Run `/speckit.constitution` when principles change.
2. Run `/speckit.specify` to define or document behavior and acceptance criteria.
3. Run `/speckit.plan` to confirm technical context and constitution gates.
4. Run `/speckit.tasks` to produce executable, story-mapped tasks.
5. Before merge, verify:
	 - Constitution gates in `plan.md` are explicitly passed.
	 - `tasks.md` covers accessibility and traceability checks.
	 - Acceptance criteria are measurable and non-ambiguous.

## Governance

This constitution overrides conflicting local process notes for Spec-Kit-driven
work in this repository.

Amendment policy:
- Propose changes via pull request updating this file and affected templates.
- Include a Sync Impact Report summarizing propagation across templates/docs.
- Obtain approval from repository maintainers before adoption.

Versioning policy:
- MAJOR: Principle removals, incompatible governance changes, or redefinition.
- MINOR: New principle/section or materially expanded obligations.
- PATCH: Clarifications, wording improvements, and non-semantic edits.

Compliance review expectations:
- Every feature PR MUST include or reference `spec.md`, `plan.md`, and `tasks.md`
	for the active feature branch.
- Reviewers MUST reject work that violates brownfield preservation, accessibility,
	or measurable acceptance requirements unless a documented waiver exists.

**Version**: 1.0.0 | **Ratified**: 2026-02-24 | **Last Amended**: 2026-02-24
