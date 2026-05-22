import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DeliveryService } from '../../../core/services/delivery.service';
import { AuthService } from '../../../core/services/auth.service';
import { DeliveryManifestResponse } from '../../../core/models/delivery.model';

@Component({
  selector: 'app-buyer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './buyer-dashboard.component.html'
})
export class BuyerDashboardComponent implements OnInit {
  private delivery = inject(DeliveryService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  loading = false;
  manifests: DeliveryManifestResponse[] = [];

  count(status: string): number { return this.manifests.filter(m => (m.status || '').toUpperCase() === status).length; }

  get awaitingConfirm(): DeliveryManifestResponse[] {
    return this.manifests.filter(m => (m.status || '').toUpperCase() === 'DELIVERED');
  }

  ngOnInit(): void {
    this.loading = true;
    this.delivery.listManifests().subscribe({
      next: (l) => { this.manifests = l || []; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  manifestBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'DRAFT': return 'bg-secondary';
      case 'ISSUED': return 'bg-info text-dark';
      case 'IN_TRANSIT': return 'bg-primary';
      case 'DELIVERED': return 'bg-warning text-dark';
      case 'CLOSED': return 'bg-success';
      default: return 'bg-secondary';
    }
  }
}
