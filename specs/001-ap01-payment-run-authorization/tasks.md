---

description: "Tasks for AP.01 Payment Run Authorization (Samples, Attributes & Auto Annotate)"
---

# Tasks: AP.01 - Payment Run Authorization (Samples, Attributes & Auto Annotate)

**Input**: Design documents from `/specs/001-ap01-payment-run-authorization/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: This repo validates behavior via manual walkthroughs from quickstart.md. No automated test harness is required for this feature.

**Organization**: Tasks are grouped by user story so each story can be implemented and validated independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies).
- **[Story]**: User story label (US1, US2, US3) from spec.md.
- Every task includes a concrete file path.

## Path Conventions

- Single project: src/ at repository root.
- AP.01 implementation: src/app/App.tsx plus shared UI under src/app/components/.
- Spec-Kit docs for this feature: specs/001-ap01-payment-run-authorization/.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm the AP.01 demo can run locally and Spec-Kit docs stay in sync with the implementation.

- [ ] T001 Validate AP.01 quickstart steps in specs/001-ap01-payment-run-authorization/quickstart.md against commands in package.json
- [ ] T002 [P] Ensure README.md Spec-Kit workflow section references the 001-ap01-payment-run-authorization feature in specs/001-ap01-payment-run-authorization

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish shared types and integration hooks that all user stories depend on.

**⚠️ CRITICAL**: Finish this phase before changing user-story behavior.

- [ ] T003 Define TypeScript interfaces for Sample, EvidenceFile, Attribute, ProcessingStep, ProcessingRun, and AnnotationSummary in src/app/App.tsx based on specs/001-ap01-payment-run-authorization/data-model.md
- [ ] T004 [P] Create AP.01 integration helper module in src/app/integration/ap01Contracts.ts implementing typed stubs for openEvidenceFilePicker and handleAutoAnnotateComplete per contracts/file-manager.md and contracts/host-navigation.md
- [ ] T005 Align top-level AP.01 component structure in src/app/App.tsx with spec.md user stories (Samples & Evidence step, Attributes step, Auto Annotate modal) and document the mapping in a comment block
- [ ] T006 Capture FR-001 through FR-014 to implementation mapping in a short table in specs/001-ap01-payment-run-authorization/research.md

**Checkpoint**: Data model and integration hooks are ready; user stories can now be addressed independently.

---

## Phase 3: User Story 1 - Review samples and linked evidence (Priority: P1) 🎯 MVP

**Goal**: Let auditors review imported payment run samples, adjust in-scope selection, and confirm that each selected sample has the expected evidence files and status before proceeding.

**Independent Test**: Using only the "Samples & Evidence" step, an auditor can review the sample list, toggle selection via row and header checkboxes, visually confirm evidence chips and statuses per row, and proceed to the next step without relying on Attributes or Auto Annotate.

### Implementation for User Story 1

- [ ] T007 [US1] Verify that the AP.01 header and "Ready for Testing" status in src/app/App.tsx satisfy FR-001 (text, context path, and badge behavior)
- [ ] T008 [US1] Ensure the two-step navigation control in src/app/App.tsx clearly highlights step 1 "Samples & Evidence" and allows switching steps via pill clicks as required by FR-002
- [ ] T009 [US1] Confirm the Samples & Evidence table in src/app/App.tsx renders all required columns and row values from the Sample interface (vendor, transactionId, date, amount, approver, evidenceFiles, status) per FR-003
- [ ] T010 [US1] Implement robust selection logic in src/app/App.tsx so row checkboxes and the header checkbox toggle the Sample.selected field correctly for all rows in line with FR-004
- [ ] T011 [P] [US1] Wire the "Add files" control for each sample in src/app/App.tsx to call openEvidenceFilePicker from src/app/integration/ap01Contracts.ts and update the evidenceFiles list in state per FR-012
- [ ] T012 [US1] Keep Samples & Evidence behavior brownfield by limiting visual changes in src/app/App.tsx to wiring logic only (no layout or style rewrites), documenting any exceptions in specs/001-ap01-payment-run-authorization/research.md

**Checkpoint**: User Story 1 is complete when auditors can reliably review, select, and evidence-check samples as described in quickstart.md section "Validate User Story 1 – Samples & Evidence".

---

## Phase 4: User Story 2 - Navigate and review cloned attributes (Priority: P1)

**Goal**: Enable auditors to move between Samples & Evidence and Attributes, review the cloned AP.01 attributes, and adjust run-specific attributes without losing sample context.

**Independent Test**: An auditor can navigate between steps 1 and 2 using the stepper and navigation buttons, read all attributes A–F and any run-specific additions, and return to Samples with prior selections intact, without triggering Auto Annotate.

### Implementation for User Story 2

- [ ] T013 [US2] Confirm that the stepper and navigation buttons in src/app/App.tsx correctly switch between Samples & Evidence and Attributes, preserving the current step indicator per FR-002
- [ ] T014 [US2] Ensure the Attributes table in src/app/App.tsx renders attributes A–F from the Attribute interface with ref, name, and description matching spec.md and data-model.md in line with FR-005
- [ ] T015 [US2] Persist sample selection state across step changes in src/app/App.tsx so toggling between steps never resets Sample.selected values per FR-009
- [ ] T016 [US2] Implement run-scoped attribute add/edit/remove behavior in src/app/App.tsx (e.g., dialog or inline controls) so changes affect only the current run and not the underlying control definition per FR-013
- [ ] T017 [US2] Keep Attributes step visually aligned with the existing design in src/app/App.tsx, documenting any new controls for run-scoped attributes in specs/001-ap01-payment-run-authorization/research.md

**Checkpoint**: User Story 2 is complete when an auditor can navigate between steps, review and adjust attributes for this run, and confirm that sample selection remains stable as outlined in quickstart.md section "Validate User Story 2 – Attributes".

---

## Phase 5: User Story 3 - Run Auto Annotate and monitor processing (Priority: P2)

**Goal**: Allow auditors to trigger Auto Annotate from the Attributes step, monitor progress across samples and attributes, and hand off a structured summary back to the host AP.01 workpaper.

**Independent Test**: Starting from the Attributes step, an auditor can open the Auto Annotate modal, observe progress and step statuses moving from pending → processing → completed, see which sample is currently processing, and click "Next" at 100% to send a conceptual summary payload back to the host as described in contracts/host-navigation.md.

### Implementation for User Story 3

- [ ] T018 [US3] Align Auto Annotate modal state in src/app/App.tsx with the ProcessingRun and ProcessingStep interfaces from data-model.md (progress, steps, currentSampleIndex, totals) per FR-006
- [ ] T019 [US3] Ensure the "Currently Processing" section in the Auto Annotate modal in src/app/App.tsx shows the correct sample number, vendor name, and attribute counts per FR-006 and user story 3 acceptance scenarios
- [ ] T020 [US3] Enforce that the "Next" button in the Auto Annotate modal in src/app/App.tsx is disabled until progress reaches 100% and all ProcessingSteps are completed per FR-007
- [ ] T021 [US3] Reset ProcessingRun.progress and ProcessingStep statuses to initial values whenever the Auto Annotate modal is closed from src/app/App.tsx per FR-008
- [ ] T022 [P] [US3] Use handleAutoAnnotateComplete in src/app/integration/ap01Contracts.ts to construct and emit an AnnotationSummary payload (samples, satisfiedAttributes, unsatisfiedAttributes, notes) in line with contracts/host-navigation.md and FR-014
- [ ] T023 [US3] Document the expected host behavior when receiving the Auto Annotate payload in contracts/host-navigation.md, including error handling notes

**Checkpoint**: User Story 3 is complete when the Auto Annotate flow behaves as in quickstart.md section "Validate User Story 3 – Auto Annotate" and the conceptual host payload contract is satisfied.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Hardening, accessibility, and documentation tasks that affect multiple user stories.

- [ ] T024 [P] Review keyboard navigation and focus behavior for the AP.01 header, stepper, tables, and Auto Annotate modal in src/app/App.tsx against accessibility expectations in .specify/memory/constitution.md
- [ ] T025 [P] Ensure all status indicators ("Ready" badges, progress states, step statuses) in src/app/App.tsx convey meaning through text in addition to color in line with FR-010 and SC-004
- [ ] T026 Update specs/001-ap01-payment-run-authorization/quickstart.md with any new steps required to validate run-scoped attributes and Auto Annotate host handoff
- [ ] T027 Perform a final pass over specs/001-ap01-payment-run-authorization/spec.md, plan.md, and research.md to confirm all implemented behavior (including FR-011–FR-014) is documented and traceable

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1) has no dependencies and can start immediately.
- Foundational (Phase 2) depends on Setup and blocks all user stories because shared types and integration helpers are required everywhere.
- User Story phases (3–5) all depend on Foundational being complete; they may be developed in priority order (P1 → P1 → P2) or partially in parallel when touching different parts of src/app/App.tsx.
- Polish (Phase 6) depends on at least the desired user stories (US1, US2, US3) being implemented.

### User Story Dependencies

- User Story 1 (P1) depends only on Foundational and can be implemented first as the MVP slice.
- User Story 2 (P1) depends on Foundational and benefits from US1 sample selection logic but can be validated independently using the Attributes step and navigation.
- User Story 3 (P2) depends on Foundational and the presence of Sample and Attribute data; it can be developed after US1 and US2 have established stable sample and attribute state.

### Within Each User Story

- Complete data-model alignment and integration hooks from Phase 2 before wiring interactive behavior.
- Implement core UI behavior in src/app/App.tsx, then update contracts and docs to reflect the final behavior.
- Use quickstart.md scenarios as the acceptance checklist before marking a story complete.

### Parallel Opportunities

- T001 and T002 (Setup) can run in parallel.
- In Phase 2, T004 and T006 can proceed in parallel with T003 and T005 because they touch different files (integration helpers and research docs).
- Within User Story 1, T011 (file manager wiring) can run in parallel with header/table validation tasks (T007–T010) as long as coordination on src/app/App.tsx edits is maintained.
- For User Story 3, T022 and T023 can be handled in parallel with UI-focused tasks T018–T021 since they primarily affect contracts and integration helpers.
- Phase 6 documentation and accessibility tasks (T024–T027) can run in parallel once core story behavior is stable.

---

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational).
2. Implement Phase 3 (User Story 1) to deliver a working Samples & Evidence review experience.
3. Use specs/001-ap01-payment-run-authorization/quickstart.md to manually validate User Story 1 end to end.

### Incremental Delivery

1. After MVP (US1), add Phase 4 (User Story 2) to introduce attribute navigation and run-scoped attribute editing.
2. Add Phase 5 (User Story 3) to bring in Auto Annotate processing and host handoff.
3. Finish with Phase 6 (Polish) for accessibility and documentation hardening.

### Parallel Team Strategy

- Developer A focuses on Foundational tasks (Phase 2) and User Story 1 wiring in src/app/App.tsx.
- Developer B picks up User Story 2 (Phase 4) once Phase 2 is complete, concentrating on the Attributes step.
- Developer C handles User Story 3 (Phase 5) and contracts in specs/001-ap01-payment-run-authorization/contracts/ and src/app/integration/ap01Contracts.ts.
- All developers collaborate on Phase 6 to close accessibility and documentation gaps.
