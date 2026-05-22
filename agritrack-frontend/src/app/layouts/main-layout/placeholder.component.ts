import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mb-3 d-flex justify-content-between align-items-center">
      <h3 class="page-title mb-0">{{ title }}</h3>
      <span class="badge bg-secondary">{{ user?.role }}</span>
    </div>

    <div class="card shadow-sm">
      <div class="card-body">
        <h5 class="card-title">
          <i class="bi bi-tools text-warning"></i> Coming soon
        </h5>
        <p class="card-text text-muted">
          The <strong>{{ title }}</strong> page will be wired to the backend in an upcoming phase.
        </p>
        <p class="card-text small text-muted mb-0">
          Signed in as <strong>{{ user?.name }}</strong> &mdash; you can navigate the sidebar to confirm role-based menus are correct, then log out from the top right.
        </p>
      </div>
    </div>
  `
})
export class PlaceholderComponent {
  private route = inject(ActivatedRoute);
  user = inject(AuthService).currentUser();
  title: string = this.route.snapshot.data['title'] ?? 'Page';
}
