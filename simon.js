let  gameSeq=[];
let userSeq=[];
let Started=false;
let level=0;
  

let btns=["one","two","three","four"];

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
   if(Started==false){
    console.log("Game is started");
    Started=true;
    levelUp();
   }
});

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;
    let randidx=Math.floor(Math.random()*3);
    let randcolor=btns[randidx];
    let randbtn=document.querySelector(`.${randcolor}`)
//random btn choose
// console.log(randidx)
// console.log(randcolor)
// console.log(randbtn)
gameSeq.push(randcolor);
  console.log(gameSeq);
btnFlash(randbtn);
 
}

function btnFlash(btn){
    btn.classList.add("flash")
    setTimeout(function(){
        btn.classList.remove("flash")
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash")
    setTimeout(function(){
        btn.classList.remove("userflash")
    },250);
}


function btnPress(){
    // console.log("button is pressed");
    let btn=this;
    userFlash(btn);
    // console.log(this);
    usercolor=btn.getAttribute("id");
    // console.log(usercolor);
   userSeq.push(usercolor);
   chechAns(userSeq.length-1);

}

function chechAns(idx){
    console.log(` Level ${level}`);

    // let idx=level-1;
    if(userSeq[idx]===gameSeq[idx]){
        if (userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        h2.innerHTML=`Game is over Your  <b>Score is ${level}</b> <br>press any key`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
             document.querySelector("body").style.backgroundColor="white";

        },140);
        reset();
    }

}


allbtn=document.querySelectorAll(".btn");
for(btn of allbtn){
    btn.addEventListener("click",btnPress);
}
function reset(){
    Started=false;
    gameSeq=[];
    userSeq=[];
    level=0;

}