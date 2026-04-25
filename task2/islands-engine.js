console.log("JS Loaded Successfully!");

document.addEventListener('DOMContentLoaded', () => {

  // ================= COUNTER ISLAND =================
  const counterIsland = document.querySelector('[data-island-type="counter"]');

  if (counterIsland) {
    let count = 0;

    const display = counterIsland.querySelector('.count-display');
    const btnInc = counterIsland.querySelector('.btn-increase');
    const btnDec = counterIsland.querySelector('.btn-decrease');

    btnInc.addEventListener('click', () => {
      count++;
      display.textContent = count;
    });

    btnDec.addEventListener('click', () => {
      if (count > 0) count--;
      display.textContent = count;
    });
  }

  // ================= COLOR PICKER ISLAND =================
  const colorIsland = document.querySelector('[data-island-type="color-picker"]');

  if (colorIsland) {
    const preview = colorIsland.querySelector('.preview-box');
    const buttons = colorIsland.querySelectorAll('button[data-color]');

    buttons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const color = e.target.getAttribute('data-color');
        preview.style.backgroundColor = color;
      });
    });
  }

});