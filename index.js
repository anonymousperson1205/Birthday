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
  const img = document.getElementById("boothPhoto"),
    count = document.getElementById("boothCount");
  let index = 0,
    timer;
  function show(n) {
    index = (n + photos.length) % photos.length;
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = photos[index];
      img.alt = "Birthday memory " + (index + 1);
      img.style.opacity = 1;
      count.textContent =
        String(index + 1).padStart(2, "0") +
        " / " +
        String(photos.length).padStart(2, "0");
    }, 180);
  }
  document.getElementById("boothPrev").addEventListener("click", () => {
    show(index - 1);
    restart();
  });
  document.getElementById("boothNext").addEventListener("click", () => {
    show(index + 1);
    restart();
  });
  function restart() {
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 4200);
  }
  restart();
  const overlay = document.getElementById("revealOverlay");
  document.getElementById("revealBtn").addEventListener("click", () => {
    overlay.hidden = false;
    document.getElementById("closeReveal").focus();
  });
  document.getElementById("closeReveal").addEventListener("click", () => {
    overlay.hidden = true;
  });
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.hidden = true;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") overlay.hidden = true;
  });
})();
