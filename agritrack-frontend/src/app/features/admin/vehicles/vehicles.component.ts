import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransportService } from '../../../core/services/transport.service';
import { VehicleResponse } from '../../../core/models/transport.model';

type Mode = 'none' | 'create' | 'edit' | 'status';

@Component({
  selector: 'app-vehicles',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './vehicles.component.html'
})
export class VehiclesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private transport = inject(TransportService);

  vehicles: VehicleResponse[] = [];
  loading = false; saving = false; error = ''; success = '';
  mode: Mode = 'none'; editingId: number | null = null;

  createForm = this.fb.group({
    regNumber: ['', Validators.required],
    type: ['TRUCK', Validators.required],
    capacityKg: [0, [Validators.required, Validators.min(0.1)]]
  });

  editForm = this.fb.group({
    regNumber: ['', Validators.required],
    type: ['TRUCK', Validators.required],
    capacityKg: [0, [Validators.required, Validators.min(0.1)]],
    status: ['AVAILABLE']
  });

  statusForm = this.fb.group({
    status: ['AVAILABLE', Validators.required]
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.transport.listVehicles().subscribe({
      next: (list) => { this.vehicles = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load vehicles'; }
    });
  }

  openCreate(): void {
    this.mode = 'create'; this.editingId = null;
    this.error = ''; this.success = '';
    this.createForm.reset({ regNumber: '', type: 'TRUCK', capacityKg: 0 });
  }

  submitCreate(): void {
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.transport.createVehicle({
      regNumber: v.regNumber!, type: v.type!, capacityKg: Number(v.capacityKg)
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Vehicle created'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  openEdit(v: VehicleResponse): void {
    this.mode = 'edit'; this.editingId = v.vehicleId;
    this.error = ''; this.success = '';
    this.editForm.patchValue({ regNumber: v.regNumber, type: v.type, capacityKg: v.capacityKg, status: v.status });
  }

  submitEdit(): void {
    if (this.editingId == null) return;
    if (this.editForm.invalid) { this.editForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.editForm.value;
    this.transport.updateVehicle(this.editingId, {
      regNumber: v.regNumber!, type: v.type!, capacityKg: Number(v.capacityKg), status: v.status!
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Vehicle updated'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Update failed'; }
    });
  }

  openStatus(v: VehicleResponse): void {
    this.mode = 'status'; this.editingId = v.vehicleId;
    this.error = ''; this.success = '';
    this.statusForm.patchValue({ status: v.status });
  }

  submitStatus(): void {
    if (this.editingId == null) return;
    this.saving = true;
    this.transport.updateVehicleStatus(this.editingId, { status: this.statusForm.value.status! }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Status updated'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Update failed'; }
    });
  }

  cancel(): void { this.mode = 'none'; this.editingId = null; this.error = ''; this.success = ''; }

  statusBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'AVAILABLE': return 'bg-success';
      case 'IN_TRANSIT': return 'bg-primary';
      case 'MAINTENANCE': return 'bg-warning text-dark';
      case 'RETIRED': return 'bg-secondary';
      default: return 'bg-secondary';
    }
  }
}
