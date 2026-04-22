/* ===================== DADOS ===================== */
var CLIENTS_DATA = [
  { id:  1, name: 'Ambev S.A.',          segment: 'Bebidas',      status: 'ativo',     score: 91, lastContact: '2026-04-10' },
  { id:  2, name: 'Nestlé Brasil',        segment: 'Alimentos',    status: 'ativo',     score: 85, lastContact: '2026-04-05' },
  { id:  3, name: 'Unilever',             segment: 'Consumo',      status: 'ativo',     score: 78, lastContact: '2026-03-28' },
  { id:  4, name: 'BRF S.A.',             segment: 'Alimentos',    status: 'ativo',     score: 88, lastContact: '2026-04-12' },
  { id:  5, name: 'Nike Inc.',            segment: 'Vestuário',    status: 'ativo',     score: 72, lastContact: '2026-03-15' },
  { id:  6, name: 'Honda Motor Co.',      segment: 'Automotivo',   status: 'ativo',     score: 80, lastContact: '2026-04-01' },
  { id:  7, name: 'Coca-Cola Co.',        segment: 'Bebidas',      status: 'ativo',     score: 93, lastContact: '2026-04-08' },
  { id:  8, name: 'Samsung Electronics', segment: 'Eletrônicos',  status: 'ativo',     score: 89, lastContact: '2026-04-03' },
  { id:  9, name: 'P&G Brasil',           segment: 'Consumo',      status: 'ativo',     score: 75, lastContact: '2026-03-20' },
  { id: 10, name: 'Toyota do Brasil',     segment: 'Automotivo',   status: 'ativo',     score: 82, lastContact: '2026-03-25' },
  { id: 11, name: 'Carrefour Brasil',     segment: 'Varejo',       status: 'ativo',     score: 87, lastContact: '2026-04-07' },
  { id: 12, name: 'Magazine Luiza',       segment: 'Varejo',       status: 'ativo',     score: 70, lastContact: '2026-03-10' },
  { id: 13, name: 'Gerdau S.A.',          segment: 'Indústria',    status: 'inativo',   score: 65, lastContact: '2026-03-01' },
  { id: 14, name: 'Vale S.A.',            segment: 'Mineração',    status: 'ativo',     score: 79, lastContact: '2026-03-05' },
  { id: 15, name: 'Petrobras',            segment: 'Energia',      status: 'ativo',     score: 95, lastContact: '2026-04-11' },
  { id: 16, name: 'Embraer',              segment: 'Aeroespacial', status: 'potencial', score: 84, lastContact: '2026-04-02' },
];

var currentPage = 1;
var rowsPerPage  = 8;
var filteredCache = [];

/* ===================== RENDER TABLE ===================== */
function renderTable(clients) {
  filteredCache = clients;
  var tbody = document.getElementById('clientTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';
  var start = (currentPage - 1) * rowsPerPage;
  var page  = clients.slice(start, start + rowsPerPage);

  if (page.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--text-muted);">Nenhum cliente encontrado.</td></tr>';
    return;
  }

  page.forEach(function (client) {
    var row = document.createElement('tr');
    var cap = client.status.charAt(0).toUpperCase() + client.status.slice(1);
    row.innerHTML =
      '<td>' + client.name + '</td>' +
      '<td>' + client.segment + '</td>' +
      '<td><span class="status-badge status-' + client.status + '">' + cap + '</span></td>' +
      '<td>' + client.score + '</td>' +
      '<td>' + client.lastContact + '</td>' +
      '<td>' +
        '<button class="icon-btn small-btn" title="Ver"><i class="fa-solid fa-eye"></i></button>' +
        '<button class="icon-btn small-btn" title="Editar"><i class="fa-solid fa-pen"></i></button>' +
        '<button class="icon-btn small-btn" title="Excluir" onclick="deleteClient(' + client.id + ')"><i class="fa-solid fa-trash"></i></button>' +
      '</td>';
    tbody.appendChild(row);
  });
}

