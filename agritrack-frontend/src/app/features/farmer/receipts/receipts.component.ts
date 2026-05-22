import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConsignmentService } from '../../../core/services/consignment.service';
import { FarmerService } from '../../../core/services/farmer.service';
import { AuthService } from '../../../core/services/auth.service';
import { ConsignmentResponse, IntakeReceiptResponse } from '../../../core/models/consignment.model';
import { FarmerResponse } from '../../../core/models/farmer.model';

@Component({
  selector: 'app-receipts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './receipts.component.html'
})
export class ReceiptsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private consignmentService = inject(ConsignmentService);
  private farmerService = inject(FarmerService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  farmer: FarmerResponse | null = null;
  consignments: ConsignmentResponse[] = [];
  loading = false;
  saving = false;
  error = '';
  success = '';

  selectedConsignmentId: number | null = null;
  selectedReceipt: IntakeReceiptResponse | null = null;
  creatingForId: number | null = null;

  createForm = this.fb.group({
    receivedQuantityKg: [0, [Validators.required, Validators.min(0.1)]],
    receivedAt: [new Date().toISOString().slice(0, 16), Validators.required]
  });

  ngOnInit(): void {
    this.farmerService.me().subscribe({
      next: (f) => { this.farmer = f; this.loadList(); },
      error: () => this.loadList()
    });
  }

  loadList(): void {
    this.loading = true;
    this.consignmentService.list().subscribe({
      next: (list) => {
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

  view(c: ConsignmentResponse): void {
    this.error = ''; this.success = '';
    this.selectedConsignmentId = c.consignmentId;
    this.creatingForId = null;
    this.selectedReceipt = null;
    this.consignmentService.getIntakeReceipt(c.consignmentId).subscribe({
      next: (r) => { this.selectedReceipt = r; },
      error: (err) => {
        if (err?.status === 404) {
          this.error = `No intake receipt yet for consignment #${c.consignmentId}. Click "Generate" to create one.`;
        } else {
          this.error = err?.error?.message || 'Failed to load receipt';
        }
      }
    });
  }

  openCreate(c: ConsignmentResponse): void {
    this.error = ''; this.success = '';
    this.creatingForId = c.consignmentId;
    this.selectedConsignmentId = c.consignmentId;
    this.selectedReceipt = null;
    this.createForm.reset({
      receivedQuantityKg: c.quantityKg,
      receivedAt: new Date().toISOString().slice(0, 16)
    });
  }

  submitCreate(): void {
    if (this.creatingForId == null || !this.user) return;
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.consignmentService.createIntakeReceipt(this.creatingForId, {
      receivedQuantityKg: Number(v.receivedQuantityKg),
      receivedBy: this.user.userId,
      // Backend stores LocalDateTime (no TZ). Send raw datetime-local string.
      receivedAt: v.receivedAt && v.receivedAt.length === 16 ? `${v.receivedAt}:00` : (v.receivedAt || '')
    }).subscribe({
      next: (r) => { this.saving = false; this.selectedReceipt = r; this.success = 'Intake receipt created'; this.creatingForId = null; },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  cancel(): void { this.creatingForId = null; this.error = ''; this.success = ''; }
}
