/**
 * Architectural White-Model / Minimalist Papercraft Hero Scene
 * ------------------------------------------------------------
 * PAPER SPEC:
 * BRIEF      Minimalist low-saturation architectural white-model papercraft hero background
 *            harmonized with Hongtao Yu's portfolio (Morandi warm editorial palette).
 *            Calm, flat cotton-paper safe zone on the left-center for hero typography;
 *            sculptural folded pavilions, Bologna-inspired arched colonnades, stepped
 *            belvedere terrace, faceted beacon tower, and layered contour sails on the right.
 * STOCK      Fine archival cotton cardstock (#F9F7F2), quiet subtle tooth and light fibre.
 * PALETTE    canvas #F6F4EF | surface #FFFFFF/#F4F1EA | line #E4DFD7 | ink #1C1E21/#4A4F55
 *            rational #5F7687 | emotional #B89F8D | growth #6E8577
 *            day leak #ADA193 | day haze #F6F4EF | night leak #25344D | night haze #161C24
 * LIGHT      Architectural studio daylight: warm-white key #FFF6EA ([-0.78, 0.92, 0.52]),
 *            airy cool-neutral fill #ECF0F4, soft hemisphere, subtle breathing drift after 1.8s.
 * LENS       25 deg vertical FOV, 46 deg pitch down, distance 66, macro tilt-shift DOF focused
 *            on the right architectural pavilion cluster; seamless ground past every edge.
 * MOTION     1.8s choreographed origami unfold on FlapSprings (nearest-to-farthest flat-stack
 *            order), settling into calm stillness with only gentle ambient daylight drift.
 * CONTROLS   Zero HUD/buttons; no wheel/drag/keyboard listeners; DPR capped at 1.5.
 *            window 'message' API: PAPERCRAFT_PAUSE, PAPERCRAFT_RESUME, PAPERCRAFT_PARALLAX,
 *            PAPERCRAFT_THEME ('light' | 'dark' | 'day' | 'night').
 */

import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import {
  paperTextures,
  paperMaterial,
  makeCard,
  crossCard,
  boxFold,
  prismFold,
  platform,
  fanCard,
  hinge,
  paperLights,
  enableSoftShadows,
  PaperPost,
  PAPER_LIGHT,
  windSway,
  FlapSpring,
} from 'papercraft/lib/paperkit-3d.js';

// ---------------------------------------------------------------------------
// 1. Site-harmonized Palette & Theme Light Sets
// ---------------------------------------------------------------------------
const PAL = {
  canvas: '#F6F4EF',
  groundBase: '#F9F7F3',
  groundWash: '#EFEBE3',
  groundPlaza: '#EAE4DA',
  groundPath: '#E3DBD0',
  groundPathRim: '#D6CCBE',
  whiteLit: '#F5F2EB',
  whiteMid: '#ECE7DE',
  whiteShade: '#E2DCD1',
  stoneLight: '#DDD6CA',
  stoneMid: '#CFC7BA',
  rational: '#5F7687',
  rationalSoft: '#738999',
  rationalPale: '#B8C4CC',
  emotional: '#B89F8D',
  emotionalSoft: '#C9B5A5',
  emotionalPale: '#DDD0C4',
  growth: '#6E8577',
  growthSoft: '#83988B',
  growthPale: '#A2B2A7',
  ink: '#484E54',
  inkSoft: '#6E747A',
  windowDay: '#EFE5D5',
  windowGlow: '#F0C689',
  shadowPrint: 'rgba(130, 118, 105, 0.22)',
  lipLight: '#FFFDF8',
};

const THEMES = {
  light: {
    bg: '#F6F4EF',
    keyColor: '#FFF8EE',
    keyIntensity: 3.35,
    keyDir: [-0.82, 0.84, 0.50],
    fillColor: '#EDF1F5',
    fillIntensity: 0.72,
    skyColor: '#FFFFFF',
    groundColor: '#D6CFC4',
    skyIntensity: 0.56,
    leak: '#9A8B7C',
    wrap: 0.30,
    trans: 0.22,
    transTint: '#FFE6C9',
    glow: 0.10,
    lampIntensity: 0.0,
    post: {
      exposure: 1.15,
      tint: [1.008, 1.002, 0.986],
      saturation: 0.96,
      contrast: 1.07,
      greenDesat: 0.04,
      shadowTint: '#8F8173',
      shadowLift: 0.018,
      ao: 0.92,
      aoRadius: 1.45,
      aoBias: 0.08,
      aoTint: '#8A7C6E',
      edgeLine: 0.20,
      edgeLineColor: '#B8ADA0',
      haze: '#F6F4EF',
      hazeStart: 38,
      hazeEnd: 94,
      hazeAmount: 0.78,
      vignette: 0.01,
      vignetteColor: '#EAE4DA',
      falloff: 0.035,
      falloffTint: 0.015,
      grain: 0.007,
    },
  },
  dark: {
    bg: '#161C24',
    keyColor: '#BBD0EB',
    keyIntensity: 1.35,
    keyDir: [-0.82, 0.84, 0.50],
    fillColor: '#697F9E',
    fillIntensity: 0.58,
    skyColor: '#4A6284',
    groundColor: '#1E2530',
    skyIntensity: 0.72,
    leak: '#2B3B54',
    wrap: 0.42,
    trans: 0.10,
    transTint: '#7C98C0',
    glow: 1.25,
    lampIntensity: 3.4,
    post: {
      exposure: 0.92,
      tint: [0.97, 0.99, 1.035],
      saturation: 1.02,
      contrast: 1.12,
      greenDesat: 0.04,
      shadowTint: '#182232',
      shadowLift: 0.035,
      ao: 1.05,
      aoRadius: 1.5,
      aoBias: 0.08,
      aoTint: '#1A2434',
      edgeLine: 0.24,
      edgeLineColor: '#3A4A60',
      haze: '#161C24',
      hazeStart: 24,
      hazeEnd: 74,
      hazeAmount: 0.88,
      vignette: 0.08,
      vignetteColor: '#0E1319',
      falloff: 0.06,
      falloffTint: 0.02,
      grain: 0.01,
    },
  },
};

// ---------------------------------------------------------------------------
// 2. Renderer, Camera, Lights & Post Setup (DPR <= 1.5, Zero HUD/Input)
// ---------------------------------------------------------------------------
const MAX_DPR = 1.25;
const getDPR = () => Math.min(window.devicePixelRatio || 1, MAX_DPR);
const BUILD_T0 = performance.now();

const renderer = new THREE.WebGLRenderer({
  antialias: false,
  powerPreference: 'high-performance',
  alpha: false,
});
renderer.setPixelRatio(getDPR());
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.BasicShadowMap; // PCSS patch runs on BasicShadowMap
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(PAL.canvas);

const VIEW = {
  fov: 25,
  pitch: 46,
  yaw: 0,
  dist: 66,
  target: new THREE.Vector3(0, 0.6, 0.5),
  focus: new THREE.Vector3(12.8, 1.6, -0.8),
};

const camera = new THREE.PerspectiveCamera(
  VIEW.fov,
  Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight),
  5,
  450
);

function updateCameraTransform(px = 0, py = 0, scroll = 0) {
  const aspect = Math.max(0.4, window.innerWidth / Math.max(1, window.innerHeight));
  // Adapt FOV smoothly on portrait/narrow viewports so the right composition stays balanced
  const refAspect = 16 / 9;
  const ty0 = Math.tan(THREE.MathUtils.degToRad(VIEW.fov / 2));
  const ty = aspect >= 1.1 ? ty0 : ty0 * Math.min(1.42, 1.1 / aspect);
  camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(ty));
  camera.aspect = aspect;
  camera.updateProjectionMatrix();

  const yawDeg = VIEW.yaw + px * 2.6;
  const pitchDeg = VIEW.pitch - py * 1.45 + scroll * 1.6;
  const yaw = THREE.MathUtils.degToRad(yawDeg);
  const pit = THREE.MathUtils.degToRad(pitchDeg);

  // Shift target very slightly on narrow viewports so architectural pieces remain framed
  const narrowShift = aspect < 1.15 ? (1.15 - aspect) * 6.5 : 0;
  const tx = VIEW.target.x + narrowShift + px * 0.9;
  const tyPos = VIEW.target.y;
  const tz = VIEW.target.z + py * 0.65 + scroll * 1.5;

  camera.position.set(
    tx + Math.sin(yaw) * Math.cos(pit) * VIEW.dist,
    tyPos + Math.sin(pit) * VIEW.dist,
    tz + Math.cos(yaw) * Math.cos(pit) * VIEW.dist
  );
  camera.lookAt(tx, tyPos, tz);
  camera.updateMatrixWorld();
}
updateCameraTransform(0, 0, 0);

// Cotton architectural paper stock
const paper = paperTextures(renderer, {
  color: '#FAF8F3',
  seed: 23,
  size: 512,
  unitsPerTile: 7,
  normalStrength: 1.65,
  fibres: 0.62,
  mottle: 0.024,
});

// Lighting rig
const lights = paperLights(scene, {
  key: THEMES.light.keyColor,
  keyIntensity: THEMES.light.keyIntensity,
  keyDir: THEMES.light.keyDir,
  fill: THEMES.light.fillColor,
  fillIntensity: THEMES.light.fillIntensity,
  fillDir: [0.52, 0.55, 0.95],
  sky: THEMES.light.skyColor,
  ground: THEMES.light.groundColor,
  skyIntensity: THEMES.light.skyIntensity,
  target: new THREE.Vector3(6, 0, 0),
  shadowExtent: 44,
  mapSize: 1024,
  distance: 92,
});

