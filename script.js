const envelope = document.getElementById("envelope");
const card = document.getElementById("card");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const finalMessage = document.getElementById("finalMessage");

const music1 = document.getElementById("music1");
const music2 = document.getElementById("music2");

// abrir carta
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  card.style.display = "block";

  // música inicial 🎵
  music1.volume = 0.7;
  music1.play().catch(()=>{});
});

// botón NO que huye 😈
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 100 - 50;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// botón SÍ 💖
yesBtn.addEventListener("click", () => {
  finalMessage.style.display = "block";

  // cambiar música 🎶
  music1.pause();
  music2.volume = 0.8;
  music2.play();

  lluviaDeCorazones();
});

// corazones 💘
function lluviaDeCorazones() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
  }, 300);
}
