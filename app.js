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
const pageLabels = { dashboard: 'Visão geral', obras: 'Minhas obras', orcamentos: 'Orçamentos', despesas: 'Despesas', calculadora: 'Calculadora de engenharia', pessoal: 'Financeiro pessoal', relatorios: 'Relatórios', configuracoes: 'Configurações' };
const currency = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const projectById = id => state.data.projects.find(project => project.id === Number(id));
const save = () => localStorage.setItem('triade-data', JSON.stringify(state.data));

function applyUserAccess() {
  const isAdmin = state.user.role === 'admin';
  const nav = document.querySelector('.nav-list');
  const bottom = document.querySelector('.sidebar-bottom');
  nav.innerHTML = isAdmin
    ? `<button class="nav-item" data-page="dashboard"><span>▦</span> Visão geral</button>
       <button class="nav-item" data-page="obras"><span>⌂</span> Minhas obras</button>
       <button class="nav-item" data-page="orcamentos"><span>◫</span> Orçamentos</button>
       <button class="nav-item" data-page="calculadora"><span>⌗</span> Calculadora de obra</button>
       <button class="nav-item" data-page="despesas"><span>◌</span> Despesas profissionais</button>
       <button class="nav-item" data-page="relatorios"><span>▥</span> Relatórios</button>
       <button class="nav-item personal-nav" data-page="pessoal"><span>♡</span> Financeiro pessoal</button>`
    : `<button class="nav-item" data-page="pessoal"><span>♡</span> Gastos da família</button>`;
  bottom.innerHTML = isAdmin
    ? `<button class="nav-item" data-page="configuracoes"><span>⚙</span> Configurações</button><div class="help-card"><span class="help-icon">?</span><div><b>Precisa de ajuda?</b><small>Fale com o suporte</small></div></div>`
    : `<div class="personal-lock"><span>🔒</span><div><b>Acesso pessoal</b><small>Você não vê dados de obras.</small></div></div><div class="help-card"><span class="help-icon">?</span><div><b>Precisa de ajuda?</b><small>Fale com o suporte</small></div></div>`;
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
  const renderers = { dashboard: dashboardPage, obras: worksPage, 'obra-detalhe': workDetailPage, orcamentos: quotesPage, despesas: expensesPage, calculadora: calculatorPage, pessoal: personalPage, relatorios: reportsPage, configuracoes: settingsPage };
  root.innerHTML = renderers[state.page]();
  bindPageEvents();
}

