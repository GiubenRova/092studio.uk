(() => {
  const panel = document.querySelector('#project-panel');
  const content = document.querySelector('#panel-content');
  const main = document.querySelector('#main');
  const sidebar = document.querySelector('.sidebar');
  const share = document.querySelector('#copy-project');
  const status = document.querySelector('#panel-status');
  let trigger, scroll, active, request, pendingHash, closeTimer;
  const projectURL = url => url.origin === location.origin && /\/work\/[\w-]+\.html$/.test(url.pathname) && !url.pathname.endsWith('/template.html');
  function closeVisual() {
    if (!active) return;
    request?.abort(); active = null;
    panel.classList.remove('open'); panel.inert = true;
    main.inert = false; sidebar.inert = false;
    document.documentElement.classList.remove('panel-active');
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => { if (!active) { panel.hidden = true; content.replaceChildren(); } }, 260);
    window.studioRestoringScroll = true;
    window.scrollTo(0, scroll || 0);
    requestAnimationFrame(() => { if (!active && !pendingHash && document.querySelector("#work")?.hidden === false) window.scrollTo(0, scroll || 0); window.studioRestoringScroll = false; });
    if (trigger?.isConnected) trigger.focus({preventScroll:true});
    document.title = '092 Studio — Selected Work';
  }
  async function show(url) {
    request?.abort(); request = new AbortController(); const signal = request.signal;
    active = url.href; clearTimeout(closeTimer);
    content.textContent = 'Loading project…'; share.disabled = true; share.textContent = 'Share link ↗'; status.textContent = '';
    panel.hidden = false; panel.inert = false; main.inert = true;
    sidebar.inert = matchMedia('(max-width:620px)').matches;
    document.documentElement.classList.add('panel-active');
    panel.scrollTop = 0; panel.getBoundingClientRect(); panel.classList.add('open');
    panel.querySelector('[data-close-panel]').focus({preventScroll:true});
    try {
      const res = await fetch(url, {signal}); if (!res.ok) throw Error('Project unavailable');
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      const article = doc.querySelector('article.case'); if (!article) throw Error('No case study');
      article.querySelector(':scope > .case-back')?.remove();
      // Resolve relative assets and links against the original standalone page.
      article.querySelectorAll('[src],[href],[poster]').forEach(el => {
        for (const attr of ['src','href','poster']) if (el.hasAttribute(attr)) {
          const value = el.getAttribute(attr); if (value && !value.startsWith('#')) el.setAttribute(attr,new URL(value,res.url).href);
        }
      });
      article.querySelectorAll('.case-end .case-back').forEach(a => a.dataset.closePanel = '');
      if (signal.aborted) return;
      content.replaceChildren(article); document.title = doc.title; share.disabled = false;
    } catch(err) { if (!signal.aborted) location.assign(url.href); }
  }
  function close() { if (!active) return; history.back(); }
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (e.target.closest('[data-close-panel]')) { e.preventDefault(); close(); return; }
    const a = e.target.closest('a[href]'); if (!a || a.target || a.hasAttribute('download')) return;
    if (active && sidebar.contains(a)) { e.preventDefault(); pendingHash = a.hash || '#work'; close(); return; }
    const url = new URL(a.href); if (!projectURL(url)) return;
    e.preventDefault(); if (!active) { trigger = a; scroll = window.scrollY; }
    history.pushState({studioProject:true}, '', url.href); show(url);
  });
  window.addEventListener('popstate', () => {
    if (history.state?.studioProject) { if (!active) scroll = window.scrollY; show(new URL(location.href)); }
    else { closeVisual(); if (pendingHash) { const hash = pendingHash; pendingHash = null; if(location.hash !== hash) location.hash = hash; } }
  });
  document.addEventListener('keydown', e => { if(active && e.key === 'Escape') { e.preventDefault(); close(); } });
  matchMedia('(max-width:620px)').addEventListener('change', e => { if(active) sidebar.inert = e.matches; });
  share.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(active); share.textContent = 'Link copied ✓'; status.textContent = 'Project link copied'; }
    catch { window.prompt('Copy this project link:', active); }
  });
})();
