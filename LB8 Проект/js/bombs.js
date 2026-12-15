"use strict";

let arrayBombsNumber = [];
let isGameOver = false;

function generateBombs() {
    arrayBombsNumber = []; 
    while (arrayBombsNumber.length < 15) {
        let bombNum = Math.floor(Math.random() * 49) + 1;
        if (!arrayBombsNumber.includes(bombNum)) {
            arrayBombsNumber.push(bombNum);
        }
    }
    return arrayBombsNumber;
}

function startNewGame() {
    isGameOver = false;

    $(".myRow")
        .removeClass("bomb safe")
        .css("background-color", "")
        .text("");

    generateBombs();

    arrayBombsNumber.forEach(bomb => {
        $("#myRow" + bomb).addClass("bomb");
    });
}

startNewGame();

$('input[value="Новая игра"]').on("click", function () {
    startNewGame();
});

$(".myRow").on("click", function () {
    if (isGameOver || $(this).hasClass("safe")) return;

    if ($(this).hasClass("bomb")) {
        isGameOver = true;
        $(".bomb").css("background-color", "#e74c3c").text("💣");
        setTimeout(function () {
            alert("Вас поймал Николай Иванович");
        }, 1);
    } else {
        $(this).addClass("safe");
    }
});

$(".navlistpoint").mouseenter(function() {
    $(this).children("#navlistdrop").stop().slideToggle(150);
});

$(".navlistpoint").mouseleave(function() {
    $(this).children("#navlistdrop").stop().slideToggle(150);
});