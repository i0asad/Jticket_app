import { Pipe, PipeTransform } from '@angular/core';
import { TicketStatus } from '../models/ticket.model';

@Pipe({
  name: 'statusBadge',
  standalone: true
})
export class StatusBadgePipe implements PipeTransform {
  transform(status: TicketStatus | string): string {
    const statusLower = status.toLowerCase();
    switch (statusLower) {
      case 'pending': return 'status-pending';
      case 'approved': return 'status-approved';
      case 'assigned': return 'status-assigned';
      case 'in_progress': return 'status-in_progress';
      case 'completed': return 'status-completed';
      case 'passed': return 'status-passed';
      case 'cancelled':
      case 'rejected': return 'status-rejected';
      default: return '';
    }
  }
}
