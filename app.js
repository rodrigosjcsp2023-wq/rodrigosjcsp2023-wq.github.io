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
let userName = '';

// Normaliza texto (remove acentos e pontuação para entender frases parciais)
const CHAT_SLANG = {
  vc: 'voce',
  vcs: 'voces',
  td: 'tudo',
  tdb: 'tudo bem',
  blz: 'beleza',
  obg: 'obrigado',
  obgd: 'obrigado',
  vlw: 'valeu',
  pfv: 'por favor',
  pq: 'porque',
  qto: 'quanto',
  qts: 'quantos',
  q: 'que',
  eh: 'e',
  ta: 'esta',
  to: 'estou',
  tb: 'tambem',
  tbm: 'tambem',
  hj: 'hoje',
  msg: 'mensagem',
  hrs: 'horas',
  hr: 'hora',
  cmg: 'comigo',
  ctg: 'contigo',
  sjc: 'sao jose dos campos'
};

function normalize(str) {
  const clean = str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/gi, ' ');

  return clean
    .split(/\s+/)
    .filter(Boolean)
    .map(word => CHAT_SLANG[word] || word)
    .join(' ');
}


// Calcula similaridade mesmo com erros de digitação (ex: "horsa" -> "horas")
function isFuzzyMatch(word, keyword) {
  if (word === keyword) return true;
  if (word[0] !== keyword[0]) return false;
  if (Math.abs(word.length - keyword.length) > 2 || word.length < 4 || keyword.length < 4) return false;

  const matrix = Array.from({ length: word.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= keyword.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= word.length; i++) {
    for (let j = 1; j <= keyword.length; j++) {
      const cost = word[i - 1] === keyword[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && word[i - 1] === keyword[j - 2] && word[i - 2] === keyword[j - 1]) {
        matrix[i][j] = Math.min(matrix[i][j], matrix[i - 2][j - 2] + 1);
      }
    }
  }

  const maxEdits = keyword.length >= 6 ? 2 : 1;
  return matrix[word.length][keyword.length] <= maxEdits;
}


function findBestResponse(rawQuery) {
  const clean = normalize(rawQuery);
  const words = clean.split(/\s+/).filter(Boolean);

  let bestReply = null;
  let highestScore = 0;


  // Detecta quando o visitante diz o nome (ex: "me chamo Pedro", "meu nome é Ana", "sou o Carlos")
  const nameMatch = rawQuery.match(/(?:me chamo|meu nome e|meu nome é|sou o|sou a|pode me chamar de)\s+([a-zA-ZÀ-ÿ]+)/i);
  if (nameMatch && nameMatch[1]) {
    const rawName = nameMatch[1];
    userName = rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();
    return `Muito prazer, <strong>${userName}</strong>! 😊 Que alegria conhecer você! Como posso ajudar você e sua empresa hoje?`;
  }


  // 1º Avalia respostas dinâmicas (Hora e Data) dentro da pontuação
  const isAskingDate = ['dia', 'data', 'mes', 'ano', 'semana'].some(k =>
    words.includes(k) || words.some(w => isFuzzyMatch(w, k))
  ) || (words.includes('hoje') && ['que', 'qual', 'qual e', 'me diz', 'fala'].some(q => clean.includes(q)));

  if (isAskingDate) {
    const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    bestReply = `Hoje é <strong>${hoje}</strong>. Um dia excelente para conquistar novos resultados!`;
    highestScore = 4;
  }

  const isAskingTime = ['hora', 'horas', 'horario', 'relogio'].some(k =>
    words.includes(k) || words.some(w => isFuzzyMatch(w, k))
  );

  if (isAskingTime) {
    const agora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    bestReply = `Agora são exatamente <strong>${agora}</strong> (horário de Brasília). O tempo voa quando estamos construindo grandes ideias!`;
    highestScore = 5;
  }

  // 2º Avalia todas as intenções do brain.js
  for (const intent of SOFTBLESS_BRAIN.intents) {
    let score = 0;
    for (const kw of intent.keywords) {
      if (kw.includes(' ') && clean.includes(kw)) {
        score += 4 + kw.split(' ').length;
      } else if (words.includes(kw)) {
        score += 3;
      } else if (words.some(w => isFuzzyMatch(w, kw))) {
        score += 2;
      } else if (kw.length > 3 && clean.includes(kw)) {
        score += 1;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestReply = intent.reply;
    }
  }

  if (bestReply && highestScore > 0) {
    return bestReply;
  }

  return `Adorei sua mensagem! 😊 Ainda estou aprendendo sobre todos os assuntos do universo, mas em tecnologia e inovação posso te ajudar muito! Digite <strong>"serviços"</strong> para ver o que criamos ou clique em <strong>"WhatsApp ↗"</strong> para conversar com nossa equipe.`;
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
  const intro = userName ? `Olá Rodrigo! Meu nome é ${userName}, estava` : 'Olá Rodrigo! Estava';
  const msg = encodeURIComponent(`${intro} no site da SoftBless conversando com o Copilot sobre: ${lastTopic}`);
  window.open('https://wa.me/' + phone + '?text=' + msg, '_blank');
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