function dashboardPage() {
  const totalBudget = state.data.projects.reduce((sum, project) => sum + project.budget, 0);
  const totalSpent = state.data.projects.reduce((sum, project) => sum + project.spent, 0);
  const recentProjects = state.data.projects.slice(0, 3);
  return `
    <section class="page-heading">
      <div><span class="eyebrow">PAINEL DE CONTROLE</span><h1>Bom dia, Cleber.</h1><p>Acompanhe o que importa nas suas obras hoje.</p></div>
      <div class="button-row"><button class="secondary-button" data-action="report">⇩ Exportar resumo</button><button class="primary-button small-primary" data-action="new-expense">+ Registrar compra</button></div>
    </section>
    <section class="metrics-grid">
      <article class="metric-card"><div class="metric-top"><span>VALOR EM OBRAS</span><span class="metric-icon">▦</span></div><strong>${currency(totalBudget)}</strong><small><b>3 obras</b> em acompanhamento</small></article>
      <article class="metric-card"><div class="metric-top"><span>GASTO NO MÊS</span><span class="metric-icon red">↙</span></div><strong>R$ 24.862</strong><small><b>12,8%</b> abaixo do mês anterior</small></article>
      <article class="metric-card"><div class="metric-top"><span>SALDO PREVISTO</span><span class="metric-icon green">◔</span></div><strong>${currency(totalBudget - totalSpent)}</strong><small>Considerando todos os contratos</small></article>
      <article class="metric-card"><div class="metric-top"><span>ALERTAS ATIVOS</span><span class="metric-icon red">!</span></div><strong>02</strong><small><b>Atenção</b> necessária nesta semana</small></article>
    </section>
    <section class="dashboard-grid">
      <article class="card table-card"><div class="card-title-row"><div><h2>Obras em andamento</h2><p>Visão rápida do andamento físico e financeiro.</p></div><button class="card-link" data-go="obras">Ver todas →</button></div><div><table class="project-table"><thead><tr><th>OBRA</th><th>ORÇAMENTO</th><th>GASTO</th><th>PROGRESSO</th><th>STATUS</th></tr></thead><tbody>${recentProjects.map(project => `<tr><td><button class="table-project-button" data-project="${project.id}">${project.name}<span class="project-address">${project.address}</span></button></td><td>${currency(project.budget)}</td><td>${currency(project.spent)}</td><td><div class="mini-progress"><i style="width:${project.progress}%"></i></div><span class="progress-label">${project.progress}%</span></td><td><span class="status ${statusClass(project.status)}">${project.status}</span></td></tr>`).join('')}</tbody></table></div></article>
      <aside class="card"><div class="card-title-row"><div><h2>Atenção nesta semana</h2><p>Itens que precisam de ação.</p></div></div><div class="alert-list"><div class="alert-item"><span class="alert-mark red">!</span><div class="alert-copy"><b>Reforma Sala Comercial próxima do limite</b><span>84% do orçamento já foi utilizado.</span></div></div><div class="alert-item"><span class="alert-mark">◷</span><div class="alert-copy"><b>Prazo de compra se aproxima</b><span>Solicite as esquadrias até sexta-feira.</span></div></div><div class="alert-item"><span class="alert-mark">$</span><div class="alert-copy"><b>3 comprovantes pendentes</b><span>Adicione as notas das últimas compras.</span></div></div></div></aside>
    </section>
    <article class="card chart-card"><div class="card-title-row"><div><h2>Despesas por semana</h2><p>Fluxo de gastos nas obras em junho de 2026.</p></div><button class="card-link" data-go="relatorios">Abrir relatório →</button></div><div class="chart-layout"><div class="chart-bars">${[40, 66, 45, 89, 58, 72, 52, 95, 67, 79, 50, 35].map((height, index) => `<div class="chart-bar ${index === 7 ? 'active' : ''}" style="height:${height}%"><span>${index % 2 ? '' : index + 1}</span></div>`).join('')}</div><div class="donut-wrap"><div class="donut"></div><div class="legend"><span><i></i>Material</span><span><i class="black"></i>Mão de obra</span><span><i class="gray"></i>Serviços</span><span><i class="amber"></i>Outros</span></div></div></div>
    </article>`;
}

function worksPage() {
  return `
    <section class="page-heading"><div><span class="eyebrow">ACOMPANHAMENTO</span><h1>Minhas obras</h1><p>Gerencie o andamento físico e financeiro de cada contrato.</p></div><div class="button-row"><button class="primary-button small-primary" data-action="new-work">+ Nova obra</button></div></section>
    <section class="filters"><input id="work-search" class="search-field" placeholder="Buscar por obra ou cliente" /><select class="select-field"><option>Todas as situações</option><option>Em andamento</option><option>Atenção</option></select><select class="select-field"><option>Mais recentes</option><option>Maior orçamento</option></select></section>
    <section id="work-grid" class="work-grid">${workCards(state.data.projects)}</section>`;
}

function workCards(projects) {
  if (!projects.length) return '<div class="page-empty"><b>Nenhuma obra encontrada.</b>Teste outro termo ou cadastre a próxima obra.</div>';
  return projects.map(project => `<article class="work-card"><div class="work-card-top ${project.tone}"><span class="status ${statusClass(project.status)}">${project.status}</span></div><div class="work-card-content"><h3>${project.name}</h3><p>${project.client} · ${project.address}</p><div class="work-values"><div><span>ORÇAMENTO</span><b>${currency(project.budget)}</b></div><div><span>GASTO ATUAL</span><b>${currency(project.spent)}</b></div></div><div class="work-card-bottom"><div><div class="mini-progress"><i style="width:${project.progress}%"></i></div><small>${project.progress}% concluído · prazo ${project.deadline}</small></div><button class="round-action" data-project="${project.id}" aria-label="Ver detalhes de ${project.name}">→</button></div></div></article>`).join('');
}

