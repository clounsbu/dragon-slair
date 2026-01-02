let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let monsterHealth;
let inventory = ["bo staff "];
const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");
//Creates an emoty array and object and assigns it to locations
const weapons = [
  {
    name: "bo staff",
    power: 5,
  },
  {
    name: "dagger",
    power: 30,
  },
  {
    name: "bow",
    power: 50,
  },
  {
    name: "slair sword",
    power: 100,
  },
];
const locations = [
  {
    name: "town square",
    "button text": ["Go to store", "Go to cave", "Fight dragon"],
    "button functions": [goStore, goCave, fightDragon],
    text: `You are in the town square. You see a sign that says "store"`,
  },
  {
    name: "store",
    "button text": [
      "Buy 10 health (10 gold)",
      "Buy Weapon (30 gold)",
      "Go to town square",
    ],
    "button functions": [buyHealth, buyWeapon, goTown],
    text: `Entered store`,
  },
  {
    name: "cave",
    "button text": [
      "Fight Demigorgan",
      "Fight fanged beast",
      "Go to Town Square",
    ],

    "button functions": [fightDemigoragan, fightBeast, goTown],
    text: `You entered the cave and see monsters. What would you like to do?`,
  },
  {
    name: "fight",
    "button text": ["Attack", "Dodge", "Run"],
    "button functions": [attack, dodge, goTown],
    text: "You are fighting a monster!",
  },
  {
    name: "kill monster",
    "button text": ["Go to town square", " ", " "],
    "button functions": [goTown, goTown, easterEgg],
    text: "The monster screams as it dies. You gained experience points and found gold!",
  },
  {
    name: "lose",
    "button text": ["Replay", "Replay", "Replay"],
    "button functions": [restart, restart, restart],
    text: `You have been defeated by the monster, you died.`,
  },
  {
    name: "win",
    "button text": ["Replay", "Replay", "Replay"],
    "button functions": [restart, restart, restart],
    text: `You have defeated the dragon, you Win the Game!!!.`,
  },
  {
    name: "easter egg",
    "button text": ["2", "8", "Go to town square?"],
    "button functions": [pickTwo, pickEight, goTown],
    text: `You find a secret game. Pick a number above. Ten numbers will be randomly chosen btween 0 and 10. If the number you choose matches one of the random numbers you win!`,
  },
];
const monsters = [
  {
    name: "demigorgan",
    level: 2,
    health: 15,
  },
  {
    name: "fanged beast",
    level: 8,
    health: 60,
  },
  {
    name: "dragon",
    level: 20,
    health: 300,
  },
];
//  initialize buttons
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;
function update(location) {
  monsterStats.style.display = "none";
  text.textContent = location.text;
  button1.innerText = location["button text"][0];
  button2.innerText = location["button text"][1];
  button3.innerText = location["button text"][2];
  button1.onclick = location["button functions"][0];
  button2.onclick = location["button functions"][1];
  button3.onclick = location["button functions"][2];
}
function goTown() {
  update(locations[0]);
}

function goStore() {
  update(locations[1]);
}
function goCave() {
  update(locations[2]);
}

function buyHealth() {
  //subtract 10 from gold

  if (gold >= 10) {
    gold -= 10;
    goldText.innerText = gold;
    //add 10 to health
    health += 10;
    healthText.innerText = health;
  } else {
    text.innerText = "Not enough gold";
  }
}
function buyWeapon() {
  if (currentWeapon < weapons.length - 1) {
    if (gold >= 30) {
      gold -= 30;
      currentWeapon++;
      goldText.innerText = gold;
      let newWeapon = weapons[currentWeapon].name;
      text.innerText = `You now have a ${newWeapon}!`;
      inventory.push(newWeapon);
      text.innerText += `In your inventory you have ${inventory}`;
    } else {
      text.innerText = "You don't have enough gold to buy a weapon.";
    }
  } else {
    text.innerText = "You already have the most powerful weapon!";
  }
}

