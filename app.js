// ============================================
// STUDY BANK - BANCO DO NORDESTE
// ============================================

const $ = id => document.getElementById(id);

const STORAGE_KEY = "studyBankBNB";
const BACKUP_PREV_KEY = "studyBankBNB_prev";
const TOTAL_BLOCOS_PLANO = 12 * 5 * 2;
const META_MINUTOS_DIA = 120;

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
    topicosConcluidos: {},
    revisoesFeitas: {}
  };
}

function hojeISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function shiftISO(offsetDays) {
  const d = new Date();
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate() + offsetDays);
  return `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, "0")}-${String(target.getDate()).padStart(2, "0")}`;
}

function diasDesdeISO(iso) {
  if (!iso) return null;
  const [y, m, d] = String(iso).split("-").map(Number);
  if (!y || !m || !d) return null;
  const now = new Date();
  const todayUTC = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const itemUTC = Date.UTC(y, m - 1, d);
  return Math.max(0, Math.floor((todayUTC - itemUTC) / 86400000));
}

function formatarRelativo(iso) {
  const diff = diasDesdeISO(iso);
  if (diff === null) return "nunca";
  if (diff === 0) return "hoje";
  if (diff === 1) return "ontem";
  if (diff < 30) return `há ${diff}d`;
  return `há ${Math.floor(diff / 30)}m`;
}

function formatarMinutos(mins) {
  const m = Math.max(0, Math.round(Number(mins) || 0));
  const h = Math.floor(m / 60);
  const rest = m % 60;
  return `${h}h${String(rest).padStart(2, "0")}min`;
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
        minutos: Math.max(0, Math.round(Number(v.minutos) || 0)),
        data: /^\d{4}-\d{2}-\d{2}$/.test(String(v.data || "")) ? v.data : hojeISO()
      };
    }
  }

  const questoes = Array.isArray(raw.questoes)
    ? raw.questoes.map((q, i) => {
        const total = Math.max(0, Math.round(Number(q?.total) || 0));
        const acertos = Math.max(0, Math.min(total, Math.round(Number(q?.acertos) || 0)));
        return {
          id: q?.id ? String(q.id) : `q-${Date.now()}-${i}`,
          origemChave: q?.origemChave ? String(q.origemChave) : "",
          disciplina: String(q?.disciplina || "Conhecimentos Bancários"),
          assunto: String(q?.assunto || "Registro geral"),
          minutos: Math.max(0, Math.round(Number(q?.minutos) || 0)),
          total,
          acertos,
          tag: q?.tag === "revisar" ? "revisar" : "ok",
          dataISO: /^\d{4}-\d{2}-\d{2}$/.test(String(q?.dataISO || "")) ? q.dataISO : hojeISO(),
          data: String(q?.data || formatarDataBR(hojeISO()))
        };
      })
    : [];

  const simulados = Array.isArray(raw.simulados) ? raw.simulados : [];
  const topicosConcluidos = raw.topicosConcluidos && typeof raw.topicosConcluidos === "object"
    ? { ...raw.topicosConcluidos }
    : {};
  const revisoesFeitas = raw.revisoesFeitas && typeof raw.revisoesFeitas === "object"
    ? { ...raw.revisoesFeitas }
    : {};

  return { conclusoes, questoes, simulados, topicosConcluidos, revisoesFeitas };
}

function carregarEstadoInicial() {
  const padrao = {
    nomes: ["Meu perfil", "Segundo perfil"],
    perfilAtivo: 0,
    metaPadrao: 15,
    perfis: [criarPerfil(), criarPerfil()],
    assuntos: criarAssuntosPadrao(),
    atualizadoEm: ""
  };

  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!raw || typeof raw !== "object") return padrao;

    const nomes = Array.isArray(raw.nomes) && raw.nomes.length === 2
      ? [String(raw.nomes[0] || "Perfil 1").trim() || "Perfil 1", String(raw.nomes[1] || "Perfil 2").trim() || "Perfil 2"]
      : padrao.nomes;
    const perfilAtivo = raw.perfilAtivo === 1 ? 1 : 0;
    const metaPadrao = Math.max(1, Math.round(Number(raw.metaPadrao) || 15));
    const perfis = Array.isArray(raw.perfis) && raw.perfis.length === 2
      ? [sanitizarPerfil(raw.perfis[0]), sanitizarPerfil(raw.perfis[1])]
      : padrao.perfis;
    const assuntos = sanitizarAssuntos(raw.assuntos);
    const atualizadoEm = typeof raw.atualizadoEm === "string" ? raw.atualizadoEm : "";

    return { nomes, perfilAtivo, metaPadrao, perfis, assuntos, atualizadoEm };
  } catch {
    return padrao;
  }
}

let dados = carregarEstadoInicial();

function perfil(idx = dados.perfilAtivo) {
  return dados.perfis[idx];
}

function salvar() {
  dados.atualizadoEm = new Date().toISOString();
  const payload = JSON.stringify(dados);
  try {
    const atual = localStorage.getItem(STORAGE_KEY);
    if (atual && atual !== payload) {
      localStorage.setItem(BACKUP_PREV_KEY, atual);
    }
    localStorage.setItem(STORAGE_KEY, payload);
  } catch {
    notificar("Aviso: não foi possível gravar no armazenamento local.");
  }
}

// ============================================
// ESTATÍSTICAS DE TÓPICOS & REVISÕES
// ============================================