enableSoftShadows(lights.key, {
  softness: 0.22,
  maxPenumbra: 1.0,
  minPenumbra: 0.025,
  sheet: 0.25,
  blockerSamples: 6,
  filterSamples: 10,
});

// Practical architectural courtyard lights (pre-created at intensity 0 so toggling dark theme never recompiles shaders)
const lamps = [];
function addLamp(x, y, z, scale = 1) {
  const l = new THREE.PointLight('#F2C78E', 0, 14, 1.8);
  l.position.set(x, y, z);
  l.userData.scale = scale;
  scene.add(l);
  lamps.push(l);
}
addLamp(13.2, 2.2, 0.8, 1.0);
addLamp(18.6, 2.1, -0.4, 0.85);
addLamp(19.8, 4.8, -7.6, 0.9);
addLamp(17.4, 1.9, 6.2, 0.75);

// Macro lens post-processing chain (tuned for crisp papercraft at low GPU cost)
const post = new PaperPost(renderer, scene, camera, {
  focusBand: 0.36,
  ramp: 0.34,
  maxBlur: 11,
  nearGain: 1.45,
  farGain: 0.95,
  depthWeight: 0.8,
  taps: 14,
  highlightBoost: 0.30,
  chroma: 0.20,
  sharpen: 0.22,
  ...THEMES.light.post,
});
post.focus.copy(VIEW.focus);

