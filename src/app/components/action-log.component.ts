import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { HelpdeskStoreService } from '../services/helpdesk-store.service';

@Component({
  selector: 'app-action-log',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="panel">
      <div class="heading-row">
        <div>
          <h2>Operator activity log</h2>
          <p>This helps you see how multiple components touch the same shared store.</p>
        </div>
      </div>

      <div class="log-shell">
        <ul>
          @for (entry of store.activityLog(); track entry) {
            <li>{{ entry }}</li>
          } @empty {
            <li>No actions logged yet.</li>
          }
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

      .heading-row { margin-bottom: 0.75rem; }

      h2 {
        margin: 0 0 0.3rem;
        font-size: 1.8rem;
      }

      p {
        margin: 0;
        color: #bfdbfe;
      }

      .log-shell {
        max-height: 166px;
        overflow-y: auto;
        padding-right: 0.25rem;
      }

      ul {
        margin: 0;
        padding-left: 1rem;
        color: #dbe5f5;
      }

      li + li { margin-top: 0.4rem; }
    `
  ]
})
export class ActionLogComponent {
  readonly store = inject(HelpdeskStoreService);
}
