/* =====================================================================
   CSM TECHNOPACK — Script Global Unificado
   Login: felipe / itw2026  (mesmas credenciais do KAP)
   ===================================================================== */

var CSM_CONTACTS = [
  { id:1, name:'Rodrigo Menezes',  role:'Gerente de Compras',    company:'Ambev S.A.',          email:'rodrigo@ambev.com.br',    phone:'(11) 98888-1001' },
  { id:2, name:'Ana Paula Faria',  role:'Qualidade',              company:'Ambev S.A.',          email:'ana@ambev.com.br',        phone:'(11) 98888-1002' },
  { id:3, name:'Fernanda Luz',     role:'Procurement',            company:'Nestlé Brasil',       email:'fernanda@nestle.com',     phone:'(11) 97777-2001' },
  { id:4, name:'Ricardo Alves',    role:'Diretor de Compras',     company:'Unilever',            email:'ricardo@unilever.com',    phone:'(11) 96666-3001' },
  { id:5, name:'Gustavo Pereira',  role:'Gerente de Produção',    company:'BRF S.A.',            email:'gustavo@brf.com.br',      phone:'(41) 95555-4001' },
  { id:6, name:'Lucas Mendes',     role:'Gerente de Produto',     company:'Nike Inc.',           email:'lucas@nike.com',          phone:'(11) 94444-5001' },
  { id:7, name:'Roberto Costa',    role:'Gerente de Suprimentos', company:'Honda Motor Co.',     email:'roberto@honda.com',       phone:'(11) 93333-6001' },
  { id:8, name:'Mariana Silva',    role:'Gerente de Contas',      company:'Coca-Cola Co.',       email:'mariana@coca-cola.com',   phone:'(11) 92222-7001' },
  { id:9, name:'Bruno Santos',     role:'Gerente de Projetos',    company:'Samsung Electronics', email:'bruno@samsung.com',       phone:'(11) 91111-8001' },
];

var CSM_LINKS = [
  { id:1, title:'Portal de Qualidade ITW',   url:'https://www.itwtechnopack.com.br', desc:'Acesse relatórios de qualidade e certificados' },
  { id:2, title:'Catálogo de Produtos 2026', url:'https://www.itwtechnopack.com.br', desc:'Catálogo completo de soluções de embalagem' },
  { id:3, title:'Política de Entregas',      url:'https://www.itwtechnopack.com.br', desc:'SLAs, prazos e condições de entrega' },
  { id:4, title:'Canal no YouTube',          url:'https://www.youtube.com',          desc:'Vídeos de capacitação e novidades' },
  { id:5, title:'LinkedIn ITW Technopack',   url:'https://www.linkedin.com',         desc:'Publicações e novidades oficiais' },
];

var CSM_VIDEOS = [
  { id:'dQw4w9WgXcQ', title:'Guia de Embalagens Sustentáveis 2026',      duration:'12:34', views:'4.2K', date:'Há 2 dias' },
  { id:'dQw4w9WgXcQ', title:'Processo de Qualidade — Linha Premium',     duration:'08:15', views:'2.8K', date:'Há 5 dias' },
  { id:'dQw4w9WgXcQ', title:'Novidades da linha Biodegradável',           duration:'15:42', views:'6.1K', date:'Há 1 semana' },
  { id:'dQw4w9WgXcQ', title:'Treinamento: Especificações Técnicas 2026', duration:'22:08', views:'3.4K', date:'Há 2 semanas' },
  { id:'dQw4w9WgXcQ', title:'Tour pela Fábrica — Planta São Paulo',      duration:'18:55', views:'9.3K', date:'Há 3 semanas' },
  { id:'dQw4w9WgXcQ', title:'Webinar: Tendências de Embalagem Q3',       duration:'45:20', views:'1.9K', date:'Há 1 mês' },
];

