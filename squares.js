let squareArea = document.querySelector("#squarearea");
let squareCount = parseInt(Math.random()*21)+30; //30-50
document.querySelector('#add').onclick = addSquare;
document.querySelector('#changeColors').onclick = changeColors;

function changeColors(){
    let squares = document.querySelectorAll(".square");
    squares.forEach(square => {
        square.style.backgroundColor = getRandomColor();
    });
}

function addSquare(){
    let square = document.createElement("div");
    square.className = "square";
    square.style.backgroundColor=getRandomColor();
    square.style.top = parseInt(Math.random()*(300-50))+"px";
    square.style.left = parseInt(Math.random()*(700-50))+"px";
    squareArea.append(square);

    let size = parseInt(Math.random()*(50-20))+20; //20-50
    square.style.width = size + "px";
    square.style.height = size + "px";
    square.style.top = parseInt(Math.random()*(300-size))+"px";
    square.style.left = parseInt(Math.random()*(700-size))+"px";
}

window.onload = function() {
    let squareCount = parseInt(Math.random()*21)+30; //30-50
    for(let i = 0; i < squareCount; i++){
        addSquare();
    }
}

function getRandomColor(){
    let possibleLetters = "0123456789ABCDEF";
    let color="#";
    //Do something to make a random value????
    for(let i = 0;i <6;i++){
        let position = parseInt(Math.random()*
        possibleLetters.length)
        color+=possibleLetters.charAt(position);
    }
    return color;
}