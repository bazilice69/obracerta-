/* Versão do aplicativo exibida no login e no menu (conferir no aparelho
   se a atualização chegou). Subir junto com o CACHE_NAME do sw.js. */
const APP_VERSION = 'v14';

const initialData = {
  projects: [
    { id: 1, name: 'Residência Família Nunes', address: 'Vila Mariana · São Paulo/SP', client: 'Mariana Nunes', budget: 68500, spent: 42280, progress: 62, status: 'Em andamento', tone: 'dark', deadline: '18 jul 2026' },
    { id: 2, name: 'Reforma Sala Comercial', address: 'Pinheiros · São Paulo/SP', client: 'Studio 19 Arquitetura', budget: 48200, spent: 40330, progress: 84, status: 'Atenção', tone: 'red', deadline: '30 jun 2026' },
    { id: 3, name: 'Muro Residencial', address: 'Tatuapé · São Paulo/SP', client: 'João Batista', budget: 18750, spent: 9280, progress: 49, status: 'Em andamento', tone: 'white', deadline: '05 ago 2026' },
  ],
  expenses: [
    { id: 1, date: '12 jun 2026', projectId: 1, description: 'Compra de porcelanato', supplier: 'Casa Forte Materiais', category: 'Material', payment: 'Cartão final 2184', amount: 3240 },
    { id: 2, date: '12 jun 2026', projectId: 2, description: 'Diária de pedreiro', supplier: 'Equipe José', category: 'Mão de obra', payment: 'Pix', amount: 580 },
    { id: 3, date: '11 jun 2026', projectId: 1, description: 'Argamassa ACIII e rejunte', supplier: 'Constrular', category: 'Material', payment: 'Cartão final 2184', amount: 442.80 },
    { id: 4, date: '10 jun 2026', projectId: 3, description: 'Frete de areia e brita', supplier: 'Depósito São Jorge', category: 'Logística', payment: 'Dinheiro', amount: 180 },
    { id: 5, date: '09 jun 2026', projectId: 2, description: 'Taxa de caçamba', supplier: 'Eco Entulho', category: 'Serviço', payment: 'Pix', amount: 420 },
  ],
  quotes: [
    { id: 1, number: 'ORC-0268', client: 'Mariana Nunes', project: 'Residência Família Nunes', value: 68500, date: '05 jun 2026', status: 'Aprovado' },
    { id: 2, number: 'ORC-0269', client: 'Studio 19 Arquitetura', project: 'Reforma Sala Comercial', value: 48200, date: '07 jun 2026', status: 'Aprovado' },
    { id: 3, number: 'ORC-0270', client: 'André Garcia', project: 'Reforma de apartamento', value: 39480, date: '10 jun 2026', status: 'Em negociação' },
  ],
  personalExpenses: [
    { id: 101, date: '12 jun 2026', person: 'Amanda', description: 'Mercado do mês', category: 'Alimentação', payment: 'Cartão pessoal', amount: 486.70 },
    { id: 102, date: '10 jun 2026', person: 'Cleber', description: 'Conta de luz', category: 'Moradia', payment: 'Pix', amount: 218.42 },
    { id: 103, date: '08 jun 2026', person: 'Amanda', description: 'Plano de celular', category: 'Assinaturas', payment: 'Débito automático', amount: 64.90 },
    { id: 104, date: '06 jun 2026', person: 'Cleber', description: 'Combustível pessoal', category: 'Transporte', payment: 'Cartão pessoal', amount: 180 },
  ],
  familyMembers: [
    { name: 'Cleber Martins', email: 'cleber@triadeobras.com', role: 'admin', initials: 'CM' },
    { name: 'Amanda Martins', email: 'amanda@triadeobras.com', role: 'personal', initials: 'AM' },
  ],
  scheduleEvents: [
    { id: 201, dateKey: '2026-06-16', date: '16 jun 2026', time: '08:30', title: 'Vistoria de revestimento', projectId: 1, type: 'Vistoria', priority: 'Alta', status: 'Confirmado', note: 'Conferir paginação e rejunte.' },
    { id: 202, dateKey: '2026-06-16', date: '16 jun 2026', time: '14:00', title: 'Reunião com cliente', projectId: 2, type: 'Cliente', priority: 'Alta', status: 'Confirmado', note: 'Aprovar aditivo de elétrica.' },
    { id: 203, dateKey: '2026-06-17', date: '17 jun 2026', time: '09:00', title: 'Entrega de esquadrias', projectId: 1, type: 'Entrega', priority: 'Média', status: 'Pendente', note: 'Confirmar recebimento e nota.' },
    { id: 204, dateKey: '2026-06-18', date: '18 jun 2026', time: '10:30', title: 'Medição da equipe', projectId: 3, type: 'Medição', priority: 'Média', status: 'Pendente', note: 'Validar avanço do muro.' },
    { id: 205, dateKey: '2026-06-19', date: '19 jun 2026', time: '16:00', title: 'Vencimento fornecedor', projectId: 2, type: 'Financeiro', priority: 'Alta', status: 'Pendente', note: 'Pagamento de material hidráulico.' },
  ]
};

const storedData = JSON.parse(localStorage.getItem('triade-data') || 'null');
const accounts = {
  'cleber@triadeobras.com': { name: 'Cleber Martins', role: 'admin', initials: 'CM', password: '123456' },
  'amanda@triadeobras.com': { name: 'Amanda Martins', role: 'personal', initials: 'AM', password: '123456' },
};
const state = {
  data: { ...structuredClone(initialData), ...(storedData || {}) },
  page: 'dashboard',
  selectedProjectId: 1,
  isLogged: localStorage.getItem('triade-session') === 'true',
  user: JSON.parse(localStorage.getItem('triade-user') || 'null') || accounts['cleber@triadeobras.com']
};

const root = document.getElementById('page-root');
const pageLabels = { dashboard: 'Visão geral', obras: 'Minhas obras', agenda: 'Agenda inteligente', orcamentos: 'Orçamentos', despesas: 'Despesas', calculadora: 'Calculadora de engenharia', pessoal: 'Planejamento da família', relatorios: 'Relatórios', configuracoes: 'Configurações' };
const currency = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const projectById = id => state.data.projects.find(project => project.id === Number(id));
const save = () => localStorage.setItem('triade-data', JSON.stringify(state.data));

/* ===== Planejamento financeiro familiar (Fase 1 + Fase 2) =====
   Receitas, compromissos recorrentes, saldo previsto, previsto x realizado,
   visão do ano, percentuais editáveis, reserva, metas, dívidas e
   provisionamentos. Dados separados dos módulos profissionais. */
const esc = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');

/* ===== Iconografia profissional (SVG inline, traço consistente) ===== */
const ICON_PATHS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  building: '<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 9h3a1 1 0 0 1 1 1v11"/><path d="M2 21h20"/><path d="M8 7h2M8 11h2M8 15h2M12 7h.01M12 11h.01M12 15h.01"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>',
  calculator: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
  receipt: '<path d="M5 3h14v18l-2-1.5L15 21l-2-1.5L11 21l-2-1.5L7 21l-2-1.5z"/><path d="M9 8h6M9 12h6"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c.6-3.2 2.8-5 6-5s5.4 1.8 6 5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 5.6M17.5 15.3c2 .6 3.2 2.2 3.5 4.7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M19.1 4.9l-2.2 2.2M7.1 16.9l-2.2 2.2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><path d="M12 15v2"/>',
  alert: '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4M12 17.5h.01"/>',
  check: '<path d="M4 12.5 9.5 18 20 6.5"/>',
  trendUp: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  trendDown: '<path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  undo: '<path d="M8 5 4 9l4 4"/><path d="M4 9h9a7 7 0 0 1 0 14h-3"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 21h16"/>',
  arrowRight: '<path d="M4 12h16"/><path d="m14 6 6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H4"/><path d="m10 6-6 6 6 6"/>',
  chevronLeft: '<path d="m14 6-6 6 6 6"/>',
  chevronRight: '<path d="m10 6 6 6-6 6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5A2.5 2.5 0 1 1 12 12.5V14"/><path d="M12 17.5h.01"/>',
  mapPin: '<path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/>',
  paperclip: '<path d="m20 12.5-8.2 8.2a5 5 0 0 1-7-7L13 5.5a3.3 3.3 0 0 1 4.7 4.7l-8 8a1.7 1.7 0 0 1-2.4-2.4l7-7"/>',
  share: '<path d="M12 15V4"/><path d="m7 8 5-5 5 5"/><path d="M5 13v7h14v-7"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2"/><path d="M3 7v11a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><path d="M16.5 14.5h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="m9 12 2 2 4-4"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
  steering: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.6"/><path d="M3.5 10h5.9M14.6 10h5.9M12 14.6V21"/>'
};
const icon = (name, cls = 'icon') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name] || ''}</svg>`;

const FAMILY_GROUPS = [
  { key: 'essenciais', label: 'Despesas essenciais' },
  { key: 'igreja', label: 'Igreja / contribuições' },
  { key: 'reserva', label: 'Reserva financeira' },
  { key: 'metas', label: 'Objetivos e investimentos' },
  { key: 'lazer', label: 'Lazer familiar' },
  { key: 'outras', label: 'Outras despesas' },
];
const FAMILY_CATEGORIES = [
  { name: 'Dízimo/Ofertas', group: 'igreja' },
  { name: 'Água', group: 'essenciais' },
  { name: 'Energia', group: 'essenciais' },
  { name: 'Aluguel', group: 'essenciais' },
  { name: 'Mercado', group: 'essenciais' },
  { name: 'Combustível', group: 'essenciais' },
  { name: 'Convênio dental', group: 'essenciais' },
  { name: 'Convênio médico', group: 'essenciais' },
  { name: 'Farmácia', group: 'essenciais' },
  { name: 'Metas/Investimento', group: 'metas' },
  { name: 'Reserva de emergência', group: 'reserva' },
  { name: 'Lazer', group: 'lazer' },
  { name: 'Assinaturas', group: 'outras' },
  { name: 'Outros', group: 'outras' },
];
const LEGACY_CATEGORY_MAP = { 'Alimentação': 'Mercado', 'Moradia': 'Aluguel', 'Transporte': 'Combustível', 'Saúde': 'Farmácia' };
const INCOME_SOURCES = ['Salário', 'Comissão de vendas', 'Vendas', 'Outras rendas'];
const MONTH_NAMES_PT = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const MONTH_SHORT_PT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function monthKeyOf(date) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`; }
function parseMonthKey(monthKey) { const [year, month] = String(monthKey).split('-').map(Number); return { year, month }; }
function addMonths(monthKey, amount) { const { year, month } = parseMonthKey(monthKey); const date = new Date(year, month - 1 + amount, 1); return monthKeyOf(date); }
function monthLabel(monthKey) { const { year, month } = parseMonthKey(monthKey); return `${MONTH_NAMES_PT[month - 1]} de ${year}`; }
function monthShortLabel(monthKey) { const { year, month } = parseMonthKey(monthKey); return `${MONTH_SHORT_PT[month - 1]}/${String(year).slice(2)}`; }
function todayISO() { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`; }
function dateLabelFromISO(iso) { if (!iso) return ''; const [year, month, day] = iso.split('-'); return `${day} ${MONTH_SHORT_PT[Number(month) - 1]} ${year}`; }
function parseLegacyDate(text) {
  const match = String(text || '').match(/(\d{1,2})\s+([a-zç]{3})\s+(\d{4})/i);
  if (!match) return null;
  const monthIndex = MONTH_SHORT_PT.indexOf(match[2].toLowerCase());
  if (monthIndex < 0) return null;
  return `${match[3]}-${String(monthIndex + 1).padStart(2, '0')}-${String(match[1]).padStart(2, '0')}`;
}
function parseAmount(value) { const text = String(value ?? '').trim(); const normalized = text.includes(',') ? text.replace(/\./g, '').replace(',', '.') : text; const number = Number(normalized); return Number.isFinite(number) ? number : 0; }
function categoryGroup(category) {
  const normalized = LEGACY_CATEGORY_MAP[category] || category;
  return (FAMILY_CATEGORIES.find(item => item.name === normalized) || { group: 'outras' }).group;
}
function familyData() { return state.data.family; }

function defaultFamilyData(withDemoValues) {
  const demoAmounts = { 'Dízimo/Ofertas': 450, 'Água': 90, 'Energia': 180, 'Aluguel': 1200, 'Mercado': 1100, 'Combustível': 400, 'Convênio dental': 90, 'Convênio médico': 350, 'Farmácia': 150, 'Metas/Investimento': 400, 'Reserva de emergência': 400, 'Lazer': 300, 'Assinaturas': 80, 'Outros': 100 };
  const dueDays = { 'Dízimo/Ofertas': 10, 'Água': 15, 'Energia': 20, 'Aluguel': 5, 'Mercado': 10, 'Combustível': 10, 'Convênio dental': 12, 'Convênio médico': 12, 'Farmácia': 10, 'Metas/Investimento': 10, 'Reserva de emergência': 10, 'Lazer': 15, 'Assinaturas': 8, 'Outros': 15 };
  const currentMonth = monthKeyOf(new Date());
  // Demonstração coerente: receitas nos próximos 12 meses, com um mês apertado
  // (sem comissão e com gasto extra) para mostrar o alerta de saldo negativo.
  const demoIncomes = [];
  if (withDemoValues) {
    for (let index = 0; index < 12; index += 1) {
      const monthKey = addMonths(currentMonth, index);
      demoIncomes.push({ id: 9001 + index * 3, person: 'Cleber', source: 'Salário', description: 'Salário (exemplo editável)', monthKey, expected: 3500, received: 0 });
      if (index !== 2) demoIncomes.push({ id: 9002 + index * 3, person: 'Cleber', source: 'Comissão de vendas', description: 'Comissão (exemplo editável)', monthKey, expected: 1000, received: 0 });
      demoIncomes.push({ id: 9003 + index * 3, person: 'Amanda', source: 'Salário', description: 'Salário (exemplo editável)', monthKey, expected: 2200, received: 0 });
    }
  }
  const tightMonth = addMonths(currentMonth, 2);
  return {
    version: 2,
    monthlyGoal: 5500,
    percentages: { essenciais: 50, igreja: 10, reserva: 10, metas: 10, lazer: 10, outras: 10 },
    incomes: demoIncomes,
    commitments: FAMILY_CATEGORIES.map((category, index) => ({
      id: 9100 + index, name: category.name, category: category.name, person: 'Família',
      dueDay: dueDays[category.name] || 10, defaultAmount: withDemoValues ? (demoAmounts[category.name] || 0) : 0,
      active: true, startMonthKey: currentMonth,
    })),
    commitmentMonths: withDemoValues ? { [tightMonth]: { 9113: { expected: 880 } } } : {},
    reserve: { current: withDemoValues ? 2400 : 0, monthsTarget: 6, monthly: withDemoValues ? 400 : 0 },
    goals: withDemoValues ? [{ id: 9201, name: 'Viagem em família (exemplo)', target: 6000, saved: 1800, deadline: addMonths(currentMonth, 10) }] : [],
    debts: withDemoValues ? [{ id: 9202, name: 'Cartão de crédito (exemplo)', balance: 1800, rate: 9.5, installment: 350 }] : [],
    periodic: withDemoValues ? [
      { id: 9203, name: 'IPVA (exemplo)', amount: 1800, dueMonth: 1 },
      { id: 9204, name: 'IPTU (exemplo)', amount: 1200, dueMonth: 2 },
      { id: 9205, name: 'Material escolar (exemplo)', amount: 900, dueMonth: 1 },
    ] : [],
  };
}

function ensureFamilyData() {
  let changed = false;
  if (!state.data.family || state.data.family.version !== 2) {
    const previous = state.data.family || {};
    const fresh = defaultFamilyData(!storedData);
    state.data.family = { ...fresh, ...previous, version: 2 };
    if (!Array.isArray(state.data.family.incomes)) state.data.family.incomes = fresh.incomes;
    if (!Array.isArray(state.data.family.commitments) || !state.data.family.commitments.length) state.data.family.commitments = fresh.commitments;
    if (!state.data.family.commitmentMonths) state.data.family.commitmentMonths = {};
    if (!state.data.family.percentages) state.data.family.percentages = fresh.percentages;
    if (!state.data.family.reserve) state.data.family.reserve = fresh.reserve;
    if (!Array.isArray(state.data.family.goals)) state.data.family.goals = [];
    if (!Array.isArray(state.data.family.debts)) state.data.family.debts = [];
    if (!Array.isArray(state.data.family.periodic)) state.data.family.periodic = [];
    if (!state.data.family.monthlyGoal) state.data.family.monthlyGoal = 4200;
    changed = true;
  }
  (state.data.personalExpenses || []).forEach(expense => {
    if (!expense.monthKey) {
      const iso = expense.dateISO || parseLegacyDate(expense.date);
      if (iso) { expense.dateISO = iso; expense.monthKey = iso.slice(0, 7); changed = true; }
    }
  });
  if (changed) save();
  if (!state.familyMonth) state.familyMonth = monthKeyOf(new Date());
  if (!state.familyPersonFilter) state.familyPersonFilter = 'all';
}

function commitmentEntry(commitment, monthKey) {
  const stored = (familyData().commitmentMonths[monthKey] || {})[commitment.id] || {};
  return {
    expected: stored.expected !== undefined ? Number(stored.expected) : Number(commitment.defaultAmount || 0),
    paid: Boolean(stored.paid),
    paidAmount: stored.paidAmount !== undefined ? Number(stored.paidAmount) : null,
  };
}
function setCommitmentEntry(commitmentId, monthKey, patch) {
  const family = familyData();
  if (!family.commitmentMonths[monthKey]) family.commitmentMonths[monthKey] = {};
  family.commitmentMonths[monthKey][commitmentId] = { ...(family.commitmentMonths[monthKey][commitmentId] || {}), ...patch };
}
function activeCommitments(monthKey) {
  return familyData().commitments.filter(commitment => commitment.active !== false && (!commitment.startMonthKey || commitment.startMonthKey <= monthKey));
}
function monthIncomes(monthKey) { return familyData().incomes.filter(income => income.monthKey === monthKey); }
function monthExpenses(monthKey) { return (state.data.personalExpenses || []).filter(expense => expense.monthKey === monthKey); }

function monthSummary(monthKey) {
  const incomes = monthIncomes(monthKey);
  const commitments = activeCommitments(monthKey).map(commitment => ({ commitment, entry: commitmentEntry(commitment, monthKey) }));
  const expenses = monthExpenses(monthKey);
  const incomeExpected = incomes.reduce((sum, income) => sum + Number(income.expected || 0), 0);
  const incomeReceived = incomes.reduce((sum, income) => sum + Number(income.received || 0), 0);
  const commitmentExpected = commitments.reduce((sum, item) => sum + item.entry.expected, 0);
  const commitmentPaid = commitments.filter(item => item.entry.paid).reduce((sum, item) => sum + (item.entry.paidAmount !== null ? item.entry.paidAmount : item.entry.expected), 0);
  const expenseTotal = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
  return {
    incomes, commitments, expenses, incomeExpected, incomeReceived, commitmentExpected, commitmentPaid, expenseTotal,
    plannedBalance: incomeExpected - commitmentExpected,
    realizedBalance: incomeReceived - commitmentPaid - expenseTotal,
    spentTotal: commitmentPaid + expenseTotal,
  };
}

function categoryComparison(monthKey) {
  const summary = monthSummary(monthKey);
  const rows = new Map();
  const ensure = category => {
    const normalized = LEGACY_CATEGORY_MAP[category] || category;
    if (!rows.has(normalized)) rows.set(normalized, { category: normalized, group: categoryGroup(normalized), expected: 0, realized: 0 });
    return rows.get(normalized);
  };
  summary.commitments.forEach(({ commitment, entry }) => {
    const row = ensure(commitment.category);
    row.expected += entry.expected;
    if (entry.paid) row.realized += entry.paidAmount !== null ? entry.paidAmount : entry.expected;
  });
  summary.expenses.forEach(expense => { ensure(expense.category).realized += Number(expense.amount || 0); });
  return [...rows.values()].filter(row => row.expected || row.realized).sort((a, b) => b.expected - a.expected);
}

function groupComparison(monthKey) {
  const summary = monthSummary(monthKey);
  const base = summary.incomeExpected || familyData().monthlyGoal || 0;
  const categories = categoryComparison(monthKey);
  return FAMILY_GROUPS.map(group => {
    const percent = Number(familyData().percentages[group.key] || 0);
    const realized = categories.filter(row => row.group === group.key).reduce((sum, row) => sum + row.realized, 0);
    const expected = categories.filter(row => row.group === group.key).reduce((sum, row) => sum + row.expected, 0);
    return { ...group, percent, suggested: base * percent / 100, expected, realized };
  });
}

function personOptions(selected, includeFamily) {
  const people = includeFamily ? ['Família', 'Cleber', 'Amanda'] : ['Cleber', 'Amanda'];
  const allowed = state.user.role === 'personal' ? people.filter(person => person !== 'Cleber') : people;
  return allowed.map(person => `<option ${person === selected ? 'selected' : ''}>${person}</option>`).join('');
}
function categoryOptions(selected) {
  return FAMILY_CATEGORIES.map(category => `<option ${category.name === selected ? 'selected' : ''}>${category.name}</option>`).join('');
}
function progressBar(value, total, danger) {
  const percent = total > 0 ? Math.min(100, Math.max(0, value / total * 100)) : 0;
  return `<div class="family-progress"><i class="${danger ? 'danger' : ''}" style="width:${percent}%"></i></div>`;
}

function ringSVG(percent, centerLabel, subLabel, tone) {
  const clamped = Math.min(100, Math.max(0, Number(percent) || 0));
  const circumference = 2 * Math.PI * 52;
  const offset = circumference * (1 - clamped / 100);
  return `<span class="ring ${tone || ''}" role="img" aria-label="${esc(centerLabel)} ${esc(subLabel || '')}"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="ring-grad-${tone || 'cyan'}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset=".55" stop-color="#2dd4bf"/><stop offset="1" stop-color="#7c6cff"/></linearGradient></defs><circle class="ring-track" cx="60" cy="60" r="52"/><circle class="ring-value" cx="60" cy="60" r="52" stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/></svg><span class="ring-center"><b>${esc(centerLabel)}</b><small>${esc(subLabel || '')}</small></span></span>`;
}