function obterStatsTopicos(p) {
  const map = new Map();

  p.questoes.forEach(q => {
    const key = `${q.disciplina}::${q.assunto}`;
    const cur = map.get(key) || {
      disciplina: q.disciplina,
      assunto: q.assunto,
      total: 0,
      acertos: 0,
      minutos: 0,
      ultimaData: "",
      revisar: false
    };
    cur.total += Number(q.total) || 0;
    cur.acertos += Number(q.acertos) || 0;
    cur.minutos += Number(q.minutos) || 0;
    if (q.tag === "revisar") cur.revisar = true;
    if (!cur.ultimaData || (q.dataISO || "") > cur.ultimaData) cur.ultimaData = q.dataISO || "";
    map.set(key, cur);
  });

  return dados.assuntos.map(a => {
    const key = `${a.disciplina}::${a.nome}`;
    const st = map.get(key) || {
      disciplina: a.disciplina,
      assunto: a.nome,
      total: 0,
      acertos: 0,
      minutos: 0,
      ultimaData: "",
      revisar: false
    };
    const taxa = calcTaxa(st.acertos, st.total);
    const concluido = Boolean(p.topicosConcluidos[a.id]);
    const revFeita = p.revisoesFeitas[a.id] || "";
    const idade = diasDesdeISO(st.ultimaData);

    let intervaloDias = 14;
    if (st.total === 0) intervaloDias = 999;
    else if (st.revisar || taxa < 70) intervaloDias = 1;
    else if (taxa < 85) intervaloDias = 7;

    const pendenteRevisao = st.total > 0 && (
      (st.revisar && revFeita !== hojeISO()) ||
      (idade !== null && idade >= intervaloDias && revFeita !== st.ultimaData)
    );

    const atrasada = pendenteRevisao && idade !== null && idade > intervaloDias;

    return {
      ...a,
      ...st,
      taxa,
      concluido,
      intervaloDias,
      pendenteRevisao,
      atrasada
    };
  });
}

// ============================================
// NAVEGAÇÃO
// ============================================

const paginas = {
  dashboard: ["Painel", "Visão geral da sua preparação para Analista Bancário 1."],
  cronograma: ["Cronograma", "Timer de estudo e rotina semanal de segunda a domingo."],
  revisoes: ["Revisões", "Fila automática por intervalo e desempenho."],
  edital: ["Edital", "Conteúdo programático com acertos, erros e tempo."],
  questoes: ["Histórico & Questões", "Registre sessões e acompanhe por dia."]
};

