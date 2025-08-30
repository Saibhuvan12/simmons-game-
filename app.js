let gamSeq =[];
let userSeq =[];

let level = 0;
let started =false; 

let btns =["red","yellow","green","purple"];
 
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){
    if(started == false){
        console.log("game started");
        started = true;
        levelUp();
    }
});
 function btnFlash(btn){
   btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);

 }
 function userFlash(btn){
   btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
 }
function levelUp()
{
    userSeq=[];
    level++;
    h2.innerText = `level ${level}`;

    let randIndx = Math.floor(Math.random() * 3); 
    let randColor = btns[randIndx];
    let randBtn = document.querySelector(`.${randColor}`); // here we using the expression because of we didn't want to make the string and also randColor is variable we want to acess the value of it 
    gamSeq.push(randColor);
    console.log(gamSeq);
    btnFlash(randBtn);
    
}
function checkAns(currIndx){
    //console.log("currr level:", level); // we can check the current level of  the game
    ;
    if(userSeq[currIndx] == gamSeq[currIndx]){
        if(userSeq.length == gamSeq.length){
           setTimeout (levelUp ,1000);
        }
    }else{
        h2.innerHTML =`Game Over  Your score was <b> ${level} </b> <br>press any key to start</br>`; // we cannot enter the tag in innertext its will get the error and we have to use the innerHtml we cannot get mistake and also its work the condition
        document.querySelector("body").style.backgroundColor="red";
        
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },500);
        reset();
    }
    
}

function btnPress(){
    console.log(this);
    let btn = this;
    userFlash(btn);
    userColor= btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}
let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
   btn.addEventListener("click", btnPress);
}
function reset(){
    started = false;
    gamSeq=[];
    userSeq=[];
    level=0;
}
