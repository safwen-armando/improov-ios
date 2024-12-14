export type stringKey<T> = { [key: string]: T };

export type TAlert = (
  msg?: string | string[] | null,
  type?: 'success' | 'info' | 'warning' | 'error',
  closeAfter?: number
) => void;

export type TProfilePage = (title: string, progress: number, backTo?: string) => (f: object, s?: string | null) => void;

export interface IDashboardManager {
  setHidden(navs: string[]): void;
  addHidden(navs: string[]): void;
  navigateTo(name: string): void;
  setVisibleHeaders(names: string[]): void;
  setNotifications(name: string): void;
  removeNotification(name: string): void;
  onNavClick(name: string, callback?: () => boolean): void;
}
