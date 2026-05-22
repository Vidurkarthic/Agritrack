import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TransportService } from '../../../core/services/transport.service';
import { AuthService } from '../../../core/services/auth.service';
import { RoutePlanResponse, VehicleResponse, RouteConflictResponse } from '../../../core/models/transport.model';

@Component({
  selector: 'app-dispatcher-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dispatcher-dashboard.component.html'
})
export class DispatcherDashboardComponent implements OnInit {
  private transport = inject(TransportService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  loading = false;
  error = '';
  routes: RoutePlanResponse[] = [];
  vehicles: VehicleResponse[] = [];
  conflicts: RouteConflictResponse[] = [];

  get recentRoutes(): RoutePlanResponse[] {
    return [...this.routes]
      .sort((a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime())
      .slice(0, 5);
  }

  count(status: string): number {
    return this.routes.filter(r => (r.status || '').toUpperCase() === status).length;
  }

  ngOnInit(): void {
    this.loading = true;
    this.transport.listVehicles().subscribe({ next: (v) => this.vehicles = v || [], error: () => {} });
    this.transport.listConflicts().subscribe({ next: (c) => this.conflicts = c || [], error: () => {} });
    this.transport.listRoutes().subscribe({
      next: (r) => { this.routes = r || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load routes'; }
    });
  }

  statusBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'PLANNED': return 'bg-secondary';
      case 'IN_PROGRESS': return 'bg-primary';
      case 'COMPLETED': return 'bg-success';
      case 'CANCELLED': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
