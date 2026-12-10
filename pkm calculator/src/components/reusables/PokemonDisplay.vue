<script>
export default {
    name: "PokemonDisplay",

    props: {
        pokemon: {
            default: () => ({
                name: 'ditto',
                types: [],
                abilities: [],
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
        getPkmImage(name) {
            return 'https://play.pokemonshowdown.com/sprites/dex/' + name.toLowerCase() + '.png'
        },

        getTypeImage(type) {
            return 'https://play.pokemonshowdown.com/sprites/types/' + type + '.png'
        },

        getStatPercentage(value) {
            return (value / 255) * 100
        }
    }
}
</script>

<template>
    <div id="container">

        <img :src="getPkmImage(pokemon.name)" alt="">

        <h2>{{ pokemon.name }}</h2>

        <div v-for="(type, index) in pokemon.types" :key="index">
            <img :src="getTypeImage(type)" alt="">
        </div>

        <p>
            Ability: {{ pokemon.abilities[0] }}
        </p>

        <h3>Base Stats</h3>

        <div class="stats">
            <div
                v-for="(value, stat) in pokemon.bs"
                :key="stat"
                class="stat-row"
            >
                <span class="stat-name">{{ stat.toUpperCase() }}</span>

                <div class="stat-bar">
                    <div
                        class="stat-fill"
                        :style="{ width: getStatPercentage(value) + '%' }"
                    ></div>
                </div>

                <span class="stat-value">{{ value }}</span>
            </div>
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
    background-color: #4caf50;
    border-radius: 10px;
    transition: width 0.5s ease;
}

.stat-value {
    width: 30px;
    text-align: right;
    font-size: 13px;
}
</style>
