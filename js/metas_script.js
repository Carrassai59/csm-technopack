var METAS_DATA = [
  { id:1, title:'Receita Total 2026',         category:'Receita',     target:'R$ 12.000.000', actual:'R$ 8.400.000', pct:70, deadline:'2026-12-31', responsible:'Equipe Comercial', status:'no-prazo' },
  { id:2, title:'Score Médio KAP ≥ 85',       category:'Qualidade',   target:'85 pontos',     actual:'83,4 pontos',  pct:98, deadline:'2026-12-31', responsible:'Felipe Silva',    status:'no-prazo' },
  { id:3, title:'NPS Clientes ≥ 70',          category:'Atendimento', target:'70',            actual:'68',           pct:97, deadline:'2026-06-30', responsible:'Maria Oliveira',  status:'em-risco' },
  { id:4, title:'Ampliar carteira para 20 clientes', category:'Carteira', target:'20',         actual:'14',           pct:70, deadline:'2026-12-31', responsible:'João Santos',     status:'no-prazo' },
  { id:5, title:'Reduzir PPM para < 100',     category:'Qualidade',   target:'< 100 PPM',     actual:'148 PPM',      pct:40, deadline:'2026-06-30', responsible:'Equipe Técnica',  status:'atrasada' },
  { id:6, title:'Renovação 100% contratos Q2',category:'Receita',     target:'6 contratos',   actual:'6 contratos',  pct:100,deadline:'2026-06-30', responsible:'Felipe Silva',    status:'concluida'},
  { id:7, title:'CSAT ≥ 90%',                 category:'Atendimento', target:'90%',           actual:'94%',          pct:100,deadline:'2026-12-31', responsible:'Maria Oliveira',  status:'concluida'},
  { id:8, title:'Receita Ambev ≥ R$2M',       category:'Receita',     target:'R$ 2.000.000',  actual:'R$ 1.200.000', pct:60, deadline:'2026-12-31', responsible:'Felipe Silva',    status:'em-risco' },
];

var CLIENT_META = [
  { name:'Ambev S.A.',          target:2000, actual:1200 },
  { name:'Nestlé Brasil',        target:1200, actual:850  },
  { name:'Unilever',             target:1500, actual:980  },
  { name:'BRF S.A.',             target:1000, actual:700  },
  { name:'Nike Inc.',            target:1800, actual:1500 },
  { name:'Coca-Cola Co.',        target:1600, actual:1300 },
];

var allMetas = METAS_DATA.slice();
var quarterChart = null;

function isDark() { return document.documentElement.getAttribute('data-theme') !== 'light'; }
function textC()  { return isDark() ? '#7a7e8e' : '#6b6f7d'; }
function gridC()  { return isDark() ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'; }

function renderMetaKpiCards() {
  var el = document.getElementById('metaKpiCards');
  if (!el) return;
  var categories = {
    'Receita':     { icon:'fa-dollar-sign', color:'#22c55e', val:'R$ 8,4M / 12M', pct:'70%' },
    'Qualidade':   { icon:'fa-star',         color:'#818cf8', val:'83,4 pts / 85', pct:'98%' },
    'Atendimento': { icon:'fa-headset',      color:'#f59e0b', val:'94% CSAT',      pct:'100%'},
    'Carteira':    { icon:'fa-users',         color:'#C8102E', val:'14 / 20 clientes',pct:'70%'},
  };
  el.innerHTML = '';
  Object.keys(categories).forEach(function(cat) {
    var c = categories[cat];
    el.innerHTML +=
      '<div class="card kpi-card">' +
        '<div class="kpi-header"><div class="kpi-icon" style="background:' + c.color + '"><i class="fa-solid ' + c.icon + '"></i></div><div class="kpi-label">' + cat + '</div></div>' +
        '<div class="kpi-value">' + c.pct + '</div>' +
        '<div class="kpi-footer"><span style="font-size:12px;color:var(--text-muted)">' + c.val + '</span></div>' +
      '</div>';
  });
}

function renderClientMetaList() {
  var el = document.getElementById('clientMetaList');
  if (!el) return;
  el.innerHTML = '';
  CLIENT_META.forEach(function(c) {
    var pct = Math.round((c.actual / c.target) * 100);
    var color = pct >= 90 ? '#22c55e' : pct >= 70 ? '#f59e0b' : '#ef4444';
    el.innerHTML +=
      '<div class="client-meta-item">' +
        '<div class="client-meta-name">' + c.name + '</div>' +
        '<div class="client-meta-bar-wrap">' +
          '<div class="client-meta-bar-track"><div class="client-meta-bar-fill" style="width:' + Math.min(pct,100) + '%;background:' + color + '"></div></div>' +
        '</div>' +
        '<div class="client-meta-pct" style="color:' + color + '">' + pct + '%</div>' +
      '</div>';
  });
}

function buildQuarterChart() {
  if (quarterChart) quarterChart.destroy();
  var ctx = document.getElementById('metaQuarterChart');
  if (!ctx) return;
  quarterChart = new Chart(ctx, {
    type:'bar',
    data:{
      labels:['Q1 2026','Q2 2026','Q3 2026 (proj.)','Q4 2026 (proj.)'],
      datasets:[
        {label:'Realizado', data:[2.1,3.2,null,null], backgroundColor:'#C8102E', borderRadius:6},
        {label:'Target',    data:[3.0,3.0,3.0,3.0],   backgroundColor:'rgba(200,16,46,0.15)', borderRadius:6, borderColor:'#C8102E', borderWidth:1},
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:textC(),font:{family:'Barlow',size:12},boxWidth:10,padding:12}}},
      scales:{x:{ticks:{color:textC(),font:{family:'Barlow',size:11}},grid:{display:false}},
              y:{ticks:{color:textC(),font:{family:'Barlow',size:11},callback:function(v){return 'R$'+v+'M';}},grid:{color:gridC()}}}}
  });
}

