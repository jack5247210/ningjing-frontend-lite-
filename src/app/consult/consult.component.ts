import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConsultService, ProductRes } from '../consult.service';
import { ImageUrlPipe } from '../pipes/image-url.pipe';

interface AromaGuide {
  id: string;
  label: string;
  subtitle: string;
  keyword: string;
  dailyRituals: string[];
  aromaSuggestions: string;
  recommendedExperience: string;
}

@Component({
  selector: 'app-consult',
  standalone: true,
  imports: [CommonModule, RouterLink, ImageUrlPipe],
  templateUrl: './consult.component.html',
  styleUrls: ['./consult.component.scss']
})
export class ConsultComponent {
  guides: AromaGuide[] = [
    {
      id: 'shoulder',
      label: '肩頸緊繃・長時間伏案',
      subtitle: '想卸下累積已久的上半身壓力',
      keyword: '深層',
      dailyRituals: [
        '每小時停下來做 3 次緩慢的肩頸畫圓與擴胸伸展，配合深吐氣讓肩膀自然下沉。',
        '沐浴後以溫熱毛巾輕敷後頸 5 至 10 分鐘，感受溫熱帶來的鬆弛感。',
        '調整螢幕高度與眼平齊，減少無意識聳肩與前傾。'
      ],
      aromaSuggestions: '迷迭香、真正薰衣草或雪松的草本木質氣息，能在下班後為空間營造安定與沉靜的轉換儀式。',
      recommendedExperience: '德式韻律與瑞典式深層舒壓課程，以不疾不徐的長推揉按釋放累積的緊繃感。'
    },
    {
      id: 'screen',
      label: '用眼過度・思緒疲憊',
      subtitle: '長時間面對螢幕、想讓腦袋暫時關機',
      keyword: '放鬆',
      dailyRituals: [
        '每 30 分鐘閉眼休息 1 分鐘，或將視線望向窗外遠方綠意，讓眼神柔和下來。',
        '以微溫濕毛巾輕覆眼周與額頭，搭配緩慢腹式呼吸 5 次。',
        '工作結束後暫時放下手機，聽一段柔和的頌缽或自然白噪音。'
      ],
      aromaSuggestions: '羅馬洋甘菊與苦橙葉的清甜花葉香氣，溫柔柔和，適合在傍晚擴香陪你慢慢收心。',
      recommendedExperience: '頭部舒緩按摩搭配柔和香氛嗅吸，讓緊繃的思緒回歸清明寧靜。'
    },
    {
      id: 'sitting',
      label: '久坐乏力・腰背沉重',
      subtitle: '辦公室久坐一整天、渴望伸展舒展',
      keyword: '舒壓',
      dailyRituals: [
        '睡前在瑜珈墊上溫和進行 6 至 8 次貓牛式伸展，感受背部與骨盆的延展。',
        '坐姿時偶爾起身走動倒杯溫水，並溫柔伸展髖部與大腿後側。',
        '維持雙腳平踏地面、避免長時間翹腳，減少單側身體負擔。'
      ],
      aromaSuggestions: '馬鬱蘭、甜橙與岩蘭草交織的溫暖大地調，能為疲倦的夜晚帶來踏實包覆感。',
      recommendedExperience: '全身精油芳療按摩，依當日狀態客製調油，溫柔展開背脊與下半身線條。'
    },
    {
      id: 'sleep',
      label: '睡前難靜心・淺眠步調',
      subtitle: '渴望建立溫柔的夜間休眠儀式',
      keyword: '頌缽',
      dailyRituals: [
        '睡前 1 小時調暗室內燈光、泡個溫熱澡，讓身體自然進入休息節奏。',
        '練習「吸氣 4 秒、吐氣 6 秒」的慢呼吸，把注意力從待辦清單帶回呼吸起伏。',
        '在床邊擴香 15 分鐘，以固定香氣成為專屬的晚安訊號。'
      ],
      aromaSuggestions: '真正薰衣草、岩蘭草與佛手柑的柔靜香調，營造如森林夜色般安穩的睡前氛圍。',
      recommendedExperience: '芳香靜心搭配頌缽銅鑼聲波共振，在空靈餘韻中讓身心徹底放鬆。'
    },
    {
      id: 'mood',
      label: '情緒緊繃・需要喘息空間',
      subtitle: '生活節奏太快，想給自己一段留白',
      keyword: '靜心',
      dailyRituals: [
        '每天保留 10 分鐘不滑手機的獨處時刻，泡一杯溫熱花草茶慢慢品飲。',
        '手掌滴 1 滴稀釋後的複方按摩油搓熱，置於鼻前深吸三口氣，覺察當下感受。',
        '透過書寫三件今天的小感謝，溫柔安放思緒。'
      ],
      aromaSuggestions: '佛手柑、甜橙或乳香的明亮木質柑橘調，為心情打開一扇透氣的窗。',
      recommendedExperience: '現場直覺選香／盲抽調油結合身心靜心芳療，讓香氣陪你與內在溫柔對話。'
    },
    {
      id: 'legs',
      label: '久站行走・雙腿倦怠',
      subtitle: '下班後雙腿特別沉重，想找回輕盈感',
      keyword: '芳療',
      dailyRituals: [
        '晚上洗完澡後將雙腿靠牆抬高 10 至 15 分鐘，同時輕輕轉動腳踝。',
        '搭配稀釋後的植物身體油，由腳踝往小腿方向輕柔向上推撫。',
        '日常多喝溫開水並留意飲食清淡，讓身體維持清爽輕盈。'
      ],
      aromaSuggestions: '絲柏、葡萄柚與杜松漿果的清冽森林氣息，帶來清爽振奮的嗅覺體驗。',
      recommendedExperience: '溫柔循流手技搭配客製植物油保養，呵護疲憊雙腿、重拾輕盈步調。'
    },
    {
      id: 'warmth',
      label: '怕冷手涼・渴望暖意包覆',
      subtitle: '冷氣房或換季時特別容易感到寒涼',
      keyword: '能量',
      dailyRituals: [
        '晚上以約 40°C 溫水泡腳 15 分鐘，泡後立刻擦乾並穿上保暖棉襪。',
        '早晨喝一杯溫開水或溫熱薑茶，從日常細節照顧自己的暖度。',
        '在冷氣房準備一條輕薄披肩，保護頸部與腹部不受涼。'
      ],
      aromaSuggestions: '甜橙、生薑或黑胡椒的暖辛木質香調（務必充分稀釋於基底油中），為空間增添如冬陽般的暖意。',
      recommendedExperience: '溫潤手技搭配暖香植物油全身芳療，從嗅覺到觸覺都感受安心包覆。'
    }
  ];

  selectedGuide: AromaGuide | null = null;
  recommendedProduct: ProductRes | null = null;
  loadingRecommendation = false;

  constructor(private consultService: ConsultService) {}

  selectGuide(guide: AromaGuide): void {
    this.selectedGuide = guide;
    this.recommendedProduct = null;
    this.loadingRecommendation = true;

    this.consultService.recommend({ tags: guide.keyword }).subscribe({
      next: (product) => {
        this.recommendedProduct = product;
        this.loadingRecommendation = false;
      },
      error: () => {
        this.loadingRecommendation = false;
      }
    });
  }
}
