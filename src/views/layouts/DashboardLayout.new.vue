<template>
  <div class="flex flex-col min-h-screen bg-gray-50 pb-16 lg:pb-0 lg:ml-64">
    <header class="bg-white px-3 py-2 shadow-md border-b space-y-2 mb-5 lg:mb-10 sticky top-0 left-0 right-0 z-10">
      <div class="w-full flex items-center justify-between gap-2">
        <router-link to="/" class="flex items-center">
          <Logo :size="24" />
        </router-link>

        <div class="flex items-center space-x-3">
          <button class="relative p-1.5">
            <FontAwesomeIcon icon="fa-light fa-bell" class="w-5 h-5 text-primary-500" />
            <span class="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
          </button>

          <Avatar :user="store.user || null" class="cursor-pointer" @click="store.logout()" />
        </div>
      </div>

      <div v-if="route.meta.title" class="flex items-baseline gap-2 w-full">
        <button v-if="route.meta.backButton" class="p-2 text-xs space-x-1" @click="goBack">
          <FontAwesomeIcon icon="fa-solid fa-chevron-left" class="size-3 pt-0.5" />
          <span class="text-sm">Back</span>
        </button>
        <h1 class="text-gray-800 text-base font-medium capitalize">
          {{ route.meta.title || route.name || 'Dashboard' }}
        </h1>
      </div>
    </header>

    <main class="flex-1 flex flex-col bg-gray-50">
      <slot />
    </main>

    <nav class="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div class="grid" :class="store.roleName === 'contractor' ? 'grid-cols-5' : 'grid-cols-5'">
        <router-link
          v-for="item in computedNavigationItems"
          :key="item.key"
          :to="item.route"
          :class="[
            'flex flex-col items-center justify-center transition-colors duration-200 border-t-4 border-transparent py-2.5 space-y-2',
            isActiveRoute(item) ? 'text-primary-500 border-t-primary-500' : 'text-gray-500'
          ]"
        >
          <FontAwesomeIcon :icon="getIcon(item)" class="size-4" />
          <span class="text-xxs">{{ item.label }}</span>
        </router-link>
      </div>
    </nav>

    <aside class="hidden lg:block fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 pt-16">
      <nav class="px-4 py-6">
        <div class="space-y-1">
          <router-link
            v-for="item in computedNavigationItems"
            :key="item.key"
            :to="item.route"
            :class="[
              'w-full flex items-center px-3 py-2.5 rounded-lg transition-colors duration-200 text-left',
              isActiveRoute(item) ? 'bg-primary-500 text-white' : 'text-gray-700 hover:bg-gray-100'
            ]"
          >
            <FontAwesomeIcon
              :icon="getIcon(item)"
              class="mr-3 w-4 h-4"
              :class="isActiveRoute(item) ? 'text-white' : 'text-gray-500'"
            />
            <span class="text-sm font-medium">{{ item.label }}</span>
          </router-link>
        </div>
      </nav>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Logo from '@/components/Logo.vue';
import Avatar from '@/components/Avatar.vue';
import { useAuthStore } from '@/stores/auth';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const computedNavigationItems = computed(() => {
  return navigationItems.filter((item) => !item.role || item.role === store.roleName);
});

const navigationItems = [
  {
    key: 'home',
    label: 'Home',
    icon: 'fa-light fa-house',
    activeIcon: 'fa-solid fa-house',
    route: '/',
    routeName: 'dashboard-new'
  },
  {
    key: 'construction',
    label: 'Construction',
    icon: 'fa-light fa-user-helmet-safety',
    activeIcon: 'fa-solid fa-user-helmet-safety',
    route: '/construction',
    routeName: 'construction'
  },
  {
    key: 'invoices',
    label: 'Invoices',
    icon: 'fa-light fa-file-invoice-dollar',
    activeIcon: 'fa-solid fa-file-invoice-dollar',
    route: '/invoices',
    routeName: 'invoices',
    role: 'contractor'
  },
  {
    key: 'listing',
    label: 'Listing',
    icon: 'fa-light fa-building',
    activeIcon: 'fa-solid fa-building',
    route: '/listing',
    routeName: 'listing',
    role: 'operator'
  },
  {
    key: 'rentals',
    label: 'Rentals',
    icon: 'fa-light fa-key',
    activeIcon: 'fa-solid fa-key',
    route: '/rentals',
    routeName: 'rentals',
    role: 'operator'
  },
  {
    key: 'sold',
    label: 'Sold',
    icon: 'fa-light fa-file-invoice-dollar',
    activeIcon: 'fa-solid fa-file-invoice-dollar',
    route: '/sold',
    routeName: 'sold',
    role: 'operator'
  },
  {
    key: 'calendar',
    label: 'Calendar',
    icon: 'fa-light fa-calendar-days',
    activeIcon: 'fa-solid fa-calendar-days',
    route: '/calendar',
    routeName: 'calendar',
    role: 'contractor'
  },
  {
    key: 'profile',
    label: 'Profile',
    icon: 'fa-light fa-user',
    activeIcon: 'fa-solid fa-user',
    route: '/profile',
    routeName: 'profile',
    role: 'contractor'
  }
];

const store = useAuthStore();

const isActiveRoute = computed(() => {
  return (item: { routeName: string }) => {
    return route.name?.toString().startsWith(item.routeName);
  };
});

const getIcon = (item: { icon: string; activeIcon: string; routeName: string }) => {
  return isActiveRoute.value(item) ? item.activeIcon : item.icon;
};

const goBack = () => {
  if (router.options.history.state.back) {
    router.back();
  } else {
    router.push('/');
  }
};
</script>