function personalPage() {
  ensureFamilyData();
  const monthKey = state.familyMonth;
  const summary = monthSummary(monthKey);
  const family = familyData();
  const isAdmin = state.user.role === 'admin';
  const negative = summary.plannedBalance < 0;
  const goalPercent = family.monthlyGoal > 0 ? Math.round(summary.spentTotal / family.monthlyGoal * 100) : 0;
  const visibleExpenses = summary.expenses.filter(expense => state.familyPersonFilter === 'all' || expense.person === state.familyPersonFilter);
  const currentMonthKey = monthKeyOf(new Date());
  const windowStart = monthKey > currentMonthKey ? monthKey : currentMonthKey;
  const yearMonths = Array.from({ length: 12 }, (_, index) => addMonths(windowStart, index));
  const essentialExpected = categoryComparison(monthKey).filter(row => row.group === 'essenciais').reduce((sum, row) => sum + row.expected, 0);
  const reserveTarget = essentialExpected * Number(family.reserve.monthsTarget || 6);
  const reserveRemaining = Math.max(0, reserveTarget - Number(family.reserve.current || 0));
  const reserveMonths = family.reserve.monthly > 0 ? Math.ceil(reserveRemaining / family.reserve.monthly) : null;
  const sortedDebts = [...family.debts].sort((a, b) => Number(b.rate || 0) - Number(a.rate || 0));
  const periodicMonthly = family.periodic.reduce((sum, item) => sum + Number(item.amount || 0) / 12, 0);

  return `<section class="personal-banner"><div><span class="eyebrow eyebrow-light">ÁREA PARTICULAR DO CASAL</span><h1>Planejamento financeiro da família</h1><p>Receitas, compromissos e saldo previsto do mês — separados das contas e obras da empresa. “Antes de construir, é necessário calcular” (Lucas 14:28).</p></div><span class="personal-badge">${icon('lock','icon icon-sm')} Dados pessoais</span></section>

  <section class="family-month-bar">
    <button class="secondary-button" data-family-action="prev-month" aria-label="Mês anterior">${icon('chevronLeft')}</button>
    <div><h2>${monthLabel(monthKey)}</h2><small>${monthKey === monthKeyOf(new Date()) ? 'Mês atual' : 'Navegando no planejamento'}</small></div>
    <button class="secondary-button" data-family-action="next-month" aria-label="Próximo mês">${icon('chevronRight')}</button>
    <button class="secondary-button" data-family-action="this-month">Hoje</button>
    <span class="family-month-spacer"></span>
    <button class="voice-inline-button" data-voice-start="familia">${icon('mic','icon icon-sm')} Falar lançamento</button><button class="scan-inline-button" data-receipt-ai-open="familia">${icon('camera','icon icon-sm')} Ler nota com IA</button><button class="primary-button small-primary" data-family-action="new-income">${icon('plus','icon icon-sm')} Receita</button>
    <button class="primary-button small-primary" data-family-action="new-commitment">${icon('plus','icon icon-sm')} Compromisso</button>
    <button class="secondary-button" data-family-action="new-expense">${icon('plus','icon icon-sm')} Gasto avulso</button>
    <button class="secondary-button" data-family-action="plan-settings">Ajustes do plano</button>
    ${isAdmin ? '<button class="secondary-button" data-action="manage-family">Acesso da Amanda</button>' : ''}
  </section>

  ${negative ? `<section class="family-alert" role="alert"><b>${icon('alert','icon icon-sm')} Saldo previsto negativo em ${monthLabel(monthKey)}: ${currency(summary.plannedBalance)}</b><span>Os compromissos previstos superam as receitas previstas em ${currency(Math.abs(summary.plannedBalance))}. Ajuste valores, prazos ou receitas antes do mês apertar.</span></section>` : ''}

  <section class="family-hero ${negative ? 'negative' : 'positive'}">
    <div class="family-hero-main">
      <span class="eyebrow eyebrow-light">SALDO PREVISTO · ${monthLabel(monthKey).toUpperCase()}</span>
      <strong class="family-hero-value">${currency(summary.plannedBalance)}</strong>
      <p class="family-hero-status">${negative ? icon('alert','icon icon-sm') + ' Atenção: neste mês sai mais do que entra. Ajuste antes de apertar.' : icon('check','icon icon-sm') + ' O mês fecha no positivo. Continue assim, com fidelidade.'}</p>
      <div class="command-hero-chips">
        <span>${icon('trendUp','icon icon-sm')} Entra ${currency(summary.incomeExpected)}</span>
        <span>${icon('trendDown','icon icon-sm')} Sai ${currency(summary.commitmentExpected)}</span>
        <span>${icon('wallet','icon icon-sm')} Realizado ${currency(summary.realizedBalance)}</span>
      </div>
    </div>
    <div class="family-hero-ring">
      ${ringSVG(summary.incomeExpected > 0 ? summary.commitmentExpected / summary.incomeExpected * 100 : 0, (summary.incomeExpected > 0 ? Math.round(summary.commitmentExpected / summary.incomeExpected * 100) : 0) + '%', 'da renda comprometida', negative ? 'tone-red' : '')}
      <small>compromissos sobre receitas previstas</small>
    </div>
  </section>

  <section class="metrics-grid personal-metrics family-metrics-3">
    <article class="metric-card"><div class="metric-top"><span>RECEITAS</span><span class="metric-icon green">${icon('trendUp')}</span></div><strong>${currency(summary.incomeExpected)}</strong><small>Previsto no mês</small><small>Recebido: <b>${currency(summary.incomeReceived)}</b></small></article>
    <article class="metric-card"><div class="metric-top"><span>COMPROMISSOS</span><span class="metric-icon red">${icon('trendDown')}</span></div><strong>${currency(summary.commitmentExpected)}</strong><small>Previsto no mês</small><small>Pago: <b>${currency(summary.commitmentPaid)}</b> · Avulsos: <b>${currency(summary.expenseTotal)}</b></small></article>
    <article class="metric-card"><div class="metric-top"><span>META MENSAL DE GASTOS</span><span class="metric-icon">${icon('target')}</span></div><strong>${currency(family.monthlyGoal)}</strong><small>${currency(summary.spentTotal)} gastos (${goalPercent}% da meta) · <button class="family-inline-link" data-family-action="plan-settings">editar meta</button></small>${progressBar(summary.spentTotal, family.monthlyGoal, summary.spentTotal > family.monthlyGoal)}</article>
  </section>

  <section class="split-2 family-split">
    <article class="card"><div class="card-title-row"><div><h2>Receitas do mês</h2><p>Por fonte e pessoa: previsto e recebido.</p></div><button class="secondary-button" data-family-action="new-income">${icon('plus','icon icon-sm')} Receita</button></div>
      ${summary.incomes.length ? `<div class="family-list">${summary.incomes.map(income => `<div class="family-row"><div class="family-row-main"><b>${esc(income.description || income.source)}</b><small>${esc(income.source)} · ${esc(income.person)}</small></div><div class="family-row-values"><b class="amount-positive">${currency(income.expected)}</b><small>${Number(income.received) > 0 ? `recebido ${currency(income.received)}` : 'a receber'}</small></div><div class="family-row-actions"><button class="secondary-button family-mini" data-family-action="toggle-income" data-id="${income.id}" title="Marcar recebida / desfazer">${Number(income.received) > 0 ? icon('undo','icon icon-sm') : icon('check','icon icon-sm') + ' Recebi'}</button><button class="secondary-button family-mini" data-family-action="edit-income" data-id="${income.id}">Editar</button><button class="secondary-button family-mini danger" data-family-action="delete-income" data-id="${income.id}">Excluir</button></div></div>`).join('')}</div>` : '<div class="page-empty"><b>Nenhuma receita prevista neste mês.</b>Cadastre salário, comissão, vendas e outras rendas.</div>'}
    </article>

    <article class="card"><div class="card-title-row"><div><h2>Compromissos do mês</h2><p>Recorrentes todo mês. Ajuste o valor deste mês sem mudar os próximos.</p></div><button class="secondary-button" data-family-action="new-commitment">${icon('plus','icon icon-sm')} Novo</button></div>
      ${summary.commitments.length ? `<div class="family-list">${summary.commitments.map(({ commitment, entry }) => `<div class="family-row ${entry.paid ? 'is-paid' : ''}"><div class="family-row-main"><b>${esc(commitment.name)}</b><small>${esc(commitment.category)} · vence dia ${commitment.dueDay} · ${esc(commitment.person || 'Família')}</small></div><div class="family-row-values"><b>${currency(entry.expected)}</b><small>${entry.paid ? `pago ${currency(entry.paidAmount !== null ? entry.paidAmount : entry.expected)}` : 'previsto'}</small></div><div class="family-row-actions"><button class="secondary-button family-mini" data-family-action="toggle-commitment" data-id="${commitment.id}">${entry.paid ? icon('undo','icon icon-sm') + ' Desfazer' : icon('check','icon icon-sm') + ' Pagar'}</button><button class="secondary-button family-mini" data-family-action="month-value" data-id="${commitment.id}">Valor do mês</button><button class="secondary-button family-mini" data-family-action="edit-commitment" data-id="${commitment.id}">Editar</button><button class="secondary-button family-mini danger" data-family-action="delete-commitment" data-id="${commitment.id}">Excluir</button></div></div>`).join('')}</div>` : '<div class="page-empty"><b>Nenhum compromisso ativo neste mês.</b>Adicione os compromissos recorrentes da família.</div>'}
    </article>
  </section>

  <section class="split-2 family-split">
    <article class="card"><div class="card-title-row"><div><h2>Previsto × realizado por categoria</h2><p>Realizado = compromissos pagos + gastos avulsos da categoria.</p></div></div>
      ${categoryComparison(monthKey).length ? `<div class="family-compare">${categoryComparison(monthKey).map(row => `<div class="family-compare-row"><div class="family-compare-head"><span>${esc(row.category)}</span><b>${currency(row.realized)} <small>de ${currency(row.expected)}</small></b></div>${progressBar(row.realized, row.expected, row.expected > 0 && row.realized > row.expected)}</div>`).join('')}</div>` : '<div class="page-empty">Sem categorias com valores neste mês.</div>'}
    </article>

    <article class="card"><div class="card-title-row"><div><h2>Orçamento por percentuais</h2><p>Sugestão do planejamento (editável, não é regra): percentual sobre as receitas previstas.</p></div><button class="secondary-button" data-family-action="plan-settings">Editar %</button></div>
      <div class="family-compare">${groupComparison(monthKey).map(group => `<div class="family-compare-row"><div class="family-compare-head"><span>${group.label} <small>(${group.percent}%)</small></span><b>${currency(group.realized)} <small>sugerido ${currency(group.suggested)}</small></b></div>${progressBar(group.realized, group.suggested, group.suggested > 0 && group.realized > group.suggested)}</div>`).join('')}</div>
    </article>
  </section>

  <article class="card family-year-card"><div class="card-title-row"><div><h2>Próximos 12 meses</h2><p>Saldo previsto mês a mês, um ano inteiro enxergado de uma vez. Toque em um mês para abrir o planejamento dele.</p></div></div>
    <div class="year-chart" role="group" aria-label="Gráfico do saldo previsto mês a mês">${(() => { const balances = yearMonths.map(key => monthSummary(key).plannedBalance); const maxAbs = Math.max(...balances.map(value => Math.abs(value)), 1); return yearMonths.map((key, index) => { const balance = balances[index]; const height = Math.max(6, Math.round(Math.abs(balance) / maxAbs * 100)); return `<button class="year-bar ${key === monthKey ? 'active' : ''} ${balance < 0 ? 'negative' : ''}" data-family-action="go-month" data-month="${key}" title="${monthLabel(key)}: ${currency(balance)}"><span class="year-bar-value">${balance < 0 ? '-' + Math.abs(Math.round(balance)).toLocaleString('pt-BR') : ''}</span><span class="year-bar-track"><i style="height:${height}%"></i></span><span class="year-bar-label">${monthShortLabel(key).replace('/', '<span class="year-bar-year">/')}</span></span></button>`; }).join(''); })()}</div>
    <div class="family-year-grid">${yearMonths.map(key => { const item = monthSummary(key); return `<button class="family-year-month ${key === monthKey ? 'active' : ''} ${item.plannedBalance < 0 ? 'negative' : ''}" data-family-action="go-month" data-month="${key}"><span>${monthShortLabel(key)}</span><b>${currency(item.plannedBalance)}</b><small>entra ${currency(item.incomeExpected)} · sai ${currency(item.commitmentExpected)}</small></button>`; }).join('')}</div>
  </article>

  <section class="page-heading compact-heading"><div><h2>Gastos avulsos de ${monthLabel(monthKey)}</h2><p>Lançamentos fora dos compromissos recorrentes.</p></div><div class="button-row"><button class="primary-button small-primary" data-family-action="new-expense">${icon('plus','icon icon-sm')} Registrar gasto</button></div></section>
  <section class="filters"><select id="personal-person-filter" class="select-field"><option value="all" ${state.familyPersonFilter === 'all' ? 'selected' : ''}>Quem gastou: todos</option><option value="Cleber" ${state.familyPersonFilter === 'Cleber' ? 'selected' : ''}>Somente Cleber</option><option value="Amanda" ${state.familyPersonFilter === 'Amanda' ? 'selected' : ''}>Somente Amanda</option></select></section>
  <article class="card data-table-card"><div class="data-table-wrap"><table class="data-table"><thead><tr><th>DATA</th><th>DESCRIÇÃO</th><th>LANÇADO POR</th><th>CATEGORIA</th><th>PAGAMENTO</th><th>VALOR</th><th>AÇÕES</th></tr></thead><tbody id="personal-table-body">${personalRows(visibleExpenses)}</tbody></table></div>${visibleExpenses.length ? '' : '<div class="page-empty">Nenhum gasto avulso neste mês com esse filtro.</div>'}</article>

  <section class="page-heading compact-heading"><div><h2>Reserva, metas e dívidas</h2><p>Preparação para imprevistos e objetivos da família, sem pressa e sem dívida cara.</p></div></section>
  <section class="family-phase2-grid">
    <article class="card"><div class="card-title-row"><div><h2>Reserva de emergência</h2><p>Meta de ${family.reserve.monthsTarget} meses das despesas essenciais previstas (${currency(essentialExpected)}/mês).</p></div><button class="secondary-button" data-family-action="reserve-settings">Ajustar</button></div>
      <div class="reserve-head">${ringSVG(reserveTarget > 0 ? Number(family.reserve.current || 0) / reserveTarget * 100 : 0, (reserveTarget > 0 ? Math.round(Number(family.reserve.current || 0) / reserveTarget * 100) : 0) + '%', 'da reserva', 'tone-gold')}<div class="family-big-value">${currency(family.reserve.current)} <small>de ${currency(reserveTarget)}</small></div></div>
      ${progressBar(Number(family.reserve.current || 0), reserveTarget, false)}
      <p class="family-note">${reserveRemaining <= 0 ? 'Reserva atingida. Parabéns pela fidelidade no pouco e no muito.' : family.reserve.monthly > 0 ? `Guardando ${currency(family.reserve.monthly)}/mês, faltam cerca de ${reserveMonths} ${reserveMonths === 1 ? 'mês' : 'meses'} — previsão: ${monthLabel(addMonths(monthKey, reserveMonths))}.` : 'Defina quanto guardar por mês em “Ajustar” para ver a previsão.'}</p>
    </article>

    <article class="card"><div class="card-title-row"><div><h2>Metas da família</h2><p>Objetivo, valor, prazo e aporte mensal calculado.</p></div><button class="secondary-button" data-family-action="new-goal">${icon('plus','icon icon-sm')} Meta</button></div>
      ${family.goals.length ? `<div class="family-list">${family.goals.map(goal => { const remaining = Math.max(0, Number(goal.target || 0) - Number(goal.saved || 0)); const monthsLeft = goal.deadline ? Math.max(1, (parseMonthKey(goal.deadline).year - parseMonthKey(monthKey).year) * 12 + parseMonthKey(goal.deadline).month - parseMonthKey(monthKey).month) : null; const needed = monthsLeft ? remaining / monthsLeft : Number(goal.monthly || 0); return `<div class="family-row"><div class="family-row-main"><b>${esc(goal.name)}</b><small>${currency(goal.saved)} de ${currency(goal.target)}${goal.deadline ? ` · até ${monthLabel(goal.deadline)}` : ''} · aporte sugerido ${currency(needed)}/mês</small>${progressBar(Number(goal.saved || 0), Number(goal.target || 0), false)}</div><div class="family-row-actions"><button class="secondary-button family-mini" data-family-action="edit-goal" data-id="${goal.id}">Editar</button><button class="secondary-button family-mini danger" data-family-action="delete-goal" data-id="${goal.id}">Excluir</button></div></div>`; }).join('')}</div>` : '<div class="page-empty"><b>Nenhuma meta ainda.</b>Ex.: viagem em família, quitar dívida, trocar o carro.</div>'}
    </article>

    <article class="card"><div class="card-title-row"><div><h2>Dívidas</h2><p>Ordenadas da mais cara para a mais barata (maior juros primeiro).</p></div><button class="secondary-button" data-family-action="new-debt">${icon('plus','icon icon-sm')} Dívida</button></div>
      ${sortedDebts.length ? `<div class="family-list">${sortedDebts.map((debt, index) => { const months = Number(debt.installment) > 0 ? Math.ceil(Number(debt.balance || 0) / Number(debt.installment)) : null; return `<div class="family-row"><div class="family-row-main"><b>${index + 1}. ${esc(debt.name)}</b><small>Saldo ${currency(debt.balance)} · juros ${Number(debt.rate || 0).toLocaleString('pt-BR')}%/mês · parcela ${currency(debt.installment)}${months ? ` · cerca de ${months} parcelas (sem contar juros futuros)` : ''}</small></div><div class="family-row-actions"><button class="secondary-button family-mini" data-family-action="edit-debt" data-id="${debt.id}">Editar</button><button class="secondary-button family-mini danger" data-family-action="delete-debt" data-id="${debt.id}">Excluir</button></div></div>`; }).join('')}</div>` : '<div class="page-empty"><b>Nenhuma dívida cadastrada.</b>Se houver cartão, empréstimo ou financiamento, cadastre para priorizar.</div>'}
    </article>

    <article class="card"><div class="card-title-row"><div><h2>Despesas periódicas</h2><p>IPVA, IPTU, seguros e afins provisionados mês a mês — despesa previsível não é surpresa.</p></div><button class="secondary-button" data-family-action="new-periodic">${icon('plus','icon icon-sm')} Periódica</button></div>
      ${family.periodic.length ? `<div class="family-list">${family.periodic.map(item => `<div class="family-row"><div class="family-row-main"><b>${esc(item.name)}</b><small>${currency(item.amount)} por ano · vence em ${MONTH_NAMES_PT[Number(item.dueMonth || 1) - 1]} · provisionar ${currency(Number(item.amount || 0) / 12)}/mês</small></div><div class="family-row-actions"><button class="secondary-button family-mini danger" data-family-action="delete-periodic" data-id="${item.id}">Excluir</button></div></div>`).join('')}</div><p class="family-note">Total a provisionar: <b>${currency(periodicMonthly)}/mês</b>.</p>` : '<div class="page-empty"><b>Nenhuma despesa periódica.</b>Cadastre IPVA, IPTU, seguros e material escolar.</div>'}
    </article>
  </section>`;
}

function personalRows(expenses) {
  return expenses.map(expense => `<tr><td>${esc(expense.dateISO ? dateLabelFromISO(expense.dateISO) : expense.date)}</td><td class="description-cell"><b>${esc(expense.description)}</b><small>Despesa particular</small></td><td><span class="person-chip ${expense.person === 'Amanda' ? 'amanda' : ''}">${expense.person === 'Amanda' ? 'AM' : 'CM'} ${esc(expense.person)}</span></td><td><span class="category-tag">${esc(expense.category)}</span></td><td>${esc(expense.payment)}</td><td class="amount-negative">- ${currency(expense.amount)}</td><td><div class="family-row-actions"><button class="secondary-button family-mini" data-family-action="edit-expense" data-id="${expense.id}">Editar</button><button class="secondary-button family-mini danger" data-family-action="delete-expense" data-id="${expense.id}">Excluir</button></div></td></tr>`).join('');
}

function familyFormModal(title, subtitle, formId, fieldsHtml, submitLabel) {
  openModal(`<div class="modal-head"><div><h2>${title}</h2><p>${subtitle}</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div><form id="${formId}"><div class="form-grid">${fieldsHtml}</div><div class="modal-footer"><button type="button" class="secondary-button" data-close-modal>Cancelar</button><button class="primary-button small-primary" type="submit">${submitLabel}</button></div></form>`);
  return document.getElementById(formId);
}

function incomeModal(incomeId) {
  const income = familyData().incomes.find(item => item.id === Number(incomeId));
  const form = familyFormModal(income ? 'Editar receita' : 'Nova receita', 'Receita prevista e recebida da família, separada das obras.', 'family-income-form', `
    <label>Quem recebe<select name="person">${personOptions(income?.person || (state.user.role === 'personal' ? 'Amanda' : 'Cleber'), false)}</select></label>
    <label>Fonte<select name="source">${INCOME_SOURCES.map(source => `<option ${source === income?.source ? 'selected' : ''}>${source}</option>`).join('')}</select></label>
    <label class="full">Descrição<input name="description" value="${esc(income?.description || '')}" placeholder="Ex.: Salário, comissão do mês" required /></label>
    <label>Mês<input name="monthKey" type="month" value="${income?.monthKey || state.familyMonth}" required /></label>
    <label>Valor previsto (R$)<input name="expected" type="number" min="0" step="0.01" value="${income?.expected ?? ''}" required /></label>
    <label>Valor já recebido (R$)<input name="received" type="number" min="0" step="0.01" value="${income?.received ?? 0}" /></label>
    ${income ? '' : '<label class="family-check full"><input name="repeat" type="checkbox" /> Repetir esta receita nos próximos 11 meses (ano inteiro)</label>'}
  `, income ? 'Salvar receita' : 'Adicionar receita');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const base = { person: data.get('person'), source: data.get('source'), description: String(data.get('description')).trim(), monthKey: data.get('monthKey'), expected: parseAmount(data.get('expected')), received: parseAmount(data.get('received')) };
    if (income) Object.assign(income, base);
    else {
      const repeat = data.get('repeat') === 'on';
      const total = repeat ? 12 : 1;
      for (let index = 0; index < total; index += 1) {
        familyData().incomes.push({ id: Date.now() + index, ...base, monthKey: addMonths(base.monthKey, index), received: index === 0 ? base.received : 0 });
      }
    }
    state.familyMonth = base.monthKey;
    save(); closeModal(); render(); toast('Receita salva no planejamento da família.');
  });
}

function commitmentModal(commitmentId) {
  const commitment = familyData().commitments.find(item => item.id === Number(commitmentId));
  const form = familyFormModal(commitment ? 'Editar compromisso' : 'Novo compromisso recorrente', 'Ele se repete todo mês a partir do mês inicial. O valor de um mês específico pode ser ajustado em “Valor do mês”.', 'family-commitment-form', `
    <label class="full">Nome<input name="name" value="${esc(commitment?.name || '')}" placeholder="Ex.: Aluguel, mercado, dízimo/ofertas" required /></label>
    <label>Categoria<select name="category">${categoryOptions(commitment?.category || 'Outros')}</select></label>
    <label>Responsável<select name="person">${personOptions(commitment?.person || 'Família', true)}</select></label>
    <label>Valor mensal padrão (R$)<input name="defaultAmount" type="number" min="0" step="0.01" value="${commitment?.defaultAmount ?? ''}" required /></label>
    <label>Dia de vencimento<input name="dueDay" type="number" min="1" max="31" value="${commitment?.dueDay || 10}" required /></label>
    <label>A partir de<input name="startMonthKey" type="month" value="${commitment?.startMonthKey || state.familyMonth}" required /></label>
    <label class="family-check"><input name="active" type="checkbox" ${commitment?.active === false ? '' : 'checked'} /> Ativo</label>
  `, commitment ? 'Salvar compromisso' : 'Adicionar compromisso');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = { name: String(data.get('name')).trim(), category: data.get('category'), person: data.get('person'), defaultAmount: parseAmount(data.get('defaultAmount')), dueDay: Math.min(31, Math.max(1, Number(data.get('dueDay') || 10))), startMonthKey: data.get('startMonthKey'), active: data.get('active') === 'on' };
    if (commitment) Object.assign(commitment, values);
    else familyData().commitments.push({ id: Date.now(), ...values });
    save(); closeModal(); render(); toast('Compromisso salvo no planejamento da família.');
  });
}

function commitmentMonthModal(commitmentId) {
  const commitment = familyData().commitments.find(item => item.id === Number(commitmentId));
  if (!commitment) return;
  const entry = commitmentEntry(commitment, state.familyMonth);
  const form = familyFormModal(`Valor de ${monthLabel(state.familyMonth)}`, `${esc(commitment.name)} — este ajuste vale só para este mês, sem mudar o valor padrão dos próximos.`, 'family-month-value-form', `
    <label>Valor previsto neste mês (R$)<input name="expected" type="number" min="0" step="0.01" value="${entry.expected}" required /></label>
    <label>Valor pago (R$)<input name="paidAmount" type="number" min="0" step="0.01" value="${entry.paidAmount ?? entry.expected}" /></label>
    <label class="family-check full"><input name="paid" type="checkbox" ${entry.paid ? 'checked' : ''} /> Já foi pago neste mês</label>
  `, 'Salvar valor do mês');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const paid = data.get('paid') === 'on';
    setCommitmentEntry(commitment.id, state.familyMonth, { expected: parseAmount(data.get('expected')), paid, paidAmount: paid ? parseAmount(data.get('paidAmount')) : null });
    save(); closeModal(); render(); toast('Valor do mês atualizado.');
  });
}

function personalExpenseModal(expenseId) {
  const expense = (state.data.personalExpenses || []).find(item => item.id === Number(expenseId));
  const defaultDate = expense?.dateISO || (state.familyMonth === monthKeyOf(new Date()) ? todayISO() : `${state.familyMonth}-01`);
  const form = familyFormModal(expense ? 'Editar gasto pessoal' : 'Registrar gasto pessoal', 'Este lançamento fica apenas na área financeira particular, separado das obras.', 'personal-expense-form', `
    <label>Valor do gasto (R$)<input name="amount" type="number" min="0" step="0.01" value="${expense?.amount ?? ''}" placeholder="Ex.: 150,00" required /></label>
    <label>Categoria<select name="category">${categoryOptions(LEGACY_CATEGORY_MAP[expense?.category] || expense?.category || 'Mercado')}</select></label>
    <label class="full">Descrição<input name="description" value="${esc(expense?.description || '')}" placeholder="Ex.: Mercado, conta de água, farmácia" required /></label>
    <label>Data<input name="dateISO" type="date" value="${defaultDate}" required /></label>
    <label>Forma de pagamento<select name="payment">${['Pix', 'Dinheiro', 'Cartão pessoal', 'Débito automático', 'Boleto'].map(payment => `<option ${payment === expense?.payment ? 'selected' : ''}>${payment}</option>`).join('')}</select></label>
    <label>Quem realizou<select name="person">${personOptions(expense?.person || (state.user.role === 'personal' ? 'Amanda' : 'Cleber'), false)}</select></label>
    <div class="voice-note full"><b class="voice-note-icon">${icon('lock')}</b><span><b>Separação garantida:</b> nenhum gasto lançado aqui aparece no financeiro das obras.</span></div>
  `, expense ? 'Salvar gasto' : 'Salvar gasto pessoal');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const dateISO = data.get('dateISO');
    const values = { person: data.get('person'), amount: parseAmount(data.get('amount')), category: data.get('category'), description: String(data.get('description')).trim(), payment: data.get('payment'), dateISO, date: dateLabelFromISO(dateISO), monthKey: String(dateISO).slice(0, 7) };
    if (expense) Object.assign(expense, values);
    else state.data.personalExpenses.unshift({ id: Date.now(), ...values });
    state.familyMonth = values.monthKey;
    save(); closeModal(); render(); toast('Gasto pessoal salvo separadamente.');
  });
}

function planSettingsModal() {
  const family = familyData();
  const form = familyFormModal('Ajustes do plano', 'Meta mensal e percentuais sugeridos do orçamento. São sugestões editáveis para adaptar à realidade da família, não uma regra travada.', 'family-plan-form', `
    <label class="full">Meta mensal de gastos (R$)<input name="monthlyGoal" type="number" min="0" step="0.01" value="${family.monthlyGoal}" required /></label>
    ${FAMILY_GROUPS.map(group => `<label>${group.label} (%)<input name="pct-${group.key}" type="number" min="0" max="100" step="0.5" value="${family.percentages[group.key] ?? 0}" /></label>`).join('')}
    <p class="family-note full">Exemplo do planejamento: essenciais 50%, igreja 10%, reserva 10%, metas 10%, lazer 10%, outras 10%. Ajuste sem culpa quando a renda não cobrir o básico.</p>
  `, 'Salvar ajustes');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    family.monthlyGoal = parseAmount(data.get('monthlyGoal'));
    FAMILY_GROUPS.forEach(group => { family.percentages[group.key] = Math.max(0, Number(data.get(`pct-${group.key}`) || 0)); });
    save(); closeModal(); render(); toast('Ajustes do plano salvos.');
  });
}

function reserveModal() {
  const reserve = familyData().reserve;
  const form = familyFormModal('Reserva de emergência', 'Referência comum: 3 a 6 meses das despesas essenciais guardadas, em lugar seguro e disponível.', 'family-reserve-form', `
    <label>Valor já guardado (R$)<input name="current" type="number" min="0" step="0.01" value="${reserve.current}" required /></label>
    <label>Guardar por mês (R$)<input name="monthly" type="number" min="0" step="0.01" value="${reserve.monthly}" required /></label>
    <label class="full">Meta de meses de despesas essenciais<select name="monthsTarget">${[3, 4, 5, 6, 9, 12].map(months => `<option value="${months}" ${Number(reserve.monthsTarget) === months ? 'selected' : ''}>${months} meses</option>`).join('')}</select></label>
  `, 'Salvar reserva');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    familyData().reserve = { current: parseAmount(data.get('current')), monthly: parseAmount(data.get('monthly')), monthsTarget: Number(data.get('monthsTarget')) };
    save(); closeModal(); render(); toast('Reserva atualizada.');
  });
}

function goalModal(goalId) {
  const goal = familyData().goals.find(item => item.id === Number(goalId));
  const form = familyFormModal(goal ? 'Editar meta' : 'Nova meta da família', 'Toda meta precisa de objetivo, valor e prazo. O aporte mensal é calculado para vocês.', 'family-goal-form', `
    <label class="full">Objetivo<input name="name" value="${esc(goal?.name || '')}" placeholder="Ex.: Viagem em família" required /></label>
    <label>Valor da meta (R$)<input name="target" type="number" min="0" step="0.01" value="${goal?.target ?? ''}" required /></label>
    <label>Já guardado (R$)<input name="saved" type="number" min="0" step="0.01" value="${goal?.saved ?? 0}" /></label>
    <label class="full">Prazo (mês)<input name="deadline" type="month" value="${goal?.deadline || addMonths(state.familyMonth, 12)}" /></label>
  `, goal ? 'Salvar meta' : 'Adicionar meta');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = { name: String(data.get('name')).trim(), target: parseAmount(data.get('target')), saved: parseAmount(data.get('saved')), deadline: data.get('deadline') };
    if (goal) Object.assign(goal, values);
    else familyData().goals.push({ id: Date.now(), ...values });
    save(); closeModal(); render(); toast('Meta salva. Guardar antes é melhor que dever depois.');
  });
}

function debtModal(debtId) {
  const debt = familyData().debts.find(item => item.id === Number(debtId));
  const form = familyFormModal(debt ? 'Editar dívida' : 'Nova dívida', 'Relacione saldo, juros e parcela. A lista ordena da mais cara para a mais barata.', 'family-debt-form', `
    <label class="full">Nome da dívida<input name="name" value="${esc(debt?.name || '')}" placeholder="Ex.: Cartão de crédito, empréstimo" required /></label>
    <label>Saldo devedor (R$)<input name="balance" type="number" min="0" step="0.01" value="${debt?.balance ?? ''}" required /></label>
    <label>Juros (% ao mês)<input name="rate" type="number" min="0" step="0.01" value="${debt?.rate ?? ''}" placeholder="Ex.: 8" /></label>
    <label class="full">Parcela mensal (R$)<input name="installment" type="number" min="0" step="0.01" value="${debt?.installment ?? ''}" /></label>
  `, debt ? 'Salvar dívida' : 'Adicionar dívida');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = { name: String(data.get('name')).trim(), balance: parseAmount(data.get('balance')), rate: Number(String(data.get('rate')).replace(',', '.')) || 0, installment: parseAmount(data.get('installment')) };
    if (debt) Object.assign(debt, values);
    else familyData().debts.push({ id: Date.now(), ...values });
    save(); closeModal(); render(); toast('Dívida salva e priorizada pelos juros.');
  });
}

function periodicModal() {
  const form = familyFormModal('Nova despesa periódica', 'Despesa anual previsível provisionada mês a mês: valor anual dividido por 12.', 'family-periodic-form', `
    <label class="full">Nome<input name="name" placeholder="Ex.: IPVA, IPTU, seguro, material escolar" required /></label>
    <label>Valor anual (R$)<input name="amount" type="number" min="0" step="0.01" required /></label>
    <label>Mês de vencimento<select name="dueMonth">${MONTH_NAMES_PT.map((name, index) => `<option value="${index + 1}">${name}</option>`).join('')}</select></label>
  `, 'Adicionar despesa periódica');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    familyData().periodic.push({ id: Date.now(), name: String(data.get('name')).trim(), amount: parseAmount(data.get('amount')), dueMonth: Number(data.get('dueMonth')) });
    save(); closeModal(); render(); toast('Despesa periódica provisionada no plano.');
  });
}

function confirmDelete(message, action) {
  if (window.confirm(message)) { action(); save(); render(); toast('Excluído do planejamento da família.'); }
}

