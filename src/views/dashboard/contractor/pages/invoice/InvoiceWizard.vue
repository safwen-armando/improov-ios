<script setup lang="ts">
import Button from '@/components/Form/Button.vue';
import { computed, inject, ref } from 'vue';
import axios from 'axios';
import type { CalendarTitleId, IRoomPictureRequirement } from '@/models/property.ts';
import type { ILabor } from '@/models/invoice.ts';
import { moneyFormat } from '@/helpers/money.ts';
import BudgetBreakdown from '@/views/dashboard/components/BudgetBreakdown.vue';
import { e } from '@/models/lang.ts';
import PdfViewer from '@/components/PdfViewer.vue';
import type { IDashboardManager, TAlert } from '@/models/generic.ts';
import Modal from '@/components/Modal.vue';
import { Throttle } from '@/helpers/throttle.ts';
import type { CalendarTitle } from '@/models/calendar.ts';
import Separator from '@/components/Separator.vue';

const emit = defineEmits<{
  (e: 'on:picture-collect', pictureRequirement: IRoomPictureRequirement[]): void;
}>();

const props = defineProps<{
  renovationId: number;
  // If no calendar title id is passed all invoice are listed.
  calendarTitleId?: number;
}>();

type InvoicePreviewResponse = {
  invoice_id: number;
  invoice_path: string;
};

const toast = inject('alert') as TAlert;
const manager = inject('dashboard-manager') as IDashboardManager;
const submitAfter = ref<string | null>(null);
const cantSubmit = computed(() => submitAfter.value !== null);
const isBusy = ref<boolean>(false);
const invoiceables = ref<Record<CalendarTitleId, ILabor[]>>({});
const showingBreakdownFor = ref<number | null>(null);
const invoicePreviewResponse = ref<InvoicePreviewResponse | null>(null);
const hasInvoiceable = ref<boolean>(false);
const showInvoice = ref(false);
const calendarTitles = ref<Record<CalendarTitleId, CalendarTitle>>({});
const throttle = Throttle.atInterval(checkInvoiceSubmissionTime, 60000); // Check every minute

throttle.run();
getInvoiceables();

function getInvoiceables() {
  // @ts-ignore Object literal may only specify known properties, and 'cache' does not exist in type
  axios.get(`renovations/${props.renovationId}/get-daily-invoice`, { cache: false }).then(({ data }) => {
    // If there is no data (i.e., no new invoice), simply return early and take no further action.
    if (!data) {
      hasInvoiceable.value = false;
      invoiceables.value = {};
      manager.onNavClick('invoices'); // reset click event if any
      manager.removeNotification('invoices');
      return;
    }

    invoiceables.value = data;
    hasInvoiceable.value = true;

    // Contract has multiple trades. We need to separate each invoice by its trade.
    axios.get('calendar-titles').then(({ data }) => (calendarTitles.value = data));

    // Update the navigation behavior for the "invoices" menu item:
    // - By default, clicking the navigation item redirects the user to the invoices page.
    // - When a new invoice is present, the navigation item instead triggers an alert and opens a modal
    //   showing all invoiceable options. Subsequent clicks will redirect to the invoices page as expected.
    manager.onNavClick('invoices', onNavClick);

    // Add a notification badge to the "invoices" menu item to alert the user of new invoices.
    manager.setNotifications('invoices');
  });
}

function onNavClick() {
  // If the invoice modal is already shown (indicated by `showInvoice.value`), redirect to the invoices page.
  if (showInvoice.value) {
    manager.navigateTo('invoices'); // Redirect to the invoices page.
    return true; // Indicates the default navigation behavior should occur.
  }

  // Otherwise, display the invoice modal for the first click and prevent redirection.
  showInvoice.value = true; // show modal.

  return false; // Prevent the default navigation behavior.
}

