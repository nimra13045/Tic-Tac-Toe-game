let boxes=document.querySelectorAll('.box');
let resetbtn=document.querySelector('#resetbtn')
let newbtn=document.querySelector('#newgame')
let msg=document.querySelector('#msg')
let msgcon=document.querySelector('#msgcon')
let xbtn=document.querySelector('#xbtn')
let ybtn=document.querySelector('#ybtn')
let currentpalyer='O';
const winner=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [3,4,5],
    [6,7,8],
    [2,5,8],
    [2,4,6],
];
// reset or new game 

const reset=()=>{
   currentpalyer = "O"; 
    enabledbox();
    newchoice();
    msgcon.classList.add('hide')

}
// print text in box
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("button was clicked");
      box.innerText=currentpalyer;
      if (currentpalyer === "X") {
            box.style.color="#68D89B";
        } else {
          box.style.color="#3a7053ff";
        }
    box.disabled=true;
    // This button can NOT be clicked anymore
    checkwinner();
    currentpalyer=currentpalyer==="X"?"O":"X"
    });
}) 

// x turn
xbtn.addEventListener("click",()=>{
    currentpalyer="X";
    choicebutton();
})
// y turn
ybtn.addEventListener("click",()=>{
    currentpalyer="O";
    choicebutton();
})
// choicebutton
const choicebutton=()=>{
    xbtn.disabled=true;
    ybtn.disabled=true;
}
// new choice
const newchoice=()=>{
    xbtn.disabled=false;
    // Box becomes clickable again
    ybtn.disabled=false;
}

// disablebox
const disabledbox=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
// enable box
const enabledbox=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
// show winner
const showwinner=(winner)=>{
msg.innerText=`conragulation  ${winner} are winner`;
msgcon.classList.remove('hide')
disabledbox();
}
// check winner
const checkwinner=()=>{
    for(let pattern of winner){
      let pos1=boxes[pattern[0]].innerText;
      let pos2=boxes[pattern[1]].innerText;
let pos3=boxes[pattern[2]].innerText;
if(pos1 !="" && pos2!="" && pos3!=""){
    if(pos1==pos2 && pos2==pos3){
        console.log("winner",pos1)
        showwinner(pos1);
      return;
    }
  }
    }
let draw=true;
for(let box of boxes){
    if(box.innerText===""){
        draw=false;
        break;
    }
}
if(draw){
    msg.innerText="Match is Draw 🤝"
    msgcon.classList.remove('hide');
    disabledbox();
}


}

resetbtn.addEventListener("click",reset);
newbtn.addEventListener("click",reset);