document.querySelectorAll(".nav").forEach(botao => {
  botao.addEventListener("click", () => {
    const pagina = botao.dataset.page;
    const secao = $(pagina);
    if (!secao || !paginas[pagina]) return;

    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.querySelectorAll(".nav").forEach(b => b.classList.remove("active"));

    secao.classList.add("active");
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
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenuAberto(false); });
window.addEventListener("resize", () => {
  if (!window.matchMedia("(max-width: 650px)").matches) setMenuAberto(false);
});

// ============================================
// PERFIS E SELECTS
// ============================================

function atualizarPerfis() {
  const select = $("profileSelect");
  if (select) {
    select.innerHTML = dados.nomes.map((nome, i) => `<option value="${i}">${escapar(nome)}</option>`).join("");
    select.value = String(dados.perfilAtivo);
  }

  const isPerfil2 = dados.perfilAtivo === 1;
  const cor = isPerfil2 ? ["#22c55e", "#16a34a"] : ["#3b82f6", "#2563eb"];
  document.documentElement.style.setProperty("--accent", cor[0]);
  document.documentElement.style.setProperty("--accent-dark", cor[1]);

  if ($("profileBadge")) {
    $("profileBadge").textContent = isPerfil2
      ? "Tema verde ativo • Dados isolados"
      : "Tema azul ativo • Dados isolados";
  }
}

$("profileSelect")?.addEventListener("change", e => {
  dados.perfilAtivo = Number(e.target.value) === 1 ? 1 : 0;
  salvar();
  renderizarTudo();
  notificar(`Perfil alterado para ${dados.nomes[dados.perfilAtivo]}.`);
});

function preencherSelects() {
  const disciplinas = [...new Set(dados.assuntos.map(a => a.disciplina))];
  const opts = disciplinas.map(d => `<option value="${escapar(d)}">${escapar(d)}</option>`).join("");

  ["questionSubject", "pomoSubject"].forEach(id => {
    const el = $(id);
    if (!el) return;
    const atual = el.value;
    el.innerHTML = opts;
    if (disciplinas.includes(atual)) el.value = atual;
  });

  ["revFilterSubject", "histFilterSubject"].forEach(id => {
    const el = $(id);
    if (!el) return;
    const atual = el.value;
    el.innerHTML = `<option value="">Todas as disciplinas</option>` + opts;
    if (disciplinas.includes(atual)) el.value = atual;
  });

  preencherTopicos();
}

function preencherTopicos() {
  const el = $("questionTopic");
  if (!el) return;
  const disc = $("questionSubject")?.value;
  const topicos = dados.assuntos.filter(a => a.disciplina === disc);
  const atual = el.value;
  el.innerHTML = `<option value="Registro geral">Geral da disciplina</option>` +
    topicos.map(t => `<option value="${escapar(t.nome)}">${escapar(t.nome)}</option>`).join("");
  if ([...el.options].some(o => o.value === atual)) el.value = atual;
}

$("questionSubject")?.addEventListener("change", preencherTopicos);
$("weekSelect")?.addEventListener("change", () => { renderizarCronograma(); renderizarDashboard(); });
$("revFilterSubject")?.addEventListener("change", renderizarRevisoes);
$("revFilterStatus")?.addEventListener("change", renderizarRevisoes);
$("histFilterSubject")?.addEventListener("change", renderizarQuestoes);
$("histFilterTag")?.addEventListener("change", renderizarQuestoes);

// ============================================
// POMODORO TIMER
// ============================================

let pomoInterval = null;
let pomoRestante = 25 * 60;
let pomoModo = "foco"; // foco | descanso
let pomoCyclesHoje = 0;

function formatarSegundos(seg) {
  const m = Math.floor(seg / 60);
  const s = seg % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function renderizarPomodoro() {
  if ($("pomoTimer")) $("pomoTimer").textContent = formatarSegundos(pomoRestante);
  if ($("pomoStatus")) {
    $("pomoStatus").textContent = pomoInterval
      ? (pomoModo === "foco" ? "Foco em andamento..." : "Intervalo de descanso...")
      : (pomoModo === "foco" ? "Pronto para iniciar" : "Descanso pronto");
  }
  if ($("pomoCycles")) $("pomoCycles").textContent = `Ciclos concluídos hoje: ${pomoCyclesHoje}`;
}

function concluirCicloPomodoro() {
  clearInterval(pomoInterval);
  pomoInterval = null;

  if (pomoModo === "foco") {
    const mins = Math.max(1, Number($("pomoMinutes")?.value) || 25);
    const disc = $("pomoSubject")?.value || "Conhecimentos Bancários";
    const dataISO = hojeISO();

    perfil().questoes.push({
      id: `pomo-${Date.now()}`,
      origemChave: "",
      disciplina: disc,
      assunto: "Sessão Pomodoro",
      minutos: mins,
      total: 0,
      acertos: 0,
      tag: "ok",
      dataISO,
      data: formatarDataBR(dataISO)
    });

    pomoCyclesHoje++;
    salvar();
    renderizarDashboard();
    renderizarEdital();
    renderizarQuestoes();
    notificar(`+${mins}min registrados em ${disc}!`);

    pomoModo = "descanso";
    pomoRestante = (Math.max(1, Number($("pomoBreak")?.value) || 5)) * 60;
  } else {
    pomoModo = "foco";
    pomoRestante = (Math.max(1, Number($("pomoMinutes")?.value) || 25)) * 60;
    notificar("Descanso encerrado. Pronto para o próximo bloco!");
  }
  renderizarPomodoro();
}

$("pomoStartBtn")?.addEventListener("click", () => {
  if (pomoInterval) {
    clearInterval(pomoInterval);
    pomoInterval = null;
    renderizarPomodoro();
    return;
  }
  pomoInterval = setInterval(() => {
    pomoRestante--;
    if (pomoRestante <= 0) {
      concluirCicloPomodoro();
    } else {
      renderizarPomodoro();
    }
  }, 1000);
  renderizarPomodoro();
});

$("pomoResetBtn")?.addEventListener("click", () => {
  clearInterval(pomoInterval);
  pomoInterval = null;
  pomoModo = "foco";
  pomoRestante = (Math.max(1, Number($("pomoMinutes")?.value) || 25)) * 60;
  renderizarPomodoro();
});

// ============================================
// CRONOGRAMA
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
      { b1: ["Simulado BNB", "Prova anterior / simulado"], b2: ["Correção", "Revisão dos erros"] },
      { b1: ["Revisão", "Pontos fracos da semana"], b2: ["Planejamento", "Atualidades e meta"] }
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
      { b1: ["Simulado BNB", "Simulado focado no edital"], b2: ["Correção", "Revisão dos erros"] },
      { b1: ["Revisão", "Pontos fracos da semana"], b2: ["Planejamento", "Atualidades e ajustes"] }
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
      { b1: ["Simulado BNB", "Simulado completo"], b2: ["Correção", "Revisão detalhada"] },
      { b1: ["Revisão", "Pontos fracos"], b2: ["Planejamento", "Reta final e descanso"] }
    ]
  }
};

function obterFaseSemana(s) { return s <= 4 ? 1 : s <= 8 ? 2 : 3; }

function normalizarDisciplinaBloco(materia) {
  const m = String(materia || "").toLowerCase();
  if (m.includes("portugu")) return "Língua Portuguesa";
  if (m.includes("matem") || m.includes("racioc")) return "Matemática e Raciocínio Lógico";
  if (m.includes("banc") || m.includes("simulado") || m.includes("revis")) return "Conhecimentos Bancários";
  return null;
}

function assuntoParaBloco(semana, indiceDia, slot, materia, usados) {
  const disc = normalizarDisciplinaBloco(materia);
  if (!disc) return null;
  const pool = dados.assuntos.filter(a => a.disciplina === disc);
  const lista = pool.length ? pool : dados.assuntos;
  const baseIdx = ((semana - 1) * 7 + indiceDia * 2 + slot) % lista.length;
  let escolhido = lista[baseIdx];
  if (usados.has(escolhido.id) && lista.length > 1) {
    const alt = lista.find(a => !usados.has(a.id));
    if (alt) escolhido = alt;
  }
  usados.add(escolhido.id);
  return escolhido;
}

function obterCronograma(semana) {
  const faseNum = obterFaseSemana(semana);
  const fase = ROTINA_BNB_FASES[faseNum];
  return fase.dias.map((bloco, indiceDia) => {
    const usados = new Set();
    const b1 = assuntoParaBloco(semana, indiceDia, 0, bloco.b1[0], usados);
    const b2 = assuntoParaBloco(semana, indiceDia, 1, bloco.b2[0], usados);
    return {
      dia: dias[indiceDia],
      indiceDia,
      faseNum,
      faseTitulo: fase.titulo,
      bloco1: { horario: "19h00–20h15", materia: bloco.b1[0], foco: bloco.b1[1], assunto: b1 },
      bloco2: { horario: "20h30–21h45", materia: bloco.b2[0], foco: bloco.b2[1], assunto: b2 },
      assunto: b1
    };
  });
}

