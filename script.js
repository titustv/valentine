
function yesClicked() {
  document.getElementById("response").textContent =
    "YAYYYYY!!! My bubi said YES 💝🎉";
  startConfetti();
}

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const area = document.getElementById("buttonArea");

area.addEventListener("mousemove", function(e) {
  const areaRect = area.getBoundingClientRect();
  const noRect = noBtn.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();

  const cursorX = e.clientX;
  const cursorY = e.clientY;

  const distance = Math.hypot(
    cursorX - (noRect.left + noRect.width/2),
    cursorY - (noRect.top + noRect.height/2)
  );

  if (distance < 120) {  // aggressive dodge radius
    moveNoButton(areaRect, noRect, yesRect);
  }
});

function moveNoButton(areaRect, noRect, yesRect) {
  const maxX = areaRect.width - noRect.width;
  const maxY = areaRect.height - noRect.height;

  let newX, newY;
  let tries = 0;

  do {
    newX = Math.random() * maxX;
    newY = Math.random() * maxY;

    tries++;
  } while (
    isOverlapping(newX, newY, noRect.width, noRect.height,
                  yesBtn.offsetLeft, yesBtn.offsetTop,
                  yesBtn.offsetWidth, yesBtn.offsetHeight)
    && tries < 50
  );

  noBtn.style.left = newX + "px";
  noBtn.style.top = newY + "px";
}

function isOverlapping(x1, y1, w1, h1, x2, y2, w2, h2) {
  return !(x1 + w1 < x2 ||
           x1 > x2 + w2 ||
           y1 + h1 < y2 ||
           y1 > y2 + h2);
}

// Confetti
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 4,
      c: "hsl(" + Math.random() * 360 + ",100%,50%)",
      s: Math.random() * 3 + 2
    });
  }

  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c;
      ctx.fill();
      p.y += p.s;
      if (p.y > canvas.height) p.y = 0;
    });
    requestAnimationFrame(update);
  }

  update();
}
