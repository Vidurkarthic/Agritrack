import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TransportService } from '../../../core/services/transport.service';
import { RoutePlanResponse, LoadAssignmentResponse } from '../../../core/models/transport.model';

type Mode = 'none' | 'create' | 'edit';

const ASSIGNMENT_STATUSES = ['ASSIGNED', 'LOADED', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED'] as const;

@Component({
  selector: 'app-assignments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './assignments.component.html'
})
export class AssignmentsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private transport = inject(TransportService);

  statuses = ASSIGNMENT_STATUSES;
  routes: RoutePlanResponse[] = [];
  selectedRouteId: number | null = null;
  assignments: LoadAssignmentResponse[] = [];

  loading = false; loadingAssignments = false; saving = false;
  error = ''; success = '';
  mode: Mode = 'none';
  editingId: number | null = null;

  createForm = this.fb.group({
    consignmentIdsCsv: ['', Validators.required],
    totalWeightKg: [0, [Validators.required, Validators.min(0.1)]]
  });

  editForm = this.fb.group({
    consignmentIdsCsv: ['', Validators.required],
    totalWeightKg: [0, [Validators.required, Validators.min(0.1)]],
    status: ['ASSIGNED']
  });

  ngOnInit(): void {
    this.loading = true;
    this.transport.listRoutes().subscribe({
      next: (rs) => {
        this.routes = rs || [];
        this.loading = false;
        if (this.routes.length > 0) this.selectRoute(this.routes[0].routeId);
      },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load routes'; }
    });
  }

  selectRoute(id: number): void {
    this.selectedRouteId = Number(id);
    this.mode = 'none'; this.editingId = null;
    this.error = ''; this.success = '';
    this.loadAssignments();
  }

  loadAssignments(): void {
    if (this.selectedRouteId == null) return;
    this.loadingAssignments = true;
    this.transport.listLoadAssignmentsByRoute(this.selectedRouteId).subscribe({
      next: (list) => { this.assignments = list || []; this.loadingAssignments = false; },
      error: (err) => { this.loadingAssignments = false; this.error = err?.error?.message || 'Failed to load assignments'; }
    });
  }

  openCreate(): void {
    this.mode = 'create'; this.editingId = null;
    this.error = ''; this.success = '';
    this.createForm.reset({ consignmentIdsCsv: '', totalWeightKg: 0 });
  }

  submitCreate(): void {
    if (this.selectedRouteId == null) return;
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    const ids = this.parseIds(this.createForm.value.consignmentIdsCsv || '');
    if (ids.length === 0) { this.error = 'Provide at least one consignment ID'; return; }
    this.saving = true;
    this.transport.createLoadAssignment(this.selectedRouteId, {
      consignmentIds: ids,
      totalWeightKg: Number(this.createForm.value.totalWeightKg)
    }).subscribe({
      next: (a) => {
        this.saving = false; this.mode = 'none';
        this.success = `Load assignment #${a.assignmentId} created`;
        this.loadAssignments();
      },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  openEdit(a: LoadAssignmentResponse): void {
    this.mode = 'edit'; this.editingId = a.assignmentId;
    this.error = ''; this.success = '';
    this.editForm.patchValue({
      consignmentIdsCsv: (a.consignmentIds || []).join(', '),
      totalWeightKg: a.totalWeightKg,
      status: a.status
    });
  }

  submitEdit(): void {
    if (this.editingId == null) return;
    if (this.editForm.invalid) { this.editForm.markAllAsTouched(); return; }
    const ids = this.parseIds(this.editForm.value.consignmentIdsCsv || '');
    if (ids.length === 0) { this.error = 'Provide at least one consignment ID'; return; }
    this.saving = true;
    this.transport.updateLoadAssignment(this.editingId, {
      consignmentIds: ids,
      totalWeightKg: Number(this.editForm.value.totalWeightKg),
      status: this.editForm.value.status!
    }).subscribe({
      next: (a) => {
        this.saving = false; this.mode = 'none';
        this.success = `Load assignment #${a.assignmentId} updated`;
        this.loadAssignments();
      },
      error: (err) => {
        this.saving = false;
        const msg = err?.error?.message;
        this.error = msg || `Update failed (HTTP ${err?.status ?? '?'}). Make sure status is one of: ${this.statuses.join(', ')}.`;
      }
    });
  }

  cancel(): void { this.mode = 'none'; this.editingId = null; this.error = ''; this.success = ''; }

  parseIds(csv: string): number[] {
    return csv.split(',').map(x => Number(x.trim())).filter(n => Number.isFinite(n) && n > 0);
  }

  assignmentBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'ASSIGNED': return 'bg-secondary';
      case 'LOADED': return 'bg-info text-dark';
      case 'IN_TRANSIT': return 'bg-primary';
      case 'DELIVERED': return 'bg-success';
      case 'CANCELLED': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  routeLabel(r: RoutePlanResponse): string {
    return `Route #${r.routeId} — ${r.vehicleRegNumber} (${new Date(r.startAt).toLocaleDateString()})`;
  }
}
