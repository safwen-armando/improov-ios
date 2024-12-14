<template>
  <div>
    <div class="grid gap-3">
      <template
        v-for="(trade, i) in [
          'Electrical Rough-In',
          'Plumbing Rough-in',
          'HVAC',
          'Framing/Building Inspection',
          'Electrical Final Inspection'
        ]"
        :key="trade"
      >
        <TempVar
          :permit="renovation.permits?.find((r) => trade.toLowerCase().includes(r.trade.name.toLowerCase()))"
          v-slot="{ permit }"
        >
          <ActionCard v-if="permit" :title="trade" :expand="i === 0" type="green">
            <template #label>
              <span
                v-if="permit.status === 'declined'"
                class="text-center text-xs sm:text-sm text-red-800 bg-red-100 px-2 py-0.5 rounded-full"
              >
                Declined
              </span>
              <span
                v-else-if="permit.status === 'approved'"
                class="text-center text-xs sm:text-sm bg-primary-200 text-primary-800 px-2 py-0.5 rounded-full"
              >
                Approved
              </span>
            </template>
            <template #content>
              <div class="bg-white rounded-b-lg sm:p-6 p-3 border">
                <div class="flex flex-nowrap gap-2 overflow-x-auto">
                  <img
                    v-for="(file, i) in permit.files"
                    :key="i"
                    @click="permitImages = permit.files.map((f: IFile) => f.path)"
                    :src="file.path"
                    class="h-22 w-14 rounded-sm cursor-pointer"
                    alt="img"
                  />
                </div>
                <div
                  v-if="isOperator && !['approved', 'declined'].includes(permit.status)"
                  class="flex justify-end mt-4 border-t pt-4"
                >
                  <div class="w-full sm:w-2/3 flex gap-4">
                    <Button class="w-1/2 bg-red-600 text-white font-normal" @click="selectedPermit = permit">
                      Disapprove Permit
                    </Button>
                    <Button class="w-1/2 font-normal" @click="submit(permit, true)">Approve Permit</Button>
                  </div>
                </div>
              </div>
            </template>
          </ActionCard>
          <div v-else-if="isOperator">
            <Separator class="text-xxs">{{ trade }} has no permits</Separator>
          </div>
        </TempVar>
      </template>
    </div>
    <Modal :show="permitImages.length > 0" title="Photo Gallery" @on:close="permitImages = []">
      <Gallery :images="permitImages" />
    </Modal>
    <Modal :show="selectedPermit !== null && isOperator" title="Decline Reason" @on:close="selectedPermit = null">
      <div class="py-2">
        <textarea
          v-model="declineReason"
          placeholder="Enter feedbacks here"
          rows="4"
          class="block w-full rounded-md border-0 px-2 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 sm:text-sm sm:leading-6"
        />
      </div>
      <template #footer>
        <div class="pb-2 flex gap-4 sm:gap-10">
          <Button class="w-1/2" is-outline @click="selectedPermit = null">Cancel</Button>
          <Button class="w-1/2 font-normal" @click="submit(selectedPermit as IRenovationPermit, false)">Submit</Button>
        </div>
      </template>
    </Modal>
  </div>
</template>
<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import type { IRenovation, IRenovationPermit } from '@/models/property';
import Modal from '@/components/Modal.vue';
import Gallery from '@/views/dashboard/components/property/Gallery.vue';
import { ref } from 'vue';
import Button from '@/components/Form/Button.vue';
import ActionCard from '@/components/ActionCard.vue';
import TempVar from '@/helpers/tempVar';
import type { IFile } from '@/models/file';
import axios from 'axios';
import Separator from '@/components/Separator.vue';

const emit = defineEmits<{ (e: 'on:update'): void }>();
const props = defineProps<{ renovation: IRenovation }>();

const { isOperator } = useAuthStore();
const permitImages = ref<string[]>([]);
const selectedPermit = ref<IRenovationPermit | null>(null);
const declineReason = ref<string>('');

function submit(permit: IRenovationPermit, isApproved: boolean) {
  axios
    .put(`renovations/${props.renovation.renovation_id}/permits/${permit.id}`, {
      approved: isApproved ? 'true' : 'false',
      reason: declineReason.value
    })
    .then(() => {
      permit.status = isApproved ? 'approved' : 'declined';
      selectedPermit.value = null;
      declineReason.value = '';
      emit('on:update');
    });
}
</script>
<style scoped lang="scss"></style>
