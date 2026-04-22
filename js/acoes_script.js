// ===================== DADOS =====================
var ACTIONS_DATA = [
  { id: 1,  title: 'Revisar Contratos Vencidos',       description: 'Verificar todos os contratos com data de vencimento nos próximos 30 dias.',   client: 'Ambev S.A.',          priority: 'alta',  status: 'pendente',  dueDate: '2026-07-25', responsible: 'Felipe Silva' },
  { id: 2,  title: 'Planejar Reunião Estratégica',      description: 'Agendar e preparar pauta para reunião estratégica com a diretoria da Nestlé.', client: 'Nestlé Brasil',       priority: 'alta',  status: 'pendente',  dueDate: '2026-07-30', responsible: 'Maria Oliveira' },
  { id: 3,  title: 'Follow-up Pós-Venda',               description: 'Entrar em contato com a Unilever para feedback sobre a última entrega.',        client: 'Unilever',            priority: 'media', status: 'pendente',  dueDate: '2026-07-20', responsible: 'João Santos' },
  { id: 4,  title: 'Análise de Mercado Q3',             description: 'Compilar dados de mercado para o terceiro trimestre para BRF.',                 client: 'BRF S.A.',            priority: 'baixa', status: 'concluida', dueDate: '2026-07-15', responsible: 'Felipe Silva' },
  { id: 5,  title: 'Apresentar Nova Solução',           description: 'Preparar apresentação de nova solução de embalagens para Nike.',                client: 'Nike Inc.',           priority: 'media', status: 'pendente',  dueDate: '2026-08-05', responsible: 'Maria Oliveira' },
  { id: 6,  title: 'Atualizar Dados de Contato',        description: 'Verificar e atualizar dados de contato de todos os clientes no CRM.',           client: 'Ambev S.A.',          priority: 'baixa', status: 'pendente',  dueDate: '2026-07-22', responsible: 'João Santos' },
  { id: 7,  title: 'Negociar Renovação de Contrato',    description: 'Iniciar negociações para renovação do contrato com Honda.',                     client: 'Honda Motor Co.',     priority: 'alta',  status: 'pendente',  dueDate: '2026-08-10', responsible: 'Felipe Silva' },
  { id: 8,  title: 'Treinamento de Produto',            description: 'Organizar treinamento sobre novos produtos para a equipe da Coca-Cola.',         client: 'Coca-Cola Co.',       priority: 'media', status: 'concluida', dueDate: '2026-07-01', responsible: 'Maria Oliveira' },
  { id: 9,  title: 'Auditoria de Qualidade',            description: 'Realizar auditoria de qualidade nos processos da Samsung.',                     client: 'Samsung Electronics', priority: 'alta',  status: 'pendente',  dueDate: '2026-08-01', responsible: 'João Santos' },
  { id: 10, title: 'Relatório Mensal de Vendas',        description: 'Preparar relatório de vendas do mês de julho para todos os clientes.',          client: 'Nestlé Brasil',       priority: 'media', status: 'pendente',  dueDate: '2026-08-03', responsible: 'Felipe Silva' },
];

var currentPage  = 1;
var rowsPerPage  = 8;
var editingActionId = null;

// Obtém lista de clientes do CLIENTS_DATA (clientes_script.js)
function getClientNames() {
  if (typeof CLIENTS_DATA !== 'undefined') {
    return CLIENTS_DATA.map(function(c) { return c.name; });
  }
  return [];
}

function populateClientDropdowns() {
  var names = getClientNames();
  // Dropdown do modal
  var modalSelect = document.getElementById('actionClient');
  if (modalSelect) {
    modalSelect.innerHTML = '<option value="">Selecione o Cliente</option>';
    names.forEach(function(n) {
      var o = document.createElement('option');
      o.value = n; o.textContent = n;
      modalSelect.appendChild(o);
    });
  }
  // Dropdown do filtro — ID correto conforme acoes.html
  var filterSelect = document.getElementById('filterActionClient');
  if (filterSelect) {
    filterSelect.innerHTML = '<option value="all">Todos os Clientes</option>';
    names.forEach(function(n) {
      var o = document.createElement('option');
      o.value = n; o.textContent = n;
      filterSelect.appendChild(o);
    });
  }
}