// ---------------------------------------------------------------------------
// 3. Printed Flat Cotton-Paper Ground (Seamless + Calm Left Safe Zone)
// ---------------------------------------------------------------------------
function buildGround() {
  // Large outer seamless paper plane so no camera angle ever sees an edge
  const outerGeo = new THREE.PlaneGeometry(800, 800);
  outerGeo.rotateX(-Math.PI / 2);
  const outerMat = paperMaterial({
    color: PAL.groundBase,
    map: paper.map,
    normalMap: paper.normalMap,
    normalScale: 0.18,
  });
  const outer = new THREE.Mesh(outerGeo, outerMat);
  outer.position.y = -0.05;
  outer.receiveShadow = true;
  scene.add(outer);

  // Printed central cotton sheet (150 x 110 units at lightweight 8 ppu; paper normalMap keeps crisp tooth)
  const W_UNITS = 150;
  const H_UNITS = 110;
  const PPU = 8;
  const cw = W_UNITS * PPU;
  const ch = H_UNITS * PPU;
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const g = canvas.getContext('2d');

  const toX = (x) => (x + W_UNITS / 2) * PPU;
  const toY = (z) => (z + H_UNITS / 2) * PPU;
  const r = P2.rng(407);

  // Clean warm alabaster cotton paper base
  g.fillStyle = PAL.groundBase;
  g.fillRect(0, 0, cw, ch);

  // Soft architectural paper washes concentrated gently on the right side
  const washes = [
    { x: 15, z: -2, rx: 19, rz: 15, c: 'rgba(235, 229, 219, 0.55)' },
    { x: 22, z: -12, rx: 18, rz: 12, c: 'rgba(218, 224, 228, 0.38)' },
    { x: 16, z: 10, rx: 16, rz: 11, c: 'rgba(229, 219, 207, 0.42)' },
    { x: -16, z: -18, rx: 16, rz: 10, c: 'rgba(236, 232, 224, 0.30)' },
  ];
  for (const w of washes) {
    const gr = g.createRadialGradient(toX(w.x), toY(w.z), 0, toX(w.x), toY(w.z), w.rx * PPU);
    gr.addColorStop(0, w.c);
    gr.addColorStop(0.7, w.c.replace(/[\d.]+\)$/, '0.12)'));
    gr.addColorStop(1, 'rgba(249, 247, 243, 0)');
    g.save();
    g.translate(toX(w.x), toY(w.z));
    g.scale(1, w.rz / w.rx);
    g.translate(-toX(w.x), -toY(w.z));
    g.fillStyle = gr;
    g.fillRect(0, 0, cw, ch);
    g.restore();
  }

  // Whisper-subtle architectural topographic contour arcs (gives museum-blueprint craft while keeping left safe zone airy)
  g.save();
  const drawContour = (cx, cz, rx, rz, rot, stroke, width = 1.0) => {
    g.beginPath();
    g.ellipse(toX(cx), toY(cz), rx * PPU, rz * PPU, rot, 0, Math.PI * 2);
    g.strokeStyle = stroke;
    g.lineWidth = width;
    g.stroke();
  };
  drawContour(16, -2, 16, 12, -0.18, 'rgba(184, 159, 141, 0.22)', 1.1);
  drawContour(16, -2, 22, 16.5, -0.18, 'rgba(184, 159, 141, 0.14)', 1.0);
  drawContour(16, -2, 29, 21.5, -0.18, 'rgba(95, 118, 135, 0.10)', 0.9);
  drawContour(16, -2, 37, 27, -0.18, 'rgba(95, 118, 135, 0.065)', 0.85);
  drawContour(18, -14, 14, 9, 0.12, 'rgba(95, 118, 135, 0.14)', 1.0);
  g.restore();

  // Helper to draw a hand-torn architectural paper pad (with pale fibrous rim)
  function drawTornPad(pts, fill, rim = '#FAF8F4', alpha = 1) {
    const rough = P2.roughen(pts, r, { amp: 0.22, step: 0.65, keepBase: false });
    const trace = (offsetX = 0, offsetY = 0) => {
      g.beginPath();
      rough.forEach(([x, z], idx) => {
        const px = toX(x) + offsetX;
        const py = toY(z) + offsetY;
        if (idx === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      });
      g.closePath();
    };
    g.save();
    g.globalAlpha = alpha;
    // Soft edge shadow
    trace(3, 4);
    g.fillStyle = 'rgba(130, 118, 105, 0.10)';
    g.fill();
    // Pale torn border
    trace(0, 0);
    g.strokeStyle = rim;
    g.lineWidth = 4.5;
    g.stroke();
    g.fillStyle = fill;
    g.fill();
    g.restore();
  }

  // Stepped architectural courtyard terrace pad on the right
  drawTornPad(
    [
      [5.5, -9.2],
      [23.5, -10.8],
      [25.0, 9.8],
      [7.2, 10.6],
      [4.8, 3.2],
    ],
    PAL.groundPlaza,
    '#FAF8F4',
    0.85
  );

  // Secondary inner stone courtyard inlay under main pavilion
  drawTornPad(
    [
      [8.2, -5.8],
      [21.2, -6.8],
      [21.8, 3.8],
      [8.8, 4.6],
    ],
    '#E5DED3',
    '#F5F1E9',
    0.62
  );

  // Graceful S-curving promenade ribbon (bends twice cleanly in frame, right side only)
  const route = P2.pathLine(
    [
      [19.5, 24],
      [15.8, 15.5],
      [11.4, 8.2],
      [10.2, 1.5],
      [13.4, -4.6],
      [17.2, -10.8],
      [20.2, -19.5],
    ],
    { step: 0.6 }
  );

  const ribbonPoly = (pts, halfW) => {
    const left = [];
    const right = [];
    for (let i = 0; i < pts.length; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[Math.min(pts.length - 1, i + 1)];
      const dx = p1[0] - p0[0];
      const dz = p1[1] - p0[1];
      const len = Math.hypot(dx, dz) || 1;
      const nx = -dz / len;
      const nz = dx / len;
      const w = halfW * (0.92 + 0.14 * Math.sin(i * 0.45));
      left.push([pts[i][0] + nx * w, pts[i][1] + nz * w]);
      right.unshift([pts[i][0] - nx * w, pts[i][1] - nz * w]);
    }
    return [...left, ...right];
  };

  drawTornPad(ribbonPoly(route.pts, 1.55), PAL.groundPathRim, '#F9F7F3', 0.42);
  drawTornPad(ribbonPoly(route.pts, 1.2), PAL.groundPath, '#F7F4EE', 0.85);

  // Subtle architectural paving grid lines inside the right plaza
  g.save();
  g.strokeStyle = 'rgba(130, 118, 105, 0.15)';
  g.lineWidth = 1.0;
  for (let gx = 9; gx <= 21; gx += 2.0) {
    g.beginPath();
    g.moveTo(toX(gx), toY(-5.5));
    g.lineTo(toX(gx), toY(4.2));
    g.stroke();
  }
  for (let gz = -5; gz <= 4; gz += 2.0) {
    g.beginPath();
    g.moveTo(toX(8.5), toY(gz));
    g.lineTo(toX(21.4), toY(gz));
    g.stroke();
  }
  g.restore();

  // Tiny crisp architectural drafting crosshairs near safe-zone margin (ultra-delicate editorial detail)
  g.save();
  g.strokeStyle = 'rgba(95, 118, 135, 0.22)';
  g.lineWidth = 1.0;
  const ticks = [
    [-19, -11],
    [-19, 10],
    [2.5, -11],
    [2.5, 10],
  ];
  for (const [tx, tz] of ticks) {
    const cx = toX(tx);
    const cy = toY(tz);
    g.beginPath();
    g.moveTo(cx - 5, cy);
    g.lineTo(cx + 5, cy);
    g.moveTo(cx, cy - 5);
    g.lineTo(cx, cy + 5);
    g.stroke();
  }
  g.restore();

  // Multiply fine cotton paper grain across the entire printed ground
  g.save();
  g.globalCompositeOperation = 'multiply';
  g.globalAlpha = 0.65;
  const pat = g.createPattern(paper.sheet, 'repeat');
  g.fillStyle = pat;
  g.fillRect(0, 0, cw, ch);
  g.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const geo = new THREE.PlaneGeometry(W_UNITS, H_UNITS);
  geo.rotateX(-Math.PI / 2);
  const mat = paperMaterial({
    color: '#FFFFFF',
    map: tex,
    normalMap: paper.normalMap,
    normalScale: 0.2,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0;
  mesh.receiveShadow = true;
  scene.add(mesh);
}

buildGround();

// ---------------------------------------------------------------------------
// 4. Architectural Print Recipes (Layered Cardstock, Low-Saturation Morandi)
// ---------------------------------------------------------------------------
const LIGHT_2D = [-0.55, 0.83];

const layeredOpts = {
  light: LIGHT_2D,
  shadowColor: 'rgba(116, 104, 92, 0.30)',
  lipColor: '#FFFDF8',
  shadeColor: '#8B7F73',
  rimColor: '#F6F2EA',
};

function paintFacade({
  base = PAL.whiteLit,
  plinth = PAL.emotionalPale,
  accent = PAL.rational,
  windowCols = 4,
  windowRows = 2,
  hasDoor = false,
  louver = false,
} = {}) {
  return (P) => {
    const { x0, x1, y0, y1, w, h } = P.box;
    // Soft two-tone warm alabaster gradient
    P.gradient(P2.shade(base, -0.05), base, 0.15);
    P.marks('dot', { color: P2.shade(base, -0.18), alpha: 0.14, size: 0.03, density: 0.7 });

    // Subtle plinth band along fold base
    P.layer(
      (g) => g.fillRect(x0, y0, w, h * 0.15),
      plinth,
      { ...layeredOpts, depth: 0.65, shadow: 0.5, lip: 0.8, shade: 0.3 }
    );

    // Architectural upper cornice band
    P.layer(
      (g) => g.fillRect(x0, y1 - h * 0.10, w, h * 0.10),
      P2.mix(base, PAL.whiteLit, 0.5),
      { ...layeredOpts, depth: 0.85, shadow: 0.75, lip: 0.9, shade: 0.35 }
    );

    // Hairline frieze accent
    P.layer(
      (g) => g.fillRect(x0 + w * 0.04, y1 - h * 0.16, w * 0.92, h * 0.045),
      accent,
      { ...layeredOpts, depth: 0.55, shadow: 0.45, lip: 0.7, shade: 0.3 }
    );

    if (louver) {
      // Modernist vertical paper louver screen
      P.layer(
        (g) => {
          const n = 7;
          const pad = w * 0.14;
          const span = w - pad * 2;
          const bw = span / (n * 1.9);
          for (let i = 0; i < n; i++) {
            const bx = x0 + pad + (i / (n - 1)) * (span - bw);
            g.fillRect(bx, y0 + h * 0.22, bw, h * 0.52);
          }
        },
        PAL.emotionalSoft,
        { ...layeredOpts, depth: 0.65, shadow: 0.6, lip: 0.8, shade: 0.3 }
      );
    } else {
      // Recessed architectural windows (soft debossed paper reveal + gentle emissive panes)
      const padX = w * 0.13;
      const topY = y1 - h * 0.23;
      const botY = y0 + h * 0.22;
      const cellW = (w - padX * 2) / windowCols;
      const cellH = (topY - botY) / windowRows;

      P.layer(
        (g) => {
          for (let row = 0; row < windowRows; row++) {
            for (let col = 0; col < windowCols; col++) {
              if (hasDoor && row === 0 && col === Math.floor(windowCols / 2)) continue;
              const wx = x0 + padX + col * cellW + cellW * 0.2;
              const wy = botY + row * cellH + cellH * 0.16;
              g.fillRect(wx, wy, cellW * 0.6, cellH * 0.68);
            }
          }
        },
        P2.mix(PAL.rational, PAL.ink, 0.35),
        { ...layeredOpts, depth: 0.55, shadow: 0.4, lip: 0.55, shade: 0.2 }
      );

      // Warm paper inner window panes + glow map for dark theme
      const drawPanes = (g) => {
        for (let row = 0; row < windowRows; row++) {
          for (let col = 0; col < windowCols; col++) {
            if (hasDoor && row === 0 && col === Math.floor(windowCols / 2)) continue;
            const wx = x0 + padX + col * cellW + cellW * 0.27;
            const wy = botY + row * cellH + cellH * 0.23;
            g.fillRect(wx, wy, cellW * 0.46, cellH * 0.54);
          }
        }
      };
      P.draw((g) => {
        g.fillStyle = PAL.windowDay;
        drawPanes(g);
      });
      P.glow((g) => {
        g.fillStyle = '#FFFFFF';
        drawPanes(g);
      });

      if (hasDoor) {
        const dw = cellW * 0.78;
        const dh = h * 0.44;
        const dx = (x0 + x1) / 2 - dw / 2;
        P.layer(
          (g) => g.fillRect(dx, y0, dw, dh),
          PAL.emotional,
          { ...layeredOpts, depth: 0.65, shadow: 0.55, lip: 0.7, shade: 0.3 }
        );
      }
    }

    P.innerShade('#7D7266', { alpha: 0.14, blurPx: 9 });
  };
}

function paintRoof({ base = PAL.rationalSoft, ribColor = PAL.rational } = {}) {
  return (P) => {
    P.gradient(P2.shade(base, -0.08), P2.mix(base, '#FFFFFF', 0.08), 0.2);
    P.marks('dot', { color: P2.shade(base, -0.2), alpha: 0.14, size: 0.03, density: 0.6 });
    // Crisp standing-seam architectural roof ribs
    P.marks('hatch', {
      color: ribColor,
      alpha: 0.32,
      size: 0.085,
      angle: Math.PI / 2 - 0.001,
      width: 1.0,
      light: 'rgba(255, 253, 248, 0.35)',
    });
    // Subtle layered roof frame border
    const { x0, y0, w, h } = P.box;
    P.layer(
      (g) => {
        const m = Math.min(w, h) * 0.08;
        g.fillRect(x0 + m, y0 + m, w - m * 2, h * 0.045);
        g.fillRect(x0 + m, y0 + h - m - h * 0.045, w - m * 2, h * 0.045);
      },
      P2.mix(base, '#FFFFFF', 0.22),
      { ...layeredOpts, depth: 0.55, shadow: 0.45, lip: 0.85, shade: 0.2 }
    );
    P.innerShade('#5A534C', { alpha: 0.14, blurPx: 8 });
  };
}

function paintFlatRoof({ base = PAL.whiteMid, accent = PAL.rationalPale } = {}) {
  return (P) => {
    const { x0, y0, w, h } = P.box;
    P.gradient(P2.shade(base, -0.05), base, 0.15);
    P.marks('dot', { color: P2.shade(base, -0.14), alpha: 0.12, size: 0.03, density: 0.5 });
    // Parapet inset frame + recessed architectural skylight
    P.layer(
      (g) => g.fillRect(x0 + w * 0.12, y0 + h * 0.14, w * 0.76, h * 0.72),
      P2.shade(base, -0.06),
      { ...layeredOpts, depth: 0.7, shadow: 0.5, lip: 0.85, shade: 0.3 }
    );
    P.layer(
      (g) => g.fillRect(x0 + w * 0.26, y0 + h * 0.28, w * 0.48, h * 0.42),
      accent,
      { ...layeredOpts, depth: 0.55, shadow: 0.45, lip: 0.75, shade: 0.25 }
    );
  };
}

function paintColonnade({ base = PAL.whiteLit, frieze = PAL.emotionalSoft } = {}) {
  return (P) => {
    const { x0, y1, w, h } = P.box;
    P.gradient(P2.shade(base, -0.05), base, 0.18);
    P.marks('dot', { color: P2.shade(base, -0.14), alpha: 0.12, size: 0.03, density: 0.5 });
    // Bologna-inspired horizontal frieze & cornice above arches
    P.layer(
      (g) => g.fillRect(x0, y1 - h * 0.18, w, h * 0.08),
      frieze,
      { ...layeredOpts, depth: 0.6, shadow: 0.5, lip: 0.85, shade: 0.25 }
    );
    P.layer(
      (g) => g.fillRect(x0, y1 - h * 0.08, w, h * 0.08),
      '#F9F7F2',
      { ...layeredOpts, depth: 0.75, shadow: 0.6, lip: 0.9, shade: 0.25 }
    );
    P.innerShade('#7D7266', { alpha: 0.12, blurPx: 8 });
  };
}

function paintTowerWall(idx = 0) {
  return (P) => {
    const { x0, y0, y1, w, h } = P.box;
    const base = idx % 2 === 0 ? PAL.whiteLit : PAL.whiteMid;
    P.gradient(P2.shade(base, -0.05), base, 0.2);
    P.marks('dot', { color: P2.shade(base, -0.14), alpha: 0.12, size: 0.03, density: 0.5 });

    // Base plinth
    P.layer(
      (g) => g.fillRect(x0, y0, w, h * 0.12),
      PAL.emotionalPale,
      { ...layeredOpts, depth: 0.55, shadow: 0.45, lip: 0.7, shade: 0.2 }
    );
    // Upper slate-blue architectural collar
    P.layer(
      (g) => g.fillRect(x0, y1 - h * 0.22, w, h * 0.09),
      PAL.rationalSoft,
      { ...layeredOpts, depth: 0.65, shadow: 0.55, lip: 0.8, shade: 0.3 }
    );
    // Slender vertical glowing architectural slit window
    if (idx % 2 === 0) {
      const sw = w * 0.26;
      const sh = h * 0.34;
      const sx = x0 + (w - sw) / 2;
      const sy = y0 + h * 0.34;
      P.layer(
        (g) => g.fillRect(sx, sy, sw, sh),
        P2.mix(PAL.rational, PAL.ink, 0.35),
        { ...layeredOpts, depth: 0.45, shadow: 0.35, lip: 0.5, shade: 0.2 }
      );
      P.draw((g) => {
        g.fillStyle = PAL.windowDay;
        g.fillRect(sx + sw * 0.18, sy + sh * 0.06, sw * 0.64, sh * 0.88);
      });
      P.glow((g) => {
        g.fillStyle = '#FFFFFF';
        g.fillRect(sx + sw * 0.18, sy + sh * 0.06, sw * 0.64, sh * 0.88);
      });
    }
    P.innerShade('#7D7266', { alpha: 0.12, blurPx: 8 });
  };
}

function paintHillSail({ base = PAL.whiteMid, band = PAL.whiteLit, crest = '#FAF8F3' } = {}) {
  return (P) => {
    const { x0, y0, w, h } = P.box;
    P.gradient(P2.shade(base, -0.06), base, 0.18);
    P.marks('dot', { color: P2.shade(base, -0.15), alpha: 0.12, size: 0.025, density: 0.5 });
    // Layered architectural contour terrace bands inside the hill
    P.layer(
      (g) => {
        g.beginPath();
        g.moveTo(x0, y0 + h * 0.44);
        g.quadraticCurveTo(x0 + w * 0.35, y0 + h * 0.64, x0 + w * 0.68, y0 + h * 0.48);
        g.quadraticCurveTo(x0 + w * 0.86, y0 + h * 0.40, x0 + w, y0 + h * 0.46);
        g.lineTo(x0 + w, y0);
        g.lineTo(x0, y0);
        g.closePath();
        g.fill();
      },
      band,
      { ...layeredOpts, depth: 0.75, shadow: 0.5, lip: 0.85, shade: 0.2 }
    );
    // Crisp pale crest highlight ribbon
    P.draw((g) => {
      g.strokeStyle = crest;
      g.globalAlpha = 0.55;
      g.lineWidth = Math.max(0.06, h * 0.025);
      g.beginPath();
      g.moveTo(x0 + w * 0.08, y0 + h * 0.68);
      g.quadraticCurveTo(x0 + w * 0.5, y0 + h * 0.82, x0 + w * 0.92, y0 + h * 0.65);
      g.stroke();
    });
    P.innerShade('#7D7266', { alpha: 0.12, blurPx: 9 });
  };
}

function paintModelTree({ base = PAL.growthSoft, accent = PAL.growthPale, trunk = PAL.emotionalSoft } = {}) {
  return (P) => {
    const { x0, x1, y0, w, h } = P.box;
    const cx = (x0 + x1) / 2;
    P.gradient(P2.shade(base, -0.11), P2.mix(base, '#FFFFFF', 0.1), 0.22);
    P.marks('dot', { color: P2.shade(base, -0.22), alpha: 0.16, size: 0.04, density: 0.6 });

    // Quiet layered botanical crown tiers (minimalist architectural model tree)
    P.layer(
      (g) => {
        const rng = P2.rng(Math.round((w + h) * 97));
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2 + rng() * 0.4;
          const rad = (0.14 + rng() * 0.26) * Math.min(w, h * 0.7);
          const lx = cx + Math.cos(a) * rad * 0.9;
          const ly = y0 + h * 0.58 + Math.sin(a) * rad * 0.75;
          P2.fillLeaf(g, lx, ly, w * 0.19, a + 0.5, 0.38);
        }
      },
      accent,
      { ...layeredOpts, depth: 0.65, shadow: 0.45, lip: 0.85, shade: 0.25 }
    );

    // Subtle darker botanical depth leaves
    P.layer(
      (g) => {
        const rng = P2.rng(Math.round((w * 31 + h * 17) * 53));
        for (let i = 0; i < 8; i++) {
          const lx = cx + (rng() - 0.5) * w * 0.52;
          const ly = y0 + h * (0.42 + rng() * 0.36);
          P2.fillLeaf(g, lx, ly, w * 0.17, (rng() - 0.5) * 2.4, 0.36);
        }
      },
      P2.shade(base, -0.16),
      { ...layeredOpts, depth: 0.55, shadow: 0.4, lip: 0.5, shade: 0.2 }
    );

    // Clean architectural stub trunk
    P.layer(
      (g) => {
        const tw = Math.max(w * 0.15, 0.22);
        g.fillRect(cx - tw / 2, y0, tw, h * 0.34);
      },
      trunk,
      { ...layeredOpts, depth: 0.6, shadow: 0.5, lip: 0.75, shade: 0.25 }
    );

    P.innerShade('#5C6860', { alpha: 0.14, blurPx: 8 });
  };
}

function paintCypress({ base = PAL.growth, accent = PAL.growthPale, trunk = PAL.emotional } = {}) {
  return (P) => {
    const { x0, x1, y0, w, h } = P.box;
    const cx = (x0 + x1) / 2;
    P.gradient(P2.shade(base, -0.12), P2.mix(base, '#FFFFFF', 0.08), 0.22);
    P.marks('dot', { color: P2.shade(base, -0.22), alpha: 0.15, size: 0.04, density: 0.6 });

    // Stacked architectural chevron/tier layers
    for (let tier = 0; tier < 3; tier++) {
      const ty = y0 + h * (0.28 + tier * 0.21);
      const tw = w * (0.68 - tier * 0.14);
      const th = h * 0.18;
      P.layer(
        (g) => {
          g.beginPath();
          g.ellipse(cx, ty + th * 0.4, tw * 0.48, th * 0.5, 0, 0, Math.PI * 2);
          g.fill();
        },
        tier % 2 === 0 ? accent : P2.mix(base, '#FFFFFF', 0.14),
        { ...layeredOpts, depth: 0.55, shadow: 0.45, lip: 0.8, shade: 0.25 }
      );
    }

    P.layer(
      (g) => g.fillRect(cx - w * 0.12, y0, w * 0.24, h * 0.22),
      trunk,
      { ...layeredOpts, depth: 0.5, shadow: 0.45, lip: 0.7, shade: 0.2 }
    );
    P.innerShade('#4F5E55', { alpha: 0.14, blurPx: 8 });
  };
}

function paintHedge({ base = PAL.growthSoft, accent = PAL.emotionalPale } = {}) {
  return (P) => {
    const { x0, y0, w, h } = P.box;
    P.gradient(P2.shade(base, -0.09), P2.mix(base, '#FFFFFF', 0.12), 0.2);
    P.marks('dot', { color: P2.shade(base, -0.18), alpha: 0.14, size: 0.04, density: 0.6 });
    P.layer(
      (g) => {
        for (let i = 0; i < 6; i++) {
          const lx = x0 + w * (0.16 + i * 0.135);
          const ly = y0 + h * (0.35 + (i % 2) * 0.24);
          g.beginPath();
          g.arc(lx, ly, Math.min(w, h) * 0.14, 0, Math.PI * 2);
          g.fill();
        }
      },
      accent,
      { ...layeredOpts, depth: 0.5, shadow: 0.4, lip: 0.8, shade: 0.2 }
    );
    P.innerShade('#606A63', { alpha: 0.12, blurPx: 7 });
  };
}

// Helper: semicircular arch hole outline for cut-out Bologna porticoes
function archHole(cx, w, h, baseY = 0.08, segs = 14) {
  const hw = w / 2;
  const r = hw;
  const springY = Math.max(baseY + 0.1, h - r);
  const pts = [
    [cx - hw, baseY],
    [cx + hw, baseY],
    [cx + hw, springY],
  ];
  for (let i = 1; i < segs; i++) {
    const a = (i / segs) * Math.PI;
    pts.push([cx + Math.cos(a) * r, springY + Math.sin(a) * r]);
  }
  pts.push([cx - hw, springY]);
  return pts;
}

// Helper: cypress paper outline (chunky convex lobed cone on flat base)
function cypressOutline(seed, w = 1.6, h = 3.6) {
  const r = P2.rng(seed);
  const pts = [];
  const trunkW = w * 0.24;
  const steps = 28;
  pts.push([-trunkW / 2, 0], [trunkW / 2, 0], [trunkW * 0.65, h * 0.18]);
  for (let i = 0; i <= steps; i++) {
    const u = i / steps; // 0 bottom-right -> 1 top
    const env = Math.sin(u * Math.PI * 0.88 + 0.24) * (1 - u * 0.42);
    const lobe = 1 + 0.12 * Math.sin(u * Math.PI * 6.5);
    const x = Math.max(0.06, (w / 2) * env * lobe * (0.95 + r() * 0.08));
    const y = h * (0.18 + u * 0.82);
    pts.push([x, y]);
  }
  pts.push([0, h * 1.01]);
  for (let i = steps; i >= 0; i--) {
    const u = i / steps;
    const env = Math.sin(u * Math.PI * 0.88 + 0.24) * (1 - u * 0.42);
    const lobe = 1 + 0.12 * Math.sin(u * Math.PI * 6.5 + 0.4);
    const x = -Math.max(0.06, (w / 2) * env * lobe * (0.95 + r() * 0.08));
    const y = h * (0.18 + u * 0.82);
    pts.push([x, y]);
  }
  pts.push([-trunkW * 0.65, h * 0.18]);
  return pts;
}

// ---------------------------------------------------------------------------
// 5. Scene Assembly & Choreographed 1.8s Origami Unfold
// ---------------------------------------------------------------------------
const hinges = [];
const foliageHinges = [];
const glowingMeshes = [];

function registerGlows(obj) {
  obj.traverse((n) => {
    if (n.isMesh && n.userData && typeof n.userData.setGlow === 'function') {
      n.userData.setGlow(THEMES.light.glow);
      glowingMeshes.push(n);
    }
  });
}

// Stack-order delay calculation: maps z from near (+20) to far (-22) into [0.05s .. 0.78s]
// Combined with FlapSpring (~0.85..1.0s settle), the full diorama unfolds crisply in 1.8s!
let stackIdx = 0;
function addPopup(node, { x = 0, z = 0, yaw = 0, size = 0.42, rest = 0, delay = null, parent = scene, sway = false } = {}) {
  const computedDelay = delay !== null
    ? delay
    : THREE.MathUtils.clamp(0.06 + ((20 - z) / 42) * 0.72, 0.05, 0.82);

  // Tiny vertical offset by stack index prevents folded-flat z-fighting
  const yOffset = parent === scene ? 0.006 * (stackIdx % 14) : 0.005;
  stackIdx++;

  // Calibrated FlapSpring for crisp, poised architectural fold (minimal jitter, settled right within 1.8s)
  const sp = new FlapSpring({ size, p: 0, jitter: ((stackIdx * 37) % 10) / 10 - 0.5 });
  // Slightly tighter damping for refined architectural poise
  sp.kUp *= 1.18;
  sp.cUp *= 1.15;
  sp.fricL *= 1.25;

  const h = hinge(node, {
    at: new THREE.Vector3(x, yOffset, z),
    yaw,
    open: 0,
    size,
    rest,
    delay: computedDelay,
    spring: sp,
  });
  h.delay = computedDelay;
  h.userData = { x, z, sway };
  parent.add(h.group);
  registerGlows(node);
  hinges.push(h);
  if (sway) foliageHinges.push(h);
  return h;
}

const cardBase = {
  paper,
  thickness: 0.085,
  edgeWidth: 0.052,
  rimLight: LIGHT_2D,
  contact: { amount: 0.08, height: 0.35, color: '#7D7266' },
  back: false,
  pxPerUnit: 30,
  glowColor: PAL.windowGlow,
  glow: THEMES.light.glow,
};

// --- A. Hero Architectural Cluster (Right Side, Leaving Left Safe Zone Pure) ---

// 1. Main Bologna-Düsseldorf Courtyard Pavilion (boxFold)
const mainPavilion = boxFold({
  w: 6.2,
  d: 4.1,
  wallH: 3.15,
  roofH: 1.5,
  overhang: 0.25,
  paper,
  seed: 101,
  thickness: 0.09,
  edgeWidth: 0.052,
  rimLight: LIGHT_2D,
  paints: {
    front: paintFacade({ base: PAL.whiteLit, plinth: PAL.emotionalPale, accent: PAL.rational, windowCols: 4, windowRows: 2, hasDoor: false }),
    gable: paintFacade({ base: PAL.whiteMid, plinth: PAL.emotionalPale, accent: PAL.emotional, windowCols: 2, windowRows: 2 }),
    roof: paintRoof({ base: PAL.rationalSoft, ribColor: PAL.rational }),
  },
  print: { pxPerUnit: 32, effects: 1 },
});
addPopup(mainPavilion, { x: 13.4, z: -2.0, yaw: -0.18, size: 0.52, rest: 0.012, delay: 0.28 });

// 2. Cutout Arched Bologna Portico Colonnade (real arched holes!)
const porticoPts = P2.shape.rect(6.4, 2.55);
const porticoHoles = [
  archHole(-1.95, 1.35, 1.92, 0.06),
  archHole(0.0, 1.35, 1.92, 0.06),
  archHole(1.95, 1.35, 1.92, 0.06),
];
const porticoCard = makeCard(porticoPts, {
  ...cardBase,
  seed: 107,
  pxPerUnit: 32,
  holes: porticoHoles,
  paint: paintColonnade({ base: PAL.whiteLit, frieze: PAL.emotionalSoft }),
});
addPopup(porticoCard, { x: 12.95, z: 0.55, yaw: -0.18, size: 0.42, rest: -0.01, delay: 0.22 });

// 3. Cantilevered Modernist Gallery Wing (flat-lid rectangular prismFold)
const wingFootprint = [
  [-2.1, 0],
  [2.1, 0],
  [2.1, -3.2],
  [-2.1, -3.2],
];
const galleryWing = prismFold(wingFootprint, {
  h: 2.45,
  roof: 'flat',
  paper,
  seed: 113,
  thickness: 0.085,
  edgeWidth: 0.05,
  rimLight: LIGHT_2D,
  paints: {
    wall: [
      paintFacade({ base: PAL.whiteMid, plinth: PAL.stoneLight, accent: PAL.rationalSoft, windowCols: 3, windowRows: 1 }),
      paintFacade({ base: PAL.whiteLit, plinth: PAL.stoneLight, accent: PAL.emotional, louver: true }),
      paintFacade({ base: PAL.whiteShade, plinth: PAL.stoneLight, accent: PAL.rational, windowCols: 3, windowRows: 1 }),
      paintFacade({ base: PAL.whiteMid, plinth: PAL.stoneLight, accent: PAL.rational, windowCols: 2, windowRows: 1 }),
    ],
    roof: paintFlatRoof({ base: PAL.whiteLit, accent: PAL.rationalPale }),
  },
  print: { pxPerUnit: 30, effects: 1 },
});
addPopup(galleryWing, { x: 18.7, z: -0.6, yaw: -0.18, size: 0.48, rest: 0.01, delay: 0.34 });

// 4. Stepped Belvedere Terrace (parallel-fold platform with cutout portico base)
const belvedere = platform({
  w: 5.2,
  d: 3.4,
  h: 1.1,
  paper,
  seed: 121,
  thickness: 0.085,
  edgeWidth: 0.048,
  rimLight: LIGHT_2D,
  holes: {
    face: [
      [[-1.85, 0.06], [-0.45, 0.06], [-0.45, 0.72], [-1.85, 0.72]],
      [[0.45, 0.06], [1.85, 0.06], [1.85, 0.72], [0.45, 0.72]],
    ],
  },
  paints: {
    face: paintColonnade({ base: PAL.whiteMid, frieze: PAL.stoneMid }),
    deck: (P) => {
      const { x0, y0, w, h } = P.box;
      P.gradient(P2.shade(PAL.emotionalPale, -0.06), PAL.emotionalPale, 0.15);
      P.marks('hatch', { color: PAL.emotional, alpha: 0.25, size: 0.11, angle: 0, width: 1.0 });
      P.layer(
        (g) => g.fillRect(x0 + w * 0.06, y0 + h * 0.08, w * 0.88, h * 0.05),
        PAL.whiteLit,
        { ...layeredOpts, depth: 0.45, shadow: 0.35, lip: 0.7, shade: 0.2 }
      );
    },
    support: paintColonnade({ base: PAL.whiteShade, frieze: PAL.stoneMid }),
  },
  print: { pxPerUnit: 30, effects: 1 },
});
addPopup(belvedere, { x: 8.6, z: 4.4, yaw: -0.14, size: 0.45, rest: 0, delay: 0.18 });

// Minimalist architectural pergola frame riding on the Belvedere deck
const pergolaFrame = makeCard(P2.shape.rect(2.4, 1.55), {
  ...cardBase,
  seed: 129,
  holes: [[[-0.85, 0.06], [0.85, 0.06], [0.85, 1.18], [-0.85, 1.18]]],
  paint: paintColonnade({ base: PAL.whiteLit, frieze: PAL.rationalSoft }),
});
addPopup(pergolaFrame, {
  x: -0.7,
  z: -1.7,
  yaw: 0.02,
  size: 0.28,
  rest: 0,
  delay: 0.38,
  parent: belvedere.userData.deck,
});

// 5. Slender Faceted Architectural Beacon / Bell Tower (8-sided prismFold + pyramid cap)
const beaconTower = prismFold(P2.shape.ngon(8, 1.28), {
  h: 5.9,
  roof: 'pyramid',
  roofH: 1.85,
  center: true,
  paper,
  seed: 137,
  thickness: 0.085,
  edgeWidth: 0.05,
  rimLight: LIGHT_2D,
  paints: {
    wall: Array.from({ length: 8 }, (_, i) => paintTowerWall(i)),
    roof: paintRoof({ base: PAL.emotionalSoft, ribColor: PAL.emotional }),
  },
  print: { pxPerUnit: 24, effects: 0 },
});
addPopup(beaconTower, { x: 19.6, z: -7.8, yaw: 0.22, size: 0.56, rest: -0.012, delay: 0.44 });

// 6. Lower-Right Studio Courtyard Block (flat-lid prismFold with warm louver)
const studioFootprint = [
  [-2.2, 0],
  [2.2, 0],
  [2.2, -2.85],
  [-2.2, -2.85],
];
const studioBlock = prismFold(studioFootprint, {
  h: 2.1,
  roof: 'flat',
  paper,
  seed: 149,
  thickness: 0.085,
  edgeWidth: 0.05,
  rimLight: LIGHT_2D,
  paints: {
    wall: [
      paintFacade({ base: PAL.whiteMid, plinth: PAL.emotionalPale, accent: PAL.emotional, louver: true }),
      paintFacade({ base: PAL.whiteLit, plinth: PAL.emotionalPale, accent: PAL.rational, windowCols: 2, windowRows: 1 }),
      paintFacade({ base: PAL.whiteShade, plinth: PAL.stoneLight, accent: PAL.emotional, windowCols: 3, windowRows: 1 }),
      paintFacade({ base: PAL.whiteMid, plinth: PAL.emotionalPale, accent: PAL.rationalSoft, windowCols: 2, windowRows: 1 }),
    ],
    roof: paintFlatRoof({ base: PAL.whiteLit, accent: PAL.emotionalPale }),
  },
  print: { pxPerUnit: 28, effects: 1 },
});
addPopup(studioBlock, { x: 17.8, z: 6.4, yaw: -0.24, size: 0.46, rest: 0.01, delay: 0.24 });

// 7. Hexagonal Architectural Garden Pavilion (upper-right promenade bend)
const gardenKiosk = prismFold(P2.shape.ngon(6, 1.15), {
  h: 1.95,
  roof: 'pyramid',
  roofH: 0.95,
  center: true,
  paper,
  seed: 157,
  thickness: 0.08,
  edgeWidth: 0.048,
  rimLight: LIGHT_2D,
  paints: {
    wall: paintFacade({ base: PAL.whiteLit, plinth: PAL.stoneLight, accent: PAL.growth, windowCols: 1, windowRows: 1 }),
    roof: paintRoof({ base: PAL.growthSoft, ribColor: PAL.growth }),
  },
  print: { pxPerUnit: 24, effects: 0 },
});
addPopup(gardenKiosk, { x: 9.6, z: -7.6, yaw: 0.12, size: 0.40, rest: 0.015, delay: 0.42 });

// 8. Freestanding Sculptural Arch Portal along the Promenade
const portalArch = makeCard(P2.shape.rect(2.85, 2.75), {
  ...cardBase,
  seed: 163,
  holes: [archHole(0, 1.55, 2.08, 0.06)],
  paint: paintColonnade({ base: PAL.whiteLit, frieze: PAL.rationalPale }),
});
addPopup(portalArch, { x: 12.2, z: 8.6, yaw: -0.22, size: 0.38, rest: -0.012, delay: 0.16 });

// --- B. Layered Architectural Contour Sails (Nested Hills, fast flat print for DOF rows) ---

// Helper: gentle architectural contour sail whose left shoulder tapers cleanly to zero on the ground
function contourSailOutline(seed, w = 20, h = 4, bumps = 2.8) {
  const r = P2.rng(seed);
  const a = [r() * 6.28, r() * 6.28, r() * 6.28];
  const n = 72;
  const top = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const x = -w / 2 + u * w;
    const leftEase = Math.sin(Math.min(1, u / 0.42) * (Math.PI / 2)) ** 1.6;
    const rightEase = Math.sin(Math.min(1, (1 - u) / 0.14) * (Math.PI / 2)) ** 0.7;
    const ridge =
      0.72 +
      0.20 * Math.sin(u * Math.PI * bumps + a[0]) +
      0.08 * Math.sin(u * Math.PI * bumps * 2.1 + a[1]);
    const y = Math.max(0, h * leftEase * rightEase * ridge);
    top.push([x, i === 0 || i === n ? 0 : y]);
  }
  return [[-w / 2, 0], ...top.slice(1, -1), [w / 2, 0]];
}

