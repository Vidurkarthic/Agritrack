import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { WarehouseService } from '../../../core/services/warehouse.service';
import { WarehouseResponse, StorageSlotResponse } from '../../../core/models/warehouse.model';

type Mode = 'none' | 'create' | 'edit' | 'assign';

@Component({
  selector: 'app-slots',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './slots.component.html'
})
export class SlotsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private warehouseService = inject(WarehouseService);

  warehouses: WarehouseResponse[] = [];
  slots: StorageSlotResponse[] = [];
  selectedWarehouseId: number | null = null;

  loading = false; loadingSlots = false; saving = false;
  error = ''; success = '';
  mode: Mode = 'none';
  editingId: number | null = null;

  createForm = this.fb.group({
    slotCode: ['', Validators.required],
    capacityKg: [0, [Validators.required, Validators.min(0.1)]]
  });

  editForm = this.fb.group({
    slotCode: ['', Validators.required],
    capacityKg: [0, [Validators.required, Validators.min(0.1)]],
    status: ['AVAILABLE']
  });

  assignForm = this.fb.group({
    consignmentId: [0, [Validators.required, Validators.min(1)]]
  });

  ngOnInit(): void {
    this.loading = true;
    this.warehouseService.list().subscribe({
      next: (list) => {
        this.warehouses = list || [];
        this.loading = false;
        if (this.warehouses.length > 0) {
          this.selectWarehouse(this.warehouses[0].warehouseId);
        }
      },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load warehouses'; }
    });
  }

  selectWarehouse(id: number): void {
    this.selectedWarehouseId = Number(id);
    this.mode = 'none';
    this.error = ''; this.success = '';
    this.loadSlots();
  }

  loadSlots(): void {
    if (this.selectedWarehouseId == null) return;
    this.loadingSlots = true;
    this.warehouseService.listSlots(this.selectedWarehouseId).subscribe({
      next: (list) => { this.slots = list || []; this.loadingSlots = false; },
      error: (err) => { this.loadingSlots = false; this.error = err?.error?.message || 'Failed to load slots'; }
    });
  }

  openCreate(): void {
    this.mode = 'create'; this.editingId = null;
    this.error = ''; this.success = '';
    this.createForm.reset({ slotCode: '', capacityKg: 0 });
  }

  submitCreate(): void {
    if (this.selectedWarehouseId == null) return;
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.warehouseService.createSlot(this.selectedWarehouseId, {
      slotCode: v.slotCode!, capacityKg: Number(v.capacityKg)
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Slot created'; this.loadSlots(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  openEdit(s: StorageSlotResponse): void {
    this.mode = 'edit'; this.editingId = s.slotId;
    this.error = ''; this.success = '';
    this.editForm.patchValue({ slotCode: s.slotCode, capacityKg: s.capacityKg, status: s.status });
  }

  submitEdit(): void {
    if (this.editingId == null) return;
    if (this.editForm.invalid) { this.editForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.editForm.value;
    this.warehouseService.updateSlot(this.editingId, {
      slotCode: v.slotCode!, capacityKg: Number(v.capacityKg), status: v.status!
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Slot updated'; this.loadSlots(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Update failed'; }
    });
  }

  openAssign(s: StorageSlotResponse): void {
    this.mode = 'assign'; this.editingId = s.slotId;
    this.error = ''; this.success = '';
    this.assignForm.reset({ consignmentId: 0 });
  }

  submitAssign(): void {
    if (this.editingId == null) return;
    if (this.assignForm.invalid) { this.assignForm.markAllAsTouched(); return; }
    this.saving = true;
    this.warehouseService.assignSlot(this.editingId, { consignmentId: Number(this.assignForm.value.consignmentId) }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Slot assigned to consignment'; this.loadSlots(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Assign failed'; }
    });
  }

  cancel(): void { this.mode = 'none'; this.editingId = null; this.error = ''; this.success = ''; }

  slotBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'AVAILABLE': return 'bg-success';
      case 'OCCUPIED': return 'bg-primary';
      case 'MAINTENANCE': return 'bg-warning text-dark';
      case 'OUT_OF_SERVICE': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
