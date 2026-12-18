import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface FaqItem {
  q: string;
  a: string;
}

interface FaqCategory {
  title: string;
  items: FaqItem[];
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="faq-page container">
      <div class="faq-header">
        <span class="faq-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
        <h1 class="faq-title">常見問題</h1>
        <p class="faq-subtitle">關於芳療服務界線、體質禁忌、隱私空間與預約取消規範的完整說明</p>
      </div>

      <div class="faq-sections">
        <div *ngFor="let cat of categories; let ci = index" class="faq-category">
          <h2 class="category-title">{{ cat.title }}</h2>
          <div class="faq-list">
            <div *ngFor="let item of cat.items; let qi = index" class="faq-item card" [class.open]="isOpen(ci, qi)">
              <button type="button" class="faq-question" (click)="toggle(ci, qi)" [attr.aria-expanded]="isOpen(ci, qi)">
                <span>{{ item.q }}</span>
                <span class="faq-chevron">{{ isOpen(ci, qi) ? '−' : '+' }}</span>
              </button>
              <div class="faq-answer" *ngIf="isOpen(ci, qi)">
                <p>{{ item.a }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="faq-cta card">
        <h3>還有其他疑問嗎？</h3>
        <p>歡迎透過官方 LINE（&#64;544djezl）或信箱 hello&#64;ningjing.com.tw 與芳療師聯繫，我們很樂意為您說明。</p>
        <div class="cta-actions">
          <a routerLink="/reservation" class="btn-primary">前往線上預約</a>
          <a routerLink="/privacy" class="btn-ghost">隱私權政策</a>
          <a routerLink="/terms" class="btn-ghost">服務與退換貨條款</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .faq-page {
      padding: 64px 24px 96px;
      max-width: 920px;
    }
    .faq-header {
      text-align: center;
      margin-bottom: 48px;
    }
    .faq-eyebrow {
      display: block;
      font-size: 0.72rem;
      letter-spacing: 0.24em;
      color: var(--color-gold);
      margin-bottom: 12px;
    }
    .faq-title {
      font-size: clamp(1.8rem, 3.5vw, 2.5rem);
      color: var(--color-primary);
      margin-bottom: 12px;
    }
    .faq-subtitle {
      font-size: 0.94rem;
      color: var(--color-text-light);
    }
    .faq-category {
      margin-bottom: 40px;
    }
    .category-title {
      font-family: var(--font-serif);
      font-size: 1.25rem;
      color: var(--color-primary);
      margin-bottom: 16px;
      padding-left: 12px;
      border-left: 3px solid var(--color-gold);
    }
    .faq-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .faq-item {
      border-radius: var(--radius-md);
      transition: box-shadow var(--transition-fast);
    }
    .faq-item:hover {
      transform: none;
    }
    .faq-question {
      width: 100%;
      background: transparent;
      border: none;
      padding: 20px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      text-align: left;
      font-size: 0.98rem;
      font-weight: 500;
      color: var(--color-primary);
      cursor: pointer;
    }
    .faq-chevron {
      font-size: 1.3rem;
      color: var(--color-secondary);
      flex-shrink: 0;
    }
    .faq-answer {
      padding: 0 24px 22px;
      border-top: 1px solid var(--color-border);
    }
    .faq-answer p {
      margin: 16px 0 0;
      font-size: 0.92rem;
      line-height: 1.9;
      color: var(--color-text);
    }
    .faq-cta {
      margin-top: 48px;
      padding: 36px 28px;
      text-align: center;
    }
    .faq-cta h3 {
      margin-bottom: 10px;
    }
    .faq-cta p {
      font-size: 0.9rem;
      color: var(--color-text-light);
      margin-bottom: 24px;
    }
    .cta-actions {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
    }
  `]
})
export class FaqComponent {
  openKey = '0-0';

  categories: FaqCategory[] = [
    {
      title: '一、芳療與醫療的區別',
      items: [
        {
          q: '芳香療法可以替代看醫生或治療疾病嗎？',
          a: '不行。寧境芳療提供的所有課程與植物精油產品皆屬於「身心舒壓與日常芳香保養」範疇，非屬醫療行為，不具備診斷、治療、緩解病症或預防疾病之效能。若您有持續性疼痛、麻木、急性發炎或其他疾病疑慮，請務必優先諮詢合格醫師。'
        },
        {
          q: '現場選香或客製調油是如何進行的？',
          a: '療程開始前，芳療師 Joyce 會與您進行簡短的身心狀態與生活作息交流，並依照您的氣味偏好與體質注意事項，現場挑選合適的植物精油與冷壓基底油稀釋調配，讓每次體驗都貼近您當下的放鬆需求。'
        }
      ]
    },
    {
      title: '二、禁忌與注意事項',
      items: [
        {
          q: '懷孕或生理期間可以預約芳療按摩嗎？',
          a: '若您正值懷孕期間（特別是懷孕未滿 12 週之孕早期），請務必事先告知並先向產檢醫師確認；Joyce 具備加拿大 EAMT 孕婦按摩與產後護理認證，將於安全週數內避開禁忌精油並以溫和手法調整。生理期間一般可進行輕柔放鬆課程，惟若經血量較大或身體不適建議避開腹部按摩或改期。'
        },
        {
          q: '哪些身體狀況不適合進行芳療按摩？',
          a: '若您目前有發燒、急性感染、開放性傷口、嚴重皮膚發炎、剛接受手術未滿恢復期、未受控制的高血壓／心血管疾病或對特定植物成分過敏，建議待身體穩定或經醫師評估後再行預約，並請務必於預約表單的「身體狀況與禁忌備註」欄位詳實填寫。'
        },
        {
          q: '購買的純精油居家使用有哪些安全注意事項？',
          a: '純精油濃度高，請勿未稀釋直接大面積塗抹於肌膚，建議依 1%–3% 比例以植物油稀釋後使用或用於空間擴香；柑橘類精油塗抹後 12 小時內請避免陽光直射；孕婦、嬰幼兒與蠶豆症患者使用前請先洽詢專業芳療師。'
        }
      ]
    },
    {
      title: '三、空間隱私與個人資料保護',
      items: [
        {
          q: '工作室是獨立空間嗎？隱私性如何保障？',
          a: '是的。寧境為採完全預約制的個人工作室，每日限量接待 2 位貴賓，同一時段僅為您一人服務，不會與其他陌生客人共用空間；現場亦提供獨立更衣空間與每次更換清潔消毒的毛巾備品。'
        },
        {
          q: '我的預約紀錄、聯絡電話與宅配地址會如何被保護？',
          a: '我們嚴格遵守台灣《個人資料保護法》，僅於預約聯繫與訂單配送必要範圍內蒐集資料，宅配收件人姓名、電話與地址於資料庫中均採加密儲存。您隨時可透過 hello@ningjing.com.tw 行使查詢、更正、停止利用或刪除個資之權利。'
        }
      ]
    },
    {
      title: '四、預約、24 小時取消與購物政策',
      items: [
        {
          q: '營業時間與可預約時段為何？',
          a: '營業時間為週一至週六 09:00 – 20:30（週四固定公休，其餘特休依預約日曆公告為準），每日提供 09:00、14:00、16:00、18:30 等時段，開放未來 21 天內線上預約。'
        },
        {
          q: '如果臨時有事，最晚什麼時候可以取消或改期？',
          a: '請於「預約時段前 24 小時以前」登入會員中心免費取消或聯繫官方 LINE 改期。距離預約不足 24 小時將無法線上自助取消，請立即透過官方 LINE（@544djezl）聯繫芳療師協助處理。'
        },
        {
          q: '精油商城支援哪些付款與退換貨方式？',
          a: '目前提供「貨到付款」與「來店取貨付款」。依台灣《消費者保護法》第 19 條，宅配商品享到貨 7 日猶豫期（須全新未開封完整包裝）；惟植物精油與滾珠瓶屬消耗性個人衛生用品，一經拆封恕不退換（若運送破損或寄錯請於 3 日內拍照聯繫客服免費補換）。'
        }
      ]
    }
  ];

  toggle(ci: number, qi: number): void {
    const key = `${ci}-${qi}`;
    this.openKey = this.openKey === key ? '' : key;
  }

  isOpen(ci: number, qi: number): boolean {
    return this.openKey === `${ci}-${qi}`;
  }
}