// Back-Right Range (4 stepped Morandi sails rising gracefully from left safe-zone margin into right backdrop)
const backSails = [
  { x: 15.5, z: -13.2, w: 22.0, h: 2.75, bumps: 2.5, yaw: -0.05, base: PAL.whiteLit, band: PAL.whiteMid, seed: 201, delay: 0.56 },
  { x: 17.5, z: -15.6, w: 26.0, h: 3.75, bumps: 2.9, yaw: -0.03, base: PAL.whiteMid, band: PAL.stoneLight, seed: 209, delay: 0.64 },
  { x: 16.5, z: -18.2, w: 30.0, h: 4.65, bumps: 2.7, yaw: 0.01, base: '#DFE2E4', band: '#D0D6DA', seed: 217, delay: 0.72 },
  { x: 19.5, z: -21.0, w: 32.0, h: 5.55, bumps: 3.1, yaw: -0.02, base: PAL.rationalPale, band: '#A8B7C2', seed: 223, delay: 0.78 },
];
for (const s of backSails) {
  const pts = contourSailOutline(s.seed, s.w, s.h, s.bumps);
  const card = makeCard(pts, {
    ...cardBase,
    seed: s.seed,
    pxPerUnit: 16,
    effects: 0,
    paint: paintHillSail({ base: s.base, band: s.band }),
  });
  addPopup(card, { x: s.x, z: s.z, yaw: s.yaw, size: 0.58, rest: 0.015, delay: s.delay });
}

