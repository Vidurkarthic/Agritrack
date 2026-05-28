import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConsignmentService } from '../../../core/services/consignment.service';
import { FarmerService } from '../../../core/services/farmer.service';
import {
  ConsignmentResponse, CONSIGNMENT_STATUSES, ConsignmentStatus
} from '../../../core/models/consignment.model';
import { FarmerResponse } from '../../../core/models/farmer.model';

type Mode = 'none' | 'create' | 'edit' | 'status' | 'close';

@Component({
  selector: 'app-consignments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './consignments.component.html',
  styleUrls: ['./consignments.component.css']
})
export class ConsignmentsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private consignmentService = inject(ConsignmentService);
  private farmerService = inject(FarmerService);

  statuses = CONSIGNMENT_STATUSES;
  consignments: ConsignmentResponse[] = [];
  farmer: FarmerResponse | null = null;

  loading = false;
  saving = false;
  error = '';
  success = '';
  noProfile = false;

  mode: Mode = 'none';
  editingId: number | null = null;

  // forms
  createForm = this.fb.group({
    produceType: ['', Validators.required],
    quantityKg: [0, [Validators.required, Validators.min(0.1)]],
    harvestDate: ['', Validators.required]
  });

  editForm = this.fb.group({
    produceType: ['', Validators.required],
    quantityKg: [0, [Validators.required, Validators.min(0.1)]],
    harvestDate: ['', Validators.required]
  });

  statusForm = this.fb.group({
    status: ['CREATED' as ConsignmentStatus, Validators.required]
  });

  closeForm = this.fb.group({
    finalStatus: ['DELIVERED', Validators.required],
    notes: ['', Validators.required]
  });

  ngOnInit(): void {
    this.loadFarmer();
  }

  loadFarmer(): void {
    this.farmerService.me().subscribe({
      next: (f) => { this.farmer = f; this.loadList(); },
      error: (err) => {
        if (err?.status === 404) {
          this.noProfile = true;
        } else {
          this.error = err?.error?.message || 'Failed to load farmer profile';
        }
      }
    });
  }

  loadList(): void {
    this.loading = true;
    this.consignmentService.list().subscribe({
      next: (list) => {
        // Only show consignments for the current farmer
        this.consignments = this.farmer
          ? list.filter(c => c.farmerId === this.farmer!.farmerId)
          : list;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Failed to load consignments';
      }
    });
  }

  // --- Create
  openCreate(): void {
    this.mode = 'create';
    this.editingId = null;
    this.error = ''; this.success = '';
    this.createForm.reset({ produceType: '', quantityKg: 0, harvestDate: '' });
  }

  submitCreate(): void {
    if (!this.farmer) return;
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.consignmentService.create({
      farmerId: this.farmer.farmerId,
      produceType: v.produceType!,
      quantityKg: Number(v.quantityKg),
      harvestDate: v.harvestDate!
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Consignment created'; this.loadList(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  // --- Edit
  openEdit(c: ConsignmentResponse): void {
    this.mode = 'edit';
    this.editingId = c.consignmentId;
    this.error = ''; this.success = '';
    this.editForm.patchValue({
      produceType: c.produceType,
      quantityKg: c.quantityKg,
      harvestDate: c.harvestDate
    });
  }

  submitEdit(): void {
    if (this.editingId == null) return;
    if (this.editForm.invalid) { this.editForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.editForm.value;
    this.consignmentService.update(this.editingId, {
      produceType: v.produceType!,
      quantityKg: Number(v.quantityKg),
      harvestDate: v.harvestDate!
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Consignment updated'; this.loadList(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Update failed'; }
    });
  }

  // --- Status change
  openStatus(c: ConsignmentResponse): void {
    this.mode = 'status';
    this.editingId = c.consignmentId;
    this.error = ''; this.success = '';
    this.statusForm.patchValue({ status: c.status });
  }

  submitStatus(): void {
    if (this.editingId == null) return;
    this.saving = true;
    this.consignmentService.changeStatus(this.editingId, { status: this.statusForm.value.status! as ConsignmentStatus }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Status updated'; this.loadList(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Status update failed'; }
    });
  }

  // --- Close
  openClose(c: ConsignmentResponse): void {
    this.mode = 'close';
    this.editingId = c.consignmentId;
    this.error = ''; this.success = '';
    this.closeForm.reset({ finalStatus: 'DELIVERED', notes: '' });
  }

  submitClose(): void {
    if (this.editingId == null) return;
    if (this.closeForm.invalid) { this.closeForm.markAllAsTouched(); return; }
    this.saving = true;
    this.consignmentService.close(this.editingId, {
      finalStatus: this.closeForm.value.finalStatus!,
      notes: this.closeForm.value.notes!
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Consignment closed'; this.loadList(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Close failed'; }
    });
  }

  cancel(): void { this.mode = 'none'; this.editingId = null; this.error = ''; this.success = ''; }

  statusBadge(s: ConsignmentStatus): string {
    switch (s) {
      case 'CREATED': return 'bg-secondary';
      case 'IN_TRANSIT': return 'bg-info text-dark';
      case 'AT_WAREHOUSE': return 'bg-primary';
      case 'INSPECTED': return 'bg-warning text-dark';
      case 'DELIVERED': return 'bg-success';
      case 'SPOILED': return 'bg-danger';
      case 'CLOSED': return 'bg-dark';
      default: return 'bg-secondary';
    }
  }
}
