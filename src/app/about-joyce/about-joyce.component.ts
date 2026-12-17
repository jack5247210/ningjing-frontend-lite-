import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface CertGroup {
  year: string;
  category: 'aroma' | 'body' | 'holistic';
  categoryLabel: string;
  items: string[];
}

@Component({
  selector: 'app-about-joyce',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about-joyce.component.html',
  styleUrls: ['./about-joyce.component.scss']
})
export class AboutJoyceComponent {
  selectedCategory: 'all' | 'aroma' | 'body' | 'holistic' = 'all';

  highlights = [
    { number: '10+', label: '年芳療與身體工作實務經驗' },
    { number: '2 位', label: '每日專注接待上限，確保服務品質' },
    { number: '100%', label: '肯園芳香樂府與優質小農植物油' }
  ];

  certificates: CertGroup[] = [
    {
      year: '2015',
      category: 'aroma',
      categoryLabel: '芳療與孕產核心',
      items: [
        '前 AVEDA 專業芳療師',
        '美國 NAHA 專業芳療師中階認證（National Association for Holistic Aromatherapy）',
        '芳療職人學員（由前肯園 Susan 老師教授）',
        '加拿大 EAMT 孕婦按摩證照（產前溫和呵護）',
        '加拿大 EAMT 產後護理證照',
        '加拿大 HMTAC 會員（海外身心照護協會會員資格）',
        '英國 Beauty Guild 會員（海外美容芳療公會會員資格）'
      ]
    },
    {
      year: '2016',
      category: 'aroma',
      categoryLabel: '芳療與孕產核心',
      items: [
        '肯園 Sunny 老師氣卦芳香教育課程',
        '芳療職人「大地孕育」孕婦按摩結業',
        '芳療職人創造力能量按摩結業',
        '現代心理占星與香氣覺察研習'
      ]
    },
    {
      year: '2017',
      category: 'body',
      categoryLabel: '身體手法與瑜珈',
      items: [
        '太乙鬆筋（肯園 Sunny 老師教授）',
        'SMA-C 肌肉放鬆與伸展技術研習',
        '頌缽聲波靜心研習（光音仙境 楊寧芙老師教授）'
      ]
    },
    {
      year: '2018 – 2019',
      category: 'holistic',
      categoryLabel: '聲波與身心探索',
      items: [
        '銅鑼道整體聲音共振研習 – 師承 Don Conreaux 大師',
        '覺知孕育 – 孕婦瑜珈師資培訓結業',
        '昆達里尼瑜珈一級教師認證',
        '2019 跨年徹夜銅鑼祭典 – 擔任冥想引導人',
        '臼井靈氣一、二階進修研習',
        '新巴哈花精情緒陪伴諮詢研習',
        '古典占星研習 – 師承秦瑞生老師'
      ]
    },
    {
      year: '2020 – 2022',
      category: 'holistic',
      categoryLabel: '聲波與身心探索',
      items: [
        '古印度吠陀占星文化研習 – 師承秦瑞生老師',
        '水晶靜心與空間美學進修'
      ]
    },
    {
      year: '2023',
      category: 'body',
      categoryLabel: '身體手法與瑜珈',
      items: [
        '古典派皮拉提斯一級墊上師資認證'
      ]
    },
    {
      year: '2024',
      category: 'body',
      categoryLabel: '身體手法與瑜珈',
      items: [
        '美國瑜珈聯盟 RYT200 哈達瑜珈師資認證'
      ]
    }
  ];

  get filteredCertificates(): CertGroup[] {
    if (this.selectedCategory === 'all') {
      return this.certificates;
    }
    return this.certificates.filter(c => c.category === this.selectedCategory);
  }
}
