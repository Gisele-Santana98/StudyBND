// ============================================
// STUDY BANK - BANCO DO NORDESTE
// ============================================

const $ = id => document.getElementById(id);

const STORAGE_KEY = "studyBankBNB";

const dias = [
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
  "Domingo"
];

const assuntosIniciais = [
  // LÍNGUA PORTUGUESA
  ["Língua Portuguesa", "Compreensão e interpretação de textos",
   "Identificar tema, tese, informações explícitas e implícitas, inferências e intenção do autor.", 15],
  ["Língua Portuguesa", "Tipos e gêneros textuais",
   "Estudar narração, descrição, exposição, argumentação, injunção e características dos gêneros.", 15],
  ["Língua Portuguesa", "Ortografia oficial",
   "Revisar grafia, acentuação, emprego de letras e hífen.", 15],
  ["Língua Portuguesa", "Coesão e coerência textual",
   "Estudar conectivos, referenciação, substituição, elipse e progressão das ideias.", 15],
  ["Língua Portuguesa", "Tempos e modos verbais",
   "Revisar tempos, modos, vozes verbais e correlação entre tempos.", 15],
  ["Língua Portuguesa", "Classes de palavras",
   "Estudar substantivos, adjetivos, verbos, advérbios, pronomes, preposições e conjunções.", 15],
  ["Língua Portuguesa", "Coordenação e subordinação",
   "Identificar orações coordenadas e subordinadas e suas relações sintáticas.", 15],
  ["Língua Portuguesa", "Pontuação",
   "Estudar vírgula, ponto e vírgula, dois-pontos, travessão e efeitos de sentido.", 15],
  ["Língua Portuguesa", "Concordância verbal e nominal",
   "Aplicar regras gerais e casos especiais de concordância.", 15],
  ["Língua Portuguesa", "Regência verbal e nominal",
   "Estudar termos regentes, preposições e mudanças de sentido.", 15],
  ["Língua Portuguesa", "Crase",
   "Estudar casos obrigatórios, proibidos e facultativos.", 15],
  ["Língua Portuguesa", "Colocação pronominal",
   "Revisar próclise, mesóclise, ênclise e palavras atrativas.", 15],
  ["Língua Portuguesa", "Reescrita e significação",
   "Estudar sinonímia, antonímia, paráfrase, ambiguidade e equivalência textual.", 15],

  // MATEMÁTICA E RACIOCÍNIO LÓGICO
  ["Matemática e Raciocínio Lógico", "Números reais e operações",
   "Revisar conjuntos numéricos, operações, divisibilidade, MDC e MMC.", 10],
  ["Matemática e Raciocínio Lógico", "Razões, proporções e médias",
   "Resolver problemas envolvendo razões, proporções, divisão proporcional e médias.", 10],
  ["Matemática e Raciocínio Lógico", "Regra de três e porcentagem",
   "Resolver regra de três simples e composta, aumentos, descontos e variações percentuais.", 10],
  ["Matemática e Raciocínio Lógico", "Equações do primeiro grau",
   "Resolver equações lineares e interpretar situações-problema.", 10],
  ["Matemática e Raciocínio Lógico", "Equações do segundo grau",
   "Estudar raízes, discriminante, vértice, gráficos e aplicações.", 10],
  ["Matemática e Raciocínio Lógico", "Funções exponenciais e logarítmicas",
   "Estudar propriedades de potências, logaritmos, gráficos e equações.", 10],
  ["Matemática e Raciocínio Lógico", "Sistemas lineares",
   "Resolver sistemas por substituição, adição e interpretação de problemas.", 10],
  ["Matemática e Raciocínio Lógico", "Análise combinatória",
   "Estudar princípio fundamental da contagem, permutação, arranjo e combinação.", 10],
  ["Matemática e Raciocínio Lógico", "Probabilidade",
   "Calcular probabilidades, eventos, união, interseção e independência.", 10],
  ["Matemática e Raciocínio Lógico", "Juros simples e compostos",
   "Estudar capital, taxa, prazo, juros e montante.", 10],
  ["Matemática e Raciocínio Lógico", "Taxas de juros",
   "Converter taxas proporcionais e equivalentes e compreender taxas efetivas.", 10],
  ["Matemática e Raciocínio Lógico", "Amortização e custo financeiro",
   "Estudar sistemas de amortização, prestações e saldo devedor.", 10],

  // CONHECIMENTOS BANCÁRIOS
  ["Conhecimentos Bancários", "Sistema Financeiro Nacional",
   "Conhecer a estrutura, os órgãos normativos, supervisores e operadores do SFN.", 15],
  ["Conhecimentos Bancários", "CMN e Banco Central",
   "Estudar competências do Conselho Monetário Nacional e atribuições do Banco Central.", 15],
  ["Conhecimentos Bancários", "Instituições Financeiras Oficiais Federais",
   "Identificar instituições oficiais, finalidades e áreas de atuação.", 15],
  ["Conhecimentos Bancários", "Cadastro de pessoas físicas e jurídicas",
   "Estudar identificação, documentação, atualização cadastral e controles.", 15],
  ["Conhecimentos Bancários", "Fundamentos do crédito",
   "Estudar finalidade, análise, capacidade de pagamento e garantias.", 15],
  ["Conhecimentos Bancários", "Riscos bancários",
   "Conhecer riscos de crédito, mercado, liquidez, operacional e legal.", 15],
  ["Conhecimentos Bancários", "Operações de crédito",
   "Diferenciar modalidades, prazos, encargos e garantias.", 15],
  ["Conhecimentos Bancários", "Crédito pessoal e CDC",
   "Estudar características, público, finalidade, custos e riscos.", 15],
  ["Conhecimentos Bancários", "Desconto de títulos",
   "Compreender antecipação de recebíveis, deságio, tarifas e riscos.", 15],
  ["Conhecimentos Bancários", "Conta garantida e capital de giro",
   "Estudar finalidade, funcionamento, encargos e análise de crédito empresarial.", 15],
  ["Conhecimentos Bancários", "Cartão de crédito",
   "Revisar modalidades, fatura, crédito rotativo, parcelamento e fraudes.", 15],
  ["Conhecimentos Bancários", "Microcrédito urbano",
   "Estudar metodologia, público, orientação e inclusão financeira.", 15],
  ["Conhecimentos Bancários", "Crédito rural",
   "Conhecer finalidades, beneficiários, custeio, investimento e comercialização.", 15],
  ["Conhecimentos Bancários", "PRONAF",
   "Estudar objetivos, público beneficiário e linhas do programa.", 15],
  ["Conhecimentos Bancários", "Crédito industrial e agroindustrial",
   "Identificar necessidades de financiamento e características das operações.", 15],
  ["Conhecimentos Bancários", "FNE - Fundo Constitucional de Financiamento do Nordeste",
   "Estudar finalidade, origem dos recursos, área de atuação e programas.", 15],
  ["Conhecimentos Bancários", "BNDES, FINAME e FAT",
   "Conhecer instrumentos de financiamento e fontes de recursos.", 15],
  ["Conhecimentos Bancários", "Microfinanças",
   "Estudar inclusão financeira, microcrédito e pequenos empreendedores.", 15],
  ["Conhecimentos Bancários", "Conta corrente e CCF",
   "Revisar abertura, movimentação, encerramento, cheques e CCF.", 15],
  ["Conhecimentos Bancários", "Depósitos à vista e a prazo, CDB e RDB",
   "Diferenciar depósitos, remuneração, liquidez e características de CDB e RDB.", 15],
  ["Conhecimentos Bancários", "Fundos, poupança e capitalização",
   "Conhecer características, riscos, liquidez e diferenças entre produtos.", 15],
  ["Conhecimentos Bancários", "Previdência privada e seguros",
   "Estudar modalidades, coberturas, riscos e características dos produtos.", 15],
  ["Conhecimentos Bancários", "Convênios e cobrança bancária",
   "Revisar arrecadação, cobrança, boletos e liquidação.", 15],
  ["Conhecimentos Bancários", "Sistema de Pagamentos Brasileiro",
   "Conhecer participantes, infraestruturas e liquidação de recursos.", 15],
  ["Conhecimentos Bancários", "Noções de Direito aplicadas ao crédito",
   "Revisar conceitos jurídicos relacionados à concessão e formalização de crédito.", 15],
  ["Conhecimentos Bancários", "Contratos bancários",
   "Estudar elementos, obrigações, cláusulas e formalização.", 15],
  ["Conhecimentos Bancários", "Garantias fidejussórias e reais",
   "Diferenciar fiança, aval, hipoteca, penhor e alienação fiduciária.", 15],
  ["Conhecimentos Bancários", "Títulos de crédito",
   "Estudar requisitos, circulação, endosso, aval e cobrança.", 15],
  ["Conhecimentos Bancários", "Legislação e atuação do Banco do Nordeste",
   "Conhecer papel institucional, missão, área de atuação e legislação indicada no edital.", 15],
  ["Conhecimentos Bancários", "Ética, moral, valores e virtudes",
   "Diferenciar ética e moral e aplicar princípios a situações profissionais.", 15],
  ["Conhecimentos Bancários", "Código de Conduta Ética e Integridade do BNB",
   "Estudar deveres, vedações, conflitos de interesse e orientações institucionais.", 15],
  ["Conhecimentos Bancários", "Responsabilidade socioambiental e PRSAC",
   "Estudar responsabilidade socioambiental e gestão de riscos relacionados.", 15],
  ["Conhecimentos Bancários", "Estratégia ASG do BNB",
   "Compreender fatores ambientais, sociais e de governança.", 15],
  ["Conhecimentos Bancários", "Bancos na era digital",
   "Estudar transformação digital, canais, automação e segurança.", 15],
  ["Conhecimentos Bancários", "Fintechs, big techs e shadow banking",
   "Diferenciar modelos de negócio, serviços e riscos.", 15],
  ["Conhecimentos Bancários", "Moeda, blockchain e criptoativos",
   "Estudar funções da moeda, blockchain, ativos virtuais e riscos.", 15],
  ["Conhecimentos Bancários", "Marketplace e correspondentes bancários",
   "Conhecer modelos, funções e serviços prestados.", 15],
  ["Conhecimentos Bancários", "Arranjos de pagamento e PIX",
   "Estudar participantes, funcionamento, modalidades e segurança.", 15],
  ["Conhecimentos Bancários", "LGPD e proteção de dados",
   "Revisar princípios, bases legais, direitos dos titulares e agentes de tratamento.", 15],
  ["Conhecimentos Bancários", "Anticorrupção e segurança cibernética",
   "Estudar prevenção à corrupção, integridade, ameaças digitais e controles.", 15]
];

