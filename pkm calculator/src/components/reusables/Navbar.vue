<script>
import { ref } from 'vue';


export default {

    setup() {
        
        const searchText = ref('')

        return {
            searchText
        }
    },

    methods: {
        goToPage(path) {
            this.$router.push(path)
        }
    },
}

</script>

<template>

    <div id="header">
        <div class=navbarButton @click="goToPage('/')">
            Home
        </div>
        <div class=navbarButton @click="goToPage('/speedtiers')">
            Speedtiers
        </div>
        <div class=navbarButton @click="goToPage('/quiz')">
            Quiz
        </div>
        <div>
            <textarea name="Pokemon Search" v-model="searchText"></textarea>
            <div class=navbarButton @click="goToPage('/pokemon?pokeName='+searchText)">Search</div>
        </div>


    </div>

</template>

<style>
.navbarButton {
    background-color: gray;
    border-color: azure;

    border: 4px double #ffffff;

    display: flex;
    flex-direction: column;

}

.navbarButton:hover {
    cursor: pointer;
}

#header {

    font-family: Verdana, Geneva, Tahoma, sans-serif;
    color: var(--outline-color-dark);
    margin: 1em auto;
    font-size: 1em;

    max-width: 100%;
    padding: 2% 3%;
    border-radius: 1em;
    border: 4px double #ffffff;

    filter: none;
    text-align: center;

    margin-top: -6%;


    display: flex;
    align-items: flex-start;

}
</style>