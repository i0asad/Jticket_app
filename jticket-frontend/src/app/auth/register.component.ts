import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TicketService } from '../services/ticket.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="card">
        <div class="card-header text-center">
          <h2 style="margin: 0"><i class="fa-solid fa-user-plus mr-2"></i> Register for JTicket</h2>
        </div>
        <div class="card-body">
          <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
            <div class="form-group">
              <label for="username"><i class="fa-solid fa-user"></i> Username</label>
              <input type="text" id="username" name="username" class="form-control" [(ngModel)]="username" required>
            </div>
            <div class="form-group">
              <label for="email"><i class="fa-solid fa-envelope"></i> Email</label>
              <input type="email" id="email" name="email" class="form-control" [(ngModel)]="email" required email>
            </div>
            <div class="form-group">
              <label for="password"><i class="fa-solid fa-lock"></i> Password</label>
              <div class="password-container" style="position: relative;">
                <input [type]="showPassword ? 'text' : 'password'" id="password" name="password" class="form-control" [(ngModel)]="password" required minlength="6" style="padding-right: 40px;">
                <button type="button" class="btn btn-icon" style="position: absolute; right: 5px; top: 50%; transform: translateY(-50%); background: none; border: none;" (click)="showPassword = !showPassword">
                  <i class="fa-solid" [ngClass]="showPassword ? 'fa-eye-slash' : 'fa-eye'"></i>
                </button>
              </div>
            </div>
            <div class="form-group">
              <label for="confirmPassword"><i class="fa-solid fa-lock"></i> Confirm Password</label>
              <div class="password-container" style="position: relative;">
                <input [type]="showConfirmPassword ? 'text' : 'password'" id="confirmPassword" name="confirmPassword" class="form-control" [(ngModel)]="confirmPassword" required minlength="6" style="padding-right: 40px;">
                <button type="button" class="btn btn-icon" style="position: absolute; right: 5px; top: 50%; transform: translateY(-50%); background: none; border: none;" (click)="showConfirmPassword = !showConfirmPassword">
                  <i class="fa-solid" [ngClass]="showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'"></i>
                </button>
              </div>
            </div>
            
            <div *ngIf="error" class="error-message mb-3">
              <i class="fa-solid fa-triangle-exclamation"></i> {{ error }}
            </div>
            
            <button type="submit" class="btn btn-primary" style="width: 100%" [disabled]="!registerForm.form.valid || isLoading">
              <i class="fa-solid fa-right-to-bracket"></i> {{ isLoading ? 'Registering...' : 'Register' }}
            </button>
          </form>
          
          <div class="text-center mt-3">
            <p>Already have an account? <a routerLink="/login">Login</a></p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  error = '';
  isLoading = false;
  
  showPassword = false;
  showConfirmPassword = false;

  constructor(
    private ticketService: TicketService,
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    this.isLoading = true;
    this.error = '';
    
    this.ticketService.register(this.username, this.email, this.password).subscribe({
      next: (res: any) => {
        this.authService.saveAuth(res);
        this.router.navigate(['/board']);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.error = err.error?.error || 'Failed to register';
      }
    });
  }
}
