import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';
import { DialogService } from '../dialog.service';
import { OilService } from '../oil.service';

@Component({
  selector: 'app-log-in',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './log-in.component.html',
  styleUrls: ['./log-in.component.scss']
})
export class LogInComponent implements OnInit {
  email = '';
  password = '';
  loading = false;
  returnUrl = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService,
    private oilService: OilService,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    this.returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '';
  }

  get googleOAuthUrl(): string {
    return this.authService.googleOAuthUrl;
  }

  startGoogleLogin(): void {
    if (this.returnUrl && this.returnUrl.startsWith('/')) {
      sessionStorage.setItem('oauth_return_url', this.returnUrl);
    } else {
      sessionStorage.removeItem('oauth_return_url');
    }
  }

  goToRegister(): void {
    this.router.navigate(['/register'], {
      queryParams: this.returnUrl ? { returnUrl: this.returnUrl } : {}
    });
  }

  login(): void {
    const normalizedEmail = this.email.trim().toLowerCase();
    if (!normalizedEmail || !this.password) {
      this.dialogService.alert('請輸入電子郵件與密碼');
      return;
    }

    this.loading = true;
    this.authService.login({ email: normalizedEmail, password: this.password }).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.code === 200) {
          this.oilService.refreshCart();
          this.dialogService.alert('登入成功，歡迎回到寧境', '提示');

          if (this.returnUrl && this.returnUrl.startsWith('/')) {
            this.router.navigateByUrl(this.returnUrl);
          } else if (response.admin) {
            this.router.navigateByUrl('/admin');
          } else {
            this.router.navigateByUrl('/member');
          }
        } else {
          this.dialogService.alert(response.message || '帳號或密碼不正確');
        }
      },
      error: (err) => {
        this.loading = false;
        this.dialogService.alert(err?.error?.message || '系統錯誤，請稍後再試');
      }
    });
  }
}
