<script>

import dataScraper from '../../Controller/dataScraper.js';
import localStorageController from '../../Controller/localStorageController.js';
import pokeAPIController from '../../Controller/pokeAPIController.js';
import pokedexController from '../../Controller/pokedexController.js';

import { ref } from "vue";


export default {

    name: 'Speedtiers',

setup() {
        const pokes = ref([]);

        const sortBySpeed = (pokes) => {
            return [...pokes].sort((a, b) => b.speed - a.speed);
        };

        const getPokes = async () => {
            pokes.value = await localStorageController.getTopPokemon();

            for (const poke of pokes.value) {
                poke.speed = await pokeAPIController.getBaseSpeed(poke.name);
            }

            pokes.value = sortBySpeed(pokes.value);
        };

        getPokes();

        return { pokes };
    },



    methods: {
        getPkmImage(name) {

            return pokedexController.getPkmImage(name)

        },
    }



}

</script>

<template> 


    <div v-for="(item, index) in pokes" :key="index">
        {{ index }} {{ item.name }} SPEED: {{ item.speed }}


        <img :src="getPkmImage(item.name)" alt="">
        
    </div>

</template>

<style scoped></style>
