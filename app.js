let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let clearBoardBtn = document.querySelector("#clear-board-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let choiceOptions = document.querySelector(".choice-options");
let gameScreen = document.querySelector(".game-screen");
let chooseXBtn = document.querySelector("#choose-x");
let chooseOBtn = document.querySelector("#choose-o");
let turnIndicator = document.querySelector("#turn-indicator");
let modecompBtn = document.querySelector("#comp");
let mode2pBtn = document.querySelector("#p2");
let choiceLabel = document.querySelector("#choice-label");
let choiceContainer = document.querySelector(".option-container");
let inputContainer = document.querySelector(".name-input");
let p1input = document.querySelector("#p1-input");
let p2input = document.querySelector("#p2-input");
let inputNXT = document.querySelector("#nxt-btn");
let toggle = document.querySelector(".mode-toggle");

let isVsComp = true;
let p1Symbol = "O";
let p2Symbol = "X";
let isP1Turn = true;
let gameOver = false;
let count = 0;
let p1Name = "Player 1";
let p2Name = "Player 2";

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

modecompBtn.addEventListener("click", () => {
  isVsComp = true;
  modecompBtn.classList.add("active");
  mode2pBtn.classList.remove("active");
  choiceLabel.innerText = "Choose Symbol";
  setTimeout(() => {
    p2input.classList.add("hide");
    inputContainer.classList.remove("hide");
    toggle.classList.add("hide");
  }, 300);
});
mode2pBtn.addEventListener("click", () => {
  isVsComp = false;
  modecompBtn.classList.remove("active");
  mode2pBtn.classList.add("active");
  choiceLabel.innerText = "P1 Choose Symbol";
  p1input.placeholder = "Enter Player 1 Name";
  setTimeout(() => {
    p2input.classList.remove("hide");
    inputContainer.classList.remove("hide");
    toggle.classList.add("hide");
  }, 300);
});

inputNXT.addEventListener("click", () => {
  p1Name = p1input.value.trim() || (isVsComp ? "You" : "Player 1");
  p2Name = isVsComp ? "Computer" : p2input.value.trim() || "Player 2";
  inputContainer.classList.add("hide");
  choiceOptions.classList.remove("hide");
});


const startGame = (chosenSymbol) => {
  p1Symbol = chosenSymbol;
  p2Symbol = chosenSymbol === "X" ? "O" : "X";
  nextRound();
  gameScreen.classList.remove("hide");
  choiceContainer.classList.add("hide");
};

chooseXBtn.addEventListener("click", () => startGame("X"));
chooseOBtn.addEventListener("click", () => startGame("O"));

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (gameOver || box.innerText !== "") return;
    if (isVsComp && !isP1Turn) return;

    if (isVsComp) {
      makeMove(box, p1Symbol);

      if (!gameOver) {
        isP1Turn = false;
        turnIndicator.innerText = `Computer is thinking (${p2Symbol})...`;
        setTimeout(computerMove, 450);
      }
    } else {
      let currentSymbol = isP1Turn ? p1Symbol : p2Symbol;
      makeMove(box, currentSymbol);

      if (!gameOver) {
        isP1Turn = !isP1Turn;
        turnIndicator.innerText = isP1Turn
          ? `${p1Name}'s Turn (${p1Symbol})`
          : `${p2Name}'s Turn (${p2Symbol})`;
      }
    }
  });
});

const makeMove = (box, symbol) => {
  box.innerText = symbol;
  box.style.color = symbol === "X" ? "#ff0073" : "#00f2ff";
  box.disabled = true;
  count++;

  let isWinner = checkWinner();
  if (count === 9 && !isWinner) {
    gameDraw();
  }
};

const computerMove = () => {
  if (gameOver) return;

  let moveIndex = findBestMove(p2Symbol);
  if (moveIndex === null) moveIndex = findBestMove(p1Symbol);
  if (moveIndex === null && boxes[4].innerText === "") moveIndex = 4;

  if (moveIndex === null) {
    let emptyBoxes = [];
    boxes.forEach((box, index) => {
      if (box.innerText === "") emptyBoxes.push(index);
    });
    moveIndex = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];
  }

  makeMove(boxes[moveIndex], p2Symbol);

  if (!gameOver) {
    isP1Turn = true;
    turnIndicator.innerText = `Your Turn (${p1Symbol})`;
  }
};

const findBestMove = (symbol) => {
  for (let patterns of winPatterns) {
    let [a, b, c] = patterns;
    let vals = [boxes[a].innerText, boxes[b].innerText, boxes[c].innerText];

    if (vals.filter((v) => v === symbol).length === 2 && vals.includes("")) {
      if (boxes[a].innerText === "") return a;
      if (boxes[b].innerText === "") return b;
      if (boxes[c].innerText === "") return c;
    }
  }
  return null;
};
const gameDraw = () => {
  gameOver = true;
  msg.innerText = "It's a Draw! 🤝";
  setTimeout(() => {
    msgContainer.classList.remove("hide");
  }, 400);
};

const showWinner = (winnerSymbol, winningPattern) => {
  gameOver = true;

  winningPattern.forEach((index) => {
    boxes[index].classList.add("win-highlight");
  });

  boxes.forEach((box) => (box.disabled = true));

  let winnerText = "";
  if (winnerSymbol === p1Symbol) {
    winnerText = isVsComp
      ? "Congratulations!\nYou Win🎉"
      : `Congratulations!\n${p1Name} Wins🎉`;
  } else {
    winnerText = isVsComp
      ? "Game Over!\nComputer Wins🤖"
      : `Congratulations!\n${p2Name} Wins🎉`;
  }

  setTimeout(() => {
    msg.innerText = winnerText;
    msgContainer.classList.remove("hide");
  }, 700);
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val, pattern);
        return true;
      }
    }
  }
  return false;
};

const nextRound = () => {
  count = 0;
  gameOver = false;
  isP1Turn = true;
  msgContainer.classList.add("hide");

  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("win-highlight");
    choiceOptions.classList.add("hide");
  });

  turnIndicator.innerText = isVsComp
    ? `Your Turn (${p1Symbol})`
    : `${p1Name}'s Turn (${p1Symbol})`;
};

const resetAll = () => {
  nextRound();
  gameScreen.classList.add("hide");
  choiceContainer.classList.remove("hide");
  toggle.classList.remove("hide");
  inputContainer.classList.add("hide");
  modecompBtn.classList.remove("active");
  mode2pBtn.classList.remove("active");
  p1input.value = "";
  p2input.value = "";
  p1input.placeholder = "Enter Player Name";
};

newGameBtn.addEventListener("click", nextRound);
clearBoardBtn.addEventListener("click", nextRound);
resetBtn.addEventListener("click", resetAll);
