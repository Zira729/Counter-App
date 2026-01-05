let count = 0;
const countDisplay = document.getElementById("count");

function increase() {
  count++;
  update();
}

function decrease() {
  count--;
  update();
}

function reset() {
  count = 0;
  update();
}

function update() {
  countDisplay.textContent = count;

  if (count > 0) {
    countDisplay.style.color = "green";
  } else if (count < 0) {
    countDisplay.style.color = "red";
  } else {
    countDisplay.style.color = "#590d22";
  }
}
