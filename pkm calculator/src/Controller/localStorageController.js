import ShowdownPokesController from "./ShowdownPokesController";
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

function createTeam(importString) {
    var team = ShowdownPokesController.importPokes(importString, 'Pwylls')

    var teamStructured = {
        'id': Date.now(),
        'pokeList': team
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

export default { getTeamHistory, getTeam, deleteTeam, createTeam }