var REPORT_DATA = [
  { name:'Ambev S.A.',          segment:'Bebidas',      revenue:'R$ 1,2M', score:91, actionsOpen:4,  docs:9,  status:'ativo' },
  { name:'Nestlé Brasil',        segment:'Alimentos',    revenue:'R$ 850K', score:78, actionsOpen:2,  docs:10, status:'ativo' },
  { name:'Unilever',             segment:'Consumo',      revenue:'R$ 980K', score:82, actionsOpen:2,  docs:3,  status:'ativo' },
  { name:'BRF S.A.',             segment:'Alimentos',    revenue:'R$ 700K', score:70, actionsOpen:2,  docs:4,  status:'ativo' },
  { name:'Nike Inc.',            segment:'Vestuário',    revenue:'R$ 1,5M', score:88, actionsOpen:2,  docs:5,  status:'ativo' },
  { name:'Honda Motor Co.',      segment:'Automotivo',   revenue:'R$ 1,1M', score:80, actionsOpen:2,  docs:6,  status:'ativo' },
  { name:'Coca-Cola Co.',        segment:'Bebidas',      revenue:'R$ 1,3M', score:89, actionsOpen:2,  docs:7,  status:'ativo' },
  { name:'Samsung Electronics', segment:'Eletrônicos',  revenue:'R$ 1,4M', score:87, actionsOpen:2,  docs:8,  status:'ativo' },
];

var allData = REPORT_DATA.slice();
var revenueChart = null, scoreChart = null, trendChart = null, segmentChart = null;

function isDark() { return document.documentElement.getAttribute('data-theme') !== 'light'; }
function textColor() { return isDark() ? '#7a7e8e' : '#6b6f7d'; }
function gridColor() { return isDark() ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'; }

function buildCharts() {
  if (revenueChart) revenueChart.destroy();
  if (scoreChart)   scoreChart.destroy();
  if (trendChart)   trendChart.destroy();
  if (segmentChart) segmentChart.destroy();

  var names    = REPORT_DATA.map(function(d){return d.name.split(' ')[0];});
  var revenues = [1.2,0.85,0.98,0.70,1.5,1.1,1.3,1.4];
  var scores   = REPORT_DATA.map(function(d){return d.score;});

  // Receita por cliente
  revenueChart = new Chart(document.getElementById('revenueChart'), {
    type: 'bar',
    data: {
      labels: names,
      datasets: [{ label:'Receita (R$M)', data: revenues,
        backgroundColor: 'rgba(200,16,46,0.7)', borderColor: '#C8102E',
        borderWidth: 1, borderRadius: 6 }]
    },
    options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false},
      tooltip:{callbacks:{label:function(c){return 'R$ '+c.raw+'M';}}}},
      scales:{x:{ticks:{color:textColor(),font:{family:'Barlow',size:11}},grid:{display:false}},
              y:{ticks:{color:textColor(),font:{family:'Barlow',size:11}},grid:{color:gridColor()}}} }
  });

  // Score KAP
  var scoreColors = scores.map(function(s){ return s>=85?'#22c55e':s>=70?'#f59e0b':'#ef4444'; });
  scoreChart = new Chart(document.getElementById('scoreChart'), {
    type: 'bar',
    data: { labels: names,
      datasets: [{ label:'Score KAP', data: scores,
        backgroundColor: scoreColors, borderRadius: 6 }]
    },
    options: { responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
      scales:{x:{ticks:{color:textColor(),font:{family:'Barlow',size:11}},grid:{display:false}},
              y:{ticks:{color:textColor(),font:{family:'Barlow',size:11}},grid:{color:gridColor()},min:50,max:100}} }
  });

  // Evolução mensal
  var months = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul'];
  trendChart = new Chart(document.getElementById('trendChart'), {
    type:'line',
    data:{ labels:months,
      datasets:[
        {label:'Receita 2026',data:[5.8,6.1,6.4,6.9,7.2,7.8,8.4],borderColor:'#C8102E',backgroundColor:'rgba(200,16,46,0.08)',tension:0.4,fill:true,pointRadius:4,pointBackgroundColor:'#C8102E',pointBorderColor:'#fff',pointBorderWidth:2},
        {label:'Receita 2025',data:[5.0,5.2,5.5,5.8,6.0,6.3,6.5],borderColor:'#555868',borderDash:[5,5],tension:0.4,fill:false,pointRadius:3}
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:textColor(),font:{family:'Barlow',size:12},boxWidth:10}}},
      scales:{x:{ticks:{color:textColor(),font:{family:'Barlow',size:11}},grid:{color:gridColor()}},
              y:{ticks:{color:textColor(),font:{family:'Barlow',size:11}},grid:{color:gridColor()}}}}
  });

  // Segmentos
  segmentChart = new Chart(document.getElementById('segmentChart'), {
    type:'doughnut',
    data:{ labels:['Bebidas','Alimentos','Consumo','Vestuário','Automotivo','Eletrônicos'],
      datasets:[{data:[26,19,18,15,13,9],
        backgroundColor:['#C8102E','#818cf8','#22c55e','#f59e0b','#60a5fa','#e879f9'],
        borderWidth:2, borderColor:'transparent'}]
    },
    options:{responsive:true,maintainAspectRatio:false,cutout:'65%',
      plugins:{legend:{position:'right',labels:{color:textColor(),font:{family:'Barlow',size:11},boxWidth:12,padding:12}}}}
  });
}

function renderReportTable(data) {
  var tbody = document.getElementById('reportTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  data.forEach(function(d) {
    var row = document.createElement('tr');
    row.innerHTML =
      '<td>' + d.name + '</td><td>' + d.segment + '</td><td style="font-weight:600;color:var(--text)">' + d.revenue + '</td>' +
      '<td>' + d.score + '</td><td>' + d.actionsOpen + '</td><td>' + d.docs + '</td>' +
      '<td><span class="status-badge status-' + d.status + '">' + (d.status.charAt(0).toUpperCase()+d.status.slice(1)) + '</span></td>';
    tbody.appendChild(row);
  });
}

document.addEventListener('DOMContentLoaded', function() {
  buildCharts();
  renderReportTable(allData);

  // Filtro tabela
  var search = document.getElementById('reportSearch');
  if (search) search.addEventListener('input', function() {
    var term = this.value.toLowerCase();
    renderReportTable(allData.filter(function(d){ return d.name.toLowerCase().includes(term); }));
  });

  // Period buttons
  document.querySelectorAll('.period-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.period-btn').forEach(function(b){ b.classList.remove('active'); });
      this.classList.add('active');
    });
  });

  // Export simulado
  var exportBtn = document.getElementById('exportBtn');
  if (exportBtn) exportBtn.addEventListener('click', function() { alert('Exportando relatório em PDF... (simulado)'); });

  // Rebuild on theme change
  document.addEventListener('themeChanged', function() { setTimeout(buildCharts, 100); });
});