/* ===================== PAGINATION ===================== */
function renderPagination(clients) {
  var container = document.getElementById('paginationControls');
  if (!container) return;
  container.innerHTML = '';

  var pageCount = Math.ceil(clients.length / rowsPerPage);
  if (pageCount <= 1) return;

  function makeBtn(content, page, disabled, active) {
    var btn = document.createElement('button');
    btn.className = 'pagination-btn' + (active ? ' active' : '');
    btn.innerHTML = content;
    btn.disabled = disabled;
    btn.addEventListener('click', function () {
      currentPage = page;
      applyFilters();
    });
    return btn;
  }

  container.appendChild(makeBtn('<i class="fa-solid fa-chevron-left"></i>', currentPage - 1, currentPage === 1, false));
  for (var i = 1; i <= pageCount; i++) {
    container.appendChild(makeBtn(i, i, false, i === currentPage));
  }
  container.appendChild(makeBtn('<i class="fa-solid fa-chevron-right"></i>', currentPage + 1, currentPage === pageCount, false));
}

/* ===================== FILTERS ===================== */
function applyFilters() {
  var search  = (document.getElementById('searchClientInput')  || {}).value || '';
  var segment = (document.getElementById('segmentFilter')      || {}).value || 'all';
  var status  = (document.getElementById('statusFilter')       || {}).value || 'all';

  var result = CLIENTS_DATA.filter(function (c) {
    return c.name.toLowerCase().includes(search.toLowerCase()) &&
           (segment === 'all' || c.segment === segment) &&
           (status  === 'all' || c.status  === status);
  });

  currentPage = 1;
  renderTable(result);
  renderPagination(result);
}

/* ===================== DELETE ===================== */
window.deleteClient = function (id) {
  if (!confirm('Deseja remover este cliente?')) return;
  CLIENTS_DATA = CLIENTS_DATA.filter(function (c) { return c.id !== id; });
  applyFilters();
};

/* ===================== MODAL ===================== */
document.addEventListener('DOMContentLoaded', function () {

  // Filtros
  var searchInput  = document.getElementById('searchClientInput');
  var segFilter    = document.getElementById('segmentFilter');
  var statFilter   = document.getElementById('statusFilter');
  if (searchInput) searchInput.addEventListener('input',  applyFilters);
  if (segFilter)   segFilter.addEventListener('change',   applyFilters);
  if (statFilter)  statFilter.addEventListener('change',  applyFilters);

  // Modal
  var addBtn    = document.getElementById('addClientBtn');
  var modal     = document.getElementById('addClientModal');
  var closeBtn  = document.getElementById('closeModalBtn');
  var cancelBtn = document.getElementById('cancelAddClientBtn');
  var saveBtn   = document.getElementById('saveClientBtn');

  function openModal() {
    if (!modal) return;
    modal.classList.add('show');
    var inputs = ['clientName','clientScore'];
    inputs.forEach(function (id) { var el = document.getElementById(id); if (el) el.value = id === 'clientScore' ? '75' : ''; });
    ['clientSegment','clientStatus'].forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ''; });
    var lc = document.getElementById('clientLastContact');
    if (lc) lc.value = '';
  }
  function closeModal() { if (modal) modal.classList.remove('show'); }

  if (addBtn)    addBtn.addEventListener('click',    openModal);
  if (closeBtn)  closeBtn.addEventListener('click',  closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
  if (modal)     modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

  if (saveBtn) {
    saveBtn.addEventListener('click', function () {
      var name    = (document.getElementById('clientName')        || {}).value || '';
      var segment = (document.getElementById('clientSegment')     || {}).value || '';
      var status  = (document.getElementById('clientStatus')      || {}).value || '';
      var score   = parseInt((document.getElementById('clientScore')       || {}).value) || 0;
      var lastC   = (document.getElementById('clientLastContact') || {}).value || '';

      if (!name || !segment || !status || !lastC) {
        alert('Preencha todos os campos obrigatórios.');
        return;
      }

      var newId = CLIENTS_DATA.reduce(function (max, c) { return c.id > max ? c.id : max; }, 0) + 1;
      CLIENTS_DATA.push({ id: newId, name: name, segment: segment, status: status, score: score, lastContact: lastC });
      closeModal();
      applyFilters();
    });
  }

  // Init
  applyFilters();
});
