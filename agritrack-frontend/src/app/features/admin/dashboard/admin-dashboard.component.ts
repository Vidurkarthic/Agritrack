import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { WarehouseService } from '../../../core/services/warehouse.service';
import { TransportService } from '../../../core/services/transport.service';
import { NotificationService } from '../../../core/services/notification.service';
import { UserResponse } from '../../../core/models/auth.model';
import { WarehouseResponse } from '../../../core/models/warehouse.model';
import { VehicleResponse } from '../../../core/models/transport.model';
import { KPIResponse } from '../../../core/models/notification.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.component.html'
})
export class AdminDashboardComponent implements OnInit {
  private auth = inject(AuthService);
  private wh = inject(WarehouseService);
  private tr = inject(TransportService);
  private notif = inject(NotificationService);

  user = this.auth.currentUser();
  users: UserResponse[] = [];
  warehouses: WarehouseResponse[] = [];
  vehicles: VehicleResponse[] = [];
  kpis: KPIResponse[] = [];
  loading = false;

  countByRole(role: string): number { return this.users.filter(u => u.role === role).length; }

  ngOnInit(): void {
    this.loading = true;
    this.auth.listUsers().subscribe({ next: (l) => this.users = l || [], error: () => {} });
    this.wh.list().subscribe({ next: (l) => this.warehouses = l || [], error: () => {} });
    this.tr.listVehicles().subscribe({ next: (l) => this.vehicles = l || [], error: () => {} });
    this.notif.listKPIs().subscribe({ next: (l) => { this.kpis = l || []; this.loading = false; }, error: () => { this.loading = false; } });
  }
}
