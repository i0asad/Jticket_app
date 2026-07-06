import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { authInterceptor } from './interceptors/auth.interceptor';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { UserRole } from './models/ticket.model';

import { LoginComponent } from './auth/login.component';
import { RegisterComponent } from './auth/register.component';
import { BoardComponent } from './board/board.component';
import { AdminPanelComponent } from './admin/admin-panel.component';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(withInterceptors([authInterceptor])),
    provideRouter([
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'board', component: BoardComponent, canActivate: [authGuard] },
      { path: 'admin', component: AdminPanelComponent, canActivate: [authGuard, roleGuard(UserRole.ADMIN)] },
      { path: '', redirectTo: '/board', pathMatch: 'full' },
      { path: '**', redirectTo: '/board' }
    ])
  ]
};
