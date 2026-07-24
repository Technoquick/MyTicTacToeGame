let boxes = document.querySelectorAll(".box");

let reset = document.querySelector(".reset");

let ting = new Audio("ting.mp3");
const winAudio =new Audio("gameover.mp3")
let turnContainer = document.querySelector(".turnDetails");

let isGameOver = false;

let turn = "x";

// turn (change content) function
const changeTurn = () => {
  turn = turn === "x" ? "0" : "x";
};

const checkWin = () => {
  const win = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < win.length; i++) {
    let indexes = win[i];
    if (
      boxes[indexes?.[0]].innerHTML === boxes[indexes?.[1]].innerHTML &&
      boxes[indexes?.[1]].innerHTML === boxes[indexes?.[2]].innerHTML &&
      boxes[indexes?.[0]].innerHTML !== ""
    ) {
        let winner = boxes[indexes?.[0]].innerHTML
        turnContainer.innerText = `${winner}won`;
        isGameOver =true;
        winAudio.play();
        }
  }
};

for (let i = 0; i < boxes.length; i++) {
  boxes[i].addEventListener("click", (e) => {
    if (e.target.innerHTML == "") {
      e.target.innerHTML = turn;
      changeTurn();
      turnContainer.innerText = `Turn fo ${turn}`;
      ting.play();
      
      checkWin();
    }
   
  });
}

// reset functionality

reset.addEventListener("click", () => {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].innerHTML = "";
  }
  turn = "x";
  isGameOver = false;
  turnContainer.innerText = 'Turn for x';
});
