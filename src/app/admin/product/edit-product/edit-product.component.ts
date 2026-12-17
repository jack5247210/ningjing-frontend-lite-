import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService, Product } from '../../../store/product.service';
import { ImageUrlPipe } from '../../../pipes/image-url.pipe';
import { DialogService } from '../../../dialog.service';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ImageUrlPipe],
  templateUrl: './edit-product.component.html',
  styleUrls: ['./edit-product.component.scss']
})
export class EditProductComponent implements OnInit {
  title = '';
  price: number | null = null;
  duration: number | null = null;
  description = '';
  introduce = '';
  productImg = '';
  category = '';
  suitableFor = '';
  aromaNotes = '';
  steps = '';
  precautions = '';

  isEdit = false;
  productId: number | null = null;
  loading = false;
  error = '';

  selectedFile: File | null = null;
  imagePreview: string | null = null;
  uploading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.productId = Number(idParam);
      if (this.productId) {
        this.isEdit = true;
        this.loadProductData();
      }
    }
  }

  private loadProductData(): void {
    this.loading = true;
    this.productService.getProductById(this.productId!).subscribe({
      next: (product: Product) => {
        this.title = product.title;
        this.price = product.price;
        this.duration = product.duration;
        this.description = product.description || '';
        this.introduce = product.introduce || '';
        this.productImg = product.productImg || '';
        this.category = product.category || '';
        this.suitableFor = product.suitableFor || '';
        this.aromaNotes = product.aromaNotes || '';
        this.steps = product.steps || '';
        this.precautions = product.precautions || '';
        this.loading = false;
      },
      error: () => {
        this.error = '載入課程資料失敗';
        this.loading = false;
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  private async uploadImage(): Promise<string | null> {
    if (!this.selectedFile) {
      return this.productImg;
    }
    this.uploading = true;
    try {
      const res = await lastValueFrom(this.productService.uploadImage(this.selectedFile));
      return res?.url || null;
    } catch {
      this.dialogService.alert('圖片上傳失敗，請確認檔案為 JPG/PNG/WEBP 且小於 10MB');
      throw new Error('upload failed');
    } finally {
      this.uploading = false;
    }
  }

  async submitForm(): Promise<void> {
    if (!this.title.trim()) {
      this.dialogService.alert('請填寫課程標題');
      return;
    }
    if (this.price === null || this.price <= 0) {
      this.dialogService.alert('請填寫有效價格');
      return;
    }
    if (this.duration === null || this.duration <= 0) {
      this.dialogService.alert('請填寫有效時長');
      return;
    }

    try {
      const imageUrl = await this.uploadImage();
      if (imageUrl === null) return;

      const productData = {
        title: this.title.trim(),
        price: this.price,
        duration: this.duration,
        description: this.description.trim(),
        introduce: this.introduce.trim(),
        productImg: imageUrl,
        category: this.category.trim(),
        suitableFor: this.suitableFor.trim(),
        aromaNotes: this.aromaNotes.trim(),
        steps: this.steps.trim(),
        precautions: this.precautions.trim()
      };

      this.loading = true;
      const req$ = this.isEdit
        ? this.productService.updateProduct(this.productId!, productData)
        : this.productService.addProduct(productData);

      req$.subscribe({
        next: () => {
          this.dialogService.alert(this.isEdit ? '課程更新成功！' : '課程新增成功！');
          this.router.navigate(['/admin/products']);
        },
        error: () => {
          this.dialogService.alert(this.isEdit ? '更新失敗' : '新增失敗');
          this.loading = false;
        }
      });
    } catch {
      this.loading = false;
    }
  }
}
