export function moneyFormat(value: string | number): string {
  let numValue: number = typeof value === 'string' ? parseFloat(value.replace(/[$,]/g, '')) : value;
  if (isNaN(numValue) || numValue === null) {
    console.error('Invalid Value' + value);
    numValue = 0.0;
  }

  return numValue.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD'
  });
}
