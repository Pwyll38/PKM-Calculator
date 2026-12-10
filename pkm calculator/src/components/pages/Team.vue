<script>
import { ref, watch } from 'vue';
import pokedexController from '../../Controller/pokedexController';
import localStorageController from '../../Controller/localStorageController';
import PokemonDisplay from '../reusables/PokemonDisplay.vue';
import router from '../../router/index.js';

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

        return { team };
    },

    methods: {
        deleteTeam(){
            localStorageController.deleteTeam(this.teamID)

            router.push('/')
        }
    }
}
</script>

<template>
    Team ID: {{ teamID }}
    TEAM: {{ team }}

    <button @click="deleteTeam()">DELETE TEAM</button>

    <li > 
        <ul v-for="(poke, index) in team.pokeList" :key="index">
            <PokemonDisplay :pokemon="poke" />
        </ul>
    </li>

</template>
