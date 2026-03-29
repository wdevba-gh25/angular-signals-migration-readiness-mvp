import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { HelpdeskStoreService } from '../services/helpdesk-store.service';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel list-panel">
      <div class="heading-row">
        <div>
          <h2>Care coordination queue</h2>
          <p>Watch how this list reacts instantly to shared state changes.</p>
        </div>
        <span class="badge">{{ store.filteredTickets().length }} visible</span>
      </div>

      @if (store.loading()) {
        <div class="empty">Loading fake endpoint data...</div>
      } @else if (store.filteredTickets().length === 0) {
        <div class="empty">No cases match the current filters.</div>
      } @else {
        <div class="ticket-list">
          @for (ticket of store.filteredTickets(); track ticket.id) {
            <button
              type="button"
              class="ticket-item"
              [class.active]="store.selectedTicketId() === ticket.id"
              (click)="store.selectTicket(ticket.id)"
            >
              <div class="ticket-top">
                <strong>#{{ ticket.id }} · {{ ticket.title }}</strong>
                <span class="status">{{ ticket.status }}</span>
              </div>
              <div class="ticket-meta">
                <span>{{ ticket.customer }}</span>
                <span>{{ ticket.assignee }}</span>
                <span>{{ ticket.priority }}</span>
                <span>{{ ticket.updatedMinutesAgo }} min ago</span>
                @if (ticket.urgent) {
                  <span class="urgent">Urgent</span>
                }
              </div>
            </button>
          }
        </div>
      }
    </section>
  `,
  styles: [
    `
      .panel {
        background: rgba(15, 23, 42, 0.74);
        border: 1px solid rgba(148, 163, 184, 0.18);
        border-radius: 18px;
        padding: 1rem;
      }

      .heading-row,
      .ticket-top,
      .ticket-meta {
        display: flex;
        justify-content: space-between;
        gap: 0.75rem;
        align-items: center;
      }

      .heading-row {
        margin-bottom: 1rem;
      }

      h2 {
        margin: 0 0 0.3rem;
        font-size: 1.1rem;
      }

      p {
        margin: 0;
        color: #bfdbfe;
      }

      .badge,
      .status,
      .urgent {
        border-radius: 999px;
        padding: 0.3rem 0.7rem;
        font-size: 0.8rem;
      }

      .badge,
      .status {
        background: rgba(59, 130, 246, 0.18);
      }

      .urgent {
        background: rgba(239, 68, 68, 0.18);
        color: #fecaca;
      }

      .ticket-list {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
        max-height: 334px;
        overflow-y: auto;
        padding-right: 0.3rem;
      }

      .ticket-item {
        border: 1px solid rgba(148, 163, 184, 0.18);
        background: rgba(30, 41, 59, 0.7);
        color: inherit;
        border-radius: 16px;
        padding: 0.9rem;
        text-align: left;
        cursor: pointer;
      }

      .ticket-item.active {
        border-color: rgba(129, 140, 248, 0.7);
        box-shadow: 0 0 0 1px rgba(129, 140, 248, 0.4);
      }

      .ticket-meta {
        flex-wrap: wrap;
        color: #cbd5e1;
        font-size: 0.9rem;
        margin-top: 0.75rem;
        justify-content: flex-start;
      }

      .empty {
        border-radius: 14px;
        padding: 1rem;
        background: rgba(30, 41, 59, 0.6);
        color: #bfdbfe;
      }
    `
  ]
})
export class TicketListComponent {
  readonly store = inject(HelpdeskStoreService);
}