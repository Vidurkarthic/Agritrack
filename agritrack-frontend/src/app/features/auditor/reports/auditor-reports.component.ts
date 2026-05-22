import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../../core/services/notification.service';
import { ReportResponse } from '../../../core/models/notification.model';

@Component({
  selector: 'app-auditor-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auditor-reports.component.html'
})
export class AuditorReportsComponent implements OnInit {
  private notif = inject(NotificationService);

  reports: ReportResponse[] = [];
  loading = false; error = '';

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.notif.listReports().subscribe({
      next: (l) => { this.reports = l || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load reports'; }
    });
  }
}
