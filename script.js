let hp = 20;
let gold = 0;

const messageElement = document.getElementById("message");
const hpElement = document.getElementById("hp");
const goldElement = document.getElementById("gold");

function updateUI() {
    hpElement.innerText = hp;
    goldElement.innerText = gold;
}

function explore() {
    if (hp <= 0) {
        messageElement.innerText = "Kamu sudah gugur. Refresh halaman untuk mulai baru.";
        return;
    }

    // Simulasi Kejadian Acak (1-3)
    const event = Math.floor(Math.random() * 3) + 1;

    if (event === 1) {
        // Bertemu Monster
        const damage = Math.floor(Math.random() * 5) + 2;
        hp -= damage;
        messageElement.innerText = `Kamu diserang Goblin! Kamu kehilangan ${damage} HP.`;
    } else if (event === 2) {
        // Menemukan Harta
        const loot = Math.floor(Math.random() * 15) + 5;
        gold += loot;
        messageElement.innerText = `Kamu menemukan peti tua berisi ${loot} Gold!`;
    } else {
        // Jalan Kosong
        messageElement.innerText = "Gua ini sunyi... Kamu terus berjalan lebih dalam.";
    }

    if (hp <= 0) {
        hp = 0;
        messageElement.innerText = "Game Over! Kamu dikalahkan oleh monster.";
    }

    updateUI();
}

function rest() {
    if (gold >= 10 && hp > 0) {
        gold -= 10;
        hp += 10;
        messageElement.innerText = "Kamu beristirahat di api unggun. HP bertambah 10.";
    } else if (hp <= 0) {
        messageElement.innerText = "Kamu sudah tidak bisa beristirahat lagi.";
    } else {
        messageElement.innerText = "Gold kamu tidak cukup untuk beristirahat.";
    }
    updateUI();
}