"use strict";

const Player = {
    balance: 0,
    clickPower: 1,
    autoClickPower: 0,
    level: 1,
    experience: 0,

    addMoney(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            return false;
        }

        this.balance += amount;
        this.save();

        return true;
    },

    spendMoney(amount) {
        if (!Number.isFinite(amount) || amount <= 0 || this.balance < amount) {
            return false;
        }

        this.balance -= amount;
        this.save();

        return true;
    },

    save() {
        savePlayer(this);
    },

    load() {
        const data = loadPlayer();

        if (data) {
            this.balance = data.balance ?? this.balance;
            this.clickPower = data.clickPower ?? this.clickPower;
            this.autoClickPower = data.autoClickPower ?? this.autoClickPower;
            this.level = data.level ?? this.level;
            this.experience = data.experience ?? this.experience;
        }
    },

    reset() {
        this.balance = 0;
        this.clickPower = 1;
        this.autoClickPower = 0;
        this.level = 1;
        this.experience = 0;

        this.save();
    }
};

Player.load();
