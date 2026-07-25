let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let ting = new Audio("ting.mp3");
const winAudio = new Audio("gameover.mp3");
let turnContainer = document.querySelector(".turnDetails");
let winModal = document.querySelector(".modal");
let winMessage = document.querySelector(".winMessageContent");
let playAgain = document.querySelector(".playbutton");
let isGameOver = false;
let turn = "x";

// turn (change content) function
const changeTurn = () => {
  turn = turn === "x" ? "O" : "x";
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
      let winner = boxes[indexes?.[0]].innerHTML;
      turnContainer.innerText = `${winner} won`;
      isGameOver = true;
      winAudio.play();

      // open the win modal

      winModal.style.display = "flex";

      winMessage.innerText = `player ${winner} wins`;

      playAgain.addEventListener("click", resetFunction);

      return;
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
      checkForDraw();
    }
  });
}

const resetFunction = () => {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].innerHTML = "";
  }
  turn = "x";
  isGameOver = false;
  turnContainer.innerText = "Turn for x";
  winModal.style.display = "none";
};

// reset functionality

reset.addEventListener("click", () => {
  resetFunction();
});

const checkForDraw = () => {
  let anyBlockEmpty = false;
  for (let i = 0; i < boxes.length; i++) {
    if ((boxes[i].innerHTML === "")) {
      anyBlockEmpty = true;
      break;
    }
  }

  if (anyBlockEmpty) {
    return;
  }

  // anyblockempty is false

  if (!anyBlockEmpty && !isGameOver) {
    winModal.style.display = "flex";

    winMessage.innerText = `It's a Draw `;

    playAgain.addEventListener("click", resetFunction);
    winAudio.play();
  }
};
