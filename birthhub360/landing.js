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

function openLoginModal() {
  document.getElementById('login-modal').hidden = false;
}

function closeLoginModal() {
  document.getElementById('login-modal').hidden = true;
}

function handleLoginSubmit(e) {
  e.preventDefault();
  alert('Autenticação simulada. No ambiente integrado, isso abre a aplicação autenticada.');
  closeLoginModal();
}
