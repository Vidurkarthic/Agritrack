import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InspectionService } from '../../../core/services/inspection.service';
import { AuthService } from '../../../core/services/auth.service';
import {
  InspectionResponse, SpoilageRecordResponse, ComplianceCertificateResponse
} from '../../../core/models/inspection.model';

@Component({
  selector: 'app-inspector-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inspector-dashboard.component.html'
})
export class InspectorDashboardComponent implements OnInit {
  private inspection = inject(InspectionService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  loading = false;
  inspections: InspectionResponse[] = [];
  spoilage: SpoilageRecordResponse[] = [];
  certs: ComplianceCertificateResponse[] = [];

  get totalSpoiledKg(): number { return this.spoilage.reduce((s, r) => s + (Number(r.quantityKg) || 0), 0); }
  get activeCerts(): number { return this.certs.filter(c => (c.status || '').toUpperCase() === 'ACTIVE').length; }

  ngOnInit(): void {
    this.loading = true;
    this.inspection.listInspections().subscribe({ next: (l) => this.inspections = l || [], error: () => {} });
    this.inspection.listSpoilage().subscribe({ next: (l) => this.spoilage = l || [], error: () => {} });
    this.inspection.listCertificates().subscribe({
      next: (l) => { this.certs = l || []; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
