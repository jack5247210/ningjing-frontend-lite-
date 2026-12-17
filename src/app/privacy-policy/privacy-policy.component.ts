import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BRAND_INFO } from '../constants/brand-info';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="legal-page">
      <div class="container">
        <header class="page-hero">
          <span class="page-hero-eyebrow">PRIVACY POLICY · PDPA ARTICLE 8</span>
          <h1 class="page-hero-title">隱私權政策與個人資料告知事項</h1>
          <p class="page-hero-desc">
            {{ brand.fullName }}（{{ brand.legalEntityName }}）高度重視您的個人隱私。本政策依中華民國《個人資料保護法》第 8 條第 1 項規定制定，向您清楚說明我們如何蒐集、處理、利用及保護您的個人資料。
          </p>
          <p class="legal-meta">版本編號：{{ brand.privacyVersion }}｜最後更新日期：2026 年 12 月</p>
        </header>

        <article class="legal-card prose">
          <h2>一、非公務機關名稱</h2>
          <p>
            <strong>{{ brand.legalEntityName }}</strong>（品牌名稱：{{ brand.fullName }}）<br />
            工作室地址：{{ brand.address }}<br />
            聯絡信箱：{{ brand.email }}｜官方 LINE：{{ brand.lineId }}
          </p>

          <h2>二、個人資料蒐集之特定目的</h2>
          <p>本網站依中華民國法務部《個人資料保護法之特定目的及個人資料之類別》，於下列必要範圍內蒐集您的個人資料：</p>
          <ul class="legal-list">
            <li><strong>040 行銷</strong>（僅於您主動勾選同意接收專屬通訊與活動資訊時適用）。</li>
            <li><strong>090 消費者、客戶管理與服務</strong>（會員註冊、身份驗證、芳療課程線上預約、預約確認與 LINE 提醒通知、客服聯繫）。</li>
            <li><strong>148 網路購物及其他電子商務服務</strong>（精油商品訂購、出貨聯繫、宅配寄送及售後退換貨服務）。</li>
            <li><strong>157 調查、統計與研究分析</strong>（內部服務品質優化與匿名化流量統計）。</li>
          </ul>

          <h2>三、蒐集之個人資料類別</h2>
          <ul class="legal-list">
            <li><strong>C001 辨識個人者</strong>：姓名／暱稱、電子郵件信箱、聯絡電話、收件地址、LINE 帳號識別碼（經一次性驗證碼主動綁定後取得）。</li>
            <li><strong>C011 個人描述</strong>：年齡（選填，僅供芳療師於服務時調整體驗步調參考）。</li>
            <li><strong>C093 財務交易</strong>：訂單金額、訂購品項、配送與付款方式、預約紀錄。</li>
            <li><strong>預約前自願填寫之身心與偏好備註</strong>：如力道偏好、香氣喜好，或您為保障體驗安全所主動勾選同意提供之孕期／敏弱肌／避開部位注意事項。此類備註僅供負責服務之芳療師本人於課前評估使用，絕不移作行銷或提供予無關第三人。</li>
          </ul>

          <h2>四、個人資料利用之期間、地區、對象及方式</h2>
          <ul class="legal-list">
            <li><strong>利用期間</strong>：自您加入會員或使用本服務之日起，至上述特定目的消失、您請求刪除帳號或依法令規定保存期限屆滿為止（商業會計與交易紀錄依稅法及商業會計法保存至少 5 年）。</li>
            <li><strong>利用地區</strong>：中華民國（台灣）境內及本網站所使用之雲端主機與第三方服務伺服器所在地。</li>
            <li><strong>利用對象</strong>：本工作室內部服務人員，以及為完成服務所必要之第三方合作服務提供者，包含 Google（OAuth 2.0 第三方登入驗證）、LINE Corporation（LINE Messaging API 預約提醒通知）、電子郵件寄送服務及國內物流宅配業者。</li>
            <li><strong>利用方式</strong>：以自動化機器或其他非自動化之合理安全方式（包含密碼雜湊加密、HTTPS 傳輸加密與權限控管）進行處理與利用。</li>
          </ul>

          <h2>五、您依《個人資料保護法》第 3 條得行使之權利與方式</h2>
          <p>就本工作室所保有之您的個人資料，您得隨時透過電子郵件（<strong>{{ brand.email }}</strong>）或官方 LINE（<strong>{{ brand.lineId }}</strong>）聯繫我們，行使以下法定權利：</p>
          <ul class="legal-list">
            <li>查詢或請求閱覽您的個人資料。</li>
            <li>請求製給個人資料複製本（本工作室得依個資法第 14 條酌收必要成本費用）。</li>
            <li>請求補充或更正您的個人資料。</li>
            <li>請求停止蒐集、處理或利用您的個人資料（包含隨時取消訂閱行銷通訊或解除 LINE 綁定）。</li>
            <li>請求刪除您的個人資料與會員帳號（法令另有保存義務者除外）。</li>
          </ul>
          <p>我們將於收到您的請求並完成必要身份核對後，於 15 個工作日內回覆處理結果。</p>

          <h2>六、不提供個人資料對您權益之影響</h2>
          <p>
            您可自由選擇是否提供相關個人資料。惟若您未提供會員註冊、課程預約或宅配訂單所需之必要欄位（如電子郵件、聯絡電話、收件地址），或未同意必要之隱私權條款，本工作室將可能無法為您完成帳號建立、預約確認、提醒通知或商品配送服務；選填項目（如年齡、行銷通訊同意）則不影響您使用核心服務之權益。
          </p>

          <h2>七、Cookie 與本地儲存技術之使用</h2>
          <p>
            本網站使用瀏覽器 LocalStorage 與必要之工作階段技術，以維持您的登入狀態、保存精油購物車商品與提升操作流暢度。您可隨時透過瀏覽器設定清除或停用本地儲存，惟停用後可能導致無法維持登入狀態或購物車內容。
          </p>

          <h2>八、政策修訂</h2>
          <p>
            本工作室保留隨時因應法令修正或服務調整而更新本隱私權政策之權利，修訂後之條款將公佈於本頁面並更新版本日期。若您對本政策有任何疑問，歡迎隨時與我們聯繫。
          </p>

          <div class="legal-footer-actions">
            <a routerLink="/terms" class="btn-outline">查看服務條款與退換貨政策</a>
            <a routerLink="/faq" class="btn-ghost">前往常見問題 FAQ</a>
          </div>
        </article>
      </div>
    </section>
  `,
  styles: [`
    .legal-page {
      padding-bottom: 96px;
      background: var(--color-base);
    }
    .legal-meta {
      margin-top: 14px;
      font-size: 0.8rem;
      color: var(--color-text-light);
      letter-spacing: 0.08em;
    }
    .legal-card {
      max-width: 820px;
      margin: 0 auto;
      padding: 56px 64px;
      background: rgba(255, 255, 255, 0.88);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-xs);
    }
    .legal-list {
      list-style: disc;
      padding-left: 1.5rem;
      margin: 0 0 1.6em;
      color: var(--color-text);
      li {
        margin-bottom: 0.7em;
        line-height: 1.95;
      }
    }
    .legal-footer-actions {
      display: flex;
      gap: 14px;
      flex-wrap: wrap;
      margin-top: 40px;
      padding-top: 28px;
      border-top: 1px solid var(--color-border);
    }
    @media (max-width: 768px) {
      .legal-card {
        padding: 32px 22px;
      }
    }
  `]
})
export class PrivacyPolicyComponent {
  readonly brand = BRAND_INFO;
}
