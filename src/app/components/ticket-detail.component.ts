import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { HelpdeskStoreService } from '../services/helpdesk-store.service';
import { SlotCardComponent } from './slot-card.component';
import { PanelTitleDirective } from '../directives/panel-title.directive';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [CommonModule, SlotCardComponent, PanelTitleDirective],
  template: `
    <app-slot-card>
      <h2 appPanelTitle>Selected care case</h2>

      @if (store.selectedTicket(); as ticket) {
        <div class="detail-shell">
          <div class="detail-grid">
            <div>
              <p class="label">Organization</p>
              <strong>{{ ticket.customer }}</strong>
            </div>
            <div>
              <p class="label">Owner</p>
              <strong>{{ ticket.assignee }}</strong>
            </div>
            <div>
              <p class="label">Status</p>
              <strong>{{ ticket.status }}</strong>
            </div>
            <div>
              <p class="label">Priority</p>
              <strong>{{ ticket.priority }}</strong>
            </div>
          </div>

          <p class="lead">{{ ticket.title }}</p>

          <h3>Clinical operations notes</h3>
          <ul>
            @for (note of ticket.notes; track note) {
              <li>{{ note }}</li>
            }
          </ul>
        </div>
      } @else {
        <p>Select a case to inspect the clinical-ops detail panel.</p>
      }
    </app-slot-card>
  `,
  styles: [
    `
      .detail-shell {
        max-height: 480px;
        overflow-y: auto;
        padding-right: 0.25rem;
      }

      .detail-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.9rem;
      }

      .label {
        margin: 0 0 0.35rem;
        color: #7dd3fc;
        font-size: 0.84rem;
      }

      .lead {
        margin: 1rem 0 0.8rem;
        font-size: 1.03rem;
      }

      h3 {
        margin: 0 0 0.5rem;
        font-size: 0.95rem;
      }

      ul {
        margin: 0;
        padding-left: 1.1rem;
        color: #dbe5f5;
      }

      li + li {
        margin-top: 0.4rem;
      }

      @media (max-width: 700px) {
        .detail-grid {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class TicketDetailComponent {
  readonly store = inject(HelpdeskStoreService);
}
