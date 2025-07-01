<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-8 pb-10">
    <Permits :renovation="renovation" />
  </div>
</template>

<script setup lang="ts">
import Permits from '@/views/dashboard/operator/pages/permits/Permits.vue';
import { type IRenovation } from '@/models/property';

const renovation: IRenovation = {
  renovation_id: 1001,
  property_id: 5678,
  bedrooms_count: 3,
  bathrooms_count_full: 2,
  living_area: 1850,
  year_built: 1995,
  close_date: '2024-03-15',
  option_start_date: '2024-01-15',
  option_end_date: '2024-06-15',
  images: [
    'https://picsum.photos/id/1080/800/600',
    'https://picsum.photos/id/164/800/600',
    'https://picsum.photos/id/1018/800/600',
    'https://picsum.photos/id/106/800/600',
    'https://picsum.photos/id/1014/800/600'
  ],
  address_raw: '123 Main Street, Springfield, IL 62701',
  status: 'active',
  permits: [
    {
      id: 1,
      status: 'approved',
      files: [
        {
          id: 101,
          type: 'application/pdf',
          name: 'electrical-permit.pdf',
          path: 'https://picsum.photos/id/1014/800/600',
          extension: 'pdf',
          size: '2.4 MB'
        },
        {
          id: 102,
          type: 'image/jpeg',
          name: 'electrical-plans.jpg',
          path: 'https://picsum.photos/id/1014/800/600',
          extension: 'jpg',
          size: '1.8 MB'
        }
      ],
      trade: {
        id: 1,
        name: 'Electrical'
      }
    },
    {
      id: 2,
      status: 'pending',
      files: [
        {
          id: 103,
          type: 'application/pdf',
          name: 'plumbing-permit.pdf',
          path: 'https://picsum.photos/id/1014/800/600',
          extension: 'pdf',
          size: '1.9 MB'
        }
      ],
      trade: {
        id: 2,
        name: 'Plumbing'
      }
    },
    {
      id: 3,
      status: 'declined',
      files: [
        {
          id: 104,
          type: 'application/pdf',
          name: 'structural-permit.pdf',
          path: 'https://picsum.photos/id/1014/800/600',
          extension: 'pdf',
          size: '3.1 MB'
        }
      ],
      trade: {
        id: 3,
        name: 'Structural'
      }
    }
  ]
};
</script>
