export interface ILabor {
  rooms: string[];
  id: string;
  calendar_title_id: number;
  day: number;
  name: string;
  label: string;
  phase: number;
  frequency: string | null;
  payment_type: string | null;
  amount: number;
}