function criarAssuntosPadrao() {
  return assuntosIniciais.map((a, i) => ({
    id: i + 1,
    disciplina: a[0],
    nome: a[1],
    descricao: a[2],
    meta: a[3]
  }));
}

function criarPerfil() {
  return {
    conclusoes: {},
    questoes: [],
    simulados: [],
    erros: [],
    revisoes: []
  };
}

function hojeISO() {
  return new Date().toISOString().slice(0, 10);
}

function formatarDataBR(iso) {
  if (!iso) return new Date().toLocaleDateString("pt-BR");
  const [y, m, d] = String(iso).split("-");
  if (!y || !m || !d) return String(iso);
  return `${d}/${m}/${y}`;
}

function escapar(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

function notificar(mensagem) {
  const el = $("toast");
  if (!el) return;
  el.textContent = mensagem;
  el.classList.add("show");
  clearTimeout(notificar._timer);
  notificar._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

function calcTaxa(acertos, total) {
  const t = Number(total) || 0;
  const a = Number(acertos) || 0;
  if (t <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((a / t) * 100)));
}

function sanitizarAssuntos(lista) {
  if (!Array.isArray(lista) || !lista.length) return criarAssuntosPadrao();
  const limpos = [];
  lista.forEach((item, idx) => {
    const disciplina = String(item?.disciplina ?? "").trim();
    const nome = String(item?.nome ?? "").trim();
    if (!disciplina || !nome) return;
    const metaNum = Number(item?.meta);
    limpos.push({
      id: Number.isFinite(Number(item?.id)) && Number(item.id) > 0 ? Number(item.id) : idx + 1,
      disciplina,
      nome,
      descricao: String(item?.descricao ?? "Estudar a teoria e resolver questões.").trim(),
      meta: Number.isFinite(metaNum) && metaNum >= 1 ? Math.round(metaNum) : 15
    });
  });
  return limpos.length ? limpos : criarAssuntosPadrao();
}

function sanitizarPerfil(raw) {
  const base = criarPerfil();
  if (!raw || typeof raw !== "object") return base;

  const conclusoes = {};
  if (raw.conclusoes && typeof raw.conclusoes === "object") {
    for (const [k, v] of Object.entries(raw.conclusoes)) {
      if (!v || typeof v !== "object") continue;
      const total = Math.max(0, Math.round(Number(v.total) || 0));
      const acertos = Math.max(0, Math.min(total, Math.round(Number(v.acertos) || 0)));
      conclusoes[String(k)] = {
        total,
        acertos,
        data: /^\d{4}-\d{2}-\d{2}$/.test(String(v.data || "")) ? v.data : hojeISO()
      };
    }
  }

  const questoes = Array.isArray(raw.questoes)
    ? raw.questoes.map(q => {
        const total = Math.max(1, Math.round(Number(q?.total) || 0));
        const acertos = Math.max(0, Math.min(total, Math.round(Number(q?.acertos) || 0)));
        return {
          disciplina: String(q?.disciplina || "Conhecimentos Bancários"),
          assunto: String(q?.assunto || "Registro geral"),
          total,
          acertos,
          dataISO: /^\d{4}-\d{2}-\d{2}$/.test(String(q?.dataISO || "")) ? q.dataISO : hojeISO(),
          data: String(q?.data || formatarDataBR(hojeISO()))
        };
      })
    : [];

  const simulados = Array.isArray(raw.simulados)
    ? raw.simulados.map(s => {
        const total = Math.max(1, Math.round(Number(s?.total) || 0));
        const acertos = Math.max(0, Math.min(total, Math.round(Number(s?.acertos) || 0)));
        return {
          nome: String(s?.nome || "Simulado").trim() || "Simulado",
          total,
          acertos,
          dataISO: /^\d{4}-\d{2}-\d{2}$/.test(String(s?.dataISO || "")) ? s.dataISO : hojeISO(),
          data: String(s?.data || formatarDataBR(hojeISO()))
        };
      })
    : [];

  const erros = Array.isArray(raw.erros)
    ? raw.erros.map((e, i) => ({
        id: e?.id || `err-${Date.now()}-${i}`,
        disciplina: String(e?.disciplina || "Conhecimentos Bancários"),
        assunto: String(e?.assunto || "").trim(),
        motivo: String(e?.motivo || "Não sabia o conteúdo"),
        anotacao: String(e?.anotacao || ""),
        data: String(e?.data || formatarDataBR(hojeISO())),
        revisado: Boolean(e?.revisado)
      })).filter(e => e.assunto)
    : [];

  const revisoes = Array.isArray(raw.revisoes)
    ? raw.revisoes.filter(r => r && r.assunto && r.data).map((r, i) => ({
        id: r.id || `rev-${Date.now()}-${i}`,
        assuntoId: Number(r.assuntoId) || 0,
        assunto: String(r.assunto),
        disciplina: String(r.disciplina || ""),
        descricao: String(r.descricao || ""),
        tipo: String(r.tipo || "24 horas"),
        questoes: Math.max(1, Math.round(Number(r.questoes) || 5)),
        data: String(r.data).slice(0, 10),
        concluida: Boolean(r.concluida),
        dataConclusao: r.dataConclusao ? String(r.dataConclusao).slice(0, 10) : undefined
      }))
    : [];

  return { conclusoes, questoes, simulados, erros, revisoes };
}

function carregarEstadoInicial() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!raw || typeof raw !== "object") {
      return {
        nomes: ["Meu perfil", "Segundo perfil"],
        perfilAtivo: 0,
        metaPadrao: 15,
        perfis: [criarPerfil(), criarPerfil()],
        assuntos: criarAssuntosPadrao()
      };
    }
    const nomes = Array.isArray(raw.nomes) && raw.nomes.length === 2
      ? [String(raw.nomes[0] || "Perfil 1").trim() || "Perfil 1", String(raw.nomes[1] || "Perfil 2").trim() || "Perfil 2"]
      : ["Meu perfil", "Segundo perfil"];
    const perfilAtivo = raw.perfilAtivo === 1 ? 1 : 0;
    const metaPadrao = Math.max(1, Math.round(Number(raw.metaPadrao) || 15));
    const perfis = Array.isArray(raw.perfis) && raw.perfis.length === 2
      ? [sanitizarPerfil(raw.perfis[0]), sanitizarPerfil(raw.perfis[1])]
      : [criarPerfil(), criarPerfil()];
    const assuntos = sanitizarAssuntos(raw.assuntos);

    return { nomes, perfilAtivo, metaPadrao, perfis, assuntos };
  } catch {
    return {
      nomes: ["Meu perfil", "Segundo perfil"],
      perfilAtivo: 0,
      metaPadrao: 15,
      perfis: [criarPerfil(), criarPerfil()],
      assuntos: criarAssuntosPadrao()
    };
  }
}

