var USERS_DATA = [
  { id:1, name:'Felipe Silva',   email:'felipe.silva@itwtechnopack.com.br',   role:'Administrador', lastAccess:'Agora',   status:'ativo',   color:'#C8102E', init:'FS' },
  { id:2, name:'João Santos',    email:'joao.santos@itwtechnopack.com.br',    role:'Gerente KAP',   lastAccess:'Há 2h',   status:'ativo',   color:'#818cf8', init:'JS' },
  { id:3, name:'Maria Oliveira', email:'maria.oliveira@itwtechnopack.com.br', role:'Analista',      lastAccess:'Há 1d',   status:'ativo',   color:'#22c55e', init:'MO' },
  { id:4, name:'Carlos Lima',    email:'carlos.lima@itwtechnopack.com.br',    role:'Consultor',     lastAccess:'Há 3d',   status:'inativo', color:'#f59e0b', init:'CL' },
];

function renderUsersTable() {
  var tbody = document.getElementById('usersTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  USERS_DATA.forEach(function(u) {
    var row = document.createElement('tr');
    var cap = u.status.charAt(0).toUpperCase() + u.status.slice(1);
    row.innerHTML =
      '<td><span class="user-row-avatar" style="background:' + u.color + '">' + u.init + '</span>' + u.name + '</td>' +
      '<td>' + u.email + '</td>' +
      '<td>' + u.role + '</td>' +
      '<td>' + u.lastAccess + '</td>' +
      '<td><span class="status-badge status-' + u.status + '">' + cap + '</span></td>' +
      '<td>' +
        '<button class="icon-btn small-btn" title="Editar"><i class="fa-solid fa-pen"></i></button>' +
        '<button class="icon-btn small-btn" title="Excluir" onclick="deleteUser(' + u.id + ')"><i class="fa-solid fa-trash"></i></button>' +
      '</td>';
    tbody.appendChild(row);
  });
}

window.deleteUser = function(id) {
  if (!confirm('Remover este usuário?')) return;
  USERS_DATA = USERS_DATA.filter(function(u){ return u.id !== id; });
  renderUsersTable();
};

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

  // Toggle tema vinculado ao switch de perfil
  var themeToggleCfg = document.getElementById('themeToggleCfg');
  if (themeToggleCfg) {
    var saved = localStorage.getItem('itw_theme') || 'dark';
    themeToggleCfg.checked = saved === 'dark';
    themeToggleCfg.addEventListener('change', function() {
      var newTheme = this.checked ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('itw_theme', newTheme);
      var icon = document.getElementById('themeIcon');
      if (icon) icon.className = newTheme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    });
  }

  // Salvar tudo
  var saveAllBtn = document.getElementById('saveAllBtn');
  if (saveAllBtn) saveAllBtn.addEventListener('click', function() {
    this.innerHTML = '<i class="fa-solid fa-circle-check"></i> Salvo!';
    setTimeout(function() {
      saveAllBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Salvar Tudo';
    }, 2000);
  });

  // Adicionar usuário (simulado)
  var addUserBtn = document.getElementById('addUserBtn');
  if (addUserBtn) addUserBtn.addEventListener('click', function() {
    alert('Modal de novo usuário — a implementar conforme necessidade real.');
  });

  renderUsersTable();
});
