let gameSeq=[];
let userSeq=[];
let btns=["red","yellow","green","purple"];

let started=false;
let level=0;
let h2= document.querySelector("h2");
let score=0;
let highestScore=0;

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started=true;

        levelUp();
    }

});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
       btn.classList.remove("flash") ;
    },250);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
       btn.classList.remove("userflash") ;
    },250);
}
function levelUp(){
    userSeq=[];
    level++;
    score++;
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
   
}
function checkAns(idx){
    
   
    if(userSeq[idx]===gameSeq[idx]){
       if(userSeq.length===gameSeq.length){
       setTimeout(levelUp,1000);
       }
    }
    else{
        highestScore=Math.max(highestScore,score);
        h2.innerHTML=`Game Over! your score was <b>${level} <b> <br>your higest score till now is <b> ${highestScore}<br> Press any key to start `;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
          document.querySelector("body").style.backgroundColor="white"
        },200)
        reset();
    }
}

function btnPress (){
    
    let btn=this;
    userFlash(btn);
    userColor = btn.getAttribute("id"); 
   userSeq.push(userColor); 
   checkAns(userSeq.length-1); 
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress)
};
function reset(){
    score=0;
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}