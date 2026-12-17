
"use strict";

// Элементы страницы
const countEl = $("#count");

const clickPowerValue = $("#clickPowerValue");
const autoPowerValue = $("#autoPowerValue");

const clickUpgradeButton = $("#clickUpgradeButton");
const autoUpgradeButton = $("#autoUpgradeButton");
const autoPowerUpgradeButton = $("#autoPowerUpgradeButton");

const clickUpgradeDescription = $("#clickUpgradeDescription");
const autoUpgradeDescription = $("#autoUpgradeDescription");
const autoPowerDescription = $("#autoPowerDescription");

const upgradeMessage = $("#upgradeMessage");

// Уровни улучшений
let clickLevel = 0;
let autoLevel = 0;
let autoPowerLevel = 0;

// Стоимость улучшений
const clickCosts = [700, 2000, 5000, 10000, 25000, 45000, 90000, 300000];
const autoCosts = [6000, 12000, 25000, 50000, 100000];
const autoPowerCosts = [6000, 18000, 40000];

// Значения улучшений
const clickValues = [5, 15, 40, 90, 180, 350, 700, 1500];
const autoIntervals = [8000, 6500, 5000, 3500, 2500];
const autoPowerValues = [3, 8, 15];

let autoTimer = null;

// Форматирование чисел
function formatNumber(value) {
    return Math.floor(value).toLocaleString("ru-RU");
}

// Сохранение уровней улучшений
function saveUpgradeLevels() {
    const upgrades = {
        clickLevel,
        autoLevel,
        autoPowerLevel
    };

    localStorage.setItem("ClickerUpgrades", JSON.stringify(upgrades)); //Создает ячейку в локальной памяти и загружает JSON строку в нее
}

// Загрузка уровней улучшений
function loadUpgradeLevels() {
    const saved = localStorage.getItem("ClickerUpgrades");

    if (saved !== null) {
        try {
            const upgrades = JSON.parse(saved);

            clickLevel = Number.isInteger(upgrades.clickLevel)
                ? Math.min(Math.max(upgrades.clickLevel, 0), clickCosts.length) : 0;

            autoLevel = Number.isInteger(upgrades.autoLevel)
                ? Math.min(Math.max(upgrades.autoLevel, 0), autoCosts.length) : 0;

            autoPowerLevel = Number.isInteger(upgrades.autoPowerLevel)
                ? Math.min(Math.max(upgrades.autoPowerLevel, 0), autoPowerCosts.length) : 0;

        } catch (error) {
            console.error("Ошибка загрузки улучшений:", error);
        }
    }

    // Восстановление силы нажатия
    if (clickLevel > 0) {
        Player.clickPower = clickValues[clickLevel - 1];
    }

    // Восстановление силы автокликера
    if (autoPowerLevel > 0) {
        Player.autoClickPower = autoPowerValues[autoPowerLevel - 1];
    }

    if (autoLevel > 0 && Player.autoClickPower < 1) {
        Player.autoClickPower = 1;
    }
}

// Обновление отображения
function updateBalance() {
    countEl.text(formatNumber(Player.balance));

    clickPowerValue.text(formatNumber(Player.clickPower));

    autoPowerValue.text(
        formatNumber(autoLevel > 0 ? Player.autoClickPower : 0)
    );

    updateUpgradeButtons();
}

