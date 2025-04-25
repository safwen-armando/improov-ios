<template>
  <div class="mb-auto space-y-6">
    <div>
      <h1 class="text-base-300 font-medium text-sm sm:text-base">Upload Proof of Funds / Pre-Approval Letter</h1>
      <input
        required
        type="file"
        @change="handleFile('proof_of_fund', $event)"
        class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-300 file:text-white hover:file:bg-primary-600"
      />
    </div>

    <div>
      <h1 class="text-base-300 font-medium text-sm sm:text-base">Upload Certificate of Formation</h1>
      <input
        required
        type="file"
        @change="handleFile('certificate_of_formation', $event)"
        class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-300 file:text-white hover:file:bg-primary-600"
      />
    </div>

    <div>
      <h1 class="text-base-300 font-medium text-sm sm:text-base">Upload Operating Agreement</h1>
      <input
        required
        type="file"
        @change="handleFile('operating_agreement', $event)"
        class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-300 file:text-white hover:file:bg-primary-600"
      />
    </div>
  </div>
  <div class="py-5">
    <Button size="lg" class="w-full" @click="next" :disabled="!allFilesUploaded">Next</Button>
  </div>
</template>

<script lang="ts" setup>
import Button from '@/components/Form/Button.vue';
import { useAuthStore } from '@/stores/auth';
import { computed } from 'vue';
import { reactive } from 'vue';

const emit = defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();


const uploadedFiles = reactive<Record<string, File | null>>({
  proof_of_fund: null,
  certificate_of_formation: null,
  operating_agreement: null
});

function handleFile(type: keyof typeof uploadedFiles, event: Event) {
  const target = event.target as HTMLInputElement;
  if (target.files?.length) {
    console.log('ici');
    uploadedFiles[type] = target.files[0];
    console.log(uploadedFiles);
  }
}

function next() {
  // Save all uploaded files to the store
  if (uploadedFiles.proof_of_fund) {
    store.setProofOfFund(uploadedFiles.proof_of_fund);
  }
  if (uploadedFiles.certificate_of_formation) {
    store.setCertificateOfFormation(uploadedFiles.certificate_of_formation);
  }
  if (uploadedFiles.operating_agreement) {
    store.setOperatingAgreement(uploadedFiles.operating_agreement);
  }

  emit('on:next');
}
const allFilesUploaded = computed(() => {
  return (
    uploadedFiles.proof_of_fund !== null &&
    uploadedFiles.certificate_of_formation !== null &&
    uploadedFiles.operating_agreement !== null
  );
});

</script>
