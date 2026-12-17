// Pret clickjacking: GitHub Pages nevar sūtīt X-Frame-Options, tāpēc svešā iframe lapu paslēpj.
if (window.top !== window.self) {
  document.documentElement.style.display = 'none';
  try { window.top.location = window.location.href; } catch (e) { /* pārlūks var aizliegt */ }
}

// Gads kājenē
var yrEl = document.getElementById('yr');
if (yrEl) yrEl.textContent = new Date().getFullYear();

// Navigācija: caurspīdīga virs hero (tikai lapās, kur ir hero sadaļa)
var nav = document.getElementById('main-nav');
var hero = document.querySelector('.hero');

function updateNav() {
  if (hero && window.scrollY < window.innerHeight * 0.8) {
    nav.classList.add('over-hero');
  } else {
    nav.classList.remove('over-hero');
  }
}

if (hero) {
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
}

// Parādīšanās animācija ritinot
if ('IntersectionObserver' in window) {
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.sr').forEach(function (el) { obs.observe(el); });
}

// Mobilā izvēlne
var menuBtn = document.getElementById('mobile-menu-btn');
var navLinks = document.getElementById('nav-links');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', function () { navLinks.classList.toggle('open'); });
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { navLinks.classList.remove('open'); });
  });
}

// Projekta modāls (tikai projekti.html)
var overlay = document.getElementById('proj-modal-overlay');
if (overlay) {
  var closeBtn = document.getElementById('proj-modal-close');

  document.querySelectorAll('.proj-card').forEach(function (card) {
    card.addEventListener('click', function () {
      document.getElementById('proj-modal-img').src = card.dataset.img;
      document.getElementById('proj-modal-img').alt = card.dataset.title;
      document.getElementById('proj-modal-cat').textContent = card.dataset.cat;
      document.getElementById('proj-modal-title').textContent = card.dataset.title;
      document.getElementById('proj-modal-desc').textContent = card.dataset.desc;
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
}

// Formas iesniegšana (tikai kontakts.html)
var form = document.getElementById('cf');
if (form) {
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var fs = document.getElementById('fs');
    var btn = document.getElementById('sbtn');
    var fil = document.getElementById('hfil').value;
    var col = document.getElementById('hcol').value;
    var name = document.getElementById('iname').value;
    var email = document.getElementById('iemail').value;
    var phone = document.getElementById('iphone').value;
    var link = document.getElementById('ilink').value;
    var msg = document.getElementById('imsg').value;
    var qty = document.getElementById('iqty').value;
    var en = document.documentElement.lang === 'en';
    var full = en
      ? 'Source: 3dpakalpojumi.lv/en\nQuantity: ' + qty + ' pcs\nMaterial: ' + fil + '\nColour: ' + col + '\nPhone: ' + (phone || 'not given') + '\nModel link: ' + (link || 'not given') + '\n\nProject:\n' + msg
      : 'Avots: 3dpakalpojumi.lv\nDaudzums: ' + qty + ' gab.\nFilaments: ' + fil + '\nKrāsa: ' + col + '\nTālrunis: ' + (phone || 'nav norādīts') + '\n3D modeļa saite: ' + (link || 'nav norādīta') + '\n\nProjekts:\n' + msg;

    btn.disabled = true;
    btn.textContent = en ? 'Sending…' : 'Sūta…';

    try {
      var r = await fetch('https://shopforms.vercel.app/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, email: email, message: full, form_identifier: 'manufacturing' })
      });
      if (r.ok) {
        fs.className = 'form-status ok';
        fs.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' + (en ? ' Thank you. Your request has been sent – we reply within 24 hours.' : ' Paldies, pieteikums nosūtīts. Atbildēsim 24 stundu laikā.');
        form.reset();
      } else {
        throw new Error();
      }
    } catch (err) {
      fs.className = 'form-status err';
      fs.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/></svg>' + (en ? ' Sending failed. Email us at razosana@bratus.lv' : ' Neizdevās nosūtīt. Rakstiet uz razosana@bratus.lv');
    }

    btn.disabled = false;
    btn.textContent = en ? 'Send request' : 'Nosūtīt pieprasījumu';
  });
}

// Vienmērīga ritināšana (enkuri šajā lapā)
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var t = document.querySelector(a.getAttribute('href'));
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// BUJ: jautājumi atveras un aizveras (akordeons)
document.querySelectorAll('.faq-list').forEach(function (list, li) {
  list.classList.add('faq-js');
  list.querySelectorAll('.faq-item').forEach(function (item, i) {
    var dt = item.querySelector('dt');
    var dd = item.querySelector('dd');
    if (!dt || !dd) return;
    if (!dd.id) dd.id = 'faq-a-' + li + '-' + i;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'faq-q';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', dd.id);
    while (dt.firstChild) btn.appendChild(dt.firstChild);
    dt.appendChild(btn);

    function set(open) {
      item.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      dd.style.maxHeight = open ? dd.scrollHeight + 'px' : '0px';
    }
    set(false);

    btn.addEventListener('click', function () {
      set(!item.classList.contains('open'));
    });
    window.addEventListener('resize', function () {
      if (item.classList.contains('open')) dd.style.maxHeight = dd.scrollHeight + 'px';
    });
  });
});