function workDetailPage() {
  const project = projectById(state.selectedProjectId);
  const projectExpenses = state.data.expenses.filter(expense => expense.projectId === project.id).slice(0, 4);
  const remaining = project.budget - project.spent;
  return `
  <section class="work-detail-head"><button class="back-button" data-go="obras">← Voltar para obras</button><h1>${project.name}</h1><p>${project.client} · ${project.address}</p><div class="detail-tabs"><button class="active">Visão geral</button><button>Orçamento</button><button>Despesas</button><button>Documentos</button></div></section>
  <section class="metrics-grid" style="margin-top:16px"><article class="metric-card"><div class="metric-top"><span>ORÇAMENTO CONTRATADO</span><span class="metric-icon">$</span></div><strong>${currency(project.budget)}</strong><small>Contrato atualizado em 05 jun.</small></article><article class="metric-card"><div class="metric-top"><span>GASTO ATUAL</span><span class="metric-icon red">↙</span></div><strong>${currency(project.spent)}</strong><small>${project.progress}% da execução financeira</small></article><article class="metric-card"><div class="metric-top"><span>SALDO DISPONÍVEL</span><span class="metric-icon green">✓</span></div><strong>${currency(remaining)}</strong><small>Para os próximos serviços</small></article><article class="metric-card"><div class="metric-top"><span>CONCLUSÃO FÍSICA</span><span class="metric-icon">◔</span></div><strong>${project.progress}%</strong><small>Previsão: ${project.deadline}</small></article></section>
  <section class="split-2"><article class="card"><div class="card-title-row"><div><h2>Orçamento por categoria</h2><p>Previsto versus realizado até hoje.</p></div><button class="card-link" data-go="orcamentos">Editar orçamento</button></div><div class="budget-line"><b>Materiais<small>Revestimentos, elétrica e hidráulica</small></b><span>${currency(project.budget * .43)}</span><span>${currency(project.spent * .47)}</span><span class="status green">Dentro</span></div><div class="budget-line"><b>Mão de obra<small>Equipe, ajudantes e diária</small></b><span>${currency(project.budget * .36)}</span><span>${currency(project.spent * .34)}</span><span class="status green">Dentro</span></div><div class="budget-line"><b>Serviços e taxas<small>Fretes, caçamba e documentação</small></b><span>${currency(project.budget * .21)}</span><span>${currency(project.spent * .19)}</span><span class="status amber">Monitorar</span></div></article><article class="card"><div class="card-title-row"><div><h2>Movimentações recentes</h2><p>Últimos lançamentos desta obra.</p></div><button class="card-link" data-action="new-expense">+ Compra</button></div><div class="activity">${projectExpenses.map(expense => `<div class="activity-item"><span class="activity-dot"></span><div><b>${expense.description} · ${currency(expense.amount)}</b><small>${expense.date} · ${expense.supplier}</small></div></div>`).join('') || '<span class="project-address">Nenhuma movimentação ainda.</span>'}</div></article></section>`;
}

function quotesPage() {
 return `<section class="page-heading"><div><span class="eyebrow">PROPOSTAS COMERCIAIS</span><h1>Orçamentos</h1><p>Monte propostas claras e acompanhe suas negociações.</p></div><div class="button-row"><button class="primary-button small-primary" data-action="new-quote">+ Novo orçamento</button></div></section><section class="filters"><input class="search-field" placeholder="Buscar cliente ou número" /><select class="select-field"><option>Todos os status</option><option>Aprovado</option><option>Em negociação</option></select></section><article class="card data-table-card"><div class="data-table-wrap"><table class="data-table"><thead><tr><th>NÚMERO</th><th>CLIENTE / OBRA</th><th>EMISSÃO</th><th>VALOR</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody>${state.data.quotes.map(quote => `<tr><td><b>${quote.number}</b></td><td class="description-cell"><b>${quote.client}</b><small>${quote.project}</small></td><td>${quote.date}</td><td><b>${currency(quote.value)}</b></td><td><span class="status ${quote.status === 'Aprovado' ? 'green' : 'amber'}">${quote.status}</span></td><td><button class="round-action" data-action="quote-preview">→</button></td></tr>`).join('')}</tbody></table></div></article>`;
}

