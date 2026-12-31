(() => {
  const root = document.documentElement, btn = document.getElementById('theme');
  const modes = ['auto', 'light', 'dark'];
  let m = 'auto';
  try { m = localStorage.getItem('theme') || 'auto'; } catch (e) {}
  const next = () => modes[(modes.indexOf(m) + 1) % 3];
  const apply = () => {
    m === 'auto' ? root.removeAttribute('data-theme') : root.setAttribute('data-theme', m);
    btn.textContent = 'theme: ' + m;
    btn.setAttribute('aria-label', 'Color theme: ' + m + '. Activate to switch to ' + next() + '.');
  };
  btn.onclick = () => {
    m = next();
    try {
      m === 'auto' ? localStorage.removeItem('theme') : localStorage.setItem('theme', m);
    } catch (e) {}
    apply();
  };
  apply();

  const LANG_COLORS = {
    JavaScript:'#f1e05a', TypeScript:'#3178c6', Python:'#3572A5', Go:'#00ADD8',
    Rust:'#dea584', C:'#555', 'C++':'#f34b7d', 'C#':'#178600', Java:'#b07219',
    Ruby:'#701516', PHP:'#4F5D95', Shell:'#89e051', HTML:'#e34c26', CSS:'#563d7c',
    Vue:'#41b883', Svelte:'#ff3e00', Kotlin:'#A97BFF', Swift:'#F05138', Dart:'#00B4AB'
  };

  const ul = document.getElementById('repos');
  const fsec = document.getElementById('featured-wrap');
  const ful = document.getElementById('featured');
  const search = document.getElementById('search');
  const updated = document.getElementById('updated');
  const status = document.getElementById('status');
  let allRepos = [];

  const msg = text => {
    const li = document.createElement('li');
    li.className = 'msg'; li.textContent = text;
    return li;
  };

  const meta = r => {
    const s = document.createElement('small');
    if (r.language) {
      const d = document.createElement('span');
      d.className = 'dot'; d.setAttribute('aria-hidden', 'true');
      d.style.background = LANG_COLORS[r.language] || '#999';
      s.append(d, r.language);
    }
    if (r.stargazers_count) {
      if (r.language) s.append(' · ');
      const st = document.createElement('span');
      st.setAttribute('aria-hidden', 'true');
      st.textContent = '★ ' + r.stargazers_count;
      const sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = r.stargazers_count + (r.stargazers_count === 1 ? ' star' : ' stars');
      s.append(st, sr);
    }
    return s;
  };

  const card = r => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = r.html_url; a.textContent = r.name; a.rel = 'noopener noreferrer';
    const p = document.createElement('p');
    p.textContent = r.description || 'No description.';
    li.append(a, p, meta(r));
    return li;
  };

  const safeImg = p => typeof p === 'string' && /^images\/[\w.\-\/]+$/.test(p);

  const heroCard = h => {
    const li = document.createElement('li');
    li.className = 'hero';
    const img = document.createElement('img');
    img.src = h.image; img.alt = h.alt || '';
    img.width = 1200; img.height = 600; img.decoding = 'async';
    const body = document.createElement('div');
    body.className = 'body';
    const a = document.createElement('a');
    a.className = 'stretch';
    a.href = h.html_url; a.textContent = h.name; a.rel = 'noopener noreferrer';
    const p = document.createElement('p');
    p.textContent = h.description || 'No description.';
    body.append(a, p, meta(h));
    li.append(img, body);
    return li;
  };

  const filter = () => {
    const q = search.value.trim().toLowerCase();
    const vis = allRepos.filter(r =>
      !q || r.name.toLowerCase().includes(q) || (r.language || '').toLowerCase().includes(q));
    ul.replaceChildren(...(vis.length ? vis.map(card) : [msg(allRepos.length ? 'No matching projects.' : 'No public projects yet.')]));
    status.textContent = q
      ? vis.length + ' of ' + allRepos.length + ' projects shown'
      : allRepos.length + ' projects';
  };
  search.oninput = filter;

  ul.replaceChildren(msg('Loading…'));

  fetch('repos.json')
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      allRepos = data.repos || [];
      const hero = data.hero && safeImg(data.hero.image) ? data.hero : null;
      if (data.generated_at) {
        updated.textContent = 'Updated: ' + new Date(data.generated_at)
          .toLocaleDateString(undefined, {year:'numeric', month:'short', day:'numeric'});
      }
      const names = data.featured || [];
      const feat = allRepos.filter(r => names.includes(r.name) && !(hero && r.name === hero.name));
      const items = [];
      if (hero) items.push(heroCard(hero));
      feat.forEach(r => items.push(card(r)));
      if (items.length) { fsec.hidden = false; ful.replaceChildren(...items); }
      filter();
    })
    .catch(() => { ul.replaceChildren(msg('Could not load projects.')); status.textContent = 'Could not load projects.'; });
})();
