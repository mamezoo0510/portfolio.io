// 作品ページのビューア：左右の矢印と下のサムネで、動画と画像を切り替える
(function () {
  // 白い枠をうねうねさせるフィルター（1回だけ作る）
  if (!document.getElementById('uneune')) {
    var defs = document.createElement('div');
    defs.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="uneune">' +
      '<feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" seed="1">' +
      '<animate attributeName="seed" values="1;2;3;4;5;6" dur="0.9s" calcMode="discrete" repeatCount="indefinite"/></feTurbulence>' +
      '<feDisplacementMap in="SourceGraphic" scale="10" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';
    document.body.appendChild(defs.firstChild);
  }

  document.querySelectorAll('#work-detail').forEach(function (wd) {
    var tr = wd.querySelector('.vw-track');
    if (tr && !wd.querySelector('.vw-frame')) {
      var fr = document.createElement('div');
      fr.className = 'vw-frame';
      tr.after(fr);
    }
    var track = wd.querySelector('.vw-track');
    if (!track) return;
    var slides = track.querySelectorAll('.vw-slide');
    var ths = wd.querySelectorAll('.vw-th');
    var prev = wd.querySelector('.vw-prev');
    var next = wd.querySelector('.vw-next');
    if (slides.length < 2) {
      prev.hidden = true;
      next.hidden = true;
      wd.querySelector('.vw-thumbs').hidden = true;
    }
    function cur() { return Math.round(track.scrollLeft / (track.clientWidth || 1)); }
    function go(k) {
      k = (k + slides.length) % slides.length;
      track.scrollTo({ left: k * track.clientWidth, behavior: 'smooth' });
    }
    function mark() {
      var c = cur();
      ths.forEach(function (t, j) { t.classList.toggle('is-on', j === c); });
      wd.dispatchEvent(new CustomEvent('vw-mark', { detail: c }));
    }
    prev.addEventListener('click', function () { go(cur() - 1); });
    next.addEventListener('click', function () { go(cur() + 1); });
    ths.forEach(function (t, j) { t.addEventListener('click', function () { go(j); }); });
    track.addEventListener('scroll', function () { clearTimeout(track._t); track._t = setTimeout(mark, 60); });
    wd.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') go(cur() - 1);
      if (e.key === 'ArrowRight') go(cur() + 1);
    });
    mark();

    // 全画面ボタン（動画・画像の外にある）：今見ているものを全画面で
    var full = wd.querySelector('.vw-full');
    if (full) {
      full.addEventListener('click', function () {
        var sl = slides[cur()];
        if (!sl) return;
        var el = sl.querySelector('iframe') || sl.querySelector('img') || sl;
        var req = el.requestFullscreen || el.webkitRequestFullscreen || el.webkitEnterFullscreen;
        if (req) {
          try {
            var r = req.call(el);
            if (r && r.catch) r.catch(function () { fallback(sl); });
            return;
          } catch (e) {}
        }
        fallback(sl);
      });
    }
    // 全画面にできないスマホ（iPhoneなど）では、別のタブで大きく開く
    function fallback(sl) {
      var yt = sl.getAttribute('data-yt');
      var img = sl.querySelector('img');
      var url = yt || (img && img.src);
      if (url) window.open(url, '_blank', 'noopener');
    }

    // タイトルが1行に入りきらないときは、横に何度も流す
    var tt = wd.querySelector('.wd-title');
    var mq = tt && tt.querySelector('.mq');
    var orig = mq ? mq.innerHTML : '';
    function fit() {
      if (!mq) return;
      tt.classList.remove('nagare');
      mq.innerHTML = orig;
      if (mq.scrollWidth > tt.clientWidth + 2) {
        mq.innerHTML = '<span class="mq-a">' + orig + '</span><span class="mq-a" aria-hidden="true">' + orig + '</span>';
        mq.style.setProperty('--mq-dur', Math.max(8, mq.scrollWidth / 40) + 's');
        tt.classList.add('nagare');
      }
    }
    fit();
    window.addEventListener('resize', fit);
    if (window.ResizeObserver && tt) {
      var lastW = -1;
      new ResizeObserver(function () {
        if (tt.clientWidth !== lastW) { lastW = tt.clientWidth; fit(); }
      }).observe(tt);
    }
    window.addEventListener('hashchange', function () { setTimeout(fit, 60); });

    // 夕焼けのスクロールバー（黄色い帽子の子どもがつまみ）
    var strip = wd.querySelector('.vw-thumbs');
    if (!strip || strip.hidden) return;
    var bar = document.createElement('div');
    bar.className = 'yuyake';
    bar.innerHTML = '<i class="hi"></i><i class="kanban hidari"></i><i class="kanban"></i><i class="kodomo"></i>';
    var wrap = document.createElement('div');
    wrap.className = 'yuyake-wrap';
    strip.after(wrap);
    wrap.appendChild(bar);
    var serifu = document.createElement('div');
    serifu.className = 'serifu';
    serifu.textContent = 'てくてく…';
    wrap.appendChild(serifu);
    var kid = bar.querySelector('.kodomo');
    var SIGN = 44; // 左右はしの看板のぶん
    var last = 0, stop;
    function room() { return Math.max(0, bar.clientWidth - kid.offsetWidth - SIGN * 2); }
    function place() {
      var max = strip.scrollWidth - strip.clientWidth;
      bar.hidden = max <= 0;
      serifu.hidden = bar.hidden;
      var r = max > 0 ? strip.scrollLeft / max : 0;
      kid.style.left = Math.round(SIGN + r * room()) + 'px';
      kid.classList.toggle('mukou', strip.scrollLeft < last);
      serifu.style.left = (bar.offsetLeft + kid.offsetLeft + kid.offsetWidth / 2) + 'px';
      serifu.textContent = auto ? 'あるいてる。' : 'てくてく…';
      if (strip.scrollLeft !== last) {
        kid.classList.add('aruku');
        serifu.classList.add('on');
        clearTimeout(stop);
        stop = setTimeout(function () {
          kid.classList.remove('aruku');
          serifu.classList.remove('on');
        }, 450);
      }
      last = strip.scrollLeft;
    }
    function moveTo(clientX) {
      var b = bar.getBoundingClientRect();
      var r = (clientX - b.left - SIGN - kid.offsetWidth / 2) / (room() || 1);
      r = Math.max(0, Math.min(1, r));
      strip.scrollLeft = r * (strip.scrollWidth - strip.clientWidth);
    }
    // 画像（矢印・サムネ）を押して切り替えたときは、選んだサムネまで子どもが歩いていく
    var auto = false, autoT;
    wd.addEventListener('vw-mark', function (e) {
      var th = ths[e.detail];
      if (!th) return;
      var to = th.offsetLeft - strip.offsetLeft - (strip.clientWidth - th.offsetWidth) / 2;
      to = Math.max(0, Math.min(strip.scrollWidth - strip.clientWidth, to));
      if (Math.abs(to - strip.scrollLeft) < 2) return;
      setAuto();
      strip.scrollTo({ left: to, behavior: 'smooth' });
    });
    function setAuto() {
      auto = true;
      clearTimeout(autoT);
      autoT = setTimeout(function () { auto = false; }, 1200);
    }
    ths.forEach(function (t) { t.addEventListener('pointerdown', setAuto); });
    prev.addEventListener('pointerdown', setAuto);
    next.addEventListener('pointerdown', setAuto);
    var drag = false;
    bar.addEventListener('pointerdown', function (e) {
      drag = true;
      auto = false;
      bar.setPointerCapture(e.pointerId);
      moveTo(e.clientX);
    });
    bar.addEventListener('pointermove', function (e) { if (drag) moveTo(e.clientX); });
    bar.addEventListener('pointerup', function () { drag = false; });
    strip.addEventListener('scroll', place);
    window.addEventListener('resize', place);
    window.addEventListener('hashchange', function () { setTimeout(place, 50); });
    place();
    setTimeout(place, 300);
    if (window.ResizeObserver) new ResizeObserver(place).observe(strip);
  });
})();
