<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-8 pb-10">
    <div class="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-5 flex-wrap">
      <div class="w-full bg-primary-200/35 rounded-lg p-3 md:p-5 space-y-2 shadow-sm">
        <div class="w-full flex justify-between items-center gap-5 flex-wrap">
          <h2 class="text-primary-500 text-sm">Grand Total Estimate</h2>
          <button class="text-xs text-primary-800">
            <FontAwesomeIcon icon="fa-solid fa-info-circle" class="size-4" />
          </button>
        </div>
        <p class="text-lg font-semibold">$100,400.00</p>
      </div>

      <div class="w-full bg-primary-200/35 rounded-lg p-3 md:p-5 space-y-2 shadow-sm">
        <div class="w-full flex justify-between items-center gap-5 flex-wrap">
          <h2 class="text-primary-500 text-sm">Grand Total Actual</h2>
          <button class="text-xs text-primary-800">
            <FontAwesomeIcon icon="fa-solid fa-info-circle" class="size-4" />
          </button>
        </div>
        <p class="text-lg font-semibold">$100,344.20</p>
      </div>
    </div>

    <!-- trades -->
    <section class="w-full space-y-4 max-w-4xl">
      <div v-for="phase in phases" :key="phase.name" class="space-y-3 mb-6 pb-4 border-b border-gray-100">
        <div class="w-full flex justify-between items-center gap-5 flex-wrap mb-2">
          <h2 class="text-gray-700 text-base font-semibold tracking-tight">{{ phase.name }}</h2>
          <button
            @click="phase.showDetails = !phase.showDetails"
            class="text-xs flex items-center gap-2 px-2 py-1 rounded hover:bg-primary-50 transition-colors"
          >
            <span class="text-primary-800">
              {{ phase.showDetails ? 'Less Details' : 'More Details' }}
            </span>
            <FontAwesomeIcon :icon="phase.showDetails ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'" class="size-3" />
          </button>
        </div>
        <div class="space-y-2 md:space-y-4">
          <div class="space-y-1 -pb-5">
            <div v-show="phase.showDetails" class="w-full flex justify-start items-center gap-8 mb-1">
              <div class="space-y-0.5">
                <p class="text-xxs text-gray-500">Expected Total</p>
                <p class="text-sm font-medium">$ {{ getPhaseTotal(phase.trades, 'expected') }}</p>
              </div>
              <div class="space-y-0.5">
                <p class="text-xxs text-gray-500">Actual Total</p>
                <p class="text-sm font-medium">$ {{ getPhaseTotal(phase.trades, 'actual') }}</p>
              </div>
            </div>
          </div>
          <div class="space-y-3 md:space-y-4">
            <Accordion
              v-for="trade in phase.trades"
              :key="trade.name"
              class="rounded-lg shadow-sm border border-gray-100"
            >
              <template #title>
                <div class="space-y-2">
                  <span class="text-sm">{{ trade.name }}</span>
                  <div v-show="phase.showDetails" class="w-full flex justify-start items-center gap-8">
                    <div class="space-y-1">
                      <p class="text-xxs text-gray-500">Expected</p>
                      <p class="text-sm">$ {{ trade.expectedLabor }}</p>
                    </div>
                    <div class="space-y-1">
                      <p class="text-xxs text-gray-500">Actual</p>
                      <p class="text-sm">$ {{ trade.actualLabor }}</p>
                    </div>
                  </div>
                </div>
              </template>
              <template #content>
                <div class="space-y-4 text-sm">
                  <div class="grid grid-cols-10 gap-5">
                    <div class="col-span-3">
                      <span class="block text-xs text-gray-500">Est Labor:</span>
                      <span class="block text-sm font-medium">{{ moneyFormat(trade.expectedLabor) }}</span>
                    </div>
                    <!-- End Col -->

                    <div class="col-span-3">
                      <span class="block text-xs text-gray-500 dark:text-neutral-500">Est Material:</span>
                      <span class="block text-sm font-medium">{{ moneyFormat(trade.expectedMaterial) }}</span>
                    </div>
                    <!-- End Col -->

                    <div class="col-span-4">
                      <span class="block text-xs text-gray-500 dark:text-neutral-500 text-right">Total</span>
                      <div class="text-right">
                        <button
                          @click="showInvoiceListModal('Material', trade.name)"
                          class="inline text-primary-600 hover:text-primary-700 underline font-medium px-1 py-0.5 rounded hover:bg-primary-50 transition-colors"
                        >
                          {{ moneyFormat(trade.expectedLabor + trade.expectedMaterial) }}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div class="grid grid-cols-10 gap-5">
                    <div class="col-span-3">
                      <span class="block text-xs text-gray-500">Actual Labor:</span>
                      <span class="block text-sm font-medium">{{ moneyFormat(trade.actualLabor) }}</span>
                    </div>
                    <!-- End Col -->

                    <div class="col-span-3">
                      <span class="block text-xs text-gray-500 dark:text-neutral-500">Actual Material:</span>
                      <span class="block text-sm font-medium">{{ moneyFormat(trade.actualMaterial) }}</span>
                    </div>
                    <!-- End Col -->

                    <div class="col-span-4">
                      <span class="block text-xs text-gray-500 dark:text-neutral-500 text-right">Total</span>
                      <div class="text-right">
                        <button
                          @click="showInvoiceListModal('Material', trade.name)"
                          class="inline text-primary-600 hover:text-primary-700 underline font-medium px-1 py-0.5 rounded hover:bg-primary-50 transition-colors"
                        >
                          {{ moneyFormat(trade.actualLabor + trade.actualMaterial) }}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </Accordion>
            <div class="pt-1">
              <Button
                @click="showAddTradeModal = true"
                size="md"
                class="text-xs bg-transparent !text-primary-500 font-normal"
              >
                <FontAwesomeIcon icon="fa-light fa-plus" class="size-3" />
                Add Trade
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- other expenses -->
    <section class="w-full space-y-2 max-w-4xl">
      <h2 class="text-gray-500 text-sm">Other Expenses</h2>
      <div class="space-y-3 md:space-y-4 mt-2">
        <Accordion v-for="expense in expenses" :key="expense.name" class="rounded-lg shadow-sm border border-gray-100">
          <template #title>
            <div class="w-full inline-flex justify-between items-center gap-2">
              <span class="text-sm">{{ expense.name }}</span>
              <p v-show="showDetails" class="text-xs text-gray-500">
                $
                <span class="text-sm text-gray-800 font-medium">
                  {{ getTotal(expense.items) }}
                </span>
              </p>
            </div>
          </template>

          <template #content>
            <div class="space-y-4 text-xs">
              <div v-for="item in expense.items" :key="item.name" class="flex justify-between items-center">
                <span class="text-gray-600">{{ item.name }}</span>
                <div class="flex items-center gap-2">
                  <span>$ {{ item.amount }}</span>
                  <button class="text-gray-400 hover:text-gray-600">
                    <FontAwesomeIcon icon="fa-solid fa-info-circle" class="size-3" />
                  </button>
                </div>
              </div>

              <Button size="md" class="text-xs bg-transparent !text-primary-500 font-normal">
                <FontAwesomeIcon icon="fa-light fa-plus" class="size-3" />
                Add Item
              </Button>
            </div>
          </template>
        </Accordion>
      </div>
      <div class="pt-1">
        <Button size="md" class="text-xs bg-transparent !text-primary-500 font-normal">
          <FontAwesomeIcon icon="fa-light fa-plus" class="size-3" />
          Add Category
        </Button>
      </div>
    </section>
  </div>

  <!-- Add trade modal -->
  <Modal
    modal-class="max-w-lg mx-auto"
    no-gutters
    :show="showAddTradeModal"
    @on:close="showAddTradeModal = false"
    :is-closable="false"
    title="Add Trade"
  >
    <template #title>
      <div class="w-full p-2 md:p-5 bg-gray-50 rounded-t-xl flex justify-between items-start">
        <div class="space-y-1">
          <h2 class="font-semibold">Add Trade</h2>
          <p class="text-sm text-gray-500">Add a new trade to the budget</p>
        </div>

        <button
          @click="showAddTradeModal = false"
          class="text-gray-500 hover:text-gray-700 bg-white rounded-full p-1 size-6 flex justify-center items-center"
        >
          <FontAwesomeIcon icon="fa-light fa-xmark" class="size-4" />
        </button>
      </div>
    </template>
    <div class="space-y-4 p-3 md:p-5">
      <form class="w-full space-y-4" action="">
        <div class="space-y-1">
          <label for="trade-name" class="text-sm text-gray-500">Trade Work</label>
          <SelectInput class="border" v-model="newTrade.tradeWork" label="Trade Name" :options="tradeWorks" />
        </div>
        <div class="space-y-1">
          <label for="trade-name" class="text-sm text-gray-500">Name</label>
          <Input class="border" v-model="newTrade.name" />
        </div>
        <div class="w-full flex justify-end pt-6">
          <Button @click="showAddTradeModal = false" size="md" class="text-sm px-4" primary>Add Trade</Button>
        </div>
      </form>
    </div>
  </Modal>

  <!-- Edit invoice modal -->
  <Modal
    modal-class="max-w-lg mx-auto"
    no-gutters
    :show="showAddInvoiceModal"
    @on:close="showAddInvoiceModal = false"
    :is-closable="false"
    title="Add Invoice"
  >
    <template #title>
      <div class="w-full p-2 md:p-5 bg-gray-50 rounded-t-xl flex justify-between items-start">
        <div class="space-y-1">
          <h2 class="font-semibold capitalize">Add Actual {{ invoiceType }} Invoice</h2>
          <p class="text-sm text-gray-500">{{ invoiceTrade }}</p>
        </div>

        <button
          @click="showAddInvoiceModal = false"
          class="text-gray-500 hover:text-gray-700 bg-white rounded-full p-1 size-6 flex justify-center items-center"
        >
          <FontAwesomeIcon icon="fa-light fa-xmark" class="size-4" />
        </button>
      </div>
    </template>
    <div class="space-y-4 p-3 md:p-5">
      <form class="w-full space-y-4" action="">
        <div class="w-full pb-2">
          <template v-if="readOnly">
            <div class="w-auto max-w-80 h-80 object-cover rounded-lg overflow-hidden pb-2 border">
              <img :src="newInvoice.image" alt="invoice" class="w-full h-full object-cover" />
            </div>
          </template>
          <template v-else>
            <FileUploader minimal :allow-photo="false" accept="image/*" placeholder="Upload Receipt Photo" />
          </template>
        </div>

        <div class="space-y-1">
          <label for="trade-name" class="text-sm text-gray-500">Amount</label>
          <Input :readonly="readOnly" class="border" v-model="newInvoice.amount" type="number" />
        </div>

        <div class="space-y-1">
          <label for="trade-name" class="text-sm text-gray-500">description</label>
          <TextArea :readonly="readOnly" class="border" v-model="newInvoice.description" />
        </div>

        <div class="w-full flex justify-end pt-6">
          <template v-if="readOnly">
            <div class="w-full flex justify-between items-center gap-2">
              <Button
                @click="readOnly = false"
                size="lg"
                class="text-sm px-6 border-none bg-primary-500/10 hover:bg-primary-500/30"
                is-outline
                primary
              >
                <FontAwesomeIcon icon="fa-light fa-pencil-alt" class="size-4 mr-2" />
                Edit</Button
              >
              <Button
                @click="() => deleteInvoice(newInvoice)"
                is-outline
                size="lg"
                class="text-sm px-6 border-none bg-red-500/10 hover:bg-red-500/30"
                red
              >
                <FontAwesomeIcon icon="fa-light fa-trash-can" class="size-4 mr-2" />
                Delete
              </Button>
            </div>
          </template>
          <template v-else>
            <Button @click="() => saveInvoice(!!newInvoice.id)" size="md" class="text-sm px-4" primary
              >Save Receipt</Button
            >
          </template>
        </div>
      </form>
    </div>
  </Modal>

  <!-- Actual Labor -->
  <Modal
    modal-class="max-w-4xl mx-auto"
    no-gutters
    :show="showActualLaborModal"
    @on:close="showActualLaborModal = false"
    :is-closable="false"
    title="Actual"
  >
    <template #title>
      <div class="w-full p-2 md:p-5 bg-gray-50 rounded-t-xl flex justify-between items-start">
        <div class="space-y-1">
          <h2 class="font-semibold">Actual {{ invoiceType }}</h2>
          <p class="text-sm text-gray-500">{{ invoiceTrade }}</p>
        </div>

        <button
          @click="showActualLaborModal = false"
          class="text-gray-500 hover:text-gray-700 bg-white rounded-full p-1 size-6 flex justify-center items-center"
        >
          <FontAwesomeIcon icon="fa-light fa-xmark" class="size-4" />
        </button>
      </div>
    </template>
    <div class="space-y-4 p-3 md:p-5 min-h-60">
      <div class="w-full flex justify-between items-center">
        <h2 class="text-sm">Receipt History</h2>
        <button @click="() => showInvoiceForm(invoiceType, emptyInvoice, false)" class="text-sm text-primary-500">
          Add Invoice
        </button>
      </div>

      <div class="w-full grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        <div
          role="button"
          @click="showInvoiceForm(invoiceType, invoice, true)"
          v-for="invoice in invoices"
          :key="invoice.image"
          class="w-full space-y-1"
        >
          <div class="w-full max-h-96 h-auto object-contain rounded-lg overflow-hidden">
            <img :src="invoice.image" alt="invoice" class="w-full h-full object-cover" />
          </div>
          <div class="flex justify-between items-center px-1">
            <p class="text-xs text-gray-500">{{ invoice.date }}</p>
            <button @click.stop="deleteInvoice(invoice)" class="text-red-500 hover:text-red-700">
              <FontAwesomeIcon icon="fa-light fa-trash-can" class="size-4" />
            </button>
          </div>

          <p class="text-sm font-medium">$ {{ invoice.amount }}</p>
          <Button
            @click.stop="() => showInvoiceForm(invoiceType, invoice, false)"
            class="text-sm !p-0 border-none bg-transparent !text-primary-500 font-normal"
            >Edit</Button
          >
        </div>
      </div>
    </div>
  </Modal>

  <ConfirmationModal
    :show="showConfirmationModal"
    :msg="confirmationMessage"
    title="Delete Invoice"
    @on:close="showConfirmationModal = false"
    @on:confirm="confirmCallback"
    confirm-text="Delete"
  >
    <template #title>
      <h2 class="text-sm">Delete Invoice</h2>
    </template>
    <template #content>
      <p class="text-sm">Are you sure you want to delete this invoice?</p>
    </template>
    <template #footer>
      <Button size="md" class="text-sm px-4" primary>Delete Invoice</Button>
    </template>
  </ConfirmationModal>
