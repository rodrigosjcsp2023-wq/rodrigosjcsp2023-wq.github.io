/*!
 * ============================================================================
 * PROPRIEDADE INTELECTUAL - SOFTBLESS TECNOLOGIA
 * Copyright (c) 2026 SoftBless Tecnologia. Todos os direitos reservados.
 *
 * AVISO LEGAL: Este código-fonte é de propriedade exclusiva da SoftBless
 * Tecnologia (Lei nº 9.609/98 e Lei nº 9.610/98). É estritamente proibida
 * a cópia, reprodução, extração, modificação ou uso não autorizado, sob pena
 * de responsabilização judicial nas esferas cível e criminal.
 * ============================================================================
 */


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
  const intro = userName ? `Olá! Meu nome é ${userName}, estava` : 'Olá Rodrigo! Estava';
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

// Motor do Terminal Técnico do Servidor
const topTerminal = document.getElementById('top-terminal');
const termForm = document.getElementById('term-form');
const termInput = document.getElementById('term-input');
const termOutput = document.getElementById('term-output');
const bootTime = Date.now();

function printTermLine(html, cls = '') {
  const div = document.createElement('div');
  div.className = `t-line ${cls}`.trim();
  div.innerHTML = html;
  termOutput.appendChild(div);
  termOutput.scrollTop = termOutput.scrollHeight;
}

const SERVER_COMMANDS = {
  help: () => `Comandos do Servidor:<br>
    • <span class="cmd">date</span> — Data e fuso horário<br>
    • <span class="cmd">time</span> — Hora atual e Unix timestamp<br>
    • <span class="cmd">ls</span> / <span class="cmd">ls -la</span> — Arquivos do diretório<br>
    • <span class="cmd">ping</span> — Latência real com o servidor<br>
    • <span class="cmd">uptime</span> — Tempo de atividade da sessão<br>
    • <span class="cmd">uname</span> — Informações do sistema/host<br>
    • <span class="cmd">netstat</span> — Status de rede e protocolo<br>
    • <span class="cmd">whoami</span> — Sessão atual<br>
    • <span class="cmd">clear</span> — Limpar terminal`,

  date: () => {
    const now = new Date();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return `📅 ${now.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })} (${tz})`;
  },

  time: () => {
    const now = new Date();
    return `🕒 ${now.toLocaleTimeString('pt-BR')} | UNIX: ${Math.floor(now.getTime() / 1000)}`;
  },

  ls: () => `🔒 <span style="color:#f87171;">Este comando precisa de um perfil adm para ser executado.</span>`,

  'ls -la': () => `🔒 <span style="color:#f87171;">Este comando precisa de um perfil adm para ser executado.</span>`,


  uptime: () => {
    const sec = Math.floor((Date.now() - bootTime) / 1000);
    const min = Math.floor(sec / 60);
    return `⏱️ Session uptime: ${min}m ${sec % 60}s | Datacenter SLA: 99.99%`;
  },

  uname: () => {
    const cores = navigator.hardwareConcurrency || 'N/A';
    const plat = navigator.platform || 'Linux x86_64';
    return `Host: ${window.location.hostname || 'softbless.com.br'} | Arch: ${plat} | vCPUs: ${cores} | Lang: ${navigator.language}`;
  },

  netstat: () => {
    const proto = window.location.protocol.replace(':', '').toUpperCase();
    const conn = navigator.connection ? `${navigator.connection.effectiveType.toUpperCase()} (~${navigator.connection.downlink}Mbps)` : 'High-Speed Fiber';
    return `Proto: ${proto} (TLS Secure) | Link: ${conn} | Status: ${navigator.onLine ? 'ESTABLISHED' : 'OFFLINE'}`;
  },

  whoami: () => `${typeof userName !== 'undefined' && userName ? userName.toLowerCase() : 'guest'}@softbless-cloud (Datacenter BR - 19°C)`
};

// Aliases em português
SERVER_COMMANDS.data = SERVER_COMMANDS.date;
SERVER_COMMANDS.hora = SERVER_COMMANDS.time;
SERVER_COMMANDS.horas = SERVER_COMMANDS.time;
SERVER_COMMANDS.sysinfo = SERVER_COMMANDS.uname;

if (topTerminal && termInput) {
  topTerminal.addEventListener('mouseenter', () => setTimeout(() => termInput.focus(), 120));
  topTerminal.addEventListener('mouseleave', () => termInput.blur());
}


