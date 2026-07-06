import { Pipe, PipeTransform } from '@angular/core';
import { TicketPriority } from '../models/ticket.model';

@Pipe({
  name: 'priorityBadge',
  standalone: true
})
export class PriorityBadgePipe implements PipeTransform {
  transform(priority: TicketPriority | string): string {
    const priorityLower = priority.toLowerCase();
    switch (priorityLower) {
      case 'low': return 'priority-low';
      case 'medium': return 'priority-medium';
      case 'high': return 'priority-high';
      case 'urgent': return 'priority-urgent';
      default: return '';
    }
  }
}
