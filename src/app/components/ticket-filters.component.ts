import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HelpdeskStoreService } from '../services/helpdesk-store.service';
import { TicketStatus } from '../models/ticket';

@Component({
  selector: 'app-ticket-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="panel">
      <div class="header-row">
        <h2>Filters</h2>
        <button
          type="button"
          class="toggle-button"
          (click)="toggleExpanded()"
          [attr.aria-expanded]="expanded()"
        >
          <span>{{ expanded() ? 'Hide controls' : 'Show controls' }}</span>
          <span class="chevron">{{ expanded() ? '⌃' : '⌄' }}</span>
        </button>
      </div>

      @if (expanded()) {
        <div class="controls-shell">
          <div class="controls-grid">
            <label>
              Status
              <select [ngModel]="store.selectedStatus()" (ngModelChange)="onStatusChange($event)">
                <option value="All">All</option>
                <option value="New">New</option>
                <option value="In Progress">In Progress</option>
                <option value="Blocked">Blocked</option>
                <option value="Done">Done</option>
              </select>
            </label>

            <label>
              Search
              <input
                #searchBox
                type="text"
                [ngModel]="store.searchTerm()"
                (ngModelChange)="store.updateSearch($event)"
                placeholder="organization, case, owner"
              />
            </label>

            <label class="toggle-row">
              <input
                type="checkbox"
                [checked]="store.urgentOnly()"
                (change)="store.toggleUrgentOnly()"
              />
              <span>High attention only</span>
            </label>

            <div class="actions">
              <button type="button" (click)="store.clearFilters()">Clear filters</button>
              <button type="button" (click)="store.loadTickets()">Refresh endpoint</button>
              <button type="button" (click)="focusSearch()">Focus search from parent</button>
            </div>
          </div>

          <p class="summary">Current filter summary: {{ store.filterSummary() }}</p>
        </div>
      }
    </section>
  `,
  styles: [
    `
      .panel {
        background: rgba(10, 16, 28, 0.86);
        border: 1px solid rgba(148, 163, 184, 0.18);
        border-radius: 18px;
        padding: 0.9rem 1rem;
      }

      .header-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
      }

      h2 {
        margin: 0;
        font-size: 1.9rem;
      }

      .toggle-button,
      input,
      select,
      button {
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.26);
        background: rgba(15, 23, 42, 0.95);
        color: #eef2ff;
        padding: 0.7rem 0.85rem;
      }

      button {
        cursor: pointer;
      }

      .toggle-button {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
      }

      .chevron {
        font-size: 1.2rem;
        line-height: 1;
      }

      .controls-shell {
        margin-top: 0.9rem;
      }

      .controls-grid {
        display: grid;
        grid-template-columns: 220px 1fr auto auto;
        gap: 1rem;
        align-items: end;
      }

      label {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }

      .toggle-row {
        flex-direction: row;
        align-items: center;
        align-self: center;
        margin-top: 1.1rem;
      }

      .actions {
        display: flex;
        gap: 0.75rem;
        flex-wrap: wrap;
      }

      .summary {
        margin: 1rem 0 0;
        color: #d2dded;
      }

      @media (max-width: 1100px) {
        .controls-grid {
          grid-template-columns: 1fr 1fr;
        }
      }

      @media (max-width: 760px) {
        .header-row {
          flex-direction: column;
          align-items: stretch;
        }

        .controls-grid {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class TicketFiltersComponent {
  readonly store = inject(HelpdeskStoreService);
  readonly expanded = signal(false);

  @ViewChild('searchBox') searchBox?: ElementRef<HTMLInputElement>;

  toggleExpanded(): void {
    this.expanded.set(!this.expanded());
  }

  focusSearch(): void {
    this.expanded.set(true);
    queueMicrotask(() => this.searchBox?.nativeElement.focus());
  }

  onStatusChange(status: TicketStatus | 'All'): void {
    this.store.updateStatusFilter(status);
  }
}