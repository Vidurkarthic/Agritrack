import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InspectionService } from '../../../core/services/inspection.service';
import { AuthService } from '../../../core/services/auth.service';
import { SpoilageRecordResponse } from '../../../core/models/inspection.model';

@Component({
  selector: 'app-spoilage',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './spoilage.component.html'
})
export class SpoilageComponent implements OnInit {
  private fb = inject(FormBuilder);
  private inspection = inject(InspectionService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  records: SpoilageRecordResponse[] = [];
  loading = false; saving = false; error = ''; success = '';
  showCreate = false;

  createForm = this.fb.group({
    consignmentId: [0, [Validators.required, Validators.min(1)]],
    quantityKg: [0, [Validators.required, Validators.min(0.1)]],
    reason: ['', Validators.required]
  });

  ngOnInit(): void { this.load(); }

  get totalSpoiledKg(): number {
    return this.records.reduce((s, r) => s + (Number(r.quantityKg) || 0), 0);
  }

  load(): void {
    this.loading = true;
    this.inspection.listSpoilage().subscribe({
      next: (list) => { this.records = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load spoilage records'; }
    });
  }

  openCreate(): void { this.showCreate = true; this.error = ''; this.success = ''; this.createForm.reset({ consignmentId: 0, quantityKg: 0, reason: '' }); }

  submitCreate(): void {
    if (!this.user) return;
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.inspection.createSpoilage({
      consignmentId: Number(v.consignmentId),
      quantityKg: Number(v.quantityKg),
      reason: v.reason!,
      inspectorId: this.user.userId
    }).subscribe({
      next: () => { this.saving = false; this.showCreate = false; this.success = 'Spoilage recorded (consignment auto-marked SPOILED)'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  cancel(): void { this.showCreate = false; this.error = ''; this.success = ''; }
}
