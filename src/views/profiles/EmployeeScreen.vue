<template>
  <div class="mb-auto">
    <ul>
      <li
        v-for="(role, index) in roles"
        :key="role.value"
        class="bg-white p-3 mb-6 rounded-md border-gray-88 border position-relative"
      >
        <InputRadio v-model="choiceRole" name="choice-role" :value="role.value" :id="'input-' + index">
          <template #label>
            <label class="grow next cursor-pointer" :for="'input-' + index">
              <span class="block font-bold pb-2 text-base-700">{{ role.label }}</span>
              <span class="block" v-html="role.desc" />
            </label>
          </template>
        </InputRadio>
      </li>
    </ul>
  </div>
  <div class="py-5">
    <Button :disabled="!choiceRole" size="lg" class="w-full" @click="advance"> Next</Button>
  </div>
</template>

<script lang="ts" setup>
import InputRadio from '@/components/Form/InputRadio.vue';
import { ref } from 'vue';
import Button from '@/components/Form/Button.vue';
import { useAuthStore } from '@/stores/auth';
import type { BusinessInterface } from '@/models/user';

const emit = defineEmits<{ (e: 'on:next'): void }>();
const store = useAuthStore();
const choiceRole = ref<string | null>(
  store.profile.business ? (store.profile.business.name === '' ? 'company' : 'personal') : null
);

const roles = [
  {
    value: 'company',
    label: 'Register My Company',
    desc: `We'll ask for you company information next`
  },
  {
    value: 'personal',
    label: 'Register with my personal information',
    desc: `If you dont have a business entity set up`
  }
];

function advance() {
  store.setBusiness({ name: choiceRole.value === 'company' ? '' : null } as BusinessInterface);
  emit('on:next');
}
</script>
