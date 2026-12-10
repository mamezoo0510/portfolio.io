// 作品ページへ移るとき、一瞬だけ「N0W L0ADING」を見せてから移動する
(function () {
  var WAIT = 700; // 待つ時間（ミリ秒）。長くしたいときはここを変える
  var box = document.createElement('div');
  box.id = 'loader';
  box.hidden = true;
  box.innerHTML = '<i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i><i class="cloud c4"></i><div class="ld-t">N0W L0ADING</div><div class="ld-bar">' + '<i></i>'.repeat(8) + '</div>';
  document.body.appendChild(box);
  var cells = box.querySelectorAll('.ld-bar i');

  window.showLoader = function (done) {
    box.hidden = false;
    cells.forEach(function (c) { c.classList.remove('on'); });
    var n = 0;
    var t = setInterval(function () {
      if (n < cells.length) cells[n++].classList.add('on');
    }, WAIT / cells.length);
    setTimeout(function () {
      clearInterval(t);
      done();
      setTimeout(function () { box.hidden = true; }, 300);
    }, WAIT);
  };

  // 上のメニュー（F3ATUR3D / GALL3RY / A60UT）を押したら、太陽がぴょんと出てくるか、猫が植木鉢を落とす（かわりばんこ）
  var NEKO = 1300; // 太陽・猫の時間（ミリ秒）
  var nk = document.createElement('div');
  nk.id = 'neko';
  nk.hidden = true;
  var SCENES = [
    // にっこにこの太陽が上からぴょん
    '<div class="taiyo"></div><div class="boom">ニッコーーー!!</div>',
    // 窓辺の猫が植木鉢を落とす
    '<div class="scene"><div class="win"></div><div class="sill"></div><div class="cat"></div><div class="pot"></div></div><div class="boom">ガシャーン!!</div>'
  ];
  document.body.appendChild(nk);

  function showNeko(done) {
    // 押すたびに、太陽と猫がかわりばんこに出る
    var n = 0;
    try { n = (+sessionStorage.getItem('scene') || 0) % SCENES.length; sessionStorage.setItem('scene', n + 1); } catch (e) { n = Math.floor(Math.random() * SCENES.length); }
    nk.innerHTML = SCENES[n];
    nk.classList.remove('go');
    nk.hidden = false;
    void nk.offsetWidth; // 何回押しても最初から
    nk.classList.add('go');
    setTimeout(function () {
      done();
      setTimeout(function () { nk.hidden = true; nk.classList.remove('go'); }, 300);
    }, NEKO);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    var href = a.getAttribute('href') || '';
    if (a.classList.contains('nav-link')) {
      e.preventDefault();
      showNeko(function () { inside = true; location.href = a.href; });
      return;
    }
    if (!/\/work\//.test(href)) return;
    e.preventDefault();
    window.showLoader(function () { inside = true; location.href = a.href; });
  });

  // 戻るボタンを押したら、トイレの水が流れるみたいに「ジャー」としてから戻る
  var FLUSH = 1300; // 流れる時間（ミリ秒）
  var fl = document.createElement('div');
  fl.id = 'flush';
  fl.hidden = true;
  fl.innerHTML = '<div class="toilet"><div class="water"><div class="uzu"></div><div class="unchi"></div></div><div class="body"></div><div class="lever"></div></div><div>ジャーーー</div>';
  document.body.appendChild(fl);
  var inside = false; // このサイトのボタンで移動したかどうか

  function flush(done) {
    fl.querySelectorAll('.water, .uzu, .unchi, .lever').forEach(function (el) {
      el.style.animation = 'none';
      void el.offsetWidth; // 何回でも最初から流れるように
      el.style.animation = '';
    });
    fl.hidden = false;
    setTimeout(function () {
      if (done) done();
      setTimeout(function () { fl.hidden = true; }, done ? 300 : 0);
    }, FLUSH);
  }

  document.querySelectorAll('#back-btn').forEach(function (btn) {
    var go = btn.onclick;
    btn.onclick = null;
    btn.addEventListener('click', function () {
      flush(function () {
        inside = true;
        try { sessionStorage.setItem('flushed', '1'); } catch (e) {}
        if (go) go.call(btn); else history.back();
      });
    });
  });

  // ブラウザの「戻る」で戻ってきたときも、表示されたページで「ジャーーー」を流す
  // （ブラウザの戻るは押した瞬間には割り込めないので、戻った先で流す）
  window.addEventListener('pageshow', function (e) {
    box.hidden = true;
    nk.hidden = true;
    fl.hidden = true;
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    var back = e.persisted || (nav && nav.type === 'back_forward');
    var already = false;
    try { already = sessionStorage.getItem('flushed') === '1'; sessionStorage.removeItem('flushed'); } catch (err) {}
    if (back && !already) flush();
  });

  // ページ内で切り替わる場合（プレビュー用）
  window.addEventListener('hashchange', function () {
    if (inside) { inside = false; return; }
    flush();
  });
})();
