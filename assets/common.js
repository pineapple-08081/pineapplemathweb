// 鳳梨老師的數學小教室：各頁共用的互動（黑板模式、選單、照片放大、資源列）
(function(){
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ext = url => /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : '';

  /* ---------- 白紙／黑板 ---------- */
  const dark = () => (root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const themeBtn = $('themeBtn');
  const paintTheme = () => { if (themeBtn){ themeBtn.textContent = dark() ? '白紙' : '黑板'; themeBtn.setAttribute('aria-label', dark() ? '切換成白紙（淺色）' : '切換成黑板（深色）'); } };
  paintTheme();
  if (themeBtn) themeBtn.addEventListener('click', () => {
    root.dataset.theme = dark() ? 'light' : 'dark';
    try { localStorage.setItem('pm-theme', root.dataset.theme); } catch(e){}
    paintTheme();
  });

  /* ---------- 手機選單 ---------- */
  const menuBtn = $('menuBtn'), menu = $('menu');
  function setMenu(open){
    if (!menu || !menuBtn) return;
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
  }
  if (menuBtn) menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  if (menu) menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu && menu.classList.contains('open')){ setMenu(false); menuBtn.focus(); } });
  document.addEventListener('click', e => { if (menu && menu.classList.contains('open') && !e.target.closest('#nav')) setMenu(false); });
  const year = $('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 資源列（首頁填空題、資源專區共用） ---------- */
  // hit(text)：把搜尋字標起來；沒有搜尋時就是一般文字
  function resourceRow(r, hit = esc){
    const links = (r.links || []).map(l => `<a href="${esc(l.url)}"${ext(l.url)}>${esc(l.label)}${l.kind ? `<small>${esc(l.kind)}</small>` : ''}</a>`);
    if (r.post) links.push(`<a href="articles.html#post=${encodeURIComponent(r.post)}">看介紹文</a>`);
    return `<li class="res" id="r-${esc(r.id)}">
      <div><h3>${hit(r.title)}</h3><p>${hit(r.desc)}</p></div>
      <div class="lv">${esc(r.level)}</div>
      <div class="acts">${links.join('')}</div>
    </li>`;
  }

  /* ---------- 照片放大 ---------- */
  const ICON = { x: 'M6 6l12 12M18 6L6 18', prev: 'M15 18l-6-6 6-6', next: 'M9 18l6-6-6-6' };
  const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;
  let lb = null, lbList = [], lbIdx = 0;
  function show(i){
    lbIdx = (i + lbList.length) % lbList.length;
    const p = lbList[lbIdx], img = lb.querySelector('img');
    img.removeAttribute('src'); img.src = p.src; // 先清掉舊圖，說明和照片才不會對不上
    img.alt = p.alt || p.caption || '';
    lb.querySelector('figcaption').textContent = p.caption || '';
    lb.querySelector('.lb-prev').hidden = lb.querySelector('.lb-next').hidden = lbList.length < 2;
  }
  function openLightbox(list, i){
    if (!lb){
      lb = document.createElement('dialog');
      lb.className = 'lightbox';
      lb.setAttribute('aria-label', '放大照片');
      lb.innerHTML = `<figure><img alt=""><figcaption></figcaption></figure>
        <button class="icon-btn lb-prev" type="button" aria-label="上一張">${icon('prev')}</button>
        <button class="icon-btn lb-next" type="button" aria-label="下一張">${icon('next')}</button>
        <button class="icon-btn lb-close" type="button" aria-label="關閉">${icon('x')}</button>`;
      document.body.appendChild(lb);
      lb.querySelector('.lb-close').onclick = () => lb.close();
      lb.querySelector('.lb-prev').onclick = () => show(lbIdx - 1);
      lb.querySelector('.lb-next').onclick = () => show(lbIdx + 1);
      lb.addEventListener('click', e => { if (e.target === lb || e.target.tagName === 'FIGURE') lb.close(); });
      lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(lbIdx - 1); if (e.key === 'ArrowRight') show(lbIdx + 1); });
    }
    lbList = list;
    show(i);
    if (!lb.open) lb.showModal();
  }
  function renderGallery(el, photos){
    // size: "strip" 是細長的截圖，縮小排在最後
    const strip = p => p.size === 'strip';
    const list = (photos || []).filter(p => p && p.src).sort((a, b) => strip(a) - strip(b));
    el.innerHTML = list.map((p, i) => `<button class="snap${strip(p) ? ' strip' : ''}" type="button" data-i="${i}" aria-label="放大照片：${esc(p.caption || '')}">
        <img src="${esc(p.src)}" alt="${esc(p.alt || p.caption || '')}" loading="lazy">${p.caption ? `<span class="cap">${esc(p.caption)}</span>` : ''}
      </button>`).join('');
    el.onclick = e => { const b = e.target.closest('[data-i]'); if (b) openLightbox(list, +b.dataset.i); };
  }

  window.PM = { esc, ext, reduce, icon, resourceRow, renderGallery, openLightbox };
})();
