const sectors = [
  { text: "Ничего", color: "#2A111A", chance: 25 },
  { text: "2x", color: "#471C2B", chance: 17 },
  { text: "Ничего", color: "#2A111A", chance: 25 },
  { text: "3x", color: "#D92650", chance: 14 },
  { text: "2x", color: "#471C2B", chance: 16 },
  { text: "5x", color: "#F59E0B", textColor: "#12070A", chance: 3 }
];

const wheel = document.getElementById("wheel");
const spinButton = document.getElementById("spinBtn");
const resultText = document.getElementById("result");

const sectorSize = 360 / sectors.length;
let angle = 0;
let winner = 0;

// цветные секторы
let colors = [];
for (let i = 0; i < sectors.length; i++) {
  const start = i * sectorSize;
  const end = start + sectorSize;
  colors.push(`${sectors[i].color} ${start}deg ${end}deg`);
}
wheel.style.background = `conic-gradient(${colors.join(", ")})`;

// подписи в центр каждого сектора
for (let i = 0; i < sectors.length; i++) {
  const label = document.createElement("span");
  label.className = "label";
  label.textContent = sectors[i].text;

  if (sectors[i].textColor) {
    label.style.color = sectors[i].textColor;
    label.style.textShadow = "none";
  }

  const center = i * sectorSize + sectorSize / 2 - 90;
  label.style.transform = `rotate(${center}deg) translate(64px, -50%)`;
  wheel.appendChild(label);
}

// номер сектора по шансам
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

// вращение
spinButton.addEventListener("click", () => {
  spinButton.disabled = true;
  resultText.textContent = "Крутится...";

  winner = chooseWinner();

  const sectorCenter = winner * sectorSize + sectorSize / 2;
  const stopAngle = (360 - sectorCenter) % 360;
  const currentPart = angle % 360;
  const turn = (stopAngle - currentPart + 360) % 360;

  angle += 360 * 5 + turn;
  wheel.style.transform = `rotate(${angle}deg)`;
});

// приз после остановки
wheel.addEventListener("transitionend", () => {
  resultText.textContent = `Выпало: ${sectors[winner].text}`;
  spinButton.disabled = false;
});
