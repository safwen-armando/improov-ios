<script setup lang="ts">
import Logo from '@/components/Logo.vue';
import { e } from '@/models/lang.ts';
import { computed, provide, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { UserInterface } from '@/models/user.ts';
import Avatar from '@/components/Avatar.vue';
import { useAuthStore } from '@/stores/auth.ts';

type NavMenu = {
  label: string;
  icon: string;
  onClick: () => void;
};

const router = useRouter();
const allMenu = {
  dashboard: {
    label: e('home'),
    icon: 'fa-house',
    onClick: () => router.push({ path: '/' })
  },
  renovations: {
    label: e('renovations'),
    icon: 'fa-user-helmet-safety',
    onClick: () => router.push({ name: 'renovations', params: { stage_id: 1 } })
  },
  invoices: {
    label: e('invoices'),
    icon: 'fa-file-invoice-dollar',
    onClick: () => router.push({ name: 'invoices', params: { stage_id: 1 } })
  },
  calendar: {
    label: e('calendar'),
    icon: 'fa-calendar',
    onClick: () => router.push({ name: 'renovations', params: { stage_id: 1 } })
  }
} as Record<string, NavMenu>;
//
const store = useAuthStore();
const route = useRoute();
const active = ref(route.name);
const hidden = ref<string[]>([]);
const menu = computed(getDisplayableMenus);
const visibleHeader = ref<string[]>(['logo', 'profile']);
const notifications = ref<Record<string, true>>({});
const navClickEvents = {} as Record<string, () => boolean>;

provide('dashboard-manager', {
  setHidden(navs: string[]): void {
    hidden.value = navs;
  },
  addHidden(navs: string[]): void {
    hidden.value.push(...navs);
  },
  navigateTo(name: string): void {
    allMenu[name].onClick();
  },
  setNotifications(name: string): void {
    notifications.value[name] = true;
  },
  removeNotification(name: string): void {
    delete notifications.value[name];
  },
  setVisibleHeaders(names: string[]): void {
    visibleHeader.value = names;
  },
  onNavClick(
    name: string,
    callback: () => boolean = () => {
      return true;
    }
  ): void {
    navClickEvents[name] = callback;
  }
});

function change(key: string, current: NavMenu): void {
  active.value = key;
  const callback = navClickEvents[key] ?? (() => true);
  if (callback()) {
    current.onClick();
  }
}

function getDisplayableMenus(): { length: number; items: Record<string, NavMenu> } {
  const menu = { length: 0, items: {} as Record<string, NavMenu> };
  for (const key in allMenu) {
    if (!hidden.value.includes(key)) {
      menu.length += 1;
      menu.items[key] = allMenu[key];
    }
  }

  return menu;
}
</script>
<template>
  <div class="flex flex-col">
    <div
      v-if="visibleHeader.length > 0"
      class="py-2 px-3 sm:px-6 lg:px-10 sm:py-8 flex justify-between items-center h-12 md:bg-white md:shadow-sm"
    >
      <Logo v-if="visibleHeader.includes('logo')" size="40" />
      <Avatar
        v-if="visibleHeader.includes('logo')"
        :user="store.user as UserInterface"
        class="cursor-pointer"
        @click="() => store.logout()"
      />
    </div>

    <div class="flex gap-5">
      <!-- sidenav that is hidden on mobile -->
      <div class="hidden lg:block">
        <div class="w-64 bg-white h-full shadow-md border-r border-gray-100">
          <div class="py-6 px-3">
            <div class="flex flex-col space-y-1">
              <button
                v-for="(item, key) in menu.items"
                :key="key"
                type="button"
                class="flex items-center px-4 py-3 rounded-lg transition-colors duration-200 hover:bg-gray-50 text-sm"
                :class="{
                  'bg-primary-200/5 text-primary-500 font-medium': key === active,
                  'text-gray-700': key !== active,
                  'notice-me': notifications[key]
                }"
                @click="() => change(key, item)"
              >
                <FontAwesomeIcon
                  :icon="`${key === active ? 'fa-solid' : 'fa-light'} ${item.icon}`"
                  class="w-5 h-5 mr-3"
                  :class="{ 'text-primary-500': key === active }"
                />
                <span>{{ item.label }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="pb-14 h-screen relative overflow-y-auto overflow-x-hidden w-full max-w-6xl">
        <slot />
      </div>
    </div>

    <div class="block lg:hidden fixed bottom-0 left-0 z-10 w-full">
      <div
        :class="{
          'grid-cols-2': menu.length === 2,
          'grid-cols-3': menu.length === 3,
          'grid-cols-4': menu.length === 4,
          'grid-cols-5': menu.length === 5,
          'grid h-full font-medium h-14 bg-white border-t border-gray-200 text-gray-500 py-1': true
        }"
      >
        <button
          v-for="(item, key) in menu.items"
          :key="key"
          type="button"
          class="inline-flex flex-col items-center justify-center px-5 text-sm"
          :class="{ 'text-primary-500': key === active, 'notice-me': notifications[key] }"
          @click="() => change(key, item)"
        >
          <FontAwesomeIcon :icon="`${key === active ? 'fa-solid' : 'fa-light'} ${item.icon}`" class="w-5 h-5" />
          <span>{{ item.label }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }

  40% {
    transform: translateY(-15px);
  }

  60% {
    transform: translateY(-6px);
  }
}

.notice-me {
  @apply text-rose-800;
  animation: bounce 2s infinite;
}
</style>
