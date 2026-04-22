var RISKS = [
  { name:'Unilever',       score:82, risk:'high',   reason:'PPM acima do limite há 2 meses' },
  { name:'BRF S.A.',       score:70, risk:'high',   reason:'Score caindo consecutivamente' },
  { name:'Nestlé Brasil',  score:78, risk:'medium', reason:'NPS abaixo da meta Q2' },
  { name:'Magazine Luiza', score:70, risk:'medium', reason:'Pagamentos com atraso recorrente' },
];

var ALERTS = [
  { type:'critical', icon:'fa-triangle-exclamation', color:'#ef4444', title:'Score BRF S.A. abaixo de 70',         desc:'Cliente em zona crítica. Score caiu 12 pontos nas últimas 8 semanas. Ação imediata recomendada.', time:'Há 30 min' },
  { type:'critical', icon:'fa-triangle-exclamation', color:'#ef4444', title:'PPM Unilever acima do limite',        desc:'Índice de defeitos (148 PPM) está 48% acima do limite contratual de 100 PPM.', time:'Há 2h' },
  { type:'warning',  icon:'fa-clock', color:'#f59e0b',              title:'3 contratos vencem em menos de 30 dias', desc:'Contratos de Ambev, Unilever e BRF precisam de renovação até o final do mês.', time:'Há 4h' },
  { type:'warning',  icon:'fa-clock', color:'#f59e0b',              title:'NPS Nestlé abaixo da meta',             desc:'NPS atual (68) está 2 pontos abaixo da meta do trimestre (70). Risco de não cumprimento Q2.', time:'Ontem' },
  { type:'info',     icon:'fa-lightbulb', color:'#818cf8',          title:'Oportunidade: Nike Inc.',               desc:'Histórico sugere propensão a ampliar pedidos em embalagens sustentáveis. Janela ideal: próx. 30 dias.', time:'Há 1d' },
];

var OPPORTUNITIES = [
  { icon:'fa-arrow-trend-up', bg:'rgba(34,197,94,0.15)', color:'#22c55e', title:'Expansão de linha — Nike Inc.', desc:'Análise do histórico de compras indica padrão de ampliação no Q3. Proposta de nova linha de embalagens sustentáveis pode gerar até R$ 400K adicionais.', value:'Potencial: R$ 400K' },
  { icon:'fa-rotate',         bg:'rgba(99,102,241,0.15)', color:'#818cf8', title:'Renovação antecipada — Ambev', desc:'Contrato vence em 45 dias. Proposta antecipada com desconto de fidelidade (3%) pode garantir renovação por 24 meses e evitar abertura de concorrência.', value:'Receita protegida: R$ 2,4M' },
  { icon:'fa-users-plus',     bg:'rgba(245,158,11,0.15)', color:'#f59e0b', title:'Cross-sell — Coca-Cola Co.', desc:'Cliente utiliza apenas embalagens PET. Análise de segmento similar indica potencial de 30% de adoção de embalagens de vidro retornável.', value:'Potencial: R$ 250K' },
  { icon:'fa-star',            bg:'rgba(200,16,46,0.15)',  color:'#C8102E', title:'Up-sell — Samsung Electronics', desc:'Score 87 e NPS excelente. Momento ideal para apresentar linha premium de embalagens eletrônicas com proteção ESD.', value:'Potencial: R$ 180K' },
];

var CHURN_RISK = [
  { name:'BRF S.A.',      pct:42, color:'#ef4444' },
  { name:'Magazine Luiza',pct:28, color:'#f59e0b' },
  { name:'Unilever',      pct:22, color:'#f59e0b' },
  { name:'Nestlé Brasil', pct:12, color:'#22c55e' },
  { name:'Ambev S.A.',    pct: 5, color:'#22c55e' },
];

var riskChart = null, forecastChart = null, benchmarkChart = null;

