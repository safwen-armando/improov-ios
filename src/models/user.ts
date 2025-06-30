import type { TradeInterface } from '@/models/trade';
import type { IAddress } from '@/models/address';
import type { TempFile } from '@/models/file.ts';

export type AccountType = 'checking' | 'savings';

export type BusinessType = 'sole_proprietor' | 'partnership' | 'c_corporation' | 's_corporation' | 'llc' | 'trust';

export type LLCTaxClass = 'C' | 'S' | 'P';

export interface ExperienceInterface {
  years: number;
  total_flips_done: number;
  rental_currently_owned: number;
  rental_owned_for_past_ten_year: number;
}
export interface BusinessInterface {
  name: string | null;
  license_number: string | null;
  EIN: string | null;
  role: string | null;
  business_type: BusinessType | null;
  llc_tax_class: LLCTaxClass | null;
}

export interface UploadInterface {
  id: string;
  name: string;
  type: string;
  size: string;
  extension: string;
  path: string;
}

export interface UserInterface {
  id: number;
  first_name: string;
  last_name: string;
  phone: string | null;
  date_of_birth: string | null;
  ssn: string | null;
  rating: number;
  credit_score: number | null;
  email: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
  full_name?: string;
}

export interface UserResponseInterface {
  user: UserInterface;
  trade: TradeInterface | null;
  role: string | null;
  domain_id: number | null;
  experience: ExperienceInterface | null;
  business: BusinessInterface | null;
  uploads: Record<string, TempFile | TempFile[]> | null;
  mailing_address: IAddress | null;
  home_address: IAddress | null;
  bank_address: (IAddress & { same_as_home?: boolean }) | null;
  signature: string | null;
  signatureWithNoTimeStamp?: string | null;
  initials: string | null;
  initialsWithNoTimeStamp?: string | null;
  contract_paths: string[];
  investment_range: string | null;
  banks?: unknown[];
}
