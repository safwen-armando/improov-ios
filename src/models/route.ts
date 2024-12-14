import type { RouteRecordSingleViewWithChildren } from 'vue-router';
import type { DefineComponent } from 'vue';

export interface IMetableRoute extends RouteRecordSingleViewWithChildren {
  meta: {
    requiresAuth?: boolean;
    layout?: DefineComponent<object, object, unknown>;
    role?: string;
  };
}
