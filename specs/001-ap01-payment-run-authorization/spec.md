# Feature Specification: AP.01 - Payment Run Authorization (Samples, Attributes & Auto Annotate)

**Feature Branch**: `[001-ap01-payment-run-authorization]`  
**Created**: 2026-02-24  
**Status**: Draft (Brownfield documentation of existing UI)  
**Input**: User description: "Document the existing AP.01 Payment Run Authorization flow for mapping samples to evidence, reviewing attributes, and running Auto Annotate."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Review samples and linked evidence (Priority: P1)

An auditor reviews imported payment run samples, verifies which samples are in scope, and confirms that each selected sample is linked to the expected evidence files before proceeding.

**Why this priority**: This is the core SOX testing activity for AP.01. If the auditor cannot see the sample list and confirm evidence coverage, the rest of the flow (attributes and Auto Annotate) provides no value.

**Independent Test**: Starting on the AP.01 screen, an auditor can load the "Samples & Evidence" step, adjust sample selection via the header and row checkboxes, visually confirm evidence files and statuses for all samples, and then proceed to the next step without using the Attributes or Auto Annotate features.

**Acceptance Scenarios**:

1. **Given** the AP.01 screen loads, **When** the auditor views step 1 "Samples & Evidence", **Then** they see a table of payment samples with columns for vendor, transaction ID, date, amount, approver, evidence files, and status.
2. **Given** at least one sample is selected by default, **When** the auditor toggles a row checkbox, **Then** that sample's selected state updates without affecting other rows.
3. **Given** multiple samples are loaded, **When** the auditor toggles the header checkbox, **Then** all samples become selected when it is checked and all are cleared when it is unchecked.
4. **Given** each sample row is rendered, **When** the auditor inspects the "Evidence Files" column, **Then** they see a set of evidence chips (e.g., approval email, payment run report, file manager screenshots) and a "Ready" status badge for each sample.
5. **Given** the sample table is visible, **When** the auditor types into the search field, **Then** (current implementation) no filtering occurs and the input is cosmetic only; this spec treats search enhancement as out of scope for the current brownfield documentation.

---

### User Story 2 - Navigate and review cloned attributes (Priority: P1)

An auditor navigates from the Samples & Evidence step to the Attributes step, reviews the cloned control-level attributes for AP.01, and can return to Samples without losing context.

**Why this priority**: Attributes define what the auditor must validate in the evidence for this payment run. Understanding the attribute set is essential to interpreting Auto Annotate results and manual testing.

**Independent Test**: An auditor starting on AP.01 can move between steps 1 and 2 using the step indicator or navigation buttons, read all attribute names and descriptions, and return to Samples without relying on Auto Annotate or any back-end integration.

**Acceptance Scenarios**:

1. **Given** the AP.01 screen is on step 1, **When** the auditor clicks "Next: Attributes", **Then** the view switches to step 2 and the step indicator highlights "Attributes".
2. **Given** the Attributes step is selected, **When** the auditor scans the table, **Then** they see each attribute with its REF (A–F), name, and descriptive guidance (e.g., "Senior Director AP Approval", "Total Amount Matching").
3. **Given** the Attributes step is visible, **When** the auditor clicks "Back", **Then** they are returned to step 1 with the same sample selection state preserved.
4. **Given** the Attributes step is visible, **When** the auditor clicks the "Add" button, **Then** (current implementation) no new attribute row is created and no dialog opens; this documents the current behavior without introducing future customization scope.

---

### User Story 3 - Run Auto Annotate and monitor processing (Priority: P2)

An auditor triggers the Auto Annotate process from the Attributes step and monitors progress across samples and attributes so they know when automated analysis is complete.

**Why this priority**: While the current UI simulates AI processing, the primary value is giving auditors feedback that the system is working and when it is safe to proceed to the next step of the workflow.

**Independent Test**: Starting on the Attributes step, an auditor can click "Generate", observe the Auto Annotate modal with a progress bar and step statuses, and reach a state where "Next" is enabled without depending on any other parts of the application.

**Acceptance Scenarios**:

1. **Given** the Attributes step is visible, **When** the auditor clicks "Generate", **Then** a modal titled "Running Auto Annotate" opens showing a progress bar, current percentage, and a list of processing steps (initializing AI models, loading evidence documents, analyzing samples, validating results, finalizing annotations).
2. **Given** the Auto Annotate modal is open, **When** time passes, **Then** the progress percentage increases from 0% to 100% and the step indicators move from pending → processing → completed in sequence.
3. **Given** samples and attributes are defined in the underlying state, **When** the modal is processing, **Then** the "Currently Processing" section shows which sample number (1–5) and vendor name is active and indicates the attribute count (e.g., "Attributes 6 of 6").
4. **Given** the Auto Annotate modal is open and progress is below 100%, **When** the auditor views the "Next" button, **Then** it is disabled and cannot be clicked.
5. **Given** the Auto Annotate modal reaches 100% progress, **When** the auditor views the "Next" button, **Then** it becomes enabled for potential navigation or follow-up actions defined outside the current screen.
6. **Given** the Auto Annotate modal is open, **When** the auditor clicks "Back" or the close icon, **Then** the modal closes and progress resets to 0%.

---

### Edge Cases

- What happens when zero samples are selected and the auditor attempts to proceed to Attributes or run Auto Annotate? (Current UI does not block or warn.)
- How does the system handle a very large number of samples (e.g., 100+ rows) in terms of performance, pagination, or scrolling?
- What happens if Auto Annotate is closed mid-run before 100% completion? **Current behavior**: closing the modal resets progress; no error or confirmation is shown.
- How are errors in loading evidence or AI processing surfaced to the auditor (e.g., timeouts, missing files)? (Current UI assumes success.)
- Accessibility edge cases: keyboard-only navigation through step indicators, tables, and modal controls; focus trapping within the modal; screen reader announcements for progress updates.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST render the AP.01 Payment Run Authorization header with testing context (FY, process path) and a "Ready for Testing" status badge.
- **FR-002**: System MUST provide a two-step navigation control with steps "Samples & Evidence" and "Attributes", allowing the user to switch steps by clicking either the step pill or the navigation buttons.
- **FR-003**: System MUST display a Samples & Evidence table with the columns and sample data currently defined in App state, including evidence file chips and a per-row status badge.
- **FR-004**: System MUST allow the user to select or deselect individual samples via row checkboxes and to select/deselect all via the header checkbox.
- **FR-005**: System MUST display an Attributes table containing the cloned control-level attributes (A–F) with ref, name, and description as currently defined.
- **FR-006**: System MUST provide an Auto Annotate flow started from the Attributes step that opens a modal with progress, processing steps, and currently processing sample information.
- **FR-007**: System MUST prevent the "Next" button in the Auto Annotate modal from being clicked until progress reaches 100%.
- **FR-008**: System MUST reset Auto Annotate progress and internal step statuses whenever the modal is closed.
- **FR-009**: System SHOULD keep sample selection and attribute lists in memory while users navigate between steps so context is not lost.
- **FR-010**: System SHOULD present status information (e.g., Ready badges, progress) using both color and text to satisfy accessibility requirements.

*Requirements clarified with stakeholder input*:

- **FR-011**: Search box on Samples & Evidence MUST filter rows by vendor name and transaction ID using case-insensitive substring matching.
- **FR-012**: "Add files" actions MUST open the existing AuditBoard file manager picker so auditors can attach or view additional evidence files per sample, limited to standard evidence types (PDF, Office documents, common image formats such as PNG and JPG).
- **FR-013**: "Add" on the Attributes step MUST support adding, editing, or removing attributes that apply only to the current test run; changes MUST NOT modify the underlying control-level attribute definition.
- **FR-014**: After Auto Annotate reaches 100% and the user clicks "Next", the system MUST return the user to the host AP.01 workpaper or test documentation screen with a summary of which attributes were satisfied for each sample handed off in a structured format.

### Key Entities *(include if feature involves data)*

- **Sample**: Represents a payment run sample under test, with fields for id, vendor, transactionId, date, amount, approver, evidenceFiles[], status, and selected.
- **EvidenceFile**: Represents a linked document or artifact (e.g., approval email, report, screenshots) with a display name and icon.
- **Attribute**: Represents a testing attribute cloned from the AP.01 control definition, identified by ref (A–F), name, and description text.
- **ProcessingRun**: Represents a single Auto Annotate execution with progress percentage, ordered processing steps (label + status), and the currently processing sample index.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: An auditor can, using only this screen, review all loaded samples and their linked evidence files and proceed to Attributes without page reloads or navigation away from AP.01.
- **SC-002**: An auditor can, from the Attributes step, run Auto Annotate and reliably reach 100% progress within 15 seconds for the current 5-sample / 6-attribute dataset on a standard workstation.
- **SC-003**: At least 90% of auditors in usability testing can correctly describe what Auto Annotate is doing based on the modal content (steps, progress, currently processing sample) without additional documentation.
- **SC-004**: Accessibility review confirms that all interactive elements in this flow are keyboard-accessible, focus-visible, and provide non-color-only status indicators, with no WCAG 2.1 AA violations logged for this screen.

