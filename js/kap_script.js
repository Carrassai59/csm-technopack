/* ===================== DADOS DOS CLIENTES ===================== */
const CLIENTS = {
  overview: {
    name: 'Visão Geral (Todos os Clientes)',
    score: '78', growth: '+12%',
    actionsList: [
      { title: 'Revisar Contratos Vencidos',      meta: 'Vários clientes',       color: '#ef4444', prio: 'high' },
      { title: 'Planejar Reunião Estratégica',     meta: 'Ambev S.A.',            color: '#f59e0b', prio: 'medium' },
      { title: 'Analisar Tendências de Mercado',   meta: 'Setor de Bebidas',      color: '#818cf8', prio: 'low' },
      { title: 'Follow-up com Novos Leads',        meta: 'Equipe de Vendas',      color: '#22c55e', prio: 'medium' },
      { title: 'Atualizar Dados de Contato',       meta: 'Nestlé Brasil',         color: '#ef4444', prio: 'low' },
    ],
    kpis: [
      { label: 'Faturamento YTD',    value: 'R$ 5,2M', sub: 'Últimos 7 meses',    trend: 'up',   trendVal: '+1,5%', icon: 'fa-dollar-sign',         iconColor: '#22c55e' },
      { label: 'Qualidade',          value: '98%',     sub: 'Média de satisfação', trend: 'up',   trendVal: '+0,2%', icon: 'fa-star',                 iconColor: '#f59e0b' },
      { label: 'Posit. Financeiro',  value: '92%',     sub: 'Pagamentos em dia',   trend: 'up',   trendVal: '+0,5%', icon: 'fa-hand-holding-dollar',  iconColor: '#818cf8' },
      { label: 'Pedidos Ativos',     value: '120',     sub: 'Total de pedidos',    trend: 'up',   trendVal: '+5',    icon: 'fa-box',                  iconColor: '#C8102E' },
    ],
    scoreMetrics: [
      { label: 'Financeiro',     pct: '85', color: '#22c55e' },
      { label: 'Operacional',    pct: '70', color: '#f59e0b' },
      { label: 'Relacionamento', pct: '90', color: '#818cf8' },
      { label: 'Inovação',       pct: '65', color: '#ef4444' },
    ],
    scoreClass: 'score-good', scoreLabel: 'Bom',
    chartData: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
      datasets: [
        { label: 'Receita', data: [100,120,110,130,140,150,160], borderColor: '#C8102E', tension: 0.4, fill: false },
        { label: 'Volume',  data: [80, 90, 85, 95,100,110,105], borderColor: '#818cf8', tension: 0.4, fill: false }
      ]
    },
    contacts: null
  },
  ambev: {
    name: 'Ambev S.A.', score: '91', growth: '+8%',
    actions: [
      { title: 'Reunião Estratégica Q3',     meta: '2026-08-15', color: '#f59e0b', prio: 'medium' },
      { title: 'Apresentar Nova Solução',    meta: '2026-07-20', color: '#818cf8', prio: 'low' },
      { title: 'Follow-up Pós-Venda',        meta: '2026-07-10', color: '#22c55e', prio: 'low' },
      { title: 'Análise de Mercado Q3',      meta: '2026-07-01', color: '#ef4444', prio: 'high' },
    ],
    contacts: [
      { name: 'João Silva',    role: 'Gerente de Compras',       init: 'JS' },
      { name: 'Maria Souza',   role: 'Diretora Comercial',       init: 'MS' },
      { name: 'Pedro Santos',  role: 'Analista de Suprimentos',  init: 'PS' },
    ],
    kpis: [
      { label: 'Faturamento YTD',   value: 'R$ 1,2M', sub: 'Últimos 7 meses',    trend: 'up',   trendVal: '+2,1%', icon: 'fa-dollar-sign',        iconColor: '#22c55e' },
      { label: 'Qualidade',         value: '95%',     sub: 'Média de satisfação', trend: 'up',   trendVal: '+0,1%', icon: 'fa-star',                iconColor: '#f59e0b' },
      { label: 'Posit. Financeiro', value: '98%',     sub: 'Pagamentos em dia',   trend: 'up',   trendVal: '+0,1%', icon: 'fa-hand-holding-dollar', iconColor: '#818cf8' },
      { label: 'Pedidos Ativos',    value: '35',      sub: 'Total de pedidos',    trend: 'up',   trendVal: '+2',    icon: 'fa-box',                 iconColor: '#C8102E' },
    ],
    scoreMetrics: [
      { label: 'Financeiro',     pct: '90', color: '#22c55e' },
      { label: 'Operacional',    pct: '85', color: '#f59e0b' },
      { label: 'Relacionamento', pct: '95', color: '#818cf8' },
      { label: 'Inovação',       pct: '92', color: '#ef4444' },
    ],
    scoreClass: 'score-excellent', scoreLabel: 'Excelente',
    chartData: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
      datasets: [
        { label: 'Receita', data: [20,22,21,23,24,25,26], borderColor: '#C8102E', tension: 0.4, fill: false },
        { label: 'Volume',  data: [15,17,16,18,19,20,21], borderColor: '#818cf8', tension: 0.4, fill: false }
      ]
    }
  },
  nestle: {
    name: 'Nestlé Brasil', score: '78', growth: '+5%',
    actions: [
      { title: 'Revisar Estoque',       meta: '2026-07-25', color: '#ef4444', prio: 'high' },
      { title: 'Feedback de Produto',   meta: '2026-07-18', color: '#f59e0b', prio: 'medium' },
    ],
    contacts: [
      { name: 'Ana Costa',    role: 'Gerente de Logística',    init: 'AC' },
      { name: 'Carlos Lima',  role: 'Coordenador de Vendas',   init: 'CL' },
    ],
    kpis: [
      { label: 'Faturamento YTD',   value: 'R$ 850K', sub: 'Últimos 7 meses',    trend: 'up',   trendVal: '+1,0%', icon: 'fa-dollar-sign',        iconColor: '#22c55e' },
      { label: 'Qualidade',         value: '88%',     sub: 'Média de satisfação', trend: 'down', trendVal: '-0,5%', icon: 'fa-star',                iconColor: '#f59e0b' },
      { label: 'Posit. Financeiro', value: '85%',     sub: 'Pagamentos em dia',   trend: 'up',   trendVal: '+0,2%', icon: 'fa-hand-holding-dollar', iconColor: '#818cf8' },
      { label: 'Pedidos Ativos',    value: '28',      sub: 'Total de pedidos',    trend: 'up',   trendVal: '+1',    icon: 'fa-box',                 iconColor: '#C8102E' },
    ],
    scoreMetrics: [
      { label: 'Financeiro',     pct: '75', color: '#22c55e' },
      { label: 'Operacional',    pct: '80', color: '#f59e0b' },
      { label: 'Relacionamento', pct: '70', color: '#818cf8' },
      { label: 'Inovação',       pct: '85', color: '#ef4444' },
    ],
    scoreClass: 'score-good', scoreLabel: 'Bom',
    chartData: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
      datasets: [
        { label: 'Receita', data: [15,16,14,17,18,17,19], borderColor: '#C8102E', tension: 0.4, fill: false },
        { label: 'Volume',  data: [10,11, 9,12,13,12,14], borderColor: '#818cf8', tension: 0.4, fill: false }
      ]
    }
  },
  unilever: {
    name: 'Unilever', score: '82', growth: '+7%',
    actions: [
      { title: 'Planejar Campanha Marketing', meta: '2026-08-01', color: '#818cf8', prio: 'low' },
      { title: 'Análise de Concorrência',     meta: '2026-07-22', color: '#f59e0b', prio: 'medium' },
    ],
    contacts: [
      { name: 'Fernanda Rocha', role: 'Gerente de Marketing', init: 'FR' },
      { name: 'Ricardo Alves',  role: 'Diretor de Vendas',    init: 'RA' },
    ],
    kpis: [
      { label: 'Faturamento YTD',   value: 'R$ 980K', sub: 'Últimos 7 meses',    trend: 'up', trendVal: '+1,2%', icon: 'fa-dollar-sign',        iconColor: '#22c55e' },
      { label: 'Qualidade',         value: '90%',     sub: 'Média de satisfação', trend: 'up', trendVal: '+0,3%', icon: 'fa-star',                iconColor: '#f59e0b' },
      { label: 'Posit. Financeiro', value: '90%',     sub: 'Pagamentos em dia',   trend: 'up', trendVal: '+0,1%', icon: 'fa-hand-holding-dollar', iconColor: '#818cf8' },
      { label: 'Pedidos Ativos',    value: '30',      sub: 'Total de pedidos',    trend: 'up', trendVal: '+3',    icon: 'fa-box',                 iconColor: '#C8102E' },
    ],
    scoreMetrics: [
      { label: 'Financeiro',     pct: '80', color: '#22c55e' },
      { label: 'Operacional',    pct: '85', color: '#f59e0b' },
      { label: 'Relacionamento', pct: '88', color: '#818cf8' },
      { label: 'Inovação',       pct: '75', color: '#ef4444' },
    ],
    scoreClass: 'score-good', scoreLabel: 'Bom',
    chartData: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
      datasets: [
        { label: 'Receita', data: [18,19,18,20,21,22,23], borderColor: '#C8102E', tension: 0.4, fill: false },
        { label: 'Volume',  data: [13,14,13,15,16,17,18], borderColor: '#818cf8', tension: 0.4, fill: false }
      ]
    }
  },
  brf: {
    name: 'BRF S.A.', score: '70', growth: '+3%',
    actions: [
      { title: 'Auditoria de Qualidade', meta: '2026-07-28', color: '#ef4444', prio: 'high' },
      { title: 'Revisão de Contrato',    meta: '2026-08-05', color: '#f59e0b', prio: 'medium' },
    ],
    contacts: [
      { name: 'Gustavo Pereira', role: 'Gerente de Produção',  init: 'GP' },
      { name: 'Patrícia Dias',   role: 'Analista Financeiro',   init: 'PD' },
    ],
    kpis: [
      { label: 'Faturamento YTD',   value: 'R$ 700K', sub: 'Últimos 7 meses',    trend: 'up',   trendVal: '+0,8%', icon: 'fa-dollar-sign',        iconColor: '#22c55e' },
      { label: 'Qualidade',         value: '85%',     sub: 'Média de satisfação', trend: 'down', trendVal: '-0,8%', icon: 'fa-star',                iconColor: '#f59e0b' },
      { label: 'Posit. Financeiro', value: '80%',     sub: 'Pagamentos em dia',   trend: 'up',   trendVal: '+0,1%', icon: 'fa-hand-holding-dollar', iconColor: '#818cf8' },
      { label: 'Pedidos Ativos',    value: '22',      sub: 'Total de pedidos',    trend: 'down', trendVal: '-2',    icon: 'fa-box',                 iconColor: '#C8102E' },
    ],
    scoreMetrics: [
      { label: 'Financeiro',     pct: '60', color: '#22c55e' },
      { label: 'Operacional',    pct: '70', color: '#f59e0b' },
      { label: 'Relacionamento', pct: '65', color: '#818cf8' },
      { label: 'Inovação',       pct: '55', color: '#ef4444' },
    ],
    scoreClass: 'score-average', scoreLabel: 'Médio',
    chartData: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
      datasets: [
        { label: 'Receita', data: [12,13,11,14,13,15,14], borderColor: '#C8102E', tension: 0.4, fill: false },
        { label: 'Volume',  data: [ 8, 9, 7,10, 9,11,10], borderColor: '#818cf8', tension: 0.4, fill: false }
      ]
    }
  },
  nike: {
    name: 'Nike Inc.', score: '88', growth: '+10%',
    actions: [
      { title: 'Lançamento de Nova Coleção', meta: '2026-09-01', color: '#818cf8', prio: 'low' },
      { title: 'Reunião de Alinhamento',     meta: '2026-07-26', color: '#f59e0b', prio: 'medium' },
    ],
    contacts: [
      { name: 'Lucas Mendes', role: 'Gerente de Produto',    init: 'LM' },
      { name: 'Sofia Castro', role: 'Diretora de Marketing', init: 'SC' },
    ],
    kpis: [
      { label: 'Faturamento YTD',   value: 'R$ 1,5M', sub: 'Últimos 7 meses',    trend: 'up', trendVal: '+1,8%', icon: 'fa-dollar-sign',        iconColor: '#22c55e' },
      { label: 'Qualidade',         value: '93%',     sub: 'Média de satisfação', trend: 'up', trendVal: '+0,4%', icon: 'fa-star',                iconColor: '#f59e0b' },
      { label: 'Posit. Financeiro', value: '95%',     sub: 'Pagamentos em dia',   trend: 'up', trendVal: '+0,2%', icon: 'fa-hand-holding-dollar', iconColor: '#818cf8' },
      { label: 'Pedidos Ativos',    value: '40',      sub: 'Total de pedidos',    trend: 'up', trendVal: '+4',    icon: 'fa-box',                 iconColor: '#C8102E' },
    ],
    scoreMetrics: [
      { label: 'Financeiro',     pct: '88', color: '#22c55e' },
      { label: 'Operacional',    pct: '90', color: '#f59e0b' },
      { label: 'Relacionamento', pct: '92', color: '#818cf8' },
      { label: 'Inovação',       pct: '85', color: '#ef4444' },
    ],
    scoreClass: 'score-excellent', scoreLabel: 'Excelente',
    chartData: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
      datasets: [
        { label: 'Receita', data: [25,27,26,28,29,30,31], borderColor: '#C8102E', tension: 0.4, fill: false },
        { label: 'Volume',  data: [20,22,21,23,24,25,26], borderColor: '#818cf8', tension: 0.4, fill: false }
      ]
    }
  },
  honda: {
    name: 'Honda Motor Co.', score: '80', growth: '+6%',
    actions: [
      { title: 'Revisão de Contrato de Fornecimento', meta: '2026-08-10', color: '#f59e0b', prio: 'medium' },
      { title: 'Visita à Fábrica',                    meta: '2026-07-30', color: '#818cf8', prio: 'low' },
    ],
    contacts: [
      { name: 'Roberto Costa', role: 'Gerente de Suprimentos', init: 'RC' },
      { name: 'Juliana Pires', role: 'Diretora de Engenharia', init: 'JP' },
    ],
    kpis: [
      { label: 'Faturamento YTD',   value: 'R$ 1,1M', sub: 'Últimos 7 meses',    trend: 'up', trendVal: '+1,1%', icon: 'fa-dollar-sign',        iconColor: '#22c55e' },
      { label: 'Qualidade',         value: '90%',     sub: 'Média de satisfação', trend: 'up', trendVal: '+0,2%', icon: 'fa-star',                iconColor: '#f59e0b' },
      { label: 'Posit. Financeiro', value: '93%',     sub: 'Pagamentos em dia',   trend: 'up', trendVal: '+0,1%', icon: 'fa-hand-holding-dollar', iconColor: '#818cf8' },
      { label: 'Pedidos Ativos',    value: '32',      sub: 'Total de pedidos',    trend: 'up', trendVal: '+2',    icon: 'fa-box',                 iconColor: '#C8102E' },
    ],
    scoreMetrics: [
      { label: 'Financeiro',     pct: '80', color: '#22c55e' },
      { label: 'Operacional',    pct: '82', color: '#f59e0b' },
      { label: 'Relacionamento', pct: '85', color: '#818cf8' },
      { label: 'Inovação',       pct: '78', color: '#ef4444' },
    ],
    scoreClass: 'score-good', scoreLabel: 'Bom',
    chartData: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
      datasets: [
        { label: 'Receita', data: [19,20,19,21,22,21,23], borderColor: '#C8102E', tension: 0.4, fill: false },
        { label: 'Volume',  data: [14,15,14,16,17,16,18], borderColor: '#818cf8', tension: 0.4, fill: false }
      ]
    }
  },
  'coca-cola': {
    name: 'Coca-Cola Co.', score: '89', growth: '+9%',
    actions: [
      { title: 'Reunião de Planejamento Estratégico', meta: '2026-08-20', color: '#f59e0b', prio: 'medium' },
      { title: 'Apresentar Relatório de Vendas',      meta: '2026-07-27', color: '#818cf8', prio: 'low' },
    ],
    contacts: [
      { name: 'Mariana Silva',  role: 'Gerente de Contas',    init: 'MS' },
      { name: 'Felipe Oliveira',role: 'Diretor de Operações', init: 'FO' },
    ],
    kpis: [
      { label: 'Faturamento YTD',   value: 'R$ 1,3M', sub: 'Últimos 7 meses',    trend: 'up', trendVal: '+1,6%', icon: 'fa-dollar-sign',        iconColor: '#22c55e' },
      { label: 'Qualidade',         value: '96%',     sub: 'Média de satisfação', trend: 'up', trendVal: '+0,3%', icon: 'fa-star',                iconColor: '#f59e0b' },
      { label: 'Posit. Financeiro', value: '97%',     sub: 'Pagamentos em dia',   trend: 'up', trendVal: '+0,1%', icon: 'fa-hand-holding-dollar', iconColor: '#818cf8' },
      { label: 'Pedidos Ativos',    value: '38',      sub: 'Total de pedidos',    trend: 'up', trendVal: '+3',    icon: 'fa-box',                 iconColor: '#C8102E' },
    ],
    scoreMetrics: [
      { label: 'Financeiro',     pct: '89', color: '#22c55e' },
      { label: 'Operacional',    pct: '91', color: '#f59e0b' },
      { label: 'Relacionamento', pct: '93', color: '#818cf8' },
      { label: 'Inovação',       pct: '87', color: '#ef4444' },
    ],
    scoreClass: 'score-excellent', scoreLabel: 'Excelente',
    chartData: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
      datasets: [
        { label: 'Receita', data: [22,24,23,25,26,27,28], borderColor: '#C8102E', tension: 0.4, fill: false },
        { label: 'Volume',  data: [17,19,18,20,21,22,23], borderColor: '#818cf8', tension: 0.4, fill: false }
      ]
    }
  },
  samsung: {
    name: 'Samsung Electronics', score: '87', growth: '+11%',
    actions: [
      { title: 'Apresentação de Novas Tecnologias', meta: '2026-09-15', color: '#818cf8', prio: 'low' },
      { title: 'Análise de Feedback do Cliente',    meta: '2026-08-03', color: '#f59e0b', prio: 'medium' },
    ],
    contacts: [
      { name: 'Bruno Santos', role: 'Gerente de Projetos', init: 'BS' },
      { name: 'Camila Lima',  role: 'Diretora de P&D',    init: 'CL' },
    ],
    kpis: [
      { label: 'Faturamento YTD',   value: 'R$ 1,4M', sub: 'Últimos 7 meses',    trend: 'up', trendVal: '+1,7%', icon: 'fa-dollar-sign',        iconColor: '#22c55e' },
      { label: 'Qualidade',         value: '94%',     sub: 'Média de satisfação', trend: 'up', trendVal: '+0,3%', icon: 'fa-star',                iconColor: '#f59e0b' },
      { label: 'Posit. Financeiro', value: '96%',     sub: 'Pagamentos em dia',   trend: 'up', trendVal: '+0,2%', icon: 'fa-hand-holding-dollar', iconColor: '#818cf8' },
      { label: 'Pedidos Ativos',    value: '37',      sub: 'Total de pedidos',    trend: 'up', trendVal: '+4',    icon: 'fa-box',                 iconColor: '#C8102E' },
    ],
    scoreMetrics: [
      { label: 'Financeiro',     pct: '87', color: '#22c55e' },
      { label: 'Operacional',    pct: '89', color: '#f59e0b' },
      { label: 'Relacionamento', pct: '91', color: '#818cf8' },
      { label: 'Inovação',       pct: '90', color: '#ef4444' },
    ],
    scoreClass: 'score-excellent', scoreLabel: 'Excelente',
    chartData: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
      datasets: [
        { label: 'Receita', data: [23,25,24,26,27,28,29], borderColor: '#C8102E', tension: 0.4, fill: false },
        { label: 'Volume',  data: [18,20,19,21,22,23,24], borderColor: '#818cf8', tension: 0.4, fill: false }
      ]
    }
  }
};

