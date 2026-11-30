<script>
import { ref, watch } from 'vue';
import pokedexController from '../../Controller/pokedexController';
import localStorageController from '../../Controller/localStorageController';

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

        return { team };
    },
}
</script>

<template>
    Team ID: {{ teamID }}
    TEAM: {{ team }}
</template>
