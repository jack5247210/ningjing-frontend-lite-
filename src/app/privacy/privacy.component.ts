import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConsentService } from '../services/consent.service';

@Component({
  selector: 'app-privacy',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="legal-page container">
      <div class="legal-header">
        <span class="legal-eyebrow">PRIVACY POLICY &amp; PDPA NOTICE</span>
        <h1 class="legal-title">隱私權政策暨個人資料保護法第 8 條告知事項</h1>
        <p class="legal-meta">最後更新日期：2026 年 4 月（版本：2026-04-v1）</p>
      </div>

      <article class="legal-card prose">
        <p>
          歡迎您使用「<strong>寧境｜愛與療癒心空間</strong>」（以下稱「本工作室」）所提供之網站預約、會員服務與芳香產品訂購服務。為保障您的個人資料與隱私權益，本工作室依據中華民國《個人資料保護法》（以下稱「個資法」）第 8 條規定，向您明確告知下列事項：
        </p>

        <h2>一、非公務機關名稱</h2>
        <p>寧境｜愛與療癒心空間（地址：高雄市新興區五福一街 2 號 2 樓；聯絡信箱：hello&#64;ningjing.com.tw）。</p>

        <h2>二、蒐集之目的</h2>
        <ul>
          <li><strong>040 行銷</strong>：僅於您另行主動勾選同意接收專屬通訊時，寄送品牌活動與芳療專欄資訊。</li>
          <li><strong>063 非公務機關依法定義務所進行個人資料之蒐集處理及利用</strong>：帳務留存、消費爭議處理與法定保存義務。</li>
          <li><strong>090 消費者、客戶管理與服務</strong>：會員帳號驗證、芳療預約排程、預約前 LINE／Email 提醒通知與售後客服聯繫。</li>
          <li><strong>148 網路購物及其他電子商務服務</strong>：精油產品訂單處理、宅配寄送與來店取貨核對。</li>
        </ul>

        <h2>三、蒐集之個人資料類別</h2>
        <ul>
          <li><strong>C001 辨識個人者</strong>：姓名／暱稱、電子郵件信箱、聯絡電話、宅配收件地址、LINE 帳號識別碼（僅於您主動綁定時蒐集）。</li>
          <li><strong>C011 個人描述</strong>：年齡（用於會員基本資料與芳療服務合適度參考）。</li>
          <li><strong>C036 生活格調與交易紀錄</strong>：療程預約紀錄、精油偏好、商品訂購明細與文章留言紀錄。</li>
        </ul>

        <h2>四、個人資料利用之期間、地區、對象及方式</h2>
        <ul>
          <li><strong>利用期間</strong>：自您註冊成為會員或成立交易之日起，至您請求停止利用／刪除帳號，或本工作室停止提供服務之日止；但依法令規定（如商業會計法、稅法）須保存交易憑證者，依其法定保存年限。</li>
          <li><strong>利用地區</strong>：中華民國境內（台灣地區）及本工作室雲端託管與郵件／LINE 推播服務伺服器所在地。</li>
          <li><strong>利用對象</strong>：本工作室內部授權人員，以及為完成配送、郵件通知或訊息推播所必要之受託合作廠商（如宅配物流業者、LINE 平台、郵件伺服器服務商），均受保密與個資保護義務約束。</li>
          <li><strong>利用方式</strong>：以自動化機器或其他非自動化方式，於上述特定目的必要範圍內進行處理與利用。收件人姓名、電話與宅配地址於資料庫採加密儲存。</li>
        </ul>

        <h2>五、當事人依個資法第 3 條得行使之權利及方式</h2>
        <p>您就本工作室所保有之個人資料，得隨時透過電子郵件（<a href="mailto:hello&#64;ningjing.com.tw">hello&#64;ningjing.com.tw</a>）或官方 LINE（&#64;544djezl）聯繫我們，經身分核對後行使以下權利：</p>
        <ul>
          <li>查詢或請求閱覽。</li>
          <li>請求製給複製本（依法得酌收必要成本費用）。</li>
          <li>請求補充或更正。</li>
          <li>請求停止蒐集、處理或利用（包含隨時取消訂閱行銷通訊）。</li>
          <li>請求刪除個人資料（依法令須留存之交易紀錄除外）。</li>
        </ul>

        <h2>六、不提供個人資料對權益之影響</h2>
        <p>您可自由選擇是否提供個人資料。若您拒絕提供標示為必要之資料（例如註冊信箱、密碼、宅配收件資訊），本工作室可能無法完成會員註冊、療程預約提醒或商品寄送服務；若您未勾選行銷通訊同意，完全不影響您使用預約與購物功能。</p>

        <h2>七、Cookie 與第三方服務管理</h2>
        <p>
          本網站使用必要之瀏覽器儲存空間維持您的登入狀態與購物車內容；第三方嵌入服務（例如「空間導覽」頁之 Google 互動式地圖）僅於您明確同意後才會載入。您可隨時重新設定偏好：
        </p>
        <div class="consent-reset-box">
          <span>目前第三方服務設定：<strong>{{ consentService.hasThirdPartyConsent ? '已同意載入' : (consentService.status === 'declined' ? '僅使用必要功能' : '尚未設定') }}</strong></span>
          <button type="button" class="btn-outline reset-btn" (click)="consentService.reset()">重設 Cookie 偏好</button>
        </div>

        <h2>八、非醫療行為聲明</h2>
        <p>
          本工作室提供之芳療舒壓療程、居家芳香建議與植物精油產品，均屬日常身心舒緩與保養範疇，<strong>非屬醫療行為</strong>，不具備診斷、治療或預防任何疾病之效能。若有身體不適或病症疑慮，請務必優先諮詢合格醫師。
        </p>

        <div class="legal-footer-links">
          <a routerLink="/terms" class="btn-ghost">查看《服務條款與退換貨規範》</a>
          <a routerLink="/" class="btn-ghost">返回首頁</a>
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
    .consent-reset-box {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      padding: 16px 20px;
      background: var(--color-base);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      margin: 16px 0 24px;
      font-size: 0.9rem;
    }
    .reset-btn {
      padding: 8px 20px;
      font-size: 0.82rem;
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
export class PrivacyComponent {
  constructor(public consentService: ConsentService) {}
}
