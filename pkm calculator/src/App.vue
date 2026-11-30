<script setup lang="ts">
import { SidebarMenu } from 'vue-sidebar-menu';
import Navbar from './components/reusables/Navbar.vue';
import localStorageController from './Controller/localStorageController.js';

</script>

<template>
  <nav>
  </nav>
  <main>
    <SidebarMenu showChild=True :menu="localStorageController.buildSidebarMenu()" />
    <Navbar/>
    <RouterView />
  </main>
</template>