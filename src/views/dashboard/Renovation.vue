<template>
  <DashboardLayout>
    <template #header>
      <div class="mx-auto w-full sm:w-10/12">
        <PropertyNavbar
          @on:change="switchTab"
          :hide="canViewPermits ? [] : ['Permits']"
          :notifications="navNotifications"
          :active="activeNav"
        />
      </div>
    </template>
    <template #body>
      <div
        class="bg-white min-h-[calc(100vh-8.1rem)] sm:min-h-[calc(100vh-9.8rem)] relative"
      >
        <div class="mx-auto w-11/12 sm:w-10/12 pt-5">
          <Loading v-if="renovation === null" />
          <template v-else>
            <PropertyOfferOverview
              v-show="activeNav === 'Overview'"
              :renovation="renovation"
              no-gutters
            />
            <CalendarView
              :renovation="renovation"
              v-show="activeNav === 'Calendar'"
            />
            <ScopeOfWork
              :renovation="renovation"
              v-show="activeNav === 'Scopes Of Work'"
            />
            <template v-if="canViewPermits">
              <Permits
                :renovation="renovation"
                v-show="canViewPermits && activeNav === 'Permits'"
                @on:update="load"
              />
            </template>
            <InspectionPhase
              :renovation-id="renovation.renovation_id as number"
              v-show="activeNav === 'Inspection'"
            />
          </template>
        </div>
      </div>
    </template>
  </DashboardLayout>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import axios from "axios";
import DashboardLayout from "@/views/layouts/DashboardLayout.old.vue";
import PropertyNavbar from "@/views/dashboard/components/property/PropertyNavbar.vue";
import Loading from "@/components/Loading.vue";
import CalendarView from "@/views/dashboard/components/property/CalendarView.vue";
import ScopeOfWork from "@/views/dashboard/components/property/scope-of-work/ScopeOfWork.vue";
import Permits from "@/views/dashboard/operator/pages/permits/Permits.vue";
import InspectionPhase from "@/views/dashboard/operator/pages/inspection/InspectionPhase.vue";
import type { IRenovation, IRenovationPermit } from "@/models/property";
import { useAuthStore } from "@/stores/auth";
import PropertyOfferOverview from "@/views/dashboard/components/property/PropertyOfferOverview.vue";

const router = useRouter();
const route = useRoute();
const renovation = ref<IRenovation | null>(null);
const activeNav = ref<string>((route.query.page ?? "Overview") as string);
const { requiresLicense, isOperator } = useAuthStore();
const canViewPermits = requiresLicense || isOperator;
const navNotifications = ref<string[]>([]);
load();

function load() {
  navNotifications.value = [];
  axios.get(`renovations/${route.params.id}/view`).then(({ data }) => {
    if (
      data.permits &&
      data.permits.some((p: IRenovationPermit) => p.status === "pending")
    ) {
      navNotifications.value.push("Permits");
    }
    renovation.value = data;
  });
}

function switchTab(tab: string): void {
  activeNav.value = tab;
  setTimeout(() => {
    // Change route query param without a noticeable reload
    router.push({ query: { ...route.query, page: tab } });
  });
}
</script>