let dados = carregarEstadoInicial();

function perfil(idx = dados.perfilAtivo) {
  return dados.perfis[idx];
}

function salvar() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
}

// ============================================
// REVISÕES ESPAÇADAS (SEM DUPLICAR PENDENTES)
// ============================================

function adicionarRevisoes(assunto) {
  const p = perfil();
  const hoje = new Date();
  const intervalos = [
    { dias: 1, tipo: "24 horas", questoes: 5 },
    { dias: 7, tipo: "7 dias", questoes: 10 },
    { dias: 30, tipo: "30 dias", questoes: 15 }
  ];

  intervalos.forEach(intervalo => {
    const data = new Date(hoje);
    data.setDate(data.getDate() + intervalo.dias);
    const dataISO = data.toISOString().slice(0, 10);

    const jaExiste = p.revisoes.some(
      r => !r.concluida && r.assuntoId === assunto.id && r.tipo === intervalo.tipo
    );
    if (jaExiste) return;

    p.revisoes.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      assuntoId: assunto.id,
      assunto: assunto.nome,
      disciplina: assunto.disciplina,
      descricao: assunto.descricao,
      tipo: intervalo.tipo,
      questoes: intervalo.questoes,
      data: dataISO,
      concluida: false
    });
  });
}

// ============================================
// NAVEGAÇÃO
// ============================================

const paginas = {
  dashboard: ["Visão geral", "Acompanhe sua preparação para Analista Bancário 1."],
  plano: ["Plano de estudos", "Conteúdo programático e metas mínimas."],
  cronograma: ["Cronograma", "Organização semanal de segunda-feira a sábado."],
  questoes: ["Questões", "Acompanhe seus exercícios por disciplina."],
  simulados: ["Simulados", "Avalie seu desempenho em provas completas."],
  erros: ["Caderno de erros", "Revise os pontos em que teve dificuldade."],
  config: ["Configurações", "Gerencie seus perfis, metas e backups."]
};

document.querySelectorAll(".nav").forEach(botao => {
  botao.addEventListener("click", () => {
    const pagina = botao.dataset.page;
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".nav").forEach(b => b.classList.remove("active"));

    $(pagina).classList.add("active");
    botao.classList.add("active");

    $("pageTitle").textContent = paginas[pagina][0];
    $("pageDescription").textContent = paginas[pagina][1];

    renderizarTudo();
    setMenuAberto(false);
  });
});

function setMenuAberto(aberto) {
  const sidebar = $("sidebar");
  const backdrop = $("navBackdrop");
  const toggle = $("menuToggle");
  if (!sidebar || !backdrop || !toggle) return;

  const isMobile = window.matchMedia("(max-width: 650px)").matches;
  const estado = isMobile ? Boolean(aberto) : false;

  sidebar.classList.toggle("open", estado);
  backdrop.classList.toggle("show", estado);
  backdrop.hidden = !estado;
  toggle.setAttribute("aria-expanded", String(estado));
}