function bindFamilyEvents() {
  if (state.page !== 'pessoal') return;
  const family = familyData();
  const on = (action, handler) => root.querySelectorAll(`[data-family-action="${action}"]`).forEach(button => button.addEventListener('click', () => handler(button)));
  on('prev-month', () => { state.familyMonth = addMonths(state.familyMonth, -1); render(); });
  on('next-month', () => { state.familyMonth = addMonths(state.familyMonth, 1); render(); });
  on('this-month', () => { state.familyMonth = monthKeyOf(new Date()); render(); });
  on('go-month', button => { state.familyMonth = button.dataset.month; render(); });
  on('new-income', () => incomeModal());
  on('edit-income', button => incomeModal(button.dataset.id));
  on('delete-income', button => confirmDelete('Excluir esta receita do planejamento?', () => { family.incomes = family.incomes.filter(item => item.id !== Number(button.dataset.id)); }));
  on('toggle-income', button => {
    const income = family.incomes.find(item => item.id === Number(button.dataset.id));
    if (income) { income.received = Number(income.received) > 0 ? 0 : Number(income.expected || 0); save(); render(); }
  });
  on('new-commitment', () => commitmentModal());
  on('edit-commitment', button => commitmentModal(button.dataset.id));
  on('delete-commitment', button => confirmDelete('Excluir este compromisso recorrente de todos os meses?', () => { family.commitments = family.commitments.filter(item => item.id !== Number(button.dataset.id)); }));
  on('month-value', button => commitmentMonthModal(button.dataset.id));
  on('toggle-commitment', button => {
    const commitment = family.commitments.find(item => item.id === Number(button.dataset.id));
    if (!commitment) return;
    const entry = commitmentEntry(commitment, state.familyMonth);
    setCommitmentEntry(commitment.id, state.familyMonth, entry.paid ? { paid: false, paidAmount: null } : { paid: true, paidAmount: entry.expected });
    save(); render(); toast(entry.paid ? 'Pagamento desfeito neste mês.' : 'Compromisso marcado como pago.');
  });
  on('new-expense', () => personalExpenseModal());
  on('edit-expense', button => personalExpenseModal(button.dataset.id));
  on('delete-expense', button => confirmDelete('Excluir este gasto pessoal?', () => { state.data.personalExpenses = state.data.personalExpenses.filter(item => item.id !== Number(button.dataset.id)); }));
  on('plan-settings', () => planSettingsModal());
  on('reserve-settings', () => reserveModal());
  on('new-goal', () => goalModal());
  on('edit-goal', button => goalModal(button.dataset.id));
  on('delete-goal', button => confirmDelete('Excluir esta meta?', () => { family.goals = family.goals.filter(item => item.id !== Number(button.dataset.id)); }));
  on('new-debt', () => debtModal());
  on('edit-debt', button => debtModal(button.dataset.id));
  on('delete-debt', button => confirmDelete('Excluir esta dívida da lista?', () => { family.debts = family.debts.filter(item => item.id !== Number(button.dataset.id)); }));
  on('new-periodic', () => periodicModal());
  on('delete-periodic', button => confirmDelete('Excluir esta despesa periódica?', () => { family.periodic = family.periodic.filter(item => item.id !== Number(button.dataset.id)); }));
  const personFilter = document.getElementById('personal-person-filter');
  if (personFilter) personFilter.addEventListener('change', event => { state.familyPersonFilter = event.target.value; render(); });
}

ensureFamilyData();


function applyUserAccess() {
  const isAdmin = state.user.role === 'admin';
  const nav = document.querySelector('.nav-list');
  const bottom = document.querySelector('.sidebar-bottom');
  nav.innerHTML = isAdmin
    ? `<button class="nav-item" data-page="dashboard"><span class="nav-icon">${icon('grid')}</span> Visão geral</button>
       <button class="nav-item" data-page="obras"><span class="nav-icon">${icon('building')}</span> Minhas obras</button>
       <button class="nav-item" data-page="agenda"><span class="nav-icon">${icon('calendar')}</span> Agenda inteligente</button>
       <button class="nav-item" data-page="orcamentos"><span class="nav-icon">${icon('file')}</span> Orçamentos</button>
       <button class="nav-item" data-page="calculadora"><span class="nav-icon">${icon('calculator')}</span> Calculadora de obra</button>
       <button class="nav-item" data-page="despesas"><span class="nav-icon">${icon('receipt')}</span> Despesas profissionais</button>
       <button class="nav-item" data-page="relatorios"><span class="nav-icon">${icon('chart')}</span> Relatórios</button>
       <button class="nav-item personal-nav" data-page="pessoal"><span class="nav-icon">${icon('users')}</span> Financeiro pessoal</button>`
    : `<button class="nav-item" data-page="pessoal"><span class="nav-icon">${icon('users')}</span> Planejamento da família</button>`;
  bottom.innerHTML = isAdmin
    ? `<button class="nav-item" data-page="configuracoes"><span class="nav-icon">${icon('settings')}</span> Configurações</button><div class="help-card"><span class="help-icon">${icon('help')}</span><div><b>Precisa de ajuda?</b><small>Fale com o suporte</small></div></div><div class="app-version">Tríade Obras · ${APP_VERSION}</div>`
    : `<div class="personal-lock"><span class="personal-lock-icon">${icon('lock')}</span><div><b>Acesso pessoal</b><small>Você não vê dados de obras.</small></div></div><div class="help-card"><span class="help-icon">${icon('help')}</span><div><b>Precisa de ajuda?</b><small>Fale com o suporte</small></div></div><div class="app-version">Tríade Obras · ${APP_VERSION}</div>`;
  const bottomNav = document.getElementById('bottom-nav');
  if (bottomNav) {
    bottomNav.innerHTML = isAdmin
      ? `<button class="bottom-nav-item" data-bottom-page="dashboard"><span class="bottom-nav-icon">${icon('grid')}</span><small>Início</small></button>
         <button class="bottom-nav-item" data-bottom-page="obras"><span class="bottom-nav-icon">${icon('building')}</span><small>Obras</small></button>
         <button class="bottom-nav-item" data-bottom-page="agenda"><span class="bottom-nav-icon">${icon('calendar')}</span><small>Agenda</small></button>
         <button class="bottom-nav-item" data-bottom-page="pessoal"><span class="bottom-nav-icon">${icon('users')}</span><small>Família</small></button>
         <button class="bottom-nav-item" id="bottom-nav-more"><span class="bottom-nav-icon">${icon('settings')}</span><small>Mais</small></button>`
      : `<button class="bottom-nav-item" data-bottom-page="pessoal"><span class="bottom-nav-icon">${icon('users')}</span><small>Planejamento da família</small></button>
         <span class="bottom-nav-lock">${icon('lock','icon icon-sm')} Acesso pessoal</span>`;
    bottomNav.querySelectorAll('[data-bottom-page]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.bottomPage)));
    const more = document.getElementById('bottom-nav-more');
    if (more) more.addEventListener('click', () => { document.getElementById('sidebar').classList.add('open'); document.getElementById('mobile-overlay').classList.add('show'); });
  }
  document.querySelector('.avatar').textContent = state.user.initials;
  document.querySelector('.profile-copy b').textContent = state.user.name;
  document.querySelector('.profile-copy small').textContent = isAdmin ? 'Administrador' : 'Acesso pessoal';
  document.getElementById('profile-menu').innerHTML = `${isAdmin ? '<button data-page="configuracoes">Minha conta</button>' : ''}<button id="logout-button">Sair da demonstração</button>`;
  document.querySelectorAll('.nav-item[data-page]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.page)));
  document.getElementById('profile-menu').addEventListener('click', event => { if (event.target.dataset.page) navigate(event.target.dataset.page); });
  document.getElementById('logout-button').addEventListener('click', () => { document.getElementById('profile-menu').classList.add('hidden'); setLogged(false); });
}

function setLogged(logged) {
  state.isLogged = logged;
  localStorage.setItem('triade-session', String(logged));
  if (logged) localStorage.setItem('triade-user', JSON.stringify(state.user));
  else localStorage.removeItem('triade-user');
  document.getElementById('login-screen').classList.toggle('hidden', logged);
  document.getElementById('app-shell').classList.toggle('hidden', !logged);
  if (logged) {
    state.page = state.user.role === 'personal' ? 'pessoal' : 'dashboard';
    applyUserAccess();
    render();
  }
}

function statusClass(status) {
  return status === 'Atenção' ? 'amber' : status === 'Estourado' ? 'red' : 'green';
}

function render() {
  if (state.user.role === 'personal' && state.page !== 'pessoal') state.page = 'pessoal';
  document.getElementById('breadcrumb-main').textContent = pageLabels[state.page] || 'Obras';
  document.getElementById('breadcrumb-sub').textContent = state.page === 'obra-detalhe' ? projectById(state.selectedProjectId).name : '';
  document.querySelectorAll('.nav-item[data-page]').forEach(button => button.classList.toggle('active', button.dataset.page === state.page));
  document.querySelectorAll('.bottom-nav-item[data-bottom-page]').forEach(button => button.classList.toggle('active', button.dataset.bottomPage === state.page || (state.page === 'obra-detalhe' && button.dataset.bottomPage === 'obras')));
  const renderers = { dashboard: dashboardPage, obras: worksPage, agenda: agendaPage, 'obra-detalhe': workDetailPage, orcamentos: quotesPage, despesas: expensesPage, calculadora: calculatorPage, pessoal: personalPage, relatorios: reportsPage, configuracoes: settingsPage };
  root.innerHTML = renderers[state.page]();
  bindPageEvents();
}

function dashboardPage() {
  const totalBudget = state.data.projects.reduce((sum, project) => sum + project.budget, 0);
  const totalSpent = state.data.projects.reduce((sum, project) => sum + project.spent, 0);
  const recentProjects = state.data.projects.slice(0, 3);
  const spentPercent = totalBudget > 0 ? Math.round(totalSpent / totalBudget * 100) : 0;
  const maxProjectBudget = Math.max(...state.data.projects.map(project => project.budget), 1);
  return `
    <section class="page-heading">
      <div><span class="eyebrow">PAINEL DE CONTROLE</span><h1>Bom dia, Cleber.</h1><p>Acompanhe o que importa nas suas obras hoje.</p></div>
      <div class="button-row"><button class="secondary-button" data-action="report">${icon('download','icon icon-sm')} Exportar resumo</button><button class="voice-inline-button" data-voice-start="obra">${icon('mic','icon icon-sm')} Falar lançamento</button><button class="scan-inline-button" data-receipt-ai-open="obra">${icon('camera','icon icon-sm')} Ler nota com IA</button><button class="primary-button small-primary" data-action="new-expense">${icon('plus','icon icon-sm')} Registrar compra</button></div>
    </section>
    <section class="command-hero">
      <div class="command-hero-main">
        <span class="eyebrow eyebrow-light">CENTRO DE COMANDO</span>
        <h2>${currency(totalBudget - totalSpent)} <small>de saldo nas obras</small></h2>
        <p>${currency(totalSpent)} já investidos de ${currency(totalBudget)} contratados. Você enxerga o todo antes de decidir o próximo passo.</p>
        <div class="command-hero-chips"><span>${icon('building','icon icon-sm')} ${state.data.projects.length} obras ativas</span><span>${icon('alert','icon icon-sm')} 2 alertas nesta semana</span><span>${icon('check','icon icon-sm')} Metas em dia</span></div>
      </div>
      <div class="command-hero-side">
        ${ringSVG(spentPercent, spentPercent + '%', 'do orçamento usado', spentPercent >= 85 ? 'tone-red' : '')}
        <div class="command-bars">${state.data.projects.map(project => `<button class="command-bar-row" data-project="${project.id}"><span>${esc(project.name)}</span><span class="command-bar-track"><i style="width:${Math.round(project.budget / maxProjectBudget * 100)}%"></i></span><b>${project.progress}%</b></button>`).join('')}</div>
      </div>
    </section>
    <section class="metrics-grid">
      <article class="metric-card"><div class="metric-top"><span>VALOR EM OBRAS</span><span class="metric-icon">${icon('building')}</span></div><strong>${currency(totalBudget)}</strong><small><b>3 obras</b> em acompanhamento</small></article>
      <article class="metric-card"><div class="metric-top"><span>GASTO NO MÊS</span><span class="metric-icon red">${icon('trendDown')}</span></div><strong>R$ 24.862</strong><small><b>12,8%</b> abaixo do mês anterior</small></article>
      <article class="metric-card"><div class="metric-top"><span>SALDO PREVISTO</span><span class="metric-icon green">${icon('wallet')}</span></div><strong>${currency(totalBudget - totalSpent)}</strong><small>Considerando todos os contratos</small></article>
      <article class="metric-card"><div class="metric-top"><span>ALERTAS ATIVOS</span><span class="metric-icon red">${icon('alert')}</span></div><strong>02</strong><small><b>Atenção</b> necessária nesta semana</small></article>
    </section>
    <section class="dashboard-grid">
      <article class="card table-card"><div class="card-title-row"><div><h2>Obras em andamento</h2><p>Visão rápida do andamento físico e financeiro.</p></div><button class="card-link" data-go="obras">Ver todas ${icon('arrowRight','icon icon-sm')}</button></div><div><table class="project-table"><thead><tr><th>OBRA</th><th>ORÇAMENTO</th><th>GASTO</th><th>PROGRESSO</th><th>STATUS</th></tr></thead><tbody>${recentProjects.map(project => `<tr><td><button class="table-project-button" data-project="${project.id}">${esc(project.name)}<span class="project-address">${esc(project.address)}</span></button></td><td>${currency(project.budget)}</td><td>${currency(project.spent)}</td><td><div class="mini-progress"><i style="width:${project.progress}%"></i></div><span class="progress-label">${project.progress}%</span></td><td><span class="status ${statusClass(project.status)}">${project.status}</span></td></tr>`).join('')}</tbody></table></div></article>
      <aside class="card"><div class="card-title-row"><div><h2>Atenção nesta semana</h2><p>Itens que precisam de ação.</p></div></div><div class="alert-list"><div class="alert-item"><span class="alert-mark red">${icon('alert')}</span><div class="alert-copy"><b>Reforma Sala Comercial próxima do limite</b><span>84% do orçamento já foi utilizado.</span></div></div><div class="alert-item"><span class="alert-mark">${icon('clock')}</span><div class="alert-copy"><b>Prazo de compra se aproxima</b><span>Solicite as esquadrias até sexta-feira.</span></div></div><div class="alert-item"><span class="alert-mark">${icon('wallet')}</span><div class="alert-copy"><b>3 comprovantes pendentes</b><span>Adicione as notas das últimas compras.</span></div></div></div></aside>
    </section>
    <article class="card chart-card"><div class="card-title-row"><div><h2>Despesas por semana</h2><p>Fluxo de gastos nas obras em junho de 2026.</p></div><button class="card-link" data-go="relatorios">Abrir relatório ${icon('arrowRight','icon icon-sm')}</button></div><div class="chart-layout"><div class="chart-bars">${[40, 66, 45, 89, 58, 72, 52, 95, 67, 79, 50, 35].map((height, index) => `<div class="chart-bar ${index === 7 ? 'active' : ''}" style="height:${height}%"><span>${index % 2 ? '' : index + 1}</span></div>`).join('')}</div><div class="donut-wrap"><div class="donut"></div><div class="legend"><span><i></i>Material</span><span><i class="black"></i>Mão de obra</span><span><i class="gray"></i>Serviços</span><span><i class="amber"></i>Outros</span></div></div></div>
    </article>`;
}

function worksPage() {
  return `
    <section class="page-heading"><div><span class="eyebrow">ACOMPANHAMENTO</span><h1>Minhas obras</h1><p>Gerencie o andamento físico e financeiro de cada contrato.</p></div><div class="button-row"><button class="primary-button small-primary" data-action="new-work">${icon('plus','icon icon-sm')} Nova obra</button></div></section>
    <section class="filters"><input id="work-search" class="search-field" placeholder="Buscar por obra ou cliente" /><select class="select-field"><option>Todas as situações</option><option>Em andamento</option><option>Atenção</option></select><select class="select-field"><option>Mais recentes</option><option>Maior orçamento</option></select></section>
    <section id="work-grid" class="work-grid">${workCards(state.data.projects)}</section>`;
}

function workCards(projects) {
  if (!projects.length) return '<div class="page-empty"><b>Nenhuma obra encontrada.</b>Teste outro termo ou cadastre a próxima obra.</div>';
  return projects.map(project => `<article class="work-card"><div class="work-card-top ${project.tone}"><span class="status ${statusClass(project.status)}">${project.status}</span><span class="work-ring">${ringSVG(project.progress, project.progress + '%', 'concluído', project.status === 'Atenção' ? 'tone-amber' : '')}</span></div><div class="work-card-content"><h3>${esc(project.name)}</h3><p>${esc(project.client)} · ${esc(project.address)}</p><div class="work-values"><div><span>ORÇAMENTO</span><b>${currency(project.budget)}</b></div><div><span>GASTO ATUAL</span><b>${currency(project.spent)}</b></div></div><div class="work-card-bottom"><div><div class="mini-progress"><i style="width:${project.progress}%"></i></div><small>${project.progress}% concluído · prazo ${project.deadline}</small></div><button class="round-action" data-project="${project.id}" aria-label="Ver detalhes de ${esc(project.name)}">${icon('arrowRight','icon icon-sm')}</button></div></div></article>`).join('');
}

function workDetailPage() {
  const project = projectById(state.selectedProjectId);
  const projectExpenses = state.data.expenses.filter(expense => expense.projectId === project.id).slice(0, 4);
  const remaining = project.budget - project.spent;
  return `
  <section class="work-detail-head"><button class="back-button" data-go="obras">${icon('arrowLeft','icon icon-sm')} Voltar para obras</button><h1>${esc(project.name)}</h1><p>${esc(project.client)} · ${esc(project.address)}</p><div class="detail-tabs"><button class="active">Visão geral</button><button>Orçamento</button><button>Despesas</button><button>Documentos</button></div></section>
  <section class="metrics-grid" style="margin-top:16px"><article class="metric-card"><div class="metric-top"><span>ORÇAMENTO CONTRATADO</span><span class="metric-icon">${icon('wallet')}</span></div><strong>${currency(project.budget)}</strong><small>Contrato atualizado em 05 jun.</small></article><article class="metric-card"><div class="metric-top"><span>GASTO ATUAL</span><span class="metric-icon red">${icon('trendDown')}</span></div><strong>${currency(project.spent)}</strong><small>${project.progress}% da execução financeira</small></article><article class="metric-card"><div class="metric-top"><span>SALDO DISPONÍVEL</span><span class="metric-icon green">${icon('check')}</span></div><strong>${currency(remaining)}</strong><small>Para os próximos serviços</small></article><article class="metric-card"><div class="metric-top"><span>CONCLUSÃO FÍSICA</span><span class="metric-icon">${icon('wallet')}</span></div><strong>${project.progress}%</strong><small>Previsão: ${project.deadline}</small></article></section>
  <section class="split-2"><article class="card"><div class="card-title-row"><div><h2>Orçamento por categoria</h2><p>Previsto versus realizado até hoje.</p></div><button class="card-link" data-go="orcamentos">Editar orçamento</button></div><div class="budget-line"><b>Materiais<small>Revestimentos, elétrica e hidráulica</small></b><span>${currency(project.budget * .43)}</span><span>${currency(project.spent * .47)}</span><span class="status green">Dentro</span></div><div class="budget-line"><b>Mão de obra<small>Equipe, ajudantes e diária</small></b><span>${currency(project.budget * .36)}</span><span>${currency(project.spent * .34)}</span><span class="status green">Dentro</span></div><div class="budget-line"><b>Serviços e taxas<small>Fretes, caçamba e documentação</small></b><span>${currency(project.budget * .21)}</span><span>${currency(project.spent * .19)}</span><span class="status amber">Monitorar</span></div></article><article class="card"><div class="card-title-row"><div><h2>Movimentações recentes</h2><p>Últimos lançamentos desta obra.</p></div><button class="card-link" data-action="new-expense">${icon('plus','icon icon-sm')} Compra</button></div><div class="activity">${projectExpenses.map(expense => `<div class="activity-item"><span class="activity-dot"></span><div><b>${esc(expense.description)} · ${currency(expense.amount)}</b><small>${esc(expense.date)} · ${esc(expense.supplier)}</small></div></div>`).join('') || '<span class="project-address">Nenhuma movimentação ainda.</span>'}</div></article></section>`;
}

function quotesPage() {
 return `<section class="page-heading"><div><span class="eyebrow">PROPOSTAS COMERCIAIS</span><h1>Orçamentos</h1><p>Monte propostas claras e acompanhe suas negociações.</p></div><div class="button-row"><button class="primary-button small-primary" data-action="new-quote">${icon('plus','icon icon-sm')} Novo orçamento</button></div></section><section class="filters"><input class="search-field" placeholder="Buscar cliente ou número" /><select class="select-field"><option>Todos os status</option><option>Aprovado</option><option>Em negociação</option></select></section><article class="card data-table-card"><div class="data-table-wrap"><table class="data-table"><thead><tr><th>NÚMERO</th><th>CLIENTE / OBRA</th><th>EMISSÃO</th><th>VALOR</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody>${state.data.quotes.map(quote => `<tr><td><b>${quote.number}</b></td><td class="description-cell"><b>${esc(quote.client)}</b><small>${esc(quote.project)}</small></td><td>${quote.date}</td><td><b>${currency(quote.value)}</b></td><td><span class="status ${quote.status === 'Aprovado' ? 'green' : 'amber'}">${quote.status}</span></td><td><button class="round-action" data-action="quote-preview">${icon('arrowRight','icon icon-sm')}</button></td></tr>`).join('')}</tbody></table></div></article>`;
}

function expensesPage() {
 const expenses = state.data.expenses;
 return `<section class="page-heading"><div><span class="eyebrow">FLUXO DE CAIXA DA OBRA</span><h1>Despesas</h1><p>Registre compras na hora e nunca mais perca um gasto.</p></div><div class="button-row"><button class="secondary-button" data-action="report">${icon('download','icon icon-sm')} Exportar</button><button class="scan-inline-button" data-receipt-ai-open="obra">${icon('camera','icon icon-sm')} Ler nota com IA</button><button class="primary-button small-primary" data-action="new-expense">${icon('plus','icon icon-sm')} Registrar compra</button></div></section><section class="filters"><input class="search-field" placeholder="Buscar despesa ou fornecedor" /><select id="expense-project-filter" class="select-field"><option value="all">Todas as obras</option>${state.data.projects.map(project => `<option value="${project.id}">${esc(project.name)}</option>`).join('')}</select><select class="select-field"><option>Junho de 2026</option><option>Maio de 2026</option></select></section><article class="card data-table-card"><div class="data-table-wrap"><table class="data-table"><thead><tr><th>DATA</th><th>DESCRIÇÃO</th><th>OBRA</th><th>CATEGORIA</th><th>PAGAMENTO</th><th>VALOR</th></tr></thead><tbody id="expense-table-body">${expenseRows(expenses)}</tbody></table></div></article>`;
}
function expenseRows(expenses) { return expenses.map(expense => `<tr><td>${esc(expense.date)}</td><td class="description-cell"><b>${esc(expense.description)}</b><small>${esc(expense.supplier)}</small></td><td>${projectById(expense.projectId)?.name || 'Sem obra'}</td><td><span class="category-tag">${esc(expense.category)}</span></td><td>${esc(expense.payment)}</td><td class="amount-negative">- ${currency(expense.amount)}</td></tr>`).join(''); }

function agendaPage() {
  const upcoming = [...state.data.scheduleEvents].sort((a, b) => `${a.dateKey}${a.time}`.localeCompare(`${b.dateKey}${b.time}`));
  const pending = upcoming.filter(event => event.status === 'Pendente').length;
  const highPriority = upcoming.filter(event => event.priority === 'Alta' && event.status !== 'Concluído').length;
  const days = [{ key: '2026-06-16', label: 'TER', day: '16' }, { key: '2026-06-17', label: 'QUA', day: '17' }, { key: '2026-06-18', label: 'QUI', day: '18' }, { key: '2026-06-19', label: 'SEX', day: '19' }, { key: '2026-06-20', label: 'SÁB', day: '20' }];
  return `<section class="page-heading"><div><span class="eyebrow">PLANEJAMENTO OPERACIONAL</span><h1>Agenda inteligente</h1><p>Organize visitas, entregas, medições e vencimentos. O sistema sinaliza conflitos de horário.</p></div><div class="button-row"><button class="secondary-button" data-action="today-agenda">Hoje</button><button class="primary-button small-primary" data-action="new-event">${icon('plus','icon icon-sm')} Novo evento</button></div></section>
  <section class="agenda-summary"><article><span class="agenda-summary-icon">${icon('calendar')}</span><div><b>${upcoming.filter(event => event.dateKey === '2026-06-16').length}</b><small>eventos hoje</small></div></article><article><span class="agenda-summary-icon red">${icon('alert')}</span><div><b>${highPriority}</b><small>prioridades altas</small></div></article><article><span class="agenda-summary-icon green">${icon('check')}</span><div><b>${pending}</b><small>pendências na agenda</small></div></article><div class="agenda-smart-note"><b>${icon('spark','icon icon-sm')} Assistente de agenda</b><span>Você tem uma reunião com cliente e uma vistoria importantes nesta semana.</span></div></section>
  <section class="agenda-calendar">${days.map(day => { const items = upcoming.filter(event => event.dateKey === day.key); return `<article class="agenda-day ${day.key === '2026-06-16' ? 'today' : ''}"><div class="agenda-day-head"><small>${day.label}</small><b>${day.day}</b>${day.key === '2026-06-16' ? '<span>HOJE</span>' : ''}</div><div class="agenda-day-events">${items.length ? items.map(event => `<button class="agenda-block ${event.priority === 'Alta' ? 'high' : ''} ${event.status === 'Concluído' ? 'done' : ''}" data-event-id="${event.id}"><time>${event.time}</time><b>${esc(event.title)}</b><small>${projectById(event.projectId)?.name || 'Geral'}</small></button>`).join('') : '<span class="agenda-empty">Sem eventos</span>'}</div></article>`; }).join('')}</section>
  <section class="agenda-list-layout"><article class="card"><div class="card-title-row"><div><h2>Próximos compromissos</h2><p>Priorize o que precisa de confirmação.</p></div><button class="card-link" data-action="new-event">${icon('plus','icon icon-sm')} Adicionar</button></div><div id="agenda-list" class="agenda-list">${agendaRows(upcoming)}</div></article><aside class="card"><div class="card-title-row"><div><h2>Inteligência da agenda</h2><p>Alertas gerados pelos seus eventos.</p></div></div><div class="alert-list"><div class="alert-item"><span class="alert-mark red">${icon('alert')}</span><div class="alert-copy"><b>Vencimento próximo</b><span>Pagamento de fornecedor em 19 jun.</span></div></div><div class="alert-item"><span class="alert-mark">${icon('clock')}</span><div class="alert-copy"><b>Dia com agenda intensa</b><span>Terça-feira tem visita e reunião de cliente.</span></div></div><div class="alert-item"><span class="alert-mark green">${icon('check')}</span><div class="alert-copy"><b>Sem conflito de horários</b><span>Os compromissos atuais não se sobrepõem.</span></div></div></div></aside></section>`;
}
function agendaRows(events) { return events.map(event => `<div class="agenda-row"><div class="agenda-row-date"><b>${event.time}</b><small>${event.date}</small></div><span class="event-type ${event.type.toLowerCase()}">${event.type}</span><div class="agenda-row-main"><b>${esc(event.title)}</b><small>${projectById(event.projectId)?.name || 'Geral'} · ${esc(event.note || 'Sem observação')}</small></div><span class="status ${event.status === 'Concluído' ? 'green' : event.priority === 'Alta' ? 'red' : 'amber'}">${event.status === 'Concluído' ? 'Concluído' : event.priority}</span>${event.status !== 'Concluído' ? `<button class="round-action" data-action="complete-event" data-event-id="${event.id}" title="Concluir evento">${icon('check','icon icon-sm')}</button>` : ''}</div>`).join(''); }

function reportsPage() {
 return `<section class="page-heading"><div><span class="eyebrow">INTELIGÊNCIA FINANCEIRA</span><h1>Relatórios</h1><p>Entenda os gastos, a evolução e a rentabilidade das suas obras.</p></div><div class="button-row"><button class="primary-button small-primary" data-action="report">${icon('download','icon icon-sm')} Gerar relatório</button></div></section><section class="metrics-grid"><article class="metric-card"><div class="metric-top"><span>RECEITA CONTRATADA</span><span class="metric-icon">${icon('wallet')}</span></div><strong>R$ 135,4 mil</strong><small>Em 3 contratos ativos</small></article><article class="metric-card"><div class="metric-top"><span>GASTO REAL</span><span class="metric-icon red">${icon('trendDown')}</span></div><strong>R$ 91,9 mil</strong><small>67,9% do total contratado</small></article><article class="metric-card"><div class="metric-top"><span>MARGEM PROJETADA</span><span class="metric-icon green">${icon('trendUp')}</span></div><strong>32,1%</strong><small><b>Saudável</b> para o período</small></article><article class="metric-card"><div class="metric-top"><span>COMPRAS NO MÊS</span><span class="metric-icon">${icon('receipt')}</span></div><strong>38</strong><small>14 lançamentos nesta semana</small></article></section><section class="split-2"><article class="card chart-card" style="margin-top:0"><div class="card-title-row"><div><h2>Evolução dos gastos</h2><p>Últimos seis meses.</p></div></div><div class="chart-bars">${[30,45,38,60,76,91].map((height, index) => `<div class="chart-bar ${index === 5 ? 'active' : ''}" style="height:${height}%"><span>${['Jan','Fev','Mar','Abr','Mai','Jun'][index]}</span></div>`).join('')}</div></article><article class="card"><div class="card-title-row"><div><h2>Relatórios disponíveis</h2><p>Gere uma visão pronta para enviar.</p></div></div><div class="alert-list"><div class="alert-item"><span class="alert-mark">${icon('chart')}</span><div class="alert-copy"><b>Fechamento por obra</b><span>Gastos, saldo e rentabilidade.</span></div></div><div class="alert-item"><span class="alert-mark">${icon('wallet')}</span><div class="alert-copy"><b>Despesas por categoria</b><span>Material, equipe, frete e serviços.</span></div></div><div class="alert-item"><span class="alert-mark">${icon('file')}</span><div class="alert-copy"><b>Orçamentos e propostas</b><span>Acompanhamento comercial do mês.</span></div></div></div></article></section>`;
}

function calculatorPage() {
  return `<section class="page-heading"><div><span class="eyebrow">PRECIFICAÇÃO TÉCNICA</span><h1>Calculadora de orçamento de obra</h1><p>Transforme insumos, mão de obra, custos indiretos, impostos e margem em um preço de venda claro.</p></div><div class="button-row"><button class="secondary-button" data-action="save-calculation">Salvar composição</button><button class="primary-button small-primary" data-action="quote-from-calculation">Usar no orçamento</button></div></section>
  <section class="calculator-layout"><article class="card calculator-form"><div class="card-title-row"><div><h2>Composição do serviço</h2><p>Exemplo: execução de muro em alvenaria.</p></div></div><div class="form-grid"><label class="full">Descrição do serviço<input id="calc-description" value="Muro em alvenaria" /></label><label>Quantidade<input id="calc-quantity" type="number" value="24" min="0" step="0.01" /></label><label>Unidade<select><option>m²</option><option>m</option><option>un.</option><option>diária</option></select></label><label>Material por unidade (R$)<input id="calc-material" type="number" value="86" min="0" step="0.01" /></label><label>Mão de obra por unidade (R$)<input id="calc-labor" type="number" value="62" min="0" step="0.01" /></label><label>Equipamento / frete (R$)<input id="calc-equipment" type="number" value="390" min="0" step="0.01" /></label><label>Outros custos diretos (R$)<input id="calc-other" type="number" value="180" min="0" step="0.01" /></label><label>Custos indiretos (%)<input id="calc-indirect" type="number" value="12" min="0" step="0.01" /></label><label>Impostos (%)<input id="calc-tax" type="number" value="6" min="0" step="0.01" /></label><label>Margem de lucro (%)<input id="calc-margin" type="number" value="20" min="0" step="0.01" /></label></div><div class="voice-note"><b class="voice-note-icon">${icon('calculator')}</b><span>Base preparada para receber composições próprias e referências de custo por região em uma próxima fase.</span></div></article><aside class="card calculation-result"><div class="card-title-row"><div><h2>Resultado da composição</h2><p>Memória de cálculo atual.</p></div></div><div id="calculation-result"></div></aside></section>`;
}

function settingsPage() { return `<section class="page-heading"><div><span class="eyebrow">PERFIL DA EMPRESA</span><h1>Configurações</h1><p>Personalize os dados e preferências da sua operação.</p></div></section><section class="split-2"><article class="card"><div class="card-title-row"><div><h2>Dados da empresa</h2><p>Informações exibidas nos seus orçamentos.</p></div></div><div class="form-grid"><label class="full">Nome da empresa<input value="Tríade Obras" /></label><label>Responsável<input value="Cleber Martins" /></label><label>WhatsApp<input value="(11) 99999-9999" /></label><label class="full">E-mail<input value="cleber@triadeobras.com" /></label></div><div class="modal-footer"><button class="primary-button small-primary" data-action="save-settings">Salvar alterações</button></div></article><article class="card"><div class="card-title-row"><div><h2>Sua marca</h2><p>Uma identidade firme, profissional e original.</p></div></div><div class="help-card brand-preview"><span class="help-icon">TO</span><div><b>Tríade Obras</b><small>Identidade premium da plataforma</small></div></div><p class="settings-note">Azul-petróleo profundo, ciano elétrico e o vermelho da marca como acento. Uma identidade própria, feita para passar confiança para clientes, família e parceiros.</p></article></section>`; }

function bindPageEvents() {
  root.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.go)));
  root.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => { state.selectedProjectId = Number(button.dataset.project); navigate('obra-detalhe'); }));
  root.querySelectorAll('[data-action="new-expense"]').forEach(button => button.addEventListener('click', expenseModal));
  root.querySelectorAll('[data-action="new-quote"]').forEach(button => button.addEventListener('click', quoteModal));
  root.querySelectorAll('[data-action="new-work"]').forEach(button => button.addEventListener('click', workModal));
  root.querySelectorAll('[data-action="report"]').forEach(button => button.addEventListener('click', () => toast('Relatório preparado para exportação.')));
  root.querySelectorAll('[data-action="quote-preview"]').forEach(button => button.addEventListener('click', () => toast('Prévia do orçamento aberta para demonstração.')));
  root.querySelectorAll('[data-action="save-settings"]').forEach(button => button.addEventListener('click', () => toast('Configurações salvas com sucesso.')));
  root.querySelectorAll('[data-action="save-calculation"]').forEach(button => button.addEventListener('click', () => toast('Composição salva nos seus modelos de orçamento.')));
  root.querySelectorAll('[data-action="quote-from-calculation"]').forEach(button => button.addEventListener('click', () => quoteModal()));
  root.querySelectorAll('[data-action="manage-family"]').forEach(button => button.addEventListener('click', familyAccessModal));
  root.querySelectorAll('[data-action="new-event"]').forEach(button => button.addEventListener('click', eventModal));
  root.querySelectorAll('[data-action="today-agenda"]').forEach(button => button.addEventListener('click', () => toast('Agenda posicionada em terça-feira, 16 de junho.')));
  root.querySelectorAll('[data-action="complete-event"]').forEach(button => button.addEventListener('click', () => completeEvent(button.dataset.eventId)));
  root.querySelectorAll('.agenda-block[data-event-id]').forEach(button => button.addEventListener('click', () => eventDetailModal(button.dataset.eventId)));
  root.querySelectorAll('[data-action="export-excel"]').forEach(button => button.addEventListener('click', downloadDetailedExcel));
  root.querySelectorAll('[data-action="export-summary"]').forEach(button => button.addEventListener('click', downloadSummaryExcel));
  const calcInputs = ['calc-quantity', 'calc-material', 'calc-labor', 'calc-equipment', 'calc-other', 'calc-indirect', 'calc-tax', 'calc-margin'].map(id => document.getElementById(id)).filter(Boolean);
  if (calcInputs.length) { calcInputs.forEach(input => input.addEventListener('input', updateCalculation)); updateCalculation(); }
  bindFamilyEvents();
  const workSearch = document.getElementById('work-search');
  if (workSearch) workSearch.addEventListener('input', event => { const term = event.target.value.toLowerCase(); document.getElementById('work-grid').innerHTML = workCards(state.data.projects.filter(project => `${esc(project.name)} ${esc(project.client)}`.toLowerCase().includes(term))); bindPageEvents(); });
  const expenseFilter = document.getElementById('expense-project-filter');
  if (expenseFilter) expenseFilter.addEventListener('change', event => { const visible = event.target.value === 'all' ? state.data.expenses : state.data.expenses.filter(expense => expense.projectId === Number(event.target.value)); document.getElementById('expense-table-body').innerHTML = expenseRows(visible); });
}

