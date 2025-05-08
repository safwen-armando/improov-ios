import type { IFile } from '@/models/file';
import type { SOW } from '@/models/calendar.ts';
import type { ILabor } from '@/models/invoice.ts';

export interface IRenovationPermit {
  id: number;
  status: 'pending' | 'declined' | 'approved';
  files: IFile[];
  trade: { id: number; name: string };
}

export interface IRenovation {
  renovation_id: number;
  property_id: number;
  bedrooms_count: number;
  bathrooms_count_full: number;
  living_area: number;
  year_built: number;
  close_date: string;
  option_start_date: string;
  option_end_date: string;
  images: string[];
  address_raw?: string;
  status?: string;
  permits?: IRenovationPermit[];
}

export interface IOperatorRenovation extends IRenovation {
  after_repair_value: number;
  repair_costs_estimated: number;
  purchase_price: number;
}

export type ContractDates = { start_at: string; end_at: string };

export interface IContractorRenovation extends IRenovation {
  job_days: Record<string, ContractDates>;
  walk_date: string;
  revenue: ILabor[];
  sows: Record<string, string[]>;
  permits: IRenovationPermit[];
}
export type CalendarTitleId = number;
// {date}:{phase}:{day} e.g. 2024-11-22:1:1
export type DatePhaseAndTradeDayKey = string;

export type DailyScope = {
  renovation_id: number;
  address_raw: string;
  tasks: Record<CalendarTitleId, Record<DatePhaseAndTradeDayKey, SOW>>;
};

export interface IRoomPictureRequirement {
  renovation_date: string;
  trade_task_day: number;
  phase: number;
  severity: 0 | 1 | 2 | 3; // see RenovationService::checkRoomPictureRequirement
  calendar_title_id: number;
  room: string;
  last_task_completion_datetime: string;
}

export class DateAndPhase {
  public date: string;
  public phase: number;
  public trade_task_day: number;

  constructor(str: DatePhaseAndTradeDayKey) {
    const pieces = str.split(':');
    this.date = pieces[0];
    this.phase = Number(pieces[1]);
    this.trade_task_day = Number(pieces[2]);
  }

  static encode(date: string, phase: number, trade_task_day: number): string {
    return `${date}:${phase}:${trade_task_day}`;
  }
}

export type Image = {
  id: number;
  type: string;
  name: string;
  path: string;
  extension: string;
  size: string;
  created_at: string;
  updated_at: string | null;
};
