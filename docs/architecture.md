# Architecture Notes

## Intent

This repository is intentionally small, but it tries to demonstrate an enterprise-friendly mindset for UI modernization.

It is not a full product, and it is not pretending to be.
Its purpose is to make a few important ideas easy to explain in a code review or interview conversation.

## Design choices

### Shared store with Signals

A single Angular service owns the source state.
This keeps shared UI behavior predictable and easy to trace.

### Derived state with `computed()`

Filtered queues, selected item views, counters, and readiness labels are derived instead of duplicated.
That reduces accidental state drift.

### Standalone components

The app uses standalone Angular components to stay aligned with modern Angular structure.

### Fake endpoint instead of real backend

The fake API keeps the scope focused on UI behavior, state changes, and reviewability.
The point is not backend complexity.
The point is whether the frontend reacts in a stable and explainable way.

### Explicit component responsibilities

- `app.component.ts`: shell and top-level actions
- `helpdesk-store.service.ts`: source state, derived state, and state transitions
- `ticket-filters.component.ts`: user controls that mutate shared state
- `ticket-list.component.ts`: visible queue driven by derived state
- `ticket-detail.component.ts`: selected work item view
- `release-readiness.component.ts`: delivery-oriented UI summary
- `action-log.component.ts`: visible trace of state-changing actions
- `slot-card.component.ts`: content projection example for `ContentChild`

## Why this structure is useful in migration projects

When a legacy screen is still productive, the team needs more than a working UI.
It needs:

- predictable behavior
- low surprise factor
- clear component ownership
- confidence that shared state is not leaking unpredictably across the screen
- enough structure to support code review, testing, and release conversations
