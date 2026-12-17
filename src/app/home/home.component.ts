import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product, ProductService } from '../store/product.service';
import { ImageUrlPipe } from '../pipes/image-url.pipe';
import { BRAND_INFO } from '../constants/brand-info';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ImageUrlPipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  readonly brand = BRAND_INFO;
  featuredProducts: Product[] = [];
  readonly studioGallery = [
    { src: '/assets/photo1.png', caption: '溫潤靜謐的迎賓光影' },
    { src: '/assets/photo2.png', caption: '一人獨享的私密芳療空間' },
    { src: '/assets/photo3.png', caption: '天然植萃與現場選香調油' },
    { src: '/assets/photo4.png', caption: '頌缽餘韻中的片刻留白' }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts(false).subscribe({
      next: (products) => {
        this.featuredProducts = products.slice(0, 3);
      },
      error: () => {
        this.featuredProducts = [];
      }
    });
  }
}
