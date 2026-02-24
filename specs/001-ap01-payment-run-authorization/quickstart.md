# Quickstart: AP.01 - Payment Run Authorization

This quickstart explains how to run the AP.01 demo and manually validate the main user stories and success criteria.

## 1. Run the app

From the repository root:

1. Install dependencies (once):
   - `npm install`
2. Start the dev server:
   - `npm run dev`
3. Open the app in your browser at `http://localhost:5173/`.

## 2. Validate User Story 1 – Samples & Evidence

- Confirm the header shows the AP.01 Payment Run Authorization context and "Ready for Testing" status.
- On the "Samples & Evidence" step:
  - Verify that the table shows vendor, transaction ID, date, amount, approver, evidence files, and status columns.
  - Toggle individual row checkboxes and confirm selection updates per row.
  - Use the header checkbox to select/deselect all samples.
  - Visually confirm evidence chips and "Ready" badges for each row.

## 3. Validate User Story 2 – Attributes

- Click "Next: Attributes".
- Confirm that the step indicator switches to "Attributes".
- Verify that attributes A–F are listed with the correct names and descriptions.
- Click "Back" and confirm you return to Samples with selection preserved.

## 4. Validate User Story 3 – Auto Annotate

- From the Attributes step, click "Generate".
- In the Auto Annotate modal:
  - Confirm the progress bar moves from 0% to 100% and step statuses change from pending → processing → completed.
  - Watch the "Currently Processing" section as it advances through samples 1–5.
  - Verify that the "Next" button is disabled until progress reaches 100%.
- After 100%, click "Next" and note that, in this demo, navigation back to the host AP.01 workpaper is conceptual only; the contract is documented in `contracts/host-navigation.md`.

## 5. Accessibility Spot Checks

- Tab through the sidebar, header, stepper, tables, and modal to ensure all interactive elements are reachable via keyboard.
- Confirm that focus is visible and trapped inside the Auto Annotate modal when it is open.
- Verify that status information (e.g., "Ready" badges, progress) is conveyed via text in addition to color.
