# Research: AP.01 - Payment Run Authorization

**Feature**: [specs/001-ap01-payment-run-authorization/spec.md](specs/001-ap01-payment-run-authorization/spec.md)
**Date**: 2026-02-24

This document records key decisions and tradeoffs for the AP.01 brownfield feature based on the existing implementation and constitution constraints.

---

## Decision 1: Frontend-only, in-memory implementation

- **Decision**: Keep AP.01 as a frontend-only demo implemented in React + TypeScript with in-memory state for samples, attributes, and processing runs.
- **Rationale**: The current repository is a design bundle meant to showcase the Upload Screenshots for Design / AP.01 experience. There is no existing backend in this repo, and the constitution allows documentation-focused work when implementation already exists elsewhere.
- **Alternatives considered**:
  - Add a mock backend API to simulate server calls for samples and annotations — rejected to avoid extra complexity and divergence from the original design bundle.
  - Persist data to localStorage — rejected as unnecessary for a stateless demo screen.

## Decision 2: Evidence file manager integration

- **Decision**: "Add files" actions should open the existing AuditBoard file manager picker with support for standard evidence formats (PDF, Office documents, PNG/JPG images), as captured in FR-012.
- **Rationale**: This aligns the AP.01 experience with how auditors already manage evidence in AuditBoard, improves traceability, and avoids introducing a parallel file upload mechanism.
- **Alternatives considered**:
  - Simple local-only uploads stored within this screen — rejected because they would bypass central evidence management and complicate audit trails.
  - Read-only behavior (no new file attachments from this screen) — rejected because it prevents auditors from completing evidence mapping directly from AP.01.

## Decision 3: Attribute editing scope

- **Decision**: Attribute changes made from the AP.01 Attributes step apply only to the current test run and must not modify the control-level attribute definition (FR-013).
- **Rationale**: Run-scoped edits are safer for SOX and align with governance expectations: auditors can tailor attributes for a specific population without unintentionally changing the master control definition.
- **Alternatives considered**:
  - Allowing edits to update the control definition by default — rejected due to governance and change-control risk.
  - Disallowing any edits (read-only attributes) — rejected because it limits flexibility when a specific run requires additional or slightly modified attributes.

## Decision 4: Auto Annotate navigation and payload

- **Decision**: After Auto Annotate reaches 100% and the user clicks "Next", the UI returns to the host AP.01 workpaper/test documentation screen with a structured summary of which attributes were satisfied per sample (FR-014).
- **Rationale**: The primary value of Auto Annotate is to pre-populate documentation or workpaper evidence, which lives outside this demo screen. Passing a summary payload back to the host system keeps this screen focused on setup and processing while preserving audit traceability.
- **Alternatives considered**:
  - Adding a dedicated in-app "results" view — rejected for now to keep scope small and avoid duplicating what the host product may already provide.
  - Staying on the same screen and only updating badges — rejected because auditors still need a place to record conclusions; that responsibility belongs to the host workpaper.

## Decision 5: Testing approach for this repo

- **Decision**: Treat this repository as a UI demo where primary validation occurs through manual walkthroughs of the user stories and success criteria; automated tests are optional and not currently wired into the project.
- **Rationale**: There is no test tooling configured in package.json, and the constitution allows documentation-only initiatives as long as traceability is preserved. For this exercise, the focus is on Spec-Kit documentation rather than expanding the toolchain.
- **Alternatives considered**:
  - Adding Jest/RTL or Playwright tests for AP.01 — deferred; would add maintenance overhead and go beyond the scope of the current brownfield documentation effort.
