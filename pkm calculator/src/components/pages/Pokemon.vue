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
        const pokemonData = ref({name : 'Placeholder'})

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

    <PokemonDisplay :pokemon="this.pokemonData" />

    <div>
        Extra info div

        Weight: {{ pokemonData.weightkg }} kg

    </div>


</template>
