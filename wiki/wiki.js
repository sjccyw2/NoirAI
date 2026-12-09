// The case wiki's few moving parts. Every page reads fine without this file.
(() => {
  // On a phone the list of cases starts folded away.
  const menu = document.querySelector('.rail-menu');
  if (menu && matchMedia('(max-width: 52rem)').matches) menu.removeAttribute('open');

  // The rail marks the section being read.
  const links = [...document.querySelectorAll('.rail-sections a')];
  if (links.length && 'IntersectionObserver' in window) {
    const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const seen = new Set();
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id));
        const first = [...byId.keys()].find((id) => seen.has(id));
        if (first) for (const [id, a] of byId) a.classList.toggle('on', id === first);
      },
      { rootMargin: '-10% 0px -55% 0px' },
    );
    for (const id of byId.keys()) {
      const s = document.getElementById(id);
      if (s) watch.observe(s);
    }
  }

  // The sacred timeline: follow one suspect through the night.
  const table = document.querySelector('.sacred');
  const buttons = [...document.querySelectorAll('.follow button')];
  const follow = (id) => {
    if (!table) return;
    if (id) table.dataset.follow = id;
    else delete table.dataset.follow;
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.follow === id));
    for (const row of table.tBodies[0].rows) row.classList.toggle('off', !!id && !row.dataset.w.split(' ').includes(id));
    for (const cell of table.querySelectorAll('.mark')) cell.classList.toggle('lit', !!id && cell.dataset.s === id);
  };
  for (const b of buttons) b.addEventListener('click', () => follow(b.dataset.follow));
  for (const head of document.querySelectorAll('.sacred .who-col')) {
    head.style.cursor = 'pointer';
    head.addEventListener('click', () => follow(table.dataset.follow === head.dataset.s ? '' : head.dataset.s));
  }

  // The index: the killers' names stay covered until asked for, and the choice is remembered.
  const spoil = document.getElementById('spoil');
  if (spoil) {
    const KEY = 'five-liars.wiki.spoiled';
    const set = (on) => {
      document.body.classList.toggle('spoiled', on);
      spoil.setAttribute('aria-pressed', String(on));
      spoil.textContent = on ? 'Cover who did it' : 'Show who did it';
    };
    let stored = false;
    try {
      stored = localStorage.getItem(KEY) === '1';
    } catch {}
    set(stored);
    spoil.addEventListener('click', () => {
      const on = !document.body.classList.contains('spoiled');
      set(on);
      try {
        localStorage.setItem(KEY, on ? '1' : '0');
      } catch {}
    });
  }

  // The index: find a person.
  const find = document.getElementById('find');
  if (find) {
    const rows = [...document.querySelectorAll('.people tbody tr')];
    const none = document.getElementById('find-none');
    find.addEventListener('input', () => {
      const words = find.value.toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const row of rows) {
        const hit = words.every((w) => row.dataset.find.includes(w));
        row.hidden = !hit;
        if (hit) shown++;
      }
      none.hidden = shown > 0;
    });
  }
})();