</template>

<script setup lang="ts">
import Accordion from '@/components/Accordion.vue';
import Button from '@/components/Form/Button.vue';
import Input from '@/components/Form/Input.vue';
import SelectInput from '@/components/Form/SelectInput.vue';
import Modal from '@/components/Modal.vue';
import FileUploader from '@/components/Form/fileUploader/FileUploader.vue';
import ConfirmationModal from '@/components/ConfirmationModal.vue';
import TextArea from '@/components/Form/TextArea.vue';
import { ref, reactive } from 'vue';
import { moneyFormat } from '@/helpers/money.ts';

type InvoiceResponse = {
  id: string;
  image: string;
  amount: number;
  description: string;
  date: string;
};

type Trade = {
  name: string;
  expectedLabor: number;
  actualLabor: number;
  expectedMaterial: number;
  actualMaterial: number;
};

const showDetails = ref(false);
const showAddTradeModal = ref(false);
const showAddInvoiceModal = ref(false);

const readOnly = ref(false);

const showActualLaborModal = ref(false);
const showConfirmationModal = ref(false);

const confirmationMessage = ref('');
const confirmCallback = ref(() => {});

const invoiceType = ref('');
const invoiceTrade = ref('');

const newTrade = ref({
  tradeWork: '',
  name: '',
  expectedLabor: 0,
  actualLabor: 0,
  expectedMaterial: 0,
  actualMaterial: 0
});

