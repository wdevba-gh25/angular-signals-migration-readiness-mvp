import { Injectable, computed, signal } from '@angular/core';
import { FakeTicketApiService } from './fake-ticket-api.service';
import { Ticket, TicketStatus } from '../models/ticket';

@Injectable({ providedIn: 'root' })
export class HelpdeskStoreService {
  readonly tickets = signal<Ticket[]>([]);
  readonly selectedStatus = signal<TicketStatus | 'All'>('All');
  readonly urgentOnly = signal(false);
  readonly searchTerm = signal('');
  readonly selectedTicketId = signal<number | null>(null);
  readonly loading = signal(false);
  readonly activityLog = signal<string[]>([]);

  readonly filteredTickets = computed(() => {
    const status = this.selectedStatus();
    const urgentOnly = this.urgentOnly();
    const search = this.searchTerm().trim().toLowerCase();

    return this.tickets().filter((ticket) => {
      const matchesStatus = status === 'All' || ticket.status === status;
      const matchesUrgent = !urgentOnly || ticket.urgent;
      const matchesSearch =
        !search ||
        ticket.title.toLowerCase().includes(search) ||
        ticket.customer.toLowerCase().includes(search) ||
        ticket.assignee.toLowerCase().includes(search);

      return matchesStatus && matchesUrgent && matchesSearch;
    });
  });

  readonly selectedTicket = computed(() => {
    const selectedId = this.selectedTicketId();
    return this.tickets().find((ticket) => ticket.id === selectedId) ?? null;
  });

  readonly openCount = computed(
    () => this.tickets().filter((ticket) => ticket.status !== 'Done').length
  );

  readonly urgentCount = computed(
    () => this.tickets().filter((ticket) => ticket.urgent).length
  );

  readonly visibleCount = computed(() => this.filteredTickets().length);

  readonly filterSummary = computed(() => {
    const parts = [`Status: ${this.selectedStatus()}`];

    if (this.urgentOnly()) {
      parts.push('Urgent only');
    }

    if (this.searchTerm()) {
      parts.push(`Search: "${this.searchTerm()}"`);
    }

    return parts.join(' · ');
  });

  readonly releaseReadinessLabel = computed(() => {
    if (this.loading()) {
      return 'Refreshing workspace';
    }

    if (!this.selectedTicket()) {
      return 'Needs operator attention';
    }

    return this.visibleCount() === 0 ? 'Review filter scope' : 'Ready for controlled walkthrough';
  });

  constructor(private readonly api: FakeTicketApiService) {}

  async loadTickets(): Promise<void> {
    this.loading.set(true);
    this.pushLog('Refreshing fake endpoint data...');

    try {
      const tickets = await this.api.getTickets();
      this.tickets.set(tickets);

      if (!this.selectedTicketId() && tickets.length > 0) {
        this.selectedTicketId.set(tickets[0].id);
      }

      this.pushLog(`Tickets loaded from the fake endpoint. ${tickets.length} work items available.`);
    } finally {
      this.loading.set(false);
    }
  }

  selectTicket(ticketId: number): void {
    this.selectedTicketId.set(ticketId);
    this.pushLog(`Selected ticket #${ticketId}.`);
  }

  updateStatusFilter(status: TicketStatus | 'All'): void {
    this.selectedStatus.set(status);
    this.pushLog(`Status filter changed to ${status}.`);
  }

  toggleUrgentOnly(): void {
    this.urgentOnly.update((value) => !value);
    this.pushLog(`Urgent-only mode: ${this.urgentOnly() ? 'ON' : 'OFF'}.`);
  }

  updateSearch(term: string): void {
    this.searchTerm.set(term);
  }

  clearFilters(): void {
    this.selectedStatus.set('All');
    this.urgentOnly.set(false);
    this.searchTerm.set('');
    this.pushLog('Filters cleared.');
  }

  clearLog(): void {
    this.activityLog.set([]);
    this.pushLog('Activity log cleared from parent via ViewChild.');
  }

  private pushLog(message: string): void {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    this.activityLog.update((items) => [`${timestamp} · ${message}`, ...items].slice(0, 8));
  }
}
