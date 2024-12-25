<template>
  <div class="p-2">
    <h1
      class="block text-3xl font-bold text-gray-800 sm:text-4xl md:text-5xl mt-4 mb-2"
    >
      {{ e("hi-name", { name: user!.first_name }) }}
    </h1>

    <Permit
      class="mt-5 px-2 sm:px-0"
      v-if="outstandingPermits !== null"
      :address="outstandingPermits.address_raw"
      :renovation-id="outstandingPermits.id"
      :declined="outstandingPermits.decline_reason"
      @on:permit-uploaded="getOutstandingPermit"
    />
    <div v-else-if="renovationOffer" class="px-2 pb-10">
      <PropertyOfferOverview
        :renovation="renovationOffer"
        @on:decline="declineOffer"
      />
    </div>
    <div
      v-else-if="activeRenovations === null || activeRenovations.length === 0"
      class="mt-10"
    >
      <div class="font-semibold mb-3 sm:text-base">
        {{ e("property-offer", { count: 0 }) }}
      </div>
      <div
        class="p-7 sm:p-10 bg-white/50 text-center rounded-lg border-dashed border-2 border-gray-300"
      >
        <Logo class="grayscale sm:text-4xl" img-class="sm:w-14 sm:h-16" />
      </div>
    </div>

    <div class="mt-10">
      <div
        v-for="(
          { id, address, image, calendar_titles }, i
        ) in activeRenovations"
        :key="i"
        class="flex rounded-xl items-center gap-x-3 bg-primary-800 mb-3 p-2"
      >
        <img class="rounded-full size-14" :src="image.path" alt="Avatar" />
        <div class="flex items-center gap-x-4 flex-1">
          <div class="grow">
            <h3 class="font-semibold text-gray-100">
              {{ address.street_address }}
            </h3>
            <p class="text-xs uppercase text-gray-300">
              {{ address.locality }}, {{ address.state!.abbreviation }}
              {{ address.zip }}
            </p>
            <div
              class="flex max-sm:flex-col gap-1 mt-1 text-gray-100 gap-x-3 mb-1"
            >
              <RouterLink
                v-for="calendarTile in calendar_titles"
                :key="calendarTile.id"
                :to="{
                  name: 'task',
                  params: {
                    renovation_id: id,
                    calendar_title_id: calendarTile.id,
                  },
                }"
                class="bg-primary-300 rounded-full px-3 py-1.5 w-full shadow-lg text-center"
              >
                {{ calendarTile.name }}
              </RouterLink>

              <!--              <button class="bg-black rounded-full px-3 py-1.5 w-full shadow-lg">{{ e('open-map') }}</button>-->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import Logo from "@/components/Logo.vue";
import axios from "axios";
import { inject, onUnmounted, ref } from "vue";
import Permit from "@/views/dashboard/contractor/pages/permit/Permit.vue";
import type { IContractorRenovation, Image } from "@/models/property";
import { useAuthStore } from "@/stores/auth";
import PropertyOfferOverview from "@/views/dashboard/components/property/PropertyOfferOverview.vue";
import { e } from "@/models/lang.ts";
import type { IDashboardManager } from "@/models/generic.ts";
import type { IAddress } from "@/models/address.ts";
import { Throttle } from "@/helpers/throttle.ts";
import type { CalendarTitle } from "@/models/calendar.ts";

type ActiveRenovationData = {
  id: number;
  property_id: number;
  address: Partial<IAddress>;
  image: Image;
  calendar_titles: CalendarTitle[];
};

type OutstandingPermits = {
  address_raw: string;
  id: number;
  decline_reason: string | null;
};

const { requiresLicense, user } = useAuthStore();
const manager = inject("dashboard-manager") as IDashboardManager;
const renovationOffer = ref<IContractorRenovation | null>(null);
const activeRenovations = ref<ActiveRenovationData[] | null>(null);
const outstandingPermits = ref<OutstandingPermits | null>(null);
const offerFetchInterval = Throttle.atInterval(getPropertyOffers, 60 * 1000); // try to fetch offer every 1 mins.

getActiveRenovations();
getOutstandingPermit();

onUnmounted(offerFetchInterval.stop.bind(offerFetchInterval));

/**
 * Fetches active renovations for the user and updates the view accordingly.
 *
 * This function sends an HTTP GET request to retrieve active renovations, updates the `activeRenovations` state,
 * and manages the navigation bar based on whether active renovations are available.
 */
function getActiveRenovations() {
  /**
   * Removes specific navigation items from the UI.
   * This is typically done when no active renovations are available.
   */
  const removeNav = () =>
    manager.addHidden(["renovations", "calendar", "invoices"]);

  // Send a GET request to fetch active renovations, disabling cache for a fresh response.
  axios
    // @ts-ignore Object literal may only specify known properties, and 'cache' does not exist
    .get("renovations/active", { cache: false })
    .then(({ data }) => {
      // Update the reactive `activeRenovations` state with the fetched data.
      activeRenovations.value = data;

      // If no active renovations are available, remove specific navigation items then check if contractor has an offer.
      if (data.length === 0) {
        offerFetchInterval.run();
        removeNav();
      } else {
        offerFetchInterval.stop();
      }
    })
    .catch(removeNav); // Handle errors by removing the navigation items.
}

async function declineOffer(): Promise<void> {
  await axios.post(
    `/renovations/${renovationOffer.value?.renovation_id}/decline-offer`,
  );
  renovationOffer.value = null;
  getOutstandingPermit();
}

function getOutstandingPermit(): void {
  if (!requiresLicense) {
    return;
  }

  axios
    // @ts-ignore
    .get("/renovations/get-outstanding-permits", { cache: false })
    .then(({ data }) => {
      outstandingPermits.value = Object.keys(data).length > 0 ? data : null;
    });
}

function getPropertyOffers() {
  if (renovationOffer.value !== null || outstandingPermits.value !== null) {
    return;
  }

  // @ts-ignore
  axios.get("/renovations/offer", { cache: false }).then(({ data }) => {
    if (!data) {
      renovationOffer.value = null;
      return;
    }

    offerFetchInterval.stop();
    renovationOffer.value = data;
    // Prepare contract.
    axios.get(`/renovations/${data.renovation_id}/renovation-offer-contract`);
  });
}
</script>
<style scoped lang="scss"></style>
