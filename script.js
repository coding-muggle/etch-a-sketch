createGrid(16);

function createGrid(size) {
  const container = document.getElementById('container');
  container.innerHTML = '';

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');
    square.classList.add('grid-square');
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.addEventListener('mouseenter', () => {
      if (!square.dataset.darkness) {
        square.dataset.darkness = 0;
        square.style.backgroundColor = `rgb(${randomRGB()}, ${randomRGB()}, ${randomRGB()})`;
      } else {
        square.dataset.darkness = Math.min(10, +square.dataset.darkness + 1);
        const darkenFactor = 1 - (square.dataset.darkness * 0.1);
        const [r, g, b] = getRGB(square.style.backgroundColor);
        square.style.backgroundColor = `rgb(${r * darkenFactor}, ${g * darkenFactor}, ${b * darkenFactor})`;
      }
    });

    container.appendChild(square);
  }
}

document.getElementById('grid-size-btn').addEventListener('click', () => {
  const input = document.getElementById('grid-size-input');
  const newSize = parseInt(input.value);

  if (newSize >= 1 && newSize <= 100) {
    createGrid(newSize);
  } else {
    alert('Please enter a number between 1 and 100!');
  }
});

function randomRGB() {
  return Math.floor(Math.random() * 256);
}

function getRGB(color) {
  const match = color.match(/\d+/g);
  return match ? match.map(Number) : [0, 0, 0];
}