/* ===================== CHART ===================== */
var perfChart = null;

function buildChart(chartData) {
  var ctx = document.getElementById('perfChart');
  if (!ctx) return;
  if (perfChart) { perfChart.destroy(); perfChart = null; }

  var isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  var textColor = isDark ? '#7a7e8e' : '#6b6f7d';
  var gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

  perfChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: chartData.labels,
      datasets: chartData.datasets.map(function (ds) {
        return Object.assign({}, ds, {
          borderWidth: 2.5,
          pointRadius: 4,
          pointBackgroundColor: ds.borderColor,
          pointBorderColor: '#fff',
          pointBorderWidth: 1.5,
          pointHoverRadius: 6,
        });
      })
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          labels: { color: textColor, font: { family: 'Barlow', size: 12 }, boxWidth: 10, padding: 16 }
        },
        tooltip: {
          backgroundColor: 'rgba(13,14,20,0.92)',
          titleColor: '#e8e9ee', bodyColor: '#7a7e8e',
          borderColor: 'rgba(200,16,46,0.3)', borderWidth: 1,
          padding: 10, cornerRadius: 8,
        }
      },
      scales: {
        x: {
          ticks: { color: textColor, font: { family: 'Barlow', size: 11 } },
          grid: { color: gridColor }
        },
        y: {
          ticks: { color: textColor, font: { family: 'Barlow', size: 11 } },
          grid: { color: gridColor }
        }
      }
    }
  });
}

