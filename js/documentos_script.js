// ===================== DADOS =====================
var DOCUMENTS_DATA = [
  { id:  1, name: 'Contrato Ambev 2026',           client: 'Ambev S.A.',          type: 'Contrato',      uploadDate: '2026-01-15', size: '1.2 MB' },
  { id:  2, name: 'Proposta Nestlé Q1',             client: 'Nestlé Brasil',       type: 'Proposta',      uploadDate: '2026-02-01', size: '0.8 MB' },
  { id:  3, name: 'Relatório Unilever Vendas',      client: 'Unilever',            type: 'Relatório',     uploadDate: '2026-03-10', size: '2.5 MB' },
  { id:  4, name: 'Apresentação BRF Estratégia',   client: 'BRF S.A.',            type: 'Apresentação',  uploadDate: '2026-04-05', size: '3.1 MB' },
  { id:  5, name: 'Termos de Serviço Nike',         client: 'Nike Inc.',           type: 'Contrato',      uploadDate: '2026-05-20', size: '0.5 MB' },
  { id:  6, name: 'Manual Honda Manutenção',        client: 'Honda Motor Co.',     type: 'Outros',        uploadDate: '2026-06-01', size: '4.0 MB' },
  { id:  7, name: 'Contrato Coca-Cola Marketing',   client: 'Coca-Cola Co.',       type: 'Contrato',      uploadDate: '2026-07-12', size: '1.9 MB' },
  { id:  8, name: 'Proposta Samsung Inovação',      client: 'Samsung Electronics', type: 'Proposta',      uploadDate: '2026-07-18', size: '1.1 MB' },
  { id:  9, name: 'Relatório Ambev Q2',             client: 'Ambev S.A.',          type: 'Relatório',     uploadDate: '2026-07-25', size: '2.0 MB' },
  { id: 10, name: 'Apresentação Nestlé Produtos',   client: 'Nestlé Brasil',       type: 'Apresentação',  uploadDate: '2026-08-01', size: '2.8 MB' },
  { id: 11, name: 'Relatório BRF Q1',               client: 'BRF S.A.',            type: 'Relatório',     uploadDate: '2026-02-28', size: '1.7 MB' },
  { id: 12, name: 'Proposta Unilever Expansão',     client: 'Unilever',            type: 'Proposta',      uploadDate: '2026-05-10', size: '0.9 MB' },
];

var currentDocPage = 1;
var docsPerPage    = 8;

// ===================== ÍCONE POR TIPO =====================
function getFileIcon(type) {
  var icons = {
    'Contrato':     'fa-solid fa-file-contract',
    'Proposta':     'fa-solid fa-file-signature',
    'Relatório':    'fa-solid fa-file-lines',
    'Apresentação': 'fa-solid fa-file-powerpoint',
    'Outros':       'fa-solid fa-file',
  };
  return icons[type] || 'fa-solid fa-file';
}

// ===================== POPULA DROPDOWNS DE CLIENTE =====================
function populateDocClientDropdowns() {
  // Usa CLIENTS_DATA se disponível, senão extrai dos próprios documentos
  var names = [];
  if (typeof CLIENTS_DATA !== 'undefined' && CLIENTS_DATA.length) {
    names = CLIENTS_DATA.map(function(c) { return c.name; });
  } else {
    // fallback: extrai nomes únicos dos documentos
    DOCUMENTS_DATA.forEach(function(d) {
      if (names.indexOf(d.client) === -1) names.push(d.client);
    });
    names.sort();
  }

  [
    { id: 'documentClient',       placeholder: 'Selecione o Cliente' },
    { id: 'filterDocumentClient', placeholder: null /* 'Todos os Clientes' já está no HTML */ },
  ].forEach(function(cfg) {
    var el = document.getElementById(cfg.id);
    if (!el) return;
    // Preserva primeira opção (placeholder já no HTML)
    var first = el.options[0] ? el.options[0].outerHTML : '';
    el.innerHTML = first;
    names.forEach(function(n) {
      var o = document.createElement('option');
      o.value = n; o.textContent = n;
      el.appendChild(o);
    });
  });
}

// ===================== RENDER TABELA =====================
function renderDocumentTable(docs) {
  var tbody = document.getElementById('documentTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';
  var start = (currentDocPage - 1) * docsPerPage;
  var page  = docs.slice(start, start + docsPerPage);

  if (page.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--text-muted);">Nenhum documento encontrado.</td></tr>';
    return;
  }

  page.forEach(function(doc) {
    var icon = getFileIcon(doc.type);
    var row  = document.createElement('tr');
    row.innerHTML =
      '<td><i class="' + icon + ' document-icon"></i>' + doc.name + '</td>' +
      '<td>' + doc.client + '</td>' +
      '<td>' + doc.type + '</td>' +
      '<td>' + doc.uploadDate + '</td>' +
      '<td>' + doc.size + '</td>' +
      '<td>' +
        '<button class="icon-btn small-btn" onclick="viewDocument(' + doc.id + ')" title="Visualizar"><i class="fa-solid fa-eye"></i></button>' +
        '<button class="icon-btn small-btn" onclick="downloadDocument(' + doc.id + ')" title="Download"><i class="fa-solid fa-download"></i></button>' +
        '<button class="icon-btn small-btn" onclick="deleteDocument(' + doc.id + ')" title="Excluir"><i class="fa-solid fa-trash"></i></button>' +
      '</td>';
    tbody.appendChild(row);
  });
}

