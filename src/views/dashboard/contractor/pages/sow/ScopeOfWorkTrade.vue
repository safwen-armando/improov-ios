<template>
  <div class="px-3 sm:px-5 lg:px-10 space-y-6 pb-10">
    <div
      class="sticky top-24 z-10 flex justify-between items-center space-x-3 p-3 bg-orange-200/50 -mt-5 lg:-mt-10 -mx-3 sm:-mx-5 lg:-mx-10 backdrop-blur-sm"
    >
      <h1 class="text-sm font-medium text-orange-700">Trade: Electrical</h1>
    </div>

    <div>
      <AddressView :address="address" />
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
  </div>
</template>

<script setup lang="ts">
import AddressView from '@/components/AddressView.vue';

interface Room {
  name: string;
  tasks: string[];
}

const address = '123 Main St, Anytown, USA';

const scopesOfWork: Room[] = [
  {
    name: 'Kitchen',
    tasks: [
      'Remove any existing furniture, old household goods, trash or items left behind.',
      'Remove existing light fixtures and ceiling fans.',
      'Remove all upper and lower kitchen cabinets, countertops, and backsplash.',
      'Remove sink, faucet, and garbage disposal.',
      'Remove all appliances.',
      'Remove any existing flooring material. Which includes, tile, stick down flooring, vinyl, laminate, wood, and carpet flooring. Flooring must be flush with the concrete slab.',
      'If flooring was stick-down flooring, apply adhesive to completely remove the sticky residue left behind.',
      'Remove all existing window trim, window sills, baseboards, door trim with a baseboard removal tool to prevent damage to drywall.',
      'Remove all debris and put it in the dumpster.'
    ]
  },
  {
    name: 'Bathroom',
    tasks: [
      'Remove all existing fixtures including toilet, vanity, and bathtub or shower.',
      'Remove existing mirrors and medicine cabinets.',
      'Remove all tile from walls and floors, including grout.',
      'Remove existing light fixtures and exhaust fan.',
      'Remove any existing flooring material down to the subfloor.',
      'Remove all existing plumbing fixtures and shut off water supply.',
      'Remove all window trim, baseboards, and door trim carefully.',
      'Clean and prepare surfaces for new installation.',
      'Remove all debris and dispose of properly.'
    ]
  },
  {
    name: 'Living Room',
    tasks: [
      'Remove any existing furniture, personal items, and decorations.',
      'Remove existing light fixtures, ceiling fans, and electrical covers.',
      'Remove all window treatments including blinds, curtains, and hardware.',
      'Remove existing flooring including carpet, padding, and tack strips.',
      'Remove all baseboards, window trim, and door casings.',
      'Remove any built-in shelving or entertainment centers.',
      'Remove ceiling-mounted fixtures and patch any holes.',
      'Clean all surfaces and prepare for renovation.',
      'Dispose of all materials in designated dumpster.'
    ]
  },
  {
    name: 'Bedroom',
    tasks: [
      'Remove all personal belongings, furniture, and clothing items.',
      'Remove existing light fixtures and ceiling fans.',
      'Remove all window coverings and hardware.',
      'Remove carpet, padding, and tack strips if applicable.',
      'Remove closet doors, shelving, and organizer systems.',
      'Remove all baseboards, window trim, and door trim.',
      'Remove any built-in furniture or storage units.',
      'Patch any holes in walls from removed fixtures.',
      'Clean room thoroughly and remove all debris.'
    ]
  },
  {
    name: 'Laundry Room',
    tasks: [
      'Disconnect and remove existing washer and dryer units.',
      'Remove existing utility sink and faucet.',
      'Remove any existing cabinets and countertops.',
      'Remove existing flooring down to subfloor level.',
      'Remove all existing light fixtures and electrical outlets covers.',
      'Remove shelving units and storage systems.',
      'Remove baseboards, trim, and any window coverings.',
      'Disconnect any existing gas lines safely.',
      'Clean area thoroughly and dispose of all materials.'
    ]
  }
];
</script>
