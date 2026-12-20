/* ============================================================
   SVG تصاویر
   ============================================================ */
function svgIllustration(name, color) {
  const c = color;
  const light = color + '33';
  const dim = color + '55';

  const svgs = {
    community: `<svg viewBox="0 0 400 300" fill="none">
      <circle cx="200" cy="150" r="130" stroke="${dim}" stroke-width="1.5" stroke-dasharray="6 6"/>
      <circle cx="200" cy="90" r="28" fill="${light}" stroke="${c}" stroke-width="2"/>
      <circle cx="120" cy="130" r="22" fill="${light}" stroke="${c}" stroke-width="2"/>
      <circle cx="280" cy="130" r="22" fill="${light}" stroke="${c}" stroke-width="2"/>
      <circle cx="90" cy="200" r="18" fill="${light}" stroke="${c}" stroke-width="2"/>
      <circle cx="310" cy="200" r="18" fill="${light}" stroke="${c}" stroke-width="2"/>
      <circle cx="200" cy="220" r="20" fill="${light}" stroke="${c}" stroke-width="2"/>
      <path d="M200 118 L120 152 M200 118 L280 152 M120 152 L90 200 M280 152 L310 200 M120 152 L200 220 M280 152 L200 220 M90 200 L200 220 M310 200 L200 220" stroke="${c}" stroke-width="1.5" opacity="0.5"/>
    </svg>`,
    map: `<svg viewBox="0 0 400 300" fill="none">
      <path d="M60 240 L140 60 L200 180 L260 40 L340 240" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="60" cy="240" r="10" fill="${c}"/><circle cx="140" cy="60" r="10" fill="${c}"/>
      <circle cx="200" cy="180" r="8" fill="${c}"/><circle cx="260" cy="40" r="10" fill="${c}"/>
      <circle cx="340" cy="240" r="10" fill="${c}"/>
      <path d="M60 240 L140 60 L200 180 L260 40 L340 240" stroke="${light}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" opacity="0.25"/>
    </svg>`,
    position: `<svg viewBox="0 0 400 300" fill="none">
      <circle cx="200" cy="150" r="120" stroke="${dim}" stroke-width="1.5"/>
      <circle cx="200" cy="150" r="80" stroke="${dim}" stroke-width="1.5"/>
      <circle cx="200" cy="150" r="40" stroke="${dim}" stroke-width="1.5"/>
      <path d="M200 150 L200 40" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
      <path d="M200 150 L290 200" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
      <path d="M200 150 L110 200" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
      <circle cx="200" cy="150" r="14" fill="${c}"/>
      <circle cx="200" cy="150" r="24" fill="${light}" stroke="${c}" stroke-width="2"/>
    </svg>`,
    capital: `<svg viewBox="0 0 400 300" fill="none">
      <circle cx="200" cy="150" r="60" fill="${light}" stroke="${c}" stroke-width="2"/>
      <circle cx="200" cy="150" r="12" fill="${c}"/>
      ${[0,51,102,153,204,255,306].map((a,i) => {
        const rad = a * Math.PI / 180;
        const x = 200 + Math.cos(rad) * 110;
        const y = 150 + Math.sin(rad) * 110;
        return `<circle cx="${x}" cy="${y}" r="14" fill="${c}" opacity="${0.5 + i*0.07}"/>`;
      }).join('')}
    </svg>`,
    target: `<svg viewBox="0 0 400 300" fill="none">
      <circle cx="200" cy="150" r="120" stroke="${dim}" stroke-width="1.5"/>
      <circle cx="200" cy="150" r="85" stroke="${dim}" stroke-width="1.5"/>
      <circle cx="200" cy="150" r="50" stroke="${c}" stroke-width="2"/>
      <circle cx="200" cy="150" r="18" fill="${c}"/>
      <path d="M200 150 L330 30" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
      <path d="M320 40 L332 28 L340 40" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`,
    timeline: `<svg viewBox="0 0 400 300" fill="none">
      <line x1="40" y1="200" x2="360" y2="200" stroke="${dim}" stroke-width="2"/>
      ${[80,160,240,320].map((x,i) => `
        <circle cx="${x}" cy="200" r="10" fill="${c}" opacity="${0.5 + i*0.16}"/>
        <line x1="${x}" y1="200" x2="${x}" y2="${160 - i*20}" stroke="${c}" stroke-width="2" opacity="0.6"/>
        <rect x="${x-20}" y="${110 - i*20}" width="40" height="8" rx="4" fill="${c}" opacity="${0.6 + i*0.1}"/>
      `).join('')}
      <path d="M40 200 L360 200" stroke="${light}" stroke-width="10" opacity="0.25"/>
    </svg>`,
    tree: `<svg viewBox="0 0 400 300" fill="none">
      <path d="M200 260 L200 170" stroke="${c}" stroke-width="4" stroke-linecap="round"/>
      <path d="M200 170 L140 120 M200 170 L260 120 M200 170 L200 90 M200 170 L110 170 M200 170 L290 170" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="140" cy="120" r="18" fill="${light}" stroke="${c}" stroke-width="2"/>
      <circle cx="260" cy="120" r="18" fill="${light}" stroke="${c}" stroke-width="2"/>
      <circle cx="200" cy="90" r="18" fill="${light}" stroke="${c}" stroke-width="2"/>
      <circle cx="110" cy="170" r="14" fill="${light}" stroke="${c}" stroke-width="2"/>
      <circle cx="290" cy="170" r="14" fill="${light}" stroke="${c}" stroke-width="2"/>
      <ellipse cx="200" cy="265" rx="70" ry="10" fill="${c}" opacity="0.3"/>
    </svg>`
  };

  return svgs[name] || '';
}

