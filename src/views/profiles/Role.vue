<template>
  <div class="pb-10">
    <ul>
      <li
        v-for="(role, index) in roles"
        :key="role.value"
        class="bg-white p-3 mb-4 rounded-md border-gray-88 border position-relative"
        :class="{'opacity-50 pointer-events-none': role.value === 'contractor'}"
        @click="submitRole(role.value)"
      >
        <InputRadio v-model="value" :value="role.value" :id="index.toString()">
          <template #label>
            <label class="grow next cursor-pointer" :for="index.toString()">
              <span class="block font-bold pb-2 text-base-700 text-lg">{{ role.label }}</span>
              <span class="block" v-html="role.desc" />
            </label>
          </template>
        </InputRadio>
      </li>
    </ul>
  </div>
  <div class="text-center mt-10 pt-20">
    <img src="../../assets/images/bottom-image.svg" class="mx-auto" loading="eager" />
  </div>
</template>
<script lang="ts" setup>
import { useAuthStore } from '@/stores/auth';
import InputRadio from '@/components/Form/InputRadio.vue';
import { ref } from 'vue';
const store = useAuthStore();
const emit = defineEmits<{ (e: 'on:next'): void }>();

const value = ref<string | null>(store.profile.role);
const roles = [
  {
    value: 'operator',
    label: "I'm an operator",
    desc: `Select this option if you're overseeing property renovations.<br />As an operator, you will manage the renovation projects, choose the right contractors for each task, and ensure everything is completed to perfection.`
  },
  {
    value: 'contractor',
    label: "I'm a contractor",
    desc: `Choose this if you specialize in a trade such as electrical, plumbing, or HVAC.<br />As a contractor, you'll receive opportunities to work on various projects, helping transform properties under the guidance of operators.`
  }
];

function submitRole(role: string): void {
  store.setRole(role);
  store.setDomainId(2);
  emit('on:next');
}
</script>