function expensesPage() {
 const expenses = state.data.expenses;
 return `<section class="page-heading"><div><span class="eyebrow">FLUXO DE CAIXA DA OBRA</span><h1>Despesas</h1><p>Registre compras na hora e nunca mais perca um gasto.</p></div><div class="button-row"><button class="secondary-button" data-action="report">⇩ Exportar</button><button class="primary-button small-primary" data-action="new-expense">+ Registrar compra</button></div></section><section class="filters"><input class="search-field" placeholder="Buscar despesa ou fornecedor" /><select id="expense-project-filter" class="select-field"><option value="all">Todas as obras</option>${state.data.projects.map(project => `<option value="${project.id}">${project.name}</option>`).join('')}</select><select class="select-field"><option>Junho de 2026</option><option>Maio de 2026</option></select></section><article class="card data-table-card"><div class="data-table-wrap"><table class="data-table"><thead><tr><th>DATA</th><th>DESCRIÇÃO</th><th>OBRA</th><th>CATEGORIA</th><th>PAGAMENTO</th><th>VALOR</th></tr></thead><tbody id="expense-table-body">${expenseRows(expenses)}</tbody></table></div></article>`;
}
function expenseRows(expenses) { return expenses.map(expense => `<tr><td>${expense.date}</td><td class="description-cell"><b>${expense.description}</b><small>${expense.supplier}</small></td><td>${projectById(expense.projectId)?.name || 'Sem obra'}</td><td><span class="category-tag">${expense.category}</span></td><td>${expense.payment}</td><td class="amount-negative">− ${currency(expense.amount)}</td></tr>`).join(''); }

function reportsPage() {
 return `<section class="page-heading"><div><span class="eyebrow">INTELIGÊNCIA FINANCEIRA</span><h1>Relatórios</h1><p>Entenda os gastos, a evolução e a rentabilidade das suas obras.</p></div><div class="button-row"><button class="primary-button small-primary" data-action="report">⇩ Gerar relatório</button></div></section><section class="metrics-grid"><article class="metric-card"><div class="metric-top"><span>RECEITA CONTRATADA</span><span class="metric-icon">$</span></div><strong>R$ 135,4 mil</strong><small>Em 3 contratos ativos</small></article><article class="metric-card"><div class="metric-top"><span>GASTO REAL</span><span class="metric-icon red">↙</span></div><strong>R$ 91,9 mil</strong><small>67,9% do total contratado</small></article><article class="metric-card"><div class="metric-top"><span>MARGEM PROJETADA</span><span class="metric-icon green">↗</span></div><strong>32,1%</strong><small><b>Saudável</b> para o período</small></article><article class="metric-card"><div class="metric-top"><span>COMPRAS NO MÊS</span><span class="metric-icon">◌</span></div><strong>38</strong><small>14 lançamentos nesta semana</small></article></section><section class="split-2"><article class="card chart-card" style="margin-top:0"><div class="card-title-row"><div><h2>Evolução dos gastos</h2><p>Últimos seis meses.</p></div></div><div class="chart-bars">${[30,45,38,60,76,91].map((height, index) => `<div class="chart-bar ${index === 5 ? 'active' : ''}" style="height:${height}%"><span>${['Jan','Fev','Mar','Abr','Mai','Jun'][index]}</span></div>`).join('')}</div></article><article class="card"><div class="card-title-row"><div><h2>Relatórios disponíveis</h2><p>Gere uma visão pronta para enviar.</p></div></div><div class="alert-list"><div class="alert-item"><span class="alert-mark">▥</span><div class="alert-copy"><b>Fechamento por obra</b><span>Gastos, saldo e rentabilidade.</span></div></div><div class="alert-item"><span class="alert-mark">$</span><div class="alert-copy"><b>Despesas por categoria</b><span>Material, equipe, frete e serviços.</span></div></div><div class="alert-item"><span class="alert-mark">◫</span><div class="alert-copy"><b>Orçamentos e propostas</b><span>Acompanhamento comercial do mês.</span></div></div></div></article></section>`;
}

