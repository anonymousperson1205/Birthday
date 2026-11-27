(() => {
  const photos = [
     "p1.jpg",
    "p2.jpeg",
    "p3.jpeg",
    "p4.jpeg",
    "p5.png",
    "p6.jpeg",
    "p7.jpeg",
    "p8.jpeg",
    "p9.jpeg",
    "p10.jpeg",
    "p11.jpeg",
    "p12.jpeg",
    "p13.jpeg",
    "p14.jpg",
    "p15.jpeg",
    "p16.png",
    "p17.png",
    "p18.png",
    "p19.png",
    "p20.png",
    "p21.jpeg",
    "p22.jpeg",
    "p23.png",
    "p24.png",
  ];
  const flame = document.getElementById("flame"),
    hint = document.getElementById("cakeHint"),
    msg = document.getElementById("cakeMessage"),
    final = document.getElementById("finalBtn");
  let blown = false,
    idx = 2;
  function blow() {
    if (blown) return;
    blown = true;
    flame.classList.add("out");
    flame.style.opacity = 0;
    hint.textContent = "Your wish is on its way ✨";
    msg.textContent = "May every beautiful wish find its way to you.";
    final.hidden = false;
    confetti();
  }
  function relight() {
    blown = false;
    flame.style.opacity = 1;
    hint.textContent = "♡ Tap the candle flame to begin";
    msg.textContent = "Make your wish, Rupsa ✨";
    final.hidden = true;
  }
  flame.addEventListener("click", blow);
  flame.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      blow();
    }
  });
  document.getElementById("relightBtn").addEventListener("click", relight);
  function confetti() {
    const colors = ["#ff8db5", "#ffdc9b", "#bba0ff", "#fff"];
    for (let i = 0; i < 45; i++) {
      const p = document.createElement("i");
      p.className = "confetti";
      p.style.left = Math.random() * 100 + "%";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--drift", Math.random() * 180 - 90 + "px");
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 3200);
    }
  }
  const photo = document.getElementById("miniPhoto"),
    caption = document.getElementById("miniCaption");
  function show(n) {
    idx = (n + photos.length) % photos.length;
    photo.style.opacity = 0;
    setTimeout(() => {
      photo.src = photos[idx];
      photo.alt = "Birthday memory " + (idx + 1);
      photo.style.opacity = 1;
      caption.textContent = "Memory " + String(idx + 1).padStart(2, "0");
    }, 150);
  }
  document.getElementById("miniPrev").onclick = () => show(idx - 1);
  document.getElementById("miniNext").onclick = () => show(idx + 1);
})();