/* ============================================================
   رنگ بخش‌ها
   ============================================================ */
function colorFor(key) {
  return {
    intro:   'var(--c-intro)',
    stage1:  'var(--c-stage1)',
    stage2:  'var(--c-stage2)',
    stage3:  'var(--c-stage3)',
    stage4:  'var(--c-stage4)',
    handoff: 'var(--c-handoff)',
    swot:    'var(--c-swot)',
    return:  'var(--c-return)',
    link:    'var(--c-link)',
    basics:  'var(--c-basics)',
    quality: 'var(--c-quality)',
    final:   'var(--c-final)'
  }[key];
}

/* ============================================================
   ساخت اسلاید
   ============================================================ */
function buildSlide(s, idx) {
  const el = document.createElement('section');
  el.className = 'slide';
  el.dataset.idx = idx;
  el.style.setProperty('--accent', colorFor(s.color));

  const inner = document.createElement('div');
  inner.className = 'slide-inner';

  if (s.type === 'cover') {
    el.classList.add('cover');
    inner.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:1vh;">
        <div style="max-width:500px;margin-bottom:2vh;">${svgIllustration(s.visual, colorFor(s.color))}</div>
        <h1>${s.title}</h1>
        <div class="line"></div>
        <div class="subtitle">${s.subtitle}</div>
        <div class="meta">${s.meta.map(m => `<span>${m}</span>`).join('')}</div>
      </div>`;
  } else {
    let html = '';
    if (s.tag) html += `<div class="slide-tag">${s.tag} — ${s.section}</div>`;
    html += `<h2>${s.title}</h2>`;

    const hasVisual = s.visual && !s.type;
    const contentClass = hasVisual ? 'content two-col' : 'content';

    let mainContent = '';

    if (s.note) {
      mainContent += `<div class="note">${s.note}</div>`;
    }

    if (s.intro) mainContent += `<div class="lead">${s.intro}</div>`;
    if (s.inIntro) mainContent += s.inIntro;


    if (s.list) {
      const listClass = (s.twoCol) ? 'focus-list two-col-list' : 'focus-list';
      mainContent += `<ul class="${listClass}">${s.list.map(t => `<li>${t}</li>`).join('')}</ul>`;
    }

    if (s.cards) {
      mainContent += `<div class="cards">${s.cards.map((t,i) => `<div class="card"><span class="num">${i+1}</span><span>${t}</span></div>`).join('')}</div>`;
    }

    if (s.cardsRich) {
      mainContent += `<div class="cards-rich">${s.cardsRich.map(c =>
        `<div class="card-rich"><div class="ct">${c.t}</div><div class="cb">${c.b}</div></div>`
      ).join('')}</div>`;
    }

    if (s.formCard) {
      mainContent += `<div class="form-card">
        <div class="icon">${s.formCard.icon}</div>
        <div class="body">
          <div class="ft">${s.formCard.title}</div>
          <div class="fb">${s.formCard.body}</div>
        </div>
      </div>`;
    }

    if (s.chain && !hasVisual) {
      mainContent += `<div class="chain">${s.chain.map((t,i) =>
        (i>0 ? '<div class="arrow">↓</div>' : '') + `<div class="node">${t}</div>`
      ).join('')}</div>`;
    }

    if (s.chainGrid) {
      mainContent += `<div class="chain-grid">${s.chainGrid.map((t,i) =>
        (i>0 ? '<span class="arrow">↻</span>' : '') + `<div class="node">${t}</div>`
      ).join('')}</div>`;
    }

    if (s.faq) {
      mainContent += `<div class="faq">${s.faq.map(f =>
        `<div class="faq-item"><div class="q">${f.q}</div><div class="a">${f.a}</div></div>`
      ).join('')}</div>`;
    }

    if (s.pivot) mainContent += `<div class="pivot">${s.pivot}</div>`;
    if (s.outro) mainContent += s.outro;
    if (s.foot) mainContent += `<div class="lead" style="font-size:.9rem;color:var(--text-faint);margin-top:1vh;">${s.foot}</div>`;

    if (hasVisual) {
      html += `<div class="${contentClass}">
        <div>${mainContent}</div>
        <div class="visual">${svgIllustration(s.visual, colorFor(s.color))}</div>
      </div>`;
    } else {
      html += `<div class="${contentClass}">${mainContent}</div>`;
    }

    inner.innerHTML = html;
  }

  el.appendChild(inner);
  return el;
}

/* ============================================================
   مقداردهی
   ============================================================ */
const deck = document.getElementById('deck');
slides.forEach((s, i) => deck.appendChild(buildSlide(s, i)));

const slideEls = [...document.querySelectorAll('.slide')];
document.getElementById('total').textContent = slides.length;

let current = 0;

function showSlide(n) {
  if (n < 0 || n >= slideEls.length) return;
  slideEls[current].classList.remove('active');
  current = n;
  slideEls[current].classList.add('active');

  slideEls[current].querySelectorAll('.focused').forEach(e => e.classList.remove('focused'));
  focusIndex = -1;

  document.getElementById('cur').textContent = n + 1;
  document.getElementById('progress').style.width = ((n + 1) / slides.length * 100) + '%';

  document.querySelectorAll('#sb-list .sb-item').forEach((it, i) => {
    it.classList.toggle('active', i === n);
  });
  const activeSb = document.querySelector('#sb-list .sb-item.active');
  if (activeSb) activeSb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });

  const c = colorFor(slides[n].color);
  document.documentElement.style.setProperty('--accent', c);
  document.getElementById('progress').style.background = c;
}

/* ============================================================
   لیست تعاملی
   ============================================================ */
let focusIndex = -1;

function focusables() {
  const slide = slideEls[current];
  const sel = 'ul.focus-list > li, .cards > .card, .cards-rich > .card-rich, .chain > .node, .chain-grid > .node, .faq > .faq-item, .pivot, .note, .form-card, .quote';
  return [...slide.querySelectorAll(sel)];
}

function focusNext() {
  const items = focusables();
  if (!items.length) { nextSlide(); return; }
  if (focusIndex >= items.length - 1) { nextSlide(); return; }
  if (focusIndex >= 0) items[focusIndex].classList.remove('focused');
  focusIndex++;
  items[focusIndex].classList.add('focused');
  items[focusIndex].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function focusPrev() {
  const items = focusables();
  if (!items.length) return;
  if (focusIndex <= 0) {
    if (focusIndex === 0) items[0].classList.remove('focused');
    focusIndex = -1;
    return;
  }
  items[focusIndex].classList.remove('focused');
  focusIndex--;
  items[focusIndex].classList.add('focused');
  items[focusIndex].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function nextSlide() { showSlide(current + 1); }
function prevSlide() { showSlide(current - 1); }

document.addEventListener('keydown', e => {
  switch (e.key) {
    case 'Enter': e.preventDefault(); focusNext(); break;
    case 'Backspace': e.preventDefault(); focusPrev(); break;
    case 'ArrowLeft': e.preventDefault(); nextSlide(); break;
    case 'ArrowRight': e.preventDefault(); prevSlide(); break;
    case ' ': e.preventDefault(); nextSlide(); break;
    case 'Home': showSlide(0); break;
    case 'End': showSlide(slideEls.length - 1); break;
  }
});

document.getElementById('btn-next').onclick = nextSlide;
document.getElementById('btn-prev').onclick = prevSlide;

const sbList = document.getElementById('sb-list');
slides.forEach((s, i) => {
  const item = document.createElement('div');
  item.className = 'sb-item';
  const label = s.title.length > 32 ? s.title.slice(0,30)+'…' : s.title;
  item.textContent = (i+1) + '. ' + label;
  item.title = s.title;
  item.onclick = () => showSlide(i);
  sbList.appendChild(item);
});

showSlide(0);
