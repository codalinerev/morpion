const gameboard = document.getElementById('board');
console.log("board: "+ gameboard);
const menu = document.getElementById('gui');
let msgPlayerGui = document.getElementById('msgPlaying');
console.log("menu: "+menu);
//const cas = document.createElement('div');
//cas.classList.add("case");
let cases =[];
let movesX = [];
let movesY = [];
const players = [0, 1];
const symbols = ["O", "X"];
let activePlayer = players[1];
let msgActivePlayer = symbols[activePlayer];
msgPlayerGui.textContent = "playing: "+ msgActivePlayer;
console.log("active player: "+activePlayer);
console.log("active player 0: "+ players[0]);

//gameboard.appendChild(cas);
//gameboard.appendChild(cas);
//gameboard.appendChild(cas);

function createCase(p) {
    const cas = document.createElement('div');
    cas.classList.add('case');
    cas.id="case"+String(p);
    cas.textContent = "";
    cas.addEventListener('click', onCardClick);
    return cas;
}

function onCardClick(e) {
    caseActive = e.target;
    if(!caseActive.active){
    caseActive.classList.add('active');
    caseActive.textContent = symbols[activePlayer];
    next();
    msgPlayerGui.textContent = "playing: "+ symbols[activePlayer];
    }

}

function next() {
    if (activePlayer==players[1]) {activePlayer = players[0];}
    else {activePlayer = players[1];}
    }

for(i=1; i<10; i++) {
    let ncase = createCase(i);
    cases.push(ncase);
}
console.log("cases: " + cases.length);

cases.forEach(cas => {
    gameboard.appendChild(cas);
})
