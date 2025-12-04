var box1 = document.getElementById("one");
var box2 = document.getElementById("two");
var box3 = document.getElementById("three");
var box4 = document.getElementById("four");
var box5 = document.getElementById("five");
var box6 = document.getElementById("six");
var box7 = document.getElementById("seven");
var box8 = document.getElementById("eight");
var box9 = document.getElementById("nine");

var resetBtn = document.getElementById("reset");
var msgContainer = document.getElementById("msg-container");
var msg = document.getElementById("msg");

var turnO = true; // O starts

// Put all boxes into an array manually
var boxes = [box1, box2, box3, box4, box5, box6, box7, box8, box9];

var winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "blue";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "red";
            turnO = true;
        }
        box.disabled = true;
        checkWin();
    });
});

var disableBoxes = () => {
    boxes.forEach((box) => (box.disabled = true));
};

var enableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
    });
};
var resetGame = () => {
    enableBoxes();
    turnO = true;
};

var checkWin = () => {
    
};

boxes.forEach((box) => {
    box.addEventListener("click", checkWin);
});



resetBtn.addEventListener("click", resetGame);