function chaveConclusao(semana, dia, assunto) {
  return `${semana}-${dia}-${assunto.id}`;
}

function salvarConclusao(chave, assuntoId) {
  const assunto = dados.assuntos.find(a => a.id === assuntoId);
  if (!assunto) return;

  const total = Number($(`total-${chave}`)?.value);
  const acertos = Number($(`acertos-${chave}`)?.value);

  if (!Number.isFinite(total) || total < assunto.meta) {
    alert(`Meta não atingida. Mínimo: ${assunto.meta} questões.`);
    return;
  }
  if (!Number.isFinite(acertos) || acertos < 0 || acertos > total) {
    alert("Confira a quantidade de acertos.");
    return;
  }

  const p = perfil();
  const dataISO = hojeISO();
  const jaConcluido = Boolean(p.conclusoes[chave]);

  p.conclusoes[chave] = { total, acertos, minutos: 60, data: dataISO };
  p.topicosConcluidos[assunto.id] = true;

  if (!jaConcluido) {
    p.questoes.push({
      id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      origemChave: chave,
      disciplina: assunto.disciplina,
      assunto: assunto.nome,
      minutos: 60,
      total,
      acertos,
      tag: calcTaxa(acertos, total) < 70 ? "revisar" : "ok",
      dataISO,
      data: formatarDataBR(dataISO)
    });
  }

  salvar();
  renderizarTudo();
  notificar(jaConcluido ? "Registro atualizado!" : "Atividade concluída!");
}

function renderizarCronograma() {
  const box = $("weeklySchedule");
  if (!box) return;

  const semana = Number($("weekSelect")?.value) || 1;
  const faseNum = obterFaseSemana(semana);
  const cronograma = obterCronograma(semana);
  const p = perfil();

  if ($("phaseBadge")) $("phaseBadge").textContent = `Fase ${faseNum} • Semana ${semana}`;
  if ($("phaseSubtitle")) $("phaseSubtitle").textContent = cronograma[0].faseTitulo;

  const renderCard = (item, slot, blocoObj) => {
    const a = blocoObj.assunto;
    if (!a) {
      return `<div class="task"><strong>${escapar(blocoObj.materia)}</strong><p>${escapar(blocoObj.foco)}</p></div>`;
    }
    const chaveBase = chaveConclusao(semana, item.indiceDia, a);
    const chave = `${chaveBase}-b${slot}`;
    const reg = p.conclusoes[chave] || (slot === 1 ? p.conclusoes[chaveBase] : null);

    return `
      <div class="task">
        <strong>Bloco ${slot} • ${escapar(a.nome)}</strong>
        <p>${escapar(a.disciplina)} • Meta: ${a.meta} questões</p>
        <div class="form-grid">
          <label>Questões
            <input type="number" inputmode="numeric" min="0" id="total-${chave}" value="${reg ? reg.total : 0}">
          </label>
          <label>Acertos
            <input type="number" inputmode="numeric" min="0" id="acertos-${chave}" value="${reg ? reg.acertos : 0}">
          </label>
        </div>
        <span class="status ${reg ? "done" : ""}">${reg ? "Concluído" : "Pendente"}</span>
        <div class="task-actions">
          <button class="btn-primary" type="button" data-action="save-task" data-chave="${chave}" data-assunto-id="${a.id}">
            ${reg ? "Atualizar" : "Concluir"}
          </button>
          ${reg ? `<button class="btn-outline btn-sm" type="button" data-action="remove-task" data-chave="${chave}" data-chave-base="${chaveBase}">Remover</button>` : ""}
        </div>
      </div>
    `;
  };

  box.innerHTML = cronograma.map(item => {
    const b1Ok = Boolean(item.bloco1.assunto && (p.conclusoes[`${chaveConclusao(semana, item.indiceDia, item.bloco1.assunto)}-b1`] || p.conclusoes[chaveConclusao(semana, item.indiceDia, item.bloco1.assunto)]));
    const b2Ok = Boolean(item.bloco2.assunto && p.conclusoes[`${chaveConclusao(semana, item.indiceDia, item.bloco2.assunto)}-b2`]);
    const diaOk = b1Ok && (item.bloco2.assunto ? b2Ok : true);

    return `
      <div class="day-heading">
        <div class="day-title">${escapar(item.dia)}</div>
        <span class="status ${diaOk ? "done" : ""}">${diaOk ? "Dia concluído" : "Em andamento"}</span>
      </div>
      <div class="routine-grid">
        <div class="routine-block">
          <span class="routine-block-time">Bloco 1 • ${item.bloco1.horario}</span>
          <strong>${escapar(item.bloco1.materia)}</strong>
          <p>${escapar(item.bloco1.foco)}</p>
          ${renderCard(item, 1, item.bloco1)}
        </div>
        <div class="routine-block">
          <span class="routine-block-time">Bloco 2 • ${item.bloco2.horario}</span>
          <strong>${escapar(item.bloco2.materia)}</strong>
          <p>${escapar(item.bloco2.foco)}</p>
          ${renderCard(item, 2, item.bloco2)}
        </div>
      </div>
    `;
  }).join("");
}