/* ===================== RENDER FUNCTIONS ===================== */
function renderKPIs(kpis) {
  var grid = document.getElementById('kpiGrid');
  if (!grid) return;
  grid.innerHTML = kpis.map(function (k) {
    var arrow = k.trend === 'up' ? 'fa-arrow-up' : 'fa-arrow-down';
    return '<div class="card kpi-card">' +
      '<div class="kpi-header">' +
        '<div class="kpi-icon" style="background:' + k.iconColor + '"><i class="fa-solid ' + k.icon + '"></i></div>' +
        '<div class="kpi-label">' + k.label + '</div>' +
      '</div>' +
      '<div class="kpi-value">' + k.value + '</div>' +
      '<div class="kpi-footer">' +
        '<span class="kpi-trend ' + k.trend + '"><i class="fa-solid ' + arrow + '"></i> ' + k.trendVal + '</span>' +
        '<span>' + k.sub + '</span>' +
      '</div>' +
    '</div>';
  }).join('');
}

function renderScorecard(clientKey) {
  var el = document.getElementById('scorecardBody');
  if (!el) return;
  var c = CLIENTS[clientKey];
  var total = c.scoreMetrics.reduce(function (s, m) { return s + parseInt(m.pct); }, 0);
  var avg = Math.round(total / c.scoreMetrics.length);

  var metricsHtml = c.scoreMetrics.map(function (m) {
    return '<div class="score-metric-item">' +
      '<div class="score-metric-label">' + m.label + '</div>' +
      '<div class="score-metric-bar"><div class="score-metric-fill" style="width:' + m.pct + '%;background:' + m.color + '"></div></div>' +
      '<div class="score-metric-val">' + m.pct + '</div>' +
    '</div>';
  }).join('');

  el.innerHTML =
    '<div class="' + c.scoreClass + '">' +
      '<div class="score-value">' + c.score + '</div>' +
      '<div class="score-label">' + c.scoreLabel + '</div>' +
      '<div class="score-bar-track"><div class="score-bar-fill" style="width:' + avg + '%"></div></div>' +
      '<div class="score-metrics">' + metricsHtml + '</div>' +
    '</div>';
}

