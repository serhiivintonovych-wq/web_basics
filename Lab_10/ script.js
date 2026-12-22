cat << 'EOF' > /Users/mac4sale/web_basics/Lab_10/script.js
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("snowCanvas");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const demoBtn = document.getElementById("demoBtn");
  const demoOutput = document.getElementById("demoOutput");
  const contactForm = document.getElementById("contactForm");
  const nameInput = document.getElementById("nameInput");
  const formStatus = document.getElementById("formStatus");

  let snowBoost = 1;

  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = window.innerWidth || document.documentElement.clientWidth || 1200;
    let height = window.innerHeight || document.documentElement.clientHeight || 800;
    let flakes = [];
    let lights = [];

    function createParticles() {
      const isMobile = width < 768;
      const flakeCount = isMobile ? 55 : 110;
      const lightCount = isMobile ? 9 : 16;

      flakes = Array.from({ length: flakeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.8 + Math.random() * 3,
        speedY: 0.75 + Math.random() * 1.45,
        drift: (Math.random() - 0.5) * 0.7,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.55 + Math.random() * 0.45
      }));

      const palette = [
        "rgba(253, 224, 71, 0.28)",
        "rgba(248, 113, 113, 0.25)",
        "rgba(74, 222, 128, 0.22)",
        "rgba(125, 211, 252, 0.24)"
      ];

      lights = Array.from({ length: lightCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 50 + Math.random() * 90,
        color: palette[idx % palette.length],
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35
      }));
    }

    function resizeCanvas() {
      width = window.innerWidth || document.documentElement.clientWidth || 1200;
      height = window.innerHeight || document.documentElement.clientHeight || 800;
      canvas.width = width;
      canvas.height = height;
      createParticles();
    }

    function drawBackground() {
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#07111e");
      grad.addColorStop(0.55, "#0e243b");
      grad.addColorStop(1, "#163452");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const light of lights) {
        light.x += light.vx;
        light.y += light.vy;

        if (light.x < -light.radius) light.x = width + light.radius;
        if (light.x > width + light.radius) light.x = -light.radius;
        if (light.y < -light.radius) light.y = height + light.radius;
        if (light.y > height + light.radius) light.y = -light.radius;

        const glow = ctx.createRadialGradient(
          light.x,
          light.y,
          4,
          light.x,
          light.y,
          light.radius
        );
        glow.addColorStop(0, light.color);
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(light.x, light.y, light.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function drawSnow() {
      for (const flake of flakes) {
        flake.phase += 0.02;
        flake.y += flake.speedY * snowBoost;
        flake.x += flake.drift + Math.sin(flake.phase) * 0.35;

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 10) flake.x = -10;
        if (flake.x < -10) flake.x = width + 10;

        ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function animate() {
      drawBackground();
      drawSnow();
      requestAnimationFrame(animate);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    requestAnimationFrame(animate);
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("is-open");
    });
  }

  if (demoBtn && demoOutput) {
    let active = false;
    demoBtn.addEventListener("click", () => {
      active = !active;
      snowBoost = active ? 2.5 : 1;
      demoOutput.textContent = active
        ? "Новорічний снігопад прискорено! З прийдешніми святами!"
        : "Повернуто спокійний режим снігопаду.";
    });
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const userName = nameInput ? nameInput.value.trim() : "";
      formStatus.textContent = `Дякуємо, ${userName || "друже"}! Повідомлення надіслано.`;
      contactForm.reset();
    });
  }
});
EOF
