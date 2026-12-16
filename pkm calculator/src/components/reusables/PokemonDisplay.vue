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
                }
            })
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
        }
    }

}
</script>

<template>


    <div id="container" @click="goToPage('/pokemon?pokeName=' + pokemon.name)">

        <img :src="getPkmImage(pokemon.name)" alt="">

        <img v-if="pokemon.item" :src="getItemImage(pokemon.item)" alt="">

        <h2>{{ pokemon.name }}</h2>

        <div v-for="(type, index) in pokemon.types" :key="index">
            <img :src="getTypeImage(type)" alt="">
        </div>

        <p>
            Ability:
        <div v-for="(ability, index) in pokemon.abilities" :key="index"> {{ ability }}</div>
        </p>

        <p v-if="pokemon.nature"> {{ pokemon.nature }}</p>

        <h3>Base Stats</h3>

        <div class="stats">
            <div v-for="(value, stat) in pokemon.bs" :key="stat" class="stat-row">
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

        <div v-for="(move, index) in pokemon.moves">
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
