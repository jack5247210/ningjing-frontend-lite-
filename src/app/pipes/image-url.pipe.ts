import { Pipe, PipeTransform } from '@angular/core';
import { environment } from '../../environments/environment';

@Pipe({
  name: 'imageUrl',
  standalone: true
})
export class ImageUrlPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    if (value.startsWith('http://') || value.startsWith('https://')) {
      return value;                           // 已是完整 URL，直接返回
    }
    if (value.startsWith('/uploads/')) {
      return environment.apiBaseUrl + value;
    }
    // 纯文件名（不含斜杠），映射到 Angular 的 assets 目录
    if (!value.includes('/')) {
      return '/assets/' + value;
    }
    return value;
  }
}
