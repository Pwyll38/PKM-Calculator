<script>

import showDownController from '../../Controller/showdownPokesController.js'
import dataScaper from '../../Controller/dataScraper';
import localStorageController from '../../Controller/localStorageController.js';
import pokedexController from '../../Controller/pokedexController.js';

import { ref } from "vue";


export default {

    name: 'HomePage',

    setup() {
        const importTeamString = ref('')
        const pokes = ref([])
        const pokeData = ref()
        const teamHistory = ref(localStorageController.getTeamHistory())


        return {
            importTeamString,
            pokes,
            pokeData,
            teamHistory,
        }
    },



    methods: {
        getPkmImage(name) {

            return pokedexController.getPkmImage(name)

        },

        async importAPIData() {

            var pokeData;

            if (localStorage.getItem('UsageData') === null) {
                var pokeData = await dataScaper.getUsageData()

                localStorage.setItem('UsageData', JSON.stringify(pokeData));

                console.log('Saving usageData to local storage');

            } else {
                poke = localStorage.getItem('UsageData')
            }

            this.pokeData = pokeData

        },

        async importString(importTeamString) {

            this.pokes = localStorageController.createTeam(importTeamString)
            this.teamHistory = localStorageController.getTeamHistory()

        },
    }



}

</script>

<template>

    <div>
        <button @click="importAPIData()">Import API</button>
    </div>


    <div>Select team</div>
    <li>
        <ul v-for="(team) in teamHistory">
            {{ team.ID }}
            <button @click="this.pokes = team.pokeList">
                <img v-for="(teammember) in team.pokeList" :src="getPkmImage(teammember.name)" alt=""
                    onerror="this.onerror = null;this.src = 'https://play.pokemonshowdown.com/sprites/dex/ababo.png'">
            </button>
        </ul>
    </li>

    <div>
        <textarea type="textarea" v-model="importTeamString"></textarea>
        <button @click="importString(importTeamString)">Import friendlies</button>
    </div>

    <li v-for="poke in pokes">
        <h2>{{ poke.name }}</h2>

        <PokemonDisplay :pokemon=poke></PokemonDisplay>


    </li>

</template>

<style scoped></style>
