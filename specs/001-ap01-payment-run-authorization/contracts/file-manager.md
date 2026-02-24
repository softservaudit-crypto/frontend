# Contract: Evidence File Manager Integration

**Feature**: AP.01 - Payment Run Authorization
**Direction**: AP.01 screen ↔ Host file manager

"Add files" actions on the Samples & Evidence table must integrate with the existing AuditBoard file manager.

## Required Capabilities

- Open the host file manager picker scoped to the current workpaper or engagement.
- Allow selection of files limited to standard evidence types:
  - PDF documents
  - Office documents (e.g., DOCX, XLSX, PPTX)
  - Images (PNG, JPG/JPEG)
- Return identifiers for the selected files so they can be associated with the appropriate Sample.

## Conceptual API

- **openFilePicker(sampleId)** → Promise<`EvidenceFile[]`>
  - **Input**: `sampleId` for which evidence is being attached.
  - **Output**: list of `EvidenceFile` objects with `name`, `icon`/type, and `sourceId` populated.

This repo does not implement the API; it documents the contract so the host application can wire the interactions.
