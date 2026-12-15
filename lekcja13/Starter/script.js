"use strict"

let stickers = [
    "Tygrys", "Panda", "Wilk", "Wiewiórka", "Żółw",
    "Rekin", "Orzeł", "Wieloryb", "Lis", "Pingwin",
    "Flaming", "Złota Rybka", "Wąż", "Pająk", "Skorpion",
     "Świnka Morska",
];

let emoji = [
    "🐯", "🐼", "🐺", "🐿️", "🐢",
    "🦈", "🦅", "🐋", "🦊", "🐧",
    "🦩", "🐠", "🐍", "🕷️", "🦂", "🐹",
];

let adjectives = [
    "Drapieżny","Tajemniczy","Figlarny",
    "Odważny","Psotny","Dostojny","Zwinny","Uroczy",
    "Nieustraszony"
];

console.log(stickers[0]);
console.log(stickers.length);
console.log(stickers[stickers.length - 1]);

function drawSticker() {
    let index = Math.floor(Math.random() * stickers.length);
    let index2 = Math.floor(Math.random() * adjectives.length);
    let name = stickers[index] + " " + adjectives[index2] + " " + emoji[index]
    return name;
}




let counter = 0;
let table = document.getElementById("album");

function addToAlbum() {
    let sticker = drawSticker();
    let rank = drawRank();
    counter = counter + 1;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    row.insertCell().textContent = sticker;
    row.insertCell().textContent = rank;
    row.classList.add(rank);
}

function drawRank() {
    let random = Math.random() * 100;
    
    if (random < 1) {
        return "Mityczna";
    }
    else if (random < 5) {
        return "Legendarna";
    } else if (random < 20) {
        return "Epicka";
    } else if (random < 50) {
        return "Rzadka";
    } else {
        return "Zwykła";
    }
}

let btn = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);