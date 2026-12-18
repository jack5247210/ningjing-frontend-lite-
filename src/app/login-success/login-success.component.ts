import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-login-success',
  standalone: true,
  template: '<p style="text-align:center;padding:80px 0;">登入驗證中，請稍候...</p>',
})
export class LoginSuccessComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const code = params['code'];
      if (code) {
        this.http.post<any>(`${environment.apiBaseUrl}/api/auth/oauth2/exchange`, { code }).subscribe({
          next: (res) => {
            if (res.token) {
              localStorage.setItem('token', res.token);
              if (res.userId !== undefined) localStorage.setItem('userId', String(res.userId));
              if (res.userName) localStorage.setItem('userName', res.userName);
              if (res.isAdmin !== undefined) localStorage.setItem('isAdmin', String(res.isAdmin));
              if (res.email) localStorage.setItem('userEmail', res.email);
              window.location.href = '/member';
            } else {
              this.router.navigateByUrl('/login');
            }
          },
          error: () => {
            this.router.navigateByUrl('/login');
          }
        });
      } else {
        this.router.navigateByUrl('/login');
      }
    });
  }
}
