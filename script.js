//welcome: explains shortly the rules; needs to click "play" to start playing


const gameboard = document.getElementById('board');
const welcomeDiv = document.getElementById('welcome trop stylé');
const welcomeText = "Welcome ! This game is about aligning 3 symbols in a row, column or diagonal.Each player has a symbol (X or O). You need to click in the box you want to mark with your symbol.Once there are 3 symbols aligned, the player who does it first, wins the game. If you want to play again, don't leave the page, just click again and this will keep the score.Enjoy!";
welcomeDiv.textContent = "welcome";
console.log("board: "+ gameboard);
const menu = document.getElementById('gui');
let msgPlayerGui = document.getElementById('msgPlaying');
console.log("menu: "+menu);
//const cas = document.createElement('div');
//cas.classList.add("case");

const players = [0, 1];
let symbols = ["O", "X"];
let activePlayer = players[1];
let msgActivePlayer = symbols[activePlayer];
msgPlayerGui.textContent = "playing: "+ msgActivePlayer;

console.log("active player: "+activePlayer);
console.log("active player 0: "+ players[0]);

let cases =[];
let movesX = [];
let movesO = [];
let moves = 0;
for(i=1; i<10; i++) {
    let ncase = createCase(i);
    cases.push(ncase);
}
console.log("cases: " + cases.length);

cases.forEach(cas => {
    gameboard.appendChild(cas);
    })

let allCases = gameboard.querySelector('.case');
console.log(allCases);  

function endGame() {
    console.log("end game");
    welcomeDiv.textContent=" end game";
    //TODO: test if 3 cases alignées: winner; sinon, remise;
    let winner = activePlayer;
    if(activePlayer==players[1]) {
        winner= "player2 with symbol "+ symbols[1];  
    }
    else winner= "player1 with symbol "+ symbols[0];  
    msgPlayerGui.textContent = "winner is "+ winner + " (still working on it)";
    setTimeout(()=>{playAgain();}, 1000);
    

}
function playAgain() {
    let allCases = gameboard.querySelectorAll('.case');
    console.log(allCases);
    allCases.forEach(cas => {
        cas.textContent =" ";
        cas.classList.remove('active');
    })
    activePlayer = players[1];
    movesX = [];
    movesO = [];
    moves = 0;

}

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
    if(symbols[activePlayer]=='O') {movesO++;} else movesX++;
    moves++;
    if (moves ==9) {endGame();}
    else {
    next();
    msgPlayerGui.textContent = "playing: "+ symbols[activePlayer];}
    }
    //test win
    //test endGame

}

function next() {
    if (activePlayer==players[1]) {activePlayer = players[0];}
    else {activePlayer = players[1];}
    }



