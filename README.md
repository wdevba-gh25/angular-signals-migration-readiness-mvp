# Angular Signals Migration Readiness MVP

An Angular 20 Signals MVP for a healthcare care-coordination workspace, built as the Angular sibling of the two React comparison repos.

## What this workspace is

The fictional product is **Boston Triage CareOps**.
It simulates a logged-in operator workspace used during a healthcare modernization effort, where a release-desk or care-operations user needs to:

- review a live queue of cases
- apply shared filters
- inspect the selected case
- refresh a fake endpoint
- watch how the activity log reacts across the same shared store

The goal is not to mimic a full production CRM. The goal is to show a believable, compact critical-operations screen where state changes are easy to observe and explain.

## Why the UI changed

Earlier versions placed more tutorial-style explanation inside the screen itself. That was removed on purpose.

The current UI keeps the live workspace cleaner, and moves the explanation into the README instead. This makes the app feel more like a real care-coordination form and less like a slide deck.

## What the operator sees first

### 1. Ribbon header
The top ribbon is the first-glance area for the operator. It includes:

- product identity: **Boston Triage CareOps**
- current date and time
- framework label: **Angular 20 Signals MVP**
- action buttons such as **Refresh endpoint** and **Clear logs**
- summary counters in one row
- logged-in operator identity on the right

The header is intentionally compact because this type of screen should surface operational status before anything else.

### 2. Filters panel
The filters section is collapsible.

That choice is deliberate:
- the queue is more important than the controls at first glance
- the operator can open filters only when needed
- the page stays visually calmer while still demonstrating shared-state behavior

When expanded, the filters panel demonstrates:
- shared status filtering
- text search
- urgent/high-attention toggle
- parent-triggered focus behavior
- clear/reset actions
- refresh interaction through the same store

### 3. Care coordination queue
This is the main reactive list.

The queue intentionally shows a bounded visible area with local scrolling so the screen behaves more like a real workspace and less like a long document. The first visible rows matter most, and filters should change the queue immediately.

### 4. Selected care case
The detail panel shows the currently selected work item.

This panel helps demonstrate how one selection can drive another part of the UI without manual synchronization.

### 5. Operator activity log
The activity log is also bounded and scrollable.

It helps explain the shared-store story after the fact: multiple components touch the same source of truth, and the log makes those reactions easier to follow.

## What migration readiness means here

Migration readiness is expressed through behavior, not through a text block inside the UI.

In this MVP, that means:
- filters, counters, queue selection, and detail panels react predictably to one shared store
- a reviewer can explain what changed after a user action
- the interface stays compact enough to resemble a real enterprise operations screen
- the same business story can be compared across Angular and React without relying only on prose

## Angular-specific concepts demonstrated

### Angular Signals
The store uses signals for source state such as:
- tickets
- selected status
- urgent-only mode
- search term
- selected ticket id
- loading state
- action log

### `computed()`
Derived state is used for:
- filtered queue items
- selected work item
- open count
- urgent count
- filter summary
- visible count

### `ViewChild`
Used for practical parent/child interaction such as focusing the search input from another action.

### `ContentChild`
Used in the slot/card pattern to illustrate projected content detection and the difference between a component's own view and projected content.

## Suggested code reading order

1. `src/app/services/helpdesk-store.service.ts`
2. `src/app/components/ticket-filters.component.ts`
3. `src/app/components/ticket-list.component.ts`
4. `src/app/components/ticket-detail.component.ts`
5. `src/app/components/action-log.component.ts`
6. `src/app/components/slot-card.component.ts`
7. `src/app/app.component.ts`

## Suggested UI walkthrough

1. Observe the top ribbon and summary counters.
2. Expand the filters panel.
3. Change the status scope.
4. Toggle high-attention mode.
5. Search for a case or owner.
6. Watch the queue update immediately.
7. Select a different work item.
8. Confirm the selected care case updates.
9. Refresh the fake endpoint.
10. Watch the activity log reflect those changes.

## Run locally

Requirements:

- Node.js 20+
- npm 10+

```bash
npm install
npm start
```
