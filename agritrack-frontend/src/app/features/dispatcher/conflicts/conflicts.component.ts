import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransportService } from '../../../core/services/transport.service';
import { RouteConflictResponse } from '../../../core/models/transport.model';

@Component({
  selector: 'app-conflicts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './conflicts.component.html'
})
export class ConflictsComponent implements OnInit {
  private transport = inject(TransportService);

  loading = false;
  error = '';
  conflicts: RouteConflictResponse[] = [];

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true; this.error = '';
    this.transport.listConflicts().subscribe({
      next: (list) => { this.conflicts = list || []; this.loading = false; },
      error: (err) => { this.loading = false; this.error = err?.error?.message || 'Failed to load conflicts'; }
    });
  }
}
