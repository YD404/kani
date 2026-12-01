'use strict';

// 共通初期化（1本化）
// 各処理は対象要素があるページでのみ動作する
document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initFooter();
  initSlideshow();
  initLoading();
  initBrowserWarning();
});

// メニューテンプレートの読み込み（各ページのインラインスクリプトを集約）
function initMenu() {
  const container = document.getElementById('menu-container');
  if (!container) return;

  fetch('html/menu-template.html')
    .then((response) => {
      if (!response.ok) throw new Error(`menu template: ${response.status}`);
      return response.text();
    })
    .then((html) => {
      container.innerHTML = html;
    })
    .catch(() => {
      // テンプレートが読めない場合もページ本体は表示する
      container.innerHTML = '';
    });
}

// フッターの挿入
function initFooter() {
  const container = document.getElementById('footer-container');
  if (!container) return;

  container.innerHTML = `
    <footer class="footer-container">
      <div class="left-content">
        <p class="footer-text">カニ娘（蟹ヶ谷　ムサコ）© 立花左伝,404_YD　All Rights Reserved.</p>
      </div>
      <div class="right-content">
        <p class="footer-text">
          このサイトはPC版Firefoxでの表示を推奨しています。<br>
          <a href="https://www.mozilla.org/ja/firefox/new/">Mozillaから高速、プライベート、無料の Firefox ブラウザーを今すぐダウンロード</a>
        </p>
      </div>
    </footer>`;
}

// メインビジュアルのスライド切り替え（index のみ）
function initSlideshow() {
  const slides = document.querySelectorAll('.slide');
  if (slides.length < 2) return;

  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 3000);
}

// ローディング表示の切り替え（index のみ）
function initLoading() {
  const loading = document.getElementById('loading-container');
  const content = document.getElementById('site-content');
  if (!loading || !content) return;

  const show = () => {
    loading.style.display = 'none';
    content.style.display = 'block';
  };

  if (document.readyState === 'complete') {
    show();
  } else {
    window.addEventListener('load', show, { once: true });
  }
}

// Safari向け警告（要素がある場合のみ。現行ページでは未設置）
function initBrowserWarning() {
  const warning = document.getElementById('browser-warning');
  if (!warning) return;

  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  if (isSafari) warning.style.display = 'block';
}
