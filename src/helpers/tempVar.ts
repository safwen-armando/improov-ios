import { defineComponent } from 'vue';

// Define a temporary variable using defineComponent
const TempVar = defineComponent(
  (props, ctx) => () => {
    const params: Record<string, unknown> = {};
    Object.keys(ctx.attrs).forEach((k) => {
      params[slugToCamelCase(k)] = ctx.attrs[k];
    });

    return ctx.slots.default?.(params);
  },
  {
    inheritAttrs: false
  }
) as unknown as new <T>(props: T) => {
  $props: T;
  $slots: {
    default?: (context: T) => unknown;
  };
};

function slugToCamelCase(slug: string): string {
  return slug
    .toLowerCase()
    .split('-')
    .map((word, index) => {
      if (index === 0) {
        return word;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join('');
}

export default TempVar;
