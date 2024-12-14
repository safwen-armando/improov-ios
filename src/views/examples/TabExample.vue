<template>
  <Tab :content="{ first: 'Select Style', draw: 'Draw', img: new TabComponent('Edit Image', ImageEditor) }">
    <template #first>
      <div>Hello</div>
    </template>
    <template #draw>
      <div>Haha</div>
    </template>
  </Tab>

  <Tab :content="{ first: 'Select Style', draw: 'Draw', img: 'Edit Image' }">
    <template #first>
      <div>Hello</div>
    </template>
    <template #draw>
      <div>Haha</div>
    </template>
    <template #img>
      <ImageEditor img="https://c8.alamy.com/comp/2E1D8JG/cute-girl-selfie-sun-2E1D8JG.jpg" />
    </template>
  </Tab>
</template>
<script setup lang="ts">
import Tab from '@/components/Tab.vue';
import { TabComponent } from '@/models/tab';
import ImageEditor from '@/components/ImageEditor.vue';
</script>
<style scoped lang="scss"></style>
