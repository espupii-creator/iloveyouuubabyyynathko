(function () {
  "use strict";

  /* =========================================================
     1. DRAW THE BOUQUET (all SVG, generated here)
     ========================================================= */
  var bouquet = document.getElementById("bouquet");

  // Gradient helper: (id, tip colour, middle colour, base colour)
  function gradient(id, a, b, c) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + a + '"/>' +
      '<stop offset=".55" stop-color="' + b + '"/>' +
      '<stop offset="1" stop-color="' + c + '"/></linearGradient>';
  }

  var defs = "<defs>" +
    gradient("lilyBack", "#b57be8", "#8b45c9", "#4c1d80") +
    gradient("lilyFront", "#f1ddff", "#bd83ee", "#7a35b8") +
    gradient("tulipA", "#e9d5ff", "#c4a1f0", "#8f62c9") +   // lavender
    gradient("tulipB", "#c89cf5", "#9b59d9", "#5b2a94") +   // violet
    gradient("tulipC", "#dbb8ff", "#a974e6", "#6d3bb0") +   // orchid
    gradient("leaf", "#9fd0a8", "#5c9a72", "#2f6449") +
    gradient("paperBack", "#eadcff", "#c6a6ee", "#9d78cf") +
    gradient("paperFront", "#f8f0ff", "#d9c1f7", "#ac87da") +
    gradient("ribbonFill", "#c084fc", "#8b2fd0", "#5b1693") +
    "</defs>";

  // Positioned group; the inner group is the one that animates
  function place(x, y, rotate, scale, cls, delay, inner) {
    return '<g transform="translate(' + x + " " + y + ") rotate(" + rotate + ") scale(" + scale + ')">' +
      '<g class="' + cls + '" style="--d:' + delay.toFixed(2) + 's">' + inner + "</g></g>";
  }

  function stem(x, y, bend, delay) {
    return '<path class="stem" style="--d:' + delay + 's" pathLength="1" d="M' +
      (300 + (300 - x) * 0.12) + " 630 Q " + (300 + bend) + " 500 " + x + " " + y +
      '" fill="none" stroke="#3f7a56" stroke-width="6" stroke-linecap="round"/>';
  }

  function leaf(x, y, rotate, scale, delay) {
    return place(x, y, rotate, scale, "bloom", delay,
      '<path d="M0 0 C -34 -35 -30 -100 4 -145 C 32 -95 30 -38 0 0Z" fill="url(#leaf)"/>' +
      '<path d="M0 -4 Q -4 -70 4 -132 M-1 -40 L-15 -60 M-2 -68 L14 -90 M0 -92 L-11 -110" ' +
      'fill="none" stroke="#cfe8d2" stroke-width="1.5" opacity=".65"/>');
  }

  function lilyPetal(angle, fill, length, delay) {
    var shape = "M0 0 C -14 -10 -36 -38 -24 -62 C -17 -76 -5 -80 0 -96 " +
                "C 5 -80 17 -76 24 -62 C 36 -38 14 -10 0 0Z";
    return '<g transform="rotate(' + angle + ") scale(" + length + ')">' +
      '<g class="petal" style="--d:' + delay.toFixed(2) + 's">' +
      '<path d="' + shape + '" fill="url(#' + fill + ')" stroke="#f3e8ff" stroke-width="1" stroke-opacity=".75"/>' +
      '<path d="M0 -6 Q 3 -48 0 -86" fill="none" stroke="#f7ecff" stroke-width="2.2" opacity=".8"/>' +
      '<path d="M-4 -12 Q -15 -38 -14 -62 M4 -12 Q 15 -38 14 -62" fill="none" stroke="#5b2191" stroke-width="1" opacity=".45"/>' +
      '<g fill="#4a1772" opacity=".75"><circle cx="-7" cy="-32" r="1.7"/><circle cx="6" cy="-27" r="1.4"/>' +
      '<circle cx="-4" cy="-44" r="1.2"/><circle cx="9" cy="-40" r="1.6"/><circle cx="-10" cy="-22" r="1.1"/></g></g></g>';
  }

  function lily(x, y, rotate, scale, delay) {
    var out = "", i;
    for (i = 0; i < 3; i++) out += lilyPetal(60 + i * 120, "lilyBack", 0.95, delay + i * 0.1);
    for (i = 0; i < 3; i++) out += lilyPetal(i * 120, "lilyFront", 1, delay + 0.35 + i * 0.1);
    var stamens = "";
    [-55, -28, 0, 26, 52].forEach(function (a) {
      stamens += '<g transform="rotate(' + a + ')"><path d="M0 0 Q 7 -20 0 -40" fill="none" stroke="#eaf7c9" stroke-width="1.8"/>' +
        '<ellipse cx="0" cy="-42" rx="5" ry="2.6" fill="#f2b84b"/></g>';
    });
    out += '<g class="petal" style="--d:' + (delay + 0.8).toFixed(2) + 's">' + stamens +
      '<circle r="6" fill="#d9f0a3"/></g>';
    return place(x, y, rotate, scale, "bloom", delay, out);
  }

  function tulip(x, y, rotate, scale, color, delay) {
    var fill = 'fill="url(#' + color + ')" stroke="#f3e8ff" stroke-width="1" stroke-opacity=".6"';
    // (0,0) is where the stem meets the flower
    return place(x, y, rotate, scale, "bloom", delay,
      '<path d="M-22 -30 C -28 -65 -10 -82 0 -92 C 10 -82 28 -65 22 -30Z" ' + fill + ' opacity=".9"/>' +
      '<path d="M0 4 C -34 0 -46 -38 -30 -82 C -8 -68 8 -40 0 4Z" ' + fill + "/>" +
      '<path d="M0 4 C 34 0 46 -38 30 -82 C 8 -68 -8 -40 0 4Z" ' + fill + "/>" +
      '<path d="M0 5 C -28 -2 -30 -45 0 -74 C 30 -45 28 -2 0 5Z" ' + fill + "/>" +
      '<path d="M0 -6 Q -5 -35 0 -62 M-10 -10 Q -17 -32 -11 -50 M10 -10 Q 17 -32 11 -50" fill="none" stroke="#fff" stroke-width="1.2" opacity=".45"/>' +
      '<ellipse cx="0" cy="4" rx="7" ry="5" fill="#4d8661"/>');
  }

  // A spray of small white filler flowers
  function filler(x, y, rotate, scale, delay) {
    var spots = [[0, -34, 1], [-24, -16, .85], [23, -18, .9], [-10, 4, .7], [14, 6, .65], [-30, -44, .6], [28, -46, .65]];
    var out = "";
    spots.forEach(function (s) {
      out += '<path d="M0 38 Q ' + s[0] * 0.3 + " 12 " + s[0] + " " + s[1] + '" fill="none" stroke="#7fae8a" stroke-width="1.5"/>';
    });
    spots.forEach(function (s) {
      var flower = "";
      for (var i = 0; i < 5; i++) {
        flower += '<ellipse cx="0" cy="-7" rx="4.8" ry="7" fill="#fff" stroke="#e4d3fa" stroke-width=".8" transform="rotate(' + i * 72 + ')"/>';
      }
      out += '<g transform="translate(' + s[0] + " " + s[1] + ") scale(" + s[2] + ')">' + flower + '<circle r="3.4" fill="#f6d365"/></g>';
    });
    return place(x, y, rotate, scale, "bloom", delay, out);
  }

  function paper(delay, inner) {
    return '<g class="paper" style="--d:' + delay + 's">' + inner + "</g>";
  }

  var art = defs;

  // Back sheet of wrapping paper
  art += paper(0.2,
    '<path d="M300 650 L70 285 Q 112 290 135 240 Q 180 272 215 205 Q 260 245 300 190 Q 345 245 388 205 Q 420 272 465 240 Q 488 290 530 285 Z" fill="url(#paperBack)"/>' +
    '<path d="M300 630 L135 240 M300 630 L215 205 M300 630 L388 205 M300 630 L465 240" stroke="#fff" stroke-width="1.5" opacity=".35" fill="none"/>');

  // Leaves behind the flowers
  [[235, 420, -58, 1.15], [368, 420, 58, 1.15], [225, 345, -42, 1], [378, 345, 42, 1],
   [268, 265, -18, 1], [335, 265, 20, 1], [190, 440, -78, .9], [410, 440, 78, .9]]
    .forEach(function (l, i) { art += leaf(l[0], l[1], l[2], l[3], 0.6 + i * 0.1); });

  // Stems: [x, y, bend]
  [[300, 170, 8], [185, 270, -30], [415, 265, 30], [300, 345, -6], [225, 170, -28], [382, 160, 28],
   [120, 250, -50], [482, 250, 50], [235, 300, -14], [370, 300, 14]]
    .forEach(function (s, i) { art += stem(s[0], s[1], s[2], (0.8 + i * 0.08).toFixed(2)); });

  // Flowers, blooming one by one
  art += filler(155, 320, -30, 1.05, 1.5);
  art += filler(448, 318, 30, 1.05, 1.65);
  art += filler(302, 90, 0, .9, 1.8);
  art += tulip(225, 172, -14, 1.05, "tulipA", 1.95);
  art += tulip(382, 162, 13, 1.05, "tulipB", 2.2);
  art += tulip(120, 252, -34, 1, "tulipC", 2.45);
  art += tulip(482, 250, 34, 1, "tulipA", 2.7);
  art += lily(300, 190, 8, 1, 2.95);
  art += lily(182, 290, -18, .92, 3.35);
  art += lily(420, 284, 22, .92, 3.75);
  art += filler(246, 232, -12, .8, 3.9);
  art += filler(357, 240, 14, .8, 4.0);
  art += tulip(228, 385, -24, .92, "tulipB", 4.1);
  art += tulip(374, 385, 24, .92, "tulipC", 4.25);
  art += lily(301, 347, -8, .82, 4.4);
  art += filler(195, 385, -48, .7, 4.55);
  art += filler(408, 385, 48, .7, 4.65);

  // Front wrapping paper
  art += paper(0.4,
    '<path d="M275 515 L196 690 Q 232 668 262 694 Q 300 672 338 696 Q 370 668 405 688 L325 515 Z" fill="url(#paperBack)"/>' +
    '<path d="M82 303 Q 190 405 345 432 L 335 535 L 272 545 Z" fill="url(#paperFront)"/>' +
    '<path d="M518 303 Q 440 420 245 462 L 268 545 L 332 542 Z" fill="url(#paperFront)"/>' +
    '<path d="M82 303 Q 190 405 345 432 M518 303 Q 440 420 245 462" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>' +
    '<path d="M300 535 L232 670 M300 535 L300 672 M300 535 L370 668 M290 530 L145 375 M310 530 L462 385" stroke="#8f68c4" stroke-width="1.3" opacity=".35" fill="none"/>');

  // Ribbon and bow
  var ribbon = 'fill="url(#ribbonFill)" stroke="#e9d5ff" stroke-width="1.2"';
  art += place(300, 526, 0, 1, "ribbon", 4.7,
    '<path d="M-4 4 Q -36 62 -62 132 L -42 122 L -30 142 Q -16 70 10 8Z" ' + ribbon + "/>" +
    '<path d="M4 4 Q 30 66 66 122 L 45 118 L 40 140 Q 12 76 -10 8Z" ' + ribbon + "/>" +
    '<rect x="-38" y="-10" width="76" height="20" rx="6" ' + ribbon + "/>" +
    '<path d="M0 0 C -30 -48 -96 -46 -90 -8 C -86 24 -34 22 0 0Z" ' + ribbon + "/>" +
    '<path d="M0 0 C 30 -48 96 -46 90 -8 C 86 24 34 22 0 0Z" ' + ribbon + "/>" +
    '<path d="M-14 -5 C -36 -28 -70 -28 -74 -10 M14 -5 C 36 -28 70 -28 74 -10" fill="none" stroke="#f3e8ff" stroke-width="2" opacity=".6"/>' +
    '<ellipse cx="0" cy="0" rx="17" ry="15" ' + ribbon + "/>");

  bouquet.innerHTML = art;

  /* =========================================================
     2. CHRISTMAS LIGHTS
     ========================================================= */
  var lights = document.getElementById("lights");
  var colors = ["#ffd86b", "#d8b4fe", "#ffffff", "#f9a8d4"];
  for (var n = 0; n < 14; n++) {
    var bulb = document.createElement("i");
    bulb.style.setProperty("--c", colors[n % colors.length]);
    bulb.style.marginTop = (n % 2 ? 9 : 3) + "px";
    bulb.style.animationDelay = (n * 0.23) + "s";
    lights.appendChild(bulb);
  }

  /* =========================================================
     3. STARS, SNOW, HEARTS AND SPARKLES (one light canvas)
     ========================================================= */
  var canvas = document.getElementById("sky");
  var ctx = canvas.getContext("2d");
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var width = 0, height = 0, stars = [], floaters = [], opened = false, last = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function resize() {
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    var newWidth = canvas.clientWidth, newHeight = canvas.clientHeight;
    var widthChanged = newWidth !== width;
    width = newWidth;
    height = newHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    // Mobile toolbars change the height often, so only rebuild on width changes
    if (widthChanged) {
      stars = [];
      var count = Math.min(90, Math.round(width * height / 9000));
      for (var i = 0; i < count; i++) {
        stars.push({ x: rand(0, width), y: rand(0, height), r: rand(.5, 1.7), p: rand(0, 6.3) });
      }
      if (opened) startFloaters();
    }
  }

  function makeFloater(type, anywhere) {
    var up = type !== "snow";
    return {
      type: type,
      x: rand(0, width),
      y: anywhere ? rand(0, height) : (up ? height + 20 : -20),
      size: type === "snow" ? rand(2, 4.5) : type === "heart" ? rand(9, 16) : rand(3, 6),
      speed: type === "snow" ? rand(18, 42) : rand(12, 28),
      phase: rand(0, 6.3)
    };
  }

  function startFloaters() {
    var factor = (width < 600 ? 0.6 : 1) * (calm ? 0.35 : 1);
    var amounts = { snow: 55, heart: 12, spark: 22 };
    floaters = [];
    Object.keys(amounts).forEach(function (type) {
      for (var i = 0; i < amounts[type] * factor; i++) floaters.push(makeFloater(type, true));
    });
  }

  function heart(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * .45);
    ctx.bezierCurveTo(x - s, y - s * .15, x - s * .45, y - s * .8, x, y - s * .25);
    ctx.bezierCurveTo(x + s * .45, y - s * .8, x + s, y - s * .15, x, y + s * .45);
    ctx.fill();
  }

  function sparkle(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x, y, x + s, y);
    ctx.quadraticCurveTo(x, y, x, y + s);
    ctx.quadraticCurveTo(x, y, x - s, y);
    ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.fill();
  }

  function draw(now) {
    var dt = Math.min((now - last) / 1000, 0.05) || 0;
    last = now;
    var t = now / 1000;
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = "#fff";
    stars.forEach(function (s) {
      ctx.globalAlpha = .35 + .35 * Math.sin(t * 1.4 + s.p);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, 6.283);
      ctx.fill();
    });

    floaters.forEach(function (f, i) {
      var down = f.type === "snow";
      f.y += (down ? f.speed : -f.speed) * dt;
      var x = f.x + Math.sin(t * .8 + f.phase) * 16;
      if ((down && f.y > height + 20) || (!down && f.y < -20)) floaters[i] = makeFloater(f.type, false);

      if (f.type === "snow") {
        ctx.globalAlpha = .75;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(x, f.y, f.size / 1.5, 0, 6.283);
        ctx.fill();
      } else if (f.type === "heart") {
        ctx.globalAlpha = .6;
        ctx.fillStyle = "#e9c2ff";
        heart(x, f.y, f.size);
      } else {
        ctx.globalAlpha = .4 + .5 * Math.abs(Math.sin(t * 2 + f.phase));
        ctx.fillStyle = "#ffeaa7";
        sparkle(x, f.y, f.size);
      }
    });
    ctx.globalAlpha = 1;
    window.requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  window.requestAnimationFrame(draw);

  /* =========================================================
     4. BUTTONS AND LETTER
     ========================================================= */
  var openBtn = document.getElementById("openBtn");
  var surpriseBtn = document.getElementById("surpriseBtn");
  var stage = document.getElementById("stage");
  var intro = document.getElementById("intro");
  var modal = document.getElementById("modal");
  var closeBtn = document.getElementById("closeBtn");

  openBtn.addEventListener("click", function () {
    if (opened) return;
    opened = true;
    document.body.classList.add("open");
    stage.setAttribute("aria-hidden", "false");
    intro.setAttribute("aria-hidden", "true");
    openBtn.disabled = true;
    startFloaters();
  });

  function openLetter() {
    modal.hidden = false;
    closeBtn.focus({ preventScroll: true });
  }

  function closeLetter() {
    modal.hidden = true;
    surpriseBtn.focus({ preventScroll: true });
  }

  surpriseBtn.addEventListener("click", openLetter);
  closeBtn.addEventListener("click", closeLetter);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeLetter(); });
  document.addEventListener("keydown", function (e) {
    if (modal.hidden) return;
    if (e.key === "Escape") closeLetter();
    if (e.key === "Tab") { e.preventDefault(); closeBtn.focus(); }
  });
})();
