export interface IListing {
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
  date_closed: string;
  date_price_updated: string;
  date_updated: string;
  date_status: string;
  price_list: number;
  price_search: number;
  price_sold: null | number;
  agent_name: string;
  agent_phone: string;
  rehabbed: number;
  remarks: string;
  agent_id: string;
  office_id: string;
  office_name: string;
  office_phone: string;
  office_url: string;
  agent_remarks: null | string;
  always_comp: number;
  created_at: string;
  updated_at: string;
}

export interface IListingImage {
  id: number;
  mls_number: string;
  path: string;
  created_at: string;
  updated_at: string;
}

export interface IListingWithImages extends IListing {
  images: IListingImage[];
}
