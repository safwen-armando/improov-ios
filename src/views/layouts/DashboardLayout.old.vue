<template>
  <div class="flex flex-col h-screen justify-between" id="dashboard-layout">
    <div class="mb-auto">
      <div :class="[{ 'bg-image': showBgImage }, bodyClass]" class="flex flex-col h-screen">
        <div class="mb-auto">
          <div class="header border relative bg-white" :class="{ 'py-3': !hasHeader, 'pt-3': hasHeader }">
            <div class="mx-auto w-11/12 sm:w-10/12">
              <div class="flex flex-row items-center">
                <div class="grow">
                  <RouterLink :to="{ name: 'dashboard' }">
                    <Logo class="sm:text-xl" img-class="sm:w-8 sm:h-10" />
                  </RouterLink>
                </div>
                <div class="w-fit">
                  <div class="flex flex-row text-sm items-center gap-5">
                    <RouterLink :to="{ name: 'notification' }" class="text-xl sm:text-3xl relative" role="button">
                      <FontAwesomeIcon icon="fa-light fa-bell" class="flex-shrink-0 text-primary-500" />
                      <span class="absolute h-2 w-2 bg-red-600 rounded-full right-0 top-0"></span>
                    </RouterLink>
                    <Avatar :user="store.user as UserInterface" @click="() => store.logout()" />
                  </div>
                </div>
              </div>
              <div v-if="showBackButton && canGoBack" class="flex items-center justify-between py-2 mt-2 sm:mt-4 mb-1">
                <div class="text-primary-800 w-fit pe-3" @click="router.back" role="button">
                  <FontAwesomeIcon icon="fa-solid fa-chevron-left" />
                  <span class="ms-3">Back</span>
                </div>
                <slot name="append-nav" />
              </div>
              <slot name="append-header" />
            </div>
            <slot name="header" />
          </div>

          <slot name="body"></slot>
          <div class="mx-auto sm:w-10/12 text-sm">
            <slot />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import Logo from '@/components/Logo.vue';
import { useAuthStore } from '@/stores/auth';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import Avatar from '@/components/Avatar.vue';
import { computed, onMounted, ref, useSlots } from 'vue';
import { useRouter } from 'vue-router';
import type { UserInterface } from '@/models/user';

withDefaults(
  defineProps<{
    showBgImage?: boolean;
    bodyClass?: string | object;
    showBackButton?: boolean;
  }>(),
  {
    showBgImage: true,
    showBackButton: true
  }
);

const store = useAuthStore();
const router = useRouter();
const slot = useSlots();
const canGoBack = ref<boolean>(false);
const hasHeader = computed(() => slot.header !== undefined);

onMounted(() => {
  canGoBack.value = window.history.length > 1 && window.history.state?.current !== '/';
});
</script>
<style scoped lang="scss">
.bg-image {
  @apply bg-cover;
  background: #f4f4f4 url('@/assets/images/bg.svg') no-repeat center;
}
</style>