$("menuToggle")?.addEventListener("click", () => {
  const aberto = $("sidebar")?.classList.contains("open");
  setMenuAberto(!aberto);
});

$("navBackdrop")?.addEventListener("click", () => setMenuAberto(false));

document.addEventListener("keydown", e => {
  if (e.key === "Escape") setMenuAberto(false);
});

window.addEventListener("resize", () => {
  if (!window.matchMedia("(max-width: 650px)").matches) {
    setMenuAberto(false);
  }
});

// ============================================
// PERFIS E TEMA
// ============================================

function atualizarPerfis() {
  $("profileSelect").innerHTML = dados.nomes
    .map((nome, i) => `<option value="${i}">${escapar(nome)}</option>`)
    .join("");
  $("profileSelect").value = String(dados.perfilAtivo);

  $("profileName1").value = dados.nomes[0];
  $("profileName2").value = dados.nomes[1];
  $("defaultGoal").value = dados.metaPadrao;

  const isPerfil2 = dados.perfilAtivo === 1;
  const cor = isPerfil2 ? ["#5eead4", "#0d9488"] : ["#a78bfa", "#8b5cf6"];

  document.documentElement.style.setProperty("--accent", cor[0]);
  document.documentElement.style.setProperty("--accent-dark", cor[1]);
  $("profileBadge").textContent = isPerfil2
    ? "Tema verde-água ativo • Dados isolados"
    : "Tema roxo ativo • Dados isolados";
}

$("profileSelect").addEventListener("change", e => {
  dados.perfilAtivo = Number(e.target.value) === 1 ? 1 : 0;
  salvar();
  atualizarPerfis();
  renderizarTudo();
  notificar(`Perfil alterado para ${dados.nomes[dados.perfilAtivo]}.`);
});

// ============================================
// FILTROS E LISTAS
// ============================================

function preencherDisciplinas() {
  const disciplinas = [...new Set(dados.assuntos.map(a => a.disciplina))];
  const opts = disciplinas.map(d => `<option value="${escapar(d)}">${escapar(d)}</option>`).join("");

  const filtroAtual = $("subjectFilter").value;
  $("subjectFilter").innerHTML = `<option value="">Todas as disciplinas</option>` + opts;
  if (disciplinas.includes(filtroAtual)) $("subjectFilter").value = filtroAtual;

  const errFiltroAtual = $("errorFilterSubject").value;
  $("errorFilterSubject").innerHTML = `<option value="">Todas as disciplinas</option>` + opts;
  if (disciplinas.includes(errFiltroAtual)) $("errorFilterSubject").value = errFiltroAtual;

  ["questionSubject", "errorSubject"].forEach(id => {
    const atual = $(id).value;
    $(id).innerHTML = opts;
    if (disciplinas.includes(atual)) $(id).value = atual;
  });
}

$("subjectFilter").addEventListener("change", renderizarPlano);
$("weekSelect").addEventListener("change", () => {
  renderizarCronograma();
  renderizarDashboard();
});
$("errorFilterSubject").addEventListener("change", renderizarErros);
$("errorFilterStatus").addEventListener("change", renderizarErros);

// ============================================
// PLANO DE ESTUDOS
// ============================================

function renderizarPlano() {
  const filtro = $("subjectFilter").value;
  const disciplinas = [...new Set(dados.assuntos.map(a => a.disciplina))]
    .filter(d => !filtro || filtro === d);

  $("planContent").innerHTML = disciplinas.map(d => `
    <div class="subject-group">
      <h3>${escapar(d)}</h3>
      ${dados.assuntos.filter(a => a.disciplina === d).map(a => `
        <div class="task">
          <strong>${escapar(a.nome)}</strong>
          <p>${escapar(a.descricao)}</p>
          <div class="task-meta">Meta mínima diária: ${a.meta} questões</div>
        </div>
      `).join("")}
    </div>
  `).join("");
}

// ============================================
// CRONOGRAMA BALANCEADO (SEG A SÁB)
// ============================================

const ROTINA_BNB_FASES = {
  1: {
    titulo: "Fase 1 • Semanas 1–4: Base (Português, Matemática e Fundamentos BNB)",
    dias: [
      { b1: ["Língua Portuguesa", "Teoria (interpretação, gramática)"], b2: ["Matemática", "Teoria e base"] },
      { b1: ["Matemática", "Questões da base"], b2: ["Língua Portuguesa", "Questões"] },
      { b1: ["Raciocínio Lógico", "Estruturas e lógica"], b2: ["Língua Portuguesa", "Texto e reescrita"] },
      { b1: ["Matemática", "Revisão e questões"], b2: ["Conhecimentos Bancários", "Introdução ao SFN e BNB"] },
      { b1: ["Língua Portuguesa", "Questões cronometradas"], b2: ["Conhecimentos Bancários", "Ética e segurança"] },
      { b1: ["Simulado BNB", "Prova anterior / simulado (3h)"], b2: ["Correção", "Caderno de erros"] },
      { b1: ["Revisão", "Caderno de erros"], b2: ["Planejamento", "Atualidades do setor e meta da semana"] }
    ]
  },
  2: {
    titulo: "Fase 2 • Semanas 5–8: Conhecimentos Bancários, FNE e Matemática Financeira",
    dias: [
      { b1: ["Conhecimentos Bancários", "Teoria (crédito, garantias, produtos)"], b2: ["Língua Portuguesa", "Questões"] },
      { b1: ["Matemática Financeira", "Juros, taxas e amortização"], b2: ["Conhecimentos Bancários", "Questões"] },
      { b1: ["Conhecimentos Bancários", "FNE, PRONAF e crédito rural"], b2: ["Raciocínio Lógico", "Questões"] },
      { b1: ["Conhecimentos Bancários", "Teoria (PIX, LGPD, governança)"], b2: ["Atualidades", "Mercado financeiro e Nordeste"] },
      { b1: ["Língua Portuguesa", "Questões cronometradas"], b2: ["Matemática", "Questões"] },
      { b1: ["Simulado BNB", "Simulado focado no edital (3h)"], b2: ["Correção", "Caderno de erros"] },
      { b1: ["Revisão", "Caderno de erros"], b2: ["Planejamento", "Atualidades e ajustes"] }
    ]
  },
  3: {
    titulo: "Fase 3 • Semanas 9–12: Foco BNB, Revisão Ativa e Simulados",
    dias: [
      { b1: ["Conhecimentos Bancários", "Legislação e atuação do BNB"], b2: ["Língua Portuguesa", "Questões"] },
      { b1: ["Conhecimentos Bancários", "FNE, microcrédito e operações"], b2: ["Matemática e Raciocínio", "Questões"] },
      { b1: ["Conhecimentos Bancários", "Código de Conduta e PRSAC"], b2: ["Conhecimentos Bancários", "Questões"] },
      { b1: ["Conhecimentos Bancários", "Segurança cibernética e PLD"], b2: ["Atualidades", "Economia regional"] },
      { b1: ["Revisão", "Ponto mais fraco do painel"], b2: ["Questões", "Disciplina com menor %"] },
      { b1: ["Simulado BNB", "Simulado completo (3h)"], b2: ["Correção", "Caderno de erros detalhado"] },
      { b1: ["Revisão", "Caderno de erros"], b2: ["Planejamento", "Reta final e descanso"] }
    ]
  }
};

