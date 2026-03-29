import { CommonModule } from '@angular/common';
import { AfterContentInit, Component, ContentChild, signal } from '@angular/core';
import { PanelTitleDirective } from '../directives/panel-title.directive';

@Component({
  selector: 'app-slot-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card-shell">
      <div class="card-topline">
        <span class="chip">ContentChild demo</span>
        <span class="chip muted">Projected title detected: {{ hasProjectedTitle() ? 'Yes' : 'No' }}</span>
      </div>

      <header class="card-title-area">
        <ng-content select="[appPanelTitle]"></ng-content>
      </header>

      <div class="card-body">
        <ng-content></ng-content>
      </div>
    </section>
  `,
  styles: [
    `
      .card-shell {
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 18px;
        padding: 1rem;
        background: rgba(15, 23, 42, 0.78);
      }

      .card-topline {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
        margin-bottom: 0.75rem;
      }

      .card-title-area {
        margin-bottom: 0.75rem;
        font-size: 1.05rem;
      }

      .card-body {
        color: #dbe5f5;
      }

      .chip {
        border-radius: 999px;
        padding: 0.3rem 0.7rem;
        background: rgba(79, 70, 229, 0.25);
        font-size: 0.8rem;
      }

      .chip.muted {
        background: rgba(148, 163, 184, 0.16);
      }
    `
  ]
})
export class SlotCardComponent implements AfterContentInit {
  @ContentChild(PanelTitleDirective) titleSlot?: PanelTitleDirective;

  readonly hasProjectedTitle = signal(false);

  ngAfterContentInit(): void {
    this.hasProjectedTitle.set(!!this.titleSlot);
  }
}
