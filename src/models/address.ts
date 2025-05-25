import type { IListingImage } from '@/models/listing';

export interface IState {
  id: number;
  name: string;
  abbreviation: string;
  created_at: string;
  updated_at: string;
}
export interface IAddress {
  id: number;
  address_raw: string;
  latitude: string;
  longitude: string;
  street_address: string;
  route_number: string;
  route_prefix: null | string;
  route: string;
  route_type: null | string;
  route_suffix: string;
  unit: null | string;
  unit_type: null | string;
  unit_number: string;
  intersection: null | string;
  locality: string;
  sublocality: null | string;
  subdivision: string;
  neighborhood: string;
  school_district: string;
  county: string;
  zip: string;
  state: {
    id: number;
    name: string;
    abbreviation: string;
    created_at: string;
    updated_at: string;
  };
  state_id: number | null;
  polygon_id: string;
  created_at: string;
  updated_at: string;
  deleted_at: null | string;
  zillow_link: string;
  google_link: string;
  realtor_link: string;
  same_as_home?: boolean;
}

export interface IAddressWithImage extends IAddress {
  images: IListingImage[];
}