function checkInvoiceSubmissionTime(): void {
  if (Object.keys(invoiceables.value).length > 0) {
    throttle.stop();
    return;
  }

  // Get current time in user's local timezone
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  // Convert 4 PM CST to local time
  const cstOffset = -6; // CST is UTC-6
  const localOffset = now.getTimezoneOffset() / -60;
  const offsetDifference = localOffset - cstOffset;

  let localSubmissionHour = 16 + offsetDifference;

  // Normalize hour if it goes over 24 or under 0
  if (localSubmissionHour >= 24) localSubmissionHour -= 24;
  if (localSubmissionHour < 0) localSubmissionHour += 24;

  // Determine if submission is allowed
  const canSubmit = currentHour > localSubmissionHour || (currentHour === localSubmissionHour && currentMinute >= 0);

  if (canSubmit) {
    submitAfter.value = null;
    throttle.stop();
    return;
  }

  // Create a Date object for the submission time
  const submissionTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), localSubmissionHour, 0);

  // Format time in a localized manner
  submitAfter.value = submissionTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function sumArray(arr: number[]): number {
  return arr.reduce((partialSum, a) => partialSum + a, 0);
}

function createDraftInvoice(calendarTittleId: number) {
  isBusy.value = true;

  axios
    // @ts-ignore Object literal may only specify known properties, and 'cache' does not exist in type
    .get(
      `renovations/${props.renovationId}/check-picture-requirement/${calendarTittleId}?generate-invoice-draft=true`,
      // @ts-ignore Object literal may only specify known properties, and 'cache' does not exist in type 'AxiosRequestConfig<any>'.
      { cache: false }
    )
    .then(({ data }) => (invoicePreviewResponse.value = data))
    .catch(({ data }) => {
      // Check if all rooms have pictures or prompt them to take some
      const recaptures = (data as IRoomPictureRequirement[]).filter((p) => p.severity >= 2);
      if (recaptures.length > 0) {
        emit('on:picture-collect', recaptures);
        return;
      }
    })
    .finally(() => (isBusy.value = false));
}

function submitInvoice() {
  axios
    .post(`renovations/${props.renovationId}/submit-invoice`, invoicePreviewResponse.value)
    .then(() => {
      getInvoiceables();
      showInvoice.value = false;
      toast(e('invoice-submitted-for-review'), 'success');
    })
    .finally(() => (invoicePreviewResponse.value = null));
}
</script>

<template>
  <Modal v-if="hasInvoiceable" :show="showInvoice" @on:close="showInvoice = false" :title="e('submit-invoice')">
    <template v-for="([calTitleId, invoiceable], i) in Object.entries(invoiceables)" :key="i">
      <template v-for="(titleId, j) in [Number(calTitleId)]" :key="`${i}${j}`">
        <template v-if="calendarTitleId === undefined || calendarTitleId === titleId">
          <Separator v-if="Object.keys(invoiceables).length > 1" class="text-sm font-semibold">
            {{ e('invoice-for', { trade_name: calendarTitles[titleId]?.name }) }}
          </Separator>

          <div
            class="p-2 bg-lime-500/10 rounded-xl border"
            :class="{ '!bg-yellow-500/10 border-yellow-600': cantSubmit }"
          >
            <div class="mb-1 flex justify-between items-center">
              <div>
                <span class="font-semibold text-lg text-gray-800">
                  {{ moneyFormat(sumArray(invoiceable.map((m) => m.amount)) ?? 0) }}
                </span>
                <p class="text-xs text-gray-500">{{ e('invoiceable-amount') }}</p>
              </div>
              <button class="text-xs font-semibold" @click="showingBreakdownFor = showingBreakdownFor === i ? null : i">
                {{ e('show-breakdown') }}
              </button>
            </div>

            <BudgetBreakdown
              v-if="showingBreakdownFor === i"
              :invoiceables="invoiceable"
              class="text-sm rounded mb-2"
            />

            <Button class="w-full" :loading="isBusy" @click="() => createDraftInvoice(titleId)" :disabled="!cantSubmit">
              <span>{{ e('submit-invoice') }}</span>
            </Button>

            <div v-if="submitAfter" class="text-yellow-700 font-semibold text-xs text-center mt-0.5">
              {{ e('invoice-submit-time-warning', { hour: submitAfter }) }}
            </div>
          </div>
        </template>
      </template>
    </template>
  </Modal>
  <template v-if="invoicePreviewResponse">
    <PdfViewer
      :src="invoicePreviewResponse.invoice_path"
      @on:cancel="invoicePreviewResponse = null"
      @on:confirm="submitInvoice"
    />
  </template>
</template>

<style scoped></style>
