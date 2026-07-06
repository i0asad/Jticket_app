import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../services/ticket.service';
import { User, UserRole } from '../models/ticket.model';
import { ScoreClassPipe } from '../pipes/score-class.pipe';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, ScoreClassPipe],
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.css']
})
export class AdminPanelComponent implements OnInit {
  users = signal<User[]>([]);
  currentPage = signal<number>(0);
  totalPages = signal<number>(0);
  isLoading = signal<boolean>(true);

  constructor(private ticketService: TicketService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading.set(true);
    this.ticketService.getUsers(this.currentPage()).subscribe({
      next: (data) => {
        this.users.set(data.content);
        this.currentPage.set(data.number);
        this.totalPages.set(data.totalPages);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  changePage(delta: number) {
    this.currentPage.update(val => val + delta);
    this.loadUsers();
  }

  changeRole(userId: string, newRole: UserRole) {
    if (confirm('Are you sure you want to change this user\'s role?')) {
      this.ticketService.changeUserRole(userId, newRole).subscribe(() => this.loadUsers());
    }
  }

  banUser(userId: string) {
    if (confirm('Are you sure you want to ban this user?')) {
      this.ticketService.banUser(userId).subscribe(() => this.loadUsers());
    }
  }

  unbanUser(userId: string) {
    this.ticketService.unbanUser(userId).subscribe(() => this.loadUsers());
  }

  resetPassword(userId: string) {
    const newPassword = prompt('Enter new password for user (min 6 chars):');
    if (newPassword && newPassword.length >= 6) {
      this.ticketService.resetUserPassword(userId, newPassword).subscribe({
        next: () => alert('Password reset successfully'),
        error: (err) => alert(err.error?.error || 'Failed to reset password')
      });
    } else if (newPassword) {
      alert('Password must be at least 6 characters');
    }
  }
}
