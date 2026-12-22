(function () {
  // year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  var LANG = (document.documentElement.lang || 'pt').indexOf('en') === 0 ? 'en' : 'pt';
  var TXT = {
    pt: {
      shown: function (n) { return n + ' produto(s) apresentado(s)'; },
      subscribed: function (e) { return 'Obrigado! Subscrição registada para ' + e + '.'; },
      invalidEmail: 'Por favor introduza um email válido.',
      name: 'Nome', company: 'Empresa', phone: 'Telefone', area: 'Área', message: 'Mensagem'
    },
    en: {
      shown: function (n) { return n + ' product(s) shown'; },
      subscribed: function (e) { return 'Thank you! Subscribed ' + e + '.'; },
      invalidEmail: 'Please enter a valid email.',
      name: 'Name', company: 'Company', phone: 'Phone', area: 'Area', message: 'Message'
    }
  };
  var T = TXT[LANG];

  // sticky header shadow
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (window.scrollY > 8) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('.nav-links');
  if (burger && nav) {
    burger.addEventListener('click', function () { nav.classList.toggle('open'); });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // reveal on scroll
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { revealIO.observe(el); });

  // animated counters
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var dur = 1500, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var countIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { animateCount(e.target); countIO.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach(function (el) { countIO.observe(el); });

  // product gallery filter
  var pills = document.querySelectorAll('.pill[data-filter]');
  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      pills.forEach(function (p) { p.classList.remove('active'); });
      pill.classList.add('active');
      var f = pill.getAttribute('data-filter');
      document.querySelectorAll('.gal-card').forEach(function (card) {
        var show = (f === 'todos' || card.getAttribute('data-cat') === f);
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // reagent search
  var search = document.getElementById('reagent-search');
  if (search) {
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      var visible = 0;
      document.querySelectorAll('.reagent').forEach(function (item) {
        var show = !q || item.textContent.toLowerCase().indexOf(q) !== -1;
        item.classList.toggle('hidden', !show);
        if (show) visible++;
      });
      var counter = document.getElementById('reagent-count');
      if (counter) counter.textContent = T.shown(visible);
    });
  }

  // contact form -> mailto
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nome = document.getElementById('f-nome').value.trim();
      var empresa = document.getElementById('f-empresa').value.trim();
      var email = document.getElementById('f-email').value.trim();
      var tel = document.getElementById('f-telefone').value.trim();
      var assunto = document.getElementById('f-assunto').value;
      var msg = document.getElementById('f-mensagem').value.trim();
      var subject = encodeURIComponent('Website KL Medical — ' + assunto + (nome ? ' (' + nome + ')' : ''));
      var bodyText = T.name + ': ' + nome + '\n' + T.company + ': ' + empresa + '\nEmail: ' + email +
        '\n' + T.phone + ': ' + tel + '\n' + T.area + ': ' + assunto + '\n\n' + T.message + ':\n' + msg;
      var note = document.getElementById('form-note');
      if (note) note.classList.add('show');
      window.location.href = 'mailto:geral@klmedical.co.mz?subject=' + subject +
        '&body=' + encodeURIComponent(bodyText);
    });
  }

  // newsletter fake subscribe
  document.querySelectorAll('.newsletter').forEach(function (nl) {
    nl.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var input = nl.querySelector('input');
      var msg = document.querySelector('.news-msg');
      if (msg) {
        msg.textContent = input.value.trim()
          ? T.subscribed(input.value.trim())
          : T.invalidEmail;
        msg.classList.add('show');
      }
      input.value = '';
    });
  });
})();