var CSM_LINKEDIN_POSTS = [
  { time:'2 horas atrás',   text:'Estamos entusiasmados em anunciar nossa participação na ExpoPack 2026! Venha nos visitar no estande #123 e confira nossas últimas inovações em embalagens sustentáveis. #ITWTechnopack #ExpoPack', likes:142, comments:18 },
  { time:'1 dia atrás',     text:'Nossa equipe de P&D alcançou um marco importante no desenvolvimento de novo material 100% biodegradável. Mais um passo em direção a um futuro mais verde! #Sustentabilidade', likes:231, comments:34 },
  { time:'3 dias atrás',    text:'Conheça a história de sucesso da nossa parceria com a Ambev — nossas soluções otimizaram operações logísticas em 28%. Leia o case no site! #CaseDeSucesso #Parceria', likes:87, comments:12 },
  { time:'1 semana atrás',  text:'Participe do nosso webinar exclusivo sobre tendências do mercado de embalagens para 2026. Inscrições abertas! Vagas limitadas. #Webinar #TendênciasDeMercado', likes:198, comments:27 },
  { time:'2 semanas atrás', text:'Certificação ISO 9001:2015 renovada com nota máxima! Reconhecimento ao compromisso da equipe com excelência em qualidade. #ISO9001 #Qualidade', likes:312, comments:45 },
];

var CSM_FORMS = [
  { id:1, title:'Solicitação de Amostras',          icon:'fa-box-open',             color:'#818cf8', desc:'Solicite amostras de produtos para avaliação técnica.',       submissions:24 },
  { id:2, title:'Pedido de Proposta Comercial',     icon:'fa-file-invoice',         color:'#22c55e', desc:'Solicite uma proposta personalizada para o seu negócio.',    submissions:17 },
  { id:3, title:'Registro de Ocorrência / NCP',     icon:'fa-triangle-exclamation', color:'#ef4444', desc:'Reporte não conformidades ou problemas com produtos.',       submissions:8  },
  { id:4, title:'Avaliação de Satisfação (CSAT)',   icon:'fa-face-smile',           color:'#f59e0b', desc:'Avalie o nível de serviço e satisfação com a ITW.',          submissions:41 },
  { id:5, title:'Solicitação de 2ª Via de NF',      icon:'fa-receipt',              color:'#60a5fa', desc:'Solicite segunda via de notas fiscais de forma rápida.',     submissions:12 },
  { id:6, title:'Agendamento de Visita Técnica',    icon:'fa-calendar-check',       color:'#e879f9', desc:'Agende visita do nosso time técnico à sua planta.',          submissions:6  },
];

var editingContactId = null;
var csmContactPage   = 1;
var csmContactRows   = 6;

/* -------- utils -------- */
function csmApplyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  var icon = document.getElementById('themeIcon');
  if (icon) icon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  localStorage.setItem('itw_theme', theme);
}
function csmApplySidebar(collapsed) {
  var s = document.getElementById('sidebar');
  var b = document.getElementById('toggleSidebar');
  if (!s) return;
  collapsed ? s.classList.add('collapsed') : s.classList.remove('collapsed');
  if (b) { var ic = b.querySelector('i'); if (ic) ic.className = collapsed ? 'fa-solid fa-chevron-right' : 'fa-solid fa-chevron-left'; }
}
function csmOpenModal(id)  { var m = document.getElementById(id); if (m) m.classList.add('show'); }
function csmCloseModal(id) { var m = document.getElementById(id); if (m) m.classList.remove('show'); }

