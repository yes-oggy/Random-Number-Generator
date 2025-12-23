// Random Number Generator

const myButton = document.getElementById("btn1");
const myLabel1 = document.getElementById("label1");
const myLabel2 = document.getElementById("label2");
const myLabel3 = document.getElementById("label3");

const min = 1;
const max = 6;

let randonNum1;
let randonNum2;
let randonNum3;
myButton.onclick = function(){
    randonNum1 = Math.floor(Math.random() * max) + min;
    randonNum2 = Math.floor(Math.random() * max) + min;
    randonNum3 = Math.floor(Math.random() * max) + min;
    myLabel1.textContent = randonNum1;
    myLabel2.textContent = randonNum2;
    myLabel3.textContent = randonNum3;
}