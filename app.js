let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newbtn = document.querySelector(".newbtn");
let msgContainer = document.querySelector(".msg-container");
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

const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
  newbtn.classList.add("hide");
  clickCount = 0;
};

var clickCount = 0;

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO === true) {
      box.innerText = "O";
      box.style.backgroundColor = "pink";
      box.style.color = "#374d54";
      turnO = false;
    } else {
      box.innerText = "X";
      box.style.backgroundColor = "#374d54";
      box.style.color = "pink";
      turnO = true;
    }
    box.disabled = true;

    checkWinner();
  });

  box.addEventListener("click", () => {
    console.log(clickCount + 1);
    clickCount++;
    if (clickCount === 9) {
      msg.innerText = `It's a Draw!`;
      setTimeout(resetGame, 3000);
    }
  });
});

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
    box.style.backgroundColor = "";
    box.style.color = "";
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratulations! The winner is "${winner}"`;
  msgContainer.classList.remove("hide");
  newbtn.classList.remove("hide");
  disableBoxes();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        showWinner(pos1val);
      }
    }
  }
};

newbtn.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);