/* -------- login -------- */
function initCsmLogin() {
  var btn = document.getElementById('btnLogin');
  if (!btn) return;
  var togglePw = document.getElementById('togglePw');
  if (togglePw) {
    togglePw.addEventListener('click', function() {
      var pw = document.getElementById('password');
      var ic = document.getElementById('eyeIcon');
      pw.type = pw.type === 'password' ? 'text' : 'password';
      ic.className = pw.type === 'password' ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash';
    });
  }
  function doLogin() {
    var user = (document.getElementById('username')||{}).value||'';
    var pass = (document.getElementById('password')||{}).value||'';
    var err  = document.getElementById('errorMsg');
    var etxt = document.getElementById('errorText');
    if (err) err.classList.remove('show');
    if (!user.trim()||!pass) {
      if (etxt) etxt.textContent='Preencha usuário e senha.';
      if (err)  err.classList.add('show'); return;
    }
    btn.classList.add('loading'); btn.disabled=true;
    setTimeout(function() {
      if (user.trim()==='felipe' && pass==='itw2026') {
        window.location.href='csm_dashboard.html';
      } else {
        btn.classList.remove('loading'); btn.disabled=false;
        if (etxt) etxt.textContent='Credenciais inválidas. (demo: felipe / itw2026)';
        if (err)  err.classList.add('show');
      }
    }, 900);
  }
  btn.addEventListener('click', doLogin);
  var pwf=document.getElementById('password'); var usf=document.getElementById('username');
  if (pwf) pwf.addEventListener('keydown', function(e){ if(e.key==='Enter') doLogin(); });
  if (usf) usf.addEventListener('keydown', function(e){ if(e.key==='Enter'&&pwf) pwf.focus(); });
}

/* -------- UI global -------- */
function initCsmUI() {
  csmApplyTheme(localStorage.getItem('itw_theme')||'dark');

  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function() {
    var cur = document.documentElement.getAttribute('data-theme');
    csmApplyTheme(cur==='light'?'dark':'light');
  });

  var savedSb = localStorage.getItem('itw_sidebar_collapsed')==='true';
  csmApplySidebar(savedSb);

  var toggleBtn = document.getElementById('toggleSidebar');
  if (toggleBtn) toggleBtn.addEventListener('click', function() {
    var s = document.getElementById('sidebar'); if(!s) return;
    var now = !s.classList.contains('collapsed');
    csmApplySidebar(now);
    localStorage.setItem('itw_sidebar_collapsed', now);
  });

  var logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) logoutBtn.addEventListener('click', function() { window.location.href='csm_login.html'; });

  var mobileBtn = document.getElementById('mobileMenu');
  var overlay   = document.getElementById('overlay');
  var sidebar   = document.getElementById('sidebar');

  function checkMobile() {
    var isSmall = window.innerWidth <= 900;
    if (mobileBtn) mobileBtn.style.display = isSmall ? 'flex' : 'none';
    if (toggleBtn) toggleBtn.style.display = isSmall ? 'none' : 'flex';
    if (!isSmall && sidebar) { sidebar.classList.remove('open'); if(overlay) overlay.classList.remove('show'); csmApplySidebar(localStorage.getItem('itw_sidebar_collapsed')==='true'); }
  }
  if (mobileBtn) mobileBtn.addEventListener('click', function() { if(sidebar) sidebar.classList.add('open'); if(overlay) overlay.classList.add('show'); });
  if (overlay)   overlay.addEventListener('click', function() { if(sidebar) sidebar.classList.remove('open'); overlay.classList.remove('show'); });
  window.addEventListener('resize', checkMobile);
  checkMobile();

  /* Menu ativo */
  var page = window.location.pathname.split('/').pop();
  document.querySelectorAll('.sidebar-nav a').forEach(function(a) {
    a.classList.remove('active');
    if ((a.getAttribute('href')||'') === page) a.classList.add('active');
  });
}

