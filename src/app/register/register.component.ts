import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';
import { DialogService } from '../dialog.service';
import { BRAND_INFO } from '../constants/brand-info';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  name = '';
  age: number | null = null;
  email = '';
  password = '';
  privacyAccepted = false;
  marketingOptIn = false;
  loading = false;
  returnUrl = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    this.returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '';
  }

  register(): void {
    if (!this.name.trim() || !this.email.trim() || !this.password) {
      this.dialogService.alert('請填寫稱呼、電子郵件與密碼');
      return;
    }

    if (this.password.length < 8) {
      this.dialogService.alert('密碼長度至少需 8 個字元');
      return;
    }

    if (!this.privacyAccepted) {
      this.dialogService.alert('請先閱讀並勾選同意《隱私權政策》與《服務條款》');
      return;
    }

    const normalizedEmail = this.email.trim().toLowerCase();
    const registerData = {
      email: normalizedEmail,
      name: this.name.trim(),
      password: this.password,
      age: this.age ? Number(this.age) : 0,
      privacyAccepted: this.privacyAccepted,
      marketingOptIn: this.marketingOptIn,
      privacyVersion: BRAND_INFO.privacyVersion
    };

    this.loading = true;
    this.authService.register(registerData).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.code === 200) {
          this.dialogService.alert('註冊成功！請使用剛建立的帳號登入');
          this.router.navigate(['/login'], {
            queryParams: this.returnUrl ? { returnUrl: this.returnUrl } : {}
          });
        } else {
          this.dialogService.alert('註冊失敗：' + response.message);
        }
      },
      error: (err) => {
        this.loading = false;
        this.dialogService.alert(err?.error?.message || '系統錯誤，請稍後再試');
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login'], {
      queryParams: this.returnUrl ? { returnUrl: this.returnUrl } : {}
    });
  }
}
