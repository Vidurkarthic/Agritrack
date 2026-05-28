import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FarmerService } from '../../../core/services/farmer.service';
import { ConsignmentService } from '../../../core/services/consignment.service';
import { AuthService } from '../../../core/services/auth.service';
import { FarmerResponse } from '../../../core/models/farmer.model';
import { ConsignmentResponse, ConsignmentStatus } from '../../../core/models/consignment.model';

@Component({
  selector: 'app-farmer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './farmer-dashboard.component.html',
  styleUrls: ['./farmer-dashboard.component.css']
})
export class FarmerDashboardComponent implements OnInit {
  private farmerService = inject(FarmerService);
  private consignmentService = inject(ConsignmentService);
  private auth = inject(AuthService);

  user = this.auth.currentUser();
  farmer: FarmerResponse | null = null;
  noProfile = false;

  loading = false;
  consignments: ConsignmentResponse[] = [];
  totalPayments = 0;

  get recent(): ConsignmentResponse[] {
    return [...this.consignments]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }

  count(status: ConsignmentStatus): number {
    return this.consignments.filter(c => c.status === status).length;
  }

  totalKg(): number {
    return this.consignments.reduce((s, c) => s + (Number(c.quantityKg) || 0), 0);
  }

  ngOnInit(): void {
    this.loading = true;
    this.farmerService.me().subscribe({
      next: (f) => {
        this.farmer = f;
        this.consignmentService.list().subscribe({
          next: (list) => {
            this.consignments = list.filter(c => c.farmerId === f.farmerId);
            this.farmerService.payments(f.farmerId).subscribe({
              next: (p) => { this.totalPayments = (p || []).reduce((s, x) => s + (Number(x.amountPaid) || 0), 0); this.loading = false; },
              error: () => { this.loading = false; }
            });
          },
          error: () => { this.loading = false; }
        });
      },
      error: (err) => {
        this.loading = false;
        if (err?.status === 404) {
          this.noProfile = true;
        }
      }
    });
  }

  statusBadge(s: ConsignmentStatus): string {
    switch (s) {
      case 'CREATED': return 'bg-secondary';
      case 'IN_TRANSIT': return 'bg-info text-dark';
      case 'AT_WAREHOUSE': return 'bg-primary';
      case 'INSPECTED': return 'bg-warning text-dark';
      case 'DELIVERED': return 'bg-success';
      case 'SPOILED': return 'bg-danger';
      case 'CLOSED': return 'bg-dark';
      default: return 'bg-secondary';
    }
  }
}
