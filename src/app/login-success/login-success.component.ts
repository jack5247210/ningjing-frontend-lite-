import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { OilService } from '../oil.service';

@Component({
  selector: 'app-login-success',
  standalone: true,
  template: `
    <div style="min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px;">
      <div class="spinner"></div>
      <p style="color: var(--color-text-light); letter-spacing: 0.08em;">正在為您完成安全登入驗證...</p>
    </div>
  `
})
export class LoginSuccessComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private oilService: OilService
  ) {}

  ngOnInit(): void {
    const code = this.route.snapshot.queryParamMap.get('code');
    if (code) {
      this.authService.exchangeOAuthCode(code).subscribe({
        next: (res) => {
          this.oilService.refreshCart();
          const returnUrl = sessionStorage.getItem('oauth_return_url');
          sessionStorage.removeItem('oauth_return_url');
          if (returnUrl && returnUrl.startsWith('/')) {
            this.router.navigateByUrl(returnUrl);
          } else if (res?.admin) {
            this.router.navigateByUrl('/admin');
          } else {
            this.router.navigateByUrl('/member');
          }
        },
        error: () => {
          this.router.navigateByUrl('/login');
        }
      });
      return;
    }

    this.router.navigateByUrl('/login');
  }
}