/* -------- suporte modal -------- */
function initSupportModal() {
  var btn = document.getElementById('supportEmailBtn');
  if (btn) btn.addEventListener('click', function(){ csmOpenModal('supportModal'); });
  var closeBtn  = document.getElementById('closeSupportModal');
  var cancelBtn = document.getElementById('cancelSupportModal');
  var sendBtn   = document.getElementById('sendSupportBtn');
  var modal     = document.getElementById('supportModal');
  function closeM(){ csmCloseModal('supportModal'); }
  if (closeBtn)  closeBtn.addEventListener('click', closeM);
  if (cancelBtn) cancelBtn.addEventListener('click', closeM);
  if (modal)     modal.addEventListener('click', function(e){ if(e.target===modal) closeM(); });
  if (sendBtn) {
    sendBtn.addEventListener('click', function() {
      var subj = (document.getElementById('supportSubject')||{}).value||'';
      var msg  = (document.getElementById('supportMessage')||{}).value||'';
      var cat  = (document.getElementById('supportCategory')||{}).value||'';
      if (!subj||!msg){ alert('Preencha assunto e mensagem.'); return; }
      var body = 'Categoria: ' + cat + '\n\n' + msg;
      window.location.href = 'mailto:suporte@itwtechnopack.com.br?subject=' + encodeURIComponent('[CSM] '+subj) + '&body=' + encodeURIComponent(body);
      closeM();
    });
  }
}

