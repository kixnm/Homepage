/*
 * AREW サイト共通スクリプト
 *
 * ▼ 毎年の更新で編集するのはこの SITE 設定だけです ▼
 *   - currentYear : トップページで「今年のAREW」として扱う年
 *   - workshops   : 開催一覧（新しい年を先頭に追加）
 * ここに書いた内容から「Past workshop」のドロップダウン、
 * モバイルメニュー、過去の開催ページの一覧が自動生成されます。
 */
const SITE = {
  currentYear: 2027,
  workshops: [
    { year: 2027, no: 5, place: '未定' },
    { year: 2026, no: 4, place: '広島県尾道市' },
    { year: 2025, no: 3, place: '沖縄県那覇市' },
    { year: 2024, no: 2, place: '京都産業大学' },
    { year: 2023, no: 1, place: '日本大学' },
  ],
};

(() => {
  // このスクリプト (js/site.js) の位置からサイトのルートを求める
  const root = new URL('../', document.currentScript.src);
  const yearUrl = (year) => new URL(`workshop/${year}/home.html`, root).href;
  const past = SITE.workshops.filter((w) => w.year !== SITE.currentYear);

  const link = (href, text, className) => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    a.className = className;
    return a;
  };

  // PC ナビ: Past workshop ドロップダウン
  document.querySelectorAll('[data-workshop-list]').forEach((menu) => {
    past.forEach((w) => {
      menu.appendChild(link(yearUrl(w.year), `第${w.no}回(${w.year})`, 'dropdown__item'));
    });
  });

  // モバイルナビ: PC ナビのリンク + 過去の開催
  const mobileNav = document.getElementById('mobileNav');
  if (mobileNav) {
    document.querySelectorAll('.nav--pc > a.nav__link').forEach((a) => {
      mobileNav.appendChild(link(a.href, a.textContent.trim(), 'nav__link'));
    });
    past.forEach((w) => {
      mobileNav.appendChild(link(yearUrl(w.year), `第${w.no}回(${w.year})`, 'nav__link'));
    });
  }

  // 過去の開催ページの一覧
  document.querySelectorAll('[data-past-list]').forEach((ul) => {
    past.forEach((w) => {
      const li = document.createElement('li');
      li.append(`第${w.no}回AREW@${w.place}で開催しました。 `);
      li.appendChild(link(yearUrl(w.year), '詳細', ''));
      ul.appendChild(li);
    });
  });

  // ハンバーガーメニュー
  const btn = document.getElementById('hamburger');
  btn?.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });

  // ドロップダウン
  const toggle = document.querySelector('.dropdown__toggle');
  const menu = document.querySelector('.dropdown__menu');
  toggle?.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown')) {
      menu?.classList.remove('is-open');
      toggle?.setAttribute('aria-expanded', 'false');
    }
  });
})();
