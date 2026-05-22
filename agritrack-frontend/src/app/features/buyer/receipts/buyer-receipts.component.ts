import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DeliveryService } from '../../../core/services/delivery.service';
import { ProofOfReceiptResponse } from '../../../core/models/delivery.model';

@Component({
  selector: 'app-buyer-receipts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './buyer-receipts.component.html'
})
export class BuyerReceiptsComponent {
  private fb = inject(FormBuilder);
  private delivery = inject(DeliveryService);

  loading = false; error = ''; success = '';
  selected: ProofOfReceiptResponse | null = null;

  lookupForm = this.fb.group({
    receiptId: [0, [Validators.required, Validators.min(1)]]
  });

  lookup(): void {
    if (this.lookupForm.invalid) { this.lookupForm.markAllAsTouched(); return; }
    this.loading = true; this.error = ''; this.success = ''; this.selected = null;
    this.delivery.getProofOfReceipt(Number(this.lookupForm.value.receiptId)).subscribe({
      next: (r) => { this.selected = r; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.status === 404 ? `No POR found with id ${this.lookupForm.value.receiptId}` : (err?.error?.message || 'Lookup failed'); }
    });
  }
}