const newInvoice = ref<Partial<InvoiceResponse>>({
  amount: 0,
  description: '',
  image: '',
  date: ''
});

const emptyInvoice = {
  amount: 0,
  description: '',
  image: '',
  date: ''
};

const tradeWorks = ['Electrical Rough-In'];

const phases = reactive([
  {
    name: 'Phase 1',
    showDetails: false,
    trades: [
      {
        name: 'Demolition',
        expectedLabor: 2500,
        actualLabor: 2200,
        expectedMaterial: 800,
        actualMaterial: 900
      },
      {
        name: 'Site Preparation',
        expectedLabor: 1200,
        actualLabor: 1100,
        expectedMaterial: 600,
        actualMaterial: 650
      },
      {
        name: 'Dumpster Rental',
        expectedLabor: 0,
        actualLabor: 0,
        expectedMaterial: 500,
        actualMaterial: 500
      }
    ]
  },
  {
    name: 'Phase 2',
    showDetails: false,
    trades: [
      {
        name: 'Electrical Rough-In',
        expectedLabor: 1600,
        actualLabor: 1500,
        expectedMaterial: 2800,
        actualMaterial: 2700
      },
      {
        name: 'Plumbing Rough-In',
        expectedLabor: 1700,
        actualLabor: 1650,
        expectedMaterial: 2600,
        actualMaterial: 2550
      },
      {
        name: 'HVAC Rough-In',
        expectedLabor: 1400,
        actualLabor: 1350,
        expectedMaterial: 2100,
        actualMaterial: 2000
      }
    ]
  },
  {
    name: 'Phase 3',
    showDetails: false,
    trades: [
      {
        name: 'Drywall',
        expectedLabor: 1800,
        actualLabor: 1750,
        expectedMaterial: 1200,
        actualMaterial: 1250
      },
      {
        name: 'Painting',
        expectedLabor: 1300,
        actualLabor: 1200,
        expectedMaterial: 700,
        actualMaterial: 750
      },
      {
        name: 'Flooring',
        expectedLabor: 1600,
        actualLabor: 1550,
        expectedMaterial: 2000,
        actualMaterial: 2100
      },
      {
        name: 'Tile Install',
        expectedLabor: 900,
        actualLabor: 950,
        expectedMaterial: 1100,
        actualMaterial: 1150
      }
    ]
  },
  {
    name: 'Phase 4',
    showDetails: false,
    trades: [
      {
        name: 'Roofing',
        expectedLabor: 2200,
        actualLabor: 2100,
        expectedMaterial: 3200,
        actualMaterial: 3300
      },
      {
        name: 'Siding',
        expectedLabor: 1800,
        actualLabor: 1850,
        expectedMaterial: 2500,
        actualMaterial: 2450
      },
      {
        name: 'Landscaping',
        expectedLabor: 1000,
        actualLabor: 950,
        expectedMaterial: 1200,
        actualMaterial: 1250
      }
    ]
  }
]);

