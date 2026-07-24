let boxes = document.querySelectorAll(".box");

let turn = "x";

const changeTurn = () => {
  turn = turn === "x" ? "0" : "x";
};

for (let i = 0; i <= boxes.length; i++) {
  boxes[i].addEventListener("click", (e) => {
    if (e.target.innerHTML == '') {
      e.target.innerHTML = turn;
      changeTurn();
    }
  });
}
