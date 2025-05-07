export interface ITheme<T = string> {
  background: T;
  color: T;
}

export type PartialCalendarTitle = {
  id: number;
  name: string;
  trade_id: number;
  theme: ITheme;
};

export type CalendarTitle = PartialCalendarTitle & {
  slug: string;
  domain_id: number;
  created_at: number;
};

export interface IScopeOfWork {
  id: number;
  description: string;
  identifier: number | null; // model id
  status: string | null;
  completed_by: number | null;
}

export interface IScopeOfWorkRoomPicture {
  path: string;
  created_at: string;
}

export type RoomKey = string;

export type SOW = Record<RoomKey, { tasks: IScopeOfWork[]; pictures: IScopeOfWorkRoomPicture[] }>;
export type SOWPreview = Record<RoomKey, IScopeOfWork[]>;

export interface ITaskResponse {
  id: string;
  label: string;
  is_inspection: boolean;
  calendar_title: PartialCalendarTitle;
  phase: number | null;
  is_concurrent: boolean;
  scopes: SOW | SOWPreview;
  trade_task_day: number;
  renovation_task_day: number;
  start_date: string;
}
