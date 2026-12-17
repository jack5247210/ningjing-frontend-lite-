import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BRAND_INFO } from '../constants/brand-info';

@Component({
  selector: 'app-terms',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="legal-page">
      <div class="container">
        <header class="page-hero">
          <span class="page-hero-eyebrow">TERMS OF SERVICE & POLICIES</span>
          <h1 class="page-hero-title">服務條款、預約與退換貨政策</h1>
          <p class="page-hero-desc">
            感謝您選擇 {{ brand.fullName }}。為確保每位貴賓皆享有安心、透明且高品質的芳療體驗與購物權益，請於預約或下單前詳閱以下條款。
          </p>
        </header>

        <article class="legal-card prose">
          <h2>一、非醫療行為聲明（重要告知）</h2>
          <p>
            {{ brand.fullName }} 所提供之芳香調理、身體舒壓按摩、聲波靜心體驗及植物精油商品，皆屬於<strong>日常身心放鬆、舒緩保養與芳香生活美學範疇，非屬醫療行為，亦不具任何醫療效能</strong>。
          </p>
          <p>
            本網站內之專欄文章、選香引導建議及商品介紹僅供日常保養參考，不可取代醫師診斷或正規醫療處置。若您有急性傷口、發燒、嚴重心血管狀況、近期手術或持續性身體不適，請務必優先諮詢專業醫師意見，並於預約時主動告知芳療師。
          </p>

          <h2>二、芳療預約、改期與取消規範</h2>
          <ul class="legal-list">
            <li><strong>每日限額預約制</strong>：為維持芳療師 {{ brand.therapistName }} 的最佳專注狀態，每日僅接待 <strong>{{ brand.dailyCapacity }} 位貴賓</strong>，採完全預約制，恕不接受未預約臨時來訪。</li>
            <li><strong>預約確認流程</strong>：送出線上預約後狀態為「待確認」，經芳療師確認時段後將轉為「預約成功」，並透過您已綁定的官方 LINE 發送確認通知。</li>
            <li><strong>改期與取消政策</strong>：如需取消或更改時段，請至少於預約時間 <strong>{{ brand.cancellationNoticeHours }} 小時前</strong>透過會員中心操作取消或聯繫官方 LINE（{{ brand.lineId }}）。若於 24 小時內臨時取消或無故爽約累計達兩次，本工作室保留暫停線上預約資格之權利。</li>
            <li><strong>準時抵達建議</strong>：建議於預約時間前 5 至 10 分鐘抵達，留給自己喝杯花草茶與現場選香的從容時刻；若因故遲到超過 15 分鐘，為不影響下一位貴賓權益，將視當日行程縮短相應體驗時間。</li>
            <li><strong>臨時公休異動</strong>：如遇不可抗力或工作室臨時公休，我們將主動以 LINE 與電子郵件通知並協助優先改期。</li>
          </ul>

          <h2>三、精油商城訂購、運費與優惠規則</h2>
          <ul class="legal-list">
            <li><strong>配送方式</strong>：提供台灣本島／離島宅配寄送，以及工作室現場取貨（{{ brand.shortAddress }}，{{ brand.businessHours }}）。</li>
            <li><strong>運費與滿額禮遇</strong>：宅配單筆未滿新台幣 {{ brand.shipping.freeThreshold }} 元酌收運費新台幣 {{ brand.shipping.baseFee }} 元；<strong>單筆滿新台幣 {{ brand.shipping.freeThreshold }} 元享免運費並贈送「{{ brand.shipping.giftName }}」乙份</strong>；<strong>單筆滿新台幣 {{ brand.shipping.discountThreshold }} 元再享現折新台幣 {{ brand.shipping.discountAmount }} 元</strong>（實際結帳金額以系統核計為準）。</li>
            <li><strong>精油安全使用提醒</strong>：純植物精油濃度高，除特定專業指引外請勿直接未稀釋大面積塗抹於肌膚或口服，並請置於陰涼處、遠離幼童與寵物。孕期、哺乳期或特殊體質者使用前請先諮詢芳療師或醫師。</li>
          </ul>

          <h2>四、退換貨政策（依台灣《消費者保護法》）</h2>
          <ul class="legal-list">
            <li><strong>七日猶豫期（鑑賞期）</strong>：依《消費者保護法》第 19 條規定，網路宅配訂購之商品享有到貨翌日起算 7 日內之猶豫期。請注意「猶豫期非試用期」，退回商品須保持全新未拆封、包裝完整及附帶贈品齊全。</li>
            <li><strong>不適用退換貨情形</strong>：精油、純露、滾珠瓶等屬「已拆封之個人衛生與接觸肌膚消耗品」，依《通訊交易解除權合理例外情事適用準則》，經拆封或使用後恕無法受理退換貨（商品本身破損或品項寄錯除外）。</li>
            <li><strong>瑕疵換貨</strong>：若您收到商品時發現外瓶破損、滲漏或寄錯品項，請於收貨後 48 小時內拍照並聯繫官方 LINE（{{ brand.lineId }}）或來信 {{ brand.email }}，我們將免費為您補寄新品。</li>
          </ul>

          <h2>五、營業人資訊與客服管道</h2>
          <p>
            營業人名稱：{{ brand.legalEntityName }}<br />
            營業地址：{{ brand.address }}<br />
            營業時間：{{ brand.businessHours }}<br />
            客服信箱：{{ brand.email }}｜官方 LINE：{{ brand.lineId }}
          </p>

          <div class="legal-footer-actions">
            <a routerLink="/privacy-policy" class="btn-outline">閱讀隱私權政策</a>
            <a routerLink="/reservation" class="btn-primary">前往線上預約</a>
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
export class TermsComponent {
  readonly brand = BRAND_INFO;
}