function obterFaseSemana(semana) {
  if (semana <= 4) return 1;
  if (semana <= 8) return 2;
  return 3;
}

function normalizarDisciplinaBloco(materia) {
  const m = String(materia || "").toLowerCase();
  if (m.includes("portugu")) return "Língua Portuguesa";
  if (m.includes("matem") || m.includes("racioc")) return "Matemática e Raciocínio Lógico";
  if (m.includes("banc") || m.includes("simulado") || m.includes("revis")) return "Conhecimentos Bancários";
  return null;
}

function assuntoParaBloco(semana, indiceDia, slot, materia, usadosNoDia) {
  const disciplinaAlvo = normalizarDisciplinaBloco(materia);
  if (!disciplinaAlvo) return null;

  const pool = dados.assuntos.filter(a => a.disciplina === disciplinaAlvo);
  const lista = pool.length ? pool : dados.assuntos;
  if (!lista.length) return null;

  const baseIdx = ((semana - 1) * 7 + indiceDia * 2 + slot) % lista.length;
  let escolhido = lista[baseIdx];

  if (usadosNoDia.has(escolhido.id) && lista.length > 1) {
    const alternativa = lista.find(a => !usadosNoDia.has(a.id));
    if (alternativa) escolhido = alternativa;
  }

  usadosNoDia.add(escolhido.id);
  return escolhido;
}

function obterCronograma(semana) {
  const faseNum = obterFaseSemana(semana);
  const fase = ROTINA_BNB_FASES[faseNum];

  return fase.dias.map((bloco, indiceDia) => {
    const usadosNoDia = new Set();
    const assuntoBloco1 = assuntoParaBloco(semana, indiceDia, 0, bloco.b1[0], usadosNoDia);
    const assuntoBloco2 = assuntoParaBloco(semana, indiceDia, 1, bloco.b2[0], usadosNoDia);

    return {
      dia: dias[indiceDia],
      indiceDia,
      faseNum,
      faseTitulo: fase.titulo,
      bloco1: { horario: "19h00–20h15", materia: bloco.b1[0], foco: bloco.b1[1], assunto: assuntoBloco1 },
      bloco2: { horario: "20h30–21h45", materia: bloco.b2[0], foco: bloco.b2[1], assunto: assuntoBloco2 },
      assunto: assuntoBloco1
    };
  });
}

function chaveConclusao(semana, dia, assunto) {
  return `${semana}-${dia}-${assunto.id}`;
}

function salvarConclusao(chave, assuntoId) {
  const assunto = dados.assuntos.find(a => a.id === assuntoId);
  if (!assunto) return;

  const totalEl = $(`total-${chave}`);
  const acertosEl = $(`acertos-${chave}`);
  const total = Number(totalEl?.value);
  const acertos = Number(acertosEl?.value);

  if (!Number.isFinite(total) || total < assunto.meta) {
    alert(`Meta não atingida. A atividade só é concluída com pelo menos ${assunto.meta} questões.`);
    return;
  }

  if (!Number.isFinite(acertos) || acertos < 0 || acertos > total) {
    alert("Confira a quantidade de acertos.");
    return;
  }

  const p = perfil();
  const dataISO = hojeISO();
  const jaConcluido = Boolean(p.conclusoes[chave]);

  p.conclusoes[chave] = { total, acertos, data: dataISO };
  adicionarRevisoes(assunto);

  if (!jaConcluido) {
    p.questoes.push({
      disciplina: assunto.disciplina,
      assunto: assunto.nome,
      total,
      acertos,
      dataISO,
      data: formatarDataBR(dataISO)
    });
  }

  salvar();
  renderizarTudo();
  notificar(jaConcluido ? "Registro atualizado!" : "Atividade concluída e revisões agendadas!");
}

function renderizarCronograma() {
  const semana = Number($("weekSelect").value) || 1;
  const faseNum = obterFaseSemana(semana);
  const cronograma = obterCronograma(semana);
  const p = perfil();

  $("phaseBadge").textContent = `Fase ${faseNum} • Semana ${semana}`;
  $("phaseSubtitle").textContent = cronograma[0].faseTitulo;

  const renderCardAssunto = (item, slot, blocoObj) => {
    const a = blocoObj.assunto;
    if (!a) {
      return `
        <div class="task">
          <strong>${item.indiceDia === 5 ? "Simulado & Correção" : "Revisão & Caderno de Erros"}</strong>
          <p>${item.indiceDia === 5 ? "Registre o resultado na aba Simulados." : "Revise as pendências na Central de revisões e no Caderno de erros."}</p>
        </div>
      `;
    }

    const chave = `${chaveConclusao(semana, item.indiceDia, a)}-b${slot}`;
    const registro = p.conclusoes[chave] || (slot === 1 ? p.conclusoes[chaveConclusao(semana, item.indiceDia, a)] : null);

    return `
      <div class="task">
        <strong>Bloco ${slot} • ${escapar(a.nome)}</strong>
        <p>${escapar(a.disciplina)} • Meta mínima: ${a.meta} questões</p>
        <div class="form-grid">
          <label>Questões realizadas
            <input type="number" min="0" id="total-${chave}" value="${registro ? registro.total : 0}">
          </label>
          <label>Acertos
            <input type="number" min="0" id="acertos-${chave}" value="${registro ? registro.acertos : 0}">
          </label>
        </div>
        <span class="status ${registro ? "done" : ""}">${registro ? "Concluído" : "Pendente"}</span>
        <div class="task-actions">
          <button class="btn-primary" type="button" data-action="save-task" data-chave="${chave}" data-assunto-id="${a.id}">
            ${registro ? "Atualizar registro" : "Concluir atividade"}
          </button>
        </div>
      </div>
    `;
  };

  $("weeklySchedule").innerHTML = cronograma.map(item => `
    <div class="day-title">${escapar(item.dia)}</div>
    <div class="routine-grid">
      <div class="routine-block">
        <span class="routine-block-time">Bloco 1 • ${item.bloco1.horario}</span>
        <strong>${escapar(item.bloco1.materia)}</strong>
        <p>${escapar(item.bloco1.foco)}</p>
        ${renderCardAssunto(item, 1, item.bloco1)}
      </div>
      <div class="routine-block">
        <span class="routine-block-time">Bloco 2 • ${item.bloco2.horario}</span>
        <strong>${escapar(item.bloco2.materia)}</strong>
        <p>${escapar(item.bloco2.foco)}</p>
        ${renderCardAssunto(item, 2, item.bloco2)}
      </div>
    </div>
  `).join("");
}