function renderTable(actions) {
  var tbody = document.getElementById('actionTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';
  var start = (currentPage - 1) * rowsPerPage;
  var page  = actions.slice(start, start + rowsPerPage);

  if (page.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:40px;color:var(--text-muted);">Nenhuma ação encontrada.</td></tr>';
    return;
  }

  page.forEach(function(action) {
    var row = document.createElement('tr');
    var prioLabel = { alta: 'Alta', media: 'Média', baixa: 'Baixa' }[action.priority] || action.priority;
    var statLabel = action.status === 'concluida' ? 'Concluída' : 'Pendente';
    var completeBtn = action.status === 'pendente'
      ? '<button class="icon-btn small-btn complete-action-btn" data-id="' + action.id + '" title="Concluir"><i class="fa-solid fa-check"></i></button>'
      : '';

    row.innerHTML =
      '<td>' + action.title + '</td>' +
      '<td>' + action.client + '</td>' +
      '<td><span class="priority-badge priority-' + action.priority + '">' + prioLabel + '</span></td>' +
      '<td><span class="status-badge status-' + action.status + '">' + statLabel + '</span></td>' +
      '<td>' + action.dueDate + '</td>' +
      '<td>' + action.responsible + '</td>' +
      '<td>' +
        '<button class="icon-btn small-btn edit-action-btn" data-id="' + action.id + '" title="Editar"><i class="fa-solid fa-pen"></i></button>' +
        completeBtn +
        '<button class="icon-btn small-btn delete-action-btn" data-id="' + action.id + '" title="Excluir"><i class="fa-solid fa-trash"></i></button>' +
      '</td>';
    tbody.appendChild(row);
  });

  // Event listeners dos botões inline
  tbody.querySelectorAll('.edit-action-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { openEditModal(parseInt(this.dataset.id)); });
  });
  tbody.querySelectorAll('.complete-action-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { completeAction(parseInt(this.dataset.id)); });
  });
  tbody.querySelectorAll('.delete-action-btn').forEach(function(btn) {
    btn.addEventListener('click', function() { deleteAction(parseInt(this.dataset.id)); });
  });
}

function renderPagination(actions) {
  var container = document.getElementById('paginationControls');
  if (!container) return;
  container.innerHTML = '';
  var pageCount = Math.ceil(actions.length / rowsPerPage);
  if (pageCount <= 1) return;

  function makeBtn(html, pg, disabled, active) {
    var btn = document.createElement('button');
    btn.className = 'pagination-btn' + (active ? ' active' : '');
    btn.innerHTML = html; btn.disabled = disabled;
    btn.addEventListener('click', function() { currentPage = pg; applyFilters(); });
    return btn;
  }
  container.appendChild(makeBtn('<i class="fa-solid fa-chevron-left"></i>', currentPage - 1, currentPage === 1, false));
  for (var i = 1; i <= pageCount; i++) {
    container.appendChild(makeBtn(i, i, false, i === currentPage));
  }
  container.appendChild(makeBtn('<i class="fa-solid fa-chevron-right"></i>', currentPage + 1, currentPage === pageCount, false));
}

function applyFilters() {
  // IDs corretos conforme acoes.html
  var search   = (document.getElementById('searchActionInput')    || {}).value || '';
  var client   = (document.getElementById('filterActionClient')   || {}).value || 'all';
  var priority = (document.getElementById('filterActionPriority') || {}).value || 'all';
  var status   = (document.getElementById('filterActionStatus')   || {}).value || 'all';

  var result = ACTIONS_DATA.filter(function(a) {
    return a.title.toLowerCase().includes(search.toLowerCase()) &&
           (client   === 'all' || a.client   === client) &&
           (priority === 'all' || a.priority === priority) &&
           (status   === 'all' || a.status   === status);
  });

  currentPage = 1;
  renderTable(result);
  renderPagination(result);
}

