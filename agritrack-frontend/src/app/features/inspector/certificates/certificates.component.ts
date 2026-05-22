import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InspectionService } from '../../../core/services/inspection.service';
import { AuthService } from '../../../core/services/auth.service';
import { ComplianceCertificateResponse } from '../../../core/models/inspection.model';

@Component({
  selector: 'app-certificates',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './certificates.component.html'
})
export class CertificatesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private inspection = inject(InspectionService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  certs: ComplianceCertificateResponse[] = [];
  loading = false; saving = false; error = ''; success = '';
  showCreate = false;

  createForm = this.fb.group({
    consignmentId: [0, [Validators.required, Validators.min(1)]],
    issuedBy: ['', Validators.required],
    fileUri: ['', Validators.required]
  });

  ngOnInit(): void {
    if (this.user) this.createForm.patchValue({ issuedBy: this.user.name });
    this.load();
  }

  load(): void {
    this.loading = true;
    this.inspection.listCertificates().subscribe({
      next: (list) => { this.certs = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load certificates'; }
    });
  }

  openCreate(): void { this.showCreate = true; this.error = ''; this.success = ''; this.createForm.reset({ consignmentId: 0, issuedBy: this.user?.name || '', fileUri: '' }); }

  submitCreate(): void {
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.inspection.createCertificate({
      consignmentId: Number(v.consignmentId),
      issuedBy: v.issuedBy!,
      fileUri: v.fileUri!
    }).subscribe({
      next: () => { this.saving = false; this.showCreate = false; this.success = 'Certificate issued'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  cancel(): void { this.showCreate = false; this.error = ''; this.success = ''; }

  certBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'ACTIVE': return 'bg-success';
      case 'EXPIRED': return 'bg-warning text-dark';
      case 'REVOKED': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
