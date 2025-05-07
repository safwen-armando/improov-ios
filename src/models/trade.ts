export interface TradeInterface {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  requires_license: boolean;
  created_at: Date;
}
