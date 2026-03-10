const API_URL = "https://httpbin.org/post";

const form = document.getElementById("apiForm");
const textA = document.getElementById("textA");
const textB = document.getElementById("textB");
const sendBtn = document.getElementById("sendBtn");
const statusEl = document.getElementById("status");
const responseBox = document.getElementById("responseBox");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    textA: textA.value.trim(),
    textB: textB.value.trim(),
    timestamp: new Date().toISOString()
  };

  statusEl.classList.remove("error");
  statusEl.textContent = "Estado: enviando datos a la API...";
  responseBox.textContent = "Procesando...";
  sendBtn.disabled = true;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`La API respondió con estado ${response.status}`);
    }

    const data = await response.json();
    statusEl.textContent = "Estado: transmisión completada.";
    responseBox.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    statusEl.classList.add("error");
    statusEl.textContent = "Estado: error al conectar con la API.";
    responseBox.textContent = error instanceof Error ? error.message : String(error);
  } finally {
    sendBtn.disabled = false;
  }
});

// Fondo animado tipo lluvia digital.
const canvas = document.getElementById("matrixRain");
const ctx = canvas.getContext("2d");
const glyphs = "01アカサタナハマヤラワ0123456789";
let drops = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const columns = Math.floor(canvas.width / 16);
  drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -25));
}

function drawRain() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.07)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#53ffa2";
  ctx.font = "16px 'Share Tech Mono', monospace";

  for (let i = 0; i < drops.length; i += 1) {
    const char = glyphs.charAt(Math.floor(Math.random() * glyphs.length));
    const x = i * 16;
    const y = drops[i] * 16;

    ctx.fillText(char, x, y);

    if (y > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }

    drops[i] += 1;
  }

  requestAnimationFrame(drawRain);
}

resizeCanvas();
drawRain();
window.addEventListener("resize", resizeCanvas);
