import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiBaseUrl}/api/auth`;
  readonly googleOAuthUrl = `${environment.apiBaseUrl}/oauth2/authorization/google`;

  constructor(private http: HttpClient) {}

  register(registerData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, registerData);
  }

  login(loginData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, loginData).pipe(
      tap((res: any) => {
        if (res?.code === 200 && res?.token) {
          this.persistSession(res);
        }
      })
    );
  }

  exchangeOAuthCode(code: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/oauth-exchange`, { code }).pipe(
      tap((res: any) => {
        if (res?.code === 200 && res?.token) {
          this.persistSession(res);
        }
      })
    );
  }

  getLineStatus(): Observable<{ bound?: boolean; lineUserId: string | null }> {
    return this.http.get<{ bound?: boolean; lineUserId: string | null }>(`${this.apiUrl}/line-status`);
  }

  createLineBindCode(): Observable<{ code: string; expiresInSeconds: number }> {
    return this.http.post<{ code: string; expiresInSeconds: number }>(`${this.apiUrl}/line-bind-code`, {});
  }

  unbindLine(): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/unbind-line`, {});
  }

  changePassword(oldPassword: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/change-password`, { oldPassword, newPassword });
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email });
  }

  resetPassword(token: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/reset-password`, { token, newPassword });
  }

  persistSession(res: any): void {
    if (res.token) localStorage.setItem('token', res.token);
    if (res.userId !== undefined) localStorage.setItem('userId', String(res.userId));
    if (res.name) localStorage.setItem('userName', res.name);
    if (res.admin !== undefined) localStorage.setItem('isAdmin', String(res.admin));
    if (res.email) localStorage.setItem('userEmail', res.email);
  }

  clearSession(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('userEmail');
  }
}
