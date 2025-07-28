export function useCurrencyFormatter(defaultLocale = 'en-US', defaultCurrency = 'USD') {
  function formatCurrency(
    amount: number | string,
    options: {
      locale?: string;
      currency?: string;
      minimumFractionDigits?: number;
      maximumFractionDigits?: number;
    } = {}
  ): string {
    const {
      locale = defaultLocale,
      currency = defaultCurrency,
      minimumFractionDigits = 2,
      maximumFractionDigits = 2
    } = options;

    const num = typeof amount === 'string' ? parseFloat(amount) : amount;

    if (isNaN(num)) return '—';

    return num.toLocaleString(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits,
      maximumFractionDigits
    });
  }

  return { formatCurrency };
}
