// A60UT：年代ごとのVHSテープ → デッキに入れる読み込み → テレビとリモコンで作品を見る
(function () {
  var root = document.getElementById('vhs');
  if (!root) return;
  var data = {};
  try { data = JSON.parse(document.getElementById('vhs-data').textContent); } catch (e) {}
  var tapes = root.querySelector('.tapes');
  var hint = root.querySelector('.vhs-hint');
  var room = root.querySelector('.tv-room');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function embedUrl(u) {
    if (!u) return '';
    return u.replace('watch?v=', 'embed/').replace('youtu.be/', 'www.youtube.com/embed/');
  }

  // --- テープを入れる読み込み（上から見たデッキと手） ---
  var LOAD = 2000;
  var ov = document.createElement('div');
  ov.id = 'vcr-load';
  ov.hidden = true;
  ov.innerHTML = '<div class="table"><div class="deck"><span class="disp">▶ PLAY</span><i class="led"></i></div>' +
    '<div class="tape-obj"><span></span></div><div class="te"></div></div>' +
    '<div class="ld-t">N0W L0ADING</div><div class="ld-bar">' + '<i></i>'.repeat(8) + '</div>';
  document.body.appendChild(ov);

  function insertTape(year, done, out) {
    if (still) return done();
    ov.querySelector('.tape-obj span').textContent = year;
    ov.querySelector('.disp').textContent = out ? '⏏ EJECT' : '▶ PLAY';
    ov.classList.remove('go', 'out');
    if (out) ov.classList.add('out');
    ov.hidden = false;
    void ov.offsetWidth;
    ov.classList.add('go');
    var cs = ov.querySelectorAll('.ld-bar i'), n = 0;
    cs.forEach(function (c) { c.classList.remove('on'); });
    var t = setInterval(function () { if (n < cs.length) cs[n++].classList.add('on'); else clearInterval(t); }, LOAD / cs.length);
    setTimeout(function () {
      done();
      setTimeout(function () { ov.hidden = true; ov.classList.remove('go', 'out'); }, 250);
    }, LOAD);
  }

  // --- テレビの部屋 ---
  var list = [], ch = 0, year = '';
  function buildRoom() {
    room.innerHTML =
      '<div class="tv-top"><span class="tv-year"></span><button class="eject" type="button">⏏ テープを出す</button></div>' +
      '<div class="tv-wrap"><i class="tv-ant"></i><div class="tv"><div class="tv-screen"><div class="tv-pic"></div><canvas class="tv-noise" width="96" height="72"></canvas><div class="tv-osd"></div></div>' +
      '<div class="tv-side"><span class="ch">01</span><i></i><i></i><span class="grill"></span></div></div></div>' +
      '<div class="remote" aria-label="リモコン"><div class="rimokon"><i class="rled"></i>' +
      '<button type="button" class="rc-up" aria-label="前のチャンネル">▲</button>' +
      '<button type="button" class="rc-down" aria-label="次のチャンネル">▼</button></div><div class="rte"></div></div>' +
      '<div class="tv-below"><ol class="tv-list"></ol></div>';
    room.querySelector('.eject').addEventListener('click', eject);
    room.querySelector('.rc-up').addEventListener('click', function () { press(this, -1); });
    room.querySelector('.rc-down').addEventListener('click', function () { press(this, 1); });
  }

  var noiseT;
  function noise(ms) {
    var cv = room.querySelector('.tv-noise');
    var ctx = cv.getContext('2d');
    var img = ctx.createImageData(cv.width, cv.height);
    cv.hidden = false;
    clearInterval(noiseT);
    var end = Date.now() + ms;
    noiseT = setInterval(function () {
      for (var i = 0; i < img.data.length; i += 4) {
        var v = Math.random() * 255 | 0;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      if (Date.now() > end) { clearInterval(noiseT); cv.hidden = true; }
    }, 50);
  }

  // ch が list.length（最後の先）または -1（最初の前）のときは、砂嵐の中に「テープを出す」
  function tune(k) {
    if (!list.length) return;
    k = Math.max(-1, Math.min(list.length, k));
    ch = k;
    var pic = room.querySelector('.tv-pic');
    var osd = room.querySelector('.tv-osd');
    clearTimeout(osd._t);
    room.querySelectorAll('.tv-list li').forEach(function (li, j) { li.classList.toggle('is-on', j === ch); });
    if (k < 0 || k >= list.length) {
      room.querySelector('.ch').textContent = '--';
      osd.textContent = '';
      pic.innerHTML = '<button type="button" class="tv-end">⏏ テープを出す</button>';
      pic.querySelector('.tv-end').addEventListener('click', eject);
      noise(Infinity);
      return;
    }
    var w = list[ch];
    var num = ('0' + (ch + 1)).slice(-2);
    room.querySelector('.ch').textContent = num;
    osd.textContent = 'CH ' + num;
    osd._t = setTimeout(function () { osd.textContent = ''; }, 2200);
    pic.innerHTML = (w.th ? '<img src="' + esc(w.th) + '" alt="">' : '') +
      (w.yt ? '<button type="button" class="tv-play">▶ 再生</button>' : '');
    var play = pic.querySelector('.tv-play');
    if (play) {
      play.addEventListener('click', function () {
        var src = embedUrl(w.yt);
        src += (src.indexOf('?') >= 0 ? '&' : '?') + 'autoplay=1';
        pic.innerHTML = '<iframe src="' + esc(src) + '" title="' + esc(w.t) +
          '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      });
    }
    noise(still ? 0 : 450);
  }

  // リモコンのボタンを押すと、手が少しテレビのほうを向いて押す → チャンネルが変わる
  function press(btn, d) {
    var rm = room.querySelector('.remote');
    rm.classList.remove('osu');
    void rm.offsetWidth;
    rm.classList.add('osu');
    btn.classList.add('oshi');
    setTimeout(function () { btn.classList.remove('oshi'); }, 180);
    setTimeout(function () { tune(ch + d); }, still ? 0 : 180);
  }

  function openYear(y) {
    year = y;
    list = data[y] || [];
    buildRoom();
    room.querySelector('.tv-year').textContent = y;
    var ol = room.querySelector('.tv-list');
    ol.innerHTML = list.map(function (w, j) {
      return '<li><button type="button" data-k="' + j + '">CH' + ('0' + (j + 1)).slice(-2) + '　' + esc(w.t) +
        '</button>　<a class="tv-go" href="' + esc(w.u) + '">作品ページへ →</a></li>';
    }).join('');
    ol.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { tune(+b.dataset.k); });
    });
    tapes.hidden = true;
    hint.hidden = true;
    room.hidden = false;
    tune(0);
  }

  // テープを出す：デッキからテープが出てきて、手が取り出す読み込み
  function eject() {
    insertTape(year, function () {
      clearInterval(noiseT);
      room.hidden = true;
      room.innerHTML = '';
      tapes.hidden = false;
      hint.hidden = false;
      window.scrollTo(0, 0);
    }, true);
  }

  root.querySelectorAll('.tape').forEach(function (t) {
    t.addEventListener('click', function () {
      var y = t.dataset.year;
      insertTape(y, function () { openYear(y); });
    });
  });

  document.addEventListener('keydown', function (e) {
    if (room.hidden || !list.length) return;
    if (e.key === 'ArrowUp') { e.preventDefault(); press(room.querySelector('.rc-up'), -1); }
    if (e.key === 'ArrowDown') { e.preventDefault(); press(room.querySelector('.rc-down'), 1); }
  });
})();
