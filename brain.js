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


const SOFTBLESS_BRAIN = {
  dynamicHandlers: [
    {
      keywords: ['hora', 'horas', 'horario', 'relogio'],
      action: () => {
        const agora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        return `Agora são exatamente <strong>${agora}</strong> (horário de Brasília). O tempo voa quando estamos construindo grandes ideias! Como posso ajudar você hoje?`;
      }
    },
    {
      keywords: ['dia', 'data', 'hoje', 'mes', 'ano', 'semana'],
      action: () => {
        const hoje = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        return `Hoje é <strong>${hoje}</strong>. Um dia excelente para conquistar novos resultados!`;
      }
    }
  ],

  intents: [
    {
      id: 'cafe',
      keywords: ['cafe', 'cafezinho', 'tomei cafe', 'tomando cafe', 'expresso', 'cappuccino'],
      reply: '☕ Nada como um bom café para ativar os neurônios e dar aquele gás no dia! Dizem que programadores e IAs transformam café em código de alta performance. Aproveite esse momento!'
    },
    {
      id: 'triste',
      keywords: ['triste', 'desanimado', 'desanimada', 'mal', 'chateado', 'chateada', 'chorando', 'deprimido', 'pra baixo'],
      reply: '💛 Poxa, sinto muito que você esteja se sentindo assim agora. Dias nublados passam e você é muito mais forte do que imagina! Respire fundo, dê um passo de cada vez e conte comigo para conversar ou distrair a mente.'
    },
    {
      id: 'indeciso',
      keywords: ['nao sei o que fazer', 'perdido', 'perdida', 'sem rumo', 'duvida', 'indeciso', 'indecisa', 'o que faco', 'me ajuda'],
      reply: '🌟 Fica tranquilo(a), todo grande projeto começa com uma dúvida! Quando não souber por onde começar, divida o desafio em pequenos passos. Se for sobre tecnologia ou negócios, me conte seu objetivo que eu te ajudo!'
    },
    {
      id: 'cansado',
      keywords: ['cansado', 'cansada', 'exausto', 'exausta', 'sono', 'trabalhando muito', 'estressado', 'estressada'],
      reply: '🌿 Você tem se dedicado bastante! Faça uma pausa de 5 minutos, beba um copo d’água e alongue os ombros. Cuidar da sua energia é o melhor investimento!'
    },
    {
      id: 'feliz',
      keywords: ['estou feliz', 'muito feliz', 'alegre', 'animado', 'animada', 'estou otimo', 'maravilha', 'consegui', 'venci', 'sucesso'],
      reply: '🎉 Que notícia maravilhosa! Energia boa contagia até os meus servidores aqui no datacenter. Continue celebrando cada conquista!'
    },
	{
      id: 'atendimento_humano',
      keywords: [
        'conversar com especialista', 'falar com especialista', 'especialista',
        'conversar com gerente', 'falar com gerente', 'gerente',
        'conversar com coordenador', 'falar com coordenador', 'coordenador',
        'conversar com alguem', 'falar com alguem', 'falar com uma pessoa',
        'atendente', 'humano', 'consultor', 'diretor', 'comercial', 'vendedor',
        'suporte humano', 'falar com a equipe', 'conversar com a equipe'
      ],
      reply: `🤝 <strong>Com certeza!</strong> Nossa equipe de especialistas, coordenadores e liderança técnica está pronta para atender você diretamente.<br><br>
        Clique no botão abaixo para iniciar a conversa agora mesmo pelo WhatsApp:<br><br>
        <button type="button" onclick="window.open('https://wa.me/' + '5512982737205' + '?text=' + encodeURIComponent('Olá! Estava no site da SoftBless e gostaria de conversar com um especialista.'), '_blank', 'noopener,noreferrer')" style="background:#10b981;color:#041014;font-weight:800;border:none;padding:9px 16px;border-radius:8px;cursor:pointer;">
          💬 Falar com Especialista no WhatsApp ↗
        </button>`
    },
    {
      id: 'piada',
      keywords: ['piada', 'engracado', 'rir', 'humor', 'conta uma', 'divertido'],
      reply: '😄 Lá vai uma de TI: <em>Por que o programador atravessou a rua? Para o outro lado do servidor!</em> Espero ter arrancado um sorriso seu hoje!'
    },
    {
      id: 'elogio',
      keywords: ['legal', 'inteligente', 'show', 'top', 'incrivel', 'parabens', 'gostei de voce', 'voce e demais'],
      reply: '✨ Muito obrigado pelo carinho! Fui treinado pela equipe da SoftBless para tornar seu dia mais leve, produtivo e positivo.'
    },
    {
      id: 'obrigado',
      keywords: ['obrigado', 'obrigada', 'valeu', 'agradeco', 'gratidao', 'thanks'],
      reply: '🙌 Eu que agradeço pela conversa! Sempre que precisar de apoio técnico ou de uma palavra positiva, estarei por aqui. Sucesso total!'
    },
    {
      id: 'triste',
      keywords: [
        'nao estou bem', 'eu nao estou bem', 'nao estou muito bem', 'nao estou legal',
        'nao me sinto bem', 'triste', 'desanimado', 'desanimada', 'mal',
        'chateado', 'chateada', 'chorando', 'deprimido', 'pra baixo'
      ],
      reply: '💛 Poxa, sinto muito que você não esteja se sentindo bem agora. Lembre-se de que dias nublados passam e você é muito mais forte do que imagina! Respire fundo, dê um passo de cada vez e conte comigo para conversar ou distrair a mente.'
    },
	
    {
      id: 'quem_sou_eu',
      keywords: [
        'sabe quem eu sou', 'sabe quem sou eu', 'quem eu sou', 'quem sou eu',
        'sabe meu nome', 'me conhece', 'voce me conhece'
      ],
      reply: '😄 Ainda não sei o seu nome porque os meus sensores de privacidade respeitam 100% a LGPD! Mas adoraria conhecer você melhor — e se quiser conversar direto com o <strong>Rodrigo</strong> e a nossa equipe, é só clicar em <strong>"WhatsApp ↗"</strong>!'
    },
    {
      id: 'quem_e_voce',
      keywords: [
        'me fale mais sobre voce', 'fale sobre voce', 'sobre voce', 'quem e voce',
        'seu nome', 'voce e humano', 'voce e gente', 'robo', 'como voce funciona'
      ],
      reply: '🤖 Eu sou o <strong>SoftBless Copilot</strong>! Fui desenvolvido para ser o assistente virtual da <strong>SoftBless Tecnologia</strong>.<br><br>Opero 24 horas por dia dentro de um datacenter climatizado no Brasil, ajudando empresas e pessoas a encontrarem as melhores soluções em <strong>Sistemas, ERP SAP/TOTVS, Inteligência Artificial e Outsourcing</strong> — sempre com bom humor e energia positiva!'
    },
    {
      id: 'comida',
      keywords: ['fome', 'almoco', 'almocar', 'almocei', 'jantar', 'jantei', 'comendo', 'comi', 'lanche', 'pizza'],
      reply: '🍽️ Nada melhor do que recarregar as energias com uma boa refeição! Aproveite bem o seu jantar e volte com tudo!'
    },
    {
      id: 'clima',
      keywords: ['chuva', 'chovendo', 'sol', 'calor', 'frio', 'tempo'],
      reply: '☀️ Faça chuva ou faça sol, o importante é manter o ânimo lá em cima! Aqui no datacenter a temperatura está sempre fresquinha e operando a todo vapor.'
    },
	
    {
      id: 'nome_do_bot',
      keywords: [
        'como voce se chama', 'qual seu nome', 'qual o seu nome',
        'voce tem um nome', 'voce tem nome', 'como se chama',
        'seu nome', 'tem nome', 'posso te chamar de'
      ],
      reply: '🤖 Oficialmente eu me chamo <strong>SoftBless Copilot</strong>, mas você pode me chamar de <strong>Amigo</strong>! 😊<br><br>Estou aqui 24 horas por dia pronto para ajudar você com tecnologia, ideias ou uma boa conversa!'
    },

    {
      id: 'como_foi_criado',
      keywords: [
        'como voce foi criado', 'quem te criou', 'como foi feito',
        'como voce funciona', 'qual sua tecnologia', 'como foi desenvolvido',
        'arquitetura', 'fui criado'
      ],
      reply: '⚡ Fui criado por <strong>mentes brilhantes</strong> da engenharia de software e opero em um <strong>sistema de alta tecnologia</strong>!<br><br>Minha arquitetura combina processamento de linguagem natural, redes neurais, algoritmos de busca semântica e infraestrutura em nuvem de alta disponibilidade para responder você em milissegundos.'
    },
    {
      id: 'de_onde_vem',
      keywords: [
        'de onde voce vem', 'onde voce nasceu', 'qual sua origem',
        'de onde voce e', 'onde voce mora', 'onde vive'
      ],
      reply: '🚀 Eu venho do universo dos dados e da inovação! Nasci da engenharia da <strong>SoftBless</strong> — fundada no polo tecnológico de <strong>São José dos Campos/SP</strong> — e hoje vivo dentro de um <strong>datacenter de alta performance no Brasil</strong>, conectado ao mundo inteiro!'
    },
	
	
    {
      id: 'fds',
      keywords: ['sexta', 'sextou', 'fim de semana', 'sabado', 'domingo', 'feriado'],
      reply: '🚀 Que maravilha! Aproveite muito para descansar, curtir quem você ama e renovar as energias!'
    },
    {
      id: 'saudacao',
      keywords: ['ola', 'oi', 'bom dia', 'boa tarde', 'boa noite', 'e ai', 'opa', 'hello'],
      reply: 'Olá! Que alegria ter você aqui na <strong>SoftBless Tecnologia</strong>! 😊 Como posso deixar seu dia mais produtivo hoje?'
    },
    {
      id: 'bot_tudo_bem',
      keywords: [
        'tudo bem', 'voce esta bem', 'esta bem', 'como vai',
        'como voce esta', 'beleza', 'joia'
      ],
      reply: '❄️ Estou muito bem, obrigado por perguntar! Aqui no meu datacenter no Brasil a temperatura está perfeitamente climatizada a <strong>19°C</strong>, com todos os servidores operando a 100% de performance.<br><br>E com você, tudo ótimo por aí? Como posso te ajudar hoje?'
    },
    {
      id: 'usuario_tudo_bem',
      keywords: [
        'aqui esta tudo bem', 'aqui esta tudo certo', 'aqui tudo bem', 'aqui tudo certo',
        'aqui comigo esta tudo bem', 'aqui comigo esta tudo certo', 'comigo esta tudo bem',
        'comigo esta tudo certo', 'comigo tudo bem', 'comigo tudo certo',
        'tudo certo por aqui', 'tudo bem por aqui', 'por aqui tudo certo',
        'por aqui tudo bem', 'estou bem', 'estou otimo', 'estou otima', 'tudo otimo'
      ],
      reply: '😊 Que bom que está tudo bem com você! Fico muito feliz em saber disso. Em que posso ajudar você e sua empresa hoje?'
    },
    {
      id: 'tchau',
      keywords: ['tchau', 'ate logo', 'ate mais', 'fui', 'encerrar', 'bom descanso'],
      reply: '👋 Até breve! Desejo um dia iluminado, produtivo e cheio de boas notícias. Quando quiser voltar, é só chamar!'
    },
    {
      id: 'localizacao_ia',
      keywords: ['cidade', 'onde voce esta', 'onde fica', 'localizacao', 'datacenter', 'pais', 'endereco'],
      reply: 'Eu sou uma <strong>Inteligência Artificial</strong> e estou rodando neste momento dentro de um <strong>datacenter seguro no Brasil</strong>! 🇧🇷<br><br>Já a sede física da <strong>SoftBless</strong> fica no polo tecnológico de <strong>São José dos Campos - SP</strong>.'
    },
    {
      id: 'lista_servicos',
      keywords: ['servicos', 'servico', 'o que voces fazem', 'solucoes', 'fazem', 'portfolio', 'menu', 'opcoes'],
      reply: `Com certeza! Confira os principais serviços da <strong>SoftBless</strong> (clique em qualquer item para saber mais):
        <div class="ai-card-list">
          <h4>🚀 Portfólio SoftBless Tecnologia</h4>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Sistemas')"><strong>1 -</strong> Análise e Desenvolvimento de Sistemas</div>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre SAP e TOTVS')"><strong>2 -</strong> Implantação e Customização SAP / TOTVS</div>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Inteligencia Artificial')"><strong>3 -</strong> Inteligência Artificial &amp; Modelos LLM</div>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Websites')"><strong>4 -</strong> Criação de Websites e Portais</div>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Outsourcing')"><strong>5 -</strong> Outsourcing / Alocação de Profissionais</div>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Gestao 24x7')"><strong>6 -</strong> Gestão Completa de TI (24x7)</div>
        </div>`
    },
    {
      id: 'sistemas',
      keywords: ['sistema', 'sistemas', 'software', 'aplicativo', 'aplicativos', 'app', 'desenvolvimento', '1'],
      reply: '💻 <strong>Análise e Desenvolvimento de Sistemas:</strong><br>Transformamos sua ideia em realidade! Desenvolvemos softwares corporativos e aplicativos sob medida, rápidos e seguros para impulsionar seu negócio.'
    },
    {
      id: 'erp',
      keywords: ['sap', 'totvs', 'erp', 'protheus', 'abap', 'advpl', 'hana', 'modulo', '2'],
      reply: '⚙️ <strong>Implantação e Customização SAP / TOTVS:</strong><br>Otimizamos sua operação com implantação, migração e customização avançada de módulos SAP e TOTVS sem interromper seu dia a dia.'
    },
    {
      id: 'ia',
      keywords: ['ia', 'inteligencia artificial', 'llm', 'modelo', 'hugging face', 'transformers', 'colab', '3'],
      reply: '🧠 <strong>Inteligência Artificial &amp; LLMs:</strong><br>Criamos e treinamos modelos inteligentes com <strong>Hugging Face, Transformers e Google Colab</strong> para automatizar processos e gerar insights.'
    },
    {
      id: 'java_dotnet',
      keywords: ['java', 'spring', 'microsservicos', 'dotnet', '.net', 'c#', 'entity framework'],
      reply: '⚡ <strong>Engenharia Java &amp; .NET:</strong><br>Trabalhamos com <strong>Java (Spring Boot, Microsserviços)</strong> e <strong>.NET / C# (Entity Framework Core, Clean Architecture)</strong>.'
    },
    {
      id: 'websites',
      keywords: ['site', 'sites', 'website', 'websites', 'landing page', 'portal', '4'],
      reply: '🌐 <strong>Websites &amp; Portais:</strong><br>Nossa equipe criativa desenvolve sites modernos, responsivos e pensados para destacar sua marca.'
    },
    {
      id: 'outsourcing',
      keywords: ['outsourcing', 'alocacao', 'profissionais', 'desenvolvedores', 'squad', 'in loco', '5'],
      reply: '👥 <strong>Outsourcing de TI:</strong><br>Disponibilizamos especialistas certificados atuando <em>in loco</em> ou remotamente.'
    },
    {
      id: 'gestao_ti',
      keywords: ['gestao', '24x7', '24/7', 'suporte', 'infraestrutura', 'departamento', 'turno', '6'],
      reply: '🛡️ <strong>Gestão de TI 24x7:</strong><br>Administramos todo o departamento de TI com equipe operando em turnos ininterruptos (24x7).'
    },
    {
      id: 'empresa_sobre',
      keywords: ['sobre', 'empresa', 'historia', 'fundacao', 'quem e o rodrigo', 'quem e rodrigo', 'rodrigo de arruda', 'ceo', '2005', 'fundador'],
      reply: '🏢 <strong>Sobre a SoftBless &amp; Rodrigo de Arruda:</strong><br>Fundada em <strong>2005</strong> em São José dos Campos/SP por <strong>Rodrigo de Arruda</strong> (CEO, Arquiteto e Engenheiro de Software), a SoftBless nasceu para unir tecnologia de ponta, segurança de dados e proximidade real com cada cliente.'
    },
    {
      id: 'rodrigo_pessoal',
      keywords: ['rodrigo e gente boa', 'gente boa', 'rodrigo e legal', 'como e o rodrigo', 'rodrigo e bom', 'confiavel'],
      reply: '😄 Pode apostar que sim! Além de ser um Arquiteto e Engenheiro de Software super apaixonado por tecnologia desde 2005, o <strong>Rodrigo</strong> é parceiro, acessível e adora trocar ideias para ajudar empresas a crescerem.<br><br>Inclusive, se quiser bater um papo direto com ele, é só clicar em <strong>"WhatsApp ↗"</strong> aqui no topo!'
    },
    {
      id: 'contato',
      keywords: ['contato', 'orcamento', 'preco', 'valor', 'whatsapp', 'telefone', 'email', 'contratar'],
      reply: '📞 <strong>Fale com a SoftBless:</strong><br>• <strong>WhatsApp:</strong> (12) 98273-7205<br>• <strong>E-mail:</strong> rodrigo@softbless.com.br<br><br>Clique em <strong>"WhatsApp ↗"</strong> no topo do chat!'
    }
  ]
};
