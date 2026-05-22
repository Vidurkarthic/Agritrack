import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InspectionService } from '../../../core/services/inspection.service';
import { ComplianceCertificateResponse } from '../../../core/models/inspection.model';

@Component({
  selector: 'app-auditor-certificates',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auditor-certificates.component.html'
})
export class AuditorCertificatesComponent implements OnInit {
  private inspection = inject(InspectionService);

  certs: ComplianceCertificateResponse[] = [];
  loading = false; error = '';

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.inspection.listCertificates().subscribe({
      next: (l) => { this.certs = l || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load certificates'; }
    });
  }

  certBadge(s: string): string {
    switch ((s || '').toUpperCase()) {
      case 'ACTIVE': return 'bg-success';
      case 'EXPIRED': return 'bg-warning text-dark';
      case 'REVOKED': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
