export interface ISignaturePlacement {
  x: number;
  y: number;
  width: number;
  height: number;
  type: string;
  page: number;
}

export interface IContractTemplate {
  id: number;
  name: string;
  type: string;
  category: string;
  signature_placements: ISignaturePlacement[];
  domain_id: number;
  email_config: string;
  is_fillable: number;
  created_at: string;  // ISO date string
  updated_at: string;  // ISO date string
  deleted_at: string | null;
  file: string | null;
}