import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificationService } from '../../../core/services/notification.service';
import { ReportResponse, ReportScope } from '../../../core/models/notification.model';

@Component({
  selector: 'app-admin-reports',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reports.component.html'
})
export class AdminReportsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private notifService = inject(NotificationService);

  reports: ReportResponse[] = [];
  loading = false; saving = false; error = ''; success = '';
  showCreate = false;

  scopes: ReportScope[] = ['SPOILAGE', 'DELIVERY', 'WAREHOUSE'];

  createForm = this.fb.group({
    scope: ['SPOILAGE' as ReportScope, Validators.required],
    parametersJson: ['{}'],
    startDate: [''],
    endDate: ['']
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.notifService.listReports().subscribe({
      next: (l) => { this.reports = l || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load reports'; }
    });
  }

  openCreate(): void { this.showCreate = true; this.error = ''; this.success = ''; this.createForm.reset({ scope: 'SPOILAGE', parametersJson: '{}', startDate: '', endDate: '' }); }

  submitCreate(): void {
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.notifService.generateReport({
      scope: v.scope! as ReportScope,
      parametersJson: v.parametersJson || '{}',
      startDate: v.startDate || undefined,
      endDate: v.endDate || undefined
    }).subscribe({
      next: () => { this.saving = false; this.showCreate = false; this.success = 'Report generated'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Generate failed'; }
    });
  }

  cancel(): void { this.showCreate = false; this.error = ''; this.success = ''; }
}
