import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BRAND_INFO } from '../constants/brand-info';

interface FaqItem {
  q: string;
  a: string;
  open?: boolean;
}

interface FaqCategory {
  title: string;
  subtitle: string;
  items: FaqItem[];
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="faq-page">
      <div class="container">
        <header class="page-hero">
          <span class="page-hero-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
          <h1 class="page-hero-title">常見問題與到訪須知</h1>
          <p class="page-hero-desc">
            第一次走進寧境嗎？我們為您整理了預約方式、體驗前準備、精油選購與交通指引，讓您在抵達前就能安心放鬆。
          </p>
        </header>

        <div class="faq-wrapper">
          <section class="faq-category" *ngFor="let cat of categories">
            <div class="cat-header">
              <h2>{{ cat.title }}</h2>
              <p>{{ cat.subtitle }}</p>
            </div>

            <div class="accordion-list">
              <div class="accordion-item" *ngFor="let item of cat.items" [class.open]="item.open">
                <button type="button" class="accordion-trigger" (click)="item.open = !item.open" [attr.aria-expanded]="!!item.open">
                  <span>{{ item.q }}</span>
                  <svg class="chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
                <div class="accordion-body" *ngIf="item.open">
                  <p>{{ item.a }}</p>
                </div>
              </div>
            </div>
          </section>