// Far-Right Edge Framing Ridges
const sideSails = [
  { x: 24.4, z: -5.4, w: 11.5, h: 2.8, bumps: 2.2, yaw: -0.45, base: PAL.whiteMid, band: PAL.emotionalPale, seed: 231, delay: 0.48 },
  { x: 24.8, z: 4.8, w: 11.0, h: 2.4, bumps: 2.4, yaw: -0.38, base: PAL.whiteLit, band: PAL.stoneLight, seed: 239, delay: 0.32 },
];
for (const s of sideSails) {
  const pts = P2.shape.hill(P2.rng(s.seed), { w: s.w, h: s.h, bumps: s.bumps, n: 60 });
  const card = makeCard(pts, {
    ...cardBase,
    seed: s.seed,
    pxPerUnit: 18,
    effects: 0,
    paint: paintHillSail({ base: s.base, band: s.band }),
  });
  addPopup(card, { x: s.x, z: s.z, yaw: s.yaw, size: 0.46, rest: 0.01, delay: s.delay });
}

// Soft lower-right foreground framing sails (gently defocused by macro DOF for miniature maquette scale)
const fgSails = [
  { x: 16.5, z: 14.5, w: 16.0, h: 2.15, bumps: 2.4, yaw: -0.10, base: PAL.whiteLit, band: PAL.emotionalPale, seed: 251, delay: 0.09 },
  { x: 21.8, z: 17.6, w: 17.5, h: 2.85, bumps: 2.6, yaw: -0.16, base: PAL.whiteMid, band: PAL.stoneLight, seed: 259, delay: 0.06 },
];
for (const s of fgSails) {
  const pts = contourSailOutline(s.seed, s.w, s.h, s.bumps);
  const card = makeCard(pts, {
    ...cardBase,
    seed: s.seed,
    pxPerUnit: 16,
    effects: 0,
    paint: paintHillSail({ base: s.base, band: s.band }),
  });
  addPopup(card, { x: s.x, z: s.z, yaw: s.yaw, size: 0.46, rest: 0.02, delay: s.delay });
}

