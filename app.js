 let btns = document.querySelectorAll(".btn");
 let resetbtn = document.querySelector("#reset");
 let newGamebtn = document.querySelector("#new-btn");
 let msgcontainer = document.querySelector(".msg-container");
 let msg = document.querySelector("#msg");
  

 let turnO = true;
 
 const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
 ];

 const resetgame =() =>{
   turnO = true;
   enableBtns();
   msgcontainer.classList.add("hide");
 }

 btns.forEach((btn) => {
   btn.addEventListener("click", () => {
      console.log("clicked");
      if(turnO){
         btn.innerText = "O";
         turnO = false;
      } else {
         btn.innerText ="X";
         turnO = true;
      }
      btn.disabled = true ;

      checkWinner();
   });
 });

 const disableBtns = () =>{
   for(let btn of btns){
      btn.disabled = true;
   }
 }

 const enableBtns = () =>{
   for(let btn of btns){
      btn.disabled = false;
      btn.innerText ="";
   }
 }

 const showWinner =(winner)=>{
   msg.innerText = `Congratulation, Winner is ${winner}`;
   msgcontainer.classList.remove("hide");
   disableBtns();

 }
  
 const checkWinner = () =>{
   for(let pattern of winPatterns){
      let position1 = btns[pattern[0]].innerText;
      let position2 = btns[pattern[1]].innerText;
      let position3 = btns[pattern[2]].innerText;

      if(position1 !="" && position2 != "" && position3  !=""){
         if(position1 === position2 && position2 === position3){
            console.log("winner" ,position1);
            showWinner(position1);

         }
      }
   } 
 };


 newGamebtn.addEventListener("click",resetgame);
 resetbtn.addEventListener("click",resetgame);



