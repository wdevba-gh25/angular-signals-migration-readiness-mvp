import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { HelpdeskStoreService } from './services/helpdesk-store.service';
import { TicketFiltersComponent } from './components/ticket-filters.component';
import { TicketListComponent } from './components/ticket-list.component';
import { TicketDetailComponent } from './components/ticket-detail.component';
import { ActionLogComponent } from './components/action-log.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TicketFiltersComponent,
    TicketListComponent,
    TicketDetailComponent,
    ActionLogComponent
  ],
  template: `
    <main class="shell">
      <nav class="topbar panel-ribbon">
        <div class="brand-side">
          <span class="brand-kicker">Care coordination workspace</span>
          <h1 class="brand">Boston Triage CareOps</h1>
          <p class="date-time">{{ currentDateLine() }}</p>
        </div>

        <div class="center-strip">
          <div class="actions-row">
            <span class="framework-pill">Angular 20 Signals MVP</span>
            <button type="button" (click)="store.loadTickets()">Refresh endpoint</button>
            <button type="button" (click)="clearActionLog()">Clear logs</button>
          </div>

          <div class="summary-row">
            <div class="summary-chip ok-chip">
              <strong>{{ store.openCount() }}</strong>
              <span>Open cases</span>
            </div>
            <div class="summary-chip warn-chip">
              <strong>{{ store.urgentCount() }}</strong>
              <span>High attention</span>
            </div>
            <div class="summary-chip neutral-chip">
              <strong>{{ store.filteredTickets().length }}</strong>
              <span>Visible after filters</span>
            </div>
          </div>
        </div>

        <div class="user-chip" aria-label="signed in operator">
          <div class="avatar" aria-hidden="true">WB</div>
          <div>
            <p class="user-label">Welcome Walter B.</p>
            <p class="user-role">Release desk operator</p>
          </div>
        </div>
      </nav>

      <app-ticket-filters></app-ticket-filters>

      <section class="main-grid">
        <app-ticket-list></app-ticket-list>
        <app-ticket-detail></app-ticket-detail>
      </section>

      <app-action-log></app-action-log>
    </main>
  `,
  styles: [
    `
      .shell {
        max-width: 1400px;
        margin: 0 auto;
        padding: 0.8rem 0.9rem 2rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .panel-ribbon {
        background: rgba(10, 16, 28, 0.88);
        border: 1px solid rgba(148, 163, 184, 0.18);
        border-radius: 20px;
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.22);
      }

      .topbar {
        display: grid;
        grid-template-columns: minmax(220px, 300px) minmax(0, 1fr) auto;
        gap: 1rem;
        align-items: center;
        padding: 0.85rem 1rem;
      }

      .brand-side {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        min-width: 0;
      }

      .brand-kicker {
        font-size: 0.72rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: #8bd3dd;
      }

      .brand {
        margin: 0;
        font-size: 1.15rem;
        font-weight: 800;
        letter-spacing: 0.01em;
      }

      .date-time {
        margin: 0;
        color: #facc15;
        font-size: 0.95rem;
        font-weight: 700;
      }

      .center-strip {
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
        min-width: 0;
      }

      .actions-row,
      .summary-row {
        display: flex;
        align-items: center;
        gap: 0.7rem;
        flex-wrap: nowrap;
      }

      .actions-row {
        justify-content: flex-start;
      }

      .summary-row {
        justify-content: flex-start;
      }

      .framework-pill,
      button,
      .summary-chip {
        border-radius: 999px;
        border: 1px solid rgba(148, 163, 184, 0.22);
        background: rgba(11, 18, 32, 0.55);
        color: #d8e4f2;
        padding: 0.72rem 0.95rem;
        font-size: 0.82rem;
        white-space: nowrap;
      }

      button {
        cursor: pointer;
      }

      .framework-pill {
        background: rgba(14, 165, 233, 0.12);
        color: #bfe7f7;
      }

      .summary-chip {
        display: inline-flex;
        gap: 0.45rem;
        align-items: center;
        font-weight: 700;
      }

      .summary-chip span {
        color: #e2e8f0;
      }

      .ok-chip strong {
        color: #4ade80;
      }

      .warn-chip strong {
        color: #fb923c;
      }

      .neutral-chip strong {
        color: #f8fafc;
      }

      .user-chip {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.55rem 0.7rem;
        border-radius: 999px;
        border: 1px solid rgba(148, 163, 184, 0.2);
        background: rgba(11, 18, 32, 0.55);
      }

      .avatar {
        width: 42px;
        height: 42px;
        border-radius: 999px;
        display: grid;
        place-items: center;
        font-weight: 700;
        color: #e6fffb;
        background: linear-gradient(135deg, rgba(56, 189, 248, 0.55), rgba(14, 165, 233, 0.25));
        border: 1px solid rgba(125, 211, 252, 0.45);
      }

      .user-label,
      .user-role {
        margin: 0;
      }

      .user-label {
        font-size: 0.92rem;
        font-weight: 600;
      }

      .user-role {
        margin-top: 0.15rem;
        color: #9fb0c8;
        font-size: 0.78rem;
      }

      .main-grid {
        display: grid;
        grid-template-columns: minmax(0, 1.08fr) minmax(400px, 0.92fr);
        gap: 1rem;
        align-items: start;
      }

      @media (max-width: 1180px) {
        .topbar {
          grid-template-columns: 1fr;
        }

        .actions-row,
        .summary-row {
          flex-wrap: wrap;
        }

        .user-chip {
          justify-self: start;
        }
      }

      @media (max-width: 900px) {
        .main-grid {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class AppComponent implements OnInit, OnDestroy {
  readonly store = inject(HelpdeskStoreService);
  readonly currentDateLine = signal(this.buildDateLine());

  private timerId?: number;

  ngOnInit(): void {
    void this.store.loadTickets();
    this.currentDateLine.set(this.buildDateLine());

    this.timerId = window.setInterval(() => {
      this.currentDateLine.set(this.buildDateLine());
    }, 1000 * 30);
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      window.clearInterval(this.timerId);
    }
  }

  clearActionLog(): void {
    this.store.clearLog();
  }

  private buildDateLine(): string {
    const now = new Date();

    const monthDay = new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric'
    }).format(now);

    const weekday = new Intl.DateTimeFormat('en-US', {
      weekday: 'long'
    }).format(now);

    const time = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(now);

    return `${monthDay} ${weekday}, ${time}`;
  }
}