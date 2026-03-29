import { Component, inject } from '@angular/core';
import { HelpdeskStoreService } from '../services/helpdesk-store.service';

@Component({
  selector: 'app-toolbar-summary',
  standalone: true,
  template: `
    <section class="toolbar-grid">
      <article>
        <strong>{{ store.openCount() }}</strong>
        <span>Open cases</span>
      </article>
      <article>
        <strong>{{ store.urgentCount() }}</strong>
        <span>High attention</span>
      </article>
      <article>
        <strong>{{ store.filteredTickets().length }}</strong>
        <span>Visible after filters</span>
      </article>
      <article>
        <strong>{{ store.loading() ? 'Loading...' : 'Ready' }}</strong>
        <span>Endpoint status</span>
      </article>
    </section>
  `,
  styles: [
    `
      .toolbar-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 0.9rem;
      }

      article {
        background: rgba(10, 16, 28, 0.86);
        border: 1px solid rgba(148, 163, 184, 0.18);
        border-radius: 18px;
        padding: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.12);
      }

      strong {
        font-size: 1.3rem;
      }

      span {
        color: #98a9c4;
      }

      @media (max-width: 900px) {
        .toolbar-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 540px) {
        .toolbar-grid {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class ToolbarSummaryComponent {
  readonly store = inject(HelpdeskStoreService);
}
