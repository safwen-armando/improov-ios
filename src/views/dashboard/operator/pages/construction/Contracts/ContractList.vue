<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Contracts</h1>
        <p class="text-sm text-gray-500 mt-1">{{ contracts.length }} signed contract documents</p>
      </div>
    </div>

    <!-- Contracts List -->
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
      <div
        v-for="contract in contracts"
        :key="contract.id"
        class="bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all duration-200"
      >
        <div class="p-4 sm:p-6">
          <div class="flex gap-4">
            <!-- File Icon -->
            <div class="flex-shrink-0 w-12 h-16 flex items-center justify-center bg-red-50 rounded-lg">
              <span class="text-red-600 text-2xl">📄</span>
            </div>

            <!-- Content -->
            <div class="flex-1 min-w-0 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <!-- Main Content -->
              <div class="flex-1 min-w-0">
                <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4">
                  <div class="flex-1 min-w-0">
                    <h3 class="text-sm sm:text-base font-semibold text-gray-900 leading-5">
                      {{ contract.title }}
                    </h3>
                    <div class="flex flex-wrap items-center gap-2 sm:gap-4 mt-2 text-sm text-gray-500">
                      <span class="flex items-center">
                        <span class="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                        {{ contract.type.toUpperCase() }}
                      </span>
                      <span>{{ contract.fileSize }}</span>
                      <span>Signed {{ contract.signedDate }}</span>
                    </div>
                  </div>

                  <!-- Status Badge -->
                  <div class="flex-shrink-0">
                    <span
                      class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"
                    >
                      Signed
                    </span>
                  </div>
                </div>
              </div>

              <!-- Action Area -->
              <div class="flex items-center justify-end gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 lg:pl-6">
                <div class="flex items-center gap-2">
                  <button
                    @click="viewContract(contract)"
                    class="px-3 py-1.5 text-xs text-primary-600 hover:text-primary-800 hover:bg-primary-50 rounded transition-colors"
                  >
                    View
                  </button>
                  <button
                    @click="downloadContract(contract)"
                    class="px-3 py-1.5 text-xs text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded transition-colors"
                  >
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="contracts.length === 0" class="text-center py-12">
      <div class="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
        <span class="text-2xl text-gray-400">📄</span>
      </div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">No contracts found</h3>
      <p class="text-gray-500">Signed contract documents will appear here.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface Contract {
  id: string;
  title: string;
  type: string;
  signedDate: string;
  fileSize: string;
}

const contracts = ref<Contract[]>([
  {
    id: '1',
    title: 'One To Four Family Residential Contract (resale)',
    type: 'pdf',
    signedDate: 'Mar 15, 2024',
    fileSize: '1.2 MB'
  },
  {
    id: '2',
    title: 'Proof of Funds Documentation',
    type: 'pdf',
    signedDate: 'Mar 16, 2024',
    fileSize: '890 KB'
  },
  {
    id: '3',
    title: "Addendum Regarding Brokers' Fees",
    type: 'pdf',
    signedDate: 'Mar 16, 2024',
    fileSize: '456 KB'
  },
  {
    id: '4',
    title: 'Compensation Agreement Between Brokers',
    type: 'pdf',
    signedDate: 'Mar 17, 2024',
    fileSize: '678 KB'
  },
  {
    id: '5',
    title: 'Third Party Financing Addendum',
    type: 'pdf',
    signedDate: 'Mar 18, 2024',
    fileSize: '723 KB'
  },
  {
    id: '6',
    title: 'Addendum For Backup Contract',
    type: 'pdf',
    signedDate: 'Mar 18, 2024',
    fileSize: '534 KB'
  },
  {
    id: '7',
    title: 'Notice Of Buyers Termination Of Contract',
    type: 'docx',
    signedDate: 'Mar 14, 2024',
    fileSize: '234 KB'
  },
  {
    id: '8',
    title: 'Amendment To Contract',
    type: 'pdf',
    signedDate: 'Mar 20, 2024',
    fileSize: '567 KB'
  },
  {
    id: '9',
    title: 'Release Of Earnest Money',
    type: 'pdf',
    signedDate: 'Mar 21, 2024',
    fileSize: '445 KB'
  }
]);

function viewContract(contract: Contract) {
  console.log('View contract:', contract.title);
}

function downloadContract(contract: Contract) {
  console.log('Downloading contract:', contract.title);
}
</script>
