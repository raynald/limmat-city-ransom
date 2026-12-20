// True 45° (2:1) Oblique Isometric 2.5D World Engine & Authentic Swiss / Global Architectural Atlas
// Walking axis (+wx): Bottom-Left -> Top-Right (26.57° NE) for natural forward exploration!
// Cross-street axis (+wz): Top-Left -> Bottom-Right (26.57° SE) from North facades across wide boulevards to South foreground!
// Authentic city-specific 3D architecture: Zürich, St. Gallen, Bern, Basel, Lucerne, Geneva, Lugano, Alpine Chalets, Silicon Valley & Arcade Ops!
(function () {
  "use strict";

  const VIEW_W = 1280;
  const VIEW_H = 720;
  const Z_MIN = 416;
  const Z_MAX = 696;

  // Exact 2:1 Dimetric / 45° Isometric Projection Constants
  // +wx walks RIGHT & UP (Bottom-Left -> Top-Right!)
  // +wz walks RIGHT & DOWN (North Facades -> Wide Boulevard -> South Curb/Lake!)
  // +wy lifts STRAIGHT UP (buildings, towers & characters remain 100% upright!)
  const ISO_U_X = 0.86;
  const ISO_U_Y = 0.43;
  const ISO_V_X = 0.86;
  const ISO_V_Y = 0.43;
  const ISO_V_STRETCH = 1.48;

  function isTrueIsoView() {
    return !window.ZCR || !window.ZCR.game || window.ZCR.game.cameraView !== "classic";
  }

  function getCameraZoom() {
    const z =
      window.ZCR && window.ZCR.game && typeof window.ZCR.game.cameraZoom === "number"
        ? window.ZCR.game.cameraZoom
        : 1.0;
    return Math.max(0.36, Math.min(1.0, z));
  }

  function getZoomCullPad() {
    const z = getCameraZoom();
    if (z >= 0.99) return { x: 0, y: 0 };
    const inv = 1 / z - 1;
    return { x: VIEW_W * 0.5 * inv + 140, y: VIEW_H * 0.5 * inv + 140 };
  }

  // Unified Dual-Angle Camera Projection Basis:
  // - "iso45": 45° Oblique 2:1 Isometric View (Bottom-Left -> Top-Right)
  // - "classic": Straight-On Horizontal 2.5D Front View (Left -> Right, exact same 3D Swiss world & buildings!)
  function getProjBasis() {
    if (isTrueIsoView()) {
      return {
        ux: ISO_U_X,
        uy: -ISO_U_Y,
        vx: ISO_V_X * ISO_V_STRETCH,
        vy: ISO_V_Y * ISO_V_STRETCH,
        cyRatio: 0.54,
        depthU: -1.0,
        depthV: ISO_V_STRETCH
      };
    }
    return {
      ux: 0.96,
      uy: 0,
      vx: 0.14,
      vy: 0.72,
      cyRatio: 0.58,
      depthU: -0.08,
      depthV: ISO_V_STRETCH
    };
  }

  function getIsoCam(gameEnv) {
    const g = gameEnv || (window.ZCR && window.ZCR.game);
    if (!g) return { camX: 640, camZ: 556 };
    const cx = typeof g.isoCamX === "number" ? g.isoCamX : (g.player ? g.player.x : (g.camX || 0) + 640);
    const cz = typeof g.isoCamZ === "number" ? g.isoCamZ : (g.player ? g.player.z : 556);
    return { camX: cx, camZ: cz };
  }

  function projectIso(wx, wz, wy, camX, camZ) {
    const b = getProjBasis();
    const u = wx - camX;
    const z = wz - camZ;
    return {
      sx: VIEW_W * 0.5 + u * b.ux + z * b.vx,
      sy: VIEW_H * b.cyRatio + u * b.uy + z * b.vy - (wy || 0)
    };
  }

  function unprojectIso(sx, sy, camX, camZ, wy = 0) {
    const b = getProjBasis();
    const dx = sx - VIEW_W * 0.5;
    const dy = sy + (wy || 0) - VIEW_H * b.cyRatio;
    const det = b.ux * b.vy - b.vx * b.uy;
    const u = (dx * b.vy - dy * b.vx) / det;
    const z = (b.ux * dy - b.uy * dx) / det;
    return {
      wx: camX + u,
      wz: camZ + z
    };
  }

  // Exact Painter's Depth matching the active camera basis (45° Isometric or Classic Front 2.5D)!
  function getIsoDepth(wx, wz) {
    const b = getProjBasis();
    return wz * b.depthV + wx * b.depthU;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // --- PRE-BAKED PROCEDURAL REGIONAL MATERIAL ATLAS (GPU-cached CanvasPatterns!) ---
  const TEXTURE_CACHE = {};
  const PATTERN_CACHE = {};

  function makeOffscreen(w, h) {
    if (typeof document === "undefined" || !document.createElement) return null;
    try {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const g = c.getContext && c.getContext("2d");
      if (!g || typeof g.fillRect !== "function") return null;
      return { canvas: c, ctx: g };
    } catch (_) {
      return null;
    }
  }

  function paintStucco(g, size, rand, base, lightPatch, darkPatch, lineGap = 32) {
    g.fillStyle = base;
    g.fillRect(0, 0, size, size);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = rand() > 0.5 ? lightPatch : darkPatch;
      g.beginPath();
      g.arc(rand() * size, rand() * size, 14 + rand() * 34, 0, Math.PI * 2);
      g.fill();
    }
    if (lineGap > 0) {
      for (let y = 0; y < size; y += lineGap) {
        g.fillStyle = "rgba(60, 52, 42, 0.14)";
        g.fillRect(0, y, size, 1.5);
        g.fillStyle = "rgba(255, 252, 244, 0.18)";
        g.fillRect(0, y + 1.5, size, 1);
      }
    }
    for (let i = 0; i < 1500; i++) {
      g.fillStyle = rand() > 0.5 ? "rgba(255,255,248,0.12)" : "rgba(45,38,30,0.12)";
      g.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 1, 1);
    }
  }

  function buildMaterialCanvas(kind) {
    if (TEXTURE_CACHE[kind]) return TEXTURE_CACHE[kind];
    const size = kind.includes("roof") || kind === "red_brick" || kind === "copper_roof" ? 128 : 256;
    const off = makeOffscreen(size, size);
    if (!off) return null;
    const g = off.ctx;
    const rand = mulberry32(kind.split("").reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 2026));

    if (kind === "swiss_cobble") {
      // Authentic European / Zürich Bahnhofstrasse & Old Town Granite Cobblestones!
      g.fillStyle = "#565a60";
      g.fillRect(0, 0, size, size);
      const rows = 8;
      const cols = 8;
      const cw = size / cols;
      const ch = size / rows;
      const tones = ["#969aa0", "#8b9098", "#a4a199", "#7e848d", "#92949a", "#898c92"];
      for (let r = 0; r < rows; r++) {
        const rowOff = (r % 2) * (cw * 0.5);
        for (let c = -1; c <= cols; c++) {
          const bx = c * cw + rowOff + 1.4;
          const by = r * ch + 1.4;
          const bw = cw - 2.8;
          const bh = ch - 2.8;
          g.fillStyle = tones[Math.floor(rand() * tones.length)];
          g.fillRect(bx, by, bw, bh);
          g.fillStyle = "rgba(255, 255, 255, 0.24)";
          g.fillRect(bx, by, bw, 2);
          g.fillRect(bx, by, 2, bh);
          g.fillStyle = "rgba(24, 28, 36, 0.28)";
          g.fillRect(bx, by + bh - 2, bw, 2);
          g.fillRect(bx + bw - 2, by, 2, bh);
        }
      }
      for (let i = 0; i < 1200; i++) {
        g.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.10)" : "rgba(18,22,28,0.14)";
        g.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 2, 1);
      }
    } else if (kind === "stgallen_red_plaza") {
      // Iconic St. Gallen Bleicheli / Stadtlounge ("Roter Platz") Crimson-Terracotta Granulate & Sandstone Plaza!
      g.fillStyle = "#a33c32";
      g.fillRect(0, 0, size, size);
      for (let i = 0; i < 65; i++) {
        g.fillStyle = rand() > 0.5 ? "rgba(218, 92, 74, 0.22)" : "rgba(118, 34, 28, 0.22)";
        g.beginPath();
        g.arc(rand() * size, rand() * size, 16 + rand() * 34, 0, Math.PI * 2);
        g.fill();
      }
      for (let i = 0; i < 2000; i++) {
        g.fillStyle = rand() > 0.5 ? "rgba(255, 210, 198, 0.20)" : "rgba(74, 18, 16, 0.22)";
        g.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 2, 1);
      }
    } else if (kind === "sandstone_dirt") {
      // Natural Swiss Alpine Hiking Trail / Sandy Courtyard Gravel
      g.fillStyle = "#bda886";
      g.fillRect(0, 0, size, size);
      for (let i = 0; i < 60; i++) {
        g.fillStyle = rand() > 0.5 ? "rgba(154, 132, 98, 0.18)" : "rgba(234, 220, 194, 0.18)";
        g.beginPath();
        g.ellipse(rand() * size, rand() * size, 16 + rand() * 30, 10 + rand() * 18, rand() * Math.PI, 0, Math.PI * 2);
        g.fill();
      }
      for (let i = 0; i < 1800; i++) {
        g.fillStyle = rand() > 0.5 ? "rgba(96, 78, 52, 0.22)" : "rgba(242, 232, 210, 0.22)";
        g.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 2, 1);
      }
    } else if (kind === "zurich_limestone") {
      // Classic Zürich Bahnhofstrasse / Limmatquai Warm Cream Limestone & Dressed Ashlar!
      paintStucco(g, size, rand, "#ded5c3", "rgba(255, 252, 244, 0.22)", "rgba(176, 164, 142, 0.18)", 32);
      // Subtle vertical stone pilasters & dressed ashlar block lines
      for (let y = 0; y < size; y += 32) {
        const off = ((y / 32) % 2) * 32;
        for (let x = off; x < size; x += 64) {
          g.fillStyle = "rgba(92, 84, 72, 0.16)";
          g.fillRect(x, y, 1.4, 32);
        }
      }
    } else if (kind === "stgallen_baroque") {
      // Authentic St. Gallen Altstadt Warm Peach-Ochre & Terracotta Baroque Plaster + Half-Timber Accent!
      paintStucco(g, size, rand, "#e2c098", "rgba(254, 236, 208, 0.24)", "rgba(188, 134, 88, 0.20)", 42);
      // Subtle timber-frame horizontal & vertical Fachwerk beams
      g.fillStyle = "rgba(92, 54, 30, 0.26)";
      for (let y = 0; y < size; y += 64) g.fillRect(0, y, size, 4);
      for (let x = 0; x < size; x += 64) g.fillRect(x, 0, 3.5, size);
    } else if (kind === "bern_sandstone") {
      // Iconic Bern & Thun Pale Greenish-Grey Molasse Sandstone ("Berner Sandstein")!
      paintStucco(g, size, rand, "#b8bea9", "rgba(226, 232, 214, 0.22)", "rgba(128, 136, 114, 0.20)", 28);
      for (let y = 0; y < size; y += 28) {
        const off = ((y / 28) % 2) * 28;
        for (let x = off; x < size; x += 56) {
          g.fillStyle = "rgba(68, 74, 58, 0.20)";
          g.fillRect(x, y, 1.5, 28);
        }
      }
    } else if (kind === "basel_redstone") {
      // Iconic Basel Red Rhenish Sandstone ("Roter Sandstein" — Basler Münster & Rathaus)!
      paintStucco(g, size, rand, "#a85244", "rgba(218, 132, 112, 0.20)", "rgba(112, 42, 34, 0.22)", 28);
      for (let y = 0; y < size; y += 28) {
        const off = ((y / 28) % 2) * 26;
        for (let x = off; x < size; x += 52) {
          g.fillStyle = "rgba(62, 22, 18, 0.24)";
          g.fillRect(x, y, 1.5, 28);
        }
      }
    } else if (kind === "ticino_stucco") {
      // Sunny Lugano / Locarno Mediterranean Warm Saffron-Apricot Stucco!
      paintStucco(g, size, rand, "#e8c47a", "rgba(254, 243, 199, 0.26)", "rgba(202, 138, 48, 0.18)", 0);
    } else if (kind === "chalet_timber") {
      // Authentic Swiss Alpine Honey-Larch Horizontal Timber Chalet Logs!
      g.fillStyle = "#8c5b32";
      g.fillRect(0, 0, size, size);
      const logH = 18;
      for (let y = 0; y < size; y += logH) {
        const tone = rand() > 0.5 ? "#9c6738" : "#82522a";
        g.fillStyle = tone;
        g.fillRect(0, y + 1, size, logH - 2);
        g.fillStyle = "rgba(244, 206, 152, 0.22)";
        g.fillRect(0, y + 1, size, 2.5);
        g.fillStyle = "rgba(42, 22, 10, 0.45)";
        g.fillRect(0, y + logH - 2.5, size, 2.5);
      }
      for (let i = 0; i < 650; i++) {
        g.fillStyle = "rgba(54, 30, 14, 0.18)";
        g.fillRect(rand() * size, rand() * size, 12 + rand() * 24, 1);
      }
    } else if (kind === "modern_glass") {
      // Silicon Valley / Zürich Prime Tower / Global Airport Architectural Glass Curtain Wall!
      g.fillStyle = "#1e3a5f";
      g.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 32) {
        for (let x = 0; x < size; x += 32) {
          const gr = g.createLinearGradient(x, y, x + 32, y + 32);
          gr.addColorStop(0, "#60a5fa");
          gr.addColorStop(0.45, "#2563eb");
          gr.addColorStop(1, "#0f172a");
          g.fillStyle = gr;
          g.fillRect(x + 2, y + 2, 28, 28);
          g.fillStyle = "rgba(224, 242, 254, 0.28)";
          g.fillRect(x + 3, y + 3, 12, 5);
        }
      }
      g.fillStyle = "#cbd5e1";
      for (let y = 0; y < size; y += 32) g.fillRect(0, y, size, 2);
      for (let x = 0; x < size; x += 32) g.fillRect(x, 0, 2, size);
    } else if (kind === "masonry_wall") {
      // Cut Stone Ashlar Masonry (Castles, Bellinzona, Bunkers, Plinths & Bridges)
      g.fillStyle = "#484b44";
      g.fillRect(0, 0, size, size);
      const rows = 10;
      const rh = size / rows;
      const pal = ["#919388", "#83857c", "#9d9e92", "#787b72", "#8b8d83"];
      for (let r = 0; r < rows; r++) {
        let x = (r % 2) * -18;
        while (x < size) {
          const bw = 28 + Math.floor(rand() * 24);
          g.fillStyle = pal[Math.floor(rand() * pal.length)];
          g.fillRect(x + 1.4, r * rh + 1.4, bw - 2.6, rh - 2.6);
          g.fillStyle = "rgba(248, 246, 236, 0.20)";
          g.fillRect(x + 1.4, r * rh + 1.4, bw - 2.6, 2);
          g.fillStyle = "rgba(22, 24, 22, 0.30)";
          g.fillRect(x + 1.4, (r + 1) * rh - 3, bw - 2.6, 2);
          x += bw;
        }
      }
    } else if (kind === "red_brick") {
      g.fillStyle = "#2b201b";
      g.fillRect(0, 0, size, size);
      const rh = 16;
      const bw = 32;
      const cols = ["#9a3412", "#b44118", "#882c10", "#a63a15"];
      for (let r = 0; r < size / rh; r++) {
        const off = (r % 2) * 16;
        for (let x = -32; x < size + 32; x += bw) {
          g.fillStyle = cols[Math.floor(rand() * cols.length)];
          g.fillRect(x + off + 1.5, r * rh + 1.5, bw - 3, rh - 3);
          g.fillStyle = "rgba(254, 215, 170, 0.20)";
          g.fillRect(x + off + 1.5, r * rh + 1.5, bw - 3, 2);
        }
      }
    } else if (kind === "alpine_grass") {
      g.fillStyle = "#3e7032";
      g.fillRect(0, 0, size, size);
      for (let i = 0; i < 80; i++) {
        g.fillStyle = rand() > 0.5 ? "rgba(88, 146, 56, 0.24)" : "rgba(32, 72, 28, 0.24)";
        g.beginPath();
        g.arc(rand() * size, rand() * size, 12 + rand() * 30, 0, Math.PI * 2);
        g.fill();
      }
      for (let i = 0; i < 1400; i++) {
        const x = rand() * size;
        const y = rand() * size;
        g.strokeStyle = rand() > 0.5 ? "rgba(142, 198, 86, 0.32)" : "rgba(26, 56, 22, 0.30)";
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + (rand() - 0.5) * 4, y - 3 - rand() * 4);
        g.stroke();
      }
    } else if (kind === "terracotta_roof") {
      // Classic Swiss Red-Clay Old Town Roof Tiles (St. Gallen, Bern, Lucerne, Lugano!)
      g.fillStyle = "#6e2918";
      g.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 14) {
        const off = ((y / 14) % 2) * 8;
        for (let x = -16; x < size + 16; x += 16) {
          g.fillStyle = rand() > 0.5 ? "#9c3c22" : "#87331d";
          g.fillRect(x + off + 1, y + 1, 14, 12);
          g.fillStyle = "rgba(254, 210, 175, 0.24)";
          g.fillRect(x + off + 1, y + 1, 14, 2);
          g.fillStyle = "rgba(38, 12, 8, 0.36)";
          g.fillRect(x + off + 1, y + 11, 14, 2);
        }
      }
    } else if (kind === "slate_roof") {
      // Zürich / Geneva Classic Dark Charcoal-Blue Slate Mansard Roofs!
      g.fillStyle = "#2b333d";
      g.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 14) {
        const off = ((y / 14) % 2) * 8;
        for (let x = -16; x < size + 16; x += 16) {
          g.fillStyle = rand() > 0.5 ? "#434f5e" : "#38424f";
          g.fillRect(x + off + 1, y + 1, 14, 12);
          g.fillStyle = "rgba(214, 226, 240, 0.18)";
          g.fillRect(x + off + 1, y + 1, 14, 2);
          g.fillStyle = "rgba(9, 13, 22, 0.42)";
          g.fillRect(x + off + 1, y + 11, 14, 2);
        }
      }
    } else if (kind === "copper_roof") {
      // Iconic Swiss Verdigris Oxidized Green Copper Domes & Spires (Fraumünster, Bundeshaus, St. Gallen Abbey!)
      g.fillStyle = "#2d7d6a";
      g.fillRect(0, 0, size, size);
      for (let x = 0; x < size; x += 16) {
        g.fillStyle = x % 32 === 0 ? "#3b9982" : "#2e8470";
        g.fillRect(x + 1, 0, 14, size);
        g.fillStyle = "rgba(187, 247, 208, 0.24)";
        g.fillRect(x + 1, 0, 2, size);
      }
    } else if (kind === "armored_steel") {
      g.fillStyle = "#363b42";
      g.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 64) {
        for (let x = 0; x < size; x += 64) {
          g.fillStyle = (x / 64 + y / 64) % 2 === 0 ? "#424852" : "#3a4048";
          g.fillRect(x + 2, y + 2, 60, 60);
          g.fillStyle = "rgba(226, 232, 240, 0.14)";
          g.fillRect(x + 2, y + 2, 60, 2);
          g.fillStyle = "rgba(9, 13, 22, 0.38)";
          g.fillRect(x + 2, y + 60, 60, 2);
        }
      }
    } else if (kind === "snow_powder") {
      g.fillStyle = "#e2effa";
      g.fillRect(0, 0, size, size);
      for (let i = 0; i < 65; i++) {
        g.fillStyle = rand() > 0.5 ? "rgba(255, 255, 255, 0.38)" : "rgba(148, 188, 226, 0.22)";
        g.beginPath();
        g.ellipse(rand() * size, rand() * size, 18 + rand() * 34, 8 + rand() * 14, 0.2, 0, Math.PI * 2);
        g.fill();
      }
    } else if (kind === "deep_water") {
      g.fillStyle = "#0e6482";
      g.fillRect(0, 0, size, size);
      for (let i = 0; i < 75; i++) {
        g.fillStyle = rand() > 0.5 ? "rgba(56, 189, 248, 0.18)" : "rgba(6, 52, 76, 0.22)";
        g.beginPath();
        g.ellipse(rand() * size, rand() * size, 20 + rand() * 38, 6 + rand() * 12, -0.2, 0, Math.PI * 2);
        g.fill();
      }
    } else if (kind === "paris_haussmann_stone") {
      // Authentic Pierre de Paris Cream Ashlar Limestone + Crisp Horizontal Stringcourses!
      paintStucco(g, size, rand, "#ebe3cf", "rgba(255, 252, 242, 0.28)", "rgba(182, 168, 138, 0.18)", 32);
      for (let y = 0; y < size; y += 32) {
        g.fillStyle = "rgba(120, 108, 86, 0.22)";
        g.fillRect(0, y, size, 1.6);
        const off = ((y / 32) % 2) * 32;
        for (let x = off; x < size; x += 64) g.fillRect(x, y, 1.2, 32);
      }
    } else if (kind === "tokyo_tile_concrete") {
      // Authentic Tokyo / Shibuya Off-White Architectural Mosaic Tile & Exposed Concrete Seams!
      g.fillStyle = "#d9dee5";
      g.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 16) {
        for (let x = 0; x < size; x += 32) {
          g.fillStyle = rand() > 0.5 ? "#e2e8f0" : "#cbd5e1";
          g.fillRect(x + 1, y + 1, 30, 14);
        }
      }
      g.fillStyle = "rgba(30, 41, 59, 0.24)";
      for (let y = 0; y < size; y += 64) g.fillRect(0, y, size, 2.5);
      for (let x = 0; x < size; x += 64) g.fillRect(x, 0, 2.2, size);
    } else if (kind === "hk_pastel_mosaic") {
      // Iconic Hong Kong Dense High-Rise Pastel Ceramic Mosaic Tile Facade!
      g.fillStyle = "#c8d8d4";
      g.fillRect(0, 0, size, size);
      const pal = ["#d8e6e2", "#cfe0dc", "#e8dcd2", "#c6d6d2", "#dce6e0"];
      for (let y = 0; y < size; y += 12) {
        for (let x = 0; x < size; x += 12) {
          g.fillStyle = pal[Math.floor(rand() * pal.length)];
          g.fillRect(x + 1, y + 1, 10, 10);
        }
      }
      g.fillStyle = "rgba(15, 23, 42, 0.18)";
      for (let y = 0; y < size; y += 48) g.fillRect(0, y, size, 2);
    } else if (kind === "dubai_gold_glass") {
      // Sunlit Dubai Champagne-Gold & Silver Desert Reflective Glass + Mashrabiya Diagrid!
      g.fillStyle = "#2c2a24";
      g.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 32) {
        for (let x = 0; x < size; x += 32) {
          const gr = g.createLinearGradient(x, y, x + 32, y + 32);
          gr.addColorStop(0, "#fef08a");
          gr.addColorStop(0.45, "#b48b38");
          gr.addColorStop(1, "#1c1917");
          g.fillStyle = gr;
          g.fillRect(x + 2, y + 2, 28, 28);
          g.fillStyle = "rgba(255, 251, 235, 0.34)";
          g.fillRect(x + 3, y + 3, 14, 5);
        }
      }
      g.strokeStyle = "rgba(253, 224, 71, 0.42)";
      g.lineWidth = 1.6;
      for (let i = -size; i < size * 2; i += 32) {
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i + size, size); g.stroke();
        g.beginPath(); g.moveTo(i + size, 0); g.lineTo(i, size); g.stroke();
      }
    } else if (kind === "london_stock_brick") {
      // Authentic London Warm Yellow-Buff Stock Brick + Weathered Soot Variation!
      g.fillStyle = "#5c5342";
      g.fillRect(0, 0, size, size);
      const cols = ["#bfa678", "#b39768", "#c9b286", "#a88c5e", "#9e8358"];
      for (let r = 0; r < size / 16; r++) {
        const off = (r % 2) * 16;
        for (let x = -32; x < size + 32; x += 32) {
          g.fillStyle = cols[Math.floor(rand() * cols.length)];
          g.fillRect(x + off + 1.5, r * 16 + 1.5, 29, 13);
        }
      }
    } else if (kind === "nyc_soho_castiron") {
      // Classic New York Ribbed Art Deco Indiana Limestone & SoHo Painted Cast-Iron Facade!
      g.fillStyle = "#c9c4b8";
      g.fillRect(0, 0, size, size);
      for (let x = 0; x < size; x += 24) {
        g.fillStyle = "#d9d4c8";
        g.fillRect(x + 2, 0, 14, size);
        g.fillStyle = "rgba(30, 41, 59, 0.28)";
        g.fillRect(x + 17, 0, 5, size);
        g.fillStyle = "rgba(255, 255, 255, 0.25)";
        g.fillRect(x + 2, 0, 2, size);
      }
      g.fillStyle = "rgba(71, 85, 105, 0.26)";
      for (let y = 0; y < size; y += 48) g.fillRect(0, y, size, 3);
    } else if (kind === "lisbon_azulejo_tile") {
      // Authentic Lisbon Glazed Cobalt-Blue & White Hand-Painted Azulejo Ceramic Tiles!
      g.fillStyle = "#f1f5f9";
      g.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 24) {
        for (let x = 0; x < size; x += 24) {
          g.fillStyle = "#f8fafc";
          g.fillRect(x + 1, y + 1, 22, 22);
          g.strokeStyle = "#1d4ed8";
          g.lineWidth = 1.4;
          g.strokeRect(x + 3, y + 3, 18, 18);
          g.fillStyle = "#2563eb";
          g.beginPath();
          g.moveTo(x + 12, y + 5);
          g.lineTo(x + 19, y + 12);
          g.lineTo(x + 12, y + 19);
          g.lineTo(x + 5, y + 12);
          g.closePath();
          g.fill();
          g.fillStyle = "#e0f2fe";
          g.fillRect(x + 10, y + 10, 4, 4);
        }
      }
    } else if (kind === "singapore_peranakan") {
      // Vibrant Singapore Peranakan Pastel Mint-Jade & Cream Shophouse Plaster!
      paintStucco(g, size, rand, "#a7e3cf", "rgba(236, 253, 245, 0.30)", "rgba(16, 185, 129, 0.16)", 32);
      g.fillStyle = "#f472b6";
      for (let y = 0; y < size; y += 64) {
        g.fillRect(0, y, size, 4);
        g.fillStyle = "#ffffff";
        g.fillRect(0, y + 4, size, 2.5);
        g.fillStyle = "#f472b6";
      }
    } else if (kind === "rome_travertine_sienna") {
      // Warm Roman Burnt-Sienna & Travertine Ochre Palazzo Plaster Patina!
      paintStucco(g, size, rand, "#d98c5f", "rgba(254, 215, 170, 0.26)", "rgba(154, 52, 18, 0.22)", 32);
      g.fillStyle = "rgba(255, 247, 237, 0.24)";
      for (let y = 0; y < size; y += 64) g.fillRect(0, y, size, 3);
    } else if (kind === "reykjavik_corrugated") {
      // Authentic Icelandic Vertically Fluted Painted Corrugated Iron ("Blikk")!
      g.fillStyle = "#0e7490";
      g.fillRect(0, 0, size, size);
      for (let x = 0; x < size; x += 8) {
        g.fillStyle = x % 16 === 0 ? "#0891b2" : "#0c5e75";
        g.fillRect(x, 0, 6, size);
        g.fillStyle = "rgba(224, 242, 254, 0.26)";
        g.fillRect(x, 0, 2, size);
        g.fillStyle = "rgba(9, 13, 22, 0.28)";
        g.fillRect(x + 6, 0, 2, size);
      }
    } else if (kind === "amsterdam_dark_brick") {
      // Authentic Amsterdam Canal-House Deep Chocolate-Brown & Charcoal Dutch Clinker Brick!
      g.fillStyle = "#1f1917";
      g.fillRect(0, 0, size, size);
      const cols = ["#4a2c22", "#3b231b", "#573529", "#2f1c16", "#5c3024"];
      for (let r = 0; r < size / 14; r++) {
        const off = (r % 2) * 14;
        for (let x = -28; x < size + 28; x += 28) {
          g.fillStyle = cols[Math.floor(rand() * cols.length)];
          g.fillRect(x + off + 1.2, r * 14 + 1.2, 25.5, 11.5);
        }
      }
    } else if (kind === "nyhavn_pastel_plaster") {
      // Vibrant Copenhagen Nyhavn / Stockholm Gamla Stan Nordic Mustard-Ochre & Harbor Plaster!
      paintStucco(g, size, rand, "#e5b247", "rgba(254, 249, 195, 0.28)", "rgba(180, 83, 9, 0.18)", 0);
      g.fillStyle = "rgba(255, 255, 255, 0.30)";
      for (let y = 0; y < size; y += 64) g.fillRect(0, y, size, 3);
    } else if (kind === "sf_victorian_clapboard") {
      // San Francisco Painted Ladies Pastel Sage-Teal Horizontal Clapboard Siding!
      g.fillStyle = "#84b0a4";
      g.fillRect(0, 0, size, size);
      for (let y = 0; y < size; y += 12) {
        g.fillStyle = y % 24 === 0 ? "#8eb8ac" : "#7ca89c";
        g.fillRect(0, y, size, 10);
        g.fillStyle = "rgba(255, 255, 255, 0.22)";
        g.fillRect(0, y, size, 1.5);
        g.fillStyle = "rgba(15, 23, 42, 0.22)";
        g.fillRect(0, y + 10, size, 2);
      }
    } else if (kind === "beijing_hutong_grey") {
      // Authentic Beijing Qingzhuan Cool Grey Courtyard Brickwork + Imperial Crimson Top Trim!
      g.fillStyle = "#3f464e";
      g.fillRect(0, 0, size, size);
      const cols = ["#767e88", "#6b737d", "#828a94", "#606872"];
      for (let r = 0; r < size / 16; r++) {
        const off = (r % 2) * 16;
        for (let x = -32; x < size + 32; x += 32) {
          g.fillStyle = cols[Math.floor(rand() * cols.length)];
          g.fillRect(x + off + 1.4, r * 16 + 1.4, 29.2, 13.2);
        }
      }
    } else if (kind === "seoul_granite_brick") {
      // Contemporary Seoul Architectural Exposed Granite-Concrete & Warm Red-Grey Brick!
      g.fillStyle = "#52525b";
      g.fillRect(0, 0, size, size);
      const cols = ["#a1a1aa", "#8b8b94", "#9a6b5c", "#71717a", "#a87666"];
      for (let r = 0; r < size / 18; r++) {
        const off = (r % 2) * 18;
        for (let x = -36; x < size + 36; x += 36) {
          g.fillStyle = cols[Math.floor(rand() * cols.length)];
          g.fillRect(x + off + 1.5, r * 18 + 1.5, 33, 15);
        }
      }
    } else if (kind === "vienna_imperial_cream") {
      // Imperial Vienna Schönbrunn Butter-Yellow & Cream Baroque Ringstrasse Stucco!
      paintStucco(g, size, rand, "#f0dd9c", "rgba(254, 249, 195, 0.34)", "rgba(180, 142, 62, 0.18)", 32);
      g.fillStyle = "rgba(255, 255, 255, 0.38)";
      for (let y = 0; y < size; y += 64) g.fillRect(0, y, size, 4);
    } else if (kind === "nordic_zinc_roof") {
      // Parisian Haussmann & Nordic Pale Blue-Grey Standing-Seam Zinc Roof!
      g.fillStyle = "#5c6d7e";
      g.fillRect(0, 0, size, size);
      for (let x = 0; x < size; x += 16) {
        g.fillStyle = x % 32 === 0 ? "#6e8296" : "#5e7184";
        g.fillRect(x + 1, 0, 14, size);
        g.fillStyle = "rgba(226, 232, 240, 0.28)";
        g.fillRect(x + 1, 0, 2, size);
      }
    } else if (kind === "beijing_glaze_roof") {
      // Imperial Beijing Dark Charcoal-Amber Glazed Tube Tiles!
      g.fillStyle = "#292524";
      g.fillRect(0, 0, size, size);
      for (let x = 0; x < size; x += 14) {
        g.fillStyle = x % 28 === 0 ? "#44403c" : "#37322e";
        g.fillRect(x + 1, 0, 12, size);
        g.fillStyle = "rgba(250, 204, 21, 0.24)";
        g.fillRect(x + 1, 0, 2, size);
      }
    }

    TEXTURE_CACHE[kind] = off.canvas;
    return off.canvas;
  }

  function getPattern(ctx, kind) {
    if (PATTERN_CACHE[kind]) return PATTERN_CACHE[kind];
    const tex = buildMaterialCanvas(kind);
    if (!tex || !ctx || typeof ctx.createPattern !== "function") return null;
    try {
      const pat = ctx.createPattern(tex, "repeat");
      if (pat) PATTERN_CACHE[kind] = pat;
      return pat;
    } catch (_) {
      return null;
    }
  }

  const FALLBACK_COLORS = {
    swiss_cobble: "#8b9098",
    stgallen_red_plaza: "#a33c32",
    sandstone_dirt: "#bda886",
    zurich_limestone: "#ded5c3",
    stgallen_baroque: "#e2c098",
    bern_sandstone: "#b8bea9",
    basel_redstone: "#a85244",
    ticino_stucco: "#e8c47a",
    chalet_timber: "#8c5b32",
    modern_glass: "#2563eb",
    masonry_wall: "#888a80",
    red_brick: "#9a3412",
    alpine_grass: "#3e7032",
    terracotta_roof: "#8f3720",
    slate_roof: "#3b4654",
    copper_roof: "#338c76",
    armored_steel: "#3e444d",
    snow_powder: "#e2effa",
    deep_water: "#0e6482",
    paris_haussmann_stone: "#ebe3cf",
    tokyo_tile_concrete: "#d9dee5",
    hk_pastel_mosaic: "#c8d8d4",
    dubai_gold_glass: "#b48b38",
    london_stock_brick: "#bfa678",
    nyc_soho_castiron: "#c9c4b8",
    lisbon_azulejo_tile: "#dbeafe",
    singapore_peranakan: "#a7e3cf",
    rome_travertine_sienna: "#d98c5f",
    reykjavik_corrugated: "#0e7490",
    amsterdam_dark_brick: "#4a2c22",
    nyhavn_pastel_plaster: "#e5b247",
    sf_victorian_clapboard: "#84b0a4",
    beijing_hutong_grey: "#767e88",
    seoul_granite_brick: "#8b8b94",
    vienna_imperial_cream: "#f0dd9c",
    nordic_zinc_roof: "#64748b",
    beijing_glaze_roof: "#37322e"
  };

  // --- AFFINE TEXTURE-MAPPED 3D ISOMETRIC FACE RENDERERS (Bottom-Left -> Top-Right +wx Orientation!) ---
  function fillIsoGroundRect(ctx, wx, wz, lenX, lenZ, wy, matKind, camX, camZ, shadeColor = null, strokeColor = null) {
    const p0 = projectIso(wx, wz, wy, camX, camZ);
    const p1 = projectIso(wx + lenX, wz, wy, camX, camZ);
    const p2 = projectIso(wx + lenX, wz + lenZ, wy, camX, camZ);
    const p3 = projectIso(wx, wz + lenZ, wy, camX, camZ);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(p0.sx, p0.sy);
    ctx.lineTo(p1.sx, p1.sy);
    ctx.lineTo(p2.sx, p2.sy);
    ctx.lineTo(p3.sx, p3.sy);
    ctx.closePath();

    const pat = typeof matKind === "string" && FALLBACK_COLORS[matKind] ? getPattern(ctx, matKind) : null;
    if (pat) {
      ctx.save();
      ctx.clip();
      const b = getProjBasis();
      const orig = projectIso(0, 0, wy, camX, camZ);
      ctx.transform(b.ux, b.uy, b.vx, b.vy, orig.sx, orig.sy);
      ctx.fillStyle = pat;
      ctx.fillRect(wx - 2, wz - 2, lenX + 4, lenZ + 4);
      ctx.restore();
    } else {
      ctx.fillStyle = FALLBACK_COLORS[matKind] || matKind || "#8b9098";
      ctx.fill();
    }

    if (shadeColor) {
      ctx.fillStyle = shadeColor;
      ctx.fill();
    }
    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Front-Street Face (+wz edge, runs along +wx Bottom-Left -> Top-Right: sunlit main facade!)
  function fillIsoWallU(ctx, wx, wz, wyBase, lenX, heightY, matKind, camX, camZ, shadeColor = "rgba(255, 250, 236, 0.05)", strokeColor = "rgba(32, 30, 28, 0.55)") {
    const b0 = projectIso(wx, wz, wyBase, camX, camZ);
    const b1 = projectIso(wx + lenX, wz, wyBase, camX, camZ);
    const t1 = projectIso(wx + lenX, wz, wyBase + heightY, camX, camZ);
    const t0 = projectIso(wx, wz, wyBase + heightY, camX, camZ);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(t0.sx, t0.sy);
    ctx.lineTo(t1.sx, t1.sy);
    ctx.lineTo(b1.sx, b1.sy);
    ctx.lineTo(b0.sx, b0.sy);
    ctx.closePath();

    const pat = typeof matKind === "string" && FALLBACK_COLORS[matKind] ? getPattern(ctx, matKind) : null;
    if (pat) {
      ctx.save();
      ctx.clip();
      const b = getProjBasis();
      ctx.transform(b.ux, b.uy, 0, 1, t0.sx, t0.sy);
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, lenX + 2, heightY + 2);
      ctx.restore();
    } else {
      ctx.fillStyle = FALLBACK_COLORS[matKind] || matKind || "#ded5c3";
      ctx.fill();
    }

    if (shadeColor) {
      ctx.fillStyle = shadeColor;
      ctx.fill();
    }
    const aoGrad = ctx.createLinearGradient(t0.sx, t0.sy, b0.sx, b0.sy);
    aoGrad.addColorStop(0, "rgba(255, 252, 240, 0.08)");
    aoGrad.addColorStop(0.76, "rgba(0, 0, 0, 0)");
    aoGrad.addColorStop(1, "rgba(18, 20, 24, 0.28)");
    ctx.fillStyle = aoGrad;
    ctx.fill();

    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Left-West Side Wall (at wx, runs along +wz Top-Left -> Bottom-Right: cool shaded architectural depth face!)
  function fillIsoWallV(ctx, wx, wz, wyBase, lenZ, heightY, matKind, camX, camZ, shadeColor = "rgba(18, 24, 34, 0.28)", strokeColor = "rgba(24, 24, 26, 0.62)") {
    const b0 = projectIso(wx, wz, wyBase, camX, camZ);
    const b1 = projectIso(wx, wz + lenZ, wyBase, camX, camZ);
    const t1 = projectIso(wx, wz + lenZ, wyBase + heightY, camX, camZ);
    const t0 = projectIso(wx, wz, wyBase + heightY, camX, camZ);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(t0.sx, t0.sy);
    ctx.lineTo(t1.sx, t1.sy);
    ctx.lineTo(b1.sx, b1.sy);
    ctx.lineTo(b0.sx, b0.sy);
    ctx.closePath();

    const pat = typeof matKind === "string" && FALLBACK_COLORS[matKind] ? getPattern(ctx, matKind) : null;
    if (pat) {
      ctx.save();
      ctx.clip();
      const b = getProjBasis();
      ctx.transform(b.vx, b.vy, 0, 1, t0.sx, t0.sy);
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, lenZ + 2, heightY + 2);
      ctx.restore();
    } else {
      ctx.fillStyle = FALLBACK_COLORS[matKind] || matKind || "#9c9689";
      ctx.fill();
    }

    if (shadeColor) {
      ctx.fillStyle = shadeColor;
      ctx.fill();
    }
    // Deep vertical Ambient Occlusion + cool shaded Alpine shadow gradient on the West side face for rich 立体感!
    const vAo = ctx.createLinearGradient(t0.sx, t0.sy, b0.sx, b0.sy);
    vAo.addColorStop(0, "rgba(15, 23, 42, 0.08)");
    vAo.addColorStop(0.68, "rgba(15, 23, 42, 0.16)");
    vAo.addColorStop(1, "rgba(9, 13, 22, 0.36)");
    ctx.fillStyle = vAo;
    ctx.fill();
    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- AUTHENTIC REAL STREET-VIEW ARCHITECTURAL FACADE SIGNATURES FOR EVERY GLOBAL CITY! ---
  // Draws unmistakable city-specific 3D facade geometry on street walls:
  // Paris Haussmann wrought-iron balconies, Amsterdam stepped canal gables & pulley beams,
  // Tokyo vertical Kanji neon blades, Hong Kong overhanging Cantonese signs & AC units,
  // Seoul layered Hangul signboards, London Victorian Portland bay windows & chimney pots,
  // NYC Art Deco ribbed piers & cast-iron fire escapes, SF Painted Ladies bay windows,
  // Silicon Valley cantilevered glass louvers, Dubai gold mashrabiya diagrid,
  // Lisbon cobalt Azulejo tile friezes, Singapore Peranakan five-foot ways & sky gardens,
  // Rome arched travertine pediments, Barcelona curved Modernisme balconies & trencadís,
  // Beijing crimson courtyard pillars & upturned eaves, Reykjavík corrugated Blikk,
  // Sydney sandstone colonnades, Vienna Secessionist pediments!
  function drawRegionalFacadeSignature(ctx, wx, wz, wy, lenX, lenZ, heightY, o, camX, camZ) {
    const style = o.facadeStyle;
    if (!style) return;
    const fz = wz + lenZ + 1.4;
    const isNight = Boolean(o.isNight);
    const Z = window.ZCR || {};

    ctx.save();
    const drawQuad = (x0, y0, x1, y1, fill, stroke, lw = 1.2) => {
      const a = projectIso(x0, fz, y0, camX, camZ);
      const b = projectIso(x1, fz, y0, camX, camZ);
      const c = projectIso(x1, fz, y1, camX, camZ);
      const d = projectIso(x0, fz, y1, camX, camZ);
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.lineTo(c.sx, c.sy); ctx.lineTo(d.sx, d.sy);
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
    };

    if (style === "paris_haussmann") {
      // Continuous Black Wrought-Iron Balconies on 2nd (étage noble) & Upper Floors + Zinc Mansard Dormer Trim!
      const balYs = heightY >= 125 ? [wy + 46, wy + heightY - 26] : [wy + 46];
      for (const by of balYs) {
        if (by + 16 > wy + heightY) continue;
        // Stone balcony slab
        drawQuad(wx + 6, by, wx + lenX - 6, by + 4, "#e7dfd0", "#78716c", 1.0);
        // Black wrought-iron railing top & bottom rails
        const rL0 = projectIso(wx + 8, fz + 2, by + 15, camX, camZ);
        const rR0 = projectIso(wx + lenX - 8, fz + 2, by + 15, camX, camZ);
        ctx.strokeStyle = "#18181b";
        ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(rL0.sx, rL0.sy); ctx.lineTo(rR0.sx, rR0.sy); ctx.stroke();
        // Vertical iron pickets & classic Haussmann rosette loops
        const nP = Math.max(6, Math.floor((lenX - 16) / 14));
        ctx.lineWidth = 1.2;
        for (let i = 0; i <= nP; i++) {
          const px = wx + 8 + (i * (lenX - 16)) / nP;
          const pBot = projectIso(px, fz + 2, by + 4, camX, camZ);
          const pTop = projectIso(px, fz + 2, by + 15, camX, camZ);
          ctx.beginPath(); ctx.moveTo(pBot.sx, pBot.sy); ctx.lineTo(pTop.sx, pTop.sy); ctx.stroke();
        }
      }
      // Subtle gold Parisian cornice highlight under zinc mansard
      const cL = projectIso(wx + 2, fz + 0.5, wy + heightY - 3, camX, camZ);
      const cR = projectIso(wx + lenX - 2, fz + 0.5, wy + heightY - 3, camX, camZ);
      ctx.strokeStyle = "#f5efe0";
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cL.sx, cL.sy); ctx.lineTo(cR.sx, cR.sy); ctx.stroke();
    } else if (style === "amsterdam_canal" || style === "copenhagen_nyhavn" || style === "brussels_guild") {
      // Iconic Stepped Dutch / Flemish Canal-House Gable Crest + Protruding Wooden Hoisting Pulley Beam (Hijsbalk)!
      const isBxl = style === "brussels_guild";
      const isCph = style === "copenhagen_nyhavn";
      const gableFill = isBxl ? "#a85244" : isCph ? "#c2410c" : "#3f2319";
      const trimCol = isBxl ? "#facc15" : "#f8fafc";
      const steps = [
        [0.08, 0.92, 0, 12],
        [0.20, 0.80, 12, 24],
        [0.34, 0.66, 24, 34]
      ];
      for (const [u0, u1, h0, h1] of steps) {
        drawQuad(wx + lenX * u0, wy + heightY + h0, wx + lenX * u1, wy + heightY + h1, gableFill, trimCol, 1.8);
      }
      // Small attic hoist window in top gable
      drawQuad(wx + lenX * 0.43, wy + heightY + 8, wx + lenX * 0.57, wy + heightY + 24, isNight ? "#fef08a" : "#1e293b", trimCol, 1.4);
      // Protruding Amsterdam wooden hoisting beam & hook!
      const hBase = projectIso(wx + lenX * 0.5, fz, wy + heightY + 29, camX, camZ);
      const hTip = projectIso(wx + lenX * 0.5, fz + 20, wy + heightY + 27, camX, camZ);
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(hBase.sx, hBase.sy); ctx.lineTo(hTip.sx, hTip.sy); ctx.stroke();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(hTip.sx, hTip.sy); ctx.lineTo(hTip.sx, hTip.sy + 7); ctx.stroke();
    } else if (style === "tokyo_neon") {
      // Authentic Tokyo / Shibuya Vertical Illuminated Neon Blade Signs + Street LED Fascia!
      const seed = Math.abs(Math.floor(wx * 0.03 + wz * 0.07)) % 5;
      const blades = [
        { txt: "ラ\nー\nメ\nン", bg: "#dc2626", fg: "#fef08a" },
        { txt: "カ\nフ\nェ", bg: "#0284c7", fg: "#ffffff" },
        { txt: "電\n気\n街", bg: "#facc15", fg: "#090d16" },
        { txt: "居\n酒\n屋", bg: "#ec4899", fg: "#ffffff" },
        { txt: "カ\nラ\nオ\nケ", bg: "#7c3aed", fg: "#67e8f9" }
      ];
      const b1 = blades[seed];
      const b2 = blades[(seed + 2) % blades.length];
      // Horizontal glowing Japanese storefront LED band
      drawQuad(wx + 8, wy + 34, wx + lenX - 8, wy + 44, isNight ? "#0f172a" : "#1e293b", b1.bg, 2.0);
      // Two projecting vertical neon blade signs on corners
      for (const [bx, blade, topOff] of [[wx + 6, b1, 14], [wx + lenX - 24, b2, 34]]) {
        const bh = Math.min(82, heightY - 48);
        const by0 = wy + Math.max(44, heightY - bh - topOff);
        const sp = projectIso(bx + 8, fz + 8, by0 + bh, camX, camZ);
        const bw = 18;
        const bhPx = Math.max(36, Math.min(72, bh * 0.85));
        ctx.fillStyle = blade.bg;
        ctx.strokeStyle = isNight ? "#ffffff" : "#090d16";
        ctx.lineWidth = 1.6;
        ctx.fillRect(sp.sx - bw * 0.5, sp.sy, bw, bhPx);
        ctx.strokeRect(sp.sx - bw * 0.5, sp.sy, bw, bhPx);
        if (Z.drawCrispText) {
          const chars = blade.txt.split("\n");
          chars.forEach((ch, ci) => {
            Z.drawCrispText(ctx, ch, sp.sx, sp.sy + 12 + ci * 13, {
              size: 10.5, align: "center", color: blade.fg, outline: null
            });
          });
        }
      }
    } else if (style === "hk_neon") {
      // Iconic Hong Kong Overhanging Horizontal Cantonese Neon Signboards + Exterior AC Brackets!
      const seed = Math.abs(Math.floor(wx * 0.05 + wz * 0.03)) % 4;
      const signs = [
        { txt: "茶餐廳 • 冰室", bg: "#b91c1c", bd: "#fde047", fg: "#fef08a" },
        { txt: "金行珠寶 • HK", bg: "#065f46", bd: "#34d399", fg: "#fde047" },
        { txt: "大押 • 蔘茸海味", bg: "#1e3a8a", bd: "#38bdf8", fg: "#ffffff" },
        { txt: "港式燒臘 • 大藥房", bg: "#7e22ce", bd: "#f472b6", fg: "#fef08a" }
      ];
      const sg = signs[seed];
      // Exterior AC condenser boxes tucked beside upper windows
      const acCols = Math.max(2, Math.floor(lenX / 76));
      for (let i = 0; i < acCols; i++) {
        const ax = wx + 22 + i * ((lenX - 44) / Math.max(1, acCols));
        const ay = wy + Math.min(heightY - 22, 62 + (i % 2) * 38);
        drawQuad(ax + 24, ay, ax + 34, ay + 10, "#cbd5e1", "#334155", 1.0);
      }
      // Overhanging glowing neon sign jutting over the sidewalk
      const sPt = projectIso(wx + lenX * 0.5, fz + 18, wy + Math.min(heightY - 14, 72), camX, camZ);
      const sw = Math.min(118, lenX * 0.72);
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 2;
      const anchor = projectIso(wx + lenX * 0.5, fz, wy + Math.min(heightY - 14, 72), camX, camZ);
      ctx.beginPath(); ctx.moveTo(anchor.sx, anchor.sy); ctx.lineTo(sPt.sx, sPt.sy); ctx.stroke();
      if (Z.drawRoundedBox && Z.drawCrispText) {
        Z.drawRoundedBox(ctx, sPt.sx - sw * 0.5, sPt.sy - 12, sw, 22, 4, sg.bg, sg.bd, isNight ? 2.4 : 1.8);
        Z.drawCrispText(ctx, sg.txt, sPt.sx, sPt.sy + 3, { size: 10.2, align: "center", color: sg.fg, outline: null });
      }
    } else if (style === "seoul_neon") {
      // Authentic Seoul Multi-Layer Korean Hangul Commercial Signboards + Vertical Steel Louvers!
      const seed = Math.abs(Math.floor(wx * 0.04 + wz * 0.06)) % 4;
      const panels = [
        { txt: "카페 • SEOUL COFFEE", col: "#0284c7" },
        { txt: "한식당 • K-BBQ", col: "#dc2626" },
        { txt: "노래방 • K-POP", col: "#7c3aed" },
        { txt: "올리브 • 서점", col: "#15803d" }
      ];
      const pn = panels[seed];
      // Horizontal floor-level Hangul signboard strip
      const sp = projectIso(wx + lenX * 0.5, fz + 2, wy + 46, camX, camZ);
      const sw = Math.min(126, lenX * 0.74);
      if (Z.drawRoundedBox && Z.drawCrispText) {
        Z.drawRoundedBox(ctx, sp.sx - sw * 0.5, sp.sy - 10, sw, 19, 3, pn.col, "#f8fafc", 1.4);
        Z.drawCrispText(ctx, pn.txt, sp.sx, sp.sy + 3, { size: 9.6, align: "center", color: "#ffffff", outline: null });
      }
      // Sleek vertical architectural steel sun-louvers on upper edge
      ctx.strokeStyle = "rgba(226, 232, 240, 0.45)";
      ctx.lineWidth = 1.4;
      for (let lx = wx + 12; lx < wx + lenX - 10; lx += 28) {
        const a = projectIso(lx, fz, wy + 56, camX, camZ);
        const b = projectIso(lx, fz, wy + heightY - 6, camX, camZ);
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
      }
    } else if (style === "london_victorian" || style === "dublin_georgian") {
      // London Victorian / Dublin Georgian White Portland-Stone Portico, Bay Window & Rooftop Chimney Pots!
      const isDub = style === "dublin_georgian";
      // Classic cream stucco ground-floor rusticated band
      drawQuad(wx + 2, wy + 2, wx + lenX - 2, wy + 34, isDub ? "rgba(241, 245, 249, 0.25)" : "rgba(245, 240, 226, 0.72)", "#d6d3d1", 1.2);
      // Black wrought-iron basement lightwell railing along sidewalk
      const rl0 = projectIso(wx + 8, fz + 3, wy + 12, camX, camZ);
      const rl1 = projectIso(wx + lenX - 8, fz + 3, wy + 12, camX, camZ);
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(rl0.sx, rl0.sy); ctx.lineTo(rl1.sx, rl1.sy); ctx.stroke();
      // White stone cornice & classical window pediments
      drawQuad(wx + 2, wy + heightY - 8, wx + lenX - 2, wy + heightY, "#f5f0e6", "#94a3b8", 1.0);
      // Projecting white-trimmed Victorian bay window on left wing (clear of shop door!)
      if (!o.doorCenterX || Math.abs(wx + lenX * 0.26 - o.doorCenterX) > 48) {
        drawQuad(wx + 16, wy + 40, wx + 64, wy + Math.min(heightY - 14, 96), "#f5f0e6", "#475569", 1.4);
        drawQuad(wx + 22, wy + 48, wx + 58, wy + Math.min(heightY - 22, 88), isNight ? "#fef08a" : "#1e3a5f", "#ffffff", 1.4);
      }
      // Brick chimney stack + 3 terracotta chimney pots along roof!
      const chX = wx + lenX * 0.76;
      drawQuad(chX, wy + heightY + 4, chX + 26, wy + heightY + 26, "#7c2d12", "#292524", 1.2);
      for (let pi = 0; pi < 3; pi++) {
        drawQuad(chX + 3 + pi * 8, wy + heightY + 26, chX + 8 + pi * 8, wy + heightY + 34, "#c2410c", "#431407", 0.9);
      }
    } else if (style === "nyc_artdeco" || style === "toronto_brick") {
      // Classic NYC Ribbed Vertical Art Deco Limestone Piers + Zig-Zag Black Cast-Iron Fire Escape!
      ctx.strokeStyle = "rgba(248, 250, 252, 0.35)";
      ctx.lineWidth = 2.0;
      for (let px = wx + 18; px < wx + lenX - 12; px += 34) {
        const a = projectIso(px, fz, wy + 34, camX, camZ);
        const b = projectIso(px, fz, wy + heightY - 4, camX, camZ);
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
      }
      // Iconic NYC Zig-Zag Black Cast-Iron Fire Escape (on mid-rise & brick wings!)
      if (heightY <= 230 || o.wallMat === "red_brick") {
        const fx0 = wx + lenX * 0.62;
        const fx1 = Math.min(wx + lenX - 10, fx0 + 48);
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 2.0;
        const tiers = Math.min(4, Math.max(2, Math.floor((heightY - 36) / 42)));
        for (let t = 0; t < tiers; t++) {
          const ty = wy + 44 + t * 40;
          if (ty + 14 > wy + heightY) break;
          const p0 = projectIso(fx0, fz + 4, ty, camX, camZ);
          const p1 = projectIso(fx1, fz + 4, ty, camX, camZ);
          const p2 = projectIso(fx1, fz + 4, ty + 11, camX, camZ);
          const p3 = projectIso(fx0, fz + 4, ty + 11, camX, camZ);
          ctx.beginPath();
          ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.lineTo(p3.sx, p3.sy); ctx.closePath();
          ctx.stroke();
          if (t + 1 < tiers && ty + 40 < wy + heightY) {
            const nxt = projectIso(t % 2 === 0 ? fx1 : fx0, fz + 4, ty + 40, camX, camZ);
            const cur = projectIso(t % 2 === 0 ? fx0 : fx1, fz + 4, ty, camX, camZ);
            ctx.beginPath(); ctx.moveTo(cur.sx, cur.sy); ctx.lineTo(nxt.sx, nxt.sy); ctx.stroke();
          }
        }
      }
    } else if (style === "sf_victorian") {
      // San Francisco "Painted Ladies" Victorian Polygonal Bay Windows + Ornate White Gingerbread Trim!
      drawQuad(wx + 2, wy + heightY - 12, wx + lenX - 2, wy + heightY, "#ffffff", "#64748b", 1.2);
      // Decorative brackets under deep Victorian eaves
      for (let bx = wx + 14; bx < wx + lenX - 10; bx += 22) {
        drawQuad(bx, wy + heightY - 17, bx + 5, wy + heightY - 10, "#f8fafc", "#475569", 0.9);
      }
      // Twin projecting white-framed Victorian bay windows
      for (const frac of [0.22, 0.72]) {
        const cx = wx + lenX * frac;
        if (o.doorCenterX && Math.abs(cx - o.doorCenterX) < 46) continue;
        drawQuad(cx - 22, wy + 34, cx + 22, wy + Math.min(heightY - 18, 92), "#f8fafc", "#475569", 1.4);
        drawQuad(cx - 16, wy + 42, cx + 16, wy + Math.min(heightY - 24, 84), isNight ? "#fef08a" : "#1e3a5f", "#cbd5e1", 1.2);
      }
    } else if (style === "sv_campus") {
      // Silicon Valley Low-Rise Tech Campus: Cantilevered Horizontal Glass Ribbons + Redwood Brise-Soleil + Solar Rooftop!
      drawQuad(wx + 4, wy + heightY - 8, wx + lenX - 4, wy + heightY + 2, "#e2e8f0", "#0284c7", 1.6);
      // Continuous horizontal ribbon glass window strip
      drawQuad(wx + 8, wy + Math.round(heightY * 0.42), wx + lenX - 8, wy + Math.round(heightY * 0.76), isNight ? "rgba(103, 232, 249, 0.85)" : "rgba(56, 189, 248, 0.55)", "#f8fafc", 1.5);
      // Warm California redwood architectural sun-louver fins
      ctx.strokeStyle = "#b45309";
      ctx.lineWidth = 2.0;
      for (let lx = wx + 18; lx < wx + lenX - 12; lx += 24) {
        const a = projectIso(lx, fz + 2, wy + Math.round(heightY * 0.40), camX, camZ);
        const b = projectIso(lx, fz + 2, wy + Math.round(heightY * 0.78), camX, camZ);
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
      }
    } else if (style === "dubai_futuristic") {
      // Dubai Champagne-Gold Mashrabiya Geometric Diagrid + Glowing Cyan/Gold Sky-Bridge LED Accent Bands!
      const bandYs = heightY >= 200 ? [wy + 54, wy + Math.round(heightY * 0.52), wy + heightY - 8] : [wy + 46, wy + heightY - 8];
      for (const by of bandYs) {
        const l0 = projectIso(wx + 4, fz + 1, by, camX, camZ);
        const l1 = projectIso(wx + lenX - 4, fz + 1, by, camX, camZ);
        ctx.strokeStyle = isNight ? "#38bdf8" : "#fde047";
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(l0.sx, l0.sy); ctx.lineTo(l1.sx, l1.sy); ctx.stroke();
      }
      // Golden diamond chevron exoskeleton along skyscraper shaft
      ctx.strokeStyle = "rgba(253, 224, 71, 0.52)";
      ctx.lineWidth = 1.6;
      const stepY = 56;
      for (let sy = wy + 40; sy + stepY < wy + heightY; sy += stepY) {
        const pL = projectIso(wx + 12, fz + 0.5, sy, camX, camZ);
        const pM = projectIso(wx + lenX * 0.5, fz + 0.5, sy + stepY, camX, camZ);
        const pR = projectIso(wx + lenX - 12, fz + 0.5, sy, camX, camZ);
        ctx.beginPath(); ctx.moveTo(pL.sx, pL.sy); ctx.lineTo(pM.sx, pM.sy); ctx.lineTo(pR.sx, pR.sy); ctx.stroke();
      }
    } else if (style === "lisbon_azulejo") {
      // Lisbon Hand-Painted Cobalt-Blue & White Azulejo Tile Frieze + Slender Wrought-Iron Juliet Balconies!
      drawQuad(wx + 4, wy + 34, wx + lenX - 4, wy + 46, "#1d4ed8", "#ffffff", 1.5);
      // Alternating white ceramic tile diamonds across the blue frieze
      const nT = Math.max(4, Math.floor((lenX - 16) / 22));
      for (let i = 0; i < nT; i++) {
        const tx = wx + 12 + i * ((lenX - 24) / nT);
        drawQuad(tx, wy + 37, tx + 8, wy + 43, "#e0f2fe", "#1e40af", 0.8);
      }
      // Slender dark iron Juliet balconies on upper floor
      const jL = projectIso(wx + 14, fz + 2, wy + 68, camX, camZ);
      const jR = projectIso(wx + lenX - 14, fz + 2, wy + 68, camX, camZ);
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(jL.sx, jL.sy); ctx.lineTo(jR.sx, jR.sy); ctx.stroke();
    } else if (style === "singapore_shophouse") {
      // Singapore Peranakan Five-Foot Way Pillars + Tropical Lush Green Sky-Garden Planter Terraces!
      if (heightY >= 195) {
        // Modern Singapore Biophilic Skyscraper: Lush Emerald Sky-Garden Terraces every ~80px!
        for (let gy = wy + 68; gy < wy + heightY - 20; gy += 78) {
          drawQuad(wx + 6, gy, wx + lenX - 6, gy + 12, "#15803d", "#86efac", 1.4);
          // Tropical foliage puffs along terrace
          for (let px = wx + 18; px < wx + lenX - 16; px += 28) {
            const fp = projectIso(px, fz + 2, gy + 10, camX, camZ);
            ctx.fillStyle = "#22c55e";
            ctx.beginPath(); ctx.arc(fp.sx, fp.sy, 6.5, 0, Math.PI * 2); ctx.fill();
          }
        }
      } else {
        // Heritage Chinatown Peranakan Shophouse: Pastel Coral Frieze + Decorative Glazed Air Vents!
        drawQuad(wx + 4, wy + heightY - 16, wx + lenX - 4, wy + heightY - 4, "#f472b6", "#ffffff", 1.5);
        for (let vx = wx + 22; vx < wx + lenX - 20; vx += 36) {
          drawQuad(vx, wy + heightY - 13, vx + 10, wy + heightY - 7, "#0f766e", "#fef08a", 1.0);
        }
      }
    } else if (style === "rome_palazzo") {
      // Rome Warm Travertine Classical Stone Pilasters, Projecting Heavy Eaves Cornice & Arched Pediments!
      drawQuad(wx + 2, wy + heightY - 11, wx + lenX - 2, wy + heightY, "#e7dbc0", "#78716c", 1.4);
      // Classical travertine pilasters framing facade
      for (const px of [wx + 6, wx + lenX - 16]) {
        drawQuad(px, wy + 2, px + 10, wy + heightY - 11, "rgba(231, 219, 192, 0.72)", "#78716c", 1.0);
      }
    } else if (style === "barcelona_eixample") {
      // Barcelona Catalan Modernisme Curved Balconies & Colorful Trencadís Mosaic Top Band!
      const mCols = ["#0284c7", "#eab308", "#ea580c", "#16a34a", "#f43f5e"];
      const segs = Math.max(5, Math.floor((lenX - 12) / 26));
      const sw = (lenX - 12) / segs;
      for (let i = 0; i < segs; i++) {
        drawQuad(wx + 6 + i * sw, wy + heightY - 10, wx + 6 + (i + 1) * sw, wy + heightY - 2, mCols[i % mCols.length], "#ffffff", 0.9);
      }
      // Wrought-iron curved balconies on mid floor
      const bL = projectIso(wx + 12, fz + 3, wy + 56, camX, camZ);
      const bR = projectIso(wx + lenX - 12, fz + 3, wy + 56, camX, camZ);
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(bL.sx, bL.sy); ctx.lineTo(bR.sx, bR.sy); ctx.stroke();
    } else if (style === "beijing_courtyard") {
      // Beijing Traditional Vermilion Courtyard Pillars & Imperial Gold-Red Upturned Eaves Fascia!
      drawQuad(wx + 2, wy + heightY - 14, wx + lenX - 2, wy + heightY, "#991b1b", "#facc15", 1.8);
      drawQuad(wx + 2, wy + heightY - 4, wx + lenX - 2, wy + heightY + 2, "#15803d", "#fde047", 1.2);
      // Vermilion wooden columns at corners
      for (const px of [wx + 6, wx + lenX - 14]) {
        drawQuad(px, wy + 2, px + 8, wy + heightY - 14, "#b91c1c", "#7f1d1d", 1.1);
      }
    } else if (style === "reykjavik_blikk") {
      // Reykjavík Crisp White Nordic Window Casings & Steep Coloured Corrugated Trim!
      drawQuad(wx + 2, wy + heightY - 6, wx + lenX - 2, wy + heightY, "#f8fafc", "#334155", 1.2);
      drawQuad(wx + 2, wy + 2, wx + lenX - 2, wy + 12, "#334155", "#94a3b8", 1.0);
    } else if (style === "sydney_sandstone") {
      // Sydney Golden Sandstone Heritage Ground Colonnade + White Coastal Harbour Louvers!
      drawQuad(wx + 2, wy + 2, wx + lenX - 2, wy + 34, "#d4b483", "#78716c", 1.3);
      for (let ly = wy + 56; ly < wy + heightY - 12; ly += 42) {
        const l0 = projectIso(wx + 8, fz + 2, ly, camX, camZ);
        const l1 = projectIso(wx + lenX - 8, fz + 2, ly, camX, camZ);
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(l0.sx, l0.sy); ctx.lineTo(l1.sx, l1.sy); ctx.stroke();
      }
    } else if (style === "vienna_imperial") {
      // Imperial Vienna Secessionist Gold Frieze & Ornate Cream Baroque Window Pediments!
      drawQuad(wx + 2, wy + heightY - 12, wx + lenX - 2, wy + heightY - 2, "#fef9c3", "#d97706", 1.6);
      for (let mx = wx + 20; mx < wx + lenX - 18; mx += 38) {
        const mp = projectIso(mx, fz + 1, wy + heightY - 7, camX, camZ);
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(mp.sx, mp.sy, 3.6, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  // --- FULL 3D TEXTURED ISOMETRIC BUILDING / BLOCK WITH AUTHENTIC REGIONAL ARCHITECTURAL FEATURES! ---
  function drawIsoTexturedBox(ctx, wx, wz, wy, lenX, lenZ, heightY, opts, camX, camZ) {
    const o = opts || {};
    const topMat = o.topMat || "slate_roof";
    const wallUMat = o.wallUMat || o.wallMat || "zurich_limestone";
    const wallVMat = o.wallVMat || o.wallMat || "zurich_limestone";
    const shadow = o.shadow !== false;

    const cPt = projectIso(wx + lenX * 0.5, wz + lenZ * 0.5, wy + heightY * 0.5, camX, camZ);
    const zp = getZoomCullPad();
    const cullR = Math.max(lenX, lenZ * ISO_V_STRETCH, heightY) * 1.6 + 180;
    if (cPt.sx < -cullR - zp.x || cPt.sx > VIEW_W + cullR + zp.x || cPt.sy < -cullR - zp.y || cPt.sy > VIEW_H + cullR + zp.y) return;

    // 1. Deep Directional Ground Cast Shadow + Crisp Contact Ambient Occlusion (creates strong grounded 立体感!)
    if (shadow && wy <= 6) {
      const shU = heightY * 0.36;
      const shV = heightY * 0.30;
      const s0 = projectIso(wx, wz, 0, camX, camZ);
      const s1 = projectIso(wx, wz + lenZ, 0, camX, camZ);
      const s2 = projectIso(wx + lenX, wz + lenZ, 0, camX, camZ);
      const s3 = projectIso(wx + lenX + shU, wz + lenZ + shV, 0, camX, camZ);
      const s4 = projectIso(wx + shU, wz + lenZ + shV, 0, camX, camZ);
      const s5 = projectIso(wx + shU, wz + shV, 0, camX, camZ);
      ctx.save();
      const shGrad = ctx.createLinearGradient(s1.sx, s1.sy, s4.sx, s4.sy);
      shGrad.addColorStop(0, "rgba(9, 13, 22, 0.44)");
      shGrad.addColorStop(0.65, "rgba(12, 16, 26, 0.26)");
      shGrad.addColorStop(1, "rgba(12, 16, 26, 0.08)");
      ctx.fillStyle = shGrad;
      ctx.beginPath();
      ctx.moveTo(s0.sx, s0.sy);
      ctx.lineTo(s1.sx, s1.sy);
      ctx.lineTo(s2.sx, s2.sy);
      ctx.lineTo(s3.sx, s3.sy);
      ctx.lineTo(s4.sx, s4.sy);
      ctx.lineTo(s5.sx, s5.sy);
      ctx.closePath();
      ctx.fill();
      // Tight dark foundation contact shadow right where walls meet the Swiss cobblestone street
      ctx.strokeStyle = "rgba(9, 13, 22, 0.52)";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(s0.sx, s0.sy);
      ctx.lineTo(s1.sx, s1.sy);
      ctx.lineTo(s2.sx, s2.sy);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Visible Left-West Side Wall (at wx, runs along +wz: cool deep shadow face for unmistakable 3D volume!)
    fillIsoWallV(ctx, wx, wz, wy, lenZ, heightY, wallVMat, camX, camZ, o.shadeV || "rgba(12, 20, 38, 0.34)", o.strokeV);
    // 3. Visible Front-Street Facade (at wz + lenZ, runs along +wx: warm sunlit architectural facade!)
    fillIsoWallU(ctx, wx, wz + lenZ, wy, lenX, heightY, wallUMat, camX, camZ, o.shadeU || "rgba(255, 248, 228, 0.08)", o.strokeU);
    // 4. Sunlit Top Deck / Roof Base
    fillIsoGroundRect(ctx, wx, wz, lenX, lenZ, wy + heightY, topMat, camX, camZ, o.shadeTop || "rgba(255, 252, 242, 0.12)", o.strokeTop || "rgba(32, 30, 28, 0.48)");

    // 4b. Architectural 3D Relief Molding (Stone Plinth Base, Floor Cornice Ledges, Corner Quoins & Eaves Shadow!)
    if (heightY >= 90 && lenX >= 48 && lenZ >= 40 && o.relief !== false) {
      ctx.save();
      // Raised Ground-Floor Granite Stone Plinth (Sockelgeschoss) along BOTH West (V) & Front (U) Walls
      const plH = Math.min(20, Math.round(heightY * 0.13));
      const pVB0 = projectIso(wx, wz, wy, camX, camZ);
      const pVC0 = projectIso(wx, wz + lenZ, wy, camX, camZ);
      const pUB0 = projectIso(wx + lenX, wz + lenZ, wy, camX, camZ);
      const pVT = projectIso(wx, wz, wy + plH, camX, camZ);
      const pCT = projectIso(wx, wz + lenZ, wy + plH, camX, camZ);
      const pUT = projectIso(wx + lenX, wz + lenZ, wy + plH, camX, camZ);
      ctx.fillStyle = "rgba(30, 36, 44, 0.30)";
      ctx.beginPath();
      ctx.moveTo(pVB0.sx, pVB0.sy); ctx.lineTo(pVC0.sx, pVC0.sy); ctx.lineTo(pCT.sx, pCT.sy); ctx.lineTo(pVT.sx, pVT.sy);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(44, 50, 58, 0.22)";
      ctx.beginPath();
      ctx.moveTo(pVC0.sx, pVC0.sy); ctx.lineTo(pUB0.sx, pUB0.sy); ctx.lineTo(pUT.sx, pUT.sy); ctx.lineTo(pCT.sx, pCT.sy);
      ctx.closePath();
      ctx.fill();
      // Sunlit Plinth Bevel Cap
      ctx.strokeStyle = "rgba(248, 250, 252, 0.42)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pVT.sx, pVT.sy); ctx.lineTo(pCT.sx, pCT.sy); ctx.lineTo(pUT.sx, pUT.sy);
      ctx.stroke();

      // Protruding Inter-Floor Stone Cornices / Skyscraper Curtain-Wall Spandrels scaling with true building height!
      const corniceYs = [];
      if (heightY >= 200) {
        for (let cy = 44; cy < heightY - 14; cy += 42) corniceYs.push(cy);
        corniceYs.push(heightY - 5);
      } else if (heightY >= 145) {
        corniceYs.push(48, 98, heightY - 5);
      } else {
        corniceYs.push(48, heightY - 5);
      }
      for (const cy of corniceYs) {
        if (cy <= plH + 10 || cy >= heightY) continue;
        const cV = projectIso(wx - 1.2, wz, wy + cy, camX, camZ);
        const cC = projectIso(wx - 1.2, wz + lenZ + 1.2, wy + cy, camX, camZ);
        const cU = projectIso(wx + lenX, wz + lenZ + 1.2, wy + cy, camX, camZ);
        // Dark shadow lip right beneath the protruding stone ledge
        ctx.strokeStyle = "rgba(15, 20, 28, 0.44)";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(cV.sx, cV.sy + 2.2); ctx.lineTo(cC.sx, cC.sy + 2.2); ctx.lineTo(cU.sx, cU.sy + 2.2);
        ctx.stroke();
        // Sunlit upper limestone ledge highlight
        ctx.strokeStyle = "rgba(255, 252, 240, 0.56)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cV.sx, cV.sy); ctx.lineTo(cC.sx, cC.sy); ctx.lineTo(cU.sx, cU.sy);
        ctx.stroke();
      }

      // Alternating Swiss Stone Corner Quoins (Eckquader) along the crisp vertical front-left ridge!
      if (wallUMat !== "modern_glass") {
        for (let qy = plH + 4; qy < heightY - 12; qy += 18) {
          const qTop = projectIso(wx, wz + lenZ, wy + qy + 10, camX, camZ);
          const qBot = projectIso(wx, wz + lenZ, wy + qy, camX, camZ);
          const qU = projectIso(wx + 9, wz + lenZ, wy + qy + 5, camX, camZ);
          const qV = projectIso(wx, wz + lenZ - 8, wy + qy + 5, camX, camZ);
          ctx.fillStyle = "rgba(255, 250, 236, 0.24)";
          ctx.fillRect(qTop.sx, qTop.sy, Math.max(4, qU.sx - qTop.sx), Math.max(6, qBot.sy - qTop.sy));
          ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
          ctx.fillRect(qV.sx, qTop.sy, Math.max(4, qTop.sx - qV.sx), Math.max(6, qBot.sy - qTop.sy));
        }
      }

      // Crisp Sunlit Vertical Corner Highlight Ridge where Shaded West Face meets Sunlit Street Facade!
      const eBot = projectIso(wx, wz + lenZ, wy, camX, camZ);
      const eTop = projectIso(wx, wz + lenZ, wy + heightY, camX, camZ);
      ctx.strokeStyle = "rgba(255, 252, 240, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(eBot.sx, eBot.sy);
      ctx.lineTo(eTop.sx, eTop.sy);
      ctx.stroke();
      ctx.restore();
    }

    // Crisp sunlit stone cornice along SW & SE roofline edges
    const r0 = projectIso(wx, wz, wy + heightY, camX, camZ);
    const r1 = projectIso(wx, wz + lenZ, wy + heightY, camX, camZ);
    const r2 = projectIso(wx + lenX, wz + lenZ, wy + heightY, camX, camZ);
    ctx.save();
    ctx.strokeStyle = "rgba(255, 252, 240, 0.46)";
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(r0.sx, r0.sy);
    ctx.lineTo(r1.sx, r1.sy);
    ctx.lineTo(r2.sx, r2.sy);
    ctx.stroke();
    ctx.restore();

    // 5. Optional Ground-Floor Stone Plinth / Bernese Vaulted Lauben Arcades / Striped Swiss Boutique Awnings!
    if (o.groundArcade) {
      const archCount = Math.max(3, Math.floor(lenX / 68));
      const stepX = (lenX - 24) / archCount;
      for (let ai = 0; ai < archCount; ai++) {
        const ax = wx + 12 + ai * stepX;
        if (o.doorCenterX && Math.abs(ax + stepX * 0.5 - o.doorCenterX) < 50) continue;
        const aBL = projectIso(ax + 5, wz + lenZ + 0.6, wy, camX, camZ);
        const aBR = projectIso(ax + stepX - 5, wz + lenZ + 0.6, wy, camX, camZ);
        const aTL = projectIso(ax + 5, wz + lenZ + 0.6, wy + 34, camX, camZ);
        const aTR = projectIso(ax + stepX - 5, wz + lenZ + 0.6, wy + 34, camX, camZ);
        const aTop = projectIso(ax + stepX * 0.5, wz + lenZ + 0.6, wy + 46, camX, camZ);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(aBL.sx, aBL.sy);
        ctx.lineTo(aTL.sx, aTL.sy);
        ctx.quadraticCurveTo(aTop.sx, aTop.sy, aTR.sx, aTR.sy);
        ctx.lineTo(aBR.sx, aBR.sy);
        ctx.closePath();
        ctx.fillStyle = o.isNight ? "rgba(253, 224, 71, 0.45)" : "rgba(24, 30, 38, 0.68)";
        ctx.fill();
        ctx.strokeStyle = "rgba(232, 224, 206, 0.55)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }
    }

    if (o.awningColor) {
      // Classic Zürich / Geneva / Lugano Striped Café / Boutique Canvas Awning!
      const awZ = wz + lenZ;
      const a0 = projectIso(wx + 10, awZ, wy + 48, camX, camZ);
      const a1 = projectIso(wx + lenX - 10, awZ, wy + 48, camX, camZ);
      const a2 = projectIso(wx + lenX - 10, awZ + 18, wy + 38, camX, camZ);
      const a3 = projectIso(wx + 10, awZ + 18, wy + 38, camX, camZ);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(a0.sx, a0.sy);
      ctx.lineTo(a1.sx, a1.sy);
      ctx.lineTo(a2.sx, a2.sy);
      ctx.lineTo(a3.sx, a3.sy);
      ctx.closePath();
      ctx.fillStyle = o.awningColor;
      ctx.fill();
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    }

    // 6. Authentic Regional Windows: Sleek Architectural Curtain-Wall Glass Bands for Modern Skyscrapers vs Framed Windows/Shutters/Flower Boxes for Historic Masonry!
    if (o.windows) {
      const wMatLo = typeof wallUMat === "string" ? wallUMat.toLowerCase() : "";
      const isCurtainWall =
        wMatLo === "modern_glass" ||
        wMatLo === "dubai_gold_glass" ||
        wMatLo === "#0284c7" ||
        wMatLo === "#0ea5e9" ||
        wMatLo === "#3b82f6" ||
        wMatLo === "#1e3a5f" ||
        wMatLo === "#38bdf8" ||
        wMatLo === "#0f766e";

      if (isCurtainWall) {
        // === MODERN GLASS CURTAIN-WALL SKYSCRAPER FACADE (ZERO WHITE 4-PANE COTTAGE HOUSE WINDOWS!) ===
        const isGold = wMatLo === "dubai_gold_glass";
        const floorStep = heightY >= 240 ? 22 : heightY >= 160 ? 24 : 26;
        const startY = Math.max(24, wy + 26);
        const endY = wy + heightY - 8;
        ctx.save();
        // 1) Sleek Continuous Horizontal Glass Ribbon Spandrel Bands on Front Wall (U) & Side Wall (V)
        for (let fy = startY, fi = 0; fy + 10 < endY; fy += floorStep, fi++) {
          const bandH = Math.min(12, endY - fy);
          // Front Wall (U) continuous dark metallic floor slab + reflective glass ribbon
          const u0 = projectIso(wx + 3, wz + lenZ + 0.5, fy, camX, camZ);
          const u1 = projectIso(wx + lenX - 3, wz + lenZ + 0.5, fy, camX, camZ);
          const u2 = projectIso(wx + lenX - 3, wz + lenZ + 0.5, fy + bandH, camX, camZ);
          const u3 = projectIso(wx + 3, wz + lenZ + 0.5, fy + bandH, camX, camZ);
          const litSeed = ((Math.floor(wx * 0.13) + fi * 7) & 3) === 0;
          ctx.fillStyle = o.isNight
            ? litSeed
              ? isGold ? "rgba(254, 240, 138, 0.78)" : "rgba(224, 242, 254, 0.72)"
              : "rgba(15, 23, 42, 0.58)"
            : isGold
            ? "rgba(254, 243, 199, 0.24)"
            : fi % 2 === 0
            ? "rgba(186, 230, 253, 0.22)"
            : "rgba(15, 23, 42, 0.34)";
          ctx.beginPath();
          ctx.moveTo(u0.sx, u0.sy); ctx.lineTo(u1.sx, u1.sy); ctx.lineTo(u2.sx, u2.sy); ctx.lineTo(u3.sx, u3.sy);
          ctx.closePath();
          ctx.fill();
          // Crisp dark metallic aluminum spandrel line
          ctx.strokeStyle = isGold ? "rgba(120, 53, 15, 0.52)" : "rgba(15, 23, 42, 0.52)";
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(u0.sx, u0.sy); ctx.lineTo(u1.sx, u1.sy); ctx.stroke();

          // Left-West Wall (V) shaded horizontal curtain-wall floor bands
          if (lenZ >= 36) {
            const v0 = projectIso(wx - 0.5, wz + 3, fy, camX, camZ);
            const v1 = projectIso(wx - 0.5, wz + lenZ - 3, fy, camX, camZ);
            const v2 = projectIso(wx - 0.5, wz + lenZ - 3, fy + bandH, camX, camZ);
            const v3 = projectIso(wx - 0.5, wz + 3, fy + bandH, camX, camZ);
            ctx.fillStyle = o.isNight
              ? (fi % 3 === 1 ? "rgba(253, 224, 71, 0.52)" : "rgba(9, 13, 22, 0.56)")
              : fi % 2 === 0
              ? "rgba(125, 211, 252, 0.14)"
              : "rgba(9, 13, 22, 0.28)";
            ctx.beginPath();
            ctx.moveTo(v0.sx, v0.sy); ctx.lineTo(v1.sx, v1.sy); ctx.lineTo(v2.sx, v2.sy); ctx.lineTo(v3.sx, v3.sy);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = "rgba(15, 23, 42, 0.48)";
            ctx.lineWidth = 1.0;
            ctx.beginPath(); ctx.moveTo(v0.sx, v0.sy); ctx.lineTo(v1.sx, v1.sy); ctx.stroke();
          }
        }
        // 2) Fine Vertical Architectural Curtain-Wall Aluminum Mullions (Front U & Side V)
        const mulStep = lenX >= 140 ? 28 : 22;
        ctx.strokeStyle = isGold ? "rgba(254, 240, 138, 0.34)" : "rgba(224, 242, 254, 0.28)";
        ctx.lineWidth = 1.0;
        for (let mx = wx + mulStep; mx < wx + lenX - 8; mx += mulStep) {
          const m0 = projectIso(mx, wz + lenZ + 0.5, startY - 4, camX, camZ);
          const m1 = projectIso(mx, wz + lenZ + 0.5, endY + 4, camX, camZ);
          ctx.beginPath(); ctx.moveTo(m0.sx, m0.sy); ctx.lineTo(m1.sx, m1.sy); ctx.stroke();
        }
        if (lenZ >= 42) {
          for (let mz = wz + mulStep; mz < wz + lenZ - 8; mz += mulStep) {
            const m0 = projectIso(wx - 0.5, mz, startY - 4, camX, camZ);
            const m1 = projectIso(wx - 0.5, mz, endY + 4, camX, camZ);
            ctx.beginPath(); ctx.moveTo(m0.sx, m0.sy); ctx.lineTo(m1.sx, m1.sy); ctx.stroke();
          }
        }
        // 3) Subtle Diagonal Sky Specular Reflection Sweep across Glass Facade (Daytime)
        if (!o.isNight && lenX >= 56 && heightY >= 80) {
          const g0 = projectIso(wx + lenX * 0.16, wz + lenZ + 0.6, wy + heightY * 0.22, camX, camZ);
          const g1 = projectIso(wx + lenX * 0.36, wz + lenZ + 0.6, wy + heightY * 0.22, camX, camZ);
          const g2 = projectIso(wx + lenX * 0.84, wz + lenZ + 0.6, wy + heightY * 0.88, camX, camZ);
          const g3 = projectIso(wx + lenX * 0.64, wz + lenZ + 0.6, wy + heightY * 0.88, camX, camZ);
          ctx.fillStyle = isGold ? "rgba(254, 249, 195, 0.16)" : "rgba(224, 242, 254, 0.16)";
          ctx.beginPath();
          ctx.moveTo(g0.sx, g0.sy); ctx.lineTo(g1.sx, g1.sy); ctx.lineTo(g2.sx, g2.sy); ctx.lineTo(g3.sx, g3.sy);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else {
      const cols = Math.max(3, Math.floor(lenX / 64));
      const rows = heightY >= 195 ? Math.min(7, Math.max(3, Math.floor((heightY - 34) / 38))) : heightY >= 122 ? 2 : 1;
      const winStepY = rows > 2 ? (heightY - 76) / Math.max(1, rows - 1) : 44;
      const winStartY = rows === 1 ? Math.round(heightY * 0.42) : rows === 2 ? Math.min(54, Math.round(heightY * 0.34)) : 46;
      const winH = rows >= 4 ? 22 : 28;
      for (let r = 0; r < rows; r++) {
        const wyWin = wy + Math.round(winStartY + r * winStepY);
        if (wyWin + winH > wy + heightY - 4) continue;
        for (let c = 0; c < cols; c++) {
          const wxWin = wx + 22 + c * ((lenX - 44) / Math.max(1, cols));
          if (o.doorCenterX && Math.abs(wxWin + 12 - o.doorCenterX) < 52 && r === 0) continue;

          // St. Gallen World-Famous Carved Protruding Wooden Bay Window ("Erker") on Center Upper Story!
          if (o.hasErker && r === 0 && c === Math.floor(cols / 2)) {
            drawIsoTexturedBox(ctx, wxWin - 10, wz + lenZ, wyWin - 4, 44, 15, 42, {
              topMat: "copper_roof",
              wallUMat: "chalet_timber",
              wallVMat: "chalet_timber",
              shadow: false,
              strokeU: "#3b1d0c",
              strokeV: "#291206"
            }, camX, camZ);
            // Glowing leaded Erker glass panes
            const e0 = projectIso(wxWin - 2, wz + lenZ + 15.5, wyWin + 28, camX, camZ);
            const e1 = projectIso(wxWin + 26, wz + lenZ + 15.5, wyWin + 28, camX, camZ);
            const e2 = projectIso(wxWin + 26, wz + lenZ + 15.5, wyWin + 6, camX, camZ);
            const e3 = projectIso(wxWin - 2, wz + lenZ + 15.5, wyWin + 6, camX, camZ);
            ctx.save();
            ctx.fillStyle = o.isNight ? "#fef08a" : "#7dd3fc";
            ctx.beginPath();
            ctx.moveTo(e0.sx, e0.sy);
            ctx.lineTo(e1.sx, e1.sy);
            ctx.lineTo(e2.sx, e2.sy);
            ctx.lineTo(e3.sx, e3.sy);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = "#451a03";
            ctx.lineWidth = 1.6;
            ctx.stroke();
            ctx.restore();
            continue;
          }

          const w0 = projectIso(wxWin, wz + lenZ + 0.6, wyWin + winH, camX, camZ);
          const w1 = projectIso(wxWin + 22, wz + lenZ + 0.6, wyWin + winH, camX, camZ);
          const w2 = projectIso(wxWin + 22, wz + lenZ + 0.6, wyWin, camX, camZ);
          const w3 = projectIso(wxWin, wz + lenZ + 0.6, wyWin, camX, camZ);
          ctx.save();
          // Optional Painted Wooden Swiss Shutters Flanking Every Window (Green in Ticino/Bern, Red in Alps, Slate in Zürich!)
          if (o.shutterColor && rows <= 2) {
            for (const sOff of [-8, 22]) {
              const s0 = projectIso(wxWin + sOff, wz + lenZ + 0.5, wyWin + winH, camX, camZ);
              const s1 = projectIso(wxWin + sOff + 8, wz + lenZ + 0.5, wyWin + winH, camX, camZ);
              const s2 = projectIso(wxWin + sOff + 8, wz + lenZ + 0.5, wyWin, camX, camZ);
              const s3 = projectIso(wxWin + sOff, wz + lenZ + 0.5, wyWin, camX, camZ);
              ctx.fillStyle = o.shutterColor;
              ctx.beginPath();
              ctx.moveTo(s0.sx, s0.sy);
              ctx.lineTo(s1.sx, s1.sy);
              ctx.lineTo(s2.sx, s2.sy);
              ctx.lineTo(s3.sx, s3.sy);
              ctx.closePath();
              ctx.fill();
            }
          }
          ctx.beginPath();
          ctx.moveTo(w0.sx, w0.sy);
          ctx.lineTo(w1.sx, w1.sy);
          ctx.lineTo(w2.sx, w2.sy);
          ctx.lineTo(w3.sx, w3.sy);
          ctx.closePath();
          ctx.fillStyle = o.isNight ? "rgba(253, 224, 71, 0.84)" : "rgba(32, 58, 86, 0.90)";
          ctx.fill();
          // Recessed 3D Window Depth Shadow (top & left reveal) + Crisp White Crossbar Mullions + Projecting Stone Sill!
          ctx.strokeStyle = "rgba(9, 13, 22, 0.62)";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(w3.sx, w3.sy);
          ctx.lineTo(w0.sx, w0.sy);
          ctx.lineTo(w1.sx, w1.sy);
          ctx.stroke();
          // Crisp diagonal glass sky glint
          if (!o.isNight) {
            ctx.strokeStyle = "rgba(186, 230, 253, 0.42)";
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo((w0.sx + w3.sx) * 0.5, (w0.sy + w3.sy) * 0.5);
            ctx.lineTo((w0.sx + w1.sx) * 0.5, (w0.sy + w1.sy) * 0.5);
            ctx.stroke();
          }
          // Window frame & mullions
          ctx.strokeStyle = "#f8fafc";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(w0.sx, w0.sy); ctx.lineTo(w1.sx, w1.sy); ctx.lineTo(w2.sx, w2.sy); ctx.lineTo(w3.sx, w3.sy);
          ctx.closePath();
          ctx.moveTo((w0.sx + w1.sx) * 0.5, (w0.sy + w1.sy) * 0.5);
          ctx.lineTo((w3.sx + w2.sx) * 0.5, (w3.sy + w2.sy) * 0.5);
          ctx.moveTo((w0.sx + w3.sx) * 0.5, (w0.sy + w3.sy) * 0.5);
          ctx.lineTo((w1.sx + w2.sx) * 0.5, (w1.sy + w2.sy) * 0.5);
          ctx.stroke();
          // Protruding 3D Limestone Window Sill (Fensterbank)
          const sl0 = projectIso(wxWin - 2, wz + lenZ + 2.4, wyWin - 1, camX, camZ);
          const sl1 = projectIso(wxWin + 24, wz + lenZ + 2.4, wyWin - 1, camX, camZ);
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(sl0.sx, sl0.sy);
          ctx.lineTo(sl1.sx, sl1.sy);
          ctx.stroke();

          // Red Swiss Geranium Flower Box Under Window Sill!
          if (o.flowerBoxes && r === 0) {
            const fl = projectIso(wxWin + 11, wz + lenZ + 2, wyWin - 2, camX, camZ);
            ctx.fillStyle = "#15803d";
            ctx.beginPath();
            ctx.ellipse(fl.sx, fl.sy, 11, 4, -0.42, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#ef4444";
            for (const [fx, fy] of [[-5, -2], [0, -4], [5, -1]]) {
              ctx.beginPath();
              ctx.arc(fl.sx + fx, fl.sy + fy, 2.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
        }
      }

      // Shaded Left-West Side Wall (V) Windows! Eliminates flat blank side walls and dramatically boosts 3D 立体感!
      if (lenZ >= 72) {
        const vCols = Math.max(2, Math.floor(lenZ / 62));
        for (let r = 0; r < rows; r++) {
          const wyWin = wy + Math.round(winStartY + r * winStepY);
          if (wyWin + winH > wy + heightY - 4) continue;
          for (let vc = 0; vc < vCols; vc++) {
            const wzWin = wz + 20 + vc * ((lenZ - 40) / Math.max(1, vCols));
            const vw0 = projectIso(wx - 0.6, wzWin, wyWin + Math.max(18, winH - 2), camX, camZ);
            const vw1 = projectIso(wx - 0.6, wzWin + 20, wyWin + Math.max(18, winH - 2), camX, camZ);
            const vw2 = projectIso(wx - 0.6, wzWin + 20, wyWin, camX, camZ);
            const vw3 = projectIso(wx - 0.6, wzWin, wyWin, camX, camZ);
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(vw0.sx, vw0.sy); ctx.lineTo(vw1.sx, vw1.sy); ctx.lineTo(vw2.sx, vw2.sy); ctx.lineTo(vw3.sx, vw3.sy);
            ctx.closePath();
            ctx.fillStyle = o.isNight ? "rgba(250, 204, 21, 0.72)" : "rgba(20, 38, 62, 0.86)";
            ctx.fill();
            ctx.strokeStyle = "rgba(226, 232, 240, 0.72)";
            ctx.lineWidth = 1.3;
            ctx.stroke();
            // Side window crossbar & sill
            ctx.beginPath();
            ctx.moveTo((vw0.sx + vw1.sx) * 0.5, (vw0.sy + vw1.sy) * 0.5);
            ctx.lineTo((vw3.sx + vw2.sx) * 0.5, (vw3.sy + vw2.sy) * 0.5);
            ctx.stroke();
            ctx.restore();
          }
        }
      }
      }
    }

    // 6b. REAL STREET-VIEW ARCHITECTURAL FACADE SIGNATURES (Unique Per Country & City!)
    if (o.facadeStyle && lenX >= 80 && heightY >= 78) {
      drawRegionalFacadeSignature(ctx, wx, wz, wy, lenX, lenZ, heightY, o, camX, camZ);
    }

    // 7. Authentic 3D Roof Styles (Swiss Pitched Gable, Zürich Mansard + Dormers, Basel Stepped Gable, Alpine Snow Chalet, or Fortress Battlement!)
    if (o.roofStyle === "gable" || o.roofStyle === "mansard" || o.roofStyle === "chalet") {
      const roofH = o.roofH || (o.roofStyle === "chalet" ? 44 : o.roofStyle === "mansard" ? 42 : 52);
      const roofMat = o.roofMat || "terracotta_roof";
      const ov = o.roofStyle === "chalet" ? 18 : 9;
      const midZ = wz + lenZ * 0.5;
      const pat = getPattern(ctx, roofMat);

      const f0 = projectIso(wx - ov, midZ, wy + heightY + roofH, camX, camZ);
      const f1 = projectIso(wx + lenX + ov, midZ, wy + heightY + roofH, camX, camZ);
      const f2 = projectIso(wx + lenX + ov, wz + lenZ + ov, wy + heightY - 4, camX, camZ);
      const f3 = projectIso(wx - ov, wz + lenZ + ov, wy + heightY - 4, camX, camZ);
      const b2 = projectIso(wx + lenX + ov, wz - ov, wy + heightY - 4, camX, camZ);
      const b3 = projectIso(wx - ov, wz - ov, wy + heightY - 4, camX, camZ);

      ctx.save();
      // Back slope (NW sunlit)
      ctx.beginPath();
      ctx.moveTo(b3.sx, b3.sy);
      ctx.lineTo(b2.sx, b2.sy);
      ctx.lineTo(f1.sx, f1.sy);
      ctx.lineTo(f0.sx, f0.sy);
      ctx.closePath();
      ctx.fillStyle = pat || FALLBACK_COLORS[roofMat] || "#8f3720";
      ctx.fill();
      ctx.fillStyle = "rgba(255, 250, 238, 0.14)";
      ctx.fill();
      ctx.strokeStyle = "rgba(26, 20, 18, 0.65)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Front street-facing sloped roof plane (SE)
      ctx.beginPath();
      ctx.moveTo(f0.sx, f0.sy);
      ctx.lineTo(f1.sx, f1.sy);
      ctx.lineTo(f2.sx, f2.sy);
      ctx.lineTo(f3.sx, f3.sy);
      ctx.closePath();
      ctx.fillStyle = pat || FALLBACK_COLORS[roofMat] || "#8f3720";
      ctx.fill();
      ctx.fillStyle = "rgba(18, 16, 16, 0.12)";
      ctx.fill();
      ctx.strokeStyle = "rgba(24, 18, 16, 0.72)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Visible Left-West Gable End Triangle (at wx, facing viewer!)
      const gBack = projectIso(wx, wz, wy + heightY, camX, camZ);
      const gFront = projectIso(wx, wz + lenZ, wy + heightY, camX, camZ);
      const gTop = projectIso(wx, midZ, wy + heightY + roofH, camX, camZ);
      ctx.beginPath();
      ctx.moveTo(gBack.sx, gBack.sy);
      ctx.lineTo(gFront.sx, gFront.sy);
      ctx.lineTo(gTop.sx, gTop.sy);
      ctx.closePath();
      ctx.fillStyle = FALLBACK_COLORS[wallVMat] || "#c4bca8";
      ctx.fill();
      ctx.fillStyle = "rgba(18, 22, 30, 0.24)";
      ctx.fill();
      ctx.strokeStyle = "rgba(32, 28, 24, 0.70)";
      ctx.stroke();

      // Deep Overhang Eaves Drop-Shadow directly beneath roof edge onto the street facade!
      const ev0 = projectIso(wx, wz + lenZ + 0.8, wy + heightY, camX, camZ);
      const ev1 = projectIso(wx + lenX, wz + lenZ + 0.8, wy + heightY, camX, camZ);
      const ev2 = projectIso(wx + lenX, wz + lenZ + 0.8, wy + heightY - 12, camX, camZ);
      const ev3 = projectIso(wx, wz + lenZ + 0.8, wy + heightY - 12, camX, camZ);
      ctx.fillStyle = "rgba(9, 13, 22, 0.34)";
      ctx.beginPath();
      ctx.moveTo(ev0.sx, ev0.sy); ctx.lineTo(ev1.sx, ev1.sy); ctx.lineTo(ev2.sx, ev2.sy); ctx.lineTo(ev3.sx, ev3.sy);
      ctx.closePath();
      ctx.fill();

      // Sunlit Ceramic / Copper Ridge Beam
      ctx.strokeStyle = roofMat === "slate_roof" ? "#cbd5e1" : "#f5d7a8";
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(f0.sx, f0.sy);
      ctx.lineTo(f1.sx, f1.sy);
      ctx.stroke();

      ctx.restore();

      // True 3D Extruded Swiss Brick Chimney rising off Pitched & Chalet Roofs!
      if (lenX >= 95 && heightY >= 100) {
        const chX = wx + lenX * 0.78;
        const chZ = midZ - 14;
        drawIsoTexturedBox(ctx, chX, chZ, wy + heightY + roofH * 0.45, 18, 16, 30, {
          topMat: "#475569",
          wallUMat: "red_brick",
          wallVMat: "red_brick",
          shadow: false,
          relief: false
        }, camX, camZ);
      }

      // True 3D Extruded Swiss Mansard / Gable Dormer Mini-Houses (Dachgauben) protruding from the sloped roof!
      if ((o.roofStyle === "mansard" || o.roofStyle === "gable") && lenX >= 115) {
        const fracs = lenX >= 220 ? [0.24, 0.56, 0.82] : [0.32, 0.70];
        for (const dFrac of fracs) {
          const dx = wx + lenX * dFrac - 12;
          const dz = wz + lenZ * 0.66;
          drawIsoTexturedBox(ctx, dx, dz, wy + heightY + 6, 24, 20, 22, {
            topMat: roofMat,
            wallUMat: wallUMat,
            wallVMat: wallVMat,
            shadow: false,
            relief: false
          }, camX, camZ);
          // Mini 3D dormer pitched peak & glowing attic window
          const dW0 = projectIso(dx + 5, dz + 20.6, wy + heightY + 23, camX, camZ);
          const dW1 = projectIso(dx + 19, dz + 20.6, wy + heightY + 23, camX, camZ);
          const dW2 = projectIso(dx + 19, dz + 20.6, wy + heightY + 10, camX, camZ);
          const dW3 = projectIso(dx + 5, dz + 20.6, wy + heightY + 10, camX, camZ);
          const dPk = projectIso(dx + 12, dz + 10, wy + heightY + 36, camX, camZ);
          const dFL = projectIso(dx - 2, dz + 22, wy + heightY + 27, camX, camZ);
          const dFR = projectIso(dx + 26, dz + 22, wy + heightY + 27, camX, camZ);
          ctx.save();
          ctx.fillStyle = o.isNight ? "#fef08a" : "#38bdf8";
          ctx.strokeStyle = "#f8fafc";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(dW0.sx, dW0.sy); ctx.lineTo(dW1.sx, dW1.sy); ctx.lineTo(dW2.sx, dW2.sy); ctx.lineTo(dW3.sx, dW3.sy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = FALLBACK_COLORS[roofMat] || "#475569";
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(dFL.sx, dFL.sy); ctx.lineTo(dPk.sx, dPk.sy); ctx.lineTo(dFR.sx, dFR.sy);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
    } else if (!o.roofStyle && wallUMat === "modern_glass" && lenX >= 90 && heightY >= 120) {
      // Modern Swiss Glass Tower Rooftop Parapet, Mechanical Penthouse & Aviation Beacon (Zürich West / Google / Roche / Airports!)
      drawIsoTexturedBox(ctx, wx + lenX * 0.22, wz + lenZ * 0.24, wy + heightY, lenX * 0.56, lenZ * 0.52, 24, {
        topMat: "slate_roof",
        wallUMat: "armored_steel",
        wallVMat: "armored_steel",
        shadow: false,
        relief: false
      }, camX, camZ);
      const antB = projectIso(wx + lenX * 0.5, wz + lenZ * 0.5, wy + heightY + 24, camX, camZ);
      const antT = projectIso(wx + lenX * 0.5, wz + lenZ * 0.5, wy + heightY + 62, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(antB.sx, antB.sy);
      ctx.lineTo(antT.sx, antT.sy);
      ctx.stroke();
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(antT.sx, antT.sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (o.roofStyle === "battlement") {
      // Only used for Fortress / Tank Battle / Bunkers / Bellinzona Castle!
      for (let mx = wx + 4; mx < wx + lenX - 18; mx += 40) {
        drawIsoTexturedBox(ctx, mx, wz + lenZ - 14, wy + heightY, 22, 14, 16, {
          topMat,
          wallMat: wallUMat,
          shadow: false
        }, camX, camZ);
      }
      for (let mz = wz + 4; mz < wz + lenZ - 26; mz += 28) {
        drawIsoTexturedBox(ctx, wx, mz, wy + heightY, 14, 16, 16, {
          topMat,
          wallMat: wallVMat,
          shadow: false
        }, camX, camZ);
      }
    }
  }

  // --- RESOLVE REAL-LIFE SWISS CITY, CANTON, SHANGHAI DISTRICT & GLOBAL 3D LANDMARK MONUMENT + PLACEMENT! ---
  function getZoneLandmarkSpec(zone, dist) {
    if (!zone) return null;
    if (dist && dist.subDistrict && dist.subDistrict.landmarkStyle) {
      return {
        style: dist.subDistrict.landmarkStyle,
        placement: dist.subDistrict.landmarkPlacement || "nw_front",
        label: dist.subDistrict.landmarkLabel || dist.subDistrict.shortLabel || zone.shortName
      };
    }
    const id = zone.id;
    const city = String(zone.city || "").toUpperCase();
    const canton = String(
      zone.canton || (window.ZCR && window.ZCR.getZoneCantonCode ? window.ZCR.getZoneCantonCode(zone) : "") || ""
    ).toUpperCase();
    const theme = zone.theme || "";

    // 1. Iconic Waterfront Landmarks (Rendered directly ON/OVER sparkling lakes, rivers & SF Bay, 100% unobstructed!)
    if (id === 132) return { style: "golden_gate", placement: "water", label: "🌉 GOLDEN GATE BRIDGE" };
    if (id === 22) return { style: "sfo_runway", placement: "water", label: "✈️ SFO RUNWAY 28L/28R" };
    if (id === 13 || id === 107) return { style: "jet_deau", placement: "water", label: "⛲ JET D'EAU (140m)" };
    if (id === 6 || id === 91) return { style: "kapellbruecke", placement: "water", label: "🌉 KAPELLBRÜCKE & WASSERTURM" };
    if (id === 79) return { style: "chillon", placement: "water", label: "🏰 CHÂTEAU DE CHILLON" };
    if (id === 82) return { style: "rheinfall", placement: "water", label: "🌊 RHEINFALL SCHAFFHAUSEN" };

    // 1b. Iconic SF Bay Area & Silicon Valley 3D Landmarks!
    if (id === 134) return { style: "salesforce_tower", placement: "nw_front", label: "🏢 SALESFORCE TOWER • SOMA" };
    if (id === 133) return { style: "sf_ai_tower", placement: "nw_front", label: "🧠 FRONTIER AI LABS • SF" };
    if (id === 135) return { style: "a16z_campus", placement: "nw_front", label: "💎 a16z • SAND HILL RD" };
    if (id === 136) return { style: "hoover_tower", placement: "nw_front", label: "🎓 STANFORD HOOVER TOWER" };
    if (id === 137) return { style: "googleplex", placement: "nw_front", label: "💻 GOOGLEPLEX • MTN VIEW" };
    if (id === 23)  return { style: "apple_park", placement: "nw_front", label: "⭕ APPLE PARK • CUPERTINO" };
    if (id === 138) return { style: "nvidia_hq", placement: "nw_front", label: "⚡ NVIDIA GPU FORGE • SC" };
    if (id === 139) return { style: "sanjose_dome", placement: "nw_front", label: "🏛️ SAN JOSE TECH DOME" };

    // 1c. Iconic Real-Life 3D Landmarks for ALL 31 Global World Cities!
    if (id === 24)  return { style: "shanghai_lujiazui", placement: "nw_front", label: "🏙️ SHANGHAI TOWER 632m • 陆家嘴三件套" };
    if (id === 124) return { style: "beijing_tiananmen", placement: "nw_front", label: "🏯 TIANANMEN • BEIJING" };
    if (id === 125) return { style: "hongkong_boc", placement: "nw_front", label: "🏙️ BANK OF CHINA • HK" };
    if (id === 26)  return { style: "tokyo_tower", placement: "nw_front", label: "🗼 TOKYO TOWER • SHIBUYA" };
    if (id === 39)  return { style: "seoul_tower", placement: "nw_front", label: "🗼 N SEOUL TOWER • SEOUL" };
    if (id === 25)  return { style: "singapore_mbs", placement: "nw_front", label: "🛳️ MARINA BAY SANDS • SG" };
    if (id === 27)  return { style: "sydney_opera", placement: "water", label: "🎭 SYDNEY OPERA HOUSE" };
    if (id === 126) return { style: "auckland_sky", placement: "nw_front", label: "🗼 SKY TOWER • AUCKLAND" };
    if (id === 130) return { style: "dubai_burj", placement: "nw_front", label: "🏙️ BURJ KHALIFA • DUBAI" };
    if (id === 131) return { style: "nyc_empire", placement: "nw_front", label: "🗽 EMPIRE STATE • NYC" };
    if (id === 37)  return { style: "toronto_cn", placement: "nw_front", label: "🗼 CN TOWER • TORONTO" };
    if (id === 38)  return { style: "vancouver_sails", placement: "water", label: "⛵ CANADA PLACE • VANCOUVER" };
    if (id === 21)  return { style: "paris_eiffel", placement: "nw_front", label: "🗼 TOUR EIFFEL • PARIS" };
    if (id === 36)  return { style: "london_bigben", placement: "nw_front", label: "🕰️ BIG BEN • LONDON" };
    if (id === 35)  return { style: "munich_frauenkirche", placement: "nw_front", label: "⛪ FRAUENKIRCHE • MUNICH" };
    if (id === 113) return { style: "berlin_brandenburg", placement: "nw_front", label: "🏛️ BRANDENBURGER TOR • BERLIN" };
    if (id === 123) return { style: "vienna_stephansdom", placement: "nw_front", label: "⛪ STEPHANSDOM • VIENNA" };
    if (id === 111) return { style: "rome_colosseum", placement: "nw_front", label: "🏛️ COLOSSEO • ROME" };
    if (id === 112) return { style: "milan_duomo", placement: "nw_front", label: "⛪ DUOMO DI MILANO" };
    if (id === 114) return { style: "madrid_alcala", placement: "nw_front", label: "🏛️ PUERTA DE ALCALÁ • MADRID" };
    if (id === 115) return { style: "barcelona_sagrada", placement: "nw_front", label: "⛪ SAGRADA FAMÍLIA • BCN" };
    if (id === 116) return { style: "lisbon_belem", placement: "water", label: "🏰 TORRE DE BELÉM • LISBON" };
    if (id === 127) return { style: "amsterdam_gables", placement: "nw_front", label: "🏘️ HERENGRACHT • AMSTERDAM" };
    if (id === 129) return { style: "brussels_atomium", placement: "nw_front", label: "⚛️ ATOMIUM • BRUSSELS" };
    if (id === 128) return { style: "luxembourg_adolphe", placement: "nw_front", label: "🌉 PONT ADOLPHE • LUX" };
    if (id === 121) return { style: "dublin_spire", placement: "nw_front", label: "📍 THE SPIRE • DUBLIN" };
    if (id === 117) return { style: "oslo_opera", placement: "water", label: "🏛️ OSLO OPERA HOUSE" };
    if (id === 118) return { style: "stockholm_cityhall", placement: "nw_front", label: "👑 STADSHUSET • STOCKHOLM" };
    if (id === 119) return { style: "copenhagen_nyhavn", placement: "nw_front", label: "🏘️ NYHAVN • COPENHAGEN" };
    if (id === 120) return { style: "reykjavik_church", placement: "nw_front", label: "⛪ HALLGRÍMSKIRKJA • REYKJAVÍK" };
    if (id === 122) return { style: "helsinki_cathedral", placement: "nw_front", label: "⛪ HELSINKI CATHEDRAL" };

    // 2. Signature Urban / Skyline / Heritage Swiss Landmarks (Rendered cleanly on unobstructed NW corner plot!)
    if (id === 1) return { style: "fraumuenster", placement: "nw_front", label: "⛪ FRAUMÜNSTER ZÜRICH" };
    if (id === 41) return { style: "opernhaus", placement: "nw_front", label: "🎭 OPERNHAUS ZÜRICH" };
    if (id === 42) return { style: "landesmuseum", placement: "nw_front", label: "🏰 LANDESMUSEUM ZÜRICH" };
    if (id === 18) return { style: "prime_tower", placement: "nw_front", label: "🏢 PRIME TOWER ZÜRICH" };
    if (id === 11) return { style: "roche_tower", placement: "nw_front", label: "🏢 ROCHE TOWER BASEL" };
    if (id === 14) return { style: "cern_globe", placement: "nw_front", label: "🌐 CERN LHC GLOBE" };
    if (id === 5 || id === 43 || id === 44) return { style: "eth_dome", placement: "nw_front", label: "🏛️ ETH / UZH ZÜRICH" };
    if (id === 29) return { style: "zoo_masoala", placement: "nw_front", label: "🌴 ZOO MASOALA HALLE" };
    if (id === 81) return { style: "bellinzona", placement: "nw_front", label: "🏰 CASTELGRANDE BELLINZONA" };
    if (id === 77) return { style: "thun", placement: "nw_front", label: "🏰 SCHLOSS THUN" };
    if (id === 59 || id === 100) return { style: "munot", placement: "nw_front", label: "🏰 MUNOT FORTRESS" };
    if (id === 74) return { style: "einsiedeln", placement: "nw_front", label: "⛪ KLOSTER EINSIEDELN" };
    if (id === 48 || id === 84) return { style: "fribourg", placement: "nw_front", label: "⛪ CATHÉDRALE ST-NICOLAS" };
    if (id === 53 || id === 68 || id === 110) return { style: "sion", placement: "nw_front", label: "🏰 CHÂTEAU TOURBILLON" };
    if (id === 56 || id === 92 || id === 85) return { style: "tell_monument", placement: "nw_front", label: "🏹 WILHELM TELL DENKMAL" };
    if (id === 52 || id === 106 || id === 51 || id === 89 || id === 96) {
      return { style: "lausanne", placement: "nw_front", label: id === 106 ? "🔥 OLYMPIC MUSEUM OUCHY" : "⛪ CATHÉDRALE LAUSANNE" };
    }
    if (id === 4 || id === 12 || id === 15) return null; // International Airports already showcase their own 3D Terminal + SWISS Tailfin!
    if (id === 2) return { style: "prime_tower", placement: "nw_front", label: "🏢 GOOGLE EUROPAALLEE" };

    // Regional Swiss Canton Landmarks covering all remaining Swiss cities & Alpine towns!
    if (city.includes("ZÜRICH") || city.includes("ZURICH") || canton === "ZH") {
      return { style: "zurich", placement: "nw_front", label: id === 40 ? "🏛️ GROSSMÜNSTER ZÜRICH" : "🏛️ GROSSMÜNSTER" };
    }
    if (city.includes("ST. GALLEN") || canton === "SG" || canton === "TG") {
      return { style: "stgallen", placement: "nw_front", label: "⛪ ST. GALLEN ABBEY" };
    }
    if (city.includes("BERN") || id === 45 || id === 76) {
      return { style: "bern", placement: "nw_front", label: "🕰️ ZYTGLOGGE BERN" };
    }
    if (city.includes("BASEL") || canton === "BS" || canton === "BL") {
      return { style: "basel", placement: "nw_front", label: "⛪ BASLER MÜNSTER" };
    }
    if (canton === "ZG" || city.includes("ZUG")) {
      return { style: "zug", placement: "nw_front", label: "🕰️ ZYTTURM ZUG" };
    }
    if (canton === "TI" || city.includes("LUGANO") || city.includes("LOCARNO")) {
      return { style: "lugano", placement: "nw_front", label: id === 105 ? "🌴 PIAZZA GRANDE LOCARNO" : "⛪ SAN LORENZO LUGANO" };
    }
    if (canton === "LU" || city.includes("LUZERN")) {
      return { style: "lucerne", placement: "nw_front", label: "🏰 WASSERTURM LUZERN" };
    }
    if (canton === "GR" || canton === "GL" || id === 70) {
      return { style: "chur_cathedral", placement: "nw_front", label: id === 70 ? "🐐 HEIDIDORF MAIENFELD" : id === 80 ? "🏔️ ST. MORITZ ENGADIN" : "⛪ CHUR CATHEDRAL" };
    }
    if (canton === "SZ") {
      return { style: "einsiedeln", placement: "nw_front", label: "⛪ SCHWYZ HERITAGE" };
    }
    if (canton === "AG" || canton === "SO" || canton === "JU") {
      return { style: "aarau_solothurn", placement: "nw_front", label: id === 47 ? "⛪ ST. URSUS SOLOTHURN" : "🕰️ ALTE STADTTURM" };
    }
    if (canton === "BE" || canton === "OW" || canton === "NW" || canton === "AI" || canton === "AR" || canton === "VS" || theme === "alps") {
      return { style: "interlaken_harder", placement: "nw_front", label: id === 78 ? "🏔️ MATTERHORN VILLAGE" : id === 34 ? "🏔️ HARDER KULM INTERLAKEN" : "🏔️ ALPINE BELLEVUE" };
    }
    return null;
  }

  // --- REAL-LIFE ARCHITECTURAL 3D SWISS CITY LANDMARK MONUMENTS (FAITHFUL SILHOUETTES, TRACERY, DOMES & DETAILS!) ---
  function drawCityLandmarkTower(ctx, style, wx, wz, camX, camZ, time, customLabel) {
    const cPt = projectIso(wx + 60, wz - 30, 120, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -420 - zp.x || cPt.sx > VIEW_W + 420 + zp.x || cPt.sy < -360 - zp.y || cPt.sy > VIEW_H + 360 + zp.y) return;

    // Shared Helper: Crisp Gold-Rimmed Swiss Heritage Plaque
    const drawLandmarkPlaque = (px, pz, py, text) => {
      const lbl = customLabel || text;
      if (!lbl || !window.ZCR || !window.ZCR.drawRoundedBox || !window.ZCR.drawCrispText) return;
      const camZoom = getCameraZoom();
      const pt = projectIso(px, pz, py, camX, camZ);
      const sz = camZoom < 0.68 ? 13.5 : 10.6;
      const bw = Math.max(118, lbl.length * (sz * 0.66) + 22);
      const bh = camZoom < 0.68 ? 26 : 21;
      window.ZCR.drawRoundedBox(ctx, pt.sx - bw * 0.5, pt.sy - bh * 0.5, bw, bh, 6, "rgba(15, 23, 42, 0.90)", "#facc15", 1.8);
      window.ZCR.drawCrispText(ctx, lbl, pt.sx, pt.sy + (camZoom < 0.68 ? 5 : 3.5), {
        size: sz,
        align: "center",
        family: window.ZCR.FONT_MONO,
        color: "#fef08a",
        outline: null
      });
    };

    // Shared Helper: Draw a true Romanesque / Gothic arched window or portal opening projected on front wall (+wz face)
    const drawArchOpeningU = (ax, az, ay, aw, ah, fillCol, strokeCol = "#f8fafc", pointed = false) => {
      const bl = projectIso(ax, az, ay, camX, camZ);
      const br = projectIso(ax + aw, az, ay, camX, camZ);
      const ml = projectIso(ax, az, ay + ah * 0.62, camX, camZ);
      const mr = projectIso(ax + aw, az, ay + ah * 0.62, camX, camZ);
      const top = projectIso(ax + aw * 0.5, az, ay + ah, camX, camZ);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(bl.sx, bl.sy);
      ctx.lineTo(ml.sx, ml.sy);
      if (pointed) {
        ctx.lineTo(top.sx, top.sy);
        ctx.lineTo(mr.sx, mr.sy);
      } else {
        ctx.quadraticCurveTo(top.sx, top.sy - ah * 0.16, mr.sx, mr.sy);
      }
      ctx.lineTo(br.sx, br.sy);
      ctx.closePath();
      ctx.fillStyle = fillCol;
      ctx.fill();
      if (strokeCol) {
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.restore();
    };

    // Shared Helper: Draw a circular Gothic Rose Window with stained-glass radial spokes
    const drawRoseWindow = (rx, rz, ry, radius, rimCol = "#e2e8f0", glassCol = "#38bdf8") => {
      const pt = projectIso(rx, rz, ry, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = rimCol;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = glassCol;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, radius * 0.78, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.2;
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(pt.sx, pt.sy);
        ctx.lineTo(pt.sx + Math.cos(a) * radius * 0.85, pt.sy + Math.sin(a) * radius * 0.85);
        ctx.stroke();
      }
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, radius * 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    if (style === "golden_gate") {
      // === ICONIC 3D INTERNATIONAL ORANGE GOLDEN GATE BRIDGE OVER SAN FRANCISCO BAY! ===
      const deckY = 44;
      const t1x = wx - 86;
      const t2x = wx + 86;
      const bridgeZ = wz + 12;
      drawIsoTexturedBox(ctx, wx - 165, bridgeZ - 14, deckY, 330, 28, 8, {
        topMat: "#475569", wallUMat: "#c2410c", wallVMat: "#9a3412", shadow: false, relief: false
      }, camX, camZ);
      for (const tx of [t1x, t2x]) {
        drawIsoTexturedBox(ctx, tx - 16, bridgeZ - 18, -8, 32, 36, 16, {
          topMat: "#cbd5e1", wallUMat: "#94a3b8", wallVMat: "#64748b", shadow: false, relief: false
        }, camX, camZ);
        drawIsoTexturedBox(ctx, tx - 10, bridgeZ - 16, 8, 12, 10, 178, {
          topMat: "#ea580c", wallUMat: "#ea580c", wallVMat: "#9a3412", shadow: false, relief: false
        }, camX, camZ);
        drawIsoTexturedBox(ctx, tx - 10, bridgeZ + 6, 8, 12, 10, 178, {
          topMat: "#ea580c", wallUMat: "#ea580c", wallVMat: "#9a3412", shadow: false, relief: false
        }, camX, camZ);
        for (const sy of [82, 114, 146, 174]) {
          drawIsoTexturedBox(ctx, tx - 9, bridgeZ - 14, sy, 10, 28, 9, {
            topMat: "#f97316", wallUMat: "#c2410c", wallVMat: "#9a3412", shadow: false, relief: false
          }, camX, camZ);
        }
        const bTop = projectIso(tx - 4, bridgeZ, 192, camX, camZ);
        ctx.save();
        ctx.fillStyle = Math.floor((time || 0) / 420) % 2 === 0 ? "#ef4444" : "#7f1d1d";
        ctx.beginPath(); ctx.arc(bTop.sx, bTop.sy, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      ctx.save();
      for (const czOff of [-12, 12]) {
        const pL = projectIso(wx - 165, bridgeZ + czOff, deckY + 6, camX, camZ);
        const pT1 = projectIso(t1x - 4, bridgeZ + czOff, 184, camX, camZ);
        const pMid = projectIso(wx, bridgeZ + czOff, deckY + 12, camX, camZ);
        const pT2 = projectIso(t2x - 4, bridgeZ + czOff, 184, camX, camZ);
        const pR = projectIso(wx + 165, bridgeZ + czOff, deckY + 6, camX, camZ);
        ctx.strokeStyle = "#ea580c";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(pL.sx, pL.sy);
        ctx.quadraticCurveTo((pL.sx + pT1.sx) * 0.5, (pL.sy + pT1.sy) * 0.5 + 16, pT1.sx, pT1.sy);
        ctx.quadraticCurveTo(pMid.sx, pMid.sy + 20, pT2.sx, pT2.sy);
        ctx.quadraticCurveTo((pT2.sx + pR.sx) * 0.5, (pT2.sy + pR.sy) * 0.5 + 16, pR.sx, pR.sy);
        ctx.stroke();
        ctx.strokeStyle = "rgba(251, 146, 60, 0.72)";
        ctx.lineWidth = 1.1;
        for (let k = -3; k <= 3; k++) {
          const sx = wx + k * 22;
          const frac = k / 4;
          const cy = deckY + 26 + frac * frac * 116;
          const cTop = projectIso(sx, bridgeZ + czOff, cy, camX, camZ);
          const cBot = projectIso(sx, bridgeZ + czOff, deckY + 6, camX, camZ);
          ctx.beginPath(); ctx.moveTo(cTop.sx, cTop.sy); ctx.lineTo(cBot.sx, cBot.sy); ctx.stroke();
        }
      }
      ctx.restore();
      drawLandmarkPlaque(wx, bridgeZ, 212, "🌉 GOLDEN GATE BRIDGE");
      return;
    }

    if (style === "sfo_runway") {
      // === ICONIC SFO BAYSHORE RUNWAY 28L / 28R EXTENDING INTO SAN FRANCISCO BAY + LANDING UNITED JET! ===
      drawIsoTexturedBox(ctx, wx - 120, wz - 24, -6, 260, 68, 10, {
        topMat: "#334155", wallUMat: "#64748b", wallVMat: "#475569", shadow: false, relief: false
      }, camX, camZ);
      ctx.save();
      const strobeIdx = Math.floor((time || 0) / 140) % 5;
      for (let i = 0; i < 5; i++) {
        const lPt = projectIso(wx - 102 + i * 52, wz + 10, 5, camX, camZ);
        ctx.fillStyle = i === strobeIdx ? "#fef08a" : "#38bdf8";
        ctx.beginPath(); ctx.arc(lPt.sx, lPt.sy, i === strobeIdx ? 4.4 : 2.6, 0, Math.PI * 2); ctx.fill();
      }
      if (window.ZCR && window.ZCR.drawCrispText) {
        const rwPt = projectIso(wx + 8, wz + 10, 6, camX, camZ);
        window.ZCR.drawCrispText(ctx, "28R  SFO  28L", rwPt.sx, rwPt.sy + 3, {
          size: 9.5, align: "center", family: window.ZCR.FONT_MONO, color: "#f8fafc", outline: "#0f172a", outlineWidth: 2
        });
      }
      const prog = ((time || 0) * 0.00022) % 1;
      const jx = wx + 130 - prog * 230;
      const jy = 16 + (1 - prog) * 72;
      const jPt = projectIso(jx, wz + 8, jy, camX, camZ);
      ctx.fillStyle = "#f8fafc";
      ctx.strokeStyle = "#1e3a8a";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(jPt.sx, jPt.sy, 22, 5.5, -0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(jPt.sx - 2, jPt.sy); ctx.lineTo(jPt.sx + 10, jPt.sy + 14); ctx.lineTo(jPt.sx + 16, jPt.sy + 12); ctx.lineTo(jPt.sx + 6, jPt.sy);
      ctx.closePath();
      ctx.fillStyle = "#cbd5e1";
      ctx.fill();
      ctx.fillStyle = "#1d4ed8";
      ctx.beginPath();
      ctx.moveTo(jPt.sx + 16, jPt.sy - 2); ctx.lineTo(jPt.sx + 25, jPt.sy - 15); ctx.lineTo(jPt.sx + 29, jPt.sy - 13); ctx.lineTo(jPt.sx + 23, jPt.sy - 1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 10, wz + 10, 108, "✈️ SFO RUNWAY 28L/28R");
      return;
    }

    if (style === "salesforce_tower") {
      // === SAN FRANCISCO SALESFORCE TOWER (SMOOTH TAPERED CURVED GLASS OBELISK + LED CROWN) + TRANSAMERICA PYRAMID! ===
      // 1. Transamerica Pyramid (Left, with iconic twin protruding elevator wings!)
      const pyCx = wx + 22, pyCz = wz - 40;
      const pyB = [
        projectIso(pyCx - 18, pyCz + 18, 0, camX, camZ),
        projectIso(pyCx + 18, pyCz + 18, 0, camX, camZ),
        projectIso(pyCx + 18, pyCz - 18, 0, camX, camZ),
        projectIso(pyCx - 18, pyCz - 18, 0, camX, camZ)
      ];
      const pyTop = projectIso(pyCx, pyCz, 224, camX, camZ);
      ctx.save();
      // Left-West Shaded Face + Front-Sunlit Concrete-Quartz Pyramid Face
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(pyB[3].sx, pyB[3].sy); ctx.lineTo(pyB[0].sx, pyB[0].sy); ctx.lineTo(pyTop.sx, pyTop.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f1f5f9";
      ctx.beginPath(); ctx.moveTo(pyB[0].sx, pyB[0].sy); ctx.lineTo(pyB[1].sx, pyB[1].sy); ctx.lineTo(pyTop.sx, pyTop.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Signature twin side elevator fin wings
      const wL0 = projectIso(pyCx - 16, pyCz + 6, 44, camX, camZ), wL1 = projectIso(pyCx - 10, pyCz + 6, 152, camX, camZ);
      const wR0 = projectIso(pyCx + 16, pyCz + 6, 44, camX, camZ), wR1 = projectIso(pyCx + 10, pyCz + 6, 152, camX, camZ);
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(wL0.sx, wL0.sy); ctx.lineTo(wL1.sx, wL1.sy); ctx.moveTo(wR0.sx, wR0.sy); ctx.lineTo(wR1.sx, wR1.sy); ctx.stroke();
      // Subtle horizontal quartz window ribs
      ctx.strokeStyle = "rgba(71, 85, 105, 0.35)"; ctx.lineWidth = 1.0;
      for (let f = 0.14; f < 0.85; f += 0.1) {
        const lx = pyB[0].sx + (pyTop.sx - pyB[0].sx) * f, ly = pyB[0].sy + (pyTop.sy - pyB[0].sy) * f;
        const rx = pyB[1].sx + (pyTop.sx - pyB[1].sx) * f, ry = pyB[1].sy + (pyTop.sy - pyB[1].sy) * f;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.stroke();
      }
      ctx.restore();

      // 2. Salesforce Tower 326m (True Smooth Rounded-Curve Tapered Obelisk + Silver Horizontal Sunshades + Glowing LED Day-for-Night Crown!)
      const sfCx = wx + 82, sfCz = wz - 48, sfH = 292;
      const sfPt = (f, tNorm) => {
        const ang = Math.PI * (1.22 - tNorm * 1.12);
        // Smooth bullet-like parabolic taper (broad waist tapering smoothly to curved rounded crown!)
        const r = 31 * (1 - 0.08 * f - 0.36 * f * f);
        return projectIso(sfCx + Math.cos(ang) * r, sfCz + Math.sin(ang) * r, f * sfH, camX, camZ);
      };
      ctx.save();
      const sfSh = projectIso(sfCx + 8, sfCz + 8, 0, camX, camZ);
      ctx.fillStyle = "rgba(9, 13, 22, 0.30)";
      ctx.beginPath(); ctx.ellipse(sfSh.sx, sfSh.sy, 35, 17, 0, 0, Math.PI * 2); ctx.fill();
      for (let ri = 0; ri < 14; ri++) {
        const f0 = ri / 14, f1 = (ri + 1) / 14;
        const isCrown = ri >= 11;
        for (let ai = 0; ai < 8; ai++) {
          const t0 = ai / 8, t1 = (ai + 1) / 8;
          const p00 = sfPt(f0, t0), p10 = sfPt(f0, t1), p11 = sfPt(f1, t1), p01 = sfPt(f1, t0);
          const lit = Math.sin(t0 * Math.PI * 0.9 + 0.25);
          if (isCrown) {
            const pulse = 0.65 + Math.sin((time || 0) * 0.005 + ai * 0.7) * 0.3;
            ctx.fillStyle = `rgba(${Math.round(56 + lit * 140)}, ${Math.round(189 + lit * 60)}, 248, ${pulse.toFixed(2)})`;
          } else {
            ctx.fillStyle = `rgb(${Math.round(40 + lit * 148)}, ${Math.round(98 + lit * 124)}, ${Math.round(156 + lit * 88)})`;
          }
          ctx.beginPath(); ctx.moveTo(p00.sx, p00.sy); ctx.lineTo(p10.sx, p10.sy); ctx.lineTo(p11.sx, p11.sy); ctx.lineTo(p01.sx, p01.sy); ctx.closePath(); ctx.fill();
        }
        // Iconic silver horizontal curved aluminum sunshade bands!
        ctx.strokeStyle = isCrown ? "rgba(224, 242, 254, 0.82)" : "rgba(241, 245, 249, 0.42)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let ai = 0; ai <= 8; ai++) {
          const pp = sfPt(f1, ai / 8);
          if (ai === 0) ctx.moveTo(pp.sx, pp.sy); else ctx.lineTo(pp.sx, pp.sy);
        }
        ctx.stroke();
      }
      // Curved Silver Rim Top
      const topC = projectIso(sfCx, sfCz, sfH, camX, camZ);
      ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(topC.sx, topC.sy, 17, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 68, wz - 42, 314, "🏢 SALESFORCE TOWER • SOMA");
      return;
    }

    if (style === "sf_ai_tower") {
      // === CEREBRAL VALLEY FRONTIER AI LABS HQ (MISSION / DOGPATCH INDUSTRIAL BRICK + CYBER NEURAL GLASS ATRIUM!) ===
      drawIsoTexturedBox(ctx, wx + 6, wz - 84, 0, 114, 78, 96, { topMat: "#1e293b", wallMat: "red_brick", windows: true, shadow: true }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 18, wz - 74, 96, 90, 58, 84, { topMat: "#0f172a", wallMat: "modern_glass", windows: true, shadow: false }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 44, wz - 56, 180, 38, 32, 34, { topMat: "#38bdf8", wallUMat: "#0ea5e9", wallVMat: "#0369a1", shadow: false }, camX, camZ);
      const pulsePt = projectIso(wx + 63, wz - 40, 216, camX, camZ);
      ctx.save();
      ctx.fillStyle = `rgba(56, 189, 248, ${(0.45 + Math.sin((time || 0) * 0.008) * 0.35).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(pulsePt.sx, pulsePt.sy, 16, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 42, 236, "🧠 FRONTIER AI LABS • SF");
      return;
    }

    if (style === "a16z_campus") {
      // === MENLO PARK SAND HILL ROAD & a16z REDWOOD-GLASS VENTURE CAMPUS! ===
      drawIsoTexturedBox(ctx, wx + 4, wz - 86, 0, 120, 80, 62, {
        topMat: "#78350f", wallMat: "chalet_timber", windows: true, shadow: true
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx - 4, wz - 92, 62, 136, 92, 14, {
        topMat: "#92400e", wallUMat: "#f59e0b", wallVMat: "#78350f", shadow: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 22, wz - 72, 76, 84, 52, 46, {
        topMat: "#fef3c7", wallMat: "modern_glass", windows: true, shadow: false
      }, camX, camZ);
      const mPt = projectIso(wx + 64, wz - 8, 30, camX, camZ);
      if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        window.ZCR.drawRoundedBox(ctx, mPt.sx - 30, mPt.sy - 10, 60, 20, 4, "#0f172a", "#facc15", 2.0);
        window.ZCR.drawCrispText(ctx, "a16z", mPt.sx, mPt.sy + 4, { size: 12, align: "center", family: window.ZCR.FONT_MONO, color: "#fde047", outline: null });
      }
      drawLandmarkPlaque(wx + 64, wz - 44, 154, "💎 a16z • SAND HILL RD");
      return;
    }

    if (style === "hoover_tower") {
      // === ICONIC 285-FT STANFORD HOOVER TOWER (SANDSTONE SHAFT + TERRACOTTA SPANISH COLONIAL CUPOLA!) ===
      drawIsoTexturedBox(ctx, wx + 12, wz - 78, 0, 102, 72, 54, {
        topMat: "terracotta_roof", wallMat: "bern_sandstone", groundArcade: true, windows: true, shadow: true
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 38, wz - 60, 54, 48, 48, 162, {
        topMat: "#e7e5e4", wallMat: "bern_sandstone", windows: true, shadow: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 44, wz - 54, 216, 36, 36, 26, {
        topMat: "#dc2626", wallUMat: "#fef3c7", wallVMat: "#d6d3d1", shadow: false
      }, camX, camZ);
      const dPt = projectIso(wx + 62, wz - 36, 246, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#b91c1c";
      ctx.strokeStyle = "#7f1d1d";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(dPt.sx, dPt.sy, 17, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(dPt.sx, dPt.sy - 17); ctx.lineTo(dPt.sx, dPt.sy - 32); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 36, 286, "🎓 STANFORD HOOVER TOWER");
      return;
    }

    if (style === "googleplex") {
      // === MOUNTAIN VIEW GOOGLEPLEX & BAY VIEW DRAGONSCALE CANOPY ROOF! ===
      drawIsoTexturedBox(ctx, wx + 4, wz - 88, 0, 122, 82, 74, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: true, shadow: true
      }, camX, camZ);
      const gCols = ["#2563eb", "#dc2626", "#eab308", "#16a34a"];
      for (let i = 0; i < 4; i++) {
        drawIsoTexturedBox(ctx, wx + 6 + i * 29, wz - 86, 74, 29, 78, 9, {
          topMat: gCols[i], wallUMat: gCols[i], wallVMat: gCols[i], shadow: false
        }, camX, camZ);
      }
      const pL = projectIso(wx + 4, wz - 46, 86, camX, camZ);
      const pC = projectIso(wx + 65, wz - 46, 134, camX, camZ);
      const pR = projectIso(wx + 126, wz - 46, 86, camX, camZ);
      ctx.save();
      ctx.fillStyle = "rgba(241, 245, 249, 0.92)";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(pL.sx, pL.sy);
      ctx.quadraticCurveTo(pC.sx, pC.sy - 16, pR.sx, pR.sy);
      ctx.lineTo(pC.sx, pC.sy + 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 65, wz - 44, 156, "💻 GOOGLEPLEX • MTN VIEW");
      return;
    }

    if (style === "apple_park") {
      // === CUPERTINO APPLE PARK CIRCULAR GLASS SPACESHIP RING + EMERALD COURTYARD + STEVE JOBS THEATER! ===
      const cx = wx + 64;
      const cz = wz - 48;
      const shPt = projectIso(cx + 12, cz + 10, 0, camX, camZ);
      ctx.save();
      ctx.fillStyle = "rgba(9, 13, 22, 0.30)";
      ctx.beginPath(); ctx.ellipse(shPt.sx, shPt.sy, 74, 38, 0, 0, Math.PI * 2); ctx.fill();
      for (let h = 0; h <= 48; h += 6) {
        const rp = projectIso(cx, cz, h, camX, camZ);
        ctx.fillStyle = h === 48 ? "#f8fafc" : h % 12 === 0 ? "#cbd5e1" : "#38bdf8";
        ctx.strokeStyle = h === 48 ? "#64748b" : "#1e293b";
        ctx.lineWidth = h === 48 ? 2.2 : 1.1;
        ctx.beginPath();
        ctx.ellipse(rp.sx, rp.sy, 68, 34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      const topC = projectIso(cx, cz, 49, camX, camZ);
      ctx.fillStyle = "#16a34a";
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(topC.sx, topC.sy, 42, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0ea5e9";
      ctx.beginPath(); ctx.ellipse(topC.sx - 8, topC.sy + 2, 12, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(topC.sx + 44, topC.sy + 24, 14, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(cx, cz, 94, "⭕ APPLE PARK • CUPERTINO");
      return;
    }

    if (style === "nvidia_hq") {
      // === SANTA CLARA NVIDIA ENDEAVOR & VOYAGER TRIANGULAR FACETED GEODESIC GPU HEADQUARTERS! ===
      drawIsoTexturedBox(ctx, wx + 4, wz - 88, 0, 124, 84, 52, {
        topMat: "#f8fafc", wallMat: "modern_glass", windows: true, shadow: true
      }, camX, camZ);
      const p1 = projectIso(wx + 2, wz - 4, 52, camX, camZ);
      const p2 = projectIso(wx + 128, wz - 4, 52, camX, camZ);
      const p3 = projectIso(wx + 128, wz - 88, 52, camX, camZ);
      const p4 = projectIso(wx + 2, wz - 88, 52, camX, camZ);
      const pPeak = projectIso(wx + 65, wz - 46, 128, camX, camZ);
      ctx.save();
      const facets = [
        { pts: [p1, p2, pPeak], col: "#f1f5f9" },
        { pts: [p2, p3, pPeak], col: "#cbd5e1" },
        { pts: [p3, p4, pPeak], col: "#94a3b8" },
        { pts: [p4, p1, pPeak], col: "#e2e8f0" }
      ];
      for (const f of facets) {
        ctx.fillStyle = f.col;
        ctx.strokeStyle = "#76b900";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(f.pts[0].sx, f.pts[0].sy);
        ctx.lineTo(f.pts[1].sx, f.pts[1].sy);
        ctx.lineTo(f.pts[2].sx, f.pts[2].sy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.strokeStyle = "#84cc16";
      ctx.lineWidth = 3.6;
      ctx.beginPath(); ctx.moveTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 65, wz - 46, 152, "⚡ NVIDIA GPU FORGE • SC");
      return;
    }

    if (style === "sanjose_dome") {
      // === SAN JOSE TECH INTERACTIVE GEODESIC DOME & CITY HALL GLASS ROTUNDA! ===
      drawIsoTexturedBox(ctx, wx + 8, wz - 84, 0, 114, 78, 76, {
        topMat: "#ea580c", wallUMat: "#f97316", wallVMat: "#c2410c", windows: true, shadow: true
      }, camX, camZ);
      const dPt = projectIso(wx + 65, wz - 45, 78, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#38bdf8";
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(dPt.sx, dPt.sy, 38, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.65)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(dPt.sx, dPt.sy - 38); ctx.lineTo(dPt.sx, dPt.sy);
      ctx.moveTo(dPt.sx - 20, dPt.sy - 32); ctx.lineTo(dPt.sx - 12, dPt.sy);
      ctx.moveTo(dPt.sx + 20, dPt.sy - 32); ctx.lineTo(dPt.sx + 12, dPt.sy);
      ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 65, wz - 45, 148, "🏛️ SAN JOSE TECH DOME");
      return;
    }

    // =========================================================================
    // GLOBAL WORLD CITIES: 31 BESPOKE REAL-LIFE 3D ARCHITECTURAL LANDMARKS + 11 SHANGHAI DISTRICTS!
    // =========================================================================
    if (style === "shanghai_lujiazui" || style === "shanghai_pearl") {
      // === LUJIAZUI PUDONG SKYLINE (陆家嘴三件套 + 东方明珠): BESPOKE 3D ARCHITECTURAL SILHOUETTES WITH SIDE-BY-SIDE SPACING! ===
      // Strict 45° Iso Painter's Order (Back-to-Front): 1. Jin Mao 420m -> 2. SWFC 492m -> 3. Shanghai Tower 632m -> 4. Oriental Pearl 468m!

      // 1. JIN MAO TOWER 420m (金茂大厦 — Authentic 8-Tier Rhythmic Silver-Steel & Sapphire Art-Deco Pagoda Skyscraper!)
      {
        const jmCx = wx + 122, jmCz = wz - 62;
        const jmTiers = [
          { y: 0,   h: 58, s: 38 },
          { y: 58,  h: 44, s: 34 },
          { y: 102, h: 36, s: 30 },
          { y: 138, h: 30, s: 26 },
          { y: 168, h: 25, s: 22 },
          { y: 193, h: 21, s: 18 },
          { y: 214, h: 19, s: 14 },
          { y: 233, h: 17, s: 10 }
        ];
        for (let ti = 0; ti < jmTiers.length; ti++) {
          const t = jmTiers[ti];
          const hs = t.s * 0.5;
          drawIsoTexturedBox(ctx, jmCx - hs, jmCz - hs, t.y, t.s, t.s, t.h, {
            topMat: "#e2e8f0",
            wallUMat: ti % 2 === 0 ? "#475569" : "#334155",
            wallVMat: ti % 2 === 0 ? "#1e293b" : "#0f172a",
            strokeU: "#cbd5e1",
            strokeV: "#64748b",
            windows: false,
            shadow: ti === 0,
            relief: false
          }, camX, camZ);
          // Crisp gleaming stainless-steel pagoda cornice band + vertical silver-glass flutes on each Jin Mao tier!
          ctx.save();
          const fL = projectIso(jmCx - hs, jmCz + hs + 0.5, t.y + t.h - 2, camX, camZ);
          const fR = projectIso(jmCx + hs, jmCz + hs + 0.5, t.y + t.h - 2, camX, camZ);
          const vB = projectIso(jmCx - hs - 0.5, jmCz - hs, t.y + t.h - 2, camX, camZ);
          ctx.strokeStyle = "#f1f5f9";
          ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.moveTo(vB.sx, vB.sy); ctx.lineTo(fL.sx, fL.sy); ctx.lineTo(fR.sx, fR.sy); ctx.stroke();
          // Fine vertical stainless steel pagoda mullions
          ctx.strokeStyle = "rgba(186, 230, 253, 0.52)";
          ctx.lineWidth = 1.0;
          const flutes = Math.max(2, Math.floor(t.s / 9));
          for (let fi = 1; fi < flutes; fi++) {
            const fx = jmCx - hs + (fi * t.s) / flutes;
            const p0 = projectIso(fx, jmCz + hs + 0.5, t.y + 2, camX, camZ);
            const p1 = projectIso(fx, jmCz + hs + 0.5, t.y + t.h - 3, camX, camZ);
            ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.stroke();
          }
          ctx.restore();
        }
        // Tapered Pagoda Needle Spire + Beacon!
        const sp0 = projectIso(jmCx, jmCz, 250, camX, camZ);
        const sp1 = projectIso(jmCx, jmCz, 298, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(sp0.sx - 4.5, sp0.sy); ctx.lineTo(sp1.sx, sp1.sy); ctx.lineTo(sp0.sx + 4.5, sp0.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      // 2. SHANGHAI WORLD FINANCIAL CENTER 492m (上海环球金融中心 / SWFC — TRUE CHISELED TRAPEZOIDAL WEDGE + REAL OPEN-AIR "BOTTLE OPENER" SKY PORTAL!)
      {
        const swCx = wx + 84, swCz = wz - 74;
        const swH = 338;
        // Cross-section at height y: square 44x44 at base smoothly chiseled into a razor-thin 38x12 blade at y=338!
        const swHalfX = (y) => 22 - (y / swH) * 3.5;
        const swHalfZ = (y) => 22 - (y / swH) * 15.5;
        const drawSwFace = (pts3d, fill, stroke, lw = 1.2) => {
          ctx.beginPath();
          for (let i = 0; i < pts3d.length; i++) {
            const pp = projectIso(pts3d[i][0], pts3d[i][1], pts3d[i][2], camX, camZ);
            if (i === 0) ctx.moveTo(pp.sx, pp.sy); else ctx.lineTo(pp.sx, pp.sy);
          }
          ctx.closePath();
          if (fill) { ctx.fillStyle = fill; ctx.fill(); }
          if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
        };

        ctx.save();
        // Ground contact shadow
        drawSwFace([
          [swCx - 24, swCz + 24, 0], [swCx + 24, swCz + 24, 0], [swCx + 36, swCz + 6, 0], [swCx - 12, swCz + 6, 0]
        ], "rgba(9, 13, 22, 0.34)", null);

        // Lower Chiseled Shaft (y = 0 .. 264) — West Shaded Bevel Face + Front Sunlit Sleek Blue-Silver Steel Glass Face!
        const yCut0 = 264, yCut1 = 314;
        const hx0 = swHalfX(0), hz0 = swHalfZ(0);
        const hxC0 = swHalfX(yCut0), hzC0 = swHalfZ(yCut0);
        const hxC1 = swHalfX(yCut1), hzC1 = swHalfZ(yCut1);
        const hxT = swHalfX(swH), hzT = swHalfZ(swH);

        // West Shaded Tapered Chisel Face (-x)
        const wBot = projectIso(swCx - hx0, swCz, 0, camX, camZ);
        const wTop = projectIso(swCx - hxC0, swCz, yCut0, camX, camZ);
        const wGrad = ctx.createLinearGradient(wBot.sx, wBot.sy, wTop.sx, wTop.sy);
        wGrad.addColorStop(0, "#172554"); wGrad.addColorStop(0.55, "#1e3a8a"); wGrad.addColorStop(1, "#3b82f6");
        drawSwFace([
          [swCx - hx0, swCz - hz0, 0], [swCx - hx0, swCz + hz0, 0],
          [swCx - hxC0, swCz + hzC0, yCut0], [swCx - hxC0, swCz - hzC0, yCut0]
        ], wGrad, "#0f172a", 1.3);

        // Front Sunlit Tapered Chisel Face (+z)
        const fBot = projectIso(swCx, swCz + hz0, 0, camX, camZ);
        const fTop = projectIso(swCx, swCz + hzC0, yCut0, camX, camZ);
        const fGrad = ctx.createLinearGradient(fBot.sx, fBot.sy, fTop.sx, fTop.sy);
        fGrad.addColorStop(0, "#1d4ed8"); fGrad.addColorStop(0.5, "#3b82f6"); fGrad.addColorStop(1, "#93c5fd");
        drawSwFace([
          [swCx - hx0, swCz + hz0, 0], [swCx + hx0, swCz + hz0, 0],
          [swCx + hxC0, swCz + hzC0, yCut0], [swCx - hxC0, swCz + hzC0, yCut0]
        ], fGrad, "#e0f2fe", 1.3);

        // Crisp SWFC Architectural Diagonal Chisel Bevel Seam + Fine Horizontal Glass Curtain Floor Lines!
        ctx.strokeStyle = "rgba(224, 242, 254, 0.36)";
        ctx.lineWidth = 1.0;
        for (let fy = 22; fy < yCut0; fy += 20) {
          const hx = swHalfX(fy), hz = swHalfZ(fy);
          const a = projectIso(swCx - hx, swCz + hz + 0.4, fy, camX, camZ);
          const b = projectIso(swCx + hx, swCz + hz + 0.4, fy, camX, camZ);
          ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
        }
        // Signature Sweeping Diagonal Structural Chisel Edge Lines on Front Facade!
        const chBL = projectIso(swCx - hx0, swCz + hz0 + 0.6, 0, camX, camZ);
        const chBR = projectIso(swCx + hx0, swCz + hz0 + 0.6, 0, camX, camZ);
        const chML = projectIso(swCx - hxC0 * 0.65, swCz + hzC0 + 0.6, yCut0, camX, camZ);
        const chMR = projectIso(swCx + hxC0 * 0.65, swCz + hzC0 + 0.6, yCut0, camX, camZ);
        ctx.strokeStyle = "rgba(240, 249, 255, 0.72)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(chBL.sx, chBL.sy); ctx.lineTo(chML.sx, chML.sy);
        ctx.moveTo(chBR.sx, chBR.sy); ctx.lineTo(chMR.sx, chMR.sy);
        ctx.stroke();

        // ICONIC OPEN-AIR TRAPEZOIDAL SKY PORTAL ("BOTTLE OPENER" CUTOUT, y = 264 .. 314)!
        // Left & Right Chiseled Piers ONLY — center is 100% OPEN TRANSPARENT SKY so you see right through the trapezoid hole!!
        // Right Pier (drawn FIRST, +x back)
        drawSwFace([
          [swCx + hxC0 * 0.48, swCz - hzC0, yCut0], [swCx + hxC0 * 0.48, swCz + hzC0, yCut0],
          [swCx + hxC1 * 0.68, swCz + hzC1, yCut1], [swCx + hxC1 * 0.68, swCz - hzC1, yCut1]
        ], "#1e3a8a", "#bae6fd", 1.1);
        drawSwFace([
          [swCx + hxC0 * 0.48, swCz + hzC0, yCut0], [swCx + hxC0, swCz + hzC0, yCut0],
          [swCx + hxC1, swCz + hzC1, yCut1], [swCx + hxC1 * 0.68, swCz + hzC1, yCut1]
        ], "#93c5fd", "#e0f2fe", 1.2);
        // Bottom Sill of the Trapezoid Sky Portal (gleaming silver horizontal ledge at y = 264)
        drawSwFace([
          [swCx - hxC0 * 0.48, swCz - hzC0, yCut0], [swCx + hxC0 * 0.48, swCz - hzC0, yCut0],
          [swCx + hxC0 * 0.48, swCz + hzC0, yCut0], [swCx - hxC0 * 0.48, swCz + hzC0, yCut0]
        ], "#e0f2fe", "#38bdf8", 1.2);
        // Left Pier (drawn SECOND, -x front)
        drawSwFace([
          [swCx - hxC0, swCz - hzC0, yCut0], [swCx - hxC0, swCz + hzC0, yCut0],
          [swCx - hxC1, swCz + hzC1, yCut1], [swCx - hxC1, swCz - hzC1, yCut1]
        ], "#2563eb", "#0f172a", 1.2);
        drawSwFace([
          [swCx - hxC0, swCz + hzC0, yCut0], [swCx - hxC0 * 0.48, swCz + hzC0, yCut0],
          [swCx - hxC1 * 0.68, swCz + hzC1, yCut1], [swCx - hxC1, swCz + hzC1, yCut1]
        ], "#93c5fd", "#e0f2fe", 1.2);
        // Top 100F 474m Glass Skywalk Observatory Bridge spanning across the Bottle Opener Top (y = 314 .. 338)!
        drawSwFace([
          [swCx - hxC1, swCz - hzC1, yCut1], [swCx - hxC1, swCz + hzC1, yCut1],
          [swCx - hxT, swCz + hzT, swH], [swCx - hxT, swCz - hzT, swH]
        ], "#3b82f6", "#0f172a", 1.2);
        drawSwFace([
          [swCx - hxC1, swCz + hzC1, yCut1], [swCx + hxC1, swCz + hzC1, yCut1],
          [swCx + hxT, swCz + hzT, swH], [swCx - hxT, swCz + hzT, swH]
        ], "#bae6fd", "#f8fafc", 1.4);
        // Razor-Thin Chiseled Roof Ridge Top
        drawSwFace([
          [swCx - hxT, swCz - hzT, swH], [swCx + hxT, swCz - hzT, swH],
          [swCx + hxT, swCz + hzT, swH], [swCx - hxT, swCz + hzT, swH]
        ], "#f0f9ff", "#38bdf8", 1.2);
        // Glowing 100F Glass Observatory Skywalk Window Strip!
        const skL = projectIso(swCx - hxC1 * 0.72, swCz + hzC1 + 0.6, yCut1 + 10, camX, camZ);
        const skR = projectIso(swCx + hxC1 * 0.72, swCz + hzC1 + 0.6, yCut1 + 10, camX, camZ);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(skL.sx, skL.sy); ctx.lineTo(skR.sx, skR.sy); ctx.stroke();
        ctx.restore();
      }

      // 3. SHANGHAI TOWER 632m (上海中心大厦 — CHINA'S TALLEST BUILDING! SMOOTH 120° TWISTING DOUBLE-SKIN HELICAL GLASS SUPERTALL!)
      {
        const stCx = wx + 26, stCz = wz - 64;
        const stH = 396;
        const N_RINGS = 16;
        const N_ARC = 10;
        // Aerodynamic rounded-triangle cross-section rotating smoothly 120° counter-clockwise as height rises!
        const stPt = (f, tNorm) => {
          // tNorm in [0..1] sweeps the visible front silhouette arc (from West/Back-Left edge around South-Front to East/Back-Right edge)
          const ang = Math.PI * (1.28 - tNorm * 1.18);
          const twist = -0.35 + f * 2.12; // ~121° continuous twist
          const baseR = 29 * (1 - f * 0.52);
          const triWave = 1 + 0.14 * Math.cos(3 * (ang - twist));
          const r = baseR * triWave;
          // Iconic slanted asymmetric helical crown height modulation at top!
          const crownSlant = f > 0.88 ? ((f - 0.88) / 0.12) * Math.sin(ang - twist + 0.8) * 14 : 0;
          return projectIso(stCx + Math.cos(ang) * r, stCz + Math.sin(ang) * r, f * stH + crownSlant, camX, camZ);
        };

        ctx.save();
        // Ground shadow ellipse
        const shC = projectIso(stCx + 8, stCz + 8, 0, camX, camZ);
        ctx.fillStyle = "rgba(9, 13, 22, 0.34)";
        ctx.beginPath(); ctx.ellipse(shC.sx, shC.sy, 34, 17, 0, 0, Math.PI * 2); ctx.fill();

        // Render smooth twisting curved double-skin glass facade panels (bottom-to-top)
        for (let ri = 0; ri < N_RINGS; ri++) {
          const f0 = ri / N_RINGS;
          const f1 = (ri + 1) / N_RINGS;
          for (let ai = 0; ai < N_ARC; ai++) {
            const t0 = ai / N_ARC;
            const t1 = (ai + 1) / N_ARC;
            const p00 = stPt(f0, t0);
            const p10 = stPt(f0, t1);
            const p11 = stPt(f1, t1);
            const p01 = stPt(f1, t0);
            // Smooth cylindrical glass lighting (deep ice-navy shadow left -> luminous cyan-silver sheen center -> bright sky white-blue right)
            const lit = Math.sin(t0 * Math.PI * 0.92 + 0.25);
            const rC = Math.round(28 + lit * 165 + f0 * 35);
            const gC = Math.round(88 + lit * 136 + f0 * 24);
            const bC = Math.round(145 + lit * 98 + f0 * 12);
            ctx.fillStyle = `rgb(${Math.min(242, rC)}, ${Math.min(249, gC)}, ${Math.min(255, bC)})`;
            ctx.beginPath();
            ctx.moveTo(p00.sx, p00.sy); ctx.lineTo(p10.sx, p10.sy); ctx.lineTo(p11.sx, p11.sy); ctx.lineTo(p01.sx, p01.sy);
            ctx.closePath();
            ctx.fill();
          }
          // Subtle Horizontal Double-Skin Sky-Atrium Structural Zone Rings (9 Vertical Zones of Shanghai Tower!)
          if (ri % 2 === 1) {
            ctx.strokeStyle = "rgba(15, 23, 42, 0.32)";
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            for (let ai = 0; ai <= N_ARC; ai++) {
              const pp = stPt(f1, ai / N_ARC);
              if (ai === 0) ctx.moveTo(pp.sx, pp.sy); else ctx.lineTo(pp.sx, pp.sy);
            }
            ctx.stroke();
          }
        }
        // Crisp Outer Silhouette Rim + Signature Continuous Helical V-Notch Curtain-Wall Spine Wrapping Up All 632m!
        ctx.strokeStyle = "#0c4a6e";
        ctx.lineWidth = 1.6;
        for (const edgeT of [0, 1]) {
          ctx.beginPath();
          for (let ri = 0; ri <= N_RINGS; ri++) {
            const pp = stPt(ri / N_RINGS, edgeT);
            if (ri === 0) ctx.moveTo(pp.sx, pp.sy); else ctx.lineTo(pp.sx, pp.sy);
          }
          ctx.stroke();
        }
        // Twisting Recessed Atrium V-Notch (Dark Shadow Groove + Gleaming White Helical Structural Edge Ribbon!)
        ctx.strokeStyle = "rgba(12, 74, 110, 0.78)";
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        for (let ri = 0; ri <= N_RINGS; ri++) {
          const f = ri / N_RINGS;
          const notchT = 0.16 + f * 0.68;
          const pp = stPt(f, notchT);
          if (ri === 0) ctx.moveTo(pp.sx, pp.sy); else ctx.lineTo(pp.sx, pp.sy);
        }
        ctx.stroke();
        ctx.strokeStyle = "rgba(240, 249, 255, 0.96)";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let ri = 0; ri <= N_RINGS; ri++) {
          const f = ri / N_RINGS;
          const notchT = 0.18 + f * 0.68;
          const pp = stPt(f, notchT);
          if (ri === 0) ctx.moveTo(pp.sx, pp.sy); else ctx.lineTo(pp.sx, pp.sy);
        }
        ctx.stroke();
        // Slanted Helical Open-Cup Crown Rim at 632m!
        ctx.fillStyle = "rgba(186, 230, 253, 0.85)";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        for (let ai = 0; ai <= N_ARC; ai++) {
          const pp = stPt(1.0, ai / N_ARC);
          if (ai === 0) ctx.moveTo(pp.sx, pp.sy); else ctx.lineTo(pp.sx, pp.sy);
        }
        const crownBack = projectIso(stCx, stCz - 6, stH + 2, camX, camZ);
        ctx.lineTo(crownBack.sx, crownBack.sy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Glowing 632m Crown Aviation Beacon
        const stTop = projectIso(stCx, stCz, stH + 14, camX, camZ);
        const stGlow = 0.55 + Math.sin((time || 0) * 0.01) * 0.45;
        ctx.fillStyle = `rgba(56, 189, 248, ${stGlow.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(stTop.sx, stTop.sy, 6.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(stTop.sx, stTop.sy, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // 4. ORIENTAL PEARL TV TOWER 468m (东方明珠 — Clean Foreground-Left Waterfront Position, ZERO Overlap With Lujiazui Trio!)
      {
        const cx = wx - 36, cz = wz - 44;
        const baseC = projectIso(cx, cz, 0, camX, camZ);
        const podTop = projectIso(cx, cz, 14, camX, camZ);
        const bL = projectIso(cx - 26, cz + 18, 12, camX, camZ);
        const bR = projectIso(cx + 26, cz - 14, 12, camX, camZ);
        const bB = projectIso(cx - 6, cz - 24, 12, camX, camZ);
        const sp1 = projectIso(cx, cz, 94, camX, camZ);
        const sp2 = projectIso(cx, cz, 198, camX, camZ);
        const sp3 = projectIso(cx, cz, 242, camX, camZ);
        const tip = projectIso(cx, cz, 304, camX, camZ);
        ctx.save();
        // Circular Granite Waterfront Pedestal
        ctx.fillStyle = "#94a3b8"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(baseC.sx, baseC.sy, 32, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath(); ctx.ellipse(podTop.sx, podTop.sy, 28, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // 3 Dramatic Slanted Concrete Tripod Buttress Legs
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 6.2; ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(bB.sx, bB.sy); ctx.lineTo(sp1.sx, sp1.sy + 4);
        ctx.moveTo(bL.sx, bL.sy); ctx.lineTo(sp1.sx - 10, sp1.sy + 5);
        ctx.moveTo(bR.sx, bR.sy); ctx.lineTo(sp1.sx + 10, sp1.sy + 5);
        ctx.stroke();
        ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(bL.sx + 2, bL.sy); ctx.lineTo(sp1.sx - 8, sp1.sy + 5);
        ctx.moveTo(bR.sx + 2, bR.sy); ctx.lineTo(sp1.sx + 12, sp1.sy + 5);
        ctx.stroke();
        // 3 Parallel White Concrete Elevator Columns with Rosy-Pink Structural Accent Rings!
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 4.6;
        ctx.beginPath();
        ctx.moveTo(sp1.sx - 7, sp1.sy); ctx.lineTo(sp2.sx - 5, sp2.sy);
        ctx.moveTo(sp1.sx, sp1.sy); ctx.lineTo(sp2.sx, sp2.sy);
        ctx.moveTo(sp1.sx + 7, sp1.sy); ctx.lineTo(sp2.sx + 5, sp2.sy);
        ctx.stroke();
        for (const fRing of [0.32, 0.54, 0.76]) {
          const ry = sp1.sy + (sp2.sy - sp1.sy) * fRing;
          ctx.fillStyle = "#f472b6";
          ctx.fillRect(sp1.sx - 8, ry - 1.5, 16, 3);
        }
        // Upper Column + Sleek Red-White Broadcast Spire
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3.8;
        ctx.beginPath(); ctx.moveTo(sp2.sx, sp2.sy); ctx.lineTo(sp3.sx, sp3.sy); ctx.stroke();
        ctx.strokeStyle = "#ec4899"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(sp3.sx, sp3.sy); ctx.lineTo(tip.sx, tip.sy); ctx.stroke();
        // Iconic Faceted Rosy-Magenta Pearls with Specular Highlight + Panoramic Glass Ring!
        const drawPearl = (pt, rad, hasRing) => {
          const g = ctx.createRadialGradient(pt.sx - rad * 0.32, pt.sy - rad * 0.32, 2, pt.sx, pt.sy, rad);
          g.addColorStop(0, "#fdf2f8"); g.addColorStop(0.35, "#f472b6"); g.addColorStop(0.75, "#be185d"); g.addColorStop(1, "#500724");
          ctx.fillStyle = g; ctx.strokeStyle = "#fce7f3"; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(pt.sx, pt.sy, rad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (hasRing) {
            ctx.strokeStyle = "rgba(224, 242, 254, 0.85)"; ctx.lineWidth = 2.2;
            ctx.beginPath(); ctx.ellipse(pt.sx, pt.sy, rad * 0.98, rad * 0.28, 0, 0, Math.PI); ctx.stroke();
          }
        };
        drawPearl(sp1, 20, true);
        drawPearl(sp2, 14.5, true);
        drawPearl(sp3, 7.5, false);
        const glow = 0.55 + Math.sin((time || 0) * 0.009) * 0.45;
        ctx.fillStyle = `rgba(244, 114, 182, ${glow.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(tip.sx, tip.sy, 5.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      drawLandmarkPlaque(wx + 32, wz - 66, 412, "🏙️ SHANGHAI TOWER 632m • 陆家嘴三件套");
      return;
    }

    if (style === "shanghai_bund") {
      // === THE BUND / HUANGPU (外滩 • 和平饭店 & 海关大楼): PEACE HOTEL GREEN COPPER PYRAMID + CUSTOMS CLOCK TOWER! ===
      // 1. Peace Hotel (和平饭店 — Art Deco Granite Stone Base + Iconic Emerald-Green Oxidized Copper Pyramid Roof!)
      drawIsoTexturedBox(ctx, wx + 4, wz - 88, 0, 62, 66, 132, {
        topMat: "#cbd5e1", wallMat: "zurich_limestone", windows: true, groundArcade: true, shadow: true
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 14, wz - 78, 132, 42, 46, 36, {
        topMat: "#059669", wallMat: "zurich_limestone", windows: true, shadow: false, relief: false
      }, camX, camZ);
      // Steep Green Copper Pyramid Crown of Peace Hotel!
      const phP1 = projectIso(wx + 12, wz - 32, 168, camX, camZ);
      const phP2 = projectIso(wx + 58, wz - 32, 168, camX, camZ);
      const phP3 = projectIso(wx + 58, wz - 80, 168, camX, camZ);
      const phP4 = projectIso(wx + 12, wz - 80, 168, camX, camZ);
      const phTip = projectIso(wx + 35, wz - 56, 232, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#064e3b"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(phP1.sx, phP1.sy); ctx.lineTo(phP2.sx, phP2.sy); ctx.lineTo(phTip.sx, phTip.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#047857";
      ctx.beginPath(); ctx.moveTo(phP2.sx, phP2.sy); ctx.lineTo(phP3.sx, phP3.sy); ctx.lineTo(phTip.sx, phTip.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#059669";
      ctx.beginPath(); ctx.moveTo(phP4.sx, phP4.sy); ctx.lineTo(phP1.sx, phP1.sy); ctx.lineTo(phTip.sx, phTip.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();

      // 2. Bund Customs House (海关大楼 — Neoclassical Stone Block + Iconic Square Clock Tower!)
      drawIsoTexturedBox(ctx, wx + 72, wz - 84, 0, 56, 62, 118, {
        topMat: "#cbd5e1", wallMat: "bern_sandstone", windows: true, shadow: true
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 84, wz - 72, 118, 32, 34, 78, {
        topMat: "#e2e8f0", wallMat: "bern_sandstone", shadow: false, relief: false
      }, camX, camZ);
      // Glowing Illuminated Bund Customs Clock Face ("Big Ching")
      const clkPt = projectIso(wx + 100, wz - 37, 164, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#fef9c3"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(clkPt.sx, clkPt.sy, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(clkPt.sx, clkPt.sy); ctx.lineTo(clkPt.sx, clkPt.sy - 7);
      ctx.moveTo(clkPt.sx, clkPt.sy); ctx.lineTo(clkPt.sx + 5, clkPt.sy - 2); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 56, 248, "🏛️ THE BUND • 和平饭店 & 海关大楼");
      return;
    }

    if (style === "shanghai_jingan") {
      // === JING'AN DISTRICT (静安 • 静安寺 & 南京西路): DAZZLING GOLDEN-ROOFED JING'AN TEMPLE + PLAZA 66 GLASS TOWER! ===
      // 1. West Nanjing Road Luxury Glass Tower (Plaza 66 / 恒隆广场) behind the temple
      drawIsoTexturedBox(ctx, wx + 76, wz - 96, 0, 48, 46, 248, {
        topMat: "#e0f2fe", wallMat: "modern_glass", windows: true, shadow: true
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 84, wz - 88, 248, 32, 30, 32, {
        topMat: "#bae6fd", wallUMat: "#38bdf8", wallVMat: "#0284c7", shadow: false, relief: false
      }, camX, camZ);
      // 2. Golden Jing'an Temple (静安寺 — Iconic Radiant Gold Glazed Roofs, Teak Columns & Golden Pagoda!)
      drawIsoTexturedBox(ctx, wx + 4, wz - 78, 0, 72, 62, 56, {
        topMat: "#eab308", wallUMat: "#991b1b", wallVMat: "#7f1d1d", shadow: true, relief: false
      }, camX, camZ);
      // Double Upturned Radiant Golden Temple Roofs!
      for (const [ry, pad, pk] of [[54, -6, 86], [86, 8, 122]]) {
        const pL = projectIso(wx + 4 + pad, wz - 14, ry, camX, camZ);
        const pR = projectIso(wx + 76 - pad, wz - 14, ry, camX, camZ);
        const pBL = projectIso(wx + 12 + pad, wz - 78, ry, camX, camZ);
        const pBR = projectIso(wx + 68 - pad, wz - 78, ry, camX, camZ);
        const pTop = projectIso(wx + 40, wz - 46, pk, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#a16207"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(pL.sx, pL.sy); ctx.lineTo(pR.sx, pR.sy); ctx.lineTo(pBR.sx, pBR.sy); ctx.lineTo(pTop.sx, pTop.sy); ctx.lineTo(pBL.sx, pBL.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      // Golden Seven-Story Jing'an Pagoda Spire
      const pgB = projectIso(wx + 40, wz - 46, 122, camX, camZ);
      const pgT = projectIso(wx + 40, wz - 46, 168, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(pgB.sx, pgB.sy); ctx.lineTo(pgT.sx, pgT.sy); ctx.stroke();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.arc(pgT.sx, pgT.sy, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 56, 288, "⛩️ JING'AN TEMPLE • 静安寺");
      return;
    }

    if (style === "shanghai_xuhui") {
      // === XUHUI / XUJIAHUI & FRENCH CONCESSION (徐汇 • 徐家汇天主教堂): TWIN RED-BRICK NEO-GOTHIC CATHEDRAL SPIRES! ===
      drawIsoTexturedBox(ctx, wx + 12, wz - 84, 0, 104, 68, 92, {
        topMat: "slate_roof", wallMat: "red_brick", roofStyle: "gable", roofMat: "slate_roof", roofH: 28, windows: true, shadow: true
      }, camX, camZ);
      // Twin Red-Brick Gothic Bell Towers + Tall Dark-Slate Needle Spires!
      for (const tx of [wx + 16, wx + 86]) {
        drawIsoTexturedBox(ctx, tx, wz - 48, 92, 26, 28, 72, {
          topMat: "#475569", wallMat: "red_brick", shadow: false, relief: false
        }, camX, camZ);
        const sL = projectIso(tx, wz - 20, 164, camX, camZ);
        const sR = projectIso(tx + 26, wz - 20, 164, camX, camZ);
        const sB = projectIso(tx + 13, wz - 48, 164, camX, camZ);
        const sT = projectIso(tx + 13, wz - 34, 242, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#334155"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(sL.sx, sL.sy); ctx.lineTo(sR.sx, sR.sy); ctx.lineTo(sT.sx, sT.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#1e293b";
        ctx.beginPath(); ctx.moveTo(sR.sx, sR.sy); ctx.lineTo(sB.sx, sB.sy); ctx.lineTo(sT.sx, sT.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Cross on Spire
        ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sT.sx, sT.sy); ctx.lineTo(sT.sx, sT.sy - 12); ctx.moveTo(sT.sx - 4, sT.sy - 8); ctx.lineTo(sT.sx + 4, sT.sy - 8); ctx.stroke();
        ctx.restore();
      }
      // Gothic Rose Window Centerpiece
      const rw = projectIso(wx + 64, wz - 15, 76, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#f59e0b"; ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(rw.sx, rw.sy, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 46, 260, "⛪ XUJIAHUI CATHEDRAL • 徐家汇");
      return;
    }

    if (style === "shanghai_hongkou") {
      // === HONGKOU / NORTH BUND (虹口 • 北外滩白玉兰广场 & 外白渡桥): WHITE MAGNOLIA 320m + WAIBAIDU STEEL TRUSS BRIDGE! ===
      // 1. White Magnolia Plaza (白玉兰广场 — Sleek Curved White-and-Cyan Lotus Supertall!)
      drawIsoTexturedBox(ctx, wx + 66, wz - 92, 0, 52, 48, 224, {
        topMat: "#f8fafc", wallMat: "modern_glass", windows: true, shadow: true
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 74, wz - 84, 224, 36, 32, 54, {
        topMat: "#ffffff", wallUMat: "#e0f2fe", wallVMat: "#38bdf8", shadow: false, relief: false
      }, camX, camZ);
      // 2. Iconic Waibaidu Riveted Steel Truss Bridge (外白渡桥) in front!
      const b1 = projectIso(wx + 4, wz - 24, 8, camX, camZ);
      const b2 = projectIso(wx + 76, wz - 24, 8, camX, camZ);
      const bMid = projectIso(wx + 40, wz - 24, 52, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(b1.sx, b1.sy); ctx.quadraticCurveTo(bMid.sx, bMid.sy - 14, b2.sx, b2.sy); ctx.stroke();
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(b1.sx, b1.sy); ctx.lineTo(b2.sx, b2.sy); ctx.stroke();
      ctx.lineWidth = 1.8;
      for (let i = 1; i <= 5; i++) {
        const t = i / 6;
        const pLo = projectIso(wx + 4 + 72 * t, wz - 24, 8, camX, camZ);
        const pHi = projectIso(wx + 4 + 72 * t, wz - 24, 8 + Math.sin(t * Math.PI) * 44, camX, camZ);
        ctx.beginPath(); ctx.moveTo(pLo.sx, pLo.sy); ctx.lineTo(pHi.sx, pHi.sy); ctx.stroke();
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 88, wz - 68, 294, "🌉 NORTH BUND • 白玉兰广场 & 外白渡桥");
      return;
    }

    if (style === "shanghai_yangpu") {
      // === YANGPU / WUJIAOCHANG & FUDAN (杨浦 • 五角场彩蛋 & 复旦光华楼): GLOWING LED EGG DOME + FUDAN TWIN TOWERS! ===
      // 1. Fudan University Guanghua Twin Towers (复旦光华楼) behind!
      drawIsoTexturedBox(ctx, wx + 20, wz - 94, 0, 34, 34, 198, { topMat: "#e2e8f0", wallMat: "zurich_limestone", windows: true, shadow: true }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 74, wz - 94, 0, 34, 34, 198, { topMat: "#e2e8f0", wallMat: "zurich_limestone", windows: true, shadow: true }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 54, wz - 88, 128, 20, 22, 22, { topMat: "#38bdf8", wallUMat: "#38bdf8", wallVMat: "#0284c7", shadow: false, relief: false }, camX, camZ);
      // 2. Iconic Wujiaochang Glowing Oval LED Egg Dome (五角场彩蛋)!
      const eggPt = projectIso(wx + 64, wz - 32, 34, camX, camZ);
      const pulse = 0.72 + Math.sin((time || 0) * 0.008) * 0.25;
      ctx.save();
      const eg = ctx.createRadialGradient(eggPt.sx - 10, eggPt.sy - 8, 4, eggPt.sx, eggPt.sy, 44);
      eg.addColorStop(0, `rgba(240, 171, 252, ${pulse.toFixed(2)})`);
      eg.addColorStop(0.5, "rgba(56, 189, 248, 0.85)");
      eg.addColorStop(1, "rgba(30, 58, 138, 0.92)");
      ctx.fillStyle = eg; ctx.strokeStyle = "#f0f9ff"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(eggPt.sx, eggPt.sy, 44, 24, -0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Structural Geodesic Ribs on the Egg!
      ctx.strokeStyle = "rgba(255,255,255,0.68)"; ctx.lineWidth = 1.4;
      for (const rx of [-24, 0, 24]) {
        ctx.beginPath(); ctx.ellipse(eggPt.sx + rx * 0.4, eggPt.sy, 14, 22, -0.18, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 68, 218, "🥚 WUJIAOCHANG & FUDAN • 五角场彩蛋");
      return;
    }

    if (style === "shanghai_hongqiao") {
      // === HONGQIAO MEGA-HUB (虹桥枢纽 • 四叶草国家会展中心 & 虹桥高铁): FOUR-LEAF CLOVER DOME + HSR HUB! ===
      const cx = wx + 64, cz = wz - 52;
      drawIsoTexturedBox(ctx, cx - 44, cz - 36, 0, 88, 72, 42, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: true, shadow: true
      }, camX, camZ);
      // Iconic 4 Silver-Cyan Petals of the National Exhibition Center (四叶草)!
      const cPt = projectIso(cx, cz, 48, camX, camZ);
      ctx.save();
      for (const [ang, col] of [[-0.55, "#38bdf8"], [0.55, "#0ea5e9"], [2.58, "#0284c7"], [-2.58, "#7dd3fc"]]) {
        ctx.save();
        ctx.translate(cPt.sx + Math.cos(ang) * 24, cPt.sy + Math.sin(ang) * 14);
        ctx.rotate(ang);
        ctx.fillStyle = col; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, 0, 26, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0369a1"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(cPt.sx, cPt.sy, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      // Hongqiao Airport / HSR Control Spire behind
      drawIsoTexturedBox(ctx, wx + 92, wz - 94, 0, 22, 22, 166, {
        topMat: "#38bdf8", wallMat: "modern_glass", shadow: false, relief: false
      }, camX, camZ);
      drawLandmarkPlaque(cx, cz, 184, "🍀 HONGQIAO HUB • 四叶草 & 虹桥高铁");
      return;
    }

    if (style === "shanghai_zhangjiang") {
      // === ZHANGJIANG SCIENCE CITY (张江科学城 • 张江科学之门): TWIN 320m GLASS SUPERTALL SCIENCE GATE! ===
      // Symmetrical Twin 320m Slanted-Crown Glass Supertalls!
      drawIsoTexturedBox(ctx, wx + 12, wz - 88, 0, 42, 42, 268, {
        topMat: "#38bdf8", wallUMat: "#0284c7", wallVMat: "#0c4a6e", windows: true, shadow: true
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 74, wz - 88, 0, 42, 42, 268, {
        topMat: "#38bdf8", wallUMat: "#0ea5e9", wallVMat: "#0369a1", windows: true, shadow: true
      }, camX, camZ);
      // Glowing Cyan Skybridge Gate Linking the Twin Towers!
      drawIsoTexturedBox(ctx, wx + 54, wz - 78, 178, 20, 22, 22, {
        topMat: "#e0f2fe", wallUMat: "#7dd3fc", wallVMat: "#0284c7", shadow: false, relief: false
      }, camX, camZ);
      // Holographic Quantum AI Ring Rotating Between the Gate!
      const qPt = projectIso(wx + 64, wz - 66, 128, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.ellipse(qPt.sx, qPt.sy, 22, 11, (time || 0) * 0.002, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.ellipse(qPt.sx, qPt.sy, 22, 11, -(time || 0) * 0.002 + 1.1, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 68, 286, "🔬 ZHANGJIANG SCIENCE GATE • 张江科学之门");
      return;
    }

    if (style === "shanghai_longyang") {
      // === LONGYANG ROAD MAGLEV HUB (龙阳路磁浮总站 • 431 km/h): FUTURISTIC SWEPT CYAN MAGLEV ARCH & TRACK! ===
      drawIsoTexturedBox(ctx, wx + 6, wz - 86, 0, 116, 64, 72, {
        topMat: "#f1f5f9", wallMat: "modern_glass", windows: true, shadow: true
      }, camX, camZ);
      // Futuristic Swept Silver-Cyan Maglev Arch Portal!
      const aL = projectIso(wx + 4, wz - 22, 72, camX, camZ);
      const aR = projectIso(wx + 124, wz - 22, 72, camX, camZ);
      const aTop = projectIso(wx + 64, wz - 52, 168, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#0ea5e9"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(aL.sx, aL.sy); ctx.quadraticCurveTo(aTop.sx, aTop.sy - 14, aR.sx, aR.sy); ctx.stroke();
      ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(aL.sx, aL.sy); ctx.quadraticCurveTo(aTop.sx, aTop.sy - 14, aR.sx, aR.sy); ctx.stroke();
      // Glowing Neon 431 km/h Speed Display!
      const led = projectIso(wx + 64, wz - 20, 108, camX, camZ);
      if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        window.ZCR.drawRoundedBox(ctx, led.sx - 56, led.sy - 12, 112, 24, 5, "#090d16", "#38bdf8", 2.0);
        window.ZCR.drawCrispText(ctx, "MAGLEV 431 km/h", led.sx, led.sy + 4, {
          size: 10.6, align: "center", family: window.ZCR.FONT_MONO, color: "#38bdf8", outline: null
        });
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 52, 186, "🚄 MAGLEV 431 km/h • 龙阳路磁浮总站");
      return;
    }

    if (style === "shanghai_expo") {
      // === WORLD EXPO / QIANTAN (世博 • 中华艺术宫 / 世博中国馆): ICONIC INVERTED CRIMSON DOUGONG PYRAMID ("CROWN OF THE EAST")! ===
      // 4 Massive Vermilion Support Pillars at Base
      for (const [px, pz] of [[wx + 24, wz - 72], [wx + 76, wz - 72], [wx + 24, wz - 32], [wx + 76, wz - 32]]) {
        drawIsoTexturedBox(ctx, px, pz, 0, 22, 22, 68, {
          topMat: "#991b1b", wallUMat: "#b91c1c", wallVMat: "#7f1d1d", shadow: true, relief: false
        }, camX, camZ);
      }
      // 5 Widening Inverted Stepped Dougong Crimson Bracket Tiers (东方之冠!)
      const tiers = [
        [68, 72, 18],
        [86, 86, 18],
        [104, 100, 18],
        [122, 114, 18],
        [140, 128, 22]
      ];
      for (let i = 0; i < tiers.length; i++) {
        const [tz, tw, th] = tiers[i];
        const off = (128 - tw) * 0.5;
        drawIsoTexturedBox(ctx, wx + off, wz - 96 + off * 0.5, tz, tw, tw * 0.72, th, {
          topMat: i === 4 ? "#ef4444" : "#b91c1c",
          wallUMat: i % 2 === 0 ? "#dc2626" : "#b91c1c",
          wallVMat: i % 2 === 0 ? "#991b1b" : "#7f1d1d",
          shadow: false,
          relief: false
        }, camX, camZ);
      }
      drawLandmarkPlaque(wx + 64, wz - 56, 182, "🏯 CHINA ART MUSEUM • 中华艺术宫 (世博)");
      return;
    }

    if (style === "shanghai_pvg") {
      // === SHANGHAI PUDONG INT'L AIRPORT PVG (浦东国际机场): GULL-WING TERMINAL + ATC TOWER + COMAC C919 JET! ===
      // 1. Sweeping White Gull-Wing PVG Terminal Concourse
      drawIsoTexturedBox(ctx, wx + 4, wz - 78, 0, 118, 60, 68, {
        topMat: "#f8fafc", wallMat: "modern_glass", windows: true, shadow: true
      }, camX, camZ);
      // Double-Wave Seagull-Wing White Steel Roof!
      const g1 = projectIso(wx - 4, wz - 16, 74, camX, camZ);
      const g2 = projectIso(wx + 34, wz - 16, 104, camX, camZ);
      const g3 = projectIso(wx + 64, wz - 16, 76, camX, camZ);
      const g4 = projectIso(wx + 94, wz - 16, 104, camX, camZ);
      const g5 = projectIso(wx + 128, wz - 16, 74, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 8.5;
      ctx.beginPath();
      ctx.moveTo(g1.sx, g1.sy); ctx.quadraticCurveTo(g2.sx, g2.sy - 16, g3.sx, g3.sy);
      ctx.quadraticCurveTo(g4.sx, g4.sy - 16, g5.sx, g5.sy);
      ctx.stroke();
      ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
      // 2. PVG Sleek Air-Traffic Control Tower (Right!)
      drawIsoTexturedBox(ctx, wx + 96, wz - 96, 0, 22, 22, 162, {
        topMat: "#e2e8f0", wallUMat: "#cbd5e1", wallVMat: "#64748b", shadow: true, relief: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 88, wz - 102, 162, 38, 34, 24, {
        topMat: "#f8fafc", wallUMat: "#38bdf8", wallVMat: "#0369a1", shadow: false, relief: false
      }, camX, camZ);
      // 3. Parked China Eastern / COMAC C919 Crimson-Swallow Tailfin!
      const tf = projectIso(wx + 24, wz - 88, 72, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(tf.sx - 12, tf.sy + 6); ctx.lineTo(tf.sx + 2, tf.sy - 38); ctx.lineTo(tf.sx + 20, tf.sy - 36); ctx.lineTo(tf.sx + 14, tf.sy + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#dc2626";
      ctx.beginPath(); ctx.arc(tf.sx + 6, tf.sy - 16, 7, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
      ctx.fillStyle = "#1d4ed8";
      ctx.beginPath(); ctx.arc(tf.sx + 6, tf.sy - 14, 6, 0, Math.PI); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 64, 206, "✈️ SHANGHAI PUDONG INT'L (PVG)");
      return;
    }

    if (style === "beijing_tiananmen") {
      // === BEIJING: TIANANMEN / FORBIDDEN CITY IMPERIAL GATE (CRIMSON WALLS, 5 MARBLE ARCHES & DOUBLE GOLDEN GLAZED EAVES!) ===
      drawIsoTexturedBox(ctx, wx + 2, wz - 84, 0, 124, 72, 68, {
        topMat: "#fef3c7", wallUMat: "#991b1b", wallVMat: "#7f1d1d", shadow: true, relief: false
      }, camX, camZ);
      // 5 White Marble Arched Gateways along Crimson Rostrum!
      for (let i = 0; i < 5; i++) {
        drawArchOpeningU(wx + 12 + i * 21, wz - 11.4, 2, 14, i === 2 ? 32 : 24, "#1e1b18", "#f8fafc", false);
      }
      // White Carved Marble Balustrade + Upper Vermilion Hall
      drawIsoTexturedBox(ctx, wx + 16, wz - 72, 68, 96, 48, 46, {
        topMat: "#ca8a04", wallUMat: "#b91c1c", wallVMat: "#7f1d1d", shadow: false, relief: false
      }, camX, camZ);
      // Double-Tiered Iconic Golden-Yellow Glazed Imperial Hip Roofs with Sweeping Upturned Eaves!
      for (const [ry, rx0, rx1, peak] of [[110, -2, 130, 134], [134, 14, 114, 164]]) {
        const pL = projectIso(wx + rx0, wz - 16, ry, camX, camZ);
        const pR = projectIso(wx + rx1, wz - 16, ry, camX, camZ);
        const pBL = projectIso(wx + rx0 + 10, wz - 78, ry, camX, camZ);
        const pBR = projectIso(wx + rx1 - 10, wz - 78, ry, camX, camZ);
        const pTopL = projectIso(wx + rx0 + 26, wz - 48, peak, camX, camZ);
        const pTopR = projectIso(wx + rx1 - 26, wz - 48, peak, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#eab308"; ctx.strokeStyle = "#854d0e"; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(pL.sx - 6, pL.sy - 3); ctx.lineTo(pR.sx + 6, pR.sy - 3);
        ctx.lineTo(pTopR.sx, pTopR.sy); ctx.lineTo(pTopL.sx, pTopL.sy);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ca8a04";
        ctx.beginPath();
        ctx.moveTo(pBL.sx, pBL.sy); ctx.lineTo(pL.sx - 6, pL.sy - 3);
        ctx.lineTo(pTopL.sx, pTopL.sy);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      // Glowing Red Palace Lanterns
      ctx.save();
      for (const lx of [wx + 24, wx + 104]) {
        const lp = projectIso(lx, wz - 22, 92, camX, camZ);
        ctx.fillStyle = "#ef4444"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(lp.sx, lp.sy, 5.5, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 48, 194, "🏯 TIANANMEN • BEIJING");
      return;
    }

    if (style === "hongkong_boc") {
      // === HONG KONG: I.M. PEI BANK OF CHINA TOWER (4 ICONIC 45°-SLANTED TRIANGULAR GLASS PRISMS + SILVER X-TRUSS & TWIN MASTS!) ===
      const drawBocPrism = (px, pz, s, hLow, hHigh, slopeDir) => {
        // Slanted 45° top corners depending on which bamboo quadrant rises higher!
        const hNW = slopeDir === "nw" || slopeDir === "n" ? hHigh : hLow;
        const hNE = slopeDir === "ne" || slopeDir === "n" || slopeDir === "e" ? hHigh : hLow;
        const hSE = slopeDir === "se" || slopeDir === "e" ? hHigh : hLow;
        const hSW = slopeDir === "sw" ? hHigh : hLow;
        const bNW = projectIso(px, pz, 0, camX, camZ);
        const bSW = projectIso(px, pz + s, 0, camX, camZ);
        const bSE = projectIso(px + s, pz + s, 0, camX, camZ);
        const tNW = projectIso(px, pz, hNW, camX, camZ);
        const tNE = projectIso(px + s, pz, hNE, camX, camZ);
        const tSE = projectIso(px + s, pz + s, hSE, camX, camZ);
        const tSW = projectIso(px, pz + s, hSW, camX, camZ);
        ctx.save();
        // West Shaded Sapphire-Steel Glass Wall (-x)
        ctx.fillStyle = "#162f4f"; ctx.strokeStyle = "#bae6fd"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(bNW.sx, bNW.sy); ctx.lineTo(bSW.sx, bSW.sy); ctx.lineTo(tSW.sx, tSW.sy); ctx.lineTo(tNW.sx, tNW.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Front Sunlit Reflective Silver-Blue Glass Wall (+z)
        const gF = ctx.createLinearGradient(bSW.sx, bSW.sy, tSE.sx, tSE.sy);
        gF.addColorStop(0, "#1e3a5f"); gF.addColorStop(0.55, "#2563eb"); gF.addColorStop(1, "#93c5fd");
        ctx.fillStyle = gF;
        ctx.beginPath(); ctx.moveTo(bSW.sx, bSW.sy); ctx.lineTo(bSE.sx, bSE.sy); ctx.lineTo(tSE.sx, tSE.sy); ctx.lineTo(tSW.sx, tSW.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Iconic 45° Slanted Triangular Glass Roof Plane!
        ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(tNW.sx, tNW.sy); ctx.lineTo(tNE.sx, tNE.sy); ctx.lineTo(tSE.sx, tSE.sy); ctx.lineTo(tSW.sx, tSW.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Signature Glowing Aluminum Diagonal X-Bracing Structural Triangles across Every Tier!
        ctx.strokeStyle = "rgba(240, 249, 255, 0.92)"; ctx.lineWidth = 2.1;
        const tiers = Math.max(2, Math.floor(hLow / 62));
        for (let ti = 0; ti < tiers; ti++) {
          const y0 = (ti * hLow) / tiers;
          const y1 = ((ti + 1) * hLow) / tiers;
          const fBL = projectIso(px, pz + s, y0, camX, camZ);
          const fBR = projectIso(px + s, pz + s, y0, camX, camZ);
          const fTL = projectIso(px, pz + s, y1, camX, camZ);
          const fTR = projectIso(px + s, pz + s, y1, camX, camZ);
          ctx.beginPath();
          ctx.moveTo(fBL.sx, fBL.sy); ctx.lineTo(fTR.sx, fTR.sy);
          ctx.moveTo(fBR.sx, fBR.sy); ctx.lineTo(fTL.sx, fTL.sy);
          ctx.moveTo(fTL.sx, fTL.sy); ctx.lineTo(fTR.sx, fTR.sy);
          ctx.stroke();
          // Also X-brace West wall
          const wBL = projectIso(px, pz, y0, camX, camZ);
          const wTL = projectIso(px, pz, y1, camX, camZ);
          ctx.strokeStyle = "rgba(186, 230, 253, 0.65)"; ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(wBL.sx, wBL.sy); ctx.lineTo(fTL.sx, fTL.sy);
          ctx.moveTo(fBL.sx, fBL.sy); ctx.lineTo(wTL.sx, wTL.sy);
          ctx.stroke();
          ctx.strokeStyle = "rgba(240, 249, 255, 0.92)"; ctx.lineWidth = 2.1;
        }
        ctx.restore();
      };
      // Draw 4 quadrants in exact 45° Iso back-to-front order (NE -> NW -> SE -> SW) with iconic rising 45° slanted roofs!
      drawBocPrism(wx + 58, wz - 88, 38, 256, 304, "ne");
      drawBocPrism(wx + 20, wz - 88, 38, 178, 224, "n");
      drawBocPrism(wx + 58, wz - 50, 38, 198, 248, "e");
      drawBocPrism(wx + 20, wz - 50, 38, 114, 158, "se");
      // Iconic Asymmetric Twin White Rooftop Antenna Masts atop the tallest NE Prism!
      ctx.save();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.6;
      for (const [mx, mz, h0, h1] of [[wx + 76, wz - 72, 294, 356], [wx + 90, wz - 64, 286, 344]]) {
        const m0 = projectIso(mx, mz, h0, camX, camZ);
        const m1 = projectIso(mx, mz, h1, camX, camZ);
        ctx.beginPath(); ctx.moveTo(m0.sx, m0.sy); ctx.lineTo(m1.sx, m1.sy); ctx.stroke();
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 60, wz - 54, 370, "🏙️ BANK OF CHINA • HK");
      return;
    }

    if (style === "tokyo_tower") {
      // === TOKYO: ICONIC 4-LEGGED PARABOLIC RED-AND-WHITE TOKYO TOWER 333m + SHIBUYA NEON TOWER! ===
      const cx = wx + 54, cz = wz - 48;
      // Companion Sleek Shibuya Glass Skyscraper with Neon Kanji Screen (Back-East)
      drawIsoTexturedBox(ctx, wx + 86, wz - 88, 0, 38, 44, 156, { topMat: "#0f172a", wallMat: "modern_glass", windows: true, shadow: true }, camX, camZ);
      const nb = projectIso(wx + 105, wz - 43, 88, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#ec4899"; ctx.strokeStyle = "#fdf2f8"; ctx.lineWidth = 1.4;
      ctx.fillRect(nb.sx - 13, nb.sy - 20, 26, 38); ctx.strokeRect(nb.sx - 13, nb.sy - 20, 26, 38);
      ctx.fillStyle = "#fef08a"; ctx.fillRect(nb.sx - 9, nb.sy - 14, 18, 9);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(nb.sx - 9, nb.sy - 1, 18, 14);
      ctx.restore();

      // True 4-Legged Parabolic International-Orange & White Steel Lattice of Tokyo Tower!
      const ttR = (y) => 36 * Math.pow(1 - Math.min(1, y / 292), 1.38) + 3.2;
      const ttBands = [
        { y0: 0,   y1: 58,  col: "#ea580c" },
        { y0: 58,  y1: 112, col: "#f8fafc" },
        { y0: 112, y1: 164, col: "#ea580c" },
        { y0: 164, y1: 214, col: "#f8fafc" },
        { y0: 214, y1: 266, col: "#ea580c" }
      ];
      ctx.save();
      const legAngs = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
      for (const b of ttBands) {
        const r0 = ttR(b.y0), r1 = ttR(b.y1);
        const pts0 = legAngs.map((a) => projectIso(cx + Math.cos(a) * r0, cz + Math.sin(a) * r0, b.y0, camX, camZ));
        const pts1 = legAngs.map((a) => projectIso(cx + Math.cos(a) * r1, cz + Math.sin(a) * r1, b.y1, camX, camZ));
        ctx.strokeStyle = b.col;
        // 4 Sweeping Parabolic Corner Legs
        ctx.lineWidth = b.y0 < 100 ? 4.4 : 3.2;
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          ctx.moveTo(pts0[i].sx, pts0[i].sy); ctx.lineTo(pts1[i].sx, pts1[i].sy);
        }
        ctx.stroke();
        // Horizontal Perimeter Girder + Dense X-Lattice Bracing between Adjacent Legs!
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const j = (i + 1) % 4;
          ctx.moveTo(pts1[i].sx, pts1[i].sy); ctx.lineTo(pts1[j].sx, pts1[j].sy);
          ctx.moveTo(pts0[i].sx, pts0[i].sy); ctx.lineTo(pts1[j].sx, pts1[j].sy);
          ctx.moveTo(pts0[j].sx, pts0[j].sy); ctx.lineTo(pts1[i].sx, pts1[i].sy);
        }
        ctx.stroke();
      }
      // Graceful Base Arch Under the 4 Legs
      const aL = projectIso(cx - 26, cz + 26, 0, camX, camZ);
      const aR = projectIso(cx + 26, cz + 26, 0, camX, camZ);
      const aM = projectIso(cx, cz + 26, 42, camX, camZ);
      ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(aL.sx, aL.sy); ctx.quadraticCurveTo(aM.sx, aM.sy, aR.sx, aR.sy); ctx.stroke();
      ctx.restore();
      // Main Deck (150m) & Top Deck (250m) Glowing Glass Observation Decks + Red-White Broadcast Spire!
      drawIsoTexturedBox(ctx, cx - 20, cz - 20, 108, 40, 40, 22, { topMat: "#f8fafc", wallUMat: "#ea580c", wallVMat: "#c2410c", shadow: false, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, cx - 18, cz - 18, 114, 36, 36, 9, { topMat: "#38bdf8", wallUMat: "#38bdf8", wallVMat: "#0284c7", shadow: false, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, cx - 12, cz - 12, 208, 24, 24, 16, { topMat: "#f8fafc", wallUMat: "#ea580c", wallVMat: "#c2410c", shadow: false, relief: false }, camX, camZ);
      ctx.save();
      const spA = projectIso(cx, cz, 266, camX, camZ);
      const spMid = projectIso(cx, cz, 294, camX, camZ);
      const spB = projectIso(cx, cz, 326, camX, camZ);
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(spA.sx, spA.sy); ctx.lineTo(spMid.sx, spMid.sy); ctx.stroke();
      ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(spMid.sx, spMid.sy); ctx.lineTo(spB.sx, spB.sy); ctx.stroke();
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(spB.sx, spB.sy, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(cx + 8, cz, 342, "🗼 TOKYO TOWER • SHIBUYA");
      return;
    }

    if (style === "seoul_tower") {
      // === SEOUL: N SEOUL TOWER (3D SHADED CONCRETE SHAFT + MULTI-RING GLOWING OBSERVATORY) + SUNGNYEMUN GATE! ===
      drawIsoTexturedBox(ctx, wx + 6, wz - 68, 0, 84, 52, 42, { topMat: "#475569", wallMat: "masonry_wall", shadow: true, relief: false }, camX, camZ);
      drawArchOpeningU(wx + 34, wz - 15.4, 2, 28, 28, "#0f172a", "#e2e8f0", false);
      // Curved Double-Tiered Korean Traditional Dancheong Tile Roof on Sungnyemun Gate!
      for (const [ry, pad, pk] of [[42, -4, 62], [62, 8, 82]]) {
        const gL = projectIso(wx + 6 + pad, wz - 16, ry, camX, camZ);
        const gR = projectIso(wx + 90 - pad, wz - 16, ry, camX, camZ);
        const gT = projectIso(wx + 48, wz - 42, pk, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#334155"; ctx.strokeStyle = "#15803d"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(gL.sx - 6, gL.sy - 2); ctx.lineTo(gR.sx + 6, gR.sy - 2); ctx.lineTo(gT.sx, gT.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      // 3D Shaded Cylindrical N Seoul Tower Shaft + Iconic Glowing Multi-Ring Observatory Pod!
      const cx = wx + 88, cz = wz - 66;
      const t0 = projectIso(cx, cz, 14, camX, camZ);
      const t1 = projectIso(cx, cz, 218, camX, camZ);
      const tTop = projectIso(cx, cz, 310, camX, camZ);
      ctx.save();
      const sGrad = ctx.createLinearGradient(t0.sx - 8, t0.sy, t0.sx + 8, t0.sy);
      sGrad.addColorStop(0, "#94a3b8"); sGrad.addColorStop(0.5, "#f8fafc"); sGrad.addColorStop(1, "#64748b");
      ctx.fillStyle = sGrad; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(t0.sx - 8, t0.sy); ctx.lineTo(t0.sx + 8, t0.sy); ctx.lineTo(t1.sx + 6, t1.sy); ctx.lineTo(t1.sx - 6, t1.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Multi-tiered octagonal glowing N Seoul Tower observatory pod (blue/magenta Seoul night illumination!)
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.ellipse(t1.sx, t1.sy, 24, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1e293b"; ctx.fillRect(t1.sx - 22, t1.sy - 22, 44, 22); ctx.strokeRect(t1.sx - 22, t1.sy - 22, 44, 22);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(t1.sx - 20, t1.sy - 16, 40, 5);
      ctx.fillStyle = "#ec4899"; ctx.fillRect(t1.sx - 20, t1.sy - 8, 40, 4);
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.ellipse(t1.sx, t1.sy - 22, 22, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Tapered Red-White Lattice Mast
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(t1.sx, t1.sy - 26); ctx.lineTo(tTop.sx, tTop.sy); ctx.stroke();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.8;
      ctx.setLineDash([7, 7]);
      ctx.beginPath(); ctx.moveTo(t1.sx, t1.sy - 26); ctx.lineTo(tTop.sx, tTop.sy); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      drawLandmarkPlaque(wx + 66, wz - 50, 326, "🗼 N SEOUL TOWER • SEOUL");
      return;
    }

    if (style === "singapore_mbs") {
      // === SINGAPORE: MARINA BAY SANDS (3 ICONIC CURVED SLOPING A-FRAME GLASS TOWERS + SWEPT BOAT-HULL SKYPARK & INFINITY POOL + SUPERTREE!) ===
      const drawMbsTower = (tx) => {
        const tz = wz - 56;
        const h = 198;
        ctx.save();
        // Two leaning curved leg blades (South leg curves sharply inward to meet straight North leg — iconic Moshe Safdie card-house silhouette!)
        const pBL = projectIso(tx - 10, tz + 26, 0, camX, camZ);
        const pBR = projectIso(tx + 14, tz + 26, 0, camX, camZ);
        const pBackL = projectIso(tx - 10, tz - 18, 0, camX, camZ);
        const pMidL = projectIso(tx - 8, tz + 14, h * 0.52, camX, camZ);
        const pMidR = projectIso(tx + 14, tz + 14, h * 0.52, camX, camZ);
        const pTL = projectIso(tx - 10, tz - 2, h, camX, camZ);
        const pTR = projectIso(tx + 14, tz - 2, h, camX, camZ);
        const pTBack = projectIso(tx - 10, tz - 18, h, camX, camZ);
        // Shaded West Sloping Side Profile (Shows the unmistakable sweeping inward MBS curve!)
        ctx.fillStyle = "#1e3a5f"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(pBackL.sx, pBackL.sy); ctx.lineTo(pBL.sx, pBL.sy);
        ctx.quadraticCurveTo(pMidL.sx, pMidL.sy, pTL.sx, pTL.sy);
        ctx.lineTo(pTBack.sx, pTBack.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        // Sunlit Curved Front Glass Curtain Wall
        const mg = ctx.createLinearGradient(pBL.sx, pBL.sy, pTR.sx, pTR.sy);
        mg.addColorStop(0, "#1d4ed8"); mg.addColorStop(0.55, "#38bdf8"); mg.addColorStop(1, "#bae6fd");
        ctx.fillStyle = mg; ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(pBL.sx, pBL.sy); ctx.lineTo(pBR.sx, pBR.sy);
        ctx.quadraticCurveTo(pMidR.sx, pMidR.sy, pTR.sx, pTR.sy);
        ctx.lineTo(pTL.sx, pTL.sy);
        ctx.quadraticCurveTo(pMidL.sx, pMidL.sy, pBL.sx, pBL.sy);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Fine horizontal hotel balcony ribbons aligned pixel-exactly to the quadratic Bézier wall curve
        ctx.strokeStyle = "rgba(15, 23, 42, 0.36)"; ctx.lineWidth = 1.0;
        for (let fi = 1; fi <= 9; fi++) {
          const f = fi / 10;
          const om = 1 - f;
          const zCur = tz + om * om * 26 + 2 * om * f * 14 + f * f * -2;
          const yCur = 2 * om * f * (h * 0.52) + f * f * h;
          const l0 = projectIso(tx - 10, zCur, yCur, camX, camZ);
          const l1 = projectIso(tx + 14, zCur, yCur, camX, camZ);
          ctx.beginPath(); ctx.moveTo(l0.sx, l0.sy); ctx.lineTo(l1.sx, l1.sy); ctx.stroke();
        }
        ctx.restore();
      };
      // Draw 3 Towers Back-to-Front (+wx East first, -wx West last!)
      for (const tx of [wx + 94, wx + 54, wx + 14]) drawMbsTower(tx);

      // Iconic Curved Cantilevered Boat-Hull Sands SkyPark Deck + Glowing Azure Infinity Pool & Palm Oasis!
      ctx.save();
      const sStern = projectIso(wx + 124, wz - 66, 200, camX, camZ);
      const sMidN = projectIso(wx + 56, wz - 76, 200, camX, camZ);
      const sMidS = projectIso(wx + 56, wz - 42, 200, camX, camZ);
      const sBow = projectIso(wx - 28, wz - 58, 206, camX, camZ); // Iconic sweeping cantilevered prow!
      // Metallic underside hull
      ctx.fillStyle = "#64748b"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sBow.sx, sBow.sy + 6);
      ctx.quadraticCurveTo(sMidS.sx, sMidS.sy + 14, sStern.sx, sStern.sy + 10);
      ctx.lineTo(sStern.sx, sStern.sy);
      ctx.quadraticCurveTo(sMidS.sx, sMidS.sy + 4, sBow.sx, sBow.sy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Gleaming White Curved Boat-Deck Top
      ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sBow.sx, sBow.sy);
      ctx.quadraticCurveTo(sMidN.sx, sMidN.sy - 4, sStern.sx, sStern.sy);
      ctx.quadraticCurveTo(sMidS.sx, sMidS.sy + 4, sBow.sx, sBow.sy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Glowing Turquoise Infinity Pool Ribbon along the Deck!
      ctx.strokeStyle = "#0ea5e9"; ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(sBow.sx + 24, sBow.sy - 1);
      ctx.quadraticCurveTo((sMidN.sx + sMidS.sx) * 0.5, (sMidN.sy + sMidS.sy) * 0.5, sStern.sx - 18, sStern.sy);
      ctx.stroke();
      ctx.strokeStyle = "#7dd3fc"; ctx.lineWidth = 2.4; ctx.stroke();
      // Miniature lush rooftop palms on SkyPark
      ctx.fillStyle = "#16a34a";
      for (const frac of [0.28, 0.52, 0.76]) {
        const px = sBow.sx + (sStern.sx - sBow.sx) * frac;
        const py = sBow.sy + (sStern.sy - sBow.sy) * frac - 4;
        ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
      }
      // Glowing Neon-Magenta Gardens by the Bay Supertree beside MBS!
      const stB = projectIso(wx + 128, wz - 20, 0, camX, camZ);
      const stT = projectIso(wx + 128, wz - 20, 96, camX, camZ);
      ctx.strokeStyle = "#9333ea"; ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.moveTo(stB.sx, stB.sy); ctx.lineTo(stT.sx, stT.sy); ctx.stroke();
      ctx.fillStyle = "rgba(168, 85, 247, 0.85)"; ctx.strokeStyle = "#f0abfc"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(stT.sx, stT.sy, 26, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 56, wz - 56, 242, "🛳️ MARINA BAY SANDS • SG");
      return;
    }

    if (style === "sydney_opera") {
      // === SYDNEY: SYDNEY OPERA HOUSE (LAYERED RIBBED WHITE CERAMIC SHELL VAULTS + BRONZE GLASS FANS ON GRANITE PODIUM!) ===
      drawIsoTexturedBox(ctx, wx - 16, wz - 58, -4, 162, 86, 22, {
        topMat: "#e7e5e4", wallUMat: "#a8a29e", wallVMat: "#78716c", shadow: true, relief: false
      }, camX, camZ);
      const drawSail = (sx, sz, sw, sh, lean, shade) => {
        const pA = projectIso(sx, sz, 18, camX, camZ);
        const pB = projectIso(sx + sw, sz, 18, camX, camZ);
        const pT = projectIso(sx + sw * lean, sz - 12, 18 + sh, camX, camZ);
        ctx.save();
        const sg = ctx.createLinearGradient(pA.sx, pT.sy, pB.sx, pA.sy);
        sg.addColorStop(0, shade ? "#e2e8f0" : "#ffffff");
        sg.addColorStop(0.65, shade ? "#cbd5e1" : "#f5f0e6");
        sg.addColorStop(1, "#94a3b8");
        ctx.fillStyle = sg; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pA.sx, pA.sy);
        ctx.quadraticCurveTo(pA.sx - 10, (pA.sy + pT.sy) * 0.42, pT.sx, pT.sy);
        ctx.quadraticCurveTo(pB.sx + 8, (pB.sy + pT.sy) * 0.56, pB.sx, pB.sy);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Precast concrete radial shell ribs!
        ctx.strokeStyle = "rgba(100, 116, 139, 0.32)"; ctx.lineWidth = 1.0;
        for (const f of [0.28, 0.52, 0.74]) {
          const rx = pA.sx + (pB.sx - pA.sx) * f;
          const ry = pA.sy + (pB.sy - pA.sy) * f;
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.quadraticCurveTo((rx + pT.sx) * 0.5 - 3, (ry + pT.sy) * 0.5, pT.sx, pT.sy); ctx.stroke();
        }
        // Iconic Bronze-Amber Glass Curtain Wall Fan Under the Vault Arch!
        ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#d97706"; ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(pA.sx + 5, pA.sy); ctx.lineTo(pB.sx - 5, pB.sy);
        ctx.lineTo((pA.sx + pB.sx) * 0.5, pA.sy - sh * 0.36);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      };
      // Rear nested secondary shells (slightly shaded) + soaring primary concert hall sails!
      drawSail(wx - 8, wz - 24, 38, 60, 0.22, true);
      drawSail(wx + 18, wz - 22, 48, 86, 0.28, true);
      drawSail(wx + 56, wz - 20, 52, 98, 0.32, true);
      drawSail(wx + 0, wz - 12, 44, 76, 0.25, false);
      drawSail(wx + 28, wz - 10, 54, 108, 0.32, false);
      drawSail(wx + 66, wz - 8, 56, 118, 0.36, false);
      drawSail(wx + 104, wz - 12, 36, 72, 0.72, false);
      drawLandmarkPlaque(wx + 66, wz - 18, 156, "🎭 SYDNEY OPERA HOUSE");
      return;
    }

    if (style === "auckland_sky") {
      // === AUCKLAND: ICONIC SKY TOWER (3D SHADED FLUTED CONCRETE SHAFT + TIERED SKY-POD & RED-WHITE MAST!) ===
      const cx = wx + 60, cz = wz - 46;
      drawIsoTexturedBox(ctx, cx - 26, cz - 26, 0, 52, 52, 24, { topMat: "#cbd5e1", wallMat: "zurich_limestone", shadow: true, relief: false }, camX, camZ);
      const b0 = projectIso(cx, cz, 22, camX, camZ);
      const b1 = projectIso(cx, cz, 218, camX, camZ);
      const bTop = projectIso(cx, cz, 314, camX, camZ);
      ctx.save();
      const sg = ctx.createLinearGradient(b0.sx - 9, b0.sy, b0.sx + 9, b0.sy);
      sg.addColorStop(0, "#94a3b8"); sg.addColorStop(0.5, "#f8fafc"); sg.addColorStop(1, "#64748b");
      ctx.fillStyle = sg; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(b0.sx - 10, b0.sy); ctx.lineTo(b0.sx + 10, b0.sy); ctx.lineTo(b1.sx + 6, b1.sy); ctx.lineTo(b1.sx - 6, b1.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Signature Auckland Multi-Tier Glass Sky-Pod + Orbit Restaurant Rim
      ctx.fillStyle = "#0ea5e9"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(b1.sx, b1.sy + 4, 24, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e2e8f0"; ctx.fillRect(b1.sx - 20, b1.sy - 12, 40, 14); ctx.strokeRect(b1.sx - 20, b1.sy - 12, 40, 14);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(b1.sx - 18, b1.sy - 9, 36, 7);
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath(); ctx.ellipse(b1.sx, b1.sy - 14, 16, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(b1.sx, b1.sy - 20); ctx.lineTo(bTop.sx, bTop.sy); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(cx, cz, 330, "🗼 SKY TOWER • AUCKLAND");
      return;
    }

    if (style === "dubai_burj") {
      // === DUBAI: BURJ KHALIFA 828m (WORLD'S TALLEST! TRUE 3-LOBED SPIRALING Y-SHAPED TUBULAR SETBACK SPIRE + BURJ AL ARAB SAIL!) ===
      const cx = wx + 56, cz = wz - 52;
      // Companion Miniature Burj Al Arab Sail Accent (Back-East!)
      const ba0 = projectIso(wx + 106, wz - 84, 0, camX, camZ);
      const baT = projectIso(wx + 106, wz - 84, 134, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ba0.sx - 12, ba0.sy); ctx.quadraticCurveTo(ba0.sx - 28, (ba0.sy + baT.sy) * 0.5, baT.sx, baT.sy);
      ctx.lineTo(ba0.sx + 8, ba0.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Draw Burj Khalifa's Iconic 3 Spiraling Y-Shaped Buttress Wings + Central Hexagonal Core Spire!
      const drawSilverTube = (tx, tz, rad, y0, y1) => {
        const b = projectIso(tx, tz, y0, camX, camZ);
        const t = projectIso(tx, tz, y1, camX, camZ);
        ctx.save();
        const g = ctx.createLinearGradient(b.sx - rad, b.sy, b.sx + rad, b.sy);
        g.addColorStop(0, "#475569"); g.addColorStop(0.32, "#cbd5e1"); g.addColorStop(0.62, "#f8fafc"); g.addColorStop(0.85, "#93c5fd"); g.addColorStop(1, "#334155");
        ctx.fillStyle = g; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.ellipse(b.sx, b.sy, rad, rad * 0.45, 0, 0, Math.PI);
        ctx.lineTo(t.sx - rad * 0.88, t.sy);
        ctx.ellipse(t.sx, t.sy, rad * 0.88, rad * 0.4, 0, Math.PI, Math.PI * 2, true);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Reflective champagne-silver horizontal mechanical bands
        ctx.strokeStyle = "rgba(255, 255, 255, 0.48)"; ctx.lineWidth = 0.9;
        for (let y = y0 + 18; y < y1 - 6; y += 18) {
          const p = projectIso(tx, tz, y, camX, camZ);
          const rr = rad * (1 - 0.12 * ((y - y0) / Math.max(1, y1 - y0)));
          ctx.beginPath(); ctx.ellipse(p.sx, p.sy, rr, rr * 0.4, 0, 0, Math.PI); ctx.stroke();
        }
        // Gleaming top crown cap
        ctx.fillStyle = "#e0f2fe";
        ctx.beginPath(); ctx.ellipse(t.sx, t.sy, rad * 0.88, rad * 0.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      };
      // Spiraling Y-wing setbacks sorted strictly by exact 45° Iso Painter's Depth, followed by upper stacked core needle!
      const baseLobes = [
        [cx + 22, cz - 18, 13, 0, 108],
        [cx - 24, cz - 16, 13, 0, 134],
        [cx + 15, cz - 11, 12, 0, 174],
        [cx - 16, cz - 10, 12, 0, 206],
        [cx + 6,  cz + 18, 13, 0, 152],
        [cx + 8,  cz - 4,  11, 0, 246],
        [cx - 8,  cz + 6,  11, 0, 274],
        [cx + 2,  cz + 9,  10, 0, 224],
        [cx,      cz,      12, 0, 316]
      ];
      baseLobes.sort((a, b) => getIsoDepth(a[0], a[1]) - getIsoDepth(b[0], b[1]));
      for (const [lx, lz, lr, ly0, ly1] of baseLobes) drawSilverTube(lx, lz, lr, ly0, ly1);
      drawSilverTube(cx, cz, 8, 316, 356);
      drawSilverTube(cx, cz, 4.5, 356, 384);
      // Iconic 828m Telescoping Stainless Spire Needle + Pulsing Golden-White Aviation Beacon!
      const pA = projectIso(cx, cz, 382, camX, camZ);
      const pB = projectIso(cx, cz, 426, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(pA.sx, pA.sy); ctx.lineTo(pB.sx, pB.sy); ctx.stroke();
      const bg = 0.55 + Math.sin((time || 0) * 0.01) * 0.45;
      ctx.fillStyle = `rgba(253, 224, 71, ${bg.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(pB.sx, pB.sy, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(pB.sx, pB.sy, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(cx, cz, 440, "🏙️ BURJ KHALIFA 828m • DUBAI");
      return;
    }

    if (style === "nyc_empire") {
      // === NEW YORK: EMPIRE STATE BUILDING 443m (ART DECO FLUTED INDIANA LIMESTONE TIERS + SILVER MOORING MAST & SPIRE!) ===
      const cx = wx + 58, cz = wz - 48;
      const drawArtDecoTier = (w, d, y0, h, isShad) => {
        drawIsoTexturedBox(ctx, cx - w * 0.5, cz - d * 0.5, y0, w, d, h, {
          topMat: "#e2e8f0", wallUMat: "#d6cfc0", wallVMat: "#a89f8d", strokeU: "#64748b", strokeV: "#475569", windows: false, shadow: isShad, relief: false
        }, camX, camZ);
        // Authentic Empire State Vertical Limestone Piers + Recessed Chrome-Steel Spandrel Window Strips!
        ctx.save();
        const cols = Math.max(3, Math.floor(w / 10));
        for (let ci = 0; ci < cols; ci++) {
          const sx0 = cx - w * 0.5 + 3 + (ci * (w - 6)) / cols;
          const sx1 = sx0 + ((w - 6) / cols) * 0.52;
          const a = projectIso(sx0, cz + d * 0.5 + 0.5, y0 + 4, camX, camZ);
          const b = projectIso(sx1, cz + d * 0.5 + 0.5, y0 + 4, camX, camZ);
          const c = projectIso(sx1, cz + d * 0.5 + 0.5, y0 + h - 4, camX, camZ);
          const dP = projectIso(sx0, cz + d * 0.5 + 0.5, y0 + h - 4, camX, camZ);
          ctx.fillStyle = "#334155";
          ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.lineTo(c.sx, c.sy); ctx.lineTo(dP.sx, dP.sy); ctx.closePath(); ctx.fill();
        }
        // Horizontal limestone setback cornice highlight
        const rL = projectIso(cx - w * 0.5, cz + d * 0.5 + 0.5, y0 + h - 1, camX, camZ);
        const rR = projectIso(cx + w * 0.5, cz + d * 0.5 + 0.5, y0 + h - 1, camX, camZ);
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(rL.sx, rL.sy); ctx.lineTo(rR.sx, rR.sy); ctx.stroke();
        ctx.restore();
      };
      drawArtDecoTier(78, 66, 0,   64, true);   // 5th Ave Podium
      drawArtDecoTier(54, 48, 64,  124, false); // Main Art Deco Shaft
      drawArtDecoTier(38, 36, 188, 38, false);  // Upper Setback
      drawArtDecoTier(24, 24, 226, 26, false);  // 86th Floor Observatory Deck
      // Iconic Rounded Silver-Aluminum 102F Dirigible Mooring Mast + Lit Crown + Broadcast Spire!
      const m0 = projectIso(cx, cz, 252, camX, camZ);
      const m1 = projectIso(cx, cz, 294, camX, camZ);
      const spB = projectIso(cx, cz, 354, camX, camZ);
      ctx.save();
      const mg = ctx.createLinearGradient(m0.sx - 9, m0.sy, m0.sx + 9, m0.sy);
      mg.addColorStop(0, "#94a3b8"); mg.addColorStop(0.5, "#f8fafc"); mg.addColorStop(1, "#64748b");
      ctx.fillStyle = mg; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(m0.sx - 9, m0.sy); ctx.lineTo(m0.sx + 9, m0.sy); ctx.lineTo(m1.sx + 6, m1.sy); ctx.lineTo(m1.sx - 6, m1.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(m1.sx, m1.sy - 2, 6, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(m1.sx, m1.sy - 7); ctx.lineTo(spB.sx, spB.sy); ctx.stroke();
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(spB.sx, spB.sy, 3.6, 0, Math.PI * 2); ctx.fill();
      // Times Square Vibrant Neon LED Billboard on 5th Ave Podium!
      const ts = projectIso(cx + 14, cz + 34, 30, camX, camZ);
      ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.2;
      ctx.fillRect(ts.sx - 18, ts.sy - 14, 36, 20); ctx.strokeRect(ts.sx - 18, ts.sy - 14, 36, 20);
      ctx.fillStyle = "#facc15"; ctx.fillRect(ts.sx - 14, ts.sy - 10, 28, 6);
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(ts.sx - 14, ts.sy - 1, 28, 5);
      ctx.restore();
      drawLandmarkPlaque(cx, cz, 370, "🗽 EMPIRE STATE • NYC");
      return;
    }

    if (style === "toronto_cn") {
      // === TORONTO: CN TOWER 553m (3D FLUTED Y-RIBBED CONCRETE SHAFT + MAIN SKYPOD DONUT + UPPER SPACE DECK + RED-WHITE ANTENNA!) ===
      const cx = wx + 60, cz = wz - 46;
      const b0 = projectIso(cx, cz, 0, camX, camZ);
      const pod = projectIso(cx, cz, 218, camX, camZ);
      const spacePod = projectIso(cx, cz, 268, camX, camZ);
      const tip = projectIso(cx, cz, 336, camX, camZ);
      ctx.save();
      const sg = ctx.createLinearGradient(b0.sx - 18, b0.sy, b0.sx + 18, b0.sy);
      sg.addColorStop(0, "#94a3b8"); sg.addColorStop(0.45, "#f1f5f9"); sg.addColorStop(1, "#64748b");
      ctx.fillStyle = sg; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(b0.sx - 19, b0.sy); ctx.lineTo(b0.sx + 19, b0.sy);
      ctx.lineTo(pod.sx + 6.5, pod.sy); ctx.lineTo(pod.sx - 6.5, pod.sy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Signature vertical glass elevator spine running straight up the CN Tower shaft!
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(b0.sx, b0.sy - 4); ctx.lineTo(pod.sx, pod.sy + 6); ctx.stroke();
      // Iconic Multi-Story Circular SkyPod Donut Observatory + 360 Restaurant
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(pod.sx, pod.sy + 4, 28, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0ea5e9";
      ctx.beginPath(); ctx.ellipse(pod.sx, pod.sy, 26, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath(); ctx.ellipse(pod.sx, pod.sy - 6, 20, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Upper Concrete Neck -> Space Deck Mini-Pod -> Broadcast Spire!
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.moveTo(pod.sx, pod.sy - 10); ctx.lineTo(spacePod.sx, spacePod.sy); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(spacePod.sx, spacePod.sy, 11, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(spacePod.sx, spacePod.sy - 4); ctx.lineTo(tip.sx, tip.sy); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(cx, cz, 352, "🗼 CN TOWER • TORONTO");
      return;
    }

    if (style === "vancouver_sails") {
      // === VANCOUVER: CANADA PLACE FIVE WHITE ROOFTOP SAILS OVER BURRARD INLET! ===
      drawIsoTexturedBox(ctx, wx - 14, wz - 54, -4, 162, 80, 24, {
        topMat: "#e2e8f0", wallUMat: "#38bdf8", wallVMat: "#0284c7", shadow: true, relief: false
      }, camX, camZ);
      for (let i = 0; i < 5; i++) {
        const sx = wx - 4 + i * 28;
        const pL = projectIso(sx, wz - 14, 20, camX, camZ);
        const pR = projectIso(sx + 26, wz - 14, 20, camX, camZ);
        const pT = projectIso(sx + 13, wz - 22, 86, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pL.sx, pL.sy);
        ctx.quadraticCurveTo(pL.sx + 4, (pL.sy + pT.sy) * 0.55, pT.sx, pT.sy);
        ctx.quadraticCurveTo(pR.sx - 4, (pR.sy + pT.sy) * 0.55, pR.sx, pR.sy);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      drawLandmarkPlaque(wx + 66, wz - 18, 128, "⛵ CANADA PLACE • VANCOUVER");
      return;
    }

    if (style === "paris_eiffel") {
      // === PARIS: ICONIC TOUR EIFFEL 330m (TRUE 4-LEGGED PARABOLIC WROUGHT-IRON LATTICE, BASE ARCHES, 1ST/2ND DECKS & GOLDEN SUMMIT!) ===
      const cx = wx + 60, cz = wz - 46;
      const efR = (y) => 42 * Math.pow(1 - Math.min(1, y / 298), 1.62) + 3.0;
      const legAngs = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
      const tiers = [0, 36, 72, 108, 144, 192, 240, 288];
      ctx.save();
      // Ground shadow
      const sh = projectIso(cx + 8, cz + 8, 0, camX, camZ);
      ctx.fillStyle = "rgba(9, 13, 22, 0.28)";
      ctx.beginPath(); ctx.ellipse(sh.sx, sh.sy, 46, 22, 0, 0, Math.PI * 2); ctx.fill();
      // 4 Curved Sweeping Wrought-Iron Lattice Legs & Cross-Bracing Web!
      for (let ti = 0; ti < tiers.length - 1; ti++) {
        const y0 = tiers[ti], y1 = tiers[ti + 1];
        const r0 = efR(y0), r1 = efR(y1);
        const p0 = legAngs.map((a) => projectIso(cx + Math.cos(a) * r0, cz + Math.sin(a) * r0, y0, camX, camZ));
        const p1 = legAngs.map((a) => projectIso(cx + Math.cos(a) * r1, cz + Math.sin(a) * r1, y1, camX, camZ));
        ctx.strokeStyle = ti < 2 ? "#6b4f35" : "#8b6642";
        ctx.lineWidth = ti < 2 ? 5.2 : ti < 4 ? 3.8 : 2.6;
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          ctx.moveTo(p0[i].sx, p0[i].sy); ctx.lineTo(p1[i].sx, p1[i].sy);
        }
        ctx.stroke();
        // Intricate wrought-iron X-truss cross-bracing!
        ctx.strokeStyle = "#a37b52";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const j = (i + 1) % 4;
          ctx.moveTo(p0[i].sx, p0[i].sy); ctx.lineTo(p1[j].sx, p1[j].sy);
          ctx.moveTo(p0[j].sx, p0[j].sy); ctx.lineTo(p1[i].sx, p1[i].sy);
        }
        ctx.stroke();
      }
      // Signature Parisian Semi-Circular Ornamental Iron Base Arches!
      for (const [a0, a1] of [[0, 1], [1, 2]]) {
        const b0 = projectIso(cx + Math.cos(legAngs[a0]) * 38, cz + Math.sin(legAngs[a0]) * 38, 12, camX, camZ);
        const b1 = projectIso(cx + Math.cos(legAngs[a1]) * 38, cz + Math.sin(legAngs[a1]) * 38, 12, camX, camZ);
        const mid = projectIso(cx + (Math.cos(legAngs[a0]) + Math.cos(legAngs[a1])) * 16, cz + (Math.sin(legAngs[a0]) + Math.sin(legAngs[a1])) * 16, 60, camX, camZ);
        ctx.strokeStyle = "#8b6642"; ctx.lineWidth = 4.0;
        ctx.beginPath(); ctx.moveTo(b0.sx, b0.sy); ctx.quadraticCurveTo(mid.sx, mid.sy, b1.sx, b1.sy); ctx.stroke();
      }
      // 1st & 2nd Viewing Platforms + Summit Cupola + Antenna & Champagne Sparkle!
      for (const [py, ps, ph] of [[72, 42, 10], [142, 26, 9], [284, 12, 10]]) {
        drawIsoTexturedBox(ctx, cx - ps * 0.5, cz - ps * 0.5, py, ps, ps, ph, {
          topMat: "#a37b52", wallUMat: "#6b4f35", wallVMat: "#4a3522", strokeU: "#d4a373", strokeV: "#785a3a", shadow: false, relief: false
        }, camX, camZ);
      }
      const pTop = projectIso(cx, cz, 294, camX, camZ);
      const pTip = projectIso(cx, cz, 330, camX, camZ);
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(pTop.sx, pTop.sy); ctx.lineTo(pTip.sx, pTip.sy); ctx.stroke();
      const spk = 0.55 + Math.sin((time || 0) * 0.012) * 0.45;
      ctx.fillStyle = `rgba(254, 240, 138, ${spk.toFixed(2)})`;
      ctx.beginPath(); ctx.arc(pTip.sx, pTip.sy, 5.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(cx, cz, 346, "🗼 TOUR EIFFEL • PARIS");
      return;
    }

    if (style === "london_bigben") {
      // === LONDON: BIG BEN / ELIZABETH TOWER (PERPENDICULAR GOTHIC FLUTED LIMESTONE + 4 GILDED CLOCK FACES + CAST-IRON SPIRE!) ===
      const tx = wx + 44, tz = wz - 72;
      // Companion Palace of Westminster Gothic Wing with Pointed Lancet Windows
      drawIsoTexturedBox(ctx, wx + 2, wz - 68, 0, 48, 52, 92, {
        topMat: "slate_roof", wallMat: "bern_sandstone", roofStyle: "gable", roofMat: "slate_roof", windows: false, shadow: true
      }, camX, camZ);
      for (let wi = 0; wi < 3; wi++) {
        drawArchOpeningU(wx + 8 + wi * 13, wz - 15.4, 26, 8, 44, "#1e293b", "#f5f0e6", true);
      }
      // Tall Elizabeth Tower Fluted Gothic Sandstone Shaft (ZERO cottage windows!)
      drawIsoTexturedBox(ctx, tx, tz, 0, 54, 54, 178, { topMat: "#d6c8a8", wallMat: "zurich_limestone", windows: false, shadow: true }, camX, camZ);
      // Perpendicular Gothic Vertical Stone Mullions & Recessed Lancet Tracery Bays
      ctx.save();
      for (let gi = 0; gi < 5; gi++) {
        const gx = tx + 6 + gi * 10;
        const p0 = projectIso(gx, tz + 54.5, 18, camX, camZ);
        const p1 = projectIso(gx, tz + 54.5, 168, camX, camZ);
        ctx.strokeStyle = gi % 2 === 0 ? "#f5f0e6" : "#475569";
        ctx.lineWidth = gi % 2 === 0 ? 1.8 : 2.2;
        ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.stroke();
      }
      ctx.restore();
      // Ornate Gilded Clock Belfry Tier + Iconic Illuminated Golden Big Ben Clock Faces (Front + West!)
      drawIsoTexturedBox(ctx, tx - 3, tz - 3, 178, 60, 60, 48, { topMat: "#1e293b", wallUMat: "#e7dbc0", wallVMat: "#c2b393", strokeU: "#ca8a04", strokeV: "#92400e", shadow: false, relief: false }, camX, camZ);
      const cf = projectIso(tx + 27, tz + 57.5, 202, camX, camZ);
      const cfW = projectIso(tx - 3.5, tz + 27, 202, camX, camZ);
      ctx.save();
      for (const [pt, rx, ry] of [[cf, 16, 16], [cfW, 9, 15]]) {
        ctx.fillStyle = "#fef9c3"; ctx.strokeStyle = "#b45309"; ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.ellipse(pt.sx, pt.sy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(pt.sx, pt.sy); ctx.lineTo(pt.sx, pt.sy - ry * 0.65); ctx.moveTo(pt.sx, pt.sy); ctx.lineTo(pt.sx + rx * 0.45, pt.sy + 2); ctx.stroke();
      }
      // Ornate Cast-Iron Slate-Teal Gothic Spire + Belfry Lantern + Golden Finial Orb!
      const sL = projectIso(tx - 4, tz + 58, 226, camX, camZ);
      const sR = projectIso(tx + 58, tz - 2, 226, camX, camZ);
      const sM = projectIso(tx + 27, tz + 27, 264, camX, camZ);
      const sT = projectIso(tx + 27, tz + 27, 322, camX, camZ);
      ctx.fillStyle = "#1e3a4c"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(sL.sx, sL.sy); ctx.lineTo(sM.sx - 12, sM.sy); ctx.lineTo(sT.sx, sT.sy); ctx.lineTo(sM.sx + 12, sM.sy); ctx.lineTo(sR.sx, sR.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Golden Ayrton Light & Finial
      ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(sT.sx, sT.sy - 3, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(tx + 27, tz + 27, 338, "🕰️ BIG BEN • LONDON");
      return;
    }

    if (style === "munich_frauenkirche") {
      // === MUNICH: FRAUENKIRCHE (TWIN RED-BRICK BAVARIAN TOWERS WITH ICONIC VERDIGRIS GREEN ONION DOMES!) ===
      drawIsoTexturedBox(ctx, wx + 18, wz - 84, 0, 84, 62, 118, {
        topMat: "terracotta_roof", wallMat: "red_brick", roofStyle: "gable", roofMat: "terracotta_roof", roofH: 38, shadow: true
      }, camX, camZ);
      for (const tx of [wx + 76, wx + 4]) {
        drawIsoTexturedBox(ctx, tx, wz - 60, 0, 44, 44, 194, { topMat: "#991b1b", wallMat: "red_brick", windows: false, shadow: true }, camX, camZ);
        const dp = projectIso(tx + 22, wz - 38, 194, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#065f46"; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(dp.sx - 20, dp.sy + 2);
        ctx.bezierCurveTo(dp.sx - 28, dp.sy - 24, dp.sx - 12, dp.sy - 44, dp.sx, dp.sy - 56);
        ctx.bezierCurveTo(dp.sx + 12, dp.sy - 44, dp.sx + 28, dp.sy - 24, dp.sx + 20, dp.sy + 2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      drawLandmarkPlaque(wx + 60, wz - 46, 266, "⛪ FRAUENKIRCHE • MUNICH");
      return;
    }

    if (style === "berlin_brandenburg") {
      // === BERLIN: BRANDENBURGER TOR (6 FLUTED DORIC COLUMNS + ATTIC + SCULPTED QUADRIGA CHARIOT) + GEODESIC FERNSEHTURM SPHERE! ===
      // Companion Fernsehturm 368m TV Tower rising behind with gleaming faceted disco-ball sphere!
      const tvB = projectIso(wx + 106, wz - 84, 0, camX, camZ);
      const tvS = projectIso(wx + 106, wz - 84, 232, camX, camZ);
      const tvT = projectIso(wx + 106, wz - 84, 308, camX, camZ);
      ctx.save();
      const sg = ctx.createLinearGradient(tvB.sx - 6, tvB.sy, tvB.sx + 6, tvB.sy);
      sg.addColorStop(0, "#94a3b8"); sg.addColorStop(0.5, "#f8fafc"); sg.addColorStop(1, "#64748b");
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.moveTo(tvB.sx - 6, tvB.sy); ctx.lineTo(tvB.sx + 6, tvB.sy); ctx.lineTo(tvS.sx + 3.5, tvS.sy); ctx.lineTo(tvS.sx - 3.5, tvS.sy); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(tvS.sx, tvS.sy - 14); ctx.lineTo(tvT.sx, tvT.sy); ctx.stroke();
      const spg = ctx.createRadialGradient(tvS.sx - 5, tvS.sy - 5, 2, tvS.sx, tvS.sy, 16);
      spg.addColorStop(0, "#ffffff"); spg.addColorStop(0.55, "#cbd5e1"); spg.addColorStop(1, "#475569");
      ctx.fillStyle = spg; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(tvS.sx, tvS.sy, 15.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Iconic reflective sun-cross glint on Berlin Fernsehturm sphere!
      ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(tvS.sx - 6, tvS.sy - 4); ctx.lineTo(tvS.sx + 4, tvS.sy - 4); ctx.moveTo(tvS.sx - 1, tvS.sy - 9); ctx.lineTo(tvS.sx - 1, tvS.sy + 1); ctx.stroke();
      ctx.restore();
      // Brandenburg Gate 6 Doric Sandstone Columns + Grand Entablature + Sculpted Attic & Copper-Green Quadriga!
      for (let i = 0; i < 6; i++) {
        drawIsoTexturedBox(ctx, wx + 6 + i * 20, wz - 42, 0, 11, 22, 74, { topMat: "#e7dbc0", wallMat: "zurich_limestone", shadow: true, relief: false }, camX, camZ);
      }
      drawIsoTexturedBox(ctx, wx + 2, wz - 46, 74, 120, 30, 24, { topMat: "#d6c8a8", wallMat: "zurich_limestone", shadow: false, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 32, wz - 42, 98, 60, 22, 16, { topMat: "#e7dbc0", wallMat: "zurich_limestone", shadow: false, relief: false }, camX, camZ);
      // Iconic Copper-Green Quadriga Chariot with 4 Galloping Horses & Winged Victoria!
      const qp = projectIso(wx + 62, wz - 31, 116, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#15803d"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.3;
      for (const hx of [-14, -5, 5, 14]) {
        ctx.beginPath(); ctx.ellipse(qp.sx + hx, qp.sy - 5, 4.5, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = "#047857";
      ctx.fillRect(qp.sx - 10, qp.sy - 16, 20, 10); ctx.strokeRect(qp.sx - 10, qp.sy - 16, 20, 10);
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(qp.sx, qp.sy - 22, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 46, 322, "🏛️ BRANDENBURGER TOR • BERLIN");
      return;
    }

    if (style === "vienna_stephansdom") {
      // === VIENNA: STEPHANSDOM (SOARING GOTHIC SOUTH SPIRE + COLORFUL DIAMOND-CHEVRON GLAZED TILE ROOF!) ===
      drawIsoTexturedBox(ctx, wx + 6, wz - 78, 0, 74, 58, 102, {
        topMat: "#15803d", wallMat: "zurich_limestone", roofStyle: "gable", roofMat: "#15803d", roofH: 52, shadow: true
      }, camX, camZ);
      // Iconic Colorful Diamond Mosaic Tiles on Nave Roof!
      const rp = projectIso(wx + 42, wz - 48, 128, camX, camZ);
      ctx.save();
      for (let i = -2; i <= 2; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#facc15" : "#f8fafc";
        ctx.beginPath(); ctx.moveTo(rp.sx + i * 10, rp.sy - 7); ctx.lineTo(rp.sx + i * 10 + 5, rp.sy); ctx.lineTo(rp.sx + i * 10, rp.sy + 7); ctx.lineTo(rp.sx + i * 10 - 5, rp.sy); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      // Soaring Gothic Limestone Steffl South Tower Spire
      drawIsoTexturedBox(ctx, wx + 78, wz - 68, 0, 42, 42, 168, { topMat: "#d6d3d1", wallMat: "zurich_limestone", shadow: true, relief: false }, camX, camZ);
      const tL = projectIso(wx + 80, wz - 26, 168, camX, camZ);
      const tR = projectIso(wx + 120, wz - 66, 168, camX, camZ);
      const tTop = projectIso(wx + 99, wz - 47, 294, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(tL.sx, tL.sy); ctx.lineTo(tTop.sx, tTop.sy); ctx.lineTo(tR.sx, tR.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 66, wz - 48, 310, "⛪ STEPHANSDOM • VIENNA");
      return;
    }

    if (style === "rome_colosseum") {
      // === ROME: THE COLOSSEUM (OPEN 3D ELLIPTICAL TRAVERTINE AMPHITHEATRE: TALL 4-STORY NORTH OUTER WALL + STEPPED RUINED SOUTH WALL!) ===
      const cx = wx + 64, cz = wz - 48;
      // 1) Back-North Intact 4-Story Outer Wall rising behind the open arena bowl!
      const backB = projectIso(cx, cz, 26, camX, camZ);
      const backT = projectIso(cx, cz, 134, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#c29d6d"; ctx.strokeStyle = "#5c4028"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(backB.sx, backB.sy, 60, 25, 0, Math.PI, Math.PI * 2);
      ctx.lineTo(backT.sx + 60, backT.sy);
      ctx.ellipse(backT.sx, backT.sy, 60, 25, 0, Math.PI * 2, Math.PI, true);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Open sandy-ochre amphitheatre interior floor visible inside!
      ctx.fillStyle = "#785a3a";
      ctx.beginPath(); ctx.ellipse(backB.sx, backB.sy + 4, 52, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // 2) Front-South Stepped 3-Story Travertine Arcades (iconic ruined cutaway profile!)
      for (const [tierY, h, rx, rz, archRows, startAng, endAng] of [
        [0,  36, 62, 42, 8, 0.06, 0.94],
        [36, 34, 60, 40, 8, 0.06, 0.94],
        [70, 32, 58, 38, 5, 0.06, 0.66]
      ]) {
        const ptB = projectIso(cx, cz, tierY, camX, camZ);
        const ptT = projectIso(cx, cz, tierY + h, camX, camZ);
        ctx.save();
        ctx.fillStyle = tierY === 0 ? "#d6b88d" : tierY === 36 ? "#e2c89f" : "#edd8b4";
        ctx.strokeStyle = "#785a3a"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(ptB.sx, ptB.sy, rx, rz * 0.62, 0, Math.PI * startAng, Math.PI * endAng);
        ctx.lineTo(ptT.sx + Math.cos(Math.PI * endAng) * rx, ptT.sy + Math.sin(Math.PI * endAng) * (rz * 0.62));
        ctx.ellipse(ptT.sx, ptT.sy, rx, rz * 0.62, 0, Math.PI * endAng, Math.PI * startAng, true);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Crisp Row of Dark Vaulted Roman Arches!
        ctx.fillStyle = "#3f2e1e";
        for (let ai = 0; ai < archRows; ai++) {
          const ang = Math.PI * (startAng + 0.06 + (ai / Math.max(1, archRows - 1)) * (endAng - startAng - 0.12));
          const ax = ptB.sx + Math.cos(ang) * (rx * 0.88);
          const ay = ptB.sy + Math.sin(ang) * (rz * 0.55) - 3;
          ctx.beginPath();
          ctx.arc(ax, ay - h * 0.44, 5.2, Math.PI, 0);
          ctx.lineTo(ax + 5.2, ay); ctx.lineTo(ax - 5.2, ay); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }
      drawLandmarkPlaque(cx, cz, 162, "🏛️ COLOSSEO • ROME");
      return;
    }

    if (style === "milan_duomo") {
      // === MILAN: DUOMO DI MILANO (CANDOGLIA WHITE MARBLE GOTHIC TRIANGULAR GABLE FACADE + 13 FLYING SPIRES & GOLDEN MADONNINA!) ===
      drawIsoTexturedBox(ctx, wx + 6, wz - 82, 0, 114, 66, 98, {
        topMat: "#f8fafc", wallUMat: "#f1f5f9", wallVMat: "#cbd5e1", shadow: true, relief: false
      }, camX, camZ);
      // Iconic Stepped Triangular White Marble Gothic Gable Crown on Front Facade!
      const gL = projectIso(wx + 6, wz - 15.8, 98, camX, camZ);
      const gR = projectIso(wx + 120, wz - 15.8, 98, camX, camZ);
      const gT = projectIso(wx + 63, wz - 15.8, 152, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(gL.sx, gL.sy); ctx.lineTo(gT.sx, gT.sy); ctx.lineTo(gR.sx, gR.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Fluted vertical Candoglia marble buttresses
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.0;
      for (let bi = 1; bi < 6; bi++) {
        const bx = wx + 6 + (bi * 114) / 6;
        const p0 = projectIso(bx, wz - 15.5, 4, camX, camZ);
        const p1 = projectIso(bx, wz - 15.5, 98 + (3 - Math.abs(bi - 3)) * 16, camX, camZ);
        ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.stroke();
      }
      ctx.restore();
      for (let i = 0; i < 5; i++) {
        drawArchOpeningU(wx + 16 + i * 20, wz - 15.4, 2, 14, i === 2 ? 44 : 32, "#1e293b", "#94a3b8", true);
      }
      drawRoseWindow(wx + 63, wz - 15.2, 86, 11, "#94a3b8", "#38bdf8");
      // Iconic Forest of 13 Razor-Sharp White Marble Gothic Pinnacles + Central Golden Madonnina Spire!
      ctx.save();
      for (let i = 0; i < 13; i++) {
        const px = wx + 9 + i * 9.0;
        const isCenter = i === 6;
        const distC = Math.abs(i - 6);
        const baseY = 98 + Math.max(0, 6 - distC) * 7.5;
        const hSp = isCenter ? 108 : 34 + (6 - distC) * 7;
        const b = projectIso(px, wz - 22, baseY, camX, camZ);
        const t = projectIso(px, wz - 22, baseY + hSp, camX, camZ);
        ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.0;
        ctx.beginPath(); ctx.moveTo(b.sx - 3.8, b.sy); ctx.lineTo(t.sx, t.sy); ctx.lineTo(b.sx + 3.8, b.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        if (isCenter) {
          ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(t.sx, t.sy - 3, 4.8, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 48, 272, "⛪ DUOMO DI MILANO");
      return;
    }

    if (style === "madrid_alcala") {
      // === MADRID: PUERTA DE ALCALÁ TRIUMPHAL ARCH + BELLE ÉPOQUE METROPOLIS BLACK-GOLD DOME! ===
      drawIsoTexturedBox(ctx, wx + 4, wz - 58, 0, 118, 42, 92, {
        topMat: "#e2e8f0", wallMat: "zurich_limestone", shadow: true, relief: false
      }, camX, camZ);
      for (const [ax, aw, ah] of [[16, 18, 46], [50, 26, 56], [92, 18, 46]]) {
        drawArchOpeningU(wx + ax, wz - 15.4, 2, aw, ah, "#1e293b", "#f8fafc", false);
      }
      // Triangular Royal Pediment + Golden Metropolis Cupola Accent
      const pL = projectIso(wx + 24, wz - 16, 92, camX, camZ);
      const pR = projectIso(wx + 102, wz - 16, 92, camX, camZ);
      const pT = projectIso(wx + 63, wz - 26, 128, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#d6c8a8"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(pL.sx, pL.sy); ctx.lineTo(pT.sx, pT.sy); ctx.lineTo(pR.sx, pR.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(pT.sx, pT.sy - 6, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 38, 166, "🏛️ PUERTA DE ALCALÁ • MADRID");
      return;
    }

    if (style === "barcelona_sagrada") {
      // === BARCELONA: GAUDÍ'S SAGRADA FAMÍLIA (4 PERFORATED HYPERBOLIC SANDSTONE BELL TOWERS + CENTRAL STAR TOWER + TRENCADÍS MOSAIC FINIALS!) ===
      drawIsoTexturedBox(ctx, wx + 8, wz - 80, 0, 108, 62, 104, {
        topMat: "#d6b88d", wallMat: "ticino_stucco", shadow: true, relief: false
      }, camX, camZ);
      drawArchOpeningU(wx + 42, wz - 17.4, 2, 36, 52, "#1e293b", "#fde68a", true);
      const spires = [
        { x: wx + 60, z: wz - 62, h: 296, rad: 15, col: "#fde047", isStar: true }, // Central Towering Jesus/Mary Star Tower behind!
        { x: wx + 22, z: wz - 32, h: 226, rad: 11, col: "#f97316", isStar: false },
        { x: wx + 46, z: wz - 36, h: 262, rad: 12, col: "#eab308", isStar: false },
        { x: wx + 74, z: wz - 36, h: 262, rad: 12, col: "#38bdf8", isStar: false },
        { x: wx + 98, z: wz - 32, h: 226, rad: 11, col: "#ef4444", isStar: false }
      ];
      ctx.save();
      for (const sp of spires) {
        const b = projectIso(sp.x, sp.z, 96, camX, camZ);
        const t = projectIso(sp.x, sp.z, sp.h, camX, camZ);
        const sg = ctx.createLinearGradient(b.sx - sp.rad, b.sy, b.sx + sp.rad, b.sy);
        sg.addColorStop(0, "#b47d4b"); sg.addColorStop(0.5, "#e6be8a"); sg.addColorStop(1, "#9a6638");
        ctx.fillStyle = sg; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(b.sx - sp.rad, b.sy);
        ctx.quadraticCurveTo(b.sx - sp.rad * 0.65, (b.sy + t.sy) * 0.5, t.sx, t.sy);
        ctx.quadraticCurveTo(b.sx + sp.rad * 0.65, (b.sy + t.sy) * 0.5, b.sx + sp.rad, b.sy);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Iconic Catalan Perforated Bell-Tower Louver Slits!
        ctx.fillStyle = "#3f2e1e";
        for (let fi = 0.18; fi < 0.78; fi += 0.12) {
          const sy = b.sy + (t.sy - b.sy) * fi;
          ctx.fillRect(b.sx - 2.2, sy, 4.4, 3.2);
        }
        // Colorful Gaudí Venetian-Glass Mosaic Finial / Glowing 12-Pointed Star of Mary!
        ctx.fillStyle = sp.col; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(t.sx, t.sy - 4, sp.isStar ? 8.0 : 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 60, wz - 44, 316, "⛪ SAGRADA FAMÍLIA • BCN");
      return;
    }

    if (style === "lisbon_belem") {
      // === LISBON: TORRE DE BELÉM (ORNATE MANUELINE IVORY LIMESTONE FORTRESS ON THE TAGUS RIVER!) ===
      drawIsoTexturedBox(ctx, wx + 4, wz - 56, -4, 118, 66, 38, {
        topMat: "#f5efe0", wallMat: "zurich_limestone", roofStyle: "battlement", shadow: true, relief: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 32, wz - 50, 34, 62, 50, 96, {
        topMat: "#f5efe0", wallMat: "zurich_limestone", roofStyle: "battlement", windows: true, shadow: false
      }, camX, camZ);
      // Iconic Ribbed Moorish Watchtower Turrets on Corners
      for (const [tx, tz] of [[wx + 8, wz - 4], [wx + 112, wz - 4], [wx + 34, wz - 4], [wx + 90, wz - 4]]) {
        const tp = projectIso(tx, tz, tx > wx + 20 && tx < wx + 100 ? 132 : 36, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#e7dbc0"; ctx.strokeStyle = "#785a3a"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(tp.sx, tp.sy - 8, 8.5, Math.PI, 0); ctx.lineTo(tp.sx + 8.5, tp.sy + 4); ctx.lineTo(tp.sx - 8.5, tp.sy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      drawLandmarkPlaque(wx + 62, wz - 22, 166, "🏰 TORRE DE BELÉM • LISBON");
      return;
    }

    if (style === "amsterdam_gables") {
      // === AMSTERDAM: ICONIC STEP-GABLED DUTCH CANAL HOUSES + WESTERKERK BLUE-CROWN SPIRE! ===
      const houses = [
        { x: wx + 2, col: "#7f1d1d", h: 124 },
        { x: wx + 32, col: "#1e293b", h: 138 },
        { x: wx + 62, col: "#0f766e", h: 118 },
        { x: wx + 92, col: "#9a3412", h: 132 }
      ];
      for (const hh of houses) {
        drawIsoTexturedBox(ctx, hh.x, wz - 68, 0, 28, 56, hh.h, {
          topMat: "#334155", wallUMat: hh.col, wallVMat: "#0f172a", windows: true, shadow: true
        }, camX, camZ);
        // White Step-Gable Dutch Cornice + Hoist Beam!
        const g1 = projectIso(hh.x + 2, wz - 11.5, hh.h, camX, camZ);
        const g2 = projectIso(hh.x + 26, wz - 11.5, hh.h, camX, camZ);
        const gT = projectIso(hh.x + 14, wz - 11.5, hh.h + 24, camX, camZ);
        ctx.save();
        ctx.fillStyle = hh.col; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(g1.sx, g1.sy); ctx.lineTo(g1.sx + 4, g1.sy - 12); ctx.lineTo(gT.sx, gT.sy); ctx.lineTo(g2.sx - 4, g2.sy - 12); ctx.lineTo(g2.sx, g2.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      // Westerkerk Bell Tower with Iconic Blue Imperial Crown behind!
      drawIsoTexturedBox(ctx, wx + 46, wz - 92, 118, 28, 28, 86, { topMat: "#0284c7", wallMat: "zurich_limestone", shadow: false, relief: false }, camX, camZ);
      const cp = projectIso(wx + 60, wz - 78, 212, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#0284c7"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cp.sx, cp.sy, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 60, wz - 42, 246, "🏘️ HERENGRACHT • AMSTERDAM");
      return;
    }

    if (style === "brussels_atomium") {
      // === BRUSSELS: THE ATOMIUM (9 GLEAMING STAINLESS-STEEL IRON CRYSTAL SPHERES & DIAGONAL TUBES!) ===
      const cx = wx + 60, cz = wz - 46;
      const nodes = [
        [0, 0, 26], [0, 0, 114], [0, 0, 202],
        [-42, 18, 70], [42, -18, 70], [-42, 18, 158], [42, -18, 158],
        [-22, -26, 114], [22, 26, 114]
      ].map(([dx, dz, dy]) => projectIso(cx + dx, cz + dz, dy, camX, camZ));
      const edges = [[0, 1], [1, 2], [0, 3], [0, 4], [2, 5], [2, 6], [3, 5], [4, 6], [1, 3], [1, 4], [1, 5], [1, 6], [1, 7], [1, 8], [3, 7], [6, 8]];
      ctx.save();
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 4.6;
      for (const [a, b] of edges) {
        ctx.beginPath(); ctx.moveTo(nodes[a].sx, nodes[a].sy); ctx.lineTo(nodes[b].sx, nodes[b].sy); ctx.stroke();
      }
      for (const pt of nodes) {
        const g = ctx.createRadialGradient(pt.sx - 4, pt.sy - 4, 2, pt.sx, pt.sy, 13);
        g.addColorStop(0, "#ffffff"); g.addColorStop(0.55, "#cbd5e1"); g.addColorStop(1, "#475569");
        ctx.fillStyle = g; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(pt.sx, pt.sy, 12.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
      drawLandmarkPlaque(cx, cz, 232, "⚛️ ATOMIUM • BRUSSELS");
      return;
    }

    if (style === "luxembourg_adolphe") {
      // === LUXEMBOURG: GRAND ADOLPHE LIMESTONE ARCH BRIDGE & GËLLE FRA GOLDEN OBELISK! ===
      drawIsoTexturedBox(ctx, wx + 2, wz - 64, 0, 124, 48, 86, { topMat: "#cbd5e1", wallMat: "zurich_limestone", shadow: true, relief: false }, camX, camZ);
      drawArchOpeningU(wx + 22, wz - 15.2, 0, 84, 62, "#15803d", "#e2e8f0", false);
      // Gëlle Fra Golden Lady Obelisk soaring beside the bridge!
      const obB = projectIso(wx + 64, wz - 40, 86, camX, camZ);
      const obT = projectIso(wx + 64, wz - 40, 212, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(obB.sx - 10, obB.sy); ctx.lineTo(obT.sx - 3, obT.sy); ctx.lineTo(obT.sx + 3, obT.sy); ctx.lineTo(obB.sx + 10, obB.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(obT.sx, obT.sy - 7, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 40, 238, "🌉 PONT ADOLPHE • LUX");
      return;
    }

    if (style === "dublin_spire") {
      // === DUBLIN: GEORGIAN RED-BRICK COLORFUL-DOOR TERRACE + STAINLESS-STEEL SPIRE OF DUBLIN! ===
      drawIsoTexturedBox(ctx, wx + 4, wz - 72, 0, 114, 56, 116, {
        topMat: "slate_roof", wallMat: "red_brick", roofStyle: "gable", roofMat: "slate_roof", windows: true, shadow: true
      }, camX, camZ);
      // Iconic Colorful Dublin Georgian Doors (Emerald, Cobalt, Crimson, Gold!)
      const dCols = ["#15803d", "#1d4ed8", "#dc2626", "#ca8a04"];
      for (let i = 0; i < 4; i++) {
        drawArchOpeningU(wx + 14 + i * 25, wz - 15.3, 2, 14, 28, dCols[i], "#ffffff", false);
      }
      // Gleaming Stainless-Steel Spire of Dublin!
      const sB = projectIso(wx + 60, wz - 12, 0, camX, camZ);
      const sT = projectIso(wx + 60, wz - 12, 294, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(sB.sx - 6, sB.sy); ctx.lineTo(sT.sx, sT.sy); ctx.lineTo(sB.sx + 6, sB.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(sT.sx, sT.sy, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 60, wz - 32, 310, "📍 THE SPIRE • DUBLIN");
      return;
    }

    if (style === "oslo_opera") {
      // === OSLO: OSLO OPERA HOUSE (ICONIC ANGLED WHITE CARRARA MARBLE ROOF SLOPING DIRECTLY INTO OSLOFJORD!) ===
      const pFL = projectIso(wx - 8, wz + 16, 2, camX, camZ);
      const pFR = projectIso(wx + 136, wz + 16, 2, camX, camZ);
      const pBL = projectIso(wx + 12, wz - 62, 74, camX, camZ);
      const pBR = projectIso(wx + 124, wz - 62, 62, camX, camZ);
      // Glass Fly-Tower & Angled Marble Ramp
      drawIsoTexturedBox(ctx, wx + 26, wz - 68, 42, 76, 42, 62, {
        topMat: "#f8fafc", wallUMat: "#e2e8f0", wallVMat: "#cbd5e1", shadow: false, relief: false
      }, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(pFL.sx, pFL.sy); ctx.lineTo(pFR.sx, pFR.sy); ctx.lineTo(pBR.sx, pBR.sy); ctx.lineTo(pBL.sx, pBL.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Glass Lobby Front Band
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(pFL.sx + 18, pFL.sy - 8); ctx.lineTo(pFR.sx - 18, pFR.sy - 8); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 24, 136, "🏛️ OSLO OPERA HOUSE");
      return;
    }

    if (style === "stockholm_cityhall") {
      // === STOCKHOLM: STADSHUSET (NATIONAL ROMANTIC RED-BRICK PALACE & TOWER WITH THREE GOLDEN CROWNS!) ===
      drawIsoTexturedBox(ctx, wx + 4, wz - 74, 0, 82, 58, 96, {
        topMat: "#0f766e", wallMat: "red_brick", roofStyle: "gable", roofMat: "slate_roof", groundArcade: true, windows: true, shadow: true
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 82, wz - 64, 0, 40, 40, 214, { topMat: "#10b981", wallMat: "red_brick", shadow: true, relief: false }, camX, camZ);
      const tp = projectIso(wx + 102, wz - 44, 218, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#065f46"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(tp.sx - 16, tp.sy); ctx.lineTo(tp.sx, tp.sy - 32); ctx.lineTo(tp.sx + 16, tp.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Iconic Three Golden Crowns (Tre Kronor)!
      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.arc(tp.sx - 6, tp.sy - 38, 4.2, 0, Math.PI * 2); ctx.arc(tp.sx, tp.sy - 44, 4.8, 0, Math.PI * 2); ctx.arc(tp.sx + 6, tp.sy - 38, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 64, wz - 44, 282, "👑 STADSHUSET • STOCKHOLM");
      return;
    }

    if (style === "copenhagen_nyhavn") {
      // === COPENHAGEN: ICONIC NYHAVN COLORFUL WATERFRONT TOWNHOUSES (YELLOW, CRIMSON, TURQUOISE, OCHRE!) + COPPER SPIRE! ===
      const nyHouses = [
        { x: wx + 2, col: "#eab308", h: 120 },
        { x: wx + 32, col: "#dc2626", h: 130 },
        { x: wx + 62, col: "#0284c7", h: 118 },
        { x: wx + 92, col: "#ea580c", h: 126 }
      ];
      for (const hh of nyHouses) {
        drawIsoTexturedBox(ctx, hh.x, wz - 68, 0, 28, 54, hh.h, {
          topMat: "terracotta_roof", wallUMat: hh.col, wallVMat: "#1e293b", roofStyle: "gable", roofMat: "terracotta_roof", roofH: 26, windows: true, shadow: true
        }, camX, camZ);
      }
      // Verdigris Green Danish Copper Spire Rising Behind Nyhavn!
      const spB = projectIso(wx + 62, wz - 82, 118, camX, camZ);
      const spT = projectIso(wx + 62, wz - 82, 246, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#065f46"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(spB.sx - 14, spB.sy); ctx.lineTo(spT.sx, spT.sy); ctx.lineTo(spB.sx + 14, spB.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 44, 262, "🏘️ NYHAVN • COPENHAGEN");
      return;
    }

    if (style === "reykjavik_church") {
      // === REYKJAVÍK: HALLGRÍMSKIRKJA (UNMISTAKABLE STEPPED VOLCANIC BASALT-COLUMN WHITE CONCRETE CHURCH!) ===
      const cols = [
        { dx: 4, h: 72 }, { dx: 18, h: 102 }, { dx: 32, h: 138 },
        { dx: 46, h: 218 }, { dx: 64, h: 218 },
        { dx: 80, h: 138 }, { dx: 94, h: 102 }, { dx: 108, h: 72 }
      ];
      for (const cl of cols) {
        drawIsoTexturedBox(ctx, wx + cl.dx, wz - 64, 0, 14, 48, cl.h, {
          topMat: "#f8fafc", wallUMat: "#e2e8f0", wallVMat: "#94a3b8", shadow: cl.dx === 4, relief: false
        }, camX, camZ);
      }
      drawArchOpeningU(wx + 50, wz - 15.2, 2, 22, 46, "#1e293b", "#f8fafc", true);
      const tip = projectIso(wx + 62, wz - 40, 258, camX, camZ);
      const baseT = projectIso(wx + 62, wz - 40, 218, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#f1f5f9"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(baseT.sx - 12, baseT.sy); ctx.lineTo(tip.sx, tip.sy); ctx.lineTo(baseT.sx + 12, baseT.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 40, 276, "⛪ HALLGRÍMSKIRKJA • REYKJAVÍK");
      return;
    }

    if (style === "helsinki_cathedral") {
      // === HELSINKI: HELSINKI CATHEDRAL (PURE-WHITE NEOCLASSICAL COLONNADE + CENTRAL & 4 CORNER GREEN COPPER DOMES!) ===
      drawIsoTexturedBox(ctx, wx + 8, wz - 84, 0, 108, 68, 86, {
        topMat: "#f8fafc", wallUMat: "#ffffff", wallVMat: "#e2e8f0", shadow: true, relief: false
      }, camX, camZ);
      // Classical White Portico Pediment & Columns
      for (let i = 0; i < 6; i++) {
        drawIsoTexturedBox(ctx, wx + 18 + i * 16, wz - 16, 0, 7, 8, 64, { topMat: "#ffffff", wallUMat: "#f8fafc", wallVMat: "#cbd5e1", shadow: false, relief: false }, camX, camZ);
      }
      // 4 Small Corner Green Domes + Grand Central Green Copper Dome Drum!
      for (const [dx, dz, rad, dy] of [[wx + 24, wz - 68, 12, 86], [wx + 100, wz - 68, 12, 86], [wx + 24, wz - 28, 12, 86], [wx + 100, wz - 28, 12, 86], [wx + 62, wz - 48, 28, 106]]) {
        const dp = projectIso(dx, dz, dy, camX, camZ);
        ctx.save();
        if (rad > 20) {
          ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.4;
          ctx.fillRect(dp.sx - 24, dp.sy - 2, 48, 22); ctx.strokeRect(dp.sx - 24, dp.sy - 2, 48, 22);
        }
        ctx.fillStyle = "#10b981"; ctx.strokeStyle = "#065f46"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(dp.sx, dp.sy, rad, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(dp.sx, dp.sy - rad - 3, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      drawLandmarkPlaque(wx + 62, wz - 48, 178, "⛪ HELSINKI CATHEDRAL");
      return;
    }

    if (style === "zurich") {
      // === 1. REAL ZÜRICH GROSSMÜNSTER (TWIN 4-TIER KARLSTURM & GLOCKENTURM + OCTAGONAL NEO-GOTHIC DRUMS + RIBBED COPPER BAROQUE HELMET DOMES!) ===
      // Central Romanesque Nave with Steep Red Terracotta Roof + Rose Window + Arched Portal
      drawIsoTexturedBox(ctx, wx + 22, wz - 92, 0, 78, 66, 134, {
        topMat: "terracotta_roof",
        wallMat: "zurich_limestone",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        roofH: 44,
        windows: false,
        shadow: true
      }, camX, camZ);
      drawArchOpeningU(wx + 47, wz - 25.4, 2, 28, 42, "#1e293b", "#e2e8f0", false);
      drawRoseWindow(wx + 61, wz - 25.2, 86, 12, "#e2e8f0", "#60a5fa");

      // Twin 4-Tier Romanesque Limestone Towers (East Tower FIRST, West Tower SECOND for exact Iso depth!)
      for (const tx of [wx + 74, wx - 4]) {
        // Tiers 1–3: Massive Stepped Sandstone Shaft with Cornice Galleries
        drawIsoTexturedBox(ctx, tx, wz - 62, 0, 50, 50, 178, {
          topMat: "zurich_limestone",
          wallMat: "zurich_limestone",
          windows: false,
          shadow: true
        }, camX, camZ);
        // Romanesque Triple-Arch Belfry Sound Louvers on Mid & Upper Tiers!
        for (const rowY of [58, 108, 146]) {
          for (const aOff of [7, 20, 33]) {
            drawArchOpeningU(tx + aOff, wz - 11.4, rowY, 9, rowY === 146 ? 24 : 18, "#1e293b", "#d6d3d1", false);
          }
        }
        // Tier 4: Iconic Neo-Gothic Open-Arch Octagonal Stone Lantern Drum + 4 Corner Pinnacles (Fialen)!
        drawIsoTexturedBox(ctx, tx + 6, wz - 56, 178, 38, 38, 42, {
          topMat: "copper_roof",
          wallMat: "zurich_limestone",
          windows: false,
          shadow: false,
          relief: false
        }, camX, camZ);
        drawArchOpeningU(tx + 12, wz - 17.4, 184, 11, 28, "#0f172a", "#f8fafc", true);
        drawArchOpeningU(tx + 26, wz - 17.4, 184, 11, 28, "#0f172a", "#f8fafc", true);
        // 4 Little Corner Gothic Stone Pinnacles flanking the Karlsturm Octagon!
        ctx.save();
        ctx.fillStyle = "#e7e5e4";
        ctx.strokeStyle = "#44403c";
        ctx.lineWidth = 1.1;
        for (const [px, pz] of [[tx + 4, wz - 16], [tx + 46, wz - 16], [tx + 4, wz - 58], [tx + 46, wz - 58]]) {
          const pp = projectIso(px, pz, 202, camX, camZ);
          ctx.beginPath();
          ctx.moveTo(pp.sx - 3.5, pp.sy + 4); ctx.lineTo(pp.sx, pp.sy - 20); ctx.lineTo(pp.sx + 3.5, pp.sy + 4);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        // Signature Ribbed Emerald-Copper Baroque Helmet Cupola ("Salz- & Pfefferstreuer") + Gilded Ball & Needle Finial!
        const cB = projectIso(tx + 25, wz - 37, 220, camX, camZ);
        const cM = projectIso(tx + 25, wz - 37, 254, camX, camZ);
        const cT = projectIso(tx + 25, wz - 37, 288, camX, camZ);
        const domeGrad = ctx.createLinearGradient(cB.sx - 24, cB.sy, cB.sx + 24, cB.sy);
        domeGrad.addColorStop(0, "#1f6a58");
        domeGrad.addColorStop(0.45, "#3ea88e");
        domeGrad.addColorStop(1, "#185346");
        ctx.fillStyle = domeGrad;
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cB.sx - 22, cB.sy + 4);
        ctx.bezierCurveTo(cB.sx - 26, cM.sy + 14, cB.sx - 10, cM.sy - 8, cM.sx, cM.sy - 14);
        ctx.bezierCurveTo(cB.sx + 10, cM.sy - 8, cB.sx + 26, cM.sy + 14, cB.sx + 22, cB.sy + 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Vertical copper cupola ribs + slender gilded finial spire & orb
        ctx.strokeStyle = "rgba(240, 253, 250, 0.45)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cB.sx - 9, cB.sy + 2); ctx.quadraticCurveTo(cB.sx - 10, cM.sy + 4, cM.sx, cM.sy - 14);
        ctx.moveTo(cB.sx + 9, cB.sy + 2); ctx.quadraticCurveTo(cB.sx + 10, cM.sy + 4, cM.sx, cM.sy - 14);
        ctx.stroke();
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cM.sx, cM.sy - 14);
        ctx.lineTo(cT.sx, cT.sy);
        ctx.stroke();
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(cM.sx, cM.sy - 18, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      const fl = projectIso(wx + 61, wz - 16, 134, camX, camZ);
      if (window.ZCR && window.ZCR.drawCantonFlag) {
        window.ZCR.drawCantonFlag(ctx, "ZH", fl.sx - 13, fl.sy - 13, 26);
      }
      drawLandmarkPlaque(wx + 61, wz - 32, 308, "🏛️ GROSSMÜNSTER");
    } else if (style === "fraumuenster") {
      // === 1b. REAL ZÜRICH FRAUMÜNSTER (ICONIC RAZOR-SLENDER SKY-PIERCING EMERALD-COPPER NEEDLE SPIRE & ST. PETER GIANT CLOCK!) ===
      drawIsoTexturedBox(ctx, wx + 8, wz - 84, 0, 96, 68, 122, {
        topMat: "terracotta_roof",
        wallMat: "zurich_limestone",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        roofH: 38,
        windows: false,
        shadow: true
      }, camX, camZ);
      // Marc Chagall Stained-Glass Choir Lancet Windows glowing blue/emerald/gold!
      for (const [off, col] of [[24, "#2563eb"], [48, "#16a34a"], [72, "#eab308"]]) {
        drawArchOpeningU(wx + off, wz - 15.4, 34, 15, 58, col, "#f8fafc", true);
      }
      // Tall Slender Limestone North Tower + Giant Golden Church Clock Face!
      drawIsoTexturedBox(ctx, wx + 36, wz - 68, 118, 42, 42, 78, {
        topMat: "copper_roof",
        wallMat: "zurich_limestone",
        windows: false,
        shadow: false,
        relief: false
      }, camX, camZ);
      const ck = projectIso(wx + 57, wz - 25.2, 162, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(ck.sx, ck.sy, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(ck.sx, ck.sy); ctx.lineTo(ck.sx + 7, ck.sy - 7); ctx.moveTo(ck.sx, ck.sy); ctx.lineTo(ck.sx - 6, ck.sy - 3); ctx.stroke();
      // WORLD-FAMOUS ULTRA-SLENDER EMERALD-COPPER FRAUMÜNSTER NEEDLE SPIRE (soaring 140px above belfry!)
      const spB = projectIso(wx + 57, wz - 47, 196, camX, camZ);
      const spT = projectIso(wx + 57, wz - 47, 336, camX, camZ);
      const spGrad = ctx.createLinearGradient(spB.sx - 20, spB.sy, spB.sx + 20, spB.sy);
      spGrad.addColorStop(0, "#155e4c");
      spGrad.addColorStop(0.45, "#34d399");
      spGrad.addColorStop(1, "#0f473a");
      ctx.fillStyle = spGrad;
      ctx.strokeStyle = "#064e3b";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(spB.sx - 21, spB.sy + 5);
      ctx.quadraticCurveTo(spB.sx - 8, spB.sy - 40, spT.sx, spT.sy);
      ctx.quadraticCurveTo(spB.sx + 8, spB.sy - 40, spB.sx + 21, spB.sy + 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(spT.sx, spT.sy - 2, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 57, wz - 47, 354, "⛪ FRAUMÜNSTER ZÜRICH");
    } else if (style === "opernhaus") {
      // === 1c. REAL OPERNHAUS ZÜRICH (WHITE & CREAM NEO-BAROQUE OPERA PALACE WITH TRIPLE PORTICO, CORINTHIAN COLUMNS & GOLDEN PEDIMENT!) ===
      drawIsoTexturedBox(ctx, wx + 2, wz - 88, 0, 120, 78, 132, {
        topMat: "slate_roof",
        wallMat: "zurich_limestone",
        roofStyle: "mansard",
        roofMat: "slate_roof",
        roofH: 36,
        windows: true,
        groundArcade: true,
        shadow: true
      }, camX, camZ);
      // Projecting Central Neo-Baroque Opera Portico + Paired Columns + Semicircular Sculpted Tympanum!
      drawIsoTexturedBox(ctx, wx + 26, wz - 22, 0, 72, 22, 146, {
        topMat: "copper_roof",
        wallMat: "#f8fafc",
        windows: false,
        shadow: false,
        relief: false
      }, camX, camZ);
      for (const aOff of [33, 53, 73]) {
        drawArchOpeningU(wx + aOff, wz + 0.6, 4, 16, 44, "#451a03", "#facc15", false);
        drawArchOpeningU(wx + aOff, wz + 0.6, 62, 16, 42, "#fef08a", "#cbd5e1", false);
      }
      const pdL = projectIso(wx + 24, wz + 1, 146, camX, camZ);
      const pdC = projectIso(wx + 62, wz + 1, 174, camX, camZ);
      const pdR = projectIso(wx + 100, wz + 1, 146, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#f1f5f9";
      ctx.strokeStyle = "#ca8a04";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(pdL.sx, pdL.sy);
      ctx.quadraticCurveTo(pdC.sx, pdC.sy - 16, pdR.sx, pdR.sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Golden Opera Lyre Emblem atop Pediment
      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.arc(pdC.sx, pdC.sy - 8, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 36, 206, "🎭 OPERNHAUS ZÜRICH");
    } else if (style === "landesmuseum") {
      // === 1d. REAL LANDESMUSEUM ZÜRICH (FAIRYTALE NEO-GOTHIC CHÂTEAU WITH STEEP BLUE-SLATE CONICAL TURRETS!) ===
      drawIsoTexturedBox(ctx, wx + 6, wz - 84, 0, 110, 74, 142, {
        topMat: "slate_roof",
        wallMat: "zurich_limestone",
        roofStyle: "gable",
        roofMat: "slate_roof",
        roofH: 48,
        windows: true,
        groundArcade: true,
        shadow: true
      }, camX, camZ);
      // Iconic Tall Round Château Fairy-Tale Tower + Flanking Corner Turrets with Steep Slate Conical Roofs!
      drawIsoTexturedBox(ctx, wx + 74, wz - 72, 0, 40, 40, 198, { topMat: "slate_roof", wallMat: "zurich_limestone", windows: true, shadow: true }, camX, camZ);
      for (const [cx, cz, ch, rad, spH] of [[wx + 94, wz - 52, 198, 26, 68], [wx + 14, wz - 16, 152, 18, 48]]) {
        const tp = projectIso(cx, cz, ch, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#334155";
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tp.sx - rad, tp.sy + 4);
        ctx.lineTo(tp.sx, tp.sy - spH);
        ctx.lineTo(tp.sx + rad, tp.sy + 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      drawLandmarkPlaque(wx + 60, wz - 42, 284, "🏰 LANDESMUSEUM ZÜRICH");
    } else if (style === "prime_tower") {
      // === 1e. REAL ZÜRICH PRIME TOWER (126m SCULPTED CANTILEVERED EMERALD-TEAL GLASS CRYSTAL PRISM!) ===
      const b0 = projectIso(wx + 24, wz - 10, 0, camX, camZ);
      const b1 = projectIso(wx + 92, wz - 10, 0, camX, camZ);
      const b2 = projectIso(wx + 24, wz - 78, 0, camX, camZ);
      // Upper cantilevered outward crystal flare (signature Gigon/Guyer Prime Tower silhouette!)
      const m0 = projectIso(wx + 12, wz - 6, 198, camX, camZ);
      const m1 = projectIso(wx + 104, wz - 6, 198, camX, camZ);
      const m2 = projectIso(wx + 12, wz - 84, 198, camX, camZ);
      const t0 = projectIso(wx + 18, wz - 10, 294, camX, camZ);
      const t1 = projectIso(wx + 102, wz - 10, 294, camX, camZ);
      const t2 = projectIso(wx + 18, wz - 82, 294, camX, camZ);
      const t3 = projectIso(wx + 102, wz - 82, 294, camX, camZ);
      ctx.save();
      // Shaded West Facet (deep iridescent bottle-green glass)
      const wGrad = ctx.createLinearGradient(b2.sx, b2.sy, t0.sx, t0.sy);
      wGrad.addColorStop(0, "#0f524c");
      wGrad.addColorStop(0.55, "#115e59");
      wGrad.addColorStop(1, "#0d9488");
      ctx.fillStyle = wGrad;
      ctx.strokeStyle = "#042f2e";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(b2.sx, b2.sy); ctx.lineTo(b0.sx, b0.sy); ctx.lineTo(m0.sx, m0.sy); ctx.lineTo(t0.sx, t0.sy); ctx.lineTo(t2.sx, t2.sy); ctx.lineTo(m2.sx, m2.sy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Sunlit Front Facet (shimmering emerald-turquoise curtain-wall glass!)
      const fGrad = ctx.createLinearGradient(b0.sx, b0.sy, t1.sx, t1.sy);
      fGrad.addColorStop(0, "#0f766e");
      fGrad.addColorStop(0.5, "#14b8a6");
      fGrad.addColorStop(1, "#5eead4");
      ctx.fillStyle = fGrad;
      ctx.beginPath();
      ctx.moveTo(b0.sx, b0.sy); ctx.lineTo(b1.sx, b1.sy); ctx.lineTo(m1.sx, m1.sy); ctx.lineTo(t1.sx, t1.sy); ctx.lineTo(t0.sx, t0.sy); ctx.lineTo(m0.sx, m0.sy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Crisp Slanted Silver Curtain-Wall Floor & Mullion Grid!
      ctx.strokeStyle = "rgba(240, 253, 250, 0.44)";
      ctx.lineWidth = 1.1;
      for (let fi = 1; fi <= 11; fi++) {
        const f = fi / 12;
        const lx = b0.sx + (t0.sx - b0.sx) * f;
        const ly = b0.sy + (t0.sy - b0.sy) * f;
        const rx = b1.sx + (t1.sx - b1.sx) * f;
        const ry = b1.sy + (t1.sy - b1.sy) * f;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.stroke();
      }
      // Crown Roof Deck
      ctx.fillStyle = "#99f6e4";
      ctx.beginPath();
      ctx.moveTo(t2.sx, t2.sy); ctx.lineTo(t3.sx, t3.sy); ctx.lineTo(t1.sx, t1.sy); ctx.lineTo(t0.sx, t0.sy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 60, wz - 42, 314, "🏢 PRIME TOWER");
    } else if (style === "roche_tower") {
      // === 2. REAL BASEL ROCHE TOWER BAU 1 & BAU 2 (HERZOG & DE MEURON TWIN STEPPED WHITE TERRACED SKYSCRAPERS!) ===
      // Helper: draw one iconic Roche stepped-blade tower (Bau 1 at 178m / Bau 2 at 205m!)
      const drawRocheBlade = (rx, rz, baseW, depth, totalH, tiers) => {
        const tierH = totalH / tiers;
        for (let ti = 0; ti < tiers; ti++) {
          // Asymmetric slanted staircase stepback along the East edge (exact Herzog & de Meuron silhouette!)
          const stepShrink = Math.round((ti / tiers) * (baseW * 0.42));
          const tw = Math.max(26, baseW - stepShrink);
          const td = Math.max(26, depth - Math.round((ti / tiers) * 14));
          drawIsoTexturedBox(ctx, rx, rz, ti * tierH, tw, td, tierH, {
            topMat: "#f8fafc",
            wallUMat: "#ffffff",
            wallVMat: "#cbd5e1",
            shadeU: "rgba(255,255,255,0.06)",
            shadeV: "rgba(30,41,59,0.20)",
            windows: false,
            shadow: ti === 0,
            relief: false
          }, camX, camZ);
          // Crisp dark-glass horizontal ribbon window sandwiched between gleaming white spandrel bands!
          const g0 = projectIso(rx + 2, rz + td + 0.6, ti * tierH + tierH * 0.72, camX, camZ);
          const g1 = projectIso(rx + tw - 2, rz + td + 0.6, ti * tierH + tierH * 0.72, camX, camZ);
          const g2 = projectIso(rx + tw - 2, rz + td + 0.6, ti * tierH + tierH * 0.28, camX, camZ);
          const g3 = projectIso(rx + 2, rz + td + 0.6, ti * tierH + tierH * 0.28, camX, camZ);
          ctx.save();
          ctx.fillStyle = "rgba(30, 58, 95, 0.78)";
          ctx.beginPath();
          ctx.moveTo(g0.sx, g0.sy); ctx.lineTo(g1.sx, g1.sy); ctx.lineTo(g2.sx, g2.sy); ctx.lineTo(g3.sx, g3.sy);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      };
      // Draw Bau 1 (East, 240px) FIRST, then taller Bau 2 (West, 294px) SECOND!
      drawRocheBlade(wx + 66, wz - 88, 56, 48, 236, 7);
      drawRocheBlade(wx + 6, wz - 68, 66, 54, 294, 9);
      const rp = projectIso(wx + 34, wz - 12, 260, camX, camZ);
      if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        window.ZCR.drawRoundedBox(ctx, rp.sx - 26, rp.sy - 9, 52, 17, 4, "#0284c7", "#ffffff", 1.4);
        window.ZCR.drawCrispText(ctx, "Roche", rp.sx, rp.sy + 3, { size: 10, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null });
      }
      drawLandmarkPlaque(wx + 56, wz - 42, 316, "🏢 ROCHE TOWER");
    } else if (style === "basel") {
      // === 3. REAL BASLER MÜNSTER (VOSGES RED SANDSTONE + COLORFUL DIAMOND-ZIGZAG GLAZED ROOF + ASYMMETRIC GEORGSTURM & MARTINSTURM OPENWORK SPIRES!) ===
      // Central Red-Sandstone Gothic Nave with WORLD-FAMOUS COLORFUL GLAZED GEOMETRIC DIAMOND ROOF!
      drawIsoTexturedBox(ctx, wx + 22, wz - 90, 0, 78, 66, 134, {
        topMat: "terracotta_roof",
        wallMat: "basel_redstone",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        roofH: 48,
        windows: false,
        shadow: true
      }, camX, camZ);
      // Paint Basler Münster's Dazzling Colorful Glazed Diamond-Zigzag Roof Tiles (Green, Gold, White & Red!)
      const rfL = projectIso(wx + 24, wz - 57, 178, camX, camZ);
      const rfR = projectIso(wx + 98, wz - 57, 178, camX, camZ);
      const rfBL = projectIso(wx + 24, wz - 24, 136, camX, camZ);
      const rfBR = projectIso(wx + 98, wz - 24, 136, camX, camZ);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(rfL.sx, rfL.sy); ctx.lineTo(rfR.sx, rfR.sy); ctx.lineTo(rfBR.sx, rfBR.sy); ctx.lineTo(rfBL.sx, rfBL.sy);
      ctx.closePath();
      ctx.clip();
      const tileCols = ["#15803d", "#facc15", "#f8fafc", "#dc2626"];
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 7; col++) {
          const u = col / 7;
          const v = row / 4;
          const px = rfL.sx + (rfR.sx - rfL.sx) * u + (rfBL.sx - rfL.sx) * v;
          const py = rfL.sy + (rfR.sy - rfL.sy) * u + (rfBL.sy - rfL.sy) * v;
          ctx.fillStyle = tileCols[(row + col) % 4];
          ctx.beginPath();
          ctx.moveTo(px, py - 5); ctx.lineTo(px + 6, py); ctx.lineTo(px, py + 5); ctx.lineTo(px - 6, py);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
      // Pointed Gothic Triple Portal + Wheel of Fortune Rose Window on Central Red Facade
      drawArchOpeningU(wx + 48, wz - 23.4, 2, 26, 44, "#1c1917", "#fde68a", true);
      drawRoseWindow(wx + 61, wz - 23.2, 88, 13, "#fca5a5", "#facc15");

      // Asymmetric Twin Gothic Openwork Filigree Spires: Martinsturm (East, slightly shorter 194+68) FIRST, Georgsturm (West, taller 208+76) SECOND!
      for (const [tx, th, spH] of [[wx + 74, 194, 68], [wx - 4, 208, 78]]) {
        drawIsoTexturedBox(ctx, tx, wz - 62, 0, 48, 48, th, {
          topMat: "basel_redstone",
          wallMat: "basel_redstone",
          windows: false,
          shadow: true
        }, camX, camZ);
        // Gothic Pointed Tracery Lancet Windows
        drawArchOpeningU(tx + 12, wz - 13.4, 64, 10, 32, "#1c1917", "#fca5a5", true);
        drawArchOpeningU(tx + 26, wz - 13.4, 64, 10, 32, "#1c1917", "#fca5a5", true);
        drawArchOpeningU(tx + 15, wz - 13.4, 128, 18, 42, "#1c1917", "#fca5a5", true);
        // Pierced Openwork Gothic Filigree Stone Spire + Corner Buttress Pinnacles!
        const sb = projectIso(tx + 24, wz - 38, th, camX, camZ);
        const st = projectIso(tx + 24, wz - 38, th + spH, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#a84438";
        ctx.strokeStyle = "#3b110d";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sb.sx - 21, sb.sy + 4);
        ctx.lineTo(st.sx, st.sy);
        ctx.lineTo(sb.sx + 21, sb.sy + 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Gothic pierced tracery lattice bands across the spire
        ctx.strokeStyle = "rgba(254, 226, 226, 0.58)";
        ctx.lineWidth = 1.1;
        for (const f of [0.25, 0.5, 0.72]) {
          const wyS = sb.sy + (st.sy - sb.sy) * f;
          const halfW = 20 * (1 - f);
          ctx.beginPath(); ctx.moveTo(sb.sx - halfW, wyS); ctx.lineTo(sb.sx + halfW, wyS); ctx.stroke();
        }
        // Flanking Mini Corner Pinnacles
        ctx.fillStyle = "#b85042";
        for (const sOff of [-22, 22]) {
          ctx.beginPath(); ctx.moveTo(sb.sx + sOff - 4, sb.sy + 4); ctx.lineTo(sb.sx + sOff, sb.sy - 20); ctx.lineTo(sb.sx + sOff + 4, sb.sy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      }
      drawLandmarkPlaque(wx + 58, wz - 36, 304, "⛪ BASLER MÜNSTER");
    } else if (style === "kapellbruecke" || style === "lucerne") {
      // === 4. REAL LUZERN KAPELLBRÜCKE (COVERED TIMBER BRIDGE ON PILINGS OVERFLOWING WITH RED GERANIUMS) + TRUE 8-SIDED OCTAGONAL WASSERTURM! ===
      // 1) Long Diagonal Timber Kapellbrücke resting on dark wooden pilings driven into Lake Lucerne!
      ctx.save();
      const pilings = [-88, -64, -40, -16, 8, 32];
      for (const pxOff of pilings) {
        const pTop = projectIso(wx + pxOff, wz - 6, 8, camX, camZ);
        const pBot = projectIso(wx + pxOff, wz - 6, -10, camX, camZ);
        ctx.strokeStyle = "#451a03";
        ctx.lineWidth = 4.2;
        ctx.beginPath(); ctx.moveTo(pTop.sx, pTop.sy); ctx.lineTo(pBot.sx, pBot.sy); ctx.stroke();
      }
      ctx.restore();
      // Main Covered Timber Bridge Body with Open Gallery Windows showing painted interior gable panels!
      drawIsoTexturedBox(ctx, wx - 94, wz - 24, 2, 146, 26, 30, {
        topMat: "terracotta_roof",
        wallMat: "chalet_timber",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        roofH: 22,
        windows: false,
        shadow: true,
        relief: false
      }, camX, camZ);
      // Open Wooden Gallery Cutouts + WORLD-FAMOUS OVERFLOWING PINK & RED GERANIUM FLOWER BOXES ALONG THE ENTIRE BRIDGE!
      ctx.save();
      for (let bx = wx - 84; bx <= wx + 36; bx += 22) {
        const g0 = projectIso(bx, wz + 2.5, 24, camX, camZ);
        const g1 = projectIso(bx + 16, wz + 2.5, 24, camX, camZ);
        const g2 = projectIso(bx + 16, wz + 2.5, 13, camX, camZ);
        const g3 = projectIso(bx, wz + 2.5, 13, camX, camZ);
        ctx.fillStyle = "rgba(28, 25, 23, 0.72)";
        ctx.beginPath(); ctx.moveTo(g0.sx, g0.sy); ctx.lineTo(g1.sx, g1.sy); ctx.lineTo(g2.sx, g2.sy); ctx.lineTo(g3.sx, g3.sy); ctx.closePath(); ctx.fill();
        // Lush green geranium foliage + vivid red & magenta blossoms hanging right off the railing!
        const fl = projectIso(bx + 8, wz + 4, 12, camX, camZ);
        ctx.fillStyle = "#15803d";
        ctx.beginPath(); ctx.ellipse(fl.sx, fl.sy, 11, 4.5, -0.35, 0, Math.PI * 2); ctx.fill();
        for (const [fx, fy, col] of [[-6, -2, "#ef4444"], [0, -4, "#ec4899"], [6, -1, "#dc2626"], [-2, 1, "#f43f5e"]]) {
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.arc(fl.sx + fx, fl.sy + fy, 2.7, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();

      // 2) TRUE 8-SIDED OCTAGONAL STONE WASSERTURM (3 visible angled limestone facets + iconic massive flared octagonal terracotta tent roof!)
      const wtCx = wx + 76;
      const wtCz = wz - 14;
      const wtR = 36;
      const wtH = 148;
      // Compute 4 front-visible octagonal vertices (West, SW, SE, East) at base (-6) and eaves (wtH)
      const octAngs = [Math.PI * 0.92, Math.PI * 0.62, Math.PI * 0.32, Math.PI * 0.02];
      const octBot = octAngs.map((a) => projectIso(wtCx + Math.cos(a) * wtR, wtCz + Math.sin(a) * wtR, -6, camX, camZ));
      const octTop = octAngs.map((a) => projectIso(wtCx + Math.cos(a) * wtR, wtCz + Math.sin(a) * wtR, wtH, camX, camZ));
      const facetCols = ["#8c897f", "#b6b1a4", "#d6d1c4"]; // Cool shaded W -> Mid SW -> Warm sunlit SE!
      ctx.save();
      for (let fi = 0; fi < 3; fi++) {
        ctx.fillStyle = facetCols[fi];
        ctx.strokeStyle = "#292524";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(octTop[fi].sx, octTop[fi].sy);
        ctx.lineTo(octTop[fi + 1].sx, octTop[fi + 1].sy);
        ctx.lineTo(octBot[fi + 1].sx, octBot[fi + 1].sy);
        ctx.lineTo(octBot[fi].sx, octBot[fi].sy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Narrow medieval arrow-slit & stone masonry courses
        const midX = (octTop[fi].sx + octTop[fi + 1].sx) * 0.5;
        const midY = (octTop[fi].sy + octBot[fi].sy) * 0.48;
        ctx.fillStyle = "#1c1917";
        ctx.fillRect(midX - 2.5, midY - 12, 5, 16);
      }
      // Iconic Wide-Eaved Flared Octagonal Dark-Terracotta Tent Roof (Walmdach) of Luzern Wasserturm!
      const roofPeak = projectIso(wtCx, wtCz, wtH + 86, camX, camZ);
      const octEave = octAngs.map((a) => projectIso(wtCx + Math.cos(a) * (wtR + 10), wtCz + Math.sin(a) * (wtR + 10), wtH - 4, camX, camZ));
      const roofCols = ["#7c2d12", "#9a3412", "#b45309"];
      for (let fi = 0; fi < 3; fi++) {
        ctx.fillStyle = roofCols[fi];
        ctx.strokeStyle = "#1c1917";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(octEave[fi].sx, octEave[fi].sy);
        ctx.lineTo(octEave[fi + 1].sx, octEave[fi + 1].sy);
        ctx.lineTo(roofPeak.sx, roofPeak.sy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Slender Copper Finial Peak
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(roofPeak.sx, roofPeak.sy); ctx.lineTo(roofPeak.sx, roofPeak.sy - 16); ctx.stroke();
      ctx.restore();
      const fl = projectIso(wtCx, wtCz + wtR + 4, 96, camX, camZ);
      if (window.ZCR && window.ZCR.drawCantonFlag) {
        window.ZCR.drawCantonFlag(ctx, "LU", fl.sx - 13, fl.sy - 13, 26);
      }
      drawLandmarkPlaque(wx + 24, wz - 12, 256, "🌉 KAPELLBRÜCKE & WASSERTURM");
    } else if (style === "bern") {
      // === 5. REAL BERN ZYTGLOGGE (BERNER SANDSTEIN GATE TOWER + VAULTED STREET ARCH + GIANT GOLD CLOCK + COLORFUL ASTROLABE + COPPER BELL TURRET!) ===
      drawIsoTexturedBox(ctx, wx + 18, wz - 78, 0, 86, 72, 206, {
        topMat: "terracotta_roof",
        wallMat: "bern_sandstone",
        windows: false,
        shadow: true
      }, camX, camZ);
      // Street-Level Vaulted Arch Passageway (Torbogen) right through Zytglogge!
      drawArchOpeningU(wx + 42, wz - 5.4, 2, 38, 48, "#1e293b", "#d6d3d1", false);
      // 1) Lower World-Famous Colorful ASTROLABE ASTRONOMICAL CLOCK (Blue/Gold/Red Zodiac Rings + Painted Bear Automaton Niche!)
      const ast = projectIso(wx + 55, wz - 4.6, 86, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#1e3a8a";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(ast.sx, ast.sy, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(ast.sx, ast.sy, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(ast.sx + 4, ast.sy - 3, 4.5, 0, Math.PI * 2); ctx.fill();
      // Adjacent Miniature Painted Bear & Rooster Mechanical Automaton Alcove!
      const alc = projectIso(wx + 83, wz - 4.6, 86, camX, camZ);
      ctx.fillStyle = "#7c2d12";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.6;
      ctx.fillRect(alc.sx - 8, alc.sy - 14, 16, 26);
      ctx.strokeRect(alc.sx - 8, alc.sy - 14, 16, 26);
      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.arc(alc.sx, alc.sy - 4, 4, 0, Math.PI * 2); ctx.fill();

      // 2) Upper GIANT GILDED GOLD-AND-NAVY ROMAN CLOCK DIAL!
      const ck = projectIso(wx + 61, wz - 4.6, 152, camX, camZ);
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.arc(ck.sx, ck.sy, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(ck.sx, ck.sy, 18, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(ck.sx, ck.sy); ctx.lineTo(ck.sx + 12, ck.sy - 12);
      ctx.moveTo(ck.sx, ck.sy); ctx.lineTo(ck.sx - 10, ck.sy - 6);
      ctx.stroke();

      // 3) Steep Baroque Red-Terracotta Hipped Roof + Iconic Copper Bell-Lantern Turret (Dachreiter) with Golden Bell-Ringer Knight!
      const rfB = projectIso(wx + 61, wz - 42, 206, camX, camZ);
      const rfM = projectIso(wx + 61, wz - 42, 258, camX, camZ);
      ctx.fillStyle = "#9a3412";
      ctx.strokeStyle = "#1c1917";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(rfB.sx - 44, rfB.sy + 6);
      ctx.lineTo(rfM.sx - 16, rfM.sy);
      ctx.lineTo(rfM.sx + 16, rfM.sy);
      ctx.lineTo(rfB.sx + 44, rfB.sy + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Copper Bell-Turret Lantern & Golden Hans von Thann Bell-Striker Spire!
      ctx.fillStyle = "#2d8a72";
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.5;
      ctx.fillRect(rfM.sx - 10, rfM.sy - 26, 20, 26);
      ctx.strokeRect(rfM.sx - 10, rfM.sy - 26, 20, 26);
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(rfM.sx, rfM.sy - 13, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2d8a72";
      ctx.beginPath();
      ctx.moveTo(rfM.sx - 13, rfM.sy - 26); ctx.lineTo(rfM.sx, rfM.sy - 58); ctx.lineTo(rfM.sx + 13, rfM.sy - 26);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      const fl = projectIso(wx + 24, wz - 4, 152, camX, camZ);
      if (window.ZCR && window.ZCR.drawCantonFlag) {
        window.ZCR.drawCantonFlag(ctx, "BE", fl.sx - 12, fl.sy - 12, 24);
      }
      drawLandmarkPlaque(wx + 61, wz - 42, 326, "🕰️ ZYTGLOGGE BERN");
    } else if (style === "jet_deau" || style === "geneva") {
      // === 6. REAL GENÈVE JET D'EAU (EAUX-VIVES STONE PIER + RED-WHITE HARBOR LIGHTHOUSE + 140m PRESSURIZED FOUNTAIN & DRIFTING RAINBOW MIST!) ===
      drawIsoTexturedBox(ctx, wx - 42, wz - 18, -6, 142, 28, 13, { topMat: "#e2e8f0", wallMat: "masonry_wall", shadow: false, relief: false }, camX, camZ);
      // Iconic Tiny White-and-Red Geneva Pier Lighthouse Beacon at the Jetty End!
      const lh = projectIso(wx - 32, wz - 4, 7, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4;
      ctx.fillRect(lh.sx - 5, lh.sy - 22, 10, 22); ctx.strokeRect(lh.sx - 5, lh.sy - 22, 10, 22);
      ctx.fillStyle = "#dc2626";
      ctx.beginPath(); ctx.moveTo(lh.sx - 7, lh.sy - 22); ctx.lineTo(lh.sx, lh.sy - 32); ctx.lineTo(lh.sx + 7, lh.sy - 22); ctx.closePath(); ctx.fill();
      ctx.restore();

      const jp = projectIso(wx + 42, wz - 4, 8, camX, camZ);
      const sway = Math.sin((time || 0) * 0.004) * 14 + 10;
      ctx.save();
      // Churning Concentric White Surf Rings on Lac Léman
      const rip = ((time || 0) * 0.0022) % 1;
      ctx.strokeStyle = `rgba(240, 249, 255, ${(0.88 * (1 - rip)).toFixed(2)})`;
      ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.ellipse(jp.sx, jp.sy + 2, 24 + rip * 44, 10 + rip * 16, 0, 0, Math.PI * 2); ctx.stroke();
      // Outer Billowing Sunlit Mist Veil drifting gently downwind
      const mistGrad = ctx.createLinearGradient(jp.sx, jp.sy, jp.sx + sway * 1.4, jp.sy - 275);
      mistGrad.addColorStop(0, "rgba(255, 255, 255, 0.90)");
      mistGrad.addColorStop(0.55, "rgba(224, 242, 254, 0.70)");
      mistGrad.addColorStop(1, "rgba(240, 249, 255, 0.06)");
      ctx.fillStyle = mistGrad;
      ctx.beginPath();
      ctx.moveTo(jp.sx - 10, jp.sy);
      ctx.bezierCurveTo(jp.sx - 24, jp.sy - 130, jp.sx - 16 + sway, jp.sy - 230, jp.sx + sway * 1.2, jp.sy - 278);
      ctx.bezierCurveTo(jp.sx + 48 + sway * 1.4, jp.sy - 210, jp.sx + 38 + sway * 0.7, jp.sy - 110, jp.sx + 12, jp.sy);
      ctx.closePath();
      ctx.fill();
      // High-Pressure Tight Bright Core Water Column shooting straight up!
      ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
      ctx.beginPath();
      ctx.moveTo(jp.sx - 5.5, jp.sy);
      ctx.quadraticCurveTo(jp.sx - 6 + sway * 0.3, jp.sy - 150, jp.sx + sway * 0.65, jp.sy - 266);
      ctx.quadraticCurveTo(jp.sx + 8 + sway * 0.3, jp.sy - 150, jp.sx + 5.5, jp.sy);
      ctx.closePath();
      ctx.fill();
      // Subtle Sunlit Lake Geneva Rainbow Mist Arc!
      ctx.strokeStyle = "rgba(253, 224, 71, 0.35)";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(jp.sx + 28, jp.sy - 56, 36, -Math.PI * 0.75, -Math.PI * 0.15); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 42, wz - 4, 296, "⛲ JET D'EAU (140m)");
    } else if (style === "stgallen") {
      // === 7. REAL UNESCO ST. GALLEN ABBEY CATHEDRAL (CURVED BAROQUE SCHWEIFGIEBEL + SUNBURST + TWIN DOUBLE-BULB ONION DOMES!) ===
      drawIsoTexturedBox(ctx, wx + 22, wz - 84, 0, 74, 58, 166, {
        topMat: "terracotta_roof",
        wallMat: "stgallen_baroque",
        windows: false,
        shadow: true
      }, camX, camZ);
      // Curved Sculpted Baroque Central Pediment (Schweifgiebel) + Gilded Sunburst Medallion!
      const pL = projectIso(wx + 22, wz - 25.4, 166, camX, camZ);
      const pC = projectIso(wx + 59, wz - 25.4, 212, camX, camZ);
      const pR = projectIso(wx + 96, wz - 25.4, 166, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#e6c69c";
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(pL.sx, pL.sy);
      ctx.bezierCurveTo(pL.sx + 10, pC.sy + 14, pC.sx - 18, pC.sy + 4, pC.sx, pC.sy);
      ctx.bezierCurveTo(pC.sx + 18, pC.sy + 4, pR.sx - 10, pC.sy + 14, pR.sx, pR.sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#facc15";
      ctx.beginPath(); ctx.arc(pC.sx, pC.sy + 20, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawArchOpeningU(wx + 46, wz - 25.4, 2, 26, 44, "#451a03", "#fde68a", false);
      drawArchOpeningU(wx + 48, wz - 25.4, 68, 22, 34, "#7dd3fc", "#f8fafc", false);

      // Twin Baroque Sandstone Bell Towers with Authentic Multi-Tiered Double-Bulb Copper Onion Domes (Zwiebelturm)!
      for (const tx of [wx + 74, wx - 4]) {
        drawIsoTexturedBox(ctx, tx, wz - 62, 0, 48, 48, 212, {
          topMat: "copper_roof",
          wallMat: "zurich_limestone",
          windows: false,
          shadow: true
        }, camX, camZ);
        drawArchOpeningU(tx + 14, wz - 13.4, 146, 20, 38, "#1e293b", "#fde68a", false);
        // Gilded Baroque Clock Dial
        const tck = projectIso(tx + 24, wz - 13.2, 114, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.arc(tck.sx, tck.sy, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Lower Large Onion Bulb + Upper Pinched Lantern Bulb + Golden Cross!
        const db = projectIso(tx + 24, wz - 38, 212, camX, camZ);
        ctx.fillStyle = "#2d8a72";
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(db.sx - 23, db.sy + 4);
        ctx.bezierCurveTo(db.sx - 32, db.sy - 14, db.sx - 10, db.sy - 26, db.sx - 7, db.sy - 36);
        ctx.bezierCurveTo(db.sx - 15, db.sy - 46, db.sx - 6, db.sy - 58, db.sx, db.sy - 68);
        ctx.bezierCurveTo(db.sx + 6, db.sy - 58, db.sx + 15, db.sy - 46, db.sx + 7, db.sy - 36);
        ctx.bezierCurveTo(db.sx + 10, db.sy - 26, db.sx + 32, db.sy - 14, db.sx + 23, db.sy + 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(db.sx, db.sy - 68); ctx.lineTo(db.sx, db.sy - 84);
        ctx.moveTo(db.sx - 6, db.sy - 78); ctx.lineTo(db.sx + 6, db.sy - 78);
        ctx.stroke();
        ctx.restore();
      }
      const fl = projectIso(wx + 59, wz - 6, 132, camX, camZ);
      if (window.ZCR && window.ZCR.drawCantonFlag) {
        window.ZCR.drawCantonFlag(ctx, "SG", fl.sx - 13, fl.sy - 13, 26);
      }
      drawLandmarkPlaque(wx + 59, wz - 32, 314, "⛪ ST. GALLEN ABBEY");
    } else if (style === "zug") {
      // === 8. REAL ZUG ZYTTURM (WHITEWASHED MEDIEVAL TOWER + CORNER BARTIZAN WATCH-TURRETS + BLUE-WHITE DIAGONAL GLAZED CHEVRON ROOF!) ===
      drawIsoTexturedBox(ctx, wx + 22, wz - 72, 0, 72, 62, 198, {
        topMat: "slate_roof",
        wallMat: "#f8fafc",
        windows: false,
        shadow: true
      }, camX, camZ);
      drawArchOpeningU(wx + 44, wz - 9.4, 2, 28, 42, "#1e293b", "#cbd5e1", false);
      // Iconic Corner Bartizan Watch-Turrets (Ecktürmchen) clinging to upper corners of Zytturm!
      for (const btx of [wx + 86, wx + 14]) {
        drawIsoTexturedBox(ctx, btx, wz - 22, 156, 16, 16, 42, { topMat: "#0284c7", wallMat: "#f8fafc", shadow: false, relief: false }, camX, camZ);
        const bp = projectIso(btx + 8, wz - 14, 198, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#0284c7"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(bp.sx - 10, bp.sy + 2); ctx.lineTo(bp.sx, bp.sy - 20); ctx.lineTo(bp.sx + 10, bp.sy + 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      // Steep Glazed Roof Spire with Iconic Zug Royal-Blue & Snow-White Diagonal Chevron Bands!
      const zb = projectIso(wx + 58, wz - 41, 198, camX, camZ);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(zb.sx - 40, zb.sy + 6);
      ctx.lineTo(zb.sx, zb.sy - 84);
      ctx.lineTo(zb.sx + 40, zb.sy + 6);
      ctx.closePath();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.clip();
      ctx.fillStyle = "#0284c7";
      for (let sy = -76; sy <= 12; sy += 20) {
        ctx.beginPath();
        ctx.moveTo(zb.sx - 44, zb.sy + sy);
        ctx.lineTo(zb.sx, zb.sy + sy - 10);
        ctx.lineTo(zb.sx + 44, zb.sy + sy);
        ctx.lineTo(zb.sx + 44, zb.sy + sy + 10);
        ctx.lineTo(zb.sx, zb.sy + sy);
        ctx.lineTo(zb.sx - 44, zb.sy + sy + 10);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(zb.sx - 40, zb.sy + 6); ctx.lineTo(zb.sx, zb.sy - 84); ctx.lineTo(zb.sx + 40, zb.sy + 6); ctx.closePath(); ctx.stroke();
      const ck = projectIso(wx + 58, wz - 8.6, 152, camX, camZ);
      ctx.fillStyle = "#0c4a6e"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(ck.sx, ck.sy, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(ck.sx, ck.sy); ctx.lineTo(ck.sx + 8, ck.sy - 8); ctx.moveTo(ck.sx, ck.sy); ctx.lineTo(ck.sx - 6, ck.sy - 5); ctx.stroke();
      ctx.restore();
      const fl = projectIso(wx + 58, wz - 8, 102, camX, camZ);
      if (window.ZCR && window.ZCR.drawCantonFlag) {
        window.ZCR.drawCantonFlag(ctx, "ZG", fl.sx - 14, fl.sy - 14, 28);
      }
      drawLandmarkPlaque(wx + 58, wz - 41, 298, "🕰️ ZYTTURM ZUG");
    } else if (style === "eth_dome") {
      // === 9. REAL ETH ZÜRICH SEMPER HAUPTGEBÄUDE (TRIUMPHAL ARCH LOGGIA + CORINTHIAN PEDIMENT + RIBBED CUPOLA DOME & WHITE LANTERN!) ===
      drawIsoTexturedBox(ctx, wx + 4, wz - 90, 0, 116, 84, 148, {
        topMat: "slate_roof",
        wallMat: "zurich_limestone",
        groundArcade: true,
        windows: true,
        shadow: true
      }, camX, camZ);
      // Central Semper Triumphal Projection + Triple Arched Loggia + Triangular Classical Pediment
      drawIsoTexturedBox(ctx, wx + 28, wz - 16, 0, 68, 14, 154, { topMat: "zurich_limestone", wallMat: "#f1f5f9", windows: false, shadow: false, relief: false }, camX, camZ);
      for (const aOff of [35, 55, 75]) {
        drawArchOpeningU(wx + aOff, wz - 1.4, 52, 14, 48, "#1e293b", "#cbd5e1", false);
      }
      const pL = projectIso(wx + 24, wz - 1, 154, camX, camZ);
      const pC = projectIso(wx + 62, wz - 1, 178, camX, camZ);
      const pR = projectIso(wx + 100, wz - 1, 154, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(pL.sx, pL.sy); ctx.lineTo(pC.sx, pC.sy); ctx.lineTo(pR.sx, pR.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      // Iconic Semper Drum + Ribbed Greenish-Grey Cupola Dome + White Stone Lantern!
      drawIsoTexturedBox(ctx, wx + 32, wz - 72, 148, 60, 48, 36, { topMat: "copper_roof", wallMat: "zurich_limestone", shadow: false, relief: false }, camX, camZ);
      const dB = projectIso(wx + 62, wz - 48, 184, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#3f7d6e"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(dB.sx - 36, dB.sy + 4);
      ctx.quadraticCurveTo(dB.sx - 30, dB.sy - 44, dB.sx, dB.sy - 54);
      ctx.quadraticCurveTo(dB.sx + 30, dB.sy - 44, dB.sx + 36, dB.sy + 4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // White stone cupola lantern on top
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(dB.sx - 8, dB.sy - 68, 16, 16);
      ctx.strokeRect(dB.sx - 8, dB.sy - 68, 16, 16);
      ctx.fillStyle = "#2d8a72";
      ctx.beginPath(); ctx.arc(dB.sx, dB.sy - 68, 8, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 44, 272, "🏛️ ETH ZÜRICH");
    } else if (style === "zoo_masoala") {
      // === 10. REAL ZOO ZÜRICH MASOALA RAINFOREST GLASS VAULT (TUBULAR-STEEL ETFE RIBBED ARCH OVER MADAGASCAR PALMS!) ===
      drawIsoTexturedBox(ctx, wx + 4, wz - 90, 0, 116, 86, 56, { topMat: "alpine_grass", wallMat: "zurich_limestone", shadow: true, relief: false }, camX, camZ);
      const zB = projectIso(wx + 62, wz - 46, 56, camX, camZ);
      ctx.save();
      ctx.fillStyle = "rgba(186, 230, 253, 0.62)";
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.ellipse(zB.sx, zB.sy, 66, 58, 0, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Lush Madagascar palms glowing inside
      ctx.fillStyle = "#15803d";
      for (const [px, py, r] of [[-22, -16, 18], [18, -18, 22], [0, -28, 20]]) {
        ctx.beginPath(); ctx.arc(zB.sx + px, zB.sy + py, r, 0, Math.PI * 2); ctx.fill();
      }
      // Tubular White Steel ETFE Roof Ribs!
      ctx.strokeStyle = "rgba(248, 250, 252, 0.85)";
      ctx.lineWidth = 1.8;
      for (const rx of [-36, -12, 12, 36]) {
        ctx.beginPath(); ctx.ellipse(zB.sx + rx * 0.4, zB.sy, Math.abs(rx) + 12, 56, 0, Math.PI, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 44, 152, "🌴 MASOALA HALLE");
    } else if (style === "cern_globe") {
      // === 11. REAL CERN GLOBE OF SCIENCE & INNOVATION (CURVED TIMBER LOUVER DOUBLE-SPHERE + GLOWING LHC COLLIDER RING!) ===
      drawIsoTexturedBox(ctx, wx + 10, wz - 90, 0, 104, 86, 18, { topMat: "swiss_cobble", wallMat: "armored_steel", shadow: true, relief: false }, camX, camZ);
      const gp = projectIso(wx + 62, wz - 46, 78, camX, camZ);
      ctx.save();
      const pulse = 1 + Math.sin((time || 0) * 0.006) * 0.06;
      ctx.strokeStyle = "rgba(56, 189, 248, 0.90)";
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.ellipse(gp.sx, gp.sy + 38, 64 * pulse, 22 * pulse, 0, 0, Math.PI * 2); ctx.stroke();
      // Warm Glowing Inner Glass Core + Outer Sculpted Spruce-Cedar Timber Louver Shell!
      const sphGrad = ctx.createRadialGradient(gp.sx - 18, gp.sy - 18, 8, gp.sx, gp.sy, 54);
      sphGrad.addColorStop(0, "#f59e0b");
      sphGrad.addColorStop(0.55, "#b45309");
      sphGrad.addColorStop(1, "#451a03");
      ctx.fillStyle = sphGrad;
      ctx.strokeStyle = "#fef3c7";
      ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(gp.sx, gp.sy, 53, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Signature Curved Diagonal Timber Louver Arcs wrapping the CERN Globe!
      ctx.strokeStyle = "rgba(254, 243, 199, 0.65)";
      ctx.lineWidth = 1.6;
      for (const rOff of [-30, -15, 0, 15, 30]) {
        const wArc = Math.sqrt(Math.max(10, 53 * 53 - rOff * rOff));
        ctx.beginPath(); ctx.ellipse(gp.sx, gp.sy + rOff, wArc, 9, 0, 0, Math.PI * 2); ctx.stroke();
      }
      for (const xArc of [-24, 0, 24]) {
        ctx.beginPath(); ctx.ellipse(gp.sx, gp.sy, Math.abs(xArc) + 8, 52, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 46, 168, "🌐 CERN GLOBE");
    } else if (style === "chillon") {
      // === 12. REAL MONTREUX CHÂTEAU DE CHILLON (ISLAND FORTRESS + 3 CYLINDRICAL CONICAL LAKESIDE TURRETS + CENTRAL DONJON!) ===
      drawIsoTexturedBox(ctx, wx - 44, wz - 48, -6, 158, 86, 14, { topMat: "masonry_wall", wallMat: "masonry_wall", shadow: false, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, wx - 28, wz - 38, 8, 126, 62, 112, {
        topMat: "terracotta_roof",
        wallMat: "#f5f5f4",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        roofH: 34,
        windows: true,
        shadow: true
      }, camX, camZ);
      // Tall Rectangular Central Donjon Keep
      drawIsoTexturedBox(ctx, wx + 16, wz - 36, 118, 42, 38, 76, {
        topMat: "terracotta_roof", wallMat: "#f5f5f4", roofStyle: "gable", roofMat: "terracotta_roof", roofH: 26, shadow: false, relief: false
      }, camX, camZ);
      // Iconic 3 Lakeside Cylindrical White Turrets with Steep Conical Terracotta Witch-Hat Roofs!
      for (const [tx, tz, th] of [[wx - 28, wz + 16, 126], [wx + 32, wz + 18, 134], [wx + 92, wz + 16, 126]]) {
        drawIsoTexturedBox(ctx, tx - 10, tz - 10, 8, 22, 22, th - 8, { topMat: "terracotta_roof", wallMat: "#f8fafc", shadow: false, relief: false }, camX, camZ);
        const tp = projectIso(tx + 1, tz + 1, th, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#9a3412"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(tp.sx - 18, tp.sy + 4); ctx.lineTo(tp.sx, tp.sy - 42); ctx.lineTo(tp.sx + 18, tp.sy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      drawLandmarkPlaque(wx + 35, wz - 8, 256, "🏰 CHÂTEAU DE CHILLON");
    } else if (style === "rheinfall") {
      // === 13. REAL RHEINFALL SCHAFFHAUSEN (150m HORSESHOE CATARACT + CENTRAL RHEINFALLFELSEN ROCK + SWISS FLAG + SCHLOSS LAUFEN!) ===
      const rfP = projectIso(wx + 24, wz - 12, 0, camX, camZ);
      ctx.save();
      const pulse = Math.sin((time || 0) * 0.012) * 5;
      const wGrad = ctx.createLinearGradient(rfP.sx, rfP.sy - 90, rfP.sx, rfP.sy + 28);
      wGrad.addColorStop(0, "rgba(186, 230, 253, 0.96)");
      wGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.96)");
      wGrad.addColorStop(1, "rgba(56, 189, 248, 0.72)");
      ctx.fillStyle = wGrad;
      ctx.beginPath(); ctx.roundRect(rfP.sx - 102, rfP.sy - 74, 204, 88, 20); ctx.fill();
      ctx.strokeStyle = "rgba(14, 165, 233, 0.58)"; ctx.lineWidth = 3.2;
      for (let i = -84; i <= 84; i += 20) {
        const yOff = ((time * 0.09 + i * 7) % 24);
        ctx.beginPath(); ctx.moveTo(rfP.sx + i, rfP.sy - 70 + yOff * 0.4); ctx.lineTo(rfP.sx + i, rfP.sy + 8 + yOff * 0.25); ctx.stroke();
      }
      ctx.fillStyle = "rgba(255, 255, 255, 0.90)";
      for (let m = -88; m <= 88; m += 26) {
        ctx.beginPath(); ctx.arc(rfP.sx + m, rfP.sy + 14 + ((m % 2) * 4), 20 + pulse * 0.4, 0, Math.PI * 2); ctx.fill();
      }
      // Twin Iconic Rheinfall Limestone Pinnacles (Central Rheinfallfelsen with Swiss Flag!)
      for (const [rx, rh] of [[-46, 62], [6, 92]]) {
        ctx.fillStyle = "#57534e"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rfP.sx + rx - 22, rfP.sy + 12);
        ctx.lineTo(rfP.sx + rx - 10, rfP.sy - rh);
        ctx.lineTo(rfP.sx + rx + 10, rfP.sy - rh + 4);
        ctx.lineTo(rfP.sx + rx + 22, rfP.sy + 12);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      if (window.ZCR && window.ZCR.drawSwissFlag) {
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(rfP.sx + 6, rfP.sy - 90); ctx.lineTo(rfP.sx + 6, rfP.sy - 122); ctx.stroke();
        window.ZCR.drawSwissFlag(ctx, rfP.sx + 8, rfP.sy - 122, 18);
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 24, wz - 12, 152, "🌊 RHEINFALL");
    } else if (style === "thun") {
      // === 14. REAL SCHLOSS THUN (RADIANT WHITE ZÄHRINGEN CASTLE KEEP + 4 ICONIC SCARLET CONICAL CORNER TURRETS!) ===
      drawIsoTexturedBox(ctx, wx + 12, wz - 76, 0, 96, 68, 174, {
        topMat: "terracotta_roof",
        wallMat: "#f8fafc",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        roofH: 42,
        windows: true,
        shadow: true
      }, camX, camZ);
      for (const [cx, cz] of [[wx + 96, wz - 80], [wx + 6, wz - 80], [wx + 96, wz - 20], [wx + 6, wz - 20]]) {
        drawIsoTexturedBox(ctx, cx, cz, 128, 20, 20, 62, { topMat: "terracotta_roof", wallMat: "#ffffff", shadow: false, relief: false }, camX, camZ);
        const tp = projectIso(cx + 10, cz + 10, 190, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#b91c1c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(tp.sx - 14, tp.sy + 2); ctx.lineTo(tp.sx, tp.sy - 32); ctx.lineTo(tp.sx + 14, tp.sy + 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      drawLandmarkPlaque(wx + 60, wz - 42, 248, "🏰 SCHLOSS THUN");
    } else if (style === "bellinzona") {
      // === 15. REAL UNESCO CASTELGRANDE BELLINZONA (SWALLOWTAIL GHIBELLINE BATTLEMENTS + TORRE NERA & TORRE BIANCA!) ===
      drawIsoTexturedBox(ctx, wx + 6, wz - 76, 0, 112, 68, 134, {
        topMat: "swiss_cobble",
        wallMat: "masonry_wall",
        roofStyle: "battlement",
        windows: false,
        shadow: true
      }, camX, camZ);
      // Torre Bianca (East, white-granite square tower) FIRST, Torre Nera (West, taller dark granite keep!) SECOND
      drawIsoTexturedBox(ctx, wx + 68, wz - 66, 0, 44, 44, 218, { topMat: "swiss_cobble", wallMat: "zurich_limestone", roofStyle: "battlement", shadow: true }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 8, wz - 66, 0, 42, 42, 252, { topMat: "slate_roof", wallMat: "armored_steel", roofStyle: "battlement", shadow: true }, camX, camZ);
      const fl = projectIso(wx + 60, wz - 6, 114, camX, camZ);
      if (window.ZCR && window.ZCR.drawCantonFlag) {
        window.ZCR.drawCantonFlag(ctx, "TI", fl.sx - 14, fl.sy - 14, 28);
      }
      drawLandmarkPlaque(wx + 56, wz - 42, 290, "🏰 CASTELGRANDE");
    } else if (style === "lugano") {
      // === 16. REAL SAN LORENZO LUGANO (LOMBARD RENAISSANCE MARBLE FACADE + ROSE WINDOW + CAMPANILE & TICINO PALM!) ===
      drawIsoTexturedBox(ctx, wx + 8, wz - 82, 0, 74, 62, 138, {
        topMat: "terracotta_roof",
        wallMat: "ticino_stucco",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        roofH: 34,
        windows: false,
        shadow: true
      }, camX, camZ);
      drawArchOpeningU(wx + 32, wz - 19.4, 2, 24, 40, "#451a03", "#fef3c7", false);
      drawRoseWindow(wx + 44, wz - 19.2, 86, 14, "#fef3c7", "#fb923c");
      // Slender Saffron-Ochre Campanile Bell Tower with Domed Belfry!
      drawIsoTexturedBox(ctx, wx + 74, wz - 68, 0, 44, 44, 214, { topMat: "terracotta_roof", wallMat: "ticino_stucco", windows: false, shadow: true }, camX, camZ);
      drawArchOpeningU(wx + 86, wz - 23.4, 168, 20, 32, "#1c1917", "#fef3c7", false);
      const lb = projectIso(wx + 96, wz - 46, 214, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#c2410c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(lb.sx - 24, lb.sy + 4); ctx.quadraticCurveTo(lb.sx, lb.sy - 46, lb.sx + 24, lb.sy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      const fl = projectIso(wx + 96, wz - 22, 128, camX, camZ);
      if (window.ZCR && window.ZCR.drawCantonFlag) {
        window.ZCR.drawCantonFlag(ctx, "TI", fl.sx - 13, fl.sy - 13, 26);
      }
      drawLandmarkPlaque(wx + 60, wz - 42, 272, "⛪ SAN LORENZO");
    } else if (style === "lausanne" || style === "fribourg" || style === "chur_cathedral") {
      // === 17. REAL CATHÉDRALE DE LAUSANNE / ST-NICOLAS FRIBOURG / CHUR CATHEDRAL (GOTHIC ROSE WINDOW + FLÈCHE LANTERN SPIRE!) ===
      const wallM = style === "fribourg" ? "bern_sandstone" : "zurich_limestone";
      const spireCol = style === "lausanne" ? "#334155" : style === "fribourg" ? "#64748b" : "#9a3412";
      drawIsoTexturedBox(ctx, wx + 16, wz - 80, 0, 88, 72, 214, {
        topMat: "slate_roof",
        wallMat: wallM,
        windows: false,
        shadow: true
      }, camX, camZ);
      drawArchOpeningU(wx + 46, wz - 7.4, 2, 28, 46, "#1e293b", "#e2e8f0", true);
      drawRoseWindow(wx + 60, wz - 7.2, 134, 18, "#e2e8f0", "#38bdf8");
      const sp = projectIso(wx + 60, wz - 44, 214, camX, camZ);
      ctx.save();
      ctx.fillStyle = spireCol; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(sp.sx - 32, sp.sy + 4); ctx.lineTo(sp.sx, sp.sy - 88); ctx.lineTo(sp.sx + 32, sp.sy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 60, wz - 44, 316, style === "lausanne" ? "⛪ CATHÉDRALE LAUSANNE" : style === "fribourg" ? "⛪ ST-NICOLAS" : "⛪ CHUR CATHEDRAL");
    } else if (style === "munot") {
      // === 18. REAL SCHAFFHAUSEN MUNOT (WIDE CYLINDRICAL CIRCULAR STONE RING FORTRESS + CASEMATES + CENTRAL WATCHTOWER!) ===
      const mc = projectIso(wx + 62, wz - 44, 0, camX, camZ);
      const mt = projectIso(wx + 62, wz - 44, 118, camX, camZ);
      ctx.save();
      const cylGrad = ctx.createLinearGradient(mc.sx - 60, mc.sy, mc.sx + 60, mc.sy);
      cylGrad.addColorStop(0, "#64748b");
      cylGrad.addColorStop(0.55, "#a8a29e");
      cylGrad.addColorStop(1, "#78716c");
      ctx.fillStyle = cylGrad; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(mc.sx, mc.sy, 58, 26, 0, 0, Math.PI);
      ctx.lineTo(mt.sx - 58, mt.sy);
      ctx.ellipse(mt.sx, mt.sy, 58, 26, 0, Math.PI, Math.PI * 2, true);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Battlement Top Deck + Recessed Arched Cannon Casemates
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath(); ctx.ellipse(mt.sx, mt.sy, 58, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1c1917";
      for (const cxOff of [-36, -12, 12, 36]) {
        ctx.beginPath(); ctx.arc(mc.sx + cxOff, mc.sy - 48, 6.5, Math.PI, Math.PI * 2); ctx.lineTo(mc.sx + cxOff + 6.5, mc.sy - 36); ctx.lineTo(mc.sx + cxOff - 6.5, mc.sy - 36); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      drawIsoTexturedBox(ctx, wx + 44, wz - 62, 118, 36, 36, 72, { topMat: "terracotta_roof", wallMat: "zurich_limestone", shadow: false, relief: false }, camX, camZ);
      const mp = projectIso(wx + 62, wz - 44, 190, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#b91c1c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(mp.sx - 24, mp.sy + 3); ctx.lineTo(mp.sx, mp.sy - 44); ctx.lineTo(mp.sx + 24, mp.sy + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawLandmarkPlaque(wx + 62, wz - 44, 254, "🏰 MUNOT FORTRESS");
    } else if (style === "einsiedeln") {
      // === 19. REAL KLOSTER EINSIEDELN (SWEEPING BAROQUE ABBEY FACADE + TWIN COPPER BELL TOWERS!) ===
      drawIsoTexturedBox(ctx, wx + 18, wz - 80, 0, 84, 62, 162, { topMat: "slate_roof", wallMat: "stgallen_baroque", roofStyle: "gable", roofMat: "slate_roof", roofH: 34, windows: true, shadow: true }, camX, camZ);
      for (const tx of [wx + 76, wx + 2]) {
        drawIsoTexturedBox(ctx, tx, wz - 60, 0, 42, 44, 212, { topMat: "copper_roof", wallMat: "zurich_limestone", windows: true, shadow: true }, camX, camZ);
        const eb = projectIso(tx + 21, wz - 38, 212, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#2d8a72"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(eb.sx - 18, eb.sy + 3); ctx.quadraticCurveTo(eb.sx - 12, eb.sy - 28, eb.sx, eb.sy - 56); ctx.quadraticCurveTo(eb.sx + 12, eb.sy - 28, eb.sx + 18, eb.sy + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      drawLandmarkPlaque(wx + 60, wz - 38, 284, "⛪ KLOSTER EINSIEDELN");
    } else if (style === "sion") {
      // === 20. REAL SION VALAIS (CHÂTEAU DE TOURBILLON CRENELLATED KEEP + VALÈRE BASILICA!) ===
      drawIsoTexturedBox(ctx, wx + 8, wz - 82, 0, 108, 76, 166, { topMat: "swiss_cobble", wallMat: "masonry_wall", roofStyle: "battlement", windows: true, shadow: true }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 32, wz - 66, 166, 56, 46, 56, { topMat: "terracotta_roof", wallMat: "zurich_limestone", roofStyle: "gable", roofMat: "terracotta_roof", roofH: 28, shadow: false }, camX, camZ);
      drawLandmarkPlaque(wx + 60, wz - 42, 266, "🏰 CHÂTEAU TOURBILLON");
    } else if (style === "tell_monument" || style === "aarau_solothurn") {
      // === 21. REAL ALTDORF WILHELM TELL DENKMAL (TÄLLITURM TOWER + BRONZE WILLIAM TELL & SON STATUE) / STADTTURM ===
      drawIsoTexturedBox(ctx, wx + 22, wz - 76, 0, 74, 64, 198, { topMat: "terracotta_roof", wallMat: "zurich_limestone", windows: true, shadow: true }, camX, camZ);
      const tb = projectIso(wx + 59, wz - 44, 198, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#b91c1c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(tb.sx - 35, tb.sy + 4); ctx.lineTo(tb.sx, tb.sy - 64); ctx.lineTo(tb.sx + 35, tb.sy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      const ck = projectIso(wx + 59, wz - 11.4, 150, camX, camZ);
      ctx.fillStyle = "#fef9c3"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(ck.sx, ck.sy, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (style === "tell_monument") {
        // Bronze William Tell with Crossbow & Son Walter on Stone Pedestal in Front of Tälliturm!
        const st = projectIso(wx + 59, wz - 4, 28, camX, camZ);
        ctx.fillStyle = "#94a3b8"; ctx.fillRect(st.sx - 14, st.sy - 4, 28, 22);
        ctx.fillStyle = "#292524";
        ctx.fillRect(st.sx - 5, st.sy - 30, 8, 26); // Tell
        ctx.beginPath(); ctx.arc(st.sx - 1, st.sy - 34, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(st.sx + 5, st.sy - 20, 5, 16); // Son Walter
        ctx.beginPath(); ctx.arc(st.sx + 7.5, st.sy - 23, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(st.sx - 14, st.sy - 32); ctx.lineTo(st.sx + 4, st.sy - 24); ctx.stroke();
      }
      ctx.restore();
      drawLandmarkPlaque(wx + 59, wz - 44, 278, style === "tell_monument" ? "🏹 WILHELM TELL" : "🕰️ ALTE STADTTURM");
    } else if (style === "interlaken_harder") {
      // === 22. REAL INTERLAKEN HARDER KULM BELLE ÉPOQUE RED-TURRETED ALPINE PANORAMA PAVILION! ===
      drawIsoTexturedBox(ctx, wx + 14, wz - 76, 0, 92, 68, 162, {
        topMat: "terracotta_roof",
        wallMat: "#fef3c7",
        roofStyle: "chalet",
        roofMat: "terracotta_roof",
        roofH: 46,
        windows: true,
        groundArcade: true,
        flowerBoxes: true,
        shadow: true
      }, camX, camZ);
      // Iconic Harder Kulm Red-Conical Corner Turret!
      drawIsoTexturedBox(ctx, wx + 82, wz - 30, 118, 26, 26, 62, { topMat: "terracotta_roof", wallMat: "#fef3c7", shadow: false, relief: false }, camX, camZ);
      const hp = projectIso(wx + 95, wz - 17, 180, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#b91c1c"; ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(hp.sx - 18, hp.sy + 3); ctx.lineTo(hp.sx, hp.sy - 42); ctx.lineTo(hp.sx + 18, hp.sy + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      const fp = projectIso(wx + 58, wz - 42, 212, camX, camZ);
      if (window.ZCR && window.ZCR.drawSwissFlag) {
        window.ZCR.drawSwissFlag(ctx, fp.sx - 12, fp.sy - 26, 22);
      }
      drawLandmarkPlaque(wx + 60, wz - 42, 256, "🏔️ HARDER KULM");
    }
  }

  // --- WORLD-FAMOUS SWISS SBB MONDAINE STATION CLOCK (WHITE FACE, BLACK TICKS, RED LOLLIPOP SECOND HAND!) ---
  function drawSbbMondaineClock(ctx, sx, sy, r, time) {
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = Math.max(1.8, r * 0.16);
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // 12 Crisp Black SBB Hour Bars
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = Math.max(1.2, r * 0.11);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const inner = i % 3 === 0 ? r * 0.56 : r * 0.68;
      ctx.beginPath();
      ctx.moveTo(sx + Math.cos(a) * inner, sy + Math.sin(a) * inner);
      ctx.lineTo(sx + Math.cos(a) * (r * 0.88), sy + Math.sin(a) * (r * 0.88));
      ctx.stroke();
    }
    // Hour & Minute Hands
    ctx.lineWidth = Math.max(1.8, r * 0.15);
    ctx.beginPath();
    ctx.moveTo(sx, sy); ctx.lineTo(sx - r * 0.42, sy - r * 0.28);
    ctx.moveTo(sx, sy); ctx.lineTo(sx + r * 0.56, sy - r * 0.46);
    ctx.stroke();
    // Iconic Red Lollipop Second Hand!
    const secAng = ((time || 0) * 0.0018) % (Math.PI * 2);
    const lx = sx + Math.cos(secAng) * (r * 0.68);
    const ly = sy + Math.sin(secAng) * (r * 0.68);
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = Math.max(1.2, r * 0.09);
    ctx.beginPath();
    ctx.moveTo(sx, sy); ctx.lineTo(lx, ly);
    ctx.stroke();
    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.arc(lx, ly, Math.max(2.2, r * 0.16), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // --- COMPLETE REAL-WORLD ARCHITECTURAL CATALOG FOR ALL 37 INTERNATIONAL & REGIONAL AIRPORTS! ---
  // Captures each airport's actual terminal architecture, multi-terminal layout (Main NE + Sister NW + Airfield Satellite),
  // inter-terminal Skybridge / APM / AirTrain / Skytrain, bespoke ATC Control Tower silhouette, and authentic gate labels.
  const AIRPORT_TERMINAL_PROFILES = {
    ZRH: {
      code: "ZRH", isSwiss: true, archKind: "zrh_airside_sail", sisterArch: "zrh_circle", atcStyle: "zrh_swiss",
      mainTerm: "AIRSIDE • T2", mainBadge: "T2 • DOCK A/B", mainName: "✈ FLUGHAFEN ZÜRICH • KLOTEN (ZRH)",
      sisterTerm: "THE CIRCLE • T1", sisterBadge: "T1 • CIRCLE",
      satelliteTerm: "MIDFIELD DOCK E", satelliteBadge: "DOCK E",
      hasSkybridge: true, skybridgeName: "SKYMETRO • T1 ↔ AIRSIDE", skybridgeCol: "#0369a1",
      accentCol: "#0369a1", trimCol: "#dc2626", roofTint: "#f1f5f9",
      gateLabels: ["DOCK A1", "DOCK B2", "DOCK E1"], terminalCount: 3
    },
    BSL: {
      code: "BSL", isSwiss: true, archKind: "bsl_trinational", sisterArch: "bsl_north", atcStyle: "euro_modern",
      mainTerm: "SOUTH HALL • CH/DE", mainBadge: "CH • FR • DE", mainName: "✈ EUROAIRPORT BASEL (BSL)",
      sisterTerm: "NORTH PIER • FR", sisterBadge: "SECTEUR FR",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "EUROAIRPORT • FR ↔ CH", skybridgeCol: "#14532d",
      accentCol: "#14532d", trimCol: "#dc2626", roofTint: "#e2e8f0",
      gateLabels: ["GATE 1", "GATE 22", "GATE 41"], terminalCount: 2
    },
    GVA: {
      code: "GVA", isSwiss: true, archKind: "gva_aile_est", sisterArch: "gva_t1", atcStyle: "euro_modern",
      mainTerm: "AILE EST • EAST WING", mainBadge: "AILE EST", mainName: "✈ AÉROPORT GENÈVE (GVA)",
      sisterTerm: "TERMINAL 1 • T1", sisterBadge: "T1 • MAIN",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "GVA • T1 ↔ AILE EST", skybridgeCol: "#c2410c",
      accentCol: "#c2410c", trimCol: "#0f766e", roofTint: "#1e3a5f",
      gateLabels: ["GATE C1", "GATE A4", "GATE B2"], terminalCount: 2
    },
    SFO: {
      code: "SFO", archKind: "sfo_som_truss", sisterArch: "sfo_harvey_milk", atcStyle: "sfo_torch",
      mainTerm: "INT'L TERMINAL", mainBadge: "INT'L • A/G", mainName: "✈ SAN FRANCISCO INT'L (SFO)",
      sisterTerm: "HARVEY MILK T1 • T2/T3", sisterBadge: "T1 • T2 • T3",
      satelliteTerm: "BOARDING AREA G", satelliteBadge: "CONCOURSE G",
      hasSkybridge: true, skybridgeName: "SFO AIRTRAIN • T1 ↔ INT'L", skybridgeCol: "#1d4ed8",
      accentCol: "#1e3a8a", trimCol: "#38bdf8", roofTint: "#f8fafc",
      gateLabels: ["GATE G91", "GATE A2", "GATE B12"], terminalCount: 4
    },
    SJC: {
      code: "SJC", archKind: "sjc_silicon_wave", sisterArch: "modern_wave", atcStyle: "euro_modern",
      mainTerm: "TERMINAL B", mainBadge: "TERMINAL B", mainName: "✈ SAN JOSÉ MINETA (SJC)",
      sisterTerm: "TERMINAL A", sisterBadge: "TERMINAL A",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "SJC CONNECTOR • A ↔ B", skybridgeCol: "#ea580c",
      accentCol: "#0369a1", trimCol: "#ea580c", roofTint: "#e2e8f0",
      gateLabels: ["GATE 19", "GATE 24", "GATE 9"], terminalCount: 2
    },
    PVG: {
      code: "PVG", archKind: "pvg_gullwing", sisterArch: "pvg_t1_arch", atcStyle: "pvg_slender",
      mainTerm: "T2 航站楼 • TERMINAL 2", mainBadge: "T2 • 浦东", mainName: "✈ 浦东国际机场 PVG • T1/T2",
      sisterTerm: "T1 航站楼 • TERMINAL 1", sisterBadge: "T1 • 浦东",
      satelliteTerm: "S1/S2 卫星厅 • MAGNOLIA", satelliteBadge: "S1 / S2",
      hasSkybridge: true, skybridgeName: "PVG 捷运连廊 • T1 ↔ T2", skybridgeCol: "#0284c7",
      accentCol: "#0369a1", trimCol: "#38bdf8", roofTint: "#f8fafc",
      gateLabels: ["D71", "G101", "H120"], terminalCount: 4
    },
    SHA: {
      code: "SHA", archKind: "sha_spacegrid", sisterArch: "modern_wave", atcStyle: "pvg_slender",
      mainTerm: "T2 航站楼 • 虹桥枢纽", mainBadge: "T2 • 虹桥", mainName: "✈ 上海虹桥国际机场 (SHA)",
      sisterTerm: "T1 航站楼 • 国际/港澳台", sisterBadge: "T1 • 虹桥",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "虹桥枢纽连廊 • T1 ↔ T2", skybridgeCol: "#0284c7",
      accentCol: "#0369a1", trimCol: "#16a34a", roofTint: "#e0f2fe",
      gateLabels: ["GATE 25", "GATE 48", "GATE 12"], terminalCount: 2
    },
    DXB: {
      code: "DXB", archKind: "dxb_t3_wing", sisterArch: "dxb_t1_gold", atcStyle: "dxb_curved",
      mainTerm: "TERMINAL 3 • EMIRATES", mainBadge: "T3 • EMIRATES", mainName: "✈ DUBAI INT'L (DXB • T1/T3)",
      sisterTerm: "TERMINAL 1 • CONCOURSE D", sisterBadge: "T1 • CONC D",
      satelliteTerm: "CONCOURSE A • A380 HUB", satelliteBadge: "CONCOURSE A",
      hasSkybridge: true, skybridgeName: "DXB APM • T1 ↔ T3", skybridgeCol: "#b91c1c",
      accentCol: "#b91c1c", trimCol: "#d4af37", roofTint: "#e2e8f0",
      gateLabels: ["CONC B12", "CONC A2", "CONC D4"], terminalCount: 3
    },
    SIN: {
      code: "SIN", archKind: "sin_jewel_changi", sisterArch: "sin_t1_tropical", atcStyle: "changi_disc",
      mainTerm: "JEWEL CHANGI • T2/T3", mainBadge: "JEWEL • T2/T3", mainName: "✈ CHANGI INT'L (SIN • JEWEL)",
      sisterTerm: "TERMINAL 1 • T1", sisterBadge: "TERMINAL 1",
      satelliteTerm: "TERMINAL 4 • CHANGI", satelliteBadge: "TERMINAL 4",
      hasSkybridge: true, skybridgeName: "SKYTRAIN • T1 ↔ JEWEL/T3", skybridgeCol: "#0f766e",
      accentCol: "#1e3a8a", trimCol: "#f59e0b", roofTint: "#bae6fd",
      gateLabels: ["GATE A1", "GATE B4", "GATE C12"], terminalCount: 4
    },
    PEK: {
      code: "PEK", archKind: "pek_dragon_t3", sisterArch: "pek_t2_curve", atcStyle: "pek_imperial",
      mainTerm: "T3 航站楼 • DRAGON", mainBadge: "T3 • 首都", mainName: "✈ 北京首都国际机场 (PEK • T3)",
      sisterTerm: "T1 / T2 航站楼", sisterBadge: "T1 • T2",
      satelliteTerm: "T3E 国际指廊 • CONCOURSE E", satelliteBadge: "T3E",
      hasSkybridge: true, skybridgeName: "首都机场捷运 • T2 ↔ T3", skybridgeCol: "#b91c1c",
      accentCol: "#991b1b", trimCol: "#eab308", roofTint: "#facc15",
      gateLabels: ["E10", "C22", "D08"], terminalCount: 3
    },
    HKG: {
      code: "HKG", archKind: "hkg_foster_vaults", sisterArch: "hkg_skypier", atcStyle: "hkg_tall",
      mainTerm: "T1 客運大樓 • TERMINAL 1", mainBadge: "T1 • 赤鱲角", mainName: "✈ 香港國際機場 (HKG • T1)",
      sisterTerm: "T2 / SKYPIER • 海天碼頭", sisterBadge: "T2 • SKYPIER",
      satelliteTerm: "MIDFIELD CONCOURSE • 中場", satelliteBadge: "MIDFIELD",
      hasSkybridge: true, skybridgeName: "SKY BRIDGE 天際走廊 • T2 ↔ T1", skybridgeCol: "#0f766e",
      accentCol: "#0f766e", trimCol: "#e2e8f0", roofTint: "#f1f5f9",
      gateLabels: ["GATE 1", "GATE 23", "GATE 205"], terminalCount: 3
    },
    HND: {
      code: "HND", archKind: "hnd_catenary_edo", sisterArch: "hnd_t1_t2", atcStyle: "hnd_crimson",
      mainTerm: "第3ターミナル • T3 INT'L", mainBadge: "T3 • 国際線", mainName: "✈ 東京羽田国際空港 (HND)",
      sisterTerm: "第1・第2ターミナル • T1/T2", sisterBadge: "T1 • T2",
      satelliteTerm: "T2 INT'L PIER • 第2国際", satelliteBadge: "T2 PIER",
      hasSkybridge: true, skybridgeName: "HANEDA SHUTTLE • T1/T2 ↔ T3", skybridgeCol: "#1e40af",
      accentCol: "#1e3a8a", trimCol: "#dc2626", roofTint: "#f1f5f9",
      gateLabels: ["GATE 108", "GATE 112", "GATE 62"], terminalCount: 3
    },
    ICN: {
      code: "ICN", archKind: "icn_phoenix_wing", sisterArch: "icn_t2_phoenix", atcStyle: "icn_flared",
      mainTerm: "제1여객터미널 • T1", mainBadge: "T1 • 인천", mainName: "✈ 인천국제공항 (ICN • T1/T2)",
      sisterTerm: "제2여객터미널 • T2", sisterBadge: "T2 • 인천",
      satelliteTerm: "탑승동 • SHUTTLE CONCOURSE", satelliteBadge: "CONCOURSE",
      hasSkybridge: true, skybridgeName: "ICN SHUTTLE • T2 ↔ T1", skybridgeCol: "#0284c7",
      accentCol: "#0369a1", trimCol: "#dc2626", roofTint: "#e2e8f0",
      gateLabels: ["GATE 28", "GATE 115", "GATE 248"], terminalCount: 3
    },
    LHR: {
      code: "LHR", archKind: "lhr_rogers_t5", sisterArch: "lhr_t2_queen", atcStyle: "lhr_mast",
      mainTerm: "TERMINAL 5 • HEATHROW", mainBadge: "T5 • ROGERS", mainName: "✈ LONDON HEATHROW (LHR • T2/T5)",
      sisterTerm: "TERMINAL 2 • T3", sisterBadge: "T2 • T3",
      satelliteTerm: "T5B / T4 SATELLITE", satelliteBadge: "T5B • T4",
      hasSkybridge: true, skybridgeName: "HEATHROW TRANSIT • T2/3 ↔ T5", skybridgeCol: "#4c1d95",
      accentCol: "#4c1d95", trimCol: "#c084fc", roofTint: "#f8fafc",
      gateLabels: ["GATE A10", "GATE B36", "GATE C52"], terminalCount: 4
    },
    CDG: {
      code: "CDG", archKind: "cdg_camembert_t1", sisterArch: "cdg_t2_vault", atcStyle: "cdg_sculpted",
      mainTerm: "TERMINAL 1 • ROISSY", mainBadge: "T1 • CAMEMBERT", mainName: "✈ PARIS CDG • ROISSY (T1/T2)",
      sisterTerm: "TERMINAL 2E / 2F", sisterBadge: "T2E • T2F",
      satelliteTerm: "HALL M • SATELLITE S4", satelliteBadge: "T2E • S4",
      hasSkybridge: true, skybridgeName: "CDGVAL • T2 ↔ T1", skybridgeCol: "#1d4ed8",
      accentCol: "#1e3a8a", trimCol: "#dc2626", roofTint: "#e7e5e4",
      gateLabels: ["SAT 1", "HALL K", "HALL L"], terminalCount: 3
    },
    MAD: {
      code: "MAD", archKind: "mad_rogers_t4", sisterArch: "mad_t1_t3", atcStyle: "euro_modern",
      mainTerm: "TERMINAL 4 • BARAJAS", mainBadge: "T4 • ROGERS", mainName: "✈ MADRID BARAJAS (MAD • T4)",
      sisterTerm: "TERMINAL 1 / 2 / 3", sisterBadge: "T1 • T2 • T3",
      satelliteTerm: "TERMINAL 4S • SATELLITE", satelliteBadge: "T4S",
      hasSkybridge: true, skybridgeName: "BARAJAS APM • T1-3 ↔ T4", skybridgeCol: "#dc2626",
      accentCol: "#b91c1c", trimCol: "#f59e0b", roofTint: "#fde68a",
      gateLabels: ["GATE H12", "GATE J44", "GATE S20"], terminalCount: 4
    },
    JFK: {
      code: "JFK", archKind: "jfk_twa_saarinen", sisterArch: "jfk_t4_t8", atcStyle: "jfk_tapered",
      mainTerm: "TWA FLIGHT CENTER • T5", mainBadge: "TWA • T5", mainName: "✈ NEW YORK JFK (T4/TWA•T5)",
      sisterTerm: "TERMINAL 4 • TERMINAL 8", sisterBadge: "T4 • T8",
      satelliteTerm: "TERMINAL 1 • INT'L", satelliteBadge: "TERMINAL 1",
      hasSkybridge: true, skybridgeName: "AIRTRAIN JFK • T4 ↔ T5", skybridgeCol: "#1e3a8a",
      accentCol: "#1e3a8a", trimCol: "#dc2626", roofTint: "#f8fafc",
      gateLabels: ["GATE B22", "GATE A4", "GATE 8"], terminalCount: 5
    },
    MUC: {
      code: "MUC", archKind: "muc_mac_forum", sisterArch: "muc_t1_modular", atcStyle: "muc_spire",
      mainTerm: "TERMINAL 2 • MAC FORUM", mainBadge: "T2 • MAC", mainName: "✈ FLUGHAFEN MÜNCHEN (MUC)",
      sisterTerm: "TERMINAL 1 • A–D", sisterBadge: "TERMINAL 1",
      satelliteTerm: "T2 SATELLITE • PTS", satelliteBadge: "T2 SAT",
      hasSkybridge: true, skybridgeName: "MAC FORUM • T1 ↔ T2", skybridgeCol: "#1e3a8a",
      accentCol: "#0f172a", trimCol: "#facc15", roofTint: "#f8fafc",
      gateLabels: ["GATE G14", "GATE H22", "GATE K08"], terminalCount: 3
    },
    BER: {
      code: "BER", archKind: "ber_gmp_colonnade", sisterArch: "ber_t2_box", atcStyle: "euro_modern",
      mainTerm: "TERMINAL 1 • WILLY BRANDT", mainBadge: "T1 • BER", mainName: "✈ BERLIN BRANDENBURG (BER)",
      sisterTerm: "TERMINAL 2 • BER", sisterBadge: "TERMINAL 2",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "BER WALKWAY • T2 ↔ T1", skybridgeCol: "#b91c1c",
      accentCol: "#991b1b", trimCol: "#d97706", roofTint: "#334155",
      gateLabels: ["GATE A04", "GATE B12", "GATE C06"], terminalCount: 2
    },
    VIE: {
      code: "VIE", archKind: "vie_skylink_twist", sisterArch: "vie_t1", atcStyle: "vie_twist",
      mainTerm: "TERMINAL 3 • SKYLINK", mainBadge: "T3 • SKYLINK", mainName: "✈ FLUGHAFEN WIEN (VIE • T1/T3)",
      sisterTerm: "TERMINAL 1 • 1A", sisterBadge: "T1 • 1A",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "VIE CONNECTOR • T1 ↔ T3", skybridgeCol: "#dc2626",
      accentCol: "#1e293b", trimCol: "#dc2626", roofTint: "#e2e8f0",
      gateLabels: ["GATE F08", "GATE G14", "GATE C31"], terminalCount: 2
    },
    AMS: {
      code: "AMS", archKind: "ams_schiphol_plaza", sisterArch: "ams_plaza_west", atcStyle: "ams_bronze",
      mainTerm: "DEPARTURES 3 • SCHIPHOL", mainBadge: "SCHIPHOL • DEP 3", mainName: "✈ AMSTERDAM SCHIPHOL (AMS)",
      sisterTerm: "SCHIPHOL PLAZA • DEP 1/2", sisterBadge: "DEP 1 • 2",
      satelliteTerm: "PIER E / F • KLM HUB", satelliteBadge: "PIER E / F",
      hasSkybridge: true, skybridgeName: "SCHIPHOL PLAZA • DEP 1-2 ↔ 3", skybridgeCol: "#0284c7",
      accentCol: "#0284c7", trimCol: "#facc15", roofTint: "#1e293b",
      gateLabels: ["GATE D24", "GATE E09", "GATE F04"], terminalCount: 3
    },
    FCO: {
      code: "FCO", archKind: "fco_travertine_wave", sisterArch: "fco_t1", atcStyle: "euro_modern",
      mainTerm: "TERMINAL 3 • PIER E", mainBadge: "T3 • FIUMICINO", mainName: "✈ ROMA FIUMICINO (FCO • T1/T3)",
      sisterTerm: "TERMINAL 1 • LEONARDO", sisterBadge: "TERMINAL 1",
      satelliteTerm: "PIER E • EXTRA-SCHENGEN", satelliteBadge: "PIER E",
      hasSkybridge: true, skybridgeName: "SKYBRIDGE • T1 ↔ T3", skybridgeCol: "#0369a1",
      accentCol: "#0369a1", trimCol: "#16a34a", roofTint: "#f5f0e1",
      gateLabels: ["GATE E11", "GATE A18", "GATE E32"], terminalCount: 3
    },
    MXP: {
      code: "MXP", archKind: "mxp_malpensa_ribs", sisterArch: "modern_wave", atcStyle: "euro_modern",
      mainTerm: "TERMINAL 1 • MALPENSA", mainBadge: "T1 • MXP", mainName: "✈ MILANO MALPENSA (MXP)",
      sisterTerm: "TERMINAL 2 • MXP", sisterBadge: "TERMINAL 2",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "MXP SHUTTLE • T2 ↔ T1", skybridgeCol: "#0f766e",
      accentCol: "#0f766e", trimCol: "#94a3b8", roofTint: "#cbd5e1",
      gateLabels: ["GATE A06", "GATE B14", "GATE B52"], terminalCount: 2
    },
    BCN: {
      code: "BCN", archKind: "bcn_bofill_sword", sisterArch: "modern_wave", atcStyle: "euro_modern",
      mainTerm: "TERMINAL 1 • BOFILL", mainBadge: "T1 • EL PRAT", mainName: "✈ BARCELONA EL PRAT (BCN)",
      sisterTerm: "TERMINAL 2A / 2B / 2C", sisterBadge: "TERMINAL 2",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "BCN LINK • T2 ↔ T1", skybridgeCol: "#b45309",
      accentCol: "#0369a1", trimCol: "#d97706", roofTint: "#f1f5f9",
      gateLabels: ["GATE B20", "GATE D10", "GATE A08"], terminalCount: 2
    },
    LIS: {
      code: "LIS", archKind: "lis_azulejo_modern", sisterArch: "lis_t2", atcStyle: "euro_modern",
      mainTerm: "TERMINAL 1 • LISBOA", mainBadge: "T1 • LISBOA", mainName: "✈ LISBOA AEROPORTO (LIS)",
      sisterTerm: "TERMINAL 2 • LISBOA", sisterBadge: "TERMINAL 2",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "LIS SHUTTLE • T2 ↔ T1", skybridgeCol: "#15803d",
      accentCol: "#15803d", trimCol: "#dc2626", roofTint: "#f8fafc",
      gateLabels: ["GATE 14", "GATE 22", "GATE 42"], terminalCount: 2
    },
    BRU: {
      code: "BRU", archKind: "bru_arch_diamond", sisterArch: "modern_wave", atcStyle: "euro_modern",
      mainTerm: "MAIN TERMINAL • PIER B", mainBadge: "PIER B • BRU", mainName: "✈ BRUSSELS AIRPORT (BRU)",
      sisterTerm: "PIER A • SCHENGEN", sisterBadge: "PIER A",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "CONNECTOR • PIER A ↔ B", skybridgeCol: "#1d4ed8",
      accentCol: "#1e3a8a", trimCol: "#facc15", roofTint: "#e2e8f0",
      gateLabels: ["GATE A42", "GATE B11", "GATE B25"], terminalCount: 2
    },
    LUX: {
      code: "LUX", archKind: "lux_findel_skypark", sisterArch: "lux_skypark_green", atcStyle: "euro_modern",
      mainTerm: "TERMINAL A • FINDEL", mainBadge: "TERMINAL A", mainName: "✈ LUXEMBOURG FINDEL (LUX)",
      sisterTerm: "SKYPARK • TIMBER HUB", sisterBadge: "SKYPARK",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "FINDEL GALLERY • SKYPARK ↔ T-A", skybridgeCol: "#0ea5e9",
      accentCol: "#0284c7", trimCol: "#16a34a", roofTint: "#e2e8f0",
      gateLabels: ["GATE A04", "GATE A12", "GATE B02"], terminalCount: 2
    },
    DUB: {
      code: "DUB", archKind: "dub_t2_wave", sisterArch: "dub_t1_brutalist", atcStyle: "euro_modern",
      mainTerm: "TERMINAL 2 • DUBLIN", mainBadge: "T2 • DUBLIN", mainName: "✈ DUBLIN INT'L (DUB • T1/T2)",
      sisterTerm: "TERMINAL 1 • 1972", sisterBadge: "TERMINAL 1",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "DUB SKYBRIDGE • T1 ↔ T2", skybridgeCol: "#15803d",
      accentCol: "#15803d", trimCol: "#34d399", roofTint: "#e2e8f0",
      gateLabels: ["GATE 404", "GATE 412", "GATE 206"], terminalCount: 2
    },
    OSL: {
      code: "OSL", archKind: "osl_nordic_timber", sisterArch: "osl_west_timber", atcStyle: "euro_modern",
      mainTerm: "MAIN TERMINAL • PIER N", mainBadge: "OSL • PIER N", mainName: "✈ OSLO GARDERMOEN (OSL)",
      sisterTerm: "DOMESTIC • WEST WING", sisterBadge: "WEST WING",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "OSL CONCOURSE • WEST ↔ NORTH", skybridgeCol: "#ea580c",
      accentCol: "#0f172a", trimCol: "#ea580c", roofTint: "#d4a373",
      gateLabels: ["GATE D2", "GATE E8", "GATE F14"], terminalCount: 2
    },
    ARN: {
      code: "ARN", archKind: "arn_ravens_timber", sisterArch: "osl_west_timber", atcStyle: "arn_ravens",
      mainTerm: "TERMINAL 5 • SKYCITY", mainBadge: "T5 • ARLANDA", mainName: "✈ STOCKHOLM ARLANDA (ARN)",
      sisterTerm: "TERMINAL 2 / 3 / 4", sisterBadge: "T2 • T3 • T4",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "SKYCITY • T4 ↔ T5", skybridgeCol: "#1e3a8a",
      accentCol: "#1e3a8a", trimCol: "#facc15", roofTint: "#cbd5e1",
      gateLabels: ["GATE F28", "GATE E10", "GATE C34"], terminalCount: 2
    },
    CPH: {
      code: "CPH", archKind: "cph_lauritzen_wing", sisterArch: "modern_wave", atcStyle: "euro_modern",
      mainTerm: "TERMINAL 3 • KASTRUP", mainBadge: "T3 • CPH", mainName: "✈ COPENHAGEN KASTRUP (CPH)",
      sisterTerm: "TERMINAL 2 • KASTRUP", sisterBadge: "TERMINAL 2",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "CPH ARCADE • T2 ↔ T3", skybridgeCol: "#dc2626",
      accentCol: "#1e293b", trimCol: "#dc2626", roofTint: "#f1f5f9",
      gateLabels: ["GATE C26", "GATE B10", "GATE E120"], terminalCount: 2
    },
    HEL: {
      code: "HEL", archKind: "hel_spruce_wave", sisterArch: "osl_west_timber", atcStyle: "euro_modern",
      mainTerm: "TERMINAL 2 • HELSINKI", mainBadge: "T2 • HEL", mainName: "✈ HELSINKI-VANTAA (HEL)",
      sisterTerm: "NON-SCHENGEN WING", sisterBadge: "NON-SCHENGEN",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "HEL GALLERY • SCHENGEN ↔ T2", skybridgeCol: "#1e40af",
      accentCol: "#1e3a8a", trimCol: "#d97706", roofTint: "#1e293b",
      gateLabels: ["GATE 32", "GATE 40", "GATE 52"], terminalCount: 2
    },
    KEF: {
      code: "KEF", archKind: "kef_tectonic_basalt", sisterArch: "kef_east_basalt", atcStyle: "euro_modern",
      mainTerm: "LEIFUR EIRÍKSSON • KEF", mainBadge: "KEF • MAIN", mainName: "✈ KEFLAVÍK INT'L (KEF)",
      sisterTerm: "EAST WING • SCHENGEN", sisterBadge: "EAST WING",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "KEF CONCOURSE • EAST ↔ MAIN", skybridgeCol: "#0284c7",
      accentCol: "#0f172a", trimCol: "#38bdf8", roofTint: "#334155",
      gateLabels: ["GATE A11", "GATE C24", "GATE D16"], terminalCount: 2
    },
    SYD: {
      code: "SYD", archKind: "syd_coastal_sail", sisterArch: "syd_domestic", atcStyle: "syd_twist",
      mainTerm: "T1 INTERNATIONAL • SYD", mainBadge: "T1 • INT'L", mainName: "✈ SYDNEY KINGSFORD SMITH (SYD)",
      sisterTerm: "T2 / T3 DOMESTIC", sisterBadge: "T2 • T3 DOM",
      satelliteTerm: "PIER C • BOTANY BAY", satelliteBadge: "PIER C",
      hasSkybridge: true, skybridgeName: "SYD T-LINK • T2/3 ↔ T1", skybridgeCol: "#dc2626",
      accentCol: "#b91c1c", trimCol: "#38bdf8", roofTint: "#f8fafc",
      gateLabels: ["GATE 24", "GATE 51", "GATE 10"], terminalCount: 3
    },
    AKL: {
      code: "AKL", archKind: "akl_waharoa_wave", sisterArch: "modern_wave", atcStyle: "euro_modern",
      mainTerm: "INT'L TERMINAL • AKL", mainBadge: "INT'L • AKL", mainName: "✈ AUCKLAND INT'L (AKL)",
      sisterTerm: "DOMESTIC TERMINAL", sisterBadge: "DOMESTIC",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "GREEN WALKWAY • DOM ↔ INT'L", skybridgeCol: "#0f766e",
      accentCol: "#0f172a", trimCol: "#14b8a6", roofTint: "#e2e8f0",
      gateLabels: ["GATE 4", "GATE 15", "GATE 28"], terminalCount: 2
    },
    YYZ: {
      code: "YYZ", archKind: "yyz_crescent_zinc", sisterArch: "modern_wave", atcStyle: "euro_modern",
      mainTerm: "TERMINAL 1 • PEARSON", mainBadge: "T1 • PEARSON", mainName: "✈ TORONTO PEARSON (YYZ • T1/T3)",
      sisterTerm: "TERMINAL 3 • PEARSON", sisterBadge: "TERMINAL 3",
      satelliteTerm: "INFIELD CONCOURSE", satelliteBadge: "INFIELD",
      hasSkybridge: true, skybridgeName: "TERMINAL LINK • T3 ↔ T1", skybridgeCol: "#dc2626",
      accentCol: "#1e293b", trimCol: "#dc2626", roofTint: "#cbd5e1",
      gateLabels: ["GATE E73", "GATE F61", "GATE B22"], terminalCount: 3
    },
    YVR: {
      code: "YVR", archKind: "yvr_cedar_haida", sisterArch: "yvr_domestic", atcStyle: "euro_modern",
      mainTerm: "INT'L TERMINAL • YVR", mainBadge: "INT'L • YVR", mainName: "✈ VANCOUVER INT'L (YVR)",
      sisterTerm: "DOMESTIC TERMINAL", sisterBadge: "DOMESTIC",
      satelliteTerm: null, satelliteBadge: null,
      hasSkybridge: true, skybridgeName: "YVR SKYBRIDGE • DOM ↔ INT'L", skybridgeCol: "#0f766e",
      accentCol: "#065f46", trimCol: "#b45309", roofTint: "#d1fae5",
      gateLabels: ["GATE D54", "GATE E82", "GATE C45"], terminalCount: 2
    }
  };

  function getAirportTerminalProfile(zone, dist, styleHint) {
    let code = "";
    if (dist && dist.subDistrict && dist.subDistrict.code) code = String(dist.subDistrict.code).toUpperCase();
    else if (dist && dist.code) code = String(dist.code).toUpperCase();
    else if (zone && zone.airportCode) code = String(zone.airportCode).toUpperCase();
    else if (zone) {
      if (zone.id === 4) code = "ZRH";
      else if (zone.id === 12) code = "BSL";
      else if (zone.id === 15) code = "GVA";
      else if (zone.id === 22) code = "SFO";
      else if (zone.id === 139) code = "SJC";
      else if (zone.id === 24) code = dist && dist.subDistrict && dist.subDistrict.id === "hongqiao" ? "SHA" : "PVG";
    }
    if (!code && styleHint) {
      const sh = String(styleHint);
      if (sh === "intl_shanghai_pvg") code = "PVG";
      else if (sh === "intl_shanghai_hub") code = "SHA";
      else if (sh.startsWith("airport_")) code = sh.slice(8).toUpperCase();
    }
    if (code && AIRPORT_TERMINAL_PROFILES[code]) return AIRPORT_TERMINAL_PROFILES[code];
    return AIRPORT_TERMINAL_PROFILES.ZRH;
  }

  // --- RESOLVE REAL-LIFE SWISS TRAIN STATION, SHANGHAI METRO/MAGLEV/PVG & ALL 37 BESPOKE GLOBAL AIRPORT TERMINALS! ---
  function getZoneStationStyle(zone, dist) {
    if (!zone) return "zurich_hb";
    if (dist && dist.subDistrict && dist.subDistrict.stationStyle) {
      return dist.subDistrict.stationStyle;
    }
    if (dist && dist.subDistrict && dist.subDistrict.isAirport) {
      if (zone.id === 24 && dist.subDistrict.id === "pvg") return "intl_shanghai_pvg";
      if (zone.id === 24 && dist.subDistrict.id === "hongqiao") return "intl_shanghai_hub";
      const apCode = dist.subDistrict.code ? String(dist.subDistrict.code).toUpperCase() : "";
      if (apCode && AIRPORT_TERMINAL_PROFILES[apCode]) return `airport_${apCode.toLowerCase()}`;
      return "intl_airport_open";
    }
    const city = String(zone.city || "").toUpperCase();
    const sName = String(zone.shortName || "").toUpperCase();
    const canton = String(
      zone.canton || (window.ZCR && window.ZCR.getZoneCantonCode ? window.ZCR.getZoneCantonCode(zone) : "") || ""
    ).toUpperCase();
    if (zone.id === 22 || zone.airportCode === "SFO") return "airport_sfo";
    if (zone.id === 139) return "airport_sjc";
    if (zone.id === 132) return "sf_ferry_bart";
    if (zone.id === 133) return "bart_station";
    if (zone.id === 134 || zone.id === 135 || zone.id === 136 || zone.id === 137 || zone.id === 23 || zone.id === 138) return "caltrain_station";
    // Authentic International World City Stations & Terminals (ALL 31 World Cities!)
    if (zone.id === 24) return "intl_shanghai_hub";
    if (zone.id === 124) return "intl_beijing_hub";
    if (zone.id === 26) return "intl_tokyo_jr";
    if (zone.id === 36) return "intl_london_tube";
    if (zone.id === 21) return "intl_paris_metro";
    if (zone.id === 131) return "intl_nyc_grand";
    if ([25, 27, 37, 38, 39, 125, 126, 130].includes(zone.id)) return "intl_modern_hub";
    if ([35, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 127, 128, 129].includes(zone.id)) return "intl_euro_grand";
    if (zone.id === 4 || zone.airportCode === "ZRH") return "airport_zrh";
    if (zone.id === 12 || zone.airportCode === "BSL") return "airport_bsl";
    if (zone.id === 15 || zone.airportCode === "GVA") return "airport_gva";
    if (zone.id === 0 || (city.includes("ZÜRICH") && sName.includes("HB"))) return "zurich_hb";
    if (zone.id === 6 || city.includes("LUZERN") || canton === "LU") return "luzern";
    if (zone.id === 10 || city.includes("BASEL") || canton === "BS") return "basel_sbb";
    if (zone.id === 54 || city.includes("ZUG") || canton === "ZG") return "zug";
    if (zone.id === 45 || city.includes("BERN")) return "bern";
    if (zone.id === 13 || city.includes("GENÈVE") || canton === "GE") return "geneva";
    if (zone.id === 61 || city.includes("ST. GALLEN")) return "stgallen";
    if (zone.id === 52 || city.includes("LAUSANNE")) return "lausanne";
    if (zone.id === 16 || city.includes("LUGANO") || canton === "TI") return "lugano";
    if (city.includes("ZÜRICH") || canton === "ZH") {
      // Only REAL Zürich S-Bahn stations (Oerlikon 31, Stadelhofen 28, Hardbrücke/Prime 18, Altstetten 32, Sihlwald 66, Uetliberg 30) render SBB S-Bahn stations!
      // Landmarks like Bahnhofstrasse, ETH, Zoo, Grossmünster, Bürkliplatz & Google render real VBZ / ZVV Glass Tram & Bus Haltestellen!
      if ([18, 28, 30, 31, 32, 66].includes(zone.id)) return "zurich_local";
      return "vbz_stop";
    }
    return "alpine";
  }

  // --- BESPOKE 3D AIR TRAFFIC CONTROL (ATC) TOWERS FOR WORLD AIRPORTS! ---
  function drawIsoAirportAtcTower3D(ctx, cx, cz, baseY, atcStyle, accentCol, camX, camZ, time) {
    const blinkOn = Math.floor((time || 0) / 360) % 2 === 0;
    const drawBeacon = (bx, bz, by, colOn = "#ef4444", colOff = "#7f1d1d") => {
      const tp = projectIso(bx, bz, by, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(tp.sx, tp.sy + 6); ctx.lineTo(tp.sx, tp.sy - 14); ctx.stroke();
      ctx.fillStyle = blinkOn ? colOn : colOff;
      ctx.beginPath(); ctx.arc(tp.sx, tp.sy - 16, blinkOn ? 4.4 : 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };

    if (atcStyle === "changi_disc") {
      // Iconic Singapore Changi Tapered White Shaft + Royal-Blue & White Double Flying-Saucer Disc Control Cab!
      drawIsoTexturedBox(ctx, cx - 12, cz - 12, baseY, 24, 24, 90, {
        topMat: "#f8fafc", wallUMat: "#f8fafc", wallVMat: "#cbd5e1", shadow: false, relief: false
      }, camX, camZ);
      const disc1 = projectIso(cx, cz, baseY + 86, camX, camZ);
      const disc2 = projectIso(cx, cz, baseY + 102, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#1e3a8a"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.ellipse(disc1.sx, disc1.sy, 32, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(disc1.sx, disc1.sy - 8, 25, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#1e3a8a"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(disc2.sx, disc2.sy, 30, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawBeacon(cx, cz, baseY + 114, "#38bdf8", "#0369a1");
      return;
    }

    if (atcStyle === "arn_ravens") {
      // Iconic Gert Wingårdh Stockholm Arlanda 83m Twin Black-and-White Terrazzo Shafts + Twin Glazed Raven Cabs (Hugin & Munin)!
      const bL = projectIso(cx - 10, cz, baseY, camX, camZ);
      const tL = projectIso(cx - 10, cz, baseY + 98, camX, camZ);
      const bR = projectIso(cx + 10, cz, baseY, camX, camZ);
      const tR = projectIso(cx + 10, cz, baseY + 98, camX, camZ);
      ctx.save();
      // Checkered black-and-white terrazzo twin shafts
      for (let seg = 0; seg < 6; seg++) {
        const y0 = baseY + seg * 16;
        const p0L = projectIso(cx - 10, cz, y0, camX, camZ);
        const p1L = projectIso(cx - 10, cz, y0 + 16, camX, camZ);
        const p0R = projectIso(cx + 10, cz, y0, camX, camZ);
        const p1R = projectIso(cx + 10, cz, y0 + 16, camX, camZ);
        ctx.strokeStyle = seg % 2 === 0 ? "#0f172a" : "#f8fafc"; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(p0L.sx, p0L.sy); ctx.lineTo(p1L.sx, p1L.sy); ctx.stroke();
        ctx.strokeStyle = seg % 2 === 0 ? "#f8fafc" : "#0f172a";
        ctx.beginPath(); ctx.moveTo(p0R.sx, p0R.sy); ctx.lineTo(p1R.sx, p1R.sy); ctx.stroke();
      }
      // Twin eccentric raven-beak glazed control cabs facing opposite skies
      ctx.fillStyle = "#0284c7"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(tL.sx - 24, tL.sy + 4); ctx.lineTo(tL.sx - 6, tL.sy - 14); ctx.lineTo(tL.sx + 8, tL.sy - 6); ctx.lineTo(tL.sx + 4, tL.sy + 8);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(tR.sx - 4, tR.sy + 8); ctx.lineTo(tR.sx - 8, tR.sy - 8); ctx.lineTo(tR.sx + 10, tR.sy - 16); ctx.lineTo(tR.sx + 26, tR.sy + 2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawBeacon(cx, cz, baseY + 114, "#facc15", "#a16207");
      return;
    }

    if (atcStyle === "vie_twist" || atcStyle === "syd_twist") {
      // Iconic 109m Twisting Needle-Spire Mesh ATC Tower (Vienna VIE / Sydney SYD)!
      const isVie = atcStyle === "vie_twist";
      const basePt = projectIso(cx, cz, baseY, camX, camZ);
      const topPt = projectIso(cx, cz, baseY + 106, camX, camZ);
      ctx.save();
      ctx.fillStyle = isVie ? "#e2e8f0" : "#f5f5f4";
      ctx.strokeStyle = isVie ? "#1e293b" : "#475569"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(basePt.sx - 16, basePt.sy);
      ctx.quadraticCurveTo(basePt.sx - 4, (basePt.sy + topPt.sy) * 0.5, topPt.sx - 9, topPt.sy);
      ctx.lineTo(topPt.sx + 9, topPt.sy);
      ctx.quadraticCurveTo(basePt.sx + 16, (basePt.sy + topPt.sy) * 0.5, basePt.sx + 12, basePt.sy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Diagonal structural mesh lines on twisting shaft
      ctx.strokeStyle = isVie ? "rgba(15, 23, 42, 0.52)" : "rgba(71, 85, 105, 0.45)"; ctx.lineWidth = 1.1;
      for (let k = 1; k <= 5; k++) {
        const t = k / 6;
        const my = basePt.sy + (topPt.sy - basePt.sy) * t;
        ctx.beginPath(); ctx.moveTo(basePt.sx - 10, my - 6); ctx.lineTo(basePt.sx + 10, my + 6); ctx.stroke();
      }
      // Sharp cantilevered octagonal control cab
      ctx.fillStyle = isVie ? "#0f172a" : "#0284c7"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(topPt.sx - 26, topPt.sy - 14); ctx.lineTo(topPt.sx + 26, topPt.sy - 14);
      ctx.lineTo(topPt.sx + 16, topPt.sy + 4); ctx.lineTo(topPt.sx - 16, topPt.sy + 4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = isVie ? "#dc2626" : "#f8fafc";
      ctx.fillRect(topPt.sx - 28, topPt.sy - 19, 56, 5);
      ctx.restore();
      drawBeacon(cx, cz, baseY + 124);
      return;
    }

    if (atcStyle === "ams_bronze") {
      // Iconic 101m Amsterdam Schiphol Olive-Bronze & White Flared Tower!
      drawIsoTexturedBox(ctx, cx - 14, cz - 14, baseY, 28, 28, 86, {
        topMat: "#f8fafc", wallUMat: "#6b705c", wallVMat: "#3f4238", shadow: false, relief: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, cx - 22, cz - 22, baseY + 86, 44, 44, 24, {
        topMat: "#f8fafc", wallUMat: "#38bdf8", wallVMat: "#0284c7", strokeU: "#0f172a", strokeV: "#0f172a", shadow: false, relief: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, cx - 26, cz - 26, baseY + 110, 52, 52, 7, {
        topMat: "#f8fafc", wallUMat: "#facc15", wallVMat: "#ca8a04", shadow: false, relief: false
      }, camX, camZ);
      drawBeacon(cx, cz, baseY + 122);
      return;
    }

    if (atcStyle === "lhr_mast") {
      // Iconic 87m London Heathrow Slender White Steel Mast braced by Guy-Cables!
      const bPt = projectIso(cx, cz, baseY, camX, camZ);
      const tPt = projectIso(cx, cz, baseY + 102, camX, camZ);
      ctx.save();
      // 3 angled white tension guy-cables stabilizing the slender mast
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.6;
      for (const dx of [-24, 0, 24]) {
        ctx.beginPath(); ctx.moveTo(bPt.sx + dx, bPt.sy + 4); ctx.lineTo(tPt.sx, tPt.sy + 14); ctx.stroke();
      }
      // Slender cylindrical white mast
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(bPt.sx, bPt.sy); ctx.lineTo(tPt.sx, tPt.sy); ctx.stroke();
      ctx.strokeStyle = "#64748b"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(bPt.sx - 4.5, bPt.sy); ctx.lineTo(tPt.sx - 4.5, tPt.sy); ctx.stroke();
      // Cantilevered white & purple-trimmed Heathrow cab
      ctx.fillStyle = "#0284c7"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(tPt.sx - 24, tPt.sy - 14); ctx.lineTo(tPt.sx + 24, tPt.sy - 14);
      ctx.lineTo(tPt.sx + 16, tPt.sy + 4); ctx.lineTo(tPt.sx - 16, tPt.sy + 4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#4c1d95"; ctx.fillRect(tPt.sx - 26, tPt.sy - 19, 52, 5);
      ctx.restore();
      drawBeacon(cx, cz, baseY + 120);
      return;
    }

    if (atcStyle === "dxb_curved" || atcStyle === "sfo_torch" || atcStyle === "pvg_slender" || atcStyle === "cdg_sculpted") {
      // Sculpted Curved / Flared White Aviation Control Towers (DXB Gold-Trimmed / SFO Torch / PVG Slender / CDG Chalice)!
      const isDxb = atcStyle === "dxb_curved";
      const isSfo = atcStyle === "sfo_torch";
      const isCdg = atcStyle === "cdg_sculpted";
      const bPt = projectIso(cx, cz, baseY, camX, camZ);
      const tPt = projectIso(cx, cz, baseY + 94, camX, camZ);
      ctx.save();
      ctx.fillStyle = isDxb ? "#f8f4e6" : "#f8fafc";
      ctx.strokeStyle = isDxb ? "#b45309" : "#475569"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      if (isCdg) {
        // Flaring brutalist chalice profile
        ctx.moveTo(bPt.sx - 11, bPt.sy); ctx.quadraticCurveTo(bPt.sx - 8, tPt.sy + 26, tPt.sx - 22, tPt.sy);
        ctx.lineTo(tPt.sx + 22, tPt.sy); ctx.quadraticCurveTo(bPt.sx + 8, tPt.sy + 26, bPt.sx + 11, bPt.sy);
      } else if (isSfo) {
        // Twisting SFO Torch curve
        ctx.moveTo(bPt.sx - 14, bPt.sy); ctx.bezierCurveTo(bPt.sx - 22, bPt.sy - 30, tPt.sx + 2, tPt.sy + 24, tPt.sx - 14, tPt.sy);
        ctx.lineTo(tPt.sx + 14, tPt.sy); ctx.bezierCurveTo(tPt.sx + 22, tPt.sy + 24, bPt.sx + 2, bPt.sy - 30, bPt.sx + 14, bPt.sy);
      } else {
        // Sleek tapered aerodynamic shaft (DXB / PVG)
        ctx.moveTo(bPt.sx - 15, bPt.sy); ctx.lineTo(tPt.sx - 9, tPt.sy);
        ctx.lineTo(tPt.sx + 9, tPt.sy); ctx.lineTo(bPt.sx + 15, bPt.sy);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Flared angled cab
      ctx.fillStyle = isDxb ? "#0c4a6e" : "#0284c7"; ctx.strokeStyle = isDxb ? "#d4af37" : "#0f172a"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(tPt.sx - 26, tPt.sy - 14); ctx.lineTo(tPt.sx + 26, tPt.sy - 14);
      ctx.lineTo(tPt.sx + 18, tPt.sy + 4); ctx.lineTo(tPt.sx - 18, tPt.sy + 4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = isDxb ? "#d4af37" : isSfo ? "#38bdf8" : "#f8fafc";
      ctx.fillRect(tPt.sx - 28, tPt.sy - 19, 56, 5);
      ctx.restore();
      drawBeacon(cx, cz, baseY + 114, isSfo ? "#22c55e" : "#ef4444", isSfo ? "#15803d" : "#7f1d1d");
      return;
    }

    if (atcStyle === "hnd_crimson" || atcStyle === "pek_imperial") {
      // Tapered White Tower with Signature Crimson/Gold Bands (Tokyo Haneda / Beijing Capital)!
      const isPek = atcStyle === "pek_imperial";
      drawIsoTexturedBox(ctx, cx - 12, cz - 12, baseY, 24, 24, 86, {
        topMat: "#f8fafc", wallUMat: "#f8fafc", wallVMat: "#cbd5e1", shadow: false, relief: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, cx - 13, cz - 13, baseY + 46, 26, 26, 14, {
        topMat: "#dc2626", wallUMat: "#dc2626", wallVMat: "#991b1b", shadow: false, relief: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, cx - 22, cz - 22, baseY + 86, 44, 44, 22, {
        topMat: isPek ? "#eab308" : "#f8fafc", wallUMat: "#0284c7", wallVMat: "#0369a1", strokeU: "#0f172a", strokeV: "#0f172a", shadow: false, relief: false
      }, camX, camZ);
      drawBeacon(cx, cz, baseY + 114);
      return;
    }

    // Default / ZRH Swiss / JFK / HKG / ICN / MUC Sleek Tapered Modern ATC Tower
    const tH = atcStyle === "hkg_tall" || atcStyle === "muc_spire" ? 92 : 76;
    const collarCol = atcStyle === "zrh_swiss" ? "#dc2626" : atcStyle === "jfk_tapered" ? "#1e3a8a" : (accentCol || "#0284c7");
    drawIsoTexturedBox(ctx, cx - 13, cz - 13, baseY, 26, 26, tH, {
      topMat: "#e2e8f0", wallUMat: "#f8fafc", wallVMat: "#94a3b8", shadow: false, relief: false
    }, camX, camZ);
    drawIsoTexturedBox(ctx, cx - 16, cz - 16, baseY + tH - 8, 32, 32, 9, {
      topMat: collarCol, wallUMat: collarCol, wallVMat: "#0f172a", shadow: false, relief: false
    }, camX, camZ);
    drawIsoTexturedBox(ctx, cx - 23, cz - 23, baseY + tH + 1, 46, 46, 24, {
      topMat: "#f8fafc", wallUMat: "#38bdf8", wallVMat: "#0284c7", strokeU: "#0f172a", strokeV: "#0f172a", shadow: false, relief: false
    }, camX, camZ);
    drawBeacon(cx, cz, baseY + tH + 30);
  }

  // --- REAL-LIFE 3D ARCHITECTURAL AIRPORT TERMINAL RENDERER (ALL 37 BESPOKE WORLD & SWISS AIRPORTS!) ---
  function drawIsoRealAirportTerminal3D(ctx, apProf, x, z, w, d, h, opts, camX, camZ, time) {
    const o = opts || {};
    const prof = apProf || AIRPORT_TERMINAL_PROFILES.ZRH;
    const isNight = Boolean(o.isNight);
    const doorX = typeof o.doorX === "number" ? o.doorX : x + w * 0.5;
    const doorZ = z + d;
    const isNear = Boolean(o.isNear);
    const loc = (window.ZCR && window.ZCR.locText) || ((v) => (v && v.en) || "");
    const ak = prof.archKind;
    const baseH = 114;

    // Shared 3D swept roof polygon helper
    const fillIsoPoly = (pts, fill, stroke, lw = 1.8) => {
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const pp = projectIso(pts[i][0], pts[i][1], pts[i][2], camX, camZ);
        if (i === 0) ctx.moveTo(pp.sx, pp.sy);
        else ctx.lineTo(pp.sx, pp.sy);
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
    };

    // Helper: draw curved 3D shell roof ribbon from x0..x1 using elevation callback yFn(t, isFront)
    const drawSwept3DRoof = (rx0, rx1, rzBack, rzFront, yFn, topCol, sideCol, edgeCol, ribs = 7, steps = 14) => {
      ctx.save();
      // Back-to-front top shell polygon
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const pF = projectIso(rx0 + (rx1 - rx0) * t, rzFront, yFn(t, true), camX, camZ);
        if (i === 0) ctx.moveTo(pF.sx, pF.sy); else ctx.lineTo(pF.sx, pF.sy);
      }
      for (let i = steps; i >= 0; i--) {
        const t = i / steps;
        const pB = projectIso(rx0 + (rx1 - rx0) * t, rzBack, yFn(t, false), camX, camZ);
        ctx.lineTo(pB.sx, pB.sy);
      }
      ctx.closePath();
      ctx.fillStyle = topCol;
      ctx.fill();
      ctx.strokeStyle = edgeCol || "#334155";
      ctx.lineWidth = 2.0;
      ctx.stroke();

      // Thick front soffit lip for genuine 3D thickness!
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const pF = projectIso(rx0 + (rx1 - rx0) * t, rzFront, yFn(t, true), camX, camZ);
        if (i === 0) ctx.moveTo(pF.sx, pF.sy); else ctx.lineTo(pF.sx, pF.sy);
      }
      for (let i = steps; i >= 0; i--) {
        const t = i / steps;
        const pL = projectIso(rx0 + (rx1 - rx0) * t, rzFront, yFn(t, true) - 10, camX, camZ);
        ctx.lineTo(pL.sx, pL.sy);
      }
      ctx.closePath();
      ctx.fillStyle = sideCol;
      ctx.fill();
      ctx.strokeStyle = edgeCol || "#334155";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Structural transverse roof ribs
      ctx.strokeStyle = "rgba(51, 65, 85, 0.36)";
      ctx.lineWidth = 1.2;
      for (let r = 1; r < ribs; r++) {
        const t = r / ribs;
        const rA = projectIso(rx0 + (rx1 - rx0) * t, rzFront, yFn(t, true), camX, camZ);
        const rB = projectIso(rx0 + (rx1 - rx0) * t, rzBack, yFn(t, false), camX, camZ);
        ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy); ctx.lineTo(rB.sx, rB.sy); ctx.stroke();
      }
      ctx.restore();
    };

    // --- 1. BESPOKE MAIN TERMINAL ARCHITECTURAL BODY + ROOF PER REAL AIRPORT! ---
    if (ak === "sin_jewel_changi") {
      // === SINGAPORE CHANGI JEWEL: TOROIDAL DIAGRID GLASS GRIDSHELL DOME + ANIMATED 40M HSBC RAIN VORTEX WATERFALL! ===
      // Lush landscaped podium base
      drawIsoTexturedBox(ctx, x + 8, z + 26, 0, w - 16, d - 30, 48, {
        topMat: "#15803d", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      // Iconic Changi double-disc ATC tower behind dome (+wx/+back)
      drawIsoAirportAtcTower3D(ctx, x + w - 42, z + 38, 48, prof.atcStyle, prof.accentCol, camX, camZ, time);

      // Toroidal 3D Glass Gridshell Dome
      const domeCX = x + w * 0.46;
      const domeCZ = z + d * 0.56;
      const domeBase = projectIso(domeCX, domeCZ, 48, camX, camZ);
      const domeMid = projectIso(domeCX, domeCZ, 94, camX, camZ);
      const domeOculus = projectIso(domeCX, domeCZ, 134, camX, camZ);
      ctx.save();
      const dGrad = ctx.createRadialGradient(domeOculus.sx, domeOculus.sy, 14, domeBase.sx, domeBase.sy - 20, 155);
      dGrad.addColorStop(0, isNight ? "rgba(186, 230, 253, 0.92)" : "rgba(224, 242, 254, 0.95)");
      dGrad.addColorStop(0.55, isNight ? "rgba(14, 116, 144, 0.84)" : "rgba(56, 189, 248, 0.78)");
      dGrad.addColorStop(1, "rgba(15, 23, 42, 0.86)");
      ctx.fillStyle = dGrad;
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(domeBase.sx - 138, domeBase.sy + 10);
      ctx.bezierCurveTo(domeBase.sx - 134, domeOculus.sy - 16, domeBase.sx + 134, domeOculus.sy - 16, domeBase.sx + 138, domeBase.sy + 10);
      ctx.quadraticCurveTo(domeBase.sx, domeBase.sy + 38, domeBase.sx - 138, domeBase.sy + 10);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Indoor Terraced Emerald Forest Valley visible inside the glass dome
      ctx.fillStyle = "rgba(21, 128, 61, 0.58)";
      ctx.beginPath();
      ctx.ellipse(domeBase.sx, domeBase.sy + 4, 108, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(34, 197, 94, 0.50)";
      ctx.beginPath();
      ctx.ellipse(domeMid.sx, domeMid.sy + 16, 82, 16, 0, 0, Math.PI * 2);
      ctx.fill();

      // Animated Glowing 40m HSBC Rain Vortex Waterfall plunging from Oculus!
      const wfGrad = ctx.createLinearGradient(domeOculus.sx, domeOculus.sy, domeBase.sx, domeBase.sy + 12);
      wfGrad.addColorStop(0, "rgba(224, 242, 254, 0.95)");
      wfGrad.addColorStop(0.5, isNight ? "rgba(56, 189, 248, 0.88)" : "rgba(186, 230, 253, 0.86)");
      wfGrad.addColorStop(1, "rgba(255, 255, 255, 0.90)");
      ctx.fillStyle = wfGrad;
      ctx.beginPath();
      ctx.moveTo(domeOculus.sx - 14, domeOculus.sy + 4);
      ctx.quadraticCurveTo(domeOculus.sx - 4, domeMid.sy, domeBase.sx - 7, domeBase.sy + 10);
      ctx.lineTo(domeBase.sx + 7, domeBase.sy + 10);
      ctx.quadraticCurveTo(domeOculus.sx + 4, domeMid.sy, domeOculus.sx + 14, domeOculus.sy + 4);
      ctx.closePath(); ctx.fill();
      // Animated waterfall droplets
      const wfOff = ((time || 0) * 0.08) % 14;
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4;
      for (let dI = -1; dI <= 1; dI++) {
        ctx.beginPath();
        ctx.moveTo(domeOculus.sx + dI * 4, domeOculus.sy + 8 + wfOff);
        ctx.lineTo(domeOculus.sx + dI * 3, domeOculus.sy + 26 + wfOff);
        ctx.stroke();
      }
      // Crisp Diagrid Steel Lattice Ribs across Dome Exterior
      ctx.strokeStyle = "rgba(241, 245, 249, 0.72)"; ctx.lineWidth = 1.25;
      for (let m = -4; m <= 4; m++) {
        const fx = m / 4.2;
        ctx.beginPath();
        ctx.moveTo(domeOculus.sx + fx * 22, domeOculus.sy + 2);
        ctx.quadraticCurveTo(domeBase.sx + fx * 112, domeMid.sy - 8, domeBase.sx + fx * 134, domeBase.sy + 12);
        ctx.stroke();
      }
      for (const ringFrac of [0.32, 0.58, 0.82]) {
        const ry = domeOculus.sy + (domeBase.sy - domeOculus.sy) * ringFrac;
        const rx = 26 + ringFrac * 108;
        ctx.beginPath(); ctx.ellipse(domeBase.sx, ry, rx, rx * 0.16, 0, 0, Math.PI); ctx.stroke();
      }
      // Glowing Oculus Rim
      ctx.fillStyle = "#e0f2fe"; ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.ellipse(domeOculus.sx, domeOculus.sy + 2, 22, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else if (ak === "cdg_camembert_t1") {
      // === PARIS CDG TERMINAL 1 ("LE CAMEMBERT"): PAUL ANDREU CIRCULAR BRUTALIST CONCRETE DRUM + CRISS-CROSS GLASS ESCALATOR TUBES! ===
      // Chalice ATC tower behind drum
      drawIsoAirportAtcTower3D(ctx, x + w - 42, z + 34, 72, prof.atcStyle, prof.accentCol, camX, camZ, time);
      const cx = x + w * 0.45;
      const cz = z + d * 0.55;
      const rx = 122, ry = 46;
      const pBot = projectIso(cx, cz, 0, camX, camZ);
      const pTop = projectIso(cx, cz, 126, camX, camZ);
      ctx.save();
      // Outer circular concrete cylinder body
      ctx.fillStyle = "#d6d3d1"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(pBot.sx, pBot.sy, rx, ry, 0, 0, Math.PI);
      ctx.lineTo(pTop.sx - rx, pTop.sy);
      ctx.ellipse(pTop.sx, pTop.sy, rx, ry, 0, Math.PI, 0, true);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Continuous horizontal recessed dark-glass Brutalist window tiers
      for (const wy of [28, 56, 86, 110]) {
        const pr = projectIso(cx, cz, wy, camX, camZ);
        ctx.strokeStyle = wy === 86 ? "#0c4a6e" : "#1e293b"; ctx.lineWidth = 7.5;
        ctx.beginPath(); ctx.ellipse(pr.sx, pr.sy, rx - 1, ry - 1, 0, 0.08, Math.PI - 0.08); ctx.stroke();
      }
      // Brutalist Vertical Concrete Structural Fins around drum perimeter
      ctx.strokeStyle = "#f5f5f4"; ctx.lineWidth = 5.5;
      for (let fi = 1; fi <= 7; fi++) {
        const ang = (fi / 8) * Math.PI;
        const fx = Math.cos(ang) * rx;
        const fy = Math.sin(ang) * ry;
        ctx.beginPath(); ctx.moveTo(pBot.sx + fx, pBot.sy + fy); ctx.lineTo(pTop.sx + fx, pTop.sy + fy); ctx.stroke();
      }
      // Rooftop circular deck + sunken central Atrium revealing iconic Criss-Crossing Glass Escalator Tubes!
      ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#57534e"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.ellipse(pTop.sx, pTop.sy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(pTop.sx, pTop.sy, rx * 0.56, ry * 0.54, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Criss-crossing transparent illuminated Paul Andreu glass escalator tubes!
      for (const [x1, y1, x2, y2] of [[-46, -12, 46, 12], [-44, 12, 44, -12], [-22, -18, 22, 18]]) {
        ctx.strokeStyle = "rgba(186, 230, 253, 0.88)"; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(pTop.sx + x1, pTop.sy + y1); ctx.lineTo(pTop.sx + x2, pTop.sy + y2); ctx.stroke();
        ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(pTop.sx + x1, pTop.sy + y1); ctx.lineTo(pTop.sx + x2, pTop.sy + y2); ctx.stroke();
      }
      ctx.restore();
    } else if (ak === "pek_dragon_t3") {
      // === BEIJING CAPITAL PEK TERMINAL 3: NORMAN FOSTER GOLDEN-YELLOW & CRIMSON DRAGON ROOF + TRIANGULAR DRAGON-SCALE SKYLIGHTS! ===
      drawIsoTexturedBox(ctx, x + 10, z + 28, 0, w - 20, d - 34, baseH - 6, {
        topMat: "#991b1b", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 50, z + 36, baseH - 6, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Iconic Soaring Golden-Yellow Aerodynamic Dragon Roof with Crimson Lattice Soffit
      drawSwept3DRoof(
        x - 24, x + w + 24, z + 14, doorZ + 18,
        (t, isF) => baseH - 2 + Math.sin(t * Math.PI) * 44 + (isF ? 8 : 0) + (t < 0.14 || t > 0.86 ? 12 : 0),
        "#eab308", "#991b1b", "#78350f", 9, 18
      );
      // Cascading Red -> Orange -> Gold Triangular "Dragon-Scale" Skylights across the sweeping roof!
      ctx.save();
      const scaleCols = ["#dc2626", "#ea580c", "#f59e0b", "#fef08a", "#f59e0b", "#ea580c", "#dc2626"];
      for (let si = 0; si < scaleCols.length; si++) {
        const tf = (si + 0.5) / scaleCols.length;
        const sx = x - 8 + (w + 16) * tf;
        const syH = baseH + 4 + Math.sin(tf * Math.PI) * 42;
        const p1 = projectIso(sx - 18, doorZ - 8, syH + 4, camX, camZ);
        const p2 = projectIso(sx + 18, doorZ - 8, syH + 4, camX, camZ);
        const p3 = projectIso(sx, z + 38, syH + 6, camX, camZ);
        ctx.fillStyle = scaleCols[si]; ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.lineTo(p3.sx, p3.sy); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    } else if (ak === "mad_rogers_t4") {
      // === MADRID BARAJAS TERMINAL 4: RICHARD ROGERS UNDULATING GOLDEN BAMBOO WAVE CANOPY + RAINBOW Y-COLUMNS! ===
      drawIsoTexturedBox(ctx, x + 8, z + 30, 0, w - 16, d - 36, baseH - 12, {
        topMat: "#d97706", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 36, baseH - 12, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Undulating 4-Wave Golden Bamboo-Slat Roof Canopy
      drawSwept3DRoof(
        x - 20, x + w + 20, z + 18, doorZ + 22,
        (t, isF) => baseH - 6 + Math.sin(t * Math.PI * 4) * 14 + (isF ? 10 : 0),
        "#e2e8f0", "#d97706", "#78350f", 12, 24
      );
      // Iconic Rainbow-Colored Steel Y-Shaped Columns supporting the Bamboo Wave Canopy!
      const yCols = ["#dc2626", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#2563eb"];
      ctx.save();
      for (let ci = 0; ci < yCols.length; ci++) {
        const tf = (ci + 0.5) / yCols.length;
        const cx = x + 12 + (w - 24) * tf;
        if (Math.abs(cx - doorX) < 42) continue;
        const topY = baseH - 10 + Math.sin(tf * Math.PI * 4) * 12;
        const cBot = projectIso(cx, doorZ + 12, 0, camX, camZ);
        const cMid = projectIso(cx, doorZ + 12, topY * 0.58, camX, camZ);
        const cL = projectIso(cx - 14, doorZ + 16, topY, camX, camZ);
        const cR = projectIso(cx + 14, doorZ + 16, topY, camX, camZ);
        ctx.strokeStyle = yCols[ci]; ctx.lineWidth = 4.6; ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cBot.sx, cBot.sy); ctx.lineTo(cMid.sx, cMid.sy);
        ctx.moveTo(cMid.sx, cMid.sy); ctx.lineTo(cL.sx, cL.sy);
        ctx.moveTo(cMid.sx, cMid.sy); ctx.lineTo(cR.sx, cR.sy);
        ctx.stroke();
      }
      ctx.restore();
    } else if (ak === "jfk_twa_saarinen") {
      // === NEW YORK JFK TWA FLIGHT CENTER / T5: EERO SAARINEN SCULPTED WHITE CONCRETE BIRD-WING SHELL! ===
      // Tapered JFK ATC Tower behind the wings
      drawIsoAirportAtcTower3D(ctx, x + w - 46, z + 34, 86, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Recessed outward-tilted emerald-tinted glass base hall
      drawIsoTexturedBox(ctx, x + 28, z + 34, 0, w - 56, d - 40, 88, {
        topMat: "#f8fafc", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      // Iconic Soaring White Thin-Shell Concrete Bird Wings lifting dramatically at both flanks!
      drawSwept3DRoof(
        x - 28, x + w + 28, z + 20, doorZ + 20,
        (t, isF) => {
          const edgeDist = Math.abs(t - 0.5) * 2; // 0 at center, 1 at wingtips
          const centerArch = Math.cos((t - 0.5) * Math.PI) * 22;
          const wingLift = Math.pow(edgeDist, 2.2) * 56;
          return 84 + centerArch + wingLift + (isF ? 10 : -4);
        },
        "#f8fafc", "#cbd5e1", "#475569", 8, 20
      );
      // Signature Crimson Saarinen TWA Jet-Age Accent Ribbon along window head
      const twL = projectIso(x + 28, doorZ - 4, 82, camX, camZ);
      const twR = projectIso(x + w - 28, doorZ - 4, 82, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(twL.sx, twL.sy); ctx.lineTo(twR.sx, twR.sy); ctx.stroke();
      ctx.restore();
    } else if (ak === "hkg_foster_vaults") {
      // === HONG KONG HKG TERMINAL 1: NORMAN FOSTER REPEATING PARALLEL FACETED STEEL BARREL VAULTS! ===
      drawIsoTexturedBox(ctx, x + 6, z + 28, 0, w - 12, d - 34, baseH - 8, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 8, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // 6 Parallel Faceted Silver-White Barrel Vault Bays side-by-side!
      const nVaults = 6;
      const vw = (w + 24) / nVaults;
      for (let vi = nVaults - 1; vi >= 0; vi--) {
        const vx0 = x - 12 + vi * vw;
        drawSwept3DRoof(
          vx0, vx0 + vw - 2, z + 18, doorZ + 14,
          (t, isF) => baseH - 8 + Math.sin(t * Math.PI) * 28 + (isF ? 4 : 0),
          "#f8fafc", "#94a3b8", "#334155", 3, 8
        );
      }
    } else if (ak === "lhr_rogers_t5") {
      // === LONDON HEATHROW TERMINAL 5: RICHARD ROGERS MASSIVE SINGLE-SPAN WAVE ROOF + A-FRAME BUTTRESSES + 87M MAST ATC! ===
      drawIsoTexturedBox(ctx, x + 8, z + 28, 0, w - 16, d - 34, baseH, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 46, z + 34, baseH, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Monumental Single-Span Wavy Wing Roof
      drawSwept3DRoof(
        x - 24, x + w + 24, z + 14, doorZ + 18,
        (t, isF) => baseH + Math.sin(t * Math.PI) * 34 + (isF ? 4 : 0),
        "#f8fafc", "#cbd5e1", "#334155", 9, 16
      );
      // Iconic White Angled A-Frame Structural Steel Buttresses along the outward-leaning glass facade!
      ctx.save();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 4.2;
      for (const bf of [0.10, 0.28, 0.72, 0.90]) {
        const bx = x + w * bf;
        const pBL = projectIso(bx - 12, doorZ + 8, 0, camX, camZ);
        const pBR = projectIso(bx + 12, doorZ + 8, 0, camX, camZ);
        const pTop = projectIso(bx, doorZ + 14, baseH + Math.sin(bf * Math.PI) * 28, camX, camZ);
        ctx.beginPath();
        ctx.moveTo(pBL.sx, pBL.sy); ctx.lineTo(pTop.sx, pTop.sy); ctx.lineTo(pBR.sx, pBR.sy);
        ctx.stroke();
      }
      ctx.restore();
    } else if (ak === "dxb_t3_wing") {
      // === DUBAI INT'L DXB TERMINAL 3: SWEEPING AERODYNAMIC SILVER-TITANIUM AIRPLANE WING VAULT + GOLD RIBS + EMIRATES ATRIUM! ===
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 6, {
        topMat: "#e2e8f0", wallMat: "dubai_gold_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 6, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Sleek Metallic Silver-Titanium Wing-Vault Canopy with Warm Desert-Gold Underside & Rib Seams
      drawSwept3DRoof(
        x - 26, x + w + 26, z + 14, doorZ + 20,
        (t, isF) => baseH - 8 + Math.sin(t * Math.PI) * 38 + (isF ? -6 : 12),
        "#e2e8f0", "#d4af37", "#78350f", 10, 18
      );
      // Glowing Emirates Crimson-and-Gold Fascia Ribbon + Teardrop Glass Atrium Frame
      const emL = projectIso(x + 12, doorZ + 2, baseH - 18, camX, camZ);
      const emR = projectIso(x + w - 12, doorZ + 2, baseH - 18, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#b91c1c"; ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.moveTo(emL.sx, emL.sy); ctx.lineTo(emR.sx, emR.sy); ctx.stroke();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(emL.sx, emL.sy + 4); ctx.lineTo(emR.sx, emR.sy + 4); ctx.stroke();
      ctx.restore();
    } else if (ak === "pvg_gullwing") {
      // === SHANGHAI PUDONG PVG TERMINAL 2: SOARING DOUBLE FLYING-SEAGULL BEAM-STRING STEEL CANTILEVER ROOF! ===
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 4, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 4, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // True 3D Double Seagull-Wing Curved Steel Shell Roof (Twin soaring arches dipping cleanly at center valley!)
      drawSwept3DRoof(
        x - 26, x + w + 26, z + 14, doorZ + 18,
        (t, isF) => {
          const wingArch = Math.abs(Math.sin(t * Math.PI * 2)) * 34;
          return baseH - 4 + wingArch + (isF ? 8 : 0);
        },
        "#f8fafc", "#0284c7", "#1e3a8a", 10, 22
      );
      // Exposed Steel Tension Beam-String Tie Cables beneath the Gull-Wing Canopy!
      ctx.save();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.6;
      for (const [a, b] of [[0.04, 0.48], [0.52, 0.96]]) {
        const cA = projectIso(x - 16 + (w + 32) * a, doorZ + 16, baseH - 4, camX, camZ);
        const cB = projectIso(x - 16 + (w + 32) * b, doorZ + 16, baseH - 4, camX, camZ);
        ctx.beginPath(); ctx.moveTo(cA.sx, cA.sy); ctx.lineTo(cB.sx, cB.sy); ctx.stroke();
      }
      ctx.restore();
    } else if (ak === "sfo_som_truss") {
      // === SAN FRANCISCO SFO INT'L TERMINAL: SOM DOUBLE-CANTILEVERED WINGED STEEL-TRUSS ROOF + TORCH ATC TOWER! ===
      drawIsoTexturedBox(ctx, x + 10, z + 26, 0, w - 20, d - 32, baseH, {
        topMat: "#f1f5f9", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 52, z + 34, baseH, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Dramatic Tapered Airfoil Double-Cantilever Steel Truss Roof extending far beyond both flanks
      drawSwept3DRoof(
        x - 32, x + w + 32, z + 16, doorZ + 20,
        (t, isF) => baseH + Math.pow(Math.sin(t * Math.PI), 0.72) * 38 + (isF ? 4 : 0),
        "#f8fafc", "#0284c7", "#0f172a", 10, 18
      );
    } else if (ak === "icn_phoenix_wing") {
      // === SEOUL INCHEON ICN TERMINAL 1: DOUBLE-CURVED PHOENIX / TEMPLE-EAVE ROOF + STAY-CABLE MASTS! ===
      drawIsoTexturedBox(ctx, x + 8, z + 28, 0, w - 16, d - 34, baseH - 6, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 6, prof.atcStyle, prof.accentCol, camX, camZ, time);
      drawSwept3DRoof(
        x - 24, x + w + 24, z + 16, doorZ + 18,
        (t, isF) => {
          const edge = Math.abs(t - 0.5) * 2;
          return baseH - 6 + Math.sin(t * Math.PI) * 26 + Math.pow(edge, 3) * 28 + (isF ? 6 : 0);
        },
        "#f1f5f9", "#38bdf8", "#1e3a8a", 9, 18
      );
      // Signature Angled Silver Stay-Cable Masts supporting the Phoenix Wing Eaves!
      ctx.save();
      for (const mx of [x + w * 0.26, x + w * 0.74]) {
        const mBot = projectIso(mx, doorZ + 8, baseH + 14, camX, camZ);
        const mTip = projectIso(mx, doorZ + 8, baseH + 62, camX, camZ);
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(mBot.sx, mBot.sy); ctx.lineTo(mTip.sx, mTip.sy); ctx.stroke();
        ctx.strokeStyle = "rgba(226, 232, 240, 0.8)"; ctx.lineWidth = 1.2;
        for (const off of [-64, 64]) {
          const anchor = projectIso(mx + off, doorZ + 14, baseH + 10, camX, camZ);
          ctx.beginPath(); ctx.moveTo(mTip.sx, mTip.sy); ctx.lineTo(anchor.sx, anchor.sy); ctx.stroke();
        }
      }
      ctx.restore();
    } else if (ak === "hnd_catenary_edo") {
      // === TOKYO HANEDA T3: CATENARY MT. FUJI / CLOUD SWEEP ROOF + WARM EDO-KOJI TIMBER LATTICE MEZZANINE! ===
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 6, {
        topMat: "#f1f5f9", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      // Warm Traditional Japanese Edo-Koji Cedar Timber-Lattice Band across upper facade!
      drawIsoTexturedBox(ctx, x + 12, doorZ - 8, 66, w - 24, 12, 32, {
        topMat: "#78350f", wallMat: "chalet_timber", windows: false, isNight, shadow: false, relief: false
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 6, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Graceful Catenary Cloud-Curve Roof
      drawSwept3DRoof(
        x - 20, x + w + 20, z + 16, doorZ + 18,
        (t, isF) => baseH - 2 + Math.pow(Math.abs(t - 0.5) * 2, 1.8) * 24 + (isF ? 6 : 0),
        "#f8fafc", "#1e3a8a", "#0f172a", 9, 16
      );
    } else if (ak === "muc_mac_forum") {
      // === MUNICH MUC T2 + MAC FORUM: HELMUT JAHN 41M TRANSLUCENT WHITE PTFE TENT CANOPY! ===
      drawIsoTexturedBox(ctx, x + 6, z + 28, 0, w - 12, d - 34, baseH - 10, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 46, z + 34, baseH - 10, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Colossal Translucent White PTFE Tensile Membrane Tent Arch Canopy
      drawSwept3DRoof(
        x - 24, x + w + 24, z + 14, doorZ + 24,
        (t, isF) => baseH - 8 + Math.sin(t * Math.PI) * 48 + (isF ? 4 : -4),
        "rgba(248, 250, 252, 0.90)", "#facc15", "#1e3a8a", 12, 18
      );
    } else if (ak === "ber_gmp_colonnade") {
      // === BERLIN BRANDENBURG BER T1: GMP ARCHITEKTEN FLOATING DARK-TRIMMED GEOMETRIC ROOF + PRUSSIAN SANDSTONE COLONNADE! ===
      drawIsoTexturedBox(ctx, x + 8, z + 26, 0, w - 16, d - 32, baseH - 4, {
        topMat: "#334155", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 4, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Rhythmic Classical Prussian Warm Ochre-Sandstone Colonnade Pillars
      for (let pi = 0; pi <= 6; pi++) {
        const px = x + 14 + ((w - 28) * pi) / 6;
        if (Math.abs(px - doorX) < 38) continue;
        drawIsoTexturedBox(ctx, px - 6, doorZ - 4, 0, 12, 14, baseH - 6, {
          topMat: "#d6c5a3", wallUMat: "#e5d5b5", wallVMat: "#b8a37e", shadow: false, relief: false
        }, camX, camZ);
      }
      // Razor-Sharp Cantilevered Floating Flat Geometric Roof Slab
      drawIsoTexturedBox(ctx, x - 20, z + 14, baseH - 2, w + 40, d + 6, 14, {
        topMat: "#475569", wallUMat: "#1e293b", wallVMat: "#0f172a", shadow: false, relief: false
      }, camX, camZ);
    } else if (ak === "gva_aile_est") {
      // === GENÈVE GVA AILE EST (RSHP): POLYCHROMATIC EXPOSED STEEL-TRUSS EXOSKELETON + SOLAR-PANEL ROOF! ===
      drawIsoTexturedBox(ctx, x + 6, z + 24, 18, w - 12, d - 30, baseH - 18, {
        topMat: "#1e3a5f", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      // Inclined V-Pyramid Steel Support Legs lifting Aile Est above the tarmac!
      ctx.save();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 4.2;
      for (let li = 0; li < 5; li++) {
        const lx = x + 36 + li * ((w - 72) / 4);
        const pMid = projectIso(lx, doorZ - 2, 0, camX, camZ);
        const pL = projectIso(lx - 18, doorZ - 2, 22, camX, camZ);
        const pR = projectIso(lx + 18, doorZ - 2, 22, camX, camZ);
        ctx.beginPath(); ctx.moveTo(pL.sx, pL.sy); ctx.lineTo(pMid.sx, pMid.sy); ctx.lineTo(pR.sx, pR.sy); ctx.stroke();
      }
      // Polychromatic External Steel Exoskeleton Diagonal X-Trusses!
      for (let ti = 0; ti < 6; ti++) {
        const tx0 = x + 10 + (ti * (w - 20)) / 6;
        const tx1 = x + 10 + ((ti + 1) * (w - 20)) / 6;
        const pBL = projectIso(tx0, doorZ + 1, 20, camX, camZ);
        const pTL = projectIso(tx0, doorZ + 1, baseH, camX, camZ);
        const pBR = projectIso(tx1, doorZ + 1, 20, camX, camZ);
        const pTR = projectIso(tx1, doorZ + 1, baseH, camX, camZ);
        ctx.strokeStyle = ti % 2 === 0 ? "#dc2626" : "#0ea5e9"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(pBL.sx, pBL.sy); ctx.lineTo(pTR.sx, pTR.sy); ctx.moveTo(pTL.sx, pTL.sy); ctx.lineTo(pBR.sx, pBR.sy); ctx.stroke();
      }
      ctx.restore();
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Dark Photovoltaic Solar Panel Roof Array
      drawIsoTexturedBox(ctx, x - 6, z + 18, baseH, w + 12, d - 16, 8, {
        topMat: "#0f172a", wallUMat: "#0284c7", wallVMat: "#0369a1", shadow: false, relief: false
      }, camX, camZ);
    } else if (ak === "zrh_airside_sail") {
      // === ZÜRICH-KLOTEN ZRH AIRSIDE CENTER & DOCK A: GRIMSHAW CURVED GLASS-STEEL WAVE SAIL + SWISS MASS-TIMBER ACCENTS! ===
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 50, z + 34, baseH, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Sweeping Grimshaw Glass-and-Steel Curved Wave Sail Canopy + Timber Dock A Ribbing
      drawSwept3DRoof(
        x - 18, x + w + 18, z + 16, doorZ + 18,
        (t, isF) => baseH + Math.sin(t * Math.PI) * 32 + (isF ? 6 : 0),
        "#f1f5f9", "#d4a373", "#0369a1", 9, 16
      );
      // Crisp Swiss-Red Aviation Accent Strip
      const zL = projectIso(x + 8, doorZ + 2, baseH - 12, camX, camZ);
      const zR = projectIso(x + w - 8, doorZ + 2, baseH - 12, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.moveTo(zL.sx, zL.sy); ctx.lineTo(zR.sx, zR.sy); ctx.stroke();
      ctx.restore();
    } else if (ak === "bsl_trinational") {
      // === EUROAIRPORT BASEL-MULHOUSE-FREIBURG: LONG CROSS-BORDER GLASS GALLERY + TRI-NATIONAL CH/FR/DE SECTOR PORTALS! ===
      drawIsoTexturedBox(ctx, x + 4, z + 26, 0, w - 8, d - 32, baseH - 8, {
        topMat: "#cbd5e1", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 8, prof.atcStyle, prof.accentCol, camX, camZ, time);
      drawIsoTexturedBox(ctx, x - 10, z + 18, baseH - 8, w + 20, d - 14, 12, {
        topMat: "#f1f5f9", wallUMat: "#14532d", wallVMat: "#0f172a", shadow: false, relief: false
      }, camX, camZ);
      // Tri-national Sector Color Ribbons: Swiss Red, French Blue, German Gold!
      const sectors = [[0.06, 0.34, "#dc2626"], [0.36, 0.64, "#2563eb"], [0.66, 0.94, "#eab308"]];
      ctx.save();
      for (const [s0, s1, sCol] of sectors) {
        const pA = projectIso(x + w * s0, doorZ + 2, baseH - 16, camX, camZ);
        const pB = projectIso(x + w * s1, doorZ + 2, baseH - 16, camX, camZ);
        ctx.strokeStyle = sCol; ctx.lineWidth = 5.5;
        ctx.beginPath(); ctx.moveTo(pA.sx, pA.sy); ctx.lineTo(pB.sx, pB.sy); ctx.stroke();
      }
      ctx.restore();
    } else if (ak === "osl_nordic_timber" || ak === "arn_ravens_timber") {
      // === OSLO GARDERMOEN & STOCKHOLM ARLANDA: SWEEPING NORDIC EXPOSED GLULAM WARM-TIMBER CURVED ROOF! ===
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 8, {
        topMat: "#d4a373", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 8, prof.atcStyle, prof.accentCol, camX, camZ, time);
      drawSwept3DRoof(
        x - 20, x + w + 20, z + 16, doorZ + 18,
        (t, isF) => baseH - 6 + Math.sin(t * Math.PI) * 28 + (isF ? 6 : 0),
        "#cbd5e1", "#c28e5c", "#78350f", 10, 16
      );
    } else if (ak === "hel_spruce_wave") {
      // === HELSINKI-VANTAA T2: FLOATING DARK SLATE ROOF REVEALING GLOWING UNDULATING FINNISH SPRUCE-WOOD WAVE CEILING! ===
      drawIsoTexturedBox(ctx, x + 8, z + 26, 0, w - 16, d - 32, baseH - 10, {
        topMat: "#1e293b", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 10, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Glowing Sculptural Undulating Finnish Spruce-Wood Wave Soffit beneath Dark Floating Roof!
      drawSwept3DRoof(
        x - 22, x + w + 22, z + 14, doorZ + 22,
        (t, isF) => baseH - 4 + (isF ? 18 + Math.sin(t * Math.PI * 3) * 10 : 0),
        "#1e293b", "#f59e0b", "#78350f", 10, 20
      );
    } else if (ak === "cph_lauritzen_wing") {
      // === COPENHAGEN KASTRUP T3: TRIANGULAR WING-SHAPED SWEEPING CANTILEVERED CONCRETE & GLASS CANOPY! ===
      drawIsoTexturedBox(ctx, x + 8, z + 26, 0, w - 16, d - 32, baseH - 8, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 8, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Dramatic Angled Triangular Wing Roof soaring toward the front-left corner
      drawSwept3DRoof(
        x - 26, x + w + 22, z + 16, doorZ + 24,
        (t, isF) => baseH - 8 + (1 - t) * 34 + (isF ? 16 : -4),
        "#f8fafc", "#cbd5e1", "#334155", 8, 12
      );
    } else if (ak === "ams_schiphol_plaza") {
      // === AMSTERDAM SCHIPHOL: HORIZONTAL ONE-TERMINAL GLASS HALL + BLACK EAVES + SCHIPHOL YELLOW WAYFINDING + 101M BRONZE ATC! ===
      drawIsoTexturedBox(ctx, x + 4, z + 26, 0, w - 8, d - 32, baseH - 12, {
        topMat: "#334155", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 50, z + 34, baseH - 12, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Clean wide black rationalist overhanging eaves + Iconic Schiphol Yellow fascia band!
      drawIsoTexturedBox(ctx, x - 16, z + 16, baseH - 12, w + 32, d - 8, 12, {
        topMat: "#1e293b", wallUMat: "#0f172a", wallVMat: "#090d16", shadow: false, relief: false
      }, camX, camZ);
      const yL = projectIso(x - 12, doorZ + 8, baseH - 16, camX, camZ);
      const yR = projectIso(x + w + 12, doorZ + 8, baseH - 16, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.moveTo(yL.sx, yL.sy); ctx.lineTo(yR.sx, yR.sy); ctx.stroke();
      ctx.restore();
    } else if (ak === "vie_skylink_twist") {
      // === VIENNA VIE T3 SKYLINK: ULTRA-SLEEK CHARCOAL-WHITE HORIZONTAL CANTILEVER + 109M TWISTING MESH ATC! ===
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 8, {
        topMat: "#1e293b", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 8, prof.atcStyle, prof.accentCol, camX, camZ, time);
      drawIsoTexturedBox(ctx, x - 20, z + 18, baseH - 8, w + 40, d - 10, 14, {
        topMat: "#f8fafc", wallUMat: "#1e293b", wallVMat: "#0f172a", shadow: false, relief: false
      }, camX, camZ);
      const aL = projectIso(x - 16, doorZ + 8, baseH - 12, camX, camZ);
      const aR = projectIso(x + w + 16, doorZ + 8, baseH - 12, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(aL.sx, aL.sy); ctx.lineTo(aR.sx, aR.sy); ctx.stroke();
      ctx.restore();
    } else if (ak === "dub_t2_wave" || ak === "bcn_bofill_sword" || ak === "sjc_silicon_wave") {
      // === DUBLIN T2 EMERALD WAVE / BARCELONA BOFILL SWORD / SAN JOSÉ SILICON WAVE ===
      const isDub = ak === "dub_t2_wave";
      const isBcn = ak === "bcn_bofill_sword";
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 8, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 8, prof.atcStyle, prof.accentCol, camX, camZ, time);
      drawSwept3DRoof(
        x - 24, x + w + 24, z + 16, doorZ + 20,
        (t, isF) => baseH - 8 + Math.sin(t * Math.PI * 1.5) * 24 + (isF ? 10 : 0),
        "#f1f5f9", isDub ? "#10b981" : isBcn ? "#d97706" : "#ea580c", "#1e293b", 9, 18
      );
    } else if (ak === "yyz_crescent_zinc" || ak === "mxp_malpensa_ribs" || ak === "bru_arch_diamond") {
      // === TORONTO PEARSON CRESCENT ZINC VAULT / MILAN MALPENSA RIBBED BARREL / BRUSSELS ARCHED DIAMOND ===
      const isMxp = ak === "mxp_malpensa_ribs";
      const isBru = ak === "bru_arch_diamond";
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 8, {
        topMat: "#cbd5e1", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 8, prof.atcStyle, prof.accentCol, camX, camZ, time);
      drawSwept3DRoof(
        x - 18, x + w + 18, z + 16, doorZ + 16,
        (t, isF) => baseH - 8 + Math.sin(t * Math.PI) * (isMxp ? 30 : 38) + (isF ? 0 : 8),
        isMxp ? "#94a3b8" : "#cbd5e1", isBru ? "#38bdf8" : "#475569", "#1e293b", 12, 18
      );
      if (isBru) {
        // Faceted Diamond Glass Skyhall accent
        const dTop = projectIso(doorX, doorZ + 6, baseH + 34, camX, camZ);
        const dL = projectIso(doorX - 42, doorZ + 6, baseH - 4, camX, camZ);
        const dR = projectIso(doorX + 42, doorZ + 6, baseH - 4, camX, camZ);
        ctx.save();
        ctx.fillStyle = "rgba(186, 230, 253, 0.72)"; ctx.strokeStyle = "#1d4ed8"; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(dTop.sx, dTop.sy); ctx.lineTo(dR.sx, dR.sy); ctx.lineTo(dL.sx, dL.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    } else if (ak === "yvr_cedar_haida" || ak === "akl_waharoa_wave") {
      // === VANCOUVER YVR PACIFIC CEDAR + HAIDA TOTEMS / AUCKLAND AKL TEAL WAVE + MĀORI WAHAROA ARCH! ===
      const isYvr = ak === "yvr_cedar_haida";
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 8, {
        topMat: isYvr ? "#065f46" : "#0f766e", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 8, prof.atcStyle, prof.accentCol, camX, camZ, time);
      drawSwept3DRoof(
        x - 20, x + w + 20, z + 16, doorZ + 18,
        (t, isF) => baseH - 6 + Math.sin(t * Math.PI * 2) * 14 + (isF ? 10 : 0),
        isYvr ? "#a7f3d0" : "#e2e8f0", isYvr ? "#92400e" : "#14b8a6", "#064e3b", 9, 18
      );
      // Iconic Carved Indigenous Timber Entrance Features (Haida Totems at YVR / Māori Waharoa Carved Arch at AKL!)
      ctx.save();
      for (const tx of [doorX - 66, doorX + 66]) {
        const pB = projectIso(tx, doorZ + 8, 0, camX, camZ);
        const pT = projectIso(tx, doorZ + 8, 86, camX, camZ);
        ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(pB.sx, pB.sy); ctx.lineTo(pT.sx, pT.sy); ctx.stroke();
        ctx.strokeStyle = isYvr ? "#38bdf8" : "#f8fafc"; ctx.lineWidth = 2.0;
        ctx.setLineDash([4, 6]);
        ctx.beginPath(); ctx.moveTo(pB.sx, pB.sy - 6); ctx.lineTo(pT.sx, pT.sy + 6); ctx.stroke();
        ctx.setLineDash([]);
      }
      if (!isYvr) {
        // Carved Māori Waharoa Red-Cedar Lintel spanning above the AKL entrance!
        const wL = projectIso(doorX - 72, doorZ + 8, 86, camX, camZ);
        const wR = projectIso(doorX + 72, doorZ + 8, 86, camX, camZ);
        ctx.strokeStyle = "#991b1b"; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(wL.sx, wL.sy); ctx.lineTo(wR.sx, wR.sy); ctx.stroke();
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(wL.sx + 6, wL.sy); ctx.lineTo(wR.sx - 6, wR.sy); ctx.stroke();
      }
      ctx.restore();
    } else if (ak === "syd_coastal_sail") {
      // === SYDNEY SYD T1: HARBOUR SAIL-VAULT ROOF BAYS + TWISTING SCULPTURAL SYDNEY ATC TOWER! ===
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 10, {
        topMat: "#f8fafc", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 10, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // 3 Repeating Harbour Sail-Vault Roof Shells!
      const sw = (w + 20) / 3;
      for (let si = 2; si >= 0; si--) {
        const sx0 = x - 10 + si * sw;
        drawSwept3DRoof(
          sx0, sx0 + sw - 2, z + 16, doorZ + 18,
          (t, isF) => baseH - 10 + Math.sin(t * Math.PI) * 34 + (isF ? 8 : 0),
          "#f8fafc", "#dc2626", "#334155", 4, 10
        );
      }
    } else if (ak === "fco_travertine_wave" || ak === "lis_azulejo_modern") {
      // === ROME FIUMICINO TRAVERTINE COLONNADE WAVE / LISBON MODERNIST AZULEJO FRIEZE ===
      const isFco = ak === "fco_travertine_wave";
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 8, {
        topMat: "#f5f0e1", wallMat: isFco ? "zurich_limestone" : "modern_glass", windows: isFco, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 8, prof.atcStyle, prof.accentCol, camX, camZ, time);
      drawSwept3DRoof(
        x - 16, x + w + 16, z + 16, doorZ + 18,
        (t, isF) => baseH - 8 + Math.sin(t * Math.PI * 2) * 12 + (isF ? 8 : 0),
        "#f8fafc", isFco ? "#e5d5b5" : "#2563eb", "#44403c", 8, 16
      );
      // Authentic Italian Tricolore or Portuguese Azulejo-Terracotta Frieze!
      ctx.save();
      if (isFco) {
        const cols = [[0.08, 0.36, "#16a34a"], [0.36, 0.64, "#f8fafc"], [0.64, 0.92, "#dc2626"]];
        for (const [c0, c1, col] of cols) {
          const p0 = projectIso(x + w * c0, doorZ + 3, baseH - 18, camX, camZ);
          const p1 = projectIso(x + w * c1, doorZ + 3, baseH - 18, camX, camZ);
          ctx.strokeStyle = col; ctx.lineWidth = 4.5;
          ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.stroke();
        }
      } else {
        const p0 = projectIso(x + 10, doorZ + 3, baseH - 18, camX, camZ);
        const p1 = projectIso(x + w - 10, doorZ + 3, baseH - 18, camX, camZ);
        ctx.strokeStyle = "#1d4ed8"; ctx.lineWidth = 6.0;
        ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.stroke();
        ctx.strokeStyle = "#ea580c"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy + 4); ctx.lineTo(p1.sx, p1.sy + 4); ctx.stroke();
      }
      ctx.restore();
    } else if (ak === "kef_tectonic_basalt") {
      // === KEFLAVÍK KEF: ICELANDIC TECTONIC-PLATE SPLIT VOLCANIC BASALT ROOFLINES + AURORA GLASS ATRIUM! ===
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 12, {
        topMat: "#1e293b", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 12, prof.atcStyle, prof.accentCol, camX, camZ, time);
      // Twin Split Tectonic Angled Dark Volcanic Basalt Roof Planes!
      drawSwept3DRoof(x + w * 0.44, x + w + 18, z + 16, doorZ + 16, (t, isF) => baseH - 10 + t * 28 + (isF ? 6 : 0), "#334155", "#0f172a", "#38bdf8", 5, 8);
      drawSwept3DRoof(x - 18, x + w * 0.56, z + 18, doorZ + 18, (t, isF) => baseH - 6 + (1 - t) * 24 + (isF ? 8 : 0), "#1e293b", "#0284c7", "#38bdf8", 5, 8);
    } else {
      // === SHANGHAI HONGQIAO SPACE-GRID / LUXEMBOURG FINDEL STEEL-WOOD SHELL ===
      const isLux = ak === "lux_findel_skypark";
      drawIsoTexturedBox(ctx, x + 6, z + 26, 0, w - 12, d - 32, baseH - 6, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoAirportAtcTower3D(ctx, x + w - 48, z + 34, baseH - 6, prof.atcStyle, prof.accentCol, camX, camZ, time);
      drawSwept3DRoof(
        x - 18, x + w + 18, z + 16, doorZ + 18,
        (t, isF) => baseH - 6 + Math.sin(t * Math.PI) * 26 + (isF ? 6 : 0),
        "#f8fafc", isLux ? "#d4a373" : "#0284c7", "#1e293b", 12, 16
      );
    }

    // --- 2. MODERN AUTOMATIC SLIDING GLASS TERMINAL VESTIBULE ENTRANCE (NO MEDIEVAL STONE ARCH!) ---
    const promptTxt = loc({
      en: `✈ ${prof.code} • ${prof.mainTerm} • FLIGHTS [E]`,
      de: `✈ ${prof.code} • ${prof.mainTerm} • FLÜGE [E]`,
      zh: `✈ ${prof.code} • ${prof.mainTerm} • 国际航班 [E]`
    });
    drawIsoArchedEntrance(ctx, doorX, doorZ + 2, 114, 86, {
      label: "",
      modernAirport: true,
      accentColor: prof.trimCol || prof.accentCol,
      frameColor: "#f8fafc",
      doorColor: prof.accentCol || "#0369a1",
      isNear,
      prompt: promptTxt,
      time
    }, camX, camZ);

    // --- 3. AUTHENTIC TERMINAL SIGNBOARD + TERMINAL NUMBER PILL (SWISS MONDAINE CLOCK ONLY ON SWISS AIRPORTS!) ---
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const signTitle = prof.mainName || o.stationLabel;
      const sPt = projectIso(doorX, doorZ + 6, 118, camX, camZ);
      const bw = Math.max(178, signTitle.length * 7.5 + 26);
      window.ZCR.drawRoundedBox(ctx, sPt.sx - bw * 0.5, sPt.sy - 13, bw, 25, 6, prof.accentCol || "#0369a1", prof.trimCol || "#ffffff", 2.0);
      window.ZCR.drawCrispText(ctx, signTitle, sPt.sx, sPt.sy + 3.5, {
        size: 11.2, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null
      });

      // Terminal Number Badge Pill (e.g., "T3 • EMIRATES", "T2 • 浦东", "JEWEL • T2/T3", "T5 • ROGERS")
      const bPt = projectIso(doorX, doorZ + 6, 148, camX, camZ);
      const tBadge = prof.mainBadge || prof.mainTerm;
      const tbw = Math.max(92, tBadge.length * 7.4 + 22);
      const badgeBg = prof.code === "AMS" ? "#facc15" : "#0f172a";
      const badgeFg = prof.code === "AMS" ? "#0f172a" : "#fef08a";
      window.ZCR.drawRoundedBox(ctx, bPt.sx - tbw * 0.5, bPt.sy - 11, tbw, 21, 5, badgeBg, prof.trimCol || "#38bdf8", 1.8);
      window.ZCR.drawCrispText(ctx, tBadge, bPt.sx, bPt.sy + 3, {
        size: 10.0, align: "center", family: window.ZCR.FONT_MONO, color: badgeFg, outline: null
      });

      // Swiss Mondaine Clock ONLY on authentic Swiss Airports (ZRH / BSL / GVA)!
      if (prof.isSwiss) {
        const cPt = projectIso(doorX + bw * 0.34, doorZ + 6, 148, camX, camZ);
        drawSbbMondaineClock(ctx, cPt.sx, cPt.sy, 12.5, time);
      }
    }
  }

  // --- REAL SISTER TERMINAL RENDERER (NW BLOCK ON MULTI-TERMINAL AIRPORTS: T1/T2/T4/DOMESTIC/CIRCLE/SKYPARK!) ---
  function drawIsoAirportSisterTerminal3D(ctx, apProf, x, z, w, d, h, opts, camX, camZ, time) {
    const o = opts || {};
    const prof = apProf || AIRPORT_TERMINAL_PROFILES.ZRH;
    const isNight = Boolean(o.isNight);
    const doorZ = z + d;
    const sArch = prof.sisterArch || "modern_wave";
    const sH = Math.max(88, Math.min(108, h || 94));

    const drawSisterRoof = (yFn, topCol, sideCol, edgeCol) => {
      ctx.save();
      const steps = 12;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const pF = projectIso(x - 14 + (w + 28) * t, doorZ + 12, yFn(t, true), camX, camZ);
        if (i === 0) ctx.moveTo(pF.sx, pF.sy); else ctx.lineTo(pF.sx, pF.sy);
      }
      for (let i = steps; i >= 0; i--) {
        const t = i / steps;
        const pB = projectIso(x - 14 + (w + 28) * t, z + 6, yFn(t, false), camX, camZ);
        ctx.lineTo(pB.sx, pB.sy);
      }
      ctx.closePath();
      ctx.fillStyle = topCol; ctx.fill();
      ctx.strokeStyle = edgeCol || "#334155"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const pF = projectIso(x - 14 + (w + 28) * t, doorZ + 12, yFn(t, true), camX, camZ);
        if (i === 0) ctx.moveTo(pF.sx, pF.sy); else ctx.lineTo(pF.sx, pF.sy);
      }
      for (let i = steps; i >= 0; i--) {
        const t = i / steps;
        const pL = projectIso(x - 14 + (w + 28) * t, doorZ + 12, yFn(t, true) - 8, camX, camZ);
        ctx.lineTo(pL.sx, pL.sy);
      }
      ctx.closePath();
      ctx.fillStyle = sideCol; ctx.fill();
      ctx.restore();
    };

    if (sArch === "cdg_t2_vault") {
      // Paris CDG Terminal 2E/2F Sweeping Concrete-and-Glass Vaulted Arch Shell
      drawIsoTexturedBox(ctx, x + 6, z + 14, 0, w - 12, d - 16, sH - 8, {
        topMat: "#e7e5e4", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawSisterRoof((t) => sH - 8 + Math.sin(t * Math.PI) * 34, "#e7e5e4", "#94a3b8", "#44403c");
    } else if (sArch === "dub_t1_brutalist") {
      // Dublin T1 1970s Iconic Concrete Ribbed Brutalist Facade!
      drawIsoTexturedBox(ctx, x + 4, z + 14, 0, w - 8, d - 16, sH, {
        topMat: "#cbd5e1", wallMat: "zurich_limestone", windows: true, isNight, shadow: true
      }, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#f5f5f4"; ctx.lineWidth = 3.2;
      for (let ri = 1; ri <= 7; ri++) {
        const rx = x + (w * ri) / 8;
        const p0 = projectIso(rx, doorZ + 1, 20, camX, camZ);
        const p1 = projectIso(rx, doorZ + 1, sH, camX, camZ);
        ctx.beginPath(); ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.stroke();
      }
      ctx.restore();
    } else if (sArch === "lux_skypark_green") {
      // Luxembourg Skypark Zigzagging Green-Roof Timber Business Pavilion!
      drawIsoTexturedBox(ctx, x + 4, z + 14, 0, w - 8, d - 16, sH - 6, {
        topMat: "#16a34a", wallMat: "chalet_timber", windows: true, isNight, shadow: true
      }, camX, camZ);
      drawSisterRoof((t) => sH - 6 + Math.abs(((t * 3) % 1) - 0.5) * 26, "#22c55e", "#78350f", "#14532d");
    } else if (sArch === "dxb_t1_gold") {
      // Dubai DXB Terminal 1 Warm Desert-Gold & Bronze Arched Concourse
      drawIsoTexturedBox(ctx, x + 4, z + 14, 0, w - 8, d - 16, sH - 4, {
        topMat: "#e5d5b5", wallMat: "dubai_gold_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawSisterRoof((t) => sH - 4 + Math.sin(t * Math.PI * 2) * 14, "#f5f0e1", "#d4af37", "#78350f");
    } else if (sArch === "pvg_t1_arch" || sArch === "pek_t2_curve") {
      // PVG Terminal 1 Single Sweeping Arched Gull-Wing / PEK T2 Curved White-Crimson Wing
      const isPek = sArch === "pek_t2_curve";
      drawIsoTexturedBox(ctx, x + 4, z + 14, 0, w - 8, d - 16, sH - 6, {
        topMat: "#f1f5f9", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawSisterRoof((t, isF) => sH - 6 + Math.sin(t * Math.PI) * 30 + (isF ? 6 : 0), "#f8fafc", isPek ? "#b91c1c" : "#0284c7", "#334155");
    } else if (sArch === "sin_t1_tropical" || sArch === "sfo_harvey_milk" || sArch === "osl_west_timber" || sArch === "yvr_domestic") {
      // Warm Timber-Soffit / Tropical Louvered Sister Terminal (SIN T1 / SFO Harvey Milk T1 / OSL / YVR)
      const isSin = sArch === "sin_t1_tropical";
      drawIsoTexturedBox(ctx, x + 4, z + 14, 0, w - 8, d - 16, sH - 6, {
        topMat: isSin ? "#15803d" : "#d4a373", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawSisterRoof((t, isF) => sH - 6 + Math.sin(t * Math.PI) * 20 + (isF ? 8 : 0), "#f1f5f9", isSin ? "#15803d" : "#b45309", "#1e293b");
    } else if (sArch === "zrh_circle") {
      // Zürich Airport "The Circle" (Riken Yamamoto) Sloped White-Aluminum & Faceted Glass Wing
      drawIsoTexturedBox(ctx, x + 4, z + 14, 0, w - 8, d - 16, sH, {
        topMat: "#f8fafc", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawSisterRoof((t) => sH + (1 - t) * 18, "#f8fafc", "#0369a1", "#334155");
    } else if (sArch === "ams_plaza_west") {
      // Continuous Horizontal Schiphol Plaza + Iconic Yellow Fascia Band
      drawIsoTexturedBox(ctx, x + 4, z + 14, 0, w - 8, d - 16, sH - 8, {
        topMat: "#1e293b", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawIsoTexturedBox(ctx, x - 10, z + 8, sH - 8, w + 20, d - 4, 10, {
        topMat: "#1e293b", wallUMat: "#facc15", wallVMat: "#0f172a", shadow: false, relief: false
      }, camX, camZ);
    } else {
      // Sleek Modern Winged Sister Terminal matching the Hub's Regional Palette!
      drawIsoTexturedBox(ctx, x + 4, z + 14, 0, w - 8, d - 16, sH - 6, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      drawSisterRoof(
        (t, isF) => sH - 6 + Math.sin(t * Math.PI) * 22 + (isF ? 6 : 0),
        prof.roofTint || "#f8fafc",
        prof.trimCol || prof.accentCol || "#0284c7",
        "#334155"
      );
    }

    // Crisp Sister Terminal Identification Badge (e.g., "TERMINAL 1", "TERMINAL 2", "T4 • T8", "DOMESTIC")
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const bPt = projectIso(x + w * 0.5, doorZ + 4, sH + 30, camX, camZ);
      const tLbl = `✈ ${prof.sisterTerm || "TERMINAL 1"}`;
      const bw = Math.max(138, tLbl.length * 7.2 + 22);
      const bg = prof.code === "AMS" ? "#facc15" : (prof.accentCol || "#0f172a");
      const fg = prof.code === "AMS" ? "#0f172a" : "#ffffff";
      window.ZCR.drawRoundedBox(ctx, bPt.sx - bw * 0.5, bPt.sy - 11, bw, 22, 5, bg, prof.trimCol || "#ffffff", 1.8);
      window.ZCR.drawCrispText(ctx, tLbl, bPt.sx, bPt.sy + 3, {
        size: 10.0, align: "center", family: window.ZCR.FONT_MONO, color: fg, outline: null
      });
    }
  }

  // --- ELEVATED INTER-TERMINAL SKYBRIDGE / AUTOMATED PEOPLE-MOVER (APM / AIRTRAIN / SKYTRAIN / CDGVAL / SKYMETRO!) ---
  function drawIsoAirportSkybridge3D(ctx, x0, x1, wz, apProf, isNight, camX, camZ, time) {
    const prof = apProf || AIRPORT_TERMINAL_PROFILES.ZRH;
    const midX = (x0 + x1) * 0.5;
    const cPt = projectIso(midX, wz, 76, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -360 - zp.x || cPt.sx > VIEW_W + 360 + zp.x || cPt.sy < -200 - zp.y || cPt.sy > VIEW_H + 200 + zp.y) return;

    const span = x1 - x0;
    const col = prof.skybridgeCol || prof.accentCol || "#0284c7";
    const deckY = 66;
    // Flanking Concrete Support Piers cleanly OUTSIDE the N-S airport road!
    drawIsoTexturedBox(ctx, x0 + 2, wz - 10, 0, 14, 20, deckY, {
      topMat: "#cbd5e1", wallUMat: "#e2e8f0", wallVMat: "#94a3b8", shadow: true, relief: false
    }, camX, camZ);
    drawIsoTexturedBox(ctx, x1 - 16, wz - 10, 0, 14, 20, deckY, {
      topMat: "#cbd5e1", wallUMat: "#e2e8f0", wallVMat: "#94a3b8", shadow: true, relief: false
    }, camX, camZ);
    // Elevated Enclosed Panoramic Glass Inter-Terminal Concourse Deck!
    drawIsoTexturedBox(ctx, x0, wz - 16, deckY, span, 32, 26, {
      topMat: "#f8fafc", wallUMat: isNight ? "#38bdf8" : "#bae6fd", wallVMat: col, strokeU: "#334155", strokeV: "#0f172a", shadow: false, relief: false
    }, camX, camZ);
    // Accent Fascia Beam along Skybridge Bottom
    drawIsoTexturedBox(ctx, x0, wz - 17, deckY - 5, span, 34, 6, {
      topMat: col, wallUMat: col, wallVMat: "#0f172a", shadow: false, relief: false
    }, camX, camZ);

    // Animated Automated People-Mover / Skytrain / AirTrain Shuttle Pod gliding between Sister Terminal & Flagship Terminal!
    const osc = 0.5 + 0.42 * Math.sin((time || 0) * 0.0012 + (prof.code.charCodeAt(0) || 0));
    const podX = x0 + 36 + osc * (span - 110);
    drawIsoTexturedBox(ctx, podX, wz - 9, deckY + 4, 46, 18, 16, {
      topMat: "#f8fafc", wallUMat: "#facc15", wallVMat: col, strokeU: "#0f172a", strokeV: "#0f172a", shadow: false, relief: false
    }, camX, camZ);

    // Crisp Inter-Terminal Skybridge Sign
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const sPt = projectIso(midX, wz + 16, deckY + 34, camX, camZ);
      const lbl = `🚝 ${prof.skybridgeName || `${prof.code} TRANSIT • T1 ↔ T2`}`;
      const bw = Math.max(150, lbl.length * 6.8 + 20);
      window.ZCR.drawRoundedBox(ctx, sPt.sx - bw * 0.5, sPt.sy - 10, bw, 19, 5, "rgba(15, 23, 42, 0.90)", prof.trimCol || "#38bdf8", 1.5);
      window.ZCR.drawCrispText(ctx, lbl, sPt.sx, sPt.sy + 2.8, {
        size: 9.2, align: "center", family: window.ZCR.FONT_MONO, color: "#fef08a", outline: null
      });
    }
  }

  // --- REAL SATELLITE TERMINAL / MIDFIELD CONCOURSE (FOR ADJACENT MULTI-TILE AIRFIELD EXPANSIONS: ZRH DOCK E, PVG S1/S2, DXB CONCOURSE A, SIN T4, LHR T5B, PEK T3E!) ---
  function drawIsoAirportSatelliteTerminal3D(ctx, wx, wz, apProf, isNight, camX, camZ, time) {
    const prof = apProf || AIRPORT_TERMINAL_PROFILES.ZRH;
    const cPt = projectIso(wx, wz, 54, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -420 - zp.x || cPt.sx > VIEW_W + 420 + zp.x || cPt.sy < -260 - zp.y || cPt.sy > VIEW_H + 260 + zp.y) return;

    const sw = 480;
    const sd = 134;
    const sh = 92;
    const x0 = wx - sw * 0.5;
    const z0 = wz - sd * 0.5;
    const accent = prof.accentCol || "#0369a1";
    const trim = prof.trimCol || "#38bdf8";

    // Sleek Elongated Midfield Satellite Concourse Pier!
    drawIsoTexturedBox(ctx, x0, z0, 0, sw, sd, sh, {
      topMat: "#e2e8f0",
      wallMat: prof.code === "DXB" ? "dubai_gold_glass" : "modern_glass",
      windows: false,
      isNight,
      shadow: true
    }, camX, camZ);

    // Signature Sweeping Satellite Roof (Magnolia petal for PVG S1/S2, Golden Dragon for PEK T3E, Bamboo wave for MAD T4S, Vaulted glass pier for ZRH Dock E / DXB Concourse A!)
    ctx.save();
    const steps = 16;
    const yFn = (t) => {
      if (prof.code === "PVG") return sh + Math.abs(Math.sin(t * Math.PI * 3)) * 26; // Magnolia petal undulating roof
      if (prof.code === "MAD") return sh + Math.sin(t * Math.PI * 4) * 14 + 6;      // Bamboo wave T4S
      if (prof.code === "PEK") return sh + Math.sin(t * Math.PI) * 32;              // Golden-crimson dragon T3E
      return sh + Math.sin(t * Math.PI) * 24;
    };
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const pF = projectIso(x0 - 16 + (sw + 32) * t, z0 + sd + 12, yFn(t), camX, camZ);
      if (i === 0) ctx.moveTo(pF.sx, pF.sy); else ctx.lineTo(pF.sx, pF.sy);
    }
    for (let i = steps; i >= 0; i--) {
      const t = i / steps;
      const pB = projectIso(x0 - 16 + (sw + 32) * t, z0 - 8, yFn(t) - 4, camX, camZ);
      ctx.lineTo(pB.sx, pB.sy);
    }
    ctx.closePath();
    ctx.fillStyle = prof.code === "PEK" ? "#eab308" : (prof.roofTint || "#f8fafc");
    ctx.fill();
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 2.0; ctx.stroke();
    ctx.restore();

    // Twin Glass Boarding Jetbridge Piers projecting south toward Remote Widebody Stands C1 & C2!
    for (const jx of [wx - 150, wx + 150]) {
      drawIsoTexturedBox(ctx, jx - 16, z0 + sd, 22, 32, 74, 20, {
        topMat: "#f8fafc", wallUMat: "#bae6fd", wallVMat: accent, shadow: true, relief: false
      }, camX, camZ);
    }

    // Crisp Satellite Concourse Nameplate
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const sPt = projectIso(wx, z0 + sd + 6, sh + 34, camX, camZ);
      const lbl = `✈ ${prof.code} • ${prof.satelliteTerm || "SATELLITE CONCOURSE"}`;
      const bw = Math.max(185, lbl.length * 7.2 + 24);
      window.ZCR.drawRoundedBox(ctx, sPt.sx - bw * 0.5, sPt.sy - 12, bw, 24, 6, accent, trim, 2.0);
      window.ZCR.drawCrispText(ctx, lbl, sPt.sx, sPt.sy + 3.5, {
        size: 10.6, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null
      });
    }
  }

  // --- REAL-LIFE 3D ARCHITECTURAL SWISS TRAIN STATIONS (ZÜRICH HB, BAHNHOF LUZERN, BASEL SBB, ZUG, BERN, GENÈVE, ST. GALLEN, LAUSANNE, LUGANO, ALPS!) ---
  function drawRealSwissStation3D(ctx, stationStyle, x, z, w, d, h, opts, camX, camZ, time) {
    const o = opts || {};
    const isNight = Boolean(o.isNight);
    const doorX = typeof o.doorX === "number" ? o.doorX : x + w * 0.5;
    const doorZ = z + d;
    const isNear = Boolean(o.isNear);
    const loc = (window.ZCR && window.ZCR.locText) || ((v) => (v && v.en) || "");

    // Route ALL 37 real-life international & Swiss airports to our bespoke 3D Real Airport Terminal renderer!
    const stStr = String(stationStyle || "");
    if (
      stStr.startsWith("airport_") ||
      stStr === "intl_shanghai_pvg" ||
      stStr === "intl_airport_open" ||
      (stStr === "intl_shanghai_hub" && o.airportProfile)
    ) {
      const apProf = o.airportProfile || getAirportTerminalProfile(null, null, stStr);
      drawIsoRealAirportTerminal3D(ctx, apProf, x, z, w, d, h, opts, camX, camZ, time);
      return;
    }

    // Helper: draw vaulted glass-and-steel SBB train shed canopy behind the main headhouse (spanning toward the SBB tracks!)
    const drawVaultedGlassTrainShed = (sx0, sz0, sw, sd, baseH, archRise, tint = "rgba(186, 230, 253, 0.56)") => {
      for (let bi = 0; bi < 2; bi++) {
        const bx = sx0 + bi * (sw * 0.48);
        const bw = sw * 0.46;
        const pFL = projectIso(bx, sz0 + sd, baseH, camX, camZ);
        const pFR = projectIso(bx + bw, sz0 + sd, baseH, camX, camZ);
        const pFC = projectIso(bx + bw * 0.5, sz0 + sd, baseH + archRise, camX, camZ);
        const pBL = projectIso(bx, sz0, baseH, camX, camZ);
        const pBR = projectIso(bx + bw, sz0, baseH, camX, camZ);
        const pBC = projectIso(bx + bw * 0.5, sz0, baseH + archRise, camX, camZ);
        ctx.save();
        ctx.fillStyle = tint;
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(pFL.sx, pFL.sy);
        ctx.quadraticCurveTo(pFC.sx, pFC.sy - archRise * 0.45, pFR.sx, pFR.sy);
        ctx.lineTo(pBR.sx, pBR.sy);
        ctx.quadraticCurveTo(pBC.sx, pBC.sy - archRise * 0.45, pBL.sx, pBL.sy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Steel arch ribs
        ctx.strokeStyle = "rgba(30, 41, 59, 0.65)";
        ctx.lineWidth = 1.4;
        for (const t of [0.25, 0.5, 0.75]) {
          const rx = bx + bw * t;
          const rF = projectIso(rx, sz0 + sd, baseH + Math.sin(t * Math.PI) * archRise * 0.78, camX, camZ);
          const rB = projectIso(rx, sz0, baseH + Math.sin(t * Math.PI) * archRise * 0.78, camX, camZ);
          ctx.beginPath(); ctx.moveTo(rF.sx, rF.sy); ctx.lineTo(rB.sx, rB.sy); ctx.stroke();
        }
        ctx.restore();
      }
    };

    // Helper: draw crisp Swiss station nameplate sign + giant SBB Mondaine Clock on facade
    const drawStationSignAndClock = (title, signBg, signTextCol, clockAlt, badgeAlt) => {
      const sPt = projectIso(doorX, doorZ + 3, badgeAlt, camX, camZ);
      const bw = Math.max(132, title.length * 8.4 + 28);
      if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        window.ZCR.drawRoundedBox(ctx, sPt.sx - bw * 0.5, sPt.sy - 13, bw, 25, 5, signBg, "#ffffff", 2.0);
        window.ZCR.drawCrispText(ctx, title, sPt.sx, sPt.sy + 4, {
          size: 12.2,
          align: "center",
          family: window.ZCR.FONT_MONO,
          color: signTextCol,
          outline: null
        });
      }
      const cPt = projectIso(doorX, doorZ + 4, clockAlt, camX, camZ);
      drawSbbMondaineClock(ctx, cPt.sx, cPt.sy, 14, time);
    };

    if (stationStyle === "airport_sfo" || stationStyle === "airport_sjc") {
      // === REAL 3D SAN FRANCISCO INT'L AIRPORT (SFO — ICONIC CANTILEVERED WINGED INT'L TERMINAL, TORCH ATC TOWER, AIRTRAIN & UNITED 787!) & MINETA SJC! ===
      const isSfo = stationStyle === "airport_sfo";
      const signTitle = isSfo ? "✈ SAN FRANCISCO INT'L (SFO)" : "✈ SAN JOSE DIRIDON & SJC";
      const signBg = isSfo ? "#1e3a8a" : "#0369a1";

      // Parked United Airlines Boeing 787 Tailfin peeking behind the glass Concourse!
      const tailBase = projectIso(x + 86, z + 18, 126, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#1d4ed8";
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(tailBase.sx - 22, tailBase.sy + 6);
      ctx.lineTo(tailBase.sx - 4, tailBase.sy - 52);
      ctx.lineTo(tailBase.sx + 22, tailBase.sy - 50);
      ctx.lineTo(tailBase.sx + 16, tailBase.sy + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(tailBase.sx + 6, tailBase.sy - 24, 9, 0, Math.PI * 2);
      ctx.moveTo(tailBase.sx - 3, tailBase.sy - 24); ctx.lineTo(tailBase.sx + 15, tailBase.sy - 24);
      ctx.moveTo(tailBase.sx + 6, tailBase.sy - 33); ctx.lineTo(tailBase.sx + 6, tailBase.sy - 15);
      ctx.stroke();
      ctx.restore();

      // Main Panoramic Glass Terminal Concourse
      drawIsoTexturedBox(ctx, x + 4, z + 22, 0, w - 8, d - 28, 128, {
        topMat: "#f1f5f9",
        wallMat: isSfo ? "modern_glass" : "red_brick",
        windows: !isSfo,
        isNight,
        shadow: true
      }, camX, camZ);

      // Iconic SFO Soaring White Gull-Wing Double-Cantilever International Terminal Steel Truss Roof!
      const wFL = projectIso(x - 18, doorZ + 14, 108, camX, camZ);
      const wFC = projectIso(x + w * 0.5, doorZ + 18, 152, camX, camZ);
      const wFR = projectIso(x + w + 18, doorZ + 14, 108, camX, camZ);
      const wBL = projectIso(x - 10, z + 18, 138, camX, camZ);
      const wBR = projectIso(x + w + 10, z + 18, 138, camX, camZ);
      ctx.save();
      ctx.fillStyle = "rgba(248, 250, 252, 0.96)";
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(wFL.sx, wFL.sy);
      ctx.quadraticCurveTo(wFC.sx, wFC.sy - 26, wFR.sx, wFR.sy);
      ctx.lineTo(wBR.sx, wBR.sy);
      ctx.lineTo(wBL.sx, wBL.sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.4;
      for (let k = 1; k <= 5; k++) {
        const f = k / 6;
        const rA = projectIso(x + w * f, doorZ + 12, 118 + Math.sin(f * Math.PI) * 26, camX, camZ);
        const rB = projectIso(x + w * f, z + 20, 136, camX, camZ);
        ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy); ctx.lineTo(rB.sx, rB.sy); ctx.stroke();
      }
      ctx.restore();

      // Iconic SFO Curved Torch-Shaped Air Traffic Control Tower (221 ft!) on the East Side!
      const atcX = x + w - 82;
      const atcZ = z + 26;
      drawIsoTexturedBox(ctx, atcX, atcZ, 126, 30, 30, 82, {
        topMat: "#e2e8f0", wallUMat: "#f8fafc", wallVMat: "#cbd5e1", shadow: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, atcX - 12, atcZ - 12, 208, 54, 54, 30, {
        topMat: "#f8fafc", wallUMat: "#0284c7", wallVMat: "#0369a1", strokeU: "#0f172a", strokeV: "#0f172a", shadow: false
      }, camX, camZ);
      const atcTop = projectIso(atcX + 15, atcZ + 15, 246, camX, camZ);
      const blinkOn = Math.floor((time || 0) / 340) % 2 === 0;
      ctx.save();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(atcTop.sx, atcTop.sy + 8); ctx.lineTo(atcTop.sx, atcTop.sy - 18); ctx.stroke();
      ctx.fillStyle = blinkOn ? "#22c55e" : "#15803d";
      ctx.beginPath(); ctx.arc(atcTop.sx, atcTop.sy - 20, blinkOn ? 5.0 : 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      drawIsoArchedEntrance(ctx, doorX, doorZ + 4, 114, 92, {
        label: "",
        doorColor: "rgba(30, 58, 138, 0.80)",
        isNear,
        prompt: loc({
          en: isSfo ? "✈ SFO TERMINAL • BART / CALTRAIN / FLIGHTS [E]" : "✈ SAN JOSE DIRIDON • CALTRAIN / BART / SJC [E]",
          de: isSfo ? "✈ SFO TERMINAL • BART / CALTRAIN / FLÜGE [E]" : "✈ SAN JOSE DIRIDON • CALTRAIN / BART / SJC [E]",
          zh: isSfo ? "✈ 旧金山国际机场 SFO • 捷运/火车/航班 [E]" : "✈ 圣何塞枢纽与 SJC 机场 • 火车/航班 [E]"
        }),
        time
      }, camX, camZ);
      if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        const sPt = projectIso(doorX, doorZ + 4, 160, camX, camZ);
        const bw = Math.max(185, signTitle.length * 7.6 + 26);
        window.ZCR.drawRoundedBox(ctx, sPt.sx - bw * 0.5, sPt.sy - 14, bw, 26, 6, signBg, "#38bdf8", 2.0);
        window.ZCR.drawCrispText(ctx, signTitle, sPt.sx, sPt.sy + 3, {
          size: 11.4, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null
        });
      }
      return;
    }

    if (stationStyle === "sf_ferry_bart" || stationStyle === "bart_station" || stationStyle === "caltrain_station") {
      // === AUTHENTIC SF BAY AREA TRANSIT STATIONS (SF FERRY BUILDING CLOCK TOWER / BART PLAZA / CALTRAIN DEPOT!) ===
      const isFerry = stationStyle === "sf_ferry_bart";
      const isBart = stationStyle === "bart_station";
      const wallM = isFerry ? "bern_sandstone" : isBart ? "modern_glass" : "zurich_limestone";
      const roofM = isFerry ? "slate_roof" : isBart ? "#0284c7" : "terracotta_roof";
      drawIsoTexturedBox(ctx, x + 6, z + 20, 0, w - 12, d - 24, isFerry ? 116 : 96, {
        topMat: roofM,
        wallMat: wallM,
        roofStyle: isFerry || !isBart ? "gable" : null,
        roofMat: roofM,
        roofH: isBart ? 0 : 32,
        groundArcade: isFerry,
        windows: true,
        isNight,
        shadow: true
      }, camX, camZ);

      if (isFerry) {
        drawIsoTexturedBox(ctx, doorX - 24, z + 36, 116, 48, 44, 118, {
          topMat: "#cbd5e1", wallMat: "bern_sandstone", windows: true, shadow: false
        }, camX, camZ);
        const fcPt = projectIso(doorX, z + 82, 194, camX, camZ);
        drawSbbMondaineClock(ctx, fcPt.sx, fcPt.sy, 14, time);
      } else if (isBart && window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        const bp = projectIso(x + 42, doorZ + 6, 118, camX, camZ);
        window.ZCR.drawRoundedBox(ctx, bp.sx - 24, bp.sy - 14, 48, 28, 5, "#0284c7", "#ffffff", 2.0);
        window.ZCR.drawCrispText(ctx, "BART", bp.sx, bp.sy + 4, { size: 11.5, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null });
      } else if (!isBart) {
        drawIsoTexturedBox(ctx, x + 2, doorZ - 14, 92, w - 4, 24, 10, {
          topMat: "#dc2626", wallUMat: "#dc2626", wallVMat: "#991b1b", shadow: false
        }, camX, camZ);
      }

      const bayTitle = o.stationLabel
        ? String(o.stationLabel).slice(0, 28)
        : isFerry
        ? "EMBARCADERO BART & FERRY"
        : isBart
        ? "BART RAPID TRANSIT"
        : "CALTRAIN & VTA STATION";
      drawIsoArchedEntrance(ctx, doorX, doorZ + 4, 102, 88, {
        label: "",
        doorColor: isBart ? "rgba(2, 132, 199, 0.78)" : "rgba(185, 28, 28, 0.78)",
        isNear,
        prompt: loc({
          en: isFerry ? "⛴️ BART / FERRY / CABLE CAR [E]" : isBart ? "🚇 BART / WAYMO TRANSIT [E]" : "🚆 CALTRAIN / VTA / WAYMO [E]",
          de: isFerry ? "⛴️ BART / FÄHRE / CABLE CAR [E]" : isBart ? "🚇 BART / WAYMO TRANSIT [E]" : "🚆 CALTRAIN / VTA / WAYMO [E]",
          zh: isFerry ? "⛴️ 湾区捷运 / 渡轮 / 叮当车 [E]" : isBart ? "🚇 湾区捷运 BART / Waymo [E]" : "🚆 加州火车 Caltrain / 轻轨 [E]"
        }),
        time
      }, camX, camZ);
      if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        const sPt = projectIso(doorX, doorZ + 4, isFerry ? 132 : 124, camX, camZ);
        const bw = Math.max(168, bayTitle.length * 7.2 + 24);
        window.ZCR.drawRoundedBox(ctx, sPt.sx - bw * 0.5, sPt.sy - 13, bw, 24, 6, isBart ? "#0284c7" : "#b91c1c", "#ffffff", 1.8);
        window.ZCR.drawCrispText(ctx, bayTitle, sPt.sx, sPt.sy + 3, {
          size: 10.6, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null
        });
      }
      return;
    }

    if (stationStyle === "airport_zrh" || stationStyle === "airport_bsl" || stationStyle === "airport_gva") {
      // === 0. REAL 3D SWISS INTERNATIONAL AIRPORT TERMINAL (FLUGHAFEN ZÜRICH ZRH / EUROAIRPORT BASEL BSL / AÉROPORT GENÈVE GVA!) ===
      const isZrh = stationStyle === "airport_zrh";
      const isBsl = stationStyle === "airport_bsl";
      const signTitle = isZrh
        ? "✈ FLUGHAFEN ZÜRICH • KLOTEN (ZRH)"
        : isBsl
        ? "✈ EUROAIRPORT BASEL (BSL)"
        : "✈ AÉROPORT GENÈVE (GVA)";
      const signBg = isZrh ? "#0369a1" : isBsl ? "#14532d" : "#c2410c";
      const doorTint = isZrh ? "rgba(3, 105, 161, 0.78)" : isBsl ? "rgba(21, 128, 61, 0.78)" : "rgba(194, 65, 12, 0.78)";

      // Parked SWISS International Airliner Tailfin peeking behind the glass Dock Pier!
      const tailBase = projectIso(x + 92, z + 18, 122, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#dc2626";
      ctx.strokeStyle = "#7f1d1d";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(tailBase.sx - 22, tailBase.sy + 6);
      ctx.lineTo(tailBase.sx - 4, tailBase.sy - 48);
      ctx.lineTo(tailBase.sx + 20, tailBase.sy - 46);
      ctx.lineTo(tailBase.sx + 16, tailBase.sy + 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Crisp White Swiss Cross on the Tailfin!
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(tailBase.sx - 2, tailBase.sy - 32, 12, 4.5);
      ctx.fillRect(tailBase.sx + 1.8, tailBase.sy - 36, 4.5, 12.5);
      ctx.restore();

      // Main Modern Curved Glass-and-Steel Swiss Airport Terminal Concourse
      drawIsoTexturedBox(ctx, x + 4, z + 22, 0, w - 8, d - 28, 126, {
        topMat: "#e2e8f0",
        wallMat: "modern_glass",
        windows: false,
        isNight,
        shadow: true
      }, camX, camZ);

      // Sweeping Aerodynamic Silver-White Terminal Roof Wing Canopy over Check-in & Bus/SBB Plaza!
      const wFL = projectIso(x - 10, doorZ + 12, 108, camX, camZ);
      const wFC = projectIso(x + w * 0.5, doorZ + 16, 134, camX, camZ);
      const wFR = projectIso(x + w + 10, doorZ + 12, 108, camX, camZ);
      const wBL = projectIso(x - 4, z + 20, 132, camX, camZ);
      const wBR = projectIso(x + w + 4, z + 20, 132, camX, camZ);
      ctx.save();
      ctx.fillStyle = "rgba(241, 245, 249, 0.92)";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(wFL.sx, wFL.sy);
      ctx.quadraticCurveTo(wFC.sx, wFC.sy - 18, wFR.sx, wFR.sy);
      ctx.lineTo(wBR.sx, wBR.sy);
      ctx.lineTo(wBL.sx, wBL.sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Iconic Tall Swiss Air Traffic Control (ATC) Tower on the East Side of the Terminal!
      const atcX = x + w - 78;
      const atcZ = z + 28;
      drawIsoTexturedBox(ctx, atcX, atcZ, 124, 34, 34, 72, {
        topMat: "#cbd5e1", wallUMat: "#e2e8f0", wallVMat: "#94a3b8", shadow: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, atcX - 10, atcZ - 10, 196, 54, 54, 28, {
        topMat: "#f8fafc", wallUMat: "#38bdf8", wallVMat: "#0284c7", strokeU: "#0f172a", strokeV: "#0f172a", shadow: false
      }, camX, camZ);
      // Blinking Aviation Beacon + Radar Dish atop ATC Cab!
      const atcTop = projectIso(atcX + 17, atcZ + 17, 232, camX, camZ);
      const blinkOn = Math.floor((time || 0) / 360) % 2 === 0;
      ctx.save();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(atcTop.sx, atcTop.sy + 8);
      ctx.lineTo(atcTop.sx, atcTop.sy - 16);
      ctx.stroke();
      ctx.fillStyle = blinkOn ? "#ef4444" : "#7f1d1d";
      ctx.beginPath();
      ctx.arc(atcTop.sx, atcTop.sy - 18, blinkOn ? 4.8 : 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Main Terminal Glass Sliding Entrance (Connects Directly to Airport Bus Plaza & Underground SBB Airport Station!)
      drawIsoArchedEntrance(ctx, doorX, doorZ + 4, 114, 92, {
        label: "",
        doorColor: doorTint,
        isNear,
        prompt: loc({
          en: "✈ AIRPORT TERMINAL • SBB / BUS / FLIGHTS [E]",
          de: "✈ FLUGHAFEN TERMINAL • SBB / BUS / FLÜGE [E]",
          zh: "✈ 瑞士国际机场航站楼 • 火车/巴士/航班 [E]"
        }),
        time
      }, camX, camZ);
      drawStationSignAndClock(signTitle, signBg, "#ffffff", 154, 122);
    } else if (stationStyle === "zurich_hb") {
      // === 1. REAL ZÜRICH HAUPTBAHNHOF (1871 JAKOB FRIEDRICH WANNER NEO-RENAISSANCE TRIUMPHAL ARCH FACADE!) ===
      // 1a. Iconic Vaulted Iron-and-Glass Gleishalle Barrel Roof arching high behind the stone headhouse over SBB tracks!
      drawVaultedGlassTrainShed(x + 28, z - 28, w - 56, d * 0.72, 118, 66, "rgba(186, 230, 253, 0.62)");

      // 1b. Symmetrical Two-Story Rusticated Sandstone Side Wings with FLAT Classical Stone Balustrade Roofline (NO fake gable!)
      drawIsoTexturedBox(ctx, x, z + 38, 0, w, d - 38, 130, {
        topMat: "slate_roof",
        wallMat: "zurich_limestone",
        windows: false,
        groundArcade: true,
        doorCenterX: doorX,
        isNight,
        shadow: true
      }, camX, camZ);
      // Raised West & East Corner Neo-Renaissance End-Pavilions (Eckpavillons) with Stone Parapet Balustrades!
      // Draw East (+wx) corner pavilion FIRST, West (-wx) corner pavilion SECOND for exact Iso depth!
      for (const px of [x + w - 74, x]) {
        drawIsoTexturedBox(ctx, px, z + 34, 0, 74, d - 32, 146, {
          topMat: "slate_roof",
          wallMat: "zurich_limestone",
          windows: false,
          groundArcade: true,
          isNight,
          shadow: true
        }, camX, camZ);
        // Upper-Floor Arched Renaissance Windows with Classical Triangular Stone Pediments on Corner Pavilions
        for (const wOff of [12, 42]) {
          const w0 = projectIso(px + wOff, doorZ + 2.6, 112, camX, camZ);
          const w1 = projectIso(px + wOff + 20, doorZ + 2.6, 112, camX, camZ);
          const w2 = projectIso(px + wOff + 20, doorZ + 2.6, 72, camX, camZ);
          const w3 = projectIso(px + wOff, doorZ + 2.6, 72, camX, camZ);
          const ped = projectIso(px + wOff + 10, doorZ + 2.6, 124, camX, camZ);
          ctx.save();
          ctx.fillStyle = isNight ? "rgba(253, 224, 71, 0.85)" : "#1e3a5f";
          ctx.strokeStyle = "#f8fafc";
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(w0.sx, w0.sy); ctx.lineTo(w1.sx, w1.sy); ctx.lineTo(w2.sx, w2.sy); ctx.lineTo(w3.sx, w3.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
          // Classical triangular sandstone pediment cap above each window
          ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(w0.sx - 2, w0.sy - 2); ctx.lineTo(ped.sx, ped.sy); ctx.lineTo(w1.sx + 2, w1.sy - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      }
      // Classical Limestone Roofline Balustrade Railing spanning the entire HB Wings!
      const blL = projectIso(x, doorZ + 1, 136, camX, camZ);
      const blR = projectIso(x + w, doorZ + 1, 136, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#e7e5e4"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(blL.sx, blL.sy); ctx.lineTo(blR.sx, blR.sy); ctx.stroke();
      ctx.restore();

      // 1c. MONUMENTAL CENTRAL ROMAN TRIUMPHAL ARCH (TRIUMPHBOGEN) — FLAT ATTIC BALUSTRADE + PAIRED CORINTHIAN COLUMNS + GIANT RADIAL GLASS FANLIGHT!
      const archW = 186;
      const archX = doorX - archW * 0.5;
      drawIsoTexturedBox(ctx, archX, z + 22, 0, archW, d - 12, 168, {
        topMat: "slate_roof",
        wallMat: "zurich_limestone",
        windows: false,
        isNight,
        shadow: true
      }, camX, camZ);
      // Horizontal Monumental Stone Attic Crest (Attika) + Sculpted Swiss Coat-of-Arms Crown (ZERO fake pitched gable!)
      drawIsoTexturedBox(ctx, archX + 18, z + 26, 168, archW - 36, d - 20, 26, {
        topMat: "zurich_limestone",
        wallMat: "#e7e5e4",
        windows: false,
        shadow: false,
        relief: false
      }, camX, camZ);
      // Flanking Classical Stone Acroteria / Balustrade Urns atop the Triumphal Arch Attic!
      ctx.save();
      for (const uOff of [14, 54, archW - 54, archW - 14]) {
        const up = projectIso(archX + uOff, doorZ + 10, 174, camX, camZ);
        ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.2;
        ctx.fillRect(up.sx - 4, up.sy - 14, 8, 14); ctx.strokeRect(up.sx - 4, up.sy - 14, 8, 14);
        ctx.beginPath(); ctx.arc(up.sx, up.sy - 17, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      // Sculpted Limestone Arch Pediment Crest centered atop the Attic!
      const crL = projectIso(doorX - 42, doorZ + 10, 194, camX, camZ);
      const crC = projectIso(doorX, doorZ + 10, 214, camX, camZ);
      const crR = projectIso(doorX + 42, doorZ + 10, 194, camX, camZ);
      ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(crL.sx, crL.sy); ctx.quadraticCurveTo(crC.sx, crC.sy - 8, crR.sx, crR.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();

      // PAIRED MONUMENTAL FLUTED CORINTHIAN COLUMNS flanking BOTH sides of the Giant Triumphal Arch!
      ctx.save();
      for (const colOff of [-76, -56, 56, 76]) {
        const cBot = projectIso(doorX + colOff, doorZ + 11, 20, camX, camZ);
        const cTop = projectIso(doorX + colOff, doorZ + 11, 142, camX, camZ);
        // Rusticated Stone Column Pedestal
        const pBot = projectIso(doorX + colOff, doorZ + 11, 0, camX, camZ);
        ctx.strokeStyle = "#a8a29e"; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(pBot.sx, pBot.sy); ctx.lineTo(cBot.sx, cBot.sy); ctx.stroke();
        // Fluted Limestone Column Shaft
        ctx.strokeStyle = "#f5f5f4"; ctx.lineWidth = 7.5;
        ctx.beginPath(); ctx.moveTo(cBot.sx, cBot.sy); ctx.lineTo(cTop.sx, cTop.sy); ctx.stroke();
        ctx.strokeStyle = "#78716c"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(cBot.sx - 2, cBot.sy); ctx.lineTo(cTop.sx - 2, cTop.sy); ctx.stroke();
        // Corinthian Capital Bracket
        ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.2;
        ctx.fillRect(cTop.sx - 6, cTop.sy - 6, 12, 7); ctx.strokeRect(cTop.sx - 6, cTop.sy - 6, 12, 7);
      }
      ctx.restore();

      // GIANT SEMICIRCULAR TRIUMPHAL ARCH WITH ICONIC RADIAL IRON-AND-GLASS FANLIGHT ROSETTE (BOGENFENSTER)!
      drawIsoArchedEntrance(ctx, doorX, doorZ + 10, 96, 126, {
        label: "",
        doorColor: isNight ? "rgba(253, 224, 71, 0.56)" : "rgba(30, 58, 138, 0.78)",
        isNear,
        prompt: loc({ en: "🚆 ZÜRICH HB • BOARD TRAIN / TRAM [E]", de: "🚆 ZÜRICH HB • ZUG / TRAM [E]", zh: "🚆 苏黎世主火车站 HB • 乘车 [E]" }),
        time
      }, camX, camZ);
      // Radial Wrought-Iron Fanlight Spokes + Transverse Stone Impost Beam inside the Grand HB Arch!
      const fanC = projectIso(doorX, doorZ + 11, 78, camX, camZ);
      const fanL = projectIso(doorX - 46, doorZ + 11, 78, camX, camZ);
      const fanR = projectIso(doorX + 46, doorZ + 11, 78, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#e7e5e4"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(fanL.sx, fanL.sy); ctx.lineTo(fanR.sx, fanR.sy); ctx.stroke();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.5;
      for (let k = 1; k <= 7; k++) {
        const a = Math.PI + (k * Math.PI) / 8;
        const rimPt = projectIso(doorX + Math.cos(a) * 44, doorZ + 11, 78 - Math.sin(a) * 46, camX, camZ);
        ctx.beginPath(); ctx.moveTo(fanC.sx, fanC.sy); ctx.lineTo(rimPt.sx, rimPt.sy); ctx.stroke();
      }
      // Colorful Hanging Niki de Saint Phalle Guardian Angel ("Nana") floating inside the Grand Hall Arch!
      const nana = projectIso(doorX, doorZ + 12, 62 + Math.sin((time || 0) * 0.004) * 3, camX, camZ);
      ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.ellipse(nana.sx, nana.sy, 7.5, 10.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.ellipse(nana.sx - 11, nana.sy - 3, 8.5, 4.2, -0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.ellipse(nana.sx + 11, nana.sy - 3, 8.5, 4.2, 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(nana.sx, nana.sy - 11, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // 1d. ICONIC ALFRED ESCHER BRONZE FOUNTAIN MONUMENT ON BAHNHOFPLATZ IN FRONT OF ZÜRICH HB!
      const esX = doorX - 122;
      const esZ = doorZ + 22;
      // Stepped Granite Fountain Basin with Shimmering Turquoise Water + Central Obelisk Pedestal + Bronze Alfred Escher Statue!
      drawIsoTexturedBox(ctx, esX - 24, esZ - 20, 0, 48, 40, 10, { topMat: "#38bdf8", wallUMat: "#cbd5e1", wallVMat: "#94a3b8", shadow: true, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, esX - 11, esZ - 11, 10, 22, 22, 34, { topMat: "zurich_limestone", wallUMat: "#e7e5e4", wallVMat: "#a8a29e", shadow: false, relief: false }, camX, camZ);
      const esTop = projectIso(esX, esZ, 52, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#1f2937";
      ctx.fillRect(esTop.sx - 4, esTop.sy - 16, 8, 20);
      ctx.beginPath(); ctx.arc(esTop.sx, esTop.sy - 20, 4.5, 0, Math.PI * 2); ctx.fill();
      // Fountain spray glints
      ctx.strokeStyle = "rgba(224, 242, 254, 0.85)"; ctx.lineWidth = 1.6;
      const fBase = projectIso(esX, esZ, 12, camX, camZ);
      ctx.beginPath();
      ctx.moveTo(fBase.sx - 12, fBase.sy); ctx.quadraticCurveTo(fBase.sx - 18, fBase.sy - 12, fBase.sx - 22, fBase.sy + 2);
      ctx.moveTo(fBase.sx + 12, fBase.sy); ctx.quadraticCurveTo(fBase.sx + 18, fBase.sy - 12, fBase.sx + 22, fBase.sy + 2);
      ctx.stroke();
      ctx.restore();

      // Crisp SBB CFF FFS ZÜRICH HB Frieze & Giant White SBB Mondaine Clock set right into the Attic Keystone!
      drawStationSignAndClock("SBB CFF FFS  ZÜRICH HB", "#1e3a8a", "#ffffff", 180, 148);
    } else if (stationStyle === "luzern") {
      // === 2. REAL BAHNHOF LUZERN (SANTIAGO CALATRAVA CURVED WINGED WHITE GLASS PORTICO + FREESTANDING 1896 TORBOGEN WITH ZEITGEIST STATUE!) ===
      drawIsoTexturedBox(ctx, x + 8, z + 10, 0, w - 16, d - 58, 122, {
        topMat: "modern_glass",
        wallMat: "modern_glass",
        windows: false,
        isNight,
        shadow: true
      }, camX, camZ);
      // Iconic Soaring White Santiago Calatrava Ribbed Winged Canopy Sweeping Forward over Bahnhofplatz!
      const cFL = projectIso(x + 2, doorZ - 8, 92, camX, camZ);
      const cFR = projectIso(x + w - 2, doorZ - 8, 92, camX, camZ);
      const cFC = projectIso(x + w * 0.5, doorZ + 12, 138, camX, camZ);
      const cBL = projectIso(x + 8, z + 26, 134, camX, camZ);
      const cBR = projectIso(x + w - 8, z + 26, 134, camX, camZ);
      ctx.save();
      ctx.fillStyle = "rgba(224, 242, 254, 0.80)";
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(cFL.sx, cFL.sy);
      ctx.quadraticCurveTo(cFC.sx, cFC.sy - 28, cFR.sx, cFR.sy);
      ctx.lineTo(cBR.sx, cBR.sy);
      ctx.lineTo(cBL.sx, cBL.sy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3.6;
      for (let ri = 0; ri <= 6; ri++) {
        const t = ri / 6;
        const rx = x + 18 + t * (w - 36);
        const pTop = projectIso(rx, doorZ - 4, 98 + Math.sin(t * Math.PI) * 34, camX, camZ);
        const pBack = projectIso(rx, z + 30, 132, camX, camZ);
        const pFoot = projectIso(rx, doorZ - 14, 0, camX, camZ);
        ctx.beginPath(); ctx.moveTo(pBack.sx, pBack.sy); ctx.lineTo(pTop.sx, pTop.sy); ctx.stroke();
        if (ri % 2 === 0) {
          ctx.beginPath(); ctx.moveTo(pFoot.sx, pFoot.sy); ctx.lineTo(pTop.sx, pTop.sy); ctx.stroke();
        }
      }
      ctx.restore();
      // FAMOUS FREESTANDING 1896 SANDSTONE ENTRANCE PORTAL ARCH (TORBOGEN LUZERN) WITH KISSLING BRONZE "ZEITGEIST" STATUE ON TOP!
      const tbX = doorX - 110;
      const tbZ = doorZ + 12;
      drawIsoTexturedBox(ctx, tbX - 48, tbZ - 16, 0, 26, 26, 102, { topMat: "zurich_limestone", wallMat: "zurich_limestone", shadow: true, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, tbX + 22, tbZ - 16, 0, 26, 26, 102, { topMat: "zurich_limestone", wallMat: "zurich_limestone", shadow: true, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, tbX - 52, tbZ - 18, 96, 104, 30, 28, { topMat: "zurich_limestone", wallMat: "zurich_limestone", shadow: true, relief: false }, camX, camZ);
      // Curved Sandstone Archway Crown + Iconic Bronze "Zeitgeist" Sculpture Group atop the 1896 Torbogen!
      const ztP = projectIso(tbX, tbZ, 134, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#e7e5e4"; ctx.strokeStyle = "#44403c"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(ztP.sx - 28, ztP.sy + 10); ctx.quadraticCurveTo(ztP.sx, ztP.sy - 14, ztP.sx + 28, ztP.sy + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Bronze Kissling Zeitgeist winged figure
      ctx.fillStyle = "#292524";
      ctx.fillRect(ztP.sx - 5, ztP.sy - 26, 10, 20);
      ctx.beginPath(); ctx.arc(ztP.sx, ztP.sy - 30, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#292524"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ztP.sx - 16, ztP.sy - 26); ctx.lineTo(ztP.sx, ztP.sy - 18); ctx.lineTo(ztP.sx + 16, ztP.sy - 26); ctx.stroke();
      ctx.restore();
      drawIsoArchedEntrance(ctx, doorX, doorZ - 4, 96, 86, {
        label: "",
        doorColor: "rgba(14, 116, 144, 0.72)",
        isNear,
        prompt: loc({ en: "🚆 BAHNHOF LUZERN • BOARD TRAIN / VBL [E]", de: "🚆 BAHNHOF LUZERN • ZUG / VBL [E]", zh: "🚆 卢塞恩火车站 • 乘车 [E]" }),
        time
      }, camX, camZ);
      drawStationSignAndClock("BAHNHOF LUZERN  SBB", "#0369a1", "#ffffff", 136, 108);
    } else if (stationStyle === "basel_sbb") {
      // === 3. REAL BASEL SBB (1907 CREAM-OCHRE NEO-BAROQUE LIMESTONE PALACE + GIANT ARCHED HALL WINDOW + TWIN SLENDER GREEN-COPPER LANTERN DOMES + ART-NOUVEAU GLASS CANOPY!) ===
      drawVaultedGlassTrainShed(x + 28, z - 22, w - 56, d * 0.62, 96, 58, "rgba(186, 230, 253, 0.56)");
      // Main Warm Cream-Ochre Limestone Neo-Baroque Palace (Real Basel SBB is warm Jura limestone, NOT red!)
      drawIsoTexturedBox(ctx, x, z + 34, 0, w, d - 34, 130, {
        topMat: "slate_roof",
        wallMat: "zurich_limestone",
        roofStyle: "mansard",
        roofMat: "slate_roof",
        roofH: 36,
        windows: true,
        groundArcade: true,
        doorCenterX: doorX,
        isNight,
        shadow: true
      }, camX, camZ);
      // Iconic Symmetrical Twin Flanking Corner Clock Pavilions with Slender Green-Copper Baroque Cupolas & Gilded Spires!
      for (const tx of [x + w - 64, x + 8]) {
        drawIsoTexturedBox(ctx, tx, z + 30, 128, 56, 54, 48, {
          topMat: "copper_roof", wallMat: "zurich_limestone", windows: true, shadow: false, relief: false
        }, camX, camZ);
        const db = projectIso(tx + 28, z + 57, 176, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#2d8a72"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(db.sx - 24, db.sy + 4);
        ctx.bezierCurveTo(db.sx - 28, db.sy - 16, db.sx - 12, db.sy - 32, db.sx, db.sy - 52);
        ctx.bezierCurveTo(db.sx + 12, db.sy - 32, db.sx + 28, db.sy - 16, db.sx + 24, db.sy + 4);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(db.sx, db.sy - 52); ctx.lineTo(db.sx, db.sy - 66); ctx.stroke();
        ctx.restore();
      }
      // Grand Central Neo-Baroque Arched Hall Pavilion with Giant Semicircular Window & Sculpted Pediment!
      drawIsoTexturedBox(ctx, doorX - 82, z + 24, 0, 164, d - 18, 166, {
        topMat: "slate_roof", wallMat: "#ece5d5", roofStyle: "mansard", roofMat: "slate_roof", roofH: 38, windows: false, doorCenterX: doorX, isNight, shadow: true
      }, camX, camZ);
      // Wide Projecting Wrought-Iron & Glass Art-Nouveau Entrance Canopy stretching across Basel SBB!
      const cvL = projectIso(doorX - 118, doorZ + 22, 54, camX, camZ);
      const cvR = projectIso(doorX + 118, doorZ + 22, 54, camX, camZ);
      const cvBL = projectIso(doorX - 118, doorZ + 4, 64, camX, camZ);
      const cvBR = projectIso(doorX + 118, doorZ + 4, 64, camX, camZ);
      ctx.save();
      ctx.fillStyle = "rgba(186, 230, 253, 0.72)"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(cvL.sx, cvL.sy); ctx.lineTo(cvR.sx, cvR.sy); ctx.lineTo(cvBR.sx, cvBR.sy); ctx.lineTo(cvBL.sx, cvBL.sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawIsoArchedEntrance(ctx, doorX, doorZ + 6, 108, 118, {
        label: "",
        doorColor: "rgba(21, 128, 61, 0.74)",
        isNear,
        prompt: loc({ en: "🚆 BASEL SBB • BOARD TRAIN / BVB [E]", de: "🚆 BASEL SBB • ZUG / BVB [E]", zh: "🚆 巴塞尔火车站 SBB • 乘车 [E]" }),
        time
      }, camX, camZ);
      drawStationSignAndClock("BASEL SBB  CFF  FFS", "#14532d", "#fef08a", 158, 126);
    } else if (stationStyle === "zug") {
      // === 4. REAL BAHNHOF ZUG (CONTEMPORARY GLASS PAVILION WITH FULL LUMINOUS ROYAL-BLUE/CYAN/MAGENTA LED LIGHT-ART CUBE!) ===
      const hue = ((time || 0) * 0.024) % 360;
      const artCol = `hsl(${Math.round(205 + Math.sin(hue * 0.05) * 48)}, 88%, 58%)`;
      drawIsoTexturedBox(ctx, x + 6, z + 24, 0, w - 12, d - 24, 72, {
        topMat: "slate_roof", wallMat: "modern_glass", windows: false, isNight, shadow: true
      }, camX, camZ);
      // Iconic Full Upper Luminous Frosted-Glass Light-Art Cube of Bahnhof Zug!
      drawIsoTexturedBox(ctx, x - 4, z + 18, 72, w + 8, d - 12, 58, {
        topMat: "#e2e8f0",
        wallUMat: artCol,
        wallVMat: "#0369a1",
        strokeU: "#ffffff",
        strokeV: "#0f172a",
        shadow: false,
        relief: false
      }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ + 6, 106, 86, {
        label: "",
        doorColor: "rgba(2, 132, 199, 0.74)",
        isNear,
        prompt: loc({ en: "🚆 BAHNHOF ZUG • BOARD SBB / ZVB [E]", de: "🚆 BAHNHOF ZUG • SBB / ZVB [E]", zh: "🚆 楚格火车站 ZUG • 乘车 [E]" }),
        time
      }, camX, camZ);
      drawStationSignAndClock("BAHNHOF ZUG  SBB", "#0284c7", "#ffffff", 148, 114);
    } else if (stationStyle === "bern") {
      // === 5. REAL BERN BAHNHOF (FAMOUS SWEEPING TURQUOISE GLASS WAVE "BALDACHIN" ON WHITE STEEL Y-COLUMNS OVER BERNER SANDSTEIN!) ===
      drawIsoTexturedBox(ctx, x, z + 28, 0, w, d - 34, 134, {
        topMat: "terracotta_roof",
        wallMat: "bern_sandstone",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        roofH: 30,
        windows: true,
        groundArcade: true,
        doorCenterX: doorX,
        isNight,
        shadow: true
      }, camX, camZ);
      // Iconic Undulating Glass-and-White-Steel "Baldachin" Wave Roof supported on Sleek Y-Columns over Bern Bahnhofplatz!
      const bFL = projectIso(x - 14, doorZ + 26, 86, camX, camZ);
      const bFM = projectIso(x + w * 0.5, doorZ + 30, 110, camX, camZ);
      const bFR = projectIso(x + w + 14, doorZ + 26, 86, camX, camZ);
      const bBL = projectIso(x - 8, doorZ - 44, 96, camX, camZ);
      const bBR = projectIso(x + w + 8, doorZ - 44, 96, camX, camZ);
      ctx.save();
      // White Steel Y-Columns supporting the Baldachin
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3.4;
      for (const frac of [0.16, 0.5, 0.84]) {
        const cx = x + w * frac;
        const fBot = projectIso(cx, doorZ + 18, 0, camX, camZ);
        const fMid = projectIso(cx, doorZ + 18, 66, camX, camZ);
        const fL = projectIso(cx - 18, doorZ + 18, 92, camX, camZ);
        const fR = projectIso(cx + 18, doorZ + 18, 92, camX, camZ);
        ctx.beginPath(); ctx.moveTo(fBot.sx, fBot.sy); ctx.lineTo(fMid.sx, fMid.sy); ctx.lineTo(fL.sx, fL.sy); ctx.moveTo(fMid.sx, fMid.sy); ctx.lineTo(fR.sx, fR.sy); ctx.stroke();
      }
      ctx.fillStyle = "rgba(153, 246, 228, 0.68)";
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(bFL.sx, bFL.sy);
      ctx.quadraticCurveTo(bFM.sx, bFM.sy - 22, bFR.sx, bFR.sy);
      ctx.lineTo(bBR.sx, bBR.sy);
      ctx.lineTo(bBL.sx, bBL.sy);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawIsoArchedEntrance(ctx, doorX, doorZ - 4, 98, 86, {
        label: "",
        doorColor: "rgba(153, 27, 27, 0.78)",
        isNear,
        prompt: loc({ en: "🚆 BERN BAHNHOF • SBB / BERNMOBIL [E]", de: "🚆 BERN BAHNHOF • SBB / BERNMOBIL [E]", zh: "🚆 伯尔尼火车站 • 乘车 [E]" }),
        time
      }, camX, camZ);
      drawStationSignAndClock("BERN BAHNHOF  SBB", "#991b1b", "#fef08a", 142, 112);
    } else if (stationStyle === "geneva" || stationStyle === "lausanne") {
      // === 6. REAL GENÈVE-CORNAVIN (1931 FLUTED LIMESTONE ART-DECO PILASTERS) / GARE DE LAUSANNE (MONUMENTAL CFF MANSARD!) ===
      const isGva = stationStyle === "geneva";
      drawVaultedGlassTrainShed(x + 24, z - 20, w - 48, d * 0.58, 92, 54, "rgba(186, 230, 253, 0.52)");
      drawIsoTexturedBox(ctx, x, z + 30, 0, w, d - 30, 146, {
        topMat: "slate_roof",
        wallMat: isGva ? "#f1ece1" : "zurich_limestone",
        roofStyle: isGva ? null : "mansard",
        roofMat: "slate_roof",
        roofH: 40,
        windows: true,
        groundArcade: true,
        doorCenterX: doorX,
        isNight,
        shadow: true
      }, camX, camZ);
      if (isGva) {
        // Signature Julien Flegenheimer Vertical Fluted Limestone Pilasters across Cornavin Facade!
        ctx.save();
        ctx.strokeStyle = "#d6d3d1"; ctx.lineWidth = 5;
        for (let px = x + 22; px < x + w - 18; px += 34) {
          if (Math.abs(px - doorX) < 54) continue;
          const pB = projectIso(px, doorZ + 1, 14, camX, camZ);
          const pT = projectIso(px, doorZ + 1, 140, camX, camZ);
          ctx.beginPath(); ctx.moveTo(pB.sx, pB.sy); ctx.lineTo(pT.sx, pT.sy); ctx.stroke();
        }
        ctx.restore();
      }
      drawIsoArchedEntrance(ctx, doorX, doorZ, 102, 98, {
        label: "",
        doorColor: isGva ? "rgba(234, 88, 12, 0.74)" : "rgba(21, 128, 61, 0.74)",
        isNear,
        prompt: isGva
          ? loc({ en: "🚆 GARE CORNAVIN • CFF / TPG [E]", de: "🚆 GENF CORNAVIN • CFF / TPG [E]", zh: "🚆 日内瓦火车站 CORNAVIN • 乘车 [E]" })
          : loc({ en: "🚆 GARE DE LAUSANNE • CFF / tl [E]", de: "🚆 BAHNHOF LAUSANNE • CFF / tl [E]", zh: "🚆 洛桑火车站 CFF • 乘车 [E]" }),
        time
      }, camX, camZ);
      drawStationSignAndClock(isGva ? "GARE CORNAVIN  CFF" : "GARE DE LAUSANNE CFF", isGva ? "#c2410c" : "#15803d", "#ffffff", 156, 124);
    } else if (stationStyle === "stgallen") {
      // === 7. REAL BAHNHOF ST. GALLEN (1913 JUGENDSTIL SANDSTONE TRIPLE-ARCH HALL + COPPER CLOCK RIDGE-TURRET!) ===
      drawIsoTexturedBox(ctx, x, z + 26, 0, w, d - 26, 138, {
        topMat: "terracotta_roof",
        wallMat: "stgallen_baroque",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        roofH: 42,
        windows: true,
        groundArcade: true,
        doorCenterX: doorX,
        isNight,
        shadow: true
      }, camX, camZ);
      // Iconic St. Gallen Copper Clock Ridge-Turret (Dachreiter) atop Central Roof!
      drawIsoTexturedBox(ctx, doorX - 18, z + d * 0.44, 166, 36, 32, 26, { topMat: "copper_roof", wallMat: "stgallen_baroque", shadow: false, relief: false }, camX, camZ);
      const tb = projectIso(doorX, z + d * 0.5, 192, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#2d8a72"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(tb.sx - 20, tb.sy + 4); ctx.quadraticCurveTo(tb.sx, tb.sy - 44, tb.sx + 20, tb.sy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawIsoArchedEntrance(ctx, doorX, doorZ, 98, 92, {
        label: "",
        doorColor: "rgba(21, 128, 61, 0.78)",
        isNear,
        prompt: loc({ en: "🚆 BAHNHOF ST. GALLEN • SBB / VBSG [E]", de: "🚆 BAHNHOF ST. GALLEN • SBB / VBSG [E]", zh: "🚆 圣加仑火车站 • 乘车 [E]" }),
        time
      }, camX, camZ);
      drawStationSignAndClock("BAHNHOF ST. GALLEN", "#15803d", "#ffffff", 148, 118);
    } else if (stationStyle === "lugano") {
      // === 8. REAL STAZIONE DI LUGANO FFS (MEDITERRANEAN TERRACOTTA HEADHOUSE + PANORAMIC CANTILEVERED GLASS TERRACE!) ===
      drawIsoTexturedBox(ctx, x, z + 26, 0, w, d - 26, 132, {
        topMat: "terracotta_roof",
        wallMat: "ticino_stucco",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        roofH: 34,
        windows: true,
        groundArcade: true,
        doorCenterX: doorX,
        isNight,
        shadow: true
      }, camX, camZ);
      // Sleek 2016 Lugano Panoramic Glass Concourse Canopy!
      drawIsoTexturedBox(ctx, x + 24, doorZ - 4, 62, w - 48, 22, 8, { topMat: "#e0f2fe", wallUMat: "#38bdf8", wallVMat: "#0284c7", shadow: false, relief: false }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 96, 92, {
        label: "",
        doorColor: "rgba(180, 83, 9, 0.76)",
        isNear,
        prompt: loc({ en: "🚆 STAZIONE LUGANO FFS • TPL [E]", de: "🚆 BAHNHOF LUGANO FFS • TPL [E]", zh: "🚆 卢加诺火车站 FFS • 乘车 [E]" }),
        time
      }, camX, camZ);
      drawStationSignAndClock(o.stationLabel || "STAZIONE LUGANO  FFS", "#b45309", "#fef08a", 144, 114);
    } else if (stationStyle === "vbz_stop") {
      // === 9a. AUTHENTIC ZÜRICH VBZ / ZVV TRAM & BUS HALTESTELLE (BAHNHOFSTRASSE, ETH, ZOO, GROSSMÜNSTER, BÜRKLIPLATZ, GOOGLE — NO FAKE SBB TRAIN STATION!) ===
      drawIsoTexturedBox(ctx, x, z + 20, 0, w, d - 28, 138, {
        topMat: "slate_roof",
        wallMat: "zurich_limestone",
        roofStyle: "mansard",
        roofMat: "slate_roof",
        roofH: 34,
        windows: true,
        groundArcade: true,
        awningColor: "#005bbb",
        doorCenterX: doorX,
        isNight,
        shadow: true
      }, camX, camZ);
      // Sleek Blue-White VBZ Glass Tram/Bus Shelter Canopy on the Sidewalk in front of the Heritage Block!
      drawIsoTexturedBox(ctx, doorX - 66, doorZ - 8, 52, 132, 26, 7, {
        topMat: "#005bbb", wallUMat: "#e0f2fe", wallVMat: "#003d82", strokeU: "#0f172a", strokeV: "#0f172a", shadow: false
      }, camX, camZ);
      // Iconic Blue-White ZVV / VBZ Stop Totem + Amber Real-Time LED Departure Board!
      const totemPt = projectIso(doorX - 78, doorZ + 8, 44, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(totemPt.sx, totemPt.sy + 34);
      ctx.lineTo(totemPt.sx, totemPt.sy - 14);
      ctx.stroke();
      if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        window.ZCR.drawRoundedBox(ctx, totemPt.sx - 22, totemPt.sy - 30, 44, 22, 4, "#005bbb", "#ffffff", 1.6);
        window.ZCR.drawCrispText(ctx, "VBZ", totemPt.sx, totemPt.sy - 15, {
          size: 9.8, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null
        });
      }
      ctx.restore();
      drawIsoArchedEntrance(ctx, doorX, doorZ, 88, 82, {
        label: "",
        doorColor: "rgba(0, 91, 187, 0.72)",
        isNear,
        prompt: loc({ en: "🚋 VBZ / ZVV HALTESTELLE [E]", de: "🚋 VBZ / ZVV HALTESTELLE [E]", zh: "🚋 苏黎世 VBZ / ZVV 公交电车站 [E]" }),
        time
      }, camX, camZ);
      const vbzSign = o.stationLabel || "VBZ / ZVV HALTESTELLE";
      const sPt = projectIso(doorX, doorZ + 4, 114, camX, camZ);
      const bw = Math.max(138, vbzSign.length * 7.8 + 26);
      if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        window.ZCR.drawRoundedBox(ctx, sPt.sx - bw * 0.5, sPt.sy - 13, bw, 25, 5, "#005bbb", "#ffffff", 2.0);
        window.ZCR.drawCrispText(ctx, vbzSign, sPt.sx, sPt.sy + 4, {
          size: 11.4, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null
        });
        // Real-Time Orange ZVV Digital Countdown Strip!
        const ledPt = projectIso(doorX, doorZ + 8, 66, camX, camZ);
        window.ZCR.drawRoundedBox(ctx, ledPt.sx - 56, ledPt.sy - 8, 112, 16, 3, "#090d16", "#334155", 1.2);
        window.ZCR.drawCrispText(ctx, "ZVV  2'  •  5'", ledPt.sx, ledPt.sy + 3, {
          size: 9.2, align: "center", family: window.ZCR.FONT_MONO, color: "#fb923c", outline: null
        });
      }
    } else if (stationStyle === "zurich_local") {
      // === 9b. REAL ZÜRICH S-BAHN STATION (BHF. OERLIKON / BHF. STADELHOFEN / BHF. HARDBRÜCKE / BHF. ALTSTETTEN!) ===
      drawVaultedGlassTrainShed(x + 20, z - 16, w - 40, d * 0.56, 90, 44, "rgba(186, 230, 253, 0.50)");
      drawIsoTexturedBox(ctx, x, z + 26, 0, w, d - 26, 142, {
        topMat: "slate_roof",
        wallMat: "zurich_limestone",
        roofStyle: "mansard",
        roofMat: "slate_roof",
        roofH: 36,
        windows: true,
        groundArcade: true,
        awningColor: "#005bbb",
        doorCenterX: doorX,
        isNight,
        shadow: true
      }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 92, 90, {
        label: "",
        doorColor: "rgba(0, 91, 187, 0.78)",
        isNear,
        prompt: loc({ en: "🚆 S-BAHN / VBZ STATION [E]", de: "🚆 S-BAHN / VBZ BAHNHOF [E]", zh: "🚆 苏黎世 S-Bahn 车站 [E]" }),
        time
      }, camX, camZ);
      drawStationSignAndClock(o.stationLabel || "ZÜRICH S-BAHN / ZVV", "#1e3a8a", "#ffffff", 146, 116);
    } else if (stationStyle === "intl_shanghai_pvg") {
      // === SHANGHAI PUDONG INT'L AIRPORT (PVG) — GULL-WING TERMINAL + COMAC C919 / CHINA EASTERN TAILFIN + MAGLEV ACCESS! ===
      const tf = projectIso(x + 86, z + 18, 126, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(tf.sx - 20, tf.sy + 6); ctx.lineTo(tf.sx - 2, tf.sy - 50); ctx.lineTo(tf.sx + 22, tf.sy - 48); ctx.lineTo(tf.sx + 16, tf.sy + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#dc2626";
      ctx.beginPath(); ctx.arc(tf.sx + 6, tf.sy - 22, 8.5, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
      ctx.fillStyle = "#1d4ed8";
      ctx.beginPath(); ctx.arc(tf.sx + 6, tf.sy - 20, 7.5, 0, Math.PI); ctx.fill();
      ctx.restore();
      drawIsoTexturedBox(ctx, x + 4, z + 22, 0, w - 8, d - 28, 128, {
        topMat: "#f8fafc", wallMat: "modern_glass", isNight, shadow: true
      }, camX, camZ);
      // Iconic Double-Wave Seagull-Wing Roof of Pudong Int'l Airport (T1/T2)!
      const p1 = projectIso(x - 16, doorZ + 14, 112, camX, camZ);
      const p2 = projectIso(x + w * 0.28, doorZ + 18, 152, camX, camZ);
      const p3 = projectIso(x + w * 0.5, doorZ + 14, 124, camX, camZ);
      const p4 = projectIso(x + w * 0.74, doorZ + 18, 152, camX, camZ);
      const p5 = projectIso(x + w + 16, doorZ + 14, 112, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy); ctx.quadraticCurveTo(p2.sx, p2.sy - 18, p3.sx, p3.sy);
      ctx.quadraticCurveTo(p4.sx, p4.sy - 18, p5.sx, p5.sy); ctx.stroke();
      ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
      drawIsoArchedEntrance(ctx, doorX, doorZ, 102, 92, {
        label: "", doorColor: "rgba(2, 132, 199, 0.84)", isNear,
        prompt: loc({ en: "✈ PUDONG INT'L FLIGHTS (PVG) [E]", de: "✈ PUDONG INT. FLÜGE (PVG) [E]", zh: "✈ 浦东国际机场 PVG • 国际航班 [E]" }), time
      }, camX, camZ);
      drawStationSignAndClock(o.stationLabel || "✈ PUDONG INT'L AIRPORT (PVG)", "#0369a1", "#ffffff", 164, 124);
    } else if (stationStyle === "intl_shanghai_maglev") {
      // === SHANGHAI MAGLEV ELEVATED SKY-TERMINAL (龙阳路高架磁浮总站 • 431 km/h) ===
      // Cantilevered Elevated Sky-Platform at wy = 56 meeting the elevated Maglev concrete guideway!
      drawIsoTexturedBox(ctx, x + 8, z - 8, 56, w - 16, 48, 72, {
        topMat: "#e0f2fe", wallMat: "modern_glass", windows: true, awningColor: "#06b6d4", isNight, shadow: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, x, z + 24, 0, w, d - 24, 134, {
        topMat: "#e0f2fe", wallMat: "modern_glass", windows: true, awningColor: "#06b6d4", doorCenterX: doorX, isNight, shadow: true
      }, camX, camZ);
      // Glowing Cyan Maglev Elevated Sky-Roof + 431 km/h LED Strip!
      drawIsoTexturedBox(ctx, x - 14, z + 18, 134, w + 28, d - 14, 12, {
        topMat: "#e0f2fe", wallUMat: "#06b6d4", wallVMat: "#0369a1", shadow: false, relief: false
      }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 98, 92, {
        label: "", doorColor: "rgba(6, 182, 212, 0.86)", isNear,
        prompt: loc({ en: "🚄 SHANGHAI MAGLEV 431 (ELEVATED) [E]", de: "🚄 SHANGHAI MAGLEV 431 (HOCHBAHN) [E]", zh: "🚄 上海磁浮 431 km/h 高架总站 [E]" }), time
      }, camX, camZ);
      const ledPt = projectIso(doorX, doorZ + 6, 152, camX, camZ);
      if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        window.ZCR.drawRoundedBox(ctx, ledPt.sx - 78, ledPt.sy - 9, 156, 18, 4, "#090d16", "#22d3ee", 1.6);
        window.ZCR.drawCrispText(ctx, "高架磁浮 431 km/h • 7'", ledPt.sx, ledPt.sy + 3.5, {
          size: 9.2, align: "center", family: window.ZCR.FONT_MONO, color: "#38bdf8", outline: null
        });
      }
      drawStationSignAndClock(o.stationLabel || "🚄 龙阳路高架磁浮 • MAGLEV 431", "#0e7490", "#ffffff", 184, 120);
    } else if (stationStyle === "intl_shanghai_metro") {
      // === AUTHENTIC SHANGHAI METRO STATION (上海地铁) ===
      // Real Shanghai Grade Separation:
      //   - ELEVATED SKY-STATION (高架站 — Hongkou M3 / Zhangjiang M16): Ground ticketing hall + rising glass escalator core + elevated wy=56 sky-platform!
      //   - UNDERGROUND SUBWAY ENTRANCE PAVILION (地下出入口 — Lujiazui / Bund / Jing'an / Xuhui / Yangpu / Expo): Sleek glass pavilion + descending underground escalators (NO surface train shed!)
      const mLineCol = o.metroLineColor || "#16a34a";
      const mLineCode = o.metroLineCode || "M2";
      const isElevStation = Boolean(o.isElevatedMetro);

      if (isElevStation) {
        // Elevated Sky-Platform Deck & Glass Acoustic Canopy at wy = 56 meeting the Elevated Rail Viaduct!
        drawIsoTexturedBox(ctx, x + 6, z - 8, 56, w - 12, 46, 62, {
          topMat: "#f8fafc", wallMat: "modern_glass", windows: true, awningColor: mLineCol, isNight, shadow: false
        }, camX, camZ);
        drawIsoTexturedBox(ctx, x, z + 26, 0, w, d - 26, 126, {
          topMat: "#f1f5f9", wallMat: "modern_glass", windows: true, awningColor: mLineCol, doorCenterX: doorX, isNight, shadow: true
        }, camX, camZ);
        drawIsoTexturedBox(ctx, x - 10, z + 20, 126, w + 20, d - 16, 10, {
          topMat: "#f8fafc", wallUMat: mLineCol, wallVMat: "#0f172a", shadow: false, relief: false
        }, camX, camZ);
      } else {
        // Modern Commercial Plaza Building Backing + Sleek Cantilevered Glass Underground Metro Escalator Pavilion (地下出入口)!
        drawIsoTexturedBox(ctx, x, z + 26, 0, w, d - 26, 122, {
          topMat: "#e2e8f0", wallMat: "modern_glass", windows: true, awningColor: mLineCol, doorCenterX: doorX, isNight, shadow: true
        }, camX, camZ);
        // Cantilevered Shanghai Metro Brushed-Steel & Glass Subway Entrance Canopy projecting over descending escalators!
        drawIsoTexturedBox(ctx, doorX - 78, doorZ - 14, 72, 156, 38, 8, {
          topMat: "#f8fafc", wallUMat: mLineCol, wallVMat: "#1e293b", shadow: false, relief: false
        }, camX, camZ);
        // Descending Underground Escalator Steps (glowing down into -18m subterranean station concourse!)
        ctx.save();
        for (let si = 0; si < 5; si++) {
          const stA = projectIso(doorX - 30 + si * 3, doorZ + 1, 24 - si * 4.5, camX, camZ);
          const stB = projectIso(doorX + 30 - si * 3, doorZ + 1, 24 - si * 4.5, camX, camZ);
          ctx.strokeStyle = si % 2 === 0 ? "rgba(56, 189, 248, 0.72)" : "rgba(250, 204, 21, 0.55)";
          ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.moveTo(stA.sx, stA.sy); ctx.lineTo(stB.sx, stB.sy); ctx.stroke();
        }
        ctx.restore();
      }

      drawIsoArchedEntrance(ctx, doorX, doorZ, 94, 86, {
        label: "", doorColor: isElevStation ? "rgba(15, 23, 42, 0.78)" : "rgba(9, 13, 22, 0.92)", isNear,
        prompt: loc(isElevStation
          ? { en: `🌉 SHANGHAI METRO ${mLineCode} ELEVATED [E]`, de: `🌉 SHANGHAI METRO ${mLineCode} HOCHBAHN [E]`, zh: `🌉 上海地铁 ${mLineCode} 高架站 [E]` }
          : { en: `🚇 SHANGHAI METRO ${mLineCode} SUBWAY [E]`, de: `🚇 SHANGHAI METRO ${mLineCode} U-BAHN [E]`, zh: `🚇 上海地铁 ${mLineCode} 地下出入口 [E]` }),
        time
      }, camX, camZ);

      // Iconic Official Crimson Shanghai Metro 'M' Roundel + Line Number Pill + Underground/Elevated Badge!
      const mPt = projectIso(doorX, doorZ + 5, 148, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(mPt.sx - 34, mPt.sy, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
        window.ZCR.drawCrispText(ctx, "M", mPt.sx - 34, mPt.sy + 4.5, { size: 12.2, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null });
        window.ZCR.drawRoundedBox(ctx, mPt.sx - 16, mPt.sy - 11, 38, 22, 5, mLineCol, "#ffffff", 1.8);
        window.ZCR.drawCrispText(ctx, mLineCode, mPt.sx + 3, mPt.sy + 4, { size: 10.6, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null });
        window.ZCR.drawRoundedBox(ctx, mPt.sx + 26, mPt.sy - 10, 48, 20, 4, isElevStation ? "#0369a1" : "#1e293b", isElevStation ? "#fde047" : "#38bdf8", 1.4);
        window.ZCR.drawCrispText(ctx, isElevStation ? "高架站" : "地下1口", mPt.sx + 50, mPt.sy + 3.5, { size: 8.6, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null });
      }
      ctx.restore();
      drawStationSignAndClock(o.stationLabel || `上海地铁 ${mLineCode}`, "#0f172a", "#ffffff", 184, 114);
    } else if (stationStyle === "intl_airport_open") {
      // === OPEN-AIR INTERNATIONAL AIRPORT CONCOURSE (OSL, LHR, CDG, HND, PEK, HKG, SIN, SYD, DXB, JFK, etc.) — PANORAMIC GLASS TERMINAL + WINGED ROOF + ATC CONTROL TOWER (NEVER A TRAIN SHED!) ===
      const termCol = o.accentColor || "#0369a1";
      // Sleek Panoramic Glass Terminal Concourse (low, wide & airy!)
      drawIsoTexturedBox(ctx, x + 4, z + 26, 0, w - 8, d - 32, 114, {
        topMat: "#e2e8f0",
        wallMat: "modern_glass",
        windows: false,
        isNight,
        shadow: true
      }, camX, camZ);
      // Sweeping Aerodynamic Aviation Wing Roof Canopy
      const wFL = projectIso(x - 14, doorZ + 14, 100, camX, camZ);
      const wFC = projectIso(x + w * 0.5, doorZ + 18, 128, camX, camZ);
      const wFR = projectIso(x + w + 14, doorZ + 14, 100, camX, camZ);
      const wBL = projectIso(x - 6, z + 22, 122, camX, camZ);
      const wBR = projectIso(x + w + 6, z + 22, 122, camX, camZ);
      ctx.save();
      ctx.fillStyle = "rgba(241, 245, 249, 0.94)";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(wFL.sx, wFL.sy);
      ctx.quadraticCurveTo(wFC.sx, wFC.sy - 20, wFR.sx, wFR.sy);
      ctx.lineTo(wBR.sx, wBR.sy);
      ctx.lineTo(wBL.sx, wBL.sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      // Tall Air Traffic Control (ATC) Tower + Rotating Radar Dish + Blinking Aviation Beacon!
      const atcX = x + w - 76;
      const atcZ = z + 28;
      drawIsoTexturedBox(ctx, atcX, atcZ, 112, 32, 32, 70, {
        topMat: "#cbd5e1", wallUMat: "#e2e8f0", wallVMat: "#94a3b8", shadow: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, atcX - 10, atcZ - 10, 182, 52, 52, 26, {
        topMat: "#f8fafc", wallUMat: "#38bdf8", wallVMat: "#0284c7", strokeU: "#0f172a", strokeV: "#0f172a", shadow: false
      }, camX, camZ);
      const atcTop = projectIso(atcX + 16, atcZ + 16, 218, camX, camZ);
      const blinkOn = Math.floor((time || 0) / 360) % 2 === 0;
      ctx.save();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(atcTop.sx, atcTop.sy + 10); ctx.lineTo(atcTop.sx, atcTop.sy - 12); ctx.stroke();
      ctx.fillStyle = blinkOn ? "#ef4444" : "#7f1d1d";
      ctx.beginPath(); ctx.arc(atcTop.sx, atcTop.sy - 14, blinkOn ? 4.5 : 3.0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawIsoArchedEntrance(ctx, doorX, doorZ, 102, 88, {
        label: "",
        doorColor: "rgba(3, 105, 161, 0.82)",
        isNear,
        prompt: loc({ en: `✈ ${o.stationLabel || "INT'L FLIGHTS"} [E]`, de: `✈ ${o.stationLabel || "FLÜGE"} [E]`, zh: `✈ ${o.stationLabel || "国际航站楼"} [E]` }),
        time
      }, camX, camZ);
      drawStationSignAndClock(o.stationLabel || "✈ INT'L AIRPORT TERMINAL", termCol, "#ffffff", 156, 116);
    } else if (stationStyle === "intl_shanghai_hub" || stationStyle === "intl_beijing_hub") {
      // === SHANGHAI HONGQIAO INT'L AIRPORT (SHA) & BEIJING TERMINAL — OPEN GLASS CONCOURSE + ATC TOWER (NO TRAIN SHED!) ===
      const isSH = stationStyle === "intl_shanghai_hub";
      drawIsoTexturedBox(ctx, x, z + 24, 0, w, d - 24, 128, {
        topMat: isSH ? "#e2e8f0" : "#ca8a04",
        wallMat: isSH ? "modern_glass" : "zurich_limestone",
        windows: true,
        awningColor: isSH ? "#0284c7" : "#b91c1c",
        doorCenterX: doorX,
        isNight,
        shadow: true
      }, camX, camZ);
      // Iconic Glowing Aviation Wing Roof + ATC Tower
      drawIsoTexturedBox(ctx, x - 14, z + 18, 128, w + 28, d - 14, 12, {
        topMat: "#f8fafc", wallUMat: isSH ? "#0284c7" : "#b91c1c", wallVMat: "#0f172a", shadow: false, relief: false
      }, camX, camZ);
      const atcX = x + w - 74;
      const atcZ = z + 28;
      drawIsoTexturedBox(ctx, atcX, atcZ, 138, 30, 30, 56, { topMat: "#cbd5e1", wallUMat: "#f1f5f9", wallVMat: "#94a3b8", shadow: false }, camX, camZ);
      drawIsoTexturedBox(ctx, atcX - 9, atcZ - 9, 194, 48, 48, 22, { topMat: "#f8fafc", wallUMat: "#38bdf8", wallVMat: "#0369a1", shadow: false }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 98, 92, {
        label: "",
        doorColor: isSH ? "rgba(2, 132, 199, 0.80)" : "rgba(185, 28, 28, 0.80)",
        isNear,
        prompt: loc(isSH
          ? { en: "✈ HONGQIAO INT'L FLIGHTS (SHA) [E]", de: "✈ HONGQIAO FLÜGE (SHA) [E]", zh: "✈ 虹桥国际机场 SHA • 航班出发 [E]" }
          : { en: "✈ BEIJING CAPITAL FLIGHTS (PEK) [E]", de: "✈ PEKING FLUGHAFEN (PEK) [E]", zh: "✈ 北京首都国际机场 PEK • 国际航班 [E]" }),
        time
      }, camX, camZ);
      drawStationSignAndClock(o.stationLabel || (isSH ? "✈ HONGQIAO INT'L (SHA)" : "✈ BEIJING CAPITAL (PEK)"), isSH ? "#0369a1" : "#991b1b", "#ffffff", 158, 122);
    } else if (stationStyle === "intl_tokyo_jr") {
      // === TOKYO STATION / SHIBUYA JR YAMANOTE (ICONIC RED-BRICK MARUNOUCHI FACADE + EMERALD JR SIGNBOARD!) ===
      drawVaultedGlassTrainShed(x + 18, z - 16, w - 36, d * 0.56, 94, 42, "rgba(186, 230, 253, 0.48)");
      drawIsoTexturedBox(ctx, x, z + 24, 0, w, d - 24, 144, {
        topMat: "slate_roof", wallMat: "red_brick", roofStyle: "mansard", roofMat: "slate_roof", roofH: 34, windows: true, awningColor: "#16a34a", doorCenterX: doorX, isNight, shadow: true
      }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 94, 90, {
        label: "", doorColor: "rgba(22, 163, 74, 0.82)", isNear,
        prompt: loc({ en: "🚆 TOKYO JR / HND AIRPORT [E]", de: "🚆 TOKIO JR / FLUGHAFEN [E]", zh: "🚆 东京站 JR / 羽田机场 [E]" }), time
      }, camX, camZ);
      drawStationSignAndClock(o.stationLabel || "TOKYO • JR / HANEDA", "#15803d", "#ffffff", 152, 118);
    } else if (stationStyle === "intl_london_tube") {
      // === LONDON ST PANCRAS & UNDERGROUND (VICTORIAN RED-BRICK + ICONIC CRIMSON-AND-BLUE LONDON UNDERGROUND ROUNDEL!) ===
      drawVaultedGlassTrainShed(x + 14, z - 16, w - 28, d * 0.58, 98, 48, "rgba(186, 230, 253, 0.48)");
      drawIsoTexturedBox(ctx, x, z + 24, 0, w, d - 24, 148, {
        topMat: "slate_roof", wallMat: "red_brick", roofStyle: "gable", roofMat: "slate_roof", roofH: 36, windows: true, groundArcade: true, awningColor: "#b91c1c", doorCenterX: doorX, isNight, shadow: true
      }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 94, 90, {
        label: "", doorColor: "rgba(30, 58, 138, 0.82)", isNear,
        prompt: loc({ en: "🚆 LONDON TUBE / LHR / EUROSTAR [E]", de: "🚆 LONDON TUBE / LHR [E]", zh: "🚆 伦敦地铁 / 希思罗机场 [E]" }), time
      }, camX, camZ);
      // Iconic Red Ring + Royal Blue Horizontal Bar London Underground Roundel!
      const rPt = projectIso(doorX, doorZ + 4, 152, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 5.5;
      ctx.beginPath(); ctx.arc(rPt.sx, rPt.sy, 14, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#1d4ed8"; ctx.fillRect(rPt.sx - 22, rPt.sy - 5, 44, 10);
      if (window.ZCR && window.ZCR.drawCrispText) {
        window.ZCR.drawCrispText(ctx, "TUBE", rPt.sx, rPt.sy + 3, { size: 7.4, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null });
      }
      ctx.restore();
      drawStationSignAndClock(o.stationLabel || "ST PANCRAS • LHR", "#991b1b", "#ffffff", 184, 118);
    } else if (stationStyle === "intl_paris_metro") {
      // === PARIS GARE DE LYON / MÉTROPOLITAIN (HAUSSMANN LIMESTONE + EMERALD ART-NOUVEAU MÉTRO SIGN!) ===
      drawVaultedGlassTrainShed(x + 14, z - 16, w - 28, d * 0.58, 96, 46, "rgba(186, 230, 253, 0.52)");
      drawIsoTexturedBox(ctx, x, z + 24, 0, w, d - 24, 148, {
        topMat: "slate_roof", wallMat: "zurich_limestone", roofStyle: "mansard", roofMat: "slate_roof", roofH: 38, windows: true, groundArcade: true, awningColor: "#15803d", doorCenterX: doorX, isNight, shadow: true
      }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 94, 92, {
        label: "", doorColor: "rgba(21, 128, 61, 0.80)", isNear,
        prompt: loc({ en: "🚆 PARIS GARE / MÉTRO / CDG [E]", de: "🚆 PARIS GARE / MÉTRO / CDG [E]", zh: "🚆 巴黎里昂站 / 戴高乐机场 [E]" }), time
      }, camX, camZ);
      drawStationSignAndClock(o.stationLabel || "MÉTROPOLITAIN • PARIS", "#14532d", "#fef08a", 156, 118);
    } else if (stationStyle === "intl_nyc_grand") {
      // === NEW YORK GRAND CENTRAL TERMINAL / JFK HUB (BEAUX-ARTS LIMESTONE ARCHES + GREEN SUBWAY GLOBES!) ===
      drawIsoTexturedBox(ctx, x, z + 24, 0, w, d - 24, 152, {
        topMat: "#cbd5e1", wallMat: "zurich_limestone", roofStyle: "flat", windows: true, groundArcade: true, awningColor: "#1e3a8a", doorCenterX: doorX, isNight, shadow: true
      }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 96, 94, {
        label: "", doorColor: "rgba(30, 58, 138, 0.82)", isNear,
        prompt: loc({ en: "🚆 GRAND CENTRAL / JFK [E]", de: "🚆 GRAND CENTRAL / JFK [E]", zh: "🚆 纽约中央车站 / JFK 机场 [E]" }), time
      }, camX, camZ);
      // Iconic Twin Emerald NYC Subway Entrance Globes!
      ctx.save();
      for (const gx of [doorX - 58, doorX + 58]) {
        const gp = projectIso(gx, doorZ + 6, 48, camX, camZ);
        ctx.fillStyle = "#16a34a"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(gp.sx, gp.sy, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
      drawStationSignAndClock(o.stationLabel || "GRAND CENTRAL • JFK", "#1e3a8a", "#fde047", 156, 118);
    } else if (stationStyle === "intl_modern_hub") {
      // === MODERN INTERNATIONAL AIRPORT / METRO TERMINAL (HONG KONG, SEOUL, SINGAPORE, DUBAI, SYDNEY, AUCKLAND, TORONTO, VANCOUVER!) ===
      drawVaultedGlassTrainShed(x + 12, z - 16, w - 24, d * 0.62, 102, 48, "rgba(125, 211, 252, 0.50)");
      drawIsoTexturedBox(ctx, x, z + 24, 0, w, d - 24, 136, {
        topMat: "#e2e8f0", wallMat: "modern_glass", windows: true, awningColor: "#0284c7", doorCenterX: doorX, isNight, shadow: true
      }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 96, 90, {
        label: "", doorColor: "rgba(3, 105, 161, 0.80)", isNear,
        prompt: loc({ en: "✈ INT'L TERMINAL & METRO [E]", de: "✈ TERMINAL & METRO [E]", zh: "✈ 国际航站楼 / 地铁枢纽 [E]" }), time
      }, camX, camZ);
      drawStationSignAndClock(o.stationLabel || "INT'L TERMINAL", "#0369a1", "#ffffff", 154, 118);
    } else if (stationStyle === "intl_euro_grand") {
      // === EUROPEAN GRAND CENTRAL STATION (ROME, MILAN, BERLIN, MUNICH, VIENNA, MADRID, BARCELONA, LISBON, AMSTERDAM, BRUSSELS, DUBLIN, NORDICS!) ===
      drawVaultedGlassTrainShed(x + 14, z - 16, w - 28, d * 0.58, 96, 46, "rgba(186, 230, 253, 0.52)");
      drawIsoTexturedBox(ctx, x, z + 24, 0, w, d - 24, 144, {
        topMat: "slate_roof", wallMat: "zurich_limestone", roofStyle: "mansard", roofMat: "slate_roof", roofH: 36, windows: true, groundArcade: true, awningColor: "#1d4ed8", doorCenterX: doorX, isNight, shadow: true
      }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 94, 90, {
        label: "", doorColor: "rgba(29, 78, 216, 0.78)", isNear,
        prompt: loc({ en: "🚆 CENTRAL STATION / AIRPORT [E]", de: "🚆 HAUPTBAHNHOF / FLUGHAFEN [E]", zh: "🚆 中央车站 / 国际机场 [E]" }), time
      }, camX, camZ);
      drawStationSignAndClock(o.stationLabel || "CENTRAL STATION", "#1e3a8a", "#ffffff", 152, 118);
    } else {
      // === 10. AUTHENTIC SWISS ALPINE TIMBER CHALET STATION (INTERLAKEN OST / THUN / SCHWYZ / ALTDORF / CHUR / HEIDIDORF) ===
      drawIsoTexturedBox(ctx, x, z + 26, 0, w, d - 26, 128, {
        topMat: "terracotta_roof",
        wallMat: "chalet_timber",
        roofStyle: "chalet",
        roofMat: "terracotta_roof",
        roofH: 42,
        windows: true,
        shutterColor: "#dc2626",
        flowerBoxes: true,
        doorCenterX: doorX,
        isNight,
        shadow: true
      }, camX, camZ);
      drawIsoArchedEntrance(ctx, doorX, doorZ, 92, 86, {
        label: "",
        doorColor: "rgba(185, 28, 28, 0.78)",
        isNear,
        prompt: loc({ en: "🚆 SBB / POSTAUTO STATION [E]", de: "🚆 BAHNHOF / POSTAUTO [E]", zh: "🚆 瑞士车站 / 邮政巴士 [E]" }),
        time
      }, camX, camZ);
      drawStationSignAndClock(o.stationLabel || "BAHNHOF SBB / BLS", "#b91c1c", "#ffffff", 142, 112);
    }
  }

  // --- 3D VAULTED ARCHED SHOP / STATION ENTRANCE (Flipped Right-Inner-Recess for Bottom-Left -> Top-Right Camera!) ---
  function drawIsoArchedEntrance(ctx, centerX, wallFrontZ, widthX, archH, opts, camX, camZ) {
    const o = opts || {};
    const openRatio = o.openRatio || 0;
    const isNear = Boolean(o.isNear);
    const leftX = centerX - widthX * 0.5;
    const rightX = centerX + widthX * 0.5;
    const pBL = projectIso(leftX, wallFrontZ + 1, 0, camX, camZ);
    const pBR = projectIso(rightX, wallFrontZ + 1, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (pBR.sx < -180 - zp.x || pBL.sx > VIEW_W + 180 + zp.x) return;

    // Sleek Modern Airport Automatic Sliding Glass Vestibule (replaces medieval stone arch on airport terminals!)
    if (o.modernAirport) {
      const mTL = projectIso(leftX, wallFrontZ + 1, archH, camX, camZ);
      const mTR = projectIso(rightX, wallFrontZ + 1, archH, camX, camZ);
      const mMidB = projectIso(centerX, wallFrontZ + 1, 0, camX, camZ);
      const mMidT = projectIso(centerX, wallFrontZ + 1, archH, camX, camZ);
      const mTransomL = projectIso(leftX, wallFrontZ + 1, archH * 0.72, camX, camZ);
      const mTransomR = projectIso(rightX, wallFrontZ + 1, archH * 0.72, camX, camZ);
      ctx.save();
      // Luminous glazed departures hall vestibule interior
      const mGrad = ctx.createLinearGradient(mTL.sx, mTL.sy, pBR.sx, pBR.sy);
      mGrad.addColorStop(0, "rgba(224, 242, 254, 0.90)");
      mGrad.addColorStop(0.55, "rgba(56, 189, 248, 0.72)");
      mGrad.addColorStop(1, "rgba(15, 23, 42, 0.88)");
      ctx.beginPath();
      ctx.moveTo(pBL.sx, pBL.sy); ctx.lineTo(mTL.sx, mTL.sy); ctx.lineTo(mTR.sx, mTR.sy); ctx.lineTo(pBR.sx, pBR.sy);
      ctx.closePath();
      ctx.fillStyle = mGrad; ctx.fill();
      // Diagonal glass specular reflection streak
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)"; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(pBL.sx + (pBR.sx - pBL.sx) * 0.22, pBL.sy - 8); ctx.lineTo(mTL.sx + (mTR.sx - mTL.sx) * 0.44, mTL.sy + 8); ctx.stroke();
      // Twin automatic sliding door center mullion & transom bar
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(mMidB.sx, mMidB.sy); ctx.lineTo(mMidT.sx, mMidT.sy);
      ctx.moveTo(mTransomL.sx, mTransomL.sy); ctx.lineTo(mTransomR.sx, mTransomR.sy);
      ctx.stroke();
      // Sleek brushed-steel portal frame + accent aviation fascia header
      ctx.strokeStyle = isNear ? "#fde047" : (o.frameColor || "#f8fafc");
      ctx.lineWidth = isNear ? 3.4 : 2.6;
      ctx.beginPath();
      ctx.moveTo(pBL.sx, pBL.sy); ctx.lineTo(mTL.sx, mTL.sy); ctx.lineTo(mTR.sx, mTR.sy); ctx.lineTo(pBR.sx, pBR.sy);
      ctx.stroke();
      ctx.strokeStyle = o.accentColor || "#0284c7"; ctx.lineWidth = 5.0;
      ctx.beginPath(); ctx.moveTo(mTL.sx, mTL.sy - 2); ctx.lineTo(mTR.sx, mTR.sy - 2); ctx.stroke();

      const drawTxt = window.ZCR && window.ZCR.drawCrispText;
      const drawBox = window.ZCR && window.ZCR.drawRoundedBox;
      if (o.label && drawBox && drawTxt) {
        const signPt = projectIso(centerX, wallFrontZ + 4, archH + 22, camX, camZ);
        const bw = Math.min(220, Math.max(120, o.label.length * 7.8 + 24));
        drawBox(ctx, signPt.sx - bw * 0.5, signPt.sy - 14, bw, 26, 6, o.badgeColor || "#0f172a", isNear ? "#fde047" : "#f1f5f9", isNear ? 2.4 : 1.6);
        drawTxt(ctx, o.label, signPt.sx, signPt.sy + 4, { size: 11.5, align: "center", color: "#ffffff", outline: null });
      }
      if (isNear && o.prompt && drawBox && drawTxt) {
        const prPt = projectIso(centerX, wallFrontZ + 6, archH + 54 + Math.sin((o.time || 0) * 0.008) * 4, camX, camZ);
        const pw = Math.max(150, o.prompt.length * 8.4 + 28);
        drawBox(ctx, prPt.sx - pw * 0.5, prPt.sy - 18, pw, 32, 8, "#facc15", "#090d16", 2.6);
        drawTxt(ctx, o.prompt, prPt.sx, prPt.sy + 4, { size: 14, align: "center", color: "#090d16", outline: null });
      }
      ctx.restore();
      return;
    }

    const pTL = projectIso(leftX, wallFrontZ + 1, archH * 0.68, camX, camZ);
    const pTR = projectIso(rightX, wallFrontZ + 1, archH * 0.68, camX, camZ);
    const pCrown = projectIso(centerX, wallFrontZ + 1, archH + 12, camX, camZ);

    // Inner recessed doorway depth (receding into -wz -> right inner jamb visible from SW camera!)
    const recessZ = wallFrontZ - 30;
    const iBR = projectIso(rightX - 10, recessZ, 0, camX, camZ);
    const iTR = projectIso(rightX - 10, recessZ, archH * 0.66, camX, camZ);
    const iCrown = projectIso(centerX, recessZ, archH + 8, camX, camZ);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pBL.sx, pBL.sy);
    ctx.lineTo(pTL.sx, pTL.sy);
    ctx.quadraticCurveTo(pCrown.sx, pCrown.sy, pTR.sx, pTR.sy);
    ctx.lineTo(pBR.sx, pBR.sy);
    ctx.closePath();
    const cavGrad = ctx.createLinearGradient(pBL.sx, pCrown.sy, pBR.sx, pBR.sy);
    if (openRatio > 0.05) {
      cavGrad.addColorStop(0, "#fef08a");
      cavGrad.addColorStop(0.65, "#f59e0b");
      cavGrad.addColorStop(1, "#451a03");
    } else {
      cavGrad.addColorStop(0, "#111827");
      cavGrad.addColorStop(0.65, "#1e293b");
      cavGrad.addColorStop(1, "#334155");
    }
    ctx.fillStyle = cavGrad;
    ctx.fill();

    // Visible Inner Right Jamb Wall for True 3D Recessed Depth!
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(pBR.sx, pBR.sy);
    ctx.lineTo(pTR.sx, pTR.sy);
    ctx.quadraticCurveTo(pCrown.sx, pCrown.sy, iCrown.sx, iCrown.sy);
    ctx.lineTo(iTR.sx, iTR.sy);
    ctx.lineTo(iBR.sx, iBR.sy);
    ctx.closePath();
    ctx.fillStyle = "rgba(128, 122, 110, 0.62)";
    ctx.fill();

    if (openRatio < 0.92) {
      const leafFrac = 1 - openRatio * 0.85;
      const dMidR = projectIso(rightX - (rightX - leftX) * 0.5 * leafFrac, wallFrontZ - 12, 0, camX, camZ);
      const dMidRT = projectIso(rightX - (rightX - leftX) * 0.5 * leafFrac, wallFrontZ - 12, archH * 0.85, camX, camZ);
      ctx.fillStyle = o.doorColor || "rgba(76, 52, 34, 0.88)";
      ctx.beginPath();
      ctx.moveTo(iBR.sx, iBR.sy);
      ctx.lineTo(iTR.sx, iTR.sy);
      ctx.lineTo(dMidRT.sx, dMidRT.sy);
      ctx.lineTo(dMidR.sx, dMidR.sy);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = isNear ? "#fde047" : "#d6cfc0";
    ctx.lineWidth = isNear ? 3.4 : 2.8;
    ctx.beginPath();
    ctx.moveTo(pBL.sx, pBL.sy);
    ctx.lineTo(pTL.sx, pTL.sy);
    ctx.quadraticCurveTo(pCrown.sx, pCrown.sy, pTR.sx, pTR.sy);
    ctx.lineTo(pBR.sx, pBR.sy);
    ctx.stroke();

    if (openRatio > 0.05) {
      const sp0 = projectIso(leftX + 6, wallFrontZ + 1, 0, camX, camZ);
      const sp1 = projectIso(rightX - 6, wallFrontZ + 1, 0, camX, camZ);
      const sp2 = projectIso(rightX + 18, wallFrontZ + 38, 0, camX, camZ);
      const sp3 = projectIso(leftX - 18, wallFrontZ + 38, 0, camX, camZ);
      ctx.fillStyle = `rgba(253, 224, 71, ${(0.34 * openRatio).toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(sp0.sx, sp0.sy);
      ctx.lineTo(sp1.sx, sp1.sy);
      ctx.lineTo(sp2.sx, sp2.sy);
      ctx.lineTo(sp3.sx, sp3.sy);
      ctx.closePath();
      ctx.fill();
    }

    const drawTxt = window.ZCR && window.ZCR.drawCrispText;
    const drawBox = window.ZCR && window.ZCR.drawRoundedBox;
    if (o.label && drawBox && drawTxt) {
      const signPt = projectIso(centerX, wallFrontZ + 4, archH + 22, camX, camZ);
      const bw = Math.min(220, Math.max(120, o.label.length * 7.8 + 24));
      drawBox(ctx, signPt.sx - bw * 0.5, signPt.sy - 14, bw, 26, 6, o.badgeColor || "#1e293b", isNear ? "#fde047" : "#f1f5f9", isNear ? 2.4 : 1.6);
      drawTxt(ctx, o.label, signPt.sx, signPt.sy + 4, { size: 11.5, align: "center", color: "#ffffff", outline: null });
    }
    if (isNear && o.prompt && drawBox && drawTxt) {
      const prPt = projectIso(centerX, wallFrontZ + 6, archH + 54 + Math.sin((o.time || 0) * 0.008) * 4, camX, camZ);
      const pw = Math.max(150, o.prompt.length * 8.4 + 28);
      drawBox(ctx, prPt.sx - pw * 0.5, prPt.sy - 18, pw, 32, 8, "#facc15", "#090d16", 2.6);
      drawTxt(ctx, o.prompt, prPt.sx, prPt.sy + 4, { size: 14, align: "center", color: "#090d16", outline: null });
    }
    ctx.restore();
  }

  // --- TRUE 3D ISOMETRIC ARTICULATED SWISS TRAM (VBZ Blue Zürich / BVB Green Basel / Bernmobil Red Bern!) ---
  function drawTrueIsoTram(ctx, tram, zone, camX, camZ, time) {
    if (!tram || !zone) return;
    const tx = tram.x;
    const tz = Z_MIN + 26;
    const lenCar = 205;
    const widthZ = 34;
    const bodyH = 62;
    const cPt = projectIso(tx + lenCar, tz, 30, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -440 - zp.x || cPt.sx > VIEW_W + 440 + zp.x) return;

    // Authentic City-Specific Swiss Tram Livery!
    const isBasel = zone.city === "BASEL";
    const isBern = zone.city === "BERN";
    const liveryMain = isBasel ? "#15803d" : isBern ? "#b91c1c" : "#005bbb";
    const liveryDark = isBasel ? "#14532d" : isBern ? "#7f1d1d" : "#003d82";
    const liveryUpper = isBasel ? "#dcfce7" : "#f8fafc";

    // Draw Far Car (Top-Right, larger wx) FIRST -> Bellows -> Near Car (Bottom-Left, smaller wx) LAST for exact 3D depth!
    const cars = [
      { wx: tx + lenCar + 14, len: lenCar, isFront: true },
      { wx: tx, len: lenCar, isFront: false }
    ];

    for (let ci = 0; ci < cars.length; ci++) {
      const car = cars[ci];
      if (ci === 1) {
        // Draw rubber accordion bellows cleanly between Far Car and Near Car!
        drawIsoTexturedBox(ctx, tx + lenCar - 2, tz + 3, 6, 18, widthZ - 6, bodyH - 8, {
          topMat: "#1e293b",
          wallUMat: "#27272a",
          wallVMat: "#0f172a",
          shadow: true
        }, camX, camZ);
      }

      // Bogie undercarriage skirt + shadow
      drawIsoTexturedBox(ctx, car.wx + 6, tz + 3, 0, car.len - 12, widthZ - 6, 10, {
        topMat: "#1e293b",
        wallUMat: "#1e293b",
        wallVMat: "#090d16",
        shadow: true
      }, camX, camZ);

      // Lower Colored Swiss Livery Band
      drawIsoTexturedBox(ctx, car.wx, tz, 9, car.len, widthZ, 24, {
        topMat: liveryMain,
        wallUMat: liveryMain,
        wallVMat: liveryDark,
        shadow: false,
        strokeU: "#090d16",
        strokeV: "#090d16"
      }, camX, camZ);

      // Upper Window Band & Roof
      drawIsoTexturedBox(ctx, car.wx, tz, 33, car.len, widthZ, 30, {
        topMat: "#e2e8f0",
        wallUMat: liveryUpper,
        wallVMat: "#cbd5e1",
        shadow: false,
        strokeU: "#1e293b",
        strokeV: "#1e293b"
      }, camX, camZ);

      // Angled 2:1 Recessed Panoramic Windows Along Front-Street Side Wall!
      for (let wi = 0; wi < 5; wi++) {
        const wxW = car.wx + 14 + wi * 37;
        const w0 = projectIso(wxW, tz + widthZ + 0.6, 58, camX, camZ);
        const w1 = projectIso(wxW + 29, tz + widthZ + 0.6, 58, camX, camZ);
        const w2 = projectIso(wxW + 29, tz + widthZ + 0.6, 36, camX, camZ);
        const w3 = projectIso(wxW, tz + widthZ + 0.6, 36, camX, camZ);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(w0.sx, w0.sy);
        ctx.lineTo(w1.sx, w1.sy);
        ctx.lineTo(w2.sx, w2.sy);
        ctx.lineTo(w3.sx, w3.sy);
        ctx.closePath();
        const wg = ctx.createLinearGradient(w0.sx, w0.sy, w2.sx, w2.sy);
        wg.addColorStop(0, "#1e3a5f");
        wg.addColorStop(0.45, "#7dd3fc");
        wg.addColorStop(1, "#0f172a");
        ctx.fillStyle = wg;
        ctx.fill();
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.3;
        ctx.stroke();
        ctx.restore();
      }

      // Roof HVAC Pod + Scissor Pantograph
      drawIsoTexturedBox(ctx, car.wx + 48, tz + 6, bodyH + 1, 56, widthZ - 12, 7, {
        topMat: "#cbd5e1",
        wallUMat: "#94a3b8",
        wallVMat: "#475569",
        shadow: false
      }, camX, camZ);

      if (car.isFront) {
        const pBase = projectIso(car.wx + 125, tz + widthZ * 0.5, bodyH + 2, camX, camZ);
        const pMid = projectIso(car.wx + 108, tz + widthZ * 0.5, bodyH + 22, camX, camZ);
        const pTop = projectIso(car.wx + 125, tz + widthZ * 0.5, bodyH + 38, camX, camZ);
        ctx.save();
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(pBase.sx, pBase.sy);
        ctx.lineTo(pMid.sx, pMid.sy);
        ctx.lineTo(pTop.sx, pTop.sy);
        ctx.stroke();
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(pTop.sx - 14, pTop.sy + 7);
        ctx.lineTo(pTop.sx + 14, pTop.sy - 7);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Rear-Left Visible Cab Windshield & Tail Lights on Near Car (at wx = tx)
    const r0 = projectIso(tx - 0.5, tz + 4, 58, camX, camZ);
    const r1 = projectIso(tx - 0.5, tz + widthZ - 4, 58, camX, camZ);
    const r2 = projectIso(tx - 0.5, tz + widthZ - 4, 34, camX, camZ);
    const r3 = projectIso(tx - 0.5, tz + 4, 34, camX, camZ);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(r0.sx, r0.sy);
    ctx.lineTo(r1.sx, r1.sy);
    ctx.lineTo(r2.sx, r2.sy);
    ctx.lineTo(r3.sx, r3.sy);
    ctx.closePath();
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Tail Lamps
    for (const tzL of [tz + 8, tz + widthZ - 8]) {
      const lp = projectIso(tx - 1, tzL, 20, camX, camZ);
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(lp.sx, lp.sy, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // --- REALISTIC 3D ISOMETRIC TREES, SWISS STREETLAMPS & FLOWER PLANTERS ---
  function drawIsoTree3D(ctx, wx, wz, kind, camX, camZ, time) {
    const pt = projectIso(wx, wz, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (pt.sx < -120 - zp.x || pt.sx > VIEW_W + 120 + zp.x || pt.sy < -140 - zp.y || pt.sy > VIEW_H + 140 + zp.y) return;

    ctx.save();
    ctx.fillStyle = "rgba(12, 18, 12, 0.30)";
    ctx.beginPath();
    ctx.ellipse(pt.sx + 20, pt.sy + 10, 40, 20, 0.25, 0, Math.PI * 2);
    ctx.fill();

    if (kind === "pine") {
      ctx.fillStyle = "#4b3320";
      ctx.fillRect(pt.sx - 6, pt.sy - 32, 12, 34);
      const tiers = [
        { y: -26, rx: 36, h: 35, cL: "#2e5e34", cR: "#17361c" },
        { y: -49, rx: 29, h: 33, cL: "#38703e", cR: "#1c4223" },
        { y: -71, rx: 22, h: 29, cL: "#448448", cR: "#224d29" },
        { y: -90, rx: 13, h: 24, cL: "#599b56", cR: "#295c30" }
      ];
      for (const tr of tiers) {
        ctx.fillStyle = tr.cL;
        ctx.beginPath();
        ctx.moveTo(pt.sx, pt.sy + tr.y - tr.h);
        ctx.lineTo(pt.sx - tr.rx, pt.sy + tr.y);
        ctx.lineTo(pt.sx, pt.sy + tr.y + 8);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = tr.cR;
        ctx.beginPath();
        ctx.moveTo(pt.sx, pt.sy + tr.y - tr.h);
        ctx.lineTo(pt.sx + tr.rx, pt.sy + tr.y);
        ctx.lineTo(pt.sx, pt.sy + tr.y + 8);
        ctx.closePath();
        ctx.fill();
      }
    } else if (kind === "palm" || kind === "cypress") {
      // Ticino Mediterranean Cypress / Palm Tree!
      ctx.fillStyle = "#5c3d24";
      ctx.fillRect(pt.sx - 5, pt.sy - 56, 10, 58);
      if (kind === "cypress") {
        ctx.fillStyle = "#1b4332";
        ctx.beginPath();
        ctx.ellipse(pt.sx, pt.sy - 68, 16, 48, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#2d6a4f";
        ctx.beginPath();
        ctx.ellipse(pt.sx - 4, pt.sy - 72, 9, 36, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        for (let a = 0; a < 6; a++) {
          const ang = (a * Math.PI) / 3;
          ctx.strokeStyle = a % 2 === 0 ? "#2d6a4f" : "#40916c";
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(pt.sx, pt.sy - 56);
          ctx.quadraticCurveTo(pt.sx + Math.cos(ang) * 26, pt.sy - 74, pt.sx + Math.cos(ang) * 44, pt.sy - 46 + Math.sin(ang) * 14);
          ctx.stroke();
        }
      }
    } else if (kind === "umbrella_pine") {
      // Iconic Roman / Mediterranean Pinus Pinea (Tall Bare Rust-Brown Trunk + Flat Wide Umbrella Canopy!)
      ctx.fillStyle = "#6b3e26";
      ctx.fillRect(pt.sx - 5.5, pt.sy - 72, 11, 74);
      ctx.strokeStyle = "#4b2c1a"; ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(pt.sx, pt.sy - 62); ctx.lineTo(pt.sx - 18, pt.sy - 78);
      ctx.moveTo(pt.sx, pt.sy - 62); ctx.lineTo(pt.sx + 18, pt.sy - 78);
      ctx.stroke();
      ctx.fillStyle = "#1b4332";
      ctx.beginPath(); ctx.ellipse(pt.sx, pt.sy - 80, 42, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2d6a4f";
      ctx.beginPath(); ctx.ellipse(pt.sx - 6, pt.sy - 86, 36, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#40916c";
      ctx.beginPath(); ctx.ellipse(pt.sx + 6, pt.sy - 90, 22, 9, 0, 0, Math.PI * 2); ctx.fill();
    } else if (kind === "sakura" || kind === "maple" || kind === "pohutukawa") {
      // Tokyo/Seoul Cherry Blossom (Sakura), Toronto Crimson Maple, or Auckland Red-Blossom Pohutukawa!
      const sway = Math.sin((time || 0) * 0.002 + wx * 0.02) * 1.8;
      ctx.fillStyle = "#5c3d28";
      ctx.fillRect(pt.sx - 5.5, pt.sy - 52, 11, 54);
      const pal =
        kind === "sakura"
          ? ["#db2777", "#f472b6", "#fbcfe8"]
          : kind === "maple"
          ? ["#991b1b", "#dc2626", "#f97316"]
          : ["#14532d", "#166534", "#dc2626"]; // Pohutukawa green canopy bursting with NZ crimson blossoms!
      ctx.fillStyle = pal[0];
      for (const [ox, oy, r] of [[12, -55, 25], [-13, -52, 22], [1, -46, 23]]) {
        ctx.beginPath(); ctx.arc(pt.sx + ox + sway, pt.sy + oy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = pal[1];
      for (const [ox, oy, r] of [[-11, -67, 23], [10, -66, 22], [0, -76, 25]]) {
        ctx.beginPath(); ctx.arc(pt.sx + ox + sway, pt.sy + oy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = pal[2];
      for (const [ox, oy, r] of [[-14, -77, 13], [-2, -85, 14], [10, -76, 11], [6, -62, 9]]) {
        ctx.beginPath(); ctx.arc(pt.sx + ox + sway, pt.sy + oy, r, 0, Math.PI * 2); ctx.fill();
      }
    } else if (kind === "plane_tree") {
      // Iconic Shanghai (法国梧桐) / Paris / London Mottled-Bark Plane Tree with Cast-Iron Tree Grille!
      ctx.fillStyle = "#334155"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(pt.sx, pt.sy + 1, 20, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#9c8f7a";
      ctx.fillRect(pt.sx - 6, pt.sy - 56, 12, 57);
      ctx.fillStyle = "#d6cfc0";
      ctx.fillRect(pt.sx - 4, pt.sy - 44, 4, 14);
      ctx.fillRect(pt.sx + 1, pt.sy - 26, 4, 12);
      const sway = Math.sin((time || 0) * 0.0018 + wx * 0.02) * 1.5;
      ctx.fillStyle = "#2d5a27";
      for (const [ox, oy, r] of [[15, -56, 27], [-15, -54, 25], [0, -48, 25]]) {
        ctx.beginPath(); ctx.arc(pt.sx + ox + sway, pt.sy + oy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#4d7c3f";
      for (const [ox, oy, r] of [[-12, -70, 24], [12, -69, 23], [0, -79, 27]]) {
        ctx.beginPath(); ctx.arc(pt.sx + ox + sway, pt.sy + oy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#76a857";
      for (const [ox, oy, r] of [[-10, -82, 14], [4, -88, 15], [14, -78, 10]]) {
        ctx.beginPath(); ctx.arc(pt.sx + ox + sway, pt.sy + oy, r, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      // Swiss Boulevard Linden / Chestnut Tree
      const trunkGrad = ctx.createLinearGradient(pt.sx - 7, pt.sy, pt.sx + 7, pt.sy);
      trunkGrad.addColorStop(0, "#7c5838");
      trunkGrad.addColorStop(1, "#3b2616");
      ctx.fillStyle = trunkGrad;
      ctx.beginPath();
      ctx.moveTo(pt.sx - 7, pt.sy + 2);
      ctx.lineTo(pt.sx - 5, pt.sy - 54);
      ctx.lineTo(pt.sx + 5, pt.sy - 54);
      ctx.lineTo(pt.sx + 8, pt.sy + 2);
      ctx.closePath();
      ctx.fill();
      const sway = Math.sin((time || 0) * 0.0018 + wx * 0.02) * 1.6;
      ctx.fillStyle = "#1e4220";
      for (const [ox, oy, r] of [[12, -55, 26], [-13, -51, 22], [2, -45, 24]]) {
        ctx.beginPath();
        ctx.arc(pt.sx + ox + sway, pt.sy + oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#356e30";
      for (const [ox, oy, r] of [[-11, -67, 24], [10, -67, 23], [0, -76, 26]]) {
        ctx.beginPath();
        ctx.arc(pt.sx + ox + sway, pt.sy + oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#5c9942";
      for (const [ox, oy, r] of [[-14, -77, 15], [-3, -86, 16], [8, -79, 11]]) {
        ctx.beginPath();
        ctx.arc(pt.sx + ox + sway, pt.sy + oy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawSwissStreetLamp(ctx, wx, wz, camX, camZ, isNight) {
    const bPt = projectIso(wx, wz, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (bPt.sx < -60 - zp.x || bPt.sx > VIEW_W + 60 + zp.x || bPt.sy < -100 - zp.y || bPt.sy > VIEW_H + 100 + zp.y) return;
    const tPt = projectIso(wx, wz, 96, camX, camZ);
    ctx.save();
    ctx.fillStyle = "rgba(12, 16, 24, 0.28)";
    ctx.beginPath();
    ctx.ellipse(bPt.sx + 10, bPt.sy + 5, 14, 7, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(bPt.sx, bPt.sy);
    ctx.lineTo(tPt.sx, tPt.sy);
    ctx.stroke();
    // Classic European Lantern Housing
    ctx.fillStyle = isNight ? "#fef08a" : "#e2e8f0";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(tPt.sx, tPt.sy - 4, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (isNight) {
      ctx.fillStyle = "rgba(254, 240, 138, 0.22)";
      ctx.beginPath();
      ctx.arc(tPt.sx, tPt.sy - 4, 26, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSwissFlowerPlanter(ctx, wx, wz, camX, camZ) {
    drawIsoTexturedBox(ctx, wx - 16, wz - 12, 0, 32, 24, 16, {
      topMat: "alpine_grass",
      wallMat: "zurich_limestone",
      shadow: true
    }, camX, camZ);
    const fl = projectIso(wx, wz, 20, camX, camZ);
    ctx.save();
    for (const [fx, fy, col] of [[-9, 2, "#ef4444"], [0, -3, "#f8fafc"], [9, 1, "#ef4444"], [-4, 5, "#fb7185"], [5, -1, "#ef4444"]]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(fl.sx + fx, fl.sy + fy, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // --- AUTHENTIC LOCAL ARCHITECTURAL PROFILE FOR EVERY SWISS CANTON, SHANGHAI DISTRICT & GLOBAL DESTINATION! ---
  function getZoneCityProfile(zone, dist) {
    if (dist && dist.subDistrict && dist.subDistrict.profile) {
      return dist.subDistrict.profile;
    }
    const city = String(zone.city || "").toUpperCase();
    const canton = String(
      zone.canton || (window.ZCR && window.ZCR.getZoneCantonCode ? window.ZCR.getZoneCantonCode(zone) : "") || ""
    ).toUpperCase();
    const theme = String(zone.theme || "").toLowerCase();

    if (zone.isTankBattleZone) {
      return {
        id: "tank_battle",
        outerGround: "armored_steel",
        roadGround: "armored_steel",
        sidewalkMat: "masonry_wall",
        wallMat: "red_brick",
        accentWallMat: "masonry_wall",
        roofStyle: "battlement",
        roofMat: "slate_roof",
        gateStyle: "fortress",
        isFortress: true
      };
    }
    if (zone.isZombieLawnZone) {
      return {
        id: "zombie_lawn",
        outerGround: "alpine_grass",
        roadGround: "alpine_grass",
        sidewalkMat: "swiss_cobble",
        wallMat: "chalet_timber",
        accentWallMat: "zurich_limestone",
        roofStyle: "chalet",
        roofMat: "terracotta_roof",
        shutterColor: "#b91c1c",
        flowerBoxes: true,
        gateStyle: "alpine",
        isLawn: true
      };
    }
    if (zone.isSkiZone) {
      return {
        id: "ski_alps",
        outerGround: "snow_powder",
        roadGround: "snow_powder",
        sidewalkMat: "snow_powder",
        wallMat: "chalet_timber",
        accentWallMat: "zurich_limestone",
        roofStyle: "chalet",
        roofMat: "snow_powder",
        shutterColor: "#dc2626",
        gateStyle: "alpine",
        isNature: true
      };
    }
    if (zone.isNuclearPlantZone || zone.isBunkerZone || zone.isAirBaseZone || zone.isUnderground) {
      return {
        id: "industrial",
        outerGround: "armored_steel",
        roadGround: "armored_steel",
        sidewalkMat: "armored_steel",
        wallMat: "masonry_wall",
        accentWallMat: "armored_steel",
        roofStyle: "battlement",
        roofMat: "slate_roof",
        gateStyle: "fortress",
        isFortress: true
      };
    }
    if (zone.isUpperFloor) {
      return {
        id: "upper_rooftop",
        outerGround: "slate_roof",
        roadGround: "swiss_cobble",
        sidewalkMat: "armored_steel",
        wallMat: "zurich_limestone",
        accentWallMat: "modern_glass",
        roofStyle: "mansard",
        roofMat: "slate_roof",
        gateStyle: "modern",
        isCity: true
      };
    }

    // 0. DEDICATED REAL STREET-VIEW ARCHITECTURAL PROFILES FOR ALL 31 GLOBAL WORLD CITIES (WITH INTRA-CITY DISTRICT VARIATION!)
    const country = String(zone.country || "").toUpperCase();
    const subId = dist && dist.subDistrict ? String(dist.subDistrict.id || "") : "";
    if (zone.id === 24 || city === "SHANGHAI") {
      // SHANGHAI: Bund Art Deco Stone + Pudong Lujiazui Glass Supertalls + Xuhui Shikumen Red Brick!
      return { id: "shanghai_bund", landmark: "shanghai_pearl", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: "modern_glass", accentWallMat: "zurich_limestone", roofStyle: "flat", roofMat: "slate_roof", awningColor: "#0284c7", treeKind: "tree", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 124 || city === "BEIJING") {
      // BEIJING: Guomao Glass CBD vs Authentic Grey-Brick Hutong & Imperial Crimson Courtyard Eaves!
      const isCbd = subId === "guomao" || subId === "zhongguancun" || subId === "olympic";
      return { id: "beijing_imperial", landmark: "beijing_tiananmen", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: isCbd ? "modern_glass" : "beijing_hutong_grey", accentWallMat: isCbd ? "beijing_hutong_grey" : "basel_redstone", roofStyle: isCbd ? "flat" : "gable", roofMat: isCbd ? "slate_roof" : "beijing_glaze_roof", facadeStyle: isCbd ? null : "beijing_courtyard", awningColor: "#b91c1c", treeKind: "tree", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 125 || city === "HONG KONG") {
      // HONG KONG: Dense Pastel Mosaic High-Rises + Overhanging Cantonese Neon Signs & AC Units!
      const isPeak = subId === "peak";
      return { id: "hongkong_harbour", landmark: "hongkong_boc", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: isPeak ? "zurich_limestone" : "hk_pastel_mosaic", accentWallMat: "modern_glass", roofStyle: "flat", roofMat: "slate_roof", facadeStyle: isPeak ? null : "hk_neon", awningColor: "#dc2626", treeKind: "palm", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 26 || city === "TOKYO") {
      // TOKYO: Shibuya / Shinjuku Off-White Tiled Concrete Towers + Vertical Neon Kanji Blade Signs!
      const isEdo = subId === "asakusa" || subId === "ueno";
      return { id: "tokyo_shibuya", landmark: "tokyo_tower", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: isEdo ? "chalet_timber" : "tokyo_tile_concrete", accentWallMat: isEdo ? "tokyo_tile_concrete" : "modern_glass", roofStyle: isEdo ? "gable" : "flat", roofMat: isEdo ? "beijing_glaze_roof" : "slate_roof", facadeStyle: "tokyo_neon", awningColor: "#ec4899", treeKind: "tree", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 39 || city === "SEOUL") {
      // SEOUL: Exposed Granite-Brick Commercial Towers + Layered Korean Hangul Signboards!
      return { id: "seoul_metro", landmark: "seoul_tower", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: "seoul_granite_brick", accentWallMat: "modern_glass", roofStyle: "flat", roofMat: "slate_roof", facadeStyle: "seoul_neon", awningColor: "#0ea5e9", treeKind: "tree", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 25 || city === "SINGAPORE") {
      // SINGAPORE: Tropical Biophilic Sky-Garden Towers & Colorful Peranakan Shophouses!
      const isChina = subId === "chinatown" || subId === "bugis";
      return { id: "singapore_bay", landmark: "singapore_mbs", outerGround: "alpine_grass", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: isChina ? "singapore_peranakan" : "modern_glass", accentWallMat: "singapore_peranakan", roofStyle: isChina ? "gable" : "flat", roofMat: isChina ? "terracotta_roof" : "slate_roof", groundArcade: isChina, shutterColor: isChina ? "#0f766e" : null, facadeStyle: "singapore_shophouse", awningColor: "#15803d", treeKind: "palm", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 27 || city === "SYDNEY") {
      // SYDNEY: Warm Golden Sandstone Harbour Heritage + Sun-Louvered Glass CBD & Palms!
      return { id: "sydney_harbour", landmark: "sydney_opera", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "bern_sandstone", accentWallMat: "modern_glass", roofStyle: "flat", roofMat: "slate_roof", facadeStyle: "sydney_sandstone", awningColor: "#0284c7", treeKind: "palm", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 126 || city === "AUCKLAND") {
      // AUCKLAND: Waitematā Harbour Louvered Glass & Coastal Timber Waterfront!
      return { id: "auckland_harbour", landmark: "auckland_sky", outerGround: "alpine_grass", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "tokyo_tile_concrete", accentWallMat: "modern_glass", roofStyle: "flat", roofMat: "nordic_zinc_roof", facadeStyle: "sydney_sandstone", awningColor: "#0f766e", treeKind: "palm", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 130 || city === "DUBAI") {
      // DUBAI: Futuristic Champagne-Gold Reflective Glass Towers + Mashrabiya Diagrid!
      const isDeira = subId === "deira" || subId === "creek";
      return { id: "dubai_marina", landmark: "dubai_burj", outerGround: "sandstone_dirt", roadGround: "swiss_cobble", sidewalkMat: "paris_haussmann_stone", wallMat: isDeira ? "ticino_stucco" : "dubai_gold_glass", accentWallMat: isDeira ? "dubai_gold_glass" : "modern_glass", roofStyle: "flat", roofMat: "slate_roof", facadeStyle: "dubai_futuristic", awningColor: "#ca8a04", treeKind: "palm", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 131 || city === "NEW YORK") {
      // NEW YORK: Ribbed Art Deco Indiana Limestone, SoHo Cast-Iron & Red Brick with Exterior Fire Escapes!
      const isSoho = subId === "soho" || subId === "brooklyn" || subId === "harlem";
      return { id: "nyc_manhattan", landmark: "nyc_empire", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: isSoho ? "red_brick" : "nyc_soho_castiron", accentWallMat: isSoho ? "nyc_soho_castiron" : "red_brick", roofStyle: "flat", roofMat: "slate_roof", facadeStyle: "nyc_artdeco", awningColor: "#eab308", treeKind: "tree", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 37) {
      // TORONTO: Ribbed Financial Limestone + Red-Brick Distillery/Kensington Heritage!
      return { id: "toronto_downtown", landmark: "toronto_cn", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: "red_brick", accentWallMat: "nyc_soho_castiron", roofStyle: "flat", roofMat: "slate_roof", facadeStyle: "toronto_brick", awningColor: "#dc2626", treeKind: "tree", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 38) {
      // VANCOUVER: Emerald Glass Waterfront Condos, Gastown Red Brick & Pacific Evergreens!
      return { id: "vancouver_harbour", landmark: "vancouver_sails", outerGround: "alpine_grass", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: "modern_glass", accentWallMat: "red_brick", roofStyle: "flat", roofMat: "nordic_zinc_roof", facadeStyle: "sydney_sandstone", awningColor: "#0284c7", treeKind: "pine", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 21 || city === "PARIS") {
      // PARIS: Authentic Pierre de Paris Cream Limestone, Blue-Grey Zinc Mansards & Continuous Wrought-Iron Balconies! (La Défense = Glass!)
      const isDef = subId === "la_defense";
      return { id: "paris_haussmann", landmark: "paris_eiffel", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: isDef ? "modern_glass" : "paris_haussmann_stone", accentWallMat: isDef ? "tokyo_tile_concrete" : "paris_haussmann_stone", roofStyle: isDef ? "flat" : "mansard", roofMat: isDef ? "slate_roof" : "nordic_zinc_roof", groundArcade: !isDef, facadeStyle: isDef ? null : "paris_haussmann", shutterColor: isDef ? null : "#334155", awningColor: "#991b1b", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 36 || city === "LONDON") {
      // LONDON: Authentic Yellow-Buff London Stock Brick & Red Victorian Terraces + White Portland Porticoes & Bay Windows! (Canary Wharf = Glass!)
      const isMod = subId === "canary_wharf" || subId === "city_lon";
      return { id: "london_westminster", landmark: "london_bigben", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: isMod ? "modern_glass" : "london_stock_brick", accentWallMat: isMod ? "nyc_soho_castiron" : "red_brick", roofStyle: isMod ? "flat" : "mansard", roofMat: "slate_roof", groundArcade: false, facadeStyle: isMod ? null : "london_victorian", shutterColor: null, awningColor: "#b91c1c", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 35 || city === "MUNICH") {
      // MUNICH: Bavarian Butter-Cream & Pastel Altstadt Plaster, Ornate Gables & Terracotta Roofs!
      return { id: "munich_altstadt", landmark: "munich_frauenkirche", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "vienna_imperial_cream", accentWallMat: "stgallen_baroque", roofStyle: "gable", roofMat: "terracotta_roof", groundArcade: true, facadeStyle: "vienna_imperial", shutterColor: "#0284c7", flowerBoxes: true, awningColor: "#0284c7", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 113 || city === "BERLIN") {
      // BERLIN: Prussian Ribbed Sandstone Altbau & Modern Concrete-Glass Boulevards!
      const isMod = subId === "potsdamer" || subId === "alexanderplatz";
      return { id: "berlin_mitte", landmark: "berlin_brandenburg", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: isMod ? "tokyo_tile_concrete" : "nyc_soho_castiron", accentWallMat: isMod ? "modern_glass" : "vienna_imperial_cream", roofStyle: isMod ? "flat" : "mansard", roofMat: "nordic_zinc_roof", groundArcade: !isMod, facadeStyle: isMod ? null : "paris_haussmann", shutterColor: "#334155", awningColor: "#eab308", treeKind: "tree", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 123 || city === "VIENNA") {
      // VIENNA: Imperial Schönbrunn Butter-Yellow Ringstrasse Palaces & Gold Secessionist Medallions!
      const isDonau = subId === "donaucity";
      return { id: "vienna_ring", landmark: "vienna_stephansdom", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: isDonau ? "modern_glass" : "vienna_imperial_cream", accentWallMat: isDonau ? "tokyo_tile_concrete" : "paris_haussmann_stone", roofStyle: isDonau ? "flat" : "mansard", roofMat: isDonau ? "slate_roof" : "copper_roof", groundArcade: !isDonau, facadeStyle: isDonau ? null : "vienna_imperial", shutterColor: isDonau ? null : "#15803d", awningColor: "#b91c1c", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 111 || city === "ROME") {
      // ROME: Sun-Baked Burnt-Sienna & Travertine Ochre Palazzi, Classical Pilasters & Green Louvered Persiane!
      return { id: "rome_imperial", landmark: "rome_colosseum", outerGround: "swiss_cobble", roadGround: "sandstone_dirt", sidewalkMat: "swiss_cobble", wallMat: "rome_travertine_sienna", accentWallMat: "ticino_stucco", roofStyle: "gable", roofMat: "terracotta_roof", groundArcade: true, facadeStyle: "rome_palazzo", shutterColor: "#166534", awningColor: "#9a3412", treeKind: "cypress", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 112 || city === "MILAN") {
      // MILAN: Lombard Warm Ochre & Cream Palazzi + Porta Nuova Glass Towers!
      const isPn = subId === "porta_nuova";
      return { id: "milan_centro", landmark: "milan_duomo", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: isPn ? "modern_glass" : "rome_travertine_sienna", accentWallMat: isPn ? "tokyo_tile_concrete" : "paris_haussmann_stone", roofStyle: isPn ? "flat" : "gable", roofMat: isPn ? "slate_roof" : "terracotta_roof", groundArcade: !isPn, facadeStyle: isPn ? null : "rome_palazzo", shutterColor: isPn ? null : "#475569", awningColor: "#ca8a04", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 114 || city === "MADRID") {
      // MADRID: Castilian Warm Sienna & Cream Limestone + Wrought-Iron Balconies!
      return { id: "madrid_granvia", landmark: "madrid_alcala", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "rome_travertine_sienna", accentWallMat: "paris_haussmann_stone", roofStyle: "mansard", roofMat: "slate_roof", groundArcade: true, facadeStyle: "paris_haussmann", shutterColor: "#7c2d12", awningColor: "#b91c1c", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 115 || city === "BARCELONA") {
      // BARCELONA: Eixample Catalan Modernisme Ochre Stucco, Curved Balconies & Colorful Trencadís Mosaic!
      return { id: "barcelona_eixample", landmark: "barcelona_sagrada", outerGround: "swiss_cobble", roadGround: "sandstone_dirt", sidewalkMat: "swiss_cobble", wallMat: "ticino_stucco", accentWallMat: "rome_travertine_sienna", roofStyle: "gable", roofMat: "terracotta_roof", groundArcade: true, facadeStyle: "barcelona_eixample", shutterColor: "#0f766e", awningColor: "#ea580c", treeKind: "palm", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 116 || city === "LISBON") {
      // LISBON: Iconic Hand-Painted Cobalt-Blue & White Azulejo Glazed Ceramic Tile Facades & Juliet Balconies!
      return { id: "lisbon_baixa", landmark: "lisbon_belem", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "lisbon_azulejo_tile", accentWallMat: "nyhavn_pastel_plaster", roofStyle: "gable", roofMat: "terracotta_roof", groundArcade: false, facadeStyle: "lisbon_azulejo", shutterColor: "#0284c7", awningColor: "#eab308", treeKind: "palm", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 127 || city === "AMSTERDAM") {
      // AMSTERDAM: Deep Chocolate-Brown Clinker Brick Canal Houses, Stepped Gables & Hoisting Pulley Beams!
      const isZuid = subId === "zuidas";
      return { id: "amsterdam_canal", landmark: "amsterdam_gables", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "red_brick", wallMat: isZuid ? "modern_glass" : "amsterdam_dark_brick", accentWallMat: isZuid ? "tokyo_tile_concrete" : "red_brick", roofStyle: isZuid ? "flat" : "gable", roofMat: "slate_roof", facadeStyle: isZuid ? null : "amsterdam_canal", shutterColor: isZuid ? null : "#f8fafc", flowerBoxes: !isZuid, awningColor: "#0284c7", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 129 || city === "BRUSSELS") {
      // BRUSSELS: Ornate Flemish Guildhall Dark Brick & Gold-Trimmed Stepped Gables!
      return { id: "brussels_grand", landmark: "brussels_atomium", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "amsterdam_dark_brick", accentWallMat: "paris_haussmann_stone", roofStyle: "gable", roofMat: "slate_roof", groundArcade: true, facadeStyle: "brussels_guild", shutterColor: "#1e293b", awningColor: "#ca8a04", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 128 || city === "LUXEMBOURG") {
      // LUXEMBOURG: Cream Haussmann Fortress City & Kirchberg Glass!
      return { id: "luxembourg_city", landmark: "luxembourg_adolphe", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "paris_haussmann_stone", accentWallMat: "modern_glass", roofStyle: "mansard", roofMat: "nordic_zinc_roof", groundArcade: true, facadeStyle: "paris_haussmann", shutterColor: "#0284c7", awningColor: "#0284c7", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 121 || city === "DUBLIN") {
      // DUBLIN: Iconic Georgian Red-Brick Terraces, White Porticoes, Emerald Pub Fronts & Chimney Pots!
      return { id: "dublin_georgian", landmark: "dublin_spire", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "red_brick", accentWallMat: "london_stock_brick", roofStyle: "gable", roofMat: "slate_roof", groundArcade: false, facadeStyle: "dublin_georgian", shutterColor: "#15803d", awningColor: "#15803d", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 117 || city === "OSLO") {
      // OSLO: Nordic Modern Timber-Glass Bjørvika & Painted Brick Karl Johans Facades!
      return { id: "oslo_fjord", landmark: "oslo_opera", outerGround: "alpine_grass", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "nyhavn_pastel_plaster", accentWallMat: "tokyo_tile_concrete", roofStyle: "gable", roofMat: "nordic_zinc_roof", facadeStyle: "reykjavik_blikk", awningColor: "#0284c7", treeKind: "pine", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 118 || city === "STOCKHOLM") {
      // STOCKHOLM: Gamla Stan Warm Mustard-Ochre & Rust-Red Waterfront Palaces!
      return { id: "stockholm_gamlastan", landmark: "stockholm_cityhall", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "nyhavn_pastel_plaster", accentWallMat: "rome_travertine_sienna", roofStyle: "gable", roofMat: "nordic_zinc_roof", groundArcade: false, facadeStyle: "copenhagen_nyhavn", shutterColor: "#1e3a8a", awningColor: "#1d4ed8", treeKind: "pine", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 119 || city === "COPENHAGEN") {
      // COPENHAGEN: Nyhavn Vivid Colorful Merchant Townhouses, Stepped Gables & White Window Trim!
      return { id: "copenhagen_nyhavn", landmark: "copenhagen_nyhavn", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "nyhavn_pastel_plaster", accentWallMat: "red_brick", roofStyle: "gable", roofMat: "terracotta_roof", facadeStyle: "copenhagen_nyhavn", shutterColor: "#f8fafc", awningColor: "#dc2626", treeKind: "tree", gateStyle: "swiss_city", isCity: true };
    }
    if (zone.id === 120 || city === "REYKJAVÍK") {
      // REYKJAVÍK: Authentic Vivid Teal & Crimson Corrugated Iron ("Blikk") Nordic Cladding + Crisp White Windows!
      return { id: "reykjavik_nordic", landmark: "reykjavik_church", outerGround: "alpine_grass", roadGround: "swiss_cobble", sidewalkMat: "armored_steel", wallMat: "reykjavik_corrugated", accentWallMat: "nyhavn_pastel_plaster", roofStyle: "gable", roofMat: "nordic_zinc_roof", facadeStyle: "reykjavik_blikk", shutterColor: "#f8fafc", awningColor: "#0369a1", treeKind: "pine", gateStyle: "modern", isCity: true };
    }
    if (zone.id === 122 || city === "HELSINKI") {
      // HELSINKI: Stately Cream-Yellow Neoclassical Empire Facades, Copper/Zinc Roofs & Baltic Pines!
      return { id: "helsinki_empire", landmark: "helsinki_cathedral", outerGround: "swiss_cobble", roadGround: "swiss_cobble", sidewalkMat: "swiss_cobble", wallMat: "vienna_imperial_cream", accentWallMat: "paris_haussmann_stone", roofStyle: "mansard", roofMat: "nordic_zinc_roof", groundArcade: true, facadeStyle: "vienna_imperial", shutterColor: "#0f766e", awningColor: "#15803d", treeKind: "pine", gateStyle: "swiss_city", isCity: true };
    }

    // 1. ST. GALLEN (UNESCO Abbey Twin Baroque Onion Domes + Peach/Ochre Baroque Plaster + Carved Wooden Erker Bay Windows + Roter Platz!)
    if (city.includes("ST. GALLEN") || canton === "SG" || canton === "AR" || canton === "AI" || canton === "TG") {
      return {
        id: "stgallen",
        landmark: "stgallen",
        outerGround: "swiss_cobble",
        roadGround: zone.id === 61 ? "stgallen_red_plaza" : "swiss_cobble",
        sidewalkMat: "swiss_cobble",
        wallMat: "stgallen_baroque",
        accentWallMat: "zurich_limestone",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        hasErker: true,
        shutterColor: "#15803d",
        flowerBoxes: true,
        awningColor: "#b91c1c",
        gateStyle: "swiss_city",
        isCity: true
      };
    }

    // 2. ZÜRICH & KLOTEN (Neoclassical Cream Limestone Bahnhofstrasse Townhouses + Slate Mansards + Striped Boutique Awnings + Grossmünster!)
    if (city.includes("ZÜRICH") || city.includes("ZURICH") || city.includes("KLOTEN") || canton === "ZH") {
      const isTech = theme === "google" || theme === "prime_interior" || theme === "airport";
      return {
        id: isTech ? "zurich_tech" : "zurich",
        landmark: isTech ? null : "zurich",
        outerGround: "swiss_cobble",
        roadGround: "swiss_cobble",
        sidewalkMat: "swiss_cobble",
        wallMat: isTech ? "modern_glass" : "zurich_limestone",
        accentWallMat: isTech ? "zurich_limestone" : "stgallen_baroque",
        roofStyle: isTech ? "mansard" : "mansard",
        roofMat: "slate_roof",
        groundArcade: !isTech,
        shutterColor: isTech ? null : "#334155",
        flowerBoxes: !isTech,
        awningColor: isTech ? null : "#005bbb",
        gateStyle: isTech ? "modern" : "swiss_city",
        isCity: true
      };
    }

    // 3. BERN & THUN (Iconic Green-Grey Berner Sandstein + Vaulted Lauben Arcades + Zytglogge / Schloss Thun!)
    if (city.includes("BERN") || city.includes("THUN") || canton === "SO" || canton === "AG") {
      const isThun = city.includes("THUN") || zone.id === 77;
      return {
        id: isThun ? "thun" : "bern",
        landmark: isThun ? "thun" : "bern",
        outerGround: "swiss_cobble",
        roadGround: "swiss_cobble",
        sidewalkMat: "swiss_cobble",
        wallMat: "bern_sandstone",
        accentWallMat: "zurich_limestone",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        groundArcade: true,
        shutterColor: "#dc2626",
        flowerBoxes: true,
        awningColor: "#991b1b",
        gateStyle: "swiss_city",
        isCity: true
      };
    }

    // 4. BASEL (Red Rhenish Sandstone + Basler Münster Spires + Green BVB Tram!)
    if (city.includes("BASEL") || canton === "BS" || canton === "BL" || canton === "JU") {
      return {
        id: "basel",
        landmark: "basel",
        outerGround: "swiss_cobble",
        roadGround: "swiss_cobble",
        sidewalkMat: "swiss_cobble",
        wallMat: "basel_redstone",
        accentWallMat: "zurich_limestone",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        groundArcade: true,
        shutterColor: "#14532d",
        flowerBoxes: true,
        awningColor: "#15803d",
        gateStyle: "swiss_city",
        isCity: true
      };
    }

    // 5. TICINO — LUGANO / BELLINZONA / LOCARNO (Warm Italian-Swiss Saffron Stucco + Green Louvered Shutters + Cypress/Palms!)
    if (canton === "TI" || city.includes("LUGANO") || city.includes("BELLINZONA") || city.includes("MILAN") || city.includes("ROME")) {
      return {
        id: "ticino",
        landmark: "lugano",
        outerGround: "swiss_cobble",
        roadGround: "sandstone_dirt",
        sidewalkMat: "swiss_cobble",
        wallMat: "ticino_stucco",
        accentWallMat: "stgallen_baroque",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        groundArcade: true,
        shutterColor: "#166534",
        flowerBoxes: true,
        awningColor: "#c2410c",
        treeKind: "cypress",
        gateStyle: "swiss_city",
        isCity: true
      };
    }

    // 6. GENEVA / LAUSANNE / ROMANDIE (French-Swiss Limestone Haussmann Mansards + Jet d'Eau!)
    if (canton === "GE" || canton === "VD" || canton === "NE" || canton === "FR" || city.includes("GENÈVE") || city.includes("LAUSANNE") || city.includes("PARIS")) {
      return {
        id: city.includes("LAUSANNE") || canton === "VD" ? "lausanne" : "geneva",
        landmark: city.includes("GENÈVE") || canton === "GE" ? "geneva" : null,
        outerGround: "swiss_cobble",
        roadGround: "swiss_cobble",
        sidewalkMat: "swiss_cobble",
        wallMat: "zurich_limestone",
        accentWallMat: "ticino_stucco",
        roofStyle: "mansard",
        roofMat: "slate_roof",
        groundArcade: true,
        shutterColor: "#475569",
        awningColor: canton === "VD" ? "#15803d" : "#c2410c",
        gateStyle: "swiss_city",
        isCity: true
      };
    }

    // 6b. ZUG (Iconic Blue-and-White Zytturm Clock Tower + Pastel Lakeside Townhouses + Modern Light-Art Bahnhof Zug + Zugersee!)
    if (canton === "ZG" || city.includes("ZUG")) {
      return {
        id: "zug",
        landmark: "zug",
        outerGround: "swiss_cobble",
        roadGround: "swiss_cobble",
        sidewalkMat: "swiss_cobble",
        wallMat: "stgallen_baroque",
        accentWallMat: "zurich_limestone",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        groundArcade: true,
        shutterColor: "#0284c7",
        flowerBoxes: true,
        awningColor: "#0284c7",
        gateStyle: "swiss_city",
        isCity: true
      };
    }

    // 6c. LUCERNE (Iconic Calatrava Glass Station + Torbogen + Kapellbrücke & Wasserturm + Frescoed Cream-Ochre Old Town!)
    if (canton === "LU" || city.includes("LUZERN")) {
      return {
        id: "lucerne",
        landmark: "lucerne",
        outerGround: "swiss_cobble",
        roadGround: "swiss_cobble",
        sidewalkMat: "swiss_cobble",
        wallMat: "ticino_stucco",
        accentWallMat: "zurich_limestone",
        roofStyle: "gable",
        roofMat: "terracotta_roof",
        groundArcade: true,
        shutterColor: "#0369a1",
        flowerBoxes: true,
        awningColor: "#0284c7",
        gateStyle: "swiss_city",
        isCity: true
      };
    }

    // 7. ALPINE CANTONS, INTERLAKEN, HEIDIDORF, SCHWYZ, URI, CHUR & FORESTS (Timber Swiss Chalets!)
    if (
      canton === "SZ" || canton === "UR" || canton === "OW" || canton === "NW" ||
      canton === "GL" || canton === "GR" || canton === "VS" || canton === "BE" || canton === "SH" ||
      city.includes("INTERLAKEN") || city.includes("MAIENFELD") ||
      theme === "swiss_forest" || theme === "heididorf" || theme === "zoo_zurich" || theme === "alps"
    ) {
      const isMeadow = theme === "swiss_forest" || theme === "heididorf" || theme === "zoo_zurich" || theme === "alps" || zone.id === 70;
      return {
        id: "alpine_swiss",
        landmark: null,
        outerGround: isMeadow ? "alpine_grass" : "swiss_cobble",
        roadGround: isMeadow ? "sandstone_dirt" : "swiss_cobble",
        sidewalkMat: isMeadow ? "alpine_grass" : "swiss_cobble",
        wallMat: "chalet_timber",
        accentWallMat: "zurich_limestone",
        roofStyle: "chalet",
        roofMat: "terracotta_roof",
        shutterColor: "#dc2626",
        flowerBoxes: true,
        treeKind: "pine",
        gateStyle: isMeadow ? "alpine" : "swiss_city",
        isNature: isMeadow,
        isCity: !isMeadow
      };
    }

    // 8. SILICON VALLEY / SAN FRANCISCO BAY AREA (Dedicated Real California Architecture: SF Painted Ladies Victorians vs Silicon Valley Glass-Redwood Tech Campuses!)
    if (zone.id === 22 || zone.id === 23 || (zone.id >= 132 && zone.id <= 139)) {
      const isStanford = zone.id === 136;
      const isSandHill = zone.id === 135;
      const isSfVic = zone.id === 132 || zone.id === 133;
      const isSfTower = zone.id === 134;
      const isSvCampus = [23, 137, 138, 139].includes(zone.id);
      return {
        id: "modern_global",
        isBayArea: true,
        outerGround: "swiss_cobble",
        roadGround: "swiss_cobble",
        sidewalkMat: "armored_steel",
        wallMat: isStanford ? "bern_sandstone" : isSandHill ? "chalet_timber" : isSfVic ? "sf_victorian_clapboard" : isSfTower ? "nyc_soho_castiron" : "modern_glass",
        accentWallMat: isStanford ? "paris_haussmann_stone" : isSfVic ? "red_brick" : "tokyo_tile_concrete",
        roofStyle: isStanford ? "gable" : isSandHill ? "chalet" : isSfVic ? "mansard" : "flat",
        roofMat: isStanford ? "terracotta_roof" : isSandHill ? "terracotta_roof" : "slate_roof",
        groundArcade: isStanford,
        facadeStyle: isSfVic ? "sf_victorian" : isSvCampus ? "sv_campus" : isSfTower ? "nyc_artdeco" : null,
        awningColor: zone.id === 138 ? "#16a34a" : zone.id === 132 ? "#ea580c" : "#0284c7",
        treeKind: isSandHill ? "pine" : "palm",
        gateStyle: "modern",
        isCity: true
      };
    }

    // 8b. OTHER GLOBAL MODERN METROPOLISES (Airports & Modern Fallback!)
    if (
      zone.hasBart || zone.hasCaltrain ||
      country === "US" || country === "JP" || country === "SG" || country === "AE" || country === "KR" || country === "CN" || country === "HK" ||
      city.includes("SILICON") || city.includes("SAN FRANCISCO") || city.includes("PALO ALTO") ||
      theme === "google" || theme === "airport"
    ) {
      return {
        id: "modern_global",
        outerGround: "swiss_cobble",
        roadGround: "swiss_cobble",
        sidewalkMat: "armored_steel",
        wallMat: "modern_glass",
        accentWallMat: "zurich_limestone",
        roofStyle: "mansard",
        roofMat: "slate_roof",
        awningColor: "#0284c7",
        gateStyle: "modern",
        isCity: true
      };
    }

    // Default European Historic Boulevard
    return {
      id: "europe_city",
      outerGround: "swiss_cobble",
      roadGround: "swiss_cobble",
      sidewalkMat: "swiss_cobble",
      wallMat: "zurich_limestone",
      accentWallMat: "stgallen_baroque",
      roofStyle: "gable",
      roofMat: "terracotta_roof",
      groundArcade: true,
      shutterColor: "#334155",
      flowerBoxes: true,
      gateStyle: "swiss_city",
      isCity: true
    };
  }

  // --- REGIONAL ZONE BOUNDARY GATEWAYS (Swiss Boulevard Arch / Modern Arch / Alpine Timber Gate / Fortress Gate!) ---
  function drawIsoZoneBoundaryGate(ctx, side, zone, targetZone, camX, camZ, time, player, prof) {
    if (zone.isParaglideZone || zone.isAirBaseZone) return;
    const isLeft = side === "left";
    const gx = isLeft ? 48 : zone.width - 48;
    const midPt = projectIso(gx, (Z_MIN + Z_MAX) * 0.5, 40, camX, camZ);
    if (midPt.sx < -420 || midPt.sx > VIEW_W + 420) return;

    const drawTxt = window.ZCR && window.ZCR.drawCrispText;
    const drawBox = window.ZCR && window.ZCR.drawRoundedBox;
    const zShortFn = (zObj) => (window.ZCR && window.ZCR.getZoneShortName ? window.ZCR.getZoneShortName(zObj) : (zObj && zObj.shortName) || "");
    const locFn = window.ZCR && window.ZCR.locText ? window.ZCR.locText : (o) => (o && o.en) || "";

    const pillarMat =
      prof.gateStyle === "alpine"
        ? "chalet_timber"
        : prof.gateStyle === "modern"
        ? "armored_steel"
        : prof.gateStyle === "fortress"
        ? prof.wallMat
        : prof.wallMat === "basel_redstone"
        ? "basel_redstone"
        : prof.wallMat === "bern_sandstone"
        ? "bern_sandstone"
        : "zurich_limestone";

    if (!targetZone) {
      // Closed End of Street: Clean Local Architectural Terrace Wall / Hedge / Timber Fence!
      const wallX = isLeft ? -14 : zone.width - 22;
      drawIsoTexturedBox(ctx, wallX, Z_MIN - 20, 0, 34, Z_MAX - Z_MIN + 48, prof.gateStyle === "fortress" ? 96 : 56, {
        topMat: prof.gateStyle === "alpine" ? "terracotta_roof" : "swiss_cobble",
        wallMat: pillarMat,
        roofStyle: prof.gateStyle === "fortress" ? "battlement" : null,
        shadow: true
      }, camX, camZ);
      if (prof.isCity) drawSwissFlowerPlanter(ctx, isLeft ? 34 : zone.width - 36, Z_MIN + 90, camX, camZ);
      return;
    }

    const isNear = Boolean(player && Math.abs(player.x - gx) <= 145);
    const pulse = 0.55 + Math.sin(time * 0.006) * 0.28;

    // 1. Clean Shimmering Passage Zone on the Cobblestones Under the Gate!
    const gMid = projectIso(gx + (isLeft ? 10 : -10), (Z_MIN + Z_MAX) * 0.5, 2, camX, camZ);
    ctx.save();
    const portalGrad = ctx.createRadialGradient(gMid.sx, gMid.sy, 8, gMid.sx, gMid.sy, 88);
    portalGrad.addColorStop(0, `rgba(56, 189, 248, ${(0.36 * pulse).toFixed(2)})`);
    portalGrad.addColorStop(0.6, `rgba(250, 204, 21, ${(0.18 * pulse).toFixed(2)})`);
    portalGrad.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = portalGrad;
    ctx.beginPath();
    ctx.ellipse(gMid.sx, gMid.sy, 82, 40, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isNear ? "#fde047" : "rgba(125, 211, 252, 0.58)";
    ctx.lineWidth = isNear ? 2.4 : 1.6;
    ctx.beginPath();
    ctx.ellipse(gMid.sx, gMid.sy, 50 + pulse * 5, 25 + pulse * 2.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // 2. North Gate Pillar (Architectural Style Matched to the City!)
    drawIsoTexturedBox(ctx, gx - 20, Z_MIN - 38, 0, 40, 44, 132, {
      topMat: prof.roofMat || "slate_roof",
      wallMat: pillarMat,
      roofStyle: prof.gateStyle === "fortress" ? "battlement" : null,
      shadow: true
    }, camX, camZ);

    // 3. Overhead Architectural Arch Beam / Swiss Town-Gate Lintel Spanning the Street!
    drawIsoTexturedBox(ctx, gx - 14, Z_MIN + 4, 108, 28, Z_MAX - Z_MIN + 6, 24, {
      topMat: prof.roofMat || "terracotta_roof",
      wallMat: pillarMat,
      roofStyle: prof.gateStyle === "fortress" ? "battlement" : null,
      shadow: false
    }, camX, camZ);

    // 4. South Gate Pillar (auto-fades if hero approaches foreground south edge)
    const fadeSouth = Boolean(player && player.z > Z_MAX - 78 && Math.abs(player.x - gx) < 120);
    ctx.save();
    if (fadeSouth) ctx.globalAlpha = 0.34;
    drawIsoTexturedBox(ctx, gx - 20, Z_MAX + 8, 0, 40, 44, 128, {
      topMat: prof.roofMat || "slate_roof",
      wallMat: pillarMat,
      roofStyle: prof.gateStyle === "fortress" ? "battlement" : null,
      shadow: true
    }, camX, camZ);
    ctx.restore();

    // 5. Swiss Street Sign Plaque Mounted Cleanly on the Overhead Arch!
    if (drawBox && drawTxt) {
      const pPt = projectIso(gx, (Z_MIN + Z_MAX) * 0.5, 152 + (isNear ? Math.sin(time * 0.008) * 4 : 0), camX, camZ);
      const tName = zShortFn(targetZone);
      const lbl = isLeft
        ? (zone.isUpperFloor ? `◄ SKYBRIDGE: ${tName}` : zone.isUnderground ? `◄ TUNNEL: ${tName}` : `◄ ${tName}`)
        : (zone.isUpperFloor ? `SKYBRIDGE: ${tName} ►` : zone.isUnderground ? `TUNNEL: ${tName} ►` : `${tName} ►`);
      const pw = Math.min(310, Math.max(170, lbl.length * 8.2 + 34));
      const signBg = prof.gateStyle === "alpine" ? "#eab308" : isNear ? "#005bbb" : "#0f3d7a";
      const signTxtCol = prof.gateStyle === "alpine" ? "#090d16" : isNear ? "#fde047" : "#ffffff";
      drawBox(ctx, pPt.sx - pw * 0.5, pPt.sy - 17, pw, 32, 7, signBg, "#ffffff", isNear ? 2.6 : 2.0);
      drawTxt(ctx, lbl, pPt.sx, pPt.sy + 4, { size: 13, align: "center", color: signTxtCol, outline: null });
      if (isNear) {
        const hint = locFn({ en: "WALK THROUGH OR PRESS [E]", de: "DURCHGEHEN ODER [E]", zh: "穿行路口或按 [E] 进入" });
        drawTxt(ctx, hint, pPt.sx, pPt.sy + 26, { size: 10.5, align: "center", color: "#fde047" });
      }
    }
  }

  // --- MAIN TRUE 45° ISOMETRIC WORLD BASE RENDERER (Bottom-Left -> Top-Right!) ---
  function drawTrueIsoWorldBase(ctx, zone, allZones, camX, camZ, time, nearDoor, nearTransit, player) {
    const prof = getZoneCityProfile(zone);
    const env = window.ZCR && window.ZCR.game ? window.ZCR.game : null;
    const isNight = Boolean(env && env.timePhase === "night" && !zone.isUnderground && zone.theme !== "hallenbad");
    const locFn = window.ZCR && window.ZCR.locText ? window.ZCR.locText : (o) => (o && o.en) || "";

    const padSpan = 1650;
    const minW = Math.floor((camX - padSpan) / 256) * 256;
    const maxW = Math.ceil((camX + padSpan) / 256) * 256;
    const minZ = Z_MIN - 520;
    const maxZ = Z_MAX + 520;

    // 1. FULL-VIEWPORT TEXTURED 2:1 ISOMETRIC GROUND
    ctx.fillStyle = FALLBACK_COLORS[prof.outerGround] || "#8b9098";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    fillIsoGroundRect(ctx, minW, minZ, maxW - minW, maxZ - minZ, 0, prof.outerGround, camX, camZ, null, null);

    // 2. PLAYABLE STREET / ST. GALLEN ROTER PLATZ / 5-LANE LAWN / LAKE & 50M OLYMPIC POOL!
    if (zone.isZombieLawnZone) {
      fillIsoGroundRect(ctx, -120, Z_MIN - 20, 560, Z_MAX - Z_MIN + 60, 0, "swiss_cobble", camX, camZ, "rgba(244, 236, 220, 0.14)", null);
      const laneH = (Z_MAX - Z_MIN) / 5;
      const colW = 110;
      const cMin = Math.max(4, Math.floor((camX - 1100) / colW));
      const cMax = Math.min(24, Math.ceil((camX + 1100) / colW));
      for (let r = 0; r < 5; r++) {
        const rz = Z_MIN + r * laneH;
        for (let c = cMin; c < cMax; c++) {
          const tint = (r + c) % 2 === 0 ? "rgba(74, 222, 128, 0.22)" : "rgba(20, 83, 45, 0.22)";
          fillIsoGroundRect(ctx, c * colW, rz, colW, laneH, 0, "alpine_grass", camX, camZ, tint, "rgba(18, 56, 24, 0.22)");
        }
      }
      fillIsoGroundRect(ctx, 2620, Z_MIN - 20, 900, Z_MAX - Z_MIN + 80, 0, "sandstone_dirt", camX, camZ, "rgba(38, 28, 62, 0.52)", null);
    } else if (zone.hasSwimmableLake) {
      const wStart = zone.waterZStart || (zone.isIndoorPool ? 492 : 536);
      fillIsoGroundRect(ctx, minW, Z_MIN - 18, maxW - minW, wStart - Z_MIN + 18, 0, "swiss_cobble", camX, camZ, "rgba(255, 250, 238, 0.08)", null);
      fillIsoWallU(ctx, minW, wStart, -14, maxW - minW, 14, zone.isIndoorPool ? "zurich_limestone" : "masonry_wall", camX, camZ, "rgba(10, 20, 34, 0.34)");
      fillIsoGroundRect(ctx, minW, wStart, maxW - minW, maxZ - wStart, -6, "deep_water", camX, camZ, zone.isIndoorPool ? "rgba(6, 182, 212, 0.28)" : null, null);

      ctx.save();
      ctx.strokeStyle = "rgba(224, 242, 254, 0.34)";
      ctx.lineWidth = 1.6;
      const shift = Math.sin(time * 0.0025) * 24;
      for (let wz = wStart + 22; wz < Z_MAX + 80; wz += 28) {
        for (let wx = Math.floor((camX - 900) / 140) * 140; wx < camX + 900; wx += 140) {
          const pA = projectIso(wx + shift, wz, -5, camX, camZ);
          const pB = projectIso(wx + shift + 46, wz, -5, camX, camZ);
          ctx.beginPath();
          ctx.moveTo(pA.sx, pA.sy);
          ctx.lineTo(pB.sx, pB.sy);
          ctx.stroke();
        }
      }
      if (zone.isIndoorPool) {
        for (const ly of [532, 572, 612, 654]) {
          const rA = projectIso(140, ly, -4, camX, camZ);
          const rB = projectIso(zone.width - 140, ly, -4, camX, camZ);
          ctx.strokeStyle = "#ef4444";
          ctx.lineWidth = 3.5;
          ctx.setLineDash([12, 12]);
          ctx.beginPath();
          ctx.moveTo(rA.sx, rA.sy);
          ctx.lineTo(rB.sx, rB.sy);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }
      ctx.restore();
    } else {
      // Raised Swiss Granite Sidewalk Promenade (North edge along storefronts!)
      fillIsoGroundRect(ctx, minW, Z_MIN - 24, maxW - minW, 44, 2, prof.sidewalkMat, camX, camZ, "rgba(255, 252, 244, 0.14)", null);
      fillIsoWallU(ctx, minW, Z_MIN + 20, 0, maxW - minW, 4, "masonry_wall", camX, camZ, "rgba(18, 20, 26, 0.40)", null);

      // Wide Textured Main Boulevard / Plaza
      fillIsoGroundRect(ctx, minW, Z_MIN + 20, maxW - minW, Z_MAX - Z_MIN + 18, 0, prof.roadGround, camX, camZ, null, null);

      // Embedded 3D Diagonal Steel Tram Rails Running Bottom-Left -> Top-Right (Zürich, Basel, Bern, Geneva!)
      if (zone.localTram || zone.city === "ZÜRICH" || zone.city === "KLOTEN" || zone.city === "BASEL" || zone.city === "BERN" || zone.city === "GENÈVE") {
        ctx.save();
        for (const rOff of [Z_MIN + 32, Z_MIN + 54]) {
          const rA = projectIso(Math.max(-200, camX - 1200), rOff, 1, camX, camZ);
          const rB = projectIso(Math.min(zone.width + 200, camX + 1200), rOff, 1, camX, camZ);
          ctx.strokeStyle = "rgba(15, 23, 42, 0.62)";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(rA.sx, rA.sy + 1);
          ctx.lineTo(rB.sx, rB.sy + 1);
          ctx.stroke();
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(rA.sx, rA.sy);
          ctx.lineTo(rB.sx, rB.sy);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (zone.isAirBaseZone) {
        for (let rx = Math.max(0, Math.floor((camX - 1000) / 140) * 140); rx < Math.min(zone.width, camX + 1000); rx += 140) {
          fillIsoGroundRect(ctx, rx, 548, 72, 12, 1, "#f8fafc", camX, camZ, "rgba(255,255,255,0.85)");
        }
        fillIsoGroundRect(ctx, zone.jetLaunchX || 620, Z_MIN + 16, 12, Z_MAX - Z_MIN - 24, 1, "#facc15", camX, camZ);
      }
      if (zone.isTankBattleZone) {
        fillIsoGroundRect(ctx, (zone.tankDepotX || 460) + 165, Z_MIN + 16, 12, Z_MAX - Z_MIN - 24, 1, "#facc15", camX, camZ);
      }
    }

    // 3. SWISS YELLOW ZEBRA CROSSWALKS AT WALKABLE STREET EXITS
    if (zone.walkLeft !== null && zone.walkLeft !== undefined) {
      for (let zi = 0; zi < 5; zi++) {
        fillIsoGroundRect(ctx, 56, Z_MIN + 32 + zi * 46, 48, 18, 1, "#eab308", camX, camZ, "rgba(250,204,21,0.85)");
      }
    }
    if (zone.walkRight !== null && zone.walkRight !== undefined) {
      for (let zi = 0; zi < 5; zi++) {
        fillIsoGroundRect(ctx, zone.width - 104, Z_MIN + 32 + zi * 46, 48, 18, 1, "#eab308", camX, camZ, "rgba(250,204,21,0.85)");
      }
    }

    // 4. NORTH REGIONAL 3D ARCHITECTURE ROW — Drawn Far-to-Near (bMax DOWN TO bMin!) for Exact Bottom-Left->Top-Right Occlusion!
    const blockSpan = 340;
    const bMin = Math.floor((camX - 1400) / blockSpan);
    const bMax = Math.ceil((camX + 1400) / blockSpan);
    const wallFrontZ = Z_MIN - 20;

    for (let bi = bMax; bi >= bMin; bi--) {
      const bx = bi * blockSpan;
      const seed = Math.abs(bi * 7919 + (zone.id || 1) * 104729);
      const doorInBlock = (zone.doors || []).find((d) => d.x >= bx + 36 && d.x <= bx + blockSpan - 36);
      const stopInBlock = (zone.transitStops || []).find((s) => s.x >= bx + 36 && s.x <= bx + blockSpan - 36);
      const hasFeature = Boolean(doorInBlock || stopInBlock);

      // Render Iconic City Landmark Behind Avenue Every 3rd Block (Grossmünster in Zürich, Abbey in St. Gallen, Zytglogge in Bern, Münster in Basel, Jet d'Eau in Geneva, Water Tower in Lucerne!)
      if (prof.landmark && ((bi % 3) + 3) % 3 === 1 && !hasFeature) {
        drawCityLandmarkTower(ctx, prof.landmark, bx + 78, wallFrontZ - 140, camX, camZ, time);
      }

      if (prof.isLawn && bx >= 420 && bx < 2580) {
        // Botanical Lawn Defense: Trimmed Green Garden Hedge + White Picket Fence
        drawIsoTexturedBox(ctx, bx, wallFrontZ - 46, 0, blockSpan - 6, 42, 40, {
          topMat: "alpine_grass",
          wallMat: "alpine_grass",
          shadeU: "rgba(20, 83, 45, 0.20)",
          shadeV: "rgba(5, 46, 22, 0.45)",
          shadow: true
        }, camX, camZ);
        for (let px = bx + 12; px < bx + blockSpan - 12; px += 28) {
          drawIsoTexturedBox(ctx, px, wallFrontZ - 4, 0, 8, 5, 32, {
            topMat: "#ffffff",
            wallUMat: "#f8fafc",
            wallVMat: "#cbd5e1",
            shadow: false
          }, camX, camZ);
        }
        continue;
      }

      if (prof.isLawn && bx >= 2580) {
        drawIsoTexturedBox(ctx, bx, wallFrontZ - 64, 0, blockSpan - 12, 62, 66, {
          topMat: "masonry_wall",
          wallMat: "masonry_wall",
          roofStyle: "battlement",
          shadeU: "rgba(30, 27, 75, 0.28)",
          shadeV: "rgba(15, 23, 42, 0.52)",
          shadow: true
        }, camX, camZ);
        continue;
      }

      // Authentic City-Specific 3D Townhouse / Baroque House / Swiss Chalet / Glass Campus / Fortress!
      const bDepthZ = hasFeature ? 210 : 180 + (seed % 45);
      const bHeight = prof.isLawn && bx < 420
        ? 144
        : hasFeature
        ? 154
        : 136 + (seed % 48);
      const useAccent = bi % 2 !== 0;
      const bWallMat = useAccent ? prof.accentWallMat : prof.wallMat;

      drawIsoTexturedBox(ctx, bx + 4, wallFrontZ - bDepthZ, 0, blockSpan - 12, bDepthZ, bHeight, {
        topMat: prof.roofStyle === "battlement" ? "swiss_cobble" : prof.roofMat,
        wallMat: bWallMat,
        roofStyle: prof.roofStyle,
        roofMat: prof.roofMat,
        roofH: prof.roofStyle === "chalet" ? 42 : 48,
        windows: !prof.isFortress,
        groundArcade: Boolean(prof.groundArcade && !hasFeature),
        hasErker: Boolean(prof.hasErker && !hasFeature),
        shutterColor: prof.shutterColor,
        flowerBoxes: Boolean(prof.flowerBoxes),
        awningColor: !hasFeature && bi % 2 === 0 ? prof.awningColor : null,
        doorCenterX: doorInBlock ? doorInBlock.x : stopInBlock ? stopInBlock.x : null,
        isNight,
        shadow: true
      }, camX, camZ);

      // Authentic Swiss Boulevard Sidewalk Lamp & Geranium Planter Between Buildings!
      if (prof.isCity && bi % 2 === 0) {
        drawSwissStreetLamp(ctx, bx + 18, wallFrontZ + 12, camX, camZ, isNight);
      }

      // Special Landmark Plaques for Tank Battle Eagle HQ & Botanical Lawn Chalet!
      const drawTxt = window.ZCR && window.ZCR.drawCrispText;
      const drawBox = window.ZCR && window.ZCR.drawRoundedBox;
      if (zone.isTankBattleZone && bx <= 560 && bx + blockSpan >= 560 && drawBox && drawTxt) {
        const hqPt = projectIso(560, wallFrontZ + 4, bHeight - 44, camX, camZ);
        drawBox(ctx, hqPt.sx - 108, hqPt.sy - 20, 216, 34, 7, "#1e293b", "#facc15", 2.4);
        drawTxt(ctx, locFn({ en: "🦅 EAGLE HQ • TANK BATTLE", de: "🦅 ADLER-HQ • PANZERSCHLACHT", zh: "🦅 金鹰总部 • 坦克大战" }), hqPt.sx, hqPt.sy + 3, {
          size: 12, align: "center", color: "#fde047", outline: null
        });
      } else if (zone.isZombieLawnZone && bx <= 220 && bx + blockSpan >= 220 && drawBox && drawTxt) {
        const chPt = projectIso(220, wallFrontZ + 4, bHeight + 22, camX, camZ);
        drawBox(ctx, chPt.sx - 122, chPt.sy - 18, 244, 30, 7, "#15803d", "#fde047", 2.2);
        drawTxt(ctx, locFn({ en: "🏡 PROTECT THE CHALET", de: "🏡 CHALET SCHÜTZEN", zh: "🏡 守护瑞士木屋" }), chPt.sx, chPt.sy + 2, {
          size: 12.5, align: "center", color: "#ffffff", outline: null
        });
      }
    }

    // 5. CARVE 3D VAULTED ARCHED ENTRANCES FOR EVERY SHOP & STATION!
    const portalAnim = env && env.portalAnim ? env.portalAnim : null;
    const getOpenRatio = (pa) => {
      if (!pa) return 0;
      const p = Math.max(0, Math.min(1, pa.timer / Math.max(1, pa.duration || 46)));
      return pa.phase === "enter" ? Math.min(1, p * 2.2) : Math.max(0, 1 - p * 1.4);
    };
    for (const door of zone.doors || []) {
      const isAct = portalAnim && portalAnim.targetType === "shop" && Math.abs(portalAnim.doorX - door.x) <= 14;
      drawIsoArchedEntrance(ctx, door.x, wallFrontZ, 82, 90, {
        label: door.label,
        badgeColor: door.awning || "#7c2d12",
        openRatio: isAct ? getOpenRatio(portalAnim) : 0,
        isNear: Boolean(nearDoor && nearDoor.shopId === door.shopId && !portalAnim),
        prompt: "▲ ENTER [E]",
        time
      }, camX, camZ);
    }
    for (const stop of zone.transitStops || []) {
      const modeInfo = window.ZCR && window.ZCR.TRANSIT_MODES && window.ZCR.TRANSIT_MODES[stop.mode];
      const isAct = portalAnim && portalAnim.targetType === "station" && Math.abs(portalAnim.doorX - stop.x) <= 16;
      drawIsoArchedEntrance(ctx, stop.x, wallFrontZ, 94, 96, {
        label: stop.label,
        badgeColor: (modeInfo && modeInfo.badgeColor) || "#005bbb",
        doorColor: "rgba(30, 64, 108, 0.85)",
        openRatio: isAct ? getOpenRatio(portalAnim) : 0,
        isNear: Boolean(nearTransit && Math.abs(nearTransit.x - stop.x) < 12 && !portalAnim),
        prompt: "🚆 BOARD [E]",
        time
      }, camX, camZ);
    }

    // 6. REGIONAL ZONE BOUNDARY GATEWAYS AT TOP-RIGHT (walkRight) & BOTTOM-LEFT (walkLeft) EXITS!
    // Draw far (right/top-right) gate first, then near (left/bottom-left) gate!
    const rightTarget = zone.walkRight !== null && zone.walkRight !== undefined ? allZones[zone.walkRight] : null;
    const leftTarget = zone.walkLeft !== null && zone.walkLeft !== undefined ? allZones[zone.walkLeft] : null;
    drawIsoZoneBoundaryGate(ctx, "right", zone, rightTarget, camX, camZ, time, player, prof);
    drawIsoZoneBoundaryGate(ctx, "left", zone, leftTarget, camX, camZ, time, player, prof);

    // 7. PARKED FREE BATTLE TANK / PANZER 87 ON GROUND PLANE (Zones 71 & 140)
    const drawTxt = window.ZCR && window.ZCR.drawCrispText;
    const drawBox = window.ZCR && window.ZCR.drawRoundedBox;
    if ((zone.isTankBattleZone || zone.isNuclearPlantZone) && player && !player.inTank && window.ZCR.drawSwissPlayerTank) {
      const parkedX =
        player.parkedTank && player.parkedTank.zoneId === zone.id
          ? player.parkedTank.x
          : zone.tankDepotX || (zone.isTankBattleZone ? 460 : 600);
      const parkedZ = player.parkedTank && player.parkedTank.zoneId === zone.id ? player.parkedTank.z : 520;
      const pt = projectIso(parkedX, parkedZ, 0, camX, camZ);
      if (pt.sx > -220 && pt.sx < VIEW_W + 220) {
        window.ZCR.drawSwissPlayerTank(
          ctx,
          {
            facing: 1,
            isParkedTank: true,
            tankHp: player.tankHp || (zone.isTankBattleZone ? 750 : 650),
            tankMaxHp: player.tankMaxHp || (zone.isTankBattleZone ? 750 : 650),
            tankBarrelPitch: 0,
            tankRecoil: 0
          },
          pt.sx,
          pt.sy - 4,
          pt.sy,
          time
        );
        if (drawBox && drawTxt) {
          const bobT = Math.sin(time * 0.009) * 4;
          const tMsg = zone.isTankBattleZone
            ? locFn({
                en: "🛡️ FREE BATTLE TANK — [E / F] OR ROLL ►",
                de: "🛡️ GRATIS PANZER — [E / F] ODER VOR ►",
                zh: "🛡️ 免费坦克 — [E / F] 或向右出击 ►"
              })
            : "🛡️ SWISS PANZER 87 — [E / F] TO DRIVE!";
          drawBox(ctx, pt.sx - 155, pt.sy - 114 + bobT, 310, 34, 8, "#15803d", "#fde047", 2.2);
          drawTxt(ctx, tMsg, pt.sx, pt.sy - 92 + bobT, { size: 12, align: "center", color: "#ffffff", outline: null });
        }
      }
    }
  }

  // --- AUTHENTIC LOCAL SOUTH FOREGROUND FRAMING (Swiss Boulevard Trees, Flower Planters, Streetlamps — Fortress Parapets ONLY in Fortresses!) ---
  function drawTrueIsoForegroundFrame(ctx, zone, player, camX, camZ, time) {
    if (zone.hasSwimmableLake || zone.isParaglideZone || zone.isAirBaseZone) return;
    const prof = getZoneCityProfile(zone);
    const env = window.ZCR && window.ZCR.game ? window.ZCR.game : null;
    const isNight = Boolean(env && env.timePhase === "night" && !zone.isUnderground);
    const frontZ = Z_MAX + 30;
    const segSpan = 420;
    const sMin = Math.floor((camX - 1100) / segSpan);
    const sMax = Math.ceil((camX + 1100) / segSpan);

    // Draw Far-to-Near (sMax DOWN TO sMin)
    for (let si = sMax; si >= sMin; si--) {
      const sxWorld = si * segSpan;
      if (si % 2 === 0) continue;
      const nearHero = Boolean(player && player.z > Z_MAX - 62 && Math.abs(player.x - (sxWorld + 80)) < 160);
      ctx.save();
      if (nearHero) ctx.globalAlpha = 0.30;
      if (prof.isFortress) {
        drawIsoTexturedBox(ctx, sxWorld, frontZ, 0, 155, 48, 46, {
          topMat: "swiss_cobble",
          wallMat: prof.accentWallMat,
          roofStyle: "battlement",
          shadow: true
        }, camX, camZ);
      } else if (prof.isNature || prof.isLawn) {
        drawIsoTree3D(ctx, sxWorld + 75, frontZ + 22, prof.treeKind || "pine", camX, camZ, time);
      } else {
        // Authentic Swiss Boulevard Linden/Cypress Tree + Geranium Planter + Streetlamp Along South Curb!
        drawSwissFlowerPlanter(ctx, sxWorld + 30, frontZ + 12, camX, camZ);
        drawIsoTree3D(ctx, sxWorld + 110, frontZ + 24, prof.treeKind || "tree", camX, camZ, time);
        drawSwissStreetLamp(ctx, sxWorld + 185, frontZ + 12, camX, camZ, isNight);
      }
      ctx.restore();
    }
  }

  // --- NATIVE TRUE 3D ISOMETRIC STREET OBJECT RENDERERS ---
  function drawIsoPlatform3D(ctx, plat, camX, camZ) {
    const mat = plat.style === "steel_block" ? "armored_steel" : plat.style === "wood" ? "chalet_timber" : "zurich_limestone";
    const topMat = plat.style === "steel_block" ? "armored_steel" : "swiss_cobble";
    drawIsoTexturedBox(ctx, plat.x - plat.w * 0.5, plat.z - 22, 0, plat.w, 44, plat.height || 52, {
      topMat,
      wallMat: mat,
      shadow: true
    }, camX, camZ);
  }

  function drawIsoCrate3D(ctx, cr, camX, camZ) {
    const isBrick = cr.kind === "brick_wall";
    const w = isBrick ? 44 : 34;
    const d = isBrick ? 30 : 26;
    const h = isBrick ? 44 : 34;
    const hpRatio = Math.max(0.25, (cr.hp || 16) / Math.max(1, cr.maxHp || cr.hp || 16));
    const drawH = isBrick ? Math.round(h * (0.45 + 0.55 * hpRatio)) : h;
    drawIsoTexturedBox(ctx, cr.x - w * 0.5, cr.z - d * 0.5, cr.y || 0, w, d, drawH, {
      topMat: isBrick ? "red_brick" : "chalet_timber",
      wallMat: isBrick ? "red_brick" : "chalet_timber",
      shadow: true
    }, camX, camZ);
  }

  function drawIsoMysteryBox3D(ctx, mb, camX, camZ, time, isNear = false) {
    const isAerial = Boolean(mb.floating || (mb.y || 0) > 10);
    const bob = mb.opened || !isAerial ? 0 : Math.sin(time * 0.008 + (mb.x || 0) * 0.02) * 3;
    const wy = (mb.y || 0) + (mb.bonkOffset || 0) + bob;
    const colTop = mb.opened ? "#64748b" : "#fde047";
    const colU = mb.opened ? "#475569" : "#d97706";
    const colV = mb.opened ? "#334155" : "#92400e";
    if (!mb.opened && !isAerial) {
      // Crisp grounded golden ring pad so the Serendipity Box is clearly planted ON THE GROUND & easy to spot/hit!
      const pad = projectIso(mb.x, mb.z, 1.2, camX, camZ);
      ctx.save();
      ctx.strokeStyle = `rgba(250, 204, 21, ${(isNear ? 0.95 : 0.55 + Math.sin((time || 0) * 0.008) * 0.30).toFixed(2)})`;
      ctx.lineWidth = isNear ? 3.2 : 2.4;
      ctx.beginPath();
      ctx.ellipse(pad.sx, pad.sy, isNear ? 32 : 28, isNear ? 16 : 14, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    drawIsoTexturedBox(ctx, mb.x - 19, mb.z - 16, wy, 38, 32, 36, {
      topMat: colTop,
      wallUMat: colU,
      wallVMat: colV,
      shadow: wy <= 10
    }, camX, camZ);
    if (!mb.opened && window.ZCR && window.ZCR.drawCrispText) {
      const qPt = projectIso(mb.x, mb.z + 16, wy + 16, camX, camZ);
      window.ZCR.drawCrispText(ctx, "?", qPt.sx, qPt.sy + 6, { size: 20, align: "center", color: "#ffffff" });
      if (isNear && window.ZCR.drawRoundedBox) {
        const prPt = projectIso(mb.x, mb.z, wy + 52 + Math.sin((time || 0) * 0.01) * 3, camX, camZ);
        window.ZCR.drawRoundedBox(ctx, prPt.sx - 64, prPt.sy - 11, 128, 20, 6, "rgba(15, 23, 42, 0.92)", "#fde047", 1.8);
        window.ZCR.drawCrispText(ctx, "[J/K] HIT • [E] OPEN", prPt.sx, prPt.sy + 3, {
          size: 9.8,
          align: "center",
          family: window.ZCR.FONT_MONO,
          color: "#fde047",
          outline: null
        });
      }
    }
  }

  function drawIsoChest3D(ctx, ch, camX, camZ) {
    drawIsoTexturedBox(ctx, ch.x - 20, ch.z - 14, ch.y || 0, 40, 28, ch.opened ? 18 : 28, {
      topMat: ch.opened ? "#451a03" : "#eab308",
      wallUMat: "#78350f",
      wallVMat: "#451a03",
      shadow: true
    }, camX, camZ);
  }

  function drawIsoVerticalPortal3D(ctx, vp, camX, camZ, isNear, time) {
    const isUp = vp.dir === "up";
    const baseY = vp.isOpenWorldSidewalk ? 4.3 : 0.4;
    const pulse = 0.55 + Math.abs(Math.sin((time || 0) * 0.006)) * 0.45;
    if (isUp) {
      // 3D Stone Staircase Leading Up-Right anchored flush onto the sidewalk/ground level!
      for (let st = 4; st >= 0; st--) {
        drawIsoTexturedBox(ctx, vp.x - 22 + st * 9, vp.z - 18, baseY + st * 10, 12, 36, 12, {
          topMat: "swiss_cobble",
          wallMat: "zurich_limestone",
          shadow: st === 0
        }, camX, camZ);
      }
    } else if (vp.style === "manhole") {
      // 100% FLUSH GROUND-LEVEL STREET MANHOLE / SUBTERRANEAN HATCH (Zero raised protruding box!)
      fillIsoGroundRect(ctx, vp.x - 26, vp.z - 22, 52, 44, baseY + 0.08, "#334155", camX, camZ, null, "#64748b");
      const cPt = projectIso(vp.x, vp.z, baseY + 0.25, camX, camZ);
      ctx.save();
      // Flush cast-iron collar ring lying flat on pavement
      ctx.fillStyle = "#475569";
      ctx.strokeStyle = isNear ? "#facc15" : "#1e293b";
      ctx.lineWidth = isNear ? 2.4 : 1.8;
      ctx.beginPath();
      ctx.ellipse(cPt.sx, cPt.sy, 22, 12.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Recessed dark circular tunnel shaft descending flush into ground
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.ellipse(cPt.sx, cPt.sy, 17, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(250, 204, 21, ${(0.16 + pulse * 0.18).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(cPt.sx, cPt.sy + 1, 13, 6.8, 0, 0, Math.PI * 2);
      ctx.fill();
      // Descending steel shaft rungs visible inside the flush ground opening
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cPt.sx - 6, cPt.sy - 6);
      ctx.lineTo(cPt.sx - 6, cPt.sy + 6);
      ctx.moveTo(cPt.sx + 6, cPt.sy - 6);
      ctx.lineTo(cPt.sx + 6, cPt.sy + 6);
      ctx.stroke();
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.0;
      for (const ry of [-4, 0, 4]) {
        ctx.beginPath();
        ctx.moveTo(cPt.sx - 5.5, cPt.sy + ry);
        ctx.lineTo(cPt.sx + 5.5, cPt.sy + ry);
        ctx.stroke();
      }
      // Heavy ribbed iron hatch cover resting flat on pavement right beside the shaft
      const lidPt = projectIso(vp.x + 28, vp.z - 6, baseY + 0.35, camX, camZ);
      ctx.fillStyle = "#64748b";
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(lidPt.sx, lidPt.sy, 13, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else {
      // 100% FLUSH GROUND-LEVEL RECESSED SUBWAY / VAULT / TUNNEL STAIRWELL (Embedded flat into sidewalk — NO raised box!)
      fillIsoGroundRect(ctx, vp.x - 30, vp.z - 22, 60, 44, baseY + 0.08, "#94a3b8", camX, camZ, null, "#334155");
      // Recessed dark stairwell pit cut flush into the ground surface
      fillIsoGroundRect(ctx, vp.x - 24, vp.z - 17, 48, 34, baseY + 0.22, "#090d16", camX, camZ, null, isNear ? "#facc15" : "#475569");
      // 5 crisp descending stone steps stepping downward from the flush open South approach into subterranean glow!
      const stepCols = ["#cbd5e1", "#94a3b8", "#64748b", "#334155", "#1e293b"];
      for (let si = 0; si < 5; si++) {
        const sx0 = vp.x - 21 + si * 1.5;
        const sw = 42 - si * 3;
        const sz0 = vp.z + 11 - si * 6.2;
        fillIsoGroundRect(ctx, sx0, sz0, sw, 5.2, baseY + 0.3, stepCols[si], camX, camZ, null, "#0f172a");
      }
      // Subtle warm subterranean light rising out of the recessed stairwell mouth
      fillIsoGroundRect(ctx, vp.x - 16, vp.z - 15, 32, 12, baseY + 0.34, `rgba(250, 204, 21, ${(0.14 + pulse * 0.14).toFixed(2)})`, camX, camZ, null, null);
      // Slim low metallic safety guardrails ONLY on West, North & East edges — South entry stays 100% flush open!
      const drawRailLine = (ax, az, bx, bz, h) => {
        const pA = projectIso(ax, az, baseY + h, camX, camZ);
        const pB = projectIso(bx, bz, baseY + h, camX, camZ);
        ctx.beginPath();
        ctx.moveTo(pA.sx, pA.sy);
        ctx.lineTo(pB.sx, pB.sy);
        ctx.stroke();
      };
      const drawRailPost = (px, pz, h) => {
        const bPt = projectIso(px, pz, baseY + 0.2, camX, camZ);
        const tPt = projectIso(px, pz, baseY + h, camX, camZ);
        ctx.beginPath();
        ctx.moveTo(bPt.sx, bPt.sy);
        ctx.lineTo(tPt.sx, tPt.sy);
        ctx.stroke();
      };
      ctx.save();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2.0;
      const railH = 10;
      drawRailLine(vp.x - 27, vp.z - 19, vp.x + 27, vp.z - 19, railH); // North back rail
      drawRailLine(vp.x - 27, vp.z - 19, vp.x - 27, vp.z + 17, railH); // West side rail
      drawRailLine(vp.x + 27, vp.z - 19, vp.x + 27, vp.z + 17, railH); // East side rail
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.8;
      for (const [rx, rz] of [
        [vp.x - 27, vp.z - 19],
        [vp.x, vp.z - 19],
        [vp.x + 27, vp.z - 19],
        [vp.x - 27, vp.z + 17],
        [vp.x + 27, vp.z + 17]
      ]) {
        drawRailPost(rx, rz, railH);
      }
      ctx.restore();
    }
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const bob = isNear ? Math.sin((time || 0) * 0.01) * 4 : 0;
      const pt = projectIso(vp.x, vp.z, baseY + (isUp ? 68 : 30) + bob, camX, camZ);
      const lbl = vp.label || (isUp ? "▲ 2F STAIRS [E]" : "▼ B1 SUBWAY [E]");
      const bw = Math.max(115, lbl.length * 7.6 + 22);
      window.ZCR.drawRoundedBox(ctx, pt.sx - bw * 0.5, pt.sy - 14, bw, 25, 6, isNear ? "#facc15" : (isUp ? "#0369a1" : "#92400e"), "#090d16", 2);
      window.ZCR.drawCrispText(ctx, lbl, pt.sx, pt.sy + 3, {
        size: 11.5,
        align: "center",
        color: isNear ? "#090d16" : "#ffffff",
        outline: null
      });
    }
  }

  // --- TRUE 3D FACETED SNOW-CAPPED SWISS ALPINE MOUNTAIN PEAK & MASSIF RENDERER ---
  // Works identically in BOTH 45° 3D Isometric View and Classic 2.5D Front View via projectIso()!
  function drawIsoMountainPeak3D(ctx, wx, wz, baseW, baseD, peakH, opts, camX, camZ, time) {
    const o = opts || {};
    const style = o.style || "alpine"; // "matterhorn" | "jungfrau" | "pilatus" | "santis" | "jura" | "alpine"
    const cPt = projectIso(wx, wz, peakH * 0.4, camX, camZ);
    const zp = getZoomCullPad();
    const cullR = Math.max(baseW, baseD * ISO_V_STRETCH, peakH) * 1.9 + 260;
    if (cPt.sx < -cullR - zp.x || cPt.sx > VIEW_W + cullR + zp.x || cPt.sy < -cullR - zp.y || cPt.sy > VIEW_H + cullR + zp.y) return;

    const isNight = Boolean(o.isNight);
    const drawSinglePeak = (px, pz, rx, rz, h, topShiftX, topShiftZ, cfg) => {
      const pW = projectIso(px - rx, pz + rz * 0.12, 0, camX, camZ);
      const pS = projectIso(px + rx * 0.04, pz + rz, 0, camX, camZ);
      const pE = projectIso(px + rx, pz - rz * 0.08, 0, camX, camZ);
      const pN = projectIso(px - rx * 0.08, pz - rz, 0, camX, camZ);
      const pTop = projectIso(px + topShiftX, pz + topShiftZ, h, camX, camZ);
      const pSh = projectIso(px + rx + h * 0.42, pz + rz * 0.72 + h * 0.22, 0, camX, camZ);

      ctx.save();
      // 1. Directional Ground Cast Shadow across the valley/meadow
      ctx.fillStyle = isNight ? "rgba(6, 10, 22, 0.34)" : "rgba(15, 23, 42, 0.22)";
      ctx.beginPath();
      ctx.moveTo(pS.sx, pS.sy);
      ctx.lineTo(pE.sx, pE.sy);
      ctx.lineTo(pSh.sx, pSh.sy);
      ctx.closePath();
      ctx.fill();

      // 2. Shaded West / North-West Granite Facet (Cool Deep Alpine Slate)
      ctx.fillStyle = cfg.rockDark;
      ctx.beginPath();
      ctx.moveTo(pN.sx, pN.sy);
      ctx.lineTo(pW.sx, pW.sy);
      ctx.lineTo(pS.sx, pS.sy);
      ctx.lineTo(pTop.sx, pTop.sy);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(15, 23, 42, 0.42)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // 3. Sunlit South-East Granite Facet (Warm Sunlit Swiss Granite / Limestone)
      ctx.fillStyle = cfg.rockLit;
      ctx.beginPath();
      ctx.moveTo(pS.sx, pS.sy);
      ctx.lineTo(pE.sx, pE.sy);
      ctx.lineTo(pN.sx, pN.sy);
      ctx.lineTo(pTop.sx, pTop.sy);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(15, 23, 42, 0.36)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Secondary Rock Strata & Ridge Buttress Lines for chiseled 3D relief
      const midW = projectIso(px - rx * 0.46 + topShiftX * 0.48, pz + rz * 0.42 + topShiftZ * 0.48, h * 0.44, camX, camZ);
      const midE = projectIso(px + rx * 0.46 + topShiftX * 0.48, pz + rz * 0.36 + topShiftZ * 0.48, h * 0.46, camX, camZ);
      ctx.strokeStyle = "rgba(15, 23, 42, 0.24)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pTop.sx, pTop.sy);
      ctx.lineTo(midW.sx, midW.sy);
      ctx.moveTo(pTop.sx, pTop.sy);
      ctx.lineTo(midE.sx, midE.sy);
      ctx.stroke();

      // 4. Jagged Snow-Capped Glacial Summit (skip heavy snow on low green Jura hills)
      if (!cfg.noSnow) {
        const snowFrac = cfg.snowFrac || 0.46;
        const lerpPt = (a, b, t) => ({ sx: a.sx + (b.sx - a.sx) * t, sy: a.sy + (b.sy - a.sy) * t });
        const sW = lerpPt(pTop, pW, snowFrac);
        const sSW = lerpPt(pTop, { sx: (pW.sx + pS.sx) * 0.5, sy: (pW.sy + pS.sy) * 0.5 }, snowFrac + 0.13);
        const sS = lerpPt(pTop, pS, snowFrac - 0.04);
        const sSE = lerpPt(pTop, { sx: (pS.sx + pE.sx) * 0.5, sy: (pS.sy + pE.sy) * 0.5 }, snowFrac + 0.14);
        const sE = lerpPt(pTop, pE, snowFrac + 0.02);
        const sN = lerpPt(pTop, pN, snowFrac);

        // Shaded Glacial Blue-White West Snow Cap
        ctx.fillStyle = cfg.snowShade;
        ctx.beginPath();
        ctx.moveTo(pTop.sx, pTop.sy);
        ctx.lineTo(sN.sx, sN.sy);
        ctx.lineTo(sW.sx, sW.sy);
        ctx.lineTo(sSW.sx, sSW.sy);
        ctx.lineTo(sS.sx, sS.sy);
        ctx.closePath();
        ctx.fill();

        // Sunlit Pure Alpine White East Snow Cap
        ctx.fillStyle = cfg.snowLit;
        ctx.beginPath();
        ctx.moveTo(pTop.sx, pTop.sy);
        ctx.lineTo(sS.sx, sS.sy);
        ctx.lineTo(sSE.sx, sSE.sy);
        ctx.lineTo(sE.sx, sE.sy);
        ctx.lineTo(sN.sx, sN.sy);
        ctx.closePath();
        ctx.fill();

        // Crisp Glacial Ice Crevasse Rim Highlight
        ctx.strokeStyle = isNight ? "rgba(125, 211, 252, 0.55)" : "rgba(255, 255, 255, 0.92)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(pTop.sx, pTop.sy);
        ctx.lineTo(sS.sx, sS.sy);
        ctx.stroke();

        // Gently Drifting Summit Snow Banner / Alpine Cloud Wisp
        if (h >= 185) {
          const drift = Math.sin((time || 0) * 0.0014 + px * 0.01) * 14;
          ctx.fillStyle = isNight ? "rgba(186, 230, 253, 0.22)" : "rgba(255, 255, 255, 0.52)";
          ctx.beginPath();
          ctx.ellipse(pTop.sx + 28 + drift, pTop.sy + 8, 34, 8, -0.14, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Lush Forested Jura Ridge Crest
        const crS = { sx: (pTop.sx + pS.sx) * 0.5, sy: (pTop.sy + pS.sy) * 0.5 };
        ctx.fillStyle = isNight ? "#1b4332" : "#3a7d44";
        ctx.beginPath();
        ctx.moveTo(pTop.sx, pTop.sy);
        ctx.lineTo(crS.sx, crS.sy);
        ctx.lineTo((pTop.sx + pE.sx) * 0.5, (pTop.sy + pE.sy) * 0.5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      return pTop;
    };

    const alpineCfg = {
      rockDark: isNight ? "#1e293b" : "#3b4758",
      rockLit: isNight ? "#334155" : "#6b798c",
      snowShade: isNight ? "#94a3b8" : "#cbd5e1",
      snowLit: isNight ? "#cbd5e1" : "#f8fafc",
      snowFrac: 0.48
    };

    let mainTop;
    if (style === "matterhorn") {
      // Iconic Hooked Matterhorn Horn (4,478m) + flanking shoulder crag!
      drawSinglePeak(wx - baseW * 0.34, wz + baseD * 0.06, baseW * 0.34, baseD * 0.38, peakH * 0.52, -10, 0, alpineCfg);
      mainTop = drawSinglePeak(wx, wz, baseW * 0.52, baseD * 0.52, peakH, -baseW * 0.14, -8, {
        ...alpineCfg,
        rockDark: isNight ? "#172033" : "#2f3a4a",
        rockLit: isNight ? "#334155" : "#5c687a",
        snowFrac: 0.44
      });
    } else if (style === "jungfrau") {
      // Iconic Bernese Oberland Triple Massif: Eiger (left) • Mönch (center) • Jungfrau (right)!
      drawSinglePeak(wx - baseW * 0.38, wz + baseD * 0.05, baseW * 0.36, baseD * 0.46, peakH * 0.80, -8, -4, { ...alpineCfg, snowFrac: 0.50 });
      drawSinglePeak(wx + baseW * 0.36, wz + baseD * 0.04, baseW * 0.38, baseD * 0.46, peakH * 0.88, 10, -4, { ...alpineCfg, snowFrac: 0.56 });
      mainTop = drawSinglePeak(wx, wz, baseW * 0.42, baseD * 0.52, peakH, 0, -6, { ...alpineCfg, snowFrac: 0.58 });
    } else if (style === "pilatus") {
      // Jagged Multi-Tooth Limestone Massif (Pilatus / Rigi)!
      drawSinglePeak(wx - baseW * 0.34, wz + 6, baseW * 0.34, baseD * 0.42, peakH * 0.78, -14, 0, { ...alpineCfg, snowFrac: 0.34 });
      drawSinglePeak(wx + baseW * 0.30, wz + 4, baseW * 0.32, baseD * 0.40, peakH * 0.74, 14, 0, { ...alpineCfg, snowFrac: 0.34 });
      mainTop = drawSinglePeak(wx, wz, baseW * 0.38, baseD * 0.46, peakH, 2, -4, { ...alpineCfg, snowFrac: 0.38 });
    } else if (style === "santis") {
      // Steep Alpstein Peak Crowned with the Red-and-White Säntis Broadcast Tower!
      drawSinglePeak(wx - baseW * 0.32, wz + 8, baseW * 0.30, baseD * 0.38, peakH * 0.66, -6, 0, alpineCfg);
      mainTop = drawSinglePeak(wx, wz, baseW * 0.44, baseD * 0.46, peakH, 0, -4, { ...alpineCfg, snowFrac: 0.52 });
      ctx.save();
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(mainTop.sx, mainTop.sy);
      ctx.lineTo(mainTop.sx, mainTop.sy - 36);
      ctx.stroke();
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 4;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(mainTop.sx, mainTop.sy - 4);
      ctx.lineTo(mainTop.sx, mainTop.sy - 36);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(mainTop.sx, mainTop.sy - 38, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (style === "bay_hills" || style === "bay_redwood") {
      // Authentic California Golden Rolling Coastal Hills (Marin Headlands / East Bay / Stanford Foothills) & Santa Cruz Redwood Ridges!
      const caCfg =
        style === "bay_redwood"
          ? { rockDark: isNight ? "#163022" : "#1f4d2e", rockLit: isNight ? "#224a34" : "#356e40", noSnow: true }
          : { rockDark: isNight ? "#3f3722" : "#87743c", rockLit: isNight ? "#594e31" : "#bfa65e", noSnow: true };
      drawSinglePeak(wx - baseW * 0.32, wz + 6, baseW * 0.40, baseD * 0.48, peakH * 0.72, -6, 0, caCfg);
      mainTop = drawSinglePeak(wx + baseW * 0.14, wz, baseW * 0.48, baseD * 0.52, peakH * 0.90, 8, 0, caCfg);
    } else if (style === "jura") {
      const juraCfg = {
        rockDark: isNight ? "#1b3a2b" : "#2e5c37",
        rockLit: isNight ? "#274e39" : "#4b8347",
        noSnow: true
      };
      drawSinglePeak(wx - baseW * 0.30, wz + 6, baseW * 0.38, baseD * 0.46, peakH * 0.76, -4, 0, juraCfg);
      mainTop = drawSinglePeak(wx + baseW * 0.14, wz, baseW * 0.46, baseD * 0.50, peakH, 6, 0, juraCfg);
    } else {
      // Twin-Peak Snow-Capped Swiss Alps Massif!
      drawSinglePeak(wx - baseW * 0.30, wz + 8, baseW * 0.34, baseD * 0.42, peakH * 0.72, -8, 0, alpineCfg);
      mainTop = drawSinglePeak(wx + baseW * 0.10, wz, baseW * 0.44, baseD * 0.48, peakH, 6, -4, alpineCfg);
    }

    if (o.label && mainTop && window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const lbl = o.label;
      const bw = Math.max(124, lbl.length * 6.8 + 20);
      const ly = mainTop.sy - (style === "santis" ? 56 : 24);
      if (mainTop.sx > -140 - zp.x && mainTop.sx < VIEW_W + 140 + zp.x && ly > -40 - zp.y && ly < VIEW_H + 40 + zp.y) {
        window.ZCR.drawRoundedBox(ctx, mainTop.sx - bw * 0.5, ly - 11, bw, 20, 6, "rgba(15, 23, 42, 0.78)", "#e2e8f0", 1.3);
        window.ZCR.drawCrispText(ctx, lbl, mainTop.sx, ly + 3, {
          size: 10.2,
          align: "center",
          family: window.ZCR.FONT_MONO,
          color: "#f8fafc",
          outline: null
        });
      }
    }
  }

  // --- 3D TIMBER LAKE / RIVER / HARBOR FERRY PIER & ANIMATED PADDLE STEAMER / SAILBOAT (WITH AUTHENTIC LOCAL COUNTRY FLAG!) ---
  function drawIsoSwissLakePierAndBoat3D(ctx, pierX, pierZ, boatCenterX, boatZ, opts, camX, camZ, time) {
    const o = opts || {};
    const countryCode = o.countryCode || "CH";
    const refX = typeof pierX === "number" ? pierX : boatCenterX;
    const refZ = typeof pierZ === "number" ? pierZ : boatZ;
    if (typeof refX !== "number" || typeof refZ !== "number") return;
    const cPt = projectIso(refX, refZ, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -420 - zp.x || cPt.sx > VIEW_W + 420 + zp.x || cPt.sy < -260 - zp.y || cPt.sy > VIEW_H + 260 + zp.y) return;

    // 1. 3D Wooden Waterfront Ferry Pier jutting south from the quay wall (if pierX provided)
    if (typeof pierX === "number" && typeof pierZ === "number") {
      // Wooden pilings anchored into water
      for (const [px, pz] of [[pierX - 24, pierZ + 76], [pierX + 24, pierZ + 76], [pierX - 24, pierZ + 38], [pierX + 24, pierZ + 38]]) {
        drawIsoTexturedBox(ctx, px - 4, pz - 4, -8, 8, 8, 22, { topMat: "#92400e", wallMat: "#78350f", shadow: false }, camX, camZ);
      }
      // Timber Plank Deck
      drawIsoTexturedBox(ctx, pierX - 28, pierZ, 4, 56, 82, 8, { topMat: "chalet_timber", wallMat: "#78350f", shadow: true }, camX, camZ);
      // Local National Pier Flagpole (China in Shanghai, France in Paris, USA in SF Bay, Switzerland in CH, etc.!)
      const fBase = projectIso(pierX + 22, pierZ + 74, 12, camX, camZ);
      const fTop = projectIso(pierX + 22, pierZ + 74, 62, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(fBase.sx, fBase.sy);
      ctx.lineTo(fTop.sx, fTop.sy);
      ctx.stroke();
      const wave = Math.sin((time || 0) * 0.007) * 2.4;
      if (window.ZCR && window.ZCR.drawCountryFlag) {
        window.ZCR.drawCountryFlag(ctx, countryCode, fTop.sx, fTop.sy + wave * 0.15, 16);
      } else {
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(fTop.sx, fTop.sy, 20, 16);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(fTop.sx + 8, fTop.sy + 3 + wave * 0.15, 4, 10);
        ctx.fillRect(fTop.sx + 5, fTop.sy + 6 + wave * 0.15, 10, 4);
      }
      ctx.restore();
    }

    if (typeof boatCenterX !== "number" || typeof boatZ !== "number") return;

    // 2. Animated 3D Swiss Lake Steamer (BLS / ZSG / SGV / CGN Paddle Steamer) or White Sailboat!
    const bob = Math.sin((time || 0) * 0.004 + boatCenterX * 0.01) * 2.5;
    const cruise = Math.sin((time || 0) * 0.00055 + boatCenterX * 0.003) * (o.cruiseSpan || 95);
    const bx = boatCenterX + cruise;
    const bz = boatZ;
    const dir = Math.cos((time || 0) * 0.00055 + boatCenterX * 0.003) >= 0 ? 1 : -1;

    // Gentle V-shaped white water wake trailing the hull
    const w0 = projectIso(bx - dir * 56, bz, -3, camX, camZ);
    const w1 = projectIso(bx - dir * 116, bz - 18, -3, camX, camZ);
    const w2 = projectIso(bx - dir * 116, bz + 18, -3, camX, camZ);
    ctx.save();
    ctx.strokeStyle = "rgba(224, 242, 254, 0.56)";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(w1.sx, w1.sy);
    ctx.lineTo(w0.sx, w0.sy);
    ctx.lineTo(w2.sx, w2.sy);
    ctx.stroke();
    ctx.restore();

    if (o.boatKind === "sailboat") {
      // Crisp 3D Alpine White Sailboat
      drawIsoTexturedBox(ctx, bx - 22, bz - 8, -2 + bob, 44, 16, 10, { topMat: "#f8fafc", wallMat: "#0f172a", shadow: false }, camX, camZ);
      const mBot = projectIso(bx, bz, 8 + bob, camX, camZ);
      const mTop = projectIso(bx, bz, 64 + bob, camX, camZ);
      const sEdge = projectIso(bx - dir * 24, bz, 16 + bob, camX, camZ);
      const jibEdge = projectIso(bx + dir * 18, bz, 14 + bob, camX, camZ);
      ctx.save();
      ctx.fillStyle = "#f8fafc";
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(mTop.sx, mTop.sy);
      ctx.lineTo(mBot.sx, mBot.sy - 6);
      ctx.lineTo(sEdge.sx, sEdge.sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#e0f2fe";
      ctx.beginPath();
      ctx.moveTo(mTop.sx, mTop.sy + 6);
      ctx.lineTo(mBot.sx, mBot.sy - 6);
      ctx.lineTo(jibEdge.sx, jibEdge.sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mBot.sx, mBot.sy);
      ctx.lineTo(mTop.sx, mTop.sy);
      ctx.stroke();
      // Small local national pennant at sailboat stern!
      const sbBase = projectIso(bx - dir * 20, bz, 8 + bob, camX, camZ);
      const sbTop = projectIso(bx - dir * 20, bz, 22 + bob, camX, camZ);
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(sbBase.sx, sbBase.sy);
      ctx.lineTo(sbTop.sx, sbTop.sy);
      ctx.stroke();
      if (window.ZCR && window.ZCR.drawCountryFlag) {
        const sfH = 9;
        const sfW = countryCode === "CH" ? sfH : Math.round(sfH * 1.42);
        window.ZCR.drawCountryFlag(ctx, countryCode, sbTop.sx - (dir > 0 ? sfW : 0), sbTop.sy, sfH);
      }
      ctx.restore();
    } else {
      // Iconic 3D White Waterfront Ferry / River Cruiser / Lake Paddle Steamer!
      drawIsoTexturedBox(ctx, bx - 54, bz - 15, -3 + bob, 108, 30, 14, { topMat: "#f8fafc", wallUMat: "#f8fafc", wallVMat: "#cbd5e1", shadow: false }, camX, camZ);
      // Upper passenger deck cabin
      drawIsoTexturedBox(ctx, bx - 34, bz - 11, 11 + bob, 68, 22, 16, { topMat: "#e2e8f0", wallUMat: "#f1f5f9", wallVMat: "#94a3b8", shadow: false }, camX, camZ);
      // Vessel Funnel
      drawIsoTexturedBox(ctx, bx - 5, bz - 5, 27 + bob, 10, 10, 18, { topMat: "#0f172a", wallMat: countryCode === "CH" ? "#facc15" : countryCode === "CN" ? "#dc2626" : "#0284c7", shadow: false }, camX, camZ);
      // Stern National Flag (Authentic Country Flag for EVERY City Worldwide!)
      const sBase = projectIso(bx - dir * 50, bz, 12 + bob, camX, camZ);
      const sTop = projectIso(bx - dir * 50, bz, 36 + bob, camX, camZ);
      ctx.save();
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sBase.sx, sBase.sy);
      ctx.lineTo(sTop.sx, sTop.sy);
      ctx.stroke();
      if (window.ZCR && window.ZCR.drawCountryFlag) {
        const flagH = 12;
        const flagW = countryCode === "CH" ? flagH : Math.round(flagH * 1.42);
        window.ZCR.drawCountryFlag(ctx, countryCode, sTop.sx - (dir > 0 ? flagW : 0), sTop.sy, flagH);
      } else {
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(sTop.sx - (dir > 0 ? 12 : 0), sTop.sy, 12, 10);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(sTop.sx - (dir > 0 ? 7.5 : -4.5), sTop.sy + 2, 3, 6);
        ctx.fillRect(sTop.sx - (dir > 0 ? 9 : -3), sTop.sy + 3.5, 6, 3);
      }
      ctx.restore();
    }
  }

  // --- TRUE 3D REGA 1414 SWISS AIR-RESCUE HELICOPTER FLYING DIRECTLY OVER OPEN-WORLD SWITZERLAND! ---
  function drawIsoRegaHelicopter3D(ctx, wx, wz, altY, headingX, headingZ, opts, camX, camZ, time) {
    const o = opts || {};
    const gPt = projectIso(wx, wz, 2, camX, camZ);
    const hPt = projectIso(wx, wz, altY, camX, camZ);
    const zp = getZoomCullPad();
    if (hPt.sx < -260 - zp.x || hPt.sx > VIEW_W + 260 + zp.x || hPt.sy < -260 - zp.y || hPt.sy > VIEW_H + 260 + zp.y) return;

    // Determine screen-projected flight heading so nose always points cleanly where Rega is flying!
    const aheadPt = projectIso(wx + (headingX || 1) * 40, wz + (headingZ || 0) * 40, altY, camX, camZ);
    const faceDir = aheadPt.sx >= hPt.sx ? 1 : -1;
    const isNight = Boolean(o.isNight);
    const altFrac = Math.max(0, Math.min(1, altY / 185));
    const camZoom = getCameraZoom();
    // Gently upscale helicopter slightly when zoomed way out so Rega remains a crisp iconic hero craft!
    const heliScale = camZoom < 0.72 ? 1.38 : 1.08;

    ctx.save();
    // 1. Soft Altitude-Projected Ground Shadow on the Swiss Valley / Mountains Far Below!
    ctx.fillStyle = `rgba(9, 13, 22, ${(0.34 - altFrac * 0.14).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(gPt.sx + altFrac * 24, gPt.sy + altFrac * 10, (54 - altFrac * 14) * heliScale, (20 - altFrac * 6) * heliScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Night / Dusk Alpine Rescue Searchlight Beam!
    if (isNight && altY > 18) {
      const coneGrad = ctx.createLinearGradient(hPt.sx, hPt.sy + 14, gPt.sx + faceDir * 48, gPt.sy);
      coneGrad.addColorStop(0, "rgba(254, 249, 195, 0.42)");
      coneGrad.addColorStop(1, "rgba(254, 249, 195, 0.04)");
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(hPt.sx + faceDir * 24 * heliScale, hPt.sy + 8 * heliScale);
      ctx.lineTo(gPt.sx + faceDir * 86, gPt.sy - 26);
      ctx.lineTo(gPt.sx + faceDir * 12, gPt.sy + 26);
      ctx.closePath();
      ctx.fill();
    }

    // 3. Red-and-White Rega 1414 Air-Rescue Helicopter Body (AgustaWestland / H145 Silhouette!)
    ctx.translate(hPt.sx, hPt.sy);
    ctx.scale(faceDir * heliScale, heliScale);
    const pitchRad = altFrac > 0.15 ? 0.11 : 0.02;
    ctx.rotate(pitchRad);

    // Steel Landing Skids & Struts
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-26, 20); ctx.lineTo(28, 20); ctx.lineTo(34, 15);
    ctx.moveTo(-14, 10); ctx.lineTo(-16, 20);
    ctx.moveTo(12, 10); ctx.lineTo(14, 20);
    ctx.stroke();

    // Long Crimson Tail Boom + Vertical Fin + White Swiss Cross
    ctx.fillStyle = "#dc2626";
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-16, -2);
    ctx.lineTo(-68, -6);
    ctx.lineTo(-76, -24);
    ctx.lineTo(-62, -24);
    ctx.lineTo(-54, -9);
    ctx.lineTo(-16, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Spinning Tail Fenestron Rotor Ring
    ctx.fillStyle = "#f8fafc";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(-66, -11, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2;
    const tAng = ((time || 0) * 0.06) % (Math.PI * 2);
    ctx.beginPath();
    ctx.moveTo(-66 + Math.cos(tAng) * 6, -11 + Math.sin(tAng) * 6);
    ctx.lineTo(-66 - Math.cos(tAng) * 6, -11 - Math.sin(tAng) * 6);
    ctx.stroke();

    // Main Aerodynamic Red-and-White Fuselage
    ctx.fillStyle = "#dc2626";
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(2, 0, 38, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Crisp White Upper Cowling & Rega Belly Stripe
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.ellipse(-2, -6, 28, 8.5, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-20, 2, 34, 4.5);

    // Bold White Swiss Cross on Cabin Side!
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-10, -7, 4, 12);
    ctx.fillRect(-14, -3, 12, 4);

    // Wrap-Around Tinted Alpine Cockpit Canopy
    ctx.fillStyle = "#38bdf8";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(14, -12);
    ctx.quadraticCurveTo(39, -9, 39, 3);
    ctx.lineTo(14, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
    ctx.beginPath();
    ctx.ellipse(25, -5, 7, 3, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // Main Rotor Mast & High-Speed Spinning 4-Blade Translucent Rotor Disc!
    ctx.fillStyle = "#334155";
    ctx.fillRect(-3, -24, 6, 10);
    ctx.fillStyle = "rgba(226, 232, 240, 0.34)";
    ctx.strokeStyle = "rgba(248, 250, 252, 0.72)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, -24, 66, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const rAng = ((time || 0) * 0.045) % (Math.PI * 2);
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 3.2;
    for (let b = 0; b < 2; b++) {
      const a = rAng + b * (Math.PI * 0.5);
      ctx.beginPath();
      ctx.moveTo(-Math.cos(a) * 64, -24 - Math.sin(a) * 12);
      ctx.lineTo(Math.cos(a) * 64, -24 + Math.sin(a) * 12);
      ctx.stroke();
    }

    // Flashing Red & White Aviation Beacon Strobes!
    const strobeOn = Math.floor((time || 0) / 140) % 2 === 0;
    ctx.fillStyle = strobeOn ? "#ffffff" : "#ef4444";
    ctx.beginPath();
    ctx.arc(-68, -24, strobeOn ? 4.5 : 3.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = strobeOn ? "#ef4444" : "#fde047";
    ctx.beginPath();
    ctx.arc(0, 15, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Aerial Badge Above Helicopter!
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const lbl = "🚁 REGA 1414 • AIR-RESCUE";
      const bw = 198;
      window.ZCR.drawRoundedBox(ctx, hPt.sx - bw * 0.5, hPt.sy - 56 * heliScale, bw, 22, 7, "#dc2626", "#ffffff", 1.8);
      window.ZCR.drawCrispText(ctx, lbl, hPt.sx, hPt.sy - 41 * heliScale, {
        size: 11,
        align: "center",
        family: window.ZCR.FONT_MONO,
        color: "#ffffff",
        outline: null
      });
    }
  }

  // --- 3D SELF-DRIVEN CRIMSON SWISS MOBILITY CAR-SHARING HATCHBACK & PARKED PUBLIBIKE DOCK ---
  function drawIsoMobilityCar3D(ctx, wx, wz, axis, dir, opts, camX, camZ, time) {
    const o = opts || {};
    const pt = projectIso(wx, wz, 14, camX, camZ);
    const zp = getZoomCullPad();
    if (pt.sx < -220 - zp.x || pt.sx > VIEW_W + 220 + zp.x || pt.sy < -160 - zp.y || pt.sy > VIEW_H + 160 + zp.y) return;

    const isX = axis !== "z";
    const lx = isX ? 104 : 42;
    const lz = isX ? 42 : 104;
    const x0 = wx - lx * 0.5;
    const z0 = wz - lz * 0.5;
    const dSign = dir >= 0 ? 1 : -1;
    const baseY = typeof o.baseY === "number" ? o.baseY : 0;

    // 1. Sleek Lower Body (Crimson Swiss Mobility, Silver-Emerald US Zipcar EV, or Custom Regional EV Share Livery!)
    const isUS = Boolean(o.isUS);
    const carTop = o.topCol || (isUS ? "#e2e8f0" : "#ef4444");
    const carWall = o.wallCol || (isUS ? "#16a34a" : "#dc2626");
    const carDark = o.darkCol || (isUS ? "#14532d" : "#991b1b");
    drawIsoTexturedBox(ctx, x0, z0, 5 + baseY, lx, lz, 20, {
      topMat: carTop,
      wallUMat: carWall,
      wallVMat: carDark,
      shadow: baseY < 2
    }, camX, camZ);
    // 2. Crisp White Mobility Cabin Roof & Glass Greenhouse (shows player inside when driving!)
    drawIsoTexturedBox(ctx, x0 + (isX ? 20 : 5), z0 + (isX ? 5 : 20), 25 + baseY, isX ? 60 : 32, isX ? 32 : 60, 18, {
      topMat: "#f8fafc",
      wallUMat: o.isDriving ? "#7dd3fc" : "#bae6fd",
      wallVMat: "#38bdf8",
      shadow: false
    }, camX, camZ);

    // 3. Dark Rubber Wheels & Glowing Headlights
    ctx.save();
    const wOffs = isX ? [22, lx - 22] : [22, lz - 22];
    for (const off of wOffs) {
      const wPt = isX
        ? projectIso(x0 + off, z0 + lz + 1, 7 + baseY, camX, camZ)
        : projectIso(x0 - 1, z0 + off, 7 + baseY, camX, camZ);
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.ellipse(wPt.sx, wPt.sy, 8.5, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath();
      ctx.arc(wPt.sx, wPt.sy, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
    if (o.isDriving) {
      const hPt = isX
        ? projectIso(dSign > 0 ? x0 + lx + 2 : x0 - 2, wz, 14 + baseY, camX, camZ)
        : projectIso(wx, dSign > 0 ? z0 + lz + 2 : z0 - 2, 14 + baseY, camX, camZ);
      ctx.fillStyle = "rgba(254, 240, 138, 0.85)";
      ctx.beginPath();
      ctx.arc(hPt.sx, hPt.sy, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 4. Crisp Floating Swiss Mobility Label ([E] RENT / [G] PARK / [G] ENTER!)
    if (o.label && window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const lPt = projectIso(wx, wz, 62 + baseY + (o.isNear ? Math.sin((time || 0) * 0.008) * 3 : 0), camX, camZ);
      const bw = Math.max(122, o.label.length * 7.2 + 20);
      const bg = o.isDriving ? "#15803d" : o.isNear ? "#facc15" : "#dc2626";
      const fg = o.isNear && !o.isDriving ? "#090d16" : "#ffffff";
      window.ZCR.drawRoundedBox(ctx, lPt.sx - bw * 0.5, lPt.sy - 13, bw, 22, 6, bg, "#ffffff", o.isNear || o.isDriving ? 2.0 : 1.3);
      window.ZCR.drawCrispText(ctx, o.label, lPt.sx, lPt.sy + 2, {
        size: 10.6,
        align: "center",
        family: window.ZCR.FONT_MONO,
        color: fg,
        outline: null
      });
    }
  }

  function drawIsoPubliBikeDock3D(ctx, wx, wz, isNear, camX, camZ, time, dockOpt = false) {
    const pt = projectIso(wx, wz, 10, camX, camZ);
    const zp = getZoomCullPad();
    if (pt.sx < -180 - zp.x || pt.sx > VIEW_W + 180 + zp.x || pt.sy < -140 - zp.y || pt.sy > VIEW_H + 140 + zp.y) return;

    const isObj = dockOpt && typeof dockOpt === "object";
    const isUS = isObj ? Boolean(dockOpt.isUS) : Boolean(dockOpt);
    const topCol = (isObj && dockOpt.topCol) || (isUS ? "#db2777" : "#dc2626");
    const kioskCol = (isObj && dockOpt.kioskCol) || (isUS ? "#16a34a" : "#0284c7");
    const bikeCols = (isObj && dockOpt.bikeCols) || (isUS ? ["#2563eb", "#eab308", "#16a34a"] : ["#0ea5e9", "#0ea5e9", "#14b8a6"]);
    // Dock Terminal Pillar (Swiss PubliBike / Bay Wheels / Shanghai HelloBike / Paris Vélib' / London Santander / NYC Citi Bike!)
    drawIsoTexturedBox(ctx, wx - 42, wz - 12, 0, 14, 14, 48, { topMat: topCol, wallUMat: kioskCol, wallVMat: "#0369a1", shadow: true }, camX, camZ);
    // Row of 3 Parked Rental Bikes & E-Scooters on the Dock Rail
    drawIsoTexturedBox(ctx, wx - 24, wz - 6, 0, 66, 8, 6, { topMat: "#94a3b8", wallMat: "#475569", shadow: false }, camX, camZ);
    for (let i = 0; i < 3; i++) {
      const bx = wx - 16 + i * 22;
      const bPt = projectIso(bx, wz + 2, 12, camX, camZ);
      ctx.save();
      ctx.strokeStyle = bikeCols[i % bikeCols.length];
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(bPt.sx - 6, bPt.sy + 4, 5.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bPt.sx + 7, bPt.sy + 4, 5.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(bPt.sx - 6, bPt.sy + 4);
      ctx.lineTo(bPt.sx, bPt.sy - 5);
      ctx.lineTo(bPt.sx + 7, bPt.sy + 4);
      ctx.stroke();
      ctx.restore();
    }
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const loc = window.ZCR.locText || ((o) => (o && o.en) || "");
      const lbl = isObj && dockOpt.brand
        ? isNear
          ? (dockOpt.prompt || `🚲 [V] RENT ${dockOpt.brand}`)
          : `🚲 ${dockOpt.brand}`
        : isUS
        ? isNear
          ? loc({ en: "🚲 [V] RENT BAY WHEELS / GBIKE", de: "🚲 [V] BAY WHEELS / GBIKE MIETEN", zh: "🚲 按 [V] 租借湾区共享单车/GBike" })
          : "🚲 BAY WHEELS"
        : isNear
        ? loc({ en: "🚲 [V] RENT PUBLIBIKE / SCOOTER", de: "🚲 [V] PUBLIBIKE / SCOOTER MIETEN", zh: "🚲 按 [V] 租借共享单车/滑板车" })
        : "🚲 PUBLIBIKE";
      const lPt = projectIso(wx, wz, 58 + (isNear ? Math.sin((time || 0) * 0.008) * 3 : 0), camX, camZ);
      const bw = Math.max(106, lbl.length * 6.8 + 18);
      window.ZCR.drawRoundedBox(ctx, lPt.sx - bw * 0.5, lPt.sy - 12, bw, 20, 6, isNear ? "#facc15" : kioskCol, "#ffffff", isNear ? 2.0 : 1.2);
      window.ZCR.drawCrispText(ctx, lbl, lPt.sx, lPt.sy + 2, {
        size: 10.2,
        align: "center",
        family: window.ZCR.FONT_MONO,
        color: isNear ? "#090d16" : "#ffffff",
        outline: null
      });
    }
  }

  function drawIsoGroundShockwave3D(ctx, gw, camX, camZ) {
    const pt = projectIso(gw.x, gw.z, 1, camX, camZ);
    const alpha = Math.max(0.15, gw.life / Math.max(1, gw.maxLife));
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = gw.isPlayerWave ? "#38bdf8" : "#ef4444";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(pt.sx, pt.sy, gw.radius, gw.radius * 0.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(pt.sx, pt.sy, gw.radius * 0.86, gw.radius * 0.43, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // --- AUTHENTIC REAL GOOGLE STREET-VIEW CITY PROFILE (PAVEMENTS, CROSSWALKS, CURBS, LAMPS, TREES, SIGNS & SIDEWALK FURNITURE!) ---
  function getCityStreetViewProfile(zone, dist) {
    const zid = zone ? zone.id : -1;
    const map = {
      24:  { id: "shanghai",  walkCol: "#c2c6ce", sidewalkPattern: "cn_granite",     roadSpecial: "cn_boulevard",   lampStyle: "asia",   treeKind: "plane_tree",    streetProps: ["shanghai_rail", "shanghai_totem"],   signStyle: "cn_compass" },
      124: { id: "beijing",   walkCol: "#cbbdb8", sidewalkPattern: "cn_granite",     roadSpecial: "cn_boulevard",   lampStyle: "asia",   treeKind: "plane_tree",    streetProps: ["beijing_lion", "shanghai_rail"],     signStyle: "cn_compass" },
      125: { id: "hongkong",  walkCol: "#b7bdc6", sidewalkPattern: "hk_tactile",     roadSpecial: "hk_box_junction", curbCol: "#eab308", lampStyle: "asia", treeKind: "palm", streetProps: ["hk_guardrail", "hk_bin"], signStyle: "hk_bilingual" },
      26:  { id: "tokyo",     walkCol: "#d1d5db", sidewalkPattern: "tokyo_spotless", roadSpecial: "tokyo_scramble", lampStyle: "asia",   treeKind: "sakura",        streetProps: ["tokyo_vending", "tokyo_lantern"],    signStyle: "jp_blue" },
      39:  { id: "seoul",     walkCol: "#c6b0a6", sidewalkPattern: "seoul_brick",    roadSpecial: "seoul_led_guides", lampStyle: "asia", treeKind: "sakura",        streetProps: ["seoul_pocha", "seoul_kiosk"],        signStyle: "kr_blue" },
      25:  { id: "singapore", walkCol: "#c9cfd6", sidewalkPattern: "sg_tiled",       roadSpecial: "sg_box_junction", lampStyle: "dubai", treeKind: "palm",          streetProps: ["singapore_planter", "singapore_planter"], signStyle: "sg_green" },
      130: { id: "dubai",     walkCol: "#e2d3b5", sidewalkPattern: "desert_granite", roadSpecial: "dubai_salik",    curbCol: "#d4af37", lampStyle: "dubai", treeKind: "palm", streetProps: ["dubai_ac_shelter", "dubai_palm_urn"], signStyle: "ae_arabic" },
      36:  { id: "london",    walkCol: "#b9bec6", sidewalkPattern: "yorkstone",      roadSpecial: "uk_zigzag",      curbCol: "#eab308", lampStyle: "london", treeKind: "plane_tree", streetProps: ["london_phonebox", "london_postbox"], signStyle: "gb_street" },
      21:  { id: "paris",     walkCol: "#c5c8ce", sidewalkPattern: "paris_asphalt",  roadSpecial: "paris_boulevard", lampStyle: "paris", treeKind: "plane_tree",    streetProps: ["paris_morris", "paris_wallace"],     signStyle: "fr_enamel" },
      127: { id: "amsterdam", walkCol: "#b48675", sidewalkPattern: "klinker",        roadSurface: "klinker_road",   bikeColOverride: "#9a3412", lampStyle: "paris", treeKind: "tree", streetProps: ["amsterdam_bikes", "amsterdam_bollards"], signStyle: "nl_enamel" },
      116: { id: "lisbon",    walkCol: "#e5e3dc", sidewalkPattern: "calcada",        roadSpecial: "med_cobble",     lampStyle: "med",    treeKind: "palm",          streetProps: ["lisbon_quiosque", "lisbon_azulejo_post"], signStyle: "pt_azulejo" },
      111: { id: "rome",      walkCol: "#dfd5c3", sidewalkPattern: "travertine",     roadSurface: "sampietrini",    lampStyle: "med",    treeKind: "umbrella_pine", streetProps: ["rome_nasone", "rome_vespa"],         signStyle: "it_marble" },
      112: { id: "milan",     walkCol: "#d6cfc3", sidewalkPattern: "travertine",     roadSpecial: "milan_zone30",   lampStyle: "med",    treeKind: "umbrella_pine", streetProps: ["rome_vespa", "paris_cafe"],          signStyle: "it_marble" },
      115: { id: "barcelona", walkCol: "#c7c3ba", sidewalkPattern: "panot",          roadSpecial: "bcn_eixample",   lampStyle: "med",    treeKind: "palm",          streetProps: ["barcelona_bench", "paris_cafe"],     signStyle: "es_tile" },
      114: { id: "madrid",    walkCol: "#d2c8ba", sidewalkPattern: "travertine",     roadSpecial: "madrid_bus",     lampStyle: "paris",  treeKind: "umbrella_pine", streetProps: ["paris_cafe", "paris_morris"],        signStyle: "es_tile" },
      131: { id: "nyc",       walkCol: "#b7bcc4", sidewalkPattern: "nyc_concrete",   roadSpecial: "nyc_box",        curbCol: "#eab308", lampStyle: "nyc", treeKind: "tree", streetProps: ["nyc_steam", "nyc_hydrant_mail"], signStyle: "us_green" },
      37:  { id: "toronto",   walkCol: "#bcc1c9", sidewalkPattern: "nyc_concrete",   roadSpecial: "ca_sharrows",    lampStyle: "nyc",    treeKind: "maple",         streetProps: ["toronto_ring", "london_postbox"],    signStyle: "ca_blue" },
      38:  { id: "vancouver", walkCol: "#bac1c8", sidewalkPattern: "nyc_concrete",   roadSpecial: "ca_sharrows",    lampStyle: "nyc",    treeKind: "pine",          streetProps: ["nordic_bench", "toronto_ring"],      signStyle: "ca_green" },
      113: { id: "berlin",    walkCol: "#c3c7ce", sidewalkPattern: "berlin_radweg",  bikeColOverride: "#9a3412",    lampStyle: "paris",  treeKind: "tree",          streetProps: ["berlin_post", "berlin_currywurst"],  signStyle: "de_white", isBerlin: true },
      35:  { id: "munich",    walkCol: "#ccc9c1", sidewalkPattern: "travertine",     lampStyle: "paris",            treeKind: "tree",    streetProps: ["munich_biergarten", "berlin_post"], signStyle: "de_blue" },
      123: { id: "vienna",    walkCol: "#cdc9c0", sidewalkPattern: "travertine",     lampStyle: "paris",            treeKind: "tree",    streetProps: ["vienna_kiosk", "paris_cafe"],       signStyle: "at_enamel" },
      121: { id: "dublin",    walkCol: "#b8bec6", sidewalkPattern: "yorkstone",      roadSpecial: "uk_zigzag",      curbCol: "#eab308", lampStyle: "london", treeKind: "tree", streetProps: ["dublin_post", "dublin_pub"], signStyle: "ie_bilingual" },
      129: { id: "brussels",  walkCol: "#b8b5ad", sidewalkPattern: "pave",           lampStyle: "paris",            treeKind: "tree",    streetProps: ["brussels_waffle", "paris_morris"],  signStyle: "be_bilingual" },
      128: { id: "luxembourg",walkCol: "#d4d0c8", sidewalkPattern: "travertine",     lampStyle: "paris",            treeKind: "tree",    streetProps: ["paris_cafe", "nordic_bench"],       signStyle: "fr_enamel" },
      119: { id: "copenhagen",walkCol: "#c5c9d0", sidewalkPattern: "dk_nordic",      bikeColOverride: "#0284c7",    roadSpecial: "cph_blue_bike", lampStyle: "nordic", treeKind: "tree", streetProps: ["copenhagen_cargo", "nordic_bench"], signStyle: "dk_blue" },
      118: { id: "stockholm", walkCol: "#c4c8ce", sidewalkPattern: "nordic_granite", lampStyle: "nordic",           treeKind: "pine",    streetProps: ["nordic_bench", "copenhagen_cargo"], signStyle: "se_blue" },
      117: { id: "oslo",      walkCol: "#c2c7ce", sidewalkPattern: "nordic_granite", lampStyle: "nordic",           treeKind: "pine",    streetProps: ["nordic_bench", "nordic_bench"],     signStyle: "no_blue" },
      122: { id: "helsinki",  walkCol: "#c6cad0", sidewalkPattern: "nordic_granite", lampStyle: "nordic",           treeKind: "pine",    streetProps: ["nordic_bench", "nordic_bench"],     signStyle: "fi_bilingual" },
      120: { id: "reykjavik", walkCol: "#bcc2ca", sidewalkPattern: "nordic_granite", roadSpecial: "is_rainbow",     lampStyle: "nordic",  treeKind: "pine",          streetProps: ["reykjavik_steam", "nordic_bench"],  signStyle: "is_blue" },
      27:  { id: "sydney",    walkCol: "#d8cab0", sidewalkPattern: "travertine",     roadSpecial: "au_giveway",     lampStyle: "nordic",  treeKind: "palm",          streetProps: ["sydney_bench", "sydney_ferry_totem"], signStyle: "au_blue" },
      126: { id: "auckland",  walkCol: "#c4c9d0", sidewalkPattern: "nyc_concrete",   roadSpecial: "au_giveway",     lampStyle: "nordic",  treeKind: "pohutukawa",    streetProps: ["sydney_bench", "sydney_ferry_totem"], signStyle: "nz_green" }
    };
    if (map[zid]) return map[zid];
    if (zid === 22 || zid === 23 || (zid >= 132 && zid <= 139)) {
      return { id: "bay_area", walkCol: "#bcc2ca", sidewalkPattern: "sf_concrete", roadSpecial: "sf_red_curb", curbCol: "#dc2626", lampStyle: "nyc", treeKind: zid === 135 ? "pine" : "palm", streetProps: ["sf_hydrant", "nyc_hydrant_mail"], signStyle: "us_green" };
    }
    return { id: "swiss", walkCol: null, sidewalkPattern: null, roadSpecial: null, lampStyle: "swiss", treeKind: null, streetProps: [], signStyle: "ch" };
  }

  // --- REGIONAL 3D BOULEVARD STREET LAMP (PARIS GREEN IRON, LONDON VICTORIAN, TOKYO/SHANGHAI LED MAST, NYC COBRA-HEAD, DUBAI ARCH, SWISS HERITAGE!) ---
  function drawIsoStreetLamp3D(ctx, wx, wz, isNight, camX, camZ, time, lampStyle) {
    const base = projectIso(wx, wz, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (base.sx < -90 - zp.x || base.sx > VIEW_W + 90 + zp.x || base.sy < -140 - zp.y || base.sy > VIEW_H + 90 + zp.y) return;
    const ls = lampStyle || "swiss";
    const poleH = ls === "asia" || ls === "nyc" || ls === "dubai" ? 88 : 76;
    const top = projectIso(wx, wz, poleH, camX, camZ);
    ctx.save();
    ctx.fillStyle = "rgba(9, 13, 22, 0.30)";
    ctx.beginPath(); ctx.ellipse(base.sx + 9, base.sy + 3, 12, 4.5, 0, 0, Math.PI * 2); ctx.fill();

    const drawGlowOrb = (lx, ly, rad, colDay, colNight) => {
      if (isNight) {
        const pulse = 1 + Math.sin((time || 0) * 0.005 + wx * 0.01) * 0.08;
        const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 26 * pulse);
        glow.addColorStop(0, "rgba(254, 240, 138, 0.65)");
        glow.addColorStop(1, "rgba(254, 240, 138, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(lx, ly, 26 * pulse, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = isNight ? colNight : colDay;
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(lx, ly, rad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    };

    if (ls === "paris") {
      // Iconic Forest-Green Parisian Cast-Iron Lamp with Ornate Scrolled Bracket & Warm Lantern
      ctx.strokeStyle = "#14532d"; ctx.lineWidth = 5.0;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(base.sx, base.sy - 16); ctx.stroke();
      ctx.strokeStyle = "#166534"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy - 14); ctx.lineTo(top.sx, top.sy); ctx.stroke();
      ctx.strokeStyle = "#14532d"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(top.sx - 10, top.sy + 6); ctx.quadraticCurveTo(top.sx, top.sy - 4, top.sx + 10, top.sy + 6); ctx.stroke();
      drawGlowOrb(top.sx, top.sy - 3, 5.0, "#fef9c3", "#fde047");
    } else if (ls === "london") {
      // Classic Black Victorian Westminster Cast-Iron Lamp with Gold Crown & Hexagonal Gas Lantern!
      ctx.strokeStyle = "#090d16"; ctx.lineWidth = 5.4;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(base.sx, base.sy - 18); ctx.stroke();
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 3.0;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy - 16); ctx.lineTo(top.sx, top.sy); ctx.stroke();
      ctx.fillStyle = isNight ? "#fef08a" : "#e2e8f0"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(top.sx - 6, top.sy - 2); ctx.lineTo(top.sx - 4, top.sy - 13); ctx.lineTo(top.sx + 4, top.sy - 13); ctx.lineTo(top.sx + 6, top.sy - 2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ca8a04"; ctx.beginPath(); ctx.arc(top.sx, top.sy - 15, 2.6, 0, Math.PI * 2); ctx.fill();
      if (isNight) drawGlowOrb(top.sx, top.sy - 7, 3.0, "#fef08a", "#fde047");
    } else if (ls === "asia") {
      // Sleek Modern Asian Cantilevered Silver LED Street Mast (Shanghai/Tokyo/Seoul/HK/Beijing) + Vertical Banner!
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(top.sx, top.sy); ctx.stroke();
      const arm = projectIso(wx + 18, wz, poleH + 4, camX, camZ);
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(top.sx, top.sy + 4); ctx.quadraticCurveTo(top.sx + 4, top.sy - 4, arm.sx, arm.sy); ctx.stroke();
      ctx.fillStyle = "#334155"; ctx.fillRect(arm.sx - 6, arm.sy - 2, 12, 4);
      drawGlowOrb(arm.sx, arm.sy + 2, 3.5, "#e0f2fe", "#f0f9ff");
      // Small municipal vertical street banner on mast
      ctx.fillStyle = "#dc2626"; ctx.fillRect(base.sx + 2, top.sy + 20, 6, 16);
    } else if (ls === "nyc") {
      // Classic North American Gooseneck Cobra-Head Street Lamp (NYC / SF / Toronto)
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 3.8;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(top.sx, top.sy); ctx.stroke();
      const arm = projectIso(wx + 20, wz, poleH + 6, camX, camZ);
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(top.sx, top.sy); ctx.quadraticCurveTo(top.sx + 8, top.sy - 10, arm.sx, arm.sy); ctx.stroke();
      ctx.fillStyle = "#64748b"; ctx.beginPath(); ctx.ellipse(arm.sx, arm.sy, 7, 3.2, 0.2, 0, Math.PI * 2); ctx.fill();
      drawGlowOrb(arm.sx, arm.sy + 2, 3.6, "#fef3c7", "#fde047");
    } else if (ls === "dubai") {
      // Futuristic Sculpted White & Gold Curved Dubai / Singapore Arch LED Mast
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.quadraticCurveTo(base.sx - 4, (base.sy + top.sy) * 0.5, top.sx + 6, top.sy); ctx.stroke();
      ctx.strokeStyle = "#d4af37"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(base.sx + 2, base.sy - 6); ctx.lineTo(top.sx + 8, top.sy + 4); ctx.stroke();
      drawGlowOrb(top.sx + 8, top.sy, 4.4, "#e0f2fe", "#fef08a");
    } else if (ls === "med") {
      // Ornate Mediterranean Curved Wrought-Iron Scrollwork Lamp (Barcelona / Lisbon / Rome)
      ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(base.sx, base.sy - 16); ctx.stroke();
      ctx.strokeStyle = "#292524"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy - 14); ctx.lineTo(top.sx, top.sy); ctx.stroke();
      ctx.strokeStyle = "#ca8a04"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(top.sx, top.sy + 4, 8, Math.PI, 0); ctx.stroke();
      drawGlowOrb(top.sx - 8, top.sy + 4, 3.8, "#fef3c7", "#fde047");
      drawGlowOrb(top.sx + 8, top.sy + 4, 3.8, "#fef3c7", "#fde047");
    } else if (ls === "nordic") {
      // Minimalist Galvanized Scandinavian Architectural Light Pole
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(top.sx, top.sy); ctx.stroke();
      ctx.fillStyle = "#475569"; ctx.fillRect(top.sx - 8, top.sy - 2, 16, 4);
      drawGlowOrb(top.sx, top.sy + 2, 3.8, "#f0f9ff", "#fef08a");
    } else {
      // Classic Swiss Cast-Iron Twin-Globe Heritage Boulevard Lamp
      const armL = projectIso(wx - 10, wz, 78, camX, camZ);
      const armR = projectIso(wx + 10, wz, 78, camX, camZ);
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 5.2;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(base.sx, base.sy - 14); ctx.stroke();
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy - 12); ctx.lineTo(top.sx, top.sy); ctx.stroke();
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(armL.sx, armL.sy); ctx.lineTo(top.sx, top.sy + 3); ctx.lineTo(armR.sx, armR.sy); ctx.stroke();
      drawGlowOrb(armL.sx, armL.sy, 4.2, "#e0f2fe", "#fef08a");
      drawGlowOrb(armR.sx, armR.sy, 4.2, "#e0f2fe", "#fef08a");
    }
    ctx.restore();
  }

  // --- ICONIC 3D GLOBAL CITY STREET-VIEW SIDEWALK FURNITURE (PHONE BOXES, MORRIS COLUMNS, TOKYO VENDING MACHINES, NYC STEAM CHIMNEYS, AMSTERDAM BIKES, ROMAN NASONI, DUBAI A/C SHELTERS, ETC.!) ---
  function drawIsoCityStreetProp3D(ctx, wx, wz, propKind, isNight, camX, camZ, time) {
    if (!propKind) return;
    const base = projectIso(wx, wz, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (base.sx < -120 - zp.x || base.sx > VIEW_W + 120 + zp.x || base.sy < -140 - zp.y || base.sy > VIEW_H + 100 + zp.y) return;
    const Z = window.ZCR || {};
    ctx.save();
    // Subtle ground contact shadow
    ctx.fillStyle = "rgba(9, 13, 22, 0.30)";
    ctx.beginPath(); ctx.ellipse(base.sx + 5, base.sy + 2, 16, 6.5, 0, 0, Math.PI * 2); ctx.fill();

    if (propKind === "london_phonebox") {
      // Iconic Bright Red British K6 Telephone Box!
      drawIsoTexturedBox(ctx, wx - 11, wz - 11, 0, 22, 22, 46, { topMat: "#b91c1c", wallUMat: "#dc2626", wallVMat: "#991b1b", strokeU: "#7f1d1d", strokeV: "#450a0a", shadow: false, relief: false }, camX, camZ);
      const pTop = projectIso(wx, wz, 47, camX, camZ);
      ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(pTop.sx, pTop.sy, 13, 5.5, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      // White glass muntin pane grid on front door
      const gF = projectIso(wx, wz + 11.5, 22, camX, camZ);
      ctx.fillStyle = isNight ? "#fef08a" : "#bae6fd"; ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 1.1;
      ctx.fillRect(gF.sx - 7, gF.sy - 14, 14, 24);
      ctx.beginPath(); ctx.moveTo(gF.sx, gF.sy - 14); ctx.lineTo(gF.sx, gF.sy + 10); ctx.moveTo(gF.sx - 7, gF.sy - 6); ctx.lineTo(gF.sx + 7, gF.sy - 6); ctx.moveTo(gF.sx - 7, gF.sy + 2); ctx.lineTo(gF.sx + 7, gF.sy + 2); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(gF.sx - 7, gF.sy - 19, 14, 4);
    } else if (propKind === "london_postbox" || propKind === "dublin_post" || propKind === "berlin_post") {
      // Iconic Cylinder Royal Mail Red / Irish An Post Emerald Green / Deutsche Post Yellow Post Box!
      const isDub = propKind === "dublin_post";
      const isBer = propKind === "berlin_post";
      const bodyCol = isDub ? "#15803d" : isBer ? "#facc15" : "#dc2626";
      const darkCol = isDub ? "#064e3b" : isBer ? "#a16207" : "#991b1b";
      ctx.fillStyle = "#1e293b"; ctx.fillRect(base.sx - 8, base.sy - 5, 16, 6);
      ctx.fillStyle = bodyCol; ctx.strokeStyle = darkCol; ctx.lineWidth = 1.4;
      if (isBer) {
        ctx.fillRect(base.sx - 9, base.sy - 30, 18, 22); ctx.strokeRect(base.sx - 9, base.sy - 30, 18, 22);
        ctx.strokeStyle = "#090d16"; ctx.lineWidth = 2.0; ctx.beginPath(); ctx.moveTo(base.sx - 5, base.sy - 22); ctx.lineTo(base.sx + 5, base.sy - 22); ctx.stroke();
      } else {
        ctx.fillRect(base.sx - 8, base.sy - 32, 16, 28); ctx.strokeRect(base.sx - 8, base.sy - 32, 16, 28);
        ctx.beginPath(); ctx.ellipse(base.sx, base.sy - 32, 10, 4.5, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#090d16"; ctx.fillRect(base.sx - 5, base.sy - 24, 10, 2.5);
      }
    } else if (propKind === "paris_morris") {
      // Iconic Dark-Green Parisian Colonne Morris Theater Poster Column!
      ctx.fillStyle = "#14532d"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.3;
      ctx.fillRect(base.sx - 11, base.sy - 44, 22, 44); ctx.strokeRect(base.sx - 11, base.sy - 44, 22, 44);
      // Colorful Theater & Opera Posters Wrapped Around Column
      ctx.fillStyle = "#fef3c7"; ctx.fillRect(base.sx - 9, base.sy - 38, 18, 28);
      ctx.fillStyle = "#dc2626"; ctx.fillRect(base.sx - 8, base.sy - 36, 8, 12);
      ctx.fillStyle = "#2563eb"; ctx.fillRect(base.sx + 1, base.sy - 36, 7, 12);
      ctx.fillStyle = "#eab308"; ctx.fillRect(base.sx - 8, base.sy - 22, 16, 10);
      // Scalloped Green Cast-Iron Dome Canopy + Finial!
      ctx.fillStyle = "#15803d"; ctx.strokeStyle = "#052e16";
      ctx.beginPath(); ctx.arc(base.sx, base.sy - 44, 14, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy - 58); ctx.lineTo(base.sx, base.sy - 66); ctx.stroke();
    } else if (propKind === "paris_wallace") {
      // Iconic Dark-Green Parisian Cast-Iron Wallace Drinking Fountain!
      ctx.fillStyle = "#14532d"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.2;
      ctx.fillRect(base.sx - 9, base.sy - 14, 18, 14); ctx.strokeRect(base.sx - 9, base.sy - 14, 18, 14);
      for (const ox of [-5, 0, 5]) { ctx.fillRect(base.sx + ox - 1.5, base.sy - 34, 3, 20); }
      ctx.fillStyle = "#166534";
      ctx.beginPath(); ctx.arc(base.sx, base.sy - 34, 11, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy - 28); ctx.lineTo(base.sx, base.sy - 14); ctx.stroke();
    } else if (propKind === "tokyo_vending") {
      // Ubiquitous Glowing Japanese Sidewalk Vending Machines (自販機 — Red & Sky-Blue Drinks)!
      drawIsoTexturedBox(ctx, wx - 16, wz - 10, 0, 16, 16, 36, { topMat: "#f8fafc", wallUMat: "#dc2626", wallVMat: "#991b1b", shadow: false, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + 2, wz - 10, 0, 16, 16, 36, { topMat: "#f8fafc", wallUMat: "#0284c7", wallVMat: "#0369a1", shadow: false, relief: false }, camX, camZ);
      for (const [dx, tint] of [[-8, "#fef08a"], [10, "#e0f2fe"]]) {
        const vp = projectIso(wx + dx, wz + 7, 22, camX, camZ);
        ctx.fillStyle = tint; ctx.fillRect(vp.sx - 6, vp.sy - 10, 12, 13);
        ctx.fillStyle = "#ef4444"; ctx.fillRect(vp.sx - 5, vp.sy - 8, 3, 3);
        ctx.fillStyle = "#22c55e"; ctx.fillRect(vp.sx - 1, vp.sy - 8, 3, 3);
        ctx.fillStyle = "#3b82f6"; ctx.fillRect(vp.sx + 3, vp.sy - 8, 2.5, 3);
      }
    } else if (propKind === "tokyo_lantern") {
      // Glowing Crimson Japanese Izakaya Chōchin Lantern Post (提灯)!
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(base.sx, base.sy - 42); ctx.lineTo(base.sx + 12, base.sy - 42); ctx.stroke();
      const sway = Math.sin((time || 0) * 0.005 + wx) * 1.5;
      ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(base.sx + 12 + sway, base.sy - 30, 7.5, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#090d16"; ctx.fillRect(base.sx + 8 + sway, base.sy - 41, 8, 2.5); ctx.fillRect(base.sx + 8 + sway, base.sy - 20, 8, 2.5);
    } else if (propKind === "nyc_steam") {
      // Iconic Orange-and-White Striped ConEdison NYC Street Steam Chimney with Animated Rising Steam Clouds!
      ctx.fillStyle = "#ea580c"; ctx.strokeStyle = "#7c2d12"; ctx.lineWidth = 1.2;
      ctx.fillRect(base.sx - 6, base.sy - 38, 12, 38); ctx.strokeRect(base.sx - 6, base.sy - 38, 12, 38);
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(base.sx - 6, base.sy - 30, 12, 6);
      ctx.fillRect(base.sx - 6, base.sy - 16, 12, 6);
      // Animated Rising White Steam Puffs!
      for (let si = 0; si < 4; si++) {
        const ph = (((time || 0) * 0.0012 + si * 0.25 + wx * 0.01) % 1);
        const sy = base.sy - 42 - ph * 34;
        const sx = base.sx + Math.sin(ph * 5 + si) * 6 + ph * 8;
        ctx.fillStyle = `rgba(248, 250, 252, ${((1 - ph) * 0.62).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(sx, sy, 6 + ph * 10, 0, Math.PI * 2); ctx.fill();
      }
    } else if (propKind === "nyc_hydrant_mail" || propKind === "sf_hydrant") {
      // Iconic NYC Yellow Fire Hydrant + Blue USPS Mailbox OR San Francisco Red-Topped Fire Hydrant!
      const isSf = propKind === "sf_hydrant";
      ctx.fillStyle = isSf ? "#f8fafc" : "#facc15"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.2;
      ctx.fillRect(base.sx - 5, base.sy - 19, 10, 19); ctx.strokeRect(base.sx - 5, base.sy - 19, 10, 19);
      ctx.fillStyle = isSf ? "#dc2626" : "#eab308";
      ctx.beginPath(); ctx.arc(base.sx, base.sy - 19, 5.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillRect(base.sx - 7.5, base.sy - 14, 15, 3.5);
      if (!isSf) {
        // Blue USPS Mailbox right beside it!
        ctx.fillStyle = "#1d4ed8"; ctx.strokeStyle = "#0f172a";
        ctx.fillRect(base.sx + 10, base.sy - 24, 14, 20); ctx.strokeRect(base.sx + 10, base.sy - 24, 14, 20);
        ctx.beginPath(); ctx.arc(base.sx + 17, base.sy - 24, 7, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    } else if (propKind === "shanghai_rail" || propKind === "hk_guardrail") {
      // Signature White Shanghai / Green-White Hong Kong Municipal Curb Pedestrian Guardrail!
      const isHk = propKind === "hk_guardrail";
      const p0 = projectIso(wx - 28, wz, 0, camX, camZ);
      const p1 = projectIso(wx + 28, wz, 0, camX, camZ);
      ctx.strokeStyle = isHk ? "#15803d" : "#f8fafc"; ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy - 16); ctx.lineTo(p1.sx, p1.sy - 16);
      ctx.moveTo(p0.sx, p0.sy - 6); ctx.lineTo(p1.sx, p1.sy - 6);
      ctx.stroke();
      ctx.lineWidth = 2.0;
      for (let i = 0; i <= 4; i++) {
        const f = i / 4;
        const px = p0.sx + (p1.sx - p0.sx) * f;
        const py = p0.sy + (p1.sy - p0.sy) * f;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py - 17); ctx.stroke();
      }
    } else if (propKind === "shanghai_totem") {
      // Iconic Shanghai Blue-White Chinese Street Compass Totem (东/西) + Smart Recycling Kiosk!
      ctx.fillStyle = "#0052a5"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.4;
      ctx.fillRect(base.sx - 12, base.sy - 38, 24, 28); ctx.strokeRect(base.sx - 12, base.sy - 38, 24, 28);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(base.sx - 10, base.sy - 35, 20, 8);
      ctx.fillStyle = "#16a34a"; ctx.fillRect(base.sx - 10, base.sy - 24, 9, 12);
      ctx.fillStyle = "#3b82f6"; ctx.fillRect(base.sx + 1, base.sy - 24, 9, 12);
    } else if (propKind === "beijing_lion") {
      // Traditional Carved Beijing Stone Guardian Lion (石狮子) + Crimson Silk Palace Lantern!
      ctx.fillStyle = "#cbd5e1"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.2;
      ctx.fillRect(base.sx - 11, base.sy - 12, 22, 12); ctx.strokeRect(base.sx - 11, base.sy - 12, 22, 12);
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath(); ctx.ellipse(base.sx, base.sy - 21, 8, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(base.sx - 2, base.sy - 31, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#facc15";
      ctx.beginPath(); ctx.arc(base.sx + 14, base.sy - 26, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (propKind === "hk_bin") {
      // Ubiquitous Hong Kong Tall Green Curbside Rubbish Bin + Bilingual Street Plaque!
      ctx.fillStyle = "#15803d"; ctx.strokeStyle = "#052e16"; ctx.lineWidth = 1.3;
      ctx.fillRect(base.sx - 8, base.sy - 26, 16, 26); ctx.strokeRect(base.sx - 8, base.sy - 26, 16, 26);
      ctx.fillStyle = "#f97316"; ctx.fillRect(base.sx - 8, base.sy - 28, 16, 5);
      ctx.fillStyle = "#090d16"; ctx.fillRect(base.sx - 5, base.sy - 20, 10, 5);
    } else if (propKind === "seoul_pocha") {
      // Iconic Glowing Orange-Tarp Korean Street Pocha Food Stall (포장마차)!
      drawIsoTexturedBox(ctx, wx - 18, wz - 12, 0, 36, 24, 30, { topMat: "#ea580c", wallUMat: "#f97316", wallVMat: "#c2410c", strokeU: "#fef08a", strokeV: "#7c2d12", shadow: false, relief: false }, camX, camZ);
      const fp = projectIso(wx, wz + 13, 14, camX, camZ);
      ctx.fillStyle = isNight ? "rgba(254, 240, 138, 0.88)" : "rgba(254, 243, 199, 0.72)";
      ctx.fillRect(fp.sx - 12, fp.sy - 7, 24, 12);
    } else if (propKind === "seoul_kiosk") {
      // Sleek Seoul Smart Transit Information & Heated Bench Kiosk!
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.5;
      ctx.fillRect(base.sx - 10, base.sy - 36, 20, 36); ctx.strokeRect(base.sx - 10, base.sy - 36, 20, 36);
      ctx.fillStyle = "#0ea5e9"; ctx.fillRect(base.sx - 7, base.sy - 32, 14, 18);
      ctx.fillStyle = "#ec4899"; ctx.fillRect(base.sx - 7, base.sy - 11, 14, 4);
    } else if (propKind === "singapore_planter") {
      // Lush Tropical Singapore Bougainvillea Flowering Street Planter!
      drawIsoTexturedBox(ctx, wx - 20, wz - 10, 0, 40, 20, 12, { topMat: "#15803d", wallUMat: "#e2e8f0", wallVMat: "#94a3b8", shadow: false, relief: false }, camX, camZ);
      for (const [ox, col] of [[-12, "#ec4899"], [-4, "#22c55e"], [4, "#db2777"], [12, "#16a34a"]]) {
        const bp = projectIso(wx + ox, wz, 14, camX, camZ);
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(bp.sx, bp.sy, 6.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (propKind === "dubai_ac_shelter") {
      // Futuristic Enclosed Air-Conditioned Silver-Glass RTA Dubai Smart Bus Shelter!
      drawIsoTexturedBox(ctx, wx - 22, wz - 12, 0, 44, 24, 34, { topMat: "#f8fafc", wallUMat: "#38bdf8", wallVMat: "#0284c7", strokeU: "#d4af37", strokeV: "#64748b", shadow: false, relief: false }, camX, camZ);
      const sp = projectIso(wx, wz, 37, camX, camZ);
      if (Z.drawRoundedBox && Z.drawCrispText) {
        Z.drawRoundedBox(ctx, sp.sx - 24, sp.sy - 8, 48, 13, 3, "#dc2626", "#facc15", 1.1);
        Z.drawCrispText(ctx, "RTA A/C", sp.sx, sp.sy + 2, { size: 7.8, align: "center", color: "#ffffff", outline: null });
      }
    } else if (propKind === "dubai_palm_urn") {
      // Sculpted Golden Sandstone Palm Planter Urn
      ctx.fillStyle = "#d4af37"; ctx.strokeStyle = "#78350f"; ctx.lineWidth = 1.3;
      ctx.fillRect(base.sx - 10, base.sy - 16, 20, 16); ctx.strokeRect(base.sx - 10, base.sy - 16, 20, 16);
      ctx.strokeStyle = "#15803d"; ctx.lineWidth = 3.2;
      for (const dx of [-14, -6, 6, 14]) {
        ctx.beginPath(); ctx.moveTo(base.sx, base.sy - 16); ctx.quadraticCurveTo(base.sx + dx * 0.6, base.sy - 32, base.sx + dx, base.sy - 24); ctx.stroke();
      }
    } else if (propKind === "amsterdam_bikes" || propKind === "amsterdam_bollards") {
      // Iconic Brown-Red Amsterdammertjes Bollards (with 3 white XXX crosses!) + Row of Parked Dutch Bicycles!
      for (const bx of [-14, 0, 14]) {
        ctx.fillStyle = "#7f1d1d"; ctx.strokeStyle = "#450a0a"; ctx.lineWidth = 1.1;
        ctx.fillRect(base.sx + bx - 3, base.sy - 18, 6, 18); ctx.strokeRect(base.sx + bx - 3, base.sy - 18, 6, 18);
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(base.sx + bx - 1.2, base.sy - 14, 2.4, 2);
        ctx.fillRect(base.sx + bx - 1.2, base.sy - 10, 2.4, 2);
        ctx.fillRect(base.sx + bx - 1.2, base.sy - 6, 2.4, 2);
      }
      if (propKind === "amsterdam_bikes") {
        for (const [dx, col] of [[-12, "#0284c7"], [2, "#16a34a"], [14, "#dc2626"]]) {
          ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.arc(base.sx + dx - 5, base.sy - 5, 4.5, 0, Math.PI * 2); ctx.arc(base.sx + dx + 5, base.sy - 5, 4.5, 0, Math.PI * 2); ctx.stroke();
          ctx.strokeStyle = col; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(base.sx + dx - 5, base.sy - 5); ctx.lineTo(base.sx + dx, base.sy - 13); ctx.lineTo(base.sx + dx + 5, base.sy - 5); ctx.stroke();
        }
      }
    } else if (propKind === "rome_nasone") {
      // Classic Roman Cast-Iron Nasone Drinking Fountain with Continuous Sparkling Water Arc!
      ctx.fillStyle = "#475569"; ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.3;
      ctx.fillRect(base.sx - 7, base.sy - 30, 14, 30); ctx.strokeRect(base.sx - 7, base.sy - 30, 14, 30);
      ctx.beginPath(); ctx.arc(base.sx, base.sy - 30, 7.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(base.sx + 7, base.sy - 18); ctx.quadraticCurveTo(base.sx + 14, base.sy - 15, base.sx + 13, base.sy - 2); ctx.stroke();
    } else if (propKind === "rome_vespa") {
      // Parked Classic Italian Red Vespa Scooter!
      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.arc(base.sx - 9, base.sy - 4, 4.2, 0, Math.PI * 2); ctx.arc(base.sx + 9, base.sy - 4, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#dc2626"; ctx.strokeStyle = "#7f1d1d"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(base.sx - 5, base.sy - 9, 8, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillRect(base.sx + 4, base.sy - 18, 5, 13);
      ctx.fillStyle = "#fef9c3"; ctx.beginPath(); ctx.arc(base.sx + 8, base.sy - 19, 3.2, 0, Math.PI * 2); ctx.fill();
    } else if (propKind === "barcelona_bench" || propKind === "nordic_bench" || propKind === "sydney_bench") {
      // Gaudí Trencadís Mosaic Bench (Barcelona) OR Minimalist Timber-Steel Bench (Nordic) OR Sandstone Bench (Sydney)!
      const isBcn = propKind === "barcelona_bench";
      const isSyd = propKind === "sydney_bench";
      drawIsoTexturedBox(ctx, wx - 18, wz - 8, 0, 36, 16, 12, {
        topMat: isBcn ? "#0284c7" : isSyd ? "#d6b88d" : "#b45309",
        wallUMat: isBcn ? "#eab308" : isSyd ? "#c2a57a" : "#78350f",
        wallVMat: "#475569", shadow: false, relief: false
      }, camX, camZ);
      if (isBcn) {
        const bp = projectIso(wx, wz, 13, camX, camZ);
        for (const [dx, col] of [[-10, "#ef4444"], [-3, "#facc15"], [4, "#16a34a"], [10, "#38bdf8"]]) {
          ctx.fillStyle = col; ctx.fillRect(bp.sx + dx, bp.sy - 3, 5, 4);
        }
      }
    } else if (propKind === "lisbon_quiosque" || propKind === "vienna_kiosk" || propKind === "brussels_waffle" || propKind === "berlin_currywurst") {
      // Iconic Vintage European Street Kiosk / Quiosque / Kaffeehaus / Belgian Waffle / Berlin Imbiss Pavilion!
      const isLis = propKind === "lisbon_quiosque";
      const isVie = propKind === "vienna_kiosk";
      const isBru = propKind === "brussels_waffle";
      const wallCol = isLis ? "#0f766e" : isVie ? "#1e293b" : isBru ? "#b91c1c" : "#ea580c";
      const roofCol = isLis ? "#14b8a6" : isVie ? "#ca8a04" : isBru ? "#facc15" : "#dc2626";
      drawIsoTexturedBox(ctx, wx - 16, wz - 14, 0, 32, 28, 30, { topMat: roofCol, wallUMat: wallCol, wallVMat: "#0f172a", strokeU: "#f8fafc", shadow: false, relief: false }, camX, camZ);
      const rp = projectIso(wx, wz, 32, camX, camZ);
      ctx.fillStyle = roofCol; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(rp.sx - 20, rp.sy + 2); ctx.lineTo(rp.sx, rp.sy - 14); ctx.lineTo(rp.sx + 20, rp.sy + 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (propKind === "lisbon_azulejo_post") {
      ctx.fillStyle = "#1d4ed8"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.6;
      ctx.fillRect(base.sx - 8, base.sy - 34, 16, 34); ctx.strokeRect(base.sx - 8, base.sy - 34, 16, 34);
      ctx.fillStyle = "#e0f2fe"; ctx.fillRect(base.sx - 5, base.sy - 28, 10, 10); ctx.fillRect(base.sx - 5, base.sy - 14, 10, 10);
    } else if (propKind === "paris_cafe" || propKind === "munich_biergarten") {
      // Parisian Red Bistro Umbrella Table OR Munich Blue-White Bavarian Biergarten Umbrella Table!
      const isMuc = propKind === "munich_biergarten";
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(base.sx, base.sy - 36); ctx.stroke();
      ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(base.sx, base.sy - 14, 12, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = isMuc ? "#0284c7" : "#b91c1c"; ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(base.sx, base.sy - 34, 19, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (isMuc) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.moveTo(base.sx, base.sy - 53); ctx.lineTo(base.sx - 7, base.sy - 34); ctx.lineTo(base.sx + 7, base.sy - 34); ctx.closePath(); ctx.fill();
      }
    } else if (propKind === "dublin_pub") {
      // Classic Dublin Oak Pub Barrel + Warm Emerald Pub Lantern Sign!
      ctx.fillStyle = "#78350f"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(base.sx, base.sy - 12, 10, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(base.sx - 9, base.sy - 17); ctx.lineTo(base.sx + 9, base.sy - 17); ctx.moveTo(base.sx - 9, base.sy - 7); ctx.lineTo(base.sx + 9, base.sy - 7); ctx.stroke();
    } else if (propKind === "copenhagen_cargo" || propKind === "toronto_ring") {
      // Iconic Parked Danish Christiania Cargo Bike OR Toronto Post-and-Ring Bike Hitch!
      if (propKind === "copenhagen_cargo") {
        ctx.fillStyle = "#92400e"; ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.2;
        ctx.fillRect(base.sx - 12, base.sy - 18, 16, 11); ctx.strokeRect(base.sx - 12, base.sy - 18, 16, 11);
        ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.arc(base.sx - 8, base.sy - 5, 5, 0, Math.PI * 2); ctx.arc(base.sx + 10, base.sy - 5, 5, 0, Math.PI * 2); ctx.stroke();
      } else {
        ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(base.sx, base.sy - 24); ctx.stroke();
        ctx.beginPath(); ctx.arc(base.sx, base.sy - 18, 8, 0, Math.PI * 2); ctx.stroke();
      }
    } else if (propKind === "reykjavik_steam") {
      // Geothermal Reykjavík Hitaveita Heated Sidewalk Vent with Soft Rising Warm Mist!
      ctx.fillStyle = "#334155"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(base.sx, base.sy, 14, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (let si = 0; si < 3; si++) {
        const ph = (((time || 0) * 0.0009 + si * 0.33 + wx * 0.01) % 1);
        ctx.fillStyle = `rgba(224, 242, 254, ${((1 - ph) * 0.45).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(base.sx + Math.sin(ph * 4 + si) * 5, base.sy - 4 - ph * 26, 5 + ph * 8, 0, Math.PI * 2); ctx.fill();
      }
    } else if (propKind === "sydney_ferry_totem") {
      // Sydney Green-Gold Harbour Wayfinding Totem / Auckland Transport Totem
      ctx.fillStyle = "#047857"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.5;
      ctx.fillRect(base.sx - 7, base.sy - 42, 14, 42); ctx.strokeRect(base.sx - 7, base.sy - 42, 14, 42);
      ctx.fillStyle = "#facc15"; ctx.fillRect(base.sx - 5, base.sy - 38, 10, 6);
    }
    ctx.restore();
  }

  // --- 3D SWISS NATIONAL AUTOBAHN OVERHEAD STEEL GANTRY (AUTHENTIC EMERALD-GREEN A1 / A2 / A3 / A4 / A8 / A9 / A13 SIGNS!) ---
  function drawIsoHighwayGantry3D(ctx, wx, wz, axis, hwInfo, camX, camZ, time) {
    const info = hwInfo || { code: "A1", destEW: "ZÜRICH ◄ A1 ► BERN", destNS: "BASEL ◄ A2 ► GOTTHARD", speedKmh: 120 };
    const isEW = axis !== "z";
    const cPt = projectIso(wx, wz, 56, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -320 - zp.x || cPt.sx > VIEW_W + 320 + zp.x || cPt.sy < -200 - zp.y || cPt.sy > VIEW_H + 200 + zp.y) return;

    const halfSpan = typeof info.halfSpan === "number" ? info.halfSpan : (isEW ? 175 : 155);
    const baseY = typeof info.baseY === "number" ? info.baseY : 0;
    const hGantry = baseY + 104;
    const p1x = isEW ? wx : wx - halfSpan;
    const p1z = isEW ? wz - halfSpan : wz;
    const p2x = isEW ? wx : wx + halfSpan;
    const p2z = isEW ? wz + halfSpan : wz;

    const b1 = projectIso(p1x, p1z, baseY, camX, camZ);
    const t1 = projectIso(p1x, p1z, hGantry, camX, camZ);
    const b2 = projectIso(p2x, p2z, baseY, camX, camZ);
    const t2 = projectIso(p2x, p2z, hGantry, camX, camZ);
    const b1Lo = projectIso(p1x, p1z, hGantry - 14, camX, camZ);
    const b2Lo = projectIso(p2x, p2z, hGantry - 14, camX, camZ);

    ctx.save();
    // Cast Shadow of Gantry Beam Across the 4-Lane Highway Deck!
    const sh1 = projectIso(p1x + 28, p1z + 24, baseY + 1, camX, camZ);
    const sh2 = projectIso(p2x + 28, p2z + 24, baseY + 1, camX, camZ);
    ctx.strokeStyle = "rgba(9, 13, 22, 0.30)";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(sh1.sx, sh1.sy);
    ctx.lineTo(sh2.sx, sh2.sy);
    ctx.stroke();

    // Twin Galvanized 3D Steel Lattice Pillars
    for (const [pb, pt] of [[b1, t1], [b2, t2]]) {
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(pb.sx, pb.sy);
      ctx.lineTo(pt.sx, pt.sy);
      ctx.stroke();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(pb.sx - 2, pb.sy);
      ctx.lineTo(pt.sx - 2, pt.sy);
      ctx.stroke();
    }

    // Overhead Steel Truss Span Beam
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(t1.sx, t1.sy); ctx.lineTo(t2.sx, t2.sy);
    ctx.moveTo(b1Lo.sx, b1Lo.sy); ctx.lineTo(b2Lo.sx, b2Lo.sy);
    ctx.stroke();
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.8;
    for (let s = 0; s <= 6; s++) {
      const f = s / 6;
      const sx1 = t1.sx + (t2.sx - t1.sx) * f;
      const sy1 = t1.sy + (t2.sy - t1.sy) * f;
      const sx2 = b1Lo.sx + (b2Lo.sx - b1Lo.sx) * f;
      const sy2 = b1Lo.sy + (b2Lo.sy - b1Lo.sy) * f;
      ctx.beginPath();
      ctx.moveTo(sx1, sy1); ctx.lineTo(sx2, sy2);
      ctx.stroke();
    }

    // Authentic SWISS EMERALD-GREEN AUTOBAHN OVERHEAD SIGNBOARD (#15803d + White Border + Red/White Shield!)
    const midX = (t1.sx + t2.sx) * 0.5;
    const midY = (t1.sy + t2.sy) * 0.5 + 4;
    const signTxt = isEW ? (info.destEW || `SWISS AUTOBAHN ${info.code}`) : (info.destNS || `SWISS AUTOBAHN ${info.code}`);
    const signW = Math.max(198, signTxt.length * 7.2 + 78);
    const signH = 44;

    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const isUS = Boolean(info.usStyle);
      // Main Emerald Highway Signboard (Caltrans Freeway Green OR Swiss Autobahn Green!)
      window.ZCR.drawRoundedBox(ctx, midX - signW * 0.5, midY - signH * 0.5, signW, signH, 6, isUS ? "#046a38" : "#15803d", "#f8fafc", 2.6);
      if (isUS) {
        // Authentic US-101 White-on-Black Shield, Interstate I-280/I-80 Red-White-Blue Shield, or California Green Spade Shield!
        const shX = midX - signW * 0.5 + 8;
        const shNum = info.shortCode || String(info.code || "101").replace(/[^0-9]/g, "") || "101";
        if (info.shieldType === "interstate") {
          window.ZCR.drawRoundedBox(ctx, shX, midY - 14, 38, 28, 5, "#1d4ed8", "#ffffff", 1.8);
          ctx.fillStyle = "#dc2626";
          ctx.fillRect(shX + 2, midY - 12, 34, 8);
          window.ZCR.drawCrispText(ctx, shNum, shX + 19, midY + 9, { size: 12.2, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null });
        } else if (info.shieldType === "us") {
          window.ZCR.drawRoundedBox(ctx, shX, midY - 14, 38, 28, 6, "#f8fafc", "#090d16", 2.0);
          window.ZCR.drawCrispText(ctx, "US", shX + 19, midY - 4, { size: 6.5, align: "center", family: window.ZCR.FONT_MONO, color: "#090d16", outline: null });
          window.ZCR.drawCrispText(ctx, shNum, shX + 19, midY + 10, { size: 12.8, align: "center", family: window.ZCR.FONT_MONO, color: "#090d16", outline: null });
        } else {
          window.ZCR.drawRoundedBox(ctx, shX, midY - 14, 38, 28, 8, "#15803d", "#f8fafc", 1.8);
          window.ZCR.drawCrispText(ctx, "CA", shX + 19, midY - 4, { size: 6.5, align: "center", family: window.ZCR.FONT_MONO, color: "#fef08a", outline: null });
          window.ZCR.drawCrispText(ctx, shNum, shX + 19, midY + 10, { size: 12.2, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null });
        }
      } else {
        // Iconic Red Swiss National Highway Number Shield (e.g., [A1], [A2], [A3], [A4], [A8], [A9], [A13]!)
        window.ZCR.drawRoundedBox(ctx, midX - signW * 0.5 + 8, midY - 14, 38, 28, 5, "#dc2626", "#ffffff", 1.8);
        window.ZCR.drawCrispText(ctx, info.code || "A1", midX - signW * 0.5 + 27, midY + 5, {
          size: 13.5,
          align: "center",
          family: window.ZCR.FONT_MONO,
          color: "#ffffff",
          outline: null
        });
      }
      // Destination Cities & Speed Limit
      window.ZCR.drawCrispText(ctx, signTxt, midX + 14, midY - 2, {
        size: 11.2,
        align: "center",
        family: window.ZCR.FONT_MONO,
        color: "#ffffff",
        outline: null
      });
      window.ZCR.drawCrispText(ctx, isUS ? `▼   CALIFORNIA FREEWAY • ${info.speedMph || 65} MPH   ▼` : `▼   AUTOBAHN ${info.speedKmh || 120} km/h   ▼`, midX + 14, midY + 14, {
        size: 9.6,
        align: "center",
        family: window.ZCR.FONT_MONO,
        color: isUS ? "#fef08a" : "#bbf7d0",
        outline: null
      });
    }
    ctx.restore();
  }

  // --- TRUE 3D PARKED COMMERCIAL AIRLINER ON OPEN AIRPORT APRON (WITH AUTHENTIC LOCAL AIRLINE TAILFIN, JET ENGINES, JETBRIDGE & PUSHBACK TUG!) ---
  function drawIsoParkedAirliner3D(ctx, wx, wz, opts, camX, camZ, time) {
    const o = opts || {};
    const cPt = projectIso(wx, wz, 22, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -340 - zp.x || cPt.sx > VIEW_W + 340 + zp.x || cPt.sy < -220 - zp.y || cPt.sy > VIEW_H + 220 + zp.y) return;

    const dir = o.facing === -1 ? -1 : 1; // 1 = nose East-NE, -1 = nose West-SW
    const ctry = String(o.country || "CH").toUpperCase();
    const liveryMap = {
      CH: { tail: "#dc2626", stripe: "#dc2626", name: "SWISS", cross: true },
      US: { tail: "#1d4ed8", stripe: "#0284c7", name: "UNITED" },
      CN: { tail: "#b91c1c", stripe: "#0284c7", name: "AIR CHINA" },
      HK: { tail: "#0f766e", stripe: "#0f766e", name: "CATHAY" },
      NO: { tail: "#dc2626", stripe: "#1e3a8a", name: "NORWEGIAN" },
      SE: { tail: "#1e3a8a", stripe: "#38bdf8", name: "SAS" },
      DK: { tail: "#1e3a8a", stripe: "#dc2626", name: "SAS" },
      IS: { tail: "#0284c7", stripe: "#facc15", name: "ICELANDAIR" },
      FI: { tail: "#1e40af", stripe: "#93c5fd", name: "FINNAIR" },
      FR: { tail: "#1d4ed8", stripe: "#dc2626", name: "AIR FRANCE" },
      GB: { tail: "#1e3a8a", stripe: "#dc2626", name: "BRITISH AIRWAYS" },
      DE: { tail: "#0f172a", stripe: "#facc15", name: "LUFTHANSA" },
      AT: { tail: "#dc2626", stripe: "#dc2626", name: "AUSTRIAN" },
      IT: { tail: "#0369a1", stripe: "#16a34a", name: "ITA AIRWAYS" },
      ES: { tail: "#dc2626", stripe: "#facc15", name: "IBERIA" },
      PT: { tail: "#15803d", stripe: "#dc2626", name: "TAP" },
      NL: { tail: "#0284c7", stripe: "#38bdf8", name: "KLM" },
      BE: { tail: "#1d4ed8", stripe: "#dc2626", name: "BRUSSELS" },
      LU: { tail: "#0ea5e9", stripe: "#dc2626", name: "LUXAIR" },
      IE: { tail: "#15803d", stripe: "#4ade80", name: "AER LINGUS" },
      JP: { tail: "#1e40af", stripe: "#38bdf8", name: "ANA" },
      KR: { tail: "#0284c7", stripe: "#dc2626", name: "KOREAN AIR" },
      SG: { tail: "#1e3a8a", stripe: "#f59e0b", name: "SINGAPORE" },
      AU: { tail: "#dc2626", stripe: "#b91c1c", name: "QANTAS" },
      NZ: { tail: "#0f172a", stripe: "#14b8a6", name: "AIR NZ" },
      AE: { tail: "#b91c1c", stripe: "#ca8a04", name: "EMIRATES" },
      CA: { tail: "#dc2626", stripe: "#0f172a", name: "AIR CANADA" }
    };
    const liv = liveryMap[ctry] || { tail: "#0284c7", stripe: "#0369a1", name: "INT'L AIR" };
    const blink = Math.floor((time || 0) / 420) % 2 === 0;
    const sc = typeof o.scale === "number" ? o.scale : 1.32;
    const altY = o.altY || 0;
    const isRolling = Boolean(o.isRolling || altY > 1);
    const P = (dx, dz, dy) => [wx + dx * sc, wz + dz * sc, altY + dy * sc];

    // 1. Apron Stand Ground Shadow (stays on tarmac wy=1.5 even as jet climbs!)
    const shOff = altY * 0.65;
    const shNose = projectIso(wx + dir * 98 * sc + shOff, wz + 6 * sc + shOff * 0.4, 1.5, camX, camZ);
    const shTail = projectIso(wx - dir * 98 * sc + shOff, wz + 6 * sc + shOff * 0.4, 1.5, camX, camZ);
    const shWingN = projectIso(wx - dir * 18 * sc + shOff, wz - 96 * sc + shOff * 0.4, 1.5, camX, camZ);
    const shWingS = projectIso(wx - dir * 18 * sc + shOff, wz + 100 * sc + shOff * 0.4, 1.5, camX, camZ);
    ctx.save();
    ctx.fillStyle = altY > 8 ? "rgba(9, 13, 22, 0.18)" : "rgba(9, 13, 22, 0.30)";
    ctx.beginPath();
    ctx.moveTo(shNose.sx, shNose.sy);
    ctx.lineTo(shWingN.sx, shWingN.sy);
    ctx.lineTo(shTail.sx, shTail.sy);
    ctx.lineTo(shWingS.sx, shWingS.sy);
    ctx.closePath();
    ctx.fill();

    // 2. Landing Gear Struts (Nose + Main bogies resting squarely on tarmac when grounded!)
    const drawPolyPlane = (pts, fill, stroke = "#334155", lw = 1.5) => {
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const pp = projectIso(pts[i][0], pts[i][1], pts[i][2], camX, camZ);
        if (i === 0) ctx.moveTo(pp.sx, pp.sy);
        else ctx.lineTo(pp.sx, pp.sy);
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        ctx.stroke();
      }
    };
    if (altY < 16) {
      for (const [gx, gz] of [[dir * 66, 0], [-dir * 6, -18], [-dir * 6, 18]]) {
        const gb = projectIso(wx + gx * sc, wz + gz * sc, altY + 1, camX, camZ);
        const gt = projectIso(wx + gx * sc, wz + gz * sc, altY + 16 * sc, camX, camZ);
        ctx.strokeStyle = "#334155"; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.moveTo(gb.sx, gb.sy); ctx.lineTo(gt.sx, gt.sy); ctx.stroke();
        ctx.fillStyle = "#0f172a";
        ctx.beginPath(); ctx.arc(gb.sx, gb.sy, 4.8, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 3. Far Swept Delta Wing (North wing) + Twin Underwing Turbofan Engines
    drawPolyPlane(
      [P(dir * 26, -13, 21), P(-dir * 34, -98, 25), P(-dir * 52, -96, 25), P(-dir * 24, -13, 21)],
      "#e2e8f0", "#475569", 1.6
    );
    drawIsoTexturedBox(ctx, wx - 20 * sc, wz - 56 * sc, altY + 12 * sc, 34 * sc, 15 * sc, 13 * sc, {
      topMat: "#f8fafc", wallUMat: "#cbd5e1", wallVMat: liv.tail, shadow: false, relief: false
    }, camX, camZ);

    // 4. Tail Horizontal Stabilizers
    drawPolyPlane(
      [P(-dir * 68, -6, 27), P(-dir * 96, -44, 30), P(-dir * 106, -42, 30), P(-dir * 88, -6, 27)],
      "#cbd5e1", "#475569", 1.4
    );

    // 5. Sleek Widebody Cylindrical White Fuselage (elevated on gear!)
    drawIsoTexturedBox(ctx, wx - 86 * sc, wz - 16 * sc, altY + 15 * sc, 172 * sc, 32 * sc, 27 * sc, {
      topMat: "#ffffff", wallUMat: "#f8fafc", wallVMat: "#cbd5e1", shadow: false, relief: false, strokeU: "#475569", strokeV: "#334155"
    }, camX, camZ);
    // Aerodynamic Tapered Nose Cone + Cockpit Windshield
    const noseTip = projectIso(wx + dir * 114 * sc, wz, altY + 25 * sc, camX, camZ);
    const noseTop = projectIso(wx + dir * 84 * sc, wz - 13 * sc, altY + 42 * sc, camX, camZ);
    const noseMid = projectIso(wx + dir * 84 * sc, wz + 16 * sc, altY + 42 * sc, camX, camZ);
    const noseBot = projectIso(wx + dir * 84 * sc, wz + 16 * sc, altY + 15 * sc, camX, camZ);
    ctx.fillStyle = "#f8fafc"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(noseTop.sx, noseTop.sy); ctx.lineTo(noseTip.sx, noseTip.sy); ctx.lineTo(noseBot.sx, noseBot.sy); ctx.lineTo(noseMid.sx, noseMid.sy);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Dark Cockpit Glass Band
    const ckA = projectIso(wx + dir * 96 * sc, wz - 4 * sc, altY + 35 * sc, camX, camZ);
    const ckB = projectIso(wx + dir * 88 * sc, wz + 13 * sc, altY + 35 * sc, camX, camZ);
    ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 5.6;
    ctx.beginPath(); ctx.moveTo(ckA.sx, ckA.sy); ctx.lineTo(ckB.sx, ckB.sy); ctx.stroke();

    // Authentic Airline Cheatline Stripe + Cabin Passenger Windows along South Fuselage Wall
    const stA = projectIso(wx - 80 * sc, wz + 16.5 * sc, altY + 25 * sc, camX, camZ);
    const stB = projectIso(wx + 80 * sc, wz + 16.5 * sc, altY + 25 * sc, camX, camZ);
    ctx.strokeStyle = liv.stripe; ctx.lineWidth = 4.6;
    ctx.beginPath(); ctx.moveTo(stA.sx, stA.sy); ctx.lineTo(stB.sx, stB.sy); ctx.stroke();
    ctx.fillStyle = "#1e293b";
    for (let wi = -66; wi <= 66; wi += 12) {
      const wp = projectIso(wx + wi * sc, wz + 16.6 * sc, altY + 34 * sc, camX, camZ);
      ctx.fillRect(wp.sx - 2.2, wp.sy - 2.6, 4.4, 4.8);
    }

    // 6. Iconic Swept Vertical Tailfin (Local Carrier Livery!)
    drawPolyPlane(
      [P(-dir * 58, 0, 41), P(-dir * 92, 0, 90), P(-dir * 108, 0, 88), P(-dir * 90, 0, 37)],
      liv.tail, "#0f172a", 1.9
    );
    if (liv.cross) {
      const tp = projectIso(wx - dir * 86 * sc, wz + 1, altY + 66 * sc, camX, camZ);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(tp.sx - 7, tp.sy - 2.2, 14, 4.4);
      ctx.fillRect(tp.sx - 2.2, tp.sy - 7, 4.4, 14);
    }

    // 7. Near Swept Delta Wing (South wing) + Twin Underwing Engine + Blinking Nav Strobe!
    drawPolyPlane(
      [P(dir * 26, 13, 21), P(-dir * 34, 98, 25), P(-dir * 52, 96, 25), P(-dir * 24, 13, 21)],
      "#f1f5f9", "#475569", 1.6
    );
    drawIsoTexturedBox(ctx, wx - 20 * sc, wz + 42 * sc, altY + 12 * sc, 34 * sc, 15 * sc, 13 * sc, {
      topMat: "#f8fafc", wallUMat: "#e2e8f0", wallVMat: liv.tail, shadow: false, relief: false
    }, camX, camZ);
    const tipN = projectIso(wx - dir * 42 * sc, wz - 97 * sc, altY + 27 * sc, camX, camZ);
    const tipS = projectIso(wx - dir * 42 * sc, wz + 97 * sc, altY + 27 * sc, camX, camZ);
    ctx.fillStyle = blink ? "#4ade80" : "#15803d";
    ctx.beginPath(); ctx.arc(tipN.sx, tipN.sy, blink ? 4.6 : 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = blink ? "#ef4444" : "#991b1b";
    ctx.beginPath(); ctx.arc(tipS.sx, tipS.sy, blink ? 4.6 : 2.8, 0, Math.PI * 2); ctx.fill();

    // 8. Retractable Glass Boarding Jetbridge + Yellow Airport Pushback Tug (parked gate stands only!)
    if (!isRolling) {
      drawIsoTexturedBox(ctx, wx + dir * 28 * sc, wz - 72 * sc, 24, 18, 60 * sc, 16, {
        topMat: "#e2e8f0", wallUMat: "#bae6fd", wallVMat: "#0284c7", shadow: true, relief: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + dir * 118 * sc, wz - 8, 0, 28, 16, 12, {
        topMat: "#facc15", wallUMat: "#eab308", wallVMat: "#a16207", shadow: true, relief: false
      }, camX, camZ);
    }

    // Gate & Airline Stand Tag
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const lPt = projectIso(wx, wz, altY + 96 * sc, camX, camZ);
      const tag = isRolling ? `🛫 ${liv.name} • ${o.gateLabel || "TAKEOFF"}` : `✈ ${o.gateLabel || "GATE A1"} • ${liv.name}`;
      const bw = Math.max(132, tag.length * 6.9 + 18);
      window.ZCR.drawRoundedBox(ctx, lPt.sx - bw * 0.5, lPt.sy - 11, bw, 20, 5, "rgba(15, 23, 42, 0.88)", isRolling ? "#facc15" : "#38bdf8", 1.5);
      window.ZCR.drawCrispText(ctx, tag, lPt.sx, lPt.sy + 2.5, {
        size: 10.0, align: "center", family: window.ZCR.FONT_MONO, color: "#fef08a", outline: null
      });
    }
    ctx.restore();
  }

  // --- MASSIVE 3D CURVED-ARCH STEEL AVIATION MAINTENANCE HANGAR & RADAR DOME (FOR MULTI-TILE OPEN-AIR AIRPORTS!) ---
  function drawIsoAirportHangar3D(ctx, wx, wz, opts, camX, camZ, time) {
    const o = opts || {};
    const cPt = projectIso(wx, wz, 50, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -360 - zp.x || cPt.sx > VIEW_W + 360 + zp.x || cPt.sy < -260 - zp.y || cPt.sy > VIEW_H + 260 + zp.y) return;
    const hw = o.w || 280;
    const hd = o.d || 156;
    const hh = o.h || 104;
    const accent = o.accentColor || "#dc2626";
    // Main Corrugated Aviation Steel Hangar Hall
    drawIsoTexturedBox(ctx, wx - hw * 0.5, wz - hd * 0.5, 0, hw, hd, hh, {
      topMat: "#e2e8f0", wallUMat: "#cbd5e1", wallVMat: "#94a3b8", shadow: true, relief: false, strokeU: "#334155", strokeV: "#1e293b"
    }, camX, camZ);
    // Sweeping Arched Roof Vault Crown
    drawIsoTexturedBox(ctx, wx - hw * 0.46, wz - hd * 0.42, hh, hw * 0.92, hd * 0.84, 24, {
      topMat: "#f8fafc", wallUMat: "#e2e8f0", wallVMat: "#cbd5e1", shadow: false, relief: false
    }, camX, camZ);
    // Wide Open Dark Hangar Bay Opening along South Facade + Airline Accent Fascia Stripe
    drawIsoTexturedBox(ctx, wx - hw * 0.38, wz + hd * 0.5 - 4, 2, hw * 0.76, 6, hh * 0.68, {
      topMat: "#0f172a", wallUMat: "#0f172a", wallVMat: "#1e293b", shadow: false, relief: false
    }, camX, camZ);
    drawIsoTexturedBox(ctx, wx - hw * 0.5, wz + hd * 0.5 - 3, hh - 16, hw, 5, 14, {
      topMat: accent, wallUMat: accent, wallVMat: accent, shadow: false, relief: false
    }, camX, camZ);
    // Glowing Rotating Airport Radar Radome on Roof
    const rPt = projectIso(wx + hw * 0.30, wz - hd * 0.15, hh + 38, camX, camZ);
    ctx.save();
    ctx.fillStyle = "#f8fafc";
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(rPt.sx, rPt.sy, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const sPt = projectIso(wx, wz + hd * 0.5 + 4, hh - 6, camX, camZ);
      const lbl = o.label || "✈ AVIATION HANGAR";
      const bw = Math.max(146, lbl.length * 7.2 + 18);
      window.ZCR.drawRoundedBox(ctx, sPt.sx - bw * 0.5, sPt.sy - 11, bw, 22, 5, "rgba(15, 23, 42, 0.90)", accent, 1.8);
      window.ZCR.drawCrispText(ctx, lbl, sPt.sx, sPt.sy + 3, {
        size: 10.2, align: "center", family: window.ZCR.FONT_MONO, color: "#ffffff", outline: null
      });
    }
    ctx.restore();
  }

  // --- DEDICATED 3D AIRPORT BUS STATION CANOPY (STRICTLY SEPARATED FROM FLIGHT TERMINAL & TRAM/RAIL!) ---
  function drawIsoAirportBusBay3D(ctx, wx, wz, opts, camX, camZ, time) {
    const o = opts || {};
    const cPt = projectIso(wx, wz, 20, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -220 - zp.x || cPt.sx > VIEW_W + 220 + zp.x || cPt.sy < -180 - zp.y || cPt.sy > VIEW_H + 180 + zp.y) return;

    const isNear = Boolean(o.isNear);
    const accent = o.accentColor || "#eab308";
    // Raised Bus Boarding Curb Pad + Twin Steel Canopy Columns + Sleek Weather Canopy
    drawIsoTexturedBox(ctx, wx - 48, wz - 16, 4, 96, 32, 4, {
      topMat: "#cbd5e1", wallUMat: "#94a3b8", wallVMat: "#64748b", shadow: true, relief: false
    }, camX, camZ);
    drawIsoTexturedBox(ctx, wx - 42, wz - 12, 8, 6, 6, 46, { topMat: "#475569", wallUMat: "#64748b", wallVMat: "#334155", shadow: false }, camX, camZ);
    drawIsoTexturedBox(ctx, wx + 36, wz - 12, 8, 6, 6, 46, { topMat: "#475569", wallUMat: "#64748b", wallVMat: "#334155", shadow: false }, camX, camZ);
    drawIsoTexturedBox(ctx, wx - 54, wz - 20, 54, 108, 40, 8, {
      topMat: "#f8fafc", wallUMat: accent, wallVMat: "#1e293b", shadow: false, relief: false
    }, camX, camZ);
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const bob = isNear ? Math.sin((time || 0) * 0.01) * 3 : 0;
      const pTop = projectIso(wx, wz, 76 + bob, camX, camZ);
      const lbl = isNear ? `🚌 ${o.label || "AIRPORT BUS STATION"} [E]` : `🚌 ${o.label || "BUS STATION"}`;
      const bw = Math.max(124, lbl.length * 6.8 + 18);
      window.ZCR.drawRoundedBox(ctx, pTop.sx - bw * 0.5, pTop.sy - 12, bw, 22, 6, isNear ? "#facc15" : "#0f172a", accent, isNear ? 2.2 : 1.6);
      window.ZCR.drawCrispText(ctx, lbl, pTop.sx, pTop.sy + 2.8, {
        size: 10.2, align: "center", family: window.ZCR.FONT_MONO, color: isNear ? "#090d16" : "#fde047", outline: null
      });
    }
  }

  // --- 3D SWISS ALPINE AUTOBAHN TUNNEL PORTAL (GOTTHARD A2 / SAN BERNARDINO A13 / A8 — STRICTLY GROUND-LEVEL!) ---
  function drawIsoHighwayTunnelPortal3D(ctx, wx, wz, axis, hwCode, label, camX, camZ, time, baseY = 0, halfSpanOverride = null) {
    // Always anchor tunnel foundations & embankments solidly to ground level (wy = 0 — ZERO floating gap!)
    const by = Math.max(0, typeof baseY === "number" ? baseY : 0);
    const cPt = projectIso(wx, wz, 34 + by, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -280 - zp.x || cPt.sx > VIEW_W + 280 + zp.x || cPt.sy < -200 - zp.y || cPt.sy > VIEW_H + 200 + zp.y) return;

    const isEW = axis !== "z";
    const hs = typeof halfSpanOverride === "number" ? halfSpanOverride : (isEW ? 158 : 144);
    const wallTopH = 74 + by;
    // Ground-level dark recessed tunnel bore interior shadow + concrete abutment foundations anchored at wy = 0!
    if (isEW) {
      // Recessed tunnel road mouth shadow flush with narrow European Autobahn deck
      fillIsoGroundRect(ctx, wx - 22, wz - (hs - 14), 44, (hs - 14) * 2, by + 0.7, "rgba(9, 13, 22, 0.72)", camX, camZ, null, null);
      // Solid grounded outer alpine rock-and-concrete wing embankments (grounded at wy = 0)
      drawIsoTexturedBox(ctx, wx - 24, wz - hs - 38, 0, 48, 28, wallTopH - 14, { topMat: "alpine_grass", wallMat: "masonry_wall", shadow: true, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, wx - 24, wz + hs + 10, 0, 48, 28, wallTopH - 14, { topMat: "alpine_grass", wallMat: "masonry_wall", shadow: true, relief: false }, camX, camZ);
      // Twin reinforced concrete portal abutment piers anchored firmly at wy = 0
      drawIsoTexturedBox(ctx, wx - 18, wz - hs - 12, 0, 36, 26, wallTopH, { topMat: "swiss_cobble", wallMat: "masonry_wall", shadow: true, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, wx - 18, wz + hs - 14, 0, 36, 26, wallTopH, { topMat: "swiss_cobble", wallMat: "masonry_wall", shadow: true, relief: false }, camX, camZ);
      // Tunnel concrete portal lintel & alpine-turf mountain crown spanning the ground-level carriageway
      drawIsoTexturedBox(ctx, wx - 22, wz - hs - 12, wallTopH - 2, 44, (hs + 12) * 2, 26, { topMat: "alpine_grass", wallMat: "masonry_wall", shadow: false, relief: false }, camX, camZ);
    } else {
      fillIsoGroundRect(ctx, wx - (hs - 14), wz - 22, (hs - 14) * 2, 44, by + 0.7, "rgba(9, 13, 22, 0.72)", camX, camZ, null, null);
      drawIsoTexturedBox(ctx, wx - hs - 38, wz - 24, 0, 28, 48, wallTopH - 14, { topMat: "alpine_grass", wallMat: "masonry_wall", shadow: true, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + hs + 10, wz - 24, 0, 28, 48, wallTopH - 14, { topMat: "alpine_grass", wallMat: "masonry_wall", shadow: true, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, wx - hs - 12, wz - 18, 0, 26, 36, wallTopH, { topMat: "swiss_cobble", wallMat: "masonry_wall", shadow: true, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, wx + hs - 14, wz - 18, 0, 26, 36, wallTopH, { topMat: "swiss_cobble", wallMat: "masonry_wall", shadow: true, relief: false }, camX, camZ);
      drawIsoTexturedBox(ctx, wx - hs - 12, wz - 22, wallTopH - 2, (hs + 12) * 2, 44, 26, { topMat: "alpine_grass", wallMat: "masonry_wall", shadow: false, relief: false }, camX, camZ);
    }

    // Glowing Swiss Emerald Tunnel Header Sign + Amber Sodium Tunnel Beacons!
    const hPt = projectIso(wx, wz, wallTopH + 24, camX, camZ);
    if (window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const txt = label || `${hwCode || "A2"} GOTTHARD TUNNEL`;
      const bw = Math.max(190, txt.length * 7.6 + 34);
      window.ZCR.drawRoundedBox(ctx, hPt.sx - bw * 0.5, hPt.sy - 16, bw, 28, 6, "#15803d", "#f8fafc", 2.2);
      window.ZCR.drawCrispText(ctx, `🏔️ ${txt}`, hPt.sx, hPt.sy + 3, {
        size: 11.5,
        align: "center",
        family: window.ZCR.FONT_MONO,
        color: "#ffffff",
        outline: null
      });
      ctx.save();
      const blink = 0.65 + Math.sin((time || 0) * 0.009) * 0.35;
      ctx.fillStyle = `rgba(251, 191, 36, ${blink.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(hPt.sx - bw * 0.5 + 10, hPt.sy - 2, 4, 0, Math.PI * 2);
      ctx.arc(hPt.sx + bw * 0.5 - 10, hPt.sy - 2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // --- TRUE 3D ARCHED SWISS STONE & STEEL LAKE/RIVER BRIDGE (PARAPETS, ARCH PIERS, BRIDGE LAMPS & SIGN!) ---
  // Draws ONE parapet side (West/East for N-S bridges, or North/South for E-W bridges) so players walk cleanly BETWEEN both railings!
  function drawIsoSwissBridgeSide3D(ctx, wx, wz, axis, spanLen, opts, camX, camZ, time) {
    const o = opts || {};
    const isNS = axis === "z";
    const cPt = projectIso(isNS ? wx : wx + spanLen * 0.5, isNS ? wz + spanLen * 0.5 : wz, 14, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -420 - zp.x || cPt.sx > VIEW_W + 420 + zp.x || cPt.sy < -260 - zp.y || cPt.sy > VIEW_H + 260 + zp.y) return;

    const wallMat = o.isWood ? "chalet_timber" : "zurich_limestone";
    const capMat = o.isWood ? "#92400e" : "#e2e8f0";
    const parapetH = o.isWood ? 15 : 18;
    const thick = 11;

    // 1. Underwater Masonry Bridge Foundation Spandrel + Arched Water Cutouts (when visible on outer sunlit/shaded side!)
    if (isNS) {
      // Lower bridge girder & arch piers dipping down to water level (-10)
      drawIsoTexturedBox(ctx, wx - thick * 0.5, wz, -9, thick, spanLen, 13, {
        topMat: "#94a3b8",
        wallMat: "masonry_wall",
        shadow: false,
        relief: false
      }, camX, camZ);
      // Raised 3D Granite Bridge Parapet Balustrade above deck (wy=4..22)
      drawIsoTexturedBox(ctx, wx - thick * 0.5, wz, 4, thick, spanLen, parapetH, {
        topMat: capMat,
        wallMat,
        shadow: false,
        relief: false
      }, camX, camZ);
      // Stone Bridge Pier Pillars & Heritage Bridge Lanterns spaced cleanly along the span!
      const step = Math.max(96, Math.floor(spanLen / Math.max(2, Math.round(spanLen / 110))));
      for (let off = 14; off <= spanLen - 12; off += step) {
        drawIsoTexturedBox(ctx, wx - 9, wz + off - 9, -9, 18, 18, parapetH + 20, {
          topMat: capMat,
          wallMat,
          shadow: false,
          relief: false
        }, camX, camZ);
        if (o.withLamps) {
          const lpB = projectIso(wx, wz + off, parapetH + 11, camX, camZ);
          const lpT = projectIso(wx, wz + off, parapetH + 40, camX, camZ);
          ctx.save();
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(lpB.sx, lpB.sy); ctx.lineTo(lpT.sx, lpT.sy); ctx.stroke();
          ctx.fillStyle = o.isNight ? "#fef08a" : "#e0f2fe";
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc(lpT.sx, lpT.sy, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
      }
    } else {
      // East-West Lake Causeway / Bridge Parapet + Underwater Stone Arch Piers!
      drawIsoTexturedBox(ctx, wx, wz - thick * 0.5, -9, spanLen, thick, 13, {
        topMat: "#94a3b8",
        wallMat: "masonry_wall",
        shadow: false,
        relief: false
      }, camX, camZ);
      drawIsoTexturedBox(ctx, wx, wz - thick * 0.5, 4, spanLen, thick, parapetH, {
        topMat: capMat,
        wallMat,
        shadow: false,
        relief: false
      }, camX, camZ);
      const step = Math.max(120, Math.floor(spanLen / Math.max(2, Math.round(spanLen / 160))));
      for (let off = 24; off <= spanLen - 20; off += step) {
        drawIsoTexturedBox(ctx, wx + off - 9, wz - 9, -9, 18, 18, parapetH + 20, {
          topMat: capMat,
          wallMat,
          shadow: false,
          relief: false
        }, camX, camZ);
      }
    }

    // Optional Crisp Swiss Bridge Nameplate Sign on Entrance Pier!
    if (o.label && window.ZCR && window.ZCR.drawRoundedBox && window.ZCR.drawCrispText) {
      const sPt = projectIso(isNS ? wx : wx + 68, isNS ? wz + 22 : wz, parapetH + 44, camX, camZ);
      const bw = Math.max(114, o.label.length * 7.2 + 20);
      window.ZCR.drawRoundedBox(ctx, sPt.sx - bw * 0.5, sPt.sy - 11, bw, 20, 5, "rgba(15, 23, 42, 0.90)", "#38bdf8", 1.6);
      window.ZCR.drawCrispText(ctx, o.label, sPt.sx, sPt.sy + 3, {
        size: 10.2,
        align: "center",
        family: window.ZCR.FONT_MONO,
        color: "#e0f2fe",
        outline: null
      });
    }
  }

  // --- AUTHENTIC 3D SWISS STREET-NAME SIGNPOST & DIRECTIONAL ROAD SIGNS (STRASSENSCHILDER, WEGWEISER & 50 KM/H ROUNDEL!) ---
  function drawIsoSwissRoadSign3D(ctx, wx, wz, spec, camX, camZ, time) {
    const camZoom = getCameraZoom();
    if (camZoom < 0.72) return;
    const base = projectIso(wx, wz, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (base.sx < -220 - zp.x || base.sx > VIEW_W + 220 + zp.x || base.sy < -180 - zp.y || base.sy > VIEW_H + 160 + zp.y) return;

    const s = spec || {};
    const top = projectIso(wx, wz, 96, camX, camZ);
    const mid = projectIso(wx, wz, 56, camX, camZ);
    const regPt = projectIso(wx, wz, 38, camX, camZ);

    ctx.save();
    // 1. Ground contact shadow + Steel base collar + Galvanized Swiss signpost pole
    ctx.fillStyle = "rgba(9, 13, 22, 0.34)";
    ctx.beginPath();
    ctx.ellipse(base.sx + 4, base.sy + 1, 10, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#334155";
    ctx.fillRect(base.sx - 4, base.sy - 6, 8, 6);
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(base.sx, base.sy - 4);
    ctx.lineTo(top.sx, top.sy);
    ctx.stroke();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(base.sx - 1.1, base.sy - 4);
    ctx.lineTo(top.sx - 1.1, top.sy);
    ctx.stroke();
    // Pole finial cap
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(top.sx, top.sy, 2.8, 0, Math.PI * 2);
    ctx.fill();

    const Z = window.ZCR || {};
    // 2. Authentic Real Street-View Street Name Plaques (US/CA Green, UK White/Red, Paris Blue/Green Enamel, Lisbon Azulejo Tile, Rome Marble, China Compass, Dublin Bilingual!)
    const isUS = Boolean(s.isUS);
    const rt = s.regionTheme || (isUS ? "us" : "ch");
    const ss = s.signStyle || "";
    const bladeStyle =
      ss === "pt_azulejo"
        ? { bg: "#f8fafc", bd: "#1d4ed8", fg: "#1e3a8a", accentBar: "#2563eb" }
        : ss === "it_marble"
        ? { bg: "#f5f0e6", bd: "#78716c", fg: "#1c1917", accentBar: "#b91c1c" }
        : ss === "ie_bilingual"
        ? { bg: "#064e3b", bd: "#facc15", fg: "#ffffff", accentBar: "#22c55e" }
        : ss === "ae_arabic"
        ? { bg: "#0f2d5e", bd: "#d4af37", fg: "#fef9c3", accentBar: "#ca8a04" }
        : ss === "cn_compass"
        ? { bg: "#0052a5", bd: "#ffffff", fg: "#ffffff", accentBar: "#f8fafc" }
        : rt === "us" || rt === "ca" || rt === "au" || rt === "nz"
        ? { bg: "#046a38", bd: "#ffffff", fg: "#ffffff" }
        : rt === "gb" || rt === "ie"
        ? { bg: "#f8fafc", bd: "#0f172a", fg: "#0f172a", accentBar: "#dc2626" }
        : rt === "fr"
        ? { bg: "#0f2d5e", bd: "#16a34a", fg: "#ffffff" }
        : rt === "de" || rt === "at" || rt === "nl"
        ? { bg: "#f8fafc", bd: "#1e3a8a", fg: "#0f172a" }
        : rt === "cn" || rt === "hk" || rt === "jp" || rt === "kr" || rt === "sg" || rt === "ae"
        ? { bg: "#0052a5", bd: "#ffffff", fg: "#ffffff" }
        : { bg: "#004b93", bd: "#ffffff", fg: "#ffffff" };
    const drawStreetBlade = (label, sx, sy, alignDir) => {
      if (!label) return;
      const w = Math.max(66, Math.min(156, label.length * 6.5 + 18));
      const h = 15;
      const x0 = alignDir >= 0 ? sx - 4 : sx - w + 4;
      const y0 = sy - h * 0.5;
      ctx.fillStyle = "rgba(9, 13, 22, 0.36)";
      ctx.fillRect(x0 + 1.5, y0 + 2, w, h);
      ctx.fillStyle = bladeStyle.bg;
      ctx.strokeStyle = bladeStyle.bd;
      ctx.lineWidth = 1.6;
      ctx.fillRect(x0, y0, w, h);
      ctx.strokeRect(x0 + 0.8, y0 + 0.8, w - 1.6, h - 1.6);
      if (bladeStyle.accentBar) {
        ctx.fillStyle = bladeStyle.accentBar;
        ctx.fillRect(x0 + 2, y0 + h - 3, w - 4, 1.8);
      }
      if (Z.drawCrispText) {
        Z.drawCrispText(ctx, label, x0 + w * 0.5, y0 + 10.6, {
          size: 8.6,
          align: "center",
          family: Z.FONT_MONO,
          color: bladeStyle.fg,
          outline: null
        });
      }
    };
    if (s.ewStreet) drawStreetBlade(s.ewStreet, top.sx, top.sy + 5, 1);
    if (s.nsStreet) drawStreetBlade(s.nsStreet, top.sx, top.sy + 22, -1);

    // 3. Authentic Regional Directional Road Arrow (Wegweiser / Expressway Pointer!)
    if (s.highwayCode || s.cityDest) {
      const isHwy = Boolean(s.highwayCode);
      const dir = s.arrowDir === -1 ? -1 : 1;
      const destText = isHwy ? `${s.highwayCode} ${s.highwayDest || ""}`.trim() : s.cityDest;
      const aw = Math.max(68, Math.min(152, destText.length * 6.5 + 26));
      const ah = 16;
      const ax = dir >= 0 ? mid.sx - 2 : mid.sx - aw + 2;
      const ay = mid.sy - ah * 0.5;

      const hwyArrowCol = rt === "de" || rt === "fr" || rt === "at" || rt === "nl" ? "#1d4ed8" : "#15803d";
      ctx.fillStyle = isHwy ? hwyArrowCol : "#1d4ed8";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      if (dir >= 0) {
        ctx.moveTo(ax, ay);
        ctx.lineTo(ax + aw - 9, ay);
        ctx.lineTo(ax + aw, ay + ah * 0.5);
        ctx.lineTo(ax + aw - 9, ay + ah);
        ctx.lineTo(ax, ay + ah);
      } else {
        ctx.moveTo(ax + aw, ay);
        ctx.lineTo(ax + 9, ay);
        ctx.lineTo(ax, ay + ah * 0.5);
        ctx.lineTo(ax + 9, ay + ah);
        ctx.lineTo(ax + aw, ay + ah);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (isHwy && Z.drawCrispText) {
        const shW = Math.max(18, Math.min(44, String(s.highwayCode).length * 6.2 + 6));
        const shX = dir >= 0 ? ax + 4 : ax + 11;
        ctx.fillStyle = rt === "cn" || rt === "jp" ? "#15803d" : rt === "us" ? "#f8fafc" : "#dc2626";
        ctx.fillRect(shX, ay + 2.5, shW, 11);
        ctx.strokeStyle = rt === "us" ? "#090d16" : "#ffffff";
        ctx.lineWidth = 0.9;
        ctx.strokeRect(shX, ay + 2.5, shW, 11);
        Z.drawCrispText(ctx, s.highwayCode, shX + shW * 0.5, ay + 10.4, {
          size: 7.0,
          align: "center",
          family: Z.FONT_MONO,
          color: rt === "us" ? "#090d16" : "#ffffff",
          outline: null
        });
        Z.drawCrispText(ctx, s.highwayDest || "EXPRESSWAY", shX + shW + 4, ay + 10.8, {
          size: 8.0,
          align: "left",
          family: Z.FONT_MONO,
          color: "#ffffff",
          outline: null
        });
      } else if (Z.drawCrispText) {
        Z.drawCrispText(ctx, destText, ax + aw * 0.5 + (dir >= 0 ? -3 : 3), ay + 10.8, {
          size: 8.4,
          align: "center",
          family: Z.FONT_MONO,
          color: "#ffffff",
          outline: null
        });
      }
    }

    // 4. Authentic Swiss Speed-Limit Roundel (Red Rim 50 / 30 km/h) OR Blue Pedestrian Zone Sign!
    if (s.isPedestrianZone) {
      ctx.fillStyle = "#1d4ed8";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(regPt.sx, regPt.sy, 9.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // White pedestrian figure silhouette
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(regPt.sx, regPt.sy - 3.8, 2.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(regPt.sx, regPt.sy - 1.5);
      ctx.lineTo(regPt.sx, regPt.sy + 2.5);
      ctx.moveTo(regPt.sx - 2.6, regPt.sy + 5.6);
      ctx.lineTo(regPt.sx, regPt.sy + 2.2);
      ctx.lineTo(regPt.sx + 2.8, regPt.sy + 5.6);
      ctx.stroke();
    } else if (s.speedLimit && isUS) {
      // Authentic White Rectangular US / California "SPEED LIMIT 35" Plaque!
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.8;
      ctx.fillRect(regPt.sx - 10, regPt.sy - 12, 20, 24);
      ctx.strokeRect(regPt.sx - 10, regPt.sy - 12, 20, 24);
      if (Z.drawCrispText) {
        Z.drawCrispText(ctx, "MPH", regPt.sx, regPt.sy - 4, { size: 5.8, align: "center", family: Z.FONT_MONO, color: "#090d16", outline: null });
        Z.drawCrispText(ctx, String(s.speedLimit), regPt.sx, regPt.sy + 8, { size: 10.0, align: "center", family: Z.FONT_MONO, color: "#090d16", outline: null });
      }
    } else if (s.speedLimit) {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.arc(regPt.sx, regPt.sy, 9.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (Z.drawCrispText) {
        Z.drawCrispText(ctx, String(s.speedLimit), regPt.sx, regPt.sy + 3.2, {
          size: 9.2,
          align: "center",
          family: Z.FONT_MONO,
          color: "#090d16",
          outline: null
        });
      }
    }
    ctx.restore();
  }

  // --- AUTHENTIC 3D SWISS TRAM & BUS HALTESTELLE (STATION SHELTER, AGENCY TOTEM WITH ZVV/VBZ/VBG/BVB/TPG/POSTAUTO LOGO & LIVE DISPLAY!) ---
  function drawIsoTramStopShelter3D(ctx, wx, wz, spec, camX, camZ, time) {
    const camZoom = getCameraZoom();
    if (camZoom < 0.65) return;
    const cPt = projectIso(wx, wz, 28, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -260 - zp.x || cPt.sx > VIEW_W + 260 + zp.x || cPt.sy < -200 - zp.y || cPt.sy > VIEW_H + 180 + zp.y) return;

    const s = spec || {};
    const isNS = s.axis === "z";
    const isNight = Boolean(s.isNight);
    const agencyColor = s.badgeColor || "#005bbb";
    const agencyTag = s.agency || "VBZ";
    const netTag = s.network || "ZVV";
    const stopName = s.stopName || "HALTESTELLE";
    const hasStop = Boolean(s.hasStoppedVehicle);
    const Z = window.ZCR || {};

    // Shelter footprint (compact curb-aligned glass pavilion so it never blocks lanes or doorways!)
    const lx = isNS ? 16 : 62;
    const lz = isNS ? 58 : 16;
    const x0 = wx - lx * 0.5;
    const z0 = wz - lz * 0.5;

    // 1. Raised Swiss Granite Boarding Curb Slab + Yellow Tactile Boarding Strip!
    drawIsoTexturedBox(ctx, x0 - 4, z0 - 2, 0, lx + 8, lz + 6, 5, {
      topMat: "#e2e8f0",
      wallUMat: "#cbd5e1",
      wallVMat: "#94a3b8",
      shadow: true,
      relief: false
    }, camX, camZ);
    // Yellow Swiss Tactile Platform Edge Line facing the tracks/bus lane
    const t0 = isNS
      ? projectIso(x0 + lx + 2, z0 - 1, 5.4, camX, camZ)
      : projectIso(x0 - 3, z0 + lz + 2, 5.4, camX, camZ);
    const t1 = isNS
      ? projectIso(x0 + lx + 2, z0 + lz + 3, 5.4, camX, camZ)
      : projectIso(x0 + lx + 3, z0 + lz + 2, 5.4, camX, camZ);
    ctx.save();
    ctx.strokeStyle = hasStop ? "#4ade80" : "#facc15";
    ctx.lineWidth = hasStop ? 3.2 : 2.4;
    ctx.beginPath();
    ctx.moveTo(t0.sx, t0.sy);
    ctx.lineTo(t1.sx, t1.sy);
    ctx.stroke();

    // 2. Waiting Bench inside shelter
    const bx = isNS ? x0 + 3 : x0 + 12;
    const bz = isNS ? z0 + 12 : z0 + 3;
    drawIsoTexturedBox(ctx, bx, bz, 5, isNS ? 8 : 34, isNS ? 32 : 8, 12, {
      topMat: "#92400e",
      wallUMat: "#78350f",
      wallVMat: "#451a03",
      shadow: false,
      relief: false
    }, camX, camZ);

    // 3. Sleek Translucent Safety-Glass Back Panel + Anthracite Steel Posts
    const gA = isNS
      ? projectIso(x0 + 1, z0 + 2, 5, camX, camZ)
      : projectIso(x0 + 2, z0 + 1, 5, camX, camZ);
    const gB = isNS
      ? projectIso(x0 + 1, z0 + lz - 2, 5, camX, camZ)
      : projectIso(x0 + lx - 2, z0 + 1, 5, camX, camZ);
    const gC = isNS
      ? projectIso(x0 + 1, z0 + lz - 2, 58, camX, camZ)
      : projectIso(x0 + lx - 2, z0 + 1, 58, camX, camZ);
    const gD = isNS
      ? projectIso(x0 + 1, z0 + 2, 58, camX, camZ)
      : projectIso(x0 + 2, z0 + 1, 58, camX, camZ);
    ctx.fillStyle = isNight ? "rgba(125, 211, 252, 0.28)" : "rgba(186, 230, 253, 0.36)";
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(gA.sx, gA.sy);
    ctx.lineTo(gB.sx, gB.sy);
    ctx.lineTo(gC.sx, gC.sy);
    ctx.lineTo(gD.sx, gD.sy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner Swiss Transit Map Display Box (illuminated glass vitrine on back panel)
    const mX = (gA.sx + gB.sx + gC.sx + gD.sx) * 0.25;
    const mY = (gA.sy + gB.sy + gC.sy + gD.sy) * 0.25;
    ctx.fillStyle = isNight ? "#fef9c3" : "#f8fafc";
    ctx.strokeStyle = agencyColor;
    ctx.lineWidth = 1.4;
    ctx.fillRect(mX - 9, mY - 10, 18, 20);
    ctx.strokeRect(mX - 9, mY - 10, 18, 20);
    // Tiny colored transit line squiggles inside the timetable glass case
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(mX - 6, mY - 4); ctx.lineTo(mX + 6, mY - 4);
    ctx.stroke();
    ctx.strokeStyle = "#005bbb";
    ctx.beginPath();
    ctx.moveTo(mX - 6, mY + 2); ctx.lineTo(mX + 6, mY - 1);
    ctx.stroke();

    // 4. Cantilevered Modern Swiss Shelter Glass Roof Canopy (wy = 58..63)
    drawIsoTexturedBox(ctx, x0 - 3, z0 - 2, 58, lx + 6, lz + 8, 5, {
      topMat: "#334155",
      wallUMat: agencyColor,
      wallVMat: "#0f172a",
      shadow: false,
      relief: false
    }, camX, camZ);

    // 5. Iconic Swiss Haltestellen-Stele (Agency Totem Pole with Green/Yellow 'H', Company Logo & Live DFI LED Screen!)
    const totX = isNS ? x0 + lx + 2 : x0 + lx + 12;
    const totZ = isNS ? z0 + lz + 10 : z0 + lz * 0.5 + 2;
    const totB = projectIso(totX, totZ, 4, camX, camZ);
    const totT = projectIso(totX, totZ, 82, camX, camZ);

    // Totem steel pillar + agency header panel
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 6.2;
    ctx.beginPath();
    ctx.moveTo(totB.sx, totB.sy);
    ctx.lineTo(totT.sx, totT.sy);
    ctx.stroke();
    ctx.strokeStyle = agencyColor;
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(totB.sx, totB.sy - 18);
    ctx.lineTo(totT.sx, totT.sy);
    ctx.stroke();

    // Official Swiss Green/Yellow 'H' (Haltestelle) Top Roundel!
    ctx.fillStyle = "#facc15";
    ctx.strokeStyle = "#15803d";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(totT.sx, totT.sy - 8, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (Z.drawCrispText) {
      Z.drawCrispText(ctx, "H", totT.sx, totT.sy - 4.5, {
        size: 10.2,
        align: "center",
        family: Z.FONT_MONO,
        color: "#14532d",
        outline: null
      });
    }

    // Illuminated Stop Nameplate + Company Logo + Real-Time Departure Display (DFI) above shelter!
    const roofPt = projectIso(wx, wz, 76, camX, camZ);
    const pulse = hasStop ? 0.5 + 0.5 * Math.sin((time || 0) * 0.014) : 0;
    const headerTxt = netTag && netTag !== agencyTag ? `${agencyTag} • ${netTag}` : agencyTag;
    const subTxt = hasStop ? `● HALT • ${stopName}` : `H ${stopName}`;
    const bw = Math.max(96, Math.max(headerTxt.length, subTxt.length) * 6.4 + 20);
    if (Z.drawRoundedBox && Z.drawCrispText) {
      // Agency Colored Header + Dark DFI Departure Strip
      Z.drawRoundedBox(
        ctx,
        roofPt.sx - bw * 0.5,
        roofPt.sy - 22,
        bw,
        29,
        5,
        hasStop ? "rgba(6, 78, 59, 0.96)" : "rgba(15, 23, 42, 0.92)",
        hasStop ? (pulse > 0.4 ? "#4ade80" : "#facc15") : agencyColor,
        hasStop ? 2.2 : 1.7
      );
      // Agency Ribbon Bar
      ctx.fillStyle = agencyColor;
      ctx.fillRect(roofPt.sx - bw * 0.5 + 2, roofPt.sy - 20, bw - 4, 11);
      const isYellowAgency = agencyColor === "#eab308" || agencyColor === "#facc15";
      Z.drawCrispText(ctx, headerTxt, roofPt.sx, roofPt.sy - 11.4, {
        size: 8.2,
        align: "center",
        family: Z.FONT_MONO,
        color: isYellowAgency ? "#090d16" : "#ffffff",
        outline: null
      });
      // Real-Time Stop Name / Live Boarding Status
      Z.drawCrispText(ctx, subTxt, roofPt.sx, roofPt.sy + 2.2, {
        size: 8.6,
        align: "center",
        family: Z.FONT_MONO,
        color: hasStop ? "#fde047" : "#fbbf24",
        outline: null
      });
    }
    ctx.restore();
  }

  // Helper: Draw Switzerland's iconic yellow-and-white illuminated traffic-island bollard (Inselpfosten) topped with blue keep-right arrow roundel (Signal 2.34)!
  function drawSwissInselpfosten(ctx, wx, wz, baseY, dirSign, isNight, camX, camZ) {
    const bPt = projectIso(wx, wz, baseY, camX, camZ);
    const tPt = projectIso(wx, wz, baseY + 26, camX, camZ);
    ctx.save();
    // Soft night glow halo on the illuminated yellow bollard column
    if (isNight) {
      ctx.fillStyle = "rgba(250, 204, 21, 0.26)";
      ctx.beginPath();
      ctx.arc(tPt.sx, (bPt.sy + tPt.sy) * 0.5, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    // Yellow-and-white striped Swiss bollard cylinder
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 5.4;
    ctx.beginPath(); ctx.moveTo(bPt.sx, bPt.sy); ctx.lineTo(tPt.sx, tPt.sy + 6); ctx.stroke();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(bPt.sx, bPt.sy - 1); ctx.lineTo(tPt.sx, tPt.sy + 6); ctx.stroke();
    // Crisp white reflective horizontal band on bollard stem
    const midY = (bPt.sy + tPt.sy + 6) * 0.5;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(bPt.sx, midY + 2.5); ctx.lineTo(tPt.sx, midY - 2.5); ctx.stroke();
    // Iconic Swiss Royal-Blue Roundel (#1d4ed8) + White Downward-Right Keep-Right Arrow (Hindernis rechts umfahren!)
    ctx.fillStyle = "#1d4ed8";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(tPt.sx, tPt.sy, 6.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const sgn = dirSign < 0 ? -1 : 1;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tPt.sx - 2.6 * sgn, tPt.sy - 2.6);
    ctx.lineTo(tPt.sx + 2.6 * sgn, tPt.sy + 2.6);
    ctx.moveTo(tPt.sx + 2.6 * sgn, tPt.sy - 0.6);
    ctx.lineTo(tPt.sx + 2.6 * sgn, tPt.sy + 2.6);
    ctx.lineTo(tPt.sx - 0.6 * sgn, tPt.sy + 2.6);
    ctx.stroke();
    ctx.restore();
  }

  // --- AUTHENTIC 3D SWISS TRAFFIC ISLAND (VERKEHRSINSEL / SCHUTZINSEL WITH PEDESTRIAN REFUGE & INSELPFOSTEN BOLLARDS OR TRAM GUARD ISLAND!) ---
  function drawIsoSwissTrafficIsland3D(ctx, wx, wz, spec, camX, camZ, time) {
    const camZoom = getCameraZoom();
    if (camZoom < 0.62) return;
    const cPt = projectIso(wx, wz, 6, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -220 - zp.x || cPt.sx > VIEW_W + 220 + zp.x || cPt.sy < -160 - zp.y || cPt.sy > VIEW_H + 160 + zp.y) return;

    const s = spec || {};
    const isNS = s.axis === "z";
    const len = s.len || 84;
    const wid = s.wid || 16;
    const isNight = Boolean(s.isNight);
    const kind = s.kind || "pedestrian";

    if (kind === "tram_guard") {
      // Slender raised Swiss Tram-Boarding Safety Island (Tram-Schutzinsel) with brushed-steel pedestrian guardrail + keep-right bollard!
      const lx = isNS ? wid : len;
      const lz = isNS ? len : wid;
      const x0 = wx - lx * 0.5;
      const z0 = wz - lz * 0.5;
      drawIsoTexturedBox(ctx, x0, z0, 0.8, lx, lz, 6.5, {
        topMat: "#cbd5e1",
        wallUMat: "#94a3b8",
        wallVMat: "#64748b",
        shadow: true,
        relief: false
      }, camX, camZ);
      // Yellow safety edge facing tram track + stainless steel pedestrian guardrail along car-facing side
      ctx.save();
      const yA = projectIso(x0 + 3, z0 + 1, 7.6, camX, camZ);
      const yB = projectIso(x0 + lx - 3, z0 + 1, 7.6, camX, camZ);
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(yA.sx, yA.sy); ctx.lineTo(yB.sx, yB.sy); ctx.stroke();
      // Guardrail stanchions & horizontal bars protecting waiting passengers from cars
      const railZ = z0 + lz - 1.5;
      const posts = 4;
      for (let i = 0; i <= posts; i++) {
        const px = x0 + 10 + (i / posts) * (lx - 20);
        const pB = projectIso(px, railZ, 7.2, camX, camZ);
        const pT = projectIso(px, railZ, 23, camX, camZ);
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(pB.sx, pB.sy); ctx.lineTo(pT.sx, pT.sy); ctx.stroke();
      }
      for (const ry of [15, 22.5]) {
        const rA = projectIso(x0 + 10, railZ, ry, camX, camZ);
        const rB = projectIso(x0 + lx - 10, railZ, ry, camX, camZ);
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 2.0;
        ctx.beginPath(); ctx.moveTo(rA.sx, rA.sy); ctx.lineTo(rB.sx, rB.sy); ctx.stroke();
      }
      ctx.restore();
      drawSwissInselpfosten(ctx, x0 + 6, wz, 7.2, 1, isNight, camX, camZ);
      return;
    }

    // Classic Swiss Raised Pedestrian Refuge Traffic Island (Verkehrsinsel / Schutzinsel) split cleanly by a 34px walkable level zebra-crossing pass-through!
    const gap = 34;
    const wingLen = Math.max(18, (len - gap) * 0.5);
    const drawCurbWing = (cx, cz, lx, lz) => {
      // Raised granite curb body with crisp stone bevel
      drawIsoTexturedBox(ctx, cx - lx * 0.5, cz - lz * 0.5, 0.8, lx, lz, 7.2, {
        topMat: "#d1d5db",
        wallUMat: "#94a3b8",
        wallVMat: "#475569",
        shadow: true,
        relief: false
      }, camX, camZ);
      // Recessed Swiss porphyry cobblestone infill inset on top of the island nose
      drawIsoTexturedBox(ctx, cx - lx * 0.5 + 3, cz - lz * 0.5 + 3, 7.9, Math.max(4, lx - 6), Math.max(4, lz - 6), 0.9, {
        topMat: "#9ca3af",
        wallUMat: "#64748b",
        wallVMat: "#475569",
        shadow: false,
        relief: false
      }, camX, camZ);
    };

    // Level central pedestrian refuge pad + bright yellow Swiss tactile blind-guide strips (Blindenleitlinien)!
    ctx.save();
    const padLx = isNS ? wid - 2 : gap;
    const padLz = isNS ? gap : wid - 2;
    const p0 = projectIso(wx - padLx * 0.5, wz - padLz * 0.5, 1.8, camX, camZ);
    const p1 = projectIso(wx + padLx * 0.5, wz - padLz * 0.5, 1.8, camX, camZ);
    const p2 = projectIso(wx + padLx * 0.5, wz + padLz * 0.5, 1.8, camX, camZ);
    const p3 = projectIso(wx - padLx * 0.5, wz + padLz * 0.5, 1.8, camX, camZ);
    ctx.fillStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(p0.sx, p0.sy); ctx.lineTo(p1.sx, p1.sy); ctx.lineTo(p2.sx, p2.sy); ctx.lineTo(p3.sx, p3.sy);
    ctx.closePath();
    ctx.fill();
    // Yellow tactile edge warning strips inside pedestrian refuge cut-through
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2.4;
    if (isNS) {
      const tA = projectIso(wx - padLx * 0.35, wz - 6, 2.2, camX, camZ);
      const tB = projectIso(wx - padLx * 0.35, wz + 6, 2.2, camX, camZ);
      const tC = projectIso(wx + padLx * 0.35, wz - 6, 2.2, camX, camZ);
      const tD = projectIso(wx + padLx * 0.35, wz + 6, 2.2, camX, camZ);
      ctx.beginPath(); ctx.moveTo(tA.sx, tA.sy); ctx.lineTo(tB.sx, tB.sy); ctx.moveTo(tC.sx, tC.sy); ctx.lineTo(tD.sx, tD.sy); ctx.stroke();
    } else {
      const tA = projectIso(wx - 7, wz - padLz * 0.34, 2.2, camX, camZ);
      const tB = projectIso(wx + 7, wz - padLz * 0.34, 2.2, camX, camZ);
      const tC = projectIso(wx - 7, wz + padLz * 0.34, 2.2, camX, camZ);
      const tD = projectIso(wx + 7, wz + padLz * 0.34, 2.2, camX, camZ);
      ctx.beginPath(); ctx.moveTo(tA.sx, tA.sy); ctx.lineTo(tB.sx, tB.sy); ctx.moveTo(tC.sx, tC.sy); ctx.lineTo(tD.sx, tD.sy); ctx.stroke();
    }
    ctx.restore();

    const wingOff = gap * 0.5 + wingLen * 0.5;
    if (isNS) {
      // Painter's order for N-S: North wing (-wz) first, South wing (+wz) second
      drawCurbWing(wx, wz - wingOff, wid, wingLen);
      drawSwissInselpfosten(ctx, wx, wz - wingOff - wingLen * 0.25, 8.6, 1, isNight, camX, camZ);
      drawCurbWing(wx, wz + wingOff, wid, wingLen);
      drawSwissInselpfosten(ctx, wx, wz + wingOff + wingLen * 0.25, 8.6, -1, isNight, camX, camZ);
    } else {
      // Painter's order for E-W: East wing (+wx, back) first, West wing (-wx, front) second
      drawCurbWing(wx + wingOff, wz, wingLen, wid);
      drawSwissInselpfosten(ctx, wx + wingOff + wingLen * 0.25, wz, 8.6, 1, isNight, camX, camZ);
      drawCurbWing(wx - wingOff, wz, wingLen, wid);
      drawSwissInselpfosten(ctx, wx - wingOff - wingLen * 0.25, wz, 8.6, 1, isNight, camX, camZ);
    }
  }

  // --- AUTHENTIC 3D SWISS ROUNDABOUT CENTRAL ISLAND (KREISEL / GIRATOIRE / ROTONDA WITH CHEVRON CURB, LANDSCAPING & KREISVERKEHR SIGN!) ---
  function drawIsoSwissRoundabout3D(ctx, wx, wz, spec, camX, camZ, time) {
    const camZoom = getCameraZoom();
    if (camZoom < 0.55) return;
    const cPt = projectIso(wx, wz, 10, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -240 - zp.x || cPt.sx > VIEW_W + 240 + zp.x || cPt.sy < -180 - zp.y || cPt.sy > VIEW_H + 180 + zp.y) return;

    const s = spec || {};
    const r = s.radius || 21;
    const h = s.height || 10.5;
    const variant = s.variant || "flowers"; // "fountain" | "flowers" | "pine"
    const isNight = Boolean(s.isNight);
    const steps = 18;

    const traceWorldCircle = (cx, cz, rad, wy, n = 22) => {
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 2;
        const p = projectIso(cx + Math.cos(a) * rad, cz + Math.sin(a) * rad, wy, camX, camZ);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.closePath();
    };

    ctx.save();
    // 1. Soft 3D Ground Contact Shadow beneath the raised Swiss granite roundabout island
    traceWorldCircle(wx + 3, wz + 3, r + 2.5, 1.2, 20);
    ctx.fillStyle = "rgba(9, 13, 22, 0.34)";
    ctx.fill();

    // 2. Depth-Sorted 3D Cylindrical Granite Curb Facets with Authentic Swiss Black-and-White Reflective Chevron Blocks!
    const facets = [];
    for (let i = 0; i < steps; i++) {
      const a0 = (i / steps) * Math.PI * 2;
      const a1 = ((i + 1) / steps) * Math.PI * 2;
      const am = (a0 + a1) * 0.5;
      const mx = wx + Math.cos(am) * r;
      const mz = wz + Math.sin(am) * r;
      facets.push({ i, a0, a1, depth: getIsoDepth(mx, mz) });
    }
    facets.sort((a, b) => a.depth - b.depth);

    for (const f of facets) {
      const b0 = projectIso(wx + Math.cos(f.a0) * r, wz + Math.sin(f.a0) * r, 1.2, camX, camZ);
      const b1 = projectIso(wx + Math.cos(f.a1) * r, wz + Math.sin(f.a1) * r, 1.2, camX, camZ);
      const t1 = projectIso(wx + Math.cos(f.a1) * r, wz + Math.sin(f.a1) * r, h, camX, camZ);
      const t0 = projectIso(wx + Math.cos(f.a0) * r, wz + Math.sin(f.a0) * r, h, camX, camZ);
      ctx.beginPath();
      ctx.moveTo(b0.sx, b0.sy); ctx.lineTo(b1.sx, b1.sy); ctx.lineTo(t1.sx, t1.sy); ctx.lineTo(t0.sx, t0.sy);
      ctx.closePath();
      // Alternating Swiss black-and-white reflective chevron curb blocks around the roundabout drum!
      ctx.fillStyle = f.i % 2 === 0 ? "#e2e8f0" : "#1e293b";
      ctx.fill();
      ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    // 3. Brushed Granite Coping Rim + Lush Manicured Swiss Alpine Lawn Cap!
    traceWorldCircle(wx, wz, r, h, 22);
    ctx.fillStyle = "#cbd5e1";
    ctx.fill();
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    traceWorldCircle(wx, wz, r - 3.2, h + 0.8, 20);
    ctx.fillStyle = "#15803d";
    ctx.fill();
    traceWorldCircle(wx, wz, r - 6.5, h + 2.4, 18);
    ctx.fillStyle = "#22c55e";
    ctx.fill();

    // 4. City-Specific Swiss Roundabout Centerpiece (Stone Brunnen Fountain, Swiss Geranium Cross Flowerbed, or Alpine Dwarf Pine!)
    const topC = projectIso(wx, wz, h + 3, camX, camZ);
    if (variant === "fountain") {
      // Classic Swiss Stone Roundabout Fountain (Brunnen) with animated sparkling water spray!
      traceWorldCircle(wx, wz, 9.5, h + 3.2, 12);
      ctx.fillStyle = "#94a3b8";
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.2;
      ctx.fill(); ctx.stroke();
      traceWorldCircle(wx, wz, 6.8, h + 4.4, 12);
      ctx.fillStyle = "#0ea5e9";
      ctx.fill();
      // Central limestone pedestal + sparkling water arcs
      ctx.fillStyle = "#cbd5e1";
      ctx.strokeStyle = "#334155";
      ctx.fillRect(topC.sx - 3, topC.sy - 15, 6, 13);
      ctx.strokeRect(topC.sx - 3, topC.sy - 15, 6, 13);
      const spray = Math.sin((time || 0) * 0.012) * 1.6;
      ctx.strokeStyle = "rgba(224, 242, 254, 0.88)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(topC.sx, topC.sy - 15);
      ctx.quadraticCurveTo(topC.sx - 6, topC.sy - 21 - spray, topC.sx - 8, topC.sy - 4);
      ctx.moveTo(topC.sx, topC.sy - 15);
      ctx.quadraticCurveTo(topC.sx + 6, topC.sy - 21 - spray, topC.sx + 8, topC.sy - 4);
      ctx.stroke();
    } else if (variant === "pine") {
      // Sculpted Swiss Alpine Dwarf Spruce + Jura Limestone Boulders
      ctx.fillStyle = "#94a3b8";
      ctx.beginPath();
      ctx.ellipse(topC.sx - 7, topC.sy + 1, 5, 3.2, 0, 0, Math.PI * 2);
      ctx.ellipse(topC.sx + 6, topC.sy + 2, 4.2, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();
      // 3-tier alpine pine
      ctx.fillStyle = "#451a03";
      ctx.fillRect(topC.sx - 2, topC.sy - 6, 4, 7);
      const tiers = [
        [topC.sx, topC.sy - 26, 9, 10, "#14532d"],
        [topC.sx, topC.sy - 19, 12, 10, "#166534"],
        [topC.sx, topC.sy - 12, 14, 10, "#15803d"]
      ];
      for (const [tx, ty, tw, th, col] of tiers) {
        ctx.fillStyle = col;
        ctx.strokeStyle = "#052e16";
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(tx, ty); ctx.lineTo(tx - tw, ty + th); ctx.lineTo(tx + tw, ty + th);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    } else {
      // Vibrant Swiss Red-and-White Geranium Flowerbed with Subtle Swiss Cross Floral Pattern!
      const flPts = [
        [-6, -3, "#ef4444"], [6, -3, "#ef4444"], [-6, 3, "#ef4444"], [6, 3, "#ef4444"],
        [0, -4, "#ffffff"], [0, 4, "#ffffff"], [-4, 0, "#ffffff"], [4, 0, "#ffffff"], [0, 0, "#ffffff"]
      ];
      for (const [fx, fy, col] of flPts) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(topC.sx + fx, topC.sy + fy, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. Authentic Swiss Blue Roundabout Sign (Kreisverkehr, Signal 2.41.1 — 3 White Circular Arrows in Blue Circle) + Black/White Direction Chevrons!
    const signBase = projectIso(wx - r * 0.56, wz + r * 0.36, h + 1, camX, camZ);
    const signTop = projectIso(wx - r * 0.56, wz + r * 0.36, h + 27, camX, camZ);
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(signBase.sx, signBase.sy); ctx.lineTo(signTop.sx, signTop.sy); ctx.stroke();
    // Small black-and-white Swiss directional chevron strip right below the blue roundel
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.0;
    ctx.fillRect(signTop.sx - 11, signTop.sy + 7, 22, 6);
    ctx.strokeRect(signTop.sx - 11, signTop.sy + 7, 22, 6);
    ctx.fillStyle = "#0f172a";
    for (const cxOff of [-7, -1, 5]) {
      ctx.beginPath();
      ctx.moveTo(signTop.sx + cxOff + 3, signTop.sy + 7.5);
      ctx.lineTo(signTop.sx + cxOff, signTop.sy + 10);
      ctx.lineTo(signTop.sx + cxOff + 3, signTop.sy + 12.5);
      ctx.lineTo(signTop.sx + cxOff + 5, signTop.sy + 12.5);
      ctx.lineTo(signTop.sx + cxOff + 2, signTop.sy + 10);
      ctx.lineTo(signTop.sx + cxOff + 5, signTop.sy + 7.5);
      ctx.closePath();
      ctx.fill();
    }
    // Royal-Blue Swiss Kreisverkehr Roundel with 3 Crisp Curved White Arrows!
    ctx.fillStyle = "#1d4ed8";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(signTop.sx, signTop.sy, 8.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.6;
    for (let k = 0; k < 3; k++) {
      const aStart = (k * Math.PI * 2) / 3 + 0.25;
      const aEnd = aStart + 1.32;
      ctx.beginPath();
      ctx.arc(signTop.sx, signTop.sy, 4.4, aStart, aEnd);
      ctx.stroke();
    }
    if (isNight) {
      ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
      ctx.beginPath();
      ctx.arc(signTop.sx, signTop.sy, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // --- TRUE 360° ROTATED 3D ISOMETRIC BOX (FOR SMOOTHLY TURNING CARS & VANS ORBITING SWISS KREISEL ROUNDABOUTS!) ---
  function drawIsoOrientedBox3D(ctx, cx, cz, baseY, len, wid, height, headingRad, opts, camX, camZ) {
    const o = opts || {};
    const fx = Math.cos(headingRad);
    const fz = Math.sin(headingRad);
    // Right-hand perpendicular vector in (x=East, z=South) world coordinates: (-fz, fx)
    const rx = -fz;
    const rz = fx;
    const hl = len * 0.5;
    const hw = wid * 0.5;
    // 4 floor corners: 0=FrontLeft, 1=FrontRight, 2=RearRight, 3=RearLeft
    const pts = [
      { x: cx + fx * hl - rx * hw, z: cz + fz * hl - rz * hw },
      { x: cx + fx * hl + rx * hw, z: cz + fz * hl + rz * hw },
      { x: cx - fx * hl + rx * hw, z: cz - fz * hl + rz * hw },
      { x: cx - fx * hl - rx * hw, z: cz - fz * hl - rz * hw }
    ];

    ctx.save();
    // Optional rotated ground contact shadow
    if (o.shadow) {
      ctx.fillStyle = "rgba(9, 13, 22, 0.34)";
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const sp = projectIso(pts[i].x + 5, pts[i].z + 5, 1.2, camX, camZ);
        if (i === 0) ctx.moveTo(sp.sx, sp.sy);
        else ctx.lineTo(sp.sx, sp.sy);
      }
      ctx.closePath();
      ctx.fill();
    }

    const bot = pts.map((p) => projectIso(p.x, p.z, baseY, camX, camZ));
    const top = pts.map((p) => projectIso(p.x, p.z, baseY + height, camX, camZ));
    const strokeCol = o.stroke || "#0f172a";

    // Build all 4 vertical side faces & paint back-to-front by Iso depth so any arbitrary 360° rotation occludes cleanly!
    const faces = [
      { a: 0, b: 1, col: o.frontCol || o.sideCol || "#cbd5e1" }, // Front bumper / windshield face
      { a: 1, b: 2, col: o.sideCol || "#cbd5e1" },               // Right flank
      { a: 2, b: 3, col: o.rearCol || o.darkCol || "#64748b" },  // Rear bumper / tail face
      { a: 3, b: 0, col: o.darkCol || "#64748b" }                // Left flank
    ];
    for (const f of faces) {
      const mx = (pts[f.a].x + pts[f.b].x) * 0.5;
      const mz = (pts[f.a].z + pts[f.b].z) * 0.5;
      f.depth = getIsoDepth(mx, mz);
    }
    faces.sort((u, v) => u.depth - v.depth);

    ctx.lineWidth = 1.2;
    ctx.strokeStyle = strokeCol;
    for (const f of faces) {
      ctx.beginPath();
      ctx.moveTo(bot[f.a].sx, bot[f.a].sy);
      ctx.lineTo(bot[f.b].sx, bot[f.b].sy);
      ctx.lineTo(top[f.b].sx, top[f.b].sy);
      ctx.lineTo(top[f.a].sx, top[f.a].sy);
      ctx.closePath();
      ctx.fillStyle = f.col;
      ctx.fill();
      ctx.stroke();
    }

    // Top roof / hood surface
    ctx.beginPath();
    ctx.moveTo(top[0].sx, top[0].sy);
    ctx.lineTo(top[1].sx, top[1].sy);
    ctx.lineTo(top[2].sx, top[2].sy);
    ctx.lineTo(top[3].sx, top[3].sy);
    ctx.closePath();
    ctx.fillStyle = o.topCol || o.sideCol || "#e2e8f0";
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // --- AUTHENTIC 3D SWISS TRAFFIC LIGHT (AMPEL / LICHTSIGNALANLAGE WITH RED, RED+AMBER ROT-GELB, GREEN, AMBER, FUSSGÄNGERAMPEL & YELLOW CALL BOX!) ---
  function drawIsoSwissTrafficLight3D(ctx, wx, wz, spec, camX, camZ, time) {
    const camZoom = getCameraZoom();
    if (camZoom < 0.64) return;
    const base = projectIso(wx, wz, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (base.sx < -220 - zp.x || base.sx > VIEW_W + 220 + zp.x || base.sy < -200 - zp.y || base.sy > VIEW_H + 160 + zp.y) return;

    const s = spec || {};
    const state = s.state || "red"; // "red" | "red_amber" | "green" | "amber"
    const pedState = s.pedState || "red"; // "red" | "green"
    const armDirX = s.armDirX || 0;
    const armDirZ = s.armDirZ || 0;
    const isNight = Boolean(s.isNight);

    const poleTop = projectIso(wx, wz, 108, camX, camZ);
    const armTip = projectIso(wx + armDirX * 52, wz + armDirZ * 52, 108, camX, camZ);
    const pedBoxPt = projectIso(wx, wz, 54, camX, camZ);
    const btnPt = projectIso(wx, wz, 34, camX, camZ);

    const isRed = state === "red" || state === "red_amber";
    const isAmber = state === "amber" || state === "red_amber";
    const isGreen = state === "green";

    ctx.save();
    // 1. Ground shadow & dark-anthracite Swiss galvanized signal mast
    ctx.fillStyle = "rgba(9, 13, 22, 0.34)";
    ctx.beginPath(); ctx.ellipse(base.sx + 4, base.sy + 1, 10, 4.2, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#1e293b";
    ctx.fillRect(base.sx - 4.5, base.sy - 7, 9, 7);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.moveTo(base.sx, base.sy - 5); ctx.lineTo(poleTop.sx, poleTop.sy); ctx.stroke();
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(base.sx - 1.2, base.sy - 5); ctx.lineTo(poleTop.sx - 1.2, poleTop.sy); ctx.stroke();

    // Cantilevered overhead arm extending cleanly over the carriageway
    if (armDirX !== 0 || armDirZ !== 0) {
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 3.6;
      ctx.beginPath(); ctx.moveTo(poleTop.sx, poleTop.sy); ctx.lineTo(armTip.sx, armTip.sy); ctx.stroke();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.moveTo(poleTop.sx, poleTop.sy - 1.2); ctx.lineTo(armTip.sx, armTip.sy - 1.2); ctx.stroke();
    }

    // Helper: draw 3-Lens Vehicle Signal Head (Caltrans Yellow-Black in Bay Area vs White-Edged Black in Switzerland!)
    const isUS = Boolean(s.isUS);
    const drawSignalHead = (hx, hy, scale = 1.0) => {
      const hw = 11.5 * scale;
      const hh = 29 * scale;
      ctx.fillStyle = isUS ? "#ca8a04" : "#090d16";
      ctx.strokeStyle = isUS ? "#090d16" : "#f8fafc";
      ctx.lineWidth = 1.5 * scale;
      ctx.fillRect(hx - hw * 0.5, hy - hh * 0.5, hw, hh);
      ctx.strokeRect(hx - hw * 0.5, hy - hh * 0.5, hw, hh);

      const r = 3.2 * scale;
      const lamps = [
        { y: hy - 8.5 * scale, on: isRed, onCol: "#ff2a2a", glow: "rgba(239, 68, 68, 0.52)", offCol: "#450a0a" },
        { y: hy,               on: isAmber, onCol: "#facc15", glow: "rgba(250, 204, 21, 0.52)", offCol: "#422006" },
        { y: hy + 8.5 * scale, on: isGreen, onCol: "#22c55e", glow: "rgba(34, 197, 94, 0.52)", offCol: "#052e16" }
      ];
      for (const l of lamps) {
        if (l.on) {
          ctx.fillStyle = l.glow;
          ctx.beginPath(); ctx.arc(hx, l.y, r * (isNight ? 3.1 : 2.2), 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = l.on ? l.onCol : l.offCol;
        ctx.beginPath(); ctx.arc(hx, l.y, r, 0, Math.PI * 2); ctx.fill();
        // Crisp bright LED core dot
        if (l.on) {
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(hx - 0.6 * scale, l.y - 0.6 * scale, r * 0.36, 0, Math.PI * 2); ctx.fill();
        }
      }
    };

    // Draw Overhead Cantilever Signal Head + Secondary Mast Signal Head
    if (armDirX !== 0 || armDirZ !== 0) {
      drawSignalHead(armTip.sx, armTip.sy + 14, 1.0);
    }
    drawSignalHead(poleTop.sx, poleTop.sy + 18, 0.86);

    // Optional Swiss White-Bar Tram/Bus Priority Signal (Tram-Balkensignal — tiny square with crisp white vertical bar!)
    if (s.hasTramSignal && (armDirX !== 0 || armDirZ !== 0)) {
      const tx = (poleTop.sx + armTip.sx) * 0.5;
      const ty = (poleTop.sy + armTip.sy) * 0.5 + 11;
      ctx.fillStyle = "#090d16";
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.0;
      ctx.fillRect(tx - 5, ty - 5, 10, 10);
      ctx.strokeRect(tx - 5, ty - 5, 10, 10);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(tx, ty - 3.2); ctx.lineTo(tx, ty + 3.2); // White vertical 'GO' priority bar for Swiss ÖV!
      ctx.stroke();
    }

    // 2. Pedestrian Crossing Signal Box (Fussgängerampel — iconic Berlin Ampelmännchen hat-man when s.isBerlin!)
    ctx.fillStyle = "#0f172a";
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.1;
    ctx.fillRect(pedBoxPt.sx + 3, pedBoxPt.sy - 11, 9, 17);
    ctx.strokeRect(pedBoxPt.sx + 3, pedBoxPt.sy - 11, 9, 17);
    ctx.fillStyle = pedState === "green" ? "#450a0a" : "#ef4444";
    ctx.beginPath(); ctx.arc(pedBoxPt.sx + 7.5, pedBoxPt.sy - 6.5, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pedState === "green" ? "#22c55e" : "#052e16";
    ctx.beginPath(); ctx.arc(pedBoxPt.sx + 7.5, pedBoxPt.sy + 1.5, 2.4, 0, Math.PI * 2); ctx.fill();
    if (s.isBerlin && pedState === "green") {
      // Iconic Berlin Green Ampelmännchen Wide-Brimmed Hat Silhouette!
      ctx.fillStyle = "#4ade80";
      ctx.fillRect(pedBoxPt.sx + 5.2, pedBoxPt.sy - 0.5, 4.6, 1.4);
    }
    if (pedState === "green") {
      ctx.fillStyle = "rgba(34, 197, 94, 0.36)";
      ctx.beginPath(); ctx.arc(pedBoxPt.sx + 7.5, pedBoxPt.sy + 1.5, 6.2, 0, Math.PI * 2); ctx.fill();
    }

    // 3. Iconic Swiss Yellow Pedestrian Push-Button Box (Anforderungskasten) mounted at waist height!
    ctx.fillStyle = "#facc15";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.0;
    ctx.fillRect(btnPt.sx + 2.5, btnPt.sy - 4, 5.5, 8);
    ctx.strokeRect(btnPt.sx + 2.5, btnPt.sy - 4, 5.5, 8);
    ctx.restore();
  }

  // --- HARMLESS 3D SWISS CIVILIAN TRAFFIC (TRUE 360° ROTATING SEDANS/EVS WITH CANTON PLATES, DIE POST / MIGROS / COOP VANS & RADSTREIFEN CYCLISTS!) ---
  function drawIsoSwissCivilianVehicle3D(ctx, v, camX, camZ, time) {
    if (!v) return;
    const camZoom = getCameraZoom();
    if (camZoom < 0.48) return;
    const drawX = v.x;
    const drawZ = v.z;

    const pt = projectIso(drawX, drawZ, 18, camX, camZ);
    const zp = getZoomCullPad();
    if (pt.sx < -220 - zp.x || pt.sx > VIEW_W + 220 + zp.x || pt.sy < -180 - zp.y || pt.sy > VIEW_H + 180 + zp.y) return;

    const Z = window.ZCR || {};

    // 1. HARMLESS SWISS CYCLIST ON YELLOW-DASHED RADSTREIFEN BIKE LANE!
    if (v.kind === "cyclist") {
      const bPt = projectIso(drawX, drawZ, 0, camX, camZ);
      const pedal = Math.sin((time || 0) * 0.014 + (v.phase || 0)) * 3;
      const dirSign = v.dir >= 0 ? 1 : -1;
      ctx.save();
      ctx.translate(bPt.sx, bPt.sy);
      ctx.fillStyle = "rgba(9, 13, 22, 0.28)";
      ctx.beginPath(); ctx.ellipse(0, 2, 18, 6.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.scale(dirSign, 1);
      for (const wx of [-11, 11]) {
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(wx, -7.5, 6.8, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.strokeStyle = v.bodyCol || "#0284c7";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-11, -7.5); ctx.lineTo(-2, -16); ctx.lineTo(8, -16); ctx.lineTo(11, -7.5);
      ctx.moveTo(-2, -16); ctx.lineTo(0, -8); ctx.lineTo(8, -16);
      ctx.stroke();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.arc(10.5, -18, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ef4444";
      ctx.beginPath(); ctx.arc(-11, -14, 2.0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = v.jacketCol || "#2563eb";
      ctx.fillRect(-5, -31 + pedal * 0.2, 9, 13);
      ctx.fillStyle = "#fde68a";
      ctx.beginPath(); ctx.arc(0, -35 + pedal * 0.2, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = v.helmetCol || "#f8fafc";
      ctx.beginPath(); ctx.arc(0, -37 + pedal * 0.2, 4.6, Math.PI, 0); ctx.fill();
      ctx.restore();
      return;
    }

    // 2. TRUE 360° ROTATING 3D SWISS CIVILIAN SEDAN / COMPACT / DELIVERY VAN (DIE POST, MIGROS, COOP)!
    const isVan =
      v.kind === "van_post" ||
      v.kind === "van_migros" ||
      v.kind === "van_coop" ||
      v.kind === "van_usps" ||
      v.kind === "van_amazon" ||
      v.kind === "van_fedex";
    const len = isVan ? 104 : v.kind === "compact" ? 78 : 90;
    const wid = isVan ? 36 : 32;
    const heading =
      typeof v.angle === "number"
        ? v.angle
        : v.axis === "x"
        ? v.dir >= 0 ? 0 : Math.PI
        : v.dir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    const fx = Math.cos(heading);
    const fz = Math.sin(heading);
    const rx = -fz;
    const rz = fx;
    const baseY = typeof v.altY === "number" ? v.altY : 0;

    // Exact 360° Lateral Camera-Facing Test (view normal (-1,+1) -> near side satisfies rOff*(rz - rx) >= 0):
    // Guarantees far-side wheels ALWAYS draw UNDER the chassis and NEVER bleed onto trunks, hoods, or van roofs at ANY angle!
    const wheels = [];
    for (const fOff of [-len * 0.28, len * 0.28]) {
      for (const rOff of [-wid * 0.5, wid * 0.5]) {
        const wx = drawX + fx * fOff + rx * rOff;
        const wz = drawZ + fz * fOff + rz * rOff;
        const isNearSide = rOff * (rz - rx) >= 0;
        wheels.push({ wx, wz, isNearSide });
      }
    }
    const drawWheelBatch = (list) => {
      if (list.length === 0) return;
      ctx.save();
      for (const w of list) {
        const wPt = projectIso(w.wx, w.wz, 4.4 + baseY, camX, camZ);
        ctx.fillStyle = "#090d16";
        ctx.beginPath(); ctx.ellipse(wPt.sx, wPt.sy, 6.2, 4.4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath(); ctx.ellipse(wPt.sx, wPt.sy, 2.5, 1.8, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    };
    drawWheelBatch(wheels.filter((w) => !w.isNearSide));

    // Lower painted chassis body rotated cleanly along heading!
    drawIsoOrientedBox3D(ctx, drawX, drawZ, 6 + baseY, len, wid, isVan ? 16 : 15, heading, {
      topCol: v.bodyCol,
      frontCol: v.bodyCol,
      sideCol: v.bodyCol,
      rearCol: v.darkCol,
      darkCol: v.darkCol,
      shadow: baseY < 2
    }, camX, camZ);

    if (isVan) {
      // High Box-Van Cargo Body rotated cleanly along heading!
      drawIsoOrientedBox3D(ctx, drawX - fx * 4, drawZ - fz * 4, 22 + baseY, len - 12, wid - 4, 18, heading, {
        topCol: v.roofCol || v.bodyCol,
        frontCol: "#7dd3fc",
        sideCol: v.bodyCol,
        rearCol: v.darkCol,
        darkCol: v.darkCol,
        shadow: false
      }, camX, camZ);
      // Iconic Regional Delivery Van Brand Badge (CH: DIE POST/MIGROS/coop • US: USPS/prime/FedEx • CN: SF/JD • JP: YAMATO • UK: ROYAL MAIL • FR: LA POSTE • EU: DHL/DPD!)
      const lPt = projectIso(drawX - fx * 4, drawZ - fz * 4, 41 + baseY, camX, camZ);
      ctx.save();
      const vanBadges = {
        van_usps:      { bg: "#1d4ed8", fg: "#ffffff", txt: "USPS" },
        van_amazon:    { bg: "#0f172a", fg: "#38bdf8", txt: "prime" },
        van_fedex:     { bg: "#4c1d95", fg: "#fb923c", txt: "FedEx" },
        van_sf:        { bg: "#0f172a", fg: "#ef4444", txt: "SF 顺丰" },
        van_jd:        { bg: "#dc2626", fg: "#ffffff", txt: "JD 京东" },
        van_yamato:    { bg: "#facc15", fg: "#14532d", txt: "YAMATO" },
        van_royalmail: { bg: "#dc2626", fg: "#fde047", txt: "ROYAL" },
        van_laposte:   { bg: "#facc15", fg: "#1e3a8a", txt: "POSTE" },
        van_dhl:       { bg: "#facc15", fg: "#dc2626", txt: "DHL" },
        van_dpd:       { bg: "#dc2626", fg: "#ffffff", txt: "DPD" },
        van_post:      { bg: "#0f172a", fg: "#facc15", txt: "DIE POST" },
        van_migros:    { bg: "#f97316", fg: "#ffffff", txt: "MIGROS" }
      };
      const vb = vanBadges[v.kind] || { bg: "#ea580c", fg: "#ffffff", txt: "coop" };
      const vbw = Math.max(28, vb.txt.length * 4.8 + 8);
      ctx.fillStyle = vb.bg;
      ctx.fillRect(lPt.sx - vbw * 0.5, lPt.sy - 6, vbw, 10);
      if (Z.drawCrispText) Z.drawCrispText(ctx, vb.txt, lPt.sx, lPt.sy + 2, { size: 6.8, align: "center", family: Z.FONT_MONO, color: vb.fg, outline: null });
      ctx.restore();
    } else {
      // Sculpted Civilian Car Greenhouse Cabin set slightly rear of hood, rotated cleanly along heading!
      const cabLen = v.kind === "compact" ? len - 28 : len - 34;
      drawIsoOrientedBox3D(ctx, drawX - fx * 3, drawZ - fz * 3, 21 + baseY, cabLen, wid - 6, 15, heading, {
        topCol: v.roofCol || v.bodyCol,
        frontCol: "#bae6fd",
        sideCol: "#38bdf8",
        rearCol: "#0369a1",
        darkCol: "#0284c7",
        shadow: false
      }, camX, camZ);
      // Iconic Spinning Black LiDAR Roof Dome on Ambient SF / Silicon Valley Waymo Robotaxis!
      if (v.kind === "waymo_civ") {
        const lidPt = projectIso(drawX - fx * 2, drawZ - fz * 2, 38 + baseY, camX, camZ);
        ctx.save();
        ctx.fillStyle = "#0f172a";
        ctx.strokeStyle = "#14b8a6";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(lidPt.sx, lidPt.sy, 8.5, 4.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    // Foreground near-side wheels only (NEVER float over far-side trunk, hood, or roof!)
    drawWheelBatch(wheels.filter((w) => w.isNearSide));

    // Oriented Daytime LED Headlights, Braking Red Taillights, Blinking Turn Signal & License Plate!
    ctx.save();
    for (const side of [-wid * 0.34, wid * 0.34]) {
      const hl = projectIso(drawX + fx * (len * 0.51) + rx * side, drawZ + fz * (len * 0.51) + rz * side, 12.5 + baseY, camX, camZ);
      ctx.fillStyle = "#fef9c3";
      ctx.beginPath(); ctx.arc(hl.sx, hl.sy, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    for (const side of [-wid * 0.34, wid * 0.34]) {
      const tl = projectIso(drawX - fx * (len * 0.51) + rx * side, drawZ - fz * (len * 0.51) + rz * side, 12.5 + baseY, camX, camZ);
      ctx.fillStyle = v.braking ? "#ff2a2a" : "#991b1b";
      ctx.beginPath(); ctx.arc(tl.sx, tl.sy, v.braking ? 3.2 : 2.1, 0, Math.PI * 2); ctx.fill();
      if (v.braking) {
        ctx.fillStyle = "rgba(239, 68, 68, 0.32)";
        ctx.beginPath(); ctx.arc(tl.sx, tl.sy, 7.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (v.blinkingRight && Math.floor((time || 0) / 190) % 2 === 0) {
      const bf = projectIso(drawX + fx * (len * 0.48) + rx * (wid * 0.48), drawZ + fz * (len * 0.48) + rz * (wid * 0.48), 13.5 + baseY, camX, camZ);
      const br = projectIso(drawX - fx * (len * 0.48) + rx * (wid * 0.48), drawZ - fz * (len * 0.48) + rz * (wid * 0.48), 13.5 + baseY, camX, camZ);
      ctx.fillStyle = "#f59e0b";
      for (const bp of [bf, br]) {
        ctx.beginPath(); ctx.arc(bp.sx, bp.sy, 3.3, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (camZoom >= 0.85 && v.plate && Z.drawCrispText) {
      const plPt = projectIso(drawX - fx * (len * 0.52), drawZ - fz * (len * 0.52), 9.5 + baseY, camX, camZ);
      const plW = Math.max(16, String(v.plate).length * 5.2 + 6);
      ctx.fillStyle = v.plateBg || "#ffffff";
      ctx.strokeStyle = v.plateBg ? "#ffffff" : "#0f172a";
      ctx.lineWidth = 0.8;
      ctx.fillRect(plPt.sx - plW * 0.5, plPt.sy - 3.5, plW, 7);
      ctx.strokeRect(plPt.sx - plW * 0.5, plPt.sy - 3.5, plW, 7);
      Z.drawCrispText(ctx, v.plate, plPt.sx, plPt.sy + 2.2, { size: 5.8, align: "center", family: Z.FONT_MONO, color: v.plateFg || "#090d16", outline: null });
    }
    ctx.restore();
  }

  // =========================================================================
  // AUTHENTIC ZÜRICH BAHNHOFSTRASSE LUXURY FLAGSHIP BOUTIQUE PALACE RENDERER
  // Belle Époque cream-limestone palaces, signature marble/lacquer ground
  // storefronts, illuminated glass vitrines with miniature watches/couture/
  // jewelry/macarons/trunks, gold-leaf fascia signboards, striped scalloped
  // awnings, French balconies, watchmaker street clock & copper domes!
  // =========================================================================
  function drawIsoBahnhofstrasseBoutique3D(ctx, wx, wz, lenX, lenZ, heightY, spec, camX, camZ, time) {
    const s = spec || {};
    const cPt = projectIso(wx + lenX * 0.5, wz + lenZ * 0.5, heightY * 0.5, camX, camZ);
    const zp = getZoomCullPad();
    const cullR = Math.max(lenX, lenZ * ISO_V_STRETCH, heightY) * 1.65 + 220;
    if (cPt.sx < -cullR - zp.x || cPt.sx > VIEW_W + cullR + zp.x || cPt.sy < -cullR - zp.y || cPt.sy > VIEW_H + cullR + zp.y) return;

    const Z = window.ZCR || {};
    const isNight = Boolean(s.isNight);
    const storeCol = s.storeColor || "#1c1917";
    const trimGold = s.goldColor || "#e5c158";
    const awningCol = s.awningColor || "#7f1d1d";
    const displayKind = s.displayKind || "couture";
    const frontZ = wz + lenZ;
    const storeH = 56;
    const tSec = (time || 0) * 0.001;

    // 1. Classic Belle Époque Zürich Limestone Palace Shell with Mansard Roof & Upper Windows
    drawIsoTexturedBox(ctx, wx, wz, 0, lenX, lenZ, heightY, {
      topMat: s.roofMat || "slate_roof",
      wallMat: s.wallMat || "zurich_limestone",
      roofStyle: "mansard",
      roofMat: s.roofMat || "slate_roof",
      roofH: s.roofH || 48,
      windows: true,
      groundArcade: false,
      shutterColor: s.shutterColor || "#334155",
      flowerBoxes: s.flowerBoxes !== false,
      awningColor: null,
      doorCenterX: s.doorCenterX || null,
      isNight,
      shadow: true
    }, camX, camZ);

    ctx.save();

    // Helper: draw miniature luxury merchandise inside an illuminated vitrine screen rect
    const drawVitrineMerch = (cx, cy, wPx, hPx, idx) => {
      const shimmer = 0.55 + Math.sin(tSec * 3.8 + idx * 1.7) * 0.45;
      if (displayKind === "patisserie") {
        // 3-tier pastel Luxemburgerli macaron pyramid & gold cake stand
        ctx.fillStyle = "#facc15";
        ctx.fillRect(cx - wPx * 0.28, cy + hPx * 0.22, wPx * 0.56, 3);
        const macCols = ["#f472b6", "#fef08a", "#86efac", "#fb923c"];
        for (let row = 0; row < 3; row++) {
          const cnt = 3 - row;
          for (let mi = 0; mi < cnt; mi++) {
            const mx = cx + (mi - (cnt - 1) * 0.5) * 6.5;
            const my = cy + hPx * 0.14 - row * 6;
            ctx.fillStyle = macCols[(row + mi + idx) % macCols.length];
            ctx.beginPath();
            ctx.ellipse(mx, my, 3.2, 2.2, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (displayKind === "watches") {
        // Emerald velvet watch stand + golden Swiss chronograph dial with diamond glint
        ctx.fillStyle = "#064e3b";
        ctx.fillRect(cx - 7, cy + 4, 14, 9);
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(cx, cy - 2, 6.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = idx % 2 === 0 ? "#065f46" : "#fefce8";
        ctx.beginPath(); ctx.arc(cx, cy - 2, 4.4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = idx % 2 === 0 ? "#fde047" : "#dc2626";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 2); ctx.lineTo(cx, cy - 5.5);
        ctx.moveTo(cx, cy - 2); ctx.lineTo(cx + 3, cy - 1);
        ctx.stroke();
      } else if (displayKind === "jewelry") {
        // Midnight velvet necklace bust + gleaming diamond/sapphire pendant
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.moveTo(cx - 6, cy + 12); ctx.lineTo(cx - 4, cy - 4); ctx.lineTo(cx + 4, cy - 4); ctx.lineTo(cx + 6, cy + 12);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(cx, cy - 3, 5, 0.2, Math.PI - 0.2); ctx.stroke();
        ctx.fillStyle = idx % 2 === 0 ? "#38bdf8" : "#34d399";
        ctx.beginPath();
        ctx.moveTo(cx, cy + 1); ctx.lineTo(cx + 3.5, cy + 5); ctx.lineTo(cx, cy + 9); ctx.lineTo(cx - 3.5, cy + 5);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${shimmer.toFixed(2)})`;
        ctx.fillRect(cx - 1.2, cy + 3.2, 2.4, 2.4);
      } else if (displayKind === "leather") {
        // Warm luxury travel trunk stack & draped silk scarf
        ctx.fillStyle = "#ea580c";
        ctx.fillRect(cx - 9, cy + 2, 18, 10);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.1;
        ctx.strokeRect(cx - 9, cy + 2, 18, 10);
        ctx.fillStyle = "#fb923c";
        ctx.fillRect(cx - 6, cy - 6, 12, 8);
        ctx.strokeRect(cx - 6, cy - 6, 12, 8);
      } else if (displayKind === "books") {
        // Warm heritage library shelves + golden reading lamp
        const bkCols = ["#dc2626", "#1d4ed8", "#15803d", "#b45309", "#7c3aed"];
        for (let bi = -2; bi <= 2; bi++) {
          ctx.fillStyle = bkCols[(bi + 4 + idx) % bkCols.length];
          ctx.fillRect(cx + bi * 3.8 - 1.5, cy - 2, 3, 12);
        }
        ctx.fillStyle = "#4ade80";
        ctx.beginPath(); ctx.arc(cx, cy - 8, 4.2, Math.PI, 0); ctx.fill();
      } else {
        // Haute Couture / Dept Store illuminated evening gown mannequin & handbag
        const gownCol = idx % 3 === 0 ? "#be123c" : idx % 3 === 1 ? "#f8fafc" : "#d97706";
        ctx.fillStyle = "#fef3c7";
        ctx.beginPath(); ctx.arc(cx, cy - 10, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = gownCol;
        ctx.beginPath();
        ctx.moveTo(cx - 3.2, cy - 6); ctx.lineTo(cx + 3.2, cy - 6);
        ctx.lineTo(cx + 7.5, cy + 12); ctx.lineTo(cx - 7.5, cy + 12);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 0.9;
        ctx.stroke();
      }
      // Subtle specular twinkle on vitrine glass
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.28 * shimmer).toFixed(2)})`;
      ctx.fillRect(cx - wPx * 0.22, cy - hPx * 0.34, 4, 2);
    };

    // 2. Luxury Ground-Floor Marble / Lacquer Storefront Cladding on BOTH Front Wall (U) & West Wall (V)!
    const u0 = projectIso(wx, frontZ + 0.5, 0, camX, camZ);
    const u1 = projectIso(wx + lenX, frontZ + 0.5, 0, camX, camZ);
    const u2 = projectIso(wx + lenX, frontZ + 0.5, storeH, camX, camZ);
    const u3 = projectIso(wx, frontZ + 0.5, storeH, camX, camZ);
    ctx.fillStyle = storeCol;
    ctx.beginPath();
    ctx.moveTo(u0.sx, u0.sy); ctx.lineTo(u1.sx, u1.sy); ctx.lineTo(u2.sx, u2.sy); ctx.lineTo(u3.sx, u3.sy);
    ctx.closePath(); ctx.fill();

    const v0 = projectIso(wx - 0.5, wz, 0, camX, camZ);
    const v1 = projectIso(wx - 0.5, frontZ, 0, camX, camZ);
    const v2 = projectIso(wx - 0.5, frontZ, storeH, camX, camZ);
    const v3 = projectIso(wx - 0.5, wz, storeH, camX, camZ);
    ctx.fillStyle = storeCol;
    ctx.beginPath();
    ctx.moveTo(v0.sx, v0.sy); ctx.lineTo(v1.sx, v1.sy); ctx.lineTo(v2.sx, v2.sy); ctx.lineTo(v3.sx, v3.sy);
    ctx.closePath(); ctx.fill();
    // Subtle dark shade on West wall for 3D depth
    ctx.fillStyle = "rgba(9, 13, 22, 0.28)";
    ctx.fill();

    // 18k Champagne-Gold Storefront Cornice & Base Trim wrapping both walls
    ctx.strokeStyle = trimGold;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(v3.sx, v3.sy); ctx.lineTo(v2.sx, v2.sy); ctx.lineTo(u2.sx, u2.sy);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(v0.sx, v0.sy - 2); ctx.lineTo(v1.sx, v1.sy - 2); ctx.lineTo(u1.sx, u1.sy - 2);
    ctx.stroke();

    // 3. Illuminated Glass Display Vitrines along the Front Street Facade (Wall U)!
    const uBayCount = Math.max(2, Math.floor((lenX - 18) / 56));
    const uStep = (lenX - 20) / uBayCount;
    for (let bi = 0; bi < uBayCount; bi++) {
      const bx0 = wx + 10 + bi * uStep + 4;
      const bx1 = wx + 10 + (bi + 1) * uStep - 4;
      const bMid = (bx0 + bx1) * 0.5;
      if (s.doorCenterX && Math.abs(bMid - s.doorCenterX) < 46) continue;
      const gBL = projectIso(bx0, frontZ + 1.0, 6, camX, camZ);
      const gBR = projectIso(bx1, frontZ + 1.0, 6, camX, camZ);
      const gTR = projectIso(bx1, frontZ + 1.0, 42, camX, camZ);
      const gTL = projectIso(bx0, frontZ + 1.0, 42, camX, camZ);
      const vitGrad = ctx.createLinearGradient(gTL.sx, gTL.sy, gBR.sx, gBR.sy);
      vitGrad.addColorStop(0, isNight ? "#fef08a" : "#fef9c3");
      vitGrad.addColorStop(0.52, isNight ? "#f59e0b" : "#fde68a");
      vitGrad.addColorStop(1, "#451a03");
      ctx.fillStyle = vitGrad;
      ctx.beginPath();
      ctx.moveTo(gBL.sx, gBL.sy); ctx.lineTo(gBR.sx, gBR.sy); ctx.lineTo(gTR.sx, gTR.sy); ctx.lineTo(gTL.sx, gTL.sy);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = trimGold;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      const midPt = projectIso(bMid, frontZ + 1.2, 23, camX, camZ);
      drawVitrineMerch(midPt.sx, midPt.sy, Math.max(22, Math.abs(gBR.sx - gBL.sx)), 28, bi);
    }

    // 4. Illuminated Glass Display Vitrines along the West Avenue Facade (Wall V — 100% visible along N-S Bahnhofstrasse!)
    const vBayCount = Math.max(2, Math.floor((lenZ - 18) / 58));
    const vStep = (lenZ - 20) / vBayCount;
    for (let vi = 0; vi < vBayCount; vi++) {
      const bz0 = wz + 10 + vi * vStep + 4;
      const bz1 = wz + 10 + (vi + 1) * vStep - 4;
      const bzMid = (bz0 + bz1) * 0.5;
      if (s.doorWestZ && Math.abs(bzMid - s.doorWestZ) < 42) continue;
      const gBL = projectIso(wx - 1.0, bz0, 6, camX, camZ);
      const gBR = projectIso(wx - 1.0, bz1, 6, camX, camZ);
      const gTR = projectIso(wx - 1.0, bz1, 42, camX, camZ);
      const gTL = projectIso(wx - 1.0, bz0, 42, camX, camZ);
      const vitGrad = ctx.createLinearGradient(gTL.sx, gTL.sy, gBR.sx, gBR.sy);
      vitGrad.addColorStop(0, isNight ? "#fef08a" : "#fef3c7");
      vitGrad.addColorStop(0.55, isNight ? "#d97706" : "#fcd34d");
      vitGrad.addColorStop(1, "#3b1706");
      ctx.fillStyle = vitGrad;
      ctx.beginPath();
      ctx.moveTo(gBL.sx, gBL.sy); ctx.lineTo(gBR.sx, gBR.sy); ctx.lineTo(gTR.sx, gTR.sy); ctx.lineTo(gTL.sx, gTL.sy);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = trimGold;
      ctx.lineWidth = 1.9;
      ctx.stroke();
      const midPt = projectIso(wx - 1.2, bzMid, 23, camX, camZ);
      drawVitrineMerch(midPt.sx, midPt.sy, Math.max(22, Math.abs(gBR.sx - gBL.sx)), 28, vi + 4);
    }

    // 5. Striped Scalloped Luxury Canvas Awnings protruding over Front (U) & optionally West (V) Vitrines!
    const drawStripedAwningU = (ax0, ax1) => {
      if (ax1 - ax0 < 28) return;
      const stripes = Math.max(4, Math.floor((ax1 - ax0) / 16));
      const sw = (ax1 - ax0) / stripes;
      for (let si = 0; si < stripes; si++) {
        const sx0 = ax0 + si * sw;
        const sx1 = sx0 + sw;
        const a0 = projectIso(sx0, frontZ + 0.5, 49, camX, camZ);
        const a1 = projectIso(sx1, frontZ + 0.5, 49, camX, camZ);
        const a2 = projectIso(sx1, frontZ + 17, 39, camX, camZ);
        const a3 = projectIso(sx0, frontZ + 17, 39, camX, camZ);
        ctx.fillStyle = si % 2 === 0 ? awningCol : "#fffdf5";
        ctx.beginPath();
        ctx.moveTo(a0.sx, a0.sy); ctx.lineTo(a1.sx, a1.sy); ctx.lineTo(a2.sx, a2.sy); ctx.lineTo(a3.sx, a3.sy);
        ctx.closePath(); ctx.fill();
        // Scalloped gold-edged valance drop
        const v2 = projectIso(sx1, frontZ + 17, 34, camX, camZ);
        const v3 = projectIso(sx0, frontZ + 17, 34, camX, camZ);
        ctx.fillStyle = si % 2 === 0 ? awningCol : "#fef3c7";
        ctx.beginPath();
        ctx.moveTo(a3.sx, a3.sy); ctx.lineTo(a2.sx, a2.sy); ctx.lineTo(v2.sx, v2.sy); ctx.lineTo(v3.sx, v3.sy);
        ctx.closePath(); ctx.fill();
      }
      const l0 = projectIso(ax0, frontZ + 17, 34, camX, camZ);
      const l1 = projectIso(ax1, frontZ + 17, 34, camX, camZ);
      ctx.strokeStyle = trimGold;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(l0.sx, l0.sy); ctx.lineTo(l1.sx, l1.sy); ctx.stroke();
    };

    if (s.doorCenterX) {
      drawStripedAwningU(wx + 8, s.doorCenterX - 42);
      drawStripedAwningU(s.doorCenterX + 42, wx + lenX - 8);
    } else {
      drawStripedAwningU(wx + 8, wx + lenX - 8);
    }

    if (s.westAwning) {
      const zStart = wz + 10;
      const zEnd = frontZ - 10;
      const stripesV = Math.max(4, Math.floor((zEnd - zStart) / 18));
      const swV = (zEnd - zStart) / stripesV;
      for (let si = 0; si < stripesV; si++) {
        const sz0 = zStart + si * swV;
        const sz1 = sz0 + swV;
        if (s.doorWestZ && Math.abs((sz0 + sz1) * 0.5 - s.doorWestZ) < 34) continue;
        const a0 = projectIso(wx - 0.5, sz0, 49, camX, camZ);
        const a1 = projectIso(wx - 0.5, sz1, 49, camX, camZ);
        const a2 = projectIso(wx - 16, sz1, 39, camX, camZ);
        const a3 = projectIso(wx - 16, sz0, 39, camX, camZ);
        ctx.fillStyle = si % 2 === 0 ? awningCol : "#fffdf5";
        ctx.beginPath();
        ctx.moveTo(a0.sx, a0.sy); ctx.lineTo(a1.sx, a1.sy); ctx.lineTo(a2.sx, a2.sy); ctx.lineTo(a3.sx, a3.sy);
        ctx.closePath(); ctx.fill();
      }
    }

    // 6. Ornate Upper-Floor Wrought-Iron French Balconies (Balcons) with Gold Handrail!
    const balcY = 104;
    if (heightY >= 140) {
      const b0 = projectIso(wx + 14, frontZ + 4, balcY, camX, camZ);
      const b1 = projectIso(wx + lenX - 14, frontZ + 4, balcY, camX, camZ);
      const b2 = projectIso(wx + lenX - 14, frontZ + 4, balcY + 13, camX, camZ);
      const b3 = projectIso(wx + 14, frontZ + 4, balcY + 13, camX, camZ);
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(b0.sx, b0.sy); ctx.lineTo(b1.sx, b1.sy);
      ctx.moveTo(b3.sx, b3.sy); ctx.lineTo(b2.sx, b2.sy);
      const railSteps = Math.max(6, Math.floor((lenX - 28) / 14));
      for (let ri = 0; ri <= railSteps; ri++) {
        const f = ri / railSteps;
        ctx.moveTo(b0.sx + (b1.sx - b0.sx) * f, b0.sy + (b1.sy - b0.sy) * f);
        ctx.lineTo(b3.sx + (b2.sx - b3.sx) * f, b3.sy + (b2.sy - b3.sy) * f);
      }
      ctx.stroke();
      ctx.strokeStyle = trimGold;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(b3.sx, b3.sy); ctx.lineTo(b2.sx, b2.sy); ctx.stroke();
    }

    // 7. Optional Oxidized-Copper Belle Époque Corner Cupola Dome + Gold Finial (Sprüngli / Globus / Aurum!)
    if (s.hasDome) {
      const dCx = wx + lenX * 0.5;
      const dCz = wz + lenZ * 0.5;
      const domeBaseY = heightY + (s.roofH || 48) - 4;
      const db = projectIso(dCx, dCz, domeBaseY, camX, camZ);
      const dt = projectIso(dCx, dCz, domeBaseY + 34, camX, camZ);
      const sp = projectIso(dCx, dCz, domeBaseY + 52, camX, camZ);
      ctx.fillStyle = "#2d7a69";
      ctx.strokeStyle = "#134e4a";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(db.sx - 26, db.sy + 4);
      ctx.quadraticCurveTo(db.sx - 24, dt.sy + 2, dt.sx, dt.sy);
      ctx.quadraticCurveTo(db.sx + 24, dt.sy + 2, db.sx + 26, db.sy + 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = trimGold;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(dt.sx, dt.sy); ctx.lineTo(sp.sx, sp.sy); ctx.stroke();
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(sp.sx, sp.sy, 3.2, 0, Math.PI * 2); ctx.fill();
    }

    // 8. Optional Protruding Golden Watchmaker Street Clock (Bucherer / Haute Horlogerie!)
    if (s.hasWatchClock) {
      const ckWall = projectIso(wx + 24, frontZ + 1, 66, camX, camZ);
      const ckFace = projectIso(wx + 24, frontZ + 26, 68, camX, camZ);
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(ckWall.sx, ckWall.sy); ctx.lineTo(ckFace.sx, ckFace.sy);
      ctx.moveTo(ckWall.sx, ckWall.sy + 14); ctx.lineTo(ckFace.sx, ckFace.sy + 4);
      ctx.stroke();
      ctx.fillStyle = "#d4af37";
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(ckFace.sx, ckFace.sy, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#064e3b";
      ctx.beginPath(); ctx.arc(ckFace.sx, ckFace.sy, 8.6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ckFace.sx, ckFace.sy); ctx.lineTo(ckFace.sx, ckFace.sy - 6);
      ctx.moveTo(ckFace.sx, ckFace.sy); ctx.lineTo(ckFace.sx + 4.5, ckFace.sy + 1.5);
      ctx.stroke();
    }

    // 9. Velvet Entrance Carpet & Gold Stanchions + Doorway (Front U, West V, or South Promenade Totem!)
    if (s.doorCenterX) {
      const c0 = projectIso(s.doorCenterX - 24, frontZ + 1, 0.9, camX, camZ);
      const c1 = projectIso(s.doorCenterX + 24, frontZ + 1, 0.9, camX, camZ);
      const c2 = projectIso(s.doorCenterX + 24, frontZ + 32, 0.9, camX, camZ);
      const c3 = projectIso(s.doorCenterX - 24, frontZ + 32, 0.9, camX, camZ);
      ctx.fillStyle = s.carpetColor || "#881337";
      ctx.beginPath();
      ctx.moveTo(c0.sx, c0.sy); ctx.lineTo(c1.sx, c1.sy); ctx.lineTo(c2.sx, c2.sy); ctx.lineTo(c3.sx, c3.sy);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = trimGold;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Twin brass stanchion posts flanking the red carpet
      for (const sx of [s.doorCenterX - 26, s.doorCenterX + 26]) {
        const pb = projectIso(sx, frontZ + 28, 0.9, camX, camZ);
        const pt = projectIso(sx, frontZ + 28, 16, camX, camZ);
        ctx.strokeStyle = "#d4af37"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(pb.sx, pb.sy); ctx.lineTo(pt.sx, pt.sy); ctx.stroke();
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.arc(pt.sx, pt.sy, 2.8, 0, Math.PI * 2); ctx.fill();
      }
      if (drawIsoArchedEntrance) {
        drawIsoArchedEntrance(ctx, s.doorCenterX, frontZ, 74, 82, {
          label: s.doorLabel || "",
          badgeColor: s.badgeColor || storeCol,
          doorColor: "rgba(30, 20, 14, 0.88)",
          isNear: Boolean(s.isNear),
          prompt: s.prompt || "",
          time
        }, camX, camZ);
      }
    }

    // West-Wall (N-S Bahnhofstrasse Avenue) Enterable Luxury Boutique Doorway (e.g., Maison Aurum Haute Joaillerie!)
    if (s.doorWestZ) {
      const dz = s.doorWestZ;
      const rc0 = projectIso(wx - 1, dz - 22, 0.9, camX, camZ);
      const rc1 = projectIso(wx - 1, dz + 22, 0.9, camX, camZ);
      const rc2 = projectIso(wx - 34, dz + 22, 0.9, camX, camZ);
      const rc3 = projectIso(wx - 34, dz - 22, 0.9, camX, camZ);
      ctx.fillStyle = s.carpetColor || "#1e3a8a";
      ctx.beginPath();
      ctx.moveTo(rc0.sx, rc0.sy); ctx.lineTo(rc1.sx, rc1.sy); ctx.lineTo(rc2.sx, rc2.sy); ctx.lineTo(rc3.sx, rc3.sy);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = trimGold; ctx.lineWidth = 1.5; ctx.stroke();
      // Recessed West-wall arched brass boutique doorway
      const dBL = projectIso(wx - 1.2, dz - 26, 0, camX, camZ);
      const dBR = projectIso(wx - 1.2, dz + 26, 0, camX, camZ);
      const dTL = projectIso(wx - 1.2, dz - 26, 54, camX, camZ);
      const dTR = projectIso(wx - 1.2, dz + 26, 54, camX, camZ);
      const dCr = projectIso(wx - 1.2, dz, 72, camX, camZ);
      ctx.fillStyle = s.isNear ? "#fef08a" : "#0f172a";
      ctx.beginPath();
      ctx.moveTo(dBL.sx, dBL.sy); ctx.lineTo(dTL.sx, dTL.sy);
      ctx.quadraticCurveTo(dCr.sx, dCr.sy, dTR.sx, dTR.sy);
      ctx.lineTo(dBR.sx, dBR.sy); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = s.isNear ? "#fde047" : trimGold;
      ctx.lineWidth = s.isNear ? 3.2 : 2.4;
      ctx.stroke();
      if (Z.drawRoundedBox && Z.drawCrispText && s.isNear && s.prompt) {
        const prPt = projectIso(wx - 18, dz, 96 + Math.sin(tSec * 8) * 4, camX, camZ);
        const pw = Math.max(168, s.prompt.length * 8.2 + 28);
        Z.drawRoundedBox(ctx, prPt.sx - pw * 0.5, prPt.sy - 17, pw, 31, 8, "#facc15", "#090d16", 2.5);
        Z.drawCrispText(ctx, s.prompt, prPt.sx, prPt.sy + 4, { size: 13.5, align: "center", color: "#090d16", outline: null });
      }
    }

    // 10. Crisp Gold-Leaf Luxury Brand Fascia Signboard on Front (U) & optional West (V) Facades!
    if (Z.drawRoundedBox && Z.drawCrispText && s.brand) {
      const fPt = projectIso(wx + lenX * 0.5, frontZ + 4, s.signY || 66, camX, camZ);
      const bw = Math.min(208, Math.max(122, s.brand.length * 7.6 + 24));
      Z.drawRoundedBox(ctx, fPt.sx - bw * 0.5, fPt.sy - 13, bw, 24, 4, storeCol, s.isNear ? "#fde047" : trimGold, s.isNear ? 2.4 : 1.7);
      Z.drawCrispText(ctx, s.brand, fPt.sx, fPt.sy + 3.5, { size: 10.6, align: "center", color: "#fef3c7", outline: null });
    }
    if (Z.drawRoundedBox && Z.drawCrispText && s.westBrand) {
      const wPt = projectIso(wx - 6, wz + lenZ * 0.5, 68, camX, camZ);
      const wbw = Math.min(204, Math.max(120, s.westBrand.length * 7.4 + 24));
      Z.drawRoundedBox(ctx, wPt.sx - wbw * 0.5, wPt.sy - 13, wbw, 24, 4, storeCol, s.isNear ? "#fde047" : trimGold, s.isNear ? 2.4 : 1.7);
      Z.drawCrispText(ctx, s.westBrand, wPt.sx, wPt.sy + 3.5, { size: 10.4, align: "center", color: "#fef3c7", outline: null });
    }

    ctx.restore();
  }

  // --- PROMENADE LUXURY BOUTIQUE ENTRANCE TOTEM & VELVET CARPET (for South-Side Bahnhofstrasse Flagships!) ---
  function drawIsoBoutiquePromenadeEntry3D(ctx, wx, wz, opts, camX, camZ, time) {
    const o = opts || {};
    const pt = projectIso(wx, wz, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (pt.sx < -180 - zp.x || pt.sx > VIEW_W + 180 + zp.x || pt.sy < -180 - zp.y || pt.sy > VIEW_H + 180 + zp.y) return;
    const Z = window.ZCR || {};
    const tSec = (time || 0) * 0.001;
    const isNear = Boolean(o.isNear);
    const col = o.color || "#18181b";
    const gold = "#e5c158";

    ctx.save();
    // Velvet welcome carpet stretching from the south promenade curb to the boutique entrance
    const c0 = projectIso(wx - 28, wz - 24, 1.1, camX, camZ);
    const c1 = projectIso(wx + 28, wz - 24, 1.1, camX, camZ);
    const c2 = projectIso(wx + 28, wz + 6, 1.1, camX, camZ);
    const c3 = projectIso(wx - 28, wz + 6, 1.1, camX, camZ);
    ctx.fillStyle = o.carpetColor || "#881337";
    ctx.beginPath();
    ctx.moveTo(c0.sx, c0.sy); ctx.lineTo(c1.sx, c1.sy); ctx.lineTo(c2.sx, c2.sy); ctx.lineTo(c3.sx, c3.sy);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = isNear ? "#fde047" : gold;
    ctx.lineWidth = isNear ? 2.2 : 1.5;
    ctx.stroke();

    // Twin illuminated glass & brass luxury sidewalk showcase pedestals flanking the carpet
    for (const dx of [-32, 32]) {
      drawIsoTexturedBox(ctx, wx + dx - 7, wz - 14, 1, 14, 14, 28, {
        topMat: "#fef08a", wallUMat: col, wallVMat: col, strokeU: gold, strokeV: gold, relief: false, shadow: false
      }, camX, camZ);
      const topG = projectIso(wx + dx, wz - 7, 34, camX, camZ);
      ctx.fillStyle = "rgba(254, 240, 138, 0.72)";
      ctx.beginPath(); ctx.arc(topG.sx, topG.sy, 4.2, 0, Math.PI * 2); ctx.fill();
    }

    // Crisp luxury boutique marquee plaque hovering cleanly above the entrance
    if (Z.drawRoundedBox && Z.drawCrispText && o.label) {
      const mPt = projectIso(wx, wz - 8, 56, camX, camZ);
      const mw = Math.min(212, Math.max(128, o.label.length * 7.6 + 24));
      Z.drawRoundedBox(ctx, mPt.sx - mw * 0.5, mPt.sy - 13, mw, 25, 5, col, isNear ? "#fde047" : gold, isNear ? 2.5 : 1.8);
      Z.drawCrispText(ctx, o.label, mPt.sx, mPt.sy + 4, { size: 11, align: "center", color: "#fef3c7", outline: null });
    }
    if (isNear && o.prompt && Z.drawRoundedBox && Z.drawCrispText) {
      const pPt = projectIso(wx, wz - 8, 88 + Math.sin(tSec * 8) * 4, camX, camZ);
      const pw = Math.max(164, o.prompt.length * 8.2 + 28);
      Z.drawRoundedBox(ctx, pPt.sx - pw * 0.5, pPt.sy - 17, pw, 31, 8, "#facc15", "#090d16", 2.5);
      Z.drawCrispText(ctx, o.prompt, pPt.sx, pPt.sy + 4, { size: 13.5, align: "center", color: "#090d16", outline: null });
    }
    ctx.restore();
  }

  // --- AUTHENTIC CONFISERIE SPRÜNGLI PARADEPLATZ SIDEWALK CAFÉ TERRACE (Bistro Tables & Striped Parasols!) ---
  function drawIsoCafeTerrace3D(ctx, wx, wz, opts, camX, camZ, time) {
    const o = opts || {};
    const cPt = projectIso(wx, wz, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (cPt.sx < -160 - zp.x || cPt.sx > VIEW_W + 160 + zp.x || cPt.sy < -160 - zp.y || cPt.sy > VIEW_H + 160 + zp.y) return;
    const paraCol = o.parasolColor || "#881337";

    ctx.save();
    for (const offX of [-24, 24]) {
      const tx = wx + offX;
      const tz = wz;
      const base = projectIso(tx, tz, 1, camX, camZ);
      const tbl = projectIso(tx, tz, 14, camX, camZ);
      const umb = projectIso(tx, tz, 44, camX, camZ);
      // Soft parasol ground shadow
      ctx.fillStyle = "rgba(15, 23, 42, 0.24)";
      ctx.beginPath(); ctx.ellipse(base.sx + 5, base.sy + 3, 18, 9, 0, 0, Math.PI * 2); ctx.fill();
      // Twin wrought-iron café chairs
      for (const chDx of [-13, 13]) {
        const ch = projectIso(tx + chDx, tz + 2, 9, camX, camZ);
        ctx.fillStyle = "#334155";
        ctx.fillRect(ch.sx - 3.5, ch.sy - 2, 7, 4);
        ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(ch.sx, ch.sy + 2); ctx.lineTo(ch.sx, ch.sy + 9); ctx.stroke();
      }
      // Brass table pedestal & marble tabletop with Luxemburgerli plate
      ctx.strokeStyle = "#b45309"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(base.sx, base.sy); ctx.lineTo(tbl.sx, tbl.sy); ctx.stroke();
      ctx.fillStyle = "#fffdf7";
      ctx.strokeStyle = "#d4af37"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(tbl.sx, tbl.sy, 11, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f472b6";
      ctx.beginPath(); ctx.arc(tbl.sx - 2, tbl.sy - 1, 2.0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#86efac";
      ctx.beginPath(); ctx.arc(tbl.sx + 2.5, tbl.sy, 2.0, 0, Math.PI * 2); ctx.fill();
      // Parasol brass pole & striped canvas umbrella canopy
      ctx.strokeStyle = "#b45309"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(tbl.sx, tbl.sy); ctx.lineTo(umb.sx, umb.sy); ctx.stroke();
      ctx.fillStyle = paraCol;
      ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(umb.sx - 21, umb.sy + 6);
      ctx.quadraticCurveTo(umb.sx, umb.sy - 13, umb.sx + 21, umb.sy + 6);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fffdf5";
      ctx.beginPath();
      ctx.moveTo(umb.sx - 8, umb.sy + 6);
      ctx.quadraticCurveTo(umb.sx, umb.sy - 12, umb.sx + 8, umb.sy + 6);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  // --- HISTORIC ZÜRICH CAST-IRON & GRANITE DRINKING FOUNTAIN (ZÜRCHER BRUNNEN) ---
  function drawIsoZurichFountain3D(ctx, wx, wz, opts, camX, camZ, time) {
    const pt = projectIso(wx, wz, 0, camX, camZ);
    const zp = getZoomCullPad();
    if (pt.sx < -140 - zp.x || pt.sx > VIEW_W + 140 + zp.x || pt.sy < -140 - zp.y || pt.sy > VIEW_H + 140 + zp.y) return;
    const tSec = (time || 0) * 0.001;

    ctx.save();
    // Cast shadow
    ctx.fillStyle = "rgba(15, 23, 42, 0.28)";
    ctx.beginPath(); ctx.ellipse(pt.sx + 7, pt.sy + 4, 24, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Carved Swiss granite basin rim
    const topB = projectIso(wx, wz, 15, camX, camZ);
    ctx.fillStyle = "#94a3b8";
    ctx.strokeStyle = "#334155"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(pt.sx, pt.sy, 20, 10.5, 0, 0, Math.PI);
    ctx.lineTo(topB.sx - 20, topB.sy);
    ctx.ellipse(topB.sx, topB.sy, 20, 10.5, 0, Math.PI, Math.PI * 2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#cbd5e1";
    ctx.beginPath(); ctx.ellipse(topB.sx, topB.sy, 20, 10.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Shimmering alpine drinking water inside basin
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath(); ctx.ellipse(topB.sx, topB.sy, 15.5, 7.6, 0, 0, Math.PI * 2); ctx.fill();
    const rip = 4 + ((tSec * 14) % 9);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(topB.sx + 4, topB.sy + 1, rip, rip * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
    // Fluted historic Zürich cast-iron pillar (traditional dark forest green) & golden finial
    const pTop = projectIso(wx - 7, wz - 2, 46, camX, camZ);
    const pBot = projectIso(wx - 7, wz - 2, 12, camX, camZ);
    ctx.strokeStyle = "#14532d"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(pBot.sx, pBot.sy); ctx.lineTo(pTop.sx, pTop.sy); ctx.stroke();
    ctx.fillStyle = "#facc15";
    ctx.beginPath(); ctx.arc(pTop.sx, pTop.sy - 3, 4.2, 0, Math.PI * 2); ctx.fill();
    // Sparkling water jet pouring from brass spout into basin
    const spout = projectIso(wx - 4, wz - 1, 32, camX, camZ);
    ctx.strokeStyle = "rgba(224, 242, 254, 0.92)";
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(spout.sx, spout.sy);
    ctx.quadraticCurveTo(topB.sx + 4, spout.sy + 2, topB.sx + 4, topB.sy + 1);
    ctx.stroke();
    ctx.restore();
  }

  // --- WORLD-FAMOUS ZÜRICH BAHNHOFSTRASSE "LUCY" CRYSTALLINE OVERHEAD FAIRY-LIGHT CANOPY ---
  function drawIsoBahnhofLucyLights3D(ctx, x0, z0, x1, z1, opts, camX, camZ, time) {
    const o = opts || {};
    const isNight = Boolean(o.isNight);
    const isHoliday = Boolean(o.isHoliday);
    const wyTop = o.wy || 138;
    const p0 = projectIso(x0, z0, wyTop, camX, camZ);
    const p1 = projectIso(x1, z1, wyTop, camX, camZ);
    const zp = getZoomCullPad();
    const minX = Math.min(p0.sx, p1.sx);
    const maxX = Math.max(p0.sx, p1.sx);
    const minY = Math.min(p0.sy, p1.sy);
    const maxY = Math.max(p0.sy, p1.sy);
    if (maxX < -120 - zp.x || minX > VIEW_W + 120 + zp.x || maxY < -140 - zp.y || minY > VIEW_H + 140 + zp.y) return;

    const tSec = (time || 0) * 0.001;
    const strands = o.strands || 18;
    const sag = o.sag || 14;
    const alphaBoost = isNight || isHoliday ? 1.0 : 0.62;

    ctx.save();
    // Sleek overhead steel catenary span cable
    ctx.strokeStyle = isNight ? "rgba(226, 232, 240, 0.35)" : "rgba(100, 116, 139, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(p0.sx, p0.sy);
    ctx.quadraticCurveTo((p0.sx + p1.sx) * 0.5, (p0.sy + p1.sy) * 0.5 + sag, p1.sx, p1.sy);
    ctx.stroke();

    // Cascading crystalline "Lucy" vertical light-tube pendants twinkling across Bahnhofstrasse!
    for (let i = 1; i < strands; i++) {
      const f = i / strands;
      const inv = 1 - f;
      const sx = inv * inv * p0.sx + 2 * inv * f * ((p0.sx + p1.sx) * 0.5) + f * f * p1.sx;
      const sy = inv * inv * p0.sy + 2 * inv * f * ((p0.sy + p1.sy) * 0.5 + sag) + f * f * p1.sy;
      const drop = 11 + ((i * 7) % 13);
      const twinkle = 0.55 + Math.sin(tSec * 4.4 + i * 1.15) * 0.45;
      const a = Math.min(1, alphaBoost * (0.58 + twinkle * 0.42));
      ctx.strokeStyle = i % 3 === 0 ? `rgba(254, 240, 138, ${a.toFixed(2)})` : `rgba(248, 250, 252, ${a.toFixed(2)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx, sy + drop);
      ctx.stroke();
      ctx.fillStyle = `rgba(254, 249, 195, ${(a * (isNight ? 0.95 : 0.72)).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy + drop, isNight ? 2.6 : 1.9, 0, Math.PI * 2);
      ctx.fill();
      if (isNight || isHoliday) {
        ctx.fillStyle = `rgba(253, 224, 71, ${(a * 0.24).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy + drop, 6.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // =========================================================================
  // AUTHENTIC SHANGHAI METROPOLIS 3D COMMERCIAL TOWER & SHIKUMEN RENDERER
  // Renders real Shanghai urban architecture: Lujiazui glass podium towers +
  // LED crown bands, Bund Art Deco limestone banks, Xuhui red-brick Shikumen
  // cafés & bookstores, Zhangjiang tech labs, and bilingual retail signage!
  // =========================================================================
  function drawIsoShanghaiBuilding3D(ctx, wx, wz, lenX, lenZ, heightY, spec, camX, camZ, time) {
    const s = spec || {};
    const cPt = projectIso(wx + lenX * 0.5, wz + lenZ * 0.5, heightY * 0.5, camX, camZ);
    const zp = getZoomCullPad();
    const cullR = Math.max(lenX, lenZ * ISO_V_STRETCH, heightY) * 1.65 + 220;
    if (cPt.sx < -cullR - zp.x || cPt.sx > VIEW_W + cullR + zp.x || cPt.sy < -cullR - zp.y || cPt.sy > VIEW_H + cullR + zp.y) return;

    const Z = window.ZCR || {};
    const kind = s.kind || "mall";
    const isNight = Boolean(s.isNight);
    const accentCol = s.accentColor || "#0284c7";
    const frontZ = wz + lenZ;
    const isHeritage = kind === "heritage" || kind === "books";
    const isShikumen = kind === "books" || (kind === "cafe" && s.wallMat === "red_brick");
    const wallMat = s.wallMat || (isShikumen ? "red_brick" : isHeritage ? "zurich_limestone" : "modern_glass");
    const roofStyle = isShikumen ? "mansard" : "flat";
    const roofMat = isShikumen ? "terracotta_roof" : isHeritage ? "copper_roof" : "slate_roof";
    const podiumH = Math.min(54, Math.max(40, heightY * 0.30));

    // 1. Main Building Mass (Stepped Skyscraper Crown for Glass/Mall/Tech, Heritage Stone/Brick for Bund/Xuhui)
    drawIsoTexturedBox(ctx, wx, wz, 0, lenX, lenZ, heightY, {
      topMat: roofMat,
      wallMat,
      roofStyle,
      roofMat,
      roofH: isShikumen ? 32 : 0,
      windows: true,
      groundArcade: false,
      awningColor: null,
      doorCenterX: s.doorCenterX || null,
      isNight,
      shadow: true
    }, camX, camZ);

    // Optional Sleek Upper Glass Tower Setback for Modern Shanghai High-Rises (Lujiazui / Jing'an / Zhangjiang / Hongqiao)
    if (!isHeritage && !isShikumen && lenX >= 120 && lenZ >= 110 && heightY >= 145) {
      const setX = Math.round(lenX * 0.16);
      const setZ = Math.round(lenZ * 0.18);
      const crownH = Math.round(heightY * 0.28);
      drawIsoTexturedBox(ctx, wx + setX, wz + setZ, heightY, lenX - setX * 2, lenZ - setZ * 2, crownH, {
        topMat: "#0f172a",
        wallMat: "modern_glass",
        roofStyle: "flat",
        windows: true,
        isNight,
        shadow: false,
        relief: false
      }, camX, camZ);
      // Glowing Shanghai LED Skyline Accent Strip around Crown Parapet
      const ledA = projectIso(wx + setX, wz + lenZ - setZ + 0.6, heightY + crownH - 4, camX, camZ);
      const ledB = projectIso(wx + lenX - setX, wz + lenZ - setZ + 0.6, heightY + crownH - 4, camX, camZ);
      const ledC = projectIso(wx + setX - 0.6, wz + setZ, heightY + crownH - 4, camX, camZ);
      ctx.save();
      ctx.strokeStyle = accentCol;
      ctx.lineWidth = isNight ? 3.2 : 2.2;
      ctx.beginPath();
      ctx.moveTo(ledC.sx, ledC.sy);
      ctx.lineTo(ledA.sx, ledA.sy);
      ctx.lineTo(ledB.sx, ledB.sy);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    // 2. Ground-Floor Commercial Retail Podium / Café Storefront Cladding on Front Wall (U)
    const u0 = projectIso(wx, frontZ + 0.5, 0, camX, camZ);
    const u1 = projectIso(wx + lenX, frontZ + 0.5, 0, camX, camZ);
    const u2 = projectIso(wx + lenX, frontZ + 0.5, podiumH, camX, camZ);
    const u3 = projectIso(wx, frontZ + 0.5, podiumH, camX, camZ);
    ctx.fillStyle = isShikumen ? "#3b1d14" : isHeritage ? "#262320" : "#0f172a";
    ctx.beginPath();
    ctx.moveTo(u0.sx, u0.sy); ctx.lineTo(u1.sx, u1.sy); ctx.lineTo(u2.sx, u2.sy); ctx.lineTo(u3.sx, u3.sy);
    ctx.closePath();
    ctx.fill();

    // Accent Fascia Band along top of Ground-Floor Retail Podium
    const f0 = projectIso(wx, frontZ + 0.8, podiumH - 8, camX, camZ);
    const f1 = projectIso(wx + lenX, frontZ + 0.8, podiumH - 8, camX, camZ);
    const f2 = projectIso(wx + lenX, frontZ + 0.8, podiumH, camX, camZ);
    const f3 = projectIso(wx, frontZ + 0.8, podiumH, camX, camZ);
    ctx.fillStyle = accentCol;
    ctx.beginPath();
    ctx.moveTo(f0.sx, f0.sy); ctx.lineTo(f1.sx, f1.sy); ctx.lineTo(f2.sx, f2.sy); ctx.lineTo(f3.sx, f3.sy);
    ctx.closePath();
    ctx.fill();

    // 3. Illuminated Ground-Floor Glass Retail Vitrines (warm café/bookstore glow or bright luxury mall lighting)
    const numBays = Math.max(2, Math.min(4, Math.floor((lenX - 20) / 56)));
    const bayStep = (lenX - 20) / numBays;
    const vitrineFill =
      kind === "cafe" || kind === "books"
        ? isNight ? "rgba(254, 240, 138, 0.88)" : "rgba(254, 243, 199, 0.72)"
        : kind === "tech"
        ? isNight ? "rgba(103, 232, 249, 0.85)" : "rgba(186, 230, 253, 0.72)"
        : isNight ? "rgba(248, 250, 252, 0.88)" : "rgba(224, 242, 254, 0.76)";
    for (let bi = 0; bi < numBays; bi++) {
      const bx0 = wx + 10 + bi * bayStep + 5;
      const bx1 = wx + 10 + (bi + 1) * bayStep - 5;
      const bMid = (bx0 + bx1) * 0.5;
      if (s.doorCenterX && Math.abs(bMid - s.doorCenterX) < 42) continue;
      const v0 = projectIso(bx0, frontZ + 0.9, 6, camX, camZ);
      const v1 = projectIso(bx1, frontZ + 0.9, 6, camX, camZ);
      const v2 = projectIso(bx1, frontZ + 0.9, podiumH - 11, camX, camZ);
      const v3 = projectIso(bx0, frontZ + 0.9, podiumH - 11, camX, camZ);
      ctx.fillStyle = vitrineFill;
      ctx.strokeStyle = isHeritage ? "#d4af37" : "#38bdf8";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(v0.sx, v0.sy); ctx.lineTo(v1.sx, v1.sy); ctx.lineTo(v2.sx, v2.sy); ctx.lineTo(v3.sx, v3.sy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 4. Crisp Bilingual Illuminated Shanghai Commercial Marquee Signboard (Real Mall / Bank / Café / Tech Lab!)
    if (s.label && Z.drawRoundedBox && Z.drawCrispText) {
      const signY = typeof s.signY === "number" ? s.signY : Math.min(heightY - 12, podiumH + 22);
      const sp = projectIso(wx + lenX * 0.5, frontZ + 2, signY, camX, camZ);
      const bw = Math.min(lenX * 0.98, Math.max(108, s.label.length * 6.8 + 20));
      Z.drawRoundedBox(ctx, sp.sx - bw * 0.5, sp.sy - 11, bw, 20, 4, "rgba(15, 23, 42, 0.92)", accentCol, 1.6);
      Z.drawCrispText(ctx, s.label, sp.sx, sp.sy + 3, {
        size: 8.6,
        align: "center",
        family: Z.FONT_MONO,
        color: "#f8fafc",
        outline: null
      });
    }
    ctx.restore();
  }

  window.ZCR = window.ZCR || {};
  Object.assign(window.ZCR, {
    ISO_U_X,
    ISO_U_Y,
    ISO_V_X,
    ISO_V_Y,
    ISO_V_STRETCH,
    isTrueIsoView,
    getCameraZoom,
    getZoomCullPad,
    getProjBasis,
    getIsoCam,
    projectIso,
    unprojectIso,
    getIsoDepth,
    getZoneCityProfile,
    getCityStreetViewProfile,
    AIRPORT_TERMINAL_PROFILES,
    getAirportTerminalProfile,
    getZoneStationStyle,
    getZoneLandmarkSpec,
    drawSbbMondaineClock,
    drawRealSwissStation3D,
    drawIsoAirportAtcTower3D,
    drawIsoRealAirportTerminal3D,
    drawIsoAirportSisterTerminal3D,
    drawIsoAirportSkybridge3D,
    drawIsoAirportSatelliteTerminal3D,
    fillIsoWallU,
    fillIsoWallV,
    drawIsoTexturedBox,
    drawIsoOrientedBox3D,
    drawCityLandmarkTower,
    drawIsoArchedEntrance,
    drawTrueIsoTram,
    drawIsoTree3D,
    drawIsoStreetLamp3D,
    drawIsoCityStreetProp3D,
    drawIsoHighwayGantry3D,
    drawIsoHighwayTunnelPortal3D,
    drawIsoParkedAirliner3D,
    drawIsoAirportHangar3D,
    drawIsoAirportBusBay3D,
    drawIsoSwissBridgeSide3D,
    drawIsoSwissRoadSign3D,
    drawIsoTramStopShelter3D,
    drawIsoSwissTrafficIsland3D,
    drawIsoSwissRoundabout3D,
    drawIsoSwissTrafficLight3D,
    drawIsoSwissCivilianVehicle3D,
    drawIsoMountainPeak3D,
    drawIsoSwissLakePierAndBoat3D,
    drawIsoRegaHelicopter3D,
    drawIsoMobilityCar3D,
    drawIsoPubliBikeDock3D,
    drawIsoBahnhofstrasseBoutique3D,
    drawIsoBoutiquePromenadeEntry3D,
    drawIsoCafeTerrace3D,
    drawIsoZurichFountain3D,
    drawIsoBahnhofLucyLights3D,
    drawIsoShanghaiBuilding3D,
    drawTrueIsoWorldBase,
    drawTrueIsoForegroundFrame,
    drawIsoPlatform3D,
    drawIsoCrate3D,
    drawIsoMysteryBox3D,
    drawIsoChest3D,
    drawIsoVerticalPortal3D,
    drawIsoGroundShockwave3D
  });
})();
