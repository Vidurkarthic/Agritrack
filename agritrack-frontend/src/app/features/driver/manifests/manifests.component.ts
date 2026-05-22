import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DeliveryService } from '../../../core/services/delivery.service';
import { AuthService } from '../../../core/services/auth.service';
import {
  DeliveryManifestResponse, ProofOfReceiptResponse
} from '../../../core/models/delivery.model';

type Mode = 'none' | 'status' | 'pod' | 'pod-view';

@Component({
  selector: 'app-manifests',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './manifests.component.html'
})
export class ManifestsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private delivery = inject(DeliveryService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  manifests: DeliveryManifestResponse[] = [];
  selectedReceipt: ProofOfReceiptResponse | null = null;

  loading = false; saving = false; error = ''; success = '';
  mode: Mode = 'none';
  editingId: number | null = null;

  statusForm = this.fb.group({
    status: ['ISSUED', Validators.required]
  });

  // Backend enum: DRAFT, ISSUED, IN_TRANSIT, DELIVERED, CLOSED
  manifestStatuses: string[] = ['DRAFT', 'ISSUED', 'IN_TRANSIT', 'DELIVERED', 'CLOSED'];

  podForm = this.fb.group({
    buyerId: [0, [Validators.required, Validators.min(1)]],
    receivedBy: ['', Validators.required],
    podType: ['SIGNATURE' as 'PHOTO' | 'SIGNATURE', Validators.required],
    podUri: ['', Validators.required]
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.delivery.listManifests().subscribe({
      next: (list) => { this.manifests = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load manifests'; }
    });
  }

  openStatus(m: DeliveryManifestResponse): void {
    this.mode = 'status'; this.editingId = m.manifestId;
    this.error = ''; this.success = '';
    // Suggest the next step in the typical workflow
    const next = m.status === 'DRAFT' ? 'ISSUED' : m.status === 'ISSUED' ? 'IN_TRANSIT' : m.status === 'IN_TRANSIT' ? 'DELIVERED' : m.status;
    this.statusForm.patchValue({ status: next });
  }

  submitStatus(): void {
    if (this.editingId == null) return;
    this.saving = true;
    this.delivery.updateManifestStatus(this.editingId, { status: this.statusForm.value.status! }).subscribe({
      next: () => { this.saving = false; this.mode = 'none'; this.success = 'Manifest status updated'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Update failed'; }
    });
  }

  openPod(m: DeliveryManifestResponse): void {
    this.mode = 'pod'; this.editingId = m.manifestId;
    this.error = ''; this.success = '';
    this.selectedReceipt = null;
    this.podForm.reset({ buyerId: 0, receivedBy: '', podType: 'SIGNATURE', podUri: '' });
  }

  submitPod(): void {
    if (this.editingId == null) return;
    if (this.podForm.invalid) { this.podForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.podForm.value;
    this.delivery.createProofOfReceipt(this.editingId, {
      buyerId: Number(v.buyerId),
      receivedBy: v.receivedBy!,
      podType: v.podType!,
      podUri: v.podUri!
    }).subscribe({
      next: (r) => {
        this.saving = false;
        this.selectedReceipt = r;
        this.success = 'Proof of receipt captured';
        this.mode = 'pod-view';
        // Also push manifest status to DELIVERED automatically
        this.delivery.updateManifestStatus(this.editingId!, { status: 'DELIVERED' }).subscribe({
          next: () => this.load(), error: () => this.load()
        });
      },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'POR creation failed'; }
    });
  }

  cancel(): void { this.mode = 'none'; this.editingId = null; this.error = ''; this.success = ''; this.selectedReceipt = null; }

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
}
