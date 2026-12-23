import pokedexController from "./pokedexController";

//WRITE INTO FILE TO STOP CONSUMING API?


function capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

async function getPokemon(name) {
    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
        );

        if (!response.ok) {
            throw new Error(`Pokemon "${name}" not found`);
        }

        const data = await response.json();

        return formatPokemonAPIOutput(data);

    } catch (error) {
        console.error("Error fetching Pokemon:", error);
        return null;
    }
}

async function formatPokemonAPIOutput(rawOutput) {

    var typeList = []
    var abilityList = []

    rawOutput.types.forEach(type => {
        typeList.push(capitalizeFirstLetter(type.type.name))
    });

    rawOutput.abilities.forEach(ability => {
        abilityList.push(capitalizeFirstLetter(ability.ability.name))
    });

    return {
        types: typeList || [],
        bs: {
            hp: rawOutput.stats[0].base_stat ?? 0,
            at: rawOutput.stats[1].base_stat ?? 0,
            df: rawOutput.stats[2].base_stat ?? 0,
            sa: rawOutput.stats[3].base_stat ?? 0,
            sd: rawOutput.stats[4].base_stat ?? 0,
            sp: rawOutput.stats[5].base_stat ?? 0
        },
        weightkg: rawOutput.weight ?? 0,
        abilities: abilityList || {},
        otherFormes: rawOutput.forms || [],
        name: capitalizeFirstLetter(rawOutput.name) || "",
        nature: "Hardy",
        level: 50,
        evs: {
            hp: 0,
            at: 0,
            df: 0,
            sa: 0,
            sd: 0,
            sp: 0
        },
        megas: await Promise.all(
            (pokedexController.getAllMega()[rawOutput.name] ?? []).map(
                mega => getMega(mega)
            )
        )
    }


}
async function getBaseSpeed(name) {
    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
        );

        if (!response.ok) {
            throw new Error(`Pokémon "${name}" not found`);
        }

        const pokemon = await response.json();

        const speed = pokemon.stats.find(
            stat => stat.stat.name === "speed"
        );

        return speed.base_stat;
    } catch (error) {
        console.error(error.message);
        return null;
    }
}

async function getBaseStats(name) {
    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
        );

        if (!response.ok) {
            throw new Error(`Pokémon "${name}" not found`);
        }

        const pokemon = await response.json();

        return pokemon.stats;
    } catch (error) {
        console.error(error.message);
        return null;
    }
}

async function getMega(name) {
    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${name}`
        );

        if (!response.ok) {
            throw new Error(`Mega "${name}" not found`);
        }

        const data = await response.json();

        return formatPokemonAPIOutput(data);

    } catch (error) {
        console.error("Error fetching Mega:", error);
        return null;
    }
}

export default { getPokemon, getBaseSpeed, getMega, getBaseStats }