$("weeklySchedule")?.addEventListener("click", e => {
  const btnSave = e.target.closest('[data-action="save-task"]');
  if (btnSave) return salvarConclusao(btnSave.dataset.chave, Number(btnSave.dataset.assuntoId));

  const btnRemove = e.target.closest('[data-action="remove-task"]');
  if (btnRemove) {
    if (!confirm("Remover a conclusão e o lançamento vinculado?")) return;
    const p = perfil();
    const { chave, chaveBase } = btnRemove.dataset;
    delete p.conclusoes[chave];
    delete p.conclusoes[chaveBase || chave];
    p.questoes = p.questoes.filter(q => q.origemChave !== chave && q.origemChave !== chaveBase);
    salvar();
    renderizarTudo();
    notificar("Conclusão removida.");
  }
});

// ============================================
// REVISÕES
// ============================================

function renderizarRevisoes() {
  const p = perfil();
  const topicos = obterStatsTopicos(p);
  const dueAll = topicos.filter(t => t.pendenteRevisao);
  const learningAll = topicos.filter(t => !t.pendenteRevisao && t.total > 0 && t.taxa < 85);
  const okAll = topicos.filter(t => !t.pendenteRevisao && t.total > 0 && t.taxa >= 85);

  if ($("revDueCount")) $("revDueCount").textContent = String(dueAll.length);
  if ($("revLearningCount")) $("revLearningCount").textContent = String(learningAll.length);
  if ($("revOkCount")) $("revOkCount").textContent = String(okAll.length);

  if ($("navReviewBadge")) {
    $("navReviewBadge").hidden = dueAll.length === 0;
    $("navReviewBadge").textContent = String(dueAll.length);
  }

  const box = $("reviewList");
  if (!box) return;

  const discFiltro = $("revFilterSubject")?.value || "";
  const statusFiltro = $("revFilterStatus")?.value || "due";

  let lista = statusFiltro === "due" ? dueAll : topicos.filter(t => t.total > 0);
  if (discFiltro) lista = lista.filter(t => t.disciplina === discFiltro);

  if (!lista.length) {
    box.innerHTML = '<div class="empty">Nenhuma revisão encontrada para o filtro atual.</div>';
    return;
  }

  box.innerHTML = lista.map(t => {
    const cls = t.atrasada ? "late" : (t.pendenteRevisao ? "" : "done");
    const label = t.atrasada ? `Atrasada (${formatarRelativo(t.ultimaData)})` : (t.pendenteRevisao ? "Revisar hoje" : "Em dia");
    return `
      <div class="task">
        <div class="panel-heading">
          <strong>${escapar(t.nome)}</strong>
          <span class="status ${cls}">${label}</span>
        </div>
        <p>${escapar(t.disciplina)} • ${t.acertos}/${t.total} (${t.taxa}%) • Tempo: ${formatarMinutos(t.minutos)} • Intervalo: ${t.intervaloDias}d</p>
        <div class="task-actions">
          <button class="btn-primary btn-sm" type="button" data-rev-id="${t.id}">Marcar revisão feita</button>
        </div>
      </div>
    `;
  }).join("");
}

$("reviewList")?.addEventListener("click", e => {
  const btn = e.target.closest("button[data-rev-id]");
  if (!btn) return;
  const id = Number(btn.dataset.revId);
  const p = perfil();
  p.revisoesFeitas[id] = hojeISO();
  salvar();
  renderizarRevisoes();
  notificar("Revisão marcada como feita!");
});

// ============================================
// EDITAL
// ============================================

function renderizarEdital() {
  const p = perfil();
  const topicos = obterStatsTopicos(p);
  const concluidos = topicos.filter(t => t.concluido).length;
  const pct = topicos.length ? Math.round((concluidos / topicos.length) * 100) : 0;

  if ($("editalSummary")) $("editalSummary").textContent = `${concluidos} de ${topicos.length} tópicos concluídos`;
  if ($("editalBadge")) $("editalBadge").textContent = `${pct}%`;
  if ($("editalBar")) $("editalBar").style.width = `${pct}%`;

  const box = $("editalContainer");
  if (!box) return;

  const disciplinas = [...new Set(topicos.map(t => t.disciplina))];
  box.innerHTML = disciplinas.map(disc => {
    const itens = topicos.filter(t => t.disciplina === disc);
    const certas = itens.reduce((s, x) => s + x.acertos, 0);
    const total = itens.reduce((s, x) => s + x.total, 0);
    const mins = itens.reduce((s, x) => s + x.minutos, 0);
    const taxa = calcTaxa(certas, total);

    return `
      <div class="panel">
        <div class="panel-heading">
          <h2>${escapar(disc)}</h2>
          <div class="filter-row">
            <span class="tag">${certas}/${total} (${taxa}%)</span>
            <span class="tag">${formatarMinutos(mins)}</span>
          </div>
        </div>
        ${itens.map(t => `
          <div class="topic-row">
            <label style="margin:0;display:flex;align-items:center;gap:8px;cursor:pointer;">
              <input type="checkbox" data-topic-id="${t.id}" ${t.concluido ? "checked" : ""} style="width:auto;">
              <span style="color:var(--text);font-weight:600;">${escapar(t.nome)}</span>
            </label>
            <div class="topic-meta">
              <span>${t.acertos}/${t.total} (${t.taxa}%)</span>
              <span>${formatarMinutos(t.minutos)}</span>
              <span>Último: ${formatarRelativo(t.ultimaData)}</span>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }).join("");
}

$("editalContainer")?.addEventListener("change", e => {
  const cb = e.target.closest("input[type='checkbox'][data-topic-id]");
  if (!cb) return;
  const id = Number(cb.dataset.topicId);
  perfil().topicosConcluidos[id] = cb.checked;
  salvar();
  renderizarDashboard();
  renderizarEdital();
});

