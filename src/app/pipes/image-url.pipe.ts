import { Pipe, PipeTransform } from '@angular/core';
import { environment } from '../../environments/environment';

@Pipe({
  name: 'imageUrl',
  standalone: true,
})
export class ImageUrlPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '/assets/photo1.png';
    // Support comma-separated image lists (e.g. articles with multiple images)
    const first = value.split(',')[0].trim();
    if (!first) return '/assets/photo1.png';

    if (first.startsWith('http://') || first.startsWith('https://')) {
      return first;
    }
    if (first.startsWith('/uploads/')) {
      return `${environment.apiBaseUrl}${first}`;
    }
    if (first.startsWith('/assets/')) {
      return first;
    }
    if (!first.includes('/')) {
      return '/assets/' + first;
    }
    return first;
  }
}
