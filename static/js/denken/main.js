// 部の公式サイトのログイン（idToken）と、テーマの切り替え。denken-blog から移した
// テーマ切り替え（初期値は head.html のインラインスクリプトで設定済み）
function applyThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  toggle.addEventListener('click', function() {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {}
  });

  // 明示的に選択していない場合のみOSの設定に追従する
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', function(e) {
    let saved = null;
    try {
      saved = localStorage.getItem('theme');
    } catch (err) {}
    if (saved === 'light' || saved === 'dark') return;
    document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
  });
}


// ログインしているときの処理
function applyUserNav() {
  const login = document.getElementById('nav-login');
  // ログイン中は入部の案内は要らない
  document.getElementById('nav-join')?.remove();

  // ナビバーの書き換え
  const loginLink = login.getElementsByTagName('a')[0];
  loginLink.href = '#logout';
  loginLink.addEventListener('click', function(e) {
    e.preventDefault();
    localStorage.removeItem("idToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("displayName");
    // 「GitHubでログイン」（hugo-gh-admin）のトークンも消す
    localStorage.removeItem("blog_token");
    localStorage.removeItem("blog_login");
    try {
      sessionStorage.removeItem("gh_session_token");
    } catch (err) {}
    window.location.reload();
  });
  loginLink.textContent = 'ログアウト';
}



// 全体読み込み後に初期化する
document.addEventListener('DOMContentLoaded', function() {
  applyThemeToggle();

  // 公式サイトのログイン（idToken）と「GitHubでログイン」（hugo-gh-admin の blog_token）のどちらでもログイン中とする
  let ghToken = null;
  try {
    ghToken = sessionStorage.getItem("gh_session_token");
  } catch (err) {}
  if (localStorage.getItem("idToken") || localStorage.getItem("blog_token") || ghToken) {
    applyUserNav();
  }
});