function renderActions(clientKey) {
  var el = document.getElementById('actionsList');
  if (!el) return;
  var c = CLIENTS[clientKey];
  var list = clientKey === 'overview' ? c.actionsList : c.actions;
  var prioLabel = { high: 'Alta', medium: 'Média', low: 'Baixa' };
  el.innerHTML = list.slice(0, 5).map(function (a) {
    return '<div class="action-item">' +
      '<div class="action-dot" style="background:' + a.color + '"></div>' +
      '<div><div class="action-title">' + a.title + '</div><div class="action-meta">' + a.meta + '</div></div>' +
      '<span class="action-priority prio-' + a.prio + '">' + prioLabel[a.prio] + '</span>' +
    '</div>';
  }).join('');
}

function renderContacts(clientKey) {
  var el = document.getElementById('contactsList');
  if (!el) return;
  var c = CLIENTS[clientKey];
  if (!c.contacts) {
    el.innerHTML = '<p style="color:var(--text-dim);font-size:13px;text-align:center;padding:20px 0;">Selecione um cliente para ver os contatos.</p>';
    return;
  }
  var colors = ['#C8102E', '#818cf8', '#22c55e', '#f59e0b', '#e879f9'];
  el.innerHTML = c.contacts.map(function (ct, i) {
    return '<div class="action-item">' +
      '<div class="user-avatar" style="background:' + colors[i % colors.length] + '">' + ct.init + '</div>' +
      '<div><div class="action-title" style="font-size:13px">' + ct.name + '</div><div class="action-meta">' + ct.role + '</div></div>' +
    '</div>';
  }).join('');
}

function renderBanner(clientKey) {
  var c = CLIENTS[clientKey];
  var n = document.getElementById('clientNameBanner');
  var s = document.getElementById('bannerScore');
  var g = document.getElementById('bannerGrowth');
  var a = document.getElementById('bannerActions');
  if (n) n.textContent = c.name;
  if (s) s.textContent = c.score;
  if (g) g.textContent = c.growth;
  if (a) a.textContent = clientKey === 'overview' ? c.actionsList.length : c.actions.length;
}

/* ===================== UPDATE FUNCTION (global) ===================== */
window.updateClient = function (clientKey) {
  var c = CLIENTS[clientKey];
  if (!c) return;
  renderBanner(clientKey);
  renderKPIs(c.kpis);
  renderScorecard(clientKey);
  renderActions(clientKey);
  renderContacts(clientKey);
  buildChart(c.chartData);
};

/* ===================== INIT ===================== */
document.addEventListener('DOMContentLoaded', function () {
  var sel = document.getElementById('clientSelect');
  if (!sel) return;
  sel.addEventListener('change', function () {
    window.updateClient(this.value);
  });
  window.updateClient('overview');
});