// --- C. Architectural Scale-Model Paper Trees (Shared Pre-Printed Materials -> 4x Faster Build) ---
const cypressArchetypes = [
  (() => {
    const pts = cypressOutline(301, 1.32, 3.5);
    const sample = makeCard(pts, {
      ...cardBase,
      seed: 301,
      back: 'mirror',
      pxPerUnit: 28,
      paint: paintCypress({ base: PAL.growth, accent: PAL.growthPale }),
    });
    return { pts, materials: sample.material };
  })(),
  (() => {
    const pts = cypressOutline(307, 1.3, 3.4);
    const sample = makeCard(pts, {
      ...cardBase,
      seed: 307,
      back: 'mirror',
      pxPerUnit: 28,
      paint: paintCypress({ base: PAL.growthSoft, accent: PAL.whiteMid }),
    });
    return { pts, materials: sample.material };
  })(),
];

const cypressSpecs = [
  { x: 16.4, z: -6.4, scale: 1.05, arch: 0, seed: 301 },
  { x: 17.5, z: -8.2, scale: 0.96, arch: 1, seed: 307 },
  { x: 22.1, z: -5.2, scale: 1.11, arch: 0, seed: 313 },
  { x: 8.6, z: -4.2, scale: 0.92, arch: 1, seed: 319 },
  { x: 15.2, z: 8.4, scale: 0.98, arch: 0, seed: 325 },
  { x: 21.8, z: 7.4, scale: 1.02, arch: 1, seed: 331 },
  { x: 12.8, z: -10.4, scale: 0.90, arch: 1, seed: 337 },
];

