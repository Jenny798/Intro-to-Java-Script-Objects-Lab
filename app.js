/***********************
  POKÉMON LAB (EX 1–16)
  Run: node app2.js
************************/

/* =========================
   Exercise 1 & 2
   Create a `pokemon` array (shape: number, name, type, hp, starter)
   + include starters + Pokemon #59
   ========================= */

const pokemon = [
  // Starters
  { number: 1, name: "Bulbasaur", type: "Grass", hp: 45, starter: true },
  { number: 4, name: "Charmander", type: "Fire", hp: 39, starter: true },
  { number: 7, name: "Squirtle", type: "Water", hp: 44, starter: true },
  { number: 25, name: "Pikachu", type: "Electric", hp: 35, starter: true },

  // Evolutions (needed for Exercise 7)
  { number: 2, name: "Ivysaur", type: "Grass", hp: 60, starter: false },
  { number: 5, name: "Charmeleon", type: "Fire", hp: 58, starter: false },
  { number: 8, name: "Wartortle", type: "Water", hp: 59, starter: false },
  { number: 26, name: "Raichu", type: "Electric", hp: 60, starter: false },

  // Required: Pokemon #59
  { number: 59, name: "Arcanine", type: "Fire", hp: 90, starter: false },
];

console.log("\n===== Exercise 1 & 2 =====");
console.log("pokemon array created. Total pokemon:", pokemon.length);

// Log JUST the name of Pokemon with number 59 using the index in the array
// In our array above, Arcanine (#59) is the last item (index pokemon.length - 1).
console.log("Pokemon #59 name (by index):", pokemon[pokemon.length - 1].name);

/* =========================
   Base game object (given)
   ========================= */
const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
};

console.log("\n===== Base Game Object =====");
console.log(game);

/* =========================
   Exercise 3
   Add `difficulty` property to game
   ========================= */
console.log("\n===== Exercise 3 =====");
game.difficulty = "Medium";
console.log("game.difficulty set to:", game.difficulty);

/* =========================
   Exercise 4
   Select a starter (starter === true) and add to party using push()
   ========================= */
console.log("\n===== Exercise 4 =====");
const starterPokemon = pokemon.find((p) => p.starter === true); // first starter found
game.party.push(starterPokemon); // add to party
console.log("Starter added to party:", starterPokemon.name);
console.log("Current party:", game.party.map((p) => p.name));

/* =========================
   Exercise 5
   Choose 3 more Pokémon and add to party using push()
   ========================= */
console.log("\n===== Exercise 5 =====");
// We'll add: Pikachu, Squirtle, Arcanine (type variety + strong HP)
game.party.push(pokemon.find((p) => p.number === 25)); // Pikachu
game.party.push(pokemon.find((p) => p.number === 7));  // Squirtle
game.party.push(pokemon.find((p) => p.number === 59)); // Arcanine

console.log("Added 3 more Pokémon to party.");
console.log("Current party:", game.party.map((p) => p.name));

/* =========================
   Exercise 6
   Set completed = true for gyms with difficulty < 3
   ========================= */
console.log("\n===== Exercise 6 =====");
game.gyms.forEach((gym) => {
  if (gym.difficulty < 3) gym.completed = true;
});
console.log("Gyms updated (difficulty < 3 completed).");
console.log(game.gyms.map((g) => ({ location: g.location, completed: g.completed, difficulty: g.difficulty })));

/* =========================
   Exercise 7
   Evolve the starter in the party (replace using splice)
   ========================= */
console.log("\n===== Exercise 7 =====");
const starterIndex = game.party.findIndex((p) => p.starter === true);
const currentStarter = game.party[starterIndex];

// Map starter number -> evolved number
const evolutionMap = {
  1: 2,   // Bulbasaur -> Ivysaur
  4: 5,   // Charmander -> Charmeleon
  7: 8,   // Squirtle -> Wartortle
  25: 26, // Pikachu -> Raichu
};

