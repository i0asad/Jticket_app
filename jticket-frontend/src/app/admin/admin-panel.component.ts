import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TicketService } from '../services/ticket.service';
import { User, UserRole } from '../models/ticket.model';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-container">
      <div class="card glass">
        <div class="card-header text-center">
          <h2 style="margin: 0"><i class="fa-solid fa-users-gear mr-2"></i> User Management</h2>
        </div>
        <div class="card-body">
          <div *ngIf="isLoading" class="text-center"><i class="fa-solid fa-spinner fa-spin"></i> Loading users...</div>
          
          <div class="table-responsive" *ngIf="!isLoading">
            <table class="user-table">
              <thead>
                <tr>
                  <th><i class="fa-solid fa-user"></i> Username</th>
                  <th><i class="fa-solid fa-envelope"></i> Email</th>
                  <th><i class="fa-solid fa-shield"></i> Role</th>
                  <th><i class="fa-solid fa-circle-info"></i> Status</th>
                  <th><i class="fa-solid fa-star"></i> Credibility</th>
                  <th><i class="fa-solid fa-chart-line"></i> Stats (On-Time / Passed / Late)</th>
                  <th><i class="fa-solid fa-gear"></i> Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let user of users">
                  <td>{{ user.username }}</td>
                  <td>{{ user.email }}</td>
                  <td>
                    <select [ngModel]="user.role" (ngModelChange)="changeRole(user.id, $event)" class="form-control role-select" style="min-width: 120px; padding: 0.25rem 0.5rem; height: auto;">
                      <option value="CLIENT">CLIENT</option>
                      <option value="WORKER">WORKER</option>
                      <option value="MOD">MOD</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                  <td>
                    <span class="badge" [ngClass]="user.banned ? 'badge-cancelled' : 'badge-completed'">
                      {{ user.banned ? 'BANNED' : 'ACTIVE' }}
                    </span>
                  </td>
                  <td>
                    <span class="score" [ngClass]="getScoreClass(user.credibilityScore)">
                      {{ user.role === 'ADMIN' ? 'N/A' : user.credibilityScore }}
                    </span>
                  </td>
                  <td>
                    {{ user.onTimeCompletions }} / {{ user.passedTickets }} / {{ user.lateCompletions }}
                  </td>
                  <td>
                    <div class="action-buttons" style="display: flex; gap: 0.25rem;">
                      <button *ngIf="!user.banned" (click)="banUser(user.id)" class="btn btn-danger btn-sm" title="Ban User"><i class="fa-solid fa-ban"></i></button>
                      <button *ngIf="user.banned" (click)="unbanUser(user.id)" class="btn btn-success btn-sm" title="Unban User"><i class="fa-solid fa-check"></i></button>
                      <button (click)="resetPassword(user.id)" class="btn btn-warning btn-sm" title="Reset Password"><i class="fa-solid fa-key"></i></button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div class="pagination mt-4 flex justify-between items-center" *ngIf="totalPages > 1">
            <button class="btn btn-secondary" [disabled]="currentPage === 0" (click)="changePage(-1)">Previous</button>
            <span>Page {{ currentPage + 1 }} of {{ totalPages }}</span>
            <button class="btn btn-secondary" [disabled]="currentPage >= totalPages - 1" (click)="changePage(1)">Next</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-container { max-width: 1200px; margin: 0 auto; padding: 2rem 1rem; }
    .table-responsive { overflow-x: auto; }
    .user-table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    .user-table th, .user-table td { padding: 0.75rem; text-align: left; border-bottom: 1px solid var(--border-color); }
    .user-table th { background-color: rgba(0,0,0,0.2); font-weight: 500; }
    .badge-completed { background-color: rgba(16, 185, 129, 0.2); color: #34d399; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; }
    .badge-cancelled { background-color: rgba(239, 68, 68, 0.2); color: #f87171; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; }
    .score { font-weight: bold; }
    .score-high { color: var(--success-color); }
    .score-medium { color: var(--warning-color); }
    .score-low { color: var(--danger-color); }
  `]
})
export class AdminPanelComponent implements OnInit {
  users: User[] = [];
  currentPage = 0;
  totalPages = 0;
  isLoading = true;

  constructor(private ticketService: TicketService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.isLoading = true;
    this.ticketService.getUsers(this.currentPage).subscribe({
      next: (data) => {
        this.users = data.content;
        this.currentPage = data.number;
        this.totalPages = data.totalPages;
        this.isLoading = false;
      },
      error: () => this.isLoading = false
    });
  }

  changePage(delta: number) {
    this.currentPage += delta;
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

  getScoreClass(score: number): string {
    if (score >= 80) return 'score-high';
    if (score >= 40) return 'score-medium';
    return 'score-low';
  }
}