function calculatorPage() {
  return `<section class="page-heading"><div><span class="eyebrow">PRECIFICAÇÃO TÉCNICA</span><h1>Calculadora de orçamento de obra</h1><p>Transforme insumos, mão de obra, custos indiretos, impostos e margem em um preço de venda claro.</p></div><div class="button-row"><button class="secondary-button" data-action="save-calculation">Salvar composição</button><button class="primary-button small-primary" data-action="quote-from-calculation">Usar no orçamento</button></div></section>
  <section class="calculator-layout"><article class="card calculator-form"><div class="card-title-row"><div><h2>Composição do serviço</h2><p>Exemplo: execução de muro em alvenaria.</p></div></div><div class="form-grid"><label class="full">Descrição do serviço<input id="calc-description" value="Muro em alvenaria" /></label><label>Quantidade<input id="calc-quantity" type="number" value="24" min="0" step="0.01" /></label><label>Unidade<select><option>m²</option><option>m</option><option>un.</option><option>diária</option></select></label><label>Material por unidade (R$)<input id="calc-material" type="number" value="86" min="0" step="0.01" /></label><label>Mão de obra por unidade (R$)<input id="calc-labor" type="number" value="62" min="0" step="0.01" /></label><label>Equipamento / frete (R$)<input id="calc-equipment" type="number" value="390" min="0" step="0.01" /></label><label>Outros custos diretos (R$)<input id="calc-other" type="number" value="180" min="0" step="0.01" /></label><label>Custos indiretos (%)<input id="calc-indirect" type="number" value="12" min="0" step="0.01" /></label><label>Impostos (%)<input id="calc-tax" type="number" value="6" min="0" step="0.01" /></label><label>Margem de lucro (%)<input id="calc-margin" type="number" value="20" min="0" step="0.01" /></label></div><div class="voice-note"><b>⌗</b><span>Base preparada para receber composições próprias e referências de custo por região em uma próxima fase.</span></div></article><aside class="card calculation-result"><div class="card-title-row"><div><h2>Resultado da composição</h2><p>Memória de cálculo atual.</p></div></div><div id="calculation-result"></div></aside></section>`;
}

function personalPage() {
  const total = state.data.personalExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const amandaTotal = state.data.personalExpenses.filter(expense => expense.person === 'Amanda').reduce((sum, expense) => sum + expense.amount, 0);
  const cleberTotal = total - amandaTotal;
  const isAdmin = state.user.role === 'admin';
  return `<section class="personal-banner"><div><span class="eyebrow eyebrow-light">ÁREA PARTICULAR DO CASAL</span><h1>Financeiro pessoal</h1><p>Gastos da família ficam separados das contas e obras da empresa.</p></div><span class="personal-badge">🔒 Dados pessoais</span></section>
  <section class="page-heading compact-heading"><div><h2>Resumo de junho</h2><p>${isAdmin ? 'Você pode acompanhar e filtrar os lançamentos de Cleber e Amanda.' : 'Você pode registrar seus gastos mensais, sem acesso aos dados profissionais.'}</p></div><div class="button-row"><button class="primary-button small-primary" data-action="new-personal-expense">+ Registrar gasto pessoal</button></div></section>
  <section class="metrics-grid personal-metrics"><article class="metric-card"><div class="metric-top"><span>GASTOS DO CASAL</span><span class="metric-icon">♡</span></div><strong>${currency(total)}</strong><small>Acumulado no mês atual</small></article><article class="metric-card"><div class="metric-top"><span>LANÇADO POR CLEBER</span><span class="metric-icon">CM</span></div><strong>${currency(cleberTotal)}</strong><small>${state.data.personalExpenses.filter(item => item.person === 'Cleber').length} lançamentos pessoais</small></article><article class="metric-card"><div class="metric-top"><span>LANÇADO POR AMANDA</span><span class="metric-icon red">AM</span></div><strong>${currency(amandaTotal)}</strong><small>${state.data.personalExpenses.filter(item => item.person === 'Amanda').length} lançamentos pessoais</small></article><article class="metric-card"><div class="metric-top"><span>ORÇAMENTO MENSAL</span><span class="metric-icon green">✓</span></div><strong>${currency(4200 - total)}</strong><small>Disponível de uma meta de R$ 4.200</small></article></section>
  <section class="filters"><select id="personal-person-filter" class="select-field"><option value="all">Quem gastou: todos</option><option value="Cleber">Somente Cleber</option><option value="Amanda">Somente Amanda</option></select><select class="select-field"><option>Junho de 2026</option><option>Maio de 2026</option></select>${isAdmin ? '<button class="secondary-button" data-action="manage-family">Gerenciar acesso da Amanda</button>' : ''}</section>
  <article class="card data-table-card"><div class="data-table-wrap"><table class="data-table"><thead><tr><th>DATA</th><th>DESCRIÇÃO</th><th>LANÇADO POR</th><th>CATEGORIA</th><th>PAGAMENTO</th><th>VALOR</th></tr></thead><tbody id="personal-table-body">${personalRows(state.data.personalExpenses)}</tbody></table></div></article>`;
}
function personalRows(expenses) { return expenses.map(expense => `<tr><td>${expense.date}</td><td class="description-cell"><b>${expense.description}</b><small>Despesa particular</small></td><td><span class="person-chip ${expense.person === 'Amanda' ? 'amanda' : ''}">${expense.person === 'Amanda' ? 'AM' : 'CM'} ${expense.person}</span></td><td><span class="category-tag">${expense.category}</span></td><td>${expense.payment}</td><td class="amount-negative">− ${currency(expense.amount)}</td></tr>`).join(''); }