[
  'Demo',
  'Framing',
  'Electrical Rough-In',
  'Plumbing Rough-In',
  'HVAC Rough-In',
  'Flatwork',
  'Roofing',
  'Fascia & Soffit'
].forEach((name) => setTrades(0, name));

[
  'Insulation',
  'Windows',
  'Siding',
  'Drywall',
  'Tile & Flooring Prep',
  'Tile Install',
  'Flooring',
  'Interior Paint',
  'Exterior Power wash',
  'Kitchen Cabinets / Vanities'
].forEach((name) => setTrades(1, name));

[
  'Countertops',
  'Electrical Finish Out',
  'Plumbing Finish Out',
  'HVAC Finish Out',
  'Trim Carpentry',
  'Landscaping',
  'Garage Doors'
].forEach((name) => setTrades(2, name));

const expenses = [
  {
    name: 'Dumpster Fees',
    items: [
      {
        name: 'Dumpster Fees',
        amount: 1000
      }
    ]
  },
  {
    name: 'Test & Inspections',
    items: [
      {
        name: 'Test & Inspections',
        amount: 1000
      }
    ]
  },
  {
    name: 'Permits',
    items: [
      {
        name: 'Permits',
        amount: 1000
      }
    ]
  },
  {
    name: 'Equipment Rentals',
    items: [
      {
        name: 'Equipment Rentals',
        amount: 1000
      }
    ]
  }
];

