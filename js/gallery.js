/**
 * BHARAT DEFENCE ARCHIVE — WebGL Curved-Gallery Hub with Glass-Rim Post-Process
 * Built with Three.js r128 following the VEKTOR LAB optical architecture:
 *  - Infinite 30-mesh strip (3 × 10 featured defence posters) in a "smile" band
 *  - Per-vertex curved top edge + stepped bottom edge + hover scale + LIST/GRID morph
 *  - Real-pixel SDF rounded corners + 5×7 block-reveal glitch shader
 *  - Full-screen glass-slab refraction, RGB dispersion, and drifting edge light patches
 *  - Scroll-driven inertia easing, scrambling monospace title, 1px tick rule
 *  - Procedural 3D spinning cross accelerating with scroll speed
 *  - WebAudio square-wave SFX synthesizer + 5-preset background tint lerp
 */

(function () {
  'use strict';

  if (typeof THREE === 'undefined' || !window.BDA_DATA) {
    console.warn('Three.js or BDA_DATA missing — displaying accessible fallback gallery.');
    const fw = document.getElementById('webgl-fallback');
    const c = document.getElementById('gl-canvas');
    if (fw) fw.classList.add('active');
    if (c) c.style.display = 'none';
    return;
  }

  const items = window.BDA_DATA.getGalleryItems(); // 10 featured defence systems
  const COUNT = items.length;
  const COPIES = 3;
  const TOTAL = COUNT * COPIES; // 30 meshes

  const canvas = document.getElementById('gl-canvas');
  const labelsEl = document.getElementById('card-labels');
  const titleEl = document.getElementById('stage-title');
  const subEl = document.getElementById('stage-sub');
  const tickEl = document.getElementById('stage-tick');
  const crossWrap = document.getElementById('cross-wrap');
  const crossCanvas = document.getElementById('cross-canvas');
  const gridToggleBtn = document.getElementById('btn-grid-toggle');
  const sfxBtn = document.getElementById('btn-sfx');
  const portalBtn = document.getElementById('btn-portal');
  const portalDrawer = document.getElementById('portal-drawer');
  const portalClose = document.getElementById('portal-close');
  const toastEl = document.getElementById('toast');
  const detailOverlay = document.getElementById('detail-overlay');
  const detailClose = document.getElementById('detail-close');
  const detailImg = document.getElementById('detail-img');
  const detailBlocks = document.getElementById('detail-blocks');
  const detailKicker = document.getElementById('detail-kicker');
  const detailTitle = document.getElementById('detail-title');
  const detailDesc = document.getElementById('detail-desc');
  const detailSpecs = document.getElementById('detail-specs');
  const detailDossierLink = document.getElementById('detail-dossier-link');
  const detailServiceLink = document.getElementById('detail-service-link');
  const detailNote = document.getElementById('detail-note');
  const paletteBtns = Array.from(document.querySelectorAll('.palette-btn'));
  const srLinksEl = document.getElementById('stage-sr-links');
  const fallbackWrap = document.getElementById('webgl-fallback');
  const fallbackGrid = document.getElementById('webgl-fallback-grid');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Populate keyboard/screen-reader index of all 10 featured cards
  if (srLinksEl) {
    items.forEach((item, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = `${item.name} — ${item.serviceLabel} (${item.category})`;
      btn.addEventListener('click', () => openDetail(idx));
      li.appendChild(btn);
      srLinksEl.appendChild(li);
    });
  }

  function showWebGLFallback() {
    if (!fallbackWrap || !fallbackGrid) return;
    fallbackGrid.innerHTML = items.map((item) => `
      <article class="equip-card">
        <a href="pages/${encodeURIComponent(item.service)}.html" class="equip-thumb" aria-label="Explore ${item.serviceLabel.replace(/"/g, '&quot;')} educational overview">
          <img src="${item.image}" alt="${item.name.replace(/"/g, '&quot;')}" loading="lazy" />
          <span class="equip-service-tag">${item.serviceLabel}</span>
        </a>
        <div class="equip-body">
          <div class="equip-meta"><span>${item.origin}</span><span>${item.yearIntroduced}</span></div>
          <h3>${item.name}</h3>
          <p>${item.shortDesc}</p>
          <div class="equip-foot">
            <span style="color: var(--mute);">${item.manufacturer}</span>
            <a class="ui-link" href="pages/science.html">Science &amp; Tech →</a>
          </div>
        </div>
      </article>
    `).join('');
    fallbackWrap.classList.add('active');
    if (canvas) canvas.style.display = 'none';
  }

  // Palette targets (lerped at 5% per frame into uBase — dignified Indian defence tints)
  const PALETTES = {
    NAVY:   [0.043, 0.122, 0.227], // #0B1F3A
    CHAKRA: [0.025, 0.070, 0.200], // Deep Chakra Blue
    OLIVE:  [0.045, 0.100, 0.095], // Muted defence slate-olive
    SLATE:  [0.055, 0.105, 0.165], // Steel naval blue
    DEEP:   [0.027, 0.075, 0.145]  // Midnight Navy
  };
  let targetBase = new THREE.Vector3(...PALETTES.NAVY);
  let currentBase = new THREE.Vector3(...PALETTES.NAVY);

  // Dimensions & layout constants (normalized in viewport widths)
  const CARD_WN = 0.174;
  const GAP_N = 0.0046;
  const PITCH_N = CARD_WN + GAP_N; // 0.1786
  const SPAN_N = TOTAL * PITCH_N;

  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let isMobile = W < 760;

  // WebGL Renderer
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.error('WebGL init failed:', err);
    showWebGLFallback();
    return;
  }
  renderer.setPixelRatio(dpr);
  renderer.setSize(W, H, false);
  renderer.autoClear = false;

  // Render target for glass-rim post-process
  let rt = new THREE.WebGLRenderTarget(
    Math.max(1, Math.floor(W * dpr)),
    Math.max(1, Math.floor(H * dpr)),
    { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat }
  );

  // Scenes & orthographic cameras
  const scene = new THREE.Scene();
  const bgScene = new THREE.Scene();
  const postScene = new THREE.Scene();

  const cam = new THREE.OrthographicCamera(0, W, H, 0, -100, 100);
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  // Background shader (flat uBase with faint centre lift + ±0.006 grain)
  const bgMat = new THREE.ShaderMaterial({
    uniforms: {
      uBase: { value: currentBase.clone() },
      uRes: { value: new THREE.Vector2(W, H) },
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      uniform vec3 uBase;
      uniform vec2 uRes;
      uniform float uTime;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 c = (vUv - 0.5) * vec2(uRes.x / max(uRes.y, 1.0), 1.0);
        float dist = clamp(length(c) * 1.15, 0.0, 1.0);
        vec3 col = uBase * (1.0 + 0.25 * (1.0 - dist));
        float g = (hash(vUv * uRes + fract(uTime * 0.13)) - 0.5) * 0.012;
        col += g;
        gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false
  });
  bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat));

  // Glass-rim post-process shader (refraction, RGB dispersion, drifting edge lights)
  const postMat = new THREE.ShaderMaterial({
    uniforms: {
      tScene: { value: rt.texture },
      uRes: { value: new THREE.Vector2(W * dpr, H * dpr) },
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      uniform sampler2D tScene;
      uniform vec2 uRes;
      uniform float uTime;
      varying vec2 vUv;

      float sdRoundRect(vec2 p, vec2 b, float r) {
        vec2 q = abs(p) - b + vec2(r);
        return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
      }

      void main() {
        float W = uRes.x;
        float H = uRes.y;
        float m = min(W, H);
        vec2 px = vUv * uRes;
        vec2 halfSize = uRes * 0.5;
        vec2 p = px - halfSize;

        float cornerR = 0.22 * m;
        float sd = sdRoundRect(p, halfSize, cornerR);
        float d = max(-sd, 0.0);

        // Rim widened up to 30% along the bottom edge
        float rim = 0.17 * m * (1.0 + 0.30 * smoothstep(0.25, 0.0, vUv.y));
        float t = clamp(1.0 - d / max(rim, 1.0), 0.0, 1.0);

        // Outward normal via finite differences of the SDF
        float eps = 2.0;
        float dx = sdRoundRect(p + vec2(eps, 0.0), halfSize, cornerR) - sdRoundRect(p - vec2(eps, 0.0), halfSize, cornerR);
        float dy = sdRoundRect(p + vec2(0.0, eps), halfSize, cornerR) - sdRoundRect(p - vec2(0.0, eps), halfSize, cornerR);
        vec2 n = vec2(dx, dy);
        float nl = length(n);
        n = nl > 1e-5 ? n / nl : vec2(0.0);

        // Inward refraction offset
        float offMag = t * t * rim * 0.46;
        vec2 tang = vec2(-n.y, n.x);
        float spread = t * t * t * 0.003 * m;

        vec3 col = vec3(0.0);
        // 5-tap tangent average with RGB chromatic dispersion (1.06, 1.00, 0.94)
        for (int i = -2; i <= 2; i++) {
          float fi = float(i) * 0.5;
          vec2 tOff = tang * fi * spread;
          vec2 uvR = clamp((px - n * (offMag * 1.06) + tOff) / uRes, 0.0, 1.0);
          vec2 uvG = clamp((px - n * (offMag * 1.00) + tOff) / uRes, 0.0, 1.0);
          vec2 uvB = clamp((px - n * (offMag * 0.94) + tOff) / uRes, 0.0, 1.0);
          col.r += texture2D(tScene, uvR).r;
          col.g += texture2D(tScene, uvG).g;
          col.b += texture2D(tScene, uvB).b;
        }
        col /= 5.0;

        // Three drifting independent R, G, B edge-light patches
        float T = uTime;
        float ang = atan((px.y - H * 0.5) / H, (px.x - W * 0.5) / W);

        float lr = 0.5 + 0.5 * (0.62 * sin(2.0 * ang + 0.55 * T) + 0.38 * sin(3.0 * ang - 0.41 * T + 1.7));
        float lg = 0.5 + 0.5 * (0.62 * sin(2.0 * ang - 0.47 * T + 2.3) + 0.38 * sin(ang - 0.33 * T + 4.1));
        float lb = 0.5 + 0.5 * (0.62 * sin(ang + 0.38 * T + 4.6) + 0.38 * sin(3.0 * ang + 0.52 * T + 0.9));

        lr = smoothstep(0.32, 0.90, lr);
        lg = smoothstep(0.32, 0.90, lg);
        lb = smoothstep(0.32, 0.90, lb);
        lg *= (1.0 - 0.65 * lr); // prevents muddy yellow overlap

        float xEdge = min(px.x, W - px.x);
        float bottom = px.y;
        float top = H - px.y;
        float k = clamp(min(min(xEdge / (0.12 * W), bottom / (0.19 * H)), top / (0.09 * H)), 0.0, 1.0);
        float mask = pow(1.0 - k, 1.7);

        vec3 chakraGlow = vec3(0.06, 0.14, 0.42);
        vec3 navyGlow   = vec3(0.043, 0.122, 0.227);
        vec3 goldGlow   = vec3(0.52, 0.43, 0.22);
        float wGold = lr * 0.22;
        float wChakra = clamp(lg * 0.55 + lb * 0.45, 0.0, 1.0);
        vec3 L = mix(navyGlow, chakraGlow, wChakra) + goldGlow * wGold;
        float luma = dot(L, vec3(0.299, 0.587, 0.114));
        L = mix(L, vec3(luma), 0.12); // desaturated 12%

        col += L * mask * 0.34;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false
  });
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));

  // Shared math helpers (CPU mirror of vertex shader smile band)
  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function wrapSigned(val, span) {
    let v = ((val + span * 0.5) % span + span) % span - span * 0.5;
    return v;
  }

  /**
   * Computes exact CSS pixel position of (u, v) on a card mesh,
   * where u in [0,1] left->right and v in [0,1] top->bottom.
   */
  function cardPt(xNorm, u, v, scale, gridMix, gridRect) {
    const distMult = isMobile ? 1.6 : 1.0;
    const baseTop = isMobile ? 0.26 : 0.217;
    const baseBot = isMobile ? 0.60 : 0.659;

    const cardW = CARD_WN * W;
    const vxN = xNorm + (u - 0.5) * CARD_WN;
    const dxn = Math.abs(vxN) * distMult;
    const cxn = Math.abs(xNorm) * distMult;

    const topY = H * (baseTop - 0.03 * smoothstep(0.30, 0.45, dxn));
    const botY = H * (baseBot - 0.135 * smoothstep(0.12, 0.39, cxn));

    const midY = 0.5 * (topY + botY);
    const halfH = 0.5 * (botY - topY) * scale;
    const sx = (0.5 + vxN * (u - 0.5 === 0 ? 1 : 1)) * W;
    // Apply hover scale around card center x
    const cx = (0.5 + xNorm) * W;
    const localX = (u - 0.5) * cardW * scale;
    const stripX = cx + localX;
    const stripY = midY + (v - 0.5) * 2.0 * halfH;

    // Interpolate with grid rect when LIST/GRID morphs
    if (gridMix > 0.0001 && gridRect) {
      const gx = gridRect.x + u * gridRect.w;
      const gy = gridRect.y + v * gridRect.h;
      return {
        x: stripX + (gx - stripX) * gridMix,
        y: stripY + (gy - stripY) * gridMix
      };
    }
    return { x: stripX, y: stripY };
  }

  // Compute grid rect for index 0..9 in centred 5×2 layout
  function computeGridRect(idx) {
    if (isMobile) {
      // 2 cols × 5 rows on narrow screens
      const cols = 2;
      const rows = 5;
      const gw = W * 0.28;
      const gh = gw / 0.68;
      const maxTotalH = H * 0.72;
      const finalH = Math.min(gh, maxTotalH / rows - 10);
      const finalW = finalH * 0.68;
      const gapX = 14;
      const gapY = 12;
      const totalW = cols * finalW + (cols - 1) * gapX;
      const totalH = rows * finalH + (rows - 1) * gapY;
      const startX = (W - totalW) * 0.5;
      const startY = (H - totalH) * 0.5 + 10;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      return {
        x: startX + col * (finalW + gapX),
        y: startY + row * (finalH + gapY),
        w: finalW,
        h: finalH
      };
    }
    const cols = 5;
    const rows = 2;
    const gw = W * 0.13;
    const gh = gw / 0.68;
    const gapX = W * 0.022;
    const gapY = H * 0.036;
    const totalW = cols * gw + (cols - 1) * gapX;
    const totalH = rows * gh + (rows - 1) * gapY;
    const startX = (W - totalW) * 0.5;
    const startY = (H - totalH) * 0.5 + H * 0.015;
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    return {
      x: startX + col * (gw + gapX),
      y: startY + row * (gh + gapY),
      w: gw,
      h: gh
    };
  }

  // Card Shader Definition
  const CARD_VERT = `
    uniform float uX;
    uniform float uCardW;
    uniform vec2 uRes;
    uniform float uS;
    uniform float uGrid;
    uniform vec4 uGR; // x, y (top-down px), w, h
    uniform float uMobile;
    varying vec2 vUv;

    void main() {
      vUv = uv;
      float W = uRes.x;
      float H = uRes.y;
      float distMult = uMobile > 0.5 ? 1.6 : 1.0;
      float baseTop = uMobile > 0.5 ? 0.26 : 0.217;
      float baseBot = uMobile > 0.5 ? 0.60 : 0.659;

      // uv.x: 0..1 left->right, uv.y: 0..1 bottom->top
      float u = uv.x;
      float vTopDown = 1.0 - uv.y;

      float vxN = uX + (u - 0.5) * (uCardW / W);
      float dxn = abs(vxN) * distMult;
      float cxn = abs(uX) * distMult;

      float topY = H * (baseTop - 0.03 * smoothstep(0.30, 0.45, dxn));
      float botY = H * (baseBot - 0.135 * smoothstep(0.12, 0.39, cxn));

      float midY = 0.5 * (topY + botY);
      float halfH = 0.5 * (botY - topY) * uS;

      float cx = (0.5 + uX) * W;
      float stripX = cx + (u - 0.5) * uCardW * uS;
      float stripY = midY + (vTopDown - 0.5) * 2.0 * halfH;

      // Grid rect (top-down CSS px)
      float gx = uGR.x + u * uGR.z;
      float gy = uGR.y + vTopDown * uGR.w;

      float finalX = mix(stripX, gx, uGrid);
      float finalY = mix(stripY, gy, uGrid);

      // Convert top-down CSS Y to Three.js Ortho bottom-up Y
      gl_Position = projectionMatrix * modelViewMatrix * vec4(finalX, H - finalY, 0.0, 1.0);
    }
  `;

  const CARD_FRAG = `
    precision highp float;
    uniform sampler2D uTex;
    uniform float uLoaded;
    uniform float uTexAspect;
    uniform vec2 uSize;
    uniform float uRev;
    uniform float uSeed;
    uniform float uHover;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    vec2 coverUv(vec2 uv, float texAspect, float cardAspect) {
      vec2 res = uv;
      if (cardAspect > texAspect) {
        float scale = texAspect / cardAspect;
        res.y = (uv.y - 0.5) * scale + 0.5;
      } else {
        float scale = cardAspect / texAspect;
        res.x = (uv.x - 0.5) * scale + 0.5;
      }
      return clamp(res, 0.0, 1.0);
    }

    float sdRoundBox(vec2 p, vec2 b, float r) {
      vec2 q = abs(p) - b + vec2(r);
      return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
    }

    void main() {
      // Real-pixel SDF rounded corners (radius = 4.8% of card width)
      vec2 p = (vUv - 0.5) * uSize;
      float rad = uSize.x * 0.048;
      float d = sdRoundBox(p, uSize * 0.5, rad);
      float alpha = 1.0 - smoothstep(-0.8, 0.8, d);
      if (alpha < 0.01) discard;

      // 5×7 block-reveal glitch grid
      vec2 grid = vec2(5.0, 7.0);
      vec2 cell = floor(vUv * grid);
      vec2 cellCenter = (cell + 0.5) / grid;
      float r = hash(cell + vec2(uSeed * 13.7, uSeed * 29.3)) * 0.92 + 0.04;

      float cardAspect = uSize.x / max(uSize.y, 1.0);
      vec3 col = vec3(0.05);

      if (uLoaded > 0.5) {
        vec2 uvImg = coverUv(vUv, uTexAspect, cardAspect);
        vec2 uvCell = coverUv(cellCenter, uTexAspect, cardAspect);
        vec3 texCol = texture2D(uTex, uvImg).rgb;
        vec3 pixCol = texture2D(uTex, uvCell).rgb * 0.8;

        if (r > uRev) {
          col = vec3(0.043, 0.043, 0.058);
        } else if (uRev < 0.999 && uRev - r < 0.12) {
          col = mix(texCol, pixCol, 0.85);
        } else {
          col = texCol;
        }
      } else {
        col = vec3(0.05);
      }

      // Hover brightens by 8%
      col *= (1.0 + uHover * 0.08);
      gl_FragColor = vec4(col, alpha);
    }
  `;

  // Load 10 local poster textures with LinearFilter
  const loader = new THREE.TextureLoader();
  const textures = new Array(COUNT).fill(null);
  const loadedFlags = new Array(COUNT).fill(0);
  const texAspects = new Array(COUNT).fill(2 / 3);

  function toWebp(relPath) {
    return relPath.replace(/^assets\/images\//, 'assets/images-webp/').replace(/\.jpe?g$/i, '.webp');
  }

  function applyLoadedTexture(idx, tex) {
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    textures[idx] = tex;
    loadedFlags[idx] = 1;
    if (tex.image && tex.image.width && tex.image.height) {
      texAspects[idx] = tex.image.width / tex.image.height;
    }
    cards.forEach((c) => {
      if (c.itemIdx === idx) {
        c.mat.uniforms.uTex.value = tex;
        c.mat.uniforms.uLoaded.value = 1;
        c.mat.uniforms.uTexAspect.value = texAspects[idx];
      }
    });
  }

  items.forEach((item, idx) => {
    const webpUrl = toWebp(item.image);
    loader.load(
      webpUrl,
      (tex) => applyLoadedTexture(idx, tex),
      undefined,
      () => {
        loader.load(
          item.image,
          (tex) => applyLoadedTexture(idx, tex),
          undefined,
          (err) => console.warn('Texture load failed:', item.image, err)
        );
      }
    );
  });

  // Create 30 meshes (3 copies of 10 cards) + DOM labels
  const cardGeo = new THREE.PlaneGeometry(1, 1, 48, 1);
  const cards = [];

  for (let i = 0; i < TOTAL; i++) {
    const itemIdx = i % COUNT;
    const item = items[itemIdx];
    const seed = (i * 1.731) % 17.0;

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTex: { value: null },
        uLoaded: { value: 0 },
        uTexAspect: { value: 2 / 3 },
        uX: { value: 0 },
        uCardW: { value: CARD_WN * W },
        uRes: { value: new THREE.Vector2(W, H) },
        uSize: { value: new THREE.Vector2(CARD_WN * W, H * 0.4) },
        uS: { value: 1.0 },
        uGrid: { value: 0.0 },
        uGR: { value: new THREE.Vector4(0, 0, 100, 140) },
        uMobile: { value: isMobile ? 1 : 0 },
        uRev: { value: 0.0 },
        uSeed: { value: seed },
        uHover: { value: 0.0 }
      },
      vertexShader: CARD_VERT,
      fragmentShader: CARD_FRAG,
      transparent: true,
      depthTest: false,
      depthWrite: false
    });

    const mesh = new THREE.Mesh(cardGeo, mat);
    mesh.frustumCulled = false;
    scene.add(mesh);

    const lbl = document.createElement('div');
    lbl.className = 'card-label';
    lbl.textContent = item.code;
    labelsEl.appendChild(lbl);

    cards.push({
      mesh,
      mat,
      lbl,
      i,
      itemIdx,
      item,
      copy: Math.floor(i / COUNT),
      xNorm: 0,
      hover: 0,
      scale: 1,
      wasVisible: false,
      revStart: null,
      revDelay: 0,
      revValue: 0,
      introDone: false
    });
  }

  // ---- Audio (WebAudio square-wave blips) ----
  let sfxOn = false;
  let audioCtx = null;
  function blip(freq, dur = 0.045, gainVal = 0.035) {
    if (!sfxOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur + 0.01);
    } catch (_) {}
  }

  sfxBtn.addEventListener('click', () => {
    sfxOn = !sfxOn;
    sfxBtn.classList.toggle('on', sfxOn);
    sfxBtn.setAttribute('aria-pressed', String(sfxOn));
    if (sfxOn) blip(660, 0.055, 0.04);
  });

  // ---- Toast helper ----
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 1800);
  }

  // ---- State & Input (scroll-driven only, no idle drift, no snapping) ----
  let pos = 0.0;
  let target = 0.0;
  let gridTarget = 0.0;
  let gridMix = 0.0;
  let activeCenterIdx = 0;
  let lastCenterItemIdx = -1;
  let pointerX = -9999;
  let pointerY = -9999;
  let hoveredCard = null;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartTarget = 0;
  let dragMoved = 0;
  let scrambleTick = 0;
  let overlayOpen = false;
  let portalOpen = false;
  let startTime = 0;
  let lastTime = 0;

  // Center initial hero cleanly (LCA TEJAS)
  const initialIndex = 0;
  pos = initialIndex * PITCH_N;
  target = pos;

  function triggerGridReveal(nowSec) {
    cards.forEach((c) => {
      c.revStart = nowSec;
      c.revDelay = Math.random() * 0.14;
      c.revValue = 0;
      c.introDone = true;
    });
  }

  // Wheel (either axis) — yields cleanly when scrolled below the hero stage
  window.addEventListener(
    'wheel',
    (e) => {
      if (window.scrollY > 12 || overlayOpen || portalOpen || gridTarget > 0.5) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      target += delta * 0.00042 * (isMobile ? 2.0 : 1.0);
    },
    { passive: true }
  );

  // Pointer drag & click picking
  function pickCardAt(px, py) {
    // In grid mode check copy === 1 (one clean set of 10 cards)
    for (let i = cards.length - 1; i >= 0; i--) {
      const c = cards[i];
      if (gridMix > 0.5 && c.copy !== 1) continue;
      if (gridMix <= 0.5 && Math.abs(c.xNorm) > 0.72) continue;
      const gr = computeGridRect(c.itemIdx);
      const tl = cardPt(c.xNorm, 0, 0, c.scale, gridMix, gr);
      const tr = cardPt(c.xNorm, 1, 0, c.scale, gridMix, gr);
      const br = cardPt(c.xNorm, 1, 1, c.scale, gridMix, gr);
      const bl = cardPt(c.xNorm, 0, 1, c.scale, gridMix, gr);
      const minX = Math.min(tl.x, bl.x);
      const maxX = Math.max(tr.x, br.x);
      const minY = Math.min(tl.y, tr.y);
      const maxY = Math.max(bl.y, br.y);
      if (px >= minX && px <= maxX && py >= minY && py <= maxY) {
        return c;
      }
    }
    return null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (overlayOpen || portalOpen) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartTarget = target;
    dragMoved = 0;
  });

  window.addEventListener('pointermove', (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (isDragging && gridTarget < 0.5) {
      const dx = e.clientX - dragStartX;
      dragMoved = Math.max(dragMoved, Math.abs(dx));
      target = dragStartTarget - (dx / W) * 1.1;
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    if (dragMoved < 6 && !overlayOpen && !portalOpen) {
      const hit = pickCardAt(e.clientX, e.clientY);
      if (hit) openDetail(hit.itemIdx);
    }
  });

  let lastFocusBeforeDialog = null;

  function getFocusable(container) {
    return Array.from(container.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      .filter((el) => el.offsetParent !== null);
  }

  function trapFocus(e, container) {
    const focusables = getFocusable(container);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      if (overlayOpen) trapFocus(e, detailOverlay);
      else if (portalOpen) trapFocus(e, portalDrawer);
      return;
    }
    if (e.key === 'Escape') {
      if (overlayOpen) closeDetail();
      else if (portalOpen) closePortal();
      return;
    }
    if (overlayOpen || portalOpen || gridTarget > 0.5) return;
    if (e.key === 'ArrowRight') {
      target = Math.round(target / PITCH_N + 1) * PITCH_N;
    } else if (e.key === 'ArrowLeft') {
      target = Math.round(target / PITCH_N - 1) * PITCH_N;
    }
  });

  // LIST/GRID morph toggle
  gridToggleBtn.addEventListener('click', () => {
    gridTarget = gridTarget < 0.5 ? 1.0 : 0.0;
    document.body.classList.toggle('grid-mode', gridTarget > 0.5);
    gridToggleBtn.classList.toggle('active', gridTarget > 0.5);
    blip(gridTarget > 0.5 ? 520 : 390, 0.05, 0.03);
    triggerGridReveal(performance.now() * 0.001 - startTime);
  });

  // Palette buttons
  paletteBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.palette;
      if (!PALETTES[key]) return;
      targetBase.set(...PALETTES[key]);
      paletteBtns.forEach((b) => b.classList.toggle('active', b === btn));
      blip(660, 0.035, 0.02);
    });
  });

  // Spinning Cross click -> jump 3–6 cards ahead
  function jumpCross() {
    if (overlayOpen || portalOpen || gridTarget > 0.5) return;
    const steps = 3 + Math.floor(Math.random() * 4);
    target += steps * PITCH_N;
    blip(220, 0.08, 0.045);
    showToast(`JUMPED +${steps} SYSTEMS`);
  }
  crossWrap.addEventListener('click', jumpCross);
  crossWrap.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      jumpCross();
    }
  });

  // Portal Drawer
  function openPortal() {
    lastFocusBeforeDialog = document.activeElement;
    portalOpen = true;
    portalDrawer.classList.add('open');
    portalDrawer.setAttribute('aria-hidden', 'false');
    portalBtn.setAttribute('aria-expanded', 'true');
    blip(440, 0.045, 0.03);
    setTimeout(() => portalClose.focus(), 50);
  }
  function closePortal() {
    portalOpen = false;
    portalDrawer.classList.remove('open');
    portalDrawer.setAttribute('aria-hidden', 'true');
    portalBtn.setAttribute('aria-expanded', 'false');
    if (lastFocusBeforeDialog && typeof lastFocusBeforeDialog.focus === 'function') {
      lastFocusBeforeDialog.focus();
    } else {
      portalBtn.focus();
    }
  }
  portalBtn.addEventListener('click', openPortal);
  portalClose.addEventListener('click', closePortal);

  // Detail Overlay with 5×7 vanishing dark-block grid
  let blockTimers = [];
  function openDetail(itemIdx) {
    const item = items[itemIdx];
    if (!item) return;
    lastFocusBeforeDialog = document.activeElement;
    overlayOpen = true;
    blip(440, 0.06, 0.04);

    detailKicker.textContent = `ARCHIVE EXHIBIT ${String(itemIdx + 1).padStart(2, '0')} / ${COUNT} · ${item.serviceLabel.toUpperCase()}`;
    detailTitle.textContent = item.code;
    detailDesc.textContent = item.shortDesc;
    detailImg.onerror = () => {
      detailImg.onerror = null;
      detailImg.src = item.image;
    };
    detailImg.src = toWebp(item.image);
    detailImg.alt = item.name;
    detailDossierLink.href = 'pages/science.html';
    detailServiceLink.href = `pages/${item.service}.html`;
    detailServiceLink.textContent = `${item.serviceLabel.toUpperCase()} OVERVIEW`;
    detailNote.textContent = `Educational archive exhibit (non-operational overview). Independent public reference — not affiliated with the Government of India or Armed Forces.`;

    // Populate high-level educational context (non-operational)
    const specEntries = [
      ['Origin', item.origin],
      ['Institution', item.manufacturer],
      ['Milestone Year', String(item.yearIntroduced)],
      ['Service Branch', item.serviceLabel]
    ];
    detailSpecs.innerHTML = specEntries
      .map(
        ([k, v]) =>
          `<div class="detail-spec-item"><span>${k}</span><strong>${v}</strong></div>`
      )
      .join('');

    // Build 5×7 block overlay that vanishes randomly (300–1000 ms), or immediately if reducedMotion
    blockTimers.forEach((id) => clearTimeout(id));
    blockTimers = [];
    detailBlocks.innerHTML = '';
    if (!reducedMotion) {
      for (let i = 0; i < 35; i++) {
        const cell = document.createElement('div');
        cell.className = 'block-cell';
        detailBlocks.appendChild(cell);
        const delay = 300 + Math.random() * 700;
        blockTimers.push(setTimeout(() => cell.classList.add('gone'), delay));
      }
    }

    detailOverlay.classList.add('open');
    detailOverlay.setAttribute('aria-hidden', 'false');
    setTimeout(() => detailClose.focus(), 50);
  }

  function closeDetail() {
    overlayOpen = false;
    detailOverlay.classList.remove('open');
    detailOverlay.setAttribute('aria-hidden', 'true');
    if (lastFocusBeforeDialog && typeof lastFocusBeforeDialog.focus === 'function') {
      lastFocusBeforeDialog.focus();
    }
  }
  detailClose.addEventListener('click', closeDetail);

  // Scrambling title generator (random 2–3 char + space + 3–4 char from A–Z0–9)
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  function randomCode() {
    const aLen = 2 + Math.floor(Math.random() * 2);
    const bLen = 3 + Math.floor(Math.random() * 2);
    let out = '';
    for (let i = 0; i < aLen; i++) out += CHARS[Math.floor(Math.random() * CHARS.length)];
    out += ' ';
    for (let i = 0; i < bLen; i++) out += CHARS[Math.floor(Math.random() * CHARS.length)];
    return out;
  }

  // ---- Procedural 3D Spinning Cross (Canvas2D, dark-on-black + screen blend) ----
  const cCtx = crossCanvas.getContext('2d');
  let crossAngle = 0;
  function drawSpinningCross(dt, velNorm) {
    const cw = crossCanvas.clientWidth || 220;
    const ch = crossCanvas.clientHeight || 124;
    if (crossCanvas.width !== Math.floor(cw * dpr) || crossCanvas.height !== Math.floor(ch * dpr)) {
      crossCanvas.width = Math.max(1, Math.floor(cw * dpr));
      crossCanvas.height = Math.max(1, Math.floor(ch * dpr));
    }
    cCtx.save();
    cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cCtx.fillStyle = '#000';
    cCtx.fillRect(0, 0, cw, ch);

    const speed = reducedMotion ? 0 : (1.05 + Math.min(velNorm * 14.0, 9.0));
    crossAngle += dt * speed;

    const cx = cw * 0.5;
    const cy = ch * 0.5;
    const scale = Math.min(cw, ch) * 0.34;
    const cosY = Math.cos(crossAngle);
    const sinY = Math.sin(crossAngle);
    const tiltX = 0.28;
    const cosX = Math.cos(tiltX);
    const sinX = Math.sin(tiltX);

    function proj(x, y, z) {
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;
      const ry = y * cosX - rz * sinX;
      const fz = y * sinX + rz * cosX;
      const persp = 3.2 / (3.2 + fz);
      return [cx + rx * scale * persp, cy + ry * scale * persp, fz];
    }

    // Build 3 orthogonal arm boxes for a sleek minimalist 3D plus sign
    const arms = [
      { dx: 1.0, dy: 0.22, dz: 0.22 },
      { dx: 0.22, dy: 1.0, dz: 0.22 }
    ];
    const faces = [];
    arms.forEach((a) => {
      const pts = [
        [-a.dx, -a.dy, -a.dz], [a.dx, -a.dy, -a.dz], [a.dx, a.dy, -a.dz], [-a.dx, a.dy, -a.dz],
        [-a.dx, -a.dy,  a.dz], [a.dx, -a.dy,  a.dz], [a.dx, a.dy,  a.dz], [-a.dx, a.dy,  a.dz]
      ];
      const quads = [
        { idx: [0, 1, 2, 3], n: [0, 0, -1] },
        { idx: [4, 5, 6, 7], n: [0, 0, 1] },
        { idx: [0, 1, 5, 4], n: [0, -1, 0] },
        { idx: [3, 2, 6, 7], n: [0, 1, 0] },
        { idx: [0, 3, 7, 4], n: [-1, 0, 0] },
        { idx: [1, 2, 6, 5], n: [1, 0, 0] }
      ];
      quads.forEach((q) => {
        const p2 = q.idx.map((k) => proj(pts[k][0], pts[k][1], pts[k][2]));
        const avgZ = p2.reduce((s, p) => s + p[2], 0) * 0.25;
        // Simple rotated normal lighting
        const nx = q.n[0] * cosY - q.n[2] * sinY;
        const nz = q.n[0] * sinY + q.n[2] * cosY;
        const ny = q.n[1] * cosX - nz * sinX;
        const fz = q.n[1] * sinX + nz * cosX;
        const light = Math.max(0.1, nx * 0.45 - ny * 0.55 - fz * 0.65);
        faces.push({ p2, avgZ, light });
      });
    });

    faces.sort((a, b) => b.avgZ - a.avgZ);
    faces.forEach((f) => {
      cCtx.beginPath();
      cCtx.moveTo(f.p2[0][0], f.p2[0][1]);
      for (let i = 1; i < 4; i++) cCtx.lineTo(f.p2[i][0], f.p2[i][1]);
      cCtx.closePath();
      const v = Math.floor(38 + f.light * 175);
      cCtx.fillStyle = `rgb(${v}, ${v}, ${Math.min(255, v + 12)})`;
      cCtx.fill();
      cCtx.strokeStyle = `rgba(231, 228, 238, ${(0.22 + f.light * 0.4).toFixed(2)})`;
      cCtx.lineWidth = 0.8;
      cCtx.stroke();
    });
    cCtx.restore();
  }

  // ---- Resize ----
  function onResize() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    isMobile = W < 760;

    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    rt.setSize(Math.max(1, Math.floor(W * dpr)), Math.max(1, Math.floor(H * dpr)));

    cam.left = 0;
    cam.right = W;
    cam.top = H;
    cam.bottom = 0;
    cam.updateProjectionMatrix();

    bgMat.uniforms.uRes.value.set(W, H);
    postMat.uniforms.uRes.value.set(W * dpr, H * dpr);

    cards.forEach((c) => {
      c.mat.uniforms.uRes.value.set(W, H);
      c.mat.uniforms.uCardW.value = CARD_WN * W;
      c.mat.uniforms.uMobile.value = isMobile ? 1 : 0;
    });
  }
  window.addEventListener('resize', onResize);

  // ---- Animation Loop ----
  function frame(nowMs) {
    requestAnimationFrame(frame);
    const now = nowMs * 0.001;
    if (!startTime) {
      startTime = now;
      lastTime = now;
    }
    const elapsed = now - startTime;
    const dt = Math.min(now - lastTime, 0.05);
    lastTime = now;

    // Inertia easing (reference: ~10-frame ramp, ~30-frame decay at 30fps)
    const easePos = 1 - Math.pow(1 - 0.12, dt * 30);
    pos += (target - pos) * easePos;

    // Grid morph easing
    const easeGrid = 1 - Math.pow(0.88, dt * 60);
    gridMix += (gridTarget - gridMix) * easeGrid;

    // Background tint lerp at 5% per frame
    currentBase.lerp(targetBase, 0.05);
    bgMat.uniforms.uBase.value.copy(currentBase);
    bgMat.uniforms.uTime.value = elapsed;
    postMat.uniforms.uTime.value = elapsed;

    // Pointer hover detection
    hoveredCard = !overlayOpen && !portalOpen ? pickCardAt(pointerX, pointerY) : null;
    canvas.style.cursor = hoveredCard ? 'pointer' : isDragging ? 'grabbing' : 'default';

    // Update all 30 cards
    let bestCard = cards[0];
    let bestDist = Infinity;

    for (let i = 0; i < cards.length; i++) {
      const c = cards[i];
      const xNorm = wrapSigned(i * PITCH_N - pos, SPAN_N);
      c.xNorm = xNorm;

      const absX = Math.abs(xNorm);
      if (absX < bestDist) {
        bestDist = absX;
        bestCard = c;
      }

      // Hover smooth
      const hTarget = hoveredCard === c ? 1.0 : 0.0;
      c.hover += (hTarget - c.hover) * 0.18;
      c.scale = 1.0 + c.hover * 0.015;

      // Grid rect for this item
      const gr = computeGridRect(c.itemIdx);
      const isVisible = gridMix > 0.2 ? c.copy === 1 : absX < 0.62;

      // Block-reveal logic
      if (!c.introDone) {
        const introRev = (elapsed - 0.2 - absX * 0.8) / 0.9;
        c.revValue = Math.max(0, Math.min(1, introRev));
        if (introRev >= 1.0) {
          c.introDone = true;
          c.revValue = 1.0;
        } else if (elapsed > 2.2) {
          c.introDone = true;
          c.revStart = elapsed;
          c.revDelay = 0;
        }
      } else if (isVisible && !c.wasVisible) {
        c.revStart = elapsed;
        c.revDelay = Math.random() * 0.12;
      }
      if (c.introDone && c.revStart !== null) {
        const rv = (elapsed - c.revStart - c.revDelay) / 0.75;
        c.revValue = Math.max(0, Math.min(1, rv));
        if (rv >= 1.0) {
          c.revStart = null;
          c.revValue = 1.0;
        }
      }
      c.wasVisible = isVisible;

      // Hide duplicate copies in grid mode so only 10 cards appear
      c.mesh.visible = gridMix > 0.08 ? c.copy === 1 || gridMix < 0.95 : absX < 0.85;

      // On-screen size for exact SDF rounded corners
      const tl = cardPt(xNorm, 0, 0, c.scale, gridMix, gr);
      const tr = cardPt(xNorm, 1, 0, c.scale, gridMix, gr);
      const bl = cardPt(xNorm, 0, 1, c.scale, gridMix, gr);
      const wPx = Math.max(1, Math.hypot(tr.x - tl.x, tr.y - tl.y));
      const hPx = Math.max(1, Math.hypot(bl.x - tl.x, bl.y - tl.y));

      c.mat.uniforms.uX.value = xNorm;
      c.mat.uniforms.uS.value = c.scale;
      c.mat.uniforms.uGrid.value = gridMix;
      c.mat.uniforms.uGR.value.set(gr.x, gr.y, gr.w, gr.h);
      c.mat.uniforms.uSize.value.set(wPx, hPx);
      c.mat.uniforms.uRev.value = c.revValue;
      c.mat.uniforms.uHover.value = c.hover;

      // Position tilted DOM label above card top-left corner (+2px right, -0.6% H up)
      // On mobile strip, only show the active center card label to avoid horizontal collisions.
      // In LIST/GRID mode, show crisp labels beneath the 10 unique cards (copy === 1).
      if (gridMix < 0.35 && absX < 0.68) {
        const showStripLbl = isMobile ? absX < PITCH_N * 0.55 : true;
        if (showStripLbl) {
          const angle = Math.atan2(tr.y - tl.y, tr.x - tl.x);
          const fadeEdge = isMobile ? (1 - smoothstep(PITCH_N * 0.32, PITCH_N * 0.55, absX)) : (absX > 0.52 ? 1 - (absX - 0.52) / 0.16 : 1);
          c.lbl.style.opacity = String((1 - gridMix / 0.35) * fadeEdge);
          c.lbl.style.width = '';
          c.lbl.style.textAlign = '';
          c.lbl.style.fontSize = '';
          c.lbl.style.transform = `translate3d(${(tl.x + 2).toFixed(1)}px, ${(tl.y - H * 0.006 - 15).toFixed(1)}px, 0) rotate(${angle.toFixed(4)}rad)`;
        } else {
          c.lbl.style.opacity = '0';
        }
      } else if (gridMix > 0.65 && c.copy === 1) {
        const gridFade = (gridMix - 0.65) / 0.35;
        c.lbl.style.opacity = String(gridFade);
        c.lbl.style.width = `${Math.max(40, gr.w).toFixed(1)}px`;
        c.lbl.style.textAlign = 'center';
        c.lbl.style.fontSize = isMobile ? '10px' : '11px';
        c.lbl.style.overflow = 'hidden';
        c.lbl.style.textOverflow = 'ellipsis';
        c.lbl.style.transform = `translate3d(${gr.x.toFixed(1)}px, ${(gr.y + gr.h + 4).toFixed(1)}px, 0)`;
      } else {
        c.lbl.style.opacity = '0';
      }
    }

    // Center card updates & rule tick
    activeCenterIdx = bestCard.itemIdx;
    if (activeCenterIdx !== lastCenterItemIdx) {
      if (lastCenterItemIdx !== -1) blip(1400, 0.028, 0.022);
      lastCenterItemIdx = activeCenterIdx;
      tickEl.style.left = `${(activeCenterIdx / (COUNT - 1)) * 100}%`;
      const activeItem = items[activeCenterIdx];
      subEl.textContent = `${activeItem.serviceLabel.toUpperCase()} · ${activeItem.category.toUpperCase()} · ${activeItem.yearIntroduced}`;
    }

    // Scrambling monospace title while strip moves (skip when reduced motion requested)
    const deltaVel = Math.abs(target - pos);
    if (!reducedMotion && deltaVel > 0.004) {
      scrambleTick++;
      if (scrambleTick % 3 === 0) {
        titleEl.textContent = randomCode();
      }
    } else {
      titleEl.textContent = items[activeCenterIdx].code;
    }

    // Procedural spinning 3D cross
    if (gridMix < 0.95) {
      drawSpinningCross(dt, deltaVel);
    }

    // Render pass 1: background + cards -> offscreen WebGLRenderTarget
    renderer.setRenderTarget(rt);
    renderer.clear();
    renderer.render(bgScene, quadCam);
    renderer.render(scene, cam);

    // Render pass 2: glass-rim post-process -> screen
    renderer.setRenderTarget(null);
    renderer.clear();
    renderer.render(postScene, quadCam);
  }

  // Start render loop after fonts ready
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => requestAnimationFrame(frame));
  } else {
    requestAnimationFrame(frame);
  }
})();
