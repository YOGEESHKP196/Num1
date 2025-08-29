let num1 = 6;
let num2 = 5.6;
let str = '4';
document.getElementById("num").innerHTML="Add two value " + num1+num2;

document.getElementById("num2").innerHTML="Convert to number "+ Number(str);

//Math.abs() - Convert opposite sign
document.getElementById("num3").innerHTML="Math.abs " + Math.abs(num1);

//Math.round() - decimal nearest integer
document.getElementById("num4").innerHTML="Math.round " + Math.round(num2);

//Math.random() - return a random number
document.getElementById("num5").innerHTML="Math.random "+Math.random()*10;

//Two digit number get 100
document.getElementById("num6").innerHTML="Math.round "+ Math.round(Math.random()*100);