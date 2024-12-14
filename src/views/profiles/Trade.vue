<template>
  <div class="mb-auto">
    <div v-if="trades === null" class="text-center">
      <Loading />
    </div>
    <template v-else>
      <ul class="px-3">
        <li
          v-for="trade in trades"
          :key="trade.id"
          @click="() => (selected = trade)"
          class="mb-2 cursor-pointer position-relative border-b py-3"
        >
          <InputRadio :checked="trade.id === selected?.id" :value="trade.id" :label="trade.name" />
        </li>
      </ul>
    </template>
  </div>
  <div class="mt-10 pb-5">
    <Button size="lg" class="w-full" @click="submit">Next</Button>
  </div>
</template>
<script lang="ts" setup>
import Button from '@/components/Form/Button.vue';
import { inject, ref } from 'vue';
import type { TradeInterface } from '@/models/trade';
import Loading from '@/components/Loading.vue';
import axios from 'axios';
import { useAuthStore } from '@/stores/auth';
import type { TAlert } from '@/models/generic';
import InputRadio from '@/components/Form/InputRadio.vue';

const emit = defineEmits<{ (e: 'on:next'): void }>();
const trades = ref<TradeInterface[] | null>(null);
const store = useAuthStore();
const selected = ref<TradeInterface | null>(store.profile.trade);
const alert = inject('alert') as TAlert;

axios.get('trades-list').then(({ data }) => (trades.value = data));

function submit() {
  if (!selected.value) {
    return alert('Please select a trade.');
  }

  store.setTrade({ ...selected.value });
  emit('on:next');
}
</script>