function navigate(page) { state.page = page; closeMobileMenu(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

function openModal(content) { if (typeof stopVoiceConfirmListening === 'function') stopVoiceConfirmListening(); document.getElementById('modal-root').innerHTML = `<div class="modal-backdrop"><section class="modal">${content}</section></div>`; document.querySelector('.modal-backdrop').addEventListener('click', event => { if (event.target === event.currentTarget) closeModal(); }); document.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', closeModal)); }
function closeModal() { if (typeof stopVoiceConfirmListening === 'function') stopVoiceConfirmListening(); document.getElementById('modal-root').innerHTML = ''; }
function expenseModal() { openModal(`<div class="modal-head"><div><h2>Registrar compra</h2><p>Registre agora para o gasto entrar no controle da obra.</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div><form id="expense-form"><div class="form-grid"><label class="full">Obra<select name="projectId">${state.data.projects.map(project => `<option value="${project.id}" ${project.id === state.selectedProjectId ? 'selected' : ''}>${esc(project.name)}</option>`).join('')}</select></label><label>Valor da compra<input name="amount" type="number" min="0" step="0.01" placeholder="Ex.: 150,00" required /></label><label>Categoria<select name="category"><option>Material</option><option>Mão de obra</option><option>Serviço</option><option>Logística</option><option>Imposto</option></select></label><label class="full">Descrição<input name="description" placeholder="Ex.: 12 lixas, cimento, diária do ajudante" required /></label><label>Fornecedor / loja<input name="supplier" placeholder="Ex.: Casa Forte" required /></label><label>Forma de pagamento<select name="payment"><option>Pix</option><option>Dinheiro</option><option>Cartão final 2184</option><option>Boleto</option></select></label></div><div class="voice-note"><b class="voice-note-icon">${icon('camera')}</b><span><b>Registro por voz:</b> fale a compra e confira os dados antes de salvar. <button type="button" class="family-inline-link" data-voice-start="obra">Falar agora</button></span></div><div class="modal-footer"><button type="button" class="secondary-button" data-close-modal>Cancelar</button><button class="primary-button small-primary" type="submit">Salvar compra</button></div></form>`); document.getElementById('expense-form').addEventListener('submit', event => { event.preventDefault(); const form = new FormData(event.currentTarget); const expense = { id: Date.now(), date: '13 jun 2026', projectId: Number(form.get('projectId')), amount: Number(form.get('amount')), category: form.get('category'), description: form.get('description'), supplier: form.get('supplier'), payment: form.get('payment') }; state.data.expenses.unshift(expense); const project = projectById(expense.projectId); project.spent += expense.amount; project.progress = Math.min(99, Math.round((project.spent / project.budget) * 100)); save(); closeModal(); render(); toast('Compra registrada na obra com sucesso.'); }); }
function quoteModal() { openModal(`<div class="modal-head"><div><h2>Novo orçamento</h2><p>Comece a proposta para um novo cliente.</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div><form id="quote-form"><div class="form-grid"><label>Nome do cliente<input name="client" placeholder="Ex.: Ana Silva" required /></label><label>Nome da obra<input name="project" placeholder="Ex.: Reforma do apartamento" required /></label><label>Valor total<input name="value" type="number" min="0" step="0.01" placeholder="Ex.: 25000" required /></label><label>Validade<select><option>15 dias</option><option>30 dias</option></select></label></div><div class="modal-footer"><button type="button" class="secondary-button" data-close-modal>Cancelar</button><button class="primary-button small-primary" type="submit">Criar orçamento</button></div></form>`); document.getElementById('quote-form').addEventListener('submit', event => { event.preventDefault(); const form = new FormData(event.currentTarget); state.data.quotes.unshift({ id: Date.now(), number: `ORC-${String(270 + state.data.quotes.length + 1).padStart(4, '0')}`, client: form.get('client'), project: form.get('project'), value: Number(form.get('value')), date: '13 jun 2026', status: 'Em negociação' }); save(); closeModal(); render(); toast('Orçamento criado e pronto para editar.'); }); }
function workModal() { openModal(`<div class="modal-head"><div><h2>Nova obra</h2><p>Cadastre a obra para começar o acompanhamento.</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div><form id="work-form"><div class="form-grid"><label>Nome da obra<input name="name" placeholder="Ex.: Reforma da casa" required /></label><label>Cliente<input name="client" placeholder="Ex.: João da Silva" required /></label><label class="full">Endereço<input name="address" placeholder="Bairro · Cidade/UF" required /></label><label>Valor contratado<input name="budget" type="number" min="0" step="0.01" required /></label><label>Prazo previsto<input name="deadline" placeholder="Ex.: 30 ago 2026" required /></label></div><div class="modal-footer"><button type="button" class="secondary-button" data-close-modal>Cancelar</button><button class="primary-button small-primary" type="submit">Cadastrar obra</button></div></form>`); document.getElementById('work-form').addEventListener('submit', event => { event.preventDefault(); const form = new FormData(event.currentTarget); state.data.projects.push({ id: Date.now(), name: form.get('name'), client: form.get('client'), address: form.get('address'), budget: Number(form.get('budget')), spent: 0, progress: 0, status: 'Em andamento', tone: 'dark', deadline: form.get('deadline') }); save(); closeModal(); render(); toast('Nova obra cadastrada com sucesso.'); }); }
function updateCalculation() {
  const value = id => Number(document.getElementById(id)?.value || 0);
  const quantity = value('calc-quantity');
  const material = quantity * value('calc-material');
  const labor = quantity * value('calc-labor');
  const equipment = value('calc-equipment');
  const other = value('calc-other');
  const direct = material + labor + equipment + other;
  const indirect = direct * value('calc-indirect') / 100;
  const subtotal = direct + indirect;
  const taxes = subtotal * value('calc-tax') / 100;
  const profit = (subtotal + taxes) * value('calc-margin') / 100;
  const final = subtotal + taxes + profit;
  const result = document.getElementById('calculation-result');
  if (result) result.innerHTML = `<div class="calculation-total"><span>PREÇO DE VENDA SUGERIDO</span><strong>${currency(final)}</strong><small>${currency(final / Math.max(quantity, 1))} por unidade</small></div><div class="calculation-line"><span>Material</span><b>${currency(material)}</b></div><div class="calculation-line"><span>Mão de obra</span><b>${currency(labor)}</b></div><div class="calculation-line"><span>Equipamento e outros</span><b>${currency(equipment + other)}</b></div><div class="calculation-line"><span>Custos indiretos</span><b>${currency(indirect)}</b></div><div class="calculation-line"><span>Impostos</span><b>${currency(taxes)}</b></div><div class="calculation-line profit"><span>Margem de lucro</span><b>${currency(profit)}</b></div><div class="calculation-foot">Custo-base: <b>${currency(subtotal)}</b> · Margem aplicada: <b>${value('calc-margin')}%</b></div>`;
}
function familyAccessModal() { openModal(`<div class="modal-head"><div><h2>Acesso familiar</h2><p>Perfis pessoais nunca recebem acesso às obras ou orçamentos profissionais.</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div><div class="access-card"><span class="person-chip amanda">AM Amanda</span><div><b>Amanda Martins</b><small>amanda@triadeobras.com · Acesso pessoal</small></div><span class="status green">Ativo</span></div><div class="voice-note"><b class="voice-note-icon">${icon('lock')}</b><span>Amanda enxerga somente a área de gastos da família e pode lançar despesas mensais. Ela não possui menu, URL ou dados do módulo profissional.</span></div><div class="demo-access">Teste este perfil com <b>amanda@triadeobras.com</b> · <b>123456</b></div><div class="modal-footer"><button class="primary-button small-primary" data-close-modal>Entendi</button></div>`); }
function toast(message) { const toastRoot = document.getElementById('toast-root'); toastRoot.innerHTML = `<div class="toast">${message}</div>`; setTimeout(() => { toastRoot.innerHTML = ''; }, 3300); }
function closeMobileMenu() { document.getElementById('sidebar').classList.remove('open'); document.getElementById('mobile-overlay').classList.remove('show'); }

// Global events
document.getElementById('login-form').addEventListener('submit', event => { event.preventDefault(); const email = document.getElementById('email').value.trim().toLowerCase(); const password = document.getElementById('password').value; const account = accounts[email]; if (!account || account.password !== password) { toast('Use um dos acessos de demonstração informados abaixo.'); return; } state.user = { name: account.name, role: account.role, initials: account.initials }; setLogged(true); toast(account.role === 'admin' ? 'Acesso profissional liberado. Bem-vindo, Cleber!' : 'Acesso pessoal liberado. Bem-vinda, Amanda!'); });
document.getElementById('toggle-password').addEventListener('click', event => { const input = document.getElementById('password'); const visible = input.type === 'text'; input.type = visible ? 'password' : 'text'; event.currentTarget.textContent = visible ? 'Mostrar' : 'Ocultar'; });
document.querySelectorAll('.nav-item[data-page]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.page)));
document.getElementById('open-menu').addEventListener('click', () => { document.getElementById('sidebar').classList.add('open'); document.getElementById('mobile-overlay').classList.add('show'); });
document.getElementById('close-menu').addEventListener('click', closeMobileMenu); document.getElementById('mobile-overlay').addEventListener('click', closeMobileMenu);
document.getElementById('profile-button').addEventListener('click', () => document.getElementById('profile-menu').classList.toggle('hidden'));
document.getElementById('profile-menu').addEventListener('click', event => { if (event.target.dataset.page) navigate(event.target.dataset.page); });
document.getElementById('logout-button').addEventListener('click', () => { document.getElementById('profile-menu').classList.add('hidden'); setLogged(false); });

setLogged(state.isLogged);


// Relatórios e agenda: extensão demonstrativa com dados locais
function reportsPage() {
  const totalBudget = state.data.projects.reduce((sum, project) => sum + project.budget, 0);
  const totalSpent = state.data.projects.reduce((sum, project) => sum + project.spent, 0);
  const margin = totalBudget ? ((totalBudget - totalSpent) / totalBudget) * 100 : 0;
  const categories = ['Material', 'Mão de obra', 'Serviço', 'Logística', 'Imposto'];
  const categoryTotals = categories.map(category => ({ category, total: state.data.expenses.filter(expense => expense.category === category).reduce((sum, expense) => sum + expense.amount, 0) }));
  const maxCategory = Math.max(...categoryTotals.map(item => item.total), 1);
  return `<section class="page-heading"><div><span class="eyebrow">INTELIGÊNCIA FINANCEIRA</span><h1>Relatórios de obra</h1><p>Leia a saúde financeira dos contratos e exporte os lançamentos detalhados.</p></div><div class="button-row"><button class="secondary-button" data-action="export-summary">${icon('download','icon icon-sm')} Resumo Excel</button><button class="primary-button small-primary" data-action="export-excel">${icon('download','icon icon-sm')} Exportar detalhado</button></div></section>
  <section class="report-filter-bar"><span>PERÍODO</span><select class="select-field"><option>Junho de 2026</option><option>Últimos 90 dias</option><option>Todo o período</option></select><select class="select-field"><option>Todas as obras</option>${state.data.projects.map(project => `<option>${esc(project.name)}</option>`).join('')}</select><span class="report-export-note">Arquivo compatível com Microsoft Excel</span></section>
  <section class="metrics-grid"><article class="metric-card"><div class="metric-top"><span>RECEITA CONTRATADA</span><span class="metric-icon">${icon('wallet')}</span></div><strong>${currency(totalBudget)}</strong><small>${state.data.projects.length} obras em acompanhamento</small></article><article class="metric-card"><div class="metric-top"><span>GASTO REAL</span><span class="metric-icon red">${icon('trendDown')}</span></div><strong>${currency(totalSpent)}</strong><small>${((totalSpent / totalBudget) * 100).toFixed(1).replace('.', ',')}% do valor contratado</small></article><article class="metric-card"><div class="metric-top"><span>MARGEM DISPONÍVEL</span><span class="metric-icon green">${icon('trendUp')}</span></div><strong>${margin.toFixed(1).replace('.', ',')}%</strong><small><b>${currency(totalBudget - totalSpent)}</b> ainda não consumidos</small></article><article class="metric-card"><div class="metric-top"><span>LANÇAMENTOS</span><span class="metric-icon">${icon('receipt')}</span></div><strong>${state.data.expenses.length}</strong><small>Compras e despesas profissionais</small></article></section>
  <section class="report-grid"><article class="card"><div class="card-title-row"><div><h2>Gastos por categoria</h2><p>Distribuição real das despesas registradas.</p></div></div><div class="category-chart">${categoryTotals.filter(item => item.total).map((item, index) => `<div class="category-bar-row"><div><span><i class="category-color c${index}"></i>${item.category}</span><b>${currency(item.total)}</b></div><div class="category-track"><i class="c${index}" style="width:${Math.max(8, (item.total / maxCategory) * 100)}%"></i></div></div>`).join('') || '<div class="page-empty">Ainda não há despesas por categoria.</div>'}</div></article><article class="card"><div class="card-title-row"><div><h2>Orçado x gasto por obra</h2><p>Identifique onde agir antes de estourar o contrato.</p></div></div><div class="project-report-list">${state.data.projects.map(project => { const percent = Math.round((project.spent / project.budget) * 100); return `<div class="project-report-row"><div><b>${esc(project.name)}</b><small>${currency(project.spent)} de ${currency(project.budget)}</small></div><div class="report-progress"><i class="${percent >= 80 ? 'danger' : ''}" style="width:${percent}%"></i></div><span class="status ${percent >= 80 ? 'amber' : 'green'}">${percent}%</span></div>`; }).join('')}</div></article></section>
  <section class="split-2"><article class="card chart-card" style="margin-top:0"><div class="card-title-row"><div><h2>Evolução mensal dos gastos</h2><p>Comparativo dos últimos seis meses.</p></div><span class="report-kpi">Junho: <b>R$ 24,8 mil</b></span></div><div class="chart-bars report-bars">${[30,45,38,60,76,91].map((height, index) => `<div class="chart-bar ${index === 5 ? 'active' : ''}" style="height:${height}%"><span>${['Jan','Fev','Mar','Abr','Mai','Jun'][index]}</span></div>`).join('')}</div></article><article class="card"><div class="card-title-row"><div><h2>Leituras importantes</h2><p>Resumo pronto para decisão.</p></div></div><div class="alert-list"><div class="alert-item"><span class="alert-mark red">${icon('alert')}</span><div class="alert-copy"><b>Reforma Sala Comercial merece atenção</b><span>Ela já consumiu 84% do orçamento contratado.</span></div></div><div class="alert-item"><span class="alert-mark">${icon('wallet')}</span><div class="alert-copy"><b>Materiais concentram os gastos</b><span>Use o relatório detalhado para negociar fornecedores.</span></div></div><div class="alert-item"><span class="alert-mark">${icon('chart')}</span><div class="alert-copy"><b>Exportação pronta</b><span>Baixe um arquivo detalhado sem misturar finanças pessoais.</span></div></div></div></article></section>`;
}

function dateDisplay(dateKey) { const [year, month, day] = dateKey.split('-'); return `${day} jun ${year}`; }
function eventModal() { openModal(`<div class="modal-head"><div><h2>Novo evento na agenda</h2><p>Visitas, entregas, medições e vencimentos em um só lugar.</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div><form id="event-form"><div class="form-grid"><label class="full">Título do compromisso<input name="title" placeholder="Ex.: Vistoria com cliente" required /></label><label>Data<input name="dateKey" type="date" value="2026-06-20" required /></label><label>Horário<input name="time" type="time" value="09:00" required /></label><label>Tipo<select name="type"><option>Vistoria</option><option>Cliente</option><option>Entrega</option><option>Medição</option><option>Financeiro</option><option>Equipe</option></select></label><label>Prioridade<select name="priority"><option>Alta</option><option selected>Média</option><option>Baixa</option></select></label><label class="full">Obra<select name="projectId">${state.data.projects.map(project => `<option value="${project.id}">${esc(project.name)}</option>`).join('')}</select></label><label class="full">Observação<input name="note" placeholder="Ex.: Confirmar presença com o fornecedor" /></label></div><div class="voice-note"><b class="voice-note-icon">${icon('spark')}</b><span>Ao salvar, a agenda confere se já existe outro compromisso no mesmo horário e avisa sobre o conflito.</span></div><div class="modal-footer"><button type="button" class="secondary-button" data-close-modal>Cancelar</button><button class="primary-button small-primary" type="submit">Salvar evento</button></div></form>`); document.getElementById('event-form').addEventListener('submit', event => { event.preventDefault(); const form = new FormData(event.currentTarget); const dateKey = form.get('dateKey'); const time = form.get('time'); const hasConflict = state.data.scheduleEvents.some(item => item.dateKey === dateKey && item.time === time && item.status !== 'Concluído'); state.data.scheduleEvents.push({ id: Date.now(), dateKey, date: dateDisplay(dateKey), time, title: form.get('title'), projectId: Number(form.get('projectId')), type: form.get('type'), priority: form.get('priority'), status: hasConflict ? 'Conflito' : 'Pendente', note: form.get('note') }); save(); closeModal(); render(); toast(hasConflict ? 'Evento salvo com alerta: existe outro compromisso nesse horário.' : 'Evento salvo e incluído na agenda.'); }); }
function eventDetailModal(id) { const event = state.data.scheduleEvents.find(item => item.id === Number(id)); if (!event) return; openModal(`<div class="modal-head"><div><span class="eyebrow">${event.type.toUpperCase()}</span><h2>${esc(event.title)}</h2><p>${event.date} às ${event.time} · ${projectById(event.projectId)?.name || 'Geral'}</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div><div class="voice-note"><b class="voice-note-icon">${icon('clock')}</b><span>${esc(event.note || 'Sem observação cadastrada.')}</span></div><div class="modal-footer"><button class="secondary-button" data-close-modal>Fechar</button>${event.status !== 'Concluído' ? `<button class="primary-button small-primary" data-action="modal-complete-event" data-event-id="${event.id}">Marcar como concluído</button>` : ''}</div>`); document.querySelectorAll('[data-action="modal-complete-event"]').forEach(button => button.addEventListener('click', () => { completeEvent(button.dataset.eventId); closeModal(); })); }
function completeEvent(id) { const event = state.data.scheduleEvents.find(item => item.id === Number(id)); if (!event) return; event.status = 'Concluído'; save(); render(); toast('Evento marcado como concluído.'); }
function csvCell(value) { return `"${String(value ?? '').replaceAll('"', '""')}"`; }
function downloadFile(name, rows) { const csv = `\uFEFF${rows.map(row => row.map(csvCell).join(';')).join('\n')}`; const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' })); link.download = name; document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(link.href); }
function downloadDetailedExcel() { const rows = [['RELATÓRIO DETALHADO DE DESPESAS PROFISSIONAIS'], ['Gerado por', 'Tríade Obras'], [], ['Data', 'Obra', 'Descrição', 'Fornecedor', 'Categoria', 'Forma de pagamento', 'Valor (R$)'], ...state.data.expenses.map(expense => [expense.date, projectById(expense.projectId)?.name || '', expense.description, expense.supplier, expense.category, expense.payment, expense.amount.toFixed(2).replace('.', ',')])]; downloadFile('triade-obras-despesas-detalhadas.csv', rows); toast('Arquivo detalhado baixado. Abra-o com o Excel.'); }
function downloadSummaryExcel() { const rows = [['RESUMO FINANCEIRO PROFISSIONAL'], ['Obra', 'Orçamento (R$)', 'Gasto atual (R$)', 'Saldo (R$)', 'Percentual gasto'], ...state.data.projects.map(project => [project.name, project.budget.toFixed(2).replace('.', ','), project.spent.toFixed(2).replace('.', ','), (project.budget - project.spent).toFixed(2).replace('.', ','), `${Math.round((project.spent / project.budget) * 100)}%`])]; downloadFile('triade-obras-resumo-financeiro.csv', rows); toast('Resumo financeiro baixado para Excel.'); }


// PWA, recursos iPhone e relatórios com acabamento de planilha
/* Atualização do PWA: quando uma versão nova assume o controle, a
   página recarrega UMA vez para rodar o código novo (antes ela ficava
   com o JS antigo na memória e a novidade "não entrava"). Se houver
   um modal/lançamento aberto, não interrompe: mostra o aviso
   "Nova versão disponível" e a pessoa atualiza tocando nele.
   Trava anti-loop: no máximo um recarregamento automático por minuto. */
let appUpdateReloading = false;
function appModalOpen() { return Boolean(document.querySelector('#modal-root .modal-backdrop')); }
function showAppUpdateBanner() {
  if (document.getElementById('app-update-banner')) return;
  const banner = document.createElement('div');
  banner.id = 'app-update-banner';
  banner.className = 'app-update-banner';
  banner.setAttribute('role', 'status');
  banner.innerHTML = `<span><b>Nova versão disponível</b><small>Toque para atualizar sem perder seus dados.</small></span><button type="button" id="app-update-button">Atualizar</button>`;
  document.body.appendChild(banner);
  document.getElementById('app-update-button').addEventListener('click', () => reloadForAppUpdate(true));
}
function reloadForAppUpdate(force) {
  if (appUpdateReloading) return;
  if (!force && appModalOpen()) { showAppUpdateBanner(); return; }
  if (!force) {
    try {
      const last = Number(sessionStorage.getItem('triade-update-reload-at') || 0);
      if (Date.now() - last < 60000) { showAppUpdateBanner(); return; }
      sessionStorage.setItem('triade-update-reload-at', String(Date.now()));
    } catch (error) { /* sessionStorage indisponível: segue o reload único */ }
  }
  appUpdateReloading = true;
  window.location.reload();
}
function setupServiceWorkerUpdates() {
  if (!('serviceWorker' in navigator)) return;
  // Primeira instalação (página ainda sem controlador) não recarrega;
  // qualquer troca de versão depois disso, sim — inclusive na mesma
  // sessão em que o app foi instalado/aberto pela primeira vez.
  let awaitingFirstController = !navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (awaitingFirstController) { awaitingFirstController = false; return; }
    reloadForAppUpdate(false);
  });
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
    .then(registration => {
      const checkForUpdate = () => registration.update().catch(() => {});
      checkForUpdate();
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkForUpdate(); });
      window.addEventListener('focus', checkForUpdate);
      window.addEventListener('online', checkForUpdate);
      setInterval(checkForUpdate, 10 * 60 * 1000);
    })
    .catch(() => {});
}
function setupPwa() {
  const loginFooter = document.querySelector('.login-footer');
  if (loginFooter && !loginFooter.textContent.includes(APP_VERSION)) loginFooter.textContent += ` · ${APP_VERSION}`;
  // Versão junto da marca no topo do menu: visível sem rolar no celular.
  document.querySelectorAll('.brand small').forEach(el => {
    if (!el.textContent.includes(APP_VERSION)) el.textContent = `OBRAS · ${APP_VERSION}`;
  });
  setupServiceWorkerUpdates();
  const installButton = document.getElementById('install-button');
  let deferredPrompt;
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (isStandalone) installButton.classList.add('hidden');
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredPrompt = event; });
  installButton.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      return;
    }
    const instruction = isIos
      ? 'No Safari, toque em Compartilhar (quadrado com seta para cima) e depois em “Adicionar à Tela de Início”. Assim a Tríade Obras fica como aplicativo no seu iPhone.'
      : 'Use o menu do navegador e escolha “Instalar aplicativo” ou “Adicionar à tela inicial”.';
    openModal(`<div class="modal-head"><div><span class="eyebrow">ACESSO RÁPIDO</span><h2>Instale no seu celular</h2><p>Use a Tríade Obras como app, sem procurar o link toda vez.</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div><div class="ios-install-card"><span class="ios-share">${icon('share')}</span><div><b>${isIos ? 'Pronto para o iPhone' : 'Pronto para instalar'}</b><span>${instruction}</span></div></div><div class="modal-footer"><button class="primary-button small-primary" data-close-modal>Entendi</button></div>`);
  });
}

