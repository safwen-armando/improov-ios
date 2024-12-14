import type { TradeInterface } from '@/models/trade'
import type { IAddress } from '@/models/address'

export type AccountType = 'checking' | 'savings'

export type BusinessType =
  | 'sole_proprietor'
  | 'partnership'
  | 'c_corporation'
  | 's_corporation'
  | 'llc'
  | 'trust'

export type LLCTaxClass = 'C' | 'S' | 'P'

export interface ExperienceInterface {
  years: number
  total_flips_done: number
  rental_currently_owned: number
  rental_owned_for_past_ten_year: number
}

export interface BankInterface {
  name: string | null
  account_name: string | null
  account_number: string | null
  routing_number: string | null
  account_type: AccountType | null
}

export interface BusinessInterface {
  name: string | null
  license_number: string | null
  EIN: string | null
  role: string | null
  business_type: BusinessType | null
  llc_tax_class: LLCTaxClass | null
}

export interface UploadInterface {
  id: string
  name: string
  type: string
  size: string
  extension: string
  path: string
}

export interface UserInterface {
  id: number
  first_name: string
  last_name: string
  phone: string | null
  date_of_birth: string | null
  ssn: string | null
  rating: number
  credit_score: number | null
  email: string
  is_verified: boolean
  created_at: string
  updated_at: string
}

export interface UserResponseInterface {
  user: UserInterface
  trade: TradeInterface | null
  role: string | null
  experience: ExperienceInterface | null
  banks: Array<BankInterface>
  business: BusinessInterface | null
  uploads: Array<UploadInterface> | null
  mailing_address: IAddress | null
  home_address: IAddress | null
  bank_address: (IAddress & { same_as_home?: boolean }) | null
  signature: string | number
  contract_paths: string[]
}