function settingsPage() { return `<section class="page-heading"><div><span class="eyebrow">PERFIL DA EMPRESA</span><h1>Configurações</h1><p>Personalize os dados e preferências da sua operação.</p></div></section><section class="split-2"><article class="card"><div class="card-title-row"><div><h2>Dados da empresa</h2><p>Informações exibidas nos seus orçamentos.</p></div></div><div class="form-grid"><label class="full">Nome da empresa<input value="Tríade Obras" /></label><label>Responsável<input value="Cleber Martins" /></label><label>WhatsApp<input value="(11) 99999-9999" /></label><label class="full">E-mail<input value="cleber@triadeobras.com" /></label></div><div class="modal-footer"><button class="primary-button small-primary" data-action="save-settings">Salvar alterações</button></div></article><article class="card"><div class="card-title-row"><div><h2>Sua marca</h2><p>Uma identidade firme, profissional e original.</p></div></div><div class="help-card" style="margin:0;background:#f5f5f6;color:#242428"><span class="help-icon" style="color:#242428;border-color:#cacacd">TO</span><div><b>Tríade Obras</b><small style="color:#707075">Paleta tricolor personalizada</small></div></div><p style="color:#77777c;font-size:11px;line-height:1.6;margin:18px 0 0">A paleta usa vermelho, grafite e branco com uma marca própria. Assim, passa a energia esportiva desejada sem copiar símbolo de nenhum clube.</p></article></section>`; }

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
  root.querySelectorAll('[data-action="new-personal-expense"]').forEach(button => button.addEventListener('click', personalExpenseModal));
  root.querySelectorAll('[data-action="manage-family"]').forEach(button => button.addEventListener('click', familyAccessModal));
  const calcInputs = ['calc-quantity', 'calc-material', 'calc-labor', 'calc-equipment', 'calc-other', 'calc-indirect', 'calc-tax', 'calc-margin'].map(id => document.getElementById(id)).filter(Boolean);
  if (calcInputs.length) { calcInputs.forEach(input => input.addEventListener('input', updateCalculation)); updateCalculation(); }
  const personalFilter = document.getElementById('personal-person-filter');
  if (personalFilter) personalFilter.addEventListener('change', event => { const visible = event.target.value === 'all' ? state.data.personalExpenses : state.data.personalExpenses.filter(expense => expense.person === event.target.value); document.getElementById('personal-table-body').innerHTML = personalRows(visible); });
  const workSearch = document.getElementById('work-search');
  if (workSearch) workSearch.addEventListener('input', event => { const term = event.target.value.toLowerCase(); document.getElementById('work-grid').innerHTML = workCards(state.data.projects.filter(project => `${project.name} ${project.client}`.toLowerCase().includes(term))); bindPageEvents(); });
  const expenseFilter = document.getElementById('expense-project-filter');
  if (expenseFilter) expenseFilter.addEventListener('change', event => { const visible = event.target.value === 'all' ? state.data.expenses : state.data.expenses.filter(expense => expense.projectId === Number(event.target.value)); document.getElementById('expense-table-body').innerHTML = expenseRows(visible); });
}

