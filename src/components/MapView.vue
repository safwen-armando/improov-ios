<template>
  <div class="relative w-full h-[40vh] border-b lg:border-b-0">
    <div id="map" class="w-full h-full"></div>

    <div v-if="loading" class="absolute inset-0 flex items-center justify-center bg-white bg-opacity-80">
      <div class="text-center p-4">
        <div class="w-10 h-10 border-3 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <p class="mt-2 text-primary-700 font-medium text-sm">Loading map...</p>
      </div>
    </div>

    <div v-if="error" class="absolute inset-0 flex items-center justify-center bg-red-50 bg-opacity-90">
      <div class="text-center p-5 bg-white rounded shadow-sm max-w-sm">
        <p class="text-red-700 font-medium mb-2">Failed to load Google Maps</p>
        <Button
          @click="$emit('retry')"
          class="px-4 py-2 bg-primary-500 text-white rounded hover:bg-primary-700 transition-colors text-sm"
        >
          Retry
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import Button from '@/components/Form/Button.vue';
import type { CompData, IPropertyLead } from '@/models/property';

interface Marker {
  marker: google.maps.Marker;
  property: IPropertyLead;
  index?: number;
}

declare global {
  interface Window {
    google: typeof google;
  }
}

const props = defineProps<{
  compsData: CompData;
  selectedPropertyId: number | undefined;
}>();

const emit = defineEmits<{
  (e: 'retry'): void;
  (e: 'select', property: IPropertyLead): void;
}>();

const loading = ref(true);
const error = ref(false);
const map = ref<google.maps.Map | null>(null);
const markers = ref<Marker[]>([]);

