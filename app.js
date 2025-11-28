let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscorepera = document.querySelector("#user-score");
const compscorepera = document.querySelector("#Comp-score");

const gencompchoices = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "It's a draw! Play again.";
  msg.style.backgroundColor = "gray";
};

const showwinner = (userwin, userchoice, compchoice) => {
  if (userwin) {
    userscore++;
    userscorepera.innerText = userscore;
    console.log("You win!");
    msg.innerText = `You win! Your ${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compscore++;
    compscorepera.innerText = compscore;
    msg.innerText = `You lose! ${compchoice} beats your ${userchoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userchoice) => {
  console.log("User choice =", userchoice);

  const compchoice = gencompchoices();
  console.log("Computer choice =", compchoice);

  if (userchoice === compchoice) {
    drawGame();
  } else {
    let userwin = true;

    if (userchoice === "rock") {
      userwin = compchoice === "paper" ? false : true;
    } else if (userchoice === "paper") {
      userwin = compchoice === "scissors" ? false : true;
    } else {
      userwin = compchoice === "rock" ? false : true;
    }

    showwinner(userwin, userchoice, compchoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userchoice = choice.getAttribute("id");
    playGame(userchoice);
  });
});
