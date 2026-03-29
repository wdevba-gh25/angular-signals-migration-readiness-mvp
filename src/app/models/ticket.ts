export type TicketStatus = 'New' | 'In Progress' | 'Blocked' | 'Done';

export interface Ticket {
  id: number;
  customer: string;
  title: string;
  status: TicketStatus;
  assignee: string;
  priority: 'Low' | 'Medium' | 'High';
  updatedMinutesAgo: number;
  urgent: boolean;
  notes: string[];
}