function navigate(page) { state.page = page; closeMobileMenu(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

function openModal(content) { document.getElementById('modal-root').innerHTML = `<div class="modal-backdrop"><section class="modal">${content}</section></div>`; document.querySelector('.modal-backdrop').addEventListener('click', event => { if (event.target === event.currentTarget) closeModal(); }); document.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', closeModal)); }
function closeModal() { document.getElementById('modal-root').innerHTML = ''; }
function expenseModal() { openModal(`<div class="modal-head"><div><h2>Registrar compra</h2><p>Registre agora para o gasto entrar no controle da obra.</p></div><button class="modal-close" data-close-modal>×</button></div><form id="expense-form"><div class="form-grid"><label class="full">Obra<select name="projectId">${state.data.projects.map(project => `<option value="${project.id}" ${project.id === state.selectedProjectId ? 'selected' : ''}>${project.name}</option>`).join('')}</select></label><label>Valor da compra<input name="amount" type="number" min="0" step="0.01" placeholder="Ex.: 150,00" required /></label><label>Categoria<select name="category"><option>Material</option><option>Mão de obra</option><option>Serviço</option><option>Logística</option><option>Imposto</option></select></label><label class="full">Descrição<input name="description" placeholder="Ex.: 12 lixas, cimento, diária do ajudante" required /></label><label>Fornecedor / loja<input name="supplier" placeholder="Ex.: Casa Forte" required /></label><label>Forma de pagamento<select name="payment"><option>Pix</option><option>Dinheiro</option><option>Cartão final 2184</option><option>Boleto</option></select></label></div><div class="voice-note"><b>◉</b><span><b>Registro por voz em breve:</b> fale a compra e confira os dados antes de salvar.</span></div><div class="modal-footer"><button type="button" class="secondary-button" data-close-modal>Cancelar</button><button class="primary-button small-primary" type="submit">Salvar compra</button></div></form>`); document.getElementById('expense-form').addEventListener('submit', event => { event.preventDefault(); const form = new FormData(event.currentTarget); const expense = { id: Date.now(), date: '13 jun 2026', projectId: Number(form.get('projectId')), amount: Number(form.get('amount')), category: form.get('category'), description: form.get('description'), supplier: form.get('supplier'), payment: form.get('payment') }; state.data.expenses.unshift(expense); const project = projectById(expense.projectId); project.spent += expense.amount; project.progress = Math.min(99, Math.round((project.spent / project.budget) * 100)); save(); closeModal(); render(); toast('Compra registrada na obra com sucesso.'); }); }
function quoteModal() { openModal(`<div class="modal-head"><div><h2>Novo orçamento</h2><p>Comece a proposta para um novo cliente.</p></div><button class="modal-close" data-close-modal>×</button></div><form id="quote-form"><div class="form-grid"><label>Nome do cliente<input name="client" placeholder="Ex.: Ana Silva" required /></label><label>Nome da obra<input name="project" placeholder="Ex.: Reforma do apartamento" required /></label><label>Valor total<input name="value" type="number" min="0" step="0.01" placeholder="Ex.: 25000" required /></label><label>Validade<select><option>15 dias</option><option>30 dias</option></select></label></div><div class="modal-footer"><button type="button" class="secondary-button" data-close-modal>Cancelar</button><button class="primary-button small-primary" type="submit">Criar orçamento</button></div></form>`); document.getElementById('quote-form').addEventListener('submit', event => { event.preventDefault(); const form = new FormData(event.currentTarget); state.data.quotes.unshift({ id: Date.now(), number: `ORC-${String(270 + state.data.quotes.length + 1).padStart(4, '0')}`, client: form.get('client'), project: form.get('project'), value: Number(form.get('value')), date: '13 jun 2026', status: 'Em negociação' }); save(); closeModal(); render(); toast('Orçamento criado e pronto para editar.'); }); }
function workModal() { openModal(`<div class="modal-head"><div><h2>Nova obra</h2><p>Cadastre a obra para começar o acompanhamento.</p></div><button class="modal-close" data-close-modal>×</button></div><form id="work-form"><div class="form-grid"><label>Nome da obra<input name="name" placeholder="Ex.: Reforma da casa" required /></label><label>Cliente<input name="client" placeholder="Ex.: João da Silva" required /></label><label class="full">Endereço<input name="address" placeholder="Bairro · Cidade/UF" required /></label><label>Valor contratado<input name="budget" type="number" min="0" step="0.01" required /></label><label>Prazo previsto<input name="deadline" placeholder="Ex.: 30 ago 2026" required /></label></div><div class="modal-footer"><button type="button" class="secondary-button" data-close-modal>Cancelar</button><button class="primary-button small-primary" type="submit">Cadastrar obra</button></div></form>`); document.getElementById('work-form').addEventListener('submit', event => { event.preventDefault(); const form = new FormData(event.currentTarget); state.data.projects.push({ id: Date.now(), name: form.get('name'), client: form.get('client'), address: form.get('address'), budget: Number(form.get('budget')), spent: 0, progress: 0, status: 'Em andamento', tone: 'dark', deadline: form.get('deadline') }); save(); closeModal(); render(); toast('Nova obra cadastrada com sucesso.'); }); }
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
function personalExpenseModal() { openModal(`<div class="modal-head"><div><h2>Registrar gasto pessoal</h2><p>Este lançamento fica apenas na área financeira particular, separado das obras.</p></div><button class="modal-close" data-close-modal>×</button></div><form id="personal-expense-form"><div class="form-grid"><label>Valor do gasto<input name="amount" type="number" min="0" step="0.01" placeholder="Ex.: 150,00" required /></label><label>Categoria<select name="category"><option>Alimentação</option><option>Moradia</option><option>Transporte</option><option>Saúde</option><option>Assinaturas</option><option>Lazer</option><option>Outros</option></select></label><label class="full">Descrição<input name="description" placeholder="Ex.: Mercado, conta de água, farmácia" required /></label><label>Forma de pagamento<select name="payment"><option>Pix</option><option>Dinheiro</option><option>Cartão pessoal</option><option>Débito automático</option></select></label><label>Quem realizou<select name="person">${state.user.role === 'personal' ? '<option>Amanda</option>' : '<option>Cleber</option><option>Amanda</option>'}</select></label></div><div class="voice-note"><b>🔒</b><span><b>Separação garantida:</b> nenhum gasto lançado aqui aparece no financeiro das obras.</span></div><div class="modal-footer"><button type="button" class="secondary-button" data-close-modal>Cancelar</button><button class="primary-button small-primary" type="submit">Salvar gasto pessoal</button></div></form>`); document.getElementById('personal-expense-form').addEventListener('submit', event => { event.preventDefault(); const form = new FormData(event.currentTarget); state.data.personalExpenses.unshift({ id: Date.now(), date: '13 jun 2026', person: form.get('person'), amount: Number(form.get('amount')), category: form.get('category'), description: form.get('description'), payment: form.get('payment') }); save(); closeModal(); render(); toast('Gasto pessoal salvo separadamente.'); }); }
function familyAccessModal() { openModal(`<div class="modal-head"><div><h2>Acesso familiar</h2><p>Perfis pessoais nunca recebem acesso às obras ou orçamentos profissionais.</p></div><button class="modal-close" data-close-modal>×</button></div><div class="access-card"><span class="person-chip amanda">AM Amanda</span><div><b>Amanda Martins</b><small>amanda@triadeobras.com · Acesso pessoal</small></div><span class="status green">Ativo</span></div><div class="voice-note"><b>🔒</b><span>Amanda enxerga somente a área de gastos da família e pode lançar despesas mensais. Ela não possui menu, URL ou dados do módulo profissional.</span></div><div class="demo-access">Teste este perfil com <b>amanda@triadeobras.com</b> · <b>123456</b></div><div class="modal-footer"><button class="primary-button small-primary" data-close-modal>Entendi</button></div>`); }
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
