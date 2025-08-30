const canvas = document.getElementById("star-canvas");
const ctx = canvas.getContext("2d");

let stars = [];
const numStars = 100;
let mouse = { x: null, y: null };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < numStars; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: 1.2,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5
  });
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // رسم النجوم
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#ffd966"; // ذهبي فاتح
    ctx.fill();

    // تحريك النجوم ببطء
    star.x += star.vx;
    star.y += star.vy;

    if (star.x < 0 || star.x > canvas.width) star.vx *= -1;
    if (star.y < 0 || star.y > canvas.height) star.vy *= -1;
  });

  // رسم الخطوط بين النجوم
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      const dx = stars[i].x - stars[j].x;
      const dy = stars[i].y - stars[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 120) {
        // لو الماوس قريب → مانرسمش الخط
        if (mouse.x && mouse.y) {
          const dxm = stars[i].x - mouse.x;
          const dym = stars[i].y - mouse.y;
          const mouseDist = Math.sqrt(dxm * dxm + dym * dym);
          if (mouseDist < 150) continue;
        }

        ctx.beginPath();
        ctx.moveTo(stars[i].x, stars[i].y);
        ctx.lineTo(stars[j].x, stars[j].y);
        ctx.strokeStyle = "rgba(255, 217, 102, 0.3)";
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawStars);
}
drawStars();

// تحديث إحداثيات الماوس
window.addEventListener("mousemove", e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("mouseout", () => {
  mouse.x = null;
  mouse.y = null;
});
// إنشاء المودال
const modal = document.createElement("div");
modal.classList.add("modal");
modal.innerHTML = `<span class="close">&times;</span><img id="modal-img">`;
document.body.appendChild(modal);

const modalImg = document.getElementById("modal-img");
const closeBtn = modal.querySelector(".close");

// لما أدوس على الصورة تكبر
document.querySelectorAll(".product-img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;

    // تكبير 30% زيادة
    modalImg.style.transform = "scale(1.3)";
  });
});

// لما أقفل المودال
closeBtn.onclick = () => {
  modal.style.display = "none";
  modalImg.style.transform = "scale(1)";
};

// اقفال بالضغط برا الصورة
modal.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    modalImg.style.transform = "scale(1)";
  }
};
