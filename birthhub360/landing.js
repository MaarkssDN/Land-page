/* Birth Hub 360° · landing: tema, demonstração do hero e acesso simulado. */
(function () {
  'use strict';
  var root = document.documentElement;
  var toggle = document.getElementById('lp-theme');

  function applyTheme(t) {
    root.classList.remove('light', 'dark');
    root.classList.add(t);
    root.dataset.theme = t;
    root.style.colorScheme = t;
    if (toggle) toggle.setAttribute('aria-label', t === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro');
  }

  applyTheme(root.classList.contains('dark') ? 'dark' : 'light');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('bh360-theme', next); } catch (e) {}
    });
  }
})();

function replayN1Hero() {
  var stage = document.getElementById('n1-hero-stage');
  var status = document.getElementById('n1-hero-status');
  if (!stage) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  stage.classList.remove('playing');
  if (reduced || !status) return;
  void stage.offsetWidth;
  stage.classList.add('playing');
  var steps = ['Contexto → decisão → ação', 'Pipeline em andamento', 'Oportunidade qualificada', 'Copiloto prepara próximo passo'];
  var i = 0;
  var tick = function () {
    if (steps[i]) status.textContent = steps[i++];
    if (i < steps.length) setTimeout(tick, 430);
    else setTimeout(function () { status.textContent = 'Contexto → decisão → ação'; }, 1500);
  };
  tick();
  setTimeout(function () { stage.classList.remove('playing'); }, 1900);
}

/* Acesso simulado: diálogo nativo (foco preso, Esc e foco devolvido ao botão que abriu). */
var lpLoginOpener = null;
function openLoginModal() {
  var d = document.getElementById('login-modal');
  lpLoginOpener = document.activeElement;
  var status = document.getElementById('login-status');
  if (status) { status.textContent = ''; status.className = 'lp-dialog__status'; }
  if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); }
  else { d.setAttribute('open', ''); }
  var email = document.getElementById('login-email');
  if (email) email.focus();
}

function closeLoginModal() {
  var d = document.getElementById('login-modal');
  if (typeof d.close === 'function' && d.open) d.close();
  else d.removeAttribute('open');
}

function handleLoginSubmit(e) {
  e.preventDefault();
  var status = document.getElementById('login-status');
  status.className = 'lp-dialog__status is-info';
  status.textContent = 'Autenticação simulada. No ambiente integrado, isso abre a aplicação autenticada.';
}

(function () {
  var d = document.getElementById('login-modal');
  if (!d) return;
  d.addEventListener('close', function () {
    if (lpLoginOpener && typeof lpLoginOpener.focus === 'function') lpLoginOpener.focus();
    lpLoginOpener = null;
  });
  /* Clique no fundo escuro fecha, como o Esc. */
  d.addEventListener('click', function (e) { if (e.target === d) closeLoginModal(); });
})();

/* Menu de seções (abaixo de 1400px): abre e fecha pelo botão, Esc ou ao escolher uma seção. */
(function () {
  'use strict';
  var btn = document.getElementById('lp-menu-btn');
  var nav = document.getElementById('lp-nav');
  if (!btn || !nav) return;
  function setOpen(open, returnFocus) {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu de seções' : 'Abrir menu de seções');
    if (!open && returnFocus) btn.focus();
  }
  btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false, true); });
  document.addEventListener('click', function (e) { if (nav.classList.contains('is-open') && !e.target.closest('.lp-header')) setOpen(false); });
  window.matchMedia('(min-width: 1400px)').addEventListener('change', function (m) { if (m.matches) setOpen(false); });
})();

/* Momento de movimento da página: a sequência da demonstração roda uma vez quando aparece na tela.
   Sem IntersectionObserver ou com movimento reduzido, a demonstração fica estática e o botão continua lá. */
(function () {
  'use strict';
  var stage = document.getElementById('n1-hero-stage');
  if (!stage || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var io = new IntersectionObserver(function (entries) {
    if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); replayN1Hero(); }
  }, { threshold: 0.45 });
  io.observe(stage);
})();
