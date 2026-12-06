/* EZWORKS BIM 블루 글래스 3D 장면·아이콘 (SVG 생성) — LXP glass3d 계열
   data-g3d="hero|model|shop|dispatch|edu|rnd|scan|clash|secure|fab|dc|elec|fire|hvac|pipe|ctrl|arch" */
(function () {
  var DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="g3Wt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f2f5fc"/></linearGradient>' +
    '<linearGradient id="g3Wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9eef8"/><stop offset="1" stop-color="#d8e0ef"/></linearGradient>' +
    '<linearGradient id="g3Wr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6deee"/><stop offset="1" stop-color="#c0cbe2"/></linearGradient>' +
    '<linearGradient id="g3Bt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".45" stop-color="#cddcff" stop-opacity=".88"/><stop offset=".8" stop-color="#e5dcff" stop-opacity=".82"/><stop offset="1" stop-color="#d2f0ff" stop-opacity=".88"/></linearGradient>' +
    '<linearGradient id="g3Bl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ea6ff" stop-opacity=".9"/><stop offset=".6" stop-color="#3a70f6" stop-opacity=".88"/><stop offset="1" stop-color="#1f5af0" stop-opacity=".9"/></linearGradient>' +
    '<linearGradient id="g3Br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2459e6" stop-opacity=".95"/><stop offset=".7" stop-color="#163fb8" stop-opacity=".95"/><stop offset="1" stop-color="#7fd4ff" stop-opacity=".75"/></linearGradient>' +
    '<radialGradient id="g3Bs" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".35" stop-color="#9cbcff" stop-opacity=".9"/><stop offset=".8" stop-color="#1f5af0" stop-opacity=".92"/><stop offset="1" stop-color="#6fd0ff" stop-opacity=".9"/></radialGradient>' +
    '<radialGradient id="g3Ws" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e3e9f6"/><stop offset="1" stop-color="#bcc8e0"/></radialGradient>' +
    '<filter id="g3blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>' +
    '<filter id="g3blurL" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>' +
    '</defs></svg>';

  var R = 0.866;
  function P(o, x, y, z) { return [o.cx + (x - y) * R, o.cy + (x + y) * 0.5 - z]; }
  function f1(n) { return n.toFixed(1); }
  function pts(a) { return a.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' '); }
  function poly(a, f, st) { return '<polygon points="' + pts(a) + '" fill="' + f + '" ' + (st || '') + '/>'; }
  function ln(a, b, st) { return '<line x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '" ' + st + '/>'; }

  var W = { t: 'url(#g3Wt)', l: 'url(#g3Wl)', r: 'url(#g3Wr)', st: 'stroke="#fff" stroke-width=".8" stroke-linejoin="round"' };
  var B = { t: 'url(#g3Bt)', l: 'url(#g3Bl)', r: 'url(#g3Br)', st: 'stroke="#fff" stroke-opacity=".85" stroke-width="1" stroke-linejoin="round"', hl: true };
  var GRID = '#e3e8f3', FLOOR = 'rgba(255,255,255,.55)';

  function box(o, x, y, z, w, d, h, m) {
    var t = [P(o, x, y, z + h), P(o, x + w, y, z + h), P(o, x + w, y + d, z + h), P(o, x, y + d, z + h)];
    var l = [P(o, x, y + d, z), P(o, x + w, y + d, z), P(o, x + w, y + d, z + h), P(o, x, y + d, z + h)];
    var r = [P(o, x + w, y, z), P(o, x + w, y + d, z), P(o, x + w, y + d, z + h), P(o, x + w, y, z + h)];
    var s = poly(l, m.l, m.st) + poly(r, m.r, m.st) + poly(t, m.t, m.st);
    if (m.hl) {
      s += ln(P(o, x, y + d, z + h), P(o, x + w, y + d, z + h), 'stroke="#fff" stroke-opacity=".95" stroke-width="1.6"');
      s += ln(P(o, x + w, y + d, z), P(o, x + w, y + d, z + h), 'stroke="#fff" stroke-opacity=".9" stroke-width="1.4"');
    }
    return s;
  }
  function floors(o, x, y, z, w, d, h, step, c) {
    var s = '';
    for (var k = z + step; k < z + h - 2; k += step) {
      s += ln(P(o, x, y + d, k), P(o, x + w, y + d, k), 'stroke="' + c + '" stroke-width="1"');
      s += ln(P(o, x + w, y, k), P(o, x + w, y + d, k), 'stroke="' + c + '" stroke-width="1"');
    }
    return s;
  }
  function gridTop(o, x, y, z, w, d, step) {
    var s = '';
    for (var i = x + step; i < x + w; i += step) s += ln(P(o, i, y, z), P(o, i, y + d, z), 'stroke="' + GRID + '" stroke-width="1"');
    for (var j = y + step; j < y + d; j += step) s += ln(P(o, x, j, z), P(o, x + w, j, z), 'stroke="' + GRID + '" stroke-width="1"');
    return s;
  }
  function shadow(cx, cy, rx, ry, op, big) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry * 0.7 + '" fill="#192840" opacity="' + op + '" filter="url(#' + (big ? 'g3blurL' : 'g3blur') + ')"/>';
  }
  /* 원형 배관 — 3겹 선(바탕·중간·하이라이트) */
  var PB = ['#1d4fd8', '#5f8dff', 'rgba(255,255,255,.85)'], PW = ['#b4c1db', '#e8edf7', '#ffffff'], PS = ['#7f93bd', '#c3cfe6', '#ffffff'];
  function pipe(o, a, b, d, c) {
    var A = P(o, a[0], a[1], a[2]), Bp = P(o, b[0], b[1], b[2]);
    function seg(dy, w, col, op) {
      return ln([A[0], A[1] + dy], [Bp[0], Bp[1] + dy], 'stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (op ? ' opacity="' + op + '"' : ''));
    }
    return seg(0, d, c[0]) + seg(-d * 0.14, d * 0.6, c[1]) + seg(-d * 0.3, d * 0.16, c[2]);
  }
  /* 케이블 트레이 — 바닥판 + 양쪽 측판 + 케이블 선 */
  function tray(o, x, y, z, w, d, ax) {
    var s = '', h = 4;
    s += box(o, x, y, z, ax === 'x' ? w : d, ax === 'x' ? d : w, 1.5, W);
    if (ax === 'x') {
      s += box(o, x, y, z, w, 1.5, h, W);
      for (var k = 0; k < 3; k++) s += ln(P(o, x + 2, y + 3 + k * (d - 6) / 2, z + 2.5), P(o, x + w - 2, y + 3 + k * (d - 6) / 2, z + 2.5), 'stroke="' + (k === 1 ? '#1f5af0' : '#8aa4d8') + '" stroke-width="1.6"');
      s += box(o, x, y + d - 1.5, z, w, 1.5, h, B);
    } else {
      s += box(o, x, y, z, 1.5, w, h, W);
      for (var m = 0; m < 3; m++) s += ln(P(o, x + 3 + m * (d - 6) / 2, y + 2, z + 2.5), P(o, x + 3 + m * (d - 6) / 2, y + w - 2, z + 2.5), 'stroke="' + (m === 1 ? '#1f5af0' : '#8aa4d8') + '" stroke-width="1.6"');
      s += box(o, x + d - 1.5, y, z, 1.5, w, h, B);
    }
    return s;
  }
  function pin(x, y, s) {
    var d = 'M' + x + ',' + (y + 30 * s) + ' C' + (x - 4 * s) + ',' + (y + 20 * s) + ' ' + (x - 16 * s) + ',' + (y + 12 * s) + ' ' + (x - 16 * s) + ',' + y +
      ' A' + 16 * s + ',' + 16 * s + ' 0 1 1 ' + (x + 16 * s) + ',' + y + ' C' + (x + 16 * s) + ',' + (y + 12 * s) + ' ' + (x + 4 * s) + ',' + (y + 20 * s) + ' ' + x + ',' + (y + 30 * s) + 'Z';
    return '<path d="' + d + '" fill="url(#g3Bs)" stroke="#fff" stroke-opacity=".9" stroke-width="1.4"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + 6 * s + '" fill="#fff" opacity=".92"/>' +
      '<ellipse cx="' + (x - 6 * s) + '" cy="' + (y - 7 * s) + '" rx="' + 4 * s + '" ry="' + 2.4 * s + '" fill="#fff" opacity=".8" transform="rotate(-30 ' + (x - 6 * s) + ' ' + (y - 7 * s) + ')"/>';
  }
  function orb(x, y, r, blue) {
    return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + r + '" fill="url(#' + (blue ? 'g3Bs' : 'g3Ws') + ')" stroke="#fff" stroke-opacity=".9" stroke-width="1.2"/>' +
      '<ellipse cx="' + f1(x - r * 0.35) + '" cy="' + f1(y - r * 0.4) + '" rx="' + f1(r * 0.3) + '" ry="' + f1(r * 0.18) + '" fill="#fff" opacity=".75" transform="rotate(-30 ' + f1(x - r * 0.35) + ' ' + f1(y - r * 0.4) + ')"/>';
  }
  function cyl(cx, cy, r, h, blue) {
    var top = blue ? 'url(#g3Bt)' : 'url(#g3Wt)', side = blue ? 'url(#g3Br)' : 'url(#g3Wr)';
    return '<path d="M' + f1(cx - r) + ',' + f1(cy) + ' v' + h + ' a' + r + ',' + r / 2 + ' 0 0 0 ' + 2 * r + ',0 v' + -h + 'Z" fill="' + side + '" stroke="#fff" stroke-opacity=".7"/>' +
      '<ellipse cx="' + f1(cx) + '" cy="' + f1(cy) + '" rx="' + r + '" ry="' + r / 2 + '" fill="' + top + '" stroke="#fff" stroke-width="1"/>';
  }
  function person(cx, cy, s, blue) { // cy = 발 위치
    return cyl(cx, cy - 26 * s, 9 * s, 22 * s, blue) + orb(cx, cy - 36 * s, 8 * s, blue);
  }
  var VB = 'viewBox="34 12 132 140"';
  function wrap(s, vb) { return '<svg ' + (vb || VB) + ' aria-hidden="true" focusable="false">' + s + '</svg>'; }

  var IC = {
    /* 공종 BIM 모델링 — 배관 랙 */
    model: function () {
      var o = { cx: 100, cy: 62 }, s = shadow(100, 134, 60, 14, 0.16);
      s += box(o, 0, 0, 0, 70, 60, 4, W) + gridTop(o, 0, 0, 4, 70, 60, 14);
      s += box(o, 6, 6, 4, 6, 6, 52, W) + box(o, 58, 6, 4, 6, 6, 52, W);
      s += box(o, 6, 6, 56, 58, 6, 4, W);
      s += pipe(o, [4, 20, 44], [68, 20, 44], 7, PW) + pipe(o, [4, 32, 44], [68, 32, 44], 7, PB) + pipe(o, [4, 44, 44], [68, 44, 44], 7, PW);
      s += box(o, 6, 50, 4, 6, 6, 52, W) + box(o, 58, 50, 4, 6, 6, 52, W) + box(o, 6, 50, 56, 58, 6, 4, B);
      return wrap(s);
    },
    /* SHOP 도면 */
    shop: function () {
      var o = { cx: 96, cy: 52 }, s = shadow(100, 128, 58, 14, 0.16);
      s += box(o, 12, -10, 0, 52, 68, 3, W) + box(o, 0, 0, 4, 52, 68, 4, W);
      s += ln(P(o, 8, 12, 8), P(o, 44, 12, 8), 'stroke="#1f5af0" stroke-width="3" stroke-linecap="round"');
      s += '<polyline points="' + pts([P(o, 10, 26, 8), P(o, 30, 26, 8), P(o, 30, 46, 8), P(o, 44, 46, 8)]) + '" fill="none" stroke="#1f5af0" stroke-width="2.4" stroke-linejoin="round"/>';
      s += '<polyline points="' + pts([P(o, 10, 34, 8), P(o, 22, 34, 8), P(o, 22, 58, 8), P(o, 44, 58, 8)]) + '" fill="none" stroke="#9fb3db" stroke-width="2" stroke-linejoin="round"/>';
      [[30, 26], [30, 46], [22, 58]].forEach(function (q) { var c = P(o, q[0], q[1], 8); s += '<circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="2.6" fill="#fff" stroke="#1f5af0" stroke-width="1.4"/>'; });
      return wrap(s);
    },
    /* 인력 파견 — 현장 BIM실 투입 */
    dispatch: function () {
      var o = { cx: 100, cy: 70 }, s = shadow(100, 136, 62, 14, 0.16);
      s += box(o, 0, 0, 0, 72, 56, 4, W) + gridTop(o, 0, 0, 4, 72, 56, 14);
      var a = P(o, 18, 12, 4), b = P(o, 52, 14, 4), c = P(o, 36, 40, 4);
      s += person(a[0], a[1], 1, false) + person(b[0], b[1], 1, false) + person(c[0], c[1], 1.2, true);
      return wrap(s);
    },
    /* 교육 */
    edu: function () {
      var o = { cx: 100, cy: 72 }, s = shadow(100, 134, 58, 14, 0.16);
      s += box(o, 0, 0, 0, 64, 48, 8, W) + box(o, 4, 4, 8, 56, 40, 8, W) + box(o, 2, 2, 16, 60, 44, 9, B);
      var c = P(o, 32, 24, 25);
      s += cyl(c[0], c[1] - 14, 14, 10, true);
      var cap = [[c[0], c[1] - 40], [c[0] + 34, c[1] - 24], [c[0], c[1] - 8], [c[0] - 34, c[1] - 24]];
      s += poly(cap, 'url(#g3Bt)', 'stroke="#fff" stroke-width="1.2" stroke-linejoin="round"');
      s += ln([c[0], c[1] - 24], [c[0] + 26, c[1] - 14], 'stroke="#1f5af0" stroke-width="1.6"') + orb(c[0] + 26, c[1] - 10, 3.6, true);
      return wrap(s);
    },
    /* 기술연구 — 노드(자동화) */
    rnd: function () {
      var o = { cx: 100, cy: 66 }, s = shadow(100, 132, 58, 14, 0.16);
      s += box(o, 0, 0, 0, 68, 56, 4, W);
      s += box(o, 14, 12, 4, 40, 32, 34, B);
      var N = [[6, 6], [62, 8], [8, 50], [60, 50]].map(function (q) { return P(o, q[0], q[1], 4); }), C = P(o, 34, 28, 38);
      N.forEach(function (p) { s += ln(C, p, 'stroke="#1f5af0" stroke-width="1.6" stroke-dasharray="3 3"'); });
      N.forEach(function (p, i) { s += orb(p[0], p[1] - 4, 5.5, i === 1); });
      s += '<text x="' + f1(C[0]) + '" y="' + f1(C[1] + 4) + '" text-anchor="middle" font-family="Pretendard,sans-serif" font-weight="800" font-size="13" fill="#1f5af0" transform="matrix(1 0 0 .58 0 ' + f1(C[1] * 0.42) + ')">&lt;/&gt;</text>';
      return wrap(s);
    },
    /* 3D 스캔 역설계 */
    scan: function () {
      var o = { cx: 100, cy: 64 }, s = shadow(100, 132, 60, 14, 0.16);
      s += box(o, 0, 0, 0, 70, 58, 4, W);
      s += box(o, 10, 10, 4, 30, 24, 36, W) + floors(o, 10, 10, 4, 30, 24, 36, 9, GRID);
      for (var i = 0; i <= 6; i++) for (var j = 0; j <= 5; j++) {
        var q = P(o, 44 + i * 4, 8 + j * 8, 4 + ((i * 7 + j * 3) % 5) * 5 + 8);
        s += '<circle cx="' + f1(q[0]) + '" cy="' + f1(q[1]) + '" r="1.5" fill="' + ((i + j) % 3 ? '#6f9bff' : '#1f5af0') + '"/>';
      }
      var e = P(o, 60, 52, 4);
      s += cyl(e[0], e[1] - 18, 6, 14, true) + orb(e[0], e[1] - 26, 6, true);
      return wrap(s);
    },
    /* 간섭 검토 */
    clash: function () {
      var o = { cx: 100, cy: 64 }, s = shadow(100, 132, 60, 14, 0.16);
      s += box(o, 0, 0, 0, 70, 60, 4, W) + gridTop(o, 0, 0, 4, 70, 60, 14);
      s += box(o, 26, 2, 22, 18, 56, 12, W);
      s += pipe(o, [2, 30, 30], [68, 30, 30], 8, PB);
      var c = P(o, 35, 30, 40);
      s += pin(c[0], c[1] - 40, 0.9);
      return wrap(s);
    },
    /* 보안 현장 */
    secure: function () {
      var o = { cx: 100, cy: 70 }, s = shadow(100, 132, 56, 14, 0.16);
      s += box(o, 0, 0, 0, 64, 52, 4, W);
      var c = P(o, 32, 26, 4);
      s += '<path d="M' + f1(c[0] - 14) + ',' + f1(c[1] - 40) + ' v-12 a14,14 0 0 1 28,0 v12" fill="none" stroke="url(#g3Wr)" stroke-width="7" stroke-linecap="round"/>';
      s += box(o, 18, 14, 4, 28, 24, 30, B);
      var k = P(o, 46, 26, 20);
      s += '<circle cx="' + f1(k[0]) + '" cy="' + f1(k[1] - 2) + '" r="3.4" fill="#fff"/>';
      return wrap(s);
    },
    /* 반도체 FAB */
    fab: function () {
      var o = { cx: 92, cy: 62 }, s = shadow(96, 136, 62, 14, 0.16);
      s += box(o, 0, 0, 0, 80, 60, 4, W);
      s += box(o, 6, 8, 4, 50, 40, 34, B) + floors(o, 6, 8, 4, 50, 40, 34, 11, FLOOR);
      s += box(o, 60, 14, 4, 14, 28, 22, W) + floors(o, 60, 14, 4, 14, 28, 22, 7, GRID);
      s += cyl(P(o, 20, 18, 38)[0], P(o, 20, 18, 38)[1] - 12, 5, 12, false) + cyl(P(o, 34, 18, 38)[0], P(o, 34, 18, 38)[1] - 12, 5, 12, false);
      return wrap(s);
    },
    /* 데이터센터 */
    dc: function () {
      var o = { cx: 100, cy: 66 }, s = shadow(100, 134, 60, 14, 0.16);
      s += box(o, 0, 0, 0, 72, 56, 4, W);
      for (var r = 0; r < 3; r++) for (var c = 0; c < 2; c++) {
        var x = 8 + c * 32, y = 6 + r * 17, hero = r === 1 && c === 1;
        s += box(o, x, y, 4, 24, 10, 32, hero ? B : W) + floors(o, x, y, 4, 24, 10, 32, 6, hero ? FLOOR : GRID);
      }
      return wrap(s);
    },
    /* 공종 아이콘 */
    elec: function () {
      var o = { cx: 100, cy: 66 }, s = shadow(100, 128, 56, 14, 0.16);
      s += box(o, 0, 0, 0, 64, 52, 4, W);
      s += tray(o, 4, 10, 30, 56, 14, 'x');
      s += box(o, 38, 30, 4, 18, 14, 40, B);
      var p = P(o, 47, 37, 44);
      s += '<path d="M' + f1(p[0] + 2) + ',' + f1(p[1] - 14) + ' l-6,9 h5 l-3,8 l8,-11 h-5 l3,-6z" fill="#fff"/>';
      return wrap(s);
    },
    ctrl: function () {
      var o = { cx: 100, cy: 66 }, s = shadow(100, 128, 56, 14, 0.16);
      s += box(o, 0, 0, 0, 64, 52, 4, W);
      s += box(o, 14, 14, 4, 34, 22, 34, W);
      for (var i = 0; i < 3; i++) for (var j = 0; j < 2; j++) { var q = P(o, 48, 18 + j * 10, 14 + i * 8); s += '<circle cx="' + f1(q[0]) + '" cy="' + f1(q[1]) + '" r="2.3" fill="' + ((i + j) % 2 ? '#1f5af0' : '#9fb3db') + '"/>'; }
      s += pipe(o, [4, 44, 8], [60, 44, 8], 4, PB);
      return wrap(s);
    },
    fire: function () {
      var o = { cx: 100, cy: 62 }, s = shadow(100, 128, 56, 14, 0.16);
      s += box(o, 0, 0, 0, 64, 52, 4, W);
      s += pipe(o, [4, 26, 46], [62, 26, 46], 6, PS);
      [14, 32, 50].forEach(function (x, i) {
        s += pipe(o, [x, 26, 46], [x, 26, 36], 3, PS);
        var h = P(o, x, 26, 34); s += orb(h[0], h[1], 3.6, i === 1);
      });
      s += box(o, 44, 32, 4, 10, 10, 20, B);
      return wrap(s);
    },
    hvac: function () {
      var o = { cx: 100, cy: 64 }, s = shadow(100, 130, 58, 14, 0.16);
      s += box(o, 0, 0, 0, 64, 52, 4, W);
      s += box(o, 2, 16, 34, 60, 18, 12, W);
      s += box(o, 26, 6, 4, 18, 14, 30, B) + box(o, 30, 10, 34, 10, 6, 4, W);
      return wrap(s);
    },
    pipe: function () {
      var o = { cx: 100, cy: 64 }, s = shadow(100, 130, 58, 14, 0.16);
      s += box(o, 0, 0, 0, 64, 52, 4, W);
      s += pipe(o, [4, 16, 34], [60, 16, 34], 8, PW) + pipe(o, [4, 30, 34], [60, 30, 34], 8, PB);
      s += pipe(o, [40, 30, 34], [40, 30, 10], 8, PB);
      var v = P(o, 40, 30, 18); s += orb(v[0] + 9, v[1], 4.4, false);
      return wrap(s);
    },
    arch: function () {
      var o = { cx: 96, cy: 62 }, s = shadow(98, 130, 58, 14, 0.16);
      s += box(o, 0, 0, 0, 64, 52, 4, W);
      s += box(o, 6, 6, 4, 6, 6, 44, W) + box(o, 50, 6, 4, 6, 6, 44, W);
      s += box(o, 4, 4, 48, 56, 46, 4, B);
      s += box(o, 6, 40, 4, 6, 6, 44, W) + box(o, 50, 40, 4, 6, 6, 44, W);
      return wrap(s);
    },

    /* 히어로 — 반도체 FAB 천장 유틸리티 구간 */
    hero: function () {
      var o = { cx: 262, cy: 96 }, s = shadow(262, 318, 200, 30, 0.19, true);
      s += box(o, 0, 0, 0, 220, 180, 10, W) + gridTop(o, 0, 0, 10, 220, 180, 20);
      // 바닥 장비
      s += box(o, 128, 30, 10, 54, 40, 42, B) + floors(o, 128, 30, 10, 54, 40, 42, 14, FLOOR);
      s += box(o, 30, 96, 10, 40, 30, 28, W) + floors(o, 30, 96, 10, 40, 30, 28, 9, GRID);
      // 뒤쪽 기둥
      s += box(o, 12, 12, 10, 10, 10, 138, W) + box(o, 196, 12, 10, 10, 10, 138, W) + box(o, 12, 156, 10, 10, 10, 138, W);
      // 덕트(y 방향) — 가장 낮은 단
      s += box(o, 84, 6, 96, 36, 168, 18, W);
      // 케이블 트레이(x 방향)
      s += tray(o, 6, 120, 112, 208, 22, 'x');
      // 배관(x 방향) — 위 단
      s += pipe(o, [6, 40, 132], [214, 40, 132], 11, PW);
      s += pipe(o, [6, 58, 132], [214, 58, 132], 11, PB);
      s += pipe(o, [6, 76, 132], [214, 76, 132], 11, PW);
      s += pipe(o, [6, 94, 132], [214, 94, 132], 8, PS);
      // 랙 보
      s += box(o, 12, 12, 148, 194, 10, 6, W) + box(o, 12, 156, 148, 194, 10, 6, W);
      // 앞 기둥
      s += box(o, 196, 156, 10, 10, 10, 138, W) + box(o, 196, 156, 148, 10, 10, 6, W);
      // 간섭 표시 — 트레이 × 덕트
      var c = P(o, 102, 131, 116);
      s += pin(c[0], c[1] - 40, 1.25);
      return wrap(s, 'viewBox="44 -56 440 410"');
    }
  };

  function run() {
    document.body.insertAdjacentHTML('afterbegin', DEFS);
    var els = document.querySelectorAll('[data-g3d]');
    for (var n = 0; n < els.length; n++) { var f = IC[els[n].getAttribute('data-g3d')]; if (f) els[n].innerHTML = f(); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
