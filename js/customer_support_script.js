var TICKETS_DATA = [
  { id:1001, title:'Erro no boleto gerado',           client:'Ambev S.A.',          priority:'alta',  status:'aberto',       responsible:'Felipe Silva',   created:'2026-04-14' },
  { id:1002, title:'Solicitação de segunda via NF',   client:'Nestlé Brasil',       priority:'media', status:'em-andamento',  responsible:'Maria Oliveira',  created:'2026-04-13' },
  { id:1003, title:'Divergência no pedido #4521',     client:'Unilever',            priority:'alta',  status:'aberto',       responsible:'João Santos',     created:'2026-04-13' },
  { id:1004, title:'Atraso na entrega lote X-07',     client:'BRF S.A.',            priority:'alta',  status:'resolvido',    responsible:'Felipe Silva',   created:'2026-04-10' },
  { id:1005, title:'Qualidade do material L-22',      client:'Nike Inc.',           priority:'media', status:'em-andamento',  responsible:'Maria Oliveira',  created:'2026-04-09' },
  { id:1006, title:'Atualização cadastral',           client:'Honda Motor Co.',     priority:'baixa', status:'resolvido',    responsible:'João Santos',     created:'2026-04-08' },
  { id:1007, title:'Proposta de revisão contratual',  client:'Coca-Cola Co.',       priority:'media', status:'aberto',       responsible:'Felipe Silva',   created:'2026-04-07' },
  { id:1008, title:'Dúvida sobre especificações',     client:'Samsung Electronics', priority:'baixa', status:'resolvido',    responsible:'Maria Oliveira',  created:'2026-04-05' },
];

var FAQ_DATA = [
  { q:'Como abrir um novo chamado?',              a:'Clique no botão "Novo Chamado" no canto superior direito, preencha as informações do problema e clique em "Abrir Chamado". Você receberá um número de protocolo por e-mail.' },
  { q:'Qual o prazo de resposta (SLA)?',          a:'Para chamados de prioridade Alta: até 2 horas. Prioridade Média: até 4 horas. Prioridade Baixa: até 1 dia útil. O horário de atendimento é das 08h às 18h, segunda a sexta.' },
  { q:'Como acompanhar um chamado aberto?',       a:'Na aba "Chamados", localize o seu ticket pelo número ou use o filtro de status. Você também receberá atualizações por e-mail a cada mudança de status.' },
  { q:'É possível alterar a prioridade de um chamado?', a:'Sim. Clique no ícone de edição (lápis) na coluna de ações e altere o campo "Prioridade". Mudanças de prioridade ficam registradas no histórico do chamado.' },
  { q:'O que acontece quando um chamado é resolvido?', a:'Você receberá um e-mail de confirmação e será solicitado a avaliar o atendimento. O chamado permanece visível por 90 dias para consulta.' },
];

var CHAT_CONVERSATIONS = [
  { id:1, name:'Ambev S.A.',          init:'A', color:'#C8102E', time:'Agora',   preview:'Olá, precisamos verificar...', msgs:[
    { from:'recv', text:'Olá! Precisamos verificar a entrega do pedido #4521.', time:'09:12' },
    { from:'sent', text:'Bom dia! Vou verificar agora mesmo. Pode me passar o número da NF?', time:'09:13' },
    { from:'recv', text:'Claro, NF 00045213.', time:'09:14' },
    { from:'sent', text:'Perfeito, localizei o pedido. O prazo de entrega é amanhã pela manhã.', time:'09:15' },
  ]},
  { id:2, name:'Nestlé Brasil',        init:'N', color:'#818cf8', time:'10:30',  preview:'Segunda via NF solicitada', msgs:[
    { from:'recv', text:'Bom dia! Solicitamos a segunda via da NF 00012344.', time:'10:28' },
    { from:'sent', text:'Olá! Estamos processando, você receberá por e-mail em até 2 horas.', time:'10:30' },
  ]},
  { id:3, name:'Unilever',             init:'U', color:'#22c55e', time:'Ontem',  preview:'Problema com qualidade resolvido', msgs:[
    { from:'recv', text:'O problema com o lote L-22 foi resolvido? ', time:'Ontem 15:00' },
    { from:'sent', text:'Sim! O laudo foi emitido e a substituição está agendada para sexta-feira.', time:'Ontem 15:05' },
    { from:'recv', text:'Ótimo, obrigado!', time:'Ontem 15:06' },
  ]},
];

