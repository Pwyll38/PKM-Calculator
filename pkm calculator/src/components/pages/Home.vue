<script>

import dataScaper from '../../Controller/dataScraper';
import localStorageController from '../../Controller/localStorageController.js';
import pokedexController from '../../Controller/pokedexController.js';
import router from '../../router/index.js';

import { ref } from "vue";


export default {

    name: 'HomePage',

    setup() {
        const importTeamString = ref('')
        const teamHistory = ref(localStorageController.getTeamHistory())

        return {
            importTeamString,
            teamHistory,
        }
    },



    methods: {
        goToPage(path) {
            this.$router.push(path)
        },
        getPkmImage(name) {
            return pokedexController.getPkmImage(name)
        },

        async buildLocalStorage() {
            localStorageController.buildLocalStorage()
        },

        async importString(importTeamString) {

            localStorageController.createTeam(importTeamString)

        },
    }



}

</script>

<template>

    <div>
        <button @click="buildLocalStorage()">Import API</button>
    </div>


    <div>Select team</div>
    <li>
        <ul v-for="(team) in teamHistory">
            {{ team.id }}
            <button @click="goToPage('/team?teamID=' + team.id)">
                <img v-for="(teammember) in team.pokeList" :src="getPkmImage(teammember.name)" alt=""
                    onerror="this.onerror = null;this.src = 'https://play.pokemonshowdown.com/sprites/dex/ababo.png'">
            </button>
        </ul>
    </li>

    <div>
        <textarea type="textarea" v-model="importTeamString"></textarea> 
        <button @click="importString(importTeamString)">Import friendlies</button>
    </div>


</template>

<style scoped></style>
