const increase = document.getElementById("increment");
const decrease = document.getElementById("decrement");
const reset = document.getElementById("reset");
const count = document.getElementById("count");

let countValue = 0;

function updateDOM() {
  count.textContent = `Count: ${countValue}`;
}

const handleIncrease = (e) => {
  countValue++;
  count.style.color = "green";
  updateDOM();
};

const handleDecrease = (e) => {
  if (countValue === 0) {
    decrease.disable = true;
  } else {
    countValue--;
    count.style.color = "red";
  }
  updateDOM();
};

const handleReset = () => {
  countValue = 0;
  count.style.color = "violet";
  updateDOM();
};

increase.addEventListener("click", handleIncrease);
decrease.addEventListener("click", handleDecrease);
reset.addEventListener("click", handleReset);
