<script>
import { ref, watch } from 'vue';
import localStorageController from '../../Controller/localStorageController';
import PokemonDisplay from '../reusables/PokemonDisplay.vue';
import router from '../../router/index.js';
import MovesTable from '../reusables/MovesTable.vue';
import dataScraper from '../../Controller/dataScraper.js';

export default {
    name: "Team",

    props: {
        teamID: {
            type: String,
            required: true
        }
    },

setup(props) {
    const team = ref(localStorageController.getTeam(props.teamID));

    watch(() => props.teamID, (newTeamID) => {
        team.value = localStorageController.getTeam(newTeamID);
    });

    const enemies = ref([]);

    const getEnemies = async () => {
        enemies.value = await localStorageController.getTopPokemon();
    };

    getEnemies();

    const EVDisplay = ref(false);

    return { team, enemies, EVDisplay };
},


    methods: {
        deleteTeam() {
            localStorageController.deleteTeam(this.teamID)

            router.push('/')
        }
    }
}
</script>

<template>
    Team ID: {{ teamID }}

    <button @click="deleteTeam()">DELETE TEAM</button>

    <li>
        <ul v-for="(poke, index) in team.pokeList" :key="index">
            <PokemonDisplay :pokemon="poke" />

            <button @click="EVDisplay ? EVDisplay = false : EVDisplay = true">Toggle EV Display</button>

            <div v-if="EVDisplay">TO-DO: IMPLEMENT Stats with EVs: {{ poke }}</div>

            <MovesTable :pokemon="poke" :enemies="enemies"/>


        </ul>
    </li>

</template>
