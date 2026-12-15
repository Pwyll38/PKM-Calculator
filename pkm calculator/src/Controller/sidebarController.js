import { ref } from 'vue';
import localStorageController from './localStorageController';
import pokedexController from './pokedexController';

export const sidebarMenu = ref([]);


function buildSidebarMenu() {

    const teamHistory = localStorageController.getTeamHistory()

    const sidebarMenu = [{

        header: 'Teams',
        hiddenOnCollapse: 'true',

    }];

    if (teamHistory) {

        teamHistory.forEach(team => {

            if (team != null) {

                var childMenu = []

                team.pokeList.forEach(poke => {
                    childMenu.push(
                        {
                            title: poke.name,
                            href: '/pokemon?pokeName=' + poke.name,
                            icon: {
                                element: 'img',
                                class: 'pokemon-sidebar-icon',
                                attributes: {
                                    src: pokedexController.getPkmImage(poke.name),
                                    alt: poke.name
                                }
                            },
                        }
                    )
                });

                sidebarMenu.push(
                    {
                        title: team.pokeList[0].name + " Team",
                        child: childMenu,
                        href: '/team?teamID=' + team.id, //update to id
                        icon: {
                            element: 'img',
                            class: 'pokemon-sidebar-icon',
                            attributes: {
                                src: pokedexController.getPkmImage(team.pokeList[0].name),
                                alt: team.pokeList[0].name
                            }
                        },
                    }
                )
            }

        });

    }

    return sidebarMenu;
}


export function updateSidebar() {
  sidebarMenu.value = buildSidebarMenu();
}