function openEditModal(id) {
  var a = ACTIONS_DATA.find(function(x) { return x.id === id; });
  if (!a) return;
  editingActionId = id;
  document.getElementById('actionModalTitle').textContent = 'Editar Ação';
  document.getElementById('actionTitle').value       = a.title;
  document.getElementById('actionDescription').value = a.description;
  document.getElementById('actionClient').value      = a.client;
  document.getElementById('actionPriority').value    = a.priority;
  document.getElementById('actionDueDate').value     = a.dueDate;
  document.getElementById('actionResponsible').value = a.responsible;
  document.getElementById('actionStatus').value      = a.status;
  document.getElementById('actionModal').classList.add('show');
}

function deleteAction(id) {
  if (!confirm('Excluir esta ação?')) return;
  ACTIONS_DATA = ACTIONS_DATA.filter(function(a) { return a.id !== id; });
  applyFilters();
}

function completeAction(id) {
  if (!confirm('Marcar como concluída?')) return;
  var a = ACTIONS_DATA.find(function(x) { return x.id === id; });
  if (a) { a.status = 'concluida'; applyFilters(); }
}

document.addEventListener('DOMContentLoaded', function() {
  // Popula dropdowns depois que o DOM está pronto
  populateClientDropdowns();

  // Filtros
  ['searchActionInput','filterActionClient','filterActionPriority','filterActionStatus'].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', applyFilters);
  });

  // Modal
  var modal    = document.getElementById('actionModal');
  var addBtn   = document.getElementById('addActionBtn');
  var closeBtn = document.getElementById('closeActionModalBtn');
  var cancelBtn= document.getElementById('cancelActionBtn');
  var saveBtn  = document.getElementById('saveActionBtn');

  function openAddModal() {
    editingActionId = null;
    document.getElementById('actionModalTitle').textContent = 'Adicionar Nova Ação';
    ['actionTitle','actionDescription','actionDueDate'].forEach(function(id) {
      var el = document.getElementById(id); if (el) el.value = '';
    });
    ['actionClient','actionPriority','actionResponsible'].forEach(function(id) {
      var el = document.getElementById(id); if (el) el.value = '';
    });
    document.getElementById('actionStatus').value = 'pendente';
    modal.classList.add('show');
  }
  function closeModal() { modal.classList.remove('show'); }

  if (addBtn)    addBtn.addEventListener('click', openAddModal);
  if (closeBtn)  closeBtn.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
  if (modal)     modal.addEventListener('click', function(e) { if (e.target === modal) closeModal(); });

  if (saveBtn) {
    saveBtn.addEventListener('click', function() {
      var title  = document.getElementById('actionTitle').value.trim();
      var client = document.getElementById('actionClient').value;
      var prio   = document.getElementById('actionPriority').value;
      var due    = document.getElementById('actionDueDate').value;
      var resp   = document.getElementById('actionResponsible').value;

      if (!title || !client || !prio || !due || !resp) {
        alert('Preencha todos os campos obrigatórios.'); return;
      }

      var data = {
        title:       title,
        description: document.getElementById('actionDescription').value,
        client:      client,
        priority:    prio,
        dueDate:     due,
        responsible: resp,
        status:      document.getElementById('actionStatus').value,
      };

      if (editingActionId !== null) {
        var idx = ACTIONS_DATA.findIndex(function(a) { return a.id === editingActionId; });
        if (idx !== -1) ACTIONS_DATA[idx] = Object.assign(ACTIONS_DATA[idx], data);
      } else {
        data.id = ACTIONS_DATA.reduce(function(m, a) { return a.id > m ? a.id : m; }, 0) + 1;
        ACTIONS_DATA.push(data);
      }
      closeModal();
      applyFilters();
    });
  }

  // Init
  applyFilters();
});
