import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'thousandSeparator'
})
export class ThousandSeparatorPipe implements PipeTransform {

  transform(value: string | number, decimal: number = 2): string {
    if (value === null || value === undefined) return '';

    let numericString = value.toString();

    // Elimina todos los caracteres no numéricos, excepto el punto decimal
    numericString = numericString.replace(/[^\d.]/g, '');

    if (numericString === '') return '';

    // Convierte la cadena a número
    const num = parseFloat(numericString);
    if (isNaN(num)) return '';

    // Aplica el formato con separadores de miles
    return num.toLocaleString('de-DE', {
      minimumFractionDigits: decimal,
      maximumFractionDigits: decimal
    });
  }
}