for (const t of cypressSpecs) {
  const a = cypressArchetypes[t.arch];
  const cross = crossCard(a.pts, {
    ...cardBase,
    materials: a.materials,
    back: 'mirror',
  });
  cross.scale.setScalar(t.scale);
  const yaw = ((t.seed % 2 === 0 ? 1 : -1) * (0.36 + ((t.seed * 13) % 10) * 0.015));
  addPopup(cross, { x: t.x, z: t.z, yaw, size: 0.34, rest: ((t.seed % 5) - 2) * 0.012, sway: true });
}

const broadArchetypes = [
  (() => {
    const pts = P2.shape.radial(P2.rng(401), {
      cx: 0, cy: 1.65, rx: 1.15, ry: 1.08, lobes: 6, depth: 0.14, wobble: 0.04, n: 72,
      stalk: { w: 0.42, base: 0 },
    });
    const sample = makeCard(pts, {
      ...cardBase,
      seed: 401,
      back: 'mirror',
      pxPerUnit: 28,
      paint: paintModelTree({ base: PAL.growthPale, accent: PAL.whiteLit }),
    });
    return { pts, materials: sample.material };
  })(),
  (() => {
    const pts = P2.shape.radial(P2.rng(407), {
      cx: 0, cy: 1.68, rx: 1.2, ry: 1.1, lobes: 6, depth: 0.14, wobble: 0.04, n: 72,
      stalk: { w: 0.43, base: 0 },
    });
    const sample = makeCard(pts, {
      ...cardBase,
      seed: 407,
      back: 'mirror',
      pxPerUnit: 28,
      paint: paintModelTree({ base: PAL.whiteMid, accent: PAL.emotionalPale }),
    });
    return { pts, materials: sample.material };
  })(),
];

const broadTreeSpecs = [
  { x: 6.4, z: 0.4, scale: 0.98, arch: 0, seed: 401 },
  { x: 22.4, z: 1.4, scale: 1.06, arch: 1, seed: 407 },
  { x: 10.6, z: 11.4, scale: 0.94, arch: 0, seed: 413 },
  { x: 22.8, z: -9.8, scale: 1.10, arch: 0, seed: 419 },
  { x: 7.6, z: -9.8, scale: 0.90, arch: 1, seed: 425 },
  { x: 14.6, z: 3.6, scale: 0.84, arch: 0, seed: 431 },
];

for (const t of broadTreeSpecs) {
  const a = broadArchetypes[t.arch];
  const cross = crossCard(a.pts, {
    ...cardBase,
    materials: a.materials,
    back: 'mirror',
  });
  cross.scale.setScalar(t.scale);
  const yaw = ((t.seed % 2 === 0 ? 1 : -1) * (0.4 + ((t.seed * 7) % 10) * 0.015));
  addPopup(cross, { x: t.x, z: t.z, yaw, size: 0.35, rest: ((t.seed % 5) - 2) * 0.014, sway: true });
}

// --- D. Low Courtyard Hedges (Shared Pre-Printed Materials) ---
const hedgeArchetypes = [
  (() => {
    const pts = P2.shape.mound(P2.rng(501), { w: 2.2, h: 0.82, lobes: 5, depth: 0.14, n: 48 });
    const sample = makeCard(pts, {
      ...cardBase,
      seed: 501,
      pxPerUnit: 26,
      paint: paintHedge({ base: PAL.growthSoft, accent: PAL.growthPale }),
    });
    return { pts, materials: sample.material };
  })(),
  (() => {
    const pts = P2.shape.mound(P2.rng(513), { w: 2.1, h: 0.78, lobes: 5, depth: 0.14, n: 48 });
    const sample = makeCard(pts, {
      ...cardBase,
      seed: 513,
      pxPerUnit: 26,
      paint: paintHedge({ base: PAL.emotionalPale, accent: PAL.whiteLit }),
    });
    return { pts, materials: sample.material };
  })(),
];

const hedgeSpecs = [
  { x: 9.8, z: 0.9, scale: 1.0, arch: 0, seed: 501 },
  { x: 16.8, z: 1.6, scale: 1.08, arch: 0, seed: 507 },
  { x: 14.5, z: 6.9, scale: 0.98, arch: 1, seed: 513 },
  { x: 20.6, z: 3.2, scale: 1.04, arch: 0, seed: 519 },
  { x: 11.4, z: -5.4, scale: 1.0, arch: 0, seed: 525 },
  { x: 18.6, z: -4.2, scale: 0.94, arch: 1, seed: 531 },
  { x: 7.4, z: 7.4, scale: 0.92, arch: 0, seed: 537 },
];

for (const h of hedgeSpecs) {
  const a = hedgeArchetypes[h.arch];
  const card = makeCard(a.pts, { ...cardBase, materials: a.materials });
  card.scale.setScalar(h.scale);
  addPopup(card, { x: h.x, z: h.z, yaw: ((h.seed % 7) - 3) * 0.06, size: 0.22, rest: 0.01, sway: true });
}

// ---------------------------------------------------------------------------
// 6. Theme Transition Engine (Light Day <-> Optional Dark Evening)
// ---------------------------------------------------------------------------
const _cA = new THREE.Color();
const _cB = new THREE.Color();
const _cOut = new THREE.Color();
const _keyDirBase = new THREE.Vector3();

function lerpHex(a, b, k) {
  _cA.set(a);
  _cB.set(b);
  _cOut.copy(_cA).lerp(_cB, k);
  return '#' + _cOut.getHexString();
}

const urlParams = new URLSearchParams(window.location.search);
let themeTarget = urlParams.get('theme') === 'dark' || urlParams.get('theme') === 'night' ? 1 : 0;
let themeMix = themeTarget;

function applyThemeMix(k, lightBreath = 0) {
  const L = THEMES.light;
  const D = THEMES.dark;
  const t = THREE.MathUtils.clamp(k, 0, 1);

  const bgHex = lerpHex(L.bg, D.bg, t);
  scene.background.set(bgHex);
  document.documentElement.style.backgroundColor = bgHex;
  document.body.style.backgroundColor = bgHex;

  // Lights (keep keyDir stationary so locked static shadow map stays 100% crisp after 1.8s unfold!)
  lights.key.color.set(L.keyColor).lerp(_cB.set(D.keyColor), t);
  lights.key.intensity = THREE.MathUtils.lerp(L.keyIntensity, D.keyIntensity, t) * (1 + lightBreath * 0.032);

  _keyDirBase.set(
    THREE.MathUtils.lerp(L.keyDir[0], D.keyDir[0], t),
    THREE.MathUtils.lerp(L.keyDir[1], D.keyDir[1], t),
    THREE.MathUtils.lerp(L.keyDir[2], D.keyDir[2], t)
  ).normalize();

  lights.key.position.set(
    lights.key.target.position.x + _keyDirBase.x * 92,
    lights.key.target.position.y + _keyDirBase.y * 92,
    lights.key.target.position.z + _keyDirBase.z * 92
  );

  lights.fill.color.set(L.fillColor).lerp(_cB.set(D.fillColor), t);
  lights.fill.intensity = THREE.MathUtils.lerp(L.fillIntensity, D.fillIntensity, t) * (1 - lightBreath * 0.02);

  lights.sky.color.set(L.skyColor).lerp(_cB.set(D.skyColor), t);
  lights.sky.groundColor.set(L.groundColor).lerp(_cB.set(D.groundColor), t);
  lights.sky.intensity = THREE.MathUtils.lerp(L.skyIntensity, D.skyIntensity, t);

  // Paper BRDF shared uniforms
  PAPER_LIGHT.wrap.value = THREE.MathUtils.lerp(L.wrap, D.wrap, t);
  PAPER_LIGHT.leak.value.set(L.leak).lerp(_cB.set(D.leak), t);
  PAPER_LIGHT.trans.value = THREE.MathUtils.lerp(L.trans, D.trans, t);
  PAPER_LIGHT.transTint.value.set(L.transTint).lerp(_cB.set(D.transTint), t);

  // Window glow & evening courtyard lamps
  const glowVal = THREE.MathUtils.lerp(L.glow, D.glow, t);
  for (const m of glowingMeshes) m.userData.setGlow(glowVal);
  const lampBase = THREE.MathUtils.lerp(L.lampIntensity, D.lampIntensity, t);
  for (const l of lamps) l.intensity = lampBase * l.userData.scale;

  // Post grade & haze
  const Lp = L.post;
  const Dp = D.post;
  const po = post.o;
  po.exposure = THREE.MathUtils.lerp(Lp.exposure, Dp.exposure, t);
  po.tint = [
    THREE.MathUtils.lerp(Lp.tint[0], Dp.tint[0], t),
    THREE.MathUtils.lerp(Lp.tint[1], Dp.tint[1], t),
    THREE.MathUtils.lerp(Lp.tint[2], Dp.tint[2], t),
  ];
  po.saturation = THREE.MathUtils.lerp(Lp.saturation, Dp.saturation, t);
  po.contrast = THREE.MathUtils.lerp(Lp.contrast, Dp.contrast, t);
  po.greenDesat = THREE.MathUtils.lerp(Lp.greenDesat, Dp.greenDesat, t);
  po.shadowTint = lerpHex(Lp.shadowTint, Dp.shadowTint, t);
  po.shadowLift = THREE.MathUtils.lerp(Lp.shadowLift, Dp.shadowLift, t);
  po.ao = THREE.MathUtils.lerp(Lp.ao, Dp.ao, t);
  po.aoTint = lerpHex(Lp.aoTint, Dp.aoTint, t);
  po.edgeLine = THREE.MathUtils.lerp(Lp.edgeLine, Dp.edgeLine, t);
  po.edgeLineColor = lerpHex(Lp.edgeLineColor, Dp.edgeLineColor, t);
  po.haze = lerpHex(Lp.haze, Dp.haze, t);
  po.hazeStart = THREE.MathUtils.lerp(Lp.hazeStart, Dp.hazeStart, t);
  po.hazeEnd = THREE.MathUtils.lerp(Lp.hazeEnd, Dp.hazeEnd, t);
  po.hazeAmount = THREE.MathUtils.lerp(Lp.hazeAmount, Dp.hazeAmount, t);
  po.vignette = THREE.MathUtils.lerp(Lp.vignette, Dp.vignette, t);
  po.vignetteColor = lerpHex(Lp.vignetteColor, Dp.vignetteColor, t);
  po.falloff = THREE.MathUtils.lerp(Lp.falloff, Dp.falloff, t);
  po.falloffTint = THREE.MathUtils.lerp(Lp.falloffTint, Dp.falloffTint, t);
  po.grain = THREE.MathUtils.lerp(Lp.grain, Dp.grain, t);
  post.apply();
}

