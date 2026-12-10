<script setup lang="ts">
   import { RouterView } from 'vue-router'
   import NavBar from '@/components/NavBar.vue'
   import RodapePadrao from '@/components/RodapePadrao.vue'
   </script>

   <template>
     <NavBar />
     <RouterView />
     <RodapePadrao />
   </template>

   <style scoped></style>