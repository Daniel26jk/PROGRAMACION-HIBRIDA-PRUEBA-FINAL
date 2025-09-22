import { Pipe, PipeTransform } from '@angular/core';
import { formatDate } from '@angular/common';

@Pipe({ name: 'dateFriendly', standalone: true })
export class DateFormatPipe implements PipeTransform {
  transform(value: string | Date | undefined, fmt = 'yyyy-MM-dd', locale = 'es-CL'): string {
    if (!value) return '';
    try {
      return formatDate(value, fmt, locale);
    } catch {
      // Fallback para evitar que el template se caiga
      const d = new Date(value);
      return isNaN(d.getTime()) ? '' : d.toLocaleDateString(locale);
    }
  }
}
