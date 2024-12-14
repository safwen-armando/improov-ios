export interface IOffer {
  id: number;
  property_id: number;
  offer_status_id: number;
  user_id: number;
  is_salable: number; // or boolean if 0 represents false and 1 represents true
  emd_amount: number;
  emd_sent_date: string | null;
  emd_returned_date: string | null;
  option_date: string;
  inspection_date: string | null;
  contract_date: string | null;
  close_date: string;
  documents_url: string | null;
  pictures_url: string | null;
  vr_walkthrough_url: string | null;
  offer_response_status_id: number | null;
  amount: number;
  response_date: string | null;
  response_amount: number | null;
  purchase_price: number | null;
  contract_path: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}