// Обновление кнопок улучшений
function updateUpgradeButtons() {

    // Сила нажатия
    if (clickLevel < clickCosts.length) {
        const cost = clickCosts[clickLevel];

        clickUpgradeButton.text("УЛУЧШИТЬ · " + formatNumber(cost));
        clickUpgradeButton.prop("disabled", Player.balance < cost);

        clickUpgradeDescription.text(
            "Уровень " + (clickLevel + 1) +
            " · " + Player.clickPower + " монет за клик"
        );
    } else {
        clickUpgradeButton.text("МАКСИМАЛЬНЫЙ УРОВЕНЬ");
        clickUpgradeButton.prop("disabled", true);

        clickUpgradeDescription.text(
            "Максимальная сила нажатия достигнута"
        );
    }

    // Автокликер
    if (autoLevel < autoCosts.length) {
        const cost = autoCosts[autoLevel];

        autoUpgradeButton.text(
            (autoLevel === 0 ? "КУПИТЬ · " : "УЛУЧШИТЬ · ") +
            formatNumber(cost)
        );

        autoUpgradeButton.prop("disabled", Player.balance < cost);

        autoUpgradeDescription.text(
            autoLevel === 0
                ? "Уровень 0 · пока не работает"
                : "Уровень " + autoLevel +
                  " · срабатывает каждые " +
                  (autoIntervals[autoLevel - 1] / 1000) + " сек."
        );
    } else {
        autoUpgradeButton.text("МАКСИМАЛЬНЫЙ УРОВЕНЬ");
        autoUpgradeButton.prop("disabled", true);

        autoUpgradeDescription.text(
            "Максимальная скорость автокликера достигнута"
        );
    }

    // Сила автокликера
    if (autoPowerLevel < autoPowerCosts.length) {
        const cost = autoPowerCosts[autoPowerLevel];

        autoPowerUpgradeButton.text(
            "УЛУЧШИТЬ · " + formatNumber(cost)
        );

        autoPowerUpgradeButton.prop("disabled", Player.balance < cost);

        autoPowerDescription.text(
            "Уровень " + autoPowerLevel +
            " · " + (Player.autoClickPower || 1) +
            " монет за срабатывание"
        );
    } else {
        autoPowerUpgradeButton.text("МАКСИМАЛЬНЫЙ УРОВЕНЬ");
        autoPowerUpgradeButton.prop("disabled", true);

        autoPowerDescription.text(
            "Максимальная сила автокликера достигнута"
        );
    }
}

// Сообщение игроку
function setMessage(message, error = false) {
    upgradeMessage.text(message);
    upgradeMessage.toggleClass("error", error);
}

// Покупка улучшения
function buyUpgrade(cost) {
    if (!Player.spendMoney(cost)) {
        setMessage("Недостаточно FITCOIN!", true);
        updateBalance();

        return false;
    }

    return true;
}

// Нажатие на монету
function work1() {
    Player.addMoney(Player.clickPower);
    updateBalance();
}

// Автокликер
function restartAutoClicker() {
    if (autoTimer !== null) {
        clearInterval(autoTimer);
        autoTimer = null;
    }

    if (autoLevel === 0) {
        return;
    }

    autoTimer = setInterval(function () {
        Player.addMoney(Player.autoClickPower || 1);
        updateBalance();
    }, autoIntervals[autoLevel - 1]);
}

// Улучшение силы нажатия
function pw1() {
    if (clickLevel >= clickCosts.length) {
        return;
    }

    if (!buyUpgrade(clickCosts[clickLevel])) {
        return;
    }

    Player.clickPower = clickValues[clickLevel];
    clickLevel++;

    Player.save();
    saveUpgradeLevels();

    setMessage("Сила нажатия улучшена!");
    updateBalance();
}

// Улучшение автокликера
function au1() {
    if (autoLevel >= autoCosts.length) {
        return;
    }

    if (!buyUpgrade(autoCosts[autoLevel])) {
        return;
    }

    autoLevel++;

    if (Player.autoClickPower < 1) {
        Player.autoClickPower = 1;
    }

    Player.save();
    saveUpgradeLevels();

    restartAutoClicker();

    setMessage("Автокликер улучшен!");
    updateBalance();
}

// Улучшение силы автокликера
function apw1() {
    if (autoPowerLevel >= autoPowerCosts.length) {
        return;
    }

    if (!buyUpgrade(autoPowerCosts[autoPowerLevel])) {
        return;
    }

    Player.autoClickPower = autoPowerValues[autoPowerLevel];
    autoPowerLevel++;

    Player.save();
    saveUpgradeLevels();

    setMessage("Сила автокликера улучшена!");
    updateBalance();
}

// Обработчики событий через jQuery
$(document).ready(function () {

    // Нажатие на монету
    $("#clickButton").on("click", work1);

    // Покупка улучшений
    clickUpgradeButton.on("click", pw1);
    autoUpgradeButton.on("click", au1);
    autoPowerUpgradeButton.on("click", apw1);

    // Выпадающее меню
    $(".navlistpoint").hover(
        function () {
            $(this).children("#navlistdrop").stop(true, true).slideDown(200);
        },
        function () {
            $(this).children("#navlistdrop").stop(true, true).slideUp(200);
        }
    );

    // Запуск кликера
    loadUpgradeLevels();
    updateBalance();
    restartAutoClicker();
});

console.log(Player.balance);
console.log(Player);