function expenseRows(expenses) { return expenses.map(expense => `<tr><td>${esc(expense.date)}</td><td class="description-cell"><b>${esc(expense.description)}</b><small>${esc(expense.supplier)}${expense.receiptName ? ` · ${icon('paperclip','icon icon-sm')} ${esc(expense.receiptName)}` : ''}</small></td><td>${projectById(expense.projectId)?.name || 'Sem obra'}</td><td><span class="category-tag">${esc(expense.category)}</span></td><td>${esc(expense.payment)}</td><td class="amount-negative">- ${currency(expense.amount)}</td></tr>`).join(''); }
function expenseModal() { openModal(`<div class="modal-head"><div><h2>Registrar compra</h2><p>Registre agora para o gasto entrar no controle da obra.</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div><form id="expense-form"><div class="form-grid"><label class="full">Obra<select name="projectId">${state.data.projects.map(project => `<option value="${project.id}" ${project.id === state.selectedProjectId ? 'selected' : ''}>${esc(project.name)}</option>`).join('')}</select></label><label>Valor da compra<input name="amount" type="number" min="0" step="0.01" placeholder="Ex.: 150,00" required /></label><label>Categoria<select name="category"><option>Material</option><option>Mão de obra</option><option>Serviço</option><option>Logística</option><option>Imposto</option></select></label><label class="full">Descrição<input name="description" placeholder="Ex.: 12 lixas, cimento, diária do ajudante" required /></label><label>Fornecedor / loja<input name="supplier" placeholder="Ex.: Casa Forte" required /></label><label>Forma de pagamento<select name="payment"><option>Pix</option><option>Dinheiro</option><option>Cartão final 2184</option><option>Boleto</option></select></label><label class="full receipt-upload">Foto da nota ou comprovante <input id="receipt-file" name="receipt" type="file" accept="image/*" capture="environment" /><small id="receipt-caption">No iPhone, a câmera abre para fotografar a nota.</small></label></div><div class="voice-note"><b class="voice-note-icon">${icon('camera')}</b><span><b>Registro por voz:</b> fale a compra e confira os dados antes de salvar. <button type="button" class="family-inline-link" data-voice-start="obra">Falar agora</button></span></div><div class="modal-footer"><button type="button" class="secondary-button" data-close-modal>Cancelar</button><button class="primary-button small-primary" type="submit">Salvar compra</button></div></form>`); const receiptInput = document.getElementById('receipt-file'); receiptInput.addEventListener('change', () => { const file = receiptInput.files[0]; document.getElementById('receipt-caption').textContent = file ? `${file.name} pronto para anexar` : 'No iPhone, a câmera abre para fotografar a nota.'; }); document.getElementById('expense-form').addEventListener('submit', event => { event.preventDefault(); const form = new FormData(event.currentTarget); const persist = receiptData => { const expense = { id: Date.now(), date: '13 jun 2026', projectId: Number(form.get('projectId')), amount: Number(form.get('amount')), category: form.get('category'), description: form.get('description'), supplier: form.get('supplier'), payment: form.get('payment'), receiptName: receiptInput.files[0]?.name || '', receiptData }; state.data.expenses.unshift(expense); const project = projectById(expense.projectId); project.spent += expense.amount; project.progress = Math.min(99, Math.round((project.spent / project.budget) * 100)); save(); closeModal(); render(); toast('Compra registrada com comprovante na obra.'); }; const file = receiptInput.files[0]; if (!file) return persist(''); const reader = new FileReader(); reader.onload = () => persist(reader.result); reader.readAsDataURL(file); }); }