function sellWeapon() {
  if (inventory.length > 1) {
    gold += 15;
    goldText.innerText = gold;
    //removes the first weapon in inventory array
    let currentWeapon = inventory.shift();
    text.innerText = `You sold a ${currentWeapon}.`;
    text.innerText += ` in your inventory you have ${inventory}.`;
  } else {
    text.innerText = `Don't sell your only weapon!`;
  }
}

function fightDemigoragan() {
  fighting = 0;
  goFight();
  demoImg.style.display = "block";
}
function fightBeast() {
  fighting = 1;
  goFight();
  fangedImg.style.display = "block";
}
function fightDragon() {
  fighting = 2;
  goFight();
  text.textContent = "You are fighting the Dragon!";
}

function goFight() {
  update(locations[3]);

  monsterHealth = monsters[fighting].health;
  monsterName.textContent = monsters[fighting].name;
  monsterStats.style.display = "block";
  monsterHealthText.innerText = monsterHealth;
}
function attack() {
  text.innerText = `The ${monsters[fighting].name} is attacking!`;
  text.innerText += ` You attack with your ${weapons[currentWeapon].name}.`;
  if (isMonsterHit()) {
    health -= getMonsterAttackValue(monsters[fighting].level);
  } else {
    text.innerText += ` You Miss.`;
  }
  monsterHealth -=
    weapons[currentWeapon].power + Math.floor(Math.random() * xp) + 1;
  healthText.innerText = health;
  monsterHealthText.innerText = monsterHealth;

  if (health <= 0) {
    lose();
  } else if (monsterHealth <= 0) {
    fighting === 2 ? winGame() : defeatMonster();
  }
  //While attacking there is a 10% chance that your current weapon breaks. But only if you have more than 1 weapon in your inventory.
  if (Math.random() <= 0.1 && inventory.length !== 1) {
    text.innerText += ` Your ${inventory.pop()} breaks!`;
    currentWeapon--;
  }
}
function getMonsterAttackValue(level) {
  let hit = level * 5 - Math.floor(Math.random() * xp);
  console.log(hit);
  return hit;
}
//Function to determine is monster is hit by attack 20% 0f the time it will be a miss and 80% will be a hit also checks if player health is less than 20 and if so monster will always be hit
function isMonsterHit() {
  return Math.random() > 0.2 || health < 20;
}
function dodge() {
  text.innerText = `You dodged the attack from ${monsters[fighting].name}!`;
}
function lose() {
  update(locations[5]);
}
function winGame() {
  update(locations[6]);
}
function defeatMonster() {
  gold += Math.floor(monsters[fighting].level * 6.7);
  xp += monsters[fighting].level;
  goldText.innerText = gold;
  xpText.innerText = xp;
  update(locations[4]);
  demoImg.style.diplay = "none";
  dragonImg.style.disply = "none";
  fangedImg.style.disply = "none";
}
function restart() {
  xp = 0;
  health = 100;
  gold = 50;
  currentWeapon = 0;
  inventory = ["bo staff"];
  goldText.innerText = gold;
  healthText.innerText = health;
  xpText.innerText = xp;
  goTown();
  demoImg.style.diplay = "none";
  dragonImg.style.disply = "none";
  fangedImg.style.disply = "none";
}

function easterEgg() {
  update(locations[7]);
}
function pickTwo() {
  pick(2);
}
function pickEight() {
  pick(8);
}
function pick(guess) {
  let numbers = [];
  //While loop will run as long as numbers length is less than 10
  while (numbers.length < 10) {
    numbers.push(Math.floor(Math.random() * 11));
  }
  text.innerText = `You picked ${guess}. Here are the random numbers:\n`;
  for (let i = 0; i < 10; i++) {
    text.innerText += numbers[i] + "\n";
  }
  if (numbers.indexOf(guess) !== -1) {
    text.innerText += `Correct! You win 20 gold!!!`;
    gold += 20;
    goldText.innerText = gold;
  } else {
    text.innerHTML += `WRONG! You lose 20 health!`;
    health -= 20;
    healthText.innerText = health;
    if (health <= 0) {
      lose();
    }
  }
}
