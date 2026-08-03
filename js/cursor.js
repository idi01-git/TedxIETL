/* ============================================================
   TEDxIETLucknow — Custom Cursor
   Self-contained: injects its own styles and DOM elements,
   so all you need is:
       <script src="js/cursor.js"></script>
   right before </body>.
============================================================ */
(function () {

    // Skip entirely on touch devices (no real cursor to replace)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    /* -------------------- CONFIG -------------------- */
    const CONFIG = {

        // ---- Main dot ----
        dotSize: 8,               // px, diameter of the center dot
        dotColor: "#ffffffca",

        // ---- Trail circles ----
        trailCount: 50,           // how many trailing circles to generate
        trailBaseSize: 23,        // px, size of the FIRST (biggest) circle
        trailMinScale: 0.15,      // last circle's size = trailBaseSize * trailMinScale
        trailOpacityStart: 0.8,   // opacity of the first circle
        trailOpacityEnd: 0.05,    // opacity of the last circle
        trailEase: 0.23,          // 0-1, how fast each circle chases the one before it

        // ---- Magnetic buttons/links ----
        magneticSelector: ".btn, .nav-cta", // elements that get the magnetic pull
        magneticStrength: 0.025,  // 0-1, how strongly the element pulls toward the cursor
        magneticRadius: 60,       // px, extra padding around the element that starts the pull

        // ---- Idle / away behavior ----
        idleTimeout: 2500,        // ms of no mouse movement before the cursor fades out
        fadeDuration: 0.3,        // seconds, how long the fade in/out takes

        // ---- Colors (falls back to the TEDx red if the CSS var isn't found) ----
        color: "var(--red, #EB0028)"
    };

    /* -------------------- INJECT STYLES -------------------- */
    const style = document.createElement("style");
    style.id = "custom-cursor-styles";
    style.textContent = `
        * { cursor: none !important; }

        #custom-cursor-root{
            opacity: 1;
            transition: opacity ${CONFIG.fadeDuration}s ease;
        }
        #custom-cursor-root.cursor-hidden{
            opacity: 0;
        }

        .cursor-dot{
            position: fixed;
            top: 0; left: 0;
            width: ${CONFIG.dotSize}px;
            height: ${CONFIG.dotSize}px;
            border-radius: 50%;
            background: ${CONFIG.dotColor};
            pointer-events: none;
            z-index: 999999;
            will-change: transform;
        }

        .cursor-trail{
            position: fixed;
            top: 0; left: 0;
            border-radius: 50%;
            background: radial-gradient(circle, ${CONFIG.color}, ${CONFIG.color});
            pointer-events: none;
            z-index: 999997;
            will-change: transform;
        }

        .cursor-magnetic{
            transition: transform .35s cubic-bezier(.2,.9,.3,1.4);
            will-change: transform;
        }
        .cursor-magnetic.cursor-magnetic-active{
            transition: transform .05s linear;
        }

        @media (prefers-reduced-motion: reduce){
            #custom-cursor-root{ display: none; }
            * { cursor: auto !important; }
        }
    `;
    document.head.appendChild(style);

    /* -------------------- BUILD ELEMENTS -------------------- */
    // Everything cursor-related lives inside one wrapper so idle-fade
    // and leave/enter fading can just toggle opacity on this one node.
    const cursorRoot = document.createElement("div");
    cursorRoot.id = "custom-cursor-root";
    document.body.appendChild(cursorRoot);

    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    cursorRoot.appendChild(dot);

    const trails = [];
    for (let i = 0; i < CONFIG.trailCount; i++) {

        const t = document.createElement("div");
        t.className = "cursor-trail";

        const progress = CONFIG.trailCount <= 1 ? 0 : i / (CONFIG.trailCount - 1);
        const scale = 1 - progress * (1 - CONFIG.trailMinScale);
        const opacity = CONFIG.trailOpacityStart -
            progress * (CONFIG.trailOpacityStart - CONFIG.trailOpacityEnd);
        const size = CONFIG.trailBaseSize * scale;

        t.style.width = `${size}px`;
        t.style.height = `${size}px`;
        t.style.opacity = opacity;

        cursorRoot.appendChild(t);
        trails.push(t);
    }

    /* -------------------- MOVEMENT -------------------- */
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dotHalf = CONFIG.dotSize / 2;

    trails.forEach(t => { t.x = mouse.x; t.y = mouse.y; });

    window.addEventListener("mousemove", e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;

        // Offset by half the dot's OWN size so it's centered exactly
        // on the cursor point (fixes the earlier off-center bug, which
        // happened because setting style.transform here was silently
        // overwriting the CSS translate(-50%,-50%) centering rule).
        dot.style.transform = `translate(${mouse.x - dotHalf}px, ${mouse.y - dotHalf}px)`;
    });

    function animate() {

        let x = mouse.x;
        let y = mouse.y;

        trails.forEach((trail, index) => {

            const half = trail.offsetWidth / 2 || CONFIG.trailBaseSize / 2;
            trail.style.transform = `translate(${x - half}px, ${y - half}px)`;

            trail.x = x;
            trail.y = y;

            const next = trails[index + 1] || trails[0];
            x += (next.x - x) * CONFIG.trailEase;
            y += (next.y - y) * CONFIG.trailEase;
        });

        requestAnimationFrame(animate);
    }
    animate();

    /* -------------------- IDLE / AWAY FADE -------------------- */
    let idleTimer;

    function showCursor() {
        cursorRoot.classList.remove("cursor-hidden");
        clearTimeout(idleTimer);
        idleTimer = setTimeout(
            () => cursorRoot.classList.add("cursor-hidden"),
            CONFIG.idleTimeout
        );
    }

    function hideCursor() {
        clearTimeout(idleTimer);
        cursorRoot.classList.add("cursor-hidden");
    }

    window.addEventListener("mousemove", showCursor);

    // Detect the mouse actually leaving/entering the browser viewport
    // (relatedTarget/toElement is null only at the true edge of the page).
    document.addEventListener("mouseout", e => {
        if (!e.relatedTarget && !e.toElement) hideCursor();
    });
    document.addEventListener("mouseover", e => {
        if (!e.relatedTarget && !e.toElement) showCursor();
    });

    showCursor(); // start the idle timer on load

    /* -------------------- MAGNETIC ELEMENTS -------------------- */
    document.querySelectorAll(CONFIG.magneticSelector).forEach(el => {

        el.classList.add("cursor-magnetic");
        let isNear = false;

        window.addEventListener("mousemove", e => {

            const rect = el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const dx = e.clientX - centerX;
            const dy = e.clientY - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            const activation =
                Math.max(rect.width, rect.height) / 2 + CONFIG.magneticRadius;

            if (distance < activation) {

                if (!isNear) {
                    isNear = true;
                    el.classList.add("cursor-magnetic-active");
                }

                el.style.transform =
                    `translate(${dx * CONFIG.magneticStrength}px, ${dy * CONFIG.magneticStrength}px)`;

            } else if (isNear) {

                isNear = false;
                el.classList.remove("cursor-magnetic-active");
                el.style.transform = "translate(0px, 0px)";
            }
        });
    });

})();
