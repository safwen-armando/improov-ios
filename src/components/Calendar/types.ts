import type { ComputedRef } from 'vue';
import type { ITaskResponse } from '@/models/calendar';

export type viewTypes = 'y' | 'm' | 'w' | 'd';
export interface IView extends Record<Partial<viewTypes>, string | number> {
  type: viewTypes;
  display: ComputedRef<string>;
  navigate: (isAdvance: boolean) => void;
  setType: (type: viewTypes) => void;
  y: number;
  m: number;
  w: number;
  d: number;
}

export const months = [
  { name: 'January', shortName: 'Jan' },
  { name: 'February', shortName: 'Feb' },
  { name: 'March', shortName: 'Mar' },
  { name: 'April', shortName: 'Apr' },
  { name: 'May', shortName: 'May' },
  { name: 'June', shortName: 'Jun' },
  { name: 'July', shortName: 'Jul' },
  { name: 'August', shortName: 'Aug' },
  { name: 'September', shortName: 'Sep' },
  { name: 'October', shortName: 'Oct' },
  { name: 'November', shortName: 'Nov' },
  { name: 'December', shortName: 'Dec' }
];

export function getWeekOfDay(date: Date): number {
  const firstWeekday = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  const offsetDate = date.getDate() + firstWeekday - 1;

  return Math.floor(offsetDate / 7) + 1;
}

export function countWeeksInMonth(year: number, month: number): number {
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();

  return Math.ceil((daysInMonth + firstDayOfWeek) / 7);
}

export function getDaysInWeek(year: number, month: number, weekNumber: number): number[] {
  const days = [];
  const date = new Date(year, month - 1, 1);
  const startDay = date.getDay();

  date.setMonth(month, 0);
  const lastDate = date.getDate();

  for (let i = 0, week = 1; i < lastDate; i++) {
    if (i > 0 && (i + startDay) % 7 === 0) {
      week += 1;
    }

    if (week === weekNumber) {
      days.push(i + 1);
    }
  }

  return days;
}

// eslint-disable-next-line  @typescript-eslint/no-explicit-any
export class CalendarEvent<T = ITaskResponse> {
  public label: string;
  public classes?: string;
  public date: Date;
  public uid: string;
  public data: T;
  constructor(label: string, date: Date, classes?: string, data?: T) {
    this.label = label;
    this.date = date;
    this.classes = classes;
    this.uid = `${label}${date}`;
    this.data = data ?? ({} as T);
  }
}
