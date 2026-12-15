<script>
import { ref } from 'vue';
import PokemonDisplay from '../reusables/PokemonDisplay.vue';
import pokeAPIController from '../../Controller/pokeAPIController.js';

export default {
    name: "Pokemon",

    props: {
        pokeName: {
            type: String,
            required: true
        }
    },

    setup(props) {
        const pokemonData = ref(null)

        const getPokemon = async () => {
            pokemonData.value = await pokeAPIController.getPokemon(props.pokeName)
        }

        getPokemon()

        return {
            pokemonData,
            getPokemon
        }
    },


    methods: {
        getPokemon(name) {
            pokeAPIController.getPokemon(name)
        }
    },


}
</script>

<template>
    {{ pokemonData }}

    Pokemon: {{ this.pokeName }}

    <button @click="getPokemon(this.pokeName)"> Test the API thingamajig</button>

    <PokemonDisplay :pokemon="this.pokemonData" /> //Change to POKEMON IN THE FORMAT OF SHOWDOWN

</template>
