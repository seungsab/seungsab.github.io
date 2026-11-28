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
  const SCIE_URL = RES_BASE + 'seungsab-DBSIS-paper-tutorials/';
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
      const tag = p.t === 'j' ? `<a class="tag j" href="${SCIE_URL}" target="_blank" rel="noopener" title="SCIE paper tutorials">${TAG[p.t]}</a>` : `<span class="tag ${p.t}">${TAG[p.t]}</span>`;
      const body = p.u ? markMe(p.c).replace(/“([^”]+)”/, `<a class="ptitle" href="${p.u}" target="_blank" rel="noopener">“$1”</a>`) : markMe(p.c);
      html += `<div class="pub">${tag}${body}</div>`;
    }
    $('#pubList').innerHTML = html || '<p class="note">No results.</p>';
  }
  document.querySelectorAll('.chip:not(.chip2)').forEach(b => b.onclick = () => {
    document.querySelectorAll('.chip:not(.chip2)').forEach(x => x.classList.remove('on'));
    b.classList.add('on'); typeFilter = b.dataset.t; renderPubs();
    if (b.dataset.t === 'j') window.open(SCIE_URL, '_blank', 'noopener');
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

  // ---- people (data: assets/js/members.js) ----
  function renderPeople(){
    const hasPhoto = (p) => p.photo && p.photo.trim();
    const card = (p) => {
      const ko = p.ko || p.en, en = p.en || p.ko;
      const ini = (en || '?').trim().charAt(0).toUpperCase();
      const img = hasPhoto(p)
        ? `<img src="${p.photo.startsWith('assets/') || p.photo.startsWith('http') ? p.photo : 'assets/img/members/' + p.photo}" alt="${en}">`
        : `<div class="avatar">${ini}</div>`;
      const sub = (p.topic_ko || p.topic_en) ? `<p class="topic"><span lang="ko">${p.topic_ko || p.topic_en}</span><span lang="en">${p.topic_en || p.topic_ko}</span></p>` : '';
      const mail = p.email ? `<p class="mail"><a href="mailto:${p.email}">${p.email}</a></p>` : '';
      const link = p.link ? `<p class="mail"><a href="${p.link}" target="_blank" rel="noopener">Profile ↗</a></p>` : '';
      return `<div class="card person">${img}<h3><span lang="ko">${ko}</span><span lang="en">${en}</span></h3>${sub}${mail}${link}</div>`;
    };
    $('#peopleList').innerHTML = ROLES.map(r => {
      const list = MEMBERS.filter(p => p.role === r.id && p.active !== false);
      if (!list.length) return '';
      return `<h3 class="sub"><span lang="ko">${r.ko}</span><span lang="en">${r.en}</span> <small>${list.length}</small></h3><div class="grid g4">${list.map(card).join('')}</div>`;
    }).join('');
  }

  // ---- bilingual lists ----
  const bi = (o) => `<span lang="ko">${o.ko}</span><span lang="en">${o.en}</span>`;
  function renderLists(){
    $('#grantList').innerHTML = GRANTS.map(g =>
      `<li><div class="d">${g.period}</div><div>${bi(g)}<div class="meta">${[g.agency, g.pi].filter(Boolean).join(" · ")}</div></div></li>`).join('');
    const dated = (a) => `<li><div class="d">${a.d}</div><div>${bi(a)}</div></li>`;
    $('#actList').innerHTML = ACTIVITIES.map(dated).join('');
    $('#awardList').innerHTML = AWARDS.map(dated).join('');
    $('#techList').innerHTML = TECH.map(dated).join('');
    $('#mediaList').innerHTML = MEDIA.map(m =>
      `<li><div class="d">${m.date}</div><div><a href="${m.u}" target="_blank" rel="noopener">${m.t}</a></div></li>`).join('');
    $('#newsList').innerHTML = NEWS.map(n => `<li><div class="d">${n.date}</div><div>${bi(n)}</div></li>`).join('');
  }

  // ---- overview slide viewer ----
  const SLIDES = [
    { src: 'assets/img/slide1.jpg', ko: '연구실 소개', en: 'Lab introduction' },
    { src: 'assets/img/slide2.jpg', ko: '관심 연구', en: 'Research interests' },
    { src: 'assets/img/slide3.jpg', ko: '연구 내용', en: 'Research content' },
  ];
  let cur = 0;
  function showSlide(i){
    cur = (i + SLIDES.length) % SLIDES.length;
    const s = SLIDES[cur];
    $('#vImg').src = s.src; $('#vImg').alt = s.ko + ' / ' + s.en;
    $('#vCap').innerHTML = `<span lang="ko">${cur + 1} / ${SLIDES.length} · ${s.ko}</span><span lang="en">${cur + 1} / ${SLIDES.length} · ${s.en}</span>`;
    document.querySelectorAll('#thumbs button').forEach((b, k) => b.classList.toggle('on', k === cur));
  }
  $('#viewer .prev').onclick = () => showSlide(cur - 1);
  $('#viewer .next').onclick = () => showSlide(cur + 1);
  document.querySelectorAll('#thumbs button').forEach(b => b.onclick = () => showSlide(+b.dataset.i));
  $('#vImg').onclick = () => { $('#lbImg').src = SLIDES[cur].src; $('#lb').classList.add('open'); };
  $('#lb').onclick = () => $('#lb').classList.remove('open');
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') $('#lb').classList.remove('open');
    if ($('#lb').classList.contains('open')) { if (e.key === 'ArrowRight') { showSlide(cur + 1); $('#lbImg').src = SLIDES[cur].src; } if (e.key === 'ArrowLeft') { showSlide(cur - 1); $('#lbImg').src = SLIDES[cur].src; } }
  });
  showSlide(0);
  document.querySelectorAll('img.zoom').forEach(im => im.onclick = () => { $('#lbImg').src = im.src; $('#lb').classList.add('open'); });

  renderLists();
  renderPeople();
  renderPubs();
  renderRes();
})();