const loadGoogleMapsScript = () => {
  loading.value = true;
  error.value = false;

  return new Promise<void>((resolve, reject) => {
    if (window.google && window.google.maps) {
      loading.value = false;
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${import.meta.env.VITE_GOOGLE_API_KEY}`;
    script.async = true;

    script.onload = () => {
      loading.value = false;
      resolve();
    };

    script.onerror = () => {
      loading.value = false;
      error.value = true;
      reject();
    };

    document.head.appendChild(script);
  });
};

// const getRandomLocation = (lat: number, lng: number) => {
//   const randomOffset = () => (Math.random() - 0.5) * 0.02;
//   return {
//     lat: lat + randomOffset(),
//     lng: lng + randomOffset()
//   };
// };

const createComparableMarker = (index: number, selected: boolean = false) => {
  const pinColor = selected ? '#047857' : '#10b981';
  const textColor = '#1e293b';

  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="48" viewBox="0 0 36 48">
          <path d="M18 0C8.1 0 0 8.1 0 18c0 7.1 3.3 13.4 8.5 17.6L18 48l9.5-12.4C32.7 31.4 36 25.1 36 18 36 8.1 27.9 0 18 0z" fill="${pinColor}"/>
          <circle cx="18" cy="18" r="10" fill="#ffffff" />
          <text x="18" y="22" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="${textColor}" text-anchor="middle">${index}</text>
        </svg>
      `)}`,
    scaledSize: new google.maps.Size(36, 48),
    origin: new google.maps.Point(0, 0),
    anchor: new google.maps.Point(18, 48)
  };
};

const createNonComparableMarker = (index: number, selected: boolean = false) => {
  const pinColor = selected ? '#990013' : '#e30613';
  const textColor = '#000000';

  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="48" viewBox="0 0 36 48">
          <path d="M18 0C8.1 0 0 8.1 0 18c0 7.1 3.3 13.4 8.5 17.6L18 48l9.5-12.4C32.7 31.4 36 25.1 36 18 36 8.1 27.9 0 18 0z" fill="${pinColor}"/>
          <circle cx="18" cy="18" r="10" fill="#ffffff" />
          <text x="18" y="22" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="${textColor}" text-anchor="middle">${index}</text>
        </svg>
      `)}`,
    scaledSize: new google.maps.Size(36, 48),
    origin: new google.maps.Point(0, 0),
    anchor: new google.maps.Point(18, 48)
  };
};

const createSubjectPropertyMarker = () => {
  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52">
          <defs>
            <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#fbbf24"/>
              <stop offset="100%" style="stop-color:#f59e0b"/>
            </linearGradient>
            <filter id="dropShadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="1" dy="2" stdDeviation="2" flood-color="#000000" flood-opacity="0.25"/>
            </filter>
          </defs>
          <path d="M26 2 L33.4 19.2 L51.5 21.3 L39.75 32.6 L43.3 50.7 L26 41.6 L8.7 50.7 L12.25 32.6 L0.5 21.3 L18.6 19.2 Z" 
                fill="url(#starGradient)" 
                stroke="#d97706" 
                stroke-width="1" 
                filter="url(#dropShadow)"/>
          <circle cx="26" cy="28" r="10" fill="#ffffff" stroke="#f59e0b" stroke-width="0.5" opacity="0.95"/>
          <g transform="translate(26, 26)">
            <svg xmlns="http://www.w3.org/2000/svg" fill="#d97706" width="14" height="14" viewBox="0 0 576 512" x="-7" y="-5">
              <path d="M575.8 255.5c0 18-15 32.1-32 32.1l-32 0 .7 160.2c0 2.7-.2 5.4-.5 8.1l0 16.2c0 22.1-17.9 40-40 40l-16 0c-1.1 0-2.2 0-3.3-.1c-1.4 .1-2.8 .1-4.2 .1L416 512l-24 0c-22.1 0-40-17.9-40-40l0-24 0-64c0-17.7-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32l0 64 0 24c0 22.1-17.9 40-40 40l-24 0-31.9 0c-1.5 0-3-.1-4.5-.2c-1.2 .1-2.4 .2-3.6 .2l-16 0c-22.1 0-40-17.9-40-40l0-112c0-.9 0-1.9 .1-2.8l0-69.7-32 0c-18 0-32-14-32-32.1c0-9 3-17 10-24L266.4 8c7-7 15-8 22-8s15 2 21 7L564.8 231.5c8 7 12 15 11 24z"/>
            </svg>
          </g>
        </svg>
      `)}`,
    scaledSize: new google.maps.Size(52, 52),
    origin: new google.maps.Point(0, 0),
    anchor: new google.maps.Point(26, 26)
  };
};

const updateMarkers = () => {
  if (!markers.value.length) return;

  markers.value.forEach(({ marker, property, index }) => {
    if (props.compsData.subject_property && property.id === props.compsData.subject_property.id) return;

    const isSelected = props.selectedPropertyId === property.id;
    marker.setIcon(
      props.compsData.comparables?.some((p) => p.id === property.id)
        ? createComparableMarker(index || 0, isSelected)
        : createNonComparableMarker(index || 0, isSelected)
    );
    // @ts-ignore
    marker.setAnimation(isSelected ? google.maps.Animation.DROP : null);
  });
};

const initMap = () => {
  const mapElement = document.getElementById('map');
  if (!mapElement) return;

  map.value = new google.maps.Map(mapElement, {
    center: { lat: 29.4241, lng: -98.4936 },
    zoom: 12,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true,
    zoomControl: true,
    styles: [
      {
        featureType: 'poi',
        elementType: 'labels',
        stylers: [{ visibility: 'off' }]
      }
    ]
  });

  markers.value = [];

  if (props.compsData.subject_property) {
    const marker = new google.maps.Marker({
      position: {
        lat: parseFloat(props.compsData.subject_property?.address?.latitude || '0'),
        lng: parseFloat(props.compsData.subject_property?.address?.longitude || '0')
      },
      map: map.value,
      title: `Subject: ${props.compsData.subject_property?.address?.address_raw}`,
      animation: google.maps.Animation.DROP,
      icon: createSubjectPropertyMarker(),
      zIndex: 1000
    });

    markers.value.push({ marker, property: props.compsData.subject_property as IPropertyLead });

    marker.addListener('click', () => {
      emit('select', props.compsData.subject_property as IPropertyLead);
      scrollIntoView(props.compsData.subject_property as IPropertyLead);
      map.value?.setZoom(12);
      map.value?.setZoom(12);
    });
  }

  let compIndex = 1;
  props.compsData.comparables?.forEach((property) => {
    const marker = new google.maps.Marker({
      position: {
        lat: parseFloat(property.address?.latitude || '0'),
        lng: parseFloat(property.address?.longitude || '0')
      },
      map: map.value,
      title: `Comp ${compIndex}: ${property.address?.address_raw}`,
      animation: google.maps.Animation.DROP,
      icon: createComparableMarker(compIndex),
      zIndex: compIndex
    });

    markers.value.push({ marker, property, index: compIndex });
    compIndex++;

    marker.addListener('click', () => {
      emit('select', property);
      scrollIntoView(property);
    });
  });

  let nonCompIndex = (props.compsData.comparables?.length || 0) + 1;
  props.compsData.non_comparables?.forEach((property) => {
    if (!property.address?.latitude || !property.address?.longitude) return;
    const marker = new google.maps.Marker({
      position: {
        lat: parseFloat(property.address?.latitude || '0'),
        lng: parseFloat(property.address?.longitude || '0')
      },
      map: map.value,
      title: `Non-Comp ${nonCompIndex}: ${property.address?.address_raw}`,
      animation: google.maps.Animation.DROP,
      icon: createNonComparableMarker(nonCompIndex),
      zIndex: nonCompIndex
    });

    markers.value.push({ marker, property, index: nonCompIndex });
    nonCompIndex++;

    marker.addListener('click', () => {
      emit('select', property);
      scrollIntoView(property);
    });
  });

  if (markers.value.length > 0) {
    const bounds = new google.maps.LatLngBounds();
    markers.value.forEach(({ marker }) => bounds.extend(marker.getPosition()!));
    map.value.fitBounds(bounds);
  }
};

watch(
  () => props.selectedPropertyId,
  () => {
    updateMarkers();
    if (map.value && props.selectedPropertyId) {
      const marker = markers.value.find((m) => m.property.id === props.selectedPropertyId)?.marker;
      if (marker) {
        map.value.panTo(marker.getPosition()!);
        map.value.setZoom(14);
        if (props.selectedPropertyId !== props.compsData.subject_property?.id) {
          // @ts-ignore
          marker.setAnimation(google.maps.Animation.BOUNCE);
        }
      }
    }
  }
);

const scrollIntoView = (property: IPropertyLead) => {
  const listItem = document.getElementById(`property-${property.id}`);
  if (listItem) {
    listItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
};

onMounted(() => {
  loadGoogleMapsScript()
    .then(initMap)
    .catch((err) => {
      console.error('Failed to load Google Maps:', err);
      error.value = true;
    });
});
</script>