// ============================================
// DASHBOARD + STREAK + GRÁFICO
// ============================================

function resumirPerfil(idx) {
  const p = perfil(idx);
  const topicos = obterStatsTopicos(p);
  const concluidos = topicos.filter(t => t.concluido).length;
  const totalQuestoes = p.questoes.reduce((s, q) => s + (Number(q.total) || 0), 0);
  const totalAcertos = p.questoes.reduce((s, q) => s + (Number(q.acertos) || 0), 0);
  const totalErros = Math.max(0, totalQuestoes - totalAcertos);
  const totalMinutos = p.questoes.reduce((s, q) => s + (Number(q.minutos) || 0), 0);
  const taxa = calcTaxa(totalAcertos, totalQuestoes);
  const progressoEdital = topicos.length ? Math.round((concluidos / topicos.length) * 100) : 0;
  return { concluidos, totalTopicos: topicos.length, totalQuestoes, totalAcertos, totalErros, totalMinutos, taxa, progressoEdital };
}

function calcularStreak(p) {
  const diasComEstudo = new Set(p.questoes.map(q => q.dataISO).filter(Boolean));
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const iso = shiftISO(-i);
    if (diasComEstudo.has(iso)) streak++;
    else if (i === 0) continue;
    else break;
  }
  const dots = [];
  for (let i = 13; i >= 0; i--) {
    dots.push(diasComEstudo.has(shiftISO(-i)));
  }
  return { streak, dots };
}

