import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NotificationService } from '../../../core/services/notification.service';
import { AuditPackageResponse } from '../../../core/models/notification.model';

@Component({
  selector: 'app-audit-packages',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './packages.component.html'
})
export class PackagesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private notif = inject(NotificationService);

  packages: AuditPackageResponse[] = [];
  loading = false; saving = false; error = ''; success = '';
  showCreate = false;

  createForm = this.fb.group({
    periodStart: ['', Validators.required],
    periodEnd: ['', Validators.required]
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.notif.listAuditPackages().subscribe({
      next: (l) => { this.packages = l || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load packages'; }
    });
  }

  openCreate(): void { this.showCreate = true; this.error = ''; this.success = ''; this.createForm.reset({ periodStart: '', periodEnd: '' }); }

  submitCreate(): void {
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    this.notif.generateAuditPackage({
      periodStart: this.createForm.value.periodStart!,
      periodEnd: this.createForm.value.periodEnd!
    }).subscribe({
      next: () => { this.saving = false; this.showCreate = false; this.success = 'Audit package generated'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Generate failed'; }
    });
  }

  cancel(): void { this.showCreate = false; this.error = ''; this.success = ''; }
}
