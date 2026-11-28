const gameboard = document.getElementById('board');
console.log("board: "+ gameboard);
const menu = document.getElementById('gui');
console.log("menu: "+menu);
//const cas = document.createElement('div');
//cas.classList.add("case");
let cases =[];


//gameboard.appendChild(cas);
//gameboard.appendChild(cas);
//gameboard.appendChild(cas);

function createCase(p) {
    const cas = document.createElement('div');
    cas.classList.add('case');
    cas.id="case"+String(p);
    return cas;
}

for(i=1; i<10; i++) {
    let ncase = createCase(i);
    cases.push(ncase);
}
console.log("cases: " + cases.length);

cases.forEach(cas => {
    gameboard.appendChild(cas);
})
