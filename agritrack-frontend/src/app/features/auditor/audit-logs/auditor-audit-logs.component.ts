import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { AuditLogResponse } from '../../../core/models/auth.model';

@Component({
  selector: 'app-auditor-audit-logs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auditor-audit-logs.component.html'
})
export class AuditorAuditLogsComponent implements OnInit {
  private auth = inject(AuthService);

  logs: AuditLogResponse[] = [];
  loading = false; error = '';

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true; this.error = '';
    this.auth.auditLogs().subscribe({
      next: (l) => { this.logs = l || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load audit logs'; }
    });
  }
}
