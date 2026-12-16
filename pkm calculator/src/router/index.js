import { createRouter, createWebHistory } from 'vue-router';
import HomeScreen from '../components/pages/Home.vue'
import Team from '../components/pages/Team.vue';
import Pokemon from '../components/pages/Pokemon.vue';
import SpeedTiers from '../components/pages/SpeedTiers.vue';




const routes = [
    { path: '/', component: HomeScreen },
    { path: '/speedtiers', component: SpeedTiers },
    { path: '/team', component: Team, props: (route) => ({ teamID: route.query.teamID }) },
    { path: '/pokemon', component: Pokemon, props: (route) => ({ pokeName: route.query.pokeName }) }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;