function renderMetaTable(data) {
  var tbody = document.getElementById('metaTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  data.forEach(function(m) {
    var statusLabel = {'no-prazo':'No Prazo','em-risco':'Em Risco','atrasada':'Atrasada','concluida':'Concluída'}[m.status] || m.status;
    var barColor = m.pct >= 90 ? '#22c55e' : m.pct >= 60 ? '#f59e0b' : '#ef4444';
    if (m.status === 'concluida') barColor = '#818cf8';
    var row = document.createElement('tr');
    row.innerHTML =
      '<td style="font-weight:500">' + m.title + '</td>' +
      '<td>' + m.category + '</td>' +
      '<td>' + m.target + '</td>' +
      '<td>' + m.actual + '</td>' +
      '<td>' +
        '<div style="display:flex;align-items:center;gap:8px">' +
          '<div class="meta-progress-bar"><div class="meta-progress-fill" style="width:' + Math.min(m.pct,100) + '%;background:' + barColor + '"></div></div>' +
          '<span style="font-size:12px;font-weight:700;color:' + barColor + '">' + m.pct + '%</span>' +
        '</div>' +
      '</td>' +
      '<td style="font-size:12px;color:var(--text-muted)">' + m.deadline + '</td>' +
      '<td><span class="status-badge meta-status-' + m.status + '">' + statusLabel + '</span></td>';
    tbody.appendChild(row);
  });
}

function applyMetaFilters() {
  var search   = (document.getElementById('metaSearch')         || {}).value || '';
  var status   = (document.getElementById('metaStatusFilter')   || {}).value || 'all';
  var category = (document.getElementById('metaCategoryFilter') || {}).value || 'all';
  var result = allMetas.filter(function(m) {
    return m.title.toLowerCase().includes(search.toLowerCase()) &&
           (status   === 'all' || m.status   === status) &&
           (category === 'all' || m.category === category);
  });
  renderMetaTable(result);
}

document.addEventListener('DOMContentLoaded', function() {
  renderMetaKpiCards();
  renderClientMetaList();
  buildQuarterChart();
  renderMetaTable(allMetas);

  ['metaSearch','metaStatusFilter','metaCategoryFilter'].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener(el.tagName==='SELECT'?'change':'input', applyMetaFilters);
  });

  // Modal
  var modal    = document.getElementById('metaModal');
  var addBtn   = document.getElementById('addMetaBtn');
  var closeBtn = document.getElementById('closeMetaModal');
  var cancelBtn= document.getElementById('cancelMetaModal');
  var saveBtn  = document.getElementById('saveMetaBtn');

  function openModal() { if (modal) modal.classList.add('show'); }
  function closeModal() { if (modal) modal.classList.remove('show'); }
  if (addBtn)    addBtn.addEventListener('click', openModal);
  if (closeBtn)  closeBtn.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
  if (modal)     modal.addEventListener('click', function(e){ if(e.target===modal) closeModal(); });
  if (saveBtn) {
    saveBtn.addEventListener('click', function() {
      var title  = (document.getElementById('metaTitle')   || {}).value || '';
      var target = (document.getElementById('metaTarget')  || {}).value || '';
      var cat    = (document.getElementById('metaCategory')|| {}).value || '';
      if (!title || !target || !cat) { alert('Preencha os campos obrigatórios.'); return; }
      var actual = (document.getElementById('metaActual')   || {}).value || '0';
      var dead   = (document.getElementById('metaDeadline') || {}).value || '';
      var resp   = (document.getElementById('metaResponsible')|| {}).value || '';
      allMetas.push({ id: allMetas.length+1, title:title, category:cat, target:target, actual:actual||'0', pct:0, deadline:dead, responsible:resp, status:'no-prazo' });
      closeModal();
      applyMetaFilters();
    });
  }
});
