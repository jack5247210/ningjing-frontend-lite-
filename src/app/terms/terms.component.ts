import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="legal-page container">
      <div class="legal-header">
        <span class="legal-eyebrow">TERMS OF SERVICE &amp; POLICIES</span>
        <h1 class="legal-title">服務條款、預約取消與退換貨規範</h1>
        <p class="legal-meta">最後更新日期：2026 年 4 月（版本：2026-04-v1）</p>
      </div>

      <article class="legal-card prose">
        <h2>一、服務性質與非醫療聲明</h2>
        <p>
          「寧境｜愛與療癒心空間」（以下稱「本工作室」）採個人完全預約制，提供芳香舒壓按摩、身心放鬆課程與精選植物精油零售服務。所有療程與文案內容均屬<strong>一般身心舒壓與居家保養參考，非屬醫療診斷、治療或處方行為</strong>。若您正值懷孕初期、剛接受手術、有開放性傷口、皮膚發炎、心血管或慢性疾病等情形，請於預約前主動告知並先行諮詢合格醫師。
        </p>

        <h2>二、預約、改期與取消政策</h2>
        <ul>
          <li><strong>營業時間</strong>：週一至週六 09:00 – 20:30（週四固定公休，國定假日及特休依預約日曆公告為準）。</li>
          <li><strong>每日名額</strong>：為維持單人獨立空間與最佳服務專注度，每日限量接待 2 位預約。</li>
          <li><strong>預約確認</strong>：線上送出預約後狀態為「待確認」，經芳療師確認後即完成預約（已綁定 LINE 者將同步收到確認與前一日提醒）。</li>
          <li><strong>24 小時前免費取消／改期</strong>：如需取消或變更時間，請於<strong>預約時段前 24 小時以前</strong>透過會員中心線上取消或聯繫官方 LINE（&#64;544djezl）。</li>
          <li><strong>24 小時內臨時異動</strong>：距離預約時間不足 24 小時者，系統將關閉自助取消功能，請立即透過官方 LINE 與芳療師聯繫。無故爽約（No-show）或屢次臨時取消者，本工作室保留調整後續預約資格之權利。</li>
          <li><strong>遲到說明</strong>：為不影響下一位貴賓權益，若遲到超過 15 分鐘，將依剩餘時間調整療程長度或改期安排。</li>
        </ul>

        <h2>三、精油商城訂購、付款與配送</h2>
        <ul>
          <li><strong>付款方式</strong>：目前提供「貨到付款」與「來店取貨付款」，尚未開通線上刷卡金流。</li>
          <li><strong>取貨與宅配</strong>：來店取貨地點為高雄市新興區五福一街 2 號 2 樓（請於營業時間內提前聯繫取貨）；宅配訂單將於確認庫存後 2–5 個工作天內出貨。</li>
        </ul>

        <h2>四、消費者保護法七日猶豫期與退換貨說明</h2>
        <ul>
          <li>依中華民國《消費者保護法》第 19 條規定，宅配訂購商品享有商品到貨次日起 <strong>7 日猶豫期</strong>（非試用期）。</li>
          <li>退貨商品須保持<strong>全新未開封、封膜與原廠包裝完整</strong>（含贈品）。</li>
          <li><strong>例外不適用七日鑑賞期之情形</strong>：依《通訊交易解除權合理例外情事適用準則》，植物精油、純露與滾珠瓶等屬<strong>已拆封之個人衛生用品或易變質／揮發消耗品</strong>，一經拆封即無法受理退換貨；但商品本身有破損、漏液或寄錯品項者，請於到貨 3 日內拍照聯繫客服，我們將無條件為您更換新品。</li>
        </ul>

        <h2>五、智慧財產權與帳號使用規範</h2>
        <p>本網站之品牌文字、攝影圖片、專欄文章與視覺設計均受著作權法保護，未經授權不得重製或商業使用。會員應妥善保管帳號密碼，不得將帳號轉讓或供他人冒用。</p>

        <div class="legal-footer-links">
          <a routerLink="/privacy" class="btn-ghost">查看《隱私權政策（個資法第 8 條）》</a>
          <a routerLink="/reservation" class="btn-primary">前往線上預約</a>
        </div>
      </article>
    </section>
  `,
  styles: [`
    .legal-page {
      padding: 64px 24px 96px;
      max-width: 900px;
    }
    .legal-header {
      text-align: center;
      margin-bottom: 40px;
    }
    .legal-eyebrow {
      display: block;
      font-size: 0.72rem;
      letter-spacing: 0.24em;
      color: var(--color-gold);
      margin-bottom: 12px;
    }
    .legal-title {
      font-size: clamp(1.6rem, 3.2vw, 2.2rem);
      color: var(--color-primary);
      margin-bottom: 12px;
    }
    .legal-meta {
      font-size: 0.85rem;
      color: var(--color-text-light);
    }
    .legal-card {
      background: var(--color-white);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 48px 44px;
      box-shadow: var(--shadow-card);
      max-width: 100%;
    }
    .legal-card ul {
      list-style: disc;
      padding-left: 22px;
      margin-bottom: 1.5em;
    }
    .legal-card li {
      margin-bottom: 0.7em;
      line-height: 1.9;
    }
    .legal-footer-links {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-top: 36px;
      padding-top: 24px;
      border-top: 1px solid var(--color-border);
    }
    @media (max-width: 768px) {
      .legal-card {
        padding: 28px 20px;
      }
    }
  `]
})
export class TermsComponent {}