var ticketPage = 1;
var rowsPerPage = 6;
var activeConvId = 1;

// ===================== TICKETS =====================
function renderTickets(data) {
  var tbody = document.getElementById('ticketTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  var start = (ticketPage-1)*rowsPerPage;
  var page  = data.slice(start, start+rowsPerPage);
  if (page.length === 0) { tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:32px;color:var(--text-muted)">Nenhum chamado encontrado.</td></tr>'; return; }
  page.forEach(function(t) {
    var statusMap = {'aberto':'Aberto','em-andamento':'Em Andamento','resolvido':'Resolvido'};
    var prioLabel = {'alta':'Alta','media':'Média','baixa':'Baixa'};
    var row = document.createElement('tr');
    row.innerHTML =
      '<td style="color:var(--text-muted);font-size:12px">#' + t.id + '</td>' +
      '<td>' + t.title + '</td>' +
      '<td>' + t.client + '</td>' +
      '<td><span class="priority-badge priority-' + t.priority + '">' + prioLabel[t.priority] + '</span></td>' +
      '<td><span class="status-badge status-' + t.status.replace('-','-') + '">' + statusMap[t.status] + '</span></td>' +
      '<td>' + t.responsible + '</td>' +
      '<td>' + t.created + '</td>' +
      '<td><button class="icon-btn small-btn" title="Ver"><i class="fa-solid fa-eye"></i></button>' +
           '<button class="icon-btn small-btn" title="Editar"><i class="fa-solid fa-pen"></i></button></td>';
    tbody.appendChild(row);
  });
}

function applyTicketFilters() {
  var search = (document.getElementById('ticketSearch') || {}).value || '';
  var client = (document.getElementById('ticketClientFilter') || {}).value || 'all';
  var status = (document.getElementById('ticketStatusFilter') || {}).value || 'all';
  var result = TICKETS_DATA.filter(function(t) {
    return t.title.toLowerCase().includes(search.toLowerCase()) &&
           (client === 'all' || t.client === client) &&
           (status === 'all' || t.status === status);
  });
  ticketPage = 1;
  renderTickets(result);
  renderTicketPagination(result);
}

function renderTicketPagination(data) {
  var container = document.getElementById('ticketPagination');
  if (!container) return;
  container.innerHTML = '';
  var pageCount = Math.ceil(data.length / rowsPerPage);
  if (pageCount <= 1) return;
  function makeBtn(html, pg, disabled, active) {
    var btn = document.createElement('button');
    btn.className = 'pagination-btn' + (active?' active':'');
    btn.innerHTML = html; btn.disabled = disabled;
    btn.addEventListener('click', function(){ ticketPage = pg; applyTicketFilters(); });
    return btn;
  }
  container.appendChild(makeBtn('<i class="fa-solid fa-chevron-left"></i>', ticketPage-1, ticketPage===1, false));
  for (var i=1;i<=pageCount;i++) container.appendChild(makeBtn(i,i,false,i===ticketPage));
  container.appendChild(makeBtn('<i class="fa-solid fa-chevron-right"></i>', ticketPage+1, ticketPage===pageCount, false));
}

// ===================== CHAT =====================
function renderChatList() {
  var el = document.getElementById('chatList');
  if (!el) return;
  el.innerHTML = '';
  CHAT_CONVERSATIONS.forEach(function(c) {
    var item = document.createElement('div');
    item.className = 'chat-item' + (c.id === activeConvId ? ' active' : '');
    item.innerHTML =
      '<div class="chat-item-avatar" style="background:' + c.color + '">' + c.init + '</div>' +
      '<div style="min-width:0;flex:1"><div class="chat-item-name">' + c.name + '</div><div class="chat-item-preview">' + c.preview + '</div></div>' +
      '<div class="chat-item-time">' + c.time + '</div>';
    item.addEventListener('click', function() { activeConvId = c.id; renderChatList(); renderChatMessages(); });
    el.appendChild(item);
  });
}

function renderChatMessages() {
  var el   = document.getElementById('chatMessages');
  var header = document.getElementById('chatHeader');
  if (!el) return;
  var conv = CHAT_CONVERSATIONS.find(function(c){ return c.id === activeConvId; });
  if (!conv) return;
  if (header) header.innerHTML =
    '<div class="chat-header-avatar" style="background:' + conv.color + '">' + conv.init + '</div>' +
    '<div><div class="chat-header-name">' + conv.name + '</div><div class="chat-header-status"><span class="chat-online-dot"></span> Online</div></div>';
  el.innerHTML = '';
  conv.msgs.forEach(function(m) {
    var div = document.createElement('div');
    div.className = 'chat-msg ' + m.from;
    div.innerHTML = '<div class="chat-bubble">' + m.text + '</div><div class="chat-time">' + m.time + '</div>';
    el.appendChild(div);
  });
  el.scrollTop = el.scrollHeight;
}

function sendMessage(text) {
  if (!text.trim()) return;
  var conv = CHAT_CONVERSATIONS.find(function(c){ return c.id === activeConvId; });
  if (!conv) return;
  var now = new Date();
  var time = now.getHours() + ':' + String(now.getMinutes()).padStart(2,'0');
  conv.msgs.push({ from:'sent', text: text, time: time });
  conv.preview = text;
  renderChatMessages();
  renderChatList();
}

// ===================== FAQ =====================
function renderFAQ() {
  var el = document.getElementById('faqList');
  if (!el) return;
  el.innerHTML = '';
  FAQ_DATA.forEach(function(f, i) {
    var item = document.createElement('div');
    item.className = 'faq-item';
    item.innerHTML =
      '<div class="faq-question"><span>' + f.q + '</span><i class="fa-solid fa-chevron-down"></i></div>' +
      '<div class="faq-answer">' + f.a + '</div>';
    item.querySelector('.faq-question').addEventListener('click', function() {
      item.classList.toggle('open');
    });
    el.appendChild(item);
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
      if (panel) panel.classList.add('active');
    });
  });

  // Filtros tickets
  ['ticketSearch','ticketClientFilter','ticketStatusFilter'].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener(el.tagName==='SELECT'?'change':'input', applyTicketFilters);
  });

  // Enviar mensagem
  var sendBtn = document.getElementById('sendMsgBtn');
  var chatInput = document.getElementById('chatInput');
  if (sendBtn && chatInput) {
    sendBtn.addEventListener('click', function() { sendMessage(chatInput.value); chatInput.value = ''; });
    chatInput.addEventListener('keydown', function(e) { if (e.key==='Enter') { sendMessage(this.value); this.value=''; }});
  }

  // Modal ticket
  var modal    = document.getElementById('ticketModal');
  var newBtn   = document.getElementById('newTicketBtn');
  var closeBtn = document.getElementById('closeTicketModal');
  var cancelBtn= document.getElementById('cancelTicketModal');
  var saveBtn  = document.getElementById('saveTicketBtn');

  function openModal() { if (modal) modal.classList.add('show'); }
  function closeModal() { if (modal) modal.classList.remove('show'); }
  if (newBtn)    newBtn.addEventListener('click', openModal);
  if (closeBtn)  closeBtn.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
  if (modal)     modal.addEventListener('click', function(e){ if(e.target===modal) closeModal(); });
  if (saveBtn) {
    saveBtn.addEventListener('click', function() {
      var title  = (document.getElementById('ticketTitle') || {}).value || '';
      var client = (document.getElementById('ticketClient') || {}).value || '';
      if (!title || !client) { alert('Preencha título e cliente.'); return; }
      var maxId  = TICKETS_DATA.reduce(function(m,t){ return t.id>m?t.id:m; },0);
      TICKETS_DATA.unshift({
        id: maxId+1, title: title, client: client,
        priority: document.getElementById('ticketPriority').value,
        status: 'aberto',
        responsible: document.getElementById('ticketResponsible').value,
        created: new Date().toISOString().slice(0,10)
      });
      closeModal();
      applyTicketFilters();
    });
  }

  // Init
  applyTicketFilters();
  renderChatList();
  renderChatMessages();
  renderFAQ();
});
