function getPkmImage(name) {

    return 'https://play.pokemonshowdown.com/sprites/dex/' + name.toLowerCase() + '.png'

};

function getTeamHistory() {
    return JSON.parse(localStorage.getItem('friendlyTeamsHistory'))
}


function buildSidebarMenu() {

    const teamHistory = getTeamHistory()

    const sidebarMenu = [{

        header: 'Teams',
        hiddenOnCollapse: 'true',

    }];

    teamHistory.forEach(team => {

        if (team != null) {

            var childMenu = []

            team.forEach(poke => {
                childMenu.push(
                    {
                        title: poke.name,
                        href: '/poke?poke=' + poke.name,
                        icon: {
                            element: 'img',
                            class: 'pokemon-sidebar-icon',
                            attributes: {
                                src: getPkmImage(poke.name),
                                alt: poke.name
                            }
                        },
                    }
                )
            });

            sidebarMenu.push(
                {
                    title: team[0].name + " Team",
                    child: childMenu,
                    href: '/team?team=' + team[0].name + "Team",
                    icon: {
                        element: 'img',
                        class: 'pokemon-sidebar-icon',
                        attributes: {
                            src: getPkmImage(team[0].name),
                            alt: team[0].name
                        }
                    },
                }
            )
        }

    });



    return sidebarMenu;
}

export default {buildSidebarMenu, getTeamHistory}