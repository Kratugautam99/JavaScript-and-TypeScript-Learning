// Events and Event Objects in JavaScript
// Mouse Events
const mouseBtn = document.getElementById("mouse-btn");
mouseBtn.addEventListener("click", () => {
  document.getElementById("output").textContent = "Mouse Clicked!";
});
mouseBtn.addEventListener("mouseover", () => {
  document.getElementById("output").textContent = "Mouse Over!";
});
mouseBtn.addEventListener("mouseout", () => {
  document.getElementById("output").textContent = "Mouse Out!";
});

// Print Event
const printBtn = document.getElementById("print-btn");
printBtn.addEventListener("click", () => {
  window.print();
});

// Form Events
const form = document.getElementById("demo-form");
form.addEventListener("submit", (event) => {
  event.preventDefault(); // prevent page reload
  const name = document.getElementById("name").value;
  document.getElementById("output").textContent = `Form Submitted! Hello, ${name}`;
});

// Keyboard Events
const keyboardInput = document.getElementById("keyboard-input");
keyboardInput.addEventListener("keydown", (event) => {
  document.getElementById("output").textContent = `Key Down: ${event.key}`;
});
keyboardInput.addEventListener("keyup", (event) => {
  document.getElementById("output").textContent = `Key Up: ${event.key}`;
});
keyboardInput.addEventListener("keypress", (event) => {
  document.getElementById("output").textContent = `Key Pressed: ${event.key}`;
});
