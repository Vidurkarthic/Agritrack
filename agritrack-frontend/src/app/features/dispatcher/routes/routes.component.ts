import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransportService } from '../../../core/services/transport.service';
import { AuthService } from '../../../core/services/auth.service';
import { RoutePlanResponse, VehicleResponse } from '../../../core/models/transport.model';

type Mode = 'none' | 'create' | 'edit';

interface StopRow { location: string; arriveAt: string; notes: string; }

@Component({
  selector: 'app-routes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './routes.component.html'
})
export class RoutesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private transport = inject(TransportService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  vehicles: VehicleResponse[] = [];
  routes: RoutePlanResponse[] = [];
  loading = false; saving = false; error = ''; success = '';
  mode: Mode = 'none';
  editingId: number | null = null;

  createForm = this.fb.group({
    vehicleId: [0, [Validators.required, Validators.min(1)]],
    startAt: ['', Validators.required],
    endAt: ['', Validators.required],
    stops: this.fb.array<any>([])
  });

  editForm = this.fb.group({
    vehicleId: [0, [Validators.required, Validators.min(1)]],
    startAt: ['', Validators.required],
    endAt: ['', Validators.required],
    status: ['PLANNED'],
    stops: this.fb.array<any>([])
  });

  get createStops(): FormArray { return this.createForm.get('stops') as FormArray; }
  get editStops(): FormArray { return this.editForm.get('stops') as FormArray; }

  ngOnInit(): void {
    this.loading = true;
    this.transport.listVehicles().subscribe({
      next: (vs) => { this.vehicles = vs || []; this.loadRoutes(); },
      error: () => this.loadRoutes()
    });
  }

  loadRoutes(): void {
    this.loading = true;
    this.transport.listRoutes().subscribe({
      next: (rs) => { this.routes = rs || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load routes'; }
    });
  }

  newStop(s?: StopRow) {
    return this.fb.group({
      location: [s?.location ?? '', Validators.required],
      arriveAt: [s?.arriveAt ?? ''],
      notes: [s?.notes ?? '']
    });
  }

  addCreateStop(): void { this.createStops.push(this.newStop()); }
  removeCreateStop(i: number): void { this.createStops.removeAt(i); }
  addEditStop(): void { this.editStops.push(this.newStop()); }
  removeEditStop(i: number): void { this.editStops.removeAt(i); }

  // --- Create
  openCreate(): void {
    this.mode = 'create'; this.editingId = null;
    this.error = ''; this.success = '';
    this.createForm.reset({ vehicleId: 0, startAt: '', endAt: '' });
    this.createStops.clear();
    this.addCreateStop(); // start with one stop row
  }

  submitCreate(): void {
    if (!this.user) return;
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value as any;
    const stops: StopRow[] = (v.stops || []).filter((s: StopRow) => s.location?.trim());
    this.transport.createRoute({
      vehicleId: Number(v.vehicleId),
      dispatcherId: this.user.userId,
      // Backend stores LocalDateTime (no timezone). Send raw datetime-local value to avoid UTC shift.
      startAt: this.toLocalDateTimeString(v.startAt),
      endAt: this.toLocalDateTimeString(v.endAt),
      stopsJson: JSON.stringify(stops)
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Route created'; this.loadRoutes(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  // --- Edit
  openEdit(r: RoutePlanResponse): void {
    this.mode = 'edit'; this.editingId = r.routeId;
    this.error = ''; this.success = '';
    this.editStops.clear();
    let parsed: StopRow[] = [];
    try { parsed = JSON.parse(r.stopsJson || '[]'); } catch { parsed = []; }
    if (parsed.length === 0) parsed = [{ location: '', arriveAt: '', notes: '' }];
    parsed.forEach(s => this.editStops.push(this.newStop(s)));
    this.editForm.patchValue({
      vehicleId: r.vehicleId,
      startAt: this.toDateTimeLocal(r.startAt),
      endAt: this.toDateTimeLocal(r.endAt),
      status: r.status
    });
  }

  submitEdit(): void {
    if (this.editingId == null) return;
    if (this.editForm.invalid) { this.editForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.editForm.value as any;
    const stops: StopRow[] = (v.stops || []).filter((s: StopRow) => s.location?.trim());
    this.transport.updateRoute(this.editingId, {
      vehicleId: Number(v.vehicleId),
      startAt: this.toLocalDateTimeString(v.startAt),
      endAt: this.toLocalDateTimeString(v.endAt),
      stopsJson: JSON.stringify(stops),
      status: v.status
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Route updated'; this.loadRoutes(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Update failed'; }
    });
  }

  cancel(): void { this.mode = 'none'; this.editingId = null; this.error = ''; this.success = ''; }

  // helpers
  toDateTimeLocal(iso: string): string {
    if (!iso) return '';
    // Backend LocalDateTime comes as "2026-05-27T10:30:00" (no Z). Strip seconds for the datetime-local input.
    return iso.length >= 16 ? iso.slice(0, 16) : iso;
  }

  // Ensure datetime-local strings have seconds — Spring's LocalDateTime parser likes "yyyy-MM-ddTHH:mm:ss".
  toLocalDateTimeString(s: string | null | undefined): string {
    if (!s) return '';
    return s.length === 16 ? `${s}:00` : s;
  }

  stopsPreview(json: string): string {
    try {
      const arr = JSON.parse(json || '[]');
      if (!Array.isArray(arr) || arr.length === 0) return '—';
      return arr.map((s: any) => s.location).filter(Boolean).join(' → ');
    } catch { return json || '—'; }
  }

  vehicleLabel(v: VehicleResponse): string { return `${v.regNumber} (${v.type}, ${v.capacityKg} Kg)`; }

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
