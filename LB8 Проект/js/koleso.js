"use strict";

$(document).ready(function() {

const sectors = [
    { text: "Ничего", color: "#2A111A", chance: 25, multiplier: 0 },
    { text: "2x", color: "#471C2B", chance: 17, multiplier: 2 },
    { text: "3x", color: "#D92650", chance: 14, multiplier: 3 },
    { text: "2x", color: "#471C2B", chance: 16, multiplier: 2 },
    { text: "Ничего", color: "#2A111A", chance: 25, multiplier: 0 },
    { text: "5x", color: "#F59E0B", textColor: "#12070A", chance: 3, multiplier: 5 },
    { text: "4x", color: "#8B2450", chance: 5, multiplier: 4 },
];

const wheel = $("#wheel");
const spinButton = $("#spinBtn");
const betInput = $("#betInput");
const resultText = $("#result");
const balanceElement = $("#balance");

const sectorSize = 360 / sectors.length;

let angle = 0;
let winner = 0;
let currentBet = 0;
let isSpinning = false;

// Отображение баланса
function updateBalance() {
    balanceElement.text(
        Player.balance.toLocaleString("ru-RU")
    );
}

updateBalance();

// Создание секторов
let colors = [];

for (let i = 0; i < sectors.length; i++) {
    const start = i * sectorSize;
    const end = start + sectorSize;

    colors.push(`${sectors[i].color} ${start}deg ${end}deg`);
}

wheel.css(
    "background",
    `conic-gradient(${colors.join(", ")})`
);

    // Создание подписей
for (let i = 0; i < sectors.length; i++) {
    const label = $("<span>");

    label.addClass("label");
    label.text(sectors[i].text);

    if (sectors[i].textColor) {
        label.css({
            color: sectors[i].textColor,
            textShadow: "none"
        });
    }

    const center = i * sectorSize + sectorSize / 2 - 90;

    label.css(
        "transform",
        `rotate(${center}deg) translate(64px, -50%)`
    );

    wheel.append(label);
}

// Выбор победителя по шансам
function chooseWinner() {
    let total = 0;

    for (let i = 0; i < sectors.length; i++) {
        total += sectors[i].chance;
    }

    let randomNumber = Math.random() * total;

    for (let i = 0; i < sectors.length; i++) {
        randomNumber -= sectors[i].chance;

        if (randomNumber < 0) {
            return i;
        }
    }

    return sectors.length - 1;
}

// Вращение колеса
spinButton.on("click", function() {

    if (isSpinning) {
        return;
    }

    const bet = Number(betInput.val());

    // Проверка ставки
    if (!Number.isSafeInteger(bet) || bet <= 0) {
        resultText.text("Введите корректную ставку!");
        return;
    }

    if (bet > Player.balance) {
        resultText.text("Недостаточно FITCOIN!");
        return;
    }

    // Списание ставки
    if (!Player.spendMoney(bet)) {
        resultText.text("Не удалось списать ставку!");
        updateBalance();
        return;
    }

    currentBet = bet;
    updateBalance();

    isSpinning = true;

    spinButton.prop("disabled", true);
    betInput.prop("disabled", true);

    resultText.text("Колесо крутится...");

    winner = chooseWinner();

    const sectorCenter = winner * sectorSize + sectorSize / 2;
    const stopAngle = (360 - sectorCenter) % 360;
    const currentPart = angle % 360;

    const turn = (stopAngle - currentPart + 360) % 360;

    angle += 360 * 5 + turn;

    wheel.css("transform", `rotate(${angle}deg)`);
});

// Результат после остановки колеса
wheel.on("transitionend", function(event) {

    if (event.originalEvent.propertyName !== "transform") {
        return;
    }

    if (!isSpinning) {
        return;
    }

    const prize = sectors[winner];

    if (prize.multiplier > 0) {

        const winnings = currentBet * prize.multiplier;

        Player.addMoney(winnings);

        resultText.text(
            `Выпало: ${prize.text}. Выигрыш: ${winnings.toLocaleString("ru-RU")} FITCOIN`
        );

    } else {

        resultText.text(
            `Выпало: Ничего. Вы потеряли ${currentBet.toLocaleString("ru-RU")} FITCOIN`
        );
    }

    updateBalance();

    isSpinning = false;

    spinButton.prop("disabled", false);
    betInput.prop("disabled", false);

    betInput.val("");
});

});

// Выпадающее меню
$(".navlistpoint").hover(
    function() {
        $(this).children("#navlistdrop").stop(true, true).slideDown(200);
    },
    function() {
        $(this).children("#navlistdrop").stop(true, true).slideUp(200);
    }
);