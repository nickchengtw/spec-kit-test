---
description: "Task list for implementing the Compound Interest Calculator"
---

# Tasks: Compound Interest Calculator

**Input**: Design documents from `/specs/001-compound-interest-calculator/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Tests**: Unit tests for calculation logic are included to adhere to the 'Testable' principle in the constitution.

**Organization**: Tasks are grouped by user story. Since there is only one user story, all tasks fall under its phase.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 [P] Create directory structure: `src/js/` and `tests/unit/`
- [X] T002 [P] Create empty files: `src/index.html`, `src/js/calculator.js`, `tests/unit/calculator.test.js`
- [X] T003 Initialize npm project and add Jest dependency by creating `package.json`

---

## Phase 2: User Story 1 - Calculator UI & Logic (Priority: P1) 🎯 MVP

**Goal**: Allow users to input financial data, calculate two types of compound interest, and see the results, formulas, and the difference.

**Independent Test**: Open `src/index.html` in a browser, enter valid inputs (e.g., Principal: 1000, Rate: 5, Frequency: 12, Years: 10), and verify that the correct results for periodic and continuous compounding are displayed.

### Tests for User Story 1 (TDD Approach) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [X] T004 [P] [US1] Write failing unit test for `calculatePeriodicCompoundInterest` in `tests/unit/calculator.test.js`
- [X] T005 [P] [US1] Write failing unit test for `calculateContinuousCompoundInterest` in `tests/unit/calculator.test.js`

### Implementation for User Story 1

- [X] T006 [US1] Create the basic HTML structure in `src/index.html`, including linking Bootstrap CSS and `src/js/calculator.js`
- [X] T007 [US1] Add input fields for principal, rate, frequency, and years to `src/index.html`
- [X] T008 [US1] Add elements to display results (periodic, continuous, difference) and formulas in `src/index.html`
- [X] T009 [US1] Implement the `calculatePeriodicCompoundInterest` function in `src/js/calculator.js` to make the test pass
- [X] T010 [US1] Implement the `calculateContinuousCompoundInterest` function in `src/js/calculator.js` to make the test pass
- [X] T011 [US1] Implement DOM logic in `src/js/calculator.js` to read input values
- [X] T012 [US1] Implement input validation logic in `src/js/calculator.js` to handle non-numeric, negative, or zero inputs
- [X] T013 [US1] Implement the main calculation logic in `src/js/calculator.js` that calls the pure functions and updates the result elements in the DOM
- [X] T014 [US1] Add event listeners to input fields in `src/js/calculator.js` to trigger calculations automatically on change

---

## Phase 3: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect the final user experience

- [ ] T015 [P] Apply Bootstrap styling to the form and result sections in `src/index.html` for a clean layout
- [ ] T016 [P] Format the numerical outputs to two decimal places in `src/js/calculator.js`
- [ ] T017 Review and refactor code for clarity and add comments where necessary
- [ ] T018 Validate the steps in `specs/001-compound-interest-calculator/quickstart.md` are correct

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Must be completed before User Story 1.
- **User Story 1 (Phase 2)**: Depends on Setup completion.
- **Polish (Phase 3)**: Depends on User Story 1 completion.

### Within User Story 1

- Tests (T004, T005) should be written first.
- HTML structure (T006-T008) should be in place before implementing the full DOM logic.
- Pure calculation functions (T009, T010) should be implemented to pass tests before being integrated into the main DOM logic.
- The main DOM logic (T011-T014) ties everything together.

### Parallel Opportunities

- Setup tasks (T001-T003) can be done in parallel.
- Test creation (T004, T005) can be done in parallel.
- HTML structure (T006-T008) can be worked on in parallel with the pure calculation logic (T009, T010) and their tests.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1.  Complete Phase 1: Setup.
2.  Complete Phase 2: User Story 1.
3.  **STOP and VALIDATE**: Test User Story 1 independently by opening `src/index.html`.
4.  Complete Phase 3: Polish.
5.  Deploy/demo when ready.

Since this is a single-feature project, completing User Story 1 delivers the full MVP.
