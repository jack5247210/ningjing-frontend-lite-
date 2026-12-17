import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { DialogService } from '../../dialog.service';

export interface Appointment {
  appointmentId: number;
  userId: number;
  userName: string;
  appointmentTime: string;
  status: string;
  productName?: string;
  contactPhone?: string;
  isFirstVisit?: boolean;
  pressurePreference?: string;
  aromaPreference?: string;
  healthNotes?: string;
}

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.scss']
})
export class AppointmentComponent implements OnInit {
  appointments: Appointment[] = [];
  filteredAppointments: Appointment[] = [];
  loading = false;
  error = '';

  sortColumn = 'appointmentId';
  sortDirection: 'asc' | 'desc' = 'desc';

  statusFilter = '';
  selectedDate = '';

  private apiUrl = `${environment.apiBaseUrl}/api/appointments/admin`;

  constructor(private http: HttpClient, private dialogService: DialogService) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.loading = true;
    this.http.get<Appointment[]>(`${this.apiUrl}/all`).subscribe({
      next: (data) => {
        this.appointments = data;
        this.applyFilterAndSort();
        this.loading = false;
      },
      error: () => {
        this.error = '無法載入預約資料，請確認權限與後端服務';
        this.loading = false;
      }
    });
  }

  onDateChange(value: string): void {
    if (!value) {
      this.selectedDate = '';
    } else {
      this.selectedDate = this.selectedDate === value ? '' : value;
    }
    this.applyFilterAndSort();
  }

  clearDateFilter(): void {
    this.selectedDate = '';
    this.applyFilterAndSort();
  }

  applyFilterAndSort(): void {
    let data = [...this.appointments];

    if (this.statusFilter) {
      data = data.filter(a => a.status === this.statusFilter);
    }

    if (this.selectedDate) {
      data = data.filter(a => a.appointmentTime?.startsWith(this.selectedDate));
    }

    data.sort((a: any, b: any) => {
      const valA = a[this.sortColumn];
      const valB = b[this.sortColumn];
      if (typeof valA === 'string') {
        return this.sortDirection === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      return this.sortDirection === 'asc' ? valA - valB : valB - valA;
    });

    this.filteredAppointments = data;
  }

  onStatusChange(): void {
    this.applyFilterAndSort();
  }

  sort(column: string): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.applyFilterAndSort();
  }

  confirmAppointment(appointmentId: number): void {
    this.dialogService.confirm('確定要確認此預約嗎？系統將自動通知已綁定 LINE 的貴賓。').subscribe(ok => {
      if (!ok) return;
      this.http.put(`${this.apiUrl}/${appointmentId}/confirm`, {}).subscribe({
        next: () => {
          this.dialogService.alert('預約已確認');
          this.loadAppointments();
        },
        error: () => this.dialogService.alert('操作失敗，請稍後再試')
      });
    });
  }

  rejectAppointment(appointmentId: number): void {
    this.dialogService.confirm('確定要婉拒此預約嗎？').subscribe(ok => {
      if (!ok) return;
      this.http.put(`${this.apiUrl}/${appointmentId}/reject`, {}).subscribe({
        next: () => {
          this.dialogService.alert('已取消該筆預約申請');
          this.loadAppointments();
        },
        error: () => this.dialogService.alert('操作失敗，請稍後再試')
      });
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'confirmed': return 'status-confirmed';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'pending': return '待確認';
      case 'confirmed': return '已確認';
      case 'cancelled': return '已取消';
      default: return status;
    }
  }
}
