/**
 * Data Catalog Project Starter Code - SEA Stage 2
 *
 * This file is where you should be doing most of your work. You should
 * also make changes to the HTML and CSS files, but we want you to prioritize
 * demonstrating your understanding of data structures, and you'll do that
 * with the JavaScript code you write in this file.
 *
 * The comments in this file are only to help you learn how the starter code
 * works. The instructions for the project are in the README. That said, here
 * are the three things you should do first to learn about the starter code:
 * - 1 - Change something small in index.html or style.css, then reload your
 *    browser and make sure you can see that change.
 * - 2 - On your browser, right click anywhere on the page and select
 *    "Inspect" to open the browser developer tools. Then, go to the "console"
 *    tab in the new window that opened up. This console is where you will see
 *    JavaScript errors and logs, which is extremely helpful for debugging.
 *    (These instructions assume you're using Chrome, opening developer tools
 *    may be different on other browsers. We suggest using Chrome.)
 * - 3 - Add another string to the titles array a few lines down. Reload your
 *    browser and observe what happens. You should see a fourth "card" appear
 *    with the string you added to the array, but a broken image.
 *
 */

// This is an array of objects (Pokemon Names)
let myPokemon = [
  {

    name: "Bulbasaur",
    type: "Grass/Poison",
    ability: "Overgrow/Chlorophyll",
    image: "assets/bulbasaur.gif",
    legendary: false

   },

   {

    name: "Ivysaur",
    type: "Grass/Poison",
    ability: "Overgrow/Chlorophyll",
    image: "assets/ivysaur.gif",
    legendary: false

   },

   {

    name: "Venusaur",
    type: "Grass/Poison",
    ability: "Overgrow/Chlorophyll",
    image: "assets/venusaur.gif",
    legendary: false
    
   },

   {

    name: "Charmander",
    type: "Fire",
    ability: "Blaze/Solar Power",
    image: "assets/charmander.gif",
    legendary: false

   },

   { 

    name: "Charmeleon",
    type: "Fire",
    ability: "Blaze/Solar Power",
    image: "assets/charmeleon.gif",
    legendary: false
    
   },

   { 

    name: "Charizard",
    type: "Fire",
    ability: "Blaze/Solar Power",
    image: "assets/charizard.gif",
    legendary: false

   },

   {
    
    name: "Squirtle",
    type: "Water",
    ability: "Torrent/Rain Dish",
    image: "assets/squirtle.gif",
    legendary: false

   },

   {

    name: "Wartortle",
    type: "Water",
    ability: "Torrent/Rain Dish",
    image: "assets/wartortle.gif",
    legendary: false
    
   },

   {

    name: "Blastoise",
    type: "Water",
    ability: "Torrent/Rain Dish",
    image: "assets/blastoise.gif",
    legendary: false

   },

   {

    name: "Pikachu",
    type: "Electr",
    ability: "Static/Lightning Rod",
    image: "assets/pikachu.gif",
    legendary: false

   },

   {
    
    name: "Raichu",
    type: "Electr",
    ability: "Static/Lightning Rod",
    image: "assets/raichu.gif",
    legendary: false

   },

   {

    name: "Growlithe",
    type: "Fire",
    ability: "Intimidate/Flash Fire/Justified",
    image: "assets/growlithe.gif",
    legendary: false

   },

   {

    name: "Arcanine",
    type: "Fire",
    ability: "Intimidate/Flash Fire/Justified",
    image: "assets/arcanine.gif",
    legendary: false

   },

   {

    name: "Gastly",
    type: "Ghost/Poison",
    ability: "Levitate Body",
    image: "assets/gastly.gif",
    legendary: false

   },

   {

    name: "Haunter",
    type: "Ghost/Poison",
    ability: "Levitate Body",
    image: "assets/haunter.gif",
    legendary: false
    
   },

   {

    name: "Gengar",
    type: "Ghost/Poison",
    ability: "Cursed Body",
    image: "assets/gengar.gif",
    legendary: false
    
   },

   {

    name: "Magikarp",
    type: "Water",
    ability: "Swift Swim/ Rattled",
    image: "assets/magikarp.gif",
    legendary: false

   },

   {

    name: "Gyarados",
    type: "Water/Flying",
    ability: "Intimidate/Moxie",
    image: "assets/gyarados.gif",
    legendary: false

   },

   {

    name: "Lapras",
    type: "Water/Ice",
    ability: "Water Absorb/Shell Armor/Hydration",
    image: "assets/lapras.gif",
    legendary: false

   },

   {

    name: "Ditto",
    type: "Normal",
    ability: "Limber/Imposter",
    image: "assets/ditto.gif",
    legendary: false

   },

   {

    name: "Eevee",
    type: "Normal",
    ability: "Run Away/Adaptability/Anticipation",
    image: "assets/eevee.gif",
    legendary: false

   },

   {

    name: "Jolteon",
    type: "Electr",
    ability: "Volt Absorb/Quick Feet",
    image: "assets/jolteon.gif",
    legendary: false

   },

   {

    name: "Porygon",
    type: "Normal",
    ability: "Trace/Download/Analytic",
    image: "assets/porygon.gif",
    legendary: false

   },

   {

    name: "Snorlax",
    type: "Normal",
    ability: "Immunity/Thick Fat/Gluttony",
    image: "assets/snorlax.gif",
    legendary: false

   },

   {

    name: "Articuno",
    type: "Ice/Flying",
    ability: "Pressure/Snow Cloak",
    image: "assets/articuno.gif",
    legendary: true

   },

   {

    name: "Zapdos",
    type: "Electr/Flying",
    ability: "Pressure/Static",
    image: "assets/zapdos.gif",
    legendary: true

   },

   {

    name: "Moltres",
    type: "Fire/Flying",
    ability: "Pressure/Flame Body",
    image: "assets/moltres.gif",
    legendary: true

   },

  {

    name: "Dratini",
    type: "Dragon",
    ability: "Shed Skin/Marvel Scale",
    image: "assets/dratini.gif",
    legendary: false

  },

  {

    name: "Dragonair",
    type: "Dragon",
    ability: "Shed Skin/Marvel Scale",
    image: "assets/dragonair.gif",
    legendary: false
    
  },

  {

    name: "Dragonite",
    type: "Dragon/Flying",
    ability: "Inner Focus/Multiscale",
    image: "assets/dragonite.gif",
    legendary: false

  },

  {

    name: "Mewtwo",
    type: "Psychc",
    ability: "Pressure/Unnerve",
    image: "assets/mewtwo.gif",
    legendary: true

  },

  {

    name: "Mew",
    type: "Psychc",
    ability: "Synchronize",
    image: "assets/mew.gif",
    legendary: true

  },

  {

    name: "Cyndaquil",
    type: "Fire",
    ability: "Blaze/Flash Fire",
    image: "assets/cyndaquil.gif",
    legendary: false

  },

  {

    name: "Quilava",
    type: "Fire",
    ability: "Blaze/Flash Fire",
    image: "assets/quilava.gif",
    legendary: false

  },

  {

    name: "Typhlosion",
    type: "Fire",
    ability: "Blaze/Flash Fire",
    image: "assets/typhlosion.gif",
    legendary: false

  },

  {

    name: "Umbreon",
    type: "Dark",
    ability: "Synchronize/Inner Focus",
    image: "assets/umbreon.gif",
    legendary: false

  },

  {

    name: "Scizor",
    type: "Bug/Steel",
    ability: "Swarm/Technician/Light Metal",
    image: "assets/scizor.gif",
    legendary: false

  },

  {

    name: "Raikou",
    type: "Electr",
    ability: "Pressure/Inner Focus",
    image: "assets/raikou.gif",
    legendary: true

  },

  {

    name: "Entei",
    type: "Fire",
    ability: "Pressure/Inner Focus",
    image: "assets/entei.gif",
    legendary: true

  },

  {

    name: "Suicune",
    type: "Water",
    ability: "Pressure/Inner Focus",
    image: "assets/suicune.gif",
    legendary: true

  },

  {

    name: "Larvitar",
    type: "Rock/Ground",
    ability: "Shed Guts Sand Veil",
    image: "assets/larvitar.gif",
    legendary: false

  },

  {

    name: "Pupitar",
    type: "Rock/Ground",
    ability: "Shed Skin",
    image: "assets/pupitar.gif",
    legendary: false

  },

  {

    name: "Tyranitar",
    type: "Rock/Dark",
    ability: "Sand Stream/Unnerve",
    image: "assets/tyranitar.gif",
    legendary: false

  },

  {

    name: "Lugia",
    type: "Psychc/Flying",
    ability: "Pressure/Multiscale",
    image: "assets/lugia.gif",
    legendary: true

  },

  {

    name: "Ho-oh",
    type: "Fire/Flying",
    ability: "Pressure/Regenerator",
    image: "assets/ho-oh.gif",
    legendary: true

  },

  {

    name: "Celebi",
    type: "Psychc/Grass",
    ability: "Natural Cure",
    image: "assets/celebi.gif",
    legendary: true

  },

  {

    name: "Torchic",
    type: "Fire",
    ability: "Blaze/Speed Roost",
    image: "assets/torchic.gif",
    legendary: false

  },

  {

    name: "Combusken",
    type: "Fire/Fight",
    ability: "Blaze/Speed Roost",
    image: "assets/combusken.gif",
    legendary: false

  },

  {

    name: "Blaziken",
    type: "Fire/Fight",
    ability: "Blaze/Speed Roost",
    image: "assets/blaziken.gif",
    legendary: false

  },

  {

    name: "Latias",
    type: "Dragon/Psychc",
    ability: "Levitate",
    image: "assets/latias.gif",
    legendary: true

  },

  {

    name: "Latios",
    type: "Dragon/Psychc",
    ability: "Levitate",
    image: "assets/latios.gif",
    legendary: true

  },

  {

    name: "Kyogre",
    type: "Water",
    ability: "Drizzel",
    image: "assets/kyogre.gif",
    legendary: true

  },

  {

    name: "Groudon",
    type: "Ground",
    ability: "Drought",
    image: "assets/groudon.gif",
    legendary: true

  },

  {

    name: "Rayquaza",
    type: "Dragon/Flying",
    ability: "Air Lock",
    image: "assets/rayquaza.gif",
    legendary: true

  },

  {

    name: "Jirachi",
    type: "Steel/Psychc",
    ability: "Serene Grace",
    image: "assets/jirachi.gif",
    legendary: true

  },

  {

    name: "Deoxys",
    type: "Psychc",
    ability: "Pressure",
    image: "assets/deoxys.gif",
    legendary: true

  },

  {

    name: "Chimchar",
    type: "Fire",
    ability: "Blaze/Iron Fist",
    image: "assets/chimchar.gif",
    legendary: false

  },

  {

    name: "Monferno",
    type: "Fire/Fight",
    ability: "Blaze/Iron Fist",
    image: "assets/monferno.gif",
    legendary: false

  },

  {

    name: "Infernape",
    type: "Fire/Fight",
    ability: "Blaze/Iron Fist",
    image: "assets/infernape.gif",
    legendary: false
    
  },

  {

    name: "Piplup",
    type: "Water",
    ability: "Torrent/Competitive",
    image: "assets/piplup.gif",
    legendary: false

  },

  {

    name: "Prinplup",
    type: "Water",
    ability: "Torrent/Competitive",
    image: "assets/prinplup.gif",
    legendary: false

  },

  {

    name: "Empoleon",
    type: "Water/Steel",
    ability: "Torrent/Competitive",
    image: "assets/empoleon.gif",
    legendary: false

  },

  {

    name: "Shinx",
    type: "Electr",
    ability: "Rivalry/Intimidate/Guts",
    image: "assets/shinx.gif",
    legendary: false

  },

  {

    name: "Luxio",
    type: "Electr",
    ability: "Rivalry/Intimidate/Guts",
    image: "assets/luxio.gif",
    legendary: false

  },

  {

    name: "Luxray",
    type: "Electr",
    ability: "Rivalry/Intimidate/Guts",
    image: "assets/luxray.gif",
    legendary: false
    
  },

  {

    name: "Riolu",
    type: "Fight",
    ability: "Steadfast/Inner Focus/Prankster",
    image: "assets/riolu.gif",
    legendary: false

  },

  {

    name: "Lucario",
    type: "Fight/Steel",
    ability: "Steadfast/Inner Focus/Prankster",
    image: "assets/lucario.gif",
    legendary: false

  },

  {

    name: "Dialga",
    type: "Steel/Dragon",
    ability: "Pressure/Telepathy",
    image: "assets/dialga.gif",
    legendary: true

  },

  {

    name: "Palkia",
    type: "Water/Dragon",
    ability: "Pressure/Telepathy",
    image: "assets/palkia.gif",
    legendary: true

  },

  {

    name: "Giratina",
    type: "Ghost/Dragon",
    ability: "Pressure/Telepathy",
    image: "assets/giratina.gif",
    legendary: true

  },

  {

    name: "Darkrai",
    type: "Dark",
    ability: "Bad Dreams",
    image: "assets/darkrai.gif",
    legendary: true

  },

  {

    name: "Arceus",
    type: "Normal",
    ability: "Multitype",
    image: "assets/arceus.gif",
    legendary: true

  },

  {

    name: "Oshawott",
    type: "Water",
    ability: "Torrent/Shell Armor",
    image: "assets/oshawott.gif",
    legendary: false

  },

  {

    name: "Dewott",
    type: "Water",
    ability: "Torrent/Shell Armor",
    image: "assets/dewott.gif",
    legendary: false
    
  },

  {

    name: "Samurott",
    type: "Water",
    ability: "Torrent/Shell Armor",
    image: "assets/samurott.gif",
    legendary: false

  },

  {

    name: "Axew",
    type: "Dragon",
    ability: "Rivalry/Mold Breaker/Unnerve",
    image: "assets/axew.gif",
    legendary: false

  },

  {

    name: "Fraxure",
    type: "Dragon",
    ability: "Rivalry/Mold Breaker/Unnerve",
    image: "assets/fraxure.gif",
    legendary: false

  },

  {

    name: "Haxorus",
    type: "Dragon",
    ability: "Rivalry/Mold Breaker/Unnerve",
    image: "assets/haxorus.gif",
    legendary: false

  },

  {

    name: "Deino",
    type: "Dark/Dragon",
    ability: "Hustle",
    image: "assets/deino.gif",
    legendary: false

  },

  {

    name: "Zweilous",
    type: "Dark/Dragon",
    ability: "Hustle",
    image: "assets/zweilous.gif",
    legendary: false

  },

  {

    name: "Hydreigon",
    type: "Dark/Dragon",
    ability: "Levitate",
    image: "assets/hydreigon.gif",
    legendary: false

  },

  {

    name: "Larvesta",
    type: "Bug/Fire",
    ability: "Flame Body/Swarm",
    image: "assets/larvesta.gif",
    legendary: true

  },

  {

    name: "Volcarona",
    type: "Bug/Fire",
    ability: "Flame Body/Swarm",
    image: "assets/volcarona.gif",
    legendary: true

  },

  {

    name: "Reshiram",
    type: "Dragon/Fire",
    ability: "Turboblaze",
    image: "assets/reshiram.gif",
    legendary: true

  },

  {

    name: "Zekrom",
    type: "Dragon/Electr",
    ability: "Teravolt",
    image: "assets/zekrom.gif",
    legendary: true

  },

  {

    name: "Keldeo",
    type: "Water/Fight",
    ability: "Justified",
    image: "assets/keldeo.gif",
    legendary: true

  },

  {

    name: "Genesect",
    type: "Bug/Steel",
    ability: "Download",
    image: "assets/genesect.gif",
    legendary: true

  },

  {

    name: "Froakie",
    type: "Water",
    ability: "Torrent/Protean",
    image: "assets/froakie.gif",
    legendary: false

  },

  {

    name: "Frogadier",
    type: "Water",
    ability: "Torrent/Protean",
    image: "assets/frogadier.gif",
    legendary: false

  },

  {

    name: "Greninja",
    type: "Water/Dark",
    ability: "Torrent/Protean",
    image: "assets/greninja.gif",
    legendary: false

  },

  {

    name: "Noibat",
    type: "Flying/Dragon",
    ability: "Frisk/Infiltrator/Telepathy",
    image: "assets/noibat.gif",
    legendary: false

  },

  {

    name: "Noivern",
    type: "Flying/Dragon",
    ability: "Frisk/Infiltrator/Telepathy",
    image: "assets/noivern.gif",
    legendary: false
    
  },

  {

    name: "Xerneas",
    type: "Fairy",
    ability: "Fairy Aura",
    image: "assets/xerneas.gif",
    legendary: true

  },

  {

    name: "Yveltal",
    type: "Dark/Flying",
    ability: "Dark Aura",
    image: "assets/yveltal.gif",
    legendary: true

  },

  {

    name: "Zygarde",
    type: "Dragon/Ground",
    ability: "Aura Break",
    image: "assets/zygarde.gif",
    legendary: true

  },

  {

    name: "Hoopa",
    type: "Psychc/Ghost",
    ability: "Magician",
    image: "assets/hoopa.gif",
    legendary: true

  },

];
// Your final submission should have much more data than this, and
// you should use more than just an array of strings to store it all.

