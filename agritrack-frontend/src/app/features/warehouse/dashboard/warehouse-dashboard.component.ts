import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WarehouseService } from '../../../core/services/warehouse.service';
import { AuthService } from '../../../core/services/auth.service';
import { WarehouseResponse } from '../../../core/models/warehouse.model';

@Component({
  selector: 'app-warehouse-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './warehouse-dashboard.component.html'
})
export class WarehouseDashboardComponent implements OnInit {
  private warehouseService = inject(WarehouseService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  loading = false;
  error = '';
  warehouses: WarehouseResponse[] = [];

  get totalCapacityTon(): number { return this.warehouses.reduce((s, w) => s + (Number(w.capacityTon) || 0), 0); }
  get totalSlots(): number { return this.warehouses.reduce((s, w) => s + w.totalSlots, 0); }
  get occupiedSlots(): number { return this.warehouses.reduce((s, w) => s + w.occupiedSlots, 0); }
  get utilization(): number { return this.totalSlots > 0 ? Math.round((this.occupiedSlots / this.totalSlots) * 100) : 0; }
  get activeWarehouses(): number { return this.warehouses.filter(w => (w.status || '').toUpperCase() === 'ACTIVE').length; }

  ngOnInit(): void {
    this.loading = true;
    this.warehouseService.list().subscribe({
      next: (list) => { this.warehouses = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load warehouses'; }
    });
  }

  statusBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'ACTIVE': return 'bg-success';
      case 'INACTIVE': return 'bg-secondary';
      case 'MAINTENANCE': return 'bg-warning text-dark';
      default: return 'bg-secondary';
    }
  }
}