/* -------- DASHBOARD -------- */
function renderContactsTable() {
  var tbody = document.getElementById('contactsTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  var start = (csmContactPage-1)*csmContactRows;
  var page  = CSM_CONTACTS.slice(start, start+csmContactRows);
  if (!page.length) { tbody.innerHTML='<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--text-muted)">Nenhum contato cadastrado.</td></tr>'; return; }
  page.forEach(function(c) {
    var row = document.createElement('tr');
    row.innerHTML =
      '<td>' + c.name + '</td><td>' + c.role + '</td><td>' + c.company + '</td>' +
      '<td><a href="mailto:' + c.email + '" style="color:var(--red-light)">' + c.email + '</a></td>' +
      '<td>' + c.phone + '</td>' +
      '<td><button class="icon-btn small-btn" onclick="csmEditContact('+c.id+')" title="Editar"><i class="fa-solid fa-pen"></i></button>' +
          '<button class="icon-btn small-btn" onclick="csmDeleteContact('+c.id+')" title="Excluir"><i class="fa-solid fa-trash"></i></button></td>';
    tbody.appendChild(row);
  });
  var pg = document.getElementById('contactsPagination');
  if (pg) {
    pg.innerHTML='';
    var total = Math.ceil(CSM_CONTACTS.length/csmContactRows);
    if (total<=1) return;
    function mk(html,p,d,a){ var b=document.createElement('button'); b.className='pagination-btn'+(a?' active':''); b.innerHTML=html; b.disabled=d; b.addEventListener('click',function(){csmContactPage=p;renderContactsTable();}); return b; }
    pg.appendChild(mk('<i class="fa-solid fa-chevron-left"></i>',csmContactPage-1,csmContactPage===1,false));
    for(var i=1;i<=total;i++) pg.appendChild(mk(i,i,false,i===csmContactPage));
    pg.appendChild(mk('<i class="fa-solid fa-chevron-right"></i>',csmContactPage+1,csmContactPage===total,false));
  }
}

window.csmEditContact = function(id) {
  var c = CSM_CONTACTS.find(function(x){ return x.id===id; });
  if (!c) return;
  editingContactId = id;
  var t = document.getElementById('contactModalTitle'); if(t) t.textContent='Editar Contato';
  var set = {contactName:c.name,contactRole:c.role,contactCompany:c.company,contactEmail:c.email,contactPhone:c.phone};
  Object.keys(set).forEach(function(k){ var el=document.getElementById(k); if(el) el.value=set[k]; });
  csmOpenModal('contactModal');
};
window.csmDeleteContact = function(id) {
  if (!confirm('Remover este contato?')) return;
  CSM_CONTACTS = CSM_CONTACTS.filter(function(c){ return c.id!==id; });
  csmContactPage=1; renderContactsTable();
};

function renderLinksList() {
  var el = document.getElementById('usefulLinksList');
  if (!el) return;
  el.innerHTML='';
  CSM_LINKS.forEach(function(lk) {
    var li = document.createElement('li');
    li.className='csm-link-item';
    li.innerHTML=
      '<div class="csm-link-icon"><i class="fa-solid fa-link"></i></div>' +
      '<div class="csm-link-body"><a href="'+lk.url+'" target="_blank" class="csm-link-title">'+lk.title+'</a><div class="csm-link-desc">'+lk.desc+'</div></div>' +
      '<button class="icon-btn small-btn" onclick="csmDeleteLink('+lk.id+')" title="Remover"><i class="fa-solid fa-trash"></i></button>';
    el.appendChild(li);
  });
}
window.csmDeleteLink = function(id) {
  if (!confirm('Remover este link?')) return;
  CSM_LINKS = CSM_LINKS.filter(function(l){ return l.id!==id; });
  renderLinksList();
};

function initContactModal() {
  var modal     = document.getElementById('contactModal');
  var closeBtn  = document.getElementById('closeContactModalBtn');
  var cancelBtn = document.getElementById('cancelContactBtn');
  var saveBtn   = document.getElementById('saveContactBtn');
  function openM(edit) {
    editingContactId = edit||null;
    var t = document.getElementById('contactModalTitle'); if(t) t.textContent = edit ? 'Editar Contato' : 'Adicionar Contato';
    if (!edit) ['contactName','contactRole','contactCompany','contactEmail','contactPhone'].forEach(function(i){ var e=document.getElementById(i); if(e) e.value=''; });
    csmOpenModal('contactModal');
  }
  ['addContactBtn','addContactPageBtn'].forEach(function(id){
    var b = document.getElementById(id); if(b) b.addEventListener('click', function(){ openM(null); });
  });
  function closeM(){ csmCloseModal('contactModal'); }
  if (closeBtn)  closeBtn.addEventListener('click', closeM);
  if (cancelBtn) cancelBtn.addEventListener('click', closeM);
  if (modal)     modal.addEventListener('click', function(e){ if(e.target===modal) closeM(); });
  if (saveBtn) {
    saveBtn.addEventListener('click', function() {
      var name    = (document.getElementById('contactName')   ||{}).value||'';
      var role    = (document.getElementById('contactRole')   ||{}).value||'';
      var company = (document.getElementById('contactCompany')||{}).value||'';
      var email   = (document.getElementById('contactEmail')  ||{}).value||'';
      var phone   = (document.getElementById('contactPhone')  ||{}).value||'';
      if (!name||!role||!company){ alert('Preencha nome, cargo e empresa.'); return; }
      if (editingContactId!==null) {
        var idx = CSM_CONTACTS.findIndex(function(c){ return c.id===editingContactId; });
        if (idx!==-1) CSM_CONTACTS[idx]={id:editingContactId,name:name,role:role,company:company,email:email,phone:phone};
      } else {
        var newId = CSM_CONTACTS.reduce(function(m,c){ return c.id>m?c.id:m; },0)+1;
        CSM_CONTACTS.push({id:newId,name:name,role:role,company:company,email:email,phone:phone});
      }
      closeM(); csmContactPage=1; renderContactsTable();
    });
  }
}

function initLinkModal() {
  var modal     = document.getElementById('linkModal');
  var addBtn    = document.getElementById('addLinkFormBtn');
  var closeBtn  = document.getElementById('closeLinkModalBtn');
  var cancelBtn = document.getElementById('cancelLinkBtn');
  var saveBtn   = document.getElementById('saveLinkBtn');
  function openM(){ ['linkTitle','linkURL','linkDescription'].forEach(function(i){ var e=document.getElementById(i); if(e) e.value=''; }); csmOpenModal('linkModal'); }
  function closeM(){ csmCloseModal('linkModal'); }
  if (addBtn)    addBtn.addEventListener('click', openM);
  if (closeBtn)  closeBtn.addEventListener('click', closeM);
  if (cancelBtn) cancelBtn.addEventListener('click', closeM);
  if (modal)     modal.addEventListener('click', function(e){ if(e.target===modal) closeM(); });
  if (saveBtn) {
    saveBtn.addEventListener('click', function() {
      var title=(document.getElementById('linkTitle')||{}).value||'';
      var url  =(document.getElementById('linkURL')||{}).value||'';
      var desc =(document.getElementById('linkDescription')||{}).value||'';
      if (!title||!url){ alert('Preencha título e URL.'); return; }
      var newId = CSM_LINKS.reduce(function(m,l){ return l.id>m?l.id:m; },0)+1;
      CSM_LINKS.push({id:newId,title:title,url:url,desc:desc});
      closeM(); renderLinksList();
    });
  }
}

/* -------- YOUTUBE -------- */
function renderYoutubeVideos() {
  var grid = document.getElementById('youtubeVideosGrid');
  if (!grid) return;
  grid.innerHTML='';
  CSM_VIDEOS.forEach(function(v) {
    var card=document.createElement('div'); card.className='yt-card';
    card.innerHTML=
      '<div class="yt-thumb" onclick="csmPlayVideo(\''+v.id+'\',this.closest(\'.yt-card\'))">' +
        '<div class="yt-thumb-bg"><i class="fa-brands fa-youtube" style="font-size:40px;color:rgba(255,255,255,0.3)"></i></div>' +
        '<div class="yt-play-btn"><i class="fa-solid fa-play"></i></div>' +
        '<div class="yt-duration">'+v.duration+'</div>' +
      '</div>' +
      '<div class="yt-info"><div class="yt-title">'+v.title+'</div>' +
      '<div class="yt-meta"><span><i class="fa-solid fa-eye"></i> '+v.views+'</span><span>'+v.date+'</span></div></div>';
    grid.appendChild(card);
  });
}
window.csmPlayVideo = function(id, card) {
  var thumb = card.querySelector('.yt-thumb');
  thumb.innerHTML='<iframe width="100%" height="100%" src="https://www.youtube.com/embed/'+id+'?autoplay=1" frameborder="0" allowfullscreen style="border-radius:8px 8px 0 0;display:block"></iframe>';
};

/* -------- LINKEDIN -------- */
function renderLinkedinFeed() {
  var container = document.getElementById('linkedinFeedContainer');
  if (!container) return;
  container.innerHTML='';
  CSM_LINKEDIN_POSTS.forEach(function(p) {
    var div=document.createElement('div'); div.className='li-post';
    div.innerHTML=
      '<div class="li-post-header">' +
        '<div class="li-avatar">ITW</div>' +
        '<div class="li-post-meta"><div class="li-author">ITW Technopack</div><div class="li-time"><i class="fa-solid fa-clock"></i> '+p.time+'</div></div>' +
        '<i class="fa-brands fa-linkedin" style="font-size:20px;color:#0077b5;margin-left:auto"></i>' +
      '</div>' +
      '<p class="li-post-text">'+p.text+'</p>' +
      '<div class="li-post-actions">' +
        '<span class="li-action"><i class="fa-solid fa-thumbs-up"></i> '+p.likes+'</span>' +
        '<span class="li-action"><i class="fa-solid fa-comment"></i> '+p.comments+'</span>' +
        '<a href="https://www.linkedin.com/company/itw-technopack" target="_blank" class="li-action li-view">Ver no LinkedIn <i class="fa-brands fa-linkedin"></i></a>' +
      '</div>';
    container.appendChild(div);
  });
  var more = document.getElementById('linkedinViewMore');
  if (more) more.style.display='block';
}

/* -------- FORMULÁRIOS -------- */
function renderForms() {
  var grid = document.getElementById('formsGrid');
  if (!grid) return;
  grid.innerHTML='';
  CSM_FORMS.forEach(function(f) {
    var card=document.createElement('div'); card.className='csm-form-card';
    card.innerHTML=
      '<div class="csm-form-icon" style="background:'+f.color+'20;color:'+f.color+'"><i class="fa-solid '+f.icon+'"></i></div>' +
      '<div class="csm-form-title">'+f.title+'</div>' +
      '<div class="csm-form-desc">'+f.desc+'</div>' +
      '<div class="csm-form-footer">' +
        '<span class="csm-form-submissions"><i class="fa-solid fa-paper-plane"></i> '+f.submissions+' envios</span>' +
        '<button class="btn-primary" style="font-size:12px;padding:7px 14px" onclick="csmOpenForm('+f.id+')">Preencher</button>' +
      '</div>';
    grid.appendChild(card);
  });
}
window.csmOpenForm = function(id) {
  var f = CSM_FORMS.find(function(x){ return x.id===id; });
  if (!f) return;
  var t = document.getElementById('formFillTitle'); if(t) t.textContent=f.title;
  var body = document.getElementById('formFillBody');
  if (body) body.innerHTML=
    '<div class="config-field"><label>Seu Nome</label><input type="text" placeholder="Nome Completo"></div>' +
    '<div class="config-field"><label>Empresa</label><input type="text" placeholder="Sua empresa"></div>' +
    '<div class="config-field"><label>E-mail de Contato</label><input type="email" placeholder="email@empresa.com"></div>' +
    '<div class="config-field"><label>Detalhes da Solicitação</label><textarea rows="4" placeholder="Descreva sua solicitação..."></textarea></div>';
  csmOpenModal('formFillModal');
  var closeBtn = document.getElementById('closeFormFillModal');
  var sendBtn  = document.getElementById('sendFormFillBtn');
  var modal    = document.getElementById('formFillModal');
  function closeM(){ csmCloseModal('formFillModal'); }
  if (closeBtn) closeBtn.onclick = closeM;
  if (modal)    modal.onclick = function(e){ if(e.target===modal) closeM(); };
  if (sendBtn)  sendBtn.onclick = function() { alert('Formulário enviado com sucesso! Nossa equipe entrará em contato em breve.'); closeM(); };
};

/* -------- CONFIGURAÇÕES -------- */
function initCsmSettings() {
  document.querySelectorAll('.config-tab').forEach(function(tab) {
    tab.addEventListener('click', function() {
      document.querySelectorAll('.config-tab').forEach(function(t){ t.classList.remove('active'); });
      document.querySelectorAll('.config-panel').forEach(function(p){ p.classList.remove('active'); });
      this.classList.add('active');
      var panel = document.getElementById('tab-'+this.dataset.tab); if(panel) panel.classList.add('active');
    });
  });
  var themeToggleCfg = document.getElementById('themeToggleCfg');
  if (themeToggleCfg) {
    themeToggleCfg.checked = (localStorage.getItem('itw_theme')||'dark')==='dark';
    themeToggleCfg.addEventListener('change', function(){ csmApplyTheme(this.checked?'dark':'light'); });
  }
  var saveBtn = document.getElementById('saveAllBtn');
  if (saveBtn) saveBtn.addEventListener('click', function() {
    this.innerHTML='<i class="fa-solid fa-circle-check"></i> Salvo!';
    var b=this; setTimeout(function(){ b.innerHTML='<i class="fa-solid fa-floppy-disk"></i> Salvar'; },2000);
  });
}

/* -------- INIT -------- */
document.addEventListener('DOMContentLoaded', function() {
  var page = window.location.pathname.split('/').pop();

  if (page === 'csm_login.html' || document.getElementById('btnLogin')) {
    csmApplyTheme(localStorage.getItem('itw_theme')||'dark');
    initCsmLogin();
    return;
  }

  initCsmUI();
  initSupportModal();
  initContactModal();
  initLinkModal();

  if (page === 'csm_dashboard.html') { renderContactsTable(); renderLinksList(); }
  if (page === 'csm_youtube.html')   renderYoutubeVideos();
  if (page === 'csm_linkedin.html')  renderLinkedinFeed();
  if (page === 'csm_forms.html')     renderForms();
  if (page === 'csm_contacts.html')  renderContactsTable();
  if (page === 'csm_settings.html')  initCsmSettings();
});