function isDark() { return document.documentElement.getAttribute('data-theme') !== 'light'; }
function textC()  { return isDark() ? '#7a7e8e' : '#6b6f7d'; }
function gridC()  { return isDark() ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'; }

function renderInsightCards() {
  var el = document.getElementById('insightCards');
  if (!el) return;
  var cards = [
    { label:'Clientes em Risco', value:'2',   icon:'fa-triangle-exclamation', color:'#ef4444', sub:'Ação imediata necessária' },
    { label:'Oportunidades IA',  value:'4',   icon:'fa-lightbulb',            color:'#22c55e', sub:'Potencial R$ 1,2M' },
    { label:'Score Médio',       value:'83,4',icon:'fa-star',                 color:'#818cf8', sub:'+3,1 pts no trimestre' },
    { label:'Previsão Receita',  value:'R$ 12,2M',icon:'fa-chart-line',       color:'#f59e0b', sub:'Estimativa Dec/2026' },
  ];
  el.innerHTML = '';
  cards.forEach(function(c) {
    el.innerHTML +=
      '<div class="card kpi-card">' +
        '<div class="kpi-header"><div class="kpi-icon" style="background:' + c.color + '"><i class="fa-solid ' + c.icon + '"></i></div><div class="kpi-label">' + c.label + '</div></div>' +
        '<div class="kpi-value">' + c.value + '</div>' +
        '<div class="kpi-footer"><span style="font-size:12px;color:var(--text-muted)">' + c.sub + '</span></div>' +
      '</div>';
  });
}

function renderRiskClients() {
  var el = document.getElementById('riskClientList');
  if (!el) return;
  el.innerHTML = '';
  RISKS.forEach(function(r) {
    var color = r.risk === 'high' ? '#ef4444' : '#f59e0b';
    el.innerHTML +=
      '<div class="risk-item">' +
        '<div class="risk-level" style="background:' + color + '"></div>' +
        '<div style="flex:1"><div class="risk-name">' + r.name + '</div><div style="font-size:11px;color:var(--text-muted)">' + r.reason + '</div></div>' +
        '<span class="status-badge" style="background:' + color.replace('#','rgba(') + ',0.12);color:' + color + '">' + r.score + ' pts</span>' +
      '</div>';
  });
}

function buildRiskChart() {
  if (riskChart) riskChart.destroy();
  var ctx = document.getElementById('riskChart');
  if (!ctx) return;
  riskChart = new Chart(ctx, {
    type:'bubble',
    data:{
      datasets:[
        {label:'Alto Risco',   data:[{x:42,y:70,r:20},{x:38,y:82,r:16}], backgroundColor:'rgba(239,68,68,0.5)', borderColor:'#ef4444'},
        {label:'Risco Médio',  data:[{x:25,y:78,r:14},{x:30,y:70,r:12}], backgroundColor:'rgba(245,158,11,0.5)', borderColor:'#f59e0b'},
        {label:'Baixo Risco',  data:[{x:10,y:91,r:18},{x:12,y:89,r:16},{x:8,y:87,r:15},{x:6,y:88,r:14},{x:5,y:80,r:12}], backgroundColor:'rgba(34,197,94,0.5)', borderColor:'#22c55e'},
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{labels:{color:textC(),font:{family:'Barlow',size:11},boxWidth:10}}},
      scales:{
        x:{title:{display:true,text:'% Risco de Churn',color:textC(),font:{family:'Barlow',size:11}},ticks:{color:textC()},grid:{color:gridC()}},
        y:{title:{display:true,text:'Score KAP',color:textC(),font:{family:'Barlow',size:11}},ticks:{color:textC()},grid:{color:gridC()},min:50,max:100}
      }}
  });
}

function renderAlerts() {
  var el = document.getElementById('alertList');
  if (!el) return;
  el.innerHTML = '';
  ALERTS.forEach(function(a) {
    el.innerHTML +=
      '<div class="alert-item ' + a.type + '">' +
        '<i class="fa-solid ' + a.icon + ' alert-icon" style="color:' + a.color + '"></i>' +
        '<div><div class="alert-title">' + a.title + '</div><div class="alert-desc">' + a.desc + '</div><div class="alert-time">' + a.time + '</div></div>' +
      '</div>';
  });
}

function renderOpportunities() {
  var el = document.getElementById('opportunityList');
  if (!el) return;
  el.innerHTML = '';
  OPPORTUNITIES.forEach(function(o) {
    el.innerHTML +=
      '<div class="opp-item">' +
        '<div class="opp-icon" style="background:' + o.bg + ';color:' + o.color + '"><i class="fa-solid ' + o.icon + '"></i></div>' +
        '<div><div class="opp-title">' + o.title + '</div><div class="opp-desc">' + o.desc + '</div><div class="opp-value">' + o.value + '</div></div>' +
      '</div>';
  });
}

function buildForecastChart() {
  if (forecastChart) forecastChart.destroy();
  var ctx = document.getElementById('forecastChart');
  if (!ctx) return;
  forecastChart = new Chart(ctx, {
    type:'line',
    data:{
      labels:['Ago','Set','Out','Nov','Dez','Jan'],
      datasets:[
        {label:'Previsão IA', data:[9.0,9.5,10.2,10.8,11.5,12.2], borderColor:'#818cf8', backgroundColor:'rgba(129,140,248,0.08)', tension:0.4, fill:true, borderDash:[6,3], pointRadius:4, pointBackgroundColor:'#818cf8', pointBorderColor:'#fff', pointBorderWidth:2},
        {label:'Cenário otimista', data:[9.5,10.2,11.0,11.8,12.5,13.2], borderColor:'#22c55e', tension:0.4, fill:false, borderDash:[3,3], pointRadius:3},
        {label:'Cenário pessimista',data:[8.5,8.8,9.2,9.6,10.2,10.8], borderColor:'#ef4444', tension:0.4, fill:false, borderDash:[3,3], pointRadius:3},
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{labels:{color:textC(),font:{family:'Barlow',size:11},boxWidth:10,padding:12}}},
      scales:{x:{ticks:{color:textC(),font:{family:'Barlow',size:11}},grid:{color:gridC()}},
              y:{ticks:{color:textC(),font:{family:'Barlow',size:11},callback:function(v){return 'R$'+v+'M';}},grid:{color:gridC()}}}}
  });
}

function renderChurnList() {
  var el = document.getElementById('churnList');
  if (!el) return;
  el.innerHTML = '';
  CHURN_RISK.forEach(function(c) {
    el.innerHTML +=
      '<div class="churn-item">' +
        '<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:500;color:var(--text)">' + c.name + '</div></div>' +
        '<div class="churn-risk-bar" style="max-width:140px"><div class="churn-risk-fill" style="width:' + c.pct + '%;background:' + c.color + '"></div></div>' +
        '<div style="font-size:12px;font-weight:700;color:' + c.color + ';width:36px;text-align:right">' + c.pct + '%</div>' +
      '</div>';
  });
}

function buildBenchmarkChart() {
  if (benchmarkChart) benchmarkChart.destroy();
  var ctx = document.getElementById('benchmarkChart');
  if (!ctx) return;
  benchmarkChart = new Chart(ctx, {
    type:'radar',
    data:{
      labels:['Score KAP','Receita','Qualidade (PPM)','Atendimento','Retenção','Inovação'],
      datasets:[
        {label:'ITW Technopack', data:[83,75,72,94,88,70], borderColor:'#C8102E', backgroundColor:'rgba(200,16,46,0.15)', pointBackgroundColor:'#C8102E', pointBorderColor:'#fff', pointBorderWidth:2, pointRadius:4},
        {label:'Benchmark Setor',data:[80,72,68,85,82,65], borderColor:'#818cf8', backgroundColor:'rgba(129,140,248,0.10)', pointBackgroundColor:'#818cf8', borderDash:[5,5]},
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{labels:{color:textC(),font:{family:'Barlow',size:12},boxWidth:10,padding:12}}},
      scales:{r:{ticks:{color:textC(),backdropColor:'transparent',font:{family:'Barlow',size:10}},grid:{color:gridC()},pointLabels:{color:textC(),font:{family:'Barlow',size:12}},min:0,max:100}}}
  });
}

document.addEventListener('DOMContentLoaded', function() {

  // Abas
  document.querySelectorAll('.config-tab').forEach(function(tab) {
    tab.addEventListener('click', function() {
      document.querySelectorAll('.config-tab').forEach(function(t){ t.classList.remove('active'); });
      document.querySelectorAll('.config-panel').forEach(function(p){ p.classList.remove('active'); });
      this.classList.add('active');
      var panel = document.getElementById('tab-' + this.dataset.tab);
      if (panel) { panel.classList.add('active'); buildChartsForTab(this.dataset.tab); }
    });
  });

  function buildChartsForTab(tab) {
    if (tab === 'riscos') buildRiskChart();
    if (tab === 'previsao') { buildForecastChart(); renderChurnList(); }
    if (tab === 'benchmarks') buildBenchmarkChart();
  }

  renderInsightCards();
  renderRiskClients();
  buildRiskChart();
  renderAlerts();
  renderOpportunities();
});
