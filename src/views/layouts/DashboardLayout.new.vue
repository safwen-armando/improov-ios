<template>
  <div class="flex flex-col min-h-screen bg-gray-50 pb-16 lg:pb-0 lg:ml-64">
    <header class="bg-white px-3 py-2 flex justify-between items-center shadow-md border-b">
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
    </header>

    <main class="flex-1 flex flex-col bg-gray-50">
      <slot />
    </main>

    <nav class="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div class="grid grid-cols-5">
        <router-link
          v-for="item in navigationItems"
          :key="item.key"
          :to="item.route"
          :class="[
            'flex flex-col items-center justify-center transition-colors duration-200 border-t-4 border-transparent py-2.5',
            isActiveRoute(item) ? 'text-primary-500 border-t-primary-500 bg-primary-500/5' : 'text-gray-500'
          ]"
        >
          <FontAwesomeIcon :icon="isActiveRoute(item) ? item.activeIcon : item.icon" class="size-4 mb-0.5" />
          <span class="text-xs">{{ item.label }}</span>
        </router-link>
      </div>
    </nav>

    <aside class="hidden lg:block fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 pt-16">
      <nav class="px-4 py-6">
        <div class="space-y-1">
          <router-link
            v-for="item in navigationItems"
            :key="item.key"
            :to="item.route"
            :class="[
              'w-full flex items-center px-3 py-2.5 rounded-lg transition-colors duration-200 text-left',
              isActiveRoute(item) ? 'bg-primary-500 text-white' : 'text-gray-700 hover:bg-gray-100'
            ]"
          >
            <FontAwesomeIcon
              :icon="isActiveRoute(item) ? item.activeIcon : item.icon"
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
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Logo from '@/components/Logo.vue';
import Avatar from '@/components/Avatar.vue';
import { useAuthStore } from '@/stores/auth';
import { useRoute } from 'vue-router';

const route = useRoute();

const navigationItems = [
  {
    key: 'home',
    label: 'Home',
    icon: 'fa-light fa-house',
    activeIcon: 'fa-solid fa-house',
    route: '/',
    routeName: 'dashboard'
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
    key: 'listing',
    label: 'Listing',
    icon: 'fa-light fa-building',
    activeIcon: 'fa-solid fa-building',
    route: '/listing',
    routeName: 'listing'
  },
  {
    key: 'rentals',
    label: 'Rentals',
    icon: 'fa-light fa-key',
    activeIcon: 'fa-solid fa-key',
    route: '/rentals',
    routeName: 'rentals'
  },
  {
    key: 'sold',
    label: 'Sold',
    icon: 'fa-light fa-file-invoice-dollar',
    activeIcon: 'fa-solid fa-file-invoice-dollar',
    route: '/sold',
    routeName: 'sold'
  }
];

const store = useAuthStore();

function isActiveRoute(item: { routeName: string }) {
  if (item.routeName === 'construction') {
    return route.name === 'construction' || route.name === 'construction-property';
  }
  return route.name === item.routeName;
}
</script>
