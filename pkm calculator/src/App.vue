<script setup lang="ts">
import { SidebarMenu } from 'vue-sidebar-menu';
import Navbar from './components/reusables/Navbar.vue';
import localStorageController from './Controller/localStorageController.js';
import { sidebarMenu, updateSidebar } from './Controller/sidebarController.js';

updateSidebar()
</script>

<template>
  <nav>
  </nav>
  <main>
    <SidebarMenu showChild=True :menu="sidebarMenu" />
    <Navbar/>
    <RouterView />
  </main>
</template>