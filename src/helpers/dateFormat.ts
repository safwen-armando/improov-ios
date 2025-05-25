import dateFormat from 'dateformat';

export function friendlyDate(date: Date | string) {
  return dateFormat(date, 'ddd, mmm dS, yyyy', true);
}

export function fullFriendlyDate(date: Date | string) {
  return dateFormat(date, 'dddd, mmmm dS, yyyy', true);
}

export function formatDate(date: Date | string, format: string = 'paddedShortDate'): Date | string {
  return dateFormat(date, format, true);
}

export function getFormattedTime(date: Date | string, format: string = 'mediumTime'): string {
  return dateFormat(date, format, true);
}

export function getIsoDate(date: Date | string, format: string = 'isoDate'): string {
  return dateFormat(date, format, true);
}

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
