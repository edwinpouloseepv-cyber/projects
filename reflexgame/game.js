let targettime = null;
let start = document.getElementById("startbutton");
let count = document.getElementById("countdown");
count.textContent = "Ready!";
let clickfast = document.getElementById("click");
clickfast.style.backgroundColor = "red";
clickfast.disabled = true;
let newValue = 0;
start.addEventListener("click", function () {
  randomValue();
  countDown();
  clickfast.style.backgroundColor = "red";
});

function countDown() {
  count.textContent = 3;
  setTimeout(function () {
    count.textContent = 2;
    setTimeout(function () {
      count.textContent = 1;
      setTimeout(function () {
        count.textContent = "Go";
        targettime = performance.now();
        if (newValue === 0) {
        } else {
          changecolor();
        }
      }, 1000);
    }, 1000);
  }, 1000);
}

function changecolor() {
  clickfast.style.backgroundColor = "green";
  disable();
}
function disable() {
  if (clickfast.style.backgroundColor === "green") {
    clickfast.disabled = false;
  } else {
    clickfast.disabled = true;
  }
}

function calculation() {
  let clicktime = performance.now();
  let reactiontime = clicktime - targettime;
  let output = (reactiontime / 1000).toFixed(3);
  console.log(output);
  let view = document.getElementById("output");
  view.textContent = output;
  reactiontime = 0;
  document.getElementById("info").textContent = "";
}
function handleKeydown(event) {
  event.preventDefault();

  if (event.code === "Space") {
    calculation();

    clickfast.style.backgroundColor = "red";

    disable();

    document.removeEventListener("keydown", handleKeydown);
  }
}

function randomValue() {
  let value = Math.random();
  let roundValue = Math.round(value);

  newValue = roundValue;
  console.log(roundValue);

  if (roundValue === 0) {
    clickfast.style.backgroundColor = "red";
    document.getElementById("info").textContent = "click space";

    document.addEventListener("keydown", handleKeydown);
  } else {
    clickfast.style.backgroundColor = "green";
    document.getElementById("info").textContent = "click button";
    clickfast.addEventListener("click", function () {
      console.log("button clicked");
      calculation();
      reactiontime = 0;
      clickfast.style.backgroundColor = "red";
      clickfast.disabled = true;
    });
    document.removeEventListener("keydown", handleKeydown);
  }
}
document.removeEventListener("keydown", handleKeydown);
