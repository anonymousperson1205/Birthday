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
  const slide = document.getElementById("memorySlide"),
    number = document.getElementById("slideNumber"),
    progress = document.getElementById("slideProgress");
  let index = 1,
    timer;
  function show(n) {
    index = (n + photos.length) % photos.length;
    slide.style.opacity = 0;
    setTimeout(() => {
      slide.src = photos[index];
      slide.alt = "Birthday memory " + (index + 1);
      slide.style.opacity = 1;
      number.textContent =
        String(index + 1).padStart(2, "0") +
        " / " +
        String(photos.length).padStart(2, "0");
      progress.style.width = ((index + 1) / photos.length) * 100 + "%";
    }, 220);
  }
  function play() {
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 4500);
  }
  document.getElementById("slidePrev").onclick = () => {
    show(index - 1);
    play();
  };
  document.getElementById("slideNext").onclick = () => {
    show(index + 1);
    play();
  };
  play();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stars = document.getElementById("stars"),
    fire = document.getElementById("fireworks"),
    sctx = stars.getContext("2d"),
    fctx = fire.getContext("2d");
  let w,
    h,
    starDots = [],
    bursts = [],
    raf;
  function resize() {
    w = innerWidth;
    h = innerHeight;
    [stars, fire].forEach((c) => {
      c.width = w * devicePixelRatio;
      c.height = h * devicePixelRatio;
      c.style.width = w + "px";
      c.style.height = h + "px";
      c.getContext("2d").setTransform(
        devicePixelRatio,
        0,
        0,
        devicePixelRatio,
        0,
        0,
      );
    });
    starDots = Array.from(
      { length: Math.min(110, Math.floor((w * h) / 9000)) },
      () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.3,
        a: Math.random() * 0.7 + 0.2,
      }),
    );
  }
  function drawStars() {
    sctx.clearRect(0, 0, w, h);
    starDots.forEach((s) => {
      sctx.globalAlpha = s.a * (0.7 + 0.3 * Math.sin(Date.now() / 900 + s.x));
      sctx.fillStyle = "#fff";
      sctx.beginPath();
      sctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      sctx.fill();
    });
    sctx.globalAlpha = 1;
  }
  function burst(x = Math.random() * w, y = Math.random() * h * 0.55) {
    let hue = Math.random() * 360;
    for (let i = 0; i < 42; i++) {
      let a = (i / 42) * Math.PI * 2,
        s = Math.random() * 3 + 1.5;
      bursts.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 1,
        hue,
      });
    }
  }
  function drawFire() {
    fctx.clearRect(0, 0, w, h);
    bursts = bursts.filter((p) => p.life > 0);
    bursts.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.025;
      p.life -= 0.012;
      fctx.globalAlpha = p.life;
      fctx.fillStyle = `hsl(${p.hue},100%,70%)`;
      fctx.beginPath();
      fctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      fctx.fill();
    });
    fctx.globalAlpha = 1;
  }
  function loop() {
    drawStars();
    drawFire();
    if (!reduced) raf = requestAnimationFrame(loop);
  }
  resize();
  if (!reduced) loop();
  else drawStars();
  addEventListener("resize", resize);
  document.getElementById("fireworkBtn").addEventListener("click", () => {
    for (let i = 0; i < 5; i++)
      setTimeout(
        () =>
          burst(
            w * (0.15 + Math.random() * 0.7),
            h * (0.12 + Math.random() * 0.45),
          ),
        i * 180,
      );
    if (reduced) drawFire();
  });
})();
