<script>
import { ref, watch } from 'vue';
import localStorageController from '../../Controller/localStorageController';
import PokemonDisplay from '../reusables/PokemonDisplay.vue';
import router from '../../router/index.js';
import MovesTable from '../reusables/MovesTable.vue';
import dataScraper from '../../Controller/dataScraper.js';
import pokeAPIController from '../../Controller/pokeAPIController.js';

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
            localStorageController.deleteTeam(this.teamID);
            router.push('/');
        },

        getDisplayedPokemon(poke) {
            if (poke.isMega && poke.megas?.length > 0) {
                return poke.megas[0];
            }

            return poke;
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

            <div v-if="poke.megas.length > 0">
                <input type="checkbox" v-model="poke.isMega">
                Mega

            </div>

            <MovesTable :pokemon="getDisplayedPokemon(poke)" :enemies="enemies" />


        </ul>
    </li>

</template>
