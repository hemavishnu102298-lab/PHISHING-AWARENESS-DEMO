const loginForm = document.getElementById("loginForm");
const resultOverlay = document.getElementById("resultOverlay");
const resetBtn = document.getElementById("resetBtn");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // This demonstration does not read, store, or send either field.
  loginForm.reset();
  resultOverlay.classList.add("show");
});

resetBtn.addEventListener("click", function () {
  resultOverlay.classList.remove("show");
  loginForm.reset();
});
