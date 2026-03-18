let display = document.getElementById("display");
let lastExpression = "";

// Service worker pour PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(reg => console.log("Service Worker enregistré", reg))
      .catch(err => console.log("Erreur Service Worker", err));
  });
}

function append(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
document.getElementById("explanation").innerHTML="";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

function calculate(){
try{
lastExpression = display.value;
display.value = eval(display.value);
}
catch{
display.value = "Erreur";
}
}

function explain(){
let expression = lastExpression;
let operator;

if(expression.includes("+")) operator = "+";
else if(expression.includes("-")) operator = "-";
else if(expression.includes("*")) operator = "*";
else if(expression.includes("/")) operator = "/";

if(!operator){
document.getElementById("explanation").innerHTML="Fais d'abord un calcul.";
return;
}

let numbers = expression.split(operator);
let a = Number(numbers[0]);
let b = Number(numbers[1]);
let result;

if(operator == "+") result = a + b;
if(operator == "-") result = a - b;
if(operator == "*") result = a * b;
if(operator == "/") result = a / b;

let operationName;
if(operator=="+") operationName="Addition";
if(operator=="-") operationName="Soustraction";
if(operator=="*") operationName="Multiplication";
if(operator=="/") operationName="Division";

let explanation = `
<b>Explication :</b><br><br>
Étape 1 : premier nombre = ${a}<br>
Étape 2 : opération = ${operationName}<br>
Étape 3 : deuxième nombre = ${b}<br><br>
Calcul : ${a} ${operator} ${b} = <b>${result}</b>
`;

document.getElementById("explanation").innerHTML = explanation;
}

function changeTheme(theme){
document.body.className = theme;
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}