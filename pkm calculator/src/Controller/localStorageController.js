import showdownPokesController from "./showdownPokesController";
import dataScraper from "./dataScraper";
import { updateSidebar } from "./sidebarController";

function getTeamHistory() {
    return JSON.parse(localStorage.getItem('teamHistory'))
}

function getTeam(teamID) {
    const teamHistory = getTeamHistory();

    return teamHistory.find(element => element.id == teamID) || 'no team';

}

function deleteTeam(teamID) {
    var registeredTeams = getTeamHistory()

    const updatedTeams = registeredTeams.filter(function (item) {
        return item.id != teamID
    })

    localStorage.setItem('teamHistory', JSON.stringify(updatedTeams));

    updateSidebar()

}

function updateTeam(teamID, team){
    var registeredTeams = getTeamHistory()

    const updatedTeams = registeredTeams.filter(function (item) {
        return item.id != teamID
    }).concat(JSON.parse(JSON.stringify(team)))

    localStorage.setItem('teamHistory', JSON.stringify(updatedTeams));

    updateSidebar()

}

function createTeam(importString) {
    var team = showdownPokesController.importPokes(importString, 'Pwylls')

    var teamStructured = {
        'id': Date.now(),
        'pokeList': team,
        'matches': [],
        'description': 'Recently created team'
    }

    var teamHistory = getTeamHistory()

    if (teamHistory === null) {
        teamHistory = []

        teamHistory[0] = teamStructured
        localStorage.setItem('teamHistory', JSON.stringify(teamHistory))
    } else {
        teamHistory.push(teamStructured)

        localStorage.setItem('teamHistory', JSON.stringify(teamHistory));
    }

    updateSidebar()

    return teamStructured
}

function getUsageData() {
    return JSON.parse(localStorage.getItem('usageData'))
}

function getTopPokemon() {
    return JSON.parse(localStorage.getItem('topPokemon'))
}

async function buildLocalStorage() {

    if (localStorage.getItem('usageData') === null) {
        console.log('Saving usageData to local storage...');

        const usageData = await dataScraper.getUsageData();
        localStorage.setItem('usageData', JSON.stringify(usageData));
    }

    if (localStorage.getItem('topPokemon') === null) {
        console.log('Saving topPokemon usageData to local storage...');

        const topPokemon = await dataScraper.getTopPokemon();
        localStorage.setItem('topPokemon', JSON.stringify(topPokemon));
    }



}

export default { getTeamHistory, getTeam, deleteTeam, createTeam, buildLocalStorage, getUsageData, getTopPokemon, updateTeam }