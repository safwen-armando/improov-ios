import type { stringKey } from '@/models/generic';

export class TabComponent {
  public label: string;
  public component: object;

  public constructor(label: string, component: object) {
    this.label = label;
    this.component = component;
  }
}

export type TComponentContent = stringKey<string | TabComponent>;