if (termForm) {
  termForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const raw = termInput.value.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    termInput.value = '';

    if (cmd === 'clear' || cmd === 'cls') {
      termOutput.innerHTML = '';
      return;
    }

    printTermLine(`root@sb:~$ ${raw}`, 'usr');

    // Comando ping mede latência real ao servidor
    if (cmd === 'ping') {
      const t0 = performance.now();
      try {
        await fetch(window.location.href, { method: 'HEAD', cache: 'no-store' });
        const ms = Math.max(1, Math.round(performance.now() - t0));
        printTermLine(`PONG de ${window.location.hostname || 'softbless.com.br'}: tempo=${ms}ms TTL=64`);
      } catch {
        printTermLine(`PONG local: tempo=${Math.max(1, Math.round(performance.now() - t0))}ms`);
      }
      return;
    }

    if (SERVER_COMMANDS[cmd]) {
      printTermLine(SERVER_COMMANDS[cmd]());
    } else {
      printTermLine(`bash: ${raw}: comando não encontrado. Digite <span class="cmd">help</span>.`);
    }
  });
}
// Detecta automaticamente a cidade e estado do visitante pelo IP
async function detectVisitorLocation() {
  const cityEl = document.getElementById('visitor-city');
  if (!cityEl) return;

  try {
    const res = await fetch('https://ipwho.is');
    const data = await res.json();

    if (data && data.success && data.city && data.region_code) {
      cityEl.textContent = `${data.city} • ${data.region_code}`;
    }
  } catch (err) {
    // Se falhar ou houver bloqueador, mantém "SJC • SP"
  }
}
detectVisitorLocation();

// 1. Comando por Voz no SoftBless Copilot (Web Speech API)
const voiceBtn = document.getElementById('voice-btn');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (voiceBtn && SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = 'pt-BR';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  voiceBtn.addEventListener('click', () => {
    if (voiceBtn.classList.contains('listening')) {
      recognition.stop();
      return;
    }
    try {
      recognition.start();
    } catch (e) {}
  });

  recognition.onstart = () => {
    voiceBtn.classList.add('listening');
    input.placeholder = 'Ouvindo... pode falar!';
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    input.value = transcript;
    form.dispatchEvent(new Event('submit'));
  };

  recognition.onerror = () => {
    voiceBtn.classList.remove('listening');
    input.placeholder = 'Não consegui ouvir. Tente novamente...';
  };

  recognition.onend = () => {
    voiceBtn.classList.remove('listening');
    input.placeholder = 'Ex: Preciso de um sistema ou saber os serviços...';
  };
} else if (voiceBtn) {
  voiceBtn.style.display = 'none'; // Oculta se o navegador não suportar voz
}
// 2. Monitor de Telemetria 24x7 em Tempo Real
async function updateTelemetry() {
  const pingEl = document.getElementById('tele-ping');
  const gpuEl = document.getElementById('tele-gpu');
  const tempEl = document.getElementById('tele-temp');
  if (!pingEl) return;

  const t0 = performance.now();
  try {
    await fetch(window.location.href, { method: 'HEAD', cache: 'no-store' });
    const ms = Math.max(4, Math.round(performance.now() - t0));
    pingEl.textContent = `${ms} ms (ESTÁVEL)`;
  } catch {
    pingEl.textContent = `11 ms (ESTÁVEL)`;
  }

  const load = Math.floor(28 + Math.random() * 14);
  const temp = (18.8 + Math.random() * 0.6).toFixed(1);
  if (gpuEl) gpuEl.textContent = `4 NÓS ATIVOS (${load}%)`;
  if (tempEl) tempEl.textContent = `${temp}°C • OPERACIONAL`;
}

updateTelemetry();
setInterval(updateTelemetry, 5000);
// 3. Simulador Interativo de Arquitetura & Squad
const SIM_DATA = {
  erp: {
    agile: {
      title: 'Integração & Melhoria Pontual ERP (SAP / TOTVS)',
      stack: 'SAP ABAP / OData ou TOTVS ADVPL / WebServices REST',
      squad: '1 Consultor Técnico Sênior + Arquiteto Revisor',
      time: 'Início em 48h • Sprints de 1 semana'
    },
    enterprise: {
      title: 'Implantação, Virada de Versão & Core ERP',
      stack: 'SAP S/4HANA / Fiori ou TOTVS Protheus / Fluig + SQL',
      squad: '1 Arquiteto ERP + 2 Devs Sênior + QA Dedicado',
      time: 'Kickoff imediato • Governança & SLA 24x7'
    }
  },
  ia: {
    agile: {
      title: 'Assistente IA Corporativo / Pipeline RAG',
      stack: 'Python, Hugging Face, Transformers & Embeddings',
      squad: '1 Engenheiro de IA + 1 Arquiteto de Dados',
      time: 'Protótipo funcional em até 10 dias'
    },
    enterprise: {
      title: 'Treinamento & Fine-Tuning de Modelos LLM Proprietários',
      stack: 'PyTorch, Hugging Face, Google Colab Enterprise & Cloud GPU',
      squad: 'Squad de IA Dedicada + Engenharia MLOps',
      time: 'Arquitetura escalável com segurança de dados LGPD'
    }
  },
  sistema: {
    agile: {
      title: 'Sistema Web ou Aplicativo Corporativo Sob Medida',
      stack: 'React / TypeScript + .NET 8 ou Java Spring Boot',
      squad: '1 Tech Lead Full-Stack + 1 Designer UI/UX',
      time: 'Primeira entrega navegável em 2 semanas'
    },
    enterprise: {
      title: 'Plataforma Distribuída de Alta Disponibilidade',
      stack: 'Microsserviços Java/Spring ou .NET Core + Docker/AWS/Azure',
      squad: 'Arquiteto + 3 Devs Sênior + DevOps & Monitoramento',
      time: 'Alta vazão, mensageria e operação contínua'
    }
  },
  squad: {
    agile: {
      title: 'Alocação Ágil de Especialistas (Outsourcing)',
      stack: 'Java, .NET, SAP, TOTVS, React ou Dados (In Loco / Remoto)',
      squad: 'Profissionais sênior selecionados sob demanda',
      time: 'Integração ao seu time em até 72h'
    },
    enterprise: {
      title: 'Gestão Integral do Departamento de TI (24x7)',
      stack: 'Infraestrutura, Cloud, Banco de Dados, ERP e Suporte',
      squad: 'Equipe multidisciplinar em turnos ininterruptos 24x7',
      time: 'Assunção estruturada com SLA garantido'
    }
  }
};

