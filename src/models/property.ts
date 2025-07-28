import type { IFile } from '@/models/file';
import type { SOW } from '@/models/calendar.ts';
import type { ILabor } from '@/models/invoice.ts';
import type { IAddress } from '@/models/address.ts';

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

export interface IPropertyImage {
  id: number;
  type: string;
  name: string;
  path: string;
  extension: string;
  size: string;
  created_at: string;
  updated_at: string | null;
}

export interface IPropertyLead {
  id: number;
  address_id: number;
  owner_name: string;
  last_purchase_date: string | null;
  last_purchase_price: number | null;
  tax_id: string;
  taxes_annual: string;
  taxes_overdue: string | null;
  tax_url: string | null;
  year_built: number;
  lot_size: string;
  storeys_count: string;
  living_area: number;
  bedrooms_count: number;
  bathrooms_count_full: number;
  bathrooms_count_half: number;
  parking: string;
  pool: number;
  pool_comments: string;
  legal_description: string;
  block: string;
  lot: string;
  hoa: number;
  hoa_fee: string | null;
  foundation_type: string | null;
  home_style: string | null;
  document_number: string | null;
  flow_domain_id: number;
  lockbox_codes: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  laravel_through_key: number;
  address: IAddress;
  images: IPropertyImage[];
  listing?: {
    id: number;
    property_id: number;
    mls_id: number;
    listing_class_id: number;
    listing_status_id: number;
    listing_type_id: number;
    mls_area_id: string;
    mls_number: string;
    days_on_market: number;
    days_on_market_cumulative: number;
    date_listed: string;
    date_closed: string | null;
    date_price_updated: string;
    date_updated: string;
    date_status: string;
    price_list: number;
    price_search: number;
    price_sold: number | null;
    rehabbed: number;
    remarks: string;
    office_id: string;
    office_name: string;
    office_short_name: string;
    office_address: string;
    office_city: string;
    office_state: string;
    office_zip: string;
    office_license_number: string;
    office_phone: string;
    office_email: string;
    office_url: string;
    agent_name: string;
    agent_license_no: string;
    agent_cell_phone: string;
    agent_office_phone: string;
    agent_email: string;
    agent_supervisor_name: string;
    agent_supervisor_license_no: string;
    title_company_name: string | null;
    title_company_officer: string | null;
    title_company_address: string | null;
    title_company_phone: string | null;
    title_company_email: string | null;
    agent_remarks: string | null;
    always_comp: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    listing_status: {
      id: number;
      slug: string;
      abbreviation: string;
      name: string;
      description: string | null;
      priority: number;
      created_at: string;
      updated_at: string;
      deleted_at: string | null;
    };
  };
  lead?: {
    id: number;
    property_id: number;
    lead_stage_id: number;
    lead_type_id: number | null;
    reviewer_id: number | null;
    after_repair_value: number;
    fair_market_value: number | null;
    appraised_value: number | null;
    purchase_price_estimated: number;
    repair_costs_estimated: number;
    after_repair_meta: {
      reason: string;
      formula: string;
    };
    is_rejuvenated: number;
    created_at: string;
    updated_at: string;
    deleted_at: string | null;
    lead_comps: Array<{
      is_additional: number;
      property_id: number;
      is_saved: number;
    }>;
    comps: IPropertyLead[];
  };
}

export type CompData = {
  comparables?: IPropertyLead[];
  non_comparables?: IPropertyLead[];
  subject_property?: Partial<IPropertyLead>;
};