const invoices = [
  {
    image: '/invoice.png',
    date: '01 April, 2025',
    amount: 1000,
    description: 'Test & Inspections'
  },
  {
    image: '/invoice.png',
    date: '21 May, 2025',
    amount: 1000,
    description: 'Test & Inspections'
  },
  {
    image: '/invoice.png',
    date: '06 May, 2025',
    amount: 1000,
    description: 'Test & Inspections'
  }
];

function setTrades(index: number, name: string) {
  phases[index].trades.push({
    name,
    expectedLabor: Math.floor(Math.random() * 1000) + 1,
    actualLabor: Math.floor(Math.random() * 1000) + 1,
    expectedMaterial: Math.floor(Math.random() * 1000) + 1,
    actualMaterial: Math.floor(Math.random() * 1000) + 1
  });
}

const getTotal = (items: { amount: number }[]) => {
  return items.reduce((acc, item) => acc + item.amount, 0);
};

const getPhaseTotal = (trades: Trade[], type: 'expected' | 'actual') => {
  return trades.reduce((acc, trade) => acc + (type === 'expected' ? trade.expectedLabor : trade.actualLabor), 0);
};

const deleteInvoice = (invoice: Partial<InvoiceResponse>) => {
  confirmationMessage.value = 'Are you sure you want to delete this invoice?';
  confirmCallback.value = () => {
    console.log('delete invoice', invoice);
    hideAllModals();
  };
  showConfirmationModal.value = true;
};

const hideAllModals = () => {
  showAddTradeModal.value = false;
  showAddInvoiceModal.value = false;
  showActualLaborModal.value = false;
  showConfirmationModal.value = false;
};

const showInvoiceForm = (type?: string, invoice?: Partial<InvoiceResponse>, viewOnly?: boolean) => {
  if (invoice) {
    newInvoice.value = {
      ...invoice
    };
  }
  hideAllModals();
  invoiceType.value = type || '';
  readOnly.value = viewOnly || false;
  showAddInvoiceModal.value = true;
};

const saveInvoice = (isEdit: boolean) => {
  if (isEdit) {
    console.log('edit invoice', newInvoice.value);
  } else {
    newInvoice.value.date = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
    console.log('add invoice', newInvoice.value);
  }
  hideAllModals();
  showActualLaborModal.value = true;
};

const showInvoiceListModal = (type?: string, trade?: string) => {
  hideAllModals();
  invoiceType.value = type || '';
  invoiceTrade.value = trade || '';
  showActualLaborModal.value = true;
};
</script>

<style scoped></style>