// ===================== PAGINAÇÃO =====================
function renderDocumentPagination(docs) {
  var container = document.getElementById('paginationControls');
  if (!container) return;
  container.innerHTML = '';
  var pageCount = Math.ceil(docs.length / docsPerPage);
  if (pageCount <= 1) return;

  function makeBtn(html, pg, disabled, active) {
    var btn = document.createElement('button');
    btn.className = 'pagination-btn' + (active ? ' active' : '');
    btn.innerHTML = html; btn.disabled = disabled;
    btn.addEventListener('click', function() { currentDocPage = pg; applyDocumentFilters(); });
    return btn;
  }
  container.appendChild(makeBtn('<i class="fa-solid fa-chevron-left"></i>', currentDocPage - 1, currentDocPage === 1, false));
  for (var i = 1; i <= pageCount; i++) {
    container.appendChild(makeBtn(i, i, false, i === currentDocPage));
  }
  container.appendChild(makeBtn('<i class="fa-solid fa-chevron-right"></i>', currentDocPage + 1, currentDocPage === pageCount, false));
}

// ===================== FILTROS =====================
function applyDocumentFilters() {
  var search = (document.getElementById('searchDocumentInput')  || {}).value || '';
  var client = (document.getElementById('filterDocumentClient') || {}).value || 'all';
  var type   = (document.getElementById('filterDocumentType')   || {}).value || 'all';
  var date   = (document.getElementById('filterDocumentDate')   || {}).value || '';

  var result = DOCUMENTS_DATA.filter(function(d) {
    return d.name.toLowerCase().includes(search.toLowerCase()) &&
           (client === 'all' || d.client === client) &&
           (type   === 'all' || d.type   === type) &&
           (date   === ''    || d.uploadDate === date);
  });

  currentDocPage = 1;
  renderDocumentTable(result);
  renderDocumentPagination(result);
}

// ===================== AÇÕES DOS BOTÕES =====================
window.viewDocument = function(id) {
  var d = DOCUMENTS_DATA.find(function(x) { return x.id === id; });
  if (d) alert('Visualizar: ' + d.name + '\nCliente: ' + d.client + '\nTipo: ' + d.type);
};

window.downloadDocument = function(id) {
  var d = DOCUMENTS_DATA.find(function(x) { return x.id === id; });
  if (d) alert('Download simulado: ' + d.name);
};

window.deleteDocument = function(id) {
  if (!confirm('Excluir este documento?')) return;
  DOCUMENTS_DATA = DOCUMENTS_DATA.filter(function(d) { return d.id !== id; });
  applyDocumentFilters();
};

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', function() {

  // Popula dropdowns DEPOIS que o DOM está pronto
  populateDocClientDropdowns();

  // Filtros
  ['searchDocumentInput','filterDocumentClient','filterDocumentType','filterDocumentDate'].forEach(function(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', applyDocumentFilters);
  });

  // Modal de upload
  var modal     = document.getElementById('uploadDocumentModal');
  var uploadBtn = document.getElementById('uploadDocumentBtn');
  var closeBtn  = document.getElementById('closeUploadDocumentModalBtn');
  var cancelBtn = document.getElementById('cancelUploadDocumentBtn');
  var saveBtn   = document.getElementById('saveUploadDocumentBtn');

  function openModal() {
    if (!modal) return;
    ['documentName'].forEach(function(id) { var el = document.getElementById(id); if (el) el.value = ''; });
    ['documentClient','documentType'].forEach(function(id) { var el = document.getElementById(id); if (el) el.value = ''; });
    var fi = document.getElementById('documentFile'); if (fi) fi.value = '';
    modal.classList.add('show');
  }
  function closeModal() { if (modal) modal.classList.remove('show'); }

  if (uploadBtn) uploadBtn.addEventListener('click', openModal);
  if (closeBtn)  closeBtn.addEventListener('click',  closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
  if (modal)     modal.addEventListener('click', function(e) { if (e.target === modal) closeModal(); });

  if (saveBtn) {
    saveBtn.addEventListener('click', function() {
      var name   = (document.getElementById('documentName')   || {}).value || '';
      var client = (document.getElementById('documentClient') || {}).value || '';
      var type   = (document.getElementById('documentType')   || {}).value || '';
      var file   = document.getElementById('documentFile');
      var hasFile = file && file.files && file.files.length > 0;

      if (!name || !client || !type || !hasFile) {
        alert('Preencha todos os campos e selecione um arquivo.');
        return;
      }

      var f = file.files[0];
      var newDoc = {
        id:         DOCUMENTS_DATA.reduce(function(m, d) { return d.id > m ? d.id : m; }, 0) + 1,
        name:       name,
        client:     client,
        type:       type,
        uploadDate: new Date().toISOString().slice(0, 10),
        size:       (f.size / 1024 / 1024).toFixed(2) + ' MB',
      };

      DOCUMENTS_DATA.push(newDoc);
      closeModal();
      applyDocumentFilters();
    });
  }

  // Renderiza tabela inicial
  applyDocumentFilters();
});
