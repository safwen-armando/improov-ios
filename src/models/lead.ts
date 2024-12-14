export interface ILead {
  id: string;
  after_repair_value: number;
  after_repair_meta: {
    reason: string;
    formula: number;
  };
  am_after_repair_value: null | number;
  highest_comp_price: null | number;
  lowest_comp_price: null | number;
  am_purchase_price_estimated: null | number;
  am_repair_costs_estimated: null | number;
  appraised_value: null | number;
  created_at: string;
  deleted_at: null | string;
  fair_market_value: null | number;
  lead_stage_id: number;
  lead_type_id: null | number;
  profit_estimated: number;
  property_id: number;
  purchase_price_estimated: string;
  is_rejuvenated: number;
  repair_costs_estimated: string;
  reviewer_id: null | number;
  roi_estimated: number;
  updated_at: string;
}
