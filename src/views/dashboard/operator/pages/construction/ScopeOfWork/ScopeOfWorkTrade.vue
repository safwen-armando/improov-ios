<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <div
      class="sticky top-24 z-10 flex justify-between items-center space-x-3 p-3 bg-orange-200/50 -mt-5 lg:-mt-10 -mx-3 sm:-mx-5 lg:-mx-10 backdrop-blur-sm"
    >
      <h1 class="text-sm font-medium text-orange-700">Trade: {{ currentTrade?.name }}</h1>
    </div>

    <div class="space-y-4 max-w-4xl">
      <div v-for="room in scopesOfWork" :key="room.name" class="space-y-3">
        <h2 class="text-lg font-semibold text-gray-900">{{ room.name }}</h2>
        <div class="space-y-3">
          <div v-for="task in room.tasks" :key="task" class="flex items-start space-x-3">
            <div class="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></div>
            <p class="text-sm text-gray-700 leading-relaxed">
              {{ task }}
            </p>
          </div>
        </div>
        <hr />
      </div>
    </div>
    <div class="w-full flex justify-between gap-2 mt-8">
      <Button
        size="md"
        :disabled="!hasPrev"
        isOutline
        primary
        class="flex-1 flex items-center justify-center"
        @click="goPrev"
      >
        <FontAwesomeIcon icon="fa-solid fa-chevron-left" class="w-3 h-3 mr-1" />
        <span>{{ prevLabel }}</span>
      </Button>
      <Button size="md" :disabled="!hasNext" class="flex-1 flex items-center justify-center" @click="goNext">
        <span>{{ nextLabel }}</span>
        <FontAwesomeIcon icon="fa-solid fa-chevron-right" class="w-3 h-3 ml-1" />
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

import Button from '@/components/Form/Button.vue';

const phases = [
  {
    id: '1',
    trades: [
      { id: '1', name: 'Electrical', slug: 'electrical' },
      { id: '2', name: 'Demolition', slug: 'demolition' },
      { id: '3', name: 'HVAC', slug: 'hvac' },
      { id: '4', name: 'Framing', slug: 'framing' },
      { id: '5', name: 'Flooring', slug: 'flooring' }
    ]
  },
  {
    id: '2',
    trades: [
      { id: '6', name: 'Insulation', slug: 'insulation' },
      { id: '7', name: 'Drywall', slug: 'drywall' },
      { id: '8', name: 'Paint', slug: 'paint' }
    ]
  }
];

const route = useRoute();
const router = useRouter();

const phaseId = computed(() => String(route.params.phase));
const tradeSlug = computed(() => String(route.params.trade));

const currentPhaseIdx = computed(() => phases.findIndex((p) => p.id === phaseId.value));
const currentPhase = computed(() => phases[currentPhaseIdx.value]);
const currentTrades = computed(() => currentPhase.value?.trades || []);
const currentTradeIdx = computed(() => currentTrades.value.findIndex((t) => t.slug === tradeSlug.value));
const currentTrade = computed(() => currentTrades.value[currentTradeIdx.value]);

const hasPrev = computed(() => currentTradeIdx.value > 0 || currentPhaseIdx.value > 0);
const hasNext = computed(
  () => currentTradeIdx.value < currentTrades.value.length - 1 || currentPhaseIdx.value < phases.length - 1
);

const prevLabel = computed(() => (currentTradeIdx.value === 0 ? 'Previous phase' : 'Previous trade'));
const nextLabel = computed(() =>
  currentTradeIdx.value === currentTrades.value.length - 1 ? 'Next phase' : 'Next trade'
);

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goPrev() {
  if (currentTradeIdx.value > 0) {
    const prevTrade = currentTrades.value[currentTradeIdx.value - 1];
    router.replace({ name: route.name, params: { ...route.params, trade: prevTrade.slug } });
    scrollToTop();
  } else if (currentPhaseIdx.value > 0) {
    const prevPhase = phases[currentPhaseIdx.value - 1];
    router.replace({
      name: route.name,
      params: { ...route.params, phase: prevPhase.id, trade: prevPhase.trades[prevPhase.trades.length - 1].slug }
    });
    scrollToTop();
  }
}

function goNext() {
  if (currentTradeIdx.value < currentTrades.value.length - 1) {
    const nextTrade = currentTrades.value[currentTradeIdx.value + 1];
    router.replace({ name: route.name, params: { ...route.params, trade: nextTrade.slug } });
    scrollToTop();
  } else if (currentPhaseIdx.value < phases.length - 1) {
    const nextPhase = phases[currentPhaseIdx.value + 1];
    router.replace({
      name: route.name,
      params: { ...route.params, phase: nextPhase.id, trade: nextPhase.trades[0].slug }
    });
    scrollToTop();
  }
}

const scopesOfWork = [
  {
    name: 'Kitchen',
    tasks: [
      'Remove cabinets and counters.',
      'Disconnect and remove appliances.',
      'Take out sink and faucet.',
      'Remove flooring to subfloor.',
      'Patch any wall damage.'
    ]
  },
  {
    name: 'Bathroom',
    tasks: [
      'Remove all fixtures and vanity.',
      'Take down wall and floor tiles.',
      'Disconnect plumbing.',
      'Remove mirrors and shelves.',
      'Prep surfaces for new tile.'
    ]
  },
  {
    name: 'Living Room',
    tasks: [
      'Remove furniture and window treatments.',
      'Take down light fixtures.',
      'Remove carpet and padding.',
      'Detach baseboards and trim.',
      'Patch holes in drywall.'
    ]
  },
  {
    name: 'Bedroom',
    tasks: [
      'Clear out belongings and organizers.',
      'Remove window coverings and lights.',
      'Take up carpet and padding.',
      'Remove baseboards and trim.',
      'Patch and sand walls.'
    ]
  },
  {
    name: 'Laundry Room',
    tasks: [
      'Disconnect washer and dryer.',
      'Remove sink and cabinets.',
      'Take up flooring.',
      'Remove lights and baseboards.',
      'Prep for new appliances.'
    ]
  }
];
</script>
