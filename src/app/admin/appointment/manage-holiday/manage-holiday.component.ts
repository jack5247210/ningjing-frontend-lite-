import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { DialogService } from '../../../dialog.service';

@Component({
  selector: 'app-manage-holiday',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-holiday.component.html',
  styleUrls: ['./manage-holiday.component.scss']
})
export class ManageHolidayComponent implements OnInit {
  holidays: any[] = [];
  showAddForm = false;
  newDate = '';
  newReason = '';
  message = '';
  success = false;

  private apiBase = environment.apiBaseUrl;
  private apiUrl = `${this.apiBase}/api/holidays/admin`;

  reasonOptions: string[] = [
    '內部進修',
    '店休',
    '國定假日',
    '年度盤點',
    '其他'
  ];

  constructor(private http: HttpClient, private dialogService: DialogService) {}

  ngOnInit(): void {
    this.loadHolidays();
  }

  loadHolidays(): void {
    this.http.get<any[]>(`${this.apiBase}/api/holidays`).subscribe({
      next: (data) => this.holidays = data,
      error: () => {}
    });
  }

  addHoliday(): void {
    if (!this.newDate) {
      this.message = '請選擇日期';
      this.success = false;
      return;
    }
    this.http.post<any>(this.apiUrl, {
      holidayDate: this.newDate,
      description: this.newReason
    }).subscribe({
      next: (res) => {
        let extra = '';
        if (res?.cancelledCount > 0) {
          extra = `，已自動取消該日 ${res.cancelledCount} 筆預約並發送異動通知`;
        }
        this.showAddForm = false;
        this.newDate = '';
        this.newReason = '';
        this.message = '公休日新增成功' + extra;
        this.success = true;
        this.loadHolidays();
      },
      error: (err) => {
        this.message = err.error?.message || '新增失敗';
        this.success = false;
      }
    });
  }

  deleteHoliday(id: number): void {
    this.dialogService.confirm('確定刪除此公休日嗎？').subscribe(ok => {
      if (!ok) return;
      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => {
          this.message = '公休日已刪除';
          this.success = true;
          this.loadHolidays();
        },
        error: (err) => {
          this.message = err.error?.message || '刪除失敗';
          this.success = false;
        }
      });
    });
  }
}
