import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { WarehouseService } from '../../../core/services/warehouse.service';
import { AuthService } from '../../../core/services/auth.service';
import {
  WarehouseResponse, StorageSlotResponse, ConditionLogResponse
} from '../../../core/models/warehouse.model';

@Component({
  selector: 'app-conditions',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './conditions.component.html'
})
export class ConditionsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private warehouseService = inject(WarehouseService);
  private auth = inject(AuthService);

  warehouses: WarehouseResponse[] = [];
  slots: StorageSlotResponse[] = [];
  logs: ConditionLogResponse[] = [];

  selectedWarehouseId: number | null = null;
  selectedSlotId: number | null = null;

  loading = false; loadingSlots = false; loadingLogs = false; saving = false;
  error = ''; success = '';
  showCreate = false;

  user = this.auth.currentUser();

  createForm = this.fb.group({
    temperatureC: [4, [Validators.required]],
    humidityPct: [60, [Validators.required, Validators.min(0), Validators.max(100)]],
    status: ['NORMAL']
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
    this.selectedSlotId = null;
    this.slots = [];
    this.logs = [];
    this.loadSlots();
  }

  loadSlots(): void {
    if (this.selectedWarehouseId == null) return;
    this.loadingSlots = true;
    this.warehouseService.listSlots(this.selectedWarehouseId).subscribe({
      next: (list) => {
        this.slots = list || [];
        this.loadingSlots = false;
        if (this.slots.length > 0) this.selectSlot(this.slots[0].slotId);
      },
      error: (err) => { this.loadingSlots = false; this.error = err?.error?.message || 'Failed to load slots'; }
    });
  }

  selectSlot(id: number): void {
    this.selectedSlotId = Number(id);
    this.showCreate = false;
    this.error = ''; this.success = '';
    this.loadLogs();
  }

  loadLogs(): void {
    if (this.selectedSlotId == null) return;
    this.loadingLogs = true;
    this.warehouseService.listConditions(this.selectedSlotId).subscribe({
      next: (list) => { this.logs = list || []; this.loadingLogs = false; },
      error: (err) => { this.loadingLogs = false; this.error = err?.error?.message || 'Failed to load condition logs'; }
    });
  }

  openCreate(): void {
    this.showCreate = true;
    this.error = ''; this.success = '';
    this.createForm.reset({ temperatureC: 4, humidityPct: 60, status: 'NORMAL' });
  }

  submitCreate(): void {
    if (this.selectedSlotId == null || !this.user) return;
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.warehouseService.logCondition(this.selectedSlotId, {
      temperatureC: Number(v.temperatureC),
      humidityPct: Number(v.humidityPct),
      recordedBy: this.user.email,
      status: v.status || 'NORMAL'
    }).subscribe({
      next: () => { this.saving = false; this.showCreate = false; this.success = 'Condition log recorded'; this.loadLogs(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Log failed'; }
    });
  }

  cancel(): void { this.showCreate = false; this.error = ''; this.success = ''; }

  conditionBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'NORMAL': return 'bg-success';
      case 'WARNING': return 'bg-warning text-dark';
      case 'BREACH': case 'CRITICAL': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
