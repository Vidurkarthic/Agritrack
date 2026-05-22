import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificationService } from '../../../core/services/notification.service';
import { KPIResponse } from '../../../core/models/notification.model';

@Component({
  selector: 'app-admin-kpis',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './kpis.component.html'
})
export class AdminKpisComponent implements OnInit {
  private fb = inject(FormBuilder);
  private notif = inject(NotificationService);

  kpis: KPIResponse[] = [];
  loading = false; saving = false; error = ''; success = '';
  showCreate = false;

  createForm = this.fb.group({
    name: ['', Validators.required],
    definition: ['', Validators.required],
    target: [0, Validators.required],
    currentValue: [0, Validators.required],
    reportingPeriod: ['MONTHLY', Validators.required]
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.notif.listKPIs().subscribe({
      next: (l) => { this.kpis = l || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load KPIs'; }
    });
  }

  openCreate(): void { this.showCreate = true; this.error = ''; this.success = ''; this.createForm.reset({ name: '', definition: '', target: 0, currentValue: 0, reportingPeriod: 'MONTHLY' }); }

  submitCreate(): void {
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.notif.createKPI({
      name: v.name!, definition: v.definition!,
      target: Number(v.target), currentValue: Number(v.currentValue),
      reportingPeriod: v.reportingPeriod!
    }).subscribe({
      next: () => { this.saving = false; this.showCreate = false; this.success = 'KPI created'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  cancel(): void { this.showCreate = false; this.error = ''; this.success = ''; }

  progress(k: KPIResponse): number {
    if (!k.target || k.target === 0) return 0;
    return Math.min(100, Math.round((k.currentValue / k.target) * 100));
  }
}
