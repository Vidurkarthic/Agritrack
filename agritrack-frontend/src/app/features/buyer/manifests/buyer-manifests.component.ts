import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DeliveryService } from '../../../core/services/delivery.service';
import { AuthService } from '../../../core/services/auth.service';
import {
  DeliveryManifestResponse, ProofOfReceiptResponse
} from '../../../core/models/delivery.model';

type Mode = 'none' | 'confirm';

@Component({
  selector: 'app-buyer-manifests',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './buyer-manifests.component.html'
})
export class BuyerManifestsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private delivery = inject(DeliveryService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  manifests: DeliveryManifestResponse[] = [];
  selectedReceipt: ProofOfReceiptResponse | null = null;
  loading = false; saving = false; loadingPor = false;
  error = ''; success = '';
  mode: Mode = 'none';
  editingId: number | null = null;

  confirmForm = this.fb.group({
    confirmationNotes: ['', Validators.required]
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.delivery.listManifests().subscribe({
      next: (list) => { this.manifests = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load manifests'; }
    });
  }

  viewPor(m: DeliveryManifestResponse): void {
    this.error = ''; this.success = '';
    this.selectedReceipt = null;
    this.loadingPor = true;
    // We don't have a "POR by manifest" endpoint, so attempt by manifestId. If POR ids match manifest ids in practice
    // they won't — but the user can manually look up by entering POR id. For now we just clear the panel.
    this.loadingPor = false;
  }

  openConfirm(m: DeliveryManifestResponse): void {
    this.mode = 'confirm'; this.editingId = m.manifestId;
    this.error = ''; this.success = '';
    this.confirmForm.reset({ confirmationNotes: '' });
  }

  submitConfirm(): void {
    if (this.editingId == null || !this.user) return;
    if (this.confirmForm.invalid) { this.confirmForm.markAllAsTouched(); return; }
    this.saving = true;
    this.delivery.confirmDelivery(this.editingId, {
      confirmedBy: this.user.name,
      confirmationNotes: this.confirmForm.value.confirmationNotes!
    }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Delivery confirmed'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Confirm failed'; }
    });
  }

  cancel(): void { this.mode = 'none'; this.editingId = null; this.error = ''; this.success = ''; }

  manifestBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'DRAFT': return 'bg-secondary';
      case 'ISSUED': return 'bg-info text-dark';
      case 'IN_TRANSIT': return 'bg-primary';
      case 'DELIVERED': return 'bg-success';
      case 'CLOSED': return 'bg-dark';
      default: return 'bg-secondary';
    }
  }

  canConfirm(s: string): boolean {
    return (s || '').toUpperCase() === 'DELIVERED';
  }
}
