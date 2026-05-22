import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { InspectionService } from '../../../core/services/inspection.service';
import { AuditLogResponse } from '../../../core/models/auth.model';
import { AuditPackageResponse, ReportResponse } from '../../../core/models/notification.model';
import { ComplianceCertificateResponse } from '../../../core/models/inspection.model';

@Component({
  selector: 'app-auditor-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './auditor-dashboard.component.html'
})
export class AuditorDashboardComponent implements OnInit {
  private auth = inject(AuthService);
  private notif = inject(NotificationService);
  private inspection = inject(InspectionService);

  user = this.auth.currentUser();
  logs: AuditLogResponse[] = [];
  packages: AuditPackageResponse[] = [];
  reports: ReportResponse[] = [];
  certs: ComplianceCertificateResponse[] = [];
  loading = false;

  ngOnInit(): void {
    this.loading = true;
    this.auth.auditLogs().subscribe({ next: (l) => this.logs = l || [], error: () => {} });
    this.notif.listAuditPackages().subscribe({ next: (l) => this.packages = l || [], error: () => {} });
    this.notif.listReports().subscribe({ next: (l) => this.reports = l || [], error: () => {} });
    this.inspection.listCertificates().subscribe({
      next: (l) => { this.certs = l || []; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
