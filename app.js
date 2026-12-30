// 1. Fundo de Rede Neural Interativo
const canvas = document.getElementById('neural-bg');
const ctx = canvas.getContext('2d');
let dots = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < 45; i++) {
  dots.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6
  });
}

function animateBg() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots.forEach((d, i) => {
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
    if (d.y < 0 || d.y > canvas.height) d.vy *= -1;

    ctx.fillStyle = 'rgba(34, 211, 238, 0.55)';
    ctx.beginPath();
    ctx.arc(d.x, d.y, 2, 0, Math.PI * 2);
    ctx.fill();

    for (let j = i + 1; j < dots.length; j++) {
      const dist = Math.hypot(d.x - dots[j].x, d.y - dots[j].y);
      if (dist < 140) {
        ctx.strokeStyle = `rgba(139, 92, 246, ${0.22 * (1 - dist / 140)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(dots[j].x, dots[j].y);
        ctx.stroke();
      }
    }
  });
  requestAnimationFrame(animateBg);
}
animateBg();

// 2. Motor Inteligente do SoftBless Copilot
const feed = document.getElementById('chat-feed');
const form = document.getElementById('ai-form');
const input = document.getElementById('ai-input');
let lastTopic = 'Soluções de TI';

// Normaliza texto (remove acentos e pontuação para entender frases parciais)
function normalize(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/gi, ' ');
}

function findBestResponse(rawQuery) {
  const clean = normalize(rawQuery);
  const words = clean.split(/\s+/).filter(Boolean);

  // 1º Checa respostas dinâmicas (Hora, Data)
  for (const handler of SOFTBLESS_BRAIN.dynamicHandlers) {
    if (handler.keywords.some(k => clean.includes(k))) {
      return handler.action();
    }
  }

  // 2º Calcula pontuação de compatibilidade para cada intenção
  let bestIntent = null;
  let highestScore = 0;

  for (const intent of SOFTBLESS_BRAIN.intents) {
    let score = 0;
    for (const kw of intent.keywords) {
      if (kw.includes(' ') && clean.includes(kw)) {
        score += 3; // Frase exata vale mais pontos
      } else if (words.includes(kw)) {
        score += 2; // Palavra exata
      } else if (kw.length > 3 && clean.includes(kw)) {
        score += 1; // Correspondência parcial (ex: "sistemas" bate com "sistema")
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent && highestScore > 0) {
    return bestIntent.reply;
  }

  return `Não encontrei uma resposta exata para isso, mas posso te mostrar tudo o que fazemos! Digite <strong>"serviços"</strong> para abrir nosso menu completo ou clique em <strong>"WhatsApp ↗"</strong> para falar com nossa engenharia.`;
}

function addBotHtmlReply(htmlContent) {
  const bubble = document.createElement('div');
  bubble.className = 'bubble bot';
  bubble.innerHTML = htmlContent;
  feed.appendChild(bubble);
  feed.scrollTop = feed.scrollHeight;
}

function addUserMsg(text) {
  lastTopic = text;
  const div = document.createElement('div');
  div.className = 'bubble user';
  div.textContent = text;
  feed.appendChild(div);
  feed.scrollTop = feed.scrollHeight;
}

function quickAsk(topic) {
  addUserMsg(topic);
  setTimeout(() => addBotHtmlReply(findBestResponse(topic)), 280);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = input.value.trim();
  if (!val) return;
  addUserMsg(val);
  input.value = '';
  setTimeout(() => addBotHtmlReply(findBestResponse(val)), 320);
});

function sendToWhatsApp() {
  const phone = '5512982737205';
  const msg = encodeURIComponent(`Olá Rodrigo! Estava no site da SoftBless conversando com o Copilot sobre: ${lastTopic}`);
  const url = 'https://wa.me/' + phone + '?text=' + msg;
  window.open(url, '_blank');
}

// 3. Filtro do Quadro Técnico de Tecnologias
function filterTech(category, btnElement) {
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  btnElement.classList.add('active');

  document.querySelectorAll('.stack-card').forEach(card => {
    if (category === 'all' || card.dataset.cat === category) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

