'use strict';
//Selecting elements
const player1 = document.querySelector('.player--0');
const player2 = document.querySelector('.player--1');
const dice = document.querySelector('.dice');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const btnNewGame = document.querySelector('.btn--new');
const score1 = document.getElementById('score--0');
const score2 = document.getElementById('score--1');
const currentScore1 = document.getElementById('current--0');
const currentScore2 = document.getElementById('current--1');
let current, totalScore, activePlayer, isPlaying;

//Function to get random num
const getRandomNumber = () => Math.trunc(Math.random() * 6) + 1;
let randomNum;
// Switch player
function switchPlayer() {
  current = 0;
  display('current', current);
  activePlayer = activePlayer === 0 ? 1 : 0;
  player1.classList.toggle('player--active');
  player2.classList.toggle('player--active');
}
// Init function
function init() {
  isPlaying = true;
  totalScore = [0, 0];
  current = 0;
  currentScore1.textContent = 0;
  currentScore2.textContent = 0;
  score1.textContent = 0;
  score2.textContent = 0;
  dice.classList.add('hidden');
  player1.classList.remove('player--winner');
  player2.classList.remove('player--winner');
  player1.classList.add('player--active');
  player2.classList.remove('player--active');
  activePlayer = 0;
}
init();
// Display current and total score
function display(name, value) {
  document.getElementById(`${name}--${activePlayer}`).textContent = value;
}

// Rolling dice functionlity
btnRoll.addEventListener('click', function () {
  if (isPlaying) {
    randomNum = getRandomNumber();

    dice.classList.remove('hidden');
    dice.src = `dice-${randomNum}.png`;
    if (randomNum !== 1) {
      current += randomNum;
      display('current', current);
    } else {
      switchPlayer();
    }
  }
});
// Holding functionlity
btnHold.addEventListener('click', function () {
  if (isPlaying) {
    totalScore[activePlayer] += current;
    display('score', totalScore[activePlayer]);
    if (totalScore[activePlayer] >= 100) {
      isPlaying = false;
      dice.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
    } else {
      switchPlayer();
    }
  }
});

// New Game functionlity
btnNewGame.addEventListener('click', init);
