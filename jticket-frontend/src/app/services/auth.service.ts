import { Injectable } from '@angular/core';
import { AuthResponse, UserRole } from '../models/ticket.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'jticket_token';
  private readonly USER_KEY = 'jticket_user';

  constructor(private router: Router) {}

  saveAuth(response: AuthResponse): void {
    localStorage.setItem(this.TOKEN_KEY, response.token);
    localStorage.setItem(this.USER_KEY, JSON.stringify({
      username: response.username,
      role: response.role,
      userId: response.userId
    }));
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUser(): { username: string; role: UserRole; userId: string } | null {
    const data = localStorage.getItem(this.USER_KEY);
    return data ? JSON.parse(data) : null;
  }

  getUserId(): string | null {
    return this.getUser()?.userId ?? null;
  }

  getRole(): UserRole | null {
    return this.getUser()?.role ?? null;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  hasRole(...roles: UserRole[]): boolean {
    const userRole = this.getRole();
    return userRole !== null && roles.includes(userRole);
  }

  isModOrAdmin(): boolean {
    return this.hasRole(UserRole.MOD, UserRole.ADMIN);
  }

  isWorkerOrAbove(): boolean {
    return this.hasRole(UserRole.WORKER, UserRole.MOD, UserRole.ADMIN);
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.router.navigate(['/login']);
  }
}