applyThemeMix(themeMix, 0);

// ---------------------------------------------------------------------------
// 7. Animation Loop, 1.8s Unfold Trigger, Parallax & postMessage Protocol
// ---------------------------------------------------------------------------
let simTime = 0;
let paused = false;
let rafId = null;
let lastNow = performance.now();
let lastRenderNow = 0;
let shadowsLocked = false;
const IDLE_FRAME_MS = 1000 / 20; // Calm 20fps ambient breathing after 1.8s unfold (cuts GPU load by ~67%)

const parallaxTarget = { x: 0, y: 0, scroll: 0 };
const parallaxCurrent = { x: 0, y: 0, scroll: 0 };

function startUnfold() {
  for (const h of hinges) {
    h.reset(0);
    h.set(1, h.delay);
  }
  simTime = 0;
  shadowsLocked = false;
  renderer.shadowMap.autoUpdate = true;
  renderer.shadowMap.needsUpdate = true;
}

// Kick off the 1.8-second origami unfold entrance immediately
startUnfold();

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function stepSimulation(dt) {
  simTime += dt;

  // Step all paper hinges during unfold; skip once settled
  if (!shadowsLocked) {
    let anyMoving = false;
    for (const h of hinges) {
      h.update(dt);
      if (h.pending || !h.spring.atRest) anyMoving = true;
    }
    if (simTime >= 2.05 && !anyMoving) {
      // Lock static shadow map once all folded cards come to rest: zero shadow-map cost afterwards!
      shadowsLocked = true;
      renderer.shadowMap.autoUpdate = false;
      renderer.shadowMap.needsUpdate = true;
    }
  } else if (!prefersReducedMotion) {
    // Whisper-subtle foliage micro-breath only (too tiny to shift shadows)
    for (const h of foliageHinges) {
      h.sway = windSway(simTime, h.userData.x, h.userData.z, {
        amp: 0.28,
        hz: 0.32,
        heroHeight: 3.6,
      });
      h.pivot.rotation.x = h.pivot.rotation.x * 0.85 + (-h.sway) * 0.15;
    }
  }

  // Smoothly damp parallax
  const damp = 1 - Math.exp(-dt * 4.5);
  parallaxCurrent.x += (parallaxTarget.x - parallaxCurrent.x) * damp;
  parallaxCurrent.y += (parallaxTarget.y - parallaxCurrent.y) * damp;
  parallaxCurrent.scroll += (parallaxTarget.scroll - parallaxCurrent.scroll) * damp;
  updateCameraTransform(parallaxCurrent.x, parallaxCurrent.y, parallaxCurrent.scroll);

  // Smoothly blend theme if changed
  if (Math.abs(themeTarget - themeMix) > 0.0005) {
    themeMix += (themeTarget - themeMix) * (1 - Math.exp(-dt * 5.0));
  } else {
    themeMix = themeTarget;
  }

  // Gentle natural studio daylight breathing after the 1.8s unfold
  const settleBlend = THREE.MathUtils.smoothstep(simTime, 1.5, 2.2);
  const breath = prefersReducedMotion
    ? 0
    : Math.sin(Math.max(0, simTime - 1.8) * (Math.PI * 2 / 18)) * settleBlend;
  applyThemeMix(themeMix, breath);
}

function renderFrame() {
  post.focus.copy(VIEW.focus);
  post.render(simTime);
}

function tick(now) {
  if (paused) {
    rafId = null;
    return;
  }
  const parallaxActive =
    Math.abs(parallaxTarget.x - parallaxCurrent.x) > 0.004 ||
    Math.abs(parallaxTarget.y - parallaxCurrent.y) > 0.004 ||
    Math.abs(parallaxTarget.scroll - parallaxCurrent.scroll) > 0.004;
  const themeActive = Math.abs(themeTarget - themeMix) > 0.001;
  const highRate = !shadowsLocked || parallaxActive || themeActive;

  if (!highRate && now - lastRenderNow < IDLE_FRAME_MS) {
    rafId = requestAnimationFrame(tick);
    return;
  }

  const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
  lastNow = now;
  lastRenderNow = now;
  stepSimulation(dt);
  renderFrame();
  rafId = requestAnimationFrame(tick);
}

function pauseRender() {
  if (paused) return;
  paused = true;
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

function resumeRender() {
  if (!paused) return;
  paused = false;
  lastNow = performance.now();
  if (rafId === null) {
    rafId = requestAnimationFrame(tick);
  }
}

// Responsive resize (preserving DPR cap <= 1.5)
window.addEventListener('resize', () => {
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  renderer.setPixelRatio(getDPR());
  renderer.setSize(w, h);
  post.setSize(w, h);
  updateCameraTransform(parallaxCurrent.x, parallaxCurrent.y, parallaxCurrent.scroll);
  renderFrame();
}, { passive: true });

// postMessage Listener: PAPERCRAFT_PAUSE, PAPERCRAFT_RESUME, PAPERCRAFT_PARALLAX, PAPERCRAFT_THEME
window.addEventListener('message', (event) => {
  const data = event.data;
  if (!data) return;

  const type = typeof data === 'string' ? data : data.type;
  if (!type) return;

  switch (type) {
    case 'PAPERCRAFT_PAUSE':
      pauseRender();
      break;

    case 'PAPERCRAFT_RESUME':
      resumeRender();
      break;

    case 'PAPERCRAFT_PARALLAX': {
      const payload = (data.payload && typeof data.payload === 'object') ? data.payload : data;
      if (typeof payload.x === 'number' && Number.isFinite(payload.x)) {
        parallaxTarget.x = THREE.MathUtils.clamp(payload.x, -1, 1);
      }
      if (typeof payload.y === 'number' && Number.isFinite(payload.y)) {
        parallaxTarget.y = THREE.MathUtils.clamp(payload.y, -1, 1);
      }
      const sVal = typeof payload.scroll === 'number' ? payload.scroll
        : (typeof payload.progress === 'number' ? payload.progress : null);
      if (sVal !== null && Number.isFinite(sVal)) {
        parallaxTarget.scroll = THREE.MathUtils.clamp(sVal, -1, 1);
      }
      break;
    }

    case 'PAPERCRAFT_THEME': {
      const raw = typeof data.theme === 'string' ? data.theme
        : (typeof data.value === 'string' ? data.value
          : (typeof data.payload === 'string' ? data.payload
            : (data.payload && typeof data.payload.theme === 'string' ? data.payload.theme : '')));
      const norm = raw.toLowerCase();
      if (norm === 'dark' || norm === 'night') {
        themeTarget = 1;
      } else if (norm === 'light' || norm === 'day') {
        themeTarget = 0;
      }
      if (paused) {
        themeMix = themeTarget;
        applyThemeMix(themeMix, 0);
        renderFrame();
      }
      break;
    }
  }
});

const BUILD_MS = Math.round(performance.now() - BUILD_T0);

// Expose lightweight verification hook for deterministic inspection
window.__papercraft = {
  ready: true,
  buildMs: BUILD_MS,
  pieces: hinges.length,
  get time() { return simTime; },
  get paused() { return paused; },
  get dpr() { return renderer.getPixelRatio(); },
  get shadowsLocked() { return shadowsLocked; },
  restart() {
    startUnfold();
    renderFrame();
  },
  step(sec, fps = 60) {
    pauseRender();
    const steps = Math.max(1, Math.round(sec * fps));
    for (let i = 0; i < steps; i++) stepSimulation(1 / fps);
    renderFrame();
    return simTime;
  },
  pause: pauseRender,
  resume: resumeRender,
  setTheme(mode) {
    themeTarget = (mode === 'dark' || mode === 'night') ? 1 : 0;
    themeMix = themeTarget;
    applyThemeMix(themeMix, 0);
    renderFrame();
  },
  post,
  scene,
  camera,
};

// Render initial folded frame and begin the 1.8s unfold animation
renderFrame();
rafId = requestAnimationFrame(tick);