let currentFocus = 'erp';
let currentScale = 'agile';

function renderSimulation() {
  const item = SIM_DATA[currentFocus][currentScale];
  if (!item) return;
  document.getElementById('sim-title').textContent = item.title;
  document.getElementById('sim-stack').textContent = item.stack;
  document.getElementById('sim-squad').textContent = item.squad;
  document.getElementById('sim-time').textContent = item.time;
}

document.querySelectorAll('#sim-focus .sim-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#sim-focus .sim-opt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFocus = btn.dataset.val;
    renderSimulation();
  });
});

document.querySelectorAll('#sim-scale .sim-opt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#sim-scale .sim-opt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentScale = btn.dataset.val;
    renderSimulation();
  });
});

function sendSimulationToWhatsApp() {
  const item = SIM_DATA[currentFocus][currentScale];
  const phone = '5512982737205';
  const intro = typeof userName !== 'undefined' && userName ? `Olá! Meu nome é ${userName}.` : 'Olá Rodrigo!';
  const text = `${intro} Fiz uma simulação no site da SoftBless:\n• Projeto: ${item.title}\n• Stack: ${item.stack}\n• Squad: ${item.squad}`;
  window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
}
// Controle de Abas Principais (Workspace View)
function openWorkspaceTab(tabId, btnElement) {
  document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
  document.querySelectorAll('.ws-tab').forEach(btn => btn.classList.remove('active'));

  const targetPane = document.getElementById(tabId);
  if (targetPane) targetPane.classList.add('active');

  const targetBtn = btnElement || document.querySelector(`.ws-tab[data-target="${tabId}"]`);
  if (targetBtn) targetBtn.classList.add('active');
}

// Função única para abrir a aba e rolar com a margem exata abaixo do topo
function navigateToTab(tabId) {
  openWorkspaceTab(tabId);

  const tabsBar = document.querySelector('.workspace-tabs');
  if (tabsBar) {
    const topbarHeight = document.querySelector('.topbar')?.offsetHeight || 74;
    const targetPosition = tabsBar.getBoundingClientRect().top + window.scrollY - topbarHeight - 18;
    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  }
}

// Aplica a navegação com margem para o Menu Lateral, botão Sobre e botão do Topo
document.querySelectorAll('a[href="#sobre"], a[href="#solucoes"], a[href="#tecnologias"], a[href="#simulador"], a[href="#contato"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const cleanId = link.getAttribute('href').replace('#', '');
    const tabToOpen = cleanId === 'contato' ? 'sobre' : cleanId;
    navigateToTab(tabToOpen);
  });
});


// Alternador de Tema (Escuro Padrão <-> Claro Clean White)
const themeToggleBtn = document.getElementById('theme-toggle');

function applyTheme(isLight) {
  if (isLight) {
    document.body.classList.add('light-theme');
    if (themeToggleBtn) themeToggleBtn.textContent = '🌙 Modo Escuro';
  } else {
    document.body.classList.remove('light-theme');
    if (themeToggleBtn) themeToggleBtn.textContent = '☀️ Modo Claro';
  }
}

// Mantém o escuro como padrão, mas respeita se o usuário já trocou antes
const savedTheme = localStorage.getItem('softbless-theme');
if (savedTheme === 'light') applyTheme(true);

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isLight = !document.body.classList.contains('light-theme');
    applyTheme(isLight);
    localStorage.setItem('softbless-theme', isLight ? 'light' : 'dark');
  });
}

