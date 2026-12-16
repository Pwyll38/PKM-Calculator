<script>
import { ref } from 'vue';
import dmgCalculator from '../../Controller/dmgCalculator';
import pokedexController from '../../Controller/pokedexController';

export default {
    name: 'MovesTable',


    props: { pokemon: { default: () => ({ name: 'ditto', types: [], abilities: [], item: 'oran berry', bs: { hp: 48, atk: 48, def: 48, spa: 48, spd: 48, spe: 48 } }) }, enemies: { type: Array, default: () => [{ name: 'Ditto', types: [], abilities: [], item: 'oran berry', bs: { hp: 48, atk: 48, def: 48, spa: 48, spd: 48, spe: 48 }, evs: { hp: 48, atk: 48, def: 48, spa: 48, spd: 48, spe: 48 } }] } },

    setup() {
        const conditions = ref({});
        return { conditions };
    },

    methods: {
        getPkmImage(name) {
            return pokedexController.getPkmImage(name)
        },

        buildTableHeaders() {

            const headers = [{ text: "MOVE", value: "move" }];
            this.enemies.forEach(enemy => {
                headers.push({ text: enemy.name, value: enemy.name });
            });
            return headers;
        },
        buildTableItems(poke) {

            const items = [];
            items.push({ move: 'Speed Tiers' });
            if (poke.moves) {
                poke.moves.forEach(move => {
                    items.push({ move: move })
                });
            } items.forEach(item => {
                this.enemies.forEach(enemy => {

                    if (item.move === 'Speed Tiers') {
                        item[enemy.name] = dmgCalculator.calcBaseSpeed(poke, enemy, item.move, this.conditions);
                    } else {
                        item[enemy.name] = dmgCalculator.calc(poke, enemy, item.move, this.conditions);
                    }
                });
            }); return items;
        }
    }
}; </script>

<template>
    <div v-if="enemies.length > 0">

        <div class="conditions">
            <label>
                <input type="checkbox" :checked="conditions.weather === 'Sun'"
                    @change="conditions.weather = conditions.weather === 'Sun' ? '' : 'Sun'">
                Sun
            </label>

            <label>
                <input type="checkbox" :checked="conditions.weather === 'Rain'"
                    @change="conditions.weather = conditions.weather === 'Rain' ? '' : 'Rain'">
                Rain
            </label>

            <label>
                <input type="checkbox" :checked="conditions.terrain === 'Electric'"
                    @change="conditions.terrain = conditions.terrain === 'Electric' ? '' : 'Electric'">
                Electric terrain
            </label>

            <label>
                <input type="checkbox" :checked="conditions.offensiveTera === 'Y'"
                    @change="conditions.offensiveTera = conditions.offensiveTera === 'Y' ? '' : 'Y'">
                Tera
            </label>
        </div>

        <div class="table-container">
            <table class="moves-table">

                <thead>
                    <tr>
                        <th v-for="header in buildTableHeaders()" :key="header.value">

                            <img :src="getPkmImage(header.text)" alt="">
                            {{ header.text }}

                        </th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="(item, index) in buildTableItems(pokemon)" :key="index">
                        <td v-for="header in buildTableHeaders()" :key="header.value">
                            {{ item[header.value] ?? '' }}
                        </td>
                    </tr>
                </tbody>

            </table>
        </div>

    </div>


</template>

<style scoped>
.conditions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    margin-bottom: 15px;
}

.conditions label {
    display: flex;
    align-items: center;
    gap: 5px;
    cursor: pointer;
}

.table-container {
    width: 100%;
    overflow-x: auto;
}

.moves-table {
    width: 100%;
    border-collapse: collapse;
    text-align: center;
}

.moves-table th,
.moves-table td {
    border: 1px solid #ddd;
    padding: 10px;
}

.moves-table th {
    background-color: #333;
    color: white;
    font-weight: bold;
}



.moves-table td:first-child {
    font-weight: bold;
    text-align: left;
}

.moves-table th:first-child,
.moves-table td:first-child {
    position: sticky;
    left: 0;
    z-index: 2;
    background-color: gray;
}

.moves-table th:first-child {
    z-index: 3;
    background-color: #333;
    color: white;
}

.moves-table th:first-child,
.moves-table td:first-child {
    min-width: 150px;
}

.moves-table th:first-child,
.moves-table td:first-child {
    box-shadow: 2px 0 5px rgba(0, 0, 0, 0.15);
}
</style>
