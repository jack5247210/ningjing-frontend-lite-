import { Component, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Tip {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-consult',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './consult.component.html',
  styleUrls: ['./consult.component.scss']
})
export class ConsultComponent implements OnDestroy {
  tips: Tip[] = [
    {
      question: '肩頸緊繃疲勞',
      answer: '長時間維持同一姿勢工作或低頭使用手機，容易讓肩頸周圍感到僵硬與疲憊。\n\n✨ **日常舒緩小建議**：\n1. 每小時起身做一次「肩胛骨後收下沉」伸展，每次停留 10 秒。\n2. 以溫熱毛巾輕敷後頸與肩膀交接處 10–15 分鐘，陪伴緊繃感慢慢釋放。\n3. 搭配緩慢的深呼吸，讓聳起的雙肩自然垂落。\n\n🌿 若想為自己安排一場深度的放鬆時光，推薦體驗「深層舒壓按摩」或「溫熱能量療程」，以穩定緩慢的手技溫柔釋放累積的疲憊。'
    },
    {
      question: '長時間用眼疲憊',
      answer: '整天面對電腦與手機螢幕，容易讓眼周與眉心感到乾澀、緊繃。\n\n🧘 **當下可以這樣放鬆**：\n• 閉上雙眼休息 1 分鐘，或將視線望向 6 公尺外的遠方 20 秒。\n• 用微溫濕毛巾輕敷眼周，感受溫熱帶來的舒緩感。\n\n🌿 日常居家可搭配 **羅馬洋甘菊** 或 **真正薰衣草** 的柔和香氣營造靜謐氛圍；來訪工作室時也可選擇頭部與肩頸舒壓課程，讓緊繃思緒暫時放空。'
    },
    {
      question: '久坐腰背疲倦',
      answer: '長時間久坐辦公，容易讓下背與臀部周圍感到僵硬沉重。\n\n🔄 **日常伸展小練習**：\n• 睡前可溫和進行 6–8 次「貓牛式」伸展，活動背部線條。\n• 坐姿時可偶爾起身走動、輕柔伸展大腿後側與臀部。\n\n🌱 若希望獲得更完整的放鬆陪伴，推薦預約「瑞典式舒緩按摩」或「全身芳香韻律課程」，透過溫潤植物油與柔和撫觸讓背部回歸輕鬆自在。'
    },
    {
      question: '睡前不易靜心放鬆',
      answer: '忙碌了一整天，思緒常常在夜晚仍難以慢下來，需要一段專屬的過渡儀式。\n\n🌙 **今晚的放鬆儀式建議**：\n1. 睡前 90 分鐘享受溫水沐浴，讓身體感受溫暖包覆。\n2. 在擴香儀中滴入 2 滴 **岩蘭草** + 2 滴 **甜橙**，營造大地般的安穩香氣。\n3. 放下手機螢幕，改聽輕柔自然音或頌缽聲響。\n\n🔊 歡迎來工作室體驗「西藏頌缽音頻放鬆」，在沉靜空靈的聲響中陪伴自己放慢呼吸與步調。'
    },
    {
      question: '思緒緊繃與壓力感',
      answer: '當生活節奏過快、思緒停不下來時，先給自己幾分鐘的空白空間。\n\n🌬️ **一起做個簡單的呼吸練習**：用鼻子慢慢吸氣 4 秒，輕輕停頓 4 秒，再從嘴巴緩緩吐氣 6–8 秒，重複 3 次。\n\n🌸 日常擴香可選用 **佛手柑** 或 **苦橙葉** 的清新柑橘木質調，為空間帶來平靜愉悅的氣息；也歡迎預約「頌缽銅鑼聲音放鬆」或「身心平衡芳香按摩」，找回內在從容。'
    },
    {
      question: '久站雙腿沉重感',
      answer: '久站或長時間奔波後，雙腿與小腿肚容易感到緊繃與沉重。\n\n💧 **居家輕盈小秘訣**：\n• 睡前可適度抬腿 15 分鐘，並輕輕轉動腳踝舒展。\n• 日常飲食保持清淡均衡，多補充溫開水。\n\n🌿 來訪寧境時，芳療師會以輕柔有節奏的腿部芳香舒壓手技，搭配清新草本植物油，陪伴雙腿找回輕盈自在的感受。'
    },
    {
      question: '長時間使用滑鼠手腕疲勞',
      answer: '長時間打字或操作滑鼠，容易讓前臂與手腕感到緊繃痠累。\n\n✋ **工作空檔伸展**：手臂輕輕向前伸直、掌心朝上，另一手溫柔將手指往身體方向輕拉，感受前臂內側微微伸展，停留 20–30 秒即可放鬆。\n\n🌿 日常居家可將 **薄荷** 與溫和植物基底油稀釋後輕柔塗抹前臂，享受清涼舒爽的芳香觸感。*若持續有麻木、刺痛或不適感，建議優先諮詢合格醫師評估。*'
    },
    {
      question: '忙碌後腹部悶緊感',
      answer: '生活步調緊湊或餐後久坐時，腹部偶爾會感到悶悶緊緊的不太舒展。\n\n🔄 **溫和日常照護**：餐後可輕鬆散步 10–15 分鐘，或泡一杯溫熱的 **薄荷花草茶**／**生薑茶** 暖暖身心；居家也能以掌心溫度順時針輕撫腹部。\n\n👐 工作室亦提供溫柔的腹部芳香舒緩課程，搭配 **甜茴香** 或 **豆蔻** 溫暖辛香調，陪伴身體回到舒適節奏。'
    },
    {
      question: '換季或冷氣房手腳冰涼',
      answer: '季節轉換或長時間待在冷氣房裡，容易覺得指尖與腳底涼涼的。\n\n🔥 **日常暖身小習慣**：\n• 早晨或午後喝一杯溫熱的黑糖薑茶，並注意足部保暖。\n• 睡前用約 40 度溫熱水泡腳 15 分鐘，感受暖意由下而上散開。\n\n🌡️ 芳療選香上，**生薑** 與 **黑胡椒** 屬於溫暖辛香調，搭配溫潤的全身芳香按摩，能帶來如陽光般的暖意包覆。'
    }
  ];

  selectedTip: Tip | null = null;
  displayedAnswer: string = '';
  isTyping: boolean = false;
  private typingInterval: any;

  selectTip(tip: Tip): void {
    this.selectedTip = tip;
    this.startTypingEffect(tip.answer);
  }

  startTypingEffect(fullText: string): void {
    if (this.typingInterval) {
      clearInterval(this.typingInterval);
    }

    this.displayedAnswer = '';
    this.isTyping = true;
    let index = 0;

    this.typingInterval = setInterval(() => {
      if (index < fullText.length) {
        this.displayedAnswer += fullText.charAt(index);
        index++;
      } else {
        clearInterval(this.typingInterval);
        this.isTyping = false;
      }
    }, 20);
  }

  ngOnDestroy(): void {
    if (this.typingInterval) {
      clearInterval(this.typingInterval);
    }
  }
}
