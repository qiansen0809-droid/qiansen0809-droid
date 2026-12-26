'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const html = document.documentElement;
  const language = $('#language-toggle');
  const theme = $('#theme');
  const menu = $('#menu');
  const nav = $('#navigation');
  const meta = $('meta[name="description"]');
  const original = {title: document.title, description: meta.content};
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(a => $(a.hash));
  const small = matchMedia('(max-width: 780px)');

  function markSection() {
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= $('header').offsetHeight + 60) current = i;
    });
    if (end) current = sections.length - 1;
    links.forEach((link, index) => {
      if (current === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function updateLabels() {
    const zh = html.lang === 'zh-CN';
    document.title = zh ? '钱森 Qian Sen · 河海大学' : original.title;
    meta.content = zh ? '钱森，河海大学计算机科学与技术专业本科生。研究 KV Cache 预算分配、AI4AI 推理部署评测和开源软件发布。' : original.description;
    language.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
    nav.setAttribute('aria-label', zh ? '主导航' : 'Main navigation');
    menu.setAttribute('aria-label', zh ? '导航菜单' : 'Navigation menu');
    theme.setAttribute('aria-label', zh ? '深色模式' : 'Dark mode');
    theme.setAttribute('aria-pressed', String(html.dataset.theme === 'dark'));
    $('meta[name="theme-color"]').content = html.dataset.theme === 'dark' ? '#0d1928' : '#fafbfd';
  }
  language.addEventListener('click', () => {
    const url = new URL(location.href);
    const active = sections[links.findIndex(link => link.hasAttribute('aria-current'))];
    const before = active?.getBoundingClientRect().top;
    if (html.lang === 'en') {
      html.lang = 'zh-CN';
      url.searchParams.set('lang', 'zh');
    } else {
      html.lang = 'en';
      url.searchParams.delete('lang');
    }
    try { history.replaceState(history.state, '', url); } catch { /* Local preview. */ }
    updateLabels();
    if (active) scrollBy({top:active.getBoundingClientRect().top - before, behavior:'instant'});
    markSection();
  });
  theme.addEventListener('click', () => {
    html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('qs-theme', html.dataset.theme); } catch { /* Private browsing. */ }
    updateLabels();
  });
  function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    showMenu(open);
    if (open) links[0].focus({preventScroll:true});
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) showMenu(false);
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('header')) showMenu(false);
  });
  small.addEventListener('change', () => showMenu(false));
  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { markSection(); pending = false; });
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  $('#education').addEventListener('toggle', schedule);
  $('#year').textContent = new Date().getFullYear();
  updateLabels();
  markSection();
})();
