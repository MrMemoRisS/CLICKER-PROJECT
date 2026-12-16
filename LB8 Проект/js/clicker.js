"use strict";
let count = 20000;
const countEl = document.getElementById("count");

let work1 = function () {
  if (power5) {
    count += 15;
  } else if (power4) {
    count += 10;
  } else if (power3) {
    count += 5;
  } else if (power2) {
    count += 3;
  } else if (power1) {
    count += 2;
  } else {
    count += 1;
  }
  countEl.innerHTML = count;
}
//Возможно придется сделать кнопку сохранения прогресса
//автокликер
let steps=1;
let au1=function(){
 const cost = 10000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }
  count -= cost;
   setInterval(function auto() {
    count += steps;
    countEl.innerHTML = count;
  }, 10000);
}

let au2=function(){
 const cost = 20000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }
  count -= cost;
   setInterval(function auto() {
    count += steps;
    countEl.innerHTML = count;
  }, 8000);
}

let au3=function(){
 const cost = 50000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }
  count -= cost;
   setInterval(function auto() {
    count += steps;
    countEl.innerHTML = count;
  }, 5000);
}

let au4=function(){
 const cost = 100000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }
  count -= cost;
   setInterval(function auto() {
    count += steps;
    countEl.innerHTML = count;
  }, 1000);
}

let au5=function(){
 const cost = 200000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }
  count -= cost;
   setInterval(function auto() {
    count += steps;
    countEl.innerHTML = count;
  }, 500);
}
 
//Cила нажатия
let power1=false;
let power2=false;
let power3=false;
let power4=false;
let power5=false;

let pw1=function(){
  const cost = 10000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }

  count -= cost;
  power1 = true;
}
let pw2=function(){
  const cost = 50000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }

  count -= cost;
  power2 = true;
}
let pw3=function(){
  const cost = 100000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }

  count -= cost;
  power3 = true;
}
let pw4=function(){
  const cost = 500000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }

  count -= cost;
  power4 = true;
}
let pw5=function(){
  const cost = 1000000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }

  count -= cost;
  power5 = true;
}

//сила автокликера
let apw1=function(){
  const cost = 10000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }
  steps=2
}
let apw2=function(){
  const cost = 30000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }
  steps=5
}
let apw3=function(){
  const cost = 50000;
  if (count < cost) {
    alert("Недостаточно очков!");
    return;
  }
  steps=10
}

console.log("Баланс игрока:", Player.balance);
console.log("LocalStorage:", localStorage.getItem("Player"));