function renderizarGraficoSemanal(p) {
  const box = $("evolutionChart");
  if (!box) return;

  const dias7 = Array.from({ length: 7 }, (_, i) => {
    const iso = shiftISO(-(6 - i));
    const regs = p.questoes.filter(q => q.dataISO === iso);
    const minutos = regs.reduce((s, q) => s + (Number(q.minutos) || 0), 0);
    const questoes = regs.reduce((s, q) => s + (Number(q.total) || 0), 0);
    return { label: iso.slice(5), minutos, questoes };
  });

  const maxMin = Math.max(60, ...dias7.map(d => d.minutos));
  const maxQ = Math.max(15, ...dias7.map(d => d.questoes));

  const w = 680;
  const h = 210;
  const padL = 36;
  const padB = 28;
  const innerH = h - padL - padB;
  const slotW = (w - padL - 12) / dias7.length;

  const bars = dias7.map((d, i) => {
    const x = padL + i * slotW + 8;
    const bw = Math.max(10, (slotW - 22) / 2);
    const hMin = (d.minutos / maxMin) * innerH;
    const hQ = (d.questoes / maxQ) * innerH;

    return `
      <rect x="${x.toFixed(1)}" y="${(padL + innerH - hMin).toFixed(1)}" width="${bw}" height="${hMin.toFixed(1)}" rx="3" fill="var(--accent)" />
      <rect x="${(x + bw + 3).toFixed(1)}" y="${(padL + innerH - hQ).toFixed(1)}" width="${bw}" height="${hQ.toFixed(1)}" rx="3" fill="#64748b" />
      <text x="${(x + bw).toFixed(1)}" y="${h - 8}" fill="#8b95a7" font-size="10" text-anchor="middle">${d.label}</text>
    `;
  }).join("");

  box.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Tempo e questões nos últimos 7 dias">
      <line x1="${padL}" y1="${padL + innerH}" x2="${w - 10}" y2="${padL + innerH}" stroke="#202736" />
      <text x="4" y="${padL + 8}" fill="#8b95a7" font-size="10">Min/Q</text>
      ${bars}
    </svg>
  `;
}

function renderizarDashboard() {
  const p = perfil();
  const r = resumirPerfil(dados.perfilAtivo);

  const minutosHoje = p.questoes.filter(q => q.dataISO === hojeISO()).reduce((s, q) => s + (Number(q.minutos) || 0), 0);
  const minutosSemana = p.questoes.filter(q => (q.dataISO || "") >= shiftISO(-7)).reduce((s, q) => s + (Number(q.minutos) || 0), 0);
  const questoesSemana = p.questoes.filter(q => (q.dataISO || "") >= shiftISO(-7)).reduce((s, q) => s + (Number(q.total) || 0), 0);
  const questoesMes = p.questoes.filter(q => (q.dataISO || "").startsWith(hojeISO().slice(0, 7))).reduce((s, q) => s + (Number(q.total) || 0), 0);

  if ($("totalTime")) $("totalTime").textContent = formatarMinutos(r.totalMinutos);
  if ($("timeWeek")) $("timeWeek").textContent = `Semana: ${formatarMinutos(minutosSemana)}`;
  if ($("accuracy")) $("accuracy").textContent = `${r.taxa}%`;
  if ($("accuracyDetail")) $("accuracyDetail").textContent = `${r.totalAcertos} acertos • ${r.totalErros} erros`;
  if ($("editalPercent")) $("editalPercent").textContent = `${r.progressoEdital}%`;
  if ($("completedBar")) $("completedBar").style.width = `${r.progressoEdital}%`;
  if ($("completedPercent")) $("completedPercent").textContent = `${r.concluidos} de ${r.totalTopicos} tópicos`;
  if ($("questionsCount")) $("questionsCount").textContent = String(r.totalQuestoes);
  if ($("questionsPeriod")) $("questionsPeriod").textContent = `Semana: ${questoesSemana} • Mês: ${questoesMes}`;

  const pctHoje = Math.min(100, Math.round((minutosHoje / META_MINUTOS_DIA) * 100));
  if ($("todayGoalPercent")) $("todayGoalPercent").textContent = `${pctHoje}%`;
  if ($("todayTimeText")) $("todayTimeText").innerHTML = `${formatarMinutos(minutosHoje)} <small>de ${formatarMinutos(META_MINUTOS_DIA)}</small>`;

  const st = calcularStreak(p);
  if ($("streakText")) {
    $("streakText").textContent = st.streak > 0
      ? `Sequência ativa: ${st.streak} dia(s) estudando.`
      : "Comece hoje para iniciar sua sequência de estudos.";
  }
  if ($("streakDots")) {
    $("streakDots").innerHTML = st.dots.map(on => `<span class="streak-dot ${on ? "active" : ""}"></span>`).join("");
  }

  const disciplinas = [...new Set(dados.assuntos.map(a => a.disciplina))].map(d => {
    const regs = p.questoes.filter(q => q.disciplina === d);
    const total = regs.reduce((s, q) => s + (Number(q.total) || 0), 0);
    const acertos = regs.reduce((s, q) => s + (Number(q.acertos) || 0), 0);
    const erros = Math.max(0, total - acertos);
    const minutos = regs.reduce((s, q) => s + (Number(q.minutos) || 0), 0);
    return { d, total, acertos, erros, minutos, taxa: calcTaxa(acertos, total) };
  });

  const comDados = disciplinas.filter(x => x.total >= 5).sort((a, b) => b.taxa - a.taxa);
  const melhor = comDados[0];
  const pior = comDados[comDados.length - 1];

  if ($("bestWorstBox")) {
    $("bestWorstBox").innerHTML = comDados.length ? `
      <div class="highlight-card">
        <small>MELHOR APROVEITAMENTO</small>
        <strong>${escapar(melhor.d)} • ${melhor.taxa}%</strong>
        <p>${melhor.acertos} certas • ${melhor.erros} erradas</p>
      </div>
      <div class="highlight-card">
        <small>A MELHORAR</small>
        <strong>${escapar(pior.d)} • ${pior.taxa}%</strong>
        <p>${pior.acertos} certas • ${pior.erros} erradas</p>
      </div>
    ` : '<div class="empty">Resolva ao menos 5 questões para comparar.</div>';
  }

  const alertBox = $("criticalAlert");
  if (alertBox) {
    const criticas = disciplinas.filter(x => x.total >= 10 && x.taxa < 70).sort((a, b) => a.taxa - b.taxa);
    if (criticas.length) {
      alertBox.hidden = false;
      alertBox.innerHTML = `<strong>Atenção:</strong> ${escapar(criticas[0].d)} está com ${criticas[0].taxa}% de acertos (${criticas[0].acertos}/${criticas[0].total}).`;
    } else {
      alertBox.hidden = true;
      alertBox.innerHTML = "";
    }
  }

  if ($("disciplinePerformance")) {
    $("disciplinePerformance").innerHTML = disciplinas.map(x => `
      <div class="discipline-row">
        <strong>${escapar(x.d)}</strong>
        <span>${formatarMinutos(x.minutos)}</span>
        <span style="color:var(--success);">✓ ${x.acertos}</span>
        <span style="color:var(--danger);">✕ ${x.erros}</span>
        <strong>${x.total ? `${x.taxa}%` : "—"}</strong>
        <div class="progress" style="margin:0;"><div style="width:${x.taxa}%;"></div></div>
      </div>
    `).join("");
  }

  if ($("profilesComparison")) {
    const cores = ["#3b82f6", "#22c55e"];
    $("profilesComparison").innerHTML = [0, 1].map(idx => {
      const pr = resumirPerfil(idx);
      return `
        <div class="profile-compare-card">
          <div class="profile-compare-header">
            <strong><span class="dot" style="background:${cores[idx]}"></span>${escapar(dados.nomes[idx])}</strong>
            <span class="tag">${dados.perfilAtivo === idx ? "Ativo" : "Isolado"}</span>
          </div>
          <p>${formatarMinutos(pr.totalMinutos)} • ${pr.totalQuestoes} Qs • ${pr.taxa}%</p>
        </div>
      `;
    }).join("");
  }

  renderizarGraficoSemanal(p);
  renderizarRevisoes();
}

// ============================================
// HISTÓRICO & QUESTÕES
// ============================================

$("saveQuestions")?.addEventListener("click", () => {
  const disciplina = $("questionSubject")?.value || "Conhecimentos Bancários";
  const assunto = $("questionTopic")?.value || "Registro geral";
  const minutos = Math.max(0, Number($("questionMinutes")?.value) || 0);
  const total = Math.max(0, Number($("questionTotal")?.value) || 0);
  const acertos = Math.max(0, Number($("questionCorrect")?.value) || 0);
  const tag = $("questionTag")?.value === "revisar" ? "revisar" : "ok";

  if (acertos > total || (minutos === 0 && total === 0)) {
    alert("Informe ao menos minutos ou questões, e confira se acertos ≤ total.");
    return;
  }

  const dataISO = hojeISO();
  const p = perfil();
  if (p.questoes.some(q => q.dataISO === dataISO && q.disciplina === disciplina && q.total > 0 && total > 0)) {
    if (!confirm(`Já há registro de questões de "${disciplina}" hoje. Adicionar mesmo assim?`)) return;
  }

  p.questoes.push({
    id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    origemChave: "",
    disciplina,
    assunto,
    minutos,
    total,
    acertos,
    tag,
    dataISO,
    data: formatarDataBR(dataISO)
  });

  salvar();
  renderizarTudo();
  notificar("Registro salvo!");
});

function renderizarQuestoes() {
  const box = $("questionHistory");
  if (!box) return;

  const discFiltro = $("histFilterSubject")?.value || "";
  const tagFiltro = $("histFilterTag")?.value || "all";

  const regs = perfil().questoes.filter(q => {
    if (discFiltro && q.disciplina !== discFiltro) return false;
    if (tagFiltro !== "all" && q.tag !== tagFiltro) return false;
    return true;
  });

  if (!regs.length) {
    box.innerHTML = '<div class="empty">Nenhum registro encontrado.</div>';
    return;
  }

  const grupos = new Map();
  regs.slice().reverse().forEach(q => {
    const key = q.dataISO || hojeISO();
    if (!grupos.has(key)) grupos.set(key, []);
    grupos.get(key).push(q);
  });

  box.innerHTML = [...grupos.entries()].map(([iso, itens]) => {
    const mins = itens.reduce((s, x) => s + (Number(x.minutos) || 0), 0);
    const total = itens.reduce((s, x) => s + (Number(x.total) || 0), 0);
    const acertos = itens.reduce((s, x) => s + (Number(x.acertos) || 0), 0);

    return `
      <div class="history-day-group">
        <div class="history-day-header">
          <strong>${formatarDataBR(iso)} (${formatarRelativo(iso)})</strong>
          <span>${formatarMinutos(mins)} • ${acertos}/${total} (${calcTaxa(acertos, total)}%)</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Disciplina / Tópico</th>
              <th>Tempo</th>
              <th>Certas / Erros</th>
              <th>%</th>
              <th>Caderno</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            ${itens.map(q => {
              const erros = Math.max(0, (q.total || 0) - (q.acertos || 0));
              return `
                <tr>
                  <td><strong>${escapar(q.disciplina)}</strong><br><small>${escapar(q.assunto)}</small></td>
                  <td>${formatarMinutos(q.minutos)}</td>
                  <td>${q.acertos} / ${erros}</td>
                  <td>${q.total ? `${calcTaxa(q.acertos, q.total)}%` : "—"}</td>
                  <td><span class="status ${q.tag === "revisar" ? "" : "done"}">${q.tag === "revisar" ? "Revisar" : "OK"}</span></td>
                  <td><button class="btn-danger btn-sm" type="button" data-q-id="${escapar(q.id)}">Excluir</button></td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }).join("");
}

$("questionHistory")?.addEventListener("click", e => {
  const btn = e.target.closest("button[data-q-id]");
  if (!btn || !confirm("Remover este registro?")) return;
  const p = perfil();
  p.questoes = p.questoes.filter(q => q.id !== btn.dataset.qId);
  salvar();
  renderizarTudo();
  notificar("Registro removido.");
});

// ============================================
// BACKUP & RESUMO
// ============================================

$("copySummaryBtn")?.addEventListener("click", async () => {
  const p = perfil();
  const r = resumirPerfil(dados.perfilAtivo);
  const texto = [
    `Study Bank BNB — ${dados.nomes[dados.perfilAtivo]}`,
    `Tempo: ${formatarMinutos(r.totalMinutos)} | Edital: ${r.progressoEdital}%`,
    `Questões: ${r.totalAcertos}/${r.totalQuestoes} (${r.taxa}%) • Erros: ${r.totalErros}`
  ].join("\n");

  try {
    await navigator.clipboard.writeText(texto);
    notificar("Resumo copiado!");
  } catch {
    notificar("Não foi possível copiar.");
  }
});

$("exportBtn")?.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: `backup-study-bank-bnb-${hojeISO()}.json` });
  a.click();
  URL.revokeObjectURL(url);
  notificar("Backup exportado.");
});

$("importBtn")?.addEventListener("click", () => $("fileInput")?.click());

$("fileInput")?.addEventListener("change", async e => {
  const arquivo = e.target.files[0];
  if (!arquivo) return;
  try {
    const texto = await arquivo.text();
    const backup = JSON.parse(texto);
    if (!Array.isArray(backup?.perfis) || backup.perfis.length !== 2) throw new Error("JSON inválido.");

    const dataAtual = Date.parse(dados.atualizadoEm || "") || 0;
    const dataBackup = Date.parse(backup.atualizadoEm || "") || 0;
    if (dataAtual > 0 && dataBackup > 0 && dataBackup < dataAtual) {
      if (!confirm("Este backup é mais antigo que os dados atuais. Importar mesmo assim?")) return;
    }

    dados = {
      nomes: Array.isArray(backup.nomes) && backup.nomes.length === 2 ? backup.nomes : dados.nomes,
      perfilAtivo: backup.perfilAtivo === 1 ? 1 : 0,
      metaPadrao: Number(backup.metaPadrao) || 15,
      perfis: [sanitizarPerfil(backup.perfis[0]), sanitizarPerfil(backup.perfis[1])],
      assuntos: sanitizarAssuntos(backup.assuntos),
      atualizadoEm: typeof backup.atualizadoEm === "string" ? backup.atualizadoEm : new Date().toISOString()
    };
    salvar();
    renderizarTudo();
    notificar("Backup importado!");
  } catch (err) {
    alert("Erro ao importar: " + err.message);
  }
  e.target.value = "";
});

// ============================================
// INIT
// ============================================

function renderizarTudo() {
  atualizarPerfis();
  preencherSelects();
  renderizarDashboard();
  renderizarCronograma();
  renderizarRevisoes();
  renderizarEdital();
  renderizarQuestoes();
  renderizarPomodoro();
}

renderizarTudo();
salvar();
