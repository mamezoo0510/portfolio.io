// 作品ページへ移るとき、一瞬だけ「N0W L0ADING」を見せてから移動する
(function () {
  var WAIT = 700; // 待つ時間（ミリ秒）。長くしたいときはここを変える
  var box = document.createElement('div');
  box.id = 'loader';
  box.hidden = true;
  box.innerHTML = '<i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i><i class="cloud c4"></i>' +
    '<div class="pee"><div class="man"></div><div class="toilet2"></div><i class="d" style="left:58px;top:41px;animation-delay:-0.000s"></i><i class="d" style="left:65px;top:39px;animation-delay:-0.166s"></i><i class="d" style="left:71px;top:37px;animation-delay:-0.332s"></i><i class="d" style="left:78px;top:36px;animation-delay:-0.000s"></i><i class="d" style="left:84px;top:37px;animation-delay:-0.166s"></i><i class="d" style="left:90px;top:39px;animation-delay:-0.332s"></i><i class="d" style="left:97px;top:42px;animation-delay:-0.000s"></i><i class="d" style="left:103px;top:47px;animation-delay:-0.166s"></i><i class="d" style="left:110px;top:52px;animation-delay:-0.332s"></i></div>' +
    '<div class="ld-t">N0W L0ADING</div><div class="ld-bar">' + '<i></i>'.repeat(8) + '</div>';
  document.body.appendChild(box);
  var cells = box.querySelectorAll('.ld-bar i');


  // どの画面にも「N0W L0ADING」と黄色いマスを出す
  var BAR = '<div class="ld-t">N0W L0ADING</div><div class="ld-bar">' + '<i></i>'.repeat(8) + '</div>';
  function fillBar(root, ms) {
    var cs = root.querySelectorAll('.ld-bar i');
    cs.forEach(function (c) { c.classList.remove('on'); });
    var n = 0;
    var t = setInterval(function () {
      if (n < cs.length) cs[n++].classList.add('on'); else clearInterval(t);
    }, ms / cs.length);
  }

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

  // 上のメニュー（F3ATUR3D / GALL3RY / A60UT）を押したら、太陽・猫・青空のサッカー選手が、順番に出てくる
  var NEKO = 1300; // 太陽・猫の時間（ミリ秒）
  var nk = document.createElement('div');
  nk.id = 'neko';
  nk.hidden = true;
  var SCENES = [
    // 部屋の窓で、カーテンがゆれている
    '<div class="heya"><div class="mado"><i class="hi2"></i></div><div class="kt kt-l"></div><div class="kt kt-r"></div><div class="yuka"></div></div><div class="boom">そよそよ…</div>',
    // 窓辺の猫が植木鉢を落とす
    '<div class="scene"><div class="win"></div><div class="sill"></div><div class="cat"></div><div class="pot"></div></div><div class="boom">ガシャーン!!</div>',
    // 青空の下で、両手を上げて立つサッカー選手
    '<div class="skybox"><i class="cl a"></i><i class="cl b"></i><i class="cl c"></i><div class="aori"></div></div><div class="boom">ヤッターーー!!</div>'
  ];
  document.body.appendChild(nk);

  // 天気：メニューにマウスを乗せるたびにランダムで決まる（ふだんは青空）
  var WEATHERS = ['aozora', 'yugata', 'yozora', 'ame'];
  var weather = null;

  // 白い枠をうねうねさせるフィルター（1回だけ作る）
  if (!document.getElementById('uneune')) {
    var defs = document.createElement('div');
    defs.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="uneune">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" seed="1">' +
      '<animate attributeName="seed" values="1;2;3;4;5;6" dur="0.9s" calcMode="discrete" repeatCount="indefinite"/></feTurbulence>' +
      '<feDisplacementMap in="SourceGraphic" scale="10" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';
    document.body.appendChild(defs.firstChild);
  }

  // 空：画面の後ろに、4つの天気の空を重ねておき、ゆっくり入れかえる
  var sky = document.createElement('div');
  sky.id = 'sky';
  sky.setAttribute('aria-hidden', 'true');
  var skyHTML = '';
  WEATHERS.forEach(function (x) { skyHTML += '<div class="sk sk-' + x + '"></div>'; });
  // いつも流れている雲（大きさ・高さ・速さはバラバラ）
  for (var c = 0; c < 7; c++) {
    var cw = 60 + Math.round(Math.random() * 110);
    skyHTML += '<i class="bg-cl" style="width:' + cw + 'px;height:' + Math.round(cw / 3) + 'px;top:' +
      Math.round(4 + Math.random() * 85) + '%;animation-duration:' + Math.round(40 + Math.random() * 50) +
      's;animation-delay:-' + Math.round(Math.random() * 90) + 's"></i>';
  }
  sky.innerHTML = skyHTML;
  document.body.insertBefore(sky, document.body.firstChild);

  // 夜空の星：数も位置も大きさもバラバラに
  (function () {
    var st = sky.querySelector('.sk-yozora');
    var sh = [], sh2 = [];
    for (var s = 0; s < 140; s++) {
      var col = Math.random() < 0.2 ? '#ffe9a8' : (Math.random() < 0.2 ? '#bcd4ff' : '#ffffff');
      var shadow = (Math.random() * 100).toFixed(1) + 'vw ' + (Math.random() * 100).toFixed(1) + 'vh 0 ' +
        (Math.random() < 0.15 ? '1px ' : '0 ') + col;
      (Math.random() < 0.3 ? sh2 : sh).push(shadow);
    }
    st.innerHTML = '<i class="stars" style="box-shadow:' + sh.join(',') + '"></i>' +
      '<i class="stars kira" style="box-shadow:' + sh2.join(',') + '"></i>';
  })();

  // 着いたページの背景も、その天気に（ふだんは青空）
  function applyWeather(w) {
    w = w || 'aozora';
    WEATHERS.forEach(function (x) {
      document.body.classList.remove('w-' + x);
      sky.querySelector('.sk-' + x).classList.toggle('on', x === w);
    });
    document.body.classList.add('w-' + w);
  }

  // ページを見ていると、時間がたつにつれて空が移り変わる（青空→夕方→夜→青空…、ときどき雨）
  setInterval(function () {
    var now = (document.body.className.match(/w-(\w+)/) || [0, 'aozora'])[1];
    var next = { aozora: 'yugata', yugata: 'yozora', yozora: 'aozora', ame: 'aozora' }[now] || 'aozora';
    if (Math.random() < 0.15 && now !== 'ame') next = 'ame';
    applyWeather(next);
    try { sessionStorage.setItem('pfW', next); } catch (e) {}
  }, 30000);

  var saved = null;
  try { saved = sessionStorage.getItem('pfW'); } catch (e) {}
  applyWeather(saved);

  // メニューにマウスを乗せる（フォーカスする）と、その場で天気が変わる
  document.querySelectorAll('.nav-link').forEach(function (a) {
    function pick() {
      var now = document.body.className.match(/w-(\w+)/);
      var list = WEATHERS.filter(function (x) { return !now || x !== now[1]; });
      var w = list[Math.floor(Math.random() * list.length)];
      a.dataset.w = w;
      applyWeather(w);
      try { sessionStorage.setItem('pfW', w); } catch (e) {}
    }
    a.addEventListener('mouseenter', pick);
    a.addEventListener('focus', pick);
    a.addEventListener('mouseleave', function () { delete a.dataset.w; });
    a.addEventListener('blur', function () { delete a.dataset.w; });
  });

  function showNeko(done) {
    // 押すたびに、太陽と猫がかわりばんこに出る
    var n = 0;
    try { n = (+sessionStorage.getItem('scene') || 0) % SCENES.length; sessionStorage.setItem('scene', n + 1); } catch (e) { n = Math.floor(Math.random() * SCENES.length); }
    nk.innerHTML = SCENES[n] + BAR;
    fillBar(nk, NEKO);
    var w = weather || (document.body.className.match(/w-(\w+)/) || [0, 'aozora'])[1];
    nk.className = (n === 2 ? 'sora ' : '') + 'w-' + w;
    weather = null;
    try { sessionStorage.setItem('pfW', w); } catch (e) {}
    nk.hidden = false;
    void nk.offsetWidth; // 何回押しても最初から
    nk.classList.add('go');
    setTimeout(function () {
      applyWeather(w);
      done();
      setTimeout(function () { nk.hidden = true; nk.className = ''; }, 300);
    }, NEKO);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    var href = a.getAttribute('href') || '';
    // 作品ページの「← 前の作品」は、戻るボタンと同じ「ジャーーー」
    if (a.classList.contains('wd-prev')) {
      e.preventDefault();
      flush(function () { inside = true; location.href = a.href; });
      return;
    }
    if (a.classList.contains('nav-link')) {
      e.preventDefault();
      weather = a.dataset.w || 'aozora';
      showNeko(function () { inside = true; location.href = a.href; });
      return;
    }
    if (!/\/work\//.test(href)) return;
    e.preventDefault();
    // 作品を押すと、少し手前に飛び出して、ふっと消えてから読み込み画面へ
    var item = a.closest('.work-item, .gallery-item');
    if (item && !still) {
      item.classList.add('pop');
      setTimeout(function () {
        window.showLoader(function () {
          inside = true;
          location.href = a.href;
          setTimeout(function () { item.classList.remove('pop'); }, 400);
        });
      }, 380);
    } else {
      window.showLoader(function () { inside = true; location.href = a.href; });
    }
  });

  // 戻るボタンを押したら、トイレの水が流れるみたいに「ジャー」としてから戻る
  var FLUSH = 1300; // 流れる時間（ミリ秒）
  var fl = document.createElement('div');
  fl.id = 'flush';
  fl.hidden = true;
  fl.innerHTML = '<div class="toilet"><div class="water"><div class="uzu"></div><div class="unchi"></div></div><div class="body"></div><div class="lever"></div></div><div>ジャーーー</div>' + BAR;
  document.body.appendChild(fl);
  var inside = false; // このサイトのボタンで移動したかどうか

  function flush(done) {
    fl.querySelectorAll('.water, .uzu, .unchi, .lever').forEach(function (el) {
      el.style.animation = 'none';
      void el.offsetWidth; // 何回でも最初から流れるように
      el.style.animation = '';
    });
    fl.hidden = false;
    fillBar(fl, FLUSH);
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

  // 作品ページは、いつも一番上から表示する（下にずれて開くことがあったので）
  if (document.getElementById('work-detail') && !/#/.test(location.href)) {
    try { history.scrollRestoration = 'manual'; } catch (e) {}
    window.scrollTo(0, 0);
    window.addEventListener('load', function () { window.scrollTo(0, 0); });
  }

  // 履歴の何番目のページかを覚えておき、ブラウザの「戻る」と「進む」を見分ける
  function ssGet(k) { try { return +sessionStorage.getItem(k) || 0; } catch (e) { return 0; } }
  function ssSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function idxNow() { var s = history.state; return s && s.pfIdx; }
  function stamp() {
    if (!idxNow()) {
      var m = ssGet('pfMax') + 1;
      ssSet('pfMax', m);
      try { history.replaceState(Object.assign({}, history.state, { pfIdx: m }), ''); } catch (e) {}
    }
    ssSet('pfCur', idxNow() || 0);
  }
  function backOrForward() {
    var i = idxNow(), cur = ssGet('pfCur');
    var dir = (i && cur && i > cur) ? 'fwd' : 'back';
    stamp();
    if (dir === 'fwd') window.showLoader(function () {});
    else flush();
  }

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
    if (back && !already) backOrForward();
    else stamp();
  });

  // F3ATUR3D / GALL3RY の作品を、雲が通り過ぎたあとに一個ずつ、渦を巻きながら出す
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 画像が読み込めなかったときは「NO SIGNAL」のドット画像に差しかえる（どのページの画像でも）
  var ERR_IMG = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2036%22%20width%3D%22640%22%20height%3D%22360%22%20shape-rendering%3D%22crispEdges%22%3E%3Crect%20x%3D%220.00%22%20y%3D%220%22%20width%3D%229.24%22%20height%3D%2224.5%22%20fill%3D%22%23c0c0c0%22/%3E%3Crect%20x%3D%229.14%22%20y%3D%220%22%20width%3D%229.24%22%20height%3D%2224.5%22%20fill%3D%22%23c0c000%22/%3E%3Crect%20x%3D%2218.29%22%20y%3D%220%22%20width%3D%229.24%22%20height%3D%2224.5%22%20fill%3D%22%2300c0c0%22/%3E%3Crect%20x%3D%2227.43%22%20y%3D%220%22%20width%3D%229.24%22%20height%3D%2224.5%22%20fill%3D%22%2300c000%22/%3E%3Crect%20x%3D%2236.57%22%20y%3D%220%22%20width%3D%229.24%22%20height%3D%2224.5%22%20fill%3D%22%23c000c0%22/%3E%3Crect%20x%3D%2245.71%22%20y%3D%220%22%20width%3D%229.24%22%20height%3D%2224.5%22%20fill%3D%22%23c00000%22/%3E%3Crect%20x%3D%2254.86%22%20y%3D%220%22%20width%3D%229.24%22%20height%3D%2224.5%22%20fill%3D%22%230000c0%22/%3E%3Crect%20x%3D%220%22%20y%3D%2224.5%22%20width%3D%2264%22%20height%3D%2211.5%22%20fill%3D%22%23111%22/%3E%3Crect%20x%3D%2214%22%20y%3D%2210%22%20width%3D%2236%22%20height%3D%2212%22%20fill%3D%22%23111%22/%3E%3Ctext%20x%3D%2232%22%20y%3D%2218.6%22%20font-family%3D%22monospace%22%20font-size%3D%225.4%22%20fill%3D%22%23fff%22%20text-anchor%3D%22middle%22%3ENO%20SIGNAL%3C/text%3E%3Ctext%20x%3D%2232%22%20y%3D%2231.5%22%20font-family%3D%22monospace%22%20font-size%3D%223.6%22%20fill%3D%22%23bbb%22%20text-anchor%3D%22middle%22%3E%E7%94%BB%E5%83%8F%E3%82%92%E8%AA%AD%E3%81%BF%E8%BE%BC%E3%82%81%E3%81%BE%E3%81%9B%E3%82%93%E3%81%A7%E3%81%97%E3%81%9F%3C/text%3E%3C/svg%3E";
  function broken(img) {
    if (img.dataset.err) return;
    img.dataset.err = '1';
    img.removeAttribute('srcset');
    img.src = ERR_IMG;
  }
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') broken(e.target);
  }, true);
  document.querySelectorAll('img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) broken(img);
  });

  function twirl(img) {
    function done() { img.classList.remove('tw-wait'); }
    if (still || !img.naturalWidth || !img.offsetWidth) return done();
    var W = 160, H = Math.max(1, Math.round(W * img.naturalHeight / img.naturalWidth));
    var src = document.createElement('canvas');
    src.width = W; src.height = H;
    var sd;
    try {
      var sc = src.getContext('2d');
      sc.drawImage(img, 0, 0, W, H);
      sd = sc.getImageData(0, 0, W, H).data;
    } catch (e) { return done(); }
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H; cv.className = 'tw-cv';
    // object-fit: contain（ARTWORK）のときは、絵が実際に見えている部分にだけ重ねる
    var bx = img.offsetLeft, by = img.offsetTop, bw = img.offsetWidth, bh = img.offsetHeight;
    if (getComputedStyle(img).objectFit === 'contain') {
      var r = Math.min(bw / img.naturalWidth, bh / img.naturalHeight);
      var cw = img.naturalWidth * r, ch = img.naturalHeight * r;
      bx += (bw - cw) / 2; by += (bh - ch) / 2; bw = cw; bh = ch;
    }
    cv.style.left = bx + 'px';
    cv.style.top = by + 'px';
    cv.style.width = bw + 'px';
    cv.style.height = bh + 'px';
    img.parentNode.appendChild(cv);
    var ctx = cv.getContext('2d'), out = ctx.createImageData(W, H), od = out.data;
    var cx = W / 2, cy = H / 2, R = Math.hypot(cx, cy), F = 14, f = 0;
    (function frame() {
      var t = f / F, s = 1 - t;
      var power = s * s * 16;          // ねじれの強さ（だんだんほどける）
      var zoom = 0.2 + 0.8 * t;         // 小さい渦から大きくなる
      for (var y = 0; y < H; y++) {
        for (var x = 0; x < W; x++) {
          var dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy);
          var a = power * Math.pow(1 - Math.min(r / R, 1), 1.5);
          var ca = Math.cos(a), sa = Math.sin(a);
          var sx = Math.round(cx + (dx * ca - dy * sa) / zoom);
          var sy = Math.round(cy + (dx * sa + dy * ca) / zoom);
          var o = (y * W + x) * 4;
          if (sx >= 0 && sy >= 0 && sx < W && sy < H) {
            var i = (sy * W + sx) * 4;
            od[o] = sd[i]; od[o + 1] = sd[i + 1]; od[o + 2] = sd[i + 2]; od[o + 3] = 255;
          } else {
            od[o + 3] = 0;
          }
        }
      }
      ctx.putImageData(out, 0, 0);
      if (++f <= F) setTimeout(frame, 60);
      else { cv.remove(); done(); }
    })();
  }

  // 画面に入ってきた作品から順番に（左・右・左・右…）、雲→渦で出す
  var queue = [], busy = false;
  function next() {
    if (!queue.length) { busy = false; return; }
    busy = true;
    reveal(queue.shift());
    setTimeout(next, 400);
  }
  function reveal(el) {
    el.classList.remove('kumo-wait');
    el.style.setProperty('--d', '0s');
    el.classList.remove('kumo');
    void el.offsetWidth;
    el.classList.add('kumo');
    // 大きさも高さもバラバラの雲を、何個か、ゆっくり流す（上下で重ならないように段を分ける）
    var h = el.offsetHeight || 200;
    var band = 40;
    var slots = Math.max(2, Math.min(6, Math.floor(h * 0.85 / band)));
    var n = Math.max(2, Math.min(slots, 4 + Math.floor(Math.random() * 3)));
    var order = [];
    for (var s = 0; s < slots; s++) order.push(s);
    order.sort(function () { return Math.random() - 0.5; });
    var step = (h * 0.85) / slots;
    for (var c = 0; c < n; c++) {
      var cl = document.createElement('i');
      cl.className = 'kumo-cl';
      var w = 50 + Math.round(Math.random() * 60);
      var ch = Math.round(w / 3);
      cl.style.width = w + 'px';
      cl.style.height = ch + 'px';
      cl.style.top = Math.round(order[c] * step + Math.max(0, step - ch) * Math.random()) + 'px';
      cl.style.animationDuration = (2.2 + Math.random() * 1.4).toFixed(2) + 's';
      cl.style.animationDelay = (Math.random() * 0.6).toFixed(2) + 's';
      el.appendChild(cl);
    }
    // 小鳥も飛ばす（1〜2羽、ときどき）
    var nb = Math.random() < 0.35 ? 0 : 1 + (Math.random() < 0.4 ? 1 : 0);
    for (var bi = 0; bi < nb; bi++) {
      var bd = document.createElement('i');
      bd.className = 'tori';
      bd.style.top = Math.round(5 + Math.random() * 60) + '%';
      bd.style.animationDuration = (2.4 + Math.random() * 1.2).toFixed(2) + 's, 0.32s';
      bd.style.animationDelay = (0.2 + Math.random() * 0.6).toFixed(2) + 's, 0s';
      el.appendChild(bd);
    }
    setTimeout(function () {
      el.querySelectorAll('.kumo-cl, .tori').forEach(function (x) { x.remove(); });
    }, 4400);
    var img = el.querySelector('img');
    if (img) {
      img.classList.add('tw-wait');
      clearTimeout(img._tw);
      img._tw = setTimeout(function () {
        if (img.complete) twirl(img);
        else img.addEventListener('load', function () { twirl(img); }, { once: true });
      }, 1000);
    }
    setTimeout(function () { el.classList.remove('kumo'); }, 4500);
  }
  var io = window.IntersectionObserver ? new IntersectionObserver(function (es) {
    es.filter(function (e) { return e.isIntersecting; })
      .sort(function (x, y) { return x.target._k - y.target._k; })
      .forEach(function (e) {
        io.unobserve(e.target);
        queue.push(e.target);
      });
    if (!busy) next();
  }, { threshold: 0.25 }) : null;

  function kumo(root) {
    var items = root.querySelectorAll('.work-item, .gallery-item');
    items.forEach(function (el, k) {
      el._k = k;
      if (!io || still) return;
      el.classList.add('kumo-wait');
      io.unobserve(el);
      io.observe(el);
    });
  }
  // F3ATUR3D と GALL3RY の画像に、うねうね揺れる白いフチをつける
  document.querySelectorAll('#works-container .work-item > img, #gallery-grid .gallery-item > img').forEach(function (img) {
    var wrap = document.createElement('span');
    wrap.className = 'img-wrap';
    img.parentNode.insertBefore(wrap, img);
    wrap.appendChild(img);
  });

  kumo(document);
  document.documentElement.classList.add('kumo-ready');

  // GALL3RY の絞り込みボタン（ALL / MUSIC VIDEO …）を押すたびに、雲から出し直す
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.category-btn')) return;
    setTimeout(function () {
      queue = [];
      var grid = document.querySelector('.view:not([hidden]) #gallery-grid') || document.getElementById('gallery-grid');
      if (grid) kumo(grid);
    }, 0);
  });

  // ページ内で切り替わる場合（プレビュー用）
  window.addEventListener('hashchange', function () {
    requestAnimationFrame(function () {
      document.querySelectorAll('.view:not([hidden])').forEach(kumo);
    });
    if (inside) { inside = false; stamp(); return; }
    backOrForward();
  });
})();
