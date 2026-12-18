import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConsentService } from '../services/consent.service';

@Component({
  selector: 'app-cookie-banner',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="cookie-banner" *ngIf="consentService.status === 'unset'" role="dialog" aria-label="Cookie 與第三方服務同意通知">
      <div class="cookie-inner">
        <div class="cookie-text">
          <strong>隱私與第三方服務偏好</strong>
          <p>
            本網站僅在您同意後載入第三方嵌入服務（如 Google 地圖與未來可能啟用之網站分析工具）。必要之登入與購物車功能不受影響。詳情請參閱
            <a routerLink="/privacy">《隱私權政策》</a>。
          </p>
        </div>
        <div class="cookie-actions">
          <button type="button" class="btn-ghost cookie-btn" (click)="consentService.declineThirdParty()">僅使用必要功能</button>
          <button type="button" class="btn-primary cookie-btn" (click)="consentService.acceptThirdParty()">同意載入</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cookie-banner {
      position: fixed;
      left: 16px;
      right: 16px;
      bottom: 16px;
      z-index: 1200;
      display: flex;
      justify-content: center;
      pointer-events: none;
    }
    .cookie-inner {
      pointer-events: auto;
      max-width: 960px;
      width: 100%;
      background: rgba(255, 255, 255, 0.97);
      border: 1px solid var(--color-border-strong);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-deep);
      padding: 20px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      backdrop-filter: blur(16px);
    }
    .cookie-text strong {
      display: block;
      color: var(--color-primary);
      font-family: var(--font-serif);
      font-size: 1rem;
      margin-bottom: 4px;
    }
    .cookie-text p {
      font-size: 0.85rem;
      color: var(--color-text);
      line-height: 1.6;
      margin: 0;
    }
    .cookie-text a {
      color: var(--color-primary);
      text-decoration: underline;
    }
    .cookie-actions {
      display: flex;
      gap: 10px;
      flex-shrink: 0;
    }
    .cookie-btn {
      padding: 10px 20px;
      font-size: 0.84rem;
      white-space: nowrap;
    }
    @media (max-width: 768px) {
      .cookie-inner {
        flex-direction: column;
        align-items: stretch;
        padding: 18px;
      }
      .cookie-actions {
        justify-content: flex-end;
      }
    }
  `]
})
export class CookieBannerComponent {
  constructor(public consentService: ConsentService) {}
}
