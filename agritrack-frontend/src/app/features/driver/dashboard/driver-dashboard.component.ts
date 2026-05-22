import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DeliveryService } from '../../../core/services/delivery.service';
import { AuthService } from '../../../core/services/auth.service';
import { DeliveryManifestResponse, TripLogResponse } from '../../../core/models/delivery.model';

@Component({
  selector: 'app-driver-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './driver-dashboard.component.html'
})
export class DriverDashboardComponent implements OnInit {
  private delivery = inject(DeliveryService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  loading = false;
  error = '';
  manifests: DeliveryManifestResponse[] = [];
  trips: TripLogResponse[] = [];

  count(status: string): number {
    return this.manifests.filter(m => (m.status || '').toUpperCase() === status).length;
  }

  get totalDistance(): number {
    return this.trips.reduce((s, t) => s + (Number(t.distanceKm) || 0), 0);
  }

  get activeManifests(): DeliveryManifestResponse[] {
    const active = this.manifests.filter(m => {
      const s = (m.status || '').toUpperCase();
      return s === 'DRAFT' || s === 'ISSUED' || s === 'IN_TRANSIT';
    });
    return active.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
  }

  ngOnInit(): void {
    this.loading = true;
    this.delivery.listManifests().subscribe({
      next: (list) => {
        this.manifests = list || [];
        this.delivery.listTrips().subscribe({
          next: (trips) => {
            const all = trips || [];
            this.trips = this.user ? all.filter(t => t.driverId === this.user!.userId) : all;
            this.loading = false;
          },
          error: () => { this.loading = false; }
        });
      },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load manifests'; }
    });
  }

  manifestBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'DRAFT': return 'bg-secondary';
      case 'ISSUED': return 'bg-info text-dark';
      case 'IN_TRANSIT': return 'bg-primary';
      case 'DELIVERED': return 'bg-success';
      case 'CLOSED': return 'bg-dark';
      default: return 'bg-secondary';
    }
  }
}
