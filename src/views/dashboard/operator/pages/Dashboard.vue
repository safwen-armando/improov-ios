<template>
  <div class="mt-5">
    <div v-if="!renovationOffer">
      <div class="font-semibold mb-3 sm:text-base">Property Offer (0)</div>
      <div
        class="p-7 sm:p-10 bg-white/50 text-center rounded-lg border-dashed border-2 border-gray-300"
      >
        <Logo class="grayscale sm:text-4xl" img-class="sm:w-14 sm:h-16" />
      </div>
    </div>
    <PropertyOfferOverview
      v-else
      :renovation="renovationOffer"
      @on:decline="handleAction('decline')"
      @on:accept="handleAction('accept')"
    />

    <div v-for="(detail, index) of actionCardDetails" class="my-5" :key="index">
      <ActionCard
        :disabled="detail.disabled"
        :title="detail.title"
        :subtitle="detail.subtitle"
        :type="detail.type as actionCardTypes"
        no-action
        @click="detail.onClick"
      />
    </div>
    <div
      class="border border-dashed border-primary-800 font-semibold text-primary-800 flex justify-center items-center p-4 rounded-md bg-white mt-10"
    >
      View your closed properties (0)
    </div>
  </div>
</template>
<script setup lang="ts">
import ActionCard, { type actionCardTypes } from "@/components/ActionCard.vue";
import Logo from "@/components/Logo.vue";
import { useRouter } from "vue-router";
import axios from "axios";
import { inject, onUnmounted, reactive, ref } from "vue";
import type { TAlert } from "@/models/generic";
import type { IRenovation } from "@/models/property";
import PropertyOfferOverview from "@/views/dashboard/components/property/PropertyOfferOverview.vue";

const router = useRouter();
const alert = inject("alert") as TAlert;
const renovationOffer = ref<IRenovation | null>(null);
const actionCardDetails = reactive([
  {
    title: "Properties to Walk",
    subtitle: "Paperwork and process are still going",
    type: "orange-bg",
    disabled: true,
    names: ["needs-walk"],
    onClick: () =>
      router.push({ name: "renovations", params: { stage_id: 1 } }),
  },
  {
    title: "Under Construction",
    subtitle: "Closed properties and ready for selling",
    type: "primary-bg",
    names: ["under-construction"],
    disabled: true,
    onClick: () => {},
  },
]);
const interval = setInterval(getPropertyOffers, 5000);

getRenovationTallies();
getPropertyOffers();
onUnmounted(() => clearInterval(interval));

async function handleAction(action: "accept" | "decline") {
  if (action === "accept") {
    await axios.post(
      `/renovations/${renovationOffer.value?.renovation_id}/accept-offer`,
    );
    alert('Property added to you "Under Construction" list.', "success");
  } else if (action === "decline") {
    await axios.post(
      `/renovations/${renovationOffer.value?.renovation_id}/decline-offer`,
    );
  }

  renovationOffer.value = null;
  getRenovationTallies();
}

function getPropertyOffers() {
  if (renovationOffer.value !== null) {
    return;
  }

  // @ts-ignore
  axios.get("renovations/offer", { cache: false }).then(({ data }) => {
    renovationOffer.value = data || null;
  });
}

function getRenovationTallies(): void {
  // @ts-ignore Object literal may only specify known properties, and 'cache' does not exist in type 'AxiosRequestConfig<any>'
  axios.get("renovations/tallies", { cache: false }).then(({ data }) => {
    actionCardDetails.forEach((m) => {
      m.disabled = !m.names.some((n) => data[n] > 0);
    });
  });
}
</script>
<style scoped lang="scss"></style>