const evolvedNumber = evolutionMap[currentStarter.number];
const evolvedPokemon = pokemon.find((p) => p.number === evolvedNumber);

// Replace starter with evolved form
game.party.splice(starterIndex, 1, evolvedPokemon);

console.log(`${currentStarter.name} evolved into ${evolvedPokemon.name}!`);
console.log("Current party:", game.party.map((p) => p.name));

/* =========================
   Exercise 8
   Print the name of each Pokémon in your party
   ========================= */
console.log("\n===== Exercise 8 =====");
console.log("Party Pokémon names:");
game.party.forEach((p) => console.log("-", p.name));

/* =========================
   Exercise 9
   Print all starter Pokémon from the pokemon array
   ========================= */
console.log("\n===== Exercise 9 =====");
console.log("Starter Pokémon:");
pokemon.forEach((p) => {
  if (p.starter === true) console.log("-", p.name);
});

/* =========================
   Exercise 10
   Add catchPokemon method (adds pokemonObj to party), no return
   ========================= */
console.log("\n===== Exercise 10 =====");
game.catchPokemon = function (pokemonObj) {
  this.party.push(pokemonObj);
  // no return
};

// Catch Charmeleon (example)
game.catchPokemon(pokemon.find((p) => p.number === 5));
console.log("Caught Pokemon #5 (Charmeleon).");
console.log("Current party:", game.party.map((p) => p.name));

/* =========================
   Exercise 11
   Modify catchPokemon to ALSO decrement pokeballs each catch
   Then call it and log items to confirm
   ========================= */
console.log("\n===== Exercise 11 =====");
game.catchPokemon = function (pokemonObj) {
  // add to party
  this.party.push(pokemonObj);

  // find pokeballs and decrement
  const pokeballItem = this.items.find((item) => item.name === "pokeball");
  pokeballItem.quantity -= 1;

  // no return
};

// Catch Wartortle (example)
game.catchPokemon(pokemon.find((p) => p.number === 8));
console.log("Caught Pokemon #8 (Wartortle). Pokeballs decremented by 1.");
console.log("Current party:", game.party.map((p) => p.name));
console.log("Items:", game.items);

/* =========================
   Exercise 12
   Complete gyms with difficulty < 6
   ========================= */
console.log("\n===== Exercise 12 =====");
game.gyms.forEach((gym) => {
  if (gym.difficulty < 6) gym.completed = true;
});
console.log("Gyms updated (difficulty < 6 completed).");
console.log(game.gyms.map((g) => ({ location: g.location, completed: g.completed, difficulty: g.difficulty })));

/* =========================
   Exercise 13
   Create gymStatus method to tally completed/incomplete, logs tally, no return
   ========================= */
console.log("\n===== Exercise 13 =====");
game.gymStatus = function () {
  const gymTally = { completed: 0, incomplete: 0 };

  this.gyms.forEach((gym) => {
    if (gym.completed === true) gymTally.completed++;
    else gymTally.incomplete++;
  });

  console.log("Gym tally:", gymTally);
  // no return
};

game.gymStatus();

/* =========================
   Exercise 14
   Add partyCount method that returns number of Pokémon in party
   ========================= */
console.log("\n===== Exercise 14 =====");
game.partyCount = function () {
  return this.party.length;
};

console.log("Party count:", game.partyCount());

/* =========================
   Exercise 15
   Complete gyms with difficulty < 8
   ========================= */
console.log("\n===== Exercise 15 =====");
game.gyms.forEach((gym) => {
  if (gym.difficulty < 8) gym.completed = true;
});
console.log("Gyms updated (difficulty < 8 completed).");
console.log(game.gyms.map((g) => ({ location: g.location, completed: g.completed, difficulty: g.difficulty })));

/* =========================
   Exercise 16
   Log the entire game object
   ========================= */
console.log("\n===== Exercise 16 =====");
// console.log(game); // simple view
console.dir(game, { depth: null }); // detailed nested view