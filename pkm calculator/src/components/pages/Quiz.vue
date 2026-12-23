<script>

import localStorageController from '../../Controller/localStorageController.js';
import pokeAPIController from '../../Controller/pokeAPIController.js';
import pokedexController from '../../Controller/pokedexController.js';

import { ref } from "vue";


export default {

    name: 'Quiz',

    setup() {

        const points = ref(0);
        const pokeOptions = ref()

        const getPokeOptions = async () => {
            pokeOptions.value = await localStorageController.getTopPokemon();
        };

        getPokeOptions();
        const question = ref({})
        const answered = ref(false)

        return { points, pokeOptions, question, answered };
    },



    methods: {
        getPkmImage(name) {
            return pokedexController.getPkmImage(name)
        },
        getRandomStat() {
            var atributes = Object.keys(this.pokeOptions[0].evs)

            return atributes[Math.floor(Math.random() * atributes.length)]

        },
        async getQuestion() {

            this.answered = false

            var poke1 = this.pokeOptions[Math.floor(Math.random() * this.pokeOptions.length)].name
            var poke2 = this.pokeOptions[Math.floor(Math.random() * this.pokeOptions.length)].name


            var poke1stats = await pokeAPIController.getBaseStats(poke1)
            var poke2stats = await pokeAPIController.getBaseStats(poke2)

            var statNum = Math.floor(Math.random() * poke1stats.length)

            var stat = poke1stats[statNum].stat.name

            var poke1stat = poke1stats[statNum].base_stat
            var poke2stat = poke2stats[statNum].base_stat

            var answer = poke1stat > poke2stat ? 1 : 2


            this.question = {
                poke1: poke1,
                poke2: poke2,
                poke1stat: poke1stat,
                poke2stat: poke2stat,
                stat: stat,
                answer: answer
            }
        },
        handleAnswer(answer) {
            if (this.question.answer == answer) {
                this.points += 1
            } else {
                this.points -= 1
            }
            this.answered = true
        }
    }



}

</script>

<template>

    TO-DO: LOADING

    Points: {{ points }}

    <button v-if="Object.keys(question).length === 0" @click="getQuestion()">Start quiz</button>

    <div v-if="Object.keys(question).length !== 0">
        Question: Which of these has the highest {{ question.stat }}?

        <button @click="handleAnswer(1)">
            <img v-if="question.poke1" :src="getPkmImage(question.poke1)">
            {{ question.poke1 }}
        </button>
        <button @click="handleAnswer(2)">
            <img v-if="question.poke2" :src="getPkmImage(question.poke2)">
            {{ question.poke2 }}
        </button>

        <div v-if="this.answered">
            {{ question.poke1 }}'s {{ question.stat }}: {{ question.poke1stat }} 
            {{ question.poke2 }}'s {{ question.stat }}: {{ question.poke2stat }} 
            <button @click="getQuestion()">New question

            </button>
        </div>

    </div>

</template>

<style scoped></style>
