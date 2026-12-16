"use strict";

//Сохранение данных
function savePlayer(player) {
    const data = {
        balance: player.balance,
        clickPower: player.clickPower,
        autoClickPower: player.autoClickPower,
        level: player.level,
        experience: player.experience
    }

    localStorage.setItem("Player", JSON.stringify(data));
}

//Загрузка данных
function loadPlayer() {
    const savedData = localStorage.getItem("Player");

    if (!savedData) {
        return null;
    }

    try {
        return JSON.parse(savedData);
    } catch (error) {
        console.error("Ошибка закгрузки игрока:", error);
        return null;
    }
}

function deletePlayer() {
    localStorage.removeItem("Player");
}
