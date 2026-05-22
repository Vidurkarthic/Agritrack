import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InspectionService } from '../../../core/services/inspection.service';
import { AuthService } from '../../../core/services/auth.service';
import { InspectionResponse } from '../../../core/models/inspection.model';

@Component({
  selector: 'app-inspections',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './inspections.component.html'
})
export class InspectionsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private inspection = inject(InspectionService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  inspections: InspectionResponse[] = [];
  loading = false; saving = false; error = ''; success = '';
  showCreate = false;

  createForm = this.fb.group({
    consignmentId: [0, [Validators.required, Validators.min(1)]],
    conditionRating: ['GOOD', Validators.required],
    findings: ['', Validators.required]
  });

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.inspection.listInspections().subscribe({
      next: (list) => { this.inspections = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load inspections'; }
    });
  }

  openCreate(): void {
    this.showCreate = true; this.error = ''; this.success = '';
    this.createForm.reset({ consignmentId: 0, conditionRating: 'GOOD', findings: '' });
  }

  submitCreate(): void {
    if (!this.user) return;
    if (this.createForm.invalid) { this.createForm.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.createForm.value;
    this.inspection.createInspection({
      consignmentId: Number(v.consignmentId),
      inspectorId: this.user.userId,
      conditionRating: v.conditionRating!,
      findings: v.findings!
    }).subscribe({
      next: () => { this.saving = false; this.showCreate = false; this.success = 'Inspection recorded'; this.load(); },
      error: (err) => { this.saving = false; this.error = err?.error?.message || 'Create failed'; }
    });
  }

  cancel(): void { this.showCreate = false; this.error = ''; this.success = ''; }

  ratingBadge(r: string): string {
    switch ((r || '').toUpperCase()) {
      case 'EXCELLENT': return 'bg-success';
      case 'GOOD': return 'bg-info text-dark';
      case 'FAIR': return 'bg-warning text-dark';
      case 'POOR': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
