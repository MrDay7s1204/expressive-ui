/* Expressive UI behaviour - MIT licence. Include once; it wires up data-ex-* attributes. */
(function () {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const byId = id => document.getElementById(id);

  /* snackbar */
  let toastEl, timer;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'ex-toast';
      toastEl.setAttribute('role', 'status');
      document.body.append(toastEl);
    }
    toastEl.classList.remove('ex-open');
    void toastEl.offsetWidth;
    toastEl.textContent = message;
    toastEl.classList.add('ex-open');
    clearTimeout(timer);
    timer = setTimeout(() => toastEl.classList.remove('ex-open'), 2500);
  }

  /* menus and FAB actions */
  function setOpen(trigger, open) {
    const panel = byId(trigger.dataset.exMenu);
    trigger.setAttribute('aria-expanded', open);
    panel.classList.toggle('ex-open', open);
    const items = [...panel.children];
    if (panel.classList.contains('ex-fab-actions')) {
      items.forEach((el, i) => {
        const d = open ? (items.length - 1 - i) * 45 : 0;
        el.style.transition = `translate .5s var(--ex-spring) ${d}ms, scale .5s var(--ex-spring) ${d}ms, opacity .15s ${d}ms, visibility 0s ${open ? 0 : .25}s`;
      });
    }
  }

  /* sliding pill. Uses layout offsets of the button itself, so press scaling cannot move it */
  function pill(group, animate) {
    const item = group.querySelector(':scope > [aria-pressed="true"]');
    if (!item) return;
    let p = group.querySelector(':scope > .ex-pill');
    if (!p) { p = document.createElement('i'); p.className = 'ex-pill'; group.prepend(p); animate = false; }
    const target = item.querySelector('.ex-pill-target');
    const w = target ? target.offsetWidth : item.offsetWidth;
    const h = target ? target.offsetHeight : item.offsetHeight;
    if (!w) return; /* hidden: the ResizeObserver will call again */
    const x = item.offsetLeft + (item.offsetWidth - w) / 2;
    const y = item.offsetTop;
    const old = parseFloat(p.style.left);
    p.className = 'ex-pill' + (!animate || x === old ? '' : x > old ? ' ex-fwd' : ' ex-back');
    Object.assign(p.style, {
      left: x + 'px', right: (group.clientWidth - x - w) + 'px',
      top: y + 'px', bottom: (group.clientHeight - y - h) + 'px'
    });
  }

  /* jelly bounce on release, visible even on a very quick tap */
  function jelly(el) {
    if (still || !el.animate) return;
    const a = el.matches('.ex-card, .ex-xl') ? .5 : el.matches('.ex-lg') ? .7 : 1;
    const s = (x, y) => `${1 + x * a} ${1 + y * a}`;
    el.animate(
      { scale: [s(-.07, -.07), s(.1, -.07), s(-.05, .07), s(.03, -.025), s(-.01, .01), '1 1'] },
      { duration: 620, easing: 'ease-out' });
  }

  /* press feedback and ripple */
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.ex-btn, .ex-card, .ex-dock-item, .ex-navbar > button, .ex-menu > button, .ex-swatch');
    if (!b || e.button) return;
    const start = performance.now();
    b.classList.add('ex-press');
    const up = ev => {
      if (ev.type === 'pointerup' && !b.closest('.ex-group')) jelly(b);
      setTimeout(() => b.classList.remove('ex-press'), Math.max(0, 130 - (performance.now() - start)));
      removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
    };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    if (still || !b.matches('.ex-btn, .ex-card, .ex-menu > button')) return;
    const r = b.getBoundingClientRect(), i = document.createElement('span');
    i.className = 'ex-ripple';
    i.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;--d:${Math.hypot(r.width, r.height) * 2}px`;
    b.append(i);
    setTimeout(() => i.remove(), 600);
  });

  /* circular reveal when the theme or colour changes */
  function reveal(el, change) {
    if (still || !el || !document.startViewTransition) return change();
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    document.startViewTransition(change).ready.then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)`] },
      { duration: 550, easing: 'cubic-bezier(.2,0,0,1)', pseudoElement: '::view-transition-new(root)' }
    )).catch(() => {});
  }
  function setColor(value, from) {
    reveal(from, () => {
      root.toggleAttribute('data-mono', value === 'mono');
      if (value !== 'mono') root.style.setProperty('--ex-h', value);
      $$('[data-ex-color]').forEach(s => s.setAttribute('aria-pressed', s.dataset.exColor === String(value)));
    });
  }
  function toggleTheme(from) {
    reveal(from, () => {
      const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = dark ? 'light' : 'dark';
    });
  }

  const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    /* close any open menu when clicking elsewhere */
    $$('[data-ex-menu][aria-expanded="true"]').forEach(t => { if (t !== b) setOpen(t, false); });
    if (!b) return;
    const d = b.dataset;
    if (d.exMenu) setOpen(b, b.getAttribute('aria-expanded') !== 'true');
    if ('exToggle' in d) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); restart(b, 'ex-bump'); }
    const group = b.parentElement.closest('[data-ex-select]');
    if (group && b.parentElement === group) {
      $$(':scope > button', group).forEach(x => x.setAttribute('aria-pressed', x === b));
      pill(group, true);
      if (b.classList.contains('ex-dock-item')) restart(b, 'ex-hop'); else restart(b, 'ex-bump');
    }
    if (d.exToast) toast(d.exToast);
    if (d.exDialog) { const dlg = byId(d.exDialog); dlg.returnValue = ''; dlg.showModal(); }
    if (d.exColor) setColor(d.exColor, b);
    if ('exTheme' in d) toggleTheme(b);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') $$('[data-ex-menu][aria-expanded="true"]').forEach(t => setOpen(t, false));
  });

  /* sliders, waves, loaders, docks */
  const waves = new Set(), loaders = new Set(), seen = new WeakSet();
  const shapes = [[9, .08], [5, .1], [2, .18], [12, .07], [4, .14], [0, 0]];

  function drawWave(svg, phase) {
    const input = byId(svg.dataset.exWave), width = svg.clientWidth;
    if (!width || !input) return;
    const min = +input.min || 0, max = input.max === '' ? 100 : +input.max;
    const end = Math.max(4, (width - 8) * (input.value - min) / (max - min));
    let d = '';
    for (let x = 0; x <= end; x += 2) d += (x ? 'L' : 'M') + (x + 4) + ' ' + (10 + 4 * Math.sin(x / 40 * 2 * Math.PI - phase)).toFixed(2);
    svg.children[0].setAttribute('d', end + 16 < width - 4 ? `M${end + 16} 10H${width - 4}` : '');
    svg.children[1].setAttribute('d', d);
  }
  function drawLoader(svg, t) {
    const s = t / 650, i = Math.floor(s) % shapes.length, f = s % 1, k = f * f * (3 - 2 * f);
    const a = shapes[i], b = shapes[(i + 1) % shapes.length];
    let d = '';
    for (let n = 0; n < 120; n++) {
      const q = n / 120 * 2 * Math.PI, rad = c => 36 * (1 + c[1] * Math.cos(c[0] * q));
      const R = rad(a) * (1 - k) + rad(b) * k, g = q + s * 1.4;
      d += (n ? 'L' : 'M') + (R * Math.cos(g)).toFixed(1) + ' ' + (R * Math.sin(g)).toFixed(1);
    }
    svg.firstElementChild.setAttribute('d', d + 'Z');
  }
  let running = false;
  function frame(t) {
    waves.forEach(w => drawWave(w, still ? 0 : t / 160));
    loaders.forEach(l => drawLoader(l, still ? 0 : t));
    if (still || !(waves.size || loaders.size)) { running = false; return; }
    requestAnimationFrame(frame);
  }
  const start = () => { if (!running) { running = true; requestAnimationFrame(frame); } };

  function slider(input) {
    const min = +input.min || 0, max = input.max === '' ? 100 : +input.max;
    input.style.setProperty('--v', (input.value - min) / (max - min) * 100 + '%');
    if (input.dataset.exOutput) byId(input.dataset.exOutput).textContent = input.value + '%';
    if (still) start();
  }
  document.addEventListener('input', e => { if (e.target.classList.contains('ex-slider')) slider(e.target); });

  function dock(el) {
    const items = $$('.ex-dock-item', el);
    const reset = () => items.forEach(i => i.style.setProperty('--s', 1));
    el.addEventListener('pointermove', e => {
      if (still) return;
      const max = innerWidth < 420 ? .2 : .45;
      items.forEach(i => {
        const r = i.getBoundingClientRect(), x = Math.abs(e.clientX - r.left - r.width / 2);
        i.style.setProperty('--s', (1 + max * Math.cos(Math.min(x / 120, 1) * Math.PI / 2) ** 2).toFixed(3));
      });
    });
    el.addEventListener('pointerleave', reset);
    el.addEventListener('pointercancel', reset);
    el.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') reset(); });
  }

  const observer = new ResizeObserver(entries => {
    entries.forEach(en => pill(en.target.closest('[data-ex-select]'), false));
    if (still) start();
  });

  /* call again after adding new components to the page */
  function init(scope = document) {
    const fresh = s => $$(s, scope).filter(el => !seen.has(el) && seen.add(el));
    fresh('[data-ex-select]').forEach(g => { pill(g, false); observer.observe(g); });
    fresh('.ex-slider').forEach(slider);
    fresh('[data-ex-wave]').forEach(w => waves.add(w));
    fresh('.ex-loader').forEach(l => loaders.add(l));
    fresh('.ex-dock').forEach(dock);
    if (waves.size || loaders.size) start();
  }

  window.Expressive = { init, toast, setColor, toggleTheme };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
  else init();
})();
