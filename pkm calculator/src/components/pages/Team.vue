<script>
import { ref, watch } from 'vue';
import localStorageController from '../../Controller/localStorageController';
import PokemonDisplay from '../reusables/PokemonDisplay.vue';
import router from '../../router/index.js';
import MovesTable from '../reusables/MovesTable.vue';
import dataScraper from '../../Controller/dataScraper.js';
import pokeAPIController from '../../Controller/pokeAPIController.js';

export default {
    name: "Team",

    props: {
        teamID: {
            type: String,
            required: true
        }
    },

    setup(props) {
        const team = ref(localStorageController.getTeam(props.teamID));

        watch(() => props.teamID, (newTeamID) => {
            team.value = localStorageController.getTeam(newTeamID);
        });

        const enemies = ref([]);

        const getEnemies = async () => {
            enemies.value = await localStorageController.getTopPokemon();
        };

        getEnemies();

        const EVDisplay = ref(false);
        const newMatch = ref({})

        return { team, enemies, EVDisplay, newMatch };
    },
    methods: {
        deleteTeam() {
            localStorageController.deleteTeam(this.teamID);
            router.push('/');
        },
        updateTeamDescription() {
            localStorageController.updateTeam(this.teamID, this.team);
        },
        updateTeamMatches() {
            this.team.matches.push(this.newMatch)
            localStorageController.updateTeam(this.teamID, this.team);
            this.newMatch = {}
        },
        getBrings(brings){
            var bringsPkm = []
            if (brings) {
                brings.split('').forEach(bring => {
                    bringsPkm.push(this.team.pokeList[bring].name)
                });
            }
            return bringsPkm
        },

        getDisplayedPokemon(poke) {
            if (poke.isMega && poke.megas?.length > 0) {
                return poke.megas[0];
            }

            return poke;
        }
    }

}
</script>

<template>
    Team ID: {{ teamID }}

    <button @click="deleteTeam()">DELETE TEAM</button>
    <button @click="updateTeam()">UPDATE TEAM (WIP) </button>

    {{ team.description }}

    <textarea v-model="team.description">add description</textarea>
    <div>Description</div>
    <button @click="updateTeamDescription(teamID, team.description)">Update description</button>

    <div>
        New Match
        <button @click="newMatch.result = 'win'; updateTeamMatches()">+ Win</button>
        <button @click="newMatch.result = 'loss'; updateTeamMatches()">+ Loss</button>


        <div>Observation</div>
        <textarea v-model="newMatch.observation">add observation</textarea>

        <div>Brings</div>
        <textarea v-model="newMatch.brings">add brings</textarea>

        <div>Opponent</div>
        <textarea v-model="newMatch.opponent">add opponent</textarea>
    </div>


    <div>
        {{ team.matches }}
        
        Matches
        {{team.matches.length}}

        Winrate
        {{Math.floor((team.matches.filter(c => c.result === 'win').length/team.matches.length) * 100)  }}%

        Wins
        {{team.matches.filter(c => c.result === 'win').length}}

        Losses
        {{team.matches.filter(c => c.result === 'loss').length}}

        Bring Winrate per pkm
        Winrate VS

    </div>

    Matches
    <div v-for="(match, index) in team.matches">
        Match {{ index }} - 

        Observation:
        {{ match.observation }} -
        Brings: 
        {{ getBrings(match.brings) }} - 
        Opponent: 
        {{ match.opponent }} - 
        Result: 
        {{ match.result }}
    </div>  

    <li>
        <ul v-for="(poke, index) in team.pokeList" :key="index">

            <PokemonDisplay :pokemon="poke" />

            <button @click="EVDisplay ? EVDisplay = false : EVDisplay = true">Toggle EV Display</button>

            <div v-if="EVDisplay">TO-DO: IMPLEMENT Stats with EVs: {{ poke }}</div>

            <div v-if="poke.megas.length > 0">
                <input type="checkbox" v-model="poke.isMega">
                Mega

            </div>

            <MovesTable :pokemon="getDisplayedPokemon(poke)" :enemies="enemies" />


        </ul>
    </li>

</template>
