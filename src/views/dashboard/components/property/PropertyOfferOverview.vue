<template>
  <div>
    <div v-if="isOfferView" class="mb-2 text-sm">
      {{ e("new-property-offer") }}
    </div>
    <PropertyContainer
      :class="noGutters ? '' : 'px-3'"
      :address="renovation.address_raw"
      :renovation="renovation"
      :btn-accept-text="e('interested')"
      :price-label="isOperator ? e('purchase-price') : e('project-revenue')"
      :is-busy="isBusy"
      :price="price"
      :show-actions="isOfferView"
      @on:accept="acceptOffer"
      @on:decline="showDeclineModal = true"
    >
      <div class="text-gray-500 space-y-2 my-3">
        <template v-if="isOperator">
          <div class="text-xl text-black font-medium">
            {{ e("about-this-investment") }}
          </div>
          <div class="flex justify-between items-center">
            <div>{{ e("arv") }}</div>
            <div class="font-semibold">
              {{
                moneyFormat(
                  (renovation as IOperatorRenovation).after_repair_value,
                )
              }}
            </div>
          </div>
          <div class="flex justify-between items-center">
            <div>{{ e("est-repairs") }}</div>
            <div class="font-semibold">
              {{
                moneyFormat(
                  (renovation as IOperatorRenovation).repair_costs_estimated,
                )
              }}
            </div>
          </div>
        </template>
        <template v-else>
          <div class="text-lg text-black font-medium">
            {{ e("important-dates") }}
          </div>
          <div class="text-gray-500 space-y-2 my-3 text-sm">
            <div class="flex justify-between items-center !hidden">
              <div>{{ e("walkthrough-date") }}</div>
              <div class="font-semibold">
                {{
                  formatDate((renovation as IContractorRenovation).walk_date)
                }}
              </div>
            </div>
            <DateView :dates="(renovation as IContractorRenovation).job_days" />
          </div>
          <div v-if="showSows" class="border-gray-200 border-2 rounded-md">
            <Expandable class="p-2 md:p-4">
              <div class="flex justify-between items-center">
                <div class="text-black font-bold md:text-lg sm:text-sm">
                  {{ e("scope-of-work") }}
                </div>
              </div>
              <div class="scrollbar-thin overflow-y-auto">
                <div
                  v-for="(tasks, space, i) in (
                    renovation as IContractorRenovation
                  ).sows"
                  :key="i"
                  class="py-2.5 last:border-b-0 border-b"
                >
                  <div class="font-bold">{{ space }}</div>
                  <ul
                    class="marker:text-primary-500 list-disc ps-5 space-y-2 text-sm text-gray-700 listable overflow-hidden"
                  >
                    <li v-for="(task, j) in tasks" :key="j" v-html="task" />
                  </ul>
                </div>
              </div>
            </Expandable>
          </div>
        </template>
      </div>
    </PropertyContainer>

    <template v-if="contractPath !== null">
      <PdfViewer
        :src="contractPath"
        confirm-text="Accept And Sign"
        @on:cancel="contractPath = null"
        @on:confirm="() => signature.openModal()"
      />
      <SignatureModal
        ref="signature"
        type="signature"
        title="Signature Modal"
        @on:confirm="sign"
      />
    </template>

    <ConfirmationModal
      v-if="isOfferView"
      :msg="e('renovation-offer-decline-confirm-msg')"
      :show="showDeclineModal"
      @on:confirm="emitAction"
      @on:close="showDeclineModal = false"
    />
  </div>
</template>
<script setup lang="ts">
import { inject, type Ref, ref } from "vue";
import { moneyFormat } from "@/helpers/money";
import PropertyContainer from "@/views/dashboard/components/property/PropertyContainer.vue";
import ConfirmationModal from "@/components/ConfirmationModal.vue";
import type {
  IContractorRenovation,
  IOperatorRenovation,
  IRenovation,
} from "@/models/property";
import { useAuthStore } from "@/stores/auth";
import { formatDate } from "@/helpers/dateFormat";
import Expandable from "@/components/Expandable.vue";
import PdfViewer from "@/components/PdfViewer.vue";
import axios from "axios";
import SignatureModal from "@/components/signature/SignatureModal.vue";
import type { TAlert } from "@/models/generic.ts";
import { e } from "@/models/lang.ts";
import { useRouter } from "vue-router";
import DateView from "@/views/dashboard/components/property/components/DateView.vue";

const emit = defineEmits<{
  (e: "on:decline"): void;
  (e: "on:accept"): void;
}>();

const props = defineProps<{
  renovation: IContractorRenovation | IOperatorRenovation | IRenovation;
  noGutters?: boolean;
}>();

const router = useRouter();
const { isOperator } = useAuthStore();
const showSows = ref<boolean>(false);
const signature = ref() as Ref<{ openModal: () => void }>;
const showDeclineModal = ref<boolean>(false);
const contractPath = ref<string | null>(null);
const isBusy = ref<boolean>(false);
const alert = inject("alert") as TAlert;
const isOfferView = props.renovation.address_raw === null;

const price = isOperator
  ? null
  : getRevenueSum(props.renovation as IContractorRenovation);

function acceptOffer(): void {
  if (isOperator) {
    emit("on:accept");
    return;
  }

  // Force a contractor to view SOWs before accepting offer.
  if (showSows.value === false) {
    showSows.value = true;
    return;
  }

  isBusy.value = true;
  axios
    .get(
      `/renovations/${props.renovation.renovation_id}/renovation-offer-contract`,
    )
    .then(({ data }) => {
      contractPath.value = data;
    })
    .finally(() => (isBusy.value = false));
}

async function sign(data: { initial: string; signature: string }) {
  await axios.post(`renovations/${props.renovation.renovation_id}/contracts`, {
    signature: data.signature,
    initial: data.initial,
    contract_path: contractPath.value,
  });

  contractPath.value = null;
  alert(e("renovation-offer-signed-confirm-msg"), "success");
  await router.push({
    name: "task",
    params: { renovation_id: props.renovation.renovation_id },
  });
}

function getRevenueSum(renovation: IContractorRenovation): number {
  let amount = 0.0;
  renovation.revenue.forEach((revenue) => (amount += revenue.amount));

  return amount;
}

function emitAction() {
  showDeclineModal.value = false;
  emit("on:decline");
}
</script>
