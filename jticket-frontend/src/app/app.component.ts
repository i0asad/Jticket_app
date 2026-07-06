import { Component, OnInit, signal, computed } from '@angular/core';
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
  isDarkTheme = signal<boolean>(true);
  
  username = computed(() => this.authService.getUser()?.username || '');
  role = computed(() => this.authService.getRole() || '');
  isAdmin = computed(() => this.authService.hasRole(UserRole.ADMIN));

  constructor(public authService: AuthService) {}

  ngOnInit() {
    const savedTheme = localStorage.getItem('jticket_theme');
    this.isDarkTheme.set(savedTheme !== 'light');
    this.applyTheme();
  }

  toggleTheme() {
    this.isDarkTheme.update(val => !val);
    localStorage.setItem('jticket_theme', this.isDarkTheme() ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme() {
    if (this.isDarkTheme()) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  }

  logout() {
    this.authService.logout();
  }
}
