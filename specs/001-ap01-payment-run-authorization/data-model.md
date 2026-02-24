# Data Model: AP.01 - Payment Run Authorization

**Feature**: [specs/001-ap01-payment-run-authorization/spec.md](specs/001-ap01-payment-run-authorization/spec.md)
**Date**: 2026-02-24

This document captures the logical data model for the AP.01 Payment Run Authorization screen. It is implementation-agnostic and derived from the feature spec.

---

## Entity: Sample

Represents a payment run sample under test.

- **id**: unique integer identifier for the row (1..N)
- **vendor**: vendor name string (e.g., "Acme Corporation")
- **transactionId**: payment run transaction identifier (e.g., "PAY-2025-M01847")
- **date**: posting or payment date (displayed as formatted string)
- **amount**: monetary amount for the payment (displayed as formatted string with currency)
- **approver**: name of the approving individual (e.g., "David Kim")
- **evidenceFiles**: list of EvidenceFile records linked to this sample
- **status**: status value for evidence readiness (e.g., "Ready", "Pending")
- **selected**: boolean flag indicating whether the sample is currently in scope for Auto Annotate / attributes

Relationships:

- A Sample **has many** EvidenceFiles.

---

## Entity: EvidenceFile

Represents a linked piece of supporting documentation.

- **name**: display name for the file (e.g., "approval-email.pdf")
- **icon**: visual indicator for the file type (emoji or icon name)
- **sourceId** (optional): identifier used by the host file manager to locate the file
- **type** (optional): high-level category (email, report, screenshot, other)

Relationships:

- An EvidenceFile **belongs to** exactly one Sample in this screen.

---

## Entity: Attribute

Represents a testing attribute cloned from the AP.01 control definition.

- **ref**: short reference code (A–F)
- **name**: concise attribute title (e.g., "Senior Director AP Approval")
- **description**: descriptive guidance on what the auditor should verify
- **isRequired** (optional): whether this attribute is mandatory for the run

Relationships:

- Attributes are global to the run; every selected Sample is evaluated against each Attribute.

---

## Entity: ProcessingStep

Represents one step in the Auto Annotate processing sequence.

- **label**: human-readable description (e.g., "Initializing AI models")
- **status**: one of `pending`, `processing`, or `completed`
- **order**: numeric index to keep steps in sequence

Relationships:

- A ProcessingRun **has many** ProcessingSteps.

---

## Entity: ProcessingRun

Represents a single Auto Annotate execution.

- **progress**: integer 0–100 representing overall completion percentage
- **steps**: ordered list of ProcessingStep records
- **currentSampleIndex**: index of the sample currently being processed (1-based)
- **totalSamples**: total number of samples included in this run
- **totalAttributes**: total number of attributes evaluated per sample

Relationships:

- A ProcessingRun operates over the current set of selected Samples and Attributes for the run.

---

## Entity: AnnotationSummary

Represents the summarized results sent back to the host AP.01 workpaper after Auto Annotate completes.

- **sampleId**: identifier of the Sample
- **satisfiedAttributes**: list of Attribute `ref` values satisfied by this sample
- **unsatisfiedAttributes**: list of Attribute `ref` values not satisfied (or requiring manual review)
- **notes** (optional): short string for additional context or flags

Relationships:

- One AnnotationSummary **belongs to** one Sample.
- The set of AnnotationSummary records is included in the payload handed to the host system after Auto Annotate "Next".

---

## State Transitions (High-Level)

- Samples can move between `selected = true` and `selected = false` based on user checkbox interactions; status (e.g., "Ready") is not changed by this screen.
- ProcessingRun transitions:
  - `progress` increases from 0 → 100 during a run, driving ProcessingStep `status` changes from `pending` → `processing` → `completed`.
  - Closing the Auto Annotate modal resets `progress` to 0 and all ProcessingSteps back to `pending`.
- Attributes are cloned at the start of the run from the control definition; during the Attributes step, auditors can add, edit, or remove Attributes for this run without changing the underlying control definition.
