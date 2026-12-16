"use strict";

const TOTAL_CELLS = 49;
const BOMBS_COUNT = 15;
const HOUSE_EDGE = 0.97;

let arrayBombsNumber = [];
let isGameOver = true;      // По умолчанию игра не запущена, пока не нажали "Играть"
let currentBet = 0;         // Текущая ставка
let safeClicks = 0;         // Сколько безопасных парт открыто
let currentMultiplier = 1;  // Текущий коэффициент

function updateUI() {
    $("#balance").text(Math.floor(Player.balance));
    $("#currentCoeff").text(currentMultiplier.toFixed(2));

    let winAmount = Math.floor(currentBet * currentMultiplier);
    $("#potentialWin").text(winAmount);

    // Кнопка "Сдать работу" активна только во время игры и после хотя бы 1 клика
    $("#saveBtn").prop("disabled", isGameOver || safeClicks === 0);
}

function calculateNextMultiplier(stepIndex) {
    let remainingCells = TOTAL_CELLS - stepIndex;
    let remainingSafe = (TOTAL_CELLS - BOMBS_COUNT) - stepIndex;

    let stepFactor = remainingCells / remainingSafe;
    currentMultiplier = +(currentMultiplier * stepFactor * HOUSE_EDGE).toFixed(2);
}

function generateBombs() {
    arrayBombsNumber = [];
    while (arrayBombsNumber.length < BOMBS_COUNT) {
        let bombNum = Math.floor(Math.random() * TOTAL_CELLS) + 1;
        if (!arrayBombsNumber.includes(bombNum)) {
            arrayBombsNumber.push(bombNum);
        }
    }
}

function resetBoard() {
    isGameOver = true;
    currentBet = 0;
    safeClicks = 0;
    currentMultiplier = 1;

    $(".myRow")
        .removeClass("bomb safe")
        .css("background-color", "")
        .text("");

    updateUI();
}

function startRound() {
    let bet = Number($("#betInput").val());

    if (!Number.isFinite(bet) || bet <= 0) {
        alert("Введите корректную ставку!");
        return;
    }

    if (!Player.spendMoney(bet)) {
        alert("Недостаточно средств на балансе!");
        return;
    }

    resetBoard();
    currentBet = bet;
    isGameOver = false;

    generateBombs();
    arrayBombsNumber.forEach(bomb => {
        $("#myRow" + bomb).addClass("bomb");
    });

    updateUI();
}

function cashOut() {
    if (isGameOver || safeClicks === 0) return;

    let winAmount = Math.floor(currentBet * currentMultiplier);
    Player.addMoney(winAmount); 

    isGameOver = true;
    $(".bomb").css("background-color", "#95a5a6").text("💣");
    updateUI();

    alert(`Работа сдана! Вы списали на ${winAmount} (кэф ${currentMultiplier}x)`);
}

$(document).ready(function () {
    Player.load();
    resetBoard();

    $("#playBtn").on("click", startRound);

    $("#newGameBtn").on("click", function () {
        resetBoard();
    });

    $("#saveBtn").on("click", cashOut);

    $(".myRow").on("click", function () {
        if (isGameOver) {
            if (currentBet === 0) alert("Сначала введите ставку и нажмите «Играть»!");
            return;
        }
        if ($(this).hasClass("safe")) return;

        if ($(this).hasClass("bomb")) {
            isGameOver = true;
            currentMultiplier = 0;
            $(".bomb").css("background-color", "#e74c3c").text("💣");
            updateUI();

            setTimeout(function () {
                alert("Вас поймал Николай Иванович! Ставка сгорела.");
            }, 50);
        } else {
            $(this).addClass("safe").text("📝");
            calculateNextMultiplier(safeClicks);
            safeClicks++;
            updateUI();

            if (safeClicks === TOTAL_CELLS - BOMBS_COUNT) {
                cashOut();
            }
        }
    });

    $(".navlistpoint").mouseenter(function () {
        $(this).children("#navlistdrop").stop().slideDown(150);
    });

    $(".navlistpoint").mouseleave(function () {
        $(this).children("#navlistdrop").stop().slideUp(150);
    });
});
