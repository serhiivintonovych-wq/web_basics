// ДЗ 1 (Лекція 4): картина із зірочок через цикл
const starCounts = [12, 18, 24, 28, 32, 32, 28, 24, 18, 12];

for (let i = 0; i < starCounts.length; i++) {
  let row = "";
  for (let j = 0; j < starCounts[i]; j++) {
    row += "*";
  }
  console.log(row);
}

// ДЗ 2 (Лекція 4): таймер на 10 секунд через Date і do...while (без setTimeout / setInterval)
function runTimer10Sec() {
  const start = Date.now();
  let lastSec = -1;

  do {
    const elapsed = Math.floor((Date.now() - start) / 1000);
    if (elapsed !== lastSec && elapsed <= 10) {
      console.log(`Таймер: ${elapsed} сек`);
      lastSec = elapsed;
    }
  } while (Date.now() - start < 10000);

  console.log("10 секунд завершено!");
}

const timerBtn = document.getElementById("runTimerBtn");
if (timerBtn) {
  timerBtn.addEventListener("click", runTimer10Sec);
}
