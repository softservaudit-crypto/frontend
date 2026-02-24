# Implementation Plan: AP.01 - Payment Run Authorization (Samples, Attributes & Auto Annotate)

**Branch**: `[001-ap01-payment-run-authorization]` | **Date**: 2026-02-24 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-ap01-payment-run-authorization/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Document and refine the existing AP.01 Payment Run Authorization screen as a brownfield feature. The primary goal is to preserve the current UX while clearly defining how auditors review samples and linked evidence, navigate attributes, and run Auto Annotate. Any changes are limited to behavior required by the spec (e.g., search filtering, clarified evidence/file manager integration, Auto Annotate handoff) and must not introduce unnecessary UI rewrites.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript (ESNext) with React 18  
**Primary Dependencies**: Vite 6, React 18, Tailwind CSS 4, shadcn/ui (Radix primitives), lucide-react icons  
**Storage**: In-memory React state only (no backend persistence in this repo)  
**Testing**: NEEDS CLARIFICATION (no automated test harness is currently defined for this demo repo; acceptance is by manual scenario walkthrough)  
**Target Platform**: Modern evergreen browsers via Vite dev server and static build
**Project Type**: Single-page web application (frontend-only)  
**Performance Goals**: Smooth interaction for up to ~100 samples in the table with no noticeable input lag; Auto Annotate progress animation completes within ~15 seconds for current dataset as per spec  
**Constraints**: Brownfield-only changes (preserve layout and visual hierarchy), no new backend services, integrate with existing AuditBoard host navigation and file manager where applicable  
**Scale/Scope**: Single AP.01 flow comprising one screen with two steps (Samples & Evidence, Attributes) and one Auto Annotate modal; intended for typical SOX test populations (tens to low hundreds of samples)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Spec-First Documentation**: PASS — [spec.md](spec.md) documents current AP.01 behavior, user stories, functional requirements, and success criteria before any new implementation work.
- **Brownfield Preservation**: PASS — This plan explicitly keeps the existing layout and interaction model. Changes are limited to behavior already called out in the spec (search filtering, evidence integration, Auto Annotate handoff) and must be justified with updated acceptance scenarios.
- **Existing Behavior Parity**: PASS — The baseline behavior of the current demo is captured in the spec, and any intentional deltas will be reflected as new/updated FRs and user story acceptance criteria, with tasks mapped back to those items.
- **Accessibility (WCAG 2.1 AA)**: PASS WITH FOLLOW-UP — The plan calls for verifying keyboard navigation, focus visibility, semantic structure, and non-color-only status indications for the stepper, tables, and Auto Annotate modal; tasks will include explicit accessibility checks.
- **Audit Traceability**: PASS — User stories, FR-001–FR-014, and success criteria SC-001–SC-004 will be referenced from tasks.md so reviewers can trace requirement → plan → task → implementation.

## Project Structure

### Documentation (this feature)

```text
specs/001-ap01-payment-run-authorization/
├── plan.md              # This file (/speckit.plan output)
├── research.md          # Phase 0 output (tradeoffs, clarifications)
├── data-model.md        # Phase 1 output (entities: Sample, EvidenceFile, Attribute, ProcessingRun)
├── quickstart.md        # Phase 1 output (how to run and validate the flow)
├── contracts/           # Phase 1 output (host navigation + file manager contracts)
└── tasks.md             # Phase 2 output (/speckit.tasks — not created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── main.tsx
├── app/
│   ├── App.tsx                 # AP.01 demo implementation (Samples, Attributes, Auto Annotate)
│   └── components/
│       ├── figma/
│       │   └── ImageWithFallback.tsx
│       └── ui/                 # shadcn/ui wrappers (button, checkbox, dialog, etc.)
└── styles/
    ├── fonts.css
    ├── index.css
    ├── tailwind.css
    └── theme.css

# (No dedicated tests/ tree exists yet for this repo; future automated tests
# for AP.01 can live under src/__tests__/ or tests/ as agreed.)
```

**Structure Decision**: Single Vite + React frontend project only. The AP.01 feature is implemented entirely in `src/app/App.tsx` and shared UI primitives under `src/app/components`. No backend or separate frontend/backend split is planned for this repo; any host-system integration (AP.01 workpaper navigation, file manager) is represented via contracts instead of additional folders.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
