<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-4 pb-10">
    <div class="max-w-2xl">
      <h1 class="text-lg font-semibold text-gray-800">Confirm Details</h1>
    </div>

    <div class="max-w-2xl">
      <div class="space-y-2">
        <h2 class="text-sm text-gray-500">Trade:</h2>
        <Input v-model="formData.trade" placeholder="Select trade" :readonly="!isEditMode" class="border" />
      </div>
    </div>

    <div class="max-w-2xl">
      <h2 class="text-sm text-gray-500 mb-3">Contractor Information</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="space-y-1">
          <label class="text-xs text-gray-500">Name</label>
          <Input
            v-model="formData.contractor.name"
            placeholder="Contractor name"
            :readonly="!isEditMode"
            class="border"
          />
        </div>

        <div class="space-y-1">
          <label class="text-xs text-gray-500">Phone Number</label>
          <Input
            v-model="formData.contractor.phoneNumber"
            placeholder="Phone number"
            :readonly="!isEditMode"
            class="border"
          />
        </div>

        <div class="space-y-1">
          <label class="text-xs text-gray-500">Email</label>
          <Input
            v-model="formData.contractor.email"
            placeholder="Email address"
            type="email"
            :readonly="!isEditMode"
            class="border"
          />
        </div>

        <div class="space-y-1">
          <label class="text-xs text-gray-500">Address</label>
          <Input
            v-model="formData.contractor.address"
            placeholder="Contractor address"
            :readonly="!isEditMode"
            class="border"
          />
        </div>
      </div>
    </div>

    <div class="max-w-2xl">
      <div class="space-y-2">
        <h2 class="text-sm text-gray-500">Change Order Scope of Work</h2>
        <TextArea
          class="border"
          v-model="formData.scopeOfWork"
          placeholder="Describe the scope of work for this change order..."
          :rows="4"
          :readonly="!isEditMode"
          :maxlength="1000"
          :show-char-count="isEditMode"
        />
      </div>
    </div>

    <div class="max-w-2xl">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="space-y-1">
          <label class="text-xs text-gray-500">Start Date</label>
          <Input v-model="formData.startDate" type="date" :readonly="!isEditMode" class="border" />
        </div>

        <div class="space-y-1">
          <label class="text-xs text-gray-500">End Date</label>
          <Input v-model="formData.endDate" type="date" :readonly="!isEditMode" class="border" />
        </div>
      </div>
    </div>

    <div class="max-w-2xl pt-5">
      <template v-if="!isEditMode">
        <div class="grid grid-cols-4 gap-2">
          <Button transparent size="md" class="!p-2 text-xs md:text-sm" @click="handleEdit"> Edit </Button>

          <Button transparent size="md" class="!p-2 text-xs md:text-sm" @click="handleCancel"> Cancel </Button>

          <Button primary size="md" class="!p-2 text-xs md:text-sm col-span-2" @click="handleCreateChangeOrder">
            Create Change Order
          </Button>
        </div>
      </template>

      <template v-else>
        <div class="flex gap-2">
          <Button transparent size="md" @click="handleCancelEdit"> Cancel </Button>

          <Button primary size="md" @click="handleSaveChanges"> Save Changes </Button>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Button from '@/components/Form/Button.vue';
import Input from '@/components/Form/Input.vue';
import TextArea from '@/components/Form/TextArea.vue';

const router = useRouter();

const isEditMode = ref(false);

const formData = ref({
  trade: 'Drywall',
  contractor: {
    name: 'John Smith Construction',
    phoneNumber: '(555) 123-4567',
    email: 'john@smithconstruction.com',
    address: '123 Main Street, San Antonio, TX 78213'
  },
  scopeOfWork:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  startDate: '2024-01-01',
  endDate: '2024-01-04'
});

const originalData = ref(JSON.parse(JSON.stringify(formData.value)));

function handleEdit() {
  isEditMode.value = true;
  originalData.value = JSON.parse(JSON.stringify(formData.value));
}

function handleCancelEdit() {
  formData.value = JSON.parse(JSON.stringify(originalData.value));
  isEditMode.value = false;
}

function handleSaveChanges() {
  console.log('Saving changes:', formData.value);

  originalData.value = JSON.parse(JSON.stringify(formData.value));
  isEditMode.value = false;
}

function handleCancel() {
  console.log('Cancel change order');
  router.back();
}

function handleCreateChangeOrder() {
  console.log('Create change order:', formData.value);
}
</script>