// This function adds cards the page to display the data in the array

function editCardContent(card, pokemon) {

  card.querySelector("h2").innerText = pokemon.name;
  card.querySelector("img").src = pokemon.image;
  card.querySelector(".type-label").innerText = "Type: " + pokemon.type;
  card.querySelector(".ability-label").innerText = "Ability: " + pokemon.ability;

}


document.addEventListener("DOMContentLoaded", showCards);

function showCards() {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";
  const templateCard = document.querySelector(".card"); 

  for (let i = 0; i < myPokemon.length; i++) {
    console.log("Generating card for:", myPokemon[i].name);
    let pokemon = myPokemon[i];

    const nextCard = templateCard.cloneNode(true); // Copy the template card

    nextCard.style.setProperty("display", "block", "important");

    editCardContent(nextCard, pokemon); // Edit title and image
    cardContainer.appendChild(nextCard); // Add new card to the container
  }
}


function showLegend() {

  //Connecting To HTML
  const searchInput = document.getElementById('nameSearch');
  const typeDropdown = document.getElementById('typeFilter');
  const legendaryCheckbox = document.getElementById('legendaryFilter');
  const sortOrder = document.getElementById('sortOrder');
  const cardContainer = document.getElementById('card-container');

  // List
  let filteredPokemon = [...myPokemon];

  //Search Bar
  const searchTerm = searchInput.value.toLowerCase();
  if (searchTerm) {
    filteredPokemon = filteredPokemon.filter(p => 
      p.name.toLowerCase().includes(searchTerm)
    );  
  }

  //Filter By Type
  const selectType = typeDropdown.value;
  if (selectType !== "all") {
    filteredPokemon = filteredPokemon.filter(p =>
      p.type.includes(selectType)
    );
  }

  // Filter By Legendary 
  if (legendaryCheckbox.checked) {
    filteredPokemon = filteredPokemon.filter(p => p.legendary === true);
  }

  // Alphabetical Order
  if (sortOrder.value === "az") {
    filteredPokemon.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOrder.value === "za") {
    filteredPokemon.sort((a, b) => b.name.localeCompare(a.name));
  }

  //Cards
  cardContainer.innerHTML = "";
  const templateCard = document.querySelector(".card");

  filteredPokemon.forEach(pokemon => {
    const nextCard = templateCard.cloneNode(true);
    nextCard.style.setProperty("display", "block", "important");
    editCardContent(nextCard, pokemon);
    cardContainer.appendChild(nextCard);
  });
}

document.addEventListener("DOMContentLoaded", () => {

  showLegend();

  document.getElementById('legendaryFilter').addEventListener('change', showLegend);
  document.getElementById('nameSearch').addEventListener('input', showLegend);
  document.getElementById('sortOrder').addEventListener('change', showLegend);
  document.getElementById('typeFilter').addEventListener('change', showLegend);

});