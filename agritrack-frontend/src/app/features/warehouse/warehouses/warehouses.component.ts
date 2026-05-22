import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WarehouseService } from '../../../core/services/warehouse.service';
import { WarehouseResponse } from '../../../core/models/warehouse.model';

type Mode = 'none' | 'create' | 'edit';

@Component({
  selector: 'app-warehouses',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './warehouses.component.html'
})
export class WarehousesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private warehouseService = inject(WarehouseService);

  warehouses: WarehouseResponse[] = [];
  loading = false; saving = false; error = ''; success = '';
  mode: Mode = 'none';
  editingId: number | null = null;

  createForm = this.fb.group({
    name: ['', Validators.required],
    location: ['', Validators.required],
    capacityTon: [0, [Validators.required, Validators.min(0.1)]]
  });

  editForm = this.fb.group({
    name: ['', Validators.required],
    location: ['', Validators.required],
    capacityTon: [0, [Validators.required, Validators.min(0.1)]],
    status: ['ACTIVE']
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.warehouseService.list().subscribe({
      next: (list) => { this.warehouses = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load warehouses'; }
    });
  }

  openCreate(): void {
    this.mode = 'create'; this.editingId = null;
    this.error = ''; this.success = '';
    this.createForm.reset({ name: '', location: '', capacityTon: 0 });
  }

  submitCreate(): void {
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.warehouseService.create({ name: v.name!, location: v.location!, capacityTon: Number(v.capacityTon) }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Warehouse created'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  openEdit(w: WarehouseResponse): void {
    this.mode = 'edit'; this.editingId = w.warehouseId;
    this.error = ''; this.success = '';
    this.editForm.patchValue({ name: w.name, location: w.location, capacityTon: w.capacityTon, status: w.status });
  }

  submitEdit(): void {
    if (this.editingId == null) return;
    if (this.editForm.invalid) { this.editForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.editForm.value;
    this.warehouseService.update(this.editingId, {
      name: v.name!, location: v.location!, capacityTon: Number(v.capacityTon), status: v.status!
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Warehouse updated'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Update failed'; }
    });
  }

  cancel(): void { this.mode = 'none'; this.editingId = null; this.error = ''; this.success = ''; }

  utilization(w: WarehouseResponse): number {
    return w.totalSlots > 0 ? Math.round((w.occupiedSlots / w.totalSlots) * 100) : 0;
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
