import pokeAPIController from "./pokeAPIController";
import pokedexController from "./pokedexController";

async function getCompData() {

    var rawData

    await fetch('https://eurekaffeine.github.io/pokemon-champions-scraper/battle_meta.json').then(r => r.json())
        .then(data => rawData = data)

    console.log(rawData);


    return rawData;


}

async function getUsageData() {

    //Padrao: {Regulation: XXX, Pokemon: [dex_id,form,name,rank,top_abilites,top_items,top_moves,top_teammates,top_tera_types,usage_rate,win_rate]}


    const rawData = await getCompData()

    const usageData = {
        'Regulation': rawData.season.name,
        'Pokemon': rawData.pokemon_usage
    }

    return usageData

}

async function getTopPokemon(ammount) {
    var usage = await getUsageData()

    var topPokemon = []

    for (const element of usage.Pokemon) {

        if (element.usage_rate <= 0.0001) continue;

        if (topPokemon.length >= ammount) break;

        topPokemon.push({
            name: element.name,
            evs: {
                hp: 0,
                atk: 0,
                def: 0,
                spa: 0,
                spd: 0,
                spe: 0
            }
        });

        const megaPokemon = pokedexController.getAllMega()

        if (megaPokemon[element.name.toLowerCase()]) {

            for (const mega of megaPokemon[element.name.toLowerCase()].megas) {

                const megaMon = await pokeAPIController.getMega(mega);

                if (megaMon !== null) {

                    topPokemon.push({
                        name: megaMon.name,
                        evs: {
                            hp: 0,
                            atk: 0,
                            def: 0,
                            spa: 0,
                            spd: 0,
                            spe: 0
                        }
                    });
                }
            }
        }
    }

    return topPokemon
}



export default { getUsageData, getTopPokemon }