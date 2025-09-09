console.log("Welcome to my Game ");

alert("Welcome to my Tic Tac World.... ");

alert("Heyy!! Let's start with your turn");


let music = new Audio("statsound.mp3");
let gameover = new Audio("GameOver.wav");
let audioturn = new Audio("audioturn.wav");
let turn = "X";
let isgameover = false;



// Function to change the turn
const changeturn = () => {
  return turn === "X" ? "0" : "X";
}

// Function to check the winner
const checkwin = () => {
  let boxtext = document.getElementsByClassName('boxtext');
  
  let wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  wins.forEach(e => {
    if ((boxtext[e[0]].innerText === boxtext[e[1]].innerText) &&
        (boxtext[e[2]].innerText === boxtext[e[1]].innerText) &&
        boxtext[e[0]].innerText !== "") {
      document.querySelector('.info').innerText = boxtext[e[0]].innerText + "Won best game ever !!";
      isgameover = true;
      gameover.play();  // Play game over sound when the game is won
      music.paused();
      document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = '200px'; // Corrected image access
    }
  });
}

// Game main logic

let boxes = document.getElementsByClassName('box');
Array.from(boxes).forEach(element => {
  let boxtext = element.querySelector('.boxtext');
  element.addEventListener('click', () => {
    music.play();
    if (boxtext.innerText === '') {
      boxtext.innerText = turn;
      turn = changeturn();
      audioturn.play();
      checkwin();
      
      if (!isgameover) {
        document.querySelector('.info').innerText = "Turn for " + turn;
      }
    }
  });
});

// function to clear everthing in the boxes...

reset.addEventListener('click', function() {
    
    let boxtext = document.querySelectorAll('.boxtext'); 
    Array.from(boxtext).forEach(boxtext => {
        boxtext.innerText = ''; 
    });
});




