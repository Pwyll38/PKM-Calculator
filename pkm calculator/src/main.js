import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import 'vue3-easy-data-table/dist/style.css';
import router from './router/index.js';

import PokemonDisplay from './components/reusables/PokemonDisplay.vue';

import SidebarMenu from 'vue-sidebar-menu'
import 'vue-sidebar-menu/dist/vue-sidebar-menu.css'
import MovesTable from './components/reusables/MovesTable.vue';


const app = createApp(App)

app.component('PokemonDisplay', PokemonDisplay)
app.component('MovesTable', MovesTable)

app.component('SidebarMenu', SidebarMenu)


app.use(router).mount('#app')
