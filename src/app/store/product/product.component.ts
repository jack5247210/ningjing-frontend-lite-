import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../product.service';
import { ImageUrlPipe } from '../../pipes/image-url.pipe';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterLink, ImageUrlPipe],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  error = '';

  readonly defaultSteps = [
    '迎賓花草茶與課前狀態聊聊，現場聞香或直覺盲抽挑選當日植物精油',
    '於獨立靜謐空間進行專屬客製芳療手技與身心放鬆體驗',
    '課後片刻靜心休憩、補充溫水與日常香氣保養小建議'
  ];

  readonly defaultPrecautions =
    '建議於餐後至少 1 小時前來體驗；如正值孕期、生理期、敏弱肌、近期手術或有特殊身體狀況，請於預約表單備註告知芳療師 Joyce，以便為您客製調整用油與姿勢。本課程屬日常身心舒壓保養，非醫療行為。';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router
  ) {}

  get stepItems(): string[] {
    if (this.product?.steps && this.product.steps.trim()) {
      return this.product.steps
        .split(/\r?\n/)
        .map(s => s.trim())
        .filter(Boolean);
    }
    return this.defaultSteps;
  }

  goToReservation(): void {
    if (!this.product) return;
    this.router.navigate(['/reservation'], {
      queryParams: { productId: this.product.productId }
    });
  }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.productService.getProductById(id).subscribe({
        next: (data: Product) => {
          this.product = data;
          this.loading = false;
        },
        error: () => {
          this.error = '找不到此芳療課程或暫時無法載入';
          this.loading = false;
        }
      });
    } else {
      this.error = '無效的課程編號';
      this.loading = false;
    }
  }
}
