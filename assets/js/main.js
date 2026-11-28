(function(){
  const root = document.documentElement;
  const $ = (s) => document.querySelector(s);
  const safe = (fn) => { try { fn(); } catch (e) {} };

  // ---- language / theme ----
  $('#langBtn').onclick = () => {
    const next = root.lang === 'ko' ? 'en' : 'ko';
    root.lang = next; safe(() => localStorage.setItem('lang', next));
    renderLists();
  };
  $('#themeBtn').onclick = () => {
    const dark = getComputedStyle(root).getPropertyValue('--bg').trim() !== '#ffffff';
    const next = dark ? 'light' : 'dark';
    root.dataset.theme = next; safe(() => localStorage.setItem('theme', next));
  };
  $('#yr').textContent = new Date().getFullYear();

  // ---- publications ----
  let typeFilter = 'all', query = '';
  const TAG = { j: 'SCI(E)', d: 'KR', p: 'Patent' };
  const markMe = (c) => c.replace(/S\.S\. Jin(\*?)/g, '<span class="me">S.S. Jin$1</span>');
  const yearOrder = (y) => (y === 'Under review' ? 9999 : y);

  function renderPubs(){
    const items = PUBS.filter(p => (typeFilter === 'all' || p.t === typeFilter) &&
      (!query || (p.c + ' ' + p.y).toLowerCase().includes(query)));
    items.sort((a, b) => yearOrder(b.y) - yearOrder(a.y));
    let html = '', last = null;
    for (const p of items) {
      if (p.y !== last) { html += `<div class="yr">${p.y}</div>`; last = p.y; }
      html += `<div class="pub"><span class="tag ${p.t}">${TAG[p.t]}</span>${markMe(p.c)}</div>`;
    }
    $('#pubList').innerHTML = html || '<p class="note">No results.</p>';
    $('#pubCount').textContent = items.length + ' items';
  }
  document.querySelectorAll('.chip:not(.chip2)').forEach(b => b.onclick = () => {
    document.querySelectorAll('.chip:not(.chip2)').forEach(x => x.classList.remove('on'));
    b.classList.add('on'); typeFilter = b.dataset.t; renderPubs();
  });
  $('#q').oninput = (e) => { query = e.target.value.trim().toLowerCase(); renderPubs(); };

  // ---- resources ----
  const CATS = { r: ['연구자료', 'Research'], u: ['학부 강의', 'Undergraduate'], g: ['대학원 강의', 'Graduate'] };
  let resFilter = 'all';
  function renderRes(){
    $('#resList').innerHTML = RESOURCES.filter(r => resFilter === 'all' || r.cat === resFilter).map(r =>
      `<a class="card res" href="${RES_BASE}${r.repo}/" target="_blank" rel="noopener">
         <span class="pill"><span lang="ko">${CATS[r.cat][0]}</span><span lang="en">${CATS[r.cat][1]}</span></span>
         <h3><span lang="ko">${r.ko}</span><span lang="en">${r.en}</span></h3>
         <p><span lang="ko">${r.dko}</span><span lang="en">${r.den}</span></p>
         <span class="go">Open ↗</span></a>`).join('');
  }
  document.querySelectorAll('.chip2').forEach(b => b.onclick = () => {
    document.querySelectorAll('.chip2').forEach(x => x.classList.remove('on'));
    b.classList.add('on'); resFilter = b.dataset.c; renderRes();
  });

  // ---- bilingual lists ----
  const bi = (o) => `<span lang="ko">${o.ko}</span><span lang="en">${o.en}</span>`;
  function renderLists(){
    $('#grantList').innerHTML = GRANTS.map(g =>
      `<li><div class="d">${g.period}</div><div>${bi(g)}<div class="meta">${g.agency} · ${g.pi}</div></div></li>`).join('');
    $('#actList').innerHTML = ACTIVITIES.map(a => `<li style="grid-template-columns:1fr">${bi(a)}</li>`).join('');
    $('#mediaList').innerHTML = MEDIA.map(m =>
      `<li><div class="d">${m.date}</div><div><a href="${m.u}" target="_blank" rel="noopener">${m.t}</a></div></li>`).join('');
    $('#newsList').innerHTML = NEWS.map(n => `<li><div class="d">${n.date}</div><div>${bi(n)}</div></li>`).join('');
  }

  renderLists();
  renderPubs();
  renderRes();
})();
