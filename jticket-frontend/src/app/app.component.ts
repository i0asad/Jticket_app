import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from './services/auth.service';
import { UserRole } from './models/ticket.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'JTicket';
  isDarkTheme = true;

  constructor(public authService: AuthService) {}

  ngOnInit() {
    const savedTheme = localStorage.getItem('jticket_theme');
    this.isDarkTheme = savedTheme !== 'light';
    this.applyTheme();
  }

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    localStorage.setItem('jticket_theme', this.isDarkTheme ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme() {
    if (this.isDarkTheme) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }

  get username(): string {
    return this.authService.getUser()?.username || '';
  }

  get role(): string {
    return this.authService.getRole() || '';
  }
  
  get isAdmin(): boolean {
    return this.authService.hasRole(UserRole.ADMIN);
  }

  logout() {
    this.authService.logout();
  }
}