$("weeklySchedule").addEventListener("click", e => {
  const btn = e.target.closest('[data-action="save-task"]');
  if (!btn) return;
  salvarConclusao(btn.dataset.chave, Number(btn.dataset.assuntoId));
});

// ============================================
// DASHBOARD + GRÁFICO SVG + COMPARATIVO
// ============================================

function resumirPerfil(idx) {
  const p = perfil(idx);
  const totalConcluido = Object.keys(p.conclusoes).length;
  const totalQuestoes = p.questoes.reduce((s, q) => s + q.total, 0);
  const totalAcertos = p.questoes.reduce((s, q) => s + q.acertos, 0);
  const taxa = calcTaxa(totalAcertos, totalQuestoes);
  const progresso = dados.assuntos.length ? Math.round((totalConcluido / dados.assuntos.length) * 100) : 0;
  return { totalConcluido, totalQuestoes, taxa, progresso };
}

function renderizarGraficoEvolucao(p) {
  const pontos = [
    ...p.questoes.map((q, i) => ({
      label: `Q${i + 1}`,
      taxa: calcTaxa(q.acertos, q.total)
    })),
    ...p.simulados.map(s => ({
      label: s.nome.slice(0, 8),
      taxa: calcTaxa(s.acertos, s.total)
    }))
  ].slice(-8);

  if (pontos.length < 2) {
    $("evolutionChart").innerHTML =
      '<div class="empty">Registre ao menos 2 sessões de questões ou simulados para ver a curva de evolução.</div>';
    return;
  }

  const w = 520;
  const h = 190;
  const padL = 36;
  const padR = 16;
  const padT = 16;
  const padB = 30;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const coords = pontos.map((pt, i) => {
    const x = padL + (i / (pontos.length - 1)) * innerW;
    const y = padT + innerH - (pt.taxa / 100) * innerH;
    return { x, y, ...pt };
  });

  const polyline = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const circles = coords
    .map(c => `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4" fill="var(--accent)" />`)
    .join("");
  const labels = coords
    .map(c => `<text x="${c.x.toFixed(1)}" y="${h - 8}" fill="#9aa8c2" font-size="10" text-anchor="middle">${escapar(c.label)}</text>`)
    .join("");

  $("evolutionChart").innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Gráfico de evolução de aproveitamento">
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#293852" />
      <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#293852" />
      <text x="6" y="${padT + 6}" fill="#9aa8c2" font-size="10">100%</text>
      <text x="10" y="${padT + innerH / 2 + 4}" fill="#9aa8c2" font-size="10">50%</text>
      <text x="14" y="${h - padB}" fill="#9aa8c2" font-size="10">0%</text>
      <polyline fill="none" stroke="var(--accent)" stroke-width="2.5" points="${polyline}" />
      ${circles}
      ${labels}
    </svg>
  `;
}

function renderizarComparativoPerfis() {
  const cores = ["#a78bfa", "#5eead4"];
  $("profilesComparison").innerHTML = [0, 1].map(idx => {
    const r = resumirPerfil(idx);
    const ativo = dados.perfilAtivo === idx;
    return `
      <div class="profile-compare-card">
        <div class="profile-compare-header">
          <strong><span class="dot" style="background:${cores[idx]}"></span>${escapar(dados.nomes[idx])}</strong>
          <span class="tag">${ativo ? "Ativo" : "Isolado"}</span>
        </div>
        <p>${r.totalQuestoes} questões • ${r.taxa}% acertos • ${r.progresso}% do plano</p>
        <div class="performance-bar"><div style="width:${r.progresso}%;background:${cores[idx]}"></div></div>
      </div>
    `;
  }).join("");
}

function renderizarDashboard() {
  const p = perfil();
  const totalConcluido = Object.keys(p.conclusoes).length;
  const totalQuestoes = p.questoes.reduce((s, q) => s + q.total, 0);
  const totalAcertos = p.questoes.reduce((s, q) => s + q.acertos, 0);
  const percentual = calcTaxa(totalAcertos, totalQuestoes);

  const agora = new Date();
  const seteDiasAtras = new Date(agora);
  seteDiasAtras.setDate(agora.getDate() - 7);
  const limiteSemanaISO = seteDiasAtras.toISOString().slice(0, 10);
  const mesAtual = hojeISO().slice(0, 7);

  const questoesSemana = p.questoes
    .filter(q => (q.dataISO || hojeISO()) >= limiteSemanaISO)
    .reduce((s, q) => s + q.total, 0);

  const questoesMes = p.questoes
    .filter(q => (q.dataISO || hojeISO()).startsWith(mesAtual))
    .reduce((s, q) => s + q.total, 0);

  $("completedCount").textContent = String(totalConcluido);
  $("questionsCount").textContent = String(totalQuestoes);
  $("questionsPeriod").textContent = `Semana: ${questoesSemana} • Mês: ${questoesMes}`;
  $("accuracy").textContent = `${percentual}%`;
  $("topicsCount").textContent = String(dados.assuntos.length);

  const progresso = dados.assuntos.length
    ? Math.round((totalConcluido / dados.assuntos.length) * 100)
    : 0;
  $("completedBar").style.width = `${progresso}%`;
  $("completedPercent").textContent = `${progresso}% do plano`;

    const semanaAtual = Number($("weekSelect").value) || 1;
  $("currentWeekTag").textContent = `Semana ${semanaAtual}`;
  const cronograma = obterCronograma(semanaAtual);
  const diaAtual = cronograma[0];
  const assuntoHoje = diaAtual?.assunto;

  if (assuntoHoje) {
    const chave = chaveConclusao(semanaAtual, 0, assuntoHoje);
    const concluido = Boolean(p.conclusoes[chave]);
    $("dashboardTasks").innerHTML = `
      <div class="task">
        <strong>${escapar(assuntoHoje.nome)}</strong>
        <p>${escapar(assuntoHoje.disciplina)}</p>
        <span class="status ${concluido ? "done" : ""}">${concluido ? "Concluído" : "Pendente"}</span>
      </div>
    `;
  } else {
    $("dashboardTasks").innerHTML = `
      <div class="task">
        <strong>${escapar(diaAtual?.dia || "Hoje")}</strong>
        <p>${diaAtual?.bloco1?.materia || "Revisão"} • ${diaAtual?.bloco2?.materia || "Caderno de erros"}</p>
      </div>
    `;
  }


  const disciplinas = [...new Set(dados.assuntos.map(a => a.disciplina))];
  $("disciplinePerformance").innerHTML = disciplinas.map(d => {
    const regs = p.questoes.filter(q => q.disciplina === d);
    const total = regs.reduce((s, q) => s + q.total, 0);
    const acertos = regs.reduce((s, q) => s + q.acertos, 0);
    const taxa = calcTaxa(acertos, total);
    return `
      <div class="performance">
        <strong>${escapar(d)}</strong>
        <span>${total ? `${taxa}% de acertos (${acertos}/${total})` : "Sem registros"}</span>
        <div class="performance-bar"><div style="width:${taxa}%"></div></div>
      </div>
    `;
  }).join("");

  renderizarGraficoEvolucao(p);
  renderizarComparativoPerfis();
}

// ============================================
// QUESTÕES
// ============================================

$("saveQuestions").addEventListener("click", () => {
  const total = Number($("questionTotal").value);
  const acertos = Number($("questionCorrect").value);

  if (!Number.isFinite(total) || total < 1 || !Number.isFinite(acertos) || acertos < 0 || acertos > total) {
    alert("Confira os valores informados.");
    return;
  }

  const dataISO = hojeISO();
  perfil().questoes.push({
    disciplina: $("questionSubject").value,
    assunto: "Registro geral",
    total,
    acertos,
    dataISO,
    data: formatarDataBR(dataISO)
  });

  salvar();
  renderizarTudo();
  notificar("Registro de questões salvo!");
});

function renderizarQuestoes() {
  const registros = perfil().questoes;
  if (!registros.length) {
    $("questionHistory").innerHTML = '<div class="empty">Nenhuma questão registrada.</div>';
    return;
  }

  $("questionHistory").innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Data</th>
          <th>Disciplina</th>
          <th>Questões</th>
          <th>Acertos</th>
          <th>Aproveitamento</th>
        </tr>
      </thead>
      <tbody>
        ${registros.slice().reverse().map(q => `
          <tr>
            <td>${escapar(q.data)}</td>
            <td>${escapar(q.disciplina)}</td>
            <td>${q.total}</td>
            <td>${q.acertos}</td>
            <td>${calcTaxa(q.acertos, q.total)}%</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

// ============================================
// SIMULADOS
// ============================================

$("saveSimulation").addEventListener("click", () => {
  const total = Number($("simTotal").value);
  const acertos = Number($("simCorrect").value);

  if (!Number.isFinite(total) || total < 1 || !Number.isFinite(acertos) || acertos < 0 || acertos > total) {
    alert("Confira os valores.");
    return;
  }

  const dataISO = hojeISO();
  perfil().simulados.push({
    nome: $("simName").value.trim() || "Simulado",
    total,
    acertos,
    dataISO,
    data: formatarDataBR(dataISO)
  });

  $("simName").value = "";
  salvar();
  renderizarTudo();
  notificar("Simulado registrado!");
});

function renderizarSimulados() {
  const registros = perfil().simulados;
  $("simulationHistory").innerHTML = registros.length
    ? registros.slice().reverse().map(s => `
      <div class="task">
        <strong>${escapar(s.nome)}</strong>
        <p>${escapar(s.data)}</p>
        <p>${s.acertos} acertos de ${s.total} questões — ${calcTaxa(s.acertos, s.total)}%</p>
      </div>
    `).join("")
    : '<div class="empty">Nenhum simulado registrado.</div>';
}

// ============================================
// CADERNO DE ERROS
// ============================================

$("saveError").addEventListener("click", () => {
  const assunto = $("errorTopic").value.trim();
  if (!assunto) {
    alert("Informe o assunto da questão.");
    return;
  }

  perfil().erros.push({
    id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    disciplina: $("errorSubject").value,
    assunto,
    motivo: $("errorReason").value,
    anotacao: $("errorNote").value.trim(),
    data: formatarDataBR(hojeISO()),
    revisado: false
  });

  $("errorTopic").value = "";
  $("errorNote").value = "";

  salvar();
  renderizarTudo();
  notificar("Erro adicionado ao caderno!");
});

$("errorHistory").addEventListener("click", e => {
  const btn = e.target.closest("button[data-err-action]");
  if (!btn) return;
  const id = btn.dataset.errId;
  const p = perfil();

  if (btn.dataset.errAction === "toggle") {
    const item = p.erros.find(x => x.id === id);
    if (item) item.revisado = !item.revisado;
    salvar();
    renderizarErros();
  } else if (btn.dataset.errAction === "delete") {
    p.erros = p.erros.filter(x => x.id !== id);
    salvar();
    renderizarErros();
    notificar("Erro removido.");
  }
});

function renderizarErros() {
  const discFiltro = $("errorFilterSubject").value;
  const statusFiltro = $("errorFilterStatus").value;
  const registros = perfil().erros.filter(e => {
    if (discFiltro && e.disciplina !== discFiltro) return false;
    if (statusFiltro === "pending" && e.revisado) return false;
    if (statusFiltro === "revised" && !e.revisado) return false;
    return true;
  });

  $("errorHistory").innerHTML = registros.length
    ? registros.slice().reverse().map(e => `
      <div class="task">
        <strong>${escapar(e.assunto)}</strong>
        <p>${escapar(e.disciplina)} — ${escapar(e.motivo)}</p>
        <p>${escapar(e.anotacao)}</p>
        <small>${escapar(e.data)}</small>
        <div class="task-actions">
          <span class="status ${e.revisado ? "done" : ""}">${e.revisado ? "Revisado" : "Pendente"}</span>
          <button class="btn-outline btn-sm" type="button" data-err-action="toggle" data-err-id="${escapar(e.id)}">
            ${e.revisado ? "Marcar pendente" : "Marcar revisado"}
          </button>
          <button class="btn-danger btn-sm" type="button" data-err-action="delete" data-err-id="${escapar(e.id)}">
            Excluir
          </button>
        </div>
      </div>
    `).join("")
    : '<div class="empty">Nenhum erro encontrado para o filtro selecionado.</div>';
}

// ============================================
// CONFIGURAÇÕES & BACKUP
// ============================================

$("saveSettings").addEventListener("click", () => {
  dados.nomes = [
    $("profileName1").value.trim() || "Perfil 1",
    $("profileName2").value.trim() || "Perfil 2"
  ];
  dados.metaPadrao = Math.max(1, Math.round(Number($("defaultGoal").value) || 15));

  salvar();
  atualizarPerfis();
  renderizarDashboard();
  notificar("Configurações salvas!");
});

$("clearProfile").addEventListener("click", () => {
  if (!confirm(`Deseja apagar todos os dados de "${dados.nomes[dados.perfilAtivo]}"?`)) return;
  dados.perfis[dados.perfilAtivo] = criarPerfil();
  salvar();
  renderizarTudo();
  notificar("Dados do perfil ativo apagados.");
});

$("exportBtn").addEventListener("click", () => {
  const arquivo = new Blob(
    [JSON.stringify(dados, null, 2)],
    { type: "application/json" }
  );
  baixarArquivo(arquivo, `backup-study-bank-bnb-${hojeISO()}.json`);
  notificar("Backup JSON exportado.");
});

function baixarArquivo(arquivo, nome) {
  const url = URL.createObjectURL(arquivo);
  const link = document.createElement("a");
  link.href = url;
  link.download = nome;
  link.click();
  URL.revokeObjectURL(url);
}

$("importBtn").addEventListener("click", () => $("fileInput").click());

function lerCSV(texto) {
  const linhas = texto.replace(/^\uFEFF/, "").split(/\r?\n/);
  const resultado = [];

  for (const linha of linhas) {
    if (!linha.trim()) continue;
    const colunas = [];
    let valor = "";
    let aspas = false;

    for (let i = 0; i < linha.length; i++) {
      const c = linha[i];
      if (c === '"' && linha[i + 1] === '"' && aspas) {
        valor += '"';
        i++;
      } else if (c === '"') {
        aspas = !aspas;
      } else if (c === "," && !aspas) {
        colunas.push(valor.trim());
        valor = "";
      } else {
        valor += c;
      }
    }
    colunas.push(valor.trim());
    resultado.push(colunas);
  }
  return resultado;
}

$("fileInput").addEventListener("change", async e => {
  const arquivo = e.target.files[0];
  if (!arquivo) return;

  try {
    const texto = await arquivo.text();

    if (arquivo.name.toLowerCase().endsWith(".json")) {
      const backup = JSON.parse(texto);
      if (!Array.isArray(backup?.perfis) || backup.perfis.length !== 2 || !Array.isArray(backup?.nomes) || backup.nomes.length !== 2) {
        throw new Error("Arquivo de backup inválido.");
      }

      dados = {
        nomes: [String(backup.nomes[0] || "Perfil 1"), String(backup.nomes[1] || "Perfil 2")],
        perfilAtivo: backup.perfilAtivo === 1 ? 1 : 0,
        metaPadrao: Math.max(1, Math.round(Number(backup.metaPadrao) || 15)),
        perfis: [sanitizarPerfil(backup.perfis[0]), sanitizarPerfil(backup.perfis[1])],
        assuntos: sanitizarAssuntos(backup.assuntos)
      };

      salvar();
      inicializar();
      notificar("Backup importado com sucesso!");
    } else if (arquivo.name.toLowerCase().endsWith(".csv")) {
      const linhas = lerCSV(texto);
      if (linhas.length < 2) throw new Error("CSV sem dados.");

      const cabecalho = linhas.shift().map(x => x.toLowerCase().trim());
      const pos = nome => cabecalho.indexOf(nome);
      if (pos("disciplina") === -1 || pos("assunto") === -1) {
        throw new Error("Cabeçalho deve conter 'disciplina' e 'assunto'.");
      }

      let processados = 0;
      linhas.forEach(colunas => {
        const disciplina = colunas[pos("disciplina")]?.trim();
        const nome = colunas[pos("assunto")]?.trim();
        if (!disciplina || !nome) return;

        const descricao = pos("o_que_estudar") >= 0 && colunas[pos("o_que_estudar")]
          ? colunas[pos("o_que_estudar")].trim()
          : "Estudar a teoria e resolver questões.";

        const metaRaw = pos("meta_questoes") >= 0 ? Number(colunas[pos("meta_questoes")]) : dados.metaPadrao;
        const meta = Number.isFinite(metaRaw) && metaRaw >= 1 ? Math.round(metaRaw) : dados.metaPadrao;

        const existente = dados.assuntos.find(a => a.nome.toLowerCase() === nome.toLowerCase());
        if (existente) {
          existente.disciplina = disciplina;
          existente.descricao = descricao;
          existente.meta = meta;
        } else {
          dados.assuntos.push({
            id: Math.max(0, ...dados.assuntos.map(a => a.id)) + 1,
            disciplina,
            nome,
            descricao,
            meta
          });
        }
        processados++;
      });

      salvar();
      preencherDisciplinas();
      renderizarTudo();
      notificar(`${processados} assuntos processados.`);
    } else {
      throw new Error("Formato não suportado. Use .json ou .csv.");
    }
  } catch (erro) {
    alert("Não foi possível importar: " + erro.message);
  }

  e.target.value = "";
});

$("downloadTemplate").addEventListener("click", () => {
  const conteudo =
    "disciplina,assunto,o_que_estudar,meta_questoes\n" +
    'Conhecimentos Bancários,FNE,"Finalidade e funcionamento do FNE",15';
  const arquivo = new Blob([conteudo], { type: "text/csv;charset=utf-8" });
  baixarArquivo(arquivo, "modelo-conteudo-bnb.csv");
});

// ============================================
// REVISÕES ESPAÇADAS (RENDER)
// ============================================

function renderizarRevisoes() {
  const hoje = hojeISO();
  const revisoes = perfil().revisoes || [];
  const doDia = revisoes
    .filter(r => !r.concluida && r.data <= hoje)
    .sort((a, b) => a.data.localeCompare(b.data));

  $("reviewCount").textContent = `${doDia.length} revisões pendentes`;

  if (!doDia.length) {
    $("reviewSchedule").innerHTML =
      '<div class="empty">Nenhuma revisão pendente para hoje. Continue seu cronograma!</div>';
    return;
  }

  $("reviewSchedule").innerHTML = doDia.map(r => {
    const atrasada = r.data < hoje;
    return `
      <div class="task">
        <strong>${escapar(r.assunto)}</strong>
        <p>${escapar(r.disciplina)}</p>
        <p>${escapar(r.descricao)}</p>
        <div class="task-meta">Revisão de ${escapar(r.tipo)} | Meta: ${r.questoes} questões</div>
        <span class="status ${atrasada ? "" : "done"}">${atrasada ? "Revisão atrasada" : "Revisar hoje"}</span>
        <div class="task-actions">
          <button class="btn-primary" type="button" data-rev-id="${escapar(r.id)}">Concluir revisão</button>
        </div>
      </div>
    `;
  }).join("");
}

$("reviewSchedule").addEventListener("click", e => {
  const btn = e.target.closest("button[data-rev-id]");
  if (!btn) return;
  const revisao = perfil().revisoes.find(r => String(r.id) === btn.dataset.revId);
  if (!revisao) return;
  revisao.concluida = true;
  revisao.dataConclusao = hojeISO();
  salvar();
  renderizarTudo();
  notificar("Revisão concluída!");
});

// ============================================
// ATUALIZAÇÃO GERAL
// ============================================

function renderizarTudo() {
  atualizarPerfis();
  preencherDisciplinas();
  renderizarDashboard();
  renderizarPlano();
  renderizarCronograma();
  renderizarQuestoes();
  renderizarSimulados();
  renderizarErros();
  renderizarRevisoes();
}

function inicializar() {
  renderizarTudo();
  salvar();
}

inicializar();
