//displays player level, xp, and current points
let totalPoints = Number(localStorage.getItem("playerPoints")) || 1000;
const pointsDisplay = document.getElementById("points-balance");
pointsDisplay.textContent = "Points: " + totalPoints;

let playerLevel = Number(localStorage.getItem("playerLevel")) || 1;
let playerExp = Number(localStorage.getItem("playerExp")) || 0;
const levelDisplay = document.getElementById("Account-Level");
const expDisplay = document.getElementById("Account-XP");

function accountStatusUpdate(){
  if(pointsDisplay){
    pointsDisplay.textContent = "Points: " + totalPoints;
  }
  if(levelDisplay){
    levelDisplay.textContent = "Level: " + playerLevel;
  }
  if(expDisplay){
    const xpToNextLevel = playerLevel * 100;
    expDisplay.textContent = "Xp: " + playerExp + "/" + xpToNextLevel;
  }
}
accountStatusUpdate();
//where cards and rarities are stored
const cardContainer = {
    BSR:[
         {id: "char_0001", name: "Seichi Samura(Tobimune)",  rarity: "BSR", video: "assets/SamuraCard.mp4"}
    ],
    SR:[
        {id: "char_001", name: "Chihiro Rokuhira", img: "assets/Chihiro-001.jpg", rarity: "SR"},
        {id: "char_002", name: "Hakuri Sazanami", img: "assets/Hakuri-001V2.jpg", rarity: "SR"},
        {id: "char_003", name: "Togo Shiba", img: "assets/Shiba-001.png", rarity: "SR"},
        {id: "char_004", name:"Genichi Sojo", img: "assets/Sojo-001.jpg", rarity: "SR"}
    ],
    R:[
        {id: "char_01", name: "Street Sorcerer", img: "assets/StreetSorcerer-001.png", rarity: "R"}, 
        {id: "char_02", name: "Kamunabi Agent" , img: "assets/KamunabiAgent001.png", rarity: "R"},
    ]

};

//pull function for gacha 
function spinThatWheel(){
    const spin = Math.random()*100;
    let resultOfSpin = "";

    //drop rates for cards
    if(spin < 10){
        resultOfSpin = "BSR";
    }
    else if(spin < 30){
        resultOfSpin = "SR";
    }
    else{
        resultOfSpin = "R";
    }

     //gets the cards of the rarity that was picked    
    const bucket = cardContainer[resultOfSpin];

    //picks a card from those of that rarity    
    const randomCard = Math.floor(Math.random() * bucket.length);

    //returns winning card
    const selectedCard = bucket[randomCard];
    return selectedCard;
}

const summonButton = document.getElementById("SummoningButton");
const multiSummonButton = document.getElementById("MultiSummon");
const showResult = document.getElementById("CardResult");

const GachaCost = 20; //cost of a single summon
const gachaMultiSummon = 200; //cost of a multi summon

// a function and system to do a multi summon of 10
function multiCards(pulledCards){
  if(!showResult) return;
  
  let cardsHtml = "";
  for(let i = 0; i < pulledCards.length; i++){
    const box = pulledCards[i];
    const card = box.card;

   let innerContent = `<img src="${card.img}" alt="${card.name}">`;
    if (card.rarity === "BSR") {
      innerContent = `
        <video src="${card.video}" autoplay loop muted playsinline class="bsr-video"></video>
        <div class="bsr-foil"></div>
      `;
    }

    cardsHtml += `
      <div class="multi-card-slot">
        <div class="gacha-card rarity-${card.rarity} multi-gacha-card">
          ${innerContent}
        </div>
        <p style="color: white;">${card.name} (Owned: ${box.count})</p>
      </div>
    `;
  }
  showResult.innerHTML = cardsHtml;
} 


//summons card with summon animation and button click
function revealCard(selectedCard, currentCount) {
let cardInnerHtml = `<img src="${selectedCard.img}" alt="${selectedCard.name}">`;
    //making something similar to an Ultra from Dragon Ball Legends so added this
  if (selectedCard.rarity === "BSR") {
    cardInnerHtml = `
      <video src="${selectedCard.video}" autoplay loop muted playsinline class="bsr-video"></video>
      <div class="bsr-foil"></div>
    `;
  }
   showResult.innerHTML = `
    <div class="gacha-card rarity-${selectedCard.rarity}">
      ${cardInnerHtml}
    </div>
    <p style="color: white;">${selectedCard.name} (Owned: ${currentCount})</p>
  `;
}

