import { calculate, Generations, Pokemon, Move, Field, toID } from '@smogon/calc';

async function nameToNumber(name) {

    var raw;

    await fetch('./src/db/pokedexNumber.json').then(r => r.json()).then(data => raw = data);

    console.log(raw);


    var pkmobj = raw.filter(e => e.name == name)

    return pkmobj.number

}

function getPkmImage(name) {
    return 'https://play.pokemonshowdown.com/sprites/dex/' + name.toLowerCase() + '.png'

}


function getItemImage(itemName) {

    const getChars = (s, n) => s.substring(s.length - n);


    if (getChars(itemName, 3) === 'ite') {
        return 'https://serebii.net/itemdex/sprites/za/' + itemName.toLowerCase().split(" ").join("") + '.png'
    }

    return 'https://serebii.net/itemdex/sprites/sv/' + itemName.toLowerCase().split(" ").join("") + '.png'

}

function getTypeImage(type) {
    return 'https://play.pokemonshowdown.com/sprites/types/' + type + '.png'
}




export default { nameToNumber, getPkmImage, getItemImage, getTypeImage }