function reportsPage() {
  const totalBudget = state.data.projects.reduce((sum, project) => sum + project.budget, 0);
  const totalSpent = state.data.projects.reduce((sum, project) => sum + project.spent, 0);
  const categories = ['Material', 'Mão de obra', 'Serviço', 'Logística', 'Imposto'].map(category => ({ category, total: state.data.expenses.filter(expense => expense.category === category).reduce((sum, expense) => sum + expense.amount, 0) })).filter(item => item.total);
  const highest = Math.max(...categories.map(item => item.total), 1);
  return `<section class="page-heading"><div><span class="eyebrow">RELATÓRIO EXECUTIVO</span><h1>Financeiro das obras</h1><p>Uma planilha visual, limpa e pronta para reunião, cliente ou contador.</p></div><div class="button-row"><button class="secondary-button" data-action="export-summary">${icon('download','icon icon-sm')} Excel resumido</button><button class="primary-button small-primary" data-action="export-excel">${icon('download','icon icon-sm')} Excel detalhado</button></div></section><section class="report-sheet"><header class="report-sheet-head"><div><span>TRÍADE OBRAS · RELATÓRIO EXECUTIVO</span><h2>Panorama financeiro dos contratos</h2><small>Atualizado em 13 de junho de 2026 · Dados exclusivamente profissionais</small></div><div class="report-sheet-badge">JUN<br><b>2026</b></div></header><div class="report-stat-strip"><div><span>ORÇADO</span><b>${currency(totalBudget)}</b></div><div><span>GASTO REAL</span><b>${currency(totalSpent)}</b></div><div><span>SALDO</span><b>${currency(totalBudget - totalSpent)}</b></div><div><span>MARGEM ATUAL</span><b>${(((totalBudget - totalSpent) / totalBudget) * 100).toFixed(1).replace('.', ',')}%</b></div></div><div class="report-sheet-grid"><article><div class="sheet-section-title"><div><h3>Gastos por categoria</h3><p>Distribuição dos lançamentos profissionais.</p></div><span>JUN/2026</span></div><div class="category-chart">${categories.map((item, index) => `<div class="category-bar-row"><div><span><i class="category-color c${index}"></i>${item.category}</span><b>${currency(item.total)}</b></div><div class="category-track"><i class="c${index}" style="width:${Math.max(8, item.total / highest * 100)}%"></i></div></div>`).join('')}</div></article><article><div class="sheet-section-title"><div><h3>Saúde das obras</h3><p>Percentual do orçamento já consumido.</p></div><span>EM TEMPO REAL</span></div><div class="project-report-list">${state.data.projects.map(project => { const percentage = Math.round(project.spent / project.budget * 100); return `<div class="project-report-row"><div><b>${esc(project.name)}</b><small>${currency(project.spent)} gastos</small></div><div class="report-progress"><i class="${percentage >= 80 ? 'danger' : ''}" style="width:${percentage}%"></i></div><span class="status ${percentage >= 80 ? 'amber' : 'green'}">${percentage}%</span></div>`; }).join('')}</div></article></div><div class="sheet-table-wrap"><div class="sheet-section-title"><div><h3>Últimos lançamentos</h3><p>Prévia da exportação detalhada.</p></div><button data-action="export-excel">Baixar completo ${icon('arrowRight','icon icon-sm')}</button></div><table class="professional-sheet"><thead><tr><th>DATA</th><th>OBRA</th><th>DESCRIÇÃO</th><th>CATEGORIA</th><th>PAGAMENTO</th><th>VALOR</th></tr></thead><tbody>${state.data.expenses.slice(0, 5).map(expense => `<tr><td>${esc(expense.date)}</td><td>${projectById(expense.projectId)?.name}</td><td><b>${esc(expense.description)}</b><small>${esc(expense.supplier)}</small></td><td><span class="category-tag">${esc(expense.category)}</span></td><td>${esc(expense.payment)}</td><td><b>${currency(expense.amount)}</b></td></tr>`).join('')}</tbody></table></div><footer class="report-sheet-footer"><span>${icon('check','icon icon-sm')} Sem gastos pessoais neste relatório</span><span>${state.data.expenses.length} lançamentos disponíveis para exportar</span></footer></section>`;
}
function xmlEscape(value) { return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;'); }
function downloadStyledSpreadsheet(name, title, headers, rows) { const columnWidths = headers.map((_, index) => [90, 190, 250, 160, 130, 110, 110][index] || 130); const rowXml = rows.map(row => `<Row>${row.map(value => `<Cell ss:StyleID="cell"><Data ss:Type="String">${xmlEscape(value)}</Data></Cell>`).join('')}</Row>`).join(''); const workbook = `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Styles><Style ss:ID="title"><Font ss:Bold="1" ss:Color="#FFFFFF" ss:Size="16"/><Interior ss:Color="#151515" ss:Pattern="Solid"/><Alignment ss:Vertical="Center"/></Style><Style ss:ID="subtitle"><Font ss:Color="#FFFFFF" ss:Size="10"/><Interior ss:Color="#151515" ss:Pattern="Solid"/></Style><Style ss:ID="header"><Font ss:Bold="1" ss:Color="#FFFFFF" ss:Size="10"/><Interior ss:Color="#D71920" ss:Pattern="Solid"/><Alignment ss:Horizontal="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#A90E15"/></Borders></Style><Style ss:ID="cell"><Font ss:Size="10" ss:Color="#222222"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E5E5"/></Borders></Style></Styles><Worksheet ss:Name="Relatório"><Table>${columnWidths.map(width => `<Column ss:Width="${width}"/>`).join('')}<Row ss:Height="30"><Cell ss:MergeAcross="${headers.length - 1}" ss:StyleID="title"><Data ss:Type="String">${xmlEscape(title)}</Data></Cell></Row><Row><Cell ss:MergeAcross="${headers.length - 1}" ss:StyleID="subtitle"><Data ss:Type="String">Tríade Obras · Dados profissionais · Gerado em 13/06/2026</Data></Cell></Row><Row ss:Height="10"></Row><Row>${headers.map(header => `<Cell ss:StyleID="header"><Data ss:Type="String">${xmlEscape(header)}</Data></Cell>`).join('')}</Row>${rowXml}</Table><WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><FreezePanes/><FrozenNoSplit/><SplitHorizontal>4</SplitHorizontal><TopRowBottomPane>4</TopRowBottomPane></WorksheetOptions></Worksheet></Workbook>`; const blob = new Blob([workbook], { type: 'application/vnd.ms-excel;charset=utf-8' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = name; document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(link.href); }
function downloadDetailedExcel() { const rows = state.data.expenses.map(expense => [expense.date, projectById(expense.projectId)?.name || '', expense.description, expense.supplier, expense.category, expense.payment, `R$ ${expense.amount.toFixed(2).replace('.', ',')}`]); downloadStyledSpreadsheet('triade-obras-despesas-detalhadas.xml', 'RELATÓRIO DETALHADO DE DESPESAS', ['Data', 'Obra', 'Descrição', 'Fornecedor', 'Categoria', 'Pagamento', 'Valor'], rows); toast('Planilha Excel profissional baixada.'); }
function downloadSummaryExcel() { const rows = state.data.projects.map(project => [project.name, project.client, `R$ ${project.budget.toFixed(2).replace('.', ',')}`, `R$ ${project.spent.toFixed(2).replace('.', ',')}`, `R$ ${(project.budget - project.spent).toFixed(2).replace('.', ',')}`, `${Math.round(project.spent / project.budget * 100)}%`]); downloadStyledSpreadsheet('triade-obras-resumo-financeiro.xml', 'RESUMO FINANCEIRO POR OBRA', ['Obra', 'Cliente', 'Orçado', 'Gasto real', 'Saldo', '% gasto'], rows); toast('Resumo Excel profissional baixado.'); }
function eventDetailModal(id) { const event = state.data.scheduleEvents.find(item => item.id === Number(id)); if (!event) return; const project = projectById(event.projectId); const mapsUrl = `https://maps.apple.com/?q=${encodeURIComponent(project?.address || project?.name || 'São Paulo')}`; openModal(`<div class="modal-head"><div><span class="eyebrow">${event.type.toUpperCase()}</span><h2>${esc(event.title)}</h2><p>${event.date} às ${event.time} · ${project?.name || 'Geral'}</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div><div class="event-location-card"><span>${icon('mapPin')}</span><div><b>${project?.address || 'Endereço não informado'}</b><small>Use o mapa para iniciar a rota no iPhone.</small></div></div><div class="voice-note"><b class="voice-note-icon">${icon('clock')}</b><span>${esc(event.note || 'Sem observação cadastrada.')}</span></div><div class="modal-footer"><a class="secondary-button action-link" target="_blank" rel="noopener" href="${mapsUrl}">Abrir no Maps</a><button class="secondary-button" data-action="add-calendar" data-event-id="${event.id}">Adicionar ao Calendário</button>${event.status !== 'Concluído' ? `<button class="primary-button small-primary" data-action="modal-complete-event" data-event-id="${event.id}">Concluir</button>` : ''}</div>`); document.querySelectorAll('[data-action="add-calendar"]').forEach(button => button.addEventListener('click', () => downloadCalendarEvent(event))); document.querySelectorAll('[data-action="modal-complete-event"]').forEach(button => button.addEventListener('click', () => { completeEvent(button.dataset.eventId); closeModal(); })); }
function downloadCalendarEvent(event) { const project = projectById(event.projectId); const stamp = `${event.dateKey.replaceAll('-', '')}T${event.time.replace(':', '')}00`; const content = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Triade Obras//PT-BR\nBEGIN:VEVENT\nUID:${event.id}@triadeobras.com\nDTSTAMP:20260613T120000Z\nDTSTART:${stamp}\nDTEND:${stamp}\nSUMMARY:${esc(event.title)}\nLOCATION:${project?.address || ''}\nDESCRIPTION:${esc(event.note || '')}\nEND:VEVENT\nEND:VCALENDAR`; const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([content], { type: 'text/calendar;charset=utf-8' })); link.download = `agenda-triade-${event.dateKey}.ics`; document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(link.href); toast('Evento baixado para adicionar ao Calendário do iPhone.'); }
setupPwa();


// Atalhos de rota sempre visíveis na agenda e nas obras
function agendaRows(events) { return events.map(event => { const project = projectById(event.projectId); return `<div class="agenda-row"><div class="agenda-row-date"><b>${event.time}</b><small>${event.date}</small></div><span class="event-type ${event.type.toLowerCase()}">${event.type}</span><div class="agenda-row-main"><b>${esc(event.title)}</b><small>${project?.name || 'Geral'} · ${esc(event.note || 'Sem observação')}</small></div><span class="status ${event.status === 'Concluído' ? 'green' : event.priority === 'Alta' ? 'red' : 'amber'}">${event.status === 'Concluído' ? 'Concluído' : event.priority}</span><button class="route-action" data-action="route-event" data-event-id="${event.id}" title="Abrir mapa e rota da obra">${icon('mapPin','icon icon-sm')} <span>Mapa</span></button>${event.status !== 'Concluído' ? `<button class="round-action" data-action="complete-event" data-event-id="${event.id}" title="Concluir evento">${icon('check','icon icon-sm')}</button>` : ''}</div>`; }).join(''); }
function workCards(projects) { if (!projects.length) return '<div class="page-empty"><b>Nenhuma obra encontrada.</b>Teste outro termo ou cadastre a próxima obra.</div>'; return projects.map(project => `<article class="work-card"><div class="work-card-top ${project.tone}"><span class="status ${statusClass(project.status)}">${project.status}</span><span class="work-ring">${ringSVG(project.progress, project.progress + '%', 'concluído', project.status === 'Atenção' ? 'tone-amber' : '')}</span></div><div class="work-card-content"><h3>${esc(project.name)}</h3><p>${esc(project.client)} · ${esc(project.address)}</p><div class="work-values"><div><span>ORÇAMENTO</span><b>${currency(project.budget)}</b></div><div><span>GASTO ATUAL</span><b>${currency(project.spent)}</b></div></div><div class="work-card-bottom"><div><div class="mini-progress"><i style="width:${project.progress}%"></i></div><small>${project.progress}% concluído · prazo ${project.deadline}</small></div><div class="work-card-actions"><button class="route-action" data-action="route-project" data-project-id="${project.id}" title="Abrir mapa e rota da obra">${icon('mapPin','icon icon-sm')} <span>Mapa</span></button><button class="round-action" data-project="${project.id}" aria-label="Ver detalhes de ${esc(project.name)}">${icon('arrowRight','icon icon-sm')}</button></div></div></div></article>`).join(''); }
document.addEventListener('click', event => { const routeEvent = event.target.closest('[data-action="route-event"]'); const routeProject = event.target.closest('[data-action="route-project"]'); if (routeEvent) { const item = state.data.scheduleEvents.find(entry => entry.id === Number(routeEvent.dataset.eventId)); const project = projectById(item?.projectId); window.open(`https://maps.apple.com/?q=${encodeURIComponent(project?.address || project?.name || 'São Paulo')}`, '_blank', 'noopener'); } if (routeProject) { const project = projectById(routeProject.dataset.projectId); window.open(`https://maps.apple.com/?q=${encodeURIComponent(project?.address || project?.name || 'São Paulo')}`, '_blank', 'noopener'); } });

/* ===== Lançamento por voz =====
   O usuário fala ("Gastei 480 de porcelanato na obra da família Nunes,
   paguei no Pix") e o sistema preenche. Nada é salvo sem a tela de
   confirmação. Reconhecimento via Web Speech API do navegador
   (Chrome Android / Safari iOS recente); sem suporte, o mesmo fluxo
   aceita a frase digitada. Parser local, sem backend. */

// VOICE-PARSER-START
function voiceNormalize(text) {
  return String(text || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();
}

const VOICE_NUMBER_WORDS = {
  zero: 0, um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9,
  dez: 10, onze: 11, doze: 12, treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19,
  vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90,
  cem: 100, cento: 100, duzentos: 200, duzentas: 200, trezentos: 300, trezentas: 300, quatrocentos: 400, quatrocentas: 400,
  quinhentos: 500, quinhentas: 500, seiscentos: 600, seiscentas: 600, setecentos: 700, setecentas: 700,
  oitocentos: 800, oitocentas: 800, novecentos: 900, novecentas: 900,
};

function voiceWordsToNumber(words) {
  // Converte sequência de palavras numéricas ("tres mil e quinhentos") em número.
  let total = 0;
  let current = 0;
  let seen = false;
  for (const word of words) {
    if (word === 'e') continue;
    if (word === 'mil') { current = (current || 1) * 1000; total += current; current = 0; seen = true; continue; }
    if (word === 'milhao' || word === 'milhoes') { current = (current || 1) * 1000000; total += current; current = 0; seen = true; continue; }
    if (word in VOICE_NUMBER_WORDS) { current += VOICE_NUMBER_WORDS[word]; seen = true; continue; }
    return null;
  }
  return seen ? total + current : null;
}

function voiceExtractAmount(normalized) {
  // Retorna { amount, matchedText } ou null. Prioriza valores com R$/reais.
  const candidates = [];
  const numericPattern = /(r\$\s*)?(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+,\d{1,2}|\d+(?:\.\d{1,2})?)(\s*(reais|real|contos?|pila))?/g;
  let match;
  while ((match = numericPattern.exec(normalized)) !== null) {
    const raw = match[2];
    const before = normalized.slice(Math.max(0, match.index - 12), match.index);
    if (/\bdia\s*$/.test(before)) continue; // "dia 10" é vencimento, não valor
    if (/^\d{4}$/.test(raw) && Number(raw) >= 2020 && Number(raw) <= 2100 && !match[1] && !match[4]) continue; // ano
    let value;
    if (raw.includes(',')) value = Number(raw.replace(/\./g, '').replace(',', '.'));
    else if (/^\d{1,3}(\.\d{3})+$/.test(raw)) value = Number(raw.replace(/\./g, ''));
    else value = Number(raw);
    if (!Number.isFinite(value) || value <= 0) continue;
    let score = 0;
    if (match[1]) score += 10;
    if (match[4]) score += 10;
    if (raw.includes('.') && raw.length > 4) score += 4;
    if (value >= 20) score += 2;
    if (/\b(gastei|paguei|comprei|recebi|caiu|entrou|vendi|salario|comissao|aluguel|mercado|diaria)\b[^.]{0,24}$/.test(before)) score += 3;
    candidates.push({ amount: value, score, matchedText: match[0].trim(), index: match.index });
  }
  // Valor por extenso: sequência de palavras numéricas (com "e" no meio).
  const tokens = normalized.split(/[^a-z0-9]+/).filter(Boolean);
  for (let start = 0; start < tokens.length; start += 1) {
    if (!(tokens[start] in VOICE_NUMBER_WORDS) && tokens[start] !== 'mil') continue;
    if (tokens[start] === 'um' || tokens[start] === 'uma') {
      const next = tokens[start + 1];
      if (!(next in VOICE_NUMBER_WORDS) && next !== 'mil' && next !== 'reais') continue;
    }
    let end = start;
    while (end + 1 < tokens.length && (tokens[end + 1] in VOICE_NUMBER_WORDS || tokens[end + 1] === 'mil' || tokens[end + 1] === 'milhao' || tokens[end + 1] === 'milhoes' || (tokens[end + 1] === 'e' && ((tokens[end + 2] in VOICE_NUMBER_WORDS) || tokens[end + 2] === 'mil')))) end += 1;
    const words = tokens.slice(start, end + 1);
    const value = voiceWordsToNumber(words);
    if (value && value > 0) {
      const after = tokens[end + 1];
      let score = 1;
      if (after === 'reais' || after === 'real' || after === 'conto' || after === 'contos') score += 10;
      if (value >= 100) score += 3;
      candidates.push({ amount: value, score, matchedText: words.join(' '), index: normalized.indexOf(words[0]) });
    }
    start = end;
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => b.score - a.score || b.amount - a.amount);
  const best = candidates[0];
  // Centavos falados: "480 reais e 50 centavos" / "quarenta e oito reais e cinquenta centavos"
  const centsMatch = normalized.match(/(\d{1,2})\s*centavos/) || (() => {
    const tokens = normalized.split(/[^a-z0-9]+/).filter(Boolean);
    const centsIndex = tokens.indexOf('centavos');
    if (centsIndex < 1) return null;
    const words = [];
    for (let i = centsIndex - 1; i >= 0 && (tokens[i] in VOICE_NUMBER_WORDS || tokens[i] === 'e'); i -= 1) words.unshift(tokens[i]);
    while (words[0] === 'e') words.shift();
    const value = words.length ? voiceWordsToNumber(words) : null;
    return value !== null && value > 0 && value < 100 ? ['centavos', String(value)] : null;
  })();
  if (centsMatch && Number.isInteger(best.amount)) {
    const cents = Number(centsMatch[1]);
    if (cents > 0 && cents < 100 && best.amount !== cents) best.amount = Math.round((best.amount + cents / 100) * 100) / 100;
  }
  return best;
}

const VOICE_FAMILY_KEYWORDS = [
  ['Mercado', ['mercado', 'supermercado', 'feira', 'acougue', 'padaria']],
  ['Combustível', ['combustivel', 'gasolina', 'etanol', 'diesel', 'posto']],
  ['Farmácia', ['farmacia', 'remedio', 'medicamento']],
  ['Dízimo/Ofertas', ['dizimo', 'oferta', 'ofertas', 'igreja', 'contribuicao']],
  ['Aluguel', ['aluguel']],
  ['Água', ['conta de agua', 'agua']],
  ['Energia', ['conta de luz', 'energia', 'luz']],
  ['Convênio médico', ['convenio medico', 'plano de saude']],
  ['Convênio dental', ['convenio dental', 'dentista', 'plano dental']],
  ['Lazer', ['lazer', 'restaurante', 'pizza', 'lanche', 'cinema', 'passeio', 'ifood']],
  ['Assinaturas', ['assinatura', 'netflix', 'spotify', 'celular', 'internet', 'telefone']],
  ['Reserva de emergência', ['reserva de emergencia', 'reserva']],
  ['Metas/Investimento', ['investimento', 'investi', 'meta']],
];
const VOICE_WORK_KEYWORDS = [
  ['Mão de obra', ['pedreiro', 'ajudante', 'diaria', 'mao de obra', 'eletricista', 'encanador', 'pintor', 'servente', 'equipe']],
  ['Logística', ['frete', 'cacamba', 'entrega', 'transporte de material']],
  ['Serviço', ['servico', 'locacao', 'aluguel de equipamento', 'betoneira']],
  ['Imposto', ['imposto', 'taxa da obra', 'alvara']],
  ['Material', ['porcelanato', 'cimento', 'argamassa', 'tijolo', 'areia', 'brita', 'material', 'esquadria', 'tinta', 'ferro', 'aco', 'madeira', 'piso', 'revestimento', 'fio', 'cano', 'telha', 'bloco', 'lixa', 'ferramenta']],
];
const VOICE_COMMITMENT_CATEGORIES = ['Dízimo/Ofertas', 'Água', 'Energia', 'Aluguel', 'Convênio dental', 'Convênio médico', 'Assinaturas', 'Reserva de emergência', 'Metas/Investimento'];

function voiceFindCategory(normalized, table) {
  for (const [category, keywords] of table) {
    if (keywords.some(keyword => normalized.includes(keyword))) return category;
  }
  return null;
}

function voiceMatchProject(normalized, projects) {
  let best = null;
  let bestScore = 0;
  for (const project of projects || []) {
    const nameTokens = voiceNormalize(`${project.name} ${project.client || ''}`).split(/[^a-z0-9]+/)
      .filter(token => token.length > 2 && !['residencia', 'familia', 'reforma', 'obra', 'casa'].includes(token));
    let score = 0;
    for (const token of nameTokens) if (new RegExp(`\\b${token}\\b`).test(normalized)) score += token.length > 4 ? 3 : 2;
    if (normalized.includes(voiceNormalize(project.name))) score += 6;
    if (score > bestScore) { bestScore = score; best = project; }
  }
  return bestScore >= 2 ? best : null;
}

function voiceParseDate(normalized, today) {
  const base = today ? new Date(`${today}T12:00:00`) : new Date();
  const toISO = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  if (/\bontem\b/.test(normalized)) { const d = new Date(base); d.setDate(d.getDate() - 1); return toISO(d); }
  if (/\bamanha\b/.test(normalized)) { const d = new Date(base); d.setDate(d.getDate() + 1); return toISO(d); }
  const dayMatch = normalized.match(/\bdia\s+(\d{1,2})\b/);
  if (dayMatch && !/todo dia|vence dia|vencimento/.test(normalized)) {
    const day = Math.min(31, Math.max(1, Number(dayMatch[1])));
    return toISO(new Date(base.getFullYear(), base.getMonth(), day));
  }
  return toISO(base);
}

function parseVoiceCommand(text, options) {
  const opts = options || {};
  const role = opts.role || 'admin';
  const hint = opts.hint || '';
  const person = opts.person || (role === 'personal' ? 'Amanda' : 'Cleber');
  const normalized = voiceNormalize(text);
  if (!normalized) return { error: 'Não ouvi nada. Toque no microfone e fale o lançamento.' };
  const amountInfo = voiceExtractAmount(normalized);
  if (!amountInfo) return { error: 'Não entendi o valor. Tente falar assim: "Mercado 620 reais no cartão" ou "Recebi 3.500 de comissão".' };

  const payment = /\bpix\b/.test(normalized) ? 'Pix'
    : /debito automatico/.test(normalized) ? 'Débito automático'
    : /\bboleto\b/.test(normalized) ? 'Boleto'
    : /\bcartao\b/.test(normalized) ? 'Cartão'
    : /\b(dinheiro|especie)\b/.test(normalized) ? 'Dinheiro'
    : 'Pix';

  const dueDayMatch = normalized.match(/todo dia\s+(\d{1,2})/) || normalized.match(/vence(?:r|mento)?\s+(?:no\s+)?dia\s+(\d{1,2})/) || normalized.match(/\bdia\s+(\d{1,2})\s+todo mes/);
  const recurring = Boolean(dueDayMatch) || /\btodo mes\b|\bmensal(mente)?\b|\bpor mes\b|\brecorrente\b/.test(normalized);
  const familyCategory = voiceFindCategory(normalized, VOICE_FAMILY_KEYWORDS);
  const workCategory = voiceFindCategory(normalized, VOICE_WORK_KEYWORDS);
  const project = role === 'admin' ? voiceMatchProject(normalized, opts.projects) : null;
  const mentionsWork = role === 'admin' && (Boolean(project) || /\bobra\b/.test(normalized) || Boolean(workCategory));
  const incomeCue = /\b(recebi|receber|caiu|entrou|salario|comissao|vendi|venda|vendas|pagamento recebido)\b/.test(normalized);
  const pastExpenseCue = /\b(gastei|paguei|comprei|compras)\b/.test(normalized);

  const strongIncomeCue = /\b(recebi|vendi|caiu|entrou)\b/.test(normalized);
  let type;
  if (recurring && !mentionsWork && !incomeCue) type = 'compromisso';
  else if (incomeCue && (!mentionsWork || (strongIncomeCue && !project && !/\bobra\b/.test(normalized)))) type = 'receita';
  else if (mentionsWork && hint !== 'familia') type = 'obra';
  else if (!pastExpenseCue && familyCategory && VOICE_COMMITMENT_CATEGORIES.includes(familyCategory) && hint !== 'obra') type = 'compromisso';
  else type = 'gasto';
  if (role === 'personal' && type === 'obra') type = 'gasto';
  if (hint === 'obra' && role === 'admin' && type === 'gasto' && !familyCategory) type = 'obra';

  const dateISO = voiceParseDate(normalized, opts.today);
  const cleanDescription = () => {
    let description = ` ${normalized} `;
    description = description
      .replace(/r\$\s*[\d.,]+/g, ' ')
      .replace(/\b\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?\b/g, ' ')
      .replace(/\b\d+(?:,\d{1,2})?\s*(reais|real|contos?|pila|centavos)?\b/g, ' ')
      .replace(/\b(gastei|paguei|comprei|recebi|caiu|entrou|vendi|foi|deu|no|na|em|do|da|dos|das|o|a|os|as|um|uma|pro|pra|para|por|todo|toda|mes|mensal|hoje|ontem|amanha|dia|vence|vencimento|pix|cartao|dinheiro|boleto|debito automatico|obra|reais|real)\b/g, ' ')
      .replace(/\bdia\s+\d{1,2}\b/g, ' ')
      .replace(/\b(zero|um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|treze|quatorze|catorze|quinze|dezesseis|dezessete|dezoito|dezenove|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|cem|cento|duzentos|duzentas|trezentos|trezentas|quatrocentos|quatrocentas|quinhentos|quinhentas|seiscentos|seiscentas|setecentos|setecentas|oitocentos|oitocentas|novecentos|novecentas|mil|milhao|milhoes|centavos)\b/g, ' ')
      .replace(/\s+/g, ' ').trim();
    if (project) {
      for (const token of voiceNormalize(project.name).split(/[^a-z0-9]+/).filter(Boolean)) {
        description = description.replace(new RegExp(`\\b${token}\\b`, 'g'), ' ');
      }
      description = description.replace(/\s+/g, ' ').trim();
    }
    description = description.replace(/[,.;:!?]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(de|da|do|das|dos)\s+/i, '');
    if (description.length < 3) return '';
    return description.charAt(0).toUpperCase() + description.slice(1);
  };

  const result = {
    type,
    amount: amountInfo.amount,
    description: cleanDescription(),
    payment,
    dateISO,
    dueDay: dueDayMatch ? Math.min(31, Math.max(1, Number(dueDayMatch[1]))) : 10,
    person,
    transcript: String(text || '').trim(),
  };
  if (type === 'obra') {
    result.category = workCategory || 'Material';
    result.projectId = project ? project.id : (opts.selectedProjectId || (opts.projects && opts.projects[0] && opts.projects[0].id) || null);
    if (!result.description) result.description = result.category === 'Mão de obra' ? 'Diária / mão de obra' : 'Compra para a obra';
    const supplierMatch = normalized.match(/\b(?:na|no|da|do)\s+(casa forte|constrular|deposito [a-z]+|loja [a-z]+)\b/);
    result.supplier = supplierMatch ? supplierMatch[1].replace(/\b\w/g, letter => letter.toUpperCase()) : 'Lançamento por voz';
  } else if (type === 'receita') {
    result.source = /comissao/.test(normalized) ? 'Comissão de vendas'
      : /\b(vendi|venda|vendas)\b/.test(normalized) ? 'Vendas'
      : /salario/.test(normalized) ? 'Salário' : 'Outras rendas';
    result.category = result.source;
    result.received = !/\b(vou receber|a receber|previsto|previsao|espero receber)\b/.test(normalized);
    if (!result.description) result.description = result.source;
    if (/amanda/.test(normalized)) result.person = 'Amanda';
    if (/cleber/.test(normalized) && role === 'admin') result.person = 'Cleber';
  } else if (type === 'compromisso') {
    result.category = familyCategory || 'Outros';
    if (!result.description) result.description = result.category;
    result.person = 'Família';
  } else {
    result.category = familyCategory || 'Outros';
    if (!result.description) result.description = result.category;
    if (/amanda/.test(normalized)) result.person = 'Amanda';
    if (/cleber/.test(normalized) && role === 'admin') result.person = 'Cleber';
  }
  return result;
}
function parseVoiceConfirmCommand(text) {
  // Comando falado na tela de confirmação. Segurança: só aceita frase
  // curta que seja (quase) só o comando — uma frase longa contendo
  // "confirma" no meio NÃO salva nada.
  let normalized = voiceNormalize(text).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  normalized = normalized.replace(/^(por favor|pfv)\s+/, '').replace(/\s+(por favor|pfv)$/, '');
  if (!normalized) return null;
  const tokens = normalized.split(' ');
  if (tokens.length > 4) return null;
  const commands = {
    confirm: ['confirma', 'confirmar', 'confirmado', 'confirmada', 'salva', 'salvar', 'pode salvar', 'pode confirmar', 'ta certo', 'esta certo', 'isso', 'isso ai', 'ok', 'sim', 'sim confirma', 'confirma ai', 'salva ai', 'confirma isso', 'salva isso', 'fechou'],
    cancel: ['cancela', 'cancelar', 'cancelado', 'descarta', 'descartar', 'nao salva', 'nao salvar', 'nao confirma', 'apaga isso', 'apaga', 'nao'],
    redo: ['fala de novo', 'falar de novo', 'corrigir', 'corrige', 'ta errado', 'esta errado', 'errado', 'de novo', 'tenta de novo', 'tentar de novo'],
  };
  for (const [command, phrases] of Object.entries(commands)) {
    if (phrases.includes(normalized)) return command;
  }
  return null;
}
// VOICE-PARSER-END

/* ===== Interface de voz: botão flutuante, overlay e confirmação ===== */
const VOICE_TYPE_LABELS = { obra: 'Despesa da obra', receita: 'Receita da família', compromisso: 'Compromisso mensal', gasto: 'Gasto da família' };
let voiceRecognition = null;
let voiceFinalTranscript = '';
let voiceHint = '';

function voiceSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}


/* ===== Defesas iOS (v12): o Cleber usa iPhone =====
   No iPhone todo navegador é WebKit/Safari por baixo. O reconhecimento
   usa o ditado da Apple e pode falhar em silêncio (sem resultado, sem
   erro) principalmente no app instalado na tela inicial; o TTS exige
   gesto do usuário para acordar e a lista de vozes vem vazia no início.
   As defesas: prime do TTS no toque, voz pt-BR via voiceschanged,
   watchdog de fala e de escuta, orientação específica quando travar. */
function isIOSDevice() {
  const ua = navigator.userAgent || '';
  return /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
function isStandaloneApp() {
  return Boolean(navigator.standalone) ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
}
function iosVoiceGuidance() {
  if (!isIOSDevice()) return '';
  const standalone = isStandaloneApp();
  return (standalone
    ? 'No iPhone, o app aberto pelo ícone da tela inicial às vezes não ouve. Abra o Tríade Obras na aba do Safari e tente de novo. '
    : 'No iPhone, use a aba do Safari (não o Chrome). ')
    + 'Confira também: permita o microfone quando o Safari pedir e ligue o Ditado em Ajustes > Geral > Teclado > Ativar Ditado, com o iOS atualizado e internet ativa.';
}
let voiceWatchdogMs = 9000;
let speechPrimed = false;
let cachedPtVoice = null;
function refreshPtVoice() {
  const synth = window.speechSynthesis;
  if (!synth || !synth.getVoices) return null;
  const voices = synth.getVoices() || [];
  cachedPtVoice = voices.find(voice => /^pt[-_]BR/i.test(voice.lang || ''))
    || voices.find(voice => /^pt/i.test(voice.lang || '')) || cachedPtVoice;
  return cachedPtVoice;
}
if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
  window.speechSynthesis.addEventListener('voiceschanged', refreshPtVoice);
}
function primeSpeechSynthesis() {
  // iOS: o TTS só "acorda" dentro de um gesto do usuário. Fala um
  // sussurro inaudível no primeiro toque para as falas seguintes
  // (resumo do modo direção) funcionarem sem novo gesto.
  refreshPtVoice();
  if (speechPrimed) return;
  const synth = window.speechSynthesis;
  if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') return;
  try {
    if (synth.resume) synth.resume();
    const utterance = new window.SpeechSynthesisUtterance('.');
    utterance.lang = 'pt-BR';
    utterance.volume = 0;
    utterance.rate = 1;
    if (cachedPtVoice) utterance.voice = cachedPtVoice;
    synth.speak(utterance);
    speechPrimed = true;
  } catch (error) { /* sem TTS: o fluxo segue visual */ }
}
function abortRecognition(recognition) {
  if (!recognition) return;
  try { recognition.onresult = null; recognition.onerror = null; recognition.onend = null; } catch (error) { /* mock parcial */ }
  try {
    if (recognition.abort) recognition.abort(); // libera o microfone na hora (iOS)
    else if (recognition.stop) recognition.stop();
  } catch (error) { /* já parado */ }
}

function voiceExamples() {
  return state.user.role === 'personal'
    ? ['“Mercado 620 reais no cartão”', '“Recebi 2.200 de salário hoje”', '“Aluguel 1.200 todo dia 10”']
    : ['“Gastei 480 de porcelanato na obra, paguei no Pix”', '“Diária do pedreiro 580 reais, dinheiro”', '“Recebi 3.500 de comissão hoje”', '“Mercado 620 no cartão”'];
}

function voiceOverlayHtml(statusHtml) {
  return `<div class="voice-overlay">
    <button class="modal-close voice-close" data-voice-cancel aria-label="Fechar">${icon('x')}</button>
    <div class="voice-orb" aria-hidden="true"><span class="voice-ring ring-1"></span><span class="voice-ring ring-2"></span><span class="voice-ring ring-3"></span><span class="voice-orb-core">${icon('mic')}</span></div>
    <div class="voice-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <h2 id="voice-status">${statusHtml}</h2>
    <p class="voice-transcript" id="voice-transcript" aria-live="polite"></p>
    <div class="voice-examples">${voiceExamples().map(example => `<span>${example}</span>`).join('')}</div>
    <form id="voice-text-form" class="voice-text-form">
      <input id="voice-text-input" type="text" placeholder="Ou digite a frase aqui" autocomplete="off" />
      <button type="submit" class="secondary-button">Interpretar</button>
    </form>
    <div class="voice-actions">
      <button type="button" class="secondary-button" data-voice-cancel>Cancelar</button>
      <button type="button" class="primary-button small-primary" id="voice-stop" hidden>Parar e revisar</button>
    </div>
  </div>`;
}

function openVoiceOverlay(statusHtml) {
  document.getElementById('modal-root').innerHTML = `<div class="modal-backdrop voice-backdrop"><section class="modal voice-modal" role="dialog" aria-modal="true" aria-label="Lançamento por voz">${voiceOverlayHtml(statusHtml)}</section></div>`;
  document.querySelectorAll('[data-voice-cancel]').forEach(button => button.addEventListener('click', () => { stopVoiceRecognition(); closeModal(); }));
  document.getElementById('voice-text-form').addEventListener('submit', event => {
    event.preventDefault();
    const text = document.getElementById('voice-text-input').value.trim();
    if (text) { stopVoiceRecognition(); handleVoiceTranscript(text); }
  });
}

function voiceSetStatus(status, transcript) {
  const statusEl = document.getElementById('voice-status');
  const transcriptEl = document.getElementById('voice-transcript');
  if (statusEl) statusEl.innerHTML = status;
  if (transcriptEl && transcript !== undefined) transcriptEl.textContent = transcript;
}

function stopVoiceRecognition() {
  if (voiceRecognition) {
    abortRecognition(voiceRecognition);
    voiceRecognition = null;
  }
  const fab = document.getElementById('voice-fab');
  if (fab) fab.classList.remove('listening');
}

function startVoice(hint, attempt) {
  primeSpeechSynthesis();
  stopVoiceConfirmListening();
  voiceHint = hint || (state.page === 'pessoal' ? 'familia' : '');
  voiceFinalTranscript = '';
  if (!voiceSupported()) {
    openVoiceOverlay('Voz não disponível neste navegador');
    voiceSetStatus('Voz não disponível neste navegador', 'Este navegador não reconhece voz. Use o Chrome no Android ou o Safari atualizado no iPhone — ou digite a frase abaixo que eu interpreto do mesmo jeito.');
    return;
  }
  openVoiceOverlay('Ouvindo... fale o lançamento');
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new Recognition();
  voiceRecognition = recognition;
  recognition.lang = 'pt-BR';
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;
  const fab = document.getElementById('voice-fab');
  if (fab) fab.classList.add('listening');
  const stopButton = document.getElementById('voice-stop');
  if (stopButton) {
    stopButton.hidden = false;
    stopButton.addEventListener('click', () => { try { recognition.stop(); } catch (error) { /* já parado */ } });
  }
  let finished = false;
  let heardAnyEvent = false;
  // Watchdog iOS: reconhecimento travado em silêncio (sem resultado,
  // sem erro, sem fim) não pode deixar a tela morta: aborta, tenta
  // uma vez de novo e depois orienta (Safari, microfone, ditado).
  const watchdog = setTimeout(() => {
    if (finished || heardAnyEvent) return;
    finished = true;
    abortRecognition(recognition);
    if (voiceRecognition === recognition) voiceRecognition = null;
    if ((attempt || 0) < 1) {
      voiceSetStatus('Preparando o microfone...', 'Um instante, vou tentar ouvir de novo.');
      setTimeout(() => { if (document.getElementById('voice-status')) startVoice(voiceHint, (attempt || 0) + 1); }, 500);
    } else {
      voiceSetStatus('O microfone não respondeu', (iosVoiceGuidance() || 'Confira a permissão do microfone e a internet.') + ' Você também pode digitar a frase abaixo.');
      const retry = document.getElementById('voice-stop');
      if (retry) { retry.hidden = false; retry.textContent = 'Tentar de novo'; retry.onclick = () => startVoice(voiceHint); }
    }
  }, voiceWatchdogMs);
  recognition.onresult = event => {
    heardAnyEvent = true;
    let interim = '';
    for (let index = event.resultIndex; index < event.results.length; index += 1) {
      const result = event.results[index];
      if (result.isFinal) voiceFinalTranscript += result[0].transcript;
      else interim += result[0].transcript;
    }
    voiceSetStatus('Ouvindo...', (voiceFinalTranscript + interim).trim());
  };
  recognition.onerror = event => {
    heardAnyEvent = true;
    clearTimeout(watchdog);
    if (finished) return;
    finished = true;
    const permissionMessage = isIOSDevice()
      ? 'Microfone ou ditado não liberado. ' + iosVoiceGuidance() + ' Ou digite a frase abaixo.'
      : 'Permissão do microfone negada. Libere o microfone nas configurações do navegador e tente de novo — ou digite a frase abaixo.';
    const messages = {
      'not-allowed': permissionMessage,
      'service-not-allowed': permissionMessage,
      'no-speech': 'Não ouvi nada. Toque em falar de novo e diga o lançamento, ou digite abaixo.',
      'audio-capture': 'Não encontrei o microfone deste aparelho. Você pode digitar a frase abaixo.',
      'network': 'Sem internet para reconhecer a voz. Confira a conexão e tente de novo — ou digite a frase abaixo.',
      'aborted': 'Escuta interrompida. Você pode falar de novo ou digitar a frase abaixo.',
    };
    stopVoiceRecognition();
    voiceSetStatus('Não consegui ouvir', messages[event.error] || 'Algo deu errado ao ouvir. Tente de novo ou digite a frase abaixo.');
    const retry = document.getElementById('voice-stop');
    if (retry) { retry.hidden = false; retry.textContent = 'Falar de novo'; retry.onclick = () => startVoice(voiceHint); }
  };
  recognition.onend = () => {
    heardAnyEvent = true;
    clearTimeout(watchdog);
    if (finished) return;
    finished = true;
    const transcript = voiceFinalTranscript.trim();
    stopVoiceRecognition();
    if (transcript) handleVoiceTranscript(transcript);
    else {
      voiceSetStatus('Não entendi', 'Não consegui entender a frase. Fale de novo, por exemplo: “Mercado 620 reais no cartão” — ou digite abaixo.');
      const retry = document.getElementById('voice-stop');
      if (retry) { retry.hidden = false; retry.textContent = 'Falar de novo'; retry.onclick = () => startVoice(voiceHint); }
    }
  };
  try { recognition.start(); } catch (error) {
    // Android: iniciar logo após encerrar outra escuta pode lançar
    // InvalidStateError. Tenta de novo com instância nova e respiro.
    if ((attempt || 0) < 2) {
      voiceSetStatus('Preparando o microfone...', 'Um instante, já vou ouvir.');
      setTimeout(() => { if (document.getElementById('voice-status')) startVoice(voiceHint, (attempt || 0) + 1); }, 600);
    } else {
      voiceSetStatus('Não consegui iniciar o microfone', 'Toque em falar de novo ou digite a frase abaixo.');
      const retry = document.getElementById('voice-stop');
      if (retry) { retry.hidden = false; retry.textContent = 'Falar de novo'; retry.onclick = () => startVoice(voiceHint); }
    }
  }
}

function handleVoiceTranscript(text) {
  const parsed = parseVoiceCommand(text, {
    role: state.user.role,
    hint: voiceHint,
    person: state.user.role === 'personal' ? 'Amanda' : 'Cleber',
    projects: state.data.projects,
    selectedProjectId: state.selectedProjectId,
    today: todayISO(),
  });
  if (parsed.error) {
    openVoiceOverlay('Não entendi o lançamento');
    voiceSetStatus('Não entendi o lançamento', `${parsed.error} Você falou: “${text}”`);
    const retry = document.getElementById('voice-stop');
    if (retry) { retry.hidden = false; retry.textContent = 'Falar de novo'; retry.onclick = () => startVoice(voiceHint); }
    return;
  }
  voiceConfirmModal(parsed);
}

function voiceConfirmFields(parsed) {
  const isAdmin = state.user.role === 'admin';
  const typeOptions = Object.entries(VOICE_TYPE_LABELS)
    .filter(([type]) => isAdmin || type !== 'obra')
    .map(([type, label]) => `<option value="${type}" ${type === parsed.type ? 'selected' : ''}>${label}</option>`).join('');
  let specific = '';
  if (parsed.type === 'obra') {
    specific = `
      <label class="full">Obra<select name="projectId">${state.data.projects.map(project => `<option value="${project.id}" ${project.id === Number(parsed.projectId) ? 'selected' : ''}>${esc(project.name)}</option>`).join('')}</select></label>
      <label>Categoria<select name="category">${['Material', 'Mão de obra', 'Serviço', 'Logística', 'Imposto'].map(category => `<option ${category === parsed.category ? 'selected' : ''}>${category}</option>`).join('')}</select></label>
      <label>Fornecedor / loja<input name="supplier" value="${esc(parsed.supplier || 'Lançamento por voz')}" /></label>
      <label>Data<input name="dateISO" type="date" value="${parsed.dateISO}" required /></label>
      <label>Pagamento<select name="payment">${['Pix', 'Dinheiro', 'Cartão final 2184', 'Boleto'].map(payment => `<option ${payment === (parsed.payment === 'Cartão' ? 'Cartão final 2184' : parsed.payment) ? 'selected' : ''}>${payment}</option>`).join('')}</select></label>`;
  } else if (parsed.type === 'receita') {
    specific = `
      <label>Quem recebe<select name="person">${personOptions(parsed.person, false)}</select></label>
      <label>Fonte<select name="source">${INCOME_SOURCES.map(source => `<option ${source === parsed.source ? 'selected' : ''}>${source}</option>`).join('')}</select></label>
      <label>Data<input name="dateISO" type="date" value="${parsed.dateISO}" required /></label>
      <label class="family-check"><input name="received" type="checkbox" ${parsed.received ? 'checked' : ''} /> Já foi recebido</label>`;
  } else if (parsed.type === 'compromisso') {
    specific = `
      <label>Categoria<select name="category">${categoryOptions(parsed.category)}</select></label>
      <label>Responsável<select name="person">${personOptions(parsed.person || 'Família', true)}</select></label>
      <label>Dia de vencimento<input name="dueDay" type="number" min="1" max="31" value="${parsed.dueDay || 10}" required /></label>
      <label>A partir de<input name="monthKey" type="month" value="${parsed.dateISO.slice(0, 7)}" required /></label>`;
  } else {
    specific = `
      <label>Categoria<select name="category">${categoryOptions(parsed.category)}</select></label>
      <label>Quem realizou<select name="person">${personOptions(parsed.person, false)}</select></label>
      <label>Data<input name="dateISO" type="date" value="${parsed.dateISO}" required /></label>
      <label>Pagamento<select name="payment">${['Pix', 'Dinheiro', 'Cartão pessoal', 'Débito automático', 'Boleto'].map(payment => `<option ${payment === (parsed.payment === 'Cartão' ? 'Cartão pessoal' : parsed.payment) ? 'selected' : ''}>${payment}</option>`).join('')}</select></label>`;
  }
  return `
    <label class="full">Tipo de lançamento<select name="type" id="voice-type-select">${typeOptions}</select></label>
    <label>Valor (R$)<input name="amount" type="number" min="0" step="0.01" value="${parsed.amount}" required /></label>
    <label>Descrição<input name="description" value="${esc(parsed.description || '')}" required /></label>
    ${specific}`;
}

/* Confirmação por voz: ao abrir a conferência, o sistema volta a ouvir
   por um comando curto ("confirma", "cancela", "fala de novo") para não
   precisar rolar a tela e tocar no botão. Proteções: só frase curta que
   seja o comando, só resultado final do reconhecimento, janela de
   escuta com timeout, para de ouvir ao tocar num campo e mostra o que
   ouviu antes de executar. Sem resumo falado automático de propósito:
   atrasaria o "confirma" e o microfone poderia ouvir a própria voz do
   sistema — prioridade é confirmar rápido e confiável. */
var voiceConfirmState = null;
let voiceConfirmTimeoutMs = 15000;

function setVoiceCommandBar(mode, title, sub, toggleLabel) {
  const bar = document.getElementById('voice-command-bar');
  if (!bar) return;
  bar.className = `voice-command-bar ${mode}`;
  const titleEl = document.getElementById('voice-command-title');
  const subEl = document.getElementById('voice-command-sub');
  const toggle = document.getElementById('voice-command-toggle');
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = sub || '';
  if (toggle) {
    toggle.hidden = !toggleLabel;
    if (toggleLabel) toggle.textContent = toggleLabel;
  }
}

function stopVoiceConfirmListening() {
  if (!voiceConfirmState) return;
  const current = voiceConfirmState;
  clearTimeout(current.startTimer);
  clearTimeout(current.timeoutTimer);
  clearTimeout(current.executeTimer);
  clearTimeout(current.restartTimer);
  current.startTimer = null;
  current.timeoutTimer = null;
  current.executeTimer = null;
  current.restartTimer = null;
  current.listening = false;
  current.deadline = 0;
  if (current.recognition) {
    abortRecognition(current.recognition);
    current.recognition = null;
  }
  const fab = document.getElementById('voice-fab');
  if (fab && !voiceRecognition) fab.classList.remove('listening');
}

function voiceCommandIdle(message) {
  stopVoiceConfirmListening();
  if (voiceSupported()) setVoiceCommandBar('idle', message || 'Toque e fale “confirma”', 'Sem precisar rolar a tela: toque no botão e fale “confirma”, “cancela” ou “fala de novo”.', 'Tocar e falar confirma');
}

function executeVoiceConfirmCommand(command, heard) {
  const current = voiceConfirmState;
  if (!current) return;
  const actions = { confirm: 'salvando...', cancel: 'cancelando...', redo: 'ouvindo de novo...' };
  setVoiceCommandBar('heard', `Você disse: “${heard}”`, actions[command], '');
  // Pequena pausa para a pessoa ver o que foi ouvido; tocar num campo,
  // cancelar ou fechar nesse intervalo interrompe a ação.
  current.executeTimer = setTimeout(() => {
    if (voiceConfirmState !== current) return;
    stopVoiceConfirmListening();
    if (command === 'confirm') {
      const form = document.getElementById('voice-confirm-form');
      if (form) form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    } else if (command === 'cancel') {
      closeModal();
      toast('Lançamento cancelado. Nada foi salvo.');
    } else {
      startVoice(voiceHint);
    }
  }, 550);
}

function startVoiceConfirmListening() {
  const current = voiceConfirmState;
  if (!current || !voiceSupported()) return;
  stopVoiceConfirmListening();
  stopVoiceRecognition(); // garante que a escuta do lançamento soltou o microfone
  current.transientErrors = 0;
  current.stuckCount = 0;
  current.rapidEnds = 0;
  current.startFailures = 0;
  current.deadline = Date.now() + voiceConfirmTimeoutMs;
  current.timeoutTimer = setTimeout(() => {
    if (voiceConfirmState === current && current.listening) {
      voiceCommandIdle('Não ouvi o comando');
    }
  }, voiceConfirmTimeoutMs);
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const launch = () => {
    if (voiceConfirmState !== current || !document.getElementById('voice-confirm-form')) return;
    if (Date.now() >= current.deadline) { voiceCommandIdle('Não ouvi o comando'); return; }
    const recognition = new Recognition(); // instância nova a cada tentativa
    current.recognition = recognition;
    current.listening = true;
    const startedAt = Date.now();
    recognition.lang = 'pt-BR';
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 3;
    setVoiceCommandBar('listening', 'Ouvindo... diga “confirma”', 'Ou fale “cancela” ou “fala de novo”. Tocar num campo pausa a escuta.', 'Parar de ouvir');
    const fab = document.getElementById('voice-fab');
    if (fab) fab.classList.add('listening');
    let finalHeard = '';
    let commandFound = null;
    let fatalError = '';
    let heardAnyEvent = false;
    // Watchdog iOS: escuta do comando travada em silêncio. Aborta e
    // reinicia uma vez; se travar de novo, mostra a orientação iOS
    // com o botão grande, nunca tela morta.
    const watchdog = setTimeout(() => {
      if (voiceConfirmState !== current || heardAnyEvent || commandFound) return;
      current.stuckCount = (current.stuckCount || 0) + 1;
      abortRecognition(recognition);
      if (current.recognition === recognition) current.recognition = null;
      current.listening = false;
      if (current.stuckCount < 2 && Date.now() < current.deadline - 400) {
        setVoiceCommandBar('listening', 'Preparando o microfone...', 'Um instante — já vou ouvir o “confirma”.', 'Parar de ouvir');
        current.restartTimer = setTimeout(launch, 500);
      } else {
        stopVoiceConfirmListening();
        setVoiceCommandBar('error', 'O microfone não respondeu', (iosVoiceGuidance() || 'Confira a permissão do microfone e a internet.') + ' Toque no botão abaixo para tentar de novo ou use os botões de confirmar.', 'Tocar e falar confirma');
      }
    }, voiceWatchdogMs);
    recognition.onresult = event => {
      heardAnyEvent = true;
      if (voiceConfirmState !== current) return;
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const alternatives = [];
        for (let alt = 0; alt < result.length; alt += 1) alternatives.push(result[alt].transcript);
        if (!alternatives.length && result[0]) alternatives.push(result[0].transcript);
        if (result.isFinal) {
          finalHeard = (alternatives[0] || '').trim();
          for (const alternative of alternatives) {
            const command = parseVoiceConfirmCommand(alternative);
            if (command) { commandFound = command; finalHeard = alternative.trim(); break; }
          }
        } else if (alternatives[0]) {
          setVoiceCommandBar('listening', 'Ouvindo... diga “confirma”', `Você está falando: “${alternatives[0].trim()}”`, 'Parar de ouvir');
        }
      }
    };
    recognition.onerror = event => {
      heardAnyEvent = true;
      clearTimeout(watchdog);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        // Sem gesto do usuário o Android pode barrar a escuta automática:
        // o caminho garantido é o botão grande (toque = gesto).
        fatalError = isIOSDevice()
          ? 'Microfone ou ditado não liberado. ' + iosVoiceGuidance() + ' Toque no botão abaixo para tentar de novo ou use os botões de confirmar.'
          : 'A escuta automática não foi liberada neste aparelho. Toque no botão abaixo e fale “confirma” — sem precisar rolar a tela.';
      } else if (event.error === 'network' || event.error === 'audio-capture' || event.error === 'aborted' || event.error === 'no-speech') {
        // Transitórios típicos ao encadear reconhecimentos no Android
        // (microfone ainda liberando, rede oscilando): reinicia dentro
        // da janela em vez de desistir e pedir confirmação manual.
        current.transientErrors = (current.transientErrors || 0) + 1;
        if (current.transientErrors > 6) {
          fatalError = event.error === 'network'
            ? 'Sem internet para reconhecer a voz agora. Toque no botão abaixo para tentar de novo ou use os botões de confirmar.'
            : 'O microfone não respondeu. Toque no botão abaixo e fale “confirma” ou use os botões de confirmar.';
        }
      }
    };
    recognition.onend = () => {
      heardAnyEvent = true;
      clearTimeout(watchdog);
      if (voiceConfirmState !== current) return;
      current.recognition = null;
      current.listening = false;
      if (commandFound) { clearTimeout(current.timeoutTimer); executeVoiceConfirmCommand(commandFound, finalHeard); return; }
      if (fatalError) {
        stopVoiceConfirmListening();
        setVoiceCommandBar('error', 'Não consegui ouvir o comando', fatalError, 'Tocar e falar confirma');
        return;
      }
      if (finalHeard) {
        // Falou algo que não é comando (inclusive frase longa com
        // "confirma" no meio): não executa nada e oferece tentar de novo.
        stopVoiceConfirmListening();
        setVoiceCommandBar('idle', `Ouvi “${finalHeard}”, mas não é um comando`, 'Diga só “confirma”, “cancela” ou “fala de novo” — ou use os botões abaixo.', 'Tocar e falar confirma');
        return;
      }
      // Silêncio ou erro transitório: continua ouvindo até o fim da
      // janela, com respiro crescente se as sessões morrerem rápido
      // demais (onend imediato sem resultado, comum no Android).
      if (Date.now() < current.deadline - 400) {
        const sessionMs = Date.now() - startedAt;
        current.rapidEnds = sessionMs < 700 ? (current.rapidEnds || 0) + 1 : 0;
        const delay = Math.min(400 + current.rapidEnds * 350, 2000);
        setVoiceCommandBar('listening', 'Ouvindo... diga “confirma”', 'Ou fale “cancela” ou “fala de novo”. Tocar num campo pausa a escuta.', 'Parar de ouvir');
        current.restartTimer = setTimeout(launch, delay);
      } else {
        voiceCommandIdle('Não ouvi o comando');
      }
    };
    try { recognition.start(); } catch (error) {
      clearTimeout(watchdog);
      // InvalidStateError: reconhecimento anterior ainda encerrando.
      // Retenta com instância nova e respiro, dentro da janela.
      current.listening = false;
      current.recognition = null;
      current.startFailures = (current.startFailures || 0) + 1;
      if (current.startFailures <= 3 && Date.now() < current.deadline - 600) {
        setVoiceCommandBar('listening', 'Preparando o microfone...', 'Um instante — já vou ouvir o “confirma”.', 'Parar de ouvir');
        current.restartTimer = setTimeout(launch, 500 * current.startFailures);
      } else {
        stopVoiceConfirmListening();
        setVoiceCommandBar('idle', 'Toque e fale “confirma”', 'Sem precisar rolar a tela: toque no botão e fale “confirma”, “cancela” ou “fala de novo”.', 'Tocar e falar confirma');
      }
    }
  };
  launch();
}

function voiceCommandBarHtml(autoListen) {
  if (!voiceSupported()) {
    return `<div class="voice-command-bar unsupported" id="voice-command-bar">
      <span class="voice-command-icon">${icon('mic')}</span>
      <div class="voice-command-copy"><b id="voice-command-title">Confirmação por voz não disponível neste navegador</b><small id="voice-command-sub">Use os botões abaixo para confirmar, cancelar ou falar de novo.</small></div>
    </div>`;
  }
  return `<div class="voice-command-bar ${autoListen ? 'listening' : 'idle'}" id="voice-command-bar" aria-live="polite">
    <span class="voice-command-icon">${icon('mic')}</span>
    <div class="voice-command-copy"><b id="voice-command-title">${autoListen ? 'Ouvindo... diga “confirma”' : 'Toque para confirmar falando'}</b><small id="voice-command-sub">Ou fale “cancela” ou “fala de novo”. Tocar num campo pausa a escuta.</small></div>
    <button type="button" class="voice-command-toggle" id="voice-command-toggle" ${autoListen ? '' : ''}>${autoListen ? 'Parar de ouvir' : 'Tocar e falar confirma'}</button>
  </div>`;
}

function voiceConfirmModal(parsed, options) {
  const autoListen = !options || options.autoListen !== false;
  openModal(`<div class="modal-head"><div><span class="eyebrow">LANÇAMENTO POR VOZ</span><h2>Confira antes de salvar</h2><p>Você falou: “${esc(parsed.transcript)}”</p></div><button class="modal-close" data-close-modal aria-label="Fechar">${icon('x')}</button></div>
  ${voiceCommandBarHtml(autoListen && voiceSupported())}
  <form id="voice-confirm-form"><div class="form-grid" id="voice-confirm-fields">${voiceConfirmFields(parsed)}</div>
  <div class="voice-note"><b class="voice-note-icon">${icon('mic')}</b><span>Entendi como <b>${VOICE_TYPE_LABELS[parsed.type]}</b> de <b>${currency(parsed.amount)}</b>. Ajuste qualquer campo antes de confirmar — nada é salvo sem a sua confirmação.</span></div>
  <div class="modal-footer voice-confirm-actions">
    <button type="button" class="secondary-button" data-close-modal>Cancelar</button>
    <button type="button" class="secondary-button" id="voice-retry">${icon('mic', 'icon icon-sm')} Falar de novo</button>
    <button type="submit" class="primary-button small-primary">${icon('check', 'icon icon-sm')} Confirmar e salvar</button>
  </div></form>`);
  const form = document.getElementById('voice-confirm-form');
  voiceConfirmState = { parsed, recognition: null, listening: false, deadline: 0, startTimer: null, timeoutTimer: null, executeTimer: null, restartTimer: null };
  const commandToggle = document.getElementById('voice-command-toggle');
  if (commandToggle) commandToggle.addEventListener('click', () => {
    if (voiceConfirmState && (voiceConfirmState.listening || voiceConfirmState.startTimer)) voiceCommandIdle('Escuta pausada');
    else startVoiceConfirmListening();
  });
  // Tocar num campo para editar pausa a escuta na hora (e cancela uma
  // ação por voz ainda não executada); o botão retoma quando quiser.
  const pauseForEdit = event => {
    if (!event.target.closest('input, select, textarea')) return;
    if (voiceConfirmState && (voiceConfirmState.listening || voiceConfirmState.startTimer || voiceConfirmState.executeTimer)) {
      voiceCommandIdle('Escuta pausada para você editar');
    }
  };
  form.addEventListener('focusin', pauseForEdit);
  form.addEventListener('pointerdown', pauseForEdit);
  document.getElementById('voice-retry').addEventListener('click', () => startVoice(voiceHint));
  document.getElementById('voice-type-select').addEventListener('change', event => {
    const data = new FormData(form);
    const updated = { ...parsed, type: event.target.value, amount: parseAmount(data.get('amount')) || parsed.amount, description: String(data.get('description') || parsed.description) };
    if (updated.type === 'receita' && !updated.source) updated.source = 'Outras rendas';
    if (updated.type === 'obra' && !updated.projectId) updated.projectId = state.selectedProjectId;
    if ((updated.type === 'gasto' || updated.type === 'compromisso') && !FAMILY_CATEGORIES.some(category => category.name === updated.category)) updated.category = 'Outros';
    voiceConfirmModal(updated, { autoListen: false });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    stopVoiceConfirmListening();
    saveVoiceEntry(new FormData(form), parsed);
    // Se não salvou (valor inválido), a tela continua aberta: oferece
    // voltar a ouvir o comando.
    if (document.getElementById('voice-confirm-form') && voiceSupported()) {
      setVoiceCommandBar('idle', 'Confira o valor e tente de novo', 'Diga “confirma” depois de corrigir — toque no botão acima e fale — ou use os botões abaixo.', 'Tocar e falar confirma');
    }
  });
  if (autoListen && voiceSupported()) {
    // Respiro para o reconhecimento anterior liberar o microfone.
    voiceConfirmState.startTimer = setTimeout(() => {
      if (voiceConfirmState) voiceConfirmState.startTimer = null;
      startVoiceConfirmListening();
    }, 700);
  }
}

function saveVoiceEntry(data, parsed, options) {
  const stay = Boolean(options && options.stay);
  const type = data.get('type');
  const amount = parseAmount(data.get('amount'));
  const description = String(data.get('description') || '').trim() || VOICE_TYPE_LABELS[type];
  if (!amount || amount <= 0) { toast('Informe um valor maior que zero para salvar.'); return; }
  if (type === 'obra') {
    if (state.user.role !== 'admin') { toast('Este perfil só lança na área da família.'); return; }
    const project = projectById(data.get('projectId'));
    const dateISO = data.get('dateISO') || todayISO();
    state.data.expenses.unshift({ id: Date.now(), date: dateLabelFromISO(dateISO), dateISO, projectId: project.id, description, supplier: String(data.get('supplier') || 'Lançamento por voz'), category: data.get('category'), payment: data.get('payment'), amount });
    project.spent += amount;
    project.progress = Math.min(99, Math.round((project.spent / project.budget) * 100));
    state.selectedProjectId = project.id;
    save(); if (!stay) { closeModal(); navigate('despesas'); toast(`Despesa de ${currency(amount)} lançada em ${project.name}.`); } return true;
  } else if (type === 'receita') {
    const dateISO = data.get('dateISO') || todayISO();
    const monthKey = String(dateISO).slice(0, 7);
    familyData().incomes.push({ id: Date.now(), person: data.get('person'), source: data.get('source'), description, monthKey, expected: amount, received: data.get('received') === 'on' ? amount : 0 });
    state.familyMonth = monthKey;
    save(); if (!stay) { closeModal(); navigate('pessoal'); toast(`Receita de ${currency(amount)} lançada no planejamento da família.`); } return true;
  } else if (type === 'compromisso') {
    const category = data.get('category');
    const monthKey = data.get('monthKey') || monthKeyOf(new Date());
    const existing = familyData().commitments.find(item => item.category === category && voiceNormalize(item.name) === voiceNormalize(description));
    const values = { name: description, category, person: data.get('person'), defaultAmount: amount, dueDay: Math.min(31, Math.max(1, Number(data.get('dueDay') || 10))), startMonthKey: monthKey, active: true };
    if (existing) Object.assign(existing, values);
    else familyData().commitments.push({ id: Date.now(), ...values });
    state.familyMonth = monthKey;
    save(); if (!stay) { closeModal(); navigate('pessoal'); toast(existing ? `Compromisso ${description} atualizado para ${currency(amount)} por mês.` : `Compromisso ${description} de ${currency(amount)} por mês criado.`); } return true;
  } else {
    const dateISO = data.get('dateISO') || todayISO();
    state.data.personalExpenses.unshift({ id: Date.now(), person: data.get('person'), amount, category: data.get('category'), description, payment: data.get('payment'), dateISO, date: dateLabelFromISO(dateISO), monthKey: String(dateISO).slice(0, 7) });
    state.familyMonth = String(dateISO).slice(0, 7);
    save(); if (!stay) { closeModal(); navigate('pessoal'); toast(`Gasto de ${currency(amount)} lançado no planejamento da família.`); } return true;
  }
}

/* ===== Modo Direção: ciclo 100% falado, olhos na rua =====
   Um toque no orbe gigante e o resto é conversa: o sistema fala,
   ouve o lançamento, fala o resumo, ouve "confirma" e salva.
   Trava anti-eco essencial: a escuta só começa DEPOIS que a fala
   do sistema termina (onend do TTS + respiro), para o microfone
   nunca ouvir a própria voz do sistema e disparar comando. */
const drive = {
  active: false, phase: 'idle', parsed: null, retries: 0,
  recognition: null, wakeLock: null, speaking: false, savedCount: 0, stuckCount: 0,
};

function driveSetScreen(title, sub) {
  const titleEl = document.getElementById('drive-title');
  const subEl = document.getElementById('drive-sub');
  const orb = document.getElementById('drive-orb');
  if (titleEl) titleEl.textContent = title;
  if (subEl) subEl.textContent = sub || '';
  if (orb) {
    orb.classList.toggle('listening', drive.phase.startsWith('listening'));
    orb.classList.toggle('speaking', drive.phase === 'speaking');
  }
}

function driveSpeak(text, done) {
  driveStopListening(); // aborta qualquer escuta antes de falar (anti-eco + iOS)
  drive.phase = 'speaking';
  drive.speaking = true;
  let finished = false;
  let started = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    drive.speaking = false;
    // Respiro após a fala: o microfone só abre com a voz do sistema
    // já encerrada, nunca durante ela (trava anti-eco).
    setTimeout(() => { if (drive.active && done) done(); }, 380);
  };
  const synth = window.speechSynthesis;
  if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') {
    setTimeout(finish, 450);
    return;
  }
  try {
    if (synth.resume) synth.resume(); // iOS pode deixar o TTS pausado
    synth.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.02;
    const ptVoice = refreshPtVoice();
    if (ptVoice) utterance.voice = ptVoice;
    utterance.onstart = () => { started = true; };
    utterance.onend = finish;
    utterance.onerror = finish;
    synth.speak(utterance);
    // Watchdog iOS: se a fala nem começar (TTS dormindo/bloqueado),
    // não trava o ciclo esperando um onend que nunca vem.
    setTimeout(() => { if (!started) finish(); }, 1800);
    // Segurança: se começou mas o onend nunca vier, segue o ciclo.
    setTimeout(finish, Math.min(14000, 2500 + text.length * 95));
  } catch (error) {
    setTimeout(finish, 450);
  }
}

