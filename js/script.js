document.addEventListener('DOMContentLoaded', function () {

  /* ===================== LOGIN ===================== */
  const togglePw = document.getElementById('togglePw');
  if (togglePw) {
    togglePw.addEventListener('click', function () {
      const pw = document.getElementById('password');
      const icon = document.getElementById('eyeIcon');
      if (pw.type === 'password') {
        pw.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
      } else {
        pw.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
      }
    });
  }

  function doLogin() {
    const user   = document.getElementById('username');
    const pass   = document.getElementById('password');
    const btn    = document.getElementById('btnLogin');
    const err    = document.getElementById('errorMsg');
    const errTxt = document.getElementById('errorText');
    if (!user || !pass || !btn || !err || !errTxt) return;

    err.classList.remove('show');

    if (!user.value.trim() || !pass.value) {
      errTxt.textContent = 'Preencha usuário e senha.';
      err.classList.add('show');
      return;
    }

    btn.classList.add('loading');
    btn.disabled = true;

    setTimeout(function () {
      if (user.value.trim() === 'felipe' && pass.value === 'itw2026') {
        window.location.href = 'kap_dashboard.html';
      } else {
        btn.classList.remove('loading');
        btn.disabled = false;
        errTxt.textContent = 'Usuário ou senha inválidos. (demo: felipe / itw2026)';
        err.classList.add('show');
      }
    }, 900);
  }

  const loginBtn = document.getElementById('btnLogin');
  if (loginBtn) {
    loginBtn.addEventListener('click', doLogin);
    const pwField   = document.getElementById('password');
    const userField = document.getElementById('username');
    if (pwField)   pwField.addEventListener('keydown',   function (e) { if (e.key === 'Enter') doLogin(); });
    if (userField) userField.addEventListener('keydown', function (e) { if (e.key === 'Enter' && pwField) pwField.focus(); });
  }

  /* ===================== LOGOUT ===================== */
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      window.location.href = 'login.html';
    });
  }

  /* ===================== MENU ITEM ATIVO ===================== */
  function setActiveMenuItem() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.sidebar-nav a').forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && href !== '#' && (href === currentPage || currentPage.includes(href.replace('.html', '')))) {
        link.classList.add('active');
      }
    });
  }

  /* ===================== TEMA ===================== */
  const themeBtn  = document.getElementById('themeBtn');
  const themeIcon = document.getElementById('themeIcon');
  const html      = document.documentElement;

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }

  const savedTheme = localStorage.getItem('itw_theme') || 'dark';
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const newTheme = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(newTheme);
      localStorage.setItem('itw_theme', newTheme);
      // Reconstrói gráfico do dashboard se disponível
      if (typeof window.updateClient === 'function') {
        const sel = document.getElementById('clientSelect');
        if (sel) window.updateClient(sel.value);
      }
    });
  }

  /* ===================== SIDEBAR TOGGLE ===================== */
  const sidebar         = document.getElementById('sidebar');
  const toggleSidebarBtn = document.getElementById('toggleSidebar');

  function applySidebarState(collapsed) {
    if (!sidebar) return;
    if (collapsed) {
      sidebar.classList.add('collapsed');
    } else {
      sidebar.classList.remove('collapsed');
    }
    if (toggleSidebarBtn) {
      const icon = toggleSidebarBtn.querySelector('i');
      if (icon) {
        icon.className = collapsed ? 'fa-solid fa-chevron-right' : 'fa-solid fa-chevron-left';
      }
    }
  }

  const savedSidebar = localStorage.getItem('itw_sidebar_collapsed') === 'true';
  applySidebarState(savedSidebar);

  if (toggleSidebarBtn) {
    toggleSidebarBtn.addEventListener('click', function () {
      if (!sidebar) return;
      const isNowCollapsed = !sidebar.classList.contains('collapsed');
      applySidebarState(isNowCollapsed);
      localStorage.setItem('itw_sidebar_collapsed', isNowCollapsed);
    });
  }

  /* ===================== MOBILE MENU ===================== */
  const mobileMenuBtn = document.getElementById('mobileMenu');
  const overlay       = document.getElementById('overlay');

  function checkMobile() {
    if (window.innerWidth <= 900) {
      if (mobileMenuBtn) mobileMenuBtn.style.display = 'flex';
      if (toggleSidebarBtn) toggleSidebarBtn.style.display = 'none';
      // Em mobile: sidebar sempre fechada inicialmente
      if (sidebar && !sidebar.classList.contains('open')) {
        sidebar.classList.add('collapsed');
      }
    } else {
      if (mobileMenuBtn) mobileMenuBtn.style.display = 'none';
      if (toggleSidebarBtn) toggleSidebarBtn.style.display = 'flex';
      if (sidebar) {
        sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('show');
        // Restaura estado salvo
        applySidebarState(localStorage.getItem('itw_sidebar_collapsed') === 'true');
      }
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function () {
      if (sidebar) sidebar.classList.add('open');
      if (overlay) overlay.classList.add('show');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', function () {
      if (sidebar) sidebar.classList.remove('open');
      overlay.classList.remove('show');
    });
  }

  window.addEventListener('resize', checkMobile);

  /* ===================== INIT ===================== */
  setActiveMenuItem();
  checkMobile();
});
