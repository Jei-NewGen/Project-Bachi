let totalPoints = Number(localStorage.getItem("playerPoints")) || 0;
const pointsDisplay = document.getElementById("points-balance");
pointsDisplay.textContent = "Points: " + totalPoints;
//where cards and rarities are stored
const cardContainer = {
    BSR:[
         {id: "char_0001", name: "Seichi Samura(Tobimune)"}
    ],
    SR:[
        {id: "char_001", name: "Chihiro Rokuhira", img: "assets/Chihiro-001.jpg"},
        {id: "char_002", name: "Hakuri Sazanami", img: "assets/Hakuri-001V2.jpg"},
        {id: "char_003", name: "Togo Shiba", img: "assets/Shiba-001.png"},
        {id: "char_004", name:"Genichi Sojo", img: "assets/Sojo-001.jpg"}
    ],
    R:[
        {id: "char_01", name: "Street Sorcerer", img: "assets/StreetSorcerer-001.png"}, 
        {id: "char_02", name: "Kamunabi Agent" , img: "assets/KamunabiAgent001.png"},
    ]

};

//pull function for gacha 
function spinThatWheel(){
    const spin = Math.random()*100;
    const resultOfSpin = "";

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
    const randomCard = Math.floor(Math.random * bucket.length);

    //returns winning card
    const selectedCard = bucket[randomCard];
    return selectedCard;
}

const summonButton = getElementById("SummoningButton");
const showResult = getElementById("CardResult");

summonButton.addEventListener('click', function(){
    showResult.innerHTML = `<div class='card-${selectedCard.rarity}'><img src="${selectedCard.image}" alt="${selectedCard.name}"></div>`
})