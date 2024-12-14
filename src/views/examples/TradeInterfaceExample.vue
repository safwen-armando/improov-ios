<template>
  <div class="grid grid-cols-4 gap-2">
    <TradeInterface :calendar-title="title" :renovation-id="1" type="badge" name="Demolition" />
    <TradeInterface :calendar-title="title" :renovation-id="1" type="badge" name="List Property" />
    <TradeInterface :calendar-title="title" :renovation-id="1" type="badge" name="Drywall" />
    <TradeInterface :calendar-title="title" :renovation-id="1" type="badge" name="Siding" />
    <TradeInterface :calendar-title="title" :renovation-id="1" type="badge" name="Electrical Rough-In" />
    <TradeInterface :calendar-title="title" :renovation-id="1" type="badge" name="Plumbing Rough-in" />
    <TradeInterface :calendar-title="title" :renovation-id="1" type="badge" name="Framing Windows" />
    <TradeInterface :calendar-title="title" :renovation-id="1" type="badge" name="Flooring (Backsplash)" />
  </div>
  <div class="grid gap-2 mt-2">
    <TradeInterface :calendar-title="title" :renovation-id="1" type="card" name="Demolition" />
    <TradeInterface :calendar-title="title" :renovation-id="1" type="card" name="Drywall" :contractor="user" />
    <TradeInterface
      :calendar-title="title"
      :renovation-id="1"
      type="card"
      name="Electrical Rough-In"
      :contractor="user"
      :tasks="tasks"
    />
    <TradeInterface
      :calendar-title="title"
      :renovation-id="1"
      type="card"
      name="Framing Windows"
      :contractor="user"
      :tasks="tasksArr"
    />
  </div>
</template>
<script setup lang="ts">
import TradeInterface from '@/components/TradeInterface.vue';
import { useAuthStore } from '@/stores/auth';

const user = useAuthStore().user;
const tasks = 'Master Bedroom, Bathroom, Living Room';
const tasksArr = ['Master Bedroom', 'Bathroom', 'Living Room'];
const title = { id: 1, name: 'Foo', trade_id: 2, theme: { background: 'red', color: '#fffff' } };
</script>
<style scoped lang="scss"></style>