          <div class="faq-cta">
            <h3>還有其他想詢問的細節嗎？</h3>
            <p>歡迎加入寧境官方 LINE（{{ brand.lineId }}）與 Joyce 聊聊，或直接查看近期可預約時段。</p>
            <div class="faq-cta-actions">
              <a routerLink="/reservation" class="btn-primary">查看可預約時段</a>
              <a [href]="brand.lineUrl" target="_blank" rel="noopener noreferrer" class="btn-outline">加入官方 LINE 詢問</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .faq-page {
      padding-bottom: 112px;
      background: var(--color-base);
    }
    .faq-wrapper {
      max-width: 860px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 48px;
    }
    .cat-header {
      margin-bottom: 18px;
      h2 {
        font-size: 1.35rem;
        font-weight: 400;
        color: var(--color-primary);
        margin-bottom: 4px;
      }
      p {
        font-size: 0.86rem;
        color: var(--color-text-light);
      }
    }
    .accordion-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .accordion-item {
      background: rgba(255, 255, 255, 0.86);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      transition: border-color var(--transition), background var(--transition);
      &.open {
        background: var(--color-white);
        border-color: var(--color-border-strong);
      }
    }
    .accordion-trigger {
      width: 100%;
      padding: 20px 24px;
      background: none;
      border: none;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      text-align: left;
      cursor: pointer;
      font-size: 0.98rem;
      color: var(--color-primary);
      letter-spacing: 0.04em;
      font-weight: 400;
    }
    .chevron {
      flex-shrink: 0;
      color: var(--color-secondary);
      transition: transform 0.25s ease;
    }
    .accordion-item.open .chevron {
      transform: rotate(180deg);
    }
    .accordion-body {
      padding: 0 24px 22px;
      p {
        color: var(--color-text);
        font-size: 0.92rem;
        line-height: 1.95;
        border-top: 1px solid var(--color-border);
        padding-top: 16px;
      }
    }
    .faq-cta {
      margin-top: 16px;
      padding: 44px 36px;
      text-align: center;
      border-radius: var(--radius-lg);
      background: linear-gradient(160deg, rgba(125, 142, 104, 0.09) 0%, rgba(180, 140, 108, 0.1) 100%);
      border: 1px solid var(--color-border);
      h3 {
        font-size: 1.35rem;
        margin-bottom: 10px;
      }
      p {
        color: var(--color-text-light);
        font-size: 0.92rem;
        margin-bottom: 26px;
      }
    }
    .faq-cta-actions {
      display: flex;
      justify-content: center;
      gap: 14px;
      flex-wrap: wrap;
    }
    @media (max-width: 640px) {
      .accordion-trigger {
        padding: 16px 18px;
        font-size: 0.93rem;
      }
      .accordion-body {
        padding: 0 18px 18px;
      }
    }
  `]
})
export class FaqComponent {
  readonly brand = BRAND_INFO;

  categories: FaqCategory[] = [
    {
      title: '一、預約方式與改期規範',
      subtitle: '了解寧境的預約節奏與專屬保留原則',
      items: [
        {
          q: '為什麼寧境每天只接待兩位貴賓？需要提前多久預約？',
          a: '為了確保芳療師 Joyce 維持最純粹的體力、專注力與空間靜謐品質，每日專注服務兩位貴賓並採完全預約制。線上開放預約明日（含）起未來 21 天內的時段，週四為固定公休日。',
          open: true
        },
        {
          q: '送出線上預約後就代表預約成功了嗎？',
          a: '送出預約申請後狀態為「待確認」，Joyce 確認檔期後會將狀態更新為「預約成功」。建議您於會員中心完成官方 LINE 安全綁定，系統將於確認當下與體驗前一日自動傳送貼心提醒。'
        },
        {
          q: '臨時有事需要更改時間或取消怎麼辦？',
          a: `請至少於預約時間 ${BRAND_INFO.cancellationNoticeHours} 小時前，於會員中心取消或透過官方 LINE（${BRAND_INFO.lineId}）告知。由於每日僅保留兩席專屬時段，若於 24 小時內臨時取消或無故爽約，將影響其他貴賓權益，敬請見諒。`
        },
        {
          q: '現場支援哪些付款方式？需要提前付訂金嗎？',
          a: '芳療課程於現場體驗完成後付款即可（目前無須線上預刷），詳細支付方式（如現金、轉帳或行動支付）可於預約確認時或透過官方 LINE 與工作室確認。'
        }
      ]
    },
    {
      title: '二、體驗前中後貼心準備',
      subtitle: '初次體驗也能從容自在',
      items: [
        {
          q: '需要提前多久抵達工作室？現場會需要準備衣物嗎？',
          a: '建議於預約時間前 5 至 10 分鐘抵達即可，留一點緩衝時間喝杯溫熱花草茶、沉澱心情並進行現場選香。工作室備有乾淨浴巾、紙褲與更衣休憩空間，您只需穿著輕便舒適的衣物前來即可。'
        },
        {
          q: '生理期或懷孕期間可以預約芳療按摩嗎？',
          a: '生理期間若無明顯不適，可依當日狀態調整避開腹部與特定精油，以溫和舒壓手技進行；若為孕期貴賓（建議懷孕滿 12 週且產檢狀況穩定），Joyce 具備加拿大 EAMT 孕婦按摩相關培訓背景，請務必於預約表單備註懷孕週數，我們將為您選擇合適的孕期安全精油與側臥姿勢。如有特殊孕期狀況請先徵詢產檢醫師同意。'
        },
        {
          q: '體驗前後飲食或生活上有哪些注意事項？',
          a: '建議於餐後至少 1 小時再進行身體按摩，避免空腹或過飽。課程結束後請多補充溫開水、讓身體保持溫暖並放慢步調，延續植物香氣帶來的舒緩感受。'
        },
        {
          q: '芳療課程屬於醫療或物理治療嗎？',
          a: '不是。寧境所有芳療按摩、植物調油與聲波靜心體驗均屬於日常身心舒壓與生活保養，非屬醫療行為，亦不具任何醫療診斷或治療效能。若有外傷、發燒、急性不適或慢性病疑慮，請優先尋求正規醫療協助。'
        }
      ]
    },
    {
      title: '三、精油商城訂購與退換貨',
      subtitle: '把寧境的植物香氣帶回日常生活',
      items: [
        {
          q: '精油商城的運費與滿額優惠怎麼計算？',
          a: `選擇宅配寄送時，單筆未滿 NT$ ${BRAND_INFO.shipping.freeThreshold} 酌收運費 NT$ ${BRAND_INFO.shipping.baseFee}；單筆滿 NT$ ${BRAND_INFO.shipping.freeThreshold} 即享免運費並贈送「${BRAND_INFO.shipping.giftName}」乙份；單筆滿 NT$ ${BRAND_INFO.shipping.discountThreshold} 再享現折 NT$ ${BRAND_INFO.shipping.discountAmount}。選擇來店取貨則不限金額皆免運費。`
        },
        {
          q: '購買回家的純精油可以直接塗抹在皮膚上嗎？',
          a: '純植物精油濃度極高，除特殊專業指引外，建議用於擴香儀、擴香石，或以冷壓植物基底油稀釋至 1%～3% 後再進行身體保養。請避免接觸眼周與黏膜，並置於陰涼避光處、遠離孩童與寵物。'
        },
        {
          q: '精油商品是否享有七日猶豫期與退換貨服務？',
          a: '依台灣《消費者保護法》，宅配商品享有到貨翌日起算 7 日猶豫期（非試用期），退貨須保持全新未拆封與完整包裝。因精油與滾珠瓶屬接觸肌膚之個人消耗品，拆封後恕不接受退換貨；若收到時發現破損或寄錯品項，請於 48 小時內拍照聯繫我們，將免費為您補寄新品。'
        }
      ]
    },
    {
      title: '四、空間位置與交通停車',
      subtitle: '隱身於南高雄的靜謐角落',
      items: [
        {
          q: '工作室在哪裡？搭乘大眾運輸或開車方便嗎？',
          a: `工作室位於「${BRAND_INFO.address}」，鄰近高雄捷運中央公園站與文化中心，周邊亦有多處路邊停車格與收費停車場，步行皆相當便利。營業時間為 ${BRAND_INFO.businessHours}。`
        }
      ]
    }
  ];
}
