import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransportService } from '../../../core/services/transport.service';
import { DeliveryService } from '../../../core/services/delivery.service';
import { RoutePlanResponse } from '../../../core/models/transport.model';
import { DeliveryManifestResponse } from '../../../core/models/delivery.model';

@Component({
  selector: 'app-dispatcher-manifests',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './manifests.component.html'
})
export class DispatcherManifestsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private transport = inject(TransportService);
  private delivery = inject(DeliveryService);

  routes: RoutePlanResponse[] = [];
  manifests: DeliveryManifestResponse[] = [];
  loading = false; loadingRoutes = false; saving = false;
  error = ''; success = '';
  showCreate = false;

  createForm = this.fb.group({
    routeId: [0, [Validators.required, Validators.min(1)]],
    consignmentIdsCsv: ['', Validators.required]
  });

  ngOnInit(): void {
    this.loadRoutes();
    this.loadManifests();
  }

  loadRoutes(): void {
    this.loadingRoutes = true;
    this.transport.listRoutes().subscribe({
      next: (list) => { this.routes = list || []; this.loadingRoutes = false; },
      error: () => { this.loadingRoutes = false; }
    });
  }

  loadManifests(): void {
    this.loading = true;
    this.delivery.listManifests().subscribe({
      next: (list) => { this.manifests = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load manifests'; }
    });
  }

  openCreate(): void {
    this.showCreate = true;
    this.error = ''; this.success = '';
    this.createForm.reset({ routeId: 0, consignmentIdsCsv: '' });
  }

  submitCreate(): void {
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    const ids = this.parseIds(this.createForm.value.consignmentIdsCsv || '');
    if (ids.length === 0) { this.error = 'Provide at least one consignment ID'; return; }
    this.saving = true;
    this.delivery.createManifest({
      routeId: Number(this.createForm.value.routeId),
      consignmentIds: ids
    }).subscribe({
      next: (m) => {
        this.saving = false; this.showCreate = false;
        this.success = `Manifest #${m.manifestId} created. The driver can now see it under My Manifests.`;
        this.loadManifests();
      },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  cancel(): void { this.showCreate = false; this.error = ''; this.success = ''; }

  parseIds(csv: string): number[] {
    return csv.split(',').map(x => Number(x.trim())).filter(n => Number.isFinite(n) && n > 0);
  }

  routeLabel(r: RoutePlanResponse): string {
    return `Route #${r.routeId} — ${r.vehicleRegNumber} (${new Date(r.startAt).toLocaleDateString()})`;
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