function driveStopListening() {
  if (drive.recognition) {
    abortRecognition(drive.recognition);
    drive.recognition = null;
  }
}
function driveShowGuidance(title, message) {
  drive.phase = 'idle';
  driveSetScreen(title, message);
  const help = document.getElementById('drive-help');
  if (help) { help.textContent = message; help.hidden = false; }
  const orbLabel = document.querySelector('.drive-orb-label');
  if (orbLabel) orbLabel.textContent = 'TENTAR DE NOVO';
  const rootEl = document.getElementById('drive-root');
  if (rootEl) rootEl.classList.add('guidance');
}

function driveListen(phase, onFinal, onFail) {
  if (!drive.active || drive.speaking) return; // nunca ouvir falando (anti-eco)
  if (!voiceSupported()) { onFail('unsupported'); return; }
  drive.phase = phase;
  driveStopListening();
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new Recognition();
  drive.recognition = recognition;
  recognition.lang = 'pt-BR';
  recognition.interimResults = true;
  recognition.continuous = false;
  recognition.maxAlternatives = 1;
  let settled = false;
  let heardAnyEvent = false;
  const settle = (fn, arg) => {
    if (settled) return;
    settled = true;
    clearTimeout(watchdog);
    drive.recognition = null;
    if (drive.active) fn(arg);
  };
  // Watchdog iOS: escuta travada em silêncio (sem resultado/erro/fim,
  // típico do PWA instalado no iPhone). Aborta e tenta uma vez de
  // novo na mesma fase; no segundo travamento, orienta na tela.
  const watchdog = setTimeout(() => {
    if (settled || heardAnyEvent) return;
    drive.stuckCount = (drive.stuckCount || 0) + 1;
    settled = true;
    abortRecognition(recognition);
    if (drive.recognition === recognition) drive.recognition = null;
    if (!drive.active) return;
    if (drive.stuckCount < 2) {
      driveSetScreen('Preparando o microfone...', 'Um instante, vou tentar ouvir de novo.');
      setTimeout(() => { if (drive.active && !drive.speaking) driveListen(phase, onFinal, onFail); }, 600);
    } else {
      onFail('stuck');
    }
  }, voiceWatchdogMs);
  recognition.onresult = event => {
    heardAnyEvent = true;
    drive.stuckCount = 0;
    let interim = '';
    let finalText = '';
    for (let i = event.resultIndex || 0; i < event.results.length; i++) {
      const result = event.results[i];
      const transcript = result[0] && result[0].transcript ? result[0].transcript : '';
      if (result.isFinal) finalText += transcript;
      else interim += transcript;
    }
    const heard = document.getElementById('drive-heard');
    if (heard && (interim || finalText)) heard.textContent = '“' + (finalText || interim).trim() + '”';
    if (finalText.trim()) settle(onFinal, finalText.trim());
  };
  recognition.onerror = event => { heardAnyEvent = true; settle(onFail, (event && event.error) || 'error'); };
  recognition.onend = () => { heardAnyEvent = true; settle(onFail, 'no-speech'); };
  try {
    recognition.start();
  } catch (error) {
    settle(onFail, 'start-error');
  }
}

function driveAmountSpoken(amount) {
  const value = Number(amount || 0);
  const reais = Math.floor(value);
  const centavos = Math.round((value - reais) * 100);
  let text = reais.toLocaleString('pt-BR') + (reais === 1 ? ' real' : ' reais');
  if (centavos) text += ' e ' + centavos + (centavos === 1 ? ' centavo' : ' centavos');
  return text;
}

function driveSummary(parsed) {
  const amount = driveAmountSpoken(parsed.amount);
  if (parsed.type === 'obra') {
    const project = projectById(parsed.projectId);
    return `${parsed.description}, ${amount}, obra ${project ? project.name : ''}, ${parsed.payment === 'Cartão' ? 'cartão' : parsed.payment}. Confirma?`;
  }
  if (parsed.type === 'receita') {
    return `Receita: ${parsed.description}, ${amount}, ${parsed.received ? 'já recebido' : 'previsto'}. Confirma?`;
  }
  if (parsed.type === 'compromisso') {
    return `Compromisso mensal: ${parsed.description}, ${amount} por mês, vence dia ${parsed.dueDay || 10}. Confirma?`;
  }
  return `${parsed.description}, ${amount}, família, ${parsed.payment === 'Cartão' ? 'cartão' : parsed.payment}. Confirma?`;
}

function driveSaveParsed(parsed) {
  const data = new FormData();
  data.set('type', parsed.type);
  data.set('amount', String(parsed.amount));
  data.set('description', parsed.description || '');
  data.set('dateISO', parsed.dateISO || todayISO());
  data.set('person', parsed.person || (state.user.role === 'personal' ? 'Amanda' : 'Cleber'));
  data.set('category', parsed.category || 'Outros');
  data.set('source', parsed.source || 'Outras rendas');
  data.set('supplier', parsed.supplier || 'Lançamento por voz');
  data.set('projectId', String(parsed.projectId || state.selectedProjectId || ''));
  data.set('dueDay', String(parsed.dueDay || 10));
  data.set('monthKey', String(parsed.dateISO || todayISO()).slice(0, 7));
  data.set('payment', parsed.type === 'obra'
    ? (parsed.payment === 'Cartão' ? 'Cartão final 2184' : parsed.payment)
    : (parsed.payment === 'Cartão' ? 'Cartão pessoal' : parsed.payment));
  if (parsed.received) data.set('received', 'on');
  return saveVoiceEntry(data, parsed, { stay: true });
}

function driveAskAnother(message) {
  drive.phase = 'speaking';
  const count = document.getElementById('drive-count');
  if (count) count.textContent = drive.savedCount ? drive.savedCount + ' salvo(s) nesta sessão' : '';
  driveSetScreen(message, 'Fale “outro” para lançar mais um, ou “encerrar” para sair.');
  driveSpeak(`${message} Quer lançar outro?`, () => {
    driveSetScreen('Quer lançar outro?', 'Fale “outro” ou “encerrar”.');
    driveListen('listening-again', text => {
      const normalized = voiceNormalize(text);
      if (['sim', 'outro', 'outra', 'quero', 'lancar outro', 'mais um', 'continua', 'continuar'].includes(normalized)) {
        drive.retries = 0;
        driveStartCycle();
      } else if (['nao', 'encerrar', 'encerra', 'sair', 'para', 'parar', 'chega', 'acabou'].includes(normalized)) {
        exitDriveMode(true);
      } else if (drive.retries < 1) {
        drive.retries += 1;
        driveAskAnother('Não entendi.');
      } else {
        exitDriveMode(true);
      }
    }, error => {
      if (error === 'stuck' || error === 'not-allowed' || error === 'service-not-allowed') {
        driveShowGuidance('O microfone não respondeu', (iosVoiceGuidance() || 'Confira a permissão do microfone e a internet.') + ' Toque no botão grande para tentar de novo.');
        return;
      }
      exitDriveMode(true);
    });
  });
}

function driveListenConfirm() {
  driveSetScreen('Confirma?', 'Fale “confirma”, “cancela” ou “fala de novo”.');
  driveListen('listening-confirm', text => {
    const normalized = voiceNormalize(text);
    if (['encerrar', 'encerra', 'sair'].includes(normalized)) { exitDriveMode(true); return; }
    const command = parseVoiceConfirmCommand(text);
    if (command === 'confirm') {
      const ok = driveSaveParsed(drive.parsed);
      drive.parsed = null;
      if (ok) drive.savedCount += 1;
      drive.retries = 0;
      driveAskAnother(ok ? 'Salvo.' : 'Não consegui salvar.');
    } else if (command === 'cancel') {
      drive.parsed = null;
      drive.retries = 0;
      driveAskAnother('Cancelado.');
    } else if (command === 'redo') {
      drive.parsed = null;
      drive.retries = 0;
      driveStartCycle();
    } else if (drive.retries < 2) {
      drive.retries += 1;
      driveSetScreen('Não entendi', 'Fale “confirma” ou “cancela”.');
      driveSpeak('Não entendi. Fala confirma ou cancela.', driveListenConfirm);
    } else {
      drive.parsed = null;
      driveAskAnother('Não entendi o comando, não salvei nada.');
    }
  }, error => {
    if (error === 'stuck' || error === 'not-allowed' || error === 'service-not-allowed') {
      driveShowGuidance('O microfone não respondeu', (iosVoiceGuidance() || 'Confira a permissão do microfone e a internet.') + ' Toque no botão grande para tentar de novo — nada foi salvo ainda.');
      return;
    }
    if (drive.retries < 2) {
      drive.retries += 1;
      driveSpeak('Não ouvi. Fala confirma ou cancela.', driveListenConfirm);
    } else {
      drive.parsed = null;
      driveAskAnother('Não ouvi o comando, não salvei nada.');
    }
  });
}

function driveListenEntry() {
  driveSetScreen('Ouvindo...', 'Fale o lançamento com o valor.');
  driveListen('listening-entry', text => {
    const normalized = voiceNormalize(text);
    if (['encerrar', 'encerra', 'sair', 'cancelar', 'cancela'].includes(normalized)) { exitDriveMode(true); return; }
    const parsed = parseVoiceCommand(text, {
      role: state.user.role,
      hint: state.user.role === 'personal' ? 'familia' : '',
      person: state.user.role === 'personal' ? 'Amanda' : 'Cleber',
      projects: state.data.projects,
      selectedProjectId: state.selectedProjectId,
      today: todayISO(),
    });
    if (parsed.error) {
      if (drive.retries < 2) {
        drive.retries += 1;
        driveSetScreen('Não entendi', 'Fale de novo, com o valor. Ex.: “Mercado 620 no cartão”.');
        driveSpeak('Não entendi. Fala de novo, com o valor.', driveListenEntry);
      } else {
        driveAskAnother('Não consegui entender o lançamento.');
      }
      return;
    }
    drive.parsed = parsed;
    drive.retries = 0;
    driveSetScreen('Confirma?', driveSummary(parsed).replace(' Confirma?', ''));
    driveSpeak(driveSummary(parsed), driveListenConfirm);
  }, error => {
    if (error === 'stuck') {
      driveShowGuidance('O microfone não respondeu', (iosVoiceGuidance() || 'Confira a permissão do microfone e a internet.') + ' Depois toque no botão grande para tentar de novo.');
      driveSpeak('O microfone não respondeu. Confira as orientações na tela e toque no botão para tentar de novo.', () => { drive.phase = 'idle'; });
      return;
    }
    if (error === 'not-allowed' || error === 'service-not-allowed' || error === 'unsupported') {
      driveShowGuidance('Microfone não liberado', isIOSDevice()
        ? iosVoiceGuidance() + ' Depois toque no botão grande para tentar de novo.'
        : 'Libere o microfone para este site e toque no orbe para tentar de novo.');
      driveSpeak('O microfone não está liberado. Confira as orientações na tela e toque no botão para tentar de novo.', () => { drive.phase = 'idle'; });
      return;
    }
    if (drive.retries < 2) {
      drive.retries += 1;
      driveSetScreen('Não ouvi', 'Fale de novo, com o valor.');
      driveSpeak('Não ouvi. Fala de novo, com o valor.', driveListenEntry);
    } else {
      driveAskAnother('Não consegui ouvir o lançamento.');
    }
  });
}

function driveStartCycle() {
  if (!drive.active) return;
  drive.parsed = null;
  const heard = document.getElementById('drive-heard');
  if (heard) heard.textContent = '';
  driveSetScreen('Pode falar', 'Ex.: “Gastei 480 de porcelanato na obra, paguei no Pix”.');
  driveSpeak('Pode falar o lançamento.', driveListenEntry);
}

async function driveRequestWakeLock() {
  try {
    if (navigator.wakeLock && navigator.wakeLock.request && document.visibilityState !== 'hidden') {
      drive.wakeLock = await navigator.wakeLock.request('screen');
      if (drive.wakeLock && drive.wakeLock.addEventListener) {
        drive.wakeLock.addEventListener('release', () => {
          drive.wakeLock = null;
          if (drive.active && document.visibilityState === 'visible') driveRequestWakeLock();
        });
      }
    }
  } catch (error) { drive.wakeLock = null; /* sem suporte (iOS antigo): segue em silêncio */ }
}

