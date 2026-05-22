import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { WarehouseService } from '../../../core/services/warehouse.service';
import { AuthService } from '../../../core/services/auth.service';
import {
  WarehouseResponse, StorageSlotResponse, StockMovementResponse
} from '../../../core/models/warehouse.model';

@Component({
  selector: 'app-movements',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './movements.component.html'
})
export class MovementsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private warehouseService = inject(WarehouseService);
  private auth = inject(AuthService);

  warehouses: WarehouseResponse[] = [];
  slots: StorageSlotResponse[] = [];
  movements: StockMovementResponse[] = [];
  selectedWarehouseId: number | null = null;

  loading = false; loadingMovements = false; saving = false;
  error = ''; success = '';
  showCreate = false;

  user = this.auth.currentUser();

  createForm = this.fb.group({
    consignmentId: [0, [Validators.required, Validators.min(1)]],
    fromSlotId: [null as number | null, Validators.required],
    toSlotId: [null as number | null, Validators.required],
    quantityKg: [0, [Validators.required, Validators.min(0.1)]],
    reason: ['TRANSFER', Validators.required]
  });

  ngOnInit(): void {
    this.loading = true;
    this.warehouseService.list().subscribe({
      next: (list) => {
        this.warehouses = list || [];
        this.loading = false;
        if (this.warehouses.length > 0) this.selectWarehouse(this.warehouses[0].warehouseId);
      },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load warehouses'; }
    });
  }

  selectWarehouse(id: number): void {
    this.selectedWarehouseId = Number(id);
    this.showCreate = false;
    this.error = ''; this.success = '';
    this.warehouseService.listSlots(this.selectedWarehouseId).subscribe({
      next: (list) => { this.slots = list || []; },
      error: () => { this.slots = []; }
    });
    this.loadMovements();
  }

  loadMovements(): void {
    if (this.selectedWarehouseId == null) return;
    this.loadingMovements = true;
    this.warehouseService.listMovements(this.selectedWarehouseId).subscribe({
      next: (list) => { this.movements = list || []; this.loadingMovements = false; },
      error: (err) => { this.loadingMovements = false; this.error = err?.error?.message || 'Failed to load movements'; }
    });
  }

  openCreate(): void {
    this.showCreate = true;
    this.error = ''; this.success = '';
    this.createForm.reset({ consignmentId: 0, fromSlotId: null, toSlotId: null, quantityKg: 0, reason: 'INBOUND' });
  }

  submitCreate(): void {
    if (this.selectedWarehouseId == null || !this.user) return;
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.warehouseService.createMovement(this.selectedWarehouseId, {
      consignmentId: Number(v.consignmentId),
      fromSlotId: v.fromSlotId ? Number(v.fromSlotId) : null,
      toSlotId: v.toSlotId ? Number(v.toSlotId) : null,
      quantityKg: Number(v.quantityKg),
      reason: v.reason!,
      movedBy: this.user.email
    }).subscribe({
      next: () => { this.saving = false; this.showCreate = false; this.success = 'Stock movement recorded'; this.loadMovements(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Recording failed'; }
    });
  }

  cancel(): void { this.showCreate = false; this.error = ''; this.success = ''; }

  reasonBadge(r: string): string {
    switch ((r || '').toUpperCase()) {
      case 'INBOUND': return 'bg-success';
      case 'OUTBOUND': return 'bg-primary';
      case 'TRANSFER': return 'bg-info text-dark';
      case 'QUALITY_CHECK': return 'bg-warning text-dark';
      case 'SPOILAGE': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
