
const megaPokemon = {
    "venusaur": { "megas": ["venusaur-mega"] },
    "charizard": { "megas": ["charizard-mega-x", "charizard-mega-y"] },
    "blastoise": { "megas": ["blastoise-mega"] },
    "beedrill": { "megas": ["beedrill-mega"] },
    "pidgeot": { "megas": ["pidgeot-mega"] },
    "raichu": { "megas": ["raichu-mega-x", "raichu-mega-y"] },
    "clefable": { "megas": ["clefable-mega"] },
    "alakazam": { "megas": ["alakazam-mega"] },
    "victreebel": { "megas": ["victreebel-mega"] },
    "slowbro": { "megas": ["slowbro-mega"] },
    "gengar": { "megas": ["gengar-mega"] },
    "kangaskhan": { "megas": ["kangaskhan-mega"] },
    "starmie": { "megas": ["starmie-mega"] },
    "pinsir": { "megas": ["pinsir-mega"] },
    "gyarados": { "megas": ["gyarados-mega"] },
    "aerodactyl": { "megas": ["aerodactyl-mega"] },
    "dragonite": { "megas": ["dragonite-mega"] },
    "mewtwo": { "megas": ["mewtwo-mega-x", "mewtwo-mega-y"] },
    "meganium": { "megas": ["meganium-mega"] },
    "feraligatr": { "megas": ["feraligatr-mega"] },
    "ampharos": { "megas": ["ampharos-mega"] },
    "steelix": { "megas": ["steelix-mega"] },
    "scizor": { "megas": ["scizor-mega"] },
    "heracross": { "megas": ["heracross-mega"] },
    "skarmory": { "megas": ["skarmory-mega"] },
    "houndoom": { "megas": ["houndoom-mega"] },
    "tyranitar": { "megas": ["tyranitar-mega"] },
    "sceptile": { "megas": ["sceptile-mega"] },
    "blaziken": { "megas": ["blaziken-mega"] },
    "swampert": { "megas": ["swampert-mega"] },
    "gardevoir": { "megas": ["gardevoir-mega"] },
    "sableye": { "megas": ["sableye-mega"] },
    "mawile": { "megas": ["mawile-mega"] },
    "aggron": { "megas": ["aggron-mega"] },
    "medicham": { "megas": ["medicham-mega"] },
    "manectric": { "megas": ["manectric-mega"] },
    "sharpedo": { "megas": ["sharpedo-mega"] },
    "camerupt": { "megas": ["camerupt-mega"] },
    "altaria": { "megas": ["altaria-mega"] },
    "banette": { "megas": ["banette-mega"] },
    "absol": { "megas": ["absol-mega", "absol-mega-z"] },
    "chimecho": { "megas": ["chimecho-mega"] },
    "glalie": { "megas": ["glalie-mega"] },
    "froslass": { "megas": ["froslass-mega"] },
    "salamence": { "megas": ["salamence-mega"] },
    "metagross": { "megas": ["metagross-mega"] },
    "latias": { "megas": ["latias-mega"] },
    "latios": { "megas": ["latios-mega"] },
    "rayquaza": { "megas": ["rayquaza-mega"] },
    "staraptor": { "megas": ["staraptor-mega"] },
    "lopunny": { "megas": ["lopunny-mega"] },
    "garchomp": { "megas": ["garchomp-mega", "garchomp-mega-z"] },
    "lucario": { "megas": ["lucario-mega", "lucario-mega-z"] },
    "abomasnow": { "megas": ["abomasnow-mega"] },
    "gallade": { "megas": ["gallade-mega"] },
    "heatran": { "megas": ["heatran-mega"] },
    "darkrai": { "megas": ["darkrai-mega"] },
    "excadrill": { "megas": ["excadrill-mega"] },
    "audino": { "megas": ["audino-mega"] },
    "scolipede": { "megas": ["scolipede-mega"] },
    "scrafty": { "megas": ["scrafty-mega"] },
    "eelektross": { "megas": ["eelektross-mega"] },
    "chandelure": { "megas": ["chandelure-mega"] },
    "golurk": { "megas": ["golurk-mega"] },
    "chesnaught": { "megas": ["chesnaught-mega"] },
    "delphox": { "megas": ["delphox-mega"] },
    "greninja": { "megas": ["greninja-mega"] },
    "meowstic": { "megas": ["meowstic-mega"] },
    "pyroar": { "megas": ["pyroar-mega"] },
    "floette": { "megas": ["floette-mega"] },
    "malamar": { "megas": ["malamar-mega"] },
    "barbaracle": { "megas": ["barbaracle-mega"] },
    "dragalge": { "megas": ["dragalge-mega"] },
    "hawlucha": { "megas": ["hawlucha-mega"] },
    "zygarde": { "megas": ["zygarde-mega"] },
    "crabominable": { "megas": ["crabominable-mega"] },
    "golisopod": { "megas": ["golisopod-mega"] },
    "drampa": { "megas": ["drampa-mega"] },
    "magearna": { "megas": ["magearna-mega"] },
    "zeraora": { "megas": ["zeraora-mega"] },
    "falinks": { "megas": ["falinks-mega"] },
    "scovillain": { "megas": ["scovillain-mega"] },
    "glimmora": { "megas": ["glimmora-mega"] },
    "tatsugiri": { "megas": ["tatsugiri-mega"] },
    "baxcalibur": { "megas": ["baxcalibur-mega"] }
};

function getAllMega(){
    return megaPokemon
}

async function nameToNumber(name) {

    var raw;

    await fetch('./src/db/pokedexNumber.json').then(r => r.json()).then(data => raw = data);

    console.log(raw);


    var pkmobj = raw.filter(e => e.name == name)

    return pkmobj.number

}

function getPkmImage(name) {
    const specialNames = {
        "garchomp-mega-z": "garchomp-megaz",
        "lucario-mega-z": "lucario-megaz",
        "absol-mega-z": "absol-megaz"
    };

    let id = name
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/♀/g, "-f")
        .replace(/♂/g, "-m")
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");

    id = specialNames[id] || id;

    return `https://play.pokemonshowdown.com/sprites/dex/${id}.png`;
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




export default { nameToNumber, getPkmImage, getItemImage, getTypeImage, getAllMega }