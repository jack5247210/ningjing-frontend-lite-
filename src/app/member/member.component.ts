import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AppointmentService, AppointmentRes } from '../appointment.service';
import { AuthService } from '../auth.service';
import { OilService } from '../oil.service';
import { MemberSidebarComponent } from '../member-sidebar/member-sidebar.component';
import { DialogService } from '../dialog.service';
import { BRAND_INFO } from '../constants/brand-info';

@Component({
  selector: 'app-member',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MemberSidebarComponent],
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.scss']
})
export class MemberComponent implements OnInit {
  readonly brand = BRAND_INFO;
  userId = 0;
  userName = '';
  userEmail = '';

  oldPassword = '';
  newPassword = '';
  confirmPassword = '';
  changingPassword = false;
  passwordError = '';
  passwordSuccess = '';

  appointments: AppointmentRes[] = [];
  loadingAppointments = false;

  lineBound = false;
  lineBindCode = '';
  generatingCode = false;

  constructor(
    private appointmentService: AppointmentService,
    private authService: AuthService,
    private oilService: OilService,
    private router: Router,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    const userIdStr = localStorage.getItem('userId');
    if (!userIdStr || !localStorage.getItem('token')) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: '/member' } });
      return;
    }
    this.userId = parseInt(userIdStr, 10);
    this.userName = localStorage.getItem('userName') || '會員';
    this.userEmail = localStorage.getItem('userEmail') || '未設定';

    this.loadAppointments();
    this.checkLineBinding();
  }

  loadAppointments(): void {
    this.loadingAppointments = true;
    this.appointmentService.getMyAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
        this.loadingAppointments = false;
      },
      error: () => {
        this.loadingAppointments = false;
      }
    });
  }

  cancelAppointment(appointmentId: number): void {
    this.dialogService.confirm('確定要取消此預約嗎？（提醒：距離體驗時間 24 小時內如需異動，建議同時以 LINE 告知）').subscribe(result => {
      if (result) {
        this.appointmentService.cancel(appointmentId).subscribe({
          next: () => {
            this.dialogService.alert('已取消預約');
            this.loadAppointments();
          },
          error: (err) => {
            this.dialogService.alert(err?.error?.message || '取消預約失敗，請稍後再試');
          }
        });
      }
    });
  }

  checkLineBinding(): void {
    this.authService.getLineStatus().subscribe({
      next: (res) => {
        this.lineBound = Boolean(res.bound || res.lineUserId);
        if (this.lineBound) {
          this.lineBindCode = '';
        }
      },
      error: () => {}
    });
  }

  generateLineBindCode(): void {
    this.generatingCode = true;
    this.authService.createLineBindCode().subscribe({
      next: (res) => {
        this.lineBindCode = res.code;
        this.generatingCode = false;
      },
      error: () => {
        this.generatingCode = false;
        this.dialogService.alert('無法產生綁定碼，請稍後再試');
      }
    });
  }

  unbindLine(): void {
    this.dialogService.confirm('確定取消 LINE 預約提醒嗎？').subscribe(result => {
      if (result) {
        this.authService.unbindLine().subscribe({
          next: () => {
            this.lineBound = false;
            this.lineBindCode = '';
            this.dialogService.alert('已取消 LINE 綁定');
          },
          error: () => {
            this.dialogService.alert('操作失敗，請稍後再試');
          }
        });
      }
    });
  }

  changePassword(): void {
    this.passwordError = '';
    this.passwordSuccess = '';
    if (!this.oldPassword || !this.newPassword || !this.confirmPassword) {
      this.dialogService.alert('請填寫所有密碼欄位');
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.dialogService.alert('新密碼與確認密碼不一致');
      return;
    }
    if (this.newPassword.length < 8) {
      this.dialogService.alert('新密碼長度至少需 8 個字元');
      return;
    }
    this.changingPassword = true;
    this.authService.changePassword(this.oldPassword, this.newPassword).subscribe({
      next: (res: any) => {
        this.changingPassword = false;
        if (res.code === 200) {
          this.dialogService.alert('密碼修改成功');
          this.oldPassword = '';
          this.newPassword = '';
          this.confirmPassword = '';
        } else {
          this.dialogService.alert(res.message || '修改失敗');
        }
      },
      error: (err) => {
        this.changingPassword = false;
        this.dialogService.alert(err.error?.message || '系統錯誤，請稍後再試');
      }
    });
  }

  logout(): void {
    this.oilService.clearCart();
    this.authService.clearSession();
    this.oilService.refreshCart();
    this.router.navigateByUrl('/login');
  }
}
