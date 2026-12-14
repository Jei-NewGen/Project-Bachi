let totalPoints = Number(localStorage.getItem("playerPoints")) || 1000;
const pointsDisplay = document.getElementById("points-balance");
pointsDisplay.textContent = "Points: " + totalPoints;
//where cards and rarities are stored
const cardContainer = {
    BSR:[
         {id: "char_0001", name: "Seichi Samura(Tobimune)", img: "assets/Black Flames Samura Png.png", rarity: "BSR", background: "assets/Samura-Background-Asset.webp",
    character: "assets/Black Flames Samura Png.png",
    visualEffects: "assets/Feathers-falling-effect.jpg",}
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
const showResult = document.getElementById("CardResult");

const GachaCost = 20; 

//summons card with summon animation and button click
function revealCard(selectedCard, currentCount) {

    //making something similar to an Ultra from Dragon Ball Legends so added this
  if (selectedCard.rarity === "BSR") {
    cardInnerHtml = `
      <video src="${selectedCard.video}" autoplay loop muted playsinline class="bsr-video"></video>
      <div class="bsr-foil"></div>
    `;
  }
   showResult.innerHTML = `
    <div class="gacha-card rarity-${selectedCard.rarity}">
      <img src="${selectedCard.img}" alt="${selectedCard.name}">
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

summonButton.addEventListener('click', function(){
   // checks if players have enough points to summon
    if (totalPoints < GachaCost) {
        alert("Not enough points!");
        return;
    }
    totalPoints -= GachaCost;
    localStorage.setItem("playerPoints", totalPoints);
    pointsDisplay.textContent = "Points: " + totalPoints;

     const selectedCard = spinThatWheel();

    //saves card pulled
const cardKey = "count-" + selectedCard.id;
  let currentCount = Number(localStorage.getItem(cardKey)) || 0;
  currentCount += 1;
  localStorage.setItem(cardKey, currentCount);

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