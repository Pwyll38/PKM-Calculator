import { createRouter, createWebHistory } from 'vue-router';
import HomeScreen from '../components/pages/Home.vue'
import Team from '../components/pages/Team.vue';




const routes = [
    { path: '/', component: HomeScreen },
    { path: '/team', component: Team, props: (route) => ({teamID: route.query.teamID})}
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;