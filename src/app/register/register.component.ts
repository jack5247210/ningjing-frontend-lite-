import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';
import { DialogService } from '../dialog.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  name: string = '';
  age: number = 25;
  email: string = '';
  password: string = '';
  privacyConsent: boolean = false;
  marketingConsent: boolean = false;
  private readonly consentVersion = '2026-04-v1';

  constructor(
    private router: Router,
    private authService: AuthService,
    private dialogService: DialogService
  ) {}

  register() {
    if (!this.name.trim() || !this.email.trim() || !this.password) {
      this.dialogService.alert('請填寫完整資料');
      return;
    }

    if (this.password.length < 8 || !/[A-Za-z]/.test(this.password) || !/\d/.test(this.password)) {
      this.dialogService.alert('密碼長度至少需 8 碼，並包含英文字母與數字');
      return;
    }

    if (!this.privacyConsent) {
      this.dialogService.alert('請先勾選同意《隱私權政策（個資法第 8 條告知事項）》與《服務條款》');
      return;
    }

    const normalizedEmail = this.email.trim().toLowerCase();

    const registerData = {
      email: normalizedEmail,
      name: this.name.trim(),
      password: this.password,
      age: this.age,
      privacyConsent: this.privacyConsent,
      marketingConsent: this.marketingConsent,
      consentVersion: this.consentVersion
    };

    this.authService.register(registerData).subscribe({
      next: (response) => {
        if (response.code === 200) {
          this.dialogService.alert('註冊成功！');
          this.router.navigateByUrl('/login');
        } else {
          this.dialogService.alert('註冊失敗：' + response.message);
        }
      },
      error: (err) => {
        this.dialogService.alert(err.error?.message || '系統錯誤，請稍後再試');
      }
    });
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }
}
