import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product, ProductService } from './product.service';
import { RouterLink } from '@angular/router';
import { ImageUrlPipe } from '../pipes/image-url.pipe';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [CommonModule, RouterLink, ImageUrlPipe],
  templateUrl: './store.component.html',
  styleUrls: ['./store.component.scss']
})
export class StoreComponent implements OnInit {
  products: Product[] = [];
  selectedCategory: string | null = null;
  loading = false;
  error = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  get categories(): string[] {
    const set = new Set<string>();
    this.products.forEach(p => {
      if (p.category && p.category.trim()) {
        set.add(p.category.trim());
      }
    });
    return Array.from(set);
  }

  get filteredProducts(): Product[] {
    if (!this.selectedCategory) {
      return this.products;
    }
    return this.products.filter(p => p.category?.trim() === this.selectedCategory);
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts(false).subscribe({
      next: (data: Product[]) => {
        this.products = data;
        this.loading = false;
      },
      error: () => {
        this.error = '暫時無法載入課程資訊，請稍後再試';
        this.loading = false;
      }
    });
  }
}