const summonOverlay = document.getElementById("SummonOverlay");

function closeOverlay() {
  if (!summonOverlay) return;
  summonOverlay.innerHTML = "";
  summonOverlay.classList.add("hidden");
  summonButton.disabled = false;
}

function expPerCard(rarity){
  switch(rarity){
    case "BSR":
      return 100;
      case "SR":
        return 30;
        case "R":
          return 10;
          default:
            return 5;
  }
}

function lvlUpStatus(rarity){
  const xpGained = expPerCard(rarity);
  playerExp += xpGained;

  let bonus = 0;

  while(playerExp >= playerLevel * 100){
    playerExp -= playerLevel * 100;
    playerLevel += 1;

    const lvlReward = 30;
    bonus += lvlReward;
    totalPoints += lvlReward;
  }

  localStorage.setItem("playerLevel", playerLevel);
  localStorage.setItem("playerExp", playerExp);
  localStorage.setItem("playerPoints", totalPoints);
  accountStatusUpdate();

  return {xpGained, bonus};
}

summonButton.addEventListener('click', function(){
   // checks if players have enough points to summon
    if (totalPoints < GachaCost) {
        alert("Not enough points!");
        return;
    }
    totalPoints -= GachaCost;
    localStorage.setItem("playerPoints", totalPoints);
     const selectedCard = spinThatWheel();

    //saves card pulled
const cardKey = "count-" + selectedCard.id;
  let currentCount = Number(localStorage.getItem(cardKey)) || 0;
  currentCount += 1;
  localStorage.setItem(cardKey, currentCount);

  const progression = lvlUpStatus(selectedCard.rarity);

  const videoFile = "assets/BachiGacha-SummonAnimation.mp4";//file for summon animation (edited by me btw)

  //hides summon button and shows summon animation
  summonButton.disabled = true;
  summonOverlay.classList.remove("hidden");
  summonOverlay.innerHTML = `
    <video id="SummonVideo" src="${videoFile}" autoplay playsinline class="overlay-video"></video>
    <button id="SkipButton" type="button" class="Skip-Button">SKIP</button>
  `;
  
  const summonVideo = document.getElementById("SummonVideo");
  const skipVideo = document.getElementById("SkipButton");

  //handles end of the summon video
  function finishSummon() {
    summonVideo.pause();
    closeOverlay();
    revealCard(selectedCard, currentCount);
  }

  summonVideo.addEventListener("ended", finishSummon);
  skipVideo.addEventListener("click", finishSummon);

});

function finishOverlayOnly() {
  const summonVideo = document.getElementById("SummonVideo");
  if (summonVideo) {
    summonVideo.pause();
  }
  closeOverlay();
  if (multiSummonButton) {
    multiSummonButton.disabled = false;
  }
}

multiSummonButton.addEventListener("click", function () {
  if (totalPoints < gachaMultiSummon) {
    alert("Not enough points for a 10x summon!");
    return;
  }

  // Deduct 200 points once for the full 10-pull
  totalPoints -= gachaMultiSummon;
  localStorage.setItem("playerPoints", totalPoints);
  accountStatusUpdate();

  const pulledCards = [];
  let totalXpGained = 0;

  for (let i = 0; i < 10; i++) {
    const selectedCard = spinThatWheel();

    const cardKey = "count-" + selectedCard.id;
    let currentCount = Number(localStorage.getItem(cardKey)) || 0;
    currentCount += 1;
    localStorage.setItem(cardKey, currentCount);

    const progression = lvlUpStatus(selectedCard.rarity);
    totalXpGained += progression.xpGained;

    pulledCards.push({
      card: selectedCard,
      count: currentCount,
      xpGained: progression.xpGained
    });
  }

  const videoFile = "assets/BachiGacha-SummonAnimation.mp4";

  summonButton.disabled = true;
  multiSummonButton.disabled = true;
  summonOverlay.classList.remove("hidden");
  summonOverlay.innerHTML = `
    <video id="SummonVideo" src="${videoFile}" autoplay playsinline class="overlay-video"></video>
    <button id="SkipButton" type="button" class="Skip-Button">SKIP</button>
  `;

  const summonVideo = document.getElementById("SummonVideo");
  const skipVideo = document.getElementById("SkipButton");

  function finishMultiSummon() {
    finishOverlayOnly();
    multiCards(pulledCards);
  }

  summonVideo.addEventListener("ended", finishMultiSummon);
  skipVideo.addEventListener("click", finishMultiSummon);
});
    
