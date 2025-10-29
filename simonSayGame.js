let gameSeq = [];
let userSeq = [];
let arr = ["yellow", "red", "blue", "green"];
let p = document.querySelector("p");

let start = false;
let level = 0;
let maximum = 0;

document.addEventListener("keypress", function () {
    if (start == false) {
        levelUp();
        start = true;
    }
});

function levelUp() {
    userSeq = [];  // reset user sequence for new level
    level++;
    p.innerHTML = `Level <b> ${level} </b>`;
    flashBtn();
};

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 300);
}

function flashBtn() {
    let randNumber = Math.floor((Math.random() * 4));
    let randColor = arr[randNumber];
    let flash = document.querySelector(`#${randColor}`);
    btnFlash(flash);
    gameSeq.push(randColor);
    console.log("Game sequence:", gameSeq);
};

let btns = document.querySelectorAll(".button");
for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
        let btn = this;
        btnFlash(btn);

        let userColor = btn.getAttribute("id");
        userSeq.push(userColor);
        console.log("User sequence:", userSeq);

        checkAnswer(userSeq.length - 1);
    });
}

function checkAnswer(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        // If user has completed the full sequence
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000); // Go to next level after 1 sec
        }
    } else {
        // Wrong answer → Game Over
        let body = document.querySelector("body");
        body.classList.add("bg");
        setTimeout(function(){
            body.classList.remove("bg");
        }, 350);
        
        if(maximum < level){
            maximum = level;
        }
        p.innerHTML = `Game Over! You score was<b> ${level} </b> </br>Press any key to Restart <br> Your Maximum Score is ${maximum}`;

        resetGame();
    }
}

function resetGame() {
    start = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
