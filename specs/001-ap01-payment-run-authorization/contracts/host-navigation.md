# Contract: Host Navigation for AP.01 Auto Annotate

**Feature**: AP.01 - Payment Run Authorization
**Direction**: This screen → Host workpaper / test documentation

When Auto Annotate reaches 100% and the user clicks "Next" in the modal, this screen must hand control back to the host AP.01 workpaper along with an annotation summary payload.

## Payload Shape (Conceptual)

- **runId** (optional): identifier for this Auto Annotate run
- **controlId**: identifier for the AP.01 control
- **populationId** (optional): identifier for the test population
- **samples**: array of `AnnotationSummary` records
  - **sampleId** (string or number)
  - **satisfiedAttributes**: array of Attribute `ref` values
  - **unsatisfiedAttributes**: array of Attribute `ref` values
  - **notes** (optional): string

## Navigation Behavior

- **Trigger**: User clicks "Next" on the Auto Annotate modal after `progress === 100`.
- **Expectation**: Host application receives the payload and navigates user to the AP.01 workpaper/test documentation screen associated with the current run.
- **Error Handling**:
  - If the host rejects the payload, the user should remain on AP.01 and receive an actionable error message.
  - This repo models only the happy path; error behaviors are documented for the host to implement.