function enterDriveMode() {
  if (drive.active) return;
  stopVoiceRecognition();
  stopVoiceConfirmListening();
  drive.active = true;
  drive.phase = 'idle';
  drive.parsed = null;
  drive.retries = 0;
  drive.savedCount = 0;
  drive.stuckCount = 0;
  primeSpeechSynthesis(); // gesto do toque: acorda o TTS no iOS
  driveRequestWakeLock(); // dentro do gesto de entrar (iOS 16.4+)
  const root = document.createElement('div');
  root.id = 'drive-root';
  root.className = 'drive-root';
  root.innerHTML = `
    <div class="drive-top">
      <span class="drive-brand">${icon('steering', 'icon icon-sm')} MODO DIREÇÃO</span>
      <span class="drive-count" id="drive-count"></span>
    </div>
    <p class="drive-warning">Celular no suporte, olhos na rua. Se precisar olhar ou tocar, pare o carro.</p>
    <button type="button" id="drive-orb" class="drive-orb" aria-label="Toque e fale o lançamento">
      <span class="drive-orb-ring" aria-hidden="true"></span>
      ${icon('mic')}
      <span class="drive-orb-label">TOQUE E FALE</span>
    </button>
    <h2 id="drive-title" class="drive-title">Toque e fale</h2>
    <p id="drive-sub" class="drive-sub">Um toque e o resto é falado: lançamento, resumo e confirmação.</p>
    <p id="drive-heard" class="drive-heard" aria-live="polite"></p>
    <p id="drive-help" class="drive-help" hidden></p>
    <button type="button" id="drive-exit" class="drive-exit">Encerrar modo direção</button>`;
  document.body.appendChild(root);
  document.body.classList.add('drive-active');
  document.getElementById('drive-orb').addEventListener('click', () => {
    primeSpeechSynthesis();
    driveRequestWakeLock();
    if (drive.phase === 'idle') {
      drive.retries = 0;
      drive.stuckCount = 0;
      const help = document.getElementById('drive-help');
      if (help) help.hidden = true;
      const rootEl = document.getElementById('drive-root');
      if (rootEl) rootEl.classList.remove('guidance');
      const orbLabel = document.querySelector('.drive-orb-label');
      if (orbLabel) orbLabel.textContent = 'TOQUE E FALE';
      driveStartCycle();
    }
  });
  document.getElementById('drive-exit').addEventListener('click', () => exitDriveMode(false));
  if (!voiceSupported()) {
    driveSetScreen('Voz não disponível', 'Use o Chrome no Android ou o Safari atualizado no iPhone, com internet e microfone liberado.');
  }
}

function exitDriveMode(spoken) {
  if (!drive.active) return;
  drive.active = false;
  drive.phase = 'idle';
  drive.parsed = null;
  driveStopListening();
  if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (error) { /* sem TTS */ } }
  drive.speaking = false;
  if (drive.wakeLock) {
    try { drive.wakeLock.release(); } catch (error) { /* já liberado */ }
    drive.wakeLock = null;
  }
  const root = document.getElementById('drive-root');
  if (root) root.remove();
  document.body.classList.remove('drive-active');
  render();
  if (spoken) {
    // Aviso falado de encerramento, já fora do modo (sem escuta depois).
    const synth = window.speechSynthesis;
    if (synth && typeof window.SpeechSynthesisUtterance === 'function') {
      try {
        const utterance = new window.SpeechSynthesisUtterance('Modo direção encerrado.');
        utterance.lang = 'pt-BR';
        const ptVoice = refreshPtVoice();
        if (ptVoice) utterance.voice = ptVoice;
        synth.speak(utterance);
      } catch (error) { /* sem TTS */ }
    }
  }
  toast(drive.savedCount ? `Modo direção encerrado. ${drive.savedCount} lançamento(s) salvo(s).` : 'Modo direção encerrado.');
}

document.addEventListener('visibilitychange', () => {
  if (!drive.active) return;
  if (document.visibilityState === 'visible') driveRequestWakeLock();
});

/* ===== Demo IA: leitura de foto da nota (v13, aviso v14) =====
   Demonstração simulada com notas de exemplo renderizadas na UI:
   a extração é conhecida e conferível, e o lançamento salvo é real
   (obra ou família). NÃO há IA real nem backend nesta versão — a
   leitura automática de qualquer foto entra na versão com IA
   conectada (chave fora do site). Foto própria NÃO passa pela
   animação de leitura (v14, após teste real do Thiago fotografando
   uma parede): vai direto para a conferência manual com banner de
   aviso impossível de não ver, preview e campos vazios editáveis,
   sem inventar valores nem afirmar o conteúdo da foto. Amanda só
   vê cenários e destino da família. */
const RECEIPT_AI_OWN_PHOTO_NOTICE = 'Foto recebida. Nesta demonstração, a leitura automática funciona nas notas de exemplo; foto própria ainda não é lida — complete os campos ou use uma nota de exemplo. Na versão com IA conectada, qualquer nota é lida automaticamente.';
const RECEIPT_AI_SCENARIOS = [
  {
    id: 'material-obra', scope: 'obra', title: 'Nota de material de obra', hint: 'Depósito · porcelanato e argamassa',
    supplier: 'Casa Forte Materiais', category: 'Material', payment: 'Pix', confidence: 98,
    description: 'Material de revestimento (nota lida por IA — demo)',
    items: [
      { description: 'Porcelanato acetinado 60x60 (cx)', qty: 12, unit: 189.90 },
      { description: 'Argamassa ACIII 20kg', qty: 18, unit: 32.50 },
      { description: 'Rejunte flexível 5kg', qty: 5, unit: 24.90 },
      { description: 'Espaçador nivelador (pct)', qty: 4, unit: 18.75 },
    ],
  },
  {
    id: 'mercado-familia', scope: 'familia', title: 'Cupom de mercado', hint: 'Família · compra do mês',
    supplier: 'Mercado Bom Preço', category: 'Mercado', payment: 'Cartão pessoal', confidence: 97,
    description: 'Mercado (cupom lido por IA — demo)',
    items: [
      { description: 'Arroz tipo 1 · 5kg', qty: 1, unit: 32.90 },
      { description: 'Feijão carioca · 1kg', qty: 4, unit: 8.49 },
      { description: 'Leite integral · 1L', qty: 12, unit: 5.79 },
      { description: 'Café torrado · 500g', qty: 2, unit: 18.90 },
      { description: 'Frango inteiro · kg', qty: 3, unit: 14.99 },
    ],
  },
  {
    id: 'combustivel-familia', scope: 'familia', title: 'Nota do posto', hint: 'Família · combustível',
    supplier: 'Posto Estrada Real', category: 'Combustível', payment: 'Cartão pessoal', confidence: 96,
    description: 'Combustível (nota lida por IA — demo)',
    items: [
      { description: 'Gasolina comum · litro', qty: 40, unit: 6.19 },
      { description: 'Aditivo para combustível', qty: 1, unit: 39.90 },
    ],
  },
];
const receiptAi = { timers: [], draft: null, photoUrl: '' };
const receiptAiRound = value => Math.round(Number(value || 0) * 100) / 100;
const receiptAiItemsTotal = items => receiptAiRound((items || []).reduce((sum, item) => sum + Number(item.qty || 0) * Number(item.unit || 0), 0));
function receiptAiClearTimers() { receiptAi.timers.forEach(timer => clearTimeout(timer)); receiptAi.timers = []; }
function receiptAiScenarios() {
  return state.user.role === 'admin' ? RECEIPT_AI_SCENARIOS : RECEIPT_AI_SCENARIOS.filter(scenario => scenario.scope === 'familia');
}
function receiptAiHead(subtitle) {
  return `<div class="modal-head"><div><span class="receipt-ai-badge">${icon('spark', 'icon icon-sm')} Demonstração</span><h2>Ler nota com IA</h2><p>${esc(subtitle)}</p></div><button class="modal-close" data-receipt-ai-close aria-label="Fechar">${icon('x')}</button></div>`;
}
function openReceiptAi(context) {
  receiptAiClearTimers();
  const isAdmin = state.user.role === 'admin';
  const cards = receiptAiScenarios().map(scenario => `
    <button type="button" class="receipt-ai-scenario" data-receipt-ai-scenario="${scenario.id}">
      <span class="receipt-ai-scenario-icon">${icon(scenario.scope === 'obra' ? 'building' : 'receipt')}</span>
      <span class="receipt-ai-scenario-copy"><b>${esc(scenario.title)}</b><small>${esc(scenario.hint)}</small><small>${esc(scenario.supplier)} · ${currency(receiptAiItemsTotal(scenario.items))}</small></span>
      <span class="receipt-ai-scenario-go">${icon('arrowRight', 'icon icon-sm')}</span>
    </button>`).join('');
  openModal(`<div class="receipt-ai">
    ${receiptAiHead(isAdmin ? 'Aponte para a nota e o lançamento nasce preenchido: fornecedor, itens, total e destino. Você só confere e confirma.' : 'Aponte para o cupom e o gasto da família nasce preenchido. Você só confere e confirma.')}
    <div class="receipt-ai-grid">
      <div>
        <p class="receipt-ai-label">Experimente com uma nota de exemplo</p>
        <div class="receipt-ai-scenarios">${cards}</div>
      </div>
      <div>
        <p class="receipt-ai-label">Ou use a sua nota</p>
        <div class="receipt-ai-photo-actions">
          <label class="receipt-ai-photo-button">${icon('camera')} Fotografar a nota<input type="file" accept="image/*" capture="environment" data-receipt-ai-photo hidden /></label>
          <label class="receipt-ai-photo-button secondary">${icon('paperclip')} Escolher foto<input type="file" accept="image/*" data-receipt-ai-photo hidden /></label>
        </div>
        <p class="receipt-ai-note"><b>Atenção:</b> nesta demonstração, a leitura automática funciona só nas notas de exemplo. Foto própria ainda não é lida — os campos vêm vazios para você completar. A leitura de qualquer foto entra na versão com IA conectada.</p>
      </div>
    </div>
    <div class="modal-footer"><button type="button" class="secondary-button" data-receipt-ai-close>Fechar</button></div>
  </div>`);
  bindReceiptAiCommon();
  document.querySelectorAll('[data-receipt-ai-scenario]').forEach(button => button.addEventListener('click', () => {
    const scenario = receiptAiScenarios().find(item => item.id === button.dataset.receiptAiScenario);
    if (scenario) receiptAiStartScan({ scenario });
  }));
  document.querySelectorAll('[data-receipt-ai-photo]').forEach(input => input.addEventListener('change', () => {
    const file = input.files && input.files[0];
    if (!file) return;
    if (receiptAi.photoUrl) URL.revokeObjectURL(receiptAi.photoUrl);
    receiptAi.photoUrl = URL.createObjectURL(file);
    receiptAiOwnPhoto({ photoUrl: receiptAi.photoUrl, photoName: file.name, context });
  }));
}
function bindReceiptAiCommon() {
  document.querySelectorAll('[data-receipt-ai-close]').forEach(button => button.addEventListener('click', () => { receiptAiClearTimers(); closeModal(); }));
}
function receiptAiPaperHtml(scenario) {
  const total = receiptAiItemsTotal(scenario.items);
  const rows = scenario.items.map(item => `<div class="receipt-paper-row" data-scan-field="items"><span>${esc(item.description)}<small>${item.qty} × ${currency(item.unit)}</small></span><b>${currency(receiptAiRound(item.qty * item.unit))}</b></div>`).join('');
  return `<div class="receipt-paper" aria-label="Nota de exemplo">
    <div class="receipt-paper-head" data-scan-field="supplier"><b>${esc(scenario.supplier.toUpperCase())}</b><small>CUPOM DE DEMONSTRAÇÃO · SEM VALOR FISCAL</small></div>
    <div class="receipt-paper-meta" data-scan-field="date"><span>Data: ${esc(dateLabelFromISO(todayISO()))}</span><span>${esc(scenario.payment)}</span></div>
    <div class="receipt-paper-items">${rows}</div>
    <div class="receipt-paper-total" data-scan-field="total"><span>TOTAL</span><b>${currency(total)}</b></div>
    <div class="receipt-paper-barcode" aria-hidden="true"></div>
    <small class="receipt-paper-foot">Obrigado pela preferência</small>
  </div>`;
}
function receiptAiOwnPhoto(source) {
  /* Foto própria: sem animação de leitura e sem etapas de
     "identificando" — nada foi lido. Direto para a conferência
     manual, onde o banner de aviso fica fixo no topo. */
  receiptAiClearTimers();
  const isAdmin = state.user.role === 'admin';
  const obraContext = source.context === 'obra' && isAdmin;
  receiptAi.draft = {
    supplier: '', dateISO: todayISO(), payment: 'Pix', category: obraContext ? 'Material' : 'Mercado',
    description: '', items: [{ description: '', qty: 1, unit: 0 }], total: 0, confidence: null,
    destination: obraContext ? String(state.selectedProjectId || state.data.projects[0]?.id || '') : 'familia',
    scope: obraContext ? 'obra' : 'familia', simulated: false, ownPhoto: true,
    photoName: source.photoName || '', photoUrl: source.photoUrl || '',
  };
  receiptAiConfirm();
}
function receiptAiStartScan(source) {
  receiptAiClearTimers();
  const scenario = source.scenario || null;
  if (!scenario) { receiptAiOwnPhoto(source); return; }
  const isAdmin = state.user.role === 'admin';
  const draft = {
    supplier: scenario.supplier, dateISO: todayISO(), payment: scenario.payment, category: scenario.category,
    description: scenario.description, items: structuredClone(scenario.items),
    total: receiptAiItemsTotal(scenario.items), confidence: scenario.confidence,
    destination: scenario.scope === 'obra' && isAdmin ? String(state.selectedProjectId || state.data.projects[0]?.id || '') : 'familia',
    scope: scenario.scope, simulated: true,
  };
  receiptAi.draft = draft;
  const visual = receiptAiPaperHtml(scenario);
  openModal(`<div class="receipt-ai">
    ${receiptAiHead('Lendo a nota de exemplo…')}
    <div class="receipt-scan-stage">
      <div class="receipt-scan-visual">${visual}<span class="receipt-scan-line" aria-hidden="true"></span><span class="receipt-scan-corners" aria-hidden="true"></span></div>
      <div class="receipt-scan-side">
        <p class="receipt-scan-step" data-receipt-ai-step>Lendo a nota…</p>
        <div class="receipt-scan-progress"><i data-receipt-ai-progress></i></div>
        <ul class="receipt-scan-checks">
          <li data-receipt-ai-check="supplier">${icon('check', 'icon icon-sm')} Fornecedor</li>
          <li data-receipt-ai-check="date">${icon('check', 'icon icon-sm')} Data e pagamento</li>
          <li data-receipt-ai-check="items">${icon('check', 'icon icon-sm')} Itens da nota</li>
          <li data-receipt-ai-check="total">${icon('check', 'icon icon-sm')} Total conferido</li>
        </ul>
      </div>
    </div>
    <div class="modal-footer">
      <button type="button" class="secondary-button" data-receipt-ai-back>Voltar</button>
      <button type="button" class="primary-button small-primary" data-receipt-ai-skip>Pular leitura</button>
    </div>
  </div>`);
  bindReceiptAiCommon();
  const finish = () => { receiptAiClearTimers(); receiptAiConfirm(); };
  document.querySelector('[data-receipt-ai-skip]')?.addEventListener('click', finish);
  document.querySelector('[data-receipt-ai-back]')?.addEventListener('click', () => { receiptAiClearTimers(); openReceiptAi(draft.scope); });
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) { finish(); return; }
  const steps = [
    ['supplier', 'Identificando o fornecedor…', 24],
    ['date', 'Lendo data e pagamento…', 48],
    ['items', 'Identificando os itens…', 76],
    ['total', 'Conferindo o total…', 100],
  ];
  steps.forEach(([field, label, percent], index) => {
    receiptAi.timers.push(setTimeout(() => {
      const stepEl = document.querySelector('[data-receipt-ai-step]');
      if (!stepEl) return;
      stepEl.textContent = label;
      const bar = document.querySelector('[data-receipt-ai-progress]');
      if (bar) bar.style.width = `${percent}%`;
      document.querySelectorAll(`[data-scan-field="${field}"]`).forEach(el => el.classList.add('scan-hit'));
      document.querySelector(`[data-receipt-ai-check="${field}"]`)?.classList.add('done');
    }, 450 + index * 560));
  });
  receiptAi.timers.push(setTimeout(finish, 450 + steps.length * 560 + 350));
}
function receiptAiCategoryOptions(destination, selected) {
  const categories = destination === 'familia' ? FAMILY_CATEGORIES.map(item => item.name) : ['Material', 'Mão de obra', 'Serviço', 'Logística', 'Imposto'];
  return categories.map(category => `<option ${category === selected ? 'selected' : ''}>${esc(category)}</option>`).join('');
}
function receiptAiDuplicate(draft) {
  const supplier = voiceNormalize(draft.supplier || '');
  if (!supplier || !(draft.total > 0)) return null;
  const same = entry => Math.abs(Number(entry.amount || 0) - draft.total) < 0.005
    && (entry.dateISO === draft.dateISO || entry.date === dateLabelFromISO(draft.dateISO))
    && voiceNormalize(entry.supplier || entry.description || '').includes(supplier);
  return state.data.expenses.find(same) || (state.data.personalExpenses || []).find(same) || null;
}
function receiptAiConfirm() {
  const draft = receiptAi.draft;
  if (!draft) return;
  const isAdmin = state.user.role === 'admin';
  if (!isAdmin) draft.destination = 'familia';
  const destinationOptions = isAdmin
    ? `${state.data.projects.map(project => `<option value="${project.id}" ${String(project.id) === String(draft.destination) ? 'selected' : ''}>Obra · ${esc(project.name)}</option>`).join('')}<option value="familia" ${draft.destination === 'familia' ? 'selected' : ''}>Família · planejamento do casal</option>`
    : '<option value="familia" selected>Família · planejamento do casal</option>';
  const payments = ['Pix', 'Dinheiro', 'Cartão pessoal', 'Cartão final 2184', 'Débito automático', 'Boleto'];
  const itemRows = draft.items.map((item, index) => `
    <div class="receipt-ai-item" data-receipt-ai-item="${index}">
      <label class="receipt-ai-item-desc">Item<input name="item-description" value="${esc(item.description)}" placeholder="Descrição do item" /></label>
      <label>Qtd<input name="item-qty" type="number" min="0" step="0.01" value="${item.qty}" /></label>
      <label>Valor unit. (R$)<input name="item-unit" type="number" min="0" step="0.01" value="${Number(item.unit).toFixed(2)}" /></label>
      <span class="receipt-ai-item-total" data-receipt-ai-line-total>${currency(receiptAiRound(item.qty * item.unit))}</span>
      <button type="button" class="receipt-ai-item-remove" data-receipt-ai-remove="${index}" aria-label="Remover item">${icon('x', 'icon icon-sm')}</button>
    </div>`).join('');
  openModal(`<div class="receipt-ai">
    ${receiptAiHead(draft.simulated ? 'Confira o que a leitura encontrou. Ajuste o que precisar — nada é salvo sem a sua confirmação.' : 'Foto recebida, mas ainda não lida. Complete os campos abaixo — nada é salvo sem a sua confirmação.')}
    ${draft.confidence ? `<div class="receipt-ai-confidence">${icon('spark', 'icon icon-sm')}<span>Leitura com <b>${draft.confidence}% de confiança</b> · total conferido com a soma dos itens</span></div>` : `<div class="receipt-ai-own-photo-alert" role="alert" data-receipt-ai-own-photo-alert>
      <span class="receipt-ai-own-photo-alert-icon">${icon('alert')}</span>
      <div class="receipt-ai-own-photo-alert-copy">
        <b>Foto recebida, mas ainda não lida</b>
        <p>${esc(RECEIPT_AI_OWN_PHOTO_NOTICE)}</p>
        ${draft.photoName ? `<small>Arquivo: ${esc(draft.photoName)}</small>` : ''}
        <button type="button" class="receipt-ai-example-button" data-receipt-ai-example>${icon('receipt', 'icon icon-sm')} Usar nota de exemplo</button>
      </div>
      ${draft.photoUrl ? `<img class="receipt-ai-own-photo-preview" src="${esc(draft.photoUrl)}" alt="Sua foto enviada" />` : ''}
    </div>`}
    <form id="receipt-ai-form" class="form-grid receipt-ai-form">
      <label>Fornecedor<input name="supplier" value="${esc(draft.supplier)}" placeholder="Ex.: Casa Forte Materiais" required /></label>
      <label>Data<input name="dateISO" type="date" value="${esc(draft.dateISO)}" required /></label>
      <label class="full">Descrição do lançamento<input name="description" value="${esc(draft.description)}" placeholder="Ex.: Material de revestimento" required /></label>
      <div class="full receipt-ai-items-head"><span>Itens da nota</span><button type="button" class="family-inline-link" data-receipt-ai-add-item>${icon('plus', 'icon icon-sm')} Adicionar item</button></div>
      <div class="full receipt-ai-items">${itemRows}</div>
      <div class="full receipt-ai-total-check" data-receipt-ai-total-check role="status"></div>
      <div class="full receipt-ai-duplicate" data-receipt-ai-duplicate role="alert" hidden></div>
      <label>Total da nota (R$)<input name="total" type="number" min="0" step="0.01" value="${draft.total ? Number(draft.total).toFixed(2) : ''}" placeholder="0,00" required /></label>
      <label>Forma de pagamento<select name="payment">${payments.map(payment => `<option ${payment === draft.payment ? 'selected' : ''}>${esc(payment)}</option>`).join('')}</select></label>
      <label>Destino<select name="destination" ${isAdmin ? '' : 'disabled'}>${destinationOptions}</select></label>
      <label>Categoria sugerida<select name="category">${receiptAiCategoryOptions(draft.destination, draft.category)}</select></label>
      ${isAdmin ? '' : `<div class="voice-note full"><b class="voice-note-icon">${icon('lock')}</b><span>Este lançamento fica somente no planejamento da família.</span></div>`}
      <div class="modal-footer full">
        <button type="button" class="secondary-button" data-receipt-ai-back>Voltar</button>
        <button type="button" class="secondary-button" data-receipt-ai-close>Cancelar</button>
        <button class="primary-button small-primary" type="submit">${icon('check', 'icon icon-sm')} Confirmar e salvar</button>
      </div>
    </form>
  </div>`);
  bindReceiptAiCommon();
  document.querySelector('[data-receipt-ai-example]')?.addEventListener('click', () => openReceiptAi(draft.scope));
  const form = document.getElementById('receipt-ai-form');
  const readDraft = () => {
    const data = new FormData(form);
    const items = [...form.querySelectorAll('[data-receipt-ai-item]')].map(row => ({
      description: row.querySelector('[name="item-description"]').value.trim(),
      qty: parseAmount(row.querySelector('[name="item-qty"]').value),
      unit: parseAmount(row.querySelector('[name="item-unit"]').value),
    })).filter(item => item.description || item.qty * item.unit > 0);
    return {
      ...draft,
      supplier: String(data.get('supplier') || '').trim(),
      dateISO: String(data.get('dateISO') || todayISO()),
      description: String(data.get('description') || '').trim(),
      total: receiptAiRound(parseAmount(data.get('total'))),
      payment: String(data.get('payment') || 'Pix'),
      destination: isAdmin ? String(data.get('destination') || 'familia') : 'familia',
      category: String(data.get('category') || ''),
      items,
    };
  };
  const refresh = () => {
    form.querySelectorAll('[data-receipt-ai-item]').forEach(row => {
      const qty = parseAmount(row.querySelector('[name="item-qty"]').value);
      const unit = parseAmount(row.querySelector('[name="item-unit"]').value);
      row.querySelector('[data-receipt-ai-line-total]').textContent = currency(receiptAiRound(qty * unit));
    });
    const current = readDraft();
    const sum = receiptAiItemsTotal(current.items);
    const check = form.querySelector('[data-receipt-ai-total-check]');
    if (current.items.length && Math.abs(sum - current.total) < 0.005) {
      check.className = 'full receipt-ai-total-check ok';
      check.innerHTML = `${icon('check', 'icon icon-sm')} Soma dos itens confere com o total: <b>${currency(sum)}</b>`;
    } else if (current.items.length) {
      check.className = 'full receipt-ai-total-check warn';
      check.innerHTML = `${icon('alert', 'icon icon-sm')} Soma dos itens: <b>${currency(sum)}</b> · total informado: <b>${currency(current.total)}</b> · diferença de <b>${currency(Math.abs(sum - current.total))}</b>. <button type="button" class="family-inline-link" data-receipt-ai-use-sum>Usar a soma dos itens</button>`;
      check.querySelector('[data-receipt-ai-use-sum]')?.addEventListener('click', () => { form.querySelector('[name="total"]').value = sum.toFixed(2); refresh(); });
    } else {
      check.className = 'full receipt-ai-total-check warn';
      check.textContent = 'Adicione ao menos um item para conferir o total.';
    }
    const duplicate = receiptAiDuplicate(current);
    const duplicateBox = form.querySelector('[data-receipt-ai-duplicate]');
    duplicateBox.hidden = !duplicate;
    if (duplicate) duplicateBox.innerHTML = `${icon('alert', 'icon icon-sm')} Possível duplicidade: já existe lançamento de <b>${currency(duplicate.amount)}</b> em <b>${esc(duplicate.date)}</b> para este fornecedor. Confira antes de salvar de novo.`;
  };
  form.addEventListener('input', refresh);
  form.querySelector('[name="destination"]')?.addEventListener('change', event => {
    const categorySelect = form.querySelector('[name="category"]');
    const keep = categorySelect.value;
    categorySelect.innerHTML = receiptAiCategoryOptions(event.target.value, keep);
    refresh();
  });
  form.querySelector('[data-receipt-ai-add-item]')?.addEventListener('click', () => {
    receiptAi.draft = readDraft();
    receiptAi.draft.items.push({ description: '', qty: 1, unit: 0 });
    receiptAiConfirm();
  });
  form.querySelectorAll('[data-receipt-ai-remove]').forEach(button => button.addEventListener('click', () => {
    receiptAi.draft = readDraft();
    receiptAi.draft.items.splice(Number(button.dataset.receiptAiRemove), 1);
    if (!receiptAi.draft.items.length) receiptAi.draft.items.push({ description: '', qty: 1, unit: 0 });
    receiptAiConfirm();
  }));
  form.querySelector('[data-receipt-ai-back]')?.addEventListener('click', () => openReceiptAi(draft.scope));
  refresh();
  form.addEventListener('submit', event => {
    event.preventDefault();
    const current = readDraft();
    if (!current.supplier || !current.description || !(current.total > 0)) { toast('Confira fornecedor, descrição e um total maior que zero.'); return; }
    if (current.destination !== 'familia') {
      if (!isAdmin) { toast('Este perfil só lança na área da família.'); return; }
      const project = projectById(current.destination);
      if (!project) { toast('Escolha uma obra válida para salvar.'); return; }
      state.data.expenses.unshift({
        id: Date.now(), date: dateLabelFromISO(current.dateISO), dateISO: current.dateISO, projectId: project.id,
        description: current.description, supplier: current.supplier, category: current.category,
        payment: current.payment, amount: current.total, items: current.items, receiptAiDemo: true,
      });
      project.spent += current.total;
      project.progress = Math.min(99, Math.round((project.spent / project.budget) * 100));
      state.selectedProjectId = project.id;
      save(); closeModal(); navigate('despesas');
      toast(`Nota de ${currency(current.total)} lançada em ${project.name}.`);
    } else {
      ensureFamilyData();
      const monthKey = String(current.dateISO).slice(0, 7);
      state.data.personalExpenses.unshift({
        id: Date.now(), person: state.user.role === 'personal' ? 'Amanda' : 'Cleber',
        amount: current.total, category: current.category, description: current.description,
        supplier: current.supplier, payment: current.payment, dateISO: current.dateISO,
        date: dateLabelFromISO(current.dateISO), monthKey, items: current.items, receiptAiDemo: true,
      });
      state.familyMonth = monthKey;
      save(); closeModal(); navigate('pessoal');
      toast(`Nota de ${currency(current.total)} lançada no planejamento da família.`);
    }
  });
}
function setupReceiptAi() {
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-receipt-ai-open]');
    if (trigger) { event.preventDefault(); openReceiptAi(trigger.dataset.receiptAiOpen || ''); }
  });
}
setupReceiptAi();
window.TriadeReceiptAi = { open: openReceiptAi, scenarios: () => receiptAiScenarios().map(scenario => ({ id: scenario.id, scope: scenario.scope, total: receiptAiItemsTotal(scenario.items) })), itemsTotal: receiptAiItemsTotal };

function setupVoice() {
  const fab = document.getElementById('voice-fab');
  if (fab) fab.addEventListener('click', () => startVoice(state.page === 'pessoal' ? 'familia' : ''));
  const driveFab = document.getElementById('drive-fab');
  if (driveFab) driveFab.addEventListener('click', enterDriveMode);
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-voice-start]');
    if (trigger) { event.preventDefault(); startVoice(trigger.dataset.voiceStart || ''); }
  });
}
setupVoice();
window.TriadeVoice = { parseVoiceCommand, parseVoiceConfirmCommand, startVoice, voiceSupported, enterDriveMode, exitDriveMode, driveState: () => ({ active: drive.active, phase: drive.phase, speaking: drive.speaking, savedCount: drive.savedCount, hasWakeLock: Boolean(drive.wakeLock) }), setConfirmTimeoutMs: ms => { voiceConfirmTimeoutMs = ms; }, setVoiceWatchdogMs: ms => { voiceWatchdogMs = ms; }, isIOSDevice, isStandaloneApp, iosVoiceGuidance, primeSpeechSynthesis, driveSpeak };
