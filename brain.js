// Base de Conhecimento da SoftBless AI
const SOFTBLESS_BRAIN = {
  // Funções dinâmicas (hora, data, etc.)
  dynamicHandlers: [
    {
      keywords: ['hora', 'horas', 'horario', 'relogio'],
      action: () => {
        const agora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        return `Agora são exatamente <strong>${agora}</strong> (horário de Brasília). Estou online 24x7 para ajudar você!`;
      }
    },
    {
      keywords: ['dia', 'data', 'hoje', 'mes', 'ano', 'semana'],
      action: () => {
        const hoje = new Date().toLocaleDateString('pt-BR', {
          weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        });
        return `Hoje é <strong>${hoje}</strong>. Um excelente dia para tirar seu projeto de TI do papel!`;
      }
    }
  ],

  // Intenções com pontuação por palavras-chave
  intents: [
    {
      id: 'saudacao',
      keywords: ['ola', 'oi', 'bom dia', 'boa tarde', 'boa noite', 'e ai', 'opa', 'hello'],
      reply: 'Olá! Seja muito bem-vindo à <strong>SoftBless Tecnologia</strong>. Como posso acelerar a operação da sua empresa hoje?'
    },
    {
      id: 'tudo_bem',
      keywords: ['tudo bem', 'como vai', 'como voce esta', 'beleza', 'joia', 'td bem'],
      reply: 'Tudo ótimo por aqui! Meus servidores estão operando a 100% de performance. E com você, tudo bem? Em que posso ajudar?'
    },
    {
      id: 'localizacao_ia',
      keywords: ['cidade', 'onde voce esta', 'onde fica', 'localizacao', 'datacenter', 'pais', 'endereco'],
      reply: 'Eu sou uma <strong>Inteligência Artificial</strong> e estou rodando neste momento dentro de um <strong>datacenter seguro no Brasil</strong>! 🇧🇷<br><br>Já a sede física da <strong>SoftBless</strong> fica no polo tecnológico de <strong>São José dos Campos - SP</strong>.'
    },
    {
      id: 'lista_servicos',
      keywords: ['servicos', 'servico', 'o que voces fazem', 'solucoes', 'fazem', 'portifolio', 'portfolio', 'menu', 'opcoes'],
      reply: `Aqui estão os principais serviços da <strong>SoftBless</strong> (clique em um item para ver detalhes):
        <div class="ai-card-list">
          <h4>🚀 Portfólio SoftBless Tecnologia</h4>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Desenvolvimento de Sistemas')"><strong>1 -</strong> Análise e Desenvolvimento de Sistemas</div>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Customização SAP e TOTVS')"><strong>2 -</strong> Implantação e Customização SAP / TOTVS</div>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Inteligência Artificial')"><strong>3 -</strong> Inteligência Artificial &amp; Modelos LLM</div>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Websites')"><strong>4 -</strong> Criação de Websites e Portais</div>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Outsourcing')"><strong>5 -</strong> Outsourcing / Alocação de Profissionais</div>
          <div class="ai-card-item" onclick="quickAsk('Detalhes sobre Gestão de TI 24x7')"><strong>6 -</strong> Gestão Completa de TI (24x7)</div>
        </div>`
    },
    {
      id: 'sistemas',
      keywords: ['sistema', 'sistemas', 'software', 'aplicativo', 'aplicativos', 'app', 'desenvolvimento', 'programacao', '1'],
      reply: '💻 <strong>Análise e Desenvolvimento de Sistemas (SoftBless):</strong><br>Analisamos, arquitetamos e desenvolvemos softwares corporativos e aplicativos sob medida para qualquer segmento de negócio, utilizando as tecnologias mais modernas, seguras e escaláveis do mercado.'
    },
    {
      id: 'erp',
      keywords: ['sap', 'totvs', 'erp', 'protheus', 'abap', 'advpl', 'hana', 'modulo', 'modulos', 'migracao', '2'],
      reply: '⚙️ <strong>Implantação e Customização SAP / TOTVS:</strong><br>Atuamos na implantação, migração de versões, integrações e customização de módulos SAP e TOTVS, garantindo aderência total às regras fiscais e operacionais da sua empresa.'
    },
    {
      id: 'ia',
      keywords: ['ia', 'inteligencia artificial', 'llm', 'modelo', 'hugging face', 'transformers', 'colab', 'treinamento', 'bot', '3'],
      reply: '🧠 <strong>Inteligência Artificial &amp; LLMs:</strong><br>Criamos e treinamos Modelos de Linguagem (LLMs) e modelos preditivos de dados utilizando ecossistemas como <strong>Hugging Face, Transformers e Google Colab</strong> para automatizar atendimento e análises.'
    },
    {
      id: 'websites',
      keywords: ['site', 'sites', 'website', 'websites', 'landing page', 'portal', 'web', '4'],
      reply: '🌐 <strong>Websites &amp; Portais Corporativos:</strong><br>Nossa equipe criativa desenvolve sites modernos, ultra-rápidos, responsivos e pensados para gerar autoridade e conversão para a sua marca.'
    },
    {
      id: 'outsourcing',
      keywords: ['outsourcing', 'alocacao', 'profissionais', 'desenvolvedores', 'squad', 'terceirizacao', 'in loco', '5'],
      reply: '👥 <strong>Outsourcing de Profissionais de TI:</strong><br>Disponibilizamos analistas, arquitetos e desenvolvedores altamente qualificados para atuar <em>in loco</em> ou remotamente, acelerando as entregas do seu time.'
    },
    {
      id: 'gestao_ti',
      keywords: ['gestao', '24x7', '24/7', 'suporte', 'infraestrutura', 'departamento', 'turno', 'turnos', '6'],
      reply: '🛡️ <strong>Gestão de TI para Empresas (24x7):</strong><br>Assumimos toda a gestão do seu departamento de TI com equipe técnica completa trabalhando em turnos ininterruptos (24 horas por dia, 7 dias por semana).'
    },
    {
      id: 'empresa_sobre',
      keywords: ['sobre', 'empresa', 'historia', 'fundacao', 'rodrigo', 'arruda', 'ceo', '2005', 'quem sao'],
      reply: '🏢 <strong>Sobre a SoftBless Tecnologia:</strong><br>Fundada em <strong>2005</strong> em São José dos Campos/SP pelo Arquiteto e Engenheiro de Software <strong>Rodrigo de Arruda</strong> (CEO), temos como missão oferecer facilidade, rapidez e segurança máxima no tratamento de dados.'
    },
    {
      id: 'contato_orcamento',
      keywords: ['contato', 'orcamento', 'preco', 'valor', 'whatsapp', 'telefone', 'email', 'falar', 'contratar'],
      reply: '📞 <strong>Fale com a SoftBless:</strong><br>• <strong>WhatsApp:</strong> (12) 98273-7205<br>• <strong>E-mail:</strong> rodrigo@softbless.com.br<br>• <strong>Local:</strong> São José dos Campos - SP<br><br>Ou clique no botão verde <strong>"WhatsApp ↗"</strong> aqui no topo do chat!'
    }
  ]
};

