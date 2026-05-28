import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ROLE_NAV, NavItem } from '../../core/models/nav.model';
import { Role, ROLE_HOME } from '../../core/models/role.model';
import { NotificationBellComponent } from '../../shared/notification-bell/notification-bell.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, NotificationBellComponent],
  templateUrl: './main-layout.component.html'
})
export class MainLayoutComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  user = this.auth.currentUser();
  navItems: NavItem[] = [];
  roleHome = '';

  constructor() {
    const role = this.user?.role as Role | undefined;
    if (role) {
      this.navItems = ROLE_NAV[role];
      this.roleHome = ROLE_HOME[role];
    }
  }

  fullPath(item: NavItem): string {
    return item.path ? `${this.roleHome}/${item.path}` : this.roleHome;
  }

  logout(): void {
    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => { this.auth.clearSession(); this.router.navigate(['/login']); }
    });
  }
}
