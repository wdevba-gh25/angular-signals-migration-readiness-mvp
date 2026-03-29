import { Component, inject } from '@angular/core';
import { HelpdeskStoreService } from '../services/helpdesk-store.service';

@Component({
  selector: 'app-release-readiness',
  standalone: true,
  template: `
    <section class="panel">
      <div class="heading-row">
        <div>
          <h2>Migration readiness snapshot</h2>
          <p>
            This panel simulates the kind of delivery confidence a client expects during a careful enterprise UI modernization.
          </p>
        </div>
        <span class="chip" [class.warn]="store.loading() || !store.selectedTicket()">
          {{ store.releaseReadinessLabel() }}
        </span>
      </div>

      <div class="grid">
        <article>
          <span class="label">Endpoint</span>
          <strong>{{ store.loading() ? 'Refreshing fake endpoint...' : 'Stable response loaded' }}</strong>
        </article>

        <article>
          <span class="label">Selected work item</span>
          <strong>{{ store.selectedTicket()?.title ?? 'No ticket selected yet' }}</strong>
        </article>

        <article>
          <span class="label">Visible scope</span>
          <strong>{{ store.filteredTickets().length }} ticket(s) after filters</strong>
        </article>

        <article>
          <span class="label">Current filter summary</span>
          <strong>{{ store.filterSummary() }}</strong>
        </article>
      </div>

      <div class="notes">
        <h3>Why this matters in a migration</h3>
        <ul>
          <li>Shared state should produce predictable UI reactions across filters, counters, list selection, and detail panels.</li>
          <li>Developers should be able to explain what changes when a user acts, before touching the productive legacy flow.</li>
          <li>Delivery confidence grows when build, test, and deployment expectations are explicit, not assumed.</li>
        </ul>
      </div>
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

      .heading-row {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        align-items: start;
        margin-bottom: 1rem;
      }

      h2, h3 {
        margin: 0 0 0.35rem;
      }

      p {
        margin: 0;
        color: #bfdbfe;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.9rem;
      }

      article {
        border: 1px solid rgba(148, 163, 184, 0.18);
        border-radius: 14px;
        padding: 0.9rem;
        background: rgba(30, 41, 59, 0.68);
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }

      .label {
        color: #93c5fd;
        font-size: 0.84rem;
      }

      .chip {
        border-radius: 999px;
        padding: 0.35rem 0.75rem;
        background: rgba(16, 185, 129, 0.18);
        color: #d1fae5;
        font-size: 0.82rem;
      }

      .chip.warn {
        background: rgba(245, 158, 11, 0.18);
        color: #fde68a;
      }

      .notes {
        margin-top: 1rem;
      }

      ul {
        margin: 0.6rem 0 0;
        padding-left: 1.1rem;
        color: #dbe5f5;
      }

      li + li {
        margin-top: 0.4rem;
      }

      @media (max-width: 760px) {
        .heading-row {
          flex-direction: column;
        }

        .grid {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class ReleaseReadinessComponent {
  readonly store = inject(HelpdeskStoreService);
}
