<script>
import pokedexController from '../../Controller/pokedexController.js';

export default {
    name: "PokemonDisplay",

    props: {
        pokemon: {
            default: () => ({
                name: 'ditto',
                types: [],
                abilities: [],
                item: 'oran berry',
                bs: {
                    hp: 48,
                    atk: 48,
                    def: 48,
                    spa: 48,
                    spd: 48,
                    spe: 48
                },
                megas: []
            })
        }
    },

    computed: {
        displayedPokemon() {
            if (this.pokemon.isMega && this.pokemon.megas.length > 0) {
                return this.pokemon.megas[0] //CHANGE TO CHOOSE MEGA
            }

            return this.pokemon
        }
    },


    methods: {
        getStatPercentage(value) {
            return (value / 255) * 100
        },

        getStatColor(value) {
            const percentage = this.getStatPercentage(value)

            const hue = (percentage / 100) * 190

            return `hsl(${hue}, 100%, 50%)`
        },

        getPkmImage(name) {
            return pokedexController.getPkmImage(name)
        },

        getItemImage(item) {
            return pokedexController.getItemImage(item)
        },

        getTypeImage(type) {
            return pokedexController.getTypeImage(type)
        },

        goToPage(path) {
            this.$router.push(path)
        },

        changeMegaForm() {
            this.pokemon.isMega = !this.pokemon.isMega
        },

    }

}
</script>

<template>
    <div v-if="pokemon.megas.length > 0">
        <input type="checkbox" :checked="pokemon.isMega" @change="changeMegaForm">
        Mega
    </div>

    <div id="container" @click="goToPage('/pokemon?pokeName=' + displayedPokemon.name)">

        <img :src="getPkmImage(displayedPokemon.name)" alt="">

        <img v-if="displayedPokemon.item" :src="getItemImage(displayedPokemon.item)" alt="">

        <h2>{{ displayedPokemon.name }}</h2>

        <div v-for="(type, index) in displayedPokemon.types" :key="index">
            <img :src="getTypeImage(type)" alt="">
        </div>

        <p>Ability:</p>

        <div v-for="(ability, index) in displayedPokemon.abilities" :key="index">
            {{ ability }}
        </div>

        <p v-if="displayedPokemon.nature">
            {{ displayedPokemon.nature }}
        </p>

        <h3>Base Stats</h3>

        <div class="stats">
            <div v-for="(value, stat) in displayedPokemon.bs" :key="stat" class="stat-row">
                <span class="stat-name">{{ stat.toUpperCase() }}</span>

                <div class="stat-bar">
                    <div class="stat-fill" :style="{
                        width: getStatPercentage(value) + '%',
                        backgroundColor: getStatColor(value)
                    }"></div>
                </div>

                <span class="stat-value">{{ value }}</span>
            </div>
        </div>

        <div v-for="(move, index) in displayedPokemon.moves" :key="index">
            {{ move }}
        </div>

    </div>
</template>

<style scoped>
#container {
    background-color: grey;
    border: 2px solid floralwhite;
    padding: 20px;
    border-radius: 12px;
    width: 300px;
}

.stats {
    margin-top: 15px;
}

.stat-row {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    gap: 10px;
}

.stat-name {
    width: 40px;
    font-size: 12px;
    font-weight: bold;
}

.stat-bar {
    flex: 1;
    height: 12px;
    background-color: #444;
    border-radius: 10px;
    overflow: hidden;
}

.stat-fill {
    height: 100%;
    border-radius: 10px;
    transition:
        width 0.8s ease,
        background-color 0.8s ease;
}




.stat-value {
    width: 30px;
    text-align: right;
    font-size: 13px;
}
</style>
