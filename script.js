const params = new URLSearchParams(location.search);

const name = params.get("name") || "you";

const sender = params.get("from") || "Dev";

document.getElementById("name").textContent = name;
document.getElementById("name2").textContent = name;
document.getElementById("from").textContent = sender;

const wish =
  "May 2027 bring you new adventures, big wins, good health, endless happiness and everything your heart wishes for!";

const tag = document.getElementById("tag");

let opened = false;
let sparkleTimer = null;

tag.addEventListener("click", () => {
  if (opened) return;

  opened = true;

  tag.disabled = true;

  document.body.classList.add("opened");

  setTimeout(changeYear, 1300);
});

function changeYear() {
  const digit = document.getElementById("digit");

  digit.classList.add("flip");

  setTimeout(() => {
    digit.textContent = "7";
  }, 300);

  setTimeout(typeWish, 900);

  sparkleTimer = setInterval(sparkle, 150);

  setTimeout(() => {
    clearInterval(sparkleTimer);
    sparkleTimer = null;
  }, 15000);
}

function typeWish() {
  let i = 0;

  const box = document.getElementById("wish");

  const timer = setInterval(() => {
    box.textContent = wish.slice(0, ++i);

    if (i >= wish.length) {
      clearInterval(timer);

      document.querySelector(".from").classList.add("show");
    }
  }, 45);
}

function sparkle() {
  const s = document.createElement("span");

  s.className = "sparkle";

  s.textContent = Math.random() < 0.5 ? "✨" : "⭐";

  s.style.left = Math.random() * 100 + "vw";

  document.body.appendChild(s);

  // Remove sparkle after animation
  setTimeout(() => {
    s.remove();
  }, 4000);
}
