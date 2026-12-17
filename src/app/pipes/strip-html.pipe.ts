import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stripHtml',
  standalone: true
})
export class StripHtmlPipe implements PipeTransform {
  transform(value: string | null | undefined, maxLength = 100): string {
    if (!value) return '';
    const plain = value
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (plain.length <= maxLength) return plain;
    return plain.slice(0, maxLength) + '…';
  }
}
