(function () {
  const svgNS = "http://www.w3.org/2000/svg";
  const field = document.getElementById("starfield");
  if (!field) return;

  // ---- Layer A: dim background stars (no connections) ----
  const dimStars = [[8,22],[15,7],[25,35],[38,14],[52,28],[63,8],[76,22],[88,35],[95,12],
    [3,48],[20,58],[35,72],[48,62],[62,75],[74,85],[86,58],[92,72],[5,88],[18,95],[30,88],
    [44,95],[56,82],[70,95],[82,78],[96,92],[40,38],[55,50],[70,42]];

  const layerA = document.getElementById("layerA");
  dimStars.forEach(([x, y], i) => {
    const g = document.createElementNS(svgNS, "g");
    const glow = document.createElementNS(svgNS, "circle");
    glow.setAttribute("cx", x); glow.setAttribute("cy", y); glow.setAttribute("r", "0.65");
    glow.setAttribute("fill", "rgba(255,255,255,0.055)");
    glow.setAttribute("class", "star-glow");
    glow.style.animationDelay = (i * 0.32) + "s";
    glow.style.animationDuration = (4 + (i % 3)) + "s";

    const dot = document.createElementNS(svgNS, "circle");
    dot.setAttribute("cx", x); dot.setAttribute("cy", y); dot.setAttribute("r", "0.22");
    dot.setAttribute("fill", "white");
    dot.setAttribute("class", "star-twinkle");
    dot.style.animationDelay = (i * 0.45) + "s";
    dot.style.animationDuration = (3.5 + (i % 4) * 0.5) + "s";

    g.appendChild(glow); g.appendChild(dot);
    layerA.appendChild(g);
  });

  // ---- Layer B: constellation stars + connecting lines ----
  const nodes = [[5,18],[18,10],[32,15],[50,5],[65,18],[80,12],[93,30],[10,42],[28,50],[48,44],
    [67,55],[85,70],[22,75],[42,82],[60,88],[78,92],[35,28],[72,38],[8,85],[90,82],
    [15,30],[38,42],[55,35],[70,65],[88,48],[25,62],[45,68],[62,58],[78,72],[95,55],
    [10,20],[30,5],[55,62],[82,25]];

  const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[7,8],[8,9],[9,10],[10,11],[12,13],[13,14],
    [14,15],[1,7],[3,9],[5,10],[6,11],[8,12],[9,13],[10,14],[0,16],[4,17],[15,18],[16,20],[20,7],
    [20,21],[21,8],[22,9],[22,23],[23,10],[24,11],[12,25],[13,26],[25,26],[26,27],[27,28],[14,27],
    [0,30],[30,7],[1,31],[31,2],[32,9],[33,5],[33,11],[16,21],[17,24],[19,29],[25,29]];

  // stars that read as "red" nodes — kept light/pale so they never
  // outshine the white constellation points
  const redNodes = new Set([0,4,8,12,16,21,28]);
  const LIGHT_RED = "#ff8a94";

  const layerB = document.getElementById("layerB");

  edges.forEach(([a, b], i) => {
    const line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", nodes[a][0]); line.setAttribute("y1", nodes[a][1]);
    line.setAttribute("x2", nodes[b][0]); line.setAttribute("y2", nodes[b][1]);
    line.setAttribute("stroke", "rgba(255,255,255,0.14)");
    line.setAttribute("stroke-width", "0.07");
    line.setAttribute("class", "constellation-line");
    line.style.animationDelay = (i * 0.16) + "s";
    layerB.appendChild(line);
  });

  nodes.forEach(([x, y], i) => {
    const isRed = redNodes.has(i);
    const isBig = i % 5 === 0;
    const g = document.createElementNS(svgNS, "g");

    const glow = document.createElementNS(svgNS, "circle");
    glow.setAttribute("cx", x); glow.setAttribute("cy", y);
    glow.setAttribute("r", isBig ? "1.8" : "1.1");
    // lighter, lower-alpha red glow so it stays soft rather than glaring
    glow.setAttribute("fill", isRed ? "rgba(255,138,148,0.14)" : "rgba(255,255,255,0.07)");
    glow.setAttribute("class", "star-glow");
    glow.style.animationDelay = (i * 0.19) + "s";

    const dot = document.createElementNS(svgNS, "circle");
    dot.setAttribute("cx", x); dot.setAttribute("cy", y);
    dot.setAttribute("r", isBig ? "0.6" : "0.38");
    dot.setAttribute("fill", isRed ? LIGHT_RED : "white");
    dot.setAttribute("class", "star-twinkle");
    dot.style.animationDelay = (i * 0.24) + "s";

    g.appendChild(glow); g.appendChild(dot);
    layerB.appendChild(g);
  });

  // ---- Floating × glyphs ----
  const glyphs = [
    { x: 3,  y: 5,  minSz: 90,  vw: 14, maxSz: 150, rotate: 18,  baseOpacity: .07, floatDy: -60, rotWig: 14, dur: 9   },
    { x: 75, y: 48, minSz: 70,  vw: 11, maxSz: 160, rotate: -10, baseOpacity: .08, floatDy: -50, rotWig: 10, dur: 7   },
    { x: 45, y: 12, minSz: 110, vw: 18, maxSz: 200, rotate: 6,   baseOpacity: .05, floatDy: -70, rotWig: 8,  dur: 13  },
    { x: 87, y: 3,  minSz: 75,  vw: 12, maxSz: 160, rotate: -28, baseOpacity: .07, floatDy: -55, rotWig: 18, dur: 6.5 },
    // { x: 12, y: 60, minSz: 85,  vw: 15, maxSz: 220, rotate: 35,  baseOpacity: .06, floatDy: -45, rotWig: 12, dur: 10  },
    { x: 58, y: 72, minSz: 55,  vw: 9,  maxSz: 100, rotate: -15, baseOpacity: .08, floatDy: -38, rotWig: 16, dur: 8   },
    { x: 28, y: 32, minSz: 65,  vw: 10, maxSz: 110, rotate: 42,  baseOpacity: .06, floatDy: -52, rotWig: 20, dur: 11  },
    { x: 91, y: 62, minSz: 60,  vw: 10, maxSz: 90, rotate: -5,  baseOpacity: .07, floatDy: -30, rotWig: 10, dur: 7.5 }
  ];

  const styleSheet = document.createElement("style");
  document.head.appendChild(styleSheet);

  glyphs.forEach((g, i) => {
    const name = "float-x-anim-" + i;
    const keyframes = `
      @keyframes ${name} {
        0%   { transform: translateY(0px) rotate(${g.rotate - g.rotWig}deg); opacity: ${g.baseOpacity}; }
        50%  { transform: translateY(${g.floatDy}px) rotate(${g.rotate + g.rotWig}deg); opacity: ${g.baseOpacity * 2.5}; }
        100% { transform: translateY(0px) rotate(${g.rotate - g.rotWig}deg); opacity: ${g.baseOpacity}; }
      }
    `;
    styleSheet.sheet.insertRule(keyframes, styleSheet.sheet.cssRules.length);

    const el = document.createElement("div");
    el.className = "float-x";
    el.textContent = "×";
    el.style.left = g.x + "%";
    el.style.top = g.y + "%";
    el.style.fontSize = `clamp(${g.minSz}px, ${g.vw}vw, ${g.maxSz}px)`;
    el.style.animation = `${name} ${g.dur}s ease-in-out ${i * 0.9}s infinite`;
    field.appendChild(el);
  });

  // ---- Entrance: constellation (layer B) resolves first, then the dim
  // field, glow and grid ease in behind it — one smooth transition rather
  // than everything popping in at once. Handled by the .sf-in class in
  // css/style.css; double rAF ensures the browser paints the opacity:0
  // starting state before we trigger the transition.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      field.classList.add("sf-in");
    });
  });
})();
