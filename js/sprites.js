// High-Resolution (1280x720 HD) Renderer: Street, Ski, Lake Swim, Paragliding, Airports & Google/Roche/CERN Campuses
(function () {
  "use strict";

  const FONT_UI = '-apple-system, BlinkMacSystemFont, "Avenir Next", "Segoe UI", sans-serif';
  const FONT_MONO = '"SF Mono", Menlo, Consolas, monospace';

  function drawRect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function drawRoundedBox(ctx, x, y, w, h, r, fill, stroke = null, lineWidth = 2) {
    ctx.save();
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- TRUE 45° OBLIQUE TOP-DOWN ISOMETRIC 2.5D PROJECTION ENGINE (热血传奇 / WARCRAFT III VIEW!) ---
  const CLASSIC_HORIZON_Y = 388; // Classic wide-angle side-2.5D horizon
  const ISO_HORIZON_Y = 276;     // Elevated 45° top-down isometric horizon (62% of 720p viewport = deep battlefield!)
  const ISO_Z_TOP = 308;         // Mapped screen Y for north walkable edge (Z_MIN = 416)
  const ISO_Z_SPAN = 388;        // Mapped vertical screen span for Z_MIN..Z_MAX (416..696 -> 308..696 = 1.386x deeper!)
  const ISO_Z_SCALE = ISO_Z_SPAN / 280;
  const WORLD_HORIZON_Y = CLASSIC_HORIZON_Y;
  const WORLD_BG_SHIFT = WORLD_HORIZON_Y - 464;

  function isIso45View() {
    return !window.ZCR || !window.ZCR.game || window.ZCR.game.cameraView !== "classic";
  }

  function getWorldHorizonY() {
    return isIso45View() ? ISO_HORIZON_Y : CLASSIC_HORIZON_Y;
  }

  function worldZToScreenY(z) {
    if (typeof z !== "number") return z;
    if (!isIso45View()) return z;
    return ISO_Z_TOP + (z - 416) * ISO_Z_SCALE;
  }

  function screenYToWorldZ(sy) {
    if (typeof sy !== "number") return sy;
    if (!isIso45View()) return sy;
    return 416 + (sy - ISO_Z_TOP) / ISO_Z_SCALE;
  }

  function getIsoZShift(z) {
    if (typeof z !== "number" || !isIso45View()) return 0;
    return worldZToScreenY(z) - z;
  }

  function getDepthPerspectiveScale(z) {
    if (window.ZCR && (window.ZCR.projectIso || (window.ZCR.isTrueIsoView && window.ZCR.isTrueIsoView()))) {
      // Unified orthographic 3D Isometric & Classic 2.5D Front View uniform warrior proportions!
      return 1.0;
    }
    if (typeof z !== "number" || z < 385) return 1.0;
    const t = Math.max(0, Math.min(1, (z - 416) / 280));
    if (isIso45View()) {
      return 0.84 + t * 0.27;
    }
    return 0.91 + t * 0.17;
  }

  function getDirectionalShadowVec() {
    const phase = window.ZCR && window.ZCR.game ? window.ZCR.game.timePhase || "day" : "day";
    const iso = isIso45View();
    if (phase === "dawn") return { dx: iso ? 28 : 24, dy: iso ? 12 : 5, alpha: 0.26 };
    if (phase === "dusk") return { dx: iso ? -26 : -22, dy: iso ? 12 : 5, alpha: 0.27 };
    if (phase === "night") return { dx: iso ? 14 : 11, dy: iso ? 9 : 5, alpha: 0.23 };
    return { dx: iso ? 22 : 16, dy: iso ? 11 : 5, alpha: iso ? 0.30 : 0.28 };
  }

  function drawCastShadow(ctx, x, y, w, depth = 16, skewX = null, alpha = null) {
    const sv = getDirectionalShadowVec();
    const iso = isIso45View();
    const sx = skewX !== null ? skewX : sv.dx;
    const effDepth = iso ? Math.round(depth * 1.38) : depth;
    const a = alpha !== null ? alpha : sv.alpha;
    ctx.save();
    ctx.fillStyle = `rgba(5, 10, 22, ${a.toFixed(2)})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w + sx, y + effDepth);
    ctx.lineTo(x + sx, y + effDepth);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawUnitShadow3D(ctx, sx, groundY, rx, ry, heightLift = 0, opts = {}) {
    const sv = getDirectionalShadowVec();
    const iso = isIso45View();
    const isoRy = iso ? ry * 1.65 : ry;
    const lift = Math.max(0, heightLift || 0);
    const liftFade = Math.max(0.28, 1 - lift / 220);
    const liftScale = Math.max(0.45, 1 - lift / 320);
    const dirOffX = sv.dx * 0.72 + lift * (sv.dx >= 0 ? 0.14 : -0.14);
    const dirOffY = sv.dy * 0.62;
    ctx.save();
    // 1. Directional 45° Projected Cast Shadow (gives unmistakable 3D ground elevation!)
    ctx.fillStyle = `rgba(4, 9, 20, ${(sv.alpha * 0.80 * liftFade).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(
      sx + dirOffX,
      groundY + dirOffY,
      rx * 1.14 * liftScale,
      Math.max(3.5, isoRy * 0.88 * liftScale),
      sv.dx >= 0 ? -0.18 : 0.18,
      0,
      Math.PI * 2
    );
    ctx.fill();
    // 2. Tight Dark Contact Ambient Occlusion directly under feet / treads / wheels
    if (!opts.noContact) {
      const aoAlpha = (opts.contactAlpha || 0.42) * liftFade;
      ctx.fillStyle = `rgba(2, 6, 16, ${aoAlpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(sx, groundY + 1, rx * 0.92 * liftScale, Math.max(3, isoRy * 0.74 * liftScale), 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawGroundTacticalRing(ctx, sx, groundY, rx, ry, color = "#4ade80", opts = {}) {
    const facing = opts.facing || 1;
    const isBoss = Boolean(opts.isBoss);
    const subtle = Boolean(opts.subtle);
    const iso = isIso45View();
    const pulse = opts.time && !subtle ? Math.sin(opts.time * 0.008) * 1.4 : 0;
    const rX = rx * (iso ? 1.06 : 1.0) + pulse;
    const rY = (iso ? ry * 1.65 : ry) + pulse * 0.38;
    ctx.save();
    if (subtle) {
      // Sleek Warcraft III / Mir-2 Enemy Ground Base Ring (anchors units cleanly to 45° diamond floor)
      ctx.fillStyle = "rgba(239, 68, 68, 0.08)";
      ctx.beginPath();
      ctx.ellipse(sx, groundY + 1, rX * 0.94, rY * 0.94, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(239, 68, 68, 0.56)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(sx, groundY + 1, rX * 0.94, rY * 0.94, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      return;
    }

    // Soft translucent ground projection fill
    ctx.fillStyle = opts.fill || (isBoss ? "rgba(239, 68, 68, 0.16)" : "rgba(74, 222, 128, 0.15)");
    ctx.beginPath();
    ctx.ellipse(sx, groundY + 1, rX, rY, 0, 0, Math.PI * 2);
    ctx.fill();
    // Crisp dark base halo + bright tactical inner ring
    ctx.strokeStyle = "rgba(9, 13, 22, 0.68)";
    ctx.lineWidth = isBoss ? 4.0 : 3.2;
    ctx.beginPath();
    ctx.ellipse(sx, groundY + 1, rX, rY, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = isBoss ? 2.2 : 1.85;
    ctx.beginPath();
    ctx.ellipse(sx, groundY + 1, rX, rY, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Warcraft III / 热血传奇 Rotating Inner Arcane Halo Ring (in 45° ISO view!)
    if (iso) {
      ctx.strokeStyle = isBoss ? "rgba(254, 202, 202, 0.55)" : "rgba(254, 240, 138, 0.45)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(sx, groundY + 1, rX * 0.78, rY * 0.78, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Rotating 4-quadrant Warcraft III / Mir-2 tactical rune bracket notches + facing chevron
    const rot = iso && opts.time ? opts.time * (isBoss ? -0.0012 : 0.001) : 0;
    ctx.strokeStyle = "#fef08a";
    ctx.lineWidth = 1.7;
    for (let qi = 0; qi < 4; qi++) {
      const ang = 0.35 + qi * (Math.PI / 2) + rot;
      const ix = sx + Math.cos(ang) * (rX - 3.2);
      const iy = groundY + 1 + Math.sin(ang) * (rY - 1.5);
      const ox = sx + Math.cos(ang) * (rX + 4.0);
      const oy = groundY + 1 + Math.sin(ang) * (rY + 2.0);
      ctx.beginPath();
      ctx.moveTo(ix, iy);
      ctx.lineTo(ox, oy);
      ctx.stroke();
    }
    if (opts.showChevron) {
      const tipX = sx + facing * (rX + 9);
      ctx.fillStyle = color;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(tipX, groundY + 1);
      ctx.lineTo(sx + facing * (rX + 1), groundY - 4.0);
      ctx.lineTo(sx + facing * (rX + 1), groundY + 6.0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawIsoBox(ctx, x, y, w, h, dx, dy, frontCol, topCol, sideCol, opts = {}) {
    const strokeCol = opts.stroke !== undefined ? opts.stroke : "#090d16";
    const lw = opts.lineWidth !== undefined ? opts.lineWidth : 2;
    const bevel = opts.bevel !== false;
    const isoBoost = isIso45View() && !opts.noIsoBoost;
    const effDx = isoBoost ? Math.min(34, dx * 1.38) : dx;
    const effDy = isoBoost ? Math.min(28, dy * 1.55) : dy;
    ctx.save();
    if (opts.shadow) {
      const sDepth = typeof opts.shadow === "number" ? opts.shadow : Math.max(8, Math.min(28, effDy + 8));
      drawCastShadow(ctx, x, y + h, w + effDx * 0.75, sDepth, opts.shadowSkew !== undefined ? opts.shadowSkew : null, opts.shadowAlpha !== undefined ? opts.shadowAlpha : null);
    }

    // 1. Top Sunlit Roof Face (Bold 45° Top-Down Surface!)
    if (effDy > 0) {
      ctx.fillStyle = topCol;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + effDx, y - effDy);
      ctx.lineTo(x + w + effDx, y - effDy);
      ctx.lineTo(x + w, y);
      ctx.closePath();
      ctx.fill();
      // Subtle top-left sunlight sheen
      const topGrad = ctx.createLinearGradient(x, y - effDy, x + w + effDx, y);
      topGrad.addColorStop(0, "rgba(255, 255, 255, 0.25)");
      topGrad.addColorStop(1, "rgba(0, 0, 0, 0.08)");
      ctx.fillStyle = topGrad;
      ctx.fill();
      if (strokeCol) {
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = lw;
        ctx.lineJoin = "round";
        ctx.stroke();
      }
    }

    // 2. Right Shaded Side Depth Wall
    if (effDx > 0) {
      ctx.fillStyle = sideCol;
      ctx.beginPath();
      ctx.moveTo(x + w, y);
      ctx.lineTo(x + w + effDx, y - effDy);
      ctx.lineTo(x + w + effDx, y + h - effDy);
      ctx.lineTo(x + w, y + h);
      ctx.closePath();
      ctx.fill();
      const sideGrad = ctx.createLinearGradient(x + w, y - effDy, x + w + effDx, y + h);
      sideGrad.addColorStop(0, "rgba(0, 0, 0, 0.08)");
      sideGrad.addColorStop(1, "rgba(0, 0, 0, 0.32)");
      ctx.fillStyle = sideGrad;
      ctx.fill();
      if (strokeCol) {
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = lw;
        ctx.lineJoin = "round";
        ctx.stroke();
      }
    }

    // 3. Front Lit Face with Vertical Volumetric Gradient + Crisp Top-Left Specular Bevel
    ctx.fillStyle = frontCol;
    ctx.fillRect(x, y, w, h);
    const fGrad = ctx.createLinearGradient(x, y, x, y + h);
    fGrad.addColorStop(0, "rgba(255, 255, 255, 0.14)");
    fGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.0)");
    fGrad.addColorStop(1, "rgba(0, 0, 0, 0.20)");
    ctx.fillStyle = fGrad;
    ctx.fillRect(x, y, w, h);

    if (bevel && w > 6 && h > 6) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.34)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x + 1.5, y + h - 2);
      ctx.lineTo(x + 1.5, y + 1.5);
      ctx.lineTo(x + w - 1.5, y + 1.5);
      ctx.stroke();
    }

    if (strokeCol) {
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = lw;
      ctx.strokeRect(x, y, w, h);
    }
    ctx.restore();
  }

  function drawIsoCylinder(ctx, cx, bottomY, rx, ry, h, bodyCol, lightCol, darkCol, topCol, opts = {}) {
    const strokeCol = opts.stroke !== undefined ? opts.stroke : "#090d16";
    const lw = opts.lineWidth !== undefined ? opts.lineWidth : 2;
    const topY = bottomY - h;
    ctx.save();
    if (opts.shadow !== false) {
      drawUnitShadow3D(ctx, cx, bottomY, rx * 1.15, Math.max(4, ry * 0.95), 0, { contactAlpha: 0.34 });
    }

    // Cylindrical curved body with 4-stop horizontal volumetric light gradient
    const cGrad = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0);
    cGrad.addColorStop(0, bodyCol);
    cGrad.addColorStop(0.28, lightCol);
    cGrad.addColorStop(0.65, bodyCol);
    cGrad.addColorStop(1, darkCol);
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.moveTo(cx - rx, topY);
    ctx.lineTo(cx - rx, bottomY);
    ctx.ellipse(cx, bottomY, rx, ry, 0, Math.PI, 0, true);
    ctx.lineTo(cx + rx, topY);
    ctx.closePath();
    ctx.fill();
    if (strokeCol) {
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = lw;
      ctx.stroke();
    }

    // Top 3D Elliptical Cap with Beveled Inner Rim
    ctx.fillStyle = topCol;
    ctx.beginPath();
    ctx.ellipse(cx, topY, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    if (strokeCol) {
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
    if (opts.innerRim !== false && rx >= 8) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(cx, topY, rx * 0.76, ry * 0.72, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFacetedMountain(ctx, leftX, baseY, width, peakY, leftCol, rightCol, snowLeftCol = "#ffffff", snowRightCol = "#cbd5e1", peakOff = 0) {
    const px = leftX + width * 0.5 + peakOff;
    const midBaseX = leftX + width * 0.54 + peakOff * 0.35;
    const rightX = leftX + width;
    ctx.save();
    // Sunlit Left Slope Facet
    ctx.fillStyle = leftCol;
    ctx.beginPath();
    ctx.moveTo(leftX, baseY);
    ctx.lineTo(px, peakY);
    ctx.lineTo(midBaseX, baseY);
    ctx.closePath();
    ctx.fill();
    // Shaded Cool Right Slope Facet
    ctx.fillStyle = rightCol;
    ctx.beginPath();
    ctx.moveTo(px, peakY);
    ctx.lineTo(rightX, baseY);
    ctx.lineTo(midBaseX, baseY);
    ctx.closePath();
    ctx.fill();

    // 2-Tone Glacial Snow Cap (Sunlit Left + Blue-Shaded Right!)
    if (snowLeftCol) {
      const snowFrac = 0.38;
      const sY = peakY + (baseY - peakY) * snowFrac;
      const sLX = px - (px - leftX) * snowFrac;
      const sMX = px + (midBaseX - px) * (snowFrac * 1.08);
      const sRX = px + (rightX - px) * snowFrac;
      ctx.fillStyle = snowLeftCol;
      ctx.beginPath();
      ctx.moveTo(px, peakY);
      ctx.lineTo(sLX, sY);
      ctx.lineTo(sMX, sY + 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = snowRightCol || "#cbd5e1";
      ctx.beginPath();
      ctx.moveTo(px, peakY);
      ctx.lineTo(sMX, sY + 12);
      ctx.lineTo(sRX, sY + 2);
      ctx.closePath();
      ctx.fill();
    }
    // Crisp Ridge Highlight Line
    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px, peakY);
    ctx.lineTo(midBaseX, baseY);
    ctx.stroke();
    ctx.restore();
  }

  function drawPerspectiveStreetSurface(ctx, zone, camX, time, W = 1280, H = 720) {
    if (zone.isParaglideZone) return;
    ctx.save();

    const iso = isIso45View();
    const hy = getWorldHorizonY();
    const rawWaterStart = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) : H;
    const waterStart = zone.hasSwimmableLake ? worldZToScreenY(rawWaterStart) : H;
    const quayEdgeY = waterStart - 10;

    // 1. Deep Wall-to-Sidewalk Ambient Occlusion Crease + 45° Diagonal Building Cast Shadows!
    const wallAo = ctx.createLinearGradient(0, hy, 0, hy + (iso ? 26 : 16));
    wallAo.addColorStop(0, iso ? "rgba(2, 6, 18, 0.52)" : "rgba(2, 6, 18, 0.44)");
    wallAo.addColorStop(0.5, "rgba(2, 6, 18, 0.16)");
    wallAo.addColorStop(1, "rgba(2, 6, 18, 0)");
    ctx.fillStyle = wallAo;
    ctx.fillRect(0, hy, W, iso ? 26 : 16);

    if (iso && !zone.isAirBaseZone) {
      // Rhythmic 45° Diagonal Building Shadows Spilling Southeast Across the Isometric Promenade!
      const bStep = 260;
      const bStart = Math.floor(camX / bStep) - 1;
      ctx.fillStyle = "rgba(4, 9, 22, 0.18)";
      for (let bi = bStart; bi <= bStart + 7; bi++) {
        const bx = bi * bStep - camX;
        const bw = 148 + ((Math.abs(bi * 37 + (zone.id || 0) * 11)) % 70);
        const sLen = 34 + ((Math.abs(bi * 19)) % 22);
        ctx.beginPath();
        ctx.moveTo(bx, hy);
        ctx.lineTo(bx + bw, hy);
        ctx.lineTo(bx + bw + sLen * 1.15, hy + sLen);
        ctx.lineTo(bx + sLen * 1.15, hy + sLen);
        ctx.closePath();
        ctx.fill();
      }
    }

    // 2. Sidewalk Flagstone Slabs & 3D Beveled Granite Curb Stones (y = hy..curbY+6)
    const isIndustrial = Boolean(zone.isNuclearPlantZone || zone.isBunkerZone || zone.isAirBaseZone || zone.isTankBattleZone);
    const curbY = isIndustrial ? hy + 26 : hy + 30;
    const slabW = isIndustrial ? 120 : 88;
    const slabOff = ((camX % slabW) + slabW) % slabW;

    // Perspective / 45° Oblique Sidewalk Joint Lines
    ctx.strokeStyle = isIndustrial ? "rgba(15, 23, 42, 0.45)" : zone.isSkiZone ? "rgba(147, 197, 253, 0.42)" : "rgba(51, 65, 85, 0.36)";
    ctx.lineWidth = 1.5;
    for (let sx = -slabOff - slabW; sx < W + slabW * 2; sx += slabW) {
      const skew = iso ? 36 : ((sx - W * 0.5) / W) * 18;
      ctx.beginPath();
      ctx.moveTo(sx, hy);
      ctx.lineTo(sx + skew, curbY);
      ctx.stroke();
    }
    // 3D Beveled Curb Top Specular Lip + Shaded Vertical Curb Drop Shadow
    ctx.fillStyle = isIndustrial ? "rgba(226, 232, 240, 0.28)" : "rgba(255, 255, 255, 0.52)";
    ctx.fillRect(0, curbY - 2, W, 2);
    const curbShadow = ctx.createLinearGradient(0, curbY + 5, 0, curbY + 20);
    curbShadow.addColorStop(0, "rgba(2, 6, 18, 0.40)");
    curbShadow.addColorStop(1, "rgba(2, 6, 18, 0)");
    ctx.fillStyle = curbShadow;
    ctx.fillRect(0, curbY + 5, W, 15);

    // 3. GROUND SURFACE: TRUE 45° 2:1 ISOMETRIC DIAMOND TERRAIN (热血传奇 / WARCRAFT III) vs. CLASSIC PERSPECTIVE!
    const roadTop = curbY + 6;
    const roadBot = zone.hasSwimmableLake ? quayEdgeY : H;
    const roadH = Math.max(20, roadBot - roadTop);

    if (iso) {
      // === TRUE 45° 2:1 ISOMETRIC DIAMOND LATTICE (tileW = 96, tileH = 48 -> exact 26.57° 2:1 dimetric tiles!) ===
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, roadTop, W, roadH);
      ctx.clip();

      const tw = zone.isTankBattleZone ? 88 : zone.isZombieLawnZone ? 96 : 96;
      const th = Math.round(tw * 0.5); // Exact 2:1 isometric diamond aspect ratio!
      const halfW = tw * 0.5;
      const halfH = th * 0.5;
      const isNature = Boolean(zone.theme === "swiss_forest" || zone.theme === "heididorf" || zone.theme === "zoo_zurich" || zone.theme === "alps");
      const isLawn = Boolean(zone.isZombieLawnZone);
      const isTank = Boolean(zone.isTankBattleZone);
      const isBunk = Boolean(zone.isBunkerZone || zone.isUnderground);
      const colMin = Math.floor(camX / tw) - 2;
      const colMax = colMin + Math.ceil(W / tw) + 5;
      const rowMax = Math.ceil(roadH / halfH) + 2;

      for (let row = -1; row <= rowMax; row++) {
        const cy = roadTop + row * halfH;
        const stagger = (row & 1) !== 0 ? halfW : 0;
        for (let col = colMin; col <= colMax; col++) {
          const cx = col * tw + stagger - camX;
          const hVal = Math.abs(((col * 73856093) ^ (row * 19349663) ^ ((zone.id || 1) * 83492791)) % 100);
          const worldTileX = col * tw + stagger;

          // Biome-Specific 45° Diamond Fill Accent
          let fillCol = null;
          let hiEdge = "rgba(255, 255, 255, 0.14)";
          let shEdge = "rgba(9, 13, 22, 0.28)";

          if (isLawn) {
            // Subtle sunlit emerald diamond sheen over the 5 lawn defense lanes (porch & graveyard get stone/moss bevels)
            if (worldTileX < 440) {
              fillCol = hVal % 2 === 0 ? "rgba(255, 255, 255, 0.12)" : "rgba(41, 37, 36, 0.10)";
              hiEdge = "rgba(255, 255, 255, 0.22)";
              shEdge = "rgba(28, 25, 23, 0.30)";
            } else if (worldTileX >= 2620) {
              fillCol = hVal < 35 ? "rgba(15, 23, 42, 0.24)" : "rgba(132, 204, 22, 0.08)";
              hiEdge = "rgba(163, 230, 53, 0.12)";
              shEdge = "rgba(9, 13, 22, 0.34)";
            } else {
              fillCol = hVal < 40 ? "rgba(187, 247, 208, 0.10)" : hVal > 75 ? "rgba(5, 46, 22, 0.10)" : null;
              hiEdge = "rgba(187, 247, 208, 0.22)";
              shEdge = "rgba(5, 46, 22, 0.22)";
            }
          } else if (isTank) {
            // Heavy Battle-City Beveled Armored Steel Diamond Plates!
            fillCol = (col + row) % 2 === 0 ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.16)";
            hiEdge = "rgba(148, 163, 184, 0.22)";
            shEdge = "rgba(0, 0, 0, 0.52)";
          } else if (zone.isSkiZone) {
            fillCol = hVal < 45 ? "rgba(255, 255, 255, 0.24)" : "rgba(125, 211, 252, 0.16)";
            hiEdge = "rgba(255, 255, 255, 0.55)";
            shEdge = "rgba(56, 189, 248, 0.28)";
          } else if (isNature) {
            // Warcraft III Lordaeron / 热血传奇 比奇野外: Lush Emerald Meadow + Warm Winding Ochre Trail!
            const trailRow = Math.round(rowMax * 0.45 + Math.sin(col * 0.45) * 1.1);
            const onTrail = Math.abs(row - trailRow) <= 1;
            if (onTrail) {
              fillCol = hVal < 50 ? "rgba(180, 83, 9, 0.34)" : "rgba(217, 119, 6, 0.28)";
              hiEdge = "rgba(253, 224, 71, 0.18)";
              shEdge = "rgba(69, 26, 3, 0.32)";
            } else {
              fillCol = hVal < 36 ? "rgba(34, 197, 94, 0.18)" : hVal > 72 ? "rgba(20, 83, 45, 0.24)" : "rgba(22, 163, 74, 0.10)";
              hiEdge = "rgba(134, 239, 172, 0.16)";
              shEdge = "rgba(5, 46, 22, 0.26)";
            }
          } else if (isIndustrial || isBunk) {
            fillCol = (col + row) % 2 === 0 ? "rgba(226, 232, 240, 0.06)" : "rgba(9, 13, 22, 0.18)";
            hiEdge = "rgba(203, 213, 225, 0.18)";
            shEdge = "rgba(9, 13, 22, 0.46)";
          } else {
            // Historic Swiss Cobblestone & Courtyard 45° Flagstone Diamonds (热血传奇 比奇城 / WC3 Dalaran feel!)
            const isCenterLane = row >= Math.floor(rowMax * 0.34) && row <= Math.ceil(rowMax * 0.62);
            if (isCenterLane && !zone.hasSwimmableLake) {
              fillCol = (col + row) % 2 === 0 ? "rgba(255, 255, 255, 0.09)" : "rgba(15, 23, 42, 0.11)";
            } else {
              fillCol = hVal < 30 ? "rgba(255, 255, 255, 0.07)" : hVal > 74 ? "rgba(15, 23, 42, 0.14)" : null;
            }
            hiEdge = "rgba(255, 255, 255, 0.16)";
            shEdge = "rgba(15, 23, 42, 0.28)";
          }

          if (fillCol) {
            ctx.fillStyle = fillCol;
            ctx.beginPath();
            ctx.moveTo(cx, cy - halfH);
            ctx.lineTo(cx + halfW, cy);
            ctx.lineTo(cx, cy + halfH);
            ctx.lineTo(cx - halfW, cy);
            ctx.closePath();
            ctx.fill();
          }

          // Top-Left Sunlit 45° Bevel Seam (NW & NE edges)
          ctx.strokeStyle = hiEdge;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(cx - halfW, cy);
          ctx.lineTo(cx, cy - halfH);
          ctx.lineTo(cx + halfW, cy);
          ctx.stroke();

          // Bottom-Right Shaded 45° Mortar Crevice (SE & SW edges)
          ctx.strokeStyle = shEdge;
          ctx.lineWidth = 1.35;
          ctx.beginPath();
          ctx.moveTo(cx + halfW, cy);
          ctx.lineTo(cx, cy + halfH);
          ctx.lineTo(cx - halfW, cy);
          ctx.stroke();

          // Micro Environmental Details Anchored to Diamond Centers (Rivets, Grass Tufts, Cobble Stones!)
          if ((isTank || isIndustrial) && hVal % 4 === 0) {
            ctx.fillStyle = "rgba(148, 163, 184, 0.36)";
            ctx.fillRect(cx - 2, cy - halfH + 6, 3, 3);
            ctx.fillRect(cx - 2, cy + halfH - 9, 3, 3);
          } else if (isNature && hVal < 22) {
            ctx.strokeStyle = "rgba(187, 247, 208, 0.42)";
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(cx - 4, cy + 2);
            ctx.lineTo(cx - 7, cy - 5);
            ctx.moveTo(cx, cy + 2);
            ctx.lineTo(cx + 2, cy - 6);
            ctx.stroke();
          } else if (!isNature && !isLawn && !zone.isSkiZone && !isIndustrial && hVal === 17) {
            // Subtle Cracked Stone Accent on Occasional Courtyard Diamonds
            ctx.strokeStyle = "rgba(15, 23, 42, 0.24)";
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(cx - 10, cy - 2);
            ctx.lineTo(cx - 2, cy + 3);
            ctx.lineTo(cx + 8, cy - 1);
            ctx.stroke();
          }
        }
      }

      // Warm Top-Left 45° Sunlight Wash + Subtle Bottom Diorama Depth Frame!
      const isoLight = ctx.createLinearGradient(0, roadTop, W * 0.35, roadBot);
      isoLight.addColorStop(0, "rgba(254, 249, 195, 0.08)");
      isoLight.addColorStop(0.55, "rgba(255, 255, 255, 0)");
      isoLight.addColorStop(1, "rgba(2, 6, 23, 0.20)");
      ctx.fillStyle = isoLight;
      ctx.fillRect(0, roadTop, W, roadH);

      ctx.restore();
    } else if (zone.isSkiZone) {
      // Groomed 3D Corduroy Alpine Snow Lanes Receding in Depth
      ctx.strokeStyle = "rgba(147, 197, 253, 0.36)";
      ctx.lineWidth = 1.4;
      for (let row = 1; row <= 6; row++) {
        const u = Math.pow(row / 6.5, 1.25);
        const ry = roadTop + u * roadH;
        ctx.beginPath();
        ctx.moveTo(0, ry);
        ctx.lineTo(W, ry);
        ctx.stroke();
      }
      const pStep = 140;
      const pOff = ((camX % pStep) + pStep) % pStep;
      for (let gx = -pOff - pStep; gx < W + pStep * 2; gx += pStep) {
        const botX = gx + ((gx - W * 0.5) / W) * 240;
        ctx.beginPath();
        ctx.moveTo(gx, roadTop);
        ctx.lineTo(botX, roadBot);
        ctx.stroke();
      }
    } else if (isIndustrial) {
      // Heavy Reinforced Concrete Armor Plates with Bolted Corner Seams & Perspective Lines!
      const pStep = 136;
      const pOff = ((camX % pStep) + pStep) % pStep;
      ctx.strokeStyle = "rgba(9, 13, 22, 0.48)";
      ctx.lineWidth = 1.8;
      const rows = [0.20, 0.44, 0.70, 0.90];
      for (const rf of rows) {
        const ry = roadTop + rf * roadH;
        ctx.beginPath();
        ctx.moveTo(0, ry);
        ctx.lineTo(W, ry);
        ctx.stroke();
        ctx.strokeStyle = "rgba(226, 232, 240, 0.14)";
        ctx.beginPath();
        ctx.moveTo(0, ry + 1.8);
        ctx.lineTo(W, ry + 1.8);
        ctx.stroke();
        ctx.strokeStyle = "rgba(9, 13, 22, 0.48)";
      }
      for (let gx = -pOff - pStep; gx < W + pStep * 2; gx += pStep) {
        const botX = gx + ((gx - W * 0.5) / W) * 260;
        ctx.beginPath();
        ctx.moveTo(gx, roadTop);
        ctx.lineTo(botX, roadBot);
        ctx.stroke();
        ctx.fillStyle = "rgba(148, 163, 184, 0.32)";
        const midX = gx + (botX - gx) * 0.44;
        ctx.fillRect(midX + 6, roadTop + roadH * 0.44 + 5, 3, 3);
        ctx.fillRect(midX - 9, roadTop + roadH * 0.44 + 5, 3, 3);
      }
    } else {
      // Swiss City Cobblestone / Paved Boulevard Perspective Grid + Recessed Road Center Texture & Drain Grates!
      const pStep = 112;
      const pOff = ((camX % pStep) + pStep) % pStep;
      const depthRows = zone.hasSwimmableLake ? [0.38, 0.74] : [0.16, 0.36, 0.60, 0.84];
      for (const rf of depthRows) {
        const ry = roadTop + rf * roadH;
        ctx.strokeStyle = "rgba(15, 23, 42, 0.20)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(0, ry);
        ctx.lineTo(W, ry);
        ctx.stroke();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
        ctx.beginPath();
        ctx.moveTo(0, ry + 1.5);
        ctx.lineTo(W, ry + 1.5);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(15, 23, 42, 0.18)";
      ctx.lineWidth = 1.4;
      for (let gx = -pOff - pStep; gx < W + pStep * 2; gx += pStep) {
        const botX = gx + ((gx - W * 0.5) / W) * 250;
        ctx.beginPath();
        ctx.moveTo(gx, roadTop);
        ctx.lineTo(botX, roadBot);
        ctx.stroke();
      }
      if (!zone.hasSwimmableLake && zone.theme !== "swiss_forest" && zone.theme !== "heididorf") {
        const grateStep = 440;
        const gOff = ((camX % grateStep) + grateStep) % grateStep;
        for (let mx = -gOff + 140; mx < W + 120; mx += grateStep) {
          ctx.fillStyle = "rgba(15, 23, 42, 0.42)";
          ctx.beginPath();
          ctx.ellipse(mx, roadTop + 18, 22, 6.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(148, 163, 184, 0.38)";
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }
    }

    // 4. 3D Granite Quay / Ceramic Pool Coping Rim & Shimmering 45° Isometric Water Caustics!
    if (zone.hasSwimmableLake) {
      ctx.fillStyle = zone.isIndoorPool ? "rgba(255, 255, 255, 0.85)" : "rgba(255, 255, 255, 0.45)";
      ctx.fillRect(0, quayEdgeY - 1, W, 2.5);
      const quayGrad = ctx.createLinearGradient(0, quayEdgeY, 0, waterStart + 2);
      if (zone.isIndoorPool) {
        quayGrad.addColorStop(0, "#e2e8f0");
        quayGrad.addColorStop(0.55, "#94a3b8");
        quayGrad.addColorStop(1, "#0284c7");
      } else {
        quayGrad.addColorStop(0, "#78716c");
        quayGrad.addColorStop(0.6, "#44403c");
        quayGrad.addColorStop(1, "#1c1917");
      }
      ctx.fillStyle = quayGrad;
      ctx.fillRect(0, quayEdgeY, W, 12);
      const qStep = zone.isIndoorPool ? 48 : 64;
      const qOff = ((camX % qStep) + qStep) % qStep;
      ctx.strokeStyle = zone.isIndoorPool ? "rgba(51, 65, 85, 0.32)" : "rgba(9, 13, 22, 0.45)";
      ctx.lineWidth = 1.5;
      for (let qx = -qOff; qx < W + qStep; qx += qStep) {
        ctx.beginPath();
        ctx.moveTo(qx, quayEdgeY);
        ctx.lineTo(qx + (iso ? 8 : 0), quayEdgeY + 12);
        ctx.stroke();
      }
      // Deep Quay Reflection Shadow on Water Edge + Animated 45° Diamond Water Caustics!
      const wAo = ctx.createLinearGradient(0, waterStart + 2, 0, waterStart + 32);
      wAo.addColorStop(0, "rgba(2, 20, 42, 0.48)");
      wAo.addColorStop(1, "rgba(2, 20, 42, 0)");
      ctx.fillStyle = wAo;
      ctx.fillRect(0, waterStart + 2, W, 30);

      if (iso) {
        // Shimmering 45° Isometric Diamond Water Caustic Mesh (Warcraft III Coastal Water!)
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, waterStart, W, H - waterStart);
        ctx.clip();
        ctx.strokeStyle = "rgba(186, 230, 253, 0.16)";
        ctx.lineWidth = 1.25;
        const wStep = 96;
        const wShift = ((camX + Math.sin(time * 0.0018) * 18) % wStep + wStep) % wStep;
        for (let wx = -wShift - 360; wx < W + 360; wx += wStep) {
          ctx.beginPath();
          ctx.moveTo(wx, waterStart);
          ctx.lineTo(wx + 240, H);
          ctx.moveTo(wx + 240, waterStart);
          ctx.lineTo(wx, H);
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.strokeStyle = "rgba(224, 242, 254, 0.36)";
      const waterH = Math.max(40, H - waterStart);
      const rippleRows = Math.min(10, Math.max(5, Math.floor(waterH / 26)));
      for (let row = 0; row < rippleRows; row++) {
        const wy = waterStart + 14 + row * 26;
        if (wy > H - 6) break;
        const len = 34 + row * 10;
        const waveShift = Math.sin(time * 0.0028 + row * 1.4) * 24 - ((camX * (1 + row * 0.05)) % 150);
        ctx.lineWidth = 1.3 + row * 0.25;
        for (let wx = waveShift - 150; wx < W + 150; wx += 150) {
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.lineTo(wx + len, wy);
          ctx.stroke();
        }
      }
    }

    ctx.restore();
  }

  function drawCrispText(ctx, text, x, y, opts = {}) {
    const {
      size = 18,
      weight = "700",
      family = FONT_UI,
      color = "#ffffff",
      align = "left",
      outline = "#090d16",
      outlineWidth = 4,
      maxWidth = 0
    } = opts;

    ctx.save();
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    ctx.lineJoin = "round";
    if (outline && outlineWidth > 0) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = outlineWidth;
      if (maxWidth > 0) ctx.strokeText(text, x, y, maxWidth);
      else ctx.strokeText(text, x, y);
    }
    ctx.fillStyle = color;
    if (maxWidth > 0) ctx.fillText(text, x, y, maxWidth);
    else ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawSwissFlag(ctx, x, y, size = 32) {
    drawRoundedBox(ctx, x, y, size, size, 4, "#dc2626", "#ffffff", 1.5);
    const armW = Math.round(size * 0.62);
    const armT = Math.round(size * 0.22);
    drawRect(ctx, x + (size - armW) / 2, y + (size - armT) / 2, armW, armT, "#ffffff");
    drawRect(ctx, x + (size - armT) / 2, y + (size - armW) / 2, armT, armW, "#ffffff");
  }

  // --- OFFICIAL GLOBAL CITY RANSOM EMBLEM (ILLUMINATED GLOBE + WORLD SKYLINE + ORBITAL EXPRESS ARC!) ---
  function drawGlobalCityLogo(ctx, x, y, size = 48, time = 0) {
    const s = size;
    const cx = x + s * 0.5;
    const cy = y + s * 0.5;
    const r = s * 0.46;

    ctx.save();
    // 1. Subtle Golden Outer Halo
    const glow = 0.24 + Math.sin((time || 0) * 0.004) * 0.08;
    ctx.fillStyle = `rgba(250, 204, 21, ${glow.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.14, 0, Math.PI * 2);
    ctx.fill();

    // 2. Deep Midnight-to-Cyan Radiant Globe Sphere
    const grad = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.36, r * 0.12, cx, cy, r);
    grad.addColorStop(0, "#38bdf8");
    grad.addColorStop(0.55, "#1d4ed8");
    grad.addColorStop(1, "#091326");
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // 3. Clip Inside Globe for Meridians + Global City Skyline Silhouette
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r - 1, 0, Math.PI * 2);
    ctx.clip();

    // Cyan Latitude & Longitude Grid Lines
    ctx.strokeStyle = "rgba(125, 211, 252, 0.42)";
    ctx.lineWidth = Math.max(1, s * 0.022);
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.48, r, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.82, r, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r, cy - r * 0.28);
    ctx.quadraticCurveTo(cx, cy - r * 0.12, cx + r, cy - r * 0.28);
    ctx.moveTo(cx - r, cy + r * 0.22);
    ctx.quadraticCurveTo(cx, cy + r * 0.38, cx + r, cy + r * 0.22);
    ctx.stroke();

    // Global City Skyline Silhouette (Eiffel + Central Supertall Spire + Financial Towers)
    const u = (nx) => x + (nx / 64) * s;
    const v = (ny) => y + (ny / 64) * s;
    ctx.fillStyle = "#0b1220";
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = Math.max(1, s * 0.024);
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(u(4), v(60));
    ctx.lineTo(u(4), v(37));
    ctx.lineTo(u(11), v(37));
    ctx.lineTo(u(11), v(31));
    ctx.lineTo(u(14), v(22));
    ctx.lineTo(u(17), v(31));
    ctx.lineTo(u(17), v(36));
    ctx.lineTo(u(21), v(36));
    ctx.lineTo(u(21), v(25));
    ctx.lineTo(u(27), v(25));
    ctx.lineTo(u(27), v(18));
    ctx.lineTo(u(32), v(9));
    ctx.lineTo(u(37), v(18));
    ctx.lineTo(u(37), v(24));
    ctx.lineTo(u(42), v(24));
    ctx.lineTo(u(42), v(29));
    ctx.lineTo(u(47), v(29));
    ctx.lineTo(u(47), v(21));
    ctx.lineTo(u(52), v(21));
    ctx.lineTo(u(52), v(35));
    ctx.lineTo(u(60), v(35));
    ctx.lineTo(u(60), v(60));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Illuminated Golden Skyscraper Windows
    ctx.fillStyle = "#fef08a";
    const winPts = [
      [23, 28, 2.4, 2.6], [23, 33, 2.4, 2.6],
      [30.5, 19, 3.0, 2.6], [30.5, 24, 3.0, 2.6], [30.5, 29, 3.0, 2.6], [30.5, 34, 3.0, 2.6],
      [48.5, 25, 2.4, 2.6], [48.5, 30, 2.4, 2.6]
    ];
    for (const [wx, wy, ww, wh] of winPts) {
      ctx.fillRect(u(wx), v(wy), (ww / 64) * s, (wh / 64) * s);
    }

    // Top-Left Specular Glass Highlight
    ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
    ctx.beginPath();
    ctx.ellipse(u(22), v(17), (7 / 64) * s, (3.4 / 64) * s, -0.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. Championship Gold Rim Ring
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = Math.max(2, s * 0.052);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // 5. Sweeping Crimson-Gold Global Flight / Express Transit Orbit Arc + Glowing Glint!
    const arcGrad = ctx.createLinearGradient(x, y + s, x + s, y);
    arcGrad.addColorStop(0, "#ef4444");
    arcGrad.addColorStop(0.6, "#f97316");
    arcGrad.addColorStop(1, "#fde047");
    ctx.strokeStyle = arcGrad;
    ctx.lineWidth = Math.max(2, s * 0.055);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(u(6), v(43));
    ctx.quadraticCurveTo(u(32), v(57), u(57), v(20));
    ctx.stroke();

    // Animated Golden Star / Express Jet Glint at Arc Tip
    const tipR = Math.max(2.2, s * 0.055 * (0.9 + Math.sin((time || 0) * 0.008) * 0.16));
    ctx.fillStyle = "#fef08a";
    ctx.beginPath();
    ctx.arc(u(57), v(20), tipR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // --- AUTHENTIC HERALDIC FLAGS FOR ALL 26 SWISS CANTONS (SQUARE COAT-OF-ARMS)! ---
  function drawCantonFlag(ctx, cantonCode, x, y, size = 28) {
    const c = cantonCode || "ZH";
    const s = size;
    ctx.save();
    // Clip to rounded square shield/banner
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, s, s, 4);
    else ctx.rect(x, y, s, s);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    if (ctx.clip) ctx.clip();

    if (c === "ZH") {
      // Zürich: Diagonal White (top-right) & Blue (bottom-left)
      drawRect(ctx, x, y, s, s, "#ffffff");
      ctx.fillStyle = "#005bbb";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + s, y + s);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.fill();
    } else if (c === "BE") {
      // Bern: Red with yellow diagonal band & black Bernese bear
      drawRect(ctx, x, y, s, s, "#dc2626");
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = s * 0.36;
      ctx.beginPath();
      ctx.moveTo(x - 2, y + 2);
      ctx.lineTo(x + s + 2, y + s - 2);
      ctx.stroke();
      drawRoundedBox(ctx, x + s * 0.28, y + s * 0.34, s * 0.44, s * 0.28, 3, "#090d16");
      drawRect(ctx, x + s * 0.24, y + s * 0.30, s * 0.16, s * 0.16, "#090d16");
    } else if (c === "LU") {
      // Luzern: Vertical Blue (left) & White (right)
      drawRect(ctx, x, y, s / 2, s, "#0284c7");
      drawRect(ctx, x + s / 2, y, s / 2, s, "#ffffff");
    } else if (c === "UR") {
      // Uri: Yellow field, black bull head (Uristier) & red nose ring
      drawRect(ctx, x, y, s, s, "#facc15");
      drawRoundedBox(ctx, x + s * 0.28, y + s * 0.28, s * 0.44, s * 0.44, 4, "#090d16");
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = Math.max(2, s * 0.1);
      ctx.beginPath();
      ctx.arc(x + s * 0.5, y + s * 0.3, s * 0.32, Math.PI * 1.05, Math.PI * 1.95);
      ctx.stroke();
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = Math.max(1.8, s * 0.08);
      ctx.beginPath();
      ctx.arc(x + s * 0.5, y + s * 0.76, s * 0.13, 0, Math.PI * 2);
      ctx.stroke();
    } else if (c === "SZ") {
      // Schwyz: Crimson red field with small white cross in top-right corner
      drawRect(ctx, x, y, s, s, "#dc2626");
      drawRect(ctx, x + s * 0.62, y + s * 0.2, s * 0.26, s * 0.08, "#ffffff");
      drawRect(ctx, x + s * 0.71, y + s * 0.11, s * 0.08, s * 0.26, "#ffffff");
    } else if (c === "OW") {
      // Obwalden: Horizontal Red (top) & White (bottom) + counterchanged key
      drawRect(ctx, x, y, s, s / 2, "#dc2626");
      drawRect(ctx, x, y + s / 2, s, s / 2, "#ffffff");
      drawRect(ctx, x + s * 0.44, y + s * 0.14, s * 0.12, s * 0.36, "#ffffff");
      drawRect(ctx, x + s * 0.30, y + s * 0.16, s * 0.40, s * 0.14, "#ffffff");
      drawRect(ctx, x + s * 0.44, y + s * 0.50, s * 0.12, s * 0.22, "#dc2626");
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = Math.max(2, s * 0.09);
      ctx.beginPath();
      ctx.arc(x + s * 0.5, y + s * 0.76, s * 0.14, 0, Math.PI * 2);
      ctx.stroke();
    } else if (c === "NW") {
      // Nidwalden: Red field with white double-bitted key
      drawRect(ctx, x, y, s, s, "#dc2626");
      drawRect(ctx, x + s * 0.44, y + s * 0.16, s * 0.12, s * 0.50, "#ffffff");
      drawRect(ctx, x + s * 0.24, y + s * 0.18, s * 0.52, s * 0.18, "#ffffff");
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(2, s * 0.09);
      ctx.beginPath();
      ctx.arc(x + s * 0.5, y + s * 0.76, s * 0.14, 0, Math.PI * 2);
      ctx.stroke();
    } else if (c === "GL") {
      // Glarus: Red field, golden halo & black-robed St. Fridolin with staff
      drawRect(ctx, x, y, s, s, "#dc2626");
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(x + s * 0.5, y + s * 0.27, s * 0.16, 0, Math.PI * 2);
      ctx.fill();
      drawRoundedBox(ctx, x + s * 0.34, y + s * 0.36, s * 0.32, s * 0.50, 3, "#090d16");
      drawRect(ctx, x + s * 0.70, y + s * 0.16, s * 0.08, s * 0.72, "#facc15");
    } else if (c === "ZG") {
      // Zug: White - Blue - White horizontal triband
      drawRect(ctx, x, y, s, s, "#ffffff");
      drawRect(ctx, x, y + s * 0.33, s, s * 0.34, "#0284c7");
    } else if (c === "FR") {
      // Fribourg: Black (top) & White (bottom)
      drawRect(ctx, x, y, s, s / 2, "#111827");
      drawRect(ctx, x, y + s / 2, s, s / 2, "#ffffff");
    } else if (c === "SO") {
      // Solothurn: Red (top) & White (bottom)
      drawRect(ctx, x, y, s, s / 2, "#dc2626");
      drawRect(ctx, x, y + s / 2, s, s / 2, "#ffffff");
    } else if (c === "BS" || c === "BL") {
      // Basel-Stadt (black Baselstab) & Basel-Landschaft (red Baselstab)
      const col = c === "BS" ? "#090d16" : "#dc2626";
      drawRect(ctx, x, y, s, s, "#ffffff");
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(2.5, s * 0.12);
      ctx.beginPath();
      ctx.arc(x + s * 0.5, y + s * 0.30, s * 0.17, Math.PI * 0.6, Math.PI * 2.1);
      ctx.stroke();
      drawRect(ctx, x + s * 0.44, y + s * 0.42, s * 0.12, s * 0.44, col);
      drawRect(ctx, x + s * 0.34, y + s * 0.78, s * 0.32, s * 0.10, col);
    } else if (c === "SH") {
      // Schaffhausen: Yellow field with leaping black ram & gold crown
      drawRect(ctx, x, y, s, s, "#facc15");
      drawRoundedBox(ctx, x + s * 0.28, y + s * 0.30, s * 0.44, s * 0.48, 4, "#090d16");
      drawRect(ctx, x + s * 0.34, y + s * 0.16, s * 0.32, s * 0.12, "#d97706");
    } else if (c === "AR" || c === "AI") {
      // Appenzell Ausserrhoden (Bear + V R) & Innerrhoden (Bear)
      drawRect(ctx, x, y, s, s, "#ffffff");
      drawRoundedBox(ctx, x + s * 0.34, y + s * 0.22, s * 0.32, s * 0.62, 4, "#090d16");
      drawRect(ctx, x + s * 0.24, y + s * 0.34, s * 0.52, s * 0.14, "#090d16");
      if (c === "AR") {
        drawRect(ctx, x + s * 0.11, y + s * 0.54, s * 0.12, s * 0.22, "#090d16");
        drawRect(ctx, x + s * 0.77, y + s * 0.54, s * 0.12, s * 0.22, "#090d16");
      }
    } else if (c === "SG") {
      // St. Gallen: Green field with white Roman fasces & ribbon
      drawRect(ctx, x, y, s, s, "#16a34a");
      drawRect(ctx, x + s * 0.35, y + s * 0.12, s * 0.30, s * 0.76, "#ffffff");
      drawRect(ctx, x + s * 0.33, y + s * 0.34, s * 0.34, s * 0.08, "#16a34a");
      drawRect(ctx, x + s * 0.33, y + s * 0.60, s * 0.34, s * 0.08, "#16a34a");
    } else if (c === "GR") {
      // Graubünden: Top-left black/white, Top-right blue/gold cross, Bottom white + black Alpine ibex
      drawRect(ctx, x, y, s * 0.25, s * 0.48, "#090d16");
      drawRect(ctx, x + s * 0.25, y, s * 0.25, s * 0.48, "#ffffff");
      drawRect(ctx, x + s * 0.5, y, s * 0.5, s * 0.48, "#0284c7");
      drawRect(ctx, x + s * 0.71, y + s * 0.06, s * 0.08, s * 0.36, "#facc15");
      drawRect(ctx, x + s * 0.56, y + s * 0.20, s * 0.38, s * 0.08, "#facc15");
      drawRect(ctx, x, y + s * 0.48, s, s * 0.52, "#ffffff");
      drawRoundedBox(ctx, x + s * 0.30, y + s * 0.58, s * 0.40, s * 0.30, 3, "#090d16");
    } else if (c === "AG") {
      // Aargau: Vertical Black (left, white river wave) & Blue (right, 3 white stars)
      drawRect(ctx, x, y, s / 2, s, "#090d16");
      drawRect(ctx, x + s / 2, y, s / 2, s, "#0284c7");
      drawRect(ctx, x + s * 0.06, y + s * 0.44, s * 0.38, s * 0.12, "#ffffff");
      drawStar5(ctx, x + s * 0.75, y + s * 0.28, s * 0.11, "#ffffff");
      drawStar5(ctx, x + s * 0.66, y + s * 0.64, s * 0.10, "#ffffff");
      drawStar5(ctx, x + s * 0.84, y + s * 0.64, s * 0.10, "#ffffff");
    } else if (c === "TG") {
      // Thurgau: Diagonal White (top-right) & Green (bottom-left) + 2 gold lions
      drawRect(ctx, x, y, s, s, "#ffffff");
      ctx.fillStyle = "#16a34a";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + s, y + s);
      ctx.lineTo(x, y + s);
      ctx.closePath();
      ctx.fill();
      drawRoundedBox(ctx, x + s * 0.48, y + s * 0.18, s * 0.34, s * 0.18, 2, "#eab308");
      drawRoundedBox(ctx, x + s * 0.16, y + s * 0.62, s * 0.34, s * 0.18, 2, "#facc15");
    } else if (c === "TI") {
      // Ticino: Vertical Red (left) & Blue (right) — official square flag!
      drawRect(ctx, x, y, s / 2, s, "#dc2626");
      drawRect(ctx, x + s / 2, y, s / 2, s, "#0284c7");
    } else if (c === "VD") {
      // Vaud: White (top, gold motto stripe) & Green (bottom)
      drawRect(ctx, x, y, s, s / 2, "#ffffff");
      drawRect(ctx, x, y + s / 2, s, s / 2, "#16a34a");
      drawRect(ctx, x + s * 0.18, y + s * 0.20, s * 0.64, s * 0.11, "#ca8a04");
    } else if (c === "VS") {
      // Valais: Vertical White (left) & Red (right) with counterchanged stars
      drawRect(ctx, x, y, s / 2, s, "#ffffff");
      drawRect(ctx, x + s / 2, y, s / 2, s, "#dc2626");
      for (const sy of [0.22, 0.50, 0.78]) {
        drawStar5(ctx, x + s * 0.24, y + s * sy, s * 0.10, "#dc2626");
        drawStar5(ctx, x + s * 0.76, y + s * sy, s * 0.10, "#ffffff");
      }
    } else if (c === "NE") {
      // Neuchâtel: Green - White - Red vertical tricolor + white cross in top-right
      drawRect(ctx, x, y, s / 3, s, "#15803d");
      drawRect(ctx, x + s / 3, y, s / 3, s, "#ffffff");
      drawRect(ctx, x + (s * 2) / 3, y, s / 3, s, "#dc2626");
      drawRect(ctx, x + s * 0.73, y + s * 0.18, s * 0.20, s * 0.06, "#ffffff");
      drawRect(ctx, x + s * 0.80, y + s * 0.11, s * 0.06, s * 0.20, "#ffffff");
    } else if (c === "GE") {
      // Genève: Vertical Yellow (left, black half-eagle) & Red (right, gold key)
      drawRect(ctx, x, y, s / 2, s, "#facc15");
      drawRect(ctx, x + s / 2, y, s / 2, s, "#dc2626");
      drawRoundedBox(ctx, x + s * 0.12, y + s * 0.20, s * 0.34, s * 0.60, 3, "#090d16");
      drawRect(ctx, x + s * 0.70, y + s * 0.18, s * 0.12, s * 0.56, "#facc15");
      drawRect(ctx, x + s * 0.58, y + s * 0.20, s * 0.24, s * 0.18, "#facc15");
    } else if (c === "JU") {
      // Jura: Vertical White (left, red crosier) & 7 Red/White horizontal stripes (right)
      drawRect(ctx, x, y, s / 2, s, "#ffffff");
      drawRect(ctx, x + s * 0.20, y + s * 0.22, s * 0.10, s * 0.62, "#dc2626");
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = Math.max(2, s * 0.09);
      ctx.beginPath();
      ctx.arc(x + s * 0.25, y + s * 0.25, s * 0.12, Math.PI * 0.5, Math.PI * 2.1);
      ctx.stroke();
      const sh = s / 7;
      for (let i = 0; i < 7; i++) {
        drawRect(ctx, x + s / 2, y + i * sh, s / 2, sh + 0.5, i % 2 === 0 ? "#dc2626" : "#ffffff");
      }
    }

    ctx.restore();
    drawRoundedBox(ctx, x, y, s, s, 4, null, "#090d16", 1.6);
  }

  function getZoneCountryCode(zone) {
    if (!zone) return "CH";
    if (zone.country) return zone.country;
    const byCity = {
      "SHANGHAI": "CN",
      "BEIJING": "CN",
      "HONG KONG": "HK",
      "SINGAPORE": "SG",
      "TOKYO": "JP",
      "SYDNEY": "AU",
      "AUCKLAND": "NZ",
      "PARIS": "FR",
      "USA": "US",
      "NEW YORK": "US",
      "MUNICH": "DE",
      "BERLIN": "DE",
      "LONDON": "GB",
      "CANADA": "CA",
      "SEOUL": "KR",
      "ROME": "IT",
      "MILAN": "IT",
      "MADRID": "ES",
      "BARCELONA": "ES",
      "LISBON": "PT",
      "OSLO": "NO",
      "STOCKHOLM": "SE",
      "COPENHAGEN": "DK",
      "REYKJAVÍK": "IS",
      "DUBLIN": "IE",
      "HELSINKI": "FI",
      "VIENNA": "AT",
      "AMSTERDAM": "NL",
      "LUXEMBOURG": "LU",
      "BRUSSELS": "BE",
      "DUBAI": "AE"
    };
    return byCity[zone.city] || "CH";
  }

  function drawStar5(ctx, cx, cy, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? r : r * 0.4;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  // Draws authentic national flags for every country in the game!
  function drawCountryFlag(ctx, countryCode, x, y, size) {
    const code = countryCode || "CH";
    if (code === "CH") {
      return drawSwissFlag(ctx, x, y, size);
    }

    const w = Math.round(size * 1.42);
    const h = size;
    ctx.save();
    drawRoundedBox(ctx, x, y, w, h, 4, "#ffffff", "#090d16", 1.8);

    if (code === "CN") {
      // People's Republic of China — Red field + 1 large gold star & arc of 4 small gold stars!
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#de2910");
      drawStar5(ctx, x + w * 0.22, y + h * 0.32, h * 0.16, "#ffde00");
      const arcs = [
        [0.38, 0.14],
        [0.45, 0.25],
        [0.45, 0.40],
        [0.38, 0.50]
      ];
      arcs.forEach(([ax, ay]) => drawStar5(ctx, x + w * ax, y + h * ay, h * 0.06, "#ffde00"));
    } else if (code === "DE") {
      // Germany — Black, Red, Gold horizontal tricolor
      const sh = (h - 2) / 3;
      drawRect(ctx, x + 1, y + 1, w - 2, sh, "#111827");
      drawRect(ctx, x + 1, y + 1 + sh, w - 2, sh, "#dc2626");
      drawRect(ctx, x + 1, y + 1 + sh * 2, w - 2, sh, "#facc15");
    } else if (code === "FR") {
      // France — Blue, White, Red vertical tricolor
      const sw = (w - 2) / 3;
      drawRect(ctx, x + 1, y + 1, sw, h - 2, "#1d4ed8");
      drawRect(ctx, x + 1 + sw, y + 1, sw, h - 2, "#ffffff");
      drawRect(ctx, x + 1 + sw * 2, y + 1, sw, h - 2, "#dc2626");
    } else if (code === "GB") {
      // United Kingdom — Union Jack
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#012169");
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(3, h * 0.15);
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 2);
      ctx.lineTo(x + w - 2, y + h - 2);
      ctx.moveTo(x + w - 2, y + 2);
      ctx.lineTo(x + 2, y + h - 2);
      ctx.stroke();
      ctx.strokeStyle = "#c8102e";
      ctx.lineWidth = Math.max(1.5, h * 0.07);
      ctx.stroke();
      drawRect(ctx, x + 1, y + h * 0.36, w - 2, h * 0.28, "#ffffff");
      drawRect(ctx, x + w * 0.38, y + 1, w * 0.24, h - 2, "#ffffff");
      drawRect(ctx, x + 1, y + h * 0.41, w - 2, h * 0.18, "#c8102e");
      drawRect(ctx, x + w * 0.42, y + 1, w * 0.16, h - 2, "#c8102e");
    } else if (code === "CA") {
      // Canada — Red-White-Red with Red Maple Leaf
      drawRect(ctx, x + 1, y + 1, w * 0.26, h - 2, "#dc2626");
      drawRect(ctx, x + w * 0.74, y + 1, w * 0.26 - 1, h - 2, "#dc2626");
      drawStar5(ctx, x + w * 0.5, y + h * 0.47, h * 0.24, "#dc2626");
      drawRect(ctx, x + w * 0.48, y + h * 0.55, w * 0.04, h * 0.25, "#dc2626");
    } else if (code === "US") {
      // USA — Stripes & Blue Canton
      const sh = (h - 2) / 7;
      for (let i = 0; i < 7; i++) {
        drawRect(ctx, x + 1, y + 1 + i * sh, w - 2, sh, i % 2 === 0 ? "#b91c1c" : "#ffffff");
      }
      drawRect(ctx, x + 1, y + 1, w * 0.46, h * 0.54, "#1e3a8a");
      drawStar5(ctx, x + w * 0.15, y + h * 0.2, h * 0.07, "#ffffff");
      drawStar5(ctx, x + w * 0.32, y + h * 0.2, h * 0.07, "#ffffff");
      drawStar5(ctx, x + w * 0.23, y + h * 0.38, h * 0.07, "#ffffff");
    } else if (code === "SG") {
      // Singapore — Red top, White bottom, White Crescent & 5 Stars
      drawRect(ctx, x + 1, y + 1, w - 2, (h - 2) / 2, "#ef3340");
      drawRect(ctx, x + 1, y + h / 2, w - 2, (h - 2) / 2, "#ffffff");
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(x + w * 0.24, y + h * 0.26, h * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ef3340";
      ctx.beginPath();
      ctx.arc(x + w * 0.29, y + h * 0.26, h * 0.14, 0, Math.PI * 2);
      ctx.fill();
      drawStar5(ctx, x + w * 0.34, y + h * 0.26, h * 0.07, "#ffffff");
    } else if (code === "KR") {
      // South Korea — White field, Red/Blue Taegeuk & Black Trigrams
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#ffffff");
      const cx = x + w / 2;
      const cy = y + h / 2;
      const r = h * 0.24;
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI, 0);
      ctx.fillStyle = "#cd2e3a";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI);
      ctx.fillStyle = "#0047a0";
      ctx.fill();
      drawRect(ctx, x + w * 0.16, y + h * 0.18, w * 0.14, 3, "#111827");
      drawRect(ctx, x + w * 0.70, y + h * 0.18, w * 0.14, 3, "#111827");
      drawRect(ctx, x + w * 0.16, y + h * 0.76, w * 0.14, 3, "#111827");
      drawRect(ctx, x + w * 0.70, y + h * 0.76, w * 0.14, 3, "#111827");
    } else if (code === "JP") {
      // Japan — White field + Crimson Sun Disc
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#ffffff");
      ctx.fillStyle = "#bc002d";
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, h * 0.28, 0, Math.PI * 2);
      ctx.fill();
    } else if (code === "AU") {
      // Australia — Royal Blue + Canton + Southern Cross Stars
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#012169");
      drawRect(ctx, x + 1, y + 1, w * 0.45, h * 0.48, "#1e3a8a");
      drawRect(ctx, x + 1, y + h * 0.20, w * 0.45, h * 0.10, "#dc2626");
      drawRect(ctx, x + w * 0.19, y + 1, w * 0.08, h * 0.48, "#dc2626");
      drawStar5(ctx, x + w * 0.23, y + h * 0.74, h * 0.12, "#ffffff");
      drawStar5(ctx, x + w * 0.74, y + h * 0.28, h * 0.08, "#ffffff");
      drawStar5(ctx, x + w * 0.74, y + h * 0.72, h * 0.08, "#ffffff");
      drawStar5(ctx, x + w * 0.85, y + h * 0.46, h * 0.07, "#ffffff");
    } else if (code === "NZ") {
      // New Zealand — Navy Blue + Canton + 4 Red-Edged White Southern Cross Stars
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#00247d");
      drawRect(ctx, x + 1, y + 1, w * 0.45, h * 0.48, "#1e3a8a");
      drawRect(ctx, x + 1, y + h * 0.20, w * 0.45, h * 0.10, "#cc142b");
      drawRect(ctx, x + w * 0.19, y + 1, w * 0.08, h * 0.48, "#cc142b");
      for (const [sx, sy] of [[0.74, 0.22], [0.74, 0.76], [0.63, 0.48], [0.85, 0.44]]) {
        drawStar5(ctx, x + w * sx, y + h * sy, h * 0.10, "#ffffff");
        drawStar5(ctx, x + w * sx, y + h * sy, h * 0.06, "#cc142b");
      }
    } else if (code === "IT") {
      // Italy — Green, White, Red vertical tricolor
      const sw = (w - 2) / 3;
      drawRect(ctx, x + 1, y + 1, sw, h - 2, "#009246");
      drawRect(ctx, x + 1 + sw, y + 1, sw, h - 2, "#ffffff");
      drawRect(ctx, x + 1 + sw * 2, y + 1, sw, h - 2, "#ce2b37");
    } else if (code === "IE") {
      // Ireland — Green, White, Orange vertical tricolor
      const sw = (w - 2) / 3;
      drawRect(ctx, x + 1, y + 1, sw, h - 2, "#169b62");
      drawRect(ctx, x + 1 + sw, y + 1, sw, h - 2, "#ffffff");
      drawRect(ctx, x + 1 + sw * 2, y + 1, sw, h - 2, "#ff883e");
    } else if (code === "BE") {
      // Belgium — Black, Yellow, Red vertical tricolor
      const sw = (w - 2) / 3;
      drawRect(ctx, x + 1, y + 1, sw, h - 2, "#111827");
      drawRect(ctx, x + 1 + sw, y + 1, sw, h - 2, "#facc15");
      drawRect(ctx, x + 1 + sw * 2, y + 1, sw, h - 2, "#dc2626");
    } else if (code === "ES") {
      // Spain — Red, Gold (double), Red horizontal with emblem
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#aa151b");
      drawRect(ctx, x + 1, y + h * 0.25, w - 2, h * 0.5, "#f1bf00");
      drawRect(ctx, x + w * 0.24, y + h * 0.36, w * 0.14, h * 0.28, "#aa151b");
    } else if (code === "PT") {
      // Portugal — Green (40%) / Red (60%) + Golden Sphere Shield
      drawRect(ctx, x + 1, y + 1, w * 0.40, h - 2, "#006600");
      drawRect(ctx, x + 1 + w * 0.40, y + 1, w * 0.60 - 2, h - 2, "#ff0000");
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(x + w * 0.40, y + h * 0.5, h * 0.20, 0, Math.PI * 2);
      ctx.fill();
    } else if (code === "NO") {
      // Norway — Crimson + White-Fimbriated Navy Nordic Cross
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#ba0c2f");
      drawRect(ctx, x + 1, y + h * 0.36, w - 2, h * 0.28, "#ffffff");
      drawRect(ctx, x + w * 0.27, y + 1, w * 0.20, h - 2, "#ffffff");
      drawRect(ctx, x + 1, y + h * 0.42, w - 2, h * 0.16, "#00205b");
      drawRect(ctx, x + w * 0.31, y + 1, w * 0.12, h - 2, "#00205b");
    } else if (code === "SE") {
      // Sweden — Nordic Blue + Yellow Nordic Cross
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#006aa7");
      drawRect(ctx, x + 1, y + h * 0.40, w - 2, h * 0.20, "#fecc00");
      drawRect(ctx, x + w * 0.30, y + 1, w * 0.14, h - 2, "#fecc00");
    } else if (code === "DK") {
      // Denmark — Dannebrog Red + White Nordic Cross
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#c60c30");
      drawRect(ctx, x + 1, y + h * 0.41, w - 2, h * 0.18, "#ffffff");
      drawRect(ctx, x + w * 0.30, y + 1, w * 0.13, h - 2, "#ffffff");
    } else if (code === "IS") {
      // Iceland — Deep Blue + White-Fimbriated Red Nordic Cross
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#02529c");
      drawRect(ctx, x + 1, y + h * 0.36, w - 2, h * 0.28, "#ffffff");
      drawRect(ctx, x + w * 0.27, y + 1, w * 0.20, h - 2, "#ffffff");
      drawRect(ctx, x + 1, y + h * 0.42, w - 2, h * 0.16, "#dc1e35");
      drawRect(ctx, x + w * 0.31, y + 1, w * 0.12, h - 2, "#dc1e35");
    } else if (code === "FI") {
      // Finland — Snow White + Nordic Blue Cross
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#ffffff");
      drawRect(ctx, x + 1, y + h * 0.38, w - 2, h * 0.24, "#003580");
      drawRect(ctx, x + w * 0.28, y + 1, w * 0.16, h - 2, "#003580");
    } else if (code === "AT") {
      // Austria — Red, White, Red horizontal
      const sh = (h - 2) / 3;
      drawRect(ctx, x + 1, y + 1, w - 2, sh, "#ed2939");
      drawRect(ctx, x + 1, y + 1 + sh, w - 2, sh, "#ffffff");
      drawRect(ctx, x + 1, y + 1 + sh * 2, w - 2, sh, "#ed2939");
    } else if (code === "NL") {
      // Netherlands — Red, White, Blue horizontal
      const sh = (h - 2) / 3;
      drawRect(ctx, x + 1, y + 1, w - 2, sh, "#ae1c28");
      drawRect(ctx, x + 1, y + 1 + sh, w - 2, sh, "#ffffff");
      drawRect(ctx, x + 1, y + 1 + sh * 2, w - 2, sh, "#21468b");
    } else if (code === "LU") {
      // Luxembourg — Red, White, Light-Blue horizontal
      const sh = (h - 2) / 3;
      drawRect(ctx, x + 1, y + 1, w - 2, sh, "#ef3340");
      drawRect(ctx, x + 1, y + 1 + sh, w - 2, sh, "#ffffff");
      drawRect(ctx, x + 1, y + 1 + sh * 2, w - 2, sh, "#00a3e0");
    } else if (code === "HK") {
      // Hong Kong — Crimson + 5-Petal White Bauhinia Flower
      drawRect(ctx, x + 1, y + 1, w - 2, h - 2, "#de2910");
      const cx = x + w / 2;
      const cy = y + h / 2;
      ctx.fillStyle = "#ffffff";
      for (let p = 0; p < 5; p++) {
        const ang = (p * Math.PI * 2) / 5 - Math.PI / 2;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(ang) * h * 0.17, cy + Math.sin(ang) * h * 0.17, h * 0.11, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#de2910";
      ctx.beginPath();
      ctx.arc(cx, cy, h * 0.06, 0, Math.PI * 2);
      ctx.fill();
    } else if (code === "AE") {
      // United Arab Emirates — Red vertical hoist + Green, White, Black horizontal bars
      const sh = (h - 2) / 3;
      drawRect(ctx, x + 1 + w * 0.26, y + 1, w * 0.74 - 2, sh, "#00732f");
      drawRect(ctx, x + 1 + w * 0.26, y + 1 + sh, w * 0.74 - 2, sh, "#ffffff");
      drawRect(ctx, x + 1 + w * 0.26, y + 1 + sh * 2, w * 0.74 - 2, sh, "#090d16");
      drawRect(ctx, x + 1, y + 1, w * 0.26, h - 2, "#ff0000");
    }
    ctx.restore();
  }

  function drawSBBClock(ctx, cx, cy, radius, time) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
    ctx.fillStyle = "#1e293b";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((i * Math.PI) / 6);
      drawRect(ctx, -1.5, -radius + 3, 3, radius * 0.22, "#0f172a");
      ctx.restore();
    }

    ctx.save();
    ctx.translate(cx, cy);
    drawRect(ctx, -2, -radius * 0.55, 4, radius * 0.62, "#0f172a");
    ctx.rotate(1.9);
    drawRect(ctx, -2, -radius * 0.75, 4, radius * 0.82, "#0f172a");
    ctx.restore();

    const secAng = ((time / 1000) % 60) * ((Math.PI * 2) / 60);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(secAng);
    drawRect(ctx, -1, -radius * 0.68, 2, radius * 0.82, "#dc2626");
    ctx.beginPath();
    ctx.arc(0, -radius * 0.65, Math.max(3, radius * 0.14), 0, Math.PI * 2);
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  function drawWeaponSprite(ctx, type, x, y, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    if (angle) ctx.rotate(angle);

    if (type === "cowbell") {
      drawRoundedBox(ctx, -11, -24, 22, 8, 2, "#dc2626", "#0f172a", 2);
      drawRect(ctx, -4, -22, 8, 4, "#ffffff");
      drawRoundedBox(ctx, -14, -16, 28, 20, 4, "#eab308", "#0f172a", 2);
      drawRect(ctx, -16, 0, 32, 6, "#ca8a04");
      drawRect(ctx, -3, 6, 6, 5, "#713f12");
    } else if (type === "toblerone") {
      drawRoundedBox(ctx, -28, -10, 56, 18, 3, "#facc15", "#0f172a", 2);
      drawRect(ctx, -26, -8, 52, 4, "#fef08a");
      for (let px = -22; px <= 18; px += 10) {
        ctx.fillStyle = "#b45309";
        ctx.beginPath();
        ctx.moveTo(px, 6);
        ctx.lineTo(px + 4, -5);
        ctx.lineTo(px + 8, 6);
        ctx.fill();
      }
    } else if (type === "skipole") {
      drawRoundedBox(ctx, -36, -4, 72, 7, 3, "#38bdf8", "#0f172a", 2);
      drawRect(ctx, -38, -7, 10, 13, "#1e293b");
      drawRect(ctx, 24, -10, 5, 19, "#ef4444");
    } else if (type === "crate") {
      drawRoundedBox(ctx, -25, -30, 50, 34, 4, "#ea580c", "#0f172a", 2.5);
      drawRect(ctx, -27, -32, 54, 7, "#fb923c");
      drawRect(ctx, -20, -20, 40, 4, "#9a3412");
      drawRect(ctx, -20, -11, 40, 4, "#9a3412");
      drawCrispText(ctx, "M", 0, -9, { size: 14, align: "center", color: "#ffffff", outlineWidth: 2 });
    }
    ctx.restore();
  }

  function drawCoin(ctx, coin, camX, time) {
    const sx = coin.x - camX;
    const sy = coin.z - coin.y;
    const bob = Math.sin(time * 0.01 + coin.id) * 3;

    ctx.fillStyle = coin.inWater ? "rgba(186,230,253,0.5)" : "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(sx, coin.z, 13, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    if (coin.value >= 10) {
      let noteFill = "#fde047"; // CHF 10 Yellow
      let noteBorder = "#854d0e";
      let noteText = "#713f12";
      if (coin.value >= 1000) {
        noteFill = "#7e22ce"; // CHF 1000 Purple Swiss Note!
        noteBorder = "#fde047";
        noteText = "#fef08a";
      } else if (coin.value >= 500) {
        noteFill = "#9333ea";
        noteBorder = "#3b0764";
        noteText = "#ffffff";
      } else if (coin.value >= 200) {
        noteFill = "#b45309"; // CHF 200 Brown-Gold
        noteBorder = "#451a03";
        noteText = "#fef08a";
      } else if (coin.value >= 100) {
        noteFill = "#2563eb"; // CHF 100 Blue
        noteBorder = "#1e3a8a";
        noteText = "#ffffff";
      } else if (coin.value >= 50) {
        noteFill = "#22c55e"; // CHF 50 Green
        noteBorder = "#14532d";
        noteText = "#ffffff";
      } else if (coin.value >= 20) {
        noteFill = "#f87171"; // CHF 20 Red
        noteBorder = "#7f1d1d";
        noteText = "#ffffff";
      }
      drawRoundedBox(ctx, sx - 20, sy - 16 + bob, 40, 18, 3, noteFill, noteBorder, 2);
      drawCrispText(ctx, String(coin.value), sx, sy - 2 + bob, {
        size: 12,
        align: "center",
        color: noteText,
        outline: null
      });
    } else {
      const r = coin.value >= 5 ? 12 : 10;
      ctx.beginPath();
      ctx.arc(sx, sy - 10 + bob, r, 0, Math.PI * 2);
      ctx.fillStyle = coin.value >= 5 ? "#f1f5f9" : "#cbd5e1";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#334155";
      ctx.stroke();

      drawCrispText(ctx, String(coin.value), sx, sy - 6 + bob, {
        size: 11,
        align: "center",
        color: "#0f172a",
        outline: null
      });
    }
  }

  // --- 26 SWISS CANTON FLAG COSTUME RENDERER (FLOWING CANTON CAPE + TAILORED HERALDIC SURCOAT & CREST!) ---
  function getCantonTorsoAnchor(f, bob) {
    const hs = f.heroStyle || "paladin";
    const onMicro = Boolean(f.microRide);
    if (hs === "dk" || hs === "potm" || hs === "farseer" || hs === "archmage") {
      return { cx: 0.4, ty: (onMicro ? -26.5 : -30.5) - bob * 0.6, tw: 10.2, th: 10.6, isMounted: true };
    }
    if (hs === "tauren" || hs === "mk" || hs === "keeper" || hs === "cryptlord") {
      return { cx: 0.5, ty: -27.5 - bob * 0.85, tw: 11.8, th: 11.2, isMounted: false };
    }
    return { cx: 0.5, ty: -25.2 - bob * 0.9, tw: 10.6, th: 11.0, isMounted: false };
  }

  function drawCantonFlagBackCape(ctx, f, walkCycle, bob, time) {
    if (!f || !f.cantonCode) return;
    const fd = f.flagDress || { c1: f.shirt || "#dc2626", c2: f.pants || "#ffffff", trim: "#facc15" };
    const anc = getCantonTorsoAnchor(f, bob);
    const wave = Math.sin(time * 0.0085 + (f.id || 0)) * 2.2 + walkCycle * 1.6;
    const topY = anc.ty - 0.8;
    const botY = Math.min(-2.5, topY + (anc.isMounted ? 20 : 21.5));

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(anc.cx - 4.2, topY);
    ctx.quadraticCurveTo(anc.cx - 11.5 - wave * 0.5, (topY + botY) * 0.52, anc.cx - 14.5 - wave, botY);
    ctx.lineTo(anc.cx - 2.5 - wave * 0.3, botY + 1.4);
    ctx.quadraticCurveTo(anc.cx - 1.2, (topY + botY) * 0.5, anc.cx + 1.2, topY + 0.8);
    ctx.closePath();
    ctx.fillStyle = fd.c1 || "#dc2626";
    ctx.fill();
    if (ctx.clip) {
      ctx.save();
      ctx.clip();
      const c2 = fd.c2 || "#ffffff";
      const c3 = fd.c3 || c2;
      const p = fd.pattern || "horiz_split";
      if (p === "diag_tl_br" || p === "diag_lions" || p === "bern_diag") {
        ctx.fillStyle = c2;
        ctx.beginPath();
        ctx.moveTo(anc.cx - 18, topY);
        ctx.lineTo(anc.cx + 4, botY + 3);
        ctx.lineTo(anc.cx - 18, botY + 3);
        ctx.closePath();
        ctx.fill();
      } else if (p === "triband_h") {
        drawRect(ctx, anc.cx - 18, topY + (botY - topY) * 0.34, 24, (botY - topY) * 0.32, c2);
      } else if (p === "ne_tricolor") {
        drawRect(ctx, anc.cx - 17, topY, 6, botY - topY + 3, "#15803d");
        drawRect(ctx, anc.cx - 11, topY, 5.5, botY - topY + 3, "#ffffff");
        drawRect(ctx, anc.cx - 5.5, topY, 6, botY - topY + 3, "#dc2626");
      } else if (p === "ju_stripes") {
        const sh = (botY - topY) / 7;
        for (let i = 0; i < 7; i++) {
          drawRect(ctx, anc.cx - 17, topY + i * sh, 19, sh + 0.3, i % 2 === 0 ? "#dc2626" : "#ffffff");
        }
      } else if (p === "vert_split" || p === "ag_rivers_stars" || p === "valais_stars" || p === "ge_eagle_key") {
        drawRect(ctx, anc.cx - 17, topY, 8.5, botY - topY + 3, fd.c1);
        drawRect(ctx, anc.cx - 8.5, topY, 10, botY - topY + 3, c2);
      } else if (p === "gr_tripart") {
        drawRect(ctx, anc.cx - 17, topY, 9, (botY - topY) * 0.45, "#090d16");
        drawRect(ctx, anc.cx - 8, topY, 10, (botY - topY) * 0.45, "#0284c7");
        drawRect(ctx, anc.cx - 17, topY + (botY - topY) * 0.45, 19, (botY - topY) * 0.6, "#ffffff");
      } else {
        drawRect(ctx, anc.cx - 17, topY + (botY - topY) * 0.5, 22, (botY - topY) * 0.55, c2);
      }
      // Hem accent trim
      ctx.strokeStyle = fd.trim || "#facc15";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(anc.cx - 15 - wave, botY - 0.6);
      ctx.lineTo(anc.cx - 2 - wave * 0.3, botY + 0.8);
      ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();
  }

  function drawCantonFlagSurcoat(ctx, f, walkCycle, bob, time) {
    if (!f || !f.cantonCode) return;
    const fd = f.flagDress || { c1: f.shirt || "#dc2626", c2: f.pants || "#ffffff", trim: "#facc15" };
    const anc = getCantonTorsoAnchor(f, bob);
    const sx = anc.cx - anc.tw * 0.5;
    const sy = anc.ty;
    const sw = anc.tw;
    const sh = anc.th;

    ctx.save();
    // 1. Tailored Heraldic Surcoat / Tabard Plate bearing the EXACT Canton Flag Coat-of-Arms!
    drawCantonFlag(ctx, f.cantonCode, sx + 0.5, sy + 0.8, Math.min(sw - 1, sh - 1));

    // Crisp Metallic / Gilded Shoulder Pauldron & Collar Clasps matching Canton Trim
    drawRoundedBox(ctx, sx - 1.3, sy - 0.6, 3.8, 3.2, 1.3, fd.c1 || "#dc2626", fd.trim || "#facc15", 0.75);
    drawRoundedBox(ctx, sx + sw - 2.4, sy - 0.6, 3.8, 3.2, 1.3, fd.c2 || "#ffffff", fd.trim || "#facc15", 0.75);

    // Tapered Heraldic Tabard Skirt Flap hanging cleanly below Belt!
    const flapWave = walkCycle * 0.8;
    ctx.fillStyle = fd.c2 || "#ffffff";
    ctx.strokeStyle = fd.trim || "#facc15";
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(anc.cx - 3.6, sy + sh - 0.4);
    ctx.lineTo(anc.cx + 3.8, sy + sh - 0.4);
    ctx.lineTo(anc.cx + 2.6 + flapWave * 0.4, sy + sh + 4.2);
    ctx.lineTo(anc.cx + flapWave * 0.5, sy + sh + 5.6);
    ctx.lineTo(anc.cx - 2.6 + flapWave * 0.4, sy + sh + 4.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Belt sash in Canton accent
    drawRoundedBox(ctx, sx - 0.2, sy + sh - 1.5, sw + 0.4, 2.0, 0.7, "#090d16", fd.trim || "#facc15", 0.65);

    // 2. Aargau Three-Star Orbiting Shield VFX when active!
    if ((f.starlightShieldTimer || 0) > 0) {
      for (let i = 0; i < 3; i++) {
        const ang = time * 0.009 + (i * Math.PI * 2) / 3;
        const ox = anc.cx + Math.cos(ang) * 14.5;
        const oy = sy + sh * 0.5 + Math.sin(ang) * 7.5;
        ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
        ctx.beginPath();
        ctx.arc(ox, oy, 3.8, 0, Math.PI * 2);
        ctx.fill();
        drawStar5(ctx, ox, oy, 3.2, "#ffffff");
      }
    }
    ctx.restore();
  }

  // --- SCULPTED MYTHIC HERO SILHOUETTES FOR ALL 26 SWISS CANTON HEROES! ---
  function drawMythicHeroBody(ctx, f, walkCycle, bob, time, isDemon, isAvatar, isVengeance, pose) {
    const hs = isDemon ? "demon_form" : f.heroStyle || "paladin";
    const atk = f.state === "punch" || f.state === "kick" || f.state === "jumpkick" || f.state === "plungeslam";
    const combo = f.comboStep || 1;
    const armExt = pose ? pose.armExtend : 0;
    let swing = -walkCycle * 4.4;
    if (f.onLadder) {
      swing = Math.sin((f.y || 0) * 0.22) * 3.5;
    } else if (atk) {
      // Smooth continuous 3-phase action-movie weapon/fist whip (wind-up recoil -> blazing forward thrust -> elastic settle)
      swing = armExt * (9.2 + combo * 2.4);
    } else if (f.state === "run" || (f.dodgeTimer || 0) > 0) {
      swing = -walkCycle * 6.0;
    }
    const legA = f.onLadder
      ? Math.sin((f.y || 0) * 0.22) * 3.6
      : f.state === "kick" || f.state === "jumpkick"
      ? armExt * 7.8
      : walkCycle * (f.state === "run" ? 6.2 : 4.8);

    // Note: Whole-body 3-phase lean, shear, squash/stretch, lunge & recovery are driven cleanly by
    // computeFighterActionPose in drawFighter — keep a light heroic combo-finisher flourish only for weapon angle!
    const weaponAtkRot = atk
      ? pose && pose.phase === "windup"
        ? -0.95
        : combo === 3
        ? 1.15
        : combo === 2
        ? 0.92
        : 0.72
      : -0.32 + Math.sin(time * 0.008 + (f.id || 0)) * 0.06;

    const drawHeldItemIfAny = (wx, wy) => {
      if (!f.weapon) return false;
      ctx.save();
      ctx.scale(1 / 2.45, 1 / 2.45);
      drawWeaponSprite(ctx, f.weapon, wx * 2.45, wy * 2.45, weaponAtkRot);
      ctx.restore();
      return true;
    };

    const onMicro = Boolean(f.microRide);
    const capeWave =
      Math.sin(time * (f.state === "run" || atk ? 0.018 : 0.009) + (f.id || 0)) * (f.state === "run" || atk ? 4.2 : 2.4) +
      (atk ? armExt * 3.0 : 0);

    // --- SHARED HEROIC SCULPTED ARTISTRY HELPERS (Chiseled Jawlines, Starlight Eyes, Flowing Silk & Hair!) ---
    const drawSculptedFace = (cx, hy, skinCol, shadeCol, eyeCol, opts = {}) => {
      const browCol = opts.browCol || "#1e293b";
      const lipCol = opts.lipCol || shadeCol;
      const isNobleFem = Boolean(opts.feminine);
      const w = isNobleFem ? 5.2 : 5.7;
      const h = isNobleFem ? 11.2 : 11.8;

      // Slender Neck with Subtle Collar Shadow
      drawRoundedBox(ctx, cx - 2.1, hy + h - 2.2, 4.2, 4.2, 1.2, shadeCol, "#090d16", 0.65);

      // Sculpted Anime / Wuxia V-Taper Jawline Path (Zero boxy square faces!)
      ctx.fillStyle = skinCol;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(cx - w, hy + 2.4);
      ctx.quadraticCurveTo(cx - w, hy - 1.2, cx + 0.3, hy - 1.2);
      ctx.quadraticCurveTo(cx + w + 0.4, hy - 1.2, cx + w + 0.2, hy + 2.8);
      ctx.quadraticCurveTo(cx + w + 0.1, hy + 7.2, cx + 3.4, hy + 9.8);
      ctx.quadraticCurveTo(cx + 1.4, hy + h, cx + 0.2, hy + h);
      ctx.quadraticCurveTo(cx - 2.4, hy + h - 0.8, cx - w + 0.4, hy + 7.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle Sculpted Cheekbone & Back-Jaw Rim Shadow
      ctx.fillStyle = shadeCol;
      ctx.beginPath();
      ctx.moveTo(cx - w + 0.5, hy + 3.2);
      ctx.quadraticCurveTo(cx - 3.6, hy + 7.6, cx - 0.5, hy + h - 0.9);
      ctx.quadraticCurveTo(cx - 2.4, hy + h - 1.4, cx - w + 0.7, hy + 6.8);
      ctx.closePath();
      ctx.fill();

      // Optional Long Swept Pointed Elven Ear
      if (opts.elvenEar) {
        ctx.fillStyle = skinCol;
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(cx - w + 0.6, hy + 4.4);
        ctx.quadraticCurveTo(cx - w - 5.5, hy + 3.2, cx - w - 8.2, hy + 1.2);
        ctx.quadraticCurveTo(cx - w - 4.2, hy + 5.8, cx - w + 0.5, hy + 6.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      if (opts.blindfold) {
        // Sleek Silk Blindfold with Piercing Glowing Eye-Energy
        drawRoundedBox(ctx, cx - w - 0.2, hy + 3.4, w * 2 + 0.8, 3.4, 0.9, "#090d16", "#1e293b", 0.6);
        drawRect(ctx, cx + 0.2, hy + 4.2, 2.3, 1.5, eyeCol);
        drawRect(ctx, cx + 3.4, hy + 4.2, 2.1, 1.5, eyeCol);
      } else {
        // Sharp Expressive Sword-Brows (剑眉)
        ctx.strokeStyle = browCol;
        ctx.lineWidth = isNobleFem ? 0.95 : 1.25;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cx - 0.8, hy + 3.5);
        ctx.lineTo(cx + 2.2, hy + 2.7);
        ctx.moveTo(cx + 3.2, hy + 2.8);
        ctx.lineTo(cx + 5.3, hy + 3.4);
        ctx.stroke();

        // Crisp Layered Luminous Eyes (Dark Lash + Sclera + Glowing Iris + Bright Catchlight!)
        for (const [ex, ew] of [[cx + 0.1, 2.1], [cx + 3.4, 1.9]]) {
          drawRect(ctx, ex - 0.2, hy + 4.2, ew + 0.3, 0.7, "#090d16"); // Upper lash line
          drawRect(ctx, ex, hy + 4.8, ew, 1.8, opts.glowEyes ? eyeCol : "#ffffff");
          drawRect(ctx, ex + 0.45, hy + 4.8, ew - 0.65, 1.7, eyeCol);
          if (!opts.glowEyes) {
            drawRect(ctx, ex + 0.8, hy + 5.1, 0.8, 1.1, "#090d16"); // Pupil
          }
          drawRect(ctx, ex + 0.35, hy + 4.85, 0.7, 0.65, "#ffffff"); // Specular sparkle!
        }
      }

      // Subtle Nose Bridge & Composed Heroic Mouth / Subtle Smirk
      ctx.strokeStyle = shadeCol;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(cx + 2.7, hy + 5.8);
      ctx.lineTo(cx + 3.0, hy + 7.5);
      ctx.stroke();

      ctx.strokeStyle = lipCol;
      ctx.lineWidth = isNobleFem ? 1.05 : 0.95;
      ctx.beginPath();
      ctx.moveTo(cx + 1.0, hy + 9.2);
      ctx.quadraticCurveTo(cx + 2.3, hy + (opts.smirk ? 9.7 : 9.4), cx + 3.6, hy + (opts.smirk ? 8.8 : 9.1));
      ctx.stroke();

      // Optional Subtle Cheek Markings / Fangs
      if (opts.warPaint) {
        drawRect(ctx, cx - 1.5, hy + 7.2, 2.2, 0.9, opts.warPaint);
        drawRect(ctx, cx + 3.6, hy + 7.2, 1.8, 0.9, opts.warPaint);
      }
      if (opts.fangs) {
        drawRect(ctx, cx + 1.3, hy + 9.3, 0.85, 1.6, "#ffffff");
        drawRect(ctx, cx + 3.0, hy + 9.3, 0.85, 1.6, "#ffffff");
      }
    };

    const drawFlowingCape = (x0, y0, spreadX, dropY, fillCol, trimCol, innerCol) => {
      ctx.fillStyle = fillCol;
      ctx.strokeStyle = trimCol || "#090d16";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x0 - spreadX * 0.75, y0 + dropY * 0.48 + capeWave, x0 - spreadX, y0 + dropY);
      ctx.quadraticCurveTo(x0 - spreadX * 0.45, y0 + dropY + 2.5 - capeWave * 0.4, x0 - 2.5, y0 + dropY - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (innerCol) {
        ctx.fillStyle = innerCol;
        ctx.beginPath();
        ctx.moveTo(x0 - 1, y0 + 2);
        ctx.quadraticCurveTo(x0 - spreadX * 0.55, y0 + dropY * 0.55 + capeWave * 0.7, x0 - spreadX * 0.65, y0 + dropY - 1.5);
        ctx.lineTo(x0 - 3, y0 + dropY - 3);
        ctx.closePath();
        ctx.fill();
      }
    };

    const drawFlowingHairTail = (x0, y0, lenX, dropY, mainCol, hiCol) => {
      ctx.fillStyle = mainCol;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x0 - lenX * 0.65, y0 + dropY * 0.25 + capeWave * 0.8, x0 - lenX, y0 + dropY + capeWave * 0.6);
      ctx.quadraticCurveTo(x0 - lenX * 0.52, y0 + dropY * 0.92, x0 - lenX * 0.12, y0 + dropY * 0.65);
      ctx.quadraticCurveTo(x0 - lenX * 0.25, y0 + dropY * 0.4, x0 + 1.5, y0 + 2.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (hiCol) {
        ctx.strokeStyle = hiCol;
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.moveTo(x0 - 1.5, y0 + 1.2);
        ctx.quadraticCurveTo(x0 - lenX * 0.58, y0 + dropY * 0.35 + capeWave * 0.65, x0 - lenX * 0.84, y0 + dropY * 0.85 + capeWave * 0.45);
        ctx.stroke();
      }
    };

    // =========================================================================
    // 0. MODERN HUMAN URBAN STREET FIGHTERS (6 Protagonists — Clean Modern Streetwear, ZERO Horses / Medieval Armor!)
    // =========================================================================
    if (hs.startsWith("urban_")) {
      const skinCol = f.skin || "#f1c29b";
      const shadeCol = hs === "urban_enforcer" ? "#6d3f18" : "#d8a078";
      const hairCol = f.hair || "#18181b";
      const jacketCol = f.shirt || "#1e3a8a";
      const pantsCol = f.pants || "#1e293b";
      const accCol = f.accent || "#38bdf8";
      const isFem = hs === "urban_striker" || hs === "urban_kickboxer";
      const isHeavy = hs === "urban_enforcer";
      const isTech = hs === "urban_tactician";
      const torsoW = isHeavy ? 12.4 : isFem ? 9.8 : 11.0;

      // Back Leg & Sneaker
      drawRoundedBox(ctx, -4.6 - legA * 0.55, -13.5, 4.4, 11.2, 1.8, "#0f172a", "#090d16", 0.85);
      drawRoundedBox(ctx, -5.2 - legA * 0.55, -3.5, 6.2, 3.6, 1.4, "#e2e8f0", "#090d16", 0.8);
      drawRoundedBox(ctx, -4.8 - legA * 0.55, -1.8, 5.6, 1.5, 0.7, accCol);

      // Back Arm & Hand Wrap
      drawRoundedBox(ctx, -torsoW * 0.52 - 2.6 - swing * 0.35, -24.5 - bob * 0.7, 3.8, 10.2, 1.6, jacketCol, "#090d16", 0.85);
      drawRoundedBox(ctx, -torsoW * 0.52 - 2.4 - swing * 0.35, -15.4 - bob * 0.7, 3.8, 3.6, 1.4, skinCol, "#090d16", 0.75);

      // Front Leg & Sneaker
      drawRoundedBox(ctx, 0.4 + legA * 0.55, -13.5, 4.6, 11.2, 1.8, pantsCol, "#090d16", 0.85);
      drawRoundedBox(ctx, 0.2 + legA * 0.55, -3.5, 6.4, 3.6, 1.4, "#f8fafc", "#090d16", 0.8);
      drawRoundedBox(ctx, 0.6 + legA * 0.55, -1.8, 5.8, 1.5, 0.7, accCol);

      // Athletic Modern Streetwear Bomber Jacket + White Tee + Accent Stripe
      const ty = -26.5 - bob * 0.8;
      drawRoundedBox(ctx, -torsoW * 0.5, ty, torsoW, 14.2, 3.0, jacketCol, "#090d16", 0.95);
      // Crisp white inner tee V-panel + sleek accent zipper/trim
      drawRoundedBox(ctx, -2.1, ty + 1.0, 4.4, 12.2, 1.2, "#f8fafc");
      drawRoundedBox(ctx, -0.5, ty + 1.5, 1.4, 11.5, 0.6, accCol);
      // Belt & waist cuff
      drawRoundedBox(ctx, -torsoW * 0.52, ty + 12.2, torsoW * 1.04, 2.4, 0.9, "#0f172a", "#090d16", 0.7);
      drawRoundedBox(ctx, -1.4, ty + 12.4, 2.8, 2.0, 0.6, "#eab308");

      // Sculpted Modern Human Head & Stylish Hair!
      const hy = ty - 11.6;
      if (isFem) {
        // Flowing modern ponytail behind head
        drawFlowingHairTail(-4.2, hy + 2.8, 10.5, 10.5, hairCol, "#475569");
      }
      drawSculptedFace(0.6, hy, skinCol, shadeCol, isTech ? "#38bdf8" : "#1e293b", { feminine: isFem, browCol: hairCol });
      // Modern Styled Hair Crown & Swept Bangs
      ctx.fillStyle = hairCol;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-5.6, hy + 4.4);
      ctx.quadraticCurveTo(-6.2, hy - 2.6, 0.4, hy - 3.2);
      ctx.quadraticCurveTo(6.8, hy - 2.6, 6.8, hy + 3.2);
      ctx.quadraticCurveTo(4.0, hy + 0.4, 1.0, hy + 1.8);
      ctx.quadraticCurveTo(-1.8, hy + 0.6, -5.6, hy + 4.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Futuristic Cyan Cyber-Visor for Sora Lin ('urban_tactician')
      if (isTech) {
        drawRoundedBox(ctx, -0.4, hy + 3.4, 7.2, 2.8, 1.0, "#0ea5e9", "#e0f2fe", 0.8);
      }

      // Front Striking Arm + Athletic Hand Wraps / Optional Picked-Up Weapon
      const armX = 2.6 + swing * 0.55;
      const armY = ty + 2.2;
      drawRoundedBox(ctx, armX - 1.2, armY, 4.2, 10.4, 1.7, jacketCol, "#090d16", 0.85);
      drawRoundedBox(ctx, armX - 1.0, armY + 8.4, 4.4, 4.0, 1.6, accCol, "#090d16", 0.8);
      drawHeldItemIfAny(armX + 2.0, armY + 10.2);
      return;
    }

    // =========================================================================
    // 1. KEEPER OF THE GROVE — Ethereal Woodland Stag-Prince Demigod!
    // =========================================================================
    if (hs === "keeper") {
      const cy = -15.5 - bob * 0.6;
      drawFlowingCape(-4.5, cy - 15, 16, 17, "#14532d", "#4ade80", "#166534");
      // Graceful White-Tipped Stag Tail
      drawRoundedBox(ctx, -20.5, cy - 3.5, 6, 4.2, 2, "#92400e", "#090d16", 0.75);
      drawRoundedBox(ctx, -21.5, cy - 2.5, 3.5, 2.8, 1.4, "#fef3c7");

      // 4 Graceful Articulated Cervine Stag Legs with Cream Fetlocks & Hooves
      for (const [lx, phase, col] of [
        [-14.5, -legA, "#713f12"],
        [1.5, -legA, "#713f12"],
        [-9, legA, "#92400e"],
        [7.5, legA, "#92400e"]
      ]) {
        const ox = lx + phase * 0.55;
        drawRoundedBox(ctx, ox, -13, 3.8, 6.5, 1.4, col, "#090d16", 0.8);
        drawRoundedBox(ctx, ox + 0.4, -7.2, 3.2, 5.2, 1.2, col, "#090d16", 0.75);
        drawRect(ctx, ox, -3.5, 3.6, 1.5, "#fef3c7");
        drawRoundedBox(ctx, ox - 0.3, -2.2, 4.4, 2.3, 0.8, "#1c1917", "#090d16", 0.7);
      }

      // Sleek Dappled Chestnut Stag Barrel, Cream Belly & Blooming Emerald Ivy Garland
      drawRoundedBox(ctx, -17, cy - 5, 28, 11, 5, "#9a3412", "#090d16", 1);
      drawRoundedBox(ctx, -12, cy + 2.2, 18.5, 3.4, 1.7, "#fde68a");
      for (const [dx, dy] of [[-13, -2], [-9, 0], [-5, -2.5], [-12, 1.2]]) {
        drawRoundedBox(ctx, dx, cy + dy, 2.1, 1.7, 0.85, "#fef3c7");
      }
      drawRoundedBox(ctx, -5, cy - 5.8, 15, 4.6, 2.2, "#15803d", "#86efac", 0.8);
      drawRoundedBox(ctx, -1, cy - 4.8, 3, 3, 1.5, "#facc15");
      drawRoundedBox(ctx, 5, cy - 4.5, 2.8, 2.8, 1.4, "#f472b6");

      // Athletic Youthful Demigod Torso + Emerald Leaf-Gold Pauldron & Vine Sash!
      const ty = cy - 17;
      ctx.fillStyle = "#ddd6fe";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(-3.5, ty);
      ctx.lineTo(10.5, ty);
      ctx.lineTo(8.5, ty + 13);
      ctx.lineTo(-1.5, ty + 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#16a34a";
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(-2.5, ty + 1.2);
      ctx.lineTo(8.5, ty + 11.5);
      ctx.stroke();
      // Living Gold-Bordered Leaf Pauldron
      drawRoundedBox(ctx, -6, ty - 1.5, 6.5, 6.2, 2.5, "#15803d", "#facc15", 0.9);
      drawRoundedBox(ctx, -7.2, ty - 3.8, 4.2, 2.8, 1.4, "#4ade80", "#090d16", 0.65);

      // Handsome Youthful Woodland Prince Head + Flowing Emerald Hair + 8-Point Blossoming Antlers!
      const hy = ty - 12.2;
      drawFlowingHairTail(-1, hy + 1, 12.5, 13, "#047857", "#34d399");
      drawSculptedFace(3.2, hy, "#e9d5ff", "#c4b5fd", "#facc15", {
        browCol: "#065f46",
        glowEyes: true,
        elvenEar: true,
        smirk: true
      });
      // Windswept Emerald Hair Fringe & Golden Laurel Circlet
      ctx.fillStyle = "#059669";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-3.2, hy + 3.2);
      ctx.quadraticCurveTo(-2.5, hy - 3.5, 3.5, hy - 3.2);
      ctx.quadraticCurveTo(9.5, hy - 2.5, 9.6, hy + 2.8);
      ctx.lineTo(6.8, hy + 1.4);
      ctx.lineTo(4.2, hy + 3.4);
      ctx.lineTo(1.2, hy + 1.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRect(ctx, -1.8, hy + 0.6, 10.5, 1.3, "#fde047"); // Golden forest circlet

      // Majestic Curved 8-Point Ivory Stag Antlers with Glowing Blossoms!
      ctx.strokeStyle = "#fef3c7";
      ctx.lineWidth = 2.0;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0.2, hy - 1.2);
      ctx.quadraticCurveTo(-5.5, hy - 8, -10.5, hy - 15.5);
      ctx.moveTo(-4.5, hy - 7);
      ctx.lineTo(-9, hy - 10.5);
      ctx.moveTo(-6.5, hy - 11);
      ctx.lineTo(-1.5, hy - 15.5);
      ctx.moveTo(6.2, hy - 1.2);
      ctx.quadraticCurveTo(11.5, hy - 8, 16.5, hy - 15.5);
      ctx.moveTo(9.5, hy - 7);
      ctx.lineTo(14.5, hy - 10.5);
      ctx.moveTo(11.5, hy - 11);
      ctx.lineTo(7.5, hy - 15.5);
      ctx.stroke();
      for (const [ax, ay, col] of [[-10.5, hy - 16, "#4ade80"], [-1.5, hy - 16, "#fde047"], [16.5, hy - 16, "#4ade80"], [7.5, hy - 16, "#f472b6"]]) {
        drawRoundedBox(ctx, ax - 1.4, ay - 1.2, 3, 2.4, 1.2, col);
      }

      // Living Crescent Moon-Staff & Emerald Bracer Arm
      drawRoundedBox(ctx, 4 + swing * 0.75, ty + 2, 9.5, 4.4, 2, "#ddd6fe", "#090d16", 0.85);
      drawRoundedBox(ctx, 8.5 + swing * 0.75, ty + 1.6, 4, 5, 1.5, "#15803d", "#facc15", 0.8);
      if (!drawHeldItemIfAny(15 + swing, ty + 2)) {
        drawRect(ctx, 12.2 + swing, ty - 14.5, 2.5, 26.5, "#713f12");
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(13.4 + swing, ty - 16.5, 5.2, 0.2, Math.PI * 1.65);
        ctx.stroke();
        drawRoundedBox(ctx, 11.4 + swing, ty - 18.5, 4, 4, 2, "#4ade80", "#ffffff", 0.85);
      }
      return;
    }

    // =========================================================================
    // 2. CRYPT LORD — Imperial 6-Legged Pharaoh-Scarab Titan!
    // =========================================================================
    if (hs === "cryptlord") {
      const cy = -14.5 - bob * 0.5;
      for (let i = 0; i < 6; i++) {
        const side = i < 3 ? -1 : 1;
        const idx = i % 3;
        const baseX = -15 + idx * 10.5 + (side > 0 ? 2 : 0);
        const sc = ((idx + (side > 0 ? 1 : 0)) % 2 === 0 ? legA : -legA) * 0.65;
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 4.4;
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(baseX, cy + 4);
        ctx.lineTo(baseX - 3.5 + sc, -9);
        ctx.lineTo(baseX - 1 + sc * 1.1, 0);
        ctx.stroke();
        ctx.strokeStyle = side > 0 ? "#4c1d95" : "#2e1065";
        ctx.lineWidth = 2.6;
        ctx.stroke();
        drawRect(ctx, baseX - 4.5 + sc, -9.5, 3, 2, "#facc15");
      }

      drawRoundedBox(ctx, -22, cy - 10, 26, 17, 8, "#312e81", "#090d16", 1.15);
      drawRoundedBox(ctx, -19, cy - 7.5, 20, 9, 4.5, "#4c1d95", "#facc15", 0.9);
      drawRoundedBox(ctx, -14, cy - 5, 11, 4.5, 2, "#22c55e", "#bbf7d0", 0.7);
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.85;
      for (const sxp of [-17, -11, -5]) {
        ctx.beginPath();
        ctx.moveTo(sxp, cy - 9.5);
        ctx.lineTo(sxp - 2.5, cy - 16);
        ctx.lineTo(sxp + 3.5, cy - 9.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      drawRoundedBox(ctx, -4.5, cy - 13, 17, 19, 5.5, "#1e1b4b", "#facc15", 1.1);
      drawRoundedBox(ctx, -2, cy - 10, 11, 7, 2.5, "#581c87", "#fde047", 0.9);

      const hy = cy - 12.5;
      drawRoundedBox(ctx, 4, hy - 3, 13.5, 14, 3, "#facc15", "#090d16", 1);
      for (let st = 0; st < 3; st++) drawRect(ctx, 5, hy + st * 4, 11.5, 1.8, "#1e3a8a");
      drawRoundedBox(ctx, 6.5, hy - 1, 11, 11.5, 3, "#1e1b4b", "#a855f7", 0.95);
      drawRect(ctx, 10.5, hy + 2, 2.6, 2.2, "#ef4444");
      drawRect(ctx, 14, hy + 2.5, 2.4, 2, "#ef4444");
      drawRect(ctx, 11.5, hy + 5, 2, 1.8, "#fde047");
      drawRect(ctx, 14.5, hy + 5, 2, 1.8, "#fde047");
      drawRoundedBox(ctx, 11, hy + 9.5, 3.5, 6, 1, "#facc15", "#090d16", 0.8);
      drawRoundedBox(ctx, 15.5, hy + 7.5, 5.5, 2.8, 1, "#e2e8f0", "#090d16", 0.8);

      ctx.fillStyle = "#fbbf24";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(11, hy);
      ctx.quadraticCurveTo(24, hy - 6, 22, hy - 19);
      ctx.quadraticCurveTo(16, hy - 9, 8, hy - 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (!drawHeldItemIfAny(19 + swing, cy - 2)) {
        drawRoundedBox(ctx, 8 + swing * 0.8, cy - 3, 12, 5.5, 2, "#4c1d95", "#facc15", 0.95);
        ctx.fillStyle = "#e2e8f0";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.moveTo(18 + swing * 0.8, cy - 3.5);
        ctx.quadraticCurveTo(28 + swing, cy - 2, 26 + swing, cy + 6);
        ctx.quadraticCurveTo(21 + swing * 0.8, cy + 2, 17 + swing * 0.8, cy + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      return;
    }

    // =========================================================================
    // 3. LICH — Regal Floating Frost Arch-Lich Sovereign!
    // =========================================================================
    if (hs === "lich") {
      const floatY = Math.sin(time * 0.008) * 3.0;
      const by = -27 + floatY;
      ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
      ctx.beginPath();
      ctx.ellipse(0, -2.5, 14.5, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#7dd3fc";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = "#1e1b4b";
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(-8, by + 10);
      ctx.lineTo(-12.5, by + 25 + capeWave * 0.5);
      ctx.lineTo(-4, by + 21.5);
      ctx.lineTo(0, by + 27 - capeWave * 0.4);
      ctx.lineTo(5, by + 21.5);
      ctx.lineTo(10.5, by + 25 + capeWave * 0.5);
      ctx.lineTo(7.5, by + 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -2.8, by + 10, 5.6, 15, 1.2, "#581c87", "#facc15", 0.9);
      drawRoundedBox(ctx, -2, by + 14.5, 4, 5, 1.5, "#38bdf8", "#ffffff", 0.85);

      drawRoundedBox(ctx, -7.2, by, 14.4, 11.5, 2.5, "#090d16", "#38bdf8", 0.95);
      drawRect(ctx, -1, by + 1, 2, 9.5, "#cbd5e1");
      for (let r = 0; r < 3; r++) {
        drawRoundedBox(ctx, -5.2, by + 1.8 + r * 3.1, 10.4, 2, 0.8, "#f1f5f9", "#090d16", 0.5);
      }
      for (const side of [-1, 1]) {
        ctx.fillStyle = "#38bdf8";
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(side * 6, by + 3);
        ctx.lineTo(side * 16.5, by - 6.5);
        ctx.lineTo(side * 13, by + 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      const hy = by - 13.5;
      ctx.fillStyle = "#1e3a8a";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-11, hy + 8);
      ctx.lineTo(-9, hy - 5);
      ctx.lineTo(9, hy - 5);
      ctx.lineTo(11, hy + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawRoundedBox(ctx, -5.5, hy, 11.5, 11.2, 3.2, "#f8fafc", "#090d16", 0.95);
      drawRoundedBox(ctx, -3.2, hy + 8.5, 7.6, 3.6, 1, "#e2e8f0", "#090d16", 0.8);
      for (let tx = -2; tx <= 3; tx += 2) drawRect(ctx, tx, hy + 9, 1, 2.6, "#090d16");
      drawRect(ctx, -1.2, hy + 3.2, 3.2, 3.2, "#090d16");
      drawRect(ctx, 3.6, hy + 3.2, 3.2, 3.2, "#090d16");
      drawRect(ctx, -0.4, hy + 4, 2, 2, "#38bdf8");
      drawRect(ctx, 4.3, hy + 4, 2, 2, "#38bdf8");

      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-6, hy + 0.5);
      ctx.lineTo(-8.5, hy - 10);
      ctx.lineTo(-3, hy - 5);
      ctx.lineTo(0.5, hy - 14.5);
      ctx.lineTo(4, hy - 5);
      ctx.lineTo(9, hy - 10);
      ctx.lineTo(6, hy + 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -1.2, hy - 9.5, 3.4, 4.5, 1.5, "#38bdf8", "#ffffff", 0.7);

      drawRect(ctx, 5, by + 3, 8 + swing * 0.7, 2.4, "#f1f5f9");
      if (!drawHeldItemIfAny(16 + swing, by + 2)) {
        const pulse = Math.sin(time * 0.015) * 1.2;
        ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
        ctx.beginPath();
        ctx.arc(15 + swing, by + 1, 6.5 + pulse, 0, Math.PI * 2);
        ctx.fill();
        drawRoundedBox(ctx, 11.5 + swing, by - 2.5, 7, 7, 3.5, "#bae6fd", "#38bdf8", 1.1);
      }
      return;
    }

    // =========================================================================
    // 4. DEATH KNIGHT — Hauntingly Handsome Fallen Ice-Prince on Deathcharger!
    // =========================================================================
    if (hs === "dk") {
      if (!onMicro) {
        const my = -13.5 - bob * 0.6;
        drawRoundedBox(ctx, -22, my - 4, 6.5, 10, 2.5, "#312e81", "#38bdf8", 0.8);
        for (const [lx, ph, back] of [
          [-14, -legA, true],
          [3, -legA, true],
          [-8, legA, false],
          [9, legA, false]
        ]) {
          const ox = lx + ph * 0.55;
          drawRect(ctx, ox, -12, 3.1, 9.5, back ? "#94a3b8" : "#e2e8f0");
          drawRoundedBox(ctx, ox - 0.8, -3, 5, 3, 1, "#38bdf8", "#e0f2fe", 0.7);
        }
        drawRoundedBox(ctx, -17, my - 5, 29.5, 11.2, 3.8, "#0f172a", "#38bdf8", 1);
        drawRoundedBox(ctx, -15, my + 2, 24, 5, 1.5, "#312e81", "#94a3b8", 0.8);
        for (let r = -10; r <= 2; r += 3.8) drawRect(ctx, r, my - 3, 2, 6.2, "#e2e8f0");
        drawRoundedBox(ctx, 8.5, my - 12, 7.2, 9, 2, "#1e293b", "#94a3b8", 0.9);
        drawRoundedBox(ctx, 11, my - 15.5, 10.5, 9.2, 2.8, "#f1f5f9", "#090d16", 1);
        drawRoundedBox(ctx, 11, my - 16.5, 9, 3.8, 1.5, "#334155", "#38bdf8", 0.85);
        drawRect(ctx, 15.5, my - 13, 3, 2.2, "#38bdf8");
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath();
        ctx.moveTo(16, my - 16);
        ctx.lineTo(22, my - 21);
        ctx.lineTo(19, my - 15);
        ctx.closePath();
        ctx.fill();
      } else {
        drawRoundedBox(ctx, -5.5 - legA * 0.6, -13, 4.8, 12, 1.5, "#0f172a", "#94a3b8", 0.95);
        drawRoundedBox(ctx, 1 + legA * 0.6, -13, 4.8, 12, 1.5, "#0f172a", "#94a3b8", 0.95);
      }

      const ry = (onMicro ? -27 : -31) - bob * 0.6;
      drawFlowingCape(-4, ry + 1, 16, 18, "#1e1b4b", "#38bdf8", "#312e81");

      // Sleek Sculpted Obsidian-Silver Gothic Cuirass & Spiked Pauldrons
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(-7, ry);
      ctx.lineTo(7, ry);
      ctx.lineTo(5.2, ry + 13.5);
      ctx.lineTo(-5.2, ry + 13.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -2.5, ry + 2.5, 5, 5.5, 2, "#e2e8f0", "#38bdf8", 0.75);
      drawRoundedBox(ctx, -9, ry - 1.5, 6.2, 6, 2.2, "#334155", "#e2e8f0", 0.95);
      drawRoundedBox(ctx, 3.2, ry - 1.5, 6.2, 6, 2.2, "#334155", "#e2e8f0", 0.95);

      // Hauntingly Handsome Pale Runic Prince Visage + Flowing Frost-Silver Hair + Dark Spiked Crown!
      const hy = ry - 12.2;
      drawFlowingHairTail(-3.5, hy + 0.5, 13, 14, "#e2e8f0", "#ffffff");
      drawSculptedFace(0.8, hy, "#e2e8f0", "#cbd5e1", "#38bdf8", {
        browCol: "#475569",
        glowEyes: true,
        smirk: true
      });
      // Swept Silver Prince Bangs & Dark Spiked Ice-Crown
      ctx.fillStyle = "#f8fafc";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(-5.2, hy + 4.5);
      ctx.quadraticCurveTo(-5, hy - 3.2, 1.2, hy - 3.2);
      ctx.quadraticCurveTo(7.2, hy - 2.6, 7.2, hy + 3.2);
      ctx.lineTo(4.6, hy + 1.5);
      ctx.lineTo(1.5, hy + 4.0);
      ctx.lineTo(-1.5, hy + 2.2);
      ctx.lineTo(-4.2, hy + 9.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Spiked Dark Runic Circlet Crown
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-5.2, hy + 0.2);
      ctx.lineTo(-5.8, hy - 4.8);
      ctx.lineTo(-1.8, hy - 2.2);
      ctx.lineTo(1.2, hy - 6.2);
      ctx.lineTo(4.0, hy - 2.2);
      ctx.lineTo(7.0, hy - 4.5);
      ctx.lineTo(6.4, hy + 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Iconic Gleaming Frost Runeblade!
      drawRoundedBox(ctx, 3.5 + swing * 0.65, ry + 2.5, 8.5, 4.2, 1.5, "#1e293b", "#94a3b8", 0.9);
      if (!drawHeldItemIfAny(16 + swing, ry + 2)) {
        ctx.save();
        ctx.translate(11 + swing * 0.75, ry + 3);
        ctx.rotate(atk ? 0.25 : -0.38);
        drawRect(ctx, -3, -1.4, 4, 2.8, "#475569");
        drawRoundedBox(ctx, 0.5, -5, 4.2, 10, 1.5, "#e2e8f0", "#090d16", 0.85);
        ctx.fillStyle = "#e0f2fe";
        ctx.strokeStyle = "#0284c7";
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(4.5, -2.8);
        ctx.lineTo(14.5, -3.4);
        ctx.lineTo(16, -1.6);
        ctx.lineTo(23.5, 0);
        ctx.lineTo(16, 1.6);
        ctx.lineTo(14.5, 3.4);
        ctx.lineTo(4.5, 2.8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawRect(ctx, 6.5, -0.75, 12, 1.5, "#38bdf8");
        ctx.restore();
      }
      return;
    }

    // =========================================================================
    // 5. PRIESTESS OF THE MOON — Ethereal Moon-Elf Princess on White Frostsaber!
    // =========================================================================
    if (hs === "potm") {
      if (!onMicro) {
        const my = -13.5 - bob * 0.6;
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = 3.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-16, my - 2);
        ctx.quadraticCurveTo(-24, my - 7 + capeWave, -22, my - 12);
        ctx.stroke();
        for (const [lx, ph, back] of [
          [-14, -legA, true],
          [3, -legA, true],
          [-8, legA, false],
          [9.5, legA, false]
        ]) {
          const ox = lx + ph * 0.55;
          drawRoundedBox(ctx, ox, -11.5, 4.2, 10.5, 1.8, back ? "#cbd5e1" : "#ffffff", "#090d16", 0.8);
          drawRoundedBox(ctx, ox - 0.3, -2.5, 5, 2.4, 1.2, "#f1f5f9", "#090d16", 0.7);
        }
        drawRoundedBox(ctx, -17, my - 5, 30, 11.2, 4.8, "#ffffff", "#090d16", 0.95);
        for (const sxp of [-13, -9, -4, 1, 5]) {
          drawRect(ctx, sxp, my - 3.8, 1.8, 7, "#1e293b");
        }
        drawRoundedBox(ctx, -7, my - 6, 13, 5, 2, "#1e3a8a", "#e2e8f0", 0.9);
        drawRoundedBox(ctx, 9.5, my - 12.5, 11.2, 10.2, 3.6, "#ffffff", "#090d16", 0.95);
        drawRoundedBox(ctx, 10, my - 15, 3.8, 3.4, 1, "#f1f5f9", "#090d16", 0.8);
        drawRoundedBox(ctx, 12, my - 13, 7, 3, 1.2, "#93c5fd", "#090d16", 0.75);
        drawRect(ctx, 15.5, my - 9, 2.8, 2, "#38bdf8");
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(17.5, my - 2.5);
        ctx.lineTo(19, my + 3.2);
        ctx.lineTo(20.5, my - 2.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        drawRoundedBox(ctx, -5 - legA * 0.6, -13, 4.4, 12, 1.5, "#1e3a8a", "#e2e8f0", 0.9);
        drawRoundedBox(ctx, 1 + legA * 0.6, -13, 4.4, 12, 1.5, "#1e3a8a", "#e2e8f0", 0.9);
      }

      const ry = (onMicro ? -26.5 : -30.5) - bob * 0.6;
      drawFlowingCape(-3.5, ry + 1, 15, 17, "#1d4ed8", "#bae6fd", "#38bdf8");

      // Graceful Hourglass Silver-and-Midnight Sentinel Armor
      ctx.fillStyle = "#1e3a8a";
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-5.5, ry);
      ctx.lineTo(5.8, ry);
      ctx.lineTo(4.2, ry + 12.5);
      ctx.lineTo(-4.2, ry + 12.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -7, ry - 1, 5.2, 4.8, 2, "#f8fafc", "#38bdf8", 0.85);
      drawRoundedBox(ctx, 2.5, ry - 1, 5.2, 4.8, 2, "#f8fafc", "#38bdf8", 0.85);

      // Gorgeous Sculpted Moon-Elf Huntress Visage + Cascading Azure-Silver Hair + Crescent Tiara!
      const hy = ry - 11.8;
      drawFlowingHairTail(-3.2, hy, 14.5, 15, "#0284c7", "#7dd3fc");
      drawSculptedFace(0.8, hy, "#f3e8ff", "#d8b4fe", "#38bdf8", {
        browCol: "#0369a1",
        lipCol: "#f472b6",
        feminine: true,
        glowEyes: true,
        elvenEar: true
      });
      // Swept Starlight Bangs + Gleaming Silver Crescent-Moon Tiara!
      ctx.fillStyle = "#0ea5e9";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(-5, hy + 4);
      ctx.quadraticCurveTo(-4.8, hy - 3.2, 1.2, hy - 3.0);
      ctx.quadraticCurveTo(6.8, hy - 2.4, 6.6, hy + 2.5);
      ctx.lineTo(3.8, hy + 1.2);
      ctx.lineTo(0.8, hy + 3.2);
      ctx.lineTo(-2.6, hy + 2.0);
      ctx.lineTo(-4.4, hy + 9.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 1.65;
      ctx.beginPath();
      ctx.arc(2.5, hy - 1.5, 3.2, Math.PI * 0.15, Math.PI * 0.85, true);
      ctx.stroke();

      // Ornate Silver Crescent-Moon Longbow + Starlight Arrow!
      if (!drawHeldItemIfAny(16 + swing, ry + 2)) {
        const bx = 9.5 + swing * 0.6;
        ctx.strokeStyle = "#e0f2fe";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(bx, ry + 3, 10.5, -1.22, 1.22);
        ctx.stroke();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(bx + 3.5, ry - 6.8);
        ctx.lineTo(bx + 1, ry + 3);
        ctx.lineTo(bx + 3.5, ry + 12.8);
        ctx.stroke();
        drawRect(ctx, bx + 1, ry + 2.2, 12.5, 1.8, "#fde047");
        drawRoundedBox(ctx, bx + 12.5, ry + 1, 4, 4, 1.5, "#38bdf8", "#ffffff", 0.7);
      }
      return;
    }

    // =========================================================================
    // 6. TAUREN CHIEFTAIN — Towering Minotaur Earth-Titan with X-Crossed Totems!
    // =========================================================================
    if (hs === "tauren") {
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: "#451a03", boots: "#1c1917", trim: "#78350f", hipY: -12.8 });

      const by = -29.5 - bob;
      for (const tilt of [-0.26, 0.26]) {
        ctx.save();
        ctx.translate(-5, by + 3);
        ctx.rotate(tilt);
        drawRoundedBox(ctx, -3.5, -20, 7, 30, 1.8, "#92400e", "#090d16", 1);
        drawRect(ctx, -3, -15, 6, 3.5, "#ef4444");
        drawRect(ctx, -3, -9, 6, 3.5, "#38bdf8");
        drawRect(ctx, -3, -3, 6, 3, "#facc15");
        ctx.restore();
      }

      drawRoundedBox(ctx, -11.5, by, 23, 17.5, 4.5, "#78350f", "#090d16", 1.15);
      drawRoundedBox(ctx, -10.5, by - 4, 18.5, 8.5, 3.5, "#291d18", "#090d16", 0.95);
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-9, by + 1);
      ctx.lineTo(9, by + 14);
      ctx.moveTo(9, by + 1);
      ctx.lineTo(-9, by + 14);
      ctx.stroke();
      drawRoundedBox(ctx, -9.5, by + 13, 19, 4.2, 1.5, "#991b1b", "#facc15", 0.95);
      drawRoundedBox(ctx, -2.5, by + 12.5, 5.5, 5, 2.5, "#facc15", "#090d16", 0.85);
      drawRoundedBox(ctx, -3, by + 17, 6, 5.5, 1.2, "#dc2626", "#fde047", 0.8);

      const hy = by - 11.5;
      for (const [fx, fy, col] of [[-6, -8, "#ef4444"], [-2, -10, "#facc15"], [2, -9, "#f8fafc"]]) {
        drawRoundedBox(ctx, fx, hy + fy, 3.2, 8.5, 1.5, col, "#090d16", 0.75);
      }
      drawRoundedBox(ctx, -4.5, hy, 16, 12.5, 3.2, "#5c3a21", "#090d16", 1.05);
      drawRoundedBox(ctx, 6, hy + 2.8, 10.5, 9, 2.8, "#3b2313", "#090d16", 0.95);
      drawRoundedBox(ctx, 7, hy + 11.2, 4.5, 6.5, 1.8, "#291d18", "#facc15", 0.8);
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(14.5, hy + 11.2, 3.1, 0, Math.PI * 2);
      ctx.stroke();
      drawRect(ctx, 3.2, hy + 3.2, 4.6, 2.6, "#fde047");

      ctx.fillStyle = "#fef3c7";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(-2, hy + 1.5);
      ctx.quadraticCurveTo(-12, hy - 1, -15, hy - 9);
      ctx.quadraticCurveTo(-9, hy - 5, -4, hy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(5.5, hy + 1.5);
      ctx.quadraticCurveTo(14, hy - 1, 18, hy - 9.5);
      ctx.quadraticCurveTo(12, hy - 5, 8.5, hy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawRoundedBox(ctx, 4 + swing * 0.65, by + 3, 11, 6.5, 2.2, "#5c3a21", "#090d16", 0.95);
      if (!drawHeldItemIfAny(17 + swing, by + 3)) {
        const hx = 12.5 + swing * 0.75;
        drawRect(ctx, hx, by - 17, 3.2, 33, "#78350f");
        drawRoundedBox(ctx, hx + 1, by - 4, 4.5, 2.5, 1, "#dc2626");
        ctx.fillStyle = "#e2e8f0";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(hx + 2, by - 16);
        ctx.quadraticCurveTo(hx + 13, by - 13, hx + 11, by - 4);
        ctx.lineTo(hx + 7, by - 6);
        ctx.lineTo(hx + 11, by - 1);
        ctx.quadraticCurveTo(hx + 6, by + 1, hx + 2, by - 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      return;
    }

    // =========================================================================
    // 7. DREADLORD & DEMON METAMORPHOSIS — Aristocratic Vampire Prince / Fel Titan!
    // =========================================================================
    if (hs === "dreadlord" || hs === "demon_form") {
      const fel = hs === "demon_form";
      const flap = Math.sin(time * 0.016) * 4.5;

      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, {
        pants: fel ? "#090d16" : "#1e1b4b",
        boots: "#090d16",
        trim: fel ? "#4ade80" : "#facc15",
        hipY: -13
      });

      const by = -28 - bob;
      // Massive Ribbed Bat-Wings with Hooked Wing-Claws
      for (const wSide of [-1, 1]) {
        const wSpan = wSide < 0 ? 27 : 21;
        ctx.fillStyle = fel ? "#14532d" : "#4c0519";
        ctx.strokeStyle = fel ? "#4ade80" : "#e11d48";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(wSide * 3, by + 2);
        ctx.lineTo(wSide * wSpan, by - 18 + flap);
        ctx.lineTo(wSide * (wSpan - 5), by - 2);
        ctx.lineTo(wSide * (wSpan + 1), by + 9 + flap * 0.5);
        ctx.lineTo(wSide * 12, by + 6);
        ctx.lineTo(wSide * 4, by + 11);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawRect(ctx, wSide * wSpan - 1.5, by - 21 + flap, 3, 4, fel ? "#86efac" : "#fde047");
      }

      if (!fel) {
        // High-Collared Velvet Vampire Noble Mantle!
        drawFlowingCape(-4.5, by - 2, 16, 22, "#4c0519", "#facc15", "#881337");
      }

      // Sculpted V-Taper Gothic Cuirass (or Cracking Fel-Fire Demon Chest!)
      ctx.fillStyle = fel ? "#090d16" : "#3b0764";
      ctx.strokeStyle = fel ? "#4ade80" : "#facc15";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-8.5, by);
      ctx.lineTo(8.5, by);
      ctx.lineTo(6.2, by + 14.8);
      ctx.lineTo(-6.2, by + 14.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      if (fel) {
        ctx.strokeStyle = "#4ade80";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-5, by + 2);
        ctx.lineTo(0, by + 7);
        ctx.lineTo(5, by + 2);
        ctx.moveTo(0, by + 7);
        ctx.lineTo(0, by + 13);
        ctx.stroke();
      } else {
        drawRoundedBox(ctx, -4.8, by + 2, 9.6, 10, 2, "#9f1239", "#facc15", 0.85);
        drawRoundedBox(ctx, -2.5, by + 12, 5, 5.5, 1.2, "#881337", "#fde047", 0.8);
      }
      drawRoundedBox(ctx, -11.5, by - 2.2, 6.2, 6.5, 2, fel ? "#1e1b4b" : "#881337", fel ? "#4ade80" : "#facc15", 0.95);
      drawRoundedBox(ctx, 5.3, by - 2.2, 6.2, 6.5, 2, fel ? "#1e1b4b" : "#881337", fel ? "#4ade80" : "#facc15", 0.95);

      const hy = by - 12.5;
      if (!fel) {
        drawFlowingHairTail(-3.5, hy, 11.5, 11.5, "#090d16", "#6366f1");
      }
      drawSculptedFace(0.6, hy, fel ? "#18181b" : "#e2e8f0", fel ? "#090d16" : "#cbd5e1", fel ? "#4ade80" : "#f43f5e", {
        browCol: fel ? "#22c55e" : "#1e1b4b",
        glowEyes: true,
        elvenEar: !fel,
        smirk: true,
        fangs: true
      });
      if (!fel) {
        // Swept Midnight Aristocratic Hair
        ctx.fillStyle = "#090d16";
        ctx.strokeStyle = "#4c1d95";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(-5.4, hy + 2.5);
        ctx.quadraticCurveTo(-4, hy - 4, 1.5, hy - 3.5);
        ctx.quadraticCurveTo(6.5, hy - 2.8, 6.5, hy + 2.2);
        ctx.lineTo(3.5, hy + 0.8);
        ctx.lineTo(0.8, hy + 2.6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Sleek Sweeping Demon / Vampire-Lord Horns
      ctx.fillStyle = "#1e1b4b";
      ctx.strokeStyle = fel ? "#4ade80" : "#cbd5e1";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-3.2, hy - 0.5);
      ctx.quadraticCurveTo(-12.5, hy - 3.5, -13.5, hy - 12);
      ctx.quadraticCurveTo(-7.5, hy - 6, -0.8, hy - 1.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(4, hy - 0.5);
      ctx.quadraticCurveTo(12.5, hy - 3.5, 13.5, hy - 12);
      ctx.quadraticCurveTo(8.5, hy - 6, 6.5, hy - 1.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawRoundedBox(ctx, 4 + swing * 0.8, by + 3, 10, 4.6, 1.8, fel ? "#090d16" : "#881337", "#090d16", 0.9);
      if (fel) {
        ctx.fillStyle = "rgba(74, 222, 128, 0.55)";
        ctx.beginPath();
        ctx.arc(16 + swing * 0.8, by + 4.5, 6, 0, Math.PI * 2);
        ctx.fill();
        drawRoundedBox(ctx, 13 + swing * 0.8, by + 1.5, 6, 6, 3, "#fde047", "#22c55e", 1);
      } else {
        for (const cyOff of [1.6, 4.1, 6.5]) {
          drawRect(ctx, 13.5 + swing * 0.8, by + cyOff, 5.8, 1.4, "#f43f5e");
        }
      }
      return;
    }

    // =========================================================================
    // 8. DEMON HUNTER — Lean, Handsome Blindfolded Fel-Blade Antihero!
    // =========================================================================
    if (hs === "demonhunter") {
      // Articulated Dark-Violet Hakama + Gold Ankle-Wraps & Agile Martial Kicks!
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: "#2e1065", boots: "#1e1b4b", trim: "#facc15", hipY: -13 });

      const by = -27.5 - bob;
      // OFF-HAND TWIN CRESCENT WARGLAIVE (Swept Back Behind Body!)
      ctx.save();
      ctx.translate(-7.5 - swing * 0.35, by + 5);
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.arc(0, 0, 10.5, Math.PI * 0.42, Math.PI * 1.58);
      ctx.stroke();
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.strokeStyle = "#dcfce7";
      ctx.lineWidth = 0.9;
      ctx.stroke();
      drawRoundedBox(ctx, -11, -2.5, 4.5, 5, 1.5, "#facc15", "#090d16", 0.75);
      ctx.restore();

      // Athletic Sculpted V-Taper Bare Lavender Torso + Glowing Symmetrical Emerald Tattoos!
      ctx.fillStyle = "#ddd6fe";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(-7.8, by);
      ctx.lineTo(7.8, by);
      ctx.lineTo(5.6, by + 14);
      ctx.lineTo(-5.6, by + 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 1.85;
      ctx.beginPath();
      ctx.moveTo(-5.6, by + 2.2);
      ctx.quadraticCurveTo(-1.2, by + 5, -2.0, by + 10.2);
      ctx.moveTo(5.6, by + 2.2);
      ctx.quadraticCurveTo(1.6, by + 5, 2.4, by + 10.2);
      ctx.stroke();
      // Royal-Violet & Gold Waist Sash + Flowing Crimson Belt Cloth
      drawRoundedBox(ctx, -7, by + 11.2, 14, 3.6, 1.2, "#4c1d95", "#facc15", 0.9);
      drawRoundedBox(ctx, -2, by + 14.2, 4.2, 5.5, 1, "#dc2626", "#fde047", 0.75);

      // Handsome Chiseled Blindfolded Visage + Windswept Jet-Black Hair + Streaming Silk Ribbons!
      const hy = by - 12.2;
      drawFlowingHairTail(-3.5, hy - 1, 14, 13.5, "#090d16", "#4f46e5");
      // Trailing Black Silk Blindfold Ribbons
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.moveTo(-5, hy + 4.4);
      ctx.lineTo(-18.5, hy + 6.5 + capeWave);
      ctx.lineTo(-16.5, hy + 9.2 + capeWave);
      ctx.lineTo(-4.5, hy + 6.8);
      ctx.closePath();
      ctx.fill();

      drawSculptedFace(0.8, hy, "#ddd6fe", "#c4b5fd", "#4ade80", {
        blindfold: true,
        elvenEar: true,
        smirk: true
      });
      // Sleek Windswept Anime Jet-Black Spiked Fringe
      ctx.fillStyle = "#090d16";
      ctx.strokeStyle = "#312e81";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(-5.5, hy + 3.2);
      ctx.lineTo(-7.5, hy - 3.5);
      ctx.lineTo(-2.5, hy - 5.2);
      ctx.lineTo(1.5, hy - 7.0);
      ctx.lineTo(4.2, hy - 3.5);
      ctx.lineTo(7.4, hy + 0.5);
      ctx.lineTo(5.8, hy + 3.2);
      ctx.lineTo(2.4, hy + 1.2);
      ctx.lineTo(-1.2, hy + 3.0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // MAIN-HAND MASSIVE TWIN-CRESCENT EMERALD WARGLAIVE!
      drawRoundedBox(ctx, 3.5 + swing * 0.75, by + 2.8, 8.2, 4.2, 1.5, "#ddd6fe", "#090d16", 0.85);
      drawRect(ctx, 7.8 + swing * 0.75, by + 2.8, 3.2, 4.2, "#1e1b4b");
      if (!drawHeldItemIfAny(16 + swing, by + 3)) {
        const gx = 13.5 + swing * 0.85;
        const gy = by + 4;
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 4.6;
        ctx.beginPath();
        ctx.arc(gx, gy, 11.5, -Math.PI * 0.68, Math.PI * 0.68);
        ctx.stroke();
        ctx.strokeStyle = "#4ade80";
        ctx.lineWidth = 2.8;
        ctx.stroke();
        ctx.strokeStyle = "#dcfce7";
        ctx.lineWidth = 1.1;
        ctx.stroke();
        drawRoundedBox(ctx, gx + 8.5, gy - 3, 5, 6, 1.5, "#facc15", "#090d16", 0.85);
      }
      return;
    }

    // =========================================================================
    // 9. WARDEN — Sleek Emerald-Gold Shadow Huntress with Bladed Umbra-Cape!
    // =========================================================================
    if (hs === "warden" || isVengeance) {
      const veng = Boolean(isVengeance);
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, {
        pants: veng ? "#090d16" : "#064e3b",
        boots: "#090d16",
        trim: veng ? "#a855f7" : "#facc15",
        hipY: -13
      });

      const by = -27 - bob;
      ctx.save();
      ctx.translate(-1.5, by + 5);
      ctx.fillStyle = veng ? "rgba(59, 7, 100, 0.9)" : "#022c22";
      ctx.strokeStyle = veng ? "#c084fc" : "#facc15";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, 15.5, Math.PI * 0.65, Math.PI * 2.35);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (let k = 0; k < 7; k++) {
        const a = Math.PI * 0.72 + k * 0.26 + (atk ? Math.sin(time * 0.03) * 0.1 : 0);
        ctx.fillStyle = veng ? "#e9d5ff" : "#e2e8f0";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a - 0.08) * 14.5, Math.sin(a - 0.08) * 14.5);
        ctx.lineTo(Math.cos(a) * 21.8, Math.sin(a) * 21.8);
        ctx.lineTo(Math.cos(a + 0.08) * 14.5, Math.sin(a + 0.08) * 14.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Graceful Armored Hourglass Torso & Gold-Edged Sentinel Pauldrons
      ctx.fillStyle = veng ? "#090d16" : "#065f46";
      ctx.strokeStyle = veng ? "#a855f7" : "#facc15";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(-6.8, by);
      ctx.lineTo(6.8, by);
      ctx.lineTo(4.8, by + 13.8);
      ctx.lineTo(-4.8, by + 13.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -2.8, by + 11.2, 5.6, 6.2, 1.5, veng ? "#581c87" : "#4c1d95", "#fde047", 0.85);
      drawRoundedBox(ctx, -9.5, by - 1.5, 5.2, 5.2, 2, veng ? "#3b0764" : "#047857", "#facc15", 0.9);
      drawRoundedBox(ctx, 4.3, by - 1.5, 5.2, 5.2, 2, veng ? "#3b0764" : "#047857", "#facc15", 0.9);

      // Sculpted Owl-Visage Sentinel Helm + Dramatic Flowing Violet Silk Crest!
      const hy = by - 12.2;
      ctx.fillStyle = veng ? "#c084fc" : "#9333ea";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(0, hy - 3);
      ctx.quadraticCurveTo(-10, hy - 14.5, -17, hy - 4 + capeWave * 0.6);
      ctx.quadraticCurveTo(-8.5, hy - 5, -2, hy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = veng ? "#1e1b4b" : "#065f46";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(-5.8, hy + 2);
      ctx.quadraticCurveTo(-5.8, hy - 2.2, 0.5, hy - 2.2);
      ctx.quadraticCurveTo(6.8, hy - 2.2, 6.6, hy + 2.5);
      ctx.quadraticCurveTo(6.2, hy + 8.8, 0.8, hy + 11.5);
      ctx.quadraticCurveTo(-4.8, hy + 8.8, -5.8, hy + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Piercing Slanted Visor Eyes + Gold Owl-Wings
      drawRect(ctx, 0, hy + 4.2, 2.5, 1.8, veng ? "#e9d5ff" : "#bef264");
      drawRect(ctx, 3.6, hy + 4.2, 2.3, 1.8, veng ? "#e9d5ff" : "#bef264");
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.moveTo(-5.5, hy + 2);
      ctx.lineTo(-14, hy - 5.5);
      ctx.lineTo(-1.8, hy);
      ctx.moveTo(5.8, hy + 2);
      ctx.lineTo(13, hy - 5.5);
      ctx.lineTo(2.8, hy);
      ctx.fill();

      if (!drawHeldItemIfAny(16 + swing, by + 3)) {
        const cxk = 13.5 + swing * 0.8;
        const cyk = by + 5;
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.arc(cxk, cyk, 7.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = veng ? "#c084fc" : "#4ade80";
        ctx.lineWidth = 2.4;
        ctx.stroke();
        drawRoundedBox(ctx, cxk - 2, cyk - 2, 4, 4, 2, "#fde047");
      }
      return;
    }

    // =========================================================================
    // 10. CRIMSON RONIN — Sleek Armored Red-and-Gold Heroic Swordmaster!
    //     Matches the exact heroic proportions, bold outlines, flowing cape,
    //     armored pauldrons, animated greaves & sculpted visage of all heroes!
    // =========================================================================
    if (hs === "blademaster") {
      // 1. Flowing Crimson & Burnished-Gold Heroic Cape (Same format as Dawn Knight!)
      drawFlowingCape(-4.5, -28 - bob, 16, 22, "#991b1b", "#facc15", "#dc2626");

      // 2. Articulated Animated Steel-Slate Greaves with Gold Knee-Guards (Dynamic Sprint & High Roundhouse Kicks!)
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: "#334155", boots: "#1e293b", trim: "#facc15", hipY: -13 });

      const by = -28 - bob;
      // 3. Sculpted V-Taper Steel-and-Crimson Lamellar Cuirass + Gold-Trimmed Center Tabard!
      ctx.fillStyle = "#334155";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(-8.4, by);
      ctx.lineTo(8.4, by);
      ctx.lineTo(6.3, by + 15);
      ctx.lineTo(-6.3, by + 15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Crimson Martial Surcoat, Diagonal Gold Chest Trim & Belt Clasp
      drawRoundedBox(ctx, -4.4, by + 1, 8.8, 17.5, 1.5, "#b91c1c", "#facc15", 0.95);
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-3.4, by + 2.5);
      ctx.lineTo(3.4, by + 9.5);
      ctx.moveTo(3.4, by + 2.5);
      ctx.lineTo(-3.4, by + 9.5);
      ctx.stroke();
      drawRoundedBox(ctx, -7.2, by + 11.4, 14.4, 3.2, 1.1, "#1e293b", "#facc15", 0.9);
      drawRoundedBox(ctx, -2.0, by + 11.0, 4.0, 4.0, 1.2, "#facc15", "#090d16", 0.8);

      // 4. Matched Sculpted Crimson-and-Gold Layered Samurai Shoulder Pauldrons!
      drawRoundedBox(ctx, -11.8, by - 2.4, 6.8, 7.2, 2.6, "#b91c1c", "#090d16", 1);
      drawRoundedBox(ctx, -10.5, by - 1.0, 4.4, 4.4, 1.4, "#475569", "#facc15", 0.75);
      drawRoundedBox(ctx, 5.0, by - 2.4, 6.8, 7.2, 2.6, "#b91c1c", "#090d16", 1);
      drawRoundedBox(ctx, 6.1, by - 1.0, 4.4, 4.4, 1.4, "#475569", "#facc15", 0.75);

      // 5. Handsome Sculpted Swordsman Visage + Windswept Raven Hair + Crimson-Gold Headband!
      const hy = by - 12.2;
      drawFlowingHairTail(-3.2, hy, 12.5, 12.5, "#0f172a", "#475569");
      drawSculptedFace(0.8, hy, "#fce0c8", "#e8b896", "#38bdf8", {
        browCol: "#0f172a",
        lipCol: "#d4967d",
        smirk: true
      });
      // Sleek Swept Dark Hair (Exact same height envelope as Dawn Knight — zero portrait clipping!)
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(-5.4, hy + 3.2);
      ctx.quadraticCurveTo(-5.0, hy - 3.8, 1.2, hy - 3.6);
      ctx.quadraticCurveTo(7.2, hy - 3.0, 7.2, hy + 2.4);
      ctx.lineTo(4.8, hy + 1.2);
      ctx.lineTo(2.0, hy + 3.4);
      ctx.lineTo(-1.0, hy + 1.5);
      ctx.lineTo(-4.4, hy + 7.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Crisp Crimson-and-Gold Ronin Headband & Center Gem
      drawRect(ctx, -4.6, hy - 0.3, 11.0, 1.8, "#dc2626");
      drawRoundedBox(ctx, 1.0, hy - 1.2, 2.8, 2.8, 1.2, "#facc15", "#090d16", 0.65);

      // 6. Armored Gauntlet + Gleaming Heroic Curved Katana / Odachi Greatblade!
      drawRoundedBox(ctx, 4 + swing * 0.7, by + 3, 8.8, 4.5, 1.8, "#334155", "#facc15", 0.95);
      if (!drawHeldItemIfAny(16 + swing, by + 2)) {
        ctx.save();
        ctx.translate(11.6 + swing * 0.8, by + 3.6);
        ctx.rotate(atk ? 0.32 : -0.44);
        // Crimson-Wrapped Hilt & Golden Pommel + Tsuba Guard
        drawRoundedBox(ctx, -6.5, -1.6, 7.5, 3.2, 1, "#7f1d1d", "#090d16", 0.8);
        drawRoundedBox(ctx, -7.5, -2.0, 2.4, 4.0, 1, "#facc15", "#090d16", 0.75);
        drawRoundedBox(ctx, 0.2, -5.2, 3.4, 10.4, 1.3, "#facc15", "#090d16", 0.9);
        // Broad Gleaming Curved Silver-Steel Katana Blade (Bold dark outline + icy edge sheen!)
        ctx.fillStyle = "#e2e8f0";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(3.4, -2.4);
        ctx.quadraticCurveTo(14.5, -3.2, 23.5, -1.4);
        ctx.lineTo(27.2, 0.4);
        ctx.quadraticCurveTo(15.5, 1.6, 3.4, 2.2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Crisp Bright Edge Highlight & Subtle Crimson/Sky Combat Glow
        ctx.strokeStyle = atk ? "#fde047" : "#ffffff";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(4.4, -1.6);
        ctx.quadraticCurveTo(14.5, -2.3, 24.8, -0.4);
        ctx.stroke();
        ctx.restore();
      }
      return;
    }

    // =========================================================================
    // 11. FAR SEER — Noble Young Storm-Wolf Seer on Snarling Silver Dire Wolf!
    // =========================================================================
    if (hs === "farseer") {
      if (!onMicro) {
        const my = -13.5 - bob * 0.6;
        drawRoundedBox(ctx, -23, my - 4.5, 8, 4.8, 2.4, "#475569", "#090d16", 0.85);
        for (const [lx, ph, back] of [
          [-14, -legA, true],
          [3, -legA, true],
          [-8, legA, false],
          [9.5, legA, false]
        ]) {
          const ox = lx + ph * 0.55;
          drawRoundedBox(ctx, ox, -11.5, 4.5, 10.5, 1.8, back ? "#334155" : "#64748b", "#090d16", 0.85);
          drawRoundedBox(ctx, ox - 0.3, -2.4, 5.2, 2.4, 1, "#94a3b8", "#090d16", 0.75);
        }
        drawRoundedBox(ctx, -17, my - 5.5, 30, 11.6, 5, "#475569", "#090d16", 1);
        drawRoundedBox(ctx, 2, my - 7.5, 11, 8.8, 4, "#334155", "#090d16", 0.9);
        drawRoundedBox(ctx, -8, my - 6.5, 13, 5.2, 2, "#7c2d12", "#facc15", 0.95);
        drawRoundedBox(ctx, 9.5, my - 12, 12.2, 10.2, 3.2, "#475569", "#090d16", 1);
        drawRoundedBox(ctx, 10, my - 15.5, 3.8, 4.2, 1, "#334155", "#090d16", 0.85);
        drawRect(ctx, 15.5, my - 9, 2.8, 2.1, "#38bdf8");
        drawRect(ctx, 20, my - 8, 2.1, 2.1, "#090d16");
        drawRect(ctx, 16.5, my - 3, 1.9, 2.8, "#ffffff");
        drawRect(ctx, 19.5, my - 3, 1.7, 2.6, "#ffffff");
      } else {
        drawRoundedBox(ctx, -5.5 - legA * 0.6, -13, 4.8, 12, 1.5, "#78350f", "#090d16", 0.9);
        drawRoundedBox(ctx, 1 + legA * 0.6, -13, 4.8, 12, 1.5, "#78350f", "#090d16", 0.9);
      }

      // Proud Youthful Storm-Shaman Rider: Arctic Snow-Wolf Fur Cloak, Cobalt Rune Armor & Lightning Staff!
      const ry = (onMicro ? -27 : -30.5) - bob * 0.6;
      drawFlowingCape(-4, ry, 15, 17, "#f1f5f9", "#94a3b8", "#cbd5e1"); // Arctic snow-wolf fur mantle
      ctx.fillStyle = "#1e3a8a";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-6.8, ry);
      ctx.lineTo(6.8, ry);
      ctx.lineTo(5.2, ry + 13);
      ctx.lineTo(-5.2, ry + 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRect(ctx, -1.8, ry + 1.5, 3.8, 9.5, "#38bdf8");
      drawRoundedBox(ctx, -8.5, ry - 1.5, 5.5, 5.2, 2, "#f8fafc", "#64748b", 0.85); // Fur shoulder trim

      const hy = ry - 12;
      drawFlowingHairTail(-3.2, hy, 12.5, 13, "#1e293b", "#64748b");
      drawSculptedFace(0.8, hy, "#86efac", "#4ade80", "#38bdf8", {
        browCol: "#090d16",
        glowEyes: true,
        warPaint: "#0284c7",
        smirk: true
      });
      // Dramatic Snow-Wolf Head-Pelt Hood Crowning His Forehead!
      drawRoundedBox(ctx, -6.5, hy - 5.2, 14.5, 6.2, 2.8, "#f8fafc", "#334155", 0.9);
      drawRoundedBox(ctx, -5, hy - 8.8, 3.4, 4.2, 1.2, "#cbd5e1", "#090d16", 0.75);
      drawRoundedBox(ctx, 3.2, hy - 8.8, 3.4, 4.2, 1.2, "#cbd5e1", "#090d16", 0.75);
      drawRect(ctx, 5.2, hy - 0.6, 1.6, 2.2, "#ffffff"); // Wolf pelt fangs

      drawRoundedBox(ctx, 3.5 + swing * 0.65, ry + 2.5, 8.2, 4.2, 1.5, "#86efac", "#090d16", 0.85);
      if (!drawHeldItemIfAny(16 + swing, ry + 2)) {
        const sxp = 11.5 + swing * 0.75;
        drawRect(ctx, sxp, ry - 13.5, 2.5, 25.5, "#78350f");
        drawRoundedBox(ctx, sxp - 3, ry - 8, 3, 5.5, 1, "#fde047");
        drawRoundedBox(ctx, sxp - 2.2, ry - 19, 7, 7, 3.5, "#38bdf8", "#ffffff", 1.05);
      }
      return;
    }

    // =========================================================================
    // 12. SHADOW HUNTER — Charismatic Agile Spirit Blade-Dancer!
    // =========================================================================
    if (hs === "shadowhunter") {
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: "#0d9488", boots: "#78350f", trim: "#facc15", hipY: -12.8 });

      const by = -26 - bob;
      drawRect(ctx, -10.5, by - 14, 2.4, 24, "#92400e");
      drawRoundedBox(ctx, -13.5, by - 18, 6.8, 6.2, 2.5, "#fef3c7", "#090d16", 0.85);
      drawRect(ctx, -11.5, by - 15.5, 1.8, 1.8, "#a855f7");
      drawRoundedBox(ctx, -15, by - 12, 4, 6, 1.5, "#22c55e");

      ctx.fillStyle = "#14b8a6";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(-7, by);
      ctx.lineTo(7, by);
      ctx.lineTo(5.2, by + 13.5);
      ctx.lineTo(-5.2, by + 13.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -6.8, by + 10.2, 13.6, 3.8, 1.2, "#7e22ce", "#facc15", 0.9);
      for (const bx of [-4.0, -1.0, 2.0, 4.8]) {
        drawRoundedBox(ctx, bx, by + 1.5, 2.2, 3.8, 1, "#fef3c7", "#090d16", 0.7);
      }

      const hy = by - 12.4;
      // Sweeping Crimson-and-Gold Spirit Crest
      ctx.fillStyle = "#ef4444";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-4, hy + 1);
      ctx.lineTo(-9, hy - 11);
      ctx.lineTo(-1, hy - 7.5);
      ctx.lineTo(3, hy - 13);
      ctx.lineTo(6.8, hy - 4.5);
      ctx.lineTo(5, hy + 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawSculptedFace(0.8, hy, "#2dd4bf", "#0d9488", "#fef08a", {
        browCol: "#090d16",
        glowEyes: true,
        elvenEar: true
      });
      // Carved Gold-and-Ebony Tribal Lower Half-Mask & Sleek Ivory Fangs
      drawRoundedBox(ctx, -2.5, hy + 6.4, 8.6, 5.4, 1.8, "#78350f", "#facc15", 0.85);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(-1.5, hy + 9.2);
      ctx.quadraticCurveTo(-8.5, hy + 7.8, -9.5, hy + 3.2);
      ctx.quadraticCurveTo(-6, hy + 9.5, -0.5, hy + 10.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(5.8, hy + 9.2);
      ctx.quadraticCurveTo(13, hy + 7.8, 14, hy + 3.2);
      ctx.quadraticCurveTo(10.5, hy + 9.5, 5.5, hy + 10.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawRoundedBox(ctx, 3 + swing * 0.75, by + 3, 8.2, 4, 1.5, "#2dd4bf", "#090d16", 0.85);
      if (!drawHeldItemIfAny(15 + swing, by + 3)) {
        ctx.save();
        ctx.translate(11.5 + swing * 0.85, by + 4);
        ctx.rotate(atk ? 0.5 : -0.35);
        drawRect(ctx, -10.5, -1.2, 21, 2.4, "#92400e");
        drawRoundedBox(ctx, -14.5, -2.8, 6.5, 5.2, 2, "#e2e8f0", "#a855f7", 0.9);
        drawRoundedBox(ctx, 8, -2.8, 6.5, 5.2, 2, "#e2e8f0", "#a855f7", 0.9);
        ctx.restore();
      }
      return;
    }

    // =========================================================================
    // 13. PALADIN — Dashing Radiant Silver-Hand Crown-Prince Knight!
    // =========================================================================
    if (hs === "paladin") {
      const crusaderUlt = (f.ultTimer || 0) > 0 || (f.invulnShieldTimer || 0) > 0;
      drawFlowingCape(-4.5, -28 - bob, 16.5, 23, "#1e3a8a", "#facc15", "#2563eb");
      if (crusaderUlt) {
        const wFlap = Math.sin(time * 0.014) * 3;
        ctx.fillStyle = "rgba(253, 224, 71, 0.85)";
        ctx.beginPath();
        ctx.moveTo(-3, -27 - bob);
        ctx.lineTo(-26, -44 - bob + wFlap);
        ctx.lineTo(-19, -21 - bob);
        ctx.closePath();
        ctx.fill();
      }

      // Articulated Silver-Steel Plate Greaves with Gold Knee-Guards!
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: "#cbd5e1", boots: "#94a3b8", trim: "#facc15", hipY: -13 });

      const by = -28 - bob;
      // Sculpted V-Taper Silver-and-Gold Royal Lion Cuirass + Cobalt Tabard + Holy Libram!
      ctx.fillStyle = "#f1f5f9";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(-8.5, by);
      ctx.lineTo(8.5, by);
      ctx.lineTo(6.4, by + 15);
      ctx.lineTo(-6.4, by + 15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -4.2, by + 1, 8.4, 17.5, 1.5, "#1d4ed8", "#facc15", 0.95);
      drawRect(ctx, -1, by + 3, 2, 9, "#fde047");
      drawRect(ctx, -3, by + 5.5, 6, 2, "#fde047");
      drawRoundedBox(ctx, -9.5, by + 10, 6.2, 7.2, 1.2, "#991b1b", "#facc15", 0.95);
      drawRect(ctx, -7, by + 11.5, 1.8, 4.2, "#fef08a");

      // Sculpted Winged Gold-and-Silver Royal Pauldrons
      drawRoundedBox(ctx, -12, by - 2.4, 7, 7.4, 2.8, "#facc15", "#090d16", 1);
      drawRoundedBox(ctx, -10.6, by - 1, 4.2, 4.6, 1.5, "#f8fafc");
      drawRoundedBox(ctx, 5, by - 2.4, 7, 7.4, 2.8, "#facc15", "#090d16", 1);
      drawRoundedBox(ctx, 6.4, by - 1, 4.2, 4.6, 1.5, "#f8fafc");

      // Dashing Young Golden-Haired Paladin Prince Visage (Clean Chiseled Jawline, Sapphire Eyes, Flowing Golden Locks!)
      const hy = by - 12.2;
      drawFlowingHairTail(-3.2, hy, 12, 12.5, "#eab308", "#fef08a");
      drawSculptedFace(0.8, hy, "#fce0c8", "#e8b896", "#2563eb", {
        browCol: "#b45309",
        lipCol: "#d4967d",
        smirk: true
      });
      // Windswept Royal Golden Hair & Gleaming Sun-Gold Circlet!
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#854d0e";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(-5.4, hy + 3.2);
      ctx.quadraticCurveTo(-5, hy - 3.8, 1.2, hy - 3.6);
      ctx.quadraticCurveTo(7.2, hy - 3.0, 7.2, hy + 2.4);
      ctx.lineTo(4.8, hy + 1.2);
      ctx.lineTo(2.0, hy + 3.4);
      ctx.lineTo(-1.0, hy + 1.5);
      ctx.lineTo(-4.4, hy + 7.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRect(ctx, -4.4, hy - 0.2, 10.6, 1.4, "#fef08a");
      drawRoundedBox(ctx, 1.0, hy - 1.2, 2.6, 2.6, 1.3, "#38bdf8", "#ffffff", 0.65);

      // Gleaming Two-Handed Gilded Silver-Hand Great-Warhammer!
      drawRoundedBox(ctx, 4 + swing * 0.7, by + 3, 9, 4.6, 1.8, "#f1f5f9", "#facc15", 0.95);
      if (!drawHeldItemIfAny(16 + swing, by + 2)) {
        const hx = 11.5 + swing * 0.8;
        drawRect(ctx, hx, by - 14.5, 2.8, 27.5, "#78350f");
        drawRect(ctx, hx - 1.6, by - 8, 6, 2.2, "#facc15");
        drawRoundedBox(ctx, hx - 4.5, by - 20.5, 12.5, 9, 2, "#e2e8f0", "#facc15", 1.2);
        drawRoundedBox(ctx, hx - 1, by - 18, 5.5, 4, 2, "#38bdf8", "#fef08a", 0.85);
      }
      return;
    }

    // =========================================================================
    // 14. MOUNTAIN KING — Heroic Sculpted Storm-Thane Champion (+ Stone Avatar!)
    // =========================================================================
    if (hs === "mk" || isAvatar) {
      const stone = Boolean(isAvatar);
      drawFlowingCape(-5.5, -23 - bob * 0.7, 14, 18, stone ? "#475569" : "#1e3a8a", "#facc15", stone ? "#64748b" : "#2563eb");

      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, {
        pants: stone ? "#64748b" : "#334155",
        boots: "#1e293b",
        trim: stone ? "#38bdf8" : "#facc15",
        hipY: -11.5
      });

      const by = -23.5 - bob * 0.7;
      ctx.save();
      ctx.translate(-8 - swing * 0.4, by + 4);
      drawRect(ctx, -6, -8, 2.4, 16, stone ? "#94a3b8" : "#78350f");
      drawRoundedBox(ctx, -11, -9, 6.5, 8.5, 1.8, stone ? "#cbd5e1" : "#e2e8f0", stone ? "#38bdf8" : "#090d16", 0.95);
      ctx.restore();

      drawRoundedBox(ctx, -10.2, by, 20.4, 13.5, 3.2, stone ? "#94a3b8" : "#475569", stone ? "#38bdf8" : "#facc15", 1.1);
      drawRoundedBox(ctx, -12, by - 1.5, 6.2, 6.2, 2, stone ? "#cbd5e1" : "#b45309", "#facc15", 0.95);
      drawRoundedBox(ctx, 5.8, by - 1.5, 6.2, 6.2, 2, stone ? "#cbd5e1" : "#b45309", "#facc15", 0.95);

      const hy = by - 11.8;
      drawSculptedFace(0.5, hy, stone ? "#cbd5e1" : "#f3c7a6", stone ? "#94a3b8" : "#d9a37e", "#38bdf8", {
        browCol: stone ? "#e2e8f0" : "#9a3412",
        glowEyes: true
      });
      // Sculpted Winged-Horned Royal Storm-Helm + Gold Nasal-Guard
      drawRoundedBox(ctx, -7.8, hy - 2.6, 16, 6.4, 3, stone ? "#94a3b8" : "#64748b", "#facc15", 1.05);
      drawRect(ctx, 2.2, hy + 1.8, 2.0, 4.2, "#facc15");
      ctx.fillStyle = stone ? "#e2e8f0" : "#fef3c7";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-7, hy + 0.5);
      ctx.quadraticCurveTo(-14.5, hy - 1.5, -14.5, hy - 9.5);
      ctx.quadraticCurveTo(-10.5, hy - 4.5, -5.5, hy - 1.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(7.2, hy + 0.5);
      ctx.quadraticCurveTo(14.5, hy - 1.5, 14.5, hy - 9.5);
      ctx.quadraticCurveTo(10.5, hy - 4.5, 5.8, hy - 1.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Neatly Sculpted Twin-Braided Royal Copper-Gold Warrior Beard with Gold Clasps!
      const beardCol = stone ? "#cbd5e1" : "#c2410c";
      ctx.fillStyle = beardCol;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-3.2, hy + 8.5);
      ctx.lineTo(-4.4, hy + 18);
      ctx.lineTo(-1.0, hy + 19.5);
      ctx.lineTo(0.8, hy + 12.5);
      ctx.lineTo(2.4, hy + 19.5);
      ctx.lineTo(5.6, hy + 18);
      ctx.lineTo(4.6, hy + 8.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRect(ctx, -3.8, hy + 14.5, 3.6, 1.8, "#facc15");
      drawRect(ctx, 2.0, hy + 14.5, 3.6, 1.8, "#facc15");

      drawRoundedBox(ctx, 4.5 + swing * 0.7, by + 2.5, 8.2, 4.6, 1.5, stone ? "#cbd5e1" : "#f3c7a6", "#090d16", 0.9);
      if (!drawHeldItemIfAny(15 + swing, by + 2)) {
        const hx = 10.5 + swing * 0.8;
        drawRect(ctx, hx, by - 9, 2.8, 18, "#78350f");
        drawRoundedBox(ctx, hx - 3.5, by - 14.5, 10.5, 8, 1.8, "#93c5fd", "#ffffff", 1.1);
        drawRect(ctx, hx - 0.5, by - 12, 4.5, 3, "#38bdf8");
      }
      return;
    }

    // =========================================================================
    // 15. BLOOD MAGE — Aristocratic Golden-Haired Sun-Elven Phoenix Prince!
    // =========================================================================
    if (hs === "bloodmage") {
      // Back-Orbiting Verdant Spheres
      for (let s = 0; s < 3; s++) {
        const ang = time * 0.0055 + s * 2.094;
        if (Math.sin(ang) < 0) {
          const ox = Math.cos(ang) * 16;
          const oy = -32 - bob + Math.sin(ang) * 4.5;
          drawRoundedBox(ctx, ox - 2.4, oy - 2.4, 4.8, 4.8, 2.4, "#16a34a", "#bbf7d0", 0.8);
        }
      }

      // Sweeping Floor-Length Crimson & Burnished-Gold Royal Phoenix Cape!
      ctx.fillStyle = "#991b1b";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(-6.5, -28 - bob);
      ctx.quadraticCurveTo(-18, -14 + capeWave, -15.5, -1);
      ctx.lineTo(10, -1);
      ctx.quadraticCurveTo(12.5, -13, 6.5, -28 - bob);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: "#450a0a", boots: "#1c1917", trim: "#facc15", hipY: -12.8 });

      const by = -28 - bob;
      // Dramatic Upturned Crimson-and-Gold Feathered Phoenix-Wing Collar!
      for (const side of [-1, 1]) {
        ctx.fillStyle = "#dc2626";
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(side * 4.8, by + 2);
        ctx.lineTo(side * 15.8, by - 12.5);
        ctx.lineTo(side * 11, by + 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Slender Aristocratic Gilded Phoenix Cuirass & Emerald Gem
      ctx.fillStyle = "#dc2626";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(-7.2, by);
      ctx.lineTo(7.2, by);
      ctx.lineTo(5.2, by + 14);
      ctx.lineTo(-5.2, by + 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -2.6, by + 2.4, 5.2, 8.8, 2, "#facc15", "#7f1d1d", 0.8);
      drawRoundedBox(ctx, -1.6, by + 4, 3.2, 3.2, 1.6, "#22c55e", "#ffffff", 0.7);
      drawRoundedBox(ctx, -3, by + 12, 6, 9.5, 1.4, "#b91c1c", "#fde047", 0.9);

      // Breathtakingly Handsome Sun-Elven Prince Visage + Flowing Golden Hair + Emerald Eyes!
      const hy = by - 12.2;
      drawFlowingHairTail(-3.5, hy - 0.5, 14, 15, "#eab308", "#fef08a");
      drawSculptedFace(0.8, hy, "#fef0d8", "#f3d5a5", "#22c55e", {
        browCol: "#ca8a04",
        glowEyes: true,
        elvenEar: true,
        smirk: true
      });
      // Swept Regal Golden Elven Hair Crown & Side-Locks
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#854d0e";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(-5.2, hy + 3.2);
      ctx.lineTo(-4.8, hy - 6.8);
      ctx.lineTo(0.8, hy - 3.6);
      ctx.lineTo(4.2, hy - 7.5);
      ctx.lineTo(7.2, hy + 1.5);
      ctx.lineTo(4.6, hy + 0.8);
      ctx.lineTo(1.8, hy + 3.0);
      ctx.lineTo(-1.2, hy + 1.4);
      ctx.lineTo(-4.4, hy + 9.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, 1.0, hy - 1.2, 2.4, 2.4, 1.2, "#ef4444", "#fde047", 0.65);

      // Living Phoenix Flame & Front-Orbiting Verdant Spheres!
      drawRoundedBox(ctx, 4 + swing * 0.7, by + 3, 7.6, 4, 1.5, "#dc2626", "#facc15", 0.9);
      if (!drawHeldItemIfAny(15 + swing, by + 2)) {
        const fx = 13.5 + swing * 0.8;
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.moveTo(fx - 3.5, by + 4);
        ctx.lineTo(fx, by - 5.5 - Math.abs(Math.sin(time * 0.02)) * 3);
        ctx.lineTo(fx + 3.5, by + 4);
        ctx.closePath();
        ctx.fill();
        drawRoundedBox(ctx, fx - 2, by, 4, 4, 2, "#fef08a");
      }
      for (let s = 0; s < 3; s++) {
        const ang = time * 0.0055 + s * 2.094;
        if (Math.sin(ang) >= 0) {
          const ox = Math.cos(ang) * 16;
          const oy = -32 - bob + Math.sin(ang) * 4.5;
          drawRoundedBox(ctx, ox - 2.8, oy - 2.8, 5.6, 5.6, 2.8, "#22c55e", "#dcfce7", 0.95);
        }
      }
      return;
    }

    // =========================================================================
    // 16. ARCHMAGE — Regal Moonlight-Silver Arcane Prince on White Royal Warhorse!
    // =========================================================================
    if (!onMicro) {
      const my = -13.5 - bob * 0.6;
      drawRoundedBox(ctx, -22.5, my - 4.5, 7, 10, 3, "#f1f5f9", "#090d16", 0.85);
      for (const [lx, ph, back] of [
        [-14, -legA, true],
        [3, -legA, true],
        [-8, legA, false],
        [9.5, legA, false]
      ]) {
        const ox = lx + ph * 0.55;
        drawRoundedBox(ctx, ox, -11.5, 3.8, 10, 1.4, back ? "#cbd5e1" : "#f8fafc", "#090d16", 0.8);
        drawRoundedBox(ctx, ox - 0.3, -2.4, 4.4, 2.4, 0.8, "#facc15", "#090d16", 0.75);
      }
      drawRoundedBox(ctx, -17, my - 5, 29.5, 11.2, 4.2, "#f8fafc", "#090d16", 0.95);
      drawRoundedBox(ctx, -15.5, my - 3.5, 25, 8.8, 2.5, "#1d4ed8", "#facc15", 1.05);
      drawRect(ctx, -6, my - 1, 8, 2, "#fde047");
      drawRoundedBox(ctx, 8.5, my - 12.5, 7.6, 9.5, 2.5, "#f8fafc", "#090d16", 0.9);
      drawRoundedBox(ctx, 11, my - 16, 10.2, 9.2, 2.8, "#ffffff", "#090d16", 0.95);
      drawRoundedBox(ctx, 12, my - 16.5, 8.5, 3.6, 1.5, "#1d4ed8", "#facc15", 0.9);
      drawRect(ctx, 15.5, my - 13, 2.4, 2.1, "#1e3a8a");
      ctx.strokeStyle = "#b45309";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(4, my - 9);
      ctx.lineTo(18, my - 9.5);
      ctx.stroke();
    } else {
      drawRoundedBox(ctx, -5.2 - legA * 0.6, -13, 4.5, 12, 1.5, "#1e3a8a", "#facc15", 0.9);
      drawRoundedBox(ctx, 1 + legA * 0.6, -13, 4.5, 12, 1.5, "#1e3a8a", "#facc15", 0.9);
    }

    // Regal Moonlight-Silver Arcane Grand-Magus (Timeless Noble Visage — ZERO Shaggy Grandpa Beard!)
    const ry = (onMicro ? -27 : -30.5) - bob * 0.6;
    drawFlowingCape(-4, ry + 1, 16, 18, "#1e3a8a", "#facc15", "#2563eb");

    ctx.fillStyle = "#1d4ed8";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(-6.5, ry);
    ctx.lineTo(6.5, ry);
    ctx.lineTo(5.0, ry + 13.2);
    ctx.lineTo(-5.0, ry + 13.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawRect(ctx, -1.6, ry + 1.5, 3.2, 10, "#fde047"); // Gold arcane chest stole
    drawRoundedBox(ctx, -8.2, ry - 1.5, 5.2, 5.2, 2, "#2563eb", "#fde047", 0.9);
    drawRoundedBox(ctx, 3.0, ry - 1.5, 5.2, 5.2, 2, "#2563eb", "#fde047", 0.9);

    const hy = ry - 12.2;
    drawFlowingHairTail(-3.2, hy, 14, 14.5, "#e2e8f0", "#ffffff");
    drawSculptedFace(0.8, hy, "#fce0c8", "#e8b896", "#38bdf8", {
      browCol: "#64748b",
      glowEyes: true,
      smirk: true
    });
    // Swept Moonlight-Silver Hair + Royal Sapphire-and-Gold Arcane Crown Diadem!
    ctx.fillStyle = "#f8fafc";
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(-5.4, hy + 3.2);
    ctx.quadraticCurveTo(-5, hy - 3.6, 1.2, hy - 3.5);
    ctx.quadraticCurveTo(7.2, hy - 2.8, 7.0, hy + 2.4);
    ctx.lineTo(4.6, hy + 1.2);
    ctx.lineTo(2.0, hy + 3.2);
    ctx.lineTo(-1.2, hy + 1.6);
    ctx.lineTo(-4.4, hy + 8.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawRoundedBox(ctx, -5.2, hy - 3.2, 12.2, 3.2, 1.4, "#1e3a8a", "#facc15", 0.9);
    drawRoundedBox(ctx, 0.4, hy - 4.8, 3.4, 3.4, 1.6, "#38bdf8", "#ffffff", 0.8);

    // Tall Gilded Celestial Crescent Crystal Staff!
    drawRoundedBox(ctx, 3.5 + swing * 0.65, ry + 2.5, 7.8, 4.2, 1.5, "#1d4ed8", "#facc15", 0.9);
    if (!drawHeldItemIfAny(16 + swing, ry + 2)) {
      const sxp = 11.5 + swing * 0.75;
      drawRect(ctx, sxp, ry - 15.5, 2.5, 28.5, "#b45309");
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(sxp + 1.3, ry - 18, 4.8, 0.25, Math.PI * 0.75, true);
      ctx.stroke();
      drawRoundedBox(ctx, sxp - 1.5, ry - 22, 5.6, 6.5, 2.5, "#38bdf8", "#ffffff", 1.05);
    }
  }

  // --- 8 DISTINCT ANIMAL, BEAST & ROBO-CREATURE ENEMY SPRITES! ---
  function drawBeastEnemy(ctx, f, sx, sy, groundY, unit, time, playerLevel) {
    const kind = f.beastKind || f.type;
    const isKO = f.state === "ko" || f.state === "down";
    const runCyc = (f.state === "walk" || f.state === "run" || f.beastChargeTimer > 0) ? Math.sin(time * 0.026 + (f.id || 0)) : 0;
    const legS = runCyc * 4.8;
    const warn = (f.beastWindup || 0) > 0 || (f.bearSlamWindup || 0) > 0;

    // 1. WATER CREATURES: ANGRY LIMMAT SWAN & HARBOUR SHARK!
    if (kind === "swan" || kind === "shark") {
      const swimBob = Math.sin(time * 0.01 + (f.id || 0)) * 3;
      ctx.strokeStyle = "rgba(224, 242, 254, 0.85)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(sx, groundY + 2, 36, 9, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.translate(sx, sy + 12 + swimBob);
      ctx.scale(f.facing * unit, unit);
      if (isKO) ctx.rotate(-0.65);

      if (kind === "swan") {
        const flap = Math.sin(time * 0.025) * 3;
        drawRoundedBox(ctx, -12, -12, 22, 11, 5, "#ffffff", "#090d16", 1);
        drawRoundedBox(ctx, -8, -16 + flap * 0.5, 14, 9, 4, "#f1f5f9", "#94a3b8", 0.9);
        drawRoundedBox(ctx, 6, -26, 4.5, 16, 2, "#ffffff", "#090d16", 0.9); // Graceful S-Neck
        drawRoundedBox(ctx, 5, -30, 8, 6, 2.5, "#ffffff", "#090d16", 0.9);
        drawRect(ctx, 10, -28.5, 2.2, 2, "#ef4444"); // Angry Red Eye
        drawRoundedBox(ctx, 12, -28, 6.5, 3.5, 1, "#f97316", "#090d16", 0.8); // Orange Beak
      } else {
        // Menacing Harbour Reef Shark!
        drawRoundedBox(ctx, -16, -12, 31, 11, 5, "#475569", "#090d16", 1);
        drawRoundedBox(ctx, -12, -5, 24, 4, 2, "#f8fafc");
        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.moveTo(-3, -12);
        ctx.lineTo(2, -25);
        ctx.lineTo(8, -12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Tail fin & white serrated teeth
        ctx.beginPath();
        ctx.moveTo(-16, -8);
        ctx.lineTo(-24, -17);
        ctx.lineTo(-21, -4);
        ctx.closePath();
        ctx.fill();
        drawRect(ctx, 10, -10, 2.5, 2.2, "#fde047");
        for (let t = 7; t <= 13; t += 2.2) drawRect(ctx, t, -5, 1.4, 2.5, "#ffffff");
      }
      ctx.restore();
      drawRoundedBox(ctx, sx - 28, groundY - 4, 56, 9, 4, "rgba(14, 165, 233, 0.7)");
      if (f.hp > 0) drawEnemyHeader(ctx, f, sx, sy - 64, playerLevel);
      return;
    }

    // 3D Dual-Layer Directional Shadow + RTS Tactical Ring for Heavy Armor/Bosses!
    const shadowBaseY = groundY - (f.supportY || 0);
    const isArmoredTank = kind === "terrorist_tank" || kind === "heavy_tank";
    const isTurret = kind === "bunker_turret";
    const shRx = isArmoredTank ? 62 : kind === "bear" ? 32 : isTurret ? 28 : 22;
    const shRy = isArmoredTank ? 14 : kind === "bear" ? 8 : 5.5;
    drawUnitShadow3D(ctx, sx, shadowBaseY - 1, shRx, shRy, (f.y || 0) + (kind === "bat" ? 26 : 0), {
      contactAlpha: kind === "bat" ? 0.2 : 0.4
    });
    if ((isArmoredTank || isTurret || f.isBoss || f.isElite || f.isSceneLeader) && !isKO) {
      drawGroundTacticalRing(
        ctx,
        sx,
        shadowBaseY - 1,
        shRx * (f.isSceneLeader ? 1.18 : 1.05),
        Math.max(7, shRy * (f.isSceneLeader ? 1.28 : 1.15)),
        f.isSceneLeader ? (f.leaderAura || "#facc15") : "#ef4444",
        {
          isBoss: true,
          time,
          facing: f.facing || -1
        }
      );
    }

    // Telegraph Warning Glow Ring when Beast winds up a Dive / Pounce / Charge / Bear Slam!
    if (warn && !isKO) {
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(sx, sy - 16, 28 + Math.sin(time * 0.04) * 5, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    const beastDepthScale = getDepthPerspectiveScale(groundY);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(f.facing * unit * beastDepthScale, unit * beastDepthScale);
    if (isKO) {
      ctx.translate(0, -4);
      ctx.rotate(-0.55);
    }

    if (kind === "bat") {
      // SWOOPING NIGHT BAT (Flapping Leathery Wings, Fangs & Glowing Eyes!)
      const flap = isKO ? 4 : Math.sin(time * 0.035 + (f.id || 0)) * 11;
      ctx.fillStyle = "#4c1d95";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1;
      // Left & Right Bat Wings
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(sgn * 19, -22 + flap);
        ctx.lineTo(sgn * 15, -9 + flap * 0.4);
        ctx.lineTo(sgn * 8, -7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      drawRoundedBox(ctx, -5.5, -18, 11, 12, 5, "#2e1065", "#a855f7", 1);
      // Pointed Bat Ears
      ctx.fillStyle = "#1e1b4b";
      ctx.beginPath();
      ctx.moveTo(-4, -17);
      ctx.lineTo(-7, -25);
      ctx.lineTo(-1, -18);
      ctx.moveTo(4, -17);
      ctx.lineTo(7, -25);
      ctx.lineTo(1, -18);
      ctx.fill();
      drawRect(ctx, 0, -14, 2.4, 2.4, "#ef4444");
      drawRect(ctx, 3.5, -14, 2.4, 2.4, "#ef4444");
      drawRect(ctx, 1, -9.5, 1.5, 2.8, "#ffffff"); // Fangs
      drawRect(ctx, 3.8, -9.5, 1.5, 2.8, "#ffffff");
    } else if (kind === "dog" || kind === "wolf") {
      // GUARD ROTTWEILER & ALPINE TIMBER WOLF
      const isWolf = kind === "wolf";
      const crouch = warn ? 3 : 0;
      const furMain = isWolf ? "#64748b" : "#291d18";
      const furSub = isWolf ? "#e2e8f0" : "#b45309";
      for (const [lx, ph] of [[-10, -legS], [-5, legS], [4, -legS], [8, legS]]) {
        drawRoundedBox(ctx, lx + ph * 0.45, -9 + crouch * 0.4, 3.5, 8.5 - crouch * 0.4, 1, furMain, "#090d16", 0.8);
      }
      // Tail
      drawRoundedBox(ctx, -16, -15 + crouch, 6, 3, 1.5, furMain, "#090d16", 0.7);
      // Quadruped Torso + Spiked Collar / Wolf Ruff
      drawRoundedBox(ctx, -12, -16 + crouch, 22, 9, 3.5, furMain, "#090d16", 1);
      drawRoundedBox(ctx, 4, -17 + crouch, 6, 9, 2, isWolf ? "#cbd5e1" : "#dc2626");
      // Snapping Canine Head & Snout
      drawRoundedBox(ctx, 7, -21 + crouch, 9.5, 8.5, 2.5, furMain, "#090d16", 1);
      drawRoundedBox(ctx, 13, -18 + crouch, 6.5, 5, 1.5, furSub, "#090d16", 0.8);
      drawRect(ctx, 8, -25 + crouch, 3, 4.5, furMain); // Pointed Ears
      drawRect(ctx, 12, -25 + crouch, 3, 4.5, furMain);
      drawRect(ctx, 12, -19.5 + crouch, 2.5, 2, warn ? "#ef4444" : "#fde047");
      drawRect(ctx, 15, -13.5 + crouch, 1.6, 2.5, "#ffffff"); // Fangs
      drawRect(ctx, 17.5, -13.5 + crouch, 1.6, 2.5, "#ffffff");
    } else if (kind === "robodog") {
      // ETH SPOT QUADRUPED ROBO-HOUND (Articulated Yellow & Slate Servo Hound!)
      const crouch = warn ? 2.5 : 0;
      for (const [lx, ph] of [[-10, -legS], [-5, legS], [4, -legS], [9, legS]]) {
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(lx, -13 + crouch);
        ctx.lineTo(lx - 2 + ph * 0.4, -6);
        ctx.lineTo(lx + ph * 0.5, -1);
        ctx.stroke();
        drawRect(ctx, lx - 1, -13 + crouch, 2.5, 2.5, "#facc15");
      }
      drawRoundedBox(ctx, -12, -17 + crouch, 24, 7.5, 2, "#eab308", "#090d16", 1);
      drawRect(ctx, -8, -15 + crouch, 15, 2.5, "#0f172a");
      // Sensor Turret Head & Glowing Cyan LiDAR Eye
      drawRoundedBox(ctx, 9, -21 + crouch, 8.5, 6.5, 2, "#1e293b", "#facc15", 0.9);
      drawRect(ctx, 13, -19.5 + crouch, 4, 2.8, warn ? "#ef4444" : "#38bdf8");
      drawRect(ctx, 2, -22 + crouch, 1.8, 5, "#94a3b8"); // Antenna
    } else if (kind === "boar") {
      // KÄFERBERG WILD BOAR (Bristled Spine & Curved White Tusks!)
      for (const [lx, ph] of [[-9, -legS], [-4, legS], [4, -legS], [8, legS]]) {
        drawRect(ctx, lx + ph * 0.4, -8, 3.5, 7.5, "#292524");
      }
      drawRoundedBox(ctx, -13, -18, 24, 12, 5, "#57534e", "#090d16", 1);
      drawRoundedBox(ctx, -9, -21, 15, 4, 2, "#1c1917"); // Bristled Dorsal Ridge
      drawRoundedBox(ctx, 8, -16, 9, 9, 3, "#44403c", "#090d16", 0.9);
      drawRect(ctx, 11, -14, 2.5, 2.2, "#ef4444");
      // Upward-Curving White Boar Tusks!
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(14, -9);
      ctx.lineTo(20, -15);
      ctx.lineTo(17, -8);
      ctx.closePath();
      ctx.fill();
    } else if (kind === "quillbeast") {
      // 🦔 RAZORBACK QUILLBEAST / 刀背兽（豪猪）: Bristling Venom-Quill Porcupine-Boar!
      for (const [lx, ph] of [[-10, -legS], [-4.5, legS], [3.5, -legS], [8.5, legS]]) {
        drawRoundedBox(ctx, lx + ph * 0.4, -8.5, 3.8, 8, 1.2, "#451a03", "#090d16", 0.85);
      }
      // Fan of 9 Long Banded Ivory-and-Venom-Green Dorsal Quills Bristling Across Arched Back!
      for (let q = 0; q < 9; q++) {
        const qa = -2.35 + q * 0.21 + (f.state === "punch" ? Math.sin(time * 0.05 + q) * 0.08 : 0);
        const qx = -3 + (q - 4) * 2.1;
        const qy = -15;
        const tipX = qx + Math.cos(qa) * 14.5;
        const tipY = qy + Math.sin(qa) * 14.5;
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 3.1;
        ctx.beginPath();
        ctx.moveTo(qx, qy);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();
        ctx.strokeStyle = q % 2 === 0 ? "#fef3c7" : "#d97706";
        ctx.lineWidth = 1.8;
        ctx.stroke();
        // Dripping Passive Venom Green Quill Tip!
        drawRoundedBox(ctx, tipX - 1.4, tipY - 1.4, 2.8, 2.8, 1.4, "#4ade80");
      }
      // Muscular Russet-Charcoal Porcupine-Boar Body + Snout + Tusks!
      drawRoundedBox(ctx, -13.5, -18, 25, 11.5, 5, "#78350f", "#090d16", 1.05);
      drawRoundedBox(ctx, -10, -13, 17, 5, 2.5, "#92400e");
      drawRoundedBox(ctx, 8, -16.5, 10, 9.5, 3, "#5c3a21", "#090d16", 0.95);
      drawRect(ctx, 12, -14.2, 2.6, 2.2, "#a3e635"); // Glowing Venom-Green Eye!
      ctx.fillStyle = "#fef3c7";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(14.5, -9.5);
      ctx.lineTo(20.5, -15);
      ctx.lineTo(17.5, -8.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (kind === "war_hawk") {
      // 🦅 THUNDER WAR HAWK / 猛禽（战鹰）: Soaring Golden-Storm Raptor with Crackling Lightning Wings!
      const isDiving = (f.diveTimer || 0) > 0;
      const flap = isDiving ? -7 : Math.sin(time * 0.028 + (f.id || 0)) * 10.5;
      ctx.save();
      if (isDiving) ctx.rotate(0.32);

      // Fanned Golden-Brown Tail Feathers
      ctx.fillStyle = "#78350f";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-8, -11);
      ctx.lineTo(-19, -15);
      ctx.lineTo(-20, -8);
      ctx.lineTo(-8, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Wide Sweeping Raptor Wings + Storm-Blue Feather Tips!
      for (const wLayer of [-1, 1]) {
        ctx.fillStyle = wLayer < 0 ? "#92400e" : "#b45309";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-2, -12);
        ctx.lineTo(wLayer * 6 - 4, -25 + flap * wLayer * 0.85);
        ctx.lineTo(wLayer * 16 + 2, -21 + flap * wLayer);
        ctx.lineTo(6, -10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Crackling Storm-Cyan Wingtip Spark!
        drawRoundedBox(ctx, wLayer * 14, -22 + flap * wLayer, 3.5, 3.5, 1.7, "#38bdf8", "#ffffff", 0.7);
      }

      // Sleek Armored Raptor Chest, White Eagle Hood, Hooked Golden Beak & Golden Talons!
      drawRoundedBox(ctx, -9, -16, 18, 9.5, 4.5, "#b45309", "#090d16", 1);
      drawRoundedBox(ctx, 1, -14.5, 9, 6.5, 3, "#fde68a"); // Golden-cream breast plumage
      drawRoundedBox(ctx, 6.5, -19, 9.5, 8, 3.5, "#f8fafc", "#090d16", 0.95); // White eagle head!
      drawRect(ctx, 11, -16.8, 2.8, 2.2, "#38bdf8"); // Piercing Storm-Lightning Eye!
      // Hooked Golden Raptor Beak
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(15, -16.5);
      ctx.lineTo(21, -14.5);
      ctx.lineTo(18.5, -11.5);
      ctx.lineTo(15, -13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Sharp Golden Talons
      drawRect(ctx, -1, -7, 3, 3.5, "#facc15");
      drawRect(ctx, 4, -7, 3, 3.5, "#facc15");
      ctx.restore();
    } else if (kind === "bear") {
      // MASSIVE BERNESE GRIZZLY BEAR (Rears Up Tall on Hind Legs Before Ground-Slam!)
      if ((f.bearSlamWindup || 0) > 0 && !isKO) {
        // Rearing Up 2x Tall!
        drawRoundedBox(ctx, -8, -12, 6.5, 11, 2, "#451a03", "#090d16", 1);
        drawRoundedBox(ctx, 1.5, -12, 6.5, 11, 2, "#451a03", "#090d16", 1);
        drawRoundedBox(ctx, -11, -34, 22, 24, 6, "#78350f", "#090d16", 1.1);
        drawRoundedBox(ctx, -6, -30, 12, 16, 4, "#b45309");
        // Raised Clawed Bear Paws
        drawRoundedBox(ctx, -16, -38, 7, 12, 3, "#78350f", "#090d16", 1);
        drawRoundedBox(ctx, 9, -38, 7, 12, 3, "#78350f", "#090d16", 1);
        drawRect(ctx, 11, -41, 4.5, 3, "#ffffff"); // Sharp Claws!
        // Roaring Bear Head
        drawRoundedBox(ctx, -7, -45, 14, 12, 4, "#78350f", "#090d16", 1);
        drawRoundedBox(ctx, -8, -48, 4.5, 4.5, 2, "#451a03");
        drawRoundedBox(ctx, 3.5, -48, 4.5, 4.5, 2, "#451a03");
        drawRoundedBox(ctx, 2, -41, 8, 6, 2, "#d97706");
        drawRect(ctx, 3, -43, 3, 2.2, "#ef4444");
      } else {
        // Heavy Lumbering All-Fours Bear
        for (const [lx, ph] of [[-12, -legS * 0.6], [-5, legS * 0.6], [4, -legS * 0.6], [10, legS * 0.6]]) {
          drawRoundedBox(ctx, lx + ph * 0.4, -11, 5.5, 10.5, 2, "#451a03", "#090d16", 1);
        }
        drawRoundedBox(ctx, -15, -24, 28, 15, 6, "#78350f", "#090d16", 1.1);
        drawRoundedBox(ctx, -4, -26, 13, 12, 5, "#92400e"); // Shoulder Hump
        drawRoundedBox(ctx, 9, -23, 11, 11, 4, "#78350f", "#090d16", 1);
        drawRoundedBox(ctx, 9, -26, 4, 4, 2, "#451a03"); // Round Bear Ears
        drawRoundedBox(ctx, 15, -19, 7, 5.5, 2, "#d97706", "#090d16", 0.8);
        drawRect(ctx, 14, -21, 2.6, 2.2, "#fde047");
      }
    } else if (kind === "lynx") {
      // EURASIAN SHADOW LYNX (Spotted Golden-Amber Forest Predator, Long Black Ear-Tufts & Razor Claws!)
      const crouch = warn ? 3 : 0;
      for (const [lx, ph] of [[-10, -legS * 1.15], [-4, legS * 1.15], [4, -legS * 1.15], [9, legS * 1.15]]) {
        drawRoundedBox(ctx, lx + ph * 0.5, -10 + crouch * 0.4, 3.6, 9.5 - crouch * 0.4, 1.2, "#d97706", "#090d16", 0.85);
      }
      // Characteristic Short Black-Tipped Lynx Bobtail
      drawRoundedBox(ctx, -15, -16 + crouch, 5, 3.5, 1.5, "#090d16");
      // Sleek Spotted Feline Body
      drawRoundedBox(ctx, -12, -17 + crouch, 23, 9.5, 4, "#f59e0b", "#090d16", 1);
      for (const [sxSpot, sySpot] of [[-7, -14], [-2, -12], [3, -15], [-4, -15.5]]) {
        drawRect(ctx, sxSpot, sySpot + crouch, 2.2, 2.2, "#451a03");
      }
      // White Cheek Ruff + Feline Head + Iconic Tall Black Ear Tufts!
      drawRoundedBox(ctx, 7, -22 + crouch, 10, 9.5, 3.5, "#fbbf24", "#090d16", 1);
      drawRoundedBox(ctx, 6, -16 + crouch, 7, 4.5, 2, "#fef3c7"); // Lynx Cheek Ruff
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.moveTo(8, -22 + crouch);
      ctx.lineTo(7, -30 + crouch);
      ctx.lineTo(11, -22 + crouch);
      ctx.moveTo(13, -22 + crouch);
      ctx.lineTo(15, -30 + crouch);
      ctx.lineTo(16, -22 + crouch);
      ctx.fill();
      drawRect(ctx, 12.5, -19.5 + crouch, 3, 2.2, warn ? "#ef4444" : "#fef08a");
      drawRect(ctx, 15, -14 + crouch, 2, 3, "#ffffff"); // Razor Fangs
    } else if (kind === "tatzelwurm") {
      // ALPINE TATZELWURM (Swiss Folklore Dragon-Cat Wyrm: Coiled Scaled Serpent Tail, 2 Clawed Forelegs & Venom Spines!)
      const slither = Math.sin(time * 0.02 + (f.id || 0)) * 2.5;
      // Coiled Scaled Serpent Hind-Tail
      drawRoundedBox(ctx, -20, -11 + slither * 0.5, 14, 7.5, 3.5, "#14532d", "#090d16", 1);
      drawRoundedBox(ctx, -11, -15 - slither * 0.4, 22, 10, 4.5, "#15803d", "#090d16", 1.1);
      // Glowing Lime Venom Dorsal Spines!
      ctx.fillStyle = warn ? "#fde047" : "#a3e635";
      for (const spX of [-15, -9, -3, 3]) {
        ctx.beginPath();
        ctx.moveTo(spX, -14);
        ctx.lineTo(spX + 2.5, -22);
        ctx.lineTo(spX + 5, -14);
        ctx.closePath();
        ctx.fill();
      }
      // Two Powerful Clawed Forelegs (Authentic Tatzelwurm = "Clawed Worm"!)
      drawRoundedBox(ctx, 3 + legS * 0.4, -9, 4.5, 8.5, 1.5, "#166534", "#090d16", 0.9);
      drawRoundedBox(ctx, 8 - legS * 0.4, -9, 4.5, 8.5, 1.5, "#166534", "#090d16", 0.9);
      drawRect(ctx, 11, -2.5, 3.5, 2, "#ffffff");
      // Fierce Hissing Feline-Dragon Head & Forked Venom Tongue
      drawRoundedBox(ctx, 7, -23, 12, 11, 4, "#22c55e", "#090d16", 1.1);
      drawRect(ctx, 13, -20, 3.5, 2.5, "#ef4444");
      drawRect(ctx, 14, -13, 2, 3.5, "#ffffff");
      drawRect(ctx, 17, -13, 2, 3.5, "#ffffff");
      if (warn || Math.sin(time * 0.02) > 0.2) {
        drawRect(ctx, 19, -15, 6, 1.8, "#a3e635");
      }
    } else if (kind === "berggeist") {
      // SENNENTUNTSCHI / BERGGEIST PHANTOM (Haunting Translucent Swiss Folklore Forest Ghost + Irrlicht Wisp!)
      const floatWave = Math.sin(time * 0.012 + (f.id || 0)) * 3.5;
      ctx.save();
      ctx.globalAlpha = isKO ? 0.45 : 0.78 + Math.sin(time * 0.016) * 0.14;
      // Outer Spectral Mist Halo
      ctx.fillStyle = "rgba(56, 189, 248, 0.26)";
      ctx.beginPath();
      ctx.arc(0, -18 + floatWave, 19, 0, Math.PI * 2);
      ctx.fill();
      // Tattered Floating Spectral Shroud Tail
      ctx.fillStyle = "#1e1b4b";
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-10, -24 + floatWave);
      ctx.lineTo(10, -24 + floatWave);
      ctx.lineTo(13, -4 + floatWave);
      ctx.lineTo(6, -9 + floatWave);
      ctx.lineTo(0, -2 + floatWave);
      ctx.lineTo(-6, -9 + floatWave);
      ctx.lineTo(-13, -4 + floatWave);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Hooded Ghostly Cowl & Hollow Cyan-White Eyes
      drawRoundedBox(ctx, -8, -34 + floatWave, 16, 14, 6, "#0f172a", "#7dd3fc", 1.2);
      drawRect(ctx, 0, -29 + floatWave, 3.2, 3.2, warn ? "#f472b6" : "#38bdf8");
      drawRect(ctx, 5, -29 + floatWave, 3.2, 3.2, warn ? "#f472b6" : "#38bdf8");
      // Orbiting Folklore Will-o'-the-Wisp (Irrlicht) Lantern Orb!
      const wispX = 15 + Math.cos(time * 0.015) * 4;
      const wispY = -22 + Math.sin(time * 0.02) * 4;
      ctx.fillStyle = "#c084fc";
      ctx.beginPath();
      ctx.arc(wispX, wispY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(wispX, wispY, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (kind === "enemy_jet") {
      // SYNDICATE VIPER FIGHTER JET (Air Base Dogfight Bogey!)
      const burner = 7 + Math.abs(Math.sin(time * 0.05)) * 6;
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.moveTo(-20, -14);
      ctx.lineTo(-20 - burner, -11.5);
      ctx.lineTo(-20, -9);
      ctx.closePath();
      ctx.fill();
      // Swept Stealth Fuselage & Crimson Wing Stripes
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-20, -15);
      ctx.lineTo(14, -13);
      ctx.lineTo(26, -10.5);
      ctx.lineTo(12, -7.5);
      ctx.lineTo(-20, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Canted Tailfin & Delta Wing + Amber Canopy
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(-19, -15);
      ctx.lineTo(-14, -25);
      ctx.lineTo(-8, -15);
      ctx.closePath();
      ctx.fill();
      drawRoundedBox(ctx, -6, -9.5, 16, 3.5, 1, "#334155", "#ef4444", 0.8);
      drawRoundedBox(ctx, 4, -16.5, 10, 4.5, 2, "#f59e0b", "#090d16", 0.8);
    } else if (kind === "sky_gunship") {
      // SYNDICATE ARMORED ROTOR GUNSHIP (Air Base Attack Helicopter!)
      const rotorW = 24 + Math.sin(time * 0.09) * 6;
      drawRect(ctx, -2, -27, 3, 6, "#94a3b8");
      drawRoundedBox(ctx, -rotorW, -29, rotorW * 2, 2.8, 1, "rgba(226,232,240,0.85)", "#090d16", 0.6);
      // Tail Boom & Tail Rotor
      drawRoundedBox(ctx, -24, -18, 14, 4.5, 1.5, "#334155", "#090d16", 0.9);
      drawRoundedBox(ctx, -26, -23, 4, 9, 1.5, "#ef4444", "#090d16", 0.8);
      // Armored Gunship Fuselage, Tinted Cockpit & Stub-Wing Rocket Pods
      drawRoundedBox(ctx, -12, -22, 28, 12, 4, "#334155", "#090d16", 1.1);
      drawRoundedBox(ctx, 5, -20.5, 10, 6.5, 2, "#38bdf8", "#090d16", 0.9);
      drawRoundedBox(ctx, -4, -12, 11, 4.5, 1.5, "#ea580c", "#090d16", 0.8);
      drawRect(ctx, 14, -12, 8, 2.4, warn ? "#fde047" : "#94a3b8"); // Chin Autocannon!
    } else if (kind === "terrorist_tank" || kind === "heavy_tank") {
      // ARMORED TERRORIST BATTLE TANK / IRON GOLIATH SIEGE TANK!
      const isHeavy = kind === "heavy_tank";
      const treadOff = Math.floor(time * 0.04) % 4;
      const hullCol = isHeavy ? "#450a0a" : "#27272a";
      const hullHi = isHeavy ? "#7f1d1d" : "#3f3f46";
      const accentCol = isHeavy ? "#f97316" : "#ef4444";
      const telegraph = (f.tankTelegraph || 0) > 0;
      const recoil = Math.min(5, (f.tankRecoil || 0) * 0.4);

      // Heavy Caterpillar Tracks + Road Wheels
      drawRoundedBox(ctx, -27, -11, 54, 11, 5, "#090d16", "#52525b", 1.2);
      for (let wi = 0; wi < 6; wi++) {
        const wx = -21 + wi * 8.4;
        ctx.beginPath();
        ctx.arc(wx, -5.5, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = wi % 2 === treadOff % 2 ? "#71717a" : "#3f3f46";
        ctx.fill();
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      // 3D Sloped Composite Armor Chassis + Visible Sunlit Top Hull Deck + Reactive Armor Skirts
      const topHullCol = isHeavy ? "#991b1b" : "#52525b";
      ctx.fillStyle = topHullCol;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(-22, -19);
      ctx.lineTo(-17, -23);
      ctx.lineTo(22, -23);
      ctx.lineTo(18, -19);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = hullCol;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-25, -10);
      ctx.lineTo(-22, -19);
      ctx.lineTo(18, -19);
      ctx.lineTo(27, -12);
      ctx.lineTo(24, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // ERA Reactive Armor Side Plates & Crimson Terrorist Chevron
      drawRoundedBox(ctx, -21, -15.5, 42, 4.5, 1, hullHi, "#090d16", 0.8);
      drawRect(ctx, -12, -15, 6, 3.5, accentCol);
      drawRect(ctx, -3, -15, 6, 3.5, accentCol);
      if (isHeavy) drawRect(ctx, 6, -15, 6, 3.5, "#fde047");

      // 3D Beveled Armored Turret (Sunlit Top Roof + Shaded Side Cheek) + Rotating Cannon Barrel
      ctx.fillStyle = isHeavy ? "#b91c1c" : "#71717a";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(-14, -27.5);
      ctx.lineTo(-10, -31);
      ctx.lineTo(15, -31);
      ctx.lineTo(12, -27.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -14, -27.5, 26, 9.5, 3, hullHi, "#090d16", 1.2);
      drawRect(ctx, -8, -26, 12, 2.5, accentCol); // Terrorist Turret Stripe
      drawRoundedBox(ctx, -6, -32.5, 8, 3, 1, "#18181b", "#090d16", 0.8); // Cupola Hatch
      drawRect(ctx, 7, -25.5, 4, 2.5, telegraph ? "#fde047" : "#ef4444"); // Red Optic Visor!

      // Cylindrical Shaded Main 120mm / 135mm Siege Gun Barrel
      const bLen = isHeavy ? 25 : 21;
      const bGrad = ctx.createLinearGradient(0, -25.5, 0, -20.5);
      bGrad.addColorStop(0, "#cbd5e1");
      bGrad.addColorStop(0.45, "#52525b");
      bGrad.addColorStop(1, "#18181b");
      drawRoundedBox(ctx, 11 - recoil, -24.8, bLen, isHeavy ? 4.4 : 3.6, 1.2, bGrad, "#090d16", 1);
      drawRoundedBox(ctx, 11 + bLen - 3 - recoil, -25.6, 4.5, isHeavy ? 6 : 5.2, 1, "#18181b", "#090d16", 0.9);
      // Glowing Telegraph Charge / Muzzle Flash right before firing!
      if (telegraph || warn) {
        const pulseR = 4.5 + Math.abs(Math.sin(time * 0.05)) * 3.5;
        ctx.fillStyle = telegraph ? "rgba(239, 68, 68, 0.85)" : "rgba(250, 204, 21, 0.85)";
        ctx.beginPath();
        ctx.arc(13 + bLen - recoil, -23, pulseR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(13 + bLen - recoil, -23, pulseR * 0.48, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (kind === "bunker_turret") {
      // SWISS BUNKER 3D AUTOMATED SENTRY TURRET (Cylindrical Pedestal + 3D Beveled Gun Pod + Red Laser!)
      drawIsoCylinder(ctx, 0, -1, 14, 4.5, 6, "#3f3f46", "#71717a", "#18181b", "#52525b", { shadow: false, lineWidth: 1.1 });
      drawRect(ctx, -10, -5, 4, 3.5, "#facc15");
      drawRect(ctx, 6, -5, 4, 3.5, "#facc15");
      // 3D Cylindrical Hydraulic Pedestal
      drawIsoCylinder(ctx, 0, -6, 5.2, 2, 11, "#52525b", "#cbd5e1", "#27272a", "#94a3b8", { shadow: false, innerRim: false, lineWidth: 1.0 });
      // 3D Isometric Rotating Twin-Barrel Gun Housing
      drawIsoBox(ctx, -11, -26, 22, 11, 5, 3.5, "#3f3f46", "#71717a", "#18181b", { stroke: "#090d16", lineWidth: 1.1 });
      drawRect(ctx, -6, -24, 9, 2.5, "#ef4444");
      drawRoundedBox(ctx, 9, -24.5, 16, 2.8, 1, "#cbd5e1", "#090d16", 0.9);
      drawRoundedBox(ctx, 9, -20.5, 16, 2.8, 1, "#94a3b8", "#090d16", 0.9);
      // Sweeping Red Targeting Laser Sightline
      const laserAlpha = warn ? 0.85 : 0.38 + Math.abs(Math.sin(time * 0.015)) * 0.25;
      ctx.strokeStyle = `rgba(239, 68, 68, ${laserAlpha})`;
      ctx.lineWidth = warn ? 1.8 : 1.0;
      ctx.beginPath();
      ctx.moveTo(25, -22.5);
      ctx.lineTo(96, -21 + Math.sin(time * 0.01) * 3);
      ctx.stroke();
      // Pulsing Top Sensor Beacon
      ctx.fillStyle = warn ? "#fde047" : "#ef4444";
      ctx.beginPath();
      ctx.arc(0, -28.5, 2.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === "enemy_drone") {
      // HOVERING TACTICAL HUNTER COMBAT DRONE (4 Spinning Rotors, Armored Hex Pod, Glowing Eye & Twin Laser Barrels!)
      const hoverBob = Math.sin(time * 0.015 + f.id) * 2.5;
      const rotorW = 9 + Math.abs(Math.cos(time * 0.09)) * 7;
      const hullCol = f.shirt || "#1e293b";
      const glowCol = f.skin || "#ef4444";
      ctx.save();
      ctx.translate(0, -16 + hoverBob);
      // Carbon-fiber quad arms
      drawRect(ctx, -22, -4, 44, 3, "#334155");
      for (const rx of [-21, -11, 11, 21]) {
        drawRect(ctx, rx - 1, -8, 2, 5, "#64748b");
        drawRect(ctx, rx - rotorW * 0.5, -9, rotorW, 2, "rgba(226, 232, 240, 0.85)");
      }
      // Armored 3D Central Hex-Pod
      drawIsoBox(ctx, -12, -5, 24, 11, 4, 3, hullCol, "#475569", "#090d16", { stroke: glowCol, lineWidth: 1.1 });
      // Glowing Targeting Scanner Lens + Sweeping Laser
      ctx.fillStyle = glowCol;
      ctx.beginPath();
      ctx.arc(7, 1, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(8, 0, 1.3, 0, Math.PI * 2);
      ctx.fill();
      // Under-slung Twin Laser Barrels
      drawRoundedBox(ctx, 2, 6, 14, 3.5, 1, "#475569", "#090d16", 0.9);
      ctx.strokeStyle = warn ? "#fde047" : glowCol;
      ctx.globalAlpha = warn ? 0.85 : 0.4;
      ctx.lineWidth = warn ? 1.8 : 1.0;
      ctx.beginPath();
      ctx.moveTo(15, 7.5);
      ctx.lineTo(54, 15 + Math.sin(time * 0.012) * 3);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
    if (f.hp > 0) {
      const hdrY = kind === "bear" && (f.bearSlamWindup || 0) > 0 ? sy - 118 : kind === "terrorist_tank" || kind === "heavy_tank" ? sy - 96 : kind === "enemy_drone" ? sy - 86 : sy - 68;
      drawEnemyHeader(ctx, f, sx, hdrY, playerLevel);
    }
  }

  // --- ATTACK-ON-TITAN / LEVI ACKERMAN WEIGHTED 3-PHASE KINETIC RIG ENGINE ---
  // Deliberate human anticipation, razor-crisp grounded strike pivot & calm poised recovery (ZERO hyperactive bouncing or cartoon rubber ballooning!)
  function computeFighterActionPose(f, time) {
    const pose = {
      offsetX: 0,
      offsetY: 0,
      leanRad: 0,
      shearX: 0,
      scaleX: 1,
      scaleY: 1,
      armExtend: 0,
      kickExtend: 0,
      phase: "idle",
      prog: 0,
      combo: f.comboStep || 1,
      windupRatio: 0,
      guardBob: 0,
      stridePhase: 0
    };

    const idSeed = (f.id || 0) * 1.37;
    const isWindup = !f.isPlayer && (f.attackWindup || 0) > 0;
    const isAttack = f.state === "punch" || f.state === "kick" || f.state === "jumpkick" || f.state === "plungeslam";
    const isDodge = (f.dodgeTimer || 0) > 0;
    const isBackstep = (f.backstepTimer || 0) > 0;
    const isHurt = f.state === "hurt";
    const isRun = f.state === "run";
    const isWalk = f.state === "walk" || f._forcePortalWalk;
    const isAirborne = (f.y || 0) > (f.supportY || 0) + 5 && !f.isParagliding && !f.isHydroflying && !f.isAerial;

    if (isWindup) {
      const wMax = Math.max(1, f.attackWindupMax || 13);
      const wp = Math.max(0, Math.min(1, 1 - (f.attackWindup || 0) / wMax));
      const coil = Math.sin(wp * Math.PI * 0.5);
      pose.phase = "windup";
      pose.windupRatio = wp;
      pose.offsetX = -2.8 * coil;
      pose.offsetY = 1.2 * coil;
      pose.leanRad = -0.14 * coil;
      pose.shearX = -0.04 * coil;
      pose.scaleX = 1 - 0.025 * coil;
      pose.scaleY = 1 + 0.025 * coil;
      pose.armExtend = -0.72 * coil;
      pose.kickExtend = -0.52 * coil;
    } else if (isAttack) {
      const maxT = Math.max(1, f.attackMaxTimer || (f.isPlayer ? 21 : 20));
      const prog = Math.max(0, Math.min(1, 1 - (f.stateTimer || 0) / maxT));
      const combo = f.comboStep || 1;
      const isKick = f.state === "kick" || f.state === "jumpkick";
      pose.prog = prog;
      pose.combo = combo;

      if (f.state === "plungeslam") {
        pose.phase = "strike";
        pose.offsetX = 2.0;
        pose.offsetY = 1.8;
        pose.leanRad = 0.24;
        pose.shearX = 0.06;
        pose.scaleX = 0.97;
        pose.scaleY = 1.04;
        pose.armExtend = 1.15;
        pose.kickExtend = 0.9;
      } else if (prog < 0.24) {
        // Phase 1: Poised Human Weight-Shift & Shoulder Coil
        const t1 = prog / 0.24;
        const c1 = Math.sin(t1 * Math.PI * 0.5);
        pose.phase = "windup";
        pose.offsetX = -2.4 * c1;
        pose.offsetY = 0.9 * c1;
        pose.leanRad = (isKick ? 0.10 : -0.13) * c1;
        pose.shearX = -0.04 * c1;
        pose.scaleX = 1 - 0.02 * c1;
        pose.scaleY = 1 + 0.02 * c1;
        pose.armExtend = -0.64 * c1;
        pose.kickExtend = -0.48 * c1;
      } else if (prog <= 0.56) {
        // Phase 2: Surgical Levi-Style Whip Snap (Crisp Pivot & Controlled Grounded Extension!)
        const t2 = (prog - 0.24) / 0.32;
        const snap = Math.sin(Math.min(1, t2 * 1.5) * Math.PI * 0.5);
        const hold = 1 - Math.max(0, (t2 - 0.65) / 0.35) * 0.18;
        const pwr = snap * hold;
        pose.phase = "strike";

        if (f.state === "jumpkick") {
          pose.offsetX = 4.6 * pwr;
          pose.offsetY = -2.2 * pwr;
          pose.leanRad = -0.22 * pwr;
          pose.shearX = 0.08 * pwr;
          pose.scaleX = 1 + 0.04 * pwr;
          pose.scaleY = 1 - 0.03 * pwr;
          pose.armExtend = 0.85 * pwr;
          pose.kickExtend = 1.24 * pwr;
        } else if (combo === 3) {
          // Combo 3 Finisher: Controlled Pivoting Slash / Spinning Crescent Kick!
          pose.offsetX = 5.2 * pwr;
          pose.offsetY = (isKick ? -2.8 : -2.2) * pwr;
          pose.leanRad = (isKick ? -0.22 : 0.20) * pwr;
          pose.shearX = 0.09 * pwr;
          pose.scaleX = 1 + 0.04 * pwr;
          pose.scaleY = 1 - 0.025 * pwr;
          pose.armExtend = 1.26 * pwr;
          pose.kickExtend = 1.28 * pwr;
        } else if (combo === 2) {
          // Combo 2: Sharp Reverse Cross / High Side-Kick!
          pose.offsetX = 4.2 * pwr;
          pose.offsetY = (isKick ? -1.4 : 0.6) * pwr;
          pose.leanRad = (isKick ? -0.18 : 0.18) * pwr;
          pose.shearX = 0.07 * pwr;
          pose.scaleX = 1 + 0.03 * pwr;
          pose.scaleY = 1 - 0.02 * pwr;
          pose.armExtend = 1.12 * pwr;
          pose.kickExtend = 1.14 * pwr;
        } else {
          // Combo 1: Surgical Lead Strike / Front Snap-Kick!
          pose.offsetX = 3.2 * pwr;
          pose.offsetY = (isKick ? -0.8 : 0.4) * pwr;
          pose.leanRad = (isKick ? -0.14 : 0.14) * pwr;
          pose.shearX = 0.05 * pwr;
          pose.scaleX = 1 + 0.025 * pwr;
          pose.scaleY = 1 - 0.015 * pwr;
          pose.armExtend = 1.0 * pwr;
          pose.kickExtend = 1.02 * pwr;
        }
      } else {
        // Phase 3: Poised Follow-Through & Calm Guard Reset!
        const t3 = (prog - 0.56) / 0.44;
        const rem = (1 - t3) * (1 - t3);
        pose.phase = "recover";
        pose.offsetX = (combo === 3 ? 3.8 : 2.6) * rem;
        pose.offsetY = (combo === 3 ? -1.0 : 0.3) * rem;
        pose.leanRad = (isKick ? -0.12 : 0.11) * rem;
        pose.shearX = 0.04 * rem;
        pose.scaleX = 1 + 0.015 * rem;
        pose.scaleY = 1 - 0.01 * rem;
        pose.armExtend = 0.58 * rem;
        pose.kickExtend = 0.55 * rem;
      }
    } else if (isDodge) {
      // Sleek Low-Center-of-Gravity Evasive Sidestep Lean!
      pose.phase = "dodge";
      pose.offsetX = 2.6;
      pose.offsetY = 1.6;
      pose.leanRad = 0.24;
      pose.shearX = 0.08;
      pose.scaleX = 1.03;
      pose.scaleY = 0.96;
      pose.armExtend = 0.45;
    } else if (isBackstep) {
      // Controlled Martial Retreat Step!
      pose.phase = "backstep";
      pose.offsetX = -2.2;
      pose.offsetY = -0.8;
      pose.leanRad = -0.14;
      pose.shearX = -0.04;
      pose.scaleX = 0.98;
      pose.scaleY = 1.02;
    } else if (isHurt) {
      // Grounded Calm Human Impact Recoil & Flinch (Upright, Zero Flipping!)
      const hProg = Math.max(0, Math.min(1, (f.stateTimer || 0) / 20));
      const shudder = Math.sin(time * 0.055 + idSeed) * 0.55 * hProg;
      pose.phase = "hurt";
      pose.offsetX = -2.4 * hProg + shudder;
      pose.offsetY = -0.2 * hProg;
      pose.leanRad = -0.15 * hProg;
      pose.shearX = -0.04 * hProg;
      pose.scaleX = 1 - 0.02 * hProg;
      pose.scaleY = 1 + 0.02 * hProg;
    } else if (isAirborne) {
      const vyNorm = Math.max(-1, Math.min(1, (f.vy || 0) / 12));
      pose.phase = "air";
      pose.leanRad = 0.08 - vyNorm * 0.06;
      pose.scaleX = 1 - Math.abs(vyNorm) * 0.02;
      pose.scaleY = 1 + Math.abs(vyNorm) * 0.02;
    } else if (isRun) {
      const sp = time * 0.0102 + idSeed;
      pose.phase = "run";
      pose.stridePhase = sp;
      pose.offsetY = -Math.abs(Math.sin(sp)) * 1.1;
      pose.leanRad = 0.13 + Math.sin(sp * 2) * 0.015;
      pose.shearX = 0.03;
      pose.scaleX = 1.01;
      pose.scaleY = 0.992;
    } else if (isWalk) {
      const sp = time * 0.0066 + idSeed;
      pose.phase = "walk";
      pose.stridePhase = sp;
      pose.offsetY = -Math.abs(Math.sin(sp)) * 0.65;
      pose.leanRad = 0.045 + Math.sin(sp * 2) * 0.01;
      pose.shearX = 0.012;
      pose.scaleX = 1.004;
      pose.scaleY = 0.996;
    } else {
      // Calm, Intense Levi-Ackerman Readiness (Subtle Steady Breathing — ZERO Frantic Bouncing!)
      const breath = Math.sin(time * 0.0024 + idSeed);
      pose.phase = "idle";
      pose.guardBob = breath * 0.35;
      pose.offsetY = -Math.abs(breath) * 0.2;
      pose.leanRad = 0.03 + breath * 0.008;
      pose.scaleX = 1 - breath * 0.006;
      pose.scaleY = 1 + breath * 0.008;
    }

    // Subtle Restrained External Weight Compression (Clamped so human anatomy NEVER distorts!)
    if (typeof f.squashX === "number" && Math.abs(f.squashX - 1) > 0.004) {
      pose.scaleX *= Math.max(0.92, Math.min(1.08, f.squashX));
    }
    if (typeof f.squashY === "number" && Math.abs(f.squashY - 1) > 0.004) {
      pose.scaleY *= Math.max(0.92, Math.min(1.08, f.squashY));
    }
    if ((f.hitFlashTimer || 0) > 0 && !isHurt) {
      pose.offsetX += Math.sin(time * 0.18 + idSeed) * 0.9;
    }
    return pose;
  }

  // --- ARTICULATED 2-SEGMENT MARTIAL LEGS (BENT KNEES, THRUSTING KICKS & ATHLETIC STRIDE!) ---
  function drawArticulatedMartialLegs(ctx, f, pose, walkCycle, opts = {}) {
    const pantCol = opts.pants || f.pants || "#1e293b";
    const bootCol = opts.boots || "#111827";
    const trimCol = opts.trim || null;
    const isBarefoot = Boolean(opts.barefoot);
    const hipY = opts.hipY || -12.5;
    const isKick = f.state === "kick" || f.state === "jumpkick";
    const isRun = f.state === "run" || (f.dodgeTimer || 0) > 0;
    const isWalk = f.state === "walk" || isRun || f._forcePortalWalk;

    const drawSingleLeg = (hipX, thighAng, kneeAng, isFront) => {
      const thighLen = 6.2;
      const shinLen = 6.0;
      const kx = hipX + Math.sin(thighAng) * thighLen;
      const ky = hipY + Math.cos(thighAng) * thighLen;
      const fx = kx + Math.sin(thighAng + kneeAng) * shinLen;
      const fy = ky + Math.cos(thighAng + kneeAng) * shinLen;

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      // Dark Ink Outline Silhouette
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = isFront ? 6.8 : 6.4;
      ctx.beginPath();
      ctx.moveTo(hipX, hipY);
      ctx.lineTo(kx, ky);
      ctx.lineTo(fx, fy);
      ctx.stroke();
      // Main Trouser / Leg Fill
      ctx.strokeStyle = pantCol;
      ctx.lineWidth = isFront ? 4.8 : 4.4;
      ctx.beginPath();
      ctx.moveTo(hipX, hipY);
      ctx.lineTo(kx, ky);
      ctx.lineTo(fx, fy);
      ctx.stroke();
      // Boot / Bare Foot with Natural Angle
      ctx.translate(fx, fy);
      ctx.rotate(-(thighAng + kneeAng) * 0.45);
      drawRoundedBox(ctx, -2.5, -1.6, 6.8, 3.4, 1.2, isBarefoot ? f.skin || "#f4c29f" : bootCol, "#090d16", 0.9);
      if (trimCol) drawRect(ctx, -1.6, -1.0, 3.8, 1.2, trimCol);
      ctx.restore();
    };

    if (isKick) {
      const kExt = pose ? pose.kickExtend : 1;
      const combo = pose ? pose.combo : 1;
      if (kExt < 0) {
        // Chambered Knee Wind-Up Before Explosive Kick!
        drawSingleLeg(-4.5, -0.22, 0.35, false);
        drawSingleLeg(2.2, 0.85, -1.35, true);
      } else {
        // Planted Pivot Leg + High Whipping Snap / Roundhouse / Tornado Kick!
        const kickLift = combo === 3 ? 1.88 : combo === 2 ? 1.72 : 1.56;
        const kAng = kickLift * Math.min(1.15, kExt);
        if (kExt > 0.52) {
          // Action-Movie Curved Kick Motion-Smear Fan Following the Kicking Boot!
          ctx.save();
          ctx.globalAlpha = Math.min(0.65, (kExt - 0.45) * 0.85);
          ctx.fillStyle = combo === 3 ? "#fde047" : f.isPlayer ? f.accent || "#38bdf8" : f.gloveColor || "#fb923c";
          ctx.beginPath();
          ctx.moveTo(2, hipY);
          ctx.arc(2, hipY, 15.5, 0.35, -0.78, true);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        drawSingleLeg(-5.2, -0.34, 0.28, false);
        drawSingleLeg(2.2, kAng, -0.14, true);
        if (f.dragonFeetFx) {
          drawRect(ctx, 11, -21, 10, 3.5, "#38bdf8");
          drawRect(ctx, 13, -9.5, 9, 3, "#fde047");
        }
      }
      return;
    }

    if (pose && pose.phase === "windup") {
      // Deep Coiled Martial Crouch Stance!
      drawSingleLeg(-5.5, -0.42, 0.58, false);
      drawSingleLeg(3.6, 0.34, -0.52, true);
      return;
    }

    if (pose && (pose.phase === "strike" || pose.phase === "recover") && f.state === "punch") {
      // Wide Lunging Martial Punch Stance (Rear Push Leg Extended, Front Knee Bent Driving Forward!)
      const ext = Math.max(0, Math.min(1.2, pose.armExtend));
      drawSingleLeg(-5.8, -0.58 * ext - 0.15, 0.25, false);
      drawSingleLeg(4.2, 0.48 * ext + 0.12, -0.58 * ext, true);
      return;
    }

    if (isWalk) {
      const strideAmp = isRun ? 0.82 : 0.56;
      const a1 = walkCycle * strideAmp;
      const a2 = -walkCycle * strideAmp;
      const knee1 = a1 > 0 ? -Math.abs(a1) * 0.52 : -0.16;
      const knee2 = a2 > 0 ? -Math.abs(a2) * 0.52 : -0.16;
      drawSingleLeg(-3.0, a2, knee2, false);
      drawSingleLeg(2.8, a1, knee1, true);
      return;
    }

    // Athletic Fighting Stance (Slightly Split Grounded Martial Guard — Never Straight Toy Pegs!)
    const gShift = pose ? pose.guardBob * 0.04 : 0;
    drawSingleLeg(-4.6, -0.24 - gShift, 0.26, false);
    drawSingleLeg(3.4, 0.22 + gShift, -0.28, true);
  }

  // --- ARTICULATED 2-SEGMENT MARTIAL ARMS (BENT ELBOWS, GUARD STANCE & EXPLOSIVE STRIKE SMEAR!) ---
  function drawArticulatedMartialArms(ctx, f, pose, walkCycle, time, opts = {}) {
    const sleeveCol = opts.sleeve || f.skin || "#f4c29f";
    const forearmCol = opts.forearm || f.skin || "#f4c29f";
    const gloveCol = opts.glove || f.skin || "#f4c29f";
    const cuffCol = opts.cuff || null;
    const gloveSize = opts.gloveSize || 2.8;
    const shY = opts.shoulderY !== undefined ? opts.shoulderY : -21;
    const armThick = opts.thick || 4.0;
    const isPunch = f.state === "punch";
    const isKick = f.state === "kick" || f.state === "jumpkick";
    const isWindup = pose && pose.phase === "windup";
    const ext = pose ? pose.armExtend : 0;
    const combo = pose ? pose.combo : 1;
    const gBob = pose ? pose.guardBob || 0 : 0;

    const drawArmSeg = (sx0, sy0, ex, ey, hx, hy, isFront) => {
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      // Ink Outline
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = armThick + 2.0;
      ctx.beginPath();
      ctx.moveTo(sx0, sy0);
      ctx.lineTo(ex, ey);
      ctx.lineTo(hx, hy);
      ctx.stroke();
      // Upper Arm / Sleeve
      ctx.strokeStyle = sleeveCol;
      ctx.lineWidth = armThick;
      ctx.beginPath();
      ctx.moveTo(sx0, sy0);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      // Forearm
      ctx.strokeStyle = forearmCol;
      ctx.lineWidth = Math.max(2.6, armThick - 0.35);
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(hx, hy);
      ctx.stroke();
      // Optional Wrist Cuff / Tape
      if (cuffCol) {
        const cx = ex + (hx - ex) * 0.72;
        const cy = ey + (hy - ey) * 0.72;
        ctx.fillStyle = cuffCol;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(1.5, armThick * 0.48), 0, Math.PI * 2);
        ctx.fill();
      }
      // Clenched Fist / Sparring or Boxing Glove
      ctx.fillStyle = gloveCol;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.arc(hx, hy, isFront ? gloveSize * 1.08 : gloveSize * 0.94, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glossy Knuckle Highlight on Oversized Gloves
      if (gloveSize >= 3.6) {
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.beginPath();
        ctx.arc(hx + 0.8, hy - 1.0, gloveSize * 0.28, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    if (isKick) {
      // Athletic Martial Counterbalance Arms During High Kicks (Rear Arm Flared Back, Front Arm Guarding Chest!)
      drawArmSeg(-5.5, shY, -11.5, shY + 3.5, -15.5, shY - 1.5, false);
      drawArmSeg(4.0, shY, 8.2, shY + 4.8, 12.2, shY + 1.8, true);
      return;
    }

    if (isWindup) {
      // Deep Coiled Chamber: Lead Arm Curled Defensive, Rear Fist Pulled Tight Behind Hip!
      drawArmSeg(-5.5, shY, -11.5, shY + 5.2, -9.0, shY + 1.5, false);
      drawArmSeg(4.5, shY, 7.5, shY + 4.0, 5.5, shY - 1.8, true);
      return;
    }

    if (isPunch) {
      const reach = Math.max(-5.5, ext * 14.5);
      const liftY = combo === 3 ? -7.5 * Math.max(0, ext) : combo === 2 ? -2.2 * Math.max(0, ext) : 0.4;
      const hx = 9.0 + reach;
      const hy = shY + 1.2 + liftY;
      const ex = 3.5 + reach * 0.46;
      const ey = shY + 3.0 + liftY * 0.38;

      // Action-Movie Kinetic Punch-Blur Speed Cone Behind Fist on Peak Strike!
      if (ext > 0.55) {
        ctx.save();
        ctx.globalAlpha = Math.min(0.68, (ext - 0.45) * 0.92);
        ctx.fillStyle = combo === 3 ? "#fde047" : gloveCol === f.skin ? "#fde047" : gloveCol;
        ctx.beginPath();
        ctx.moveTo(2, shY + 1);
        ctx.lineTo(hx + 2, hy - gloveSize * 1.15);
        ctx.lineTo(hx + 5, hy);
        ctx.lineTo(hx + 2, hy + gloveSize * 1.15);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(4, hy);
        ctx.lineTo(hx + 4, hy);
        ctx.stroke();
        ctx.restore();
      }
      // Rear Chambered Hikite Fist + Explosive Straight/Hook/Uppercut Lead Arm!
      drawArmSeg(-5.5, shY, -10.5, shY + 5.0, -7.2, shY + 6.2, false);
      drawArmSeg(4.0, shY, ex, ey, hx, hy, true);
      return;
    }

    if (f.state === "run" || (f.dodgeTimer || 0) > 0) {
      // Dynamic Pumping Sprinter / Action-Dash Elbows!
      const p1 = walkCycle * 6.5;
      drawArmSeg(-5.0, shY, -7.5 - p1 * 0.65, shY + 4.8, -4.0 - p1, shY + 1.5, false);
      drawArmSeg(4.2, shY, 6.2 + p1 * 0.65, shY + 4.8, 10.5 + p1, shY + 0.8, true);
      return;
    }

    // Alive High Martial-Arts Fighting Guard (Bent Elbows Protecting Chin & Ribs!)
    const sw = walkCycle * 2.8;
    const wb = Math.sin(time * 0.018 + (f.id || 0)) * 1.1;
    drawArmSeg(-5.5, shY, -9.2 - sw * 0.5, shY + 5.2, -3.5 - sw * 0.3, shY + 2.5 + wb, false);
    drawArmSeg(4.5, shY, 8.8 + sw * 0.5, shY + 4.6 + gBob, 11.4 + sw * 0.4, shY - 1.4 + gBob - wb, true);
  }

  // --- ACTION-MOVIE TAPERED MARTIAL SLASH / KICK CRESCENTS, SPEED LINES & TELEGRAPH GLINTS! ---
  function drawTaperedCrescent(ctx, cx, cy, rOuter, rInner, startA, endA, fillCol, coreCol) {
    const steps = 14;
    ctx.fillStyle = fillCol;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = startA + (endA - startA) * t;
      const x = cx + Math.cos(a) * rOuter;
      const y = cy + Math.sin(a) * rOuter;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const t = i / steps;
      const a = startA + (endA - startA) * t;
      // Taper thickness smoothly from needle point (0) -> thick razor arc belly -> sharp leading tip
      const bulge = Math.sin(Math.pow(t, 0.72) * Math.PI);
      const r = rOuter - (rOuter - rInner) * bulge;
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();

    if (coreCol) {
      ctx.fillStyle = coreCol;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const a = startA + (endA - startA) * (0.14 + t * 0.82);
        const x = cx + Math.cos(a) * (rOuter - 1.5);
        const y = cy + Math.sin(a) * (rOuter - 1.5);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let i = steps; i >= 0; i--) {
        const t = i / steps;
        const a = startA + (endA - startA) * (0.14 + t * 0.82);
        const bulge = Math.sin(Math.pow(t, 0.78) * Math.PI);
        const r = rOuter - 1.5 - (rOuter - rInner) * 0.44 * bulge;
        ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawEnemyTelegraphGlint(ctx, f, sx, sy, unit, time) {
    if (f.isPlayer || (f.attackWindup || 0) <= 0 || f.hp <= 0 || f.state === "ko") return;
    const wMax = Math.max(1, f.attackWindupMax || 13);
    const wp = Math.max(0, Math.min(1, 1 - f.attackWindup / wMax));
    const dir = f.facing || -1;
    const gx = sx + dir * (10 * (f.scale || 1));
    const gy = sy - (78 * (f.scale || 1));
    const ray = (7 + Math.sin(wp * Math.PI) * 11) * (f.scale || 1);

    ctx.save();
    // Subtle Ground Dueling Commitment Ring
    ctx.strokeStyle = wp > 0.6 ? "rgba(248, 250, 252, 0.72)" : "rgba(220, 38, 38, 0.58)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(sx, f.z - (f.supportY || 0) - 1, (32 - wp * 10) * (f.scale || 1), (8.5 - wp * 2.5) * (f.scale || 1), 0, 0, Math.PI * 2);
    ctx.stroke();

    // Sharp Attack-on-Titan Razor 4-Point Eye/Blade Glint!
    ctx.translate(gx, gy);
    ctx.fillStyle = wp > 0.62 ? "#ffffff" : "#ef4444";
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const r = k % 2 === 0 ? (k === 0 || k === 4 ? ray * 1.25 : ray * 0.85) : ray * 0.14;
      if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawHitImpactFlash(ctx, f, sx, sy, unit, time) {
    if ((f.hitFlashTimer || 0) <= 0 || f.state === "ko") return;
    const ratio = Math.min(1, (f.hitFlashTimer || 0) / 5);
    const sc = f.scale || 1;
    const ix = sx + (f.hitDir || -(f.facing || 1)) * 9 * sc;
    const iy = sy - 58 * sc;

    ctx.save();
    ctx.globalAlpha = 0.82 * ratio;
    ctx.translate(ix, iy);
    ctx.rotate((f.id || 1) * 0.7);
    // Crisp Hajime Isayama Manga-Ink Impact Needles & Tight Steel-White Flash!
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2.0 * ratio;
    const spk = (12 + (1 - ratio) * 14) * sc;
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3 + 0.25;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 5 * sc, Math.sin(a) * 5 * sc);
      ctx.lineTo(Math.cos(a) * spk, Math.sin(a) * spk);
      ctx.stroke();
    }
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, (5.5 + (1 - ratio) * 4) * sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ratio > 0.5 ? "#e2e8f0" : "#94a3b8";
    ctx.lineWidth = 1.6 * ratio;
    ctx.beginPath();
    ctx.arc(0, 0, (9 + (1 - ratio) * 18) * sc, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // --- SLEEK ATTACK-ON-TITAN STEEL-SILVER & INK-STROKE SLASH ARCS (RAZOR-THIN, REALISTIC & LETHAL!) ---
  function drawAttackSlashArc(ctx, f, sx, sy, unit, time) {
    const atk = f.state === "punch" || f.state === "kick" || f.state === "jumpkick" || f.state === "plungeslam";
    if (!atk) return;

    if (f.state === "plungeslam") {
      ctx.save();
      ctx.translate(sx, sy - 28);
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2.6;
      for (const dx of [-18, 0, 18]) {
        ctx.beginPath();
        ctx.moveTo(dx, -46);
        ctx.lineTo(dx * 0.35, 22);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    const maxT = f.attackMaxTimer || (f.isPlayer ? 21 : 20);
    const prog = Math.max(0, Math.min(1, 1 - (f.stateTimer || 0) / maxT));
    if (prog < 0.22 || prog > 0.68) return;

    const combo = f.comboStep || 1;
    const isKick = f.state === "kick" || f.state === "jumpkick";
    const fade = prog > 0.46 ? Math.max(0, 1 - (prog - 0.46) / 0.22) : 1;
    const sc = f.scale || 1;
    // Sleek steel-silver / subtle tinted ink arc (never loud neon yellow cartoon blobs!)
    const steelCol =
      combo === 3
        ? "rgba(241, 245, 249, 0.92)"
        : f.isPlayer
        ? "rgba(226, 232, 240, 0.86)"
        : f.isSceneLeader
        ? "rgba(253, 224, 71, 0.78)"
        : "rgba(203, 213, 225, 0.82)";
    const radius = (combo === 3 ? 48 : combo === 2 ? 41 : 34) * sc;
    const thickness = (combo === 3 ? 9.5 : combo === 2 ? 7.5 : 5.8) * sc;

    ctx.save();
    ctx.globalAlpha = Math.min(0.88, fade * 0.88);
    ctx.translate(sx + f.facing * (18 * sc), sy - (isKick ? 40 : 54) * sc);
    ctx.scale(f.facing, 1);

    if (isKick) {
      ctx.rotate(combo === 3 ? -0.42 : combo === 2 ? -0.18 : 0.06);
      drawTaperedCrescent(ctx, 0, 0, radius, Math.max(10, radius - thickness), -1.12, 0.92, steelCol, "#ffffff");
    } else if (combo === 3) {
      ctx.rotate(-0.48);
      drawTaperedCrescent(ctx, 0, 0, radius, Math.max(10, radius - thickness), -1.28, 0.82, steelCol, "#ffffff");
    } else if (combo === 2) {
      ctx.scale(1, -0.86);
      drawTaperedCrescent(ctx, 0, 0, radius, Math.max(10, radius - thickness), -1.04, 0.96, steelCol, "#ffffff");
    } else {
      drawTaperedCrescent(ctx, -3 * sc, 0, radius * 0.92, Math.max(10, radius * 0.92 - thickness), -0.82, 0.82, steelCol, "#ffffff");
    }

    // Signature Hajime Isayama Fine Black-Ink Motion Stroke Trailing Inside the Steel Arc!
    ctx.strokeStyle = "rgba(15, 23, 42, 0.72)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, 0, radius - thickness * 0.45, -0.85, 0.75);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(0, 0, radius + 1.5, -0.70, 0.78);
    ctx.stroke();
    ctx.restore();
  }

  // --- ATTACK ON TITAN / HAJIME ISAYAMA REALISTIC HUMAN FIGHTER ENGINE (ALL HUMAN ENEMIES!) ---
  // Sleek ~1:5.6 realistic anime human proportions: tapered jawline & chin, anatomical neck w/ chin shadow,
  // sharp Levi-Ackerman eyes & dark brow crease, layered windswept hair, sculpted V-taper athletic torso with
  // Isayama ink cross-hatching, billowing coat/scarf/haori tails, long 2-segment tapered human legs & arms,
  // and reverse-grip / grounded martial choreography!
  function drawAoTHumanEnemy(ctx, f, pose, walkCycle, bob, time, isAvatar) {
    const st = f.style || "rowdy";
    const idSeed = (f.id || 0) * 1.13;
    const ink = "#0c111b";
    const skin = isAvatar ? "#cbd5e1" : (f.skin || "#f3c7a6");
    const skinShade = isAvatar ? "#94a3b8" : "#c79270";
    const hairCol = f.hair || "#111827";
    const shirtCol = isAvatar ? "#64748b" : (f.shirt || "#1e293b");
    const pantCol = f.pants || "#0f172a";
    const trimCol = f.trimColor || f.bandColor || f.sashColor || "#cbd5e1";

    const isHeavyBuild =
      st === "boxer" ||
      st === "gym_bro" ||
      st === "viking_berserker" ||
      st === "terrorist_heavy" ||
      st === "knight_sentinel" ||
      st === "boss" ||
      st === "bunker_commander";
    const isSkater = st === "street_skater";
    const isKick = f.state === "kick" || f.state === "jumpkick";
    const isPunch = f.state === "punch";
    const isWindup = pose && pose.phase === "windup";
    const isRun = f.state === "run" || (f.dodgeTimer || 0) > 0;
    const isWalk = f.state === "walk" || isRun || f._forcePortalWalk;
    const ext = pose ? pose.armExtend : 0;
    const combo = pose ? pose.combo : 1;
    const breath = Math.sin(time * 0.0024 + idSeed);
    const clothSway =
      Math.sin(time * 0.0040 + idSeed) * 1.4 +
      (isRun ? 3.4 : isWalk ? 1.8 : 0) +
      (isPunch || isKick ? Math.max(0, ext) * 3.5 : 0);

    // Special Move Flags (Preserving All Authentic Archetype Special VFX!)
    const isLariat = st === "gym_bro" && (f.lariatTimer || 0) > 0;
    const isBoxerUpper = st === "boxer" && f.boxerMove === "uppercut" && (f.boxerMoveTimer || 0) > 0;
    const isBoxerDash = st === "boxer" && f.boxerMove === "dash_straight" && (f.boxerMoveTimer || 0) > 0;
    const isKarateUpper = st === "karate" && f.karateMove === "uppercut" && (f.karateMoveTimer || 0) > 0;
    const isKarateHadou = st === "karate" && f.karateMove === "hadou" && (f.karateMoveTimer || 0) > 0;
    const isKarateHurr = st === "karate" && f.karateMove === "hurricane" && (f.karateMoveTimer || 0) > 0;
    const isFlashKick = st === "soldier" && f.soldierMove === "flash_kick" && (f.soldierMoveTimer || 0) > 0;
    const isSonic = st === "soldier" && f.soldierMove === "sonic_blade" && (f.soldierMoveTimer || 0) > 0;

    // Subtle Sleek Afterimage for Matrix Agents / Dash / High-Speed Moves
    if ((st === "matrix_agent" && (isRun || isPunch || isKick)) || isBoxerDash) {
      ctx.save();
      ctx.globalAlpha = 0.22;
      ctx.fillStyle = st === "matrix_agent" ? (f.shadeGlint || "#4ade80") : "#cbd5e1";
      ctx.beginPath();
      ctx.moveTo(-14, -44); ctx.lineTo(-6, -44); ctx.lineTo(-8, -2); ctx.lineTo(-17, -2);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    // Ground/Air Special Rings (Restrained Sleek Ink/Steel)
    if (isKarateHurr || isLariat) {
      ctx.save();
      ctx.strokeStyle = isLariat ? "rgba(250, 204, 21, 0.72)" : "rgba(186, 230, 253, 0.78)";
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(0, -24, 22, 5.5, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    if (isFlashKick) {
      ctx.save();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(4, -26, 22, -Math.PI * 0.85, Math.PI * 0.2); ctx.stroke();
      ctx.restore();
    }

    // Skateboard Underlay for Urban Skater
    if (isSkater) {
      const bdCol = f.boardColor || "#22d3ee";
      const ws = (time * 0.022 + (f.id || 0)) % (Math.PI * 2);
      drawRoundedBox(ctx, -15, -4.6, 30, 2.8, 1.4, bdCol, ink, 0.95);
      for (const wx of [-9, 9]) {
        ctx.fillStyle = "#facc15"; ctx.strokeStyle = ink; ctx.lineWidth = 0.85;
        ctx.beginPath(); ctx.arc(wx, -1.5, 2.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wx, -1.5); ctx.lineTo(wx + Math.cos(ws) * 1.6, -1.5 + Math.sin(ws) * 1.6); ctx.stroke();
      }
    }

    // Helper: Draw a Tapered Anatomical Limb Segment (Sculpted Polygon w/ Cel-Shadow & Ink Outline!)
    const drawTaperedLimb = (x0, y0, x1, y1, w0, w1, fillCol, shadeCol) => {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0 - nx * w0, y0 - ny * w0);
      ctx.lineTo(x0 + nx * w0, y0 + ny * w0);
      ctx.lineTo(x1 + nx * w1, y1 + ny * w1);
      ctx.lineTo(x1 - nx * w1, y1 - ny * w1);
      ctx.closePath();
      ctx.fillStyle = fillCol;
      ctx.fill();
      // Directional Shadow Half on Trailing Edge (Isayama Cel-Shading!)
      if (shadeCol) {
        ctx.beginPath();
        ctx.moveTo(x0 - nx * w0, y0 - ny * w0);
        ctx.lineTo(x0 - nx * (w0 * 0.15), y0 - ny * (w0 * 0.15));
        ctx.lineTo(x1 - nx * (w1 * 0.15), y1 - ny * (w1 * 0.15));
        ctx.lineTo(x1 - nx * w1, y1 - ny * w1);
        ctx.closePath();
        ctx.fillStyle = shadeCol;
        ctx.fill();
      }
      ctx.strokeStyle = ink;
      ctx.lineWidth = 0.9;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(x0 - nx * w0, y0 - ny * w0);
      ctx.lineTo(x1 - nx * w1, y1 - ny * w1);
      ctx.moveTo(x0 + nx * w0, y0 + ny * w0);
      ctx.lineTo(x1 + nx * w1, y1 + ny * w1);
      ctx.stroke();
      ctx.restore();
    };

    // === 1. LONG REALISTIC HUMAN LEGS (hipY = -20.6, thigh = 10.6, shin = 10.0) ===
    const hipY = isSkater ? -23.0 : -20.6 - bob * 0.35;
    const isBareLegs = st === "boxer" || st === "gym_bro";
    const isBarefoot = st === "karate";
    const isWideHakama = st === "samurai_ronin";
    const legCol = isBareLegs ? skin : st === "knight_sentinel" ? "#64748b" : pantCol;
    const legShade = isBareLegs ? skinShade : "rgba(6, 10, 20, 0.34)";
    const bootCol =
      isBarefoot ? skin :
      st === "boxer" ? "#f8fafc" :
      st === "gym_bro" ? shirtCol :
      st === "viking_berserker" ? "#451a03" :
      st === "knight_sentinel" ? "#334155" :
      "#111827";

    const drawHumanLeg = (hx, thighAng, kneeAng, isFront) => {
      const thighLen = 10.6;
      const shinLen = 10.0;
      const kx = hx + Math.sin(thighAng) * thighLen;
      const ky = hipY + Math.cos(thighAng) * thighLen;
      const ax = kx + Math.sin(thighAng + kneeAng) * shinLen;
      const ay = ky + Math.cos(thighAng + kneeAng) * shinLen;
      const thighW = isWideHakama ? 4.4 : isHeavyBuild ? 4.1 : 3.45;
      const kneeW = isWideHakama ? 3.8 : isHeavyBuild ? 3.2 : 2.65;
      const ankleW = isWideHakama ? 3.1 : isHeavyBuild ? 2.3 : 1.95;
      const legAlpha = isFront ? 1.0 : 0.90;

      ctx.save();
      ctx.globalAlpha *= legAlpha;
      drawTaperedLimb(hx, hipY, kx, ky, thighW, kneeW, legCol, legShade);
      drawTaperedLimb(kx, ky, ax, ay, kneeW, ankleW, isBareLegs ? skin : legCol, legShade);
      // Isayama Knee Fabric Fold Crease + Survey-Style Thigh Harness Strap!
      ctx.strokeStyle = ink;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(kx - 2.2, ky - 0.6); ctx.lineTo(kx + 2.2, ky + 0.7);
      ctx.stroke();
      if (st === "soldier" || st === "terrorist_commando" || st === "street_ninja" || st === "boss" || st === "rowdy") {
        // Survey-Corps-Inspired Leather Thigh Harness Straps!
        ctx.strokeStyle = "#451a03";
        ctx.lineWidth = 1.15;
        const mx = (hx + kx) * 0.5;
        const my = (hipY + ky) * 0.5;
        ctx.beginPath(); ctx.moveTo(mx - thighW * 0.9, my - 0.6); ctx.lineTo(mx + thighW * 0.9, my + 0.6); ctx.stroke();
      }
      // Sculpted Solid Combat Boot / High-Top / Bare Foot!
      ctx.translate(ax, ay);
      ctx.rotate(-(thighAng + kneeAng) * 0.42);
      if (!isBarefoot) {
        // Broader Sturdy Ankle Cuff & Boot Profile
        ctx.fillStyle = bootCol;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-2.4, -4.0); ctx.lineTo(2.2, -4.0);
        ctx.lineTo(2.6, -0.4); ctx.lineTo(6.2, 0.2); ctx.lineTo(6.2, 2.1); ctx.lineTo(-2.8, 2.1);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        if (st === "boxer" || st === "knight_sentinel" || st === "cyber_enforcer") {
          ctx.fillStyle = st === "boxer" ? (f.gloveColor || "#dc2626") : trimCol;
          ctx.fillRect(-2.1, -3.6, 4.2, 1.2);
        }
      } else {
        ctx.fillStyle = skin; ctx.strokeStyle = ink; ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(-2.1, -0.9); ctx.lineTo(5.4, 0.4); ctx.lineTo(5.2, 2.0); ctx.lineTo(-2.5, 2.0);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    };

    // === 2. BILLOWING BACK CLOTH (Trenchcoat / Survey Jacket Hem / Haori / Cape / Obi / Scarf!) ===
    const shoulderY = hipY - 15.6;
    const waistY = hipY - 4.4;
    if (st === "matrix_agent" || st === "axe_gang" || st === "samurai_ronin" || st === "boss" || st === "viking_berserker" || st === "knight_sentinel" || st === "suit") {
      ctx.save();
      const tailCol = st === "viking_berserker" ? (f.furColor || "#78350f") : st === "knight_sentinel" ? (f.plumeColor || "#b91c1c") : shirtCol;
      ctx.fillStyle = tailCol;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(-7.2, waistY);
      ctx.quadraticCurveTo(-11.2 - clothSway * 0.6, hipY + 4, -13.2 - clothSway, hipY + 12.5);
      ctx.lineTo(-4.5 - clothSway * 0.45, hipY + 10.8);
      ctx.lineTo(3.2, hipY + 2.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Fine Isayama Ink Cloth-Fold Lines
      ctx.strokeStyle = "rgba(9, 13, 22, 0.48)";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(-7.5, waistY + 2); ctx.quadraticCurveTo(-9.5 - clothSway * 0.4, hipY + 4, -10.8 - clothSway * 0.7, hipY + 10);
      ctx.stroke();
      ctx.restore();
    }

    // Leg Pose Solver (Wider Grounded Athletic Stance, Calm Stride, Chambered Kick, High Spinning Kick!)
    if (isSkater) {
      drawHumanLeg(-4.8, -0.26, 0.32, false);
      drawHumanLeg(4.2, 0.22, -0.28, true);
    } else if (isKick) {
      const kExt = pose ? pose.kickExtend : 1;
      if (kExt < 0) {
        drawHumanLeg(-4.2, -0.18, 0.24, false);
        drawHumanLeg(3.0, 0.74, -1.20, true);
      } else {
        const kickAng = (combo === 3 ? 1.72 : combo === 2 ? 1.58 : 1.44) * Math.min(1.06, kExt);
        drawHumanLeg(-4.8, -0.24, 0.22, false);
        drawHumanLeg(3.0, kickAng, -0.12, true);
      }
    } else if (isWindup) {
      // Deep Grounded Athletic Coil
      drawHumanLeg(-5.2, -0.36, 0.50, false);
      drawHumanLeg(4.4, 0.30, -0.44, true);
    } else if ((pose && (pose.phase === "strike" || pose.phase === "recover")) && isPunch) {
      // Wide Grounded Fencing/Martial Lunge Stance!
      const le = Math.max(0, Math.min(1.05, ext));
      drawHumanLeg(-5.4, -0.46 * le - 0.14, 0.20, false);
      drawHumanLeg(4.6, 0.40 * le + 0.12, -0.46 * le, true);
    } else if (isWalk) {
      const strideAmp = isRun ? 0.58 : 0.40;
      const a1 = walkCycle * strideAmp;
      const a2 = -walkCycle * strideAmp;
      const k1 = a1 > 0 ? -Math.abs(a1) * 0.52 : -0.12;
      const k2 = a2 > 0 ? -Math.abs(a2) * 0.52 : -0.12;
      drawHumanLeg(-3.0, a2, k2, false);
      drawHumanLeg(3.0, a1, k1, true);
    } else {
      // Poised Calm Grounded Athletic Stance!
      drawHumanLeg(-4.6, -0.20, 0.22, false);
      drawHumanLeg(3.8, 0.18, -0.22, true);
    }

    // === 3. REAR ARM (Broader Solid Muscular/Athletic Build — Drawn Behind Torso for True Depth!) ===
    const shHalf = isHeavyBuild ? 10.2 : 8.4;
    const wstHalf = isHeavyBuild ? 7.6 : 6.2;
    const isBareArms = st === "boxer" || st === "karate" || st === "gym_bro" || st === "soldier";
    const sleeveCol = isBareArms ? skin : shirtCol;
    const gloveCol = st === "boxer" || st === "karate" ? (f.gloveColor || "#dc2626") : st === "street_ninja" || st === "terrorist_commando" ? "#1e293b" : skin;

    const drawHumanArm = (sx0, sy0, ex, ey, hx, hy, isFront) => {
      const uW = isHeavyBuild ? 3.15 : 2.55;
      const fW = isHeavyBuild ? 2.55 : 2.05;
      const wrW = isHeavyBuild ? 1.95 : 1.60;
      ctx.save();
      drawTaperedLimb(sx0, sy0, ex, ey, uW, fW, sleeveCol, isBareArms ? skinShade : "rgba(6, 10, 20, 0.30)");
      drawTaperedLimb(ex, ey, hx, hy, fW, wrW, isBareArms ? skin : sleeveCol, isBareArms ? skinShade : "rgba(6, 10, 20, 0.28)");
      // Optional White Suit Cuff / Wrist Wrap
      if (st === "matrix_agent" || st === "axe_gang" || st === "suit") {
        const cx = ex + (hx - ex) * 0.82;
        const cy = ey + (hy - ey) * 0.82;
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath(); ctx.arc(cx, cy, 1.8, 0, Math.PI * 2); ctx.fill();
      }
      // Sculpted Real Human Fist OR Laced Boxing Glove
      ctx.translate(hx, hy);
      const ang = Math.atan2(hy - ey, hx - ex);
      ctx.rotate(ang);
      if (st === "boxer") {
        ctx.fillStyle = gloveCol; ctx.strokeStyle = ink; ctx.lineWidth = 0.95;
        ctx.beginPath(); ctx.ellipse(2.0, 0, 4.3, 3.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ffffff"; ctx.fillRect(-2.0, -2.0, 1.8, 4.0);
      } else {
        ctx.fillStyle = gloveCol; ctx.strokeStyle = ink; ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(-1.4, -1.8); ctx.lineTo(2.7, -1.7); ctx.lineTo(3.4, 0.1);
        ctx.lineTo(2.5, 2.0); ctx.lineTo(-1.4, 1.8);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    };

    // Compute Arm Joint Coordinates (Scaled Cleanly to Broad Athletic Shoulders!)
    const shY = shoulderY + 2.4;
    let rEx, rEy, rHx, rHy, fEx, fEy, fHx, fHy;
    if (isLariat) {
      rEx = -15; rEy = shY + 0.5; rHx = -24; rHy = shY;
      fEx = 15; fEy = shY + 0.5; fHx = 24; fHy = shY;
    } else if (isBoxerUpper || isKarateUpper) {
      rEx = -10.2; rEy = shY + 4.8; rHx = -6.5; rHy = shY + 2.5;
      fEx = 6.8; fEy = shY - 5.5; fHx = 8.2; fHy = shY - 13.8;
    } else if (isKarateHadou) {
      rEx = 6.2; rEy = shY + 3.4; rHx = 15.2; rHy = shY + 2.2;
      fEx = 7.2; fEy = shY + 1.0; fHx = 16.2; fHy = shY + 0.4;
    } else if (isKick) {
      rEx = -12.2; rEy = shY + 4.2; rHx = -16.2; rHy = shY + 0.8;
      fEx = 7.8; fEy = shY + 5.4; fHx = 12.2; fHy = shY + 2.6;
    } else if (isWindup) {
      rEx = -13.0; rEy = shY + 4.4; rHx = -16.0; rHy = shY + 8.6;
      fEx = 7.4; fEy = shY + 4.0; fHx = 9.4; fHy = shY - 1.0;
    } else if (isPunch) {
      const reach = Math.max(-3.5, ext * 12.8);
      const liftY = combo === 3 ? -5.6 * Math.max(0, ext) : combo === 2 ? -1.8 * Math.max(0, ext) : 0.2;
      rEx = -11.4; rEy = shY + 4.8; rHx = -8.4; rHy = shY + 7.4;
      fEx = 4.6 + reach * 0.48; fEy = shY + 2.4 + liftY * 0.4;
      fHx = 10.4 + reach; fHy = shY + 0.6 + liftY;
    } else if (isRun) {
      const p1 = walkCycle * 4.2;
      rEx = -8.8 - p1 * 0.55; rEy = shY + 4.8; rHx = -6.2 - p1; rHy = shY + 2.2;
      fEx = 6.8 + p1 * 0.55; fEy = shY + 4.8; fHx = 11.0 + p1; fHy = shY + 1.6;
    } else {
      const sw = walkCycle * 1.8;
      rEx = -10.2 - sw * 0.4; rEy = shY + 5.8; rHx = -8.0 - sw * 0.3; rHy = shY + 10.8 + breath * 0.35;
      fEx = 8.6 + sw * 0.4; fEy = shY + 5.2; fHx = 12.4 + sw * 0.35; fHy = shY + 0.8 + breath * 0.4;
    }
    drawHumanArm(-shHalf + 1.4, shY, rEx, rEy, rHx, rHy, false);

    // Rear-Hand Reverse-Grip Levi Blade on Shinobi / Samurai / Boss!
    if (st === "street_ninja" && !isKick) {
      ctx.save();
      ctx.translate(rHx, rHy);
      ctx.rotate(isPunch ? 2.5 : 2.15);
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = ink; ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(-2, -1); ctx.lineTo(13, -0.7); ctx.lineTo(15, 0.3); ctx.lineTo(-2, 1.0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // === 4. ATHLETIC V-TAPER SCULPTED HUMAN TORSO + HAJIME ISAYAMA INK SHADING & HATCHING ===
    ctx.save();
    // Main Tapered Athletic Torso Polygon
    ctx.beginPath();
    ctx.moveTo(-shHalf, shoulderY + 1.5);
    ctx.quadraticCurveTo(0, shoulderY - 1.2, shHalf, shoulderY + 1.5);
    ctx.lineTo(wstHalf + 0.4, waistY);
    ctx.lineTo(wstHalf + 1.2, hipY + 1.5);
    ctx.lineTo(-wstHalf - 1.2, hipY + 1.5);
    ctx.lineTo(-wstHalf - 0.4, waistY);
    ctx.closePath();
    ctx.fillStyle = shirtCol;
    ctx.fill();

    // Directional Cel-Shaded Left/Back Torso Shadow Plane + Isayama Fine Cross-Hatching!
    ctx.beginPath();
    ctx.moveTo(-shHalf, shoulderY + 1.5);
    ctx.lineTo(-1.0, shoulderY + 0.5);
    ctx.lineTo(-1.4, waistY);
    ctx.lineTo(-wstHalf - 1.2, hipY + 1.5);
    ctx.lineTo(-wstHalf - 0.4, waistY);
    ctx.closePath();
    ctx.fillStyle = "rgba(6, 10, 20, 0.26)";
    ctx.fill();
    ctx.strokeStyle = "rgba(12, 17, 27, 0.45)";
    ctx.lineWidth = 0.55;
    for (let hi = 0; hi < 4; hi++) {
      const hy0 = shoulderY + 4.5 + hi * 2.5;
      ctx.beginPath();
      ctx.moveTo(-shHalf + 1.2, hy0);
      ctx.lineTo(-1.6, hy0 + 1.5);
      ctx.stroke();
    }

    // Crisp Ink Torso Outline
    ctx.strokeStyle = ink;
    ctx.lineWidth = 0.95;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-shHalf, shoulderY + 1.5);
    ctx.quadraticCurveTo(0, shoulderY - 1.2, shHalf, shoulderY + 1.5);
    ctx.lineTo(wstHalf + 0.4, waistY);
    ctx.lineTo(wstHalf + 1.2, hipY + 1.5);
    ctx.lineTo(-wstHalf - 1.2, hipY + 1.5);
    ctx.lineTo(-wstHalf - 0.4, waistY);
    ctx.closePath();
    ctx.stroke();

    // Archetype-Specific Authentic Clothing & Gear Layering on Realistic Torso!
    if (st === "boxer" || st === "gym_bro") {
      // Bare Athletic Shoulders/Collarbone + Satin Trunks & Championship Waistband!
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.moveTo(-shHalf, shoulderY + 1.5); ctx.lineTo(-shHalf + 2.4, shoulderY + 0.2);
      ctx.lineTo(-shHalf + 2.8, shoulderY + 5.5); ctx.lineTo(-shHalf, shoulderY + 5.0); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(shHalf, shoulderY + 1.5); ctx.lineTo(shHalf - 2.4, shoulderY + 0.2);
      ctx.lineTo(shHalf - 2.8, shoulderY + 5.5); ctx.lineTo(shHalf, shoulderY + 5.0); ctx.closePath(); ctx.fill();
      // Satin Trunks + Gold Championship Belt
      ctx.fillStyle = pantCol;
      ctx.fillRect(-wstHalf - 1.2, hipY - 2.2, (wstHalf + 1.2) * 2, 5.5);
      ctx.fillStyle = trimCol;
      ctx.fillRect(-wstHalf - 1.2, hipY - 2.6, (wstHalf + 1.2) * 2, 2.0);
    } else if (st === "karate") {
      // Crossed Martial Gi Lapels + Exposed Chest V + Black Obi Belt & Swaying Tails!
      ctx.fillStyle = skin;
      ctx.beginPath(); ctx.moveTo(-1.8, shoulderY + 0.5); ctx.lineTo(2.6, shoulderY + 0.5); ctx.lineTo(0.8, shoulderY + 6.5); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = ink; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(-2.4, shoulderY + 0.5); ctx.lineTo(2.4, waistY - 1); ctx.moveTo(3.0, shoulderY + 0.5); ctx.lineTo(-0.5, waistY - 3); ctx.stroke();
      ctx.fillStyle = f.beltColor || "#111827";
      ctx.fillRect(-wstHalf - 0.6, waistY - 1.2, (wstHalf + 0.6) * 2, 2.3);
      ctx.strokeStyle = f.beltColor || "#111827"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0.5, waistY + 1); ctx.quadraticCurveTo(-1 - clothSway * 0.4, hipY + 3, -2 - clothSway * 0.6, hipY + 7.5);
      ctx.moveTo(2.0, waistY + 1); ctx.quadraticCurveTo(2 - clothSway * 0.2, hipY + 3, 1.5 - clothSway * 0.4, hipY + 6.5);
      ctx.stroke();
    } else if (st === "matrix_agent" || st === "axe_gang" || st === "tie" || st === "suit" || st === "boss") {
      // Crisp White Shirt Collar, Slim Tie / Levi-Style Cravat & Tailored Lapels!
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath(); ctx.moveTo(-2.0, shoulderY + 0.5); ctx.lineTo(2.6, shoulderY + 0.5); ctx.lineTo(0.6, shoulderY + 8.5); ctx.closePath(); ctx.fill();
      if (st === "axe_gang") {
        ctx.fillStyle = f.hatRibbon || "#dc2626";
        ctx.fillRect(-1.4, shoulderY + 1.4, 3.4, 1.6);
      } else if (st === "boss") {
        // Levi-Inspired Crisp White Ascot Cravat + Gold Military Epaulettes!
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-1.8, shoulderY + 0.5, 4.2, 4.2);
        ctx.fillStyle = "#facc15";
        ctx.fillRect(-shHalf, shoulderY + 0.2, 3.2, 1.8);
        ctx.fillRect(shHalf - 3.2, shoulderY + 0.2, 3.2, 1.8);
      } else {
        ctx.fillStyle = f.tieColor || "#111827";
        ctx.fillRect(0.0, shoulderY + 1.0, 1.3, 7.5);
      }
      // Leather Waist Belt
      ctx.fillStyle = "#18181b";
      ctx.fillRect(-wstHalf - 0.5, waistY - 0.8, (wstHalf + 0.5) * 2, 1.8);
    } else if (st === "soldier" || st === "terrorist_commando" || st === "terrorist_heavy" || st === "nuclear_commander" || st === "bunker_commander") {
      // ODM/Tactical Chest Harness Straps + Ballistic Plate Carrier + Dog Tags!
      ctx.strokeStyle = "#451a03"; ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(-shHalf + 1.2, shoulderY + 1); ctx.lineTo(-wstHalf + 0.8, hipY + 1);
      ctx.moveTo(shHalf - 1.2, shoulderY + 1); ctx.lineTo(wstHalf - 0.8, hipY + 1);
      ctx.moveTo(-wstHalf - 0.6, waistY); ctx.lineTo(wstHalf + 0.6, waistY);
      ctx.stroke();
      if (st === "soldier") {
        ctx.fillStyle = "#cbd5e1"; ctx.fillRect(-0.8, shoulderY + 3.8, 2.2, 2.8);
      } else {
        ctx.fillStyle = "#27272a"; ctx.fillRect(-5.0, shoulderY + 3.2, 10.0, 6.8);
        ctx.fillStyle = st === "nuclear_commander" ? "#4ade80" : "#ef4444";
        ctx.fillRect(-3.0, shoulderY + 5.4, 6.0, 1.5);
      }
    } else if (st === "kungfu_master" || st === "samurai_ronin") {
      // Silk Frog Clasps / Gold Obi Sash + Swaying Waist Ribbon!
      if (st === "kungfu_master") {
        ctx.fillStyle = trimCol;
        for (let ci = 0; ci < 3; ci++) ctx.fillRect(-1.8, shoulderY + 2.8 + ci * 2.6, 4.2, 0.9);
      }
      ctx.fillStyle = trimCol;
      ctx.fillRect(-wstHalf - 0.6, waistY - 1.2, (wstHalf + 0.6) * 2, 2.6);
      ctx.strokeStyle = trimCol; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-2.5, waistY + 1.2); ctx.quadraticCurveTo(-7 - clothSway * 0.5, hipY + 4, -10 - clothSway * 0.8, hipY + 9); ctx.stroke();
    } else if (st === "street_ninja") {
      // Survey-Style Diagonal Tactical Chest Harness + Long Billowing Shinobi Scarf!
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(-shHalf + 1, shoulderY + 1); ctx.lineTo(wstHalf, hipY); ctx.stroke();
      const scCol = f.scarfColor || "#dc2626";
      ctx.fillStyle = scCol;
      ctx.fillRect(-4.6, shoulderY - 0.5, 9.2, 2.6);
      ctx.strokeStyle = scCol; ctx.lineWidth = 2.4; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-3.5, shoulderY + 1.0);
      ctx.quadraticCurveTo(-11 - clothSway * 0.7, shoulderY + 2 + Math.sin(time * 0.008 + idSeed) * 2.2, -19 - clothSway * 1.1, shoulderY + 6.5);
      ctx.stroke();
    } else if (st === "viking_berserker") {
      // Rugged Wolf-Fur Shoulder Mantle!
      ctx.fillStyle = f.furColor || "#d6d3d1"; ctx.strokeStyle = ink; ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.ellipse(0, shoulderY + 1.8, shHalf + 1.8, 3.0, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else if (st === "knight_sentinel") {
      ctx.fillStyle = trimCol;
      ctx.fillRect(-0.8, shoulderY + 2.2, 1.8, 8.8);
      ctx.fillRect(-3.5, shoulderY + 4.8, 7.2, 1.8);
    } else if (st === "cyber_enforcer") {
      ctx.fillStyle = f.visorColor || "#06b6d4";
      ctx.beginPath(); ctx.arc(0.8, shoulderY + 5.5, 2.0, 0, Math.PI * 2); ctx.fill();
    } else {
      // Street Fighters (Rowdy / Punk / Cap / Mohawk / Skier / Skater): Cropped Tactical Jacket Collar + Belt!
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(-1.5, shoulderY + 0.8); ctx.lineTo(0.8, waistY - 0.5); ctx.stroke();
      ctx.fillStyle = "#18181b";
      ctx.fillRect(-wstHalf - 0.5, waistY - 0.6, (wstHalf + 0.5) * 2, 1.8);
    }
    ctx.restore();

    // === 5. ANATOMICAL NECK, CHIN-CAST SHADOW & PROPORTIONAL BROADER ANIME HUMAN HEAD ===
    const neckBotY = shoulderY + 0.5;
    const headCy = shoulderY - 7.0;
    ctx.save();
    // Sturdy Athletic Neck + Sharp Isayama Chin-Cast Shadow!
    ctx.fillStyle = skin; ctx.strokeStyle = ink; ctx.lineWidth = 0.9;
    ctx.fillRect(-2.5, neckBotY - 3.8, 5.2, 4.3);
    ctx.beginPath(); ctx.moveTo(-2.5, neckBotY - 3.8); ctx.lineTo(-2.5, neckBotY); ctx.moveTo(2.7, neckBotY - 3.8); ctx.lineTo(2.7, neckBotY); ctx.stroke();
    ctx.fillStyle = skinShade;
    ctx.beginPath(); ctx.moveTo(-2.4, neckBotY - 3.6); ctx.lineTo(2.6, neckBotY - 3.6); ctx.lineTo(-2.4, neckBotY - 0.9); ctx.closePath(); ctx.fill();

    // Sculpted 3/4 Anime Human Head Contour (Broader Proportion Matching Athletic Shoulders!)
    const maskedFace = st === "terrorist_commando" || st === "terrorist_heavy" || st === "cyber_enforcer" || st === "knight_sentinel";
    const headBaseCol =
      st === "knight_sentinel" ? "#cbd5e1" :
      st === "cyber_enforcer" ? "#0f172a" :
      st === "terrorist_commando" ? "#18181b" :
      st === "terrorist_heavy" ? "#450a0a" :
      skin;
    ctx.fillStyle = headBaseCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.moveTo(-5.0, headCy - 1.6);                   // Back-left temple
    ctx.quadraticCurveTo(-4.9, headCy - 5.8, 0.2, headCy - 5.6); // Top cranium
    ctx.quadraticCurveTo(5.1, headCy - 5.4, 5.2, headCy - 1.3);  // Forehead & brow
    ctx.lineTo(5.6, headCy + 0.9);                    // Subtle nose tip
    ctx.lineTo(4.9, headCy + 2.9);                    // Sculpted cheek
    ctx.lineTo(2.2, headCy + 4.9);                    // Sharp anime jawline -> chin!
    ctx.quadraticCurveTo(-1.8, headCy + 4.5, -4.4, headCy + 2.0); // Jawline to ear
    ctx.closePath();
    ctx.fill();
    // Subtle Cheekbone & Temple Cel-Shadow
    if (!maskedFace) {
      ctx.fillStyle = "rgba(138, 86, 56, 0.22)";
      ctx.beginPath();
      ctx.moveTo(-4.9, headCy - 1.6); ctx.lineTo(-1.8, headCy - 1.6);
      ctx.lineTo(-1.5, headCy + 4.0); ctx.lineTo(-4.4, headCy + 2.0);
      ctx.closePath(); ctx.fill();
    }
    ctx.stroke();

    // Focused Levi-Ackerman Eyes, Dark Brow Shadow & Expression!
    if (st === "cyber_enforcer") {
      drawRoundedBox(ctx, -0.5, headCy - 1.6, 6.0, 2.5, 0.8, f.visorColor || "#06b6d4", ink, 0.75);
    } else if (st === "knight_sentinel") {
      ctx.fillStyle = ink; ctx.fillRect(0.2, headCy - 1.3, 5.1, 1.6);
    } else if (st === "terrorist_commando" || st === "terrorist_heavy") {
      drawRoundedBox(ctx, 0.0, headCy - 1.5, 5.5, 2.3, 0.6, st === "terrorist_heavy" ? "#f97316" : "#ef4444", ink, 0.7);
    } else if (st === "matrix_agent" || st === "street_skater" || st === "boss") {
      // Sleek Narrow Wraparound Shades w/ Crisp Specular Reflection
      ctx.fillStyle = "#020617"; ctx.strokeStyle = "#475569"; ctx.lineWidth = 0.65;
      ctx.fillRect(-0.3, headCy - 1.6, 5.8, 2.2); ctx.strokeRect(-0.3, headCy - 1.6, 5.8, 2.2);
      ctx.fillStyle = st === "matrix_agent" ? (f.shadeGlint || "#4ade80") : "rgba(255,255,255,0.65)";
      ctx.fillRect(0.8, headCy - 1.2, 2.0, 0.7);
      // Stoic Tight Mouth Line
      ctx.strokeStyle = "#5c3024"; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(1.5, headCy + 2.8); ctx.lineTo(4.0, headCy + 2.7); ctx.stroke();
    } else {
      // Signature Attack-on-Titan Narrow Intense Eyes & Shadowed Upper Eyelids
      if (st === "street_ninja") {
        ctx.fillStyle = shirtCol; ctx.strokeStyle = ink; ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(-4.4, headCy + 0.6); ctx.lineTo(5.3, headCy + 0.7);
        ctx.lineTo(4.9, headCy + 2.9); ctx.lineTo(2.2, headCy + 4.9); ctx.lineTo(-4.4, headCy + 2.0);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.strokeStyle = ink; ctx.lineWidth = 1.05;
      ctx.beginPath(); ctx.moveTo(0.2, headCy - 1.9); ctx.lineTo(5.0, headCy - 1.2); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(1.0, headCy - 1.0, 3.4, 1.5);
      ctx.fillStyle = st === "street_ninja" ? (f.bladeColor || "#22d3ee") : "#1e293b";
      ctx.fillRect(2.5, headCy - 1.0, 1.7, 1.5);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(3.2, headCy - 0.9, 0.55, 0.55);
      ctx.strokeStyle = "rgba(12, 17, 27, 0.35)"; ctx.lineWidth = 0.55;
      ctx.beginPath(); ctx.moveTo(1.0, headCy + 0.9); ctx.lineTo(3.9, headCy + 0.8); ctx.stroke();
      if (st === "viking_berserker" || st === "gym_bro") {
        ctx.fillStyle = hairCol; ctx.strokeStyle = ink; ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(-1.6, headCy + 2.0); ctx.lineTo(5.1, headCy + 2.2);
        ctx.lineTo(3.0, headCy + (st === "viking_berserker" ? 7.2 : 5.5));
        ctx.lineTo(-1.8, headCy + 4.7); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (st !== "street_ninja") {
        ctx.strokeStyle = "#5c2c22"; ctx.lineWidth = 0.8;
        ctx.beginPath();
        if (isPunch || isKick || f.state === "hurt") {
          ctx.fillStyle = "#7f1d1d"; ctx.fillRect(1.7, headCy + 2.2, 2.5, 1.4);
        } else {
          ctx.moveTo(1.5, headCy + 2.8); ctx.lineTo(4.1, headCy + 2.6); ctx.stroke();
        }
      }
    }

    // Layered Windswept Anime Hair / Iconic Headgear (Proportionally Broadened!)
    const hSway = Math.sin(time * 0.0040 + idSeed) * 0.65 + (isRun ? 1.3 : 0);
    if (st === "samurai_ronin") {
      ctx.fillStyle = "rgba(12, 17, 27, 0.34)";
      ctx.fillRect(-4.6, headCy - 2.4, 9.6, 2.2);
      ctx.fillStyle = "#b45309"; ctx.strokeStyle = ink; ctx.lineWidth = 1.05;
      ctx.beginPath(); ctx.moveTo(-14.5, headCy - 1.9); ctx.lineTo(0.2, headCy - 9.4); ctx.lineTo(14.5, headCy - 1.9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = trimCol; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-10.5, headCy - 2.8); ctx.lineTo(10.5, headCy - 2.8); ctx.stroke();
    } else if (st === "axe_gang") {
      ctx.fillStyle = "#111827"; ctx.strokeStyle = ink; ctx.lineWidth = 0.95;
      ctx.beginPath(); ctx.ellipse(0, headCy - 4.2, 8.6, 1.6, -0.05, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawRoundedBox(ctx, -5.6, headCy - 12.2, 11.2, 8.4, 1.1, "#111827", "#334155", 0.9);
      ctx.fillStyle = f.hatRibbon || "#dc2626"; ctx.fillRect(-5.4, headCy - 5.6, 10.8, 1.8);
    } else if (st === "soldier") {
      ctx.fillStyle = hairCol; ctx.strokeStyle = ink; ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-5.2, headCy - 1.6); ctx.lineTo(-7.6, headCy - 9.6);
      ctx.lineTo(7.4, headCy - 9.6); ctx.lineTo(5.2, headCy - 2.4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (st === "viking_berserker") {
      ctx.fillStyle = "#64748b"; ctx.strokeStyle = ink; ctx.lineWidth = 0.95;
      ctx.beginPath(); ctx.arc(0, headCy - 2.2, 5.8, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 2.3; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-5.0, headCy - 3.2); ctx.quadraticCurveTo(-10.6, headCy - 6.0, -8.8, headCy - 11.2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(5.0, headCy - 3.2); ctx.quadraticCurveTo(10.6, headCy - 6.0, 8.8, headCy - 11.2); ctx.stroke();
    } else if (st === "knight_sentinel") {
      ctx.fillStyle = f.plumeColor || "#dc2626"; ctx.strokeStyle = ink; ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-1, headCy - 5.8);
      ctx.quadraticCurveTo(-9.5 - hSway, headCy - 9.0, -14 - hSway * 1.4, headCy - 3.6);
      ctx.quadraticCurveTo(-7, headCy - 4.0, 1.8, headCy - 4.8);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (st === "nuclear_commander" || st === "bunker_commander") {
      drawRoundedBox(ctx, -6.4, headCy - 7.6, 13.6, 4.6, 1.3, st === "nuclear_commander" ? "#b91c1c" : "#1e293b", "#fde047", 0.9);
    } else if (!maskedFace) {
      ctx.fillStyle = hairCol; ctx.strokeStyle = ink; ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-5.6 - hSway * 0.4, headCy + 1.4);
      ctx.lineTo(-6.2 - hSway * 0.3, headCy - 2.6);
      ctx.quadraticCurveTo(-5.4, headCy - 7.2, 0.2, headCy - 7.0);
      ctx.quadraticCurveTo(5.9, headCy - 6.6, 6.4 + hSway * 0.2, headCy - 2.2);
      ctx.lineTo(4.2, headCy - 0.9);
      ctx.lineTo(3.0, headCy - 2.9);
      ctx.lineTo(1.0, headCy - 0.7);
      ctx.lineTo(-1.0, headCy - 2.7);
      ctx.lineTo(-3.0, headCy + 0.7);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      if (st === "mohawk" || st === "gym_bro") {
        ctx.beginPath();
        ctx.moveTo(-2.5, headCy - 6.4); ctx.lineTo(-0.6, headCy - 11.2); ctx.lineTo(3.0, headCy - 6.2);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      if (st === "karate") {
        const bCol = f.bandColor || "#dc2626";
        ctx.fillStyle = bCol; ctx.fillRect(-5.4, headCy - 4.0, 10.8, 1.7);
        ctx.strokeStyle = bCol; ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-5.2, headCy - 3.1); ctx.quadraticCurveTo(-11 - clothSway * 0.6, headCy - 3.8 + hSway, -16 - clothSway, headCy + 0.5 + hSway);
        ctx.moveTo(-5.2, headCy - 2.6); ctx.quadraticCurveTo(-10 - clothSway * 0.4, headCy + 0.5 - hSway * 0.5, -14 - clothSway * 0.8, headCy + 3.4);
        ctx.stroke();
      } else if (st === "cap" || st === "street_skater" || st === "skier") {
        ctx.fillStyle = st === "skier" ? "#e11d48" : st === "street_skater" ? shirtCol : "#1d4ed8";
        ctx.fillRect(-5.8, headCy - 6.0, 11.6, 2.9);
        ctx.fillRect(st === "street_skater" ? -9.8 : 1.8, headCy - 4.0, 6.4, 1.5);
      }
    }
    ctx.restore();

    // === 6. FRONT ARM + LEVI REVERSE-GRIP BLADES / KATANA / AXE / STAFF / WEAPONS! ===
    drawHumanArm(shHalf - 1.4, shY, fEx, fEy, fHx, fHy, true);

    // Special Move Energy Glow (Karate Uppercut / Hadou / Sonic Blade)
    if (isKarateUpper) {
      ctx.save();
      ctx.fillStyle = "rgba(249, 115, 22, 0.55)"; ctx.beginPath(); ctx.ellipse(fHx, fHy - 2, 5.5, 9.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(fHx, fHy - 3, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (isKarateHadou) {
      ctx.save();
      ctx.fillStyle = "rgba(56, 189, 248, 0.65)"; ctx.beginPath(); ctx.arc(fHx + 4.5, fHy + 1, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(fHx + 4.5, fHy + 1, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (isSonic) {
      ctx.save();
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.ellipse(fHx + 5, fHy, 7, 3.2, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // Authentic Handheld Weapons & Levi Ackerman Reverse-Grip Steel Blades Attached Directly to Front Hand (fHx, fHy)!
    if (st === "samurai_ronin") {
      // Sleek Curved Katana (Iaijutsu Low Coil -> Razor Overhead/Horizontal Cleave!)
      const kAng = isWindup ? -2.25 : isPunch || isKick ? -0.9 + ext * 1.55 : -0.65;
      ctx.save(); ctx.translate(fHx, fHy); ctx.rotate(kAng);
      ctx.fillStyle = "#111827"; ctx.fillRect(-3.5, -1.0, 5.5, 2.0);
      ctx.fillStyle = trimCol; ctx.fillRect(1.8, -2.6, 1.5, 5.2);
      ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.moveTo(3.2, 0); ctx.quadraticCurveTo(14, -1.8, 25, -0.6); ctx.stroke();
      ctx.strokeStyle = ink; ctx.lineWidth = 0.65; ctx.stroke();
      ctx.restore();
    } else if (st === "street_ninja") {
      // Iconic Levi Ackerman Reverse-Grip Ultrahard Steel Blade!
      const bAng = isWindup ? 2.55 : isPunch ? 0.35 + ext * 1.2 : 2.25;
      ctx.save(); ctx.translate(fHx, fHy); ctx.rotate(bAng);
      ctx.fillStyle = "#334155"; ctx.fillRect(-2.8, -1.1, 4.5, 2.2);
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = ink; ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(1.5, -1.0); ctx.lineTo(17.5, -0.7); ctx.lineTo(19.5, 0.4); ctx.lineTo(1.5, 1.0); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Iconic Segmented ODM Snap-Blade Etch Marks!
      ctx.strokeStyle = "rgba(15, 23, 42, 0.55)"; ctx.lineWidth = 0.55;
      for (let bx = 5.5; bx <= 14.5; bx += 3.0) { ctx.beginPath(); ctx.moveTo(bx, -0.8); ctx.lineTo(bx - 0.8, 0.8); ctx.stroke(); }
      ctx.restore();
    } else if (st === "axe_gang") {
      const aAng = isWindup ? -1.4 : isPunch ? -0.4 + ext * 1.35 : -0.35;
      ctx.save(); ctx.translate(fHx, fHy); ctx.rotate(aAng);
      drawRoundedBox(ctx, -1.2, -12, 2.2, 15, 0.8, "#78350f", ink, 0.7);
      ctx.fillStyle = "#e2e8f0"; ctx.strokeStyle = ink; ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.moveTo(0.8, -12); ctx.lineTo(7.5, -13.5); ctx.quadraticCurveTo(8.8, -9, 7.2, -5.5); ctx.lineTo(0.8, -7.2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else if (st === "kungfu_master") {
      const sAng = isWindup ? -1.05 : isPunch ? -0.35 + ext * 0.8 : -0.45;
      ctx.save(); ctx.translate(fHx, fHy); ctx.rotate(sAng);
      drawRoundedBox(ctx, -14, -1.2, 34, 2.4, 1.0, "#b45309", ink, 0.75);
      ctx.fillStyle = trimCol; ctx.fillRect(16, -1.3, 3.5, 2.6);
      ctx.restore();
    } else if (st === "viking_berserker") {
      const vAng = isWindup ? -1.3 : isPunch ? -0.35 + ext * 1.3 : -0.32;
      ctx.save(); ctx.translate(fHx, fHy); ctx.rotate(vAng);
      ctx.fillStyle = "#78350f"; ctx.fillRect(-1.2, -14, 2.4, 20);
      drawRoundedBox(ctx, 1.0, -13, 8.2, 7.2, 2.0, "#cbd5e1", ink, 0.9);
      ctx.restore();
    } else if (st === "knight_sentinel") {
      const hAng = isWindup ? -0.95 : isPunch ? -0.2 + ext * 1.1 : -0.18;
      ctx.save(); ctx.translate(fHx, fHy); ctx.rotate(hAng);
      ctx.fillStyle = "#78350f"; ctx.fillRect(-1.1, -22, 2.2, 30);
      drawRoundedBox(ctx, 0.8, -21, 7.2, 8.2, 1.2, "#e2e8f0", ink, 0.85);
      ctx.restore();
    } else if (st === "cyber_enforcer") {
      ctx.save(); ctx.translate(fHx, fHy); ctx.rotate(isPunch ? 0.15 : -0.35);
      drawRoundedBox(ctx, -2, -1.3, 14, 2.6, 1.0, f.visorColor || "#06b6d4", ink, 0.75);
      ctx.restore();
    } else if (st === "terrorist_heavy") {
      drawRoundedBox(ctx, fHx - 2, fHy - 9, 5.2, 17, 1.2, "#3f3f46", "#fde047", 0.85);
    } else if (f.weapon) {
      ctx.save();
      ctx.scale(1 / 2.45, 1 / 2.45);
      drawWeaponSprite(ctx, f.weapon, fHx * 2.45, fHy * 2.45, isWindup ? -0.9 : isPunch ? 0.72 : -0.32);
      ctx.restore();
    }
  }

  // --- ZÜRICH ROBOTICS STARTUP GIANT PILOTED EXO-MECH (4 SIZE TIERS: 5k M, 10k L, 35k XL, 100k XXL!) ---
  function drawZurichRobotMech(ctx, f, sx, sy, groundY, time) {
    const model = f.robotModel || "mk1";
    const isMk2 = model === "mk2";
    const isMk3 = model === "mk3";
    const isMk4 = model === "mk4";
    const tierScale = f.robotScale || (isMk4 ? 1.76 : isMk3 ? 1.56 : isMk2 ? 1.38 : 1.20);
    const scale = f.inShopPreview ? 0.72 : (f.scale || 1) * tierScale;
    const isParked = Boolean(f.isParkedStandby);
    const isMoving = !isParked && (f.state === "walk" || f.state === "run");
    const stride = isMoving ? Math.sin(time * (f.state === "run" ? 0.024 : 0.015)) * 9 : 0;
    const bob = isParked ? 0 : isMoving ? Math.abs(Math.sin(time * 0.015)) * 3.5 : Math.sin(time * 0.006) * 1.5;
    const isAttacking = !isParked && (f.state === "punch" || f.state === "kick" || f.state === "jumpkick" || f.state === "plungeslam");
    const airborne = !isParked && (f.y || 0) > (f.supportY || 0) + 4;

    // Wide 3D Heavy Mech Directional Shadow + Sleek RTS Tactical Exo-Mech Ring
    const mechDepth = f.inShopPreview ? 1.0 : getDepthPerspectiveScale(groundY);
    const effScale = scale * mechDepth;
    const shadowY = groundY - (f.supportY || 0) - 2;
    drawUnitShadow3D(ctx, sx, shadowY, 46 * effScale, 11 * effScale, Math.max(0, (f.y || 0) - (f.supportY || 0)), {
      contactAlpha: 0.46
    });
    if (!f.inShopPreview) {
      drawGroundTacticalRing(
        ctx,
        sx,
        shadowY,
        52 * effScale,
        13 * effScale,
        isParked ? "#fde047" : f.invulnShieldTimer > 0 ? "#fde047" : "#38bdf8",
        { facing: f.facing || 1, time, showChevron: !isParked }
      );
    }

    ctx.save();
    ctx.translate(sx, sy - bob);
    ctx.scale((f.facing || 1) * effScale, effScale);

    const hullMain = isMk4 ? "#f8fafc" : isMk3 ? "#1e293b" : isMk2 ? "#1e3a8a" : "#e2e8f0";
    const hullTrim = isMk4 ? "#dc2626" : isMk3 ? "#16a34a" : isMk2 ? "#facc15" : "#dc2626";
    const jointDark = "#090d16";
    const neonGlow = isMk4 ? "#fde047" : isMk3 ? "#4ade80" : isMk2 ? "#38bdf8" : "#38bdf8";

    // MK-III / MK-IV Dorsal Reactor Wings Behind Chassis!
    if (isMk3 || isMk4) {
      ctx.fillStyle = isMk4 ? "#eab308" : "#0f766e";
      ctx.strokeStyle = jointDark;
      ctx.lineWidth = 2.5;
      for (const wSide of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(wSide * 26, -98);
        ctx.lineTo(wSide * 62, -126);
        ctx.lineTo(wSide * 54, -76);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Jet Thruster Flames under Feet when Jumping / Plunging!
    if (airborne) {
      ctx.fillStyle = neonGlow;
      ctx.beginPath();
      ctx.moveTo(-22, -2);
      ctx.lineTo(-14, 24 + Math.sin(time * 0.08) * 6);
      ctx.lineTo(-6, -2);
      ctx.moveTo(6, -2);
      ctx.lineTo(14, 24 + Math.cos(time * 0.08) * 6);
      ctx.lineTo(22, -2);
      ctx.fill();
    }

    // 1. Heavy Hydraulic Bipedal Legs & Wide Steel Footplates
    const leftLegX = -22 + stride;
    const rightLegX = 6 - stride;
    const kickExtend = f.state === "kick" || f.state === "jumpkick" ? 26 : 0;

    drawRoundedBox(ctx, leftLegX, -38, 16, 32, 4, "#475569", jointDark, 2.5);
    drawRect(ctx, leftLegX + 5, -24, 6, 16, neonGlow);
    drawRoundedBox(ctx, leftLegX - 5, -9, 28, 10, 3, hullTrim, jointDark, 2.5);

    drawRoundedBox(ctx, rightLegX + kickExtend * 0.6, -38 - (kickExtend ? 10 : 0), 17, 32, 4, hullMain, jointDark, 2.5);
    drawRect(ctx, rightLegX + 5 + kickExtend * 0.6, -24 - (kickExtend ? 10 : 0), 6, 16, neonGlow);
    drawRoundedBox(ctx, rightLegX - 3 + kickExtend, -9 - (kickExtend ? 12 : 0), 30, 10, 3, hullTrim, jointDark, 2.5);

    // 2. Massive Armored Swiss Robotics Torso Chassis
    drawRoundedBox(ctx, -36, -106, 72, 72, 12, hullMain, jointDark, 3.5);
    drawRoundedBox(ctx, -44, -112, 24, 28, 7, hullTrim, jointDark, 2.5);
    drawRoundedBox(ctx, 20, -112, 24, 28, 7, hullTrim, jointDark, 2.5);
    // Crisp White Swiss Cross on Pauldron!
    drawRect(ctx, -37, -101, 10, 3.5, "#ffffff");
    drawRect(ctx, -33.75, -104.5, 3.5, 10, "#ffffff");

    // Tier-Specific Shoulder Weaponry & Golden Halo Crown (MK-IV 100k Colossus)!
    if (isMk2 || isMk3 || isMk4) {
      drawRoundedBox(ctx, -36, -129, 20, 17, 4, "#334155", neonGlow, 2);
      drawRoundedBox(ctx, 16, -129, 20, 17, 4, "#334155", neonGlow, 2);
      drawRect(ctx, 32, -124, 10, 7, neonGlow);
      if (isMk4) {
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(0, -138, 28, 7, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else {
      drawRect(ctx, -14, -124, 4, 18, "#94a3b8");
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(-12, -126, 4.5, 0, Math.PI * 2);
      ctx.fill();
      drawRoundedBox(ctx, -10, -120, 26, 14, 5, "#1e293b", neonGlow, 2);
      drawRect(ctx, 2, -116, 11, 5, neonGlow);
    }

    // 3. TRANSPARENT ARMORED COCKPIT DOME — CHARACTER HIDING INSIDE WHEN PILOTED (OR OPEN HATCH WHEN PARKED)!
    drawRoundedBox(ctx, -20, -98, 42, 38, 10, "#090d16", neonGlow, 2.5);
    if (!isParked) {
      drawRoundedBox(ctx, -9, -76, 20, 14, 4, f.shirt || "#dc2626", "#090d16", 1.5);
      drawRoundedBox(ctx, -8, -91, 18, 16, 4, f.skin || "#f4c29f", "#090d16", 1.5);
      drawRoundedBox(ctx, -9, -94, 20, 6, 2, f.hair || "#eab308", "#090d16", 1);
      drawRect(ctx, 3, -85, 3.5, 3.5, "#090d16");
      drawRect(ctx, 9, -72, 8, 4, "#4ade80");
      drawRect(ctx, 12, -78, 3, 7, "#fde047");
    } else {
      // Empty Glowing Pilot Seat in Standby Mode
      drawRoundedBox(ctx, -8, -84, 16, 20, 4, "#334155", "#94a3b8", 1.5);
    }
    drawRoundedBox(ctx, -19, -97, 40, 36, 9, "rgba(56, 189, 248, 0.22)", "rgba(255, 255, 255, 0.65)", 1.5);

    // Glowing Chest Arc-Core
    drawRoundedBox(ctx, -14, -54, 30, 12, 4, "#0f172a", neonGlow, 1.8);
    drawRect(ctx, -10, -51, 22, 6, neonGlow);

    // 4. Giant Hydraulic Servo Crusher Arm
    const punchReach = f.state === "punch" ? 38 : 0;
    drawRoundedBox(ctx, 12, -84, 26 + punchReach, 18, 5, "#475569", jointDark, 2.5);
    drawRoundedBox(ctx, 34 + punchReach, -89, 22, 26, 6, hullTrim, "#ffffff", 2.5);
    drawRect(ctx, 50 + punchReach, -85, 9, 6, neonGlow);
    drawRect(ctx, 50 + punchReach, -73, 9, 6, neonGlow);

    if (isAttacking) {
      ctx.strokeStyle = neonGlow;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(38 + punchReach * 0.6, -74, 42, -0.85, 0.85);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(40 + punchReach * 0.6, -74, 40, -0.65, 0.65);
      ctx.stroke();
    }

    const maxR = Math.max(1, f.robotMaxHp || 450);
    const rRatio = Math.max(0, (f.robotHp || 0) / maxR);
    if (rRatio < 0.3 && Math.floor(time / 90) % 2 === 0) {
      drawRoundedBox(ctx, -30, -118, 10, 10, 5, "rgba(148, 163, 184, 0.75)");
      drawRect(ctx, 24, -64, 6, 6, "#fde047");
    }

    ctx.restore();

    // 5. Overhead Floating Robot Armor HP Bar (+ [F] ENTER Prompt when Parked on Street)!
    if ((f.robotMaxHp || 0) > 0 && !f.inShopPreview) {
      const barW = 104;
      const bx = sx - barW / 2;
      const by = Math.max(82, sy - 142 * scale - bob);
      drawRoundedBox(ctx, bx, by, barW, 13, 4, "rgba(9, 13, 22, 0.92)", isParked ? "#fde047" : "#38bdf8", 1.6);
      const fillCol = rRatio > 0.5 ? "#06b6d4" : rRatio > 0.25 ? "#eab308" : "#ef4444";
      if (rRatio > 0) {
        drawRoundedBox(ctx, bx + 2, by + 2, Math.max(4, Math.round((barW - 4) * rRatio)), 9, 3, fillCol);
      }
      const tFn = window.ZCR.t || ((k) => k);
      const labelTxt = isParked
        ? tFn("robotStandbyPrompt", { hp: f.robotHp })
        : `🤖 ${f.robotHp}/${f.robotMaxHp} [F]`;
      drawCrispText(ctx, labelTxt, sx, by - 5, {
        size: 11.5,
        align: "center",
        family: FONT_MONO,
        color: isParked ? "#fde047" : "#7dd3fc"
      });
    }
  }

  // --- AUTONOMOUS ZÜRICH COMBAT DRONES (CHF 1k WEAK / 2k MEDIUM / 3k STRONG GUNSHIP!) ---
  function drawPlayerDrone(ctx, dr, camX, time) {
    const sx = dr.x - camX;
    if (sx < -100 || sx > 1380) return;
    const sy = dr.z - (dr.y || 96);
    const sc = dr.scale || 1;

    // Subtle ground hover shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
    ctx.beginPath();
    ctx.ellipse(sx, dr.z - 2, 16 * sc, 4 * sc, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale((dr.facing || 1) * sc, sc);
    // Aerodynamic forward pitch tilt & jet slipstream when flying out to hunt or returning!
    const speedMag = Math.abs(dr.vx || 0);
    if (speedMag > 2.2) {
      ctx.rotate(Math.min(0.24, speedMag * 0.025));
      ctx.strokeStyle = dr.mode === "hunt" ? "rgba(251, 146, 60, 0.55)" : "rgba(56, 189, 248, 0.55)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.lineTo(-16 - Math.min(28, speedMag * 3.2), -2);
      ctx.stroke();
    }

    const spinW = 12 + Math.abs(Math.sin(time * 0.08 + (dr.id || 0))) * 10;
    const armOffsets = dr.tier === "strong" ? [-26, -12, 12, 26] : dr.tier === "medium" ? [-22, 0, 22] : [-18, 18];

    // Carbon-fiber rotor booms & high-RPM spinning rotor discs
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2.5;
    for (const ax of armOffsets) {
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(ax, -9);
      ctx.stroke();
      ctx.fillStyle = "rgba(186, 230, 253, 0.65)";
      ctx.beginPath();
      ctx.ellipse(ax, -11, spinW * 0.6, 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Swiss Drone Fuselage Pod + Swiss Cross + Under-slung Laser Turret
    const podCol = dr.tier === "strong" ? "#dc2626" : dr.tier === "medium" ? "#1e3a8a" : "#f8fafc";
    const trimCol = dr.tier === "strong" ? "#fde047" : dr.tier === "medium" ? "#facc15" : "#0284c7";
    drawRoundedBox(ctx, -15, -8, 30, 14, 6, podCol, "#090d16", 2);
    drawRect(ctx, -4, -3, 8, 2.5, "#ffffff");
    drawRect(ctx, -1.25, -5.5, 2.5, 7.5, "#ffffff");
    // Gimballed Target Sensor & Cannon Barrel
    drawRoundedBox(ctx, 2, 4, 15, 7, 3, "#0f172a", trimCol, 1.5);
    if ((dr.muzzleTimer || 0) > 0) {
      ctx.fillStyle = trimCol;
      ctx.beginPath();
      ctx.arc(20, 7.5, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mini Battery Gauge Above Drone
    const bRatio = Math.max(0, (dr.shotsLeft || 0) / Math.max(1, dr.maxShots || 150));
    drawRect(ctx, -14, -20, 28, 4, "#090d16");
    drawRect(ctx, -14, -20, Math.max(2, Math.round(28 * bRatio)), 4, dr.color || "#4ade80");
    ctx.restore();
  }

  // --- ✈️ SWISS AIR FORCE FIGHTER JET RENDERER (FREE AT MEIRINGEN AIR BASE — NO PURCHASE NEEDED!) ---
  function drawSwissFighterJet(ctx, f, sx, sy, groundY, time) {
    const facing = f.facing || 1;
    const isParked = Boolean(f.isParkedJet);
    const bankY = isParked ? 0 : Math.sin(time * 0.008) * 3.5;

    // Ground Runway Shadow Below Jet
    ctx.fillStyle = isParked ? "rgba(0,0,0,0.38)" : "rgba(0,0,0,0.22)";
    ctx.beginPath();
    ctx.ellipse(sx, groundY - 2, isParked ? 64 : 52, isParked ? 13 : 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(sx, sy - (isParked ? 22 : 28) + bankY);
    ctx.scale(facing, 1);

    if (isParked) {
      // Tricycle Landing Gear Struts & Wheels on Tarmac
      drawRect(ctx, -24, 10, 4, 12, "#94a3b8");
      drawRect(ctx, 22, 10, 4, 12, "#94a3b8");
      drawRoundedBox(ctx, -28, 19, 11, 6, 3, "#090d16", "#64748b", 1);
      drawRoundedBox(ctx, 19, 19, 10, 6, 3, "#090d16", "#64748b", 1);
    } else {
      // Twin Roaring Supersonic Afterburner Flame Cones!
      const flameLen = 28 + Math.abs(Math.sin(time * 0.06)) * 18;
      ctx.fillStyle = "rgba(249, 115, 22, 0.88)";
      ctx.beginPath();
      ctx.moveTo(-54, -5);
      ctx.lineTo(-54 - flameLen, 1);
      ctx.lineTo(-54, 7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.moveTo(-54, -2.5);
      ctx.lineTo(-54 - flameLen * 0.58, 1);
      ctx.lineTo(-54, 4.5);
      ctx.closePath();
      ctx.fill();
    }

    // Twin Exhaust Nozzles
    drawRoundedBox(ctx, -56, -6, 10, 14, 3, "#1e293b", "#090d16", 2);

    // Twin Canted Swiss Air Force Red Vertical Stabilizer Tailfins + Crisp White Swiss Cross!
    ctx.fillStyle = "#dc2626";
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-48, -6);
    ctx.lineTo(-34, -30);
    ctx.lineTo(-18, -30);
    ctx.lineTo(-22, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Swiss Cross on Tailfin
    drawRect(ctx, -31, -24, 9, 3, "#ffffff");
    drawRect(ctx, -28, -27, 3, 9, "#ffffff");

    // Sleek Titanium-Silver Supersonic F/A-18 Hornet Fuselage & Nose Radome
    ctx.fillStyle = "#e2e8f0";
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-48, -8);
    ctx.lineTo(28, -8);
    ctx.lineTo(66, 2);
    ctx.lineTo(28, 10);
    ctx.lineTo(-48, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Red Swiss Air Force Spine Stripe & Intake Duct
    drawRect(ctx, -36, -6, 56, 4, "#dc2626");
    drawRoundedBox(ctx, -14, 1, 26, 8, 3, "#334155", "#090d16", 1.5);

    // Swept Delta Wing + Underwing Swiss Sidewinder / AMRAAM Missile Rail!
    ctx.fillStyle = "#cbd5e1";
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-24, 2);
    ctx.lineTo(-36, 14);
    ctx.lineTo(-8, 14);
    ctx.lineTo(12, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Underwing White Guided Missile with Red Nose!
    drawRoundedBox(ctx, -22, 12, 26, 4.5, 2, "#ffffff", "#090d16", 1.2);
    drawRect(ctx, 1, 12.5, 5, 3.5, "#dc2626");

    // Clear Bubble Canopy Showing Your Hero Inside Cockpit!
    drawRoundedBox(ctx, 2, -19, 28, 13, 6, "rgba(56, 189, 248, 0.55)", "#090d16", 1.8);
    drawRoundedBox(ctx, 11, -16, 10, 9, 3, f.skin || "#fde047", "#090d16", 1.2);
    drawRect(ctx, 15, -13, 6, 2.5, "#090d16"); // Pilot Visor!

    // 20mm Vulcan Nose Cannon Muzzle Flash on Attack!
    if (!isParked && (f.state === "punch" || f.state === "kick")) {
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.moveTo(64, -2);
      ctx.lineTo(84, 2);
      ctx.lineTo(64, 6);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();

    if (!isParked) {
      drawRoundedBox(ctx, sx - 64, sy - 74 + bankY, 128, 20, 6, "rgba(15, 23, 42, 0.88)", "#38bdf8", 1.6);
      drawCrispText(ctx, "✈️ SWISS JET (FREE)", sx, sy - 60 + bankY, {
        size: 11,
        align: "center",
        color: "#fde047",
        outline: null
      });
    }
  }

  // --- DRIVEABLE SWISS ARMY PANZER 87 (LEOPARD 2A4) MAIN BATTLE TANK! ---
  function drawSwissPlayerTank(ctx, f, sx, sy, groundY, time) {
    const isParked = Boolean(f.isParkedTank);
    const moving = !isParked && (Math.abs(f.vx || 0) > 0.35 || Math.abs(f.vz || 0) > 0.35);
    const rumbleY = moving ? Math.sin(time * 0.045) * 1.4 : 0;
    const facing = f.facing || 1;
    const recoil = Math.min(14, (f.tankRecoil || 0) * 1.15);
    const wheelPhase = moving ? time * 0.035 * facing : 0;

    // Dual-Layer 3D Ground Contact & Directional Shadow + Sleek RTS Armored Unit Selection Ring!
    drawUnitShadow3D(ctx, sx, groundY + 3, 74, 15, 0, { contactAlpha: 0.48 });
    if (!isParked) {
      drawGroundTacticalRing(ctx, sx, groundY + 3, 78, 16, "#4ade80", {
        facing,
        time,
        showChevron: true
      });
    }

    // Exhaust Dust Plumes While Driving!
    if (moving) {
      for (let d = 0; d < 3; d++) {
        const dx = sx - facing * (58 + ((time * 0.14 + d * 16) % 34));
        const dy = sy - 8 - d * 5;
        ctx.fillStyle = "rgba(148, 163, 184, 0.42)";
        ctx.beginPath();
        ctx.arc(dx, dy, 6 + d * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const tankDepthScale = getDepthPerspectiveScale(groundY);
    ctx.save();
    ctx.translate(sx, sy + rumbleY);
    ctx.scale(facing * tankDepthScale, tankDepthScale);

    // 1. Heavy Armored 3D Caterpillar Tracks & 7 Road Wheels (with Upper Track Return Shelf!)
    drawRoundedBox(ctx, -64, -24, 128, 24, 11, "#18181b", "#090d16", 3);
    drawRoundedBox(ctx, -58, -20, 116, 16, 8, "#27272a", "#52525b", 1.5);
    for (let wi = 0; wi < 7; wi++) {
      const wx = -48 + wi * 16;
      ctx.beginPath();
      ctx.arc(wx, -12, 7.2, 0, Math.PI * 2);
      ctx.fillStyle = "#4d7c0f";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#090d16";
      ctx.stroke();
      // Rotating Lug Bolt Spoke
      ctx.strokeStyle = "#bef264";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(wx + Math.cos(wheelPhase + wi) * 4.5, -12 + Math.sin(wheelPhase + wi) * 4.5);
      ctx.lineTo(wx - Math.cos(wheelPhase + wi) * 4.5, -12 - Math.sin(wheelPhase + wi) * 4.5);
      ctx.stroke();
    }

    // 2. 3D Sloped Leopard 2A4 Alpine-Olive Hull (Sunlit Upper Glacis Deck + Shaded Side Skirts!)
    const hullTopGrad = ctx.createLinearGradient(-56, -50, 56, -42);
    hullTopGrad.addColorStop(0, "#65a30d");
    hullTopGrad.addColorStop(1, "#4d7c0f");
    ctx.fillStyle = hullTopGrad;
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-56, -42);
    ctx.lineTo(-42, -51);
    ctx.lineTo(54, -51);
    ctx.lineTo(66, -28);
    ctx.lineTo(44, -42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const hullSideGrad = ctx.createLinearGradient(0, -42, 0, -20);
    hullSideGrad.addColorStop(0, "#4d7c0f");
    hullSideGrad.addColorStop(1, "#1a2e05");
    ctx.fillStyle = hullSideGrad;
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-62, -22);
    ctx.lineTo(-56, -42);
    ctx.lineTo(44, -42);
    ctx.lineTo(66, -28);
    ctx.lineTo(62, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Heavy Beveled Reactive Side Armor Panels + Rear Engine Grille + LED Headlights
    for (let p = 0; p < 5; p++) {
      drawIsoBox(ctx, -52 + p * 21, -34, 18, 12, 3, 2, "#4d7c0f", "#84cc16", "#1a2e05", { stroke: "#1a2e05", lineWidth: 1.2 });
    }
    drawRoundedBox(ctx, -44, -49, 22, 6, 2, "#1e293b", "#090d16", 1.2); // Top Engine Deck Vents
    drawRoundedBox(ctx, 56, -33, 8, 5, 2, "#fef08a", "#090d16", 1.2); // Bright Headlight!

    // 3. 3D Angular Composite Turret (Sunlit Top Roof Deck + Shaded Side Armor + Swiss Cross Emblem!)
    ctx.fillStyle = "#65a30d";
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-30, -64);
    ctx.lineTo(-20, -72);
    ctx.lineTo(32, -72);
    ctx.lineTo(24, -64);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const turGrad = ctx.createLinearGradient(0, -64, 0, -42);
    turGrad.addColorStop(0, "#4d7c0f");
    turGrad.addColorStop(1, "#273e09");
    ctx.fillStyle = turGrad;
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-36, -42);
    ctx.lineTo(-30, -64);
    ctx.lineTo(24, -64);
    ctx.lineTo(36, -50);
    ctx.lineTo(28, -42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Specular Upper Turret Rim Highlight
    ctx.strokeStyle = "rgba(217, 249, 157, 0.55)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-29, -62.5);
    ctx.lineTo(23, -62.5);
    ctx.stroke();

    // Red-White Swiss Army Cross Insignia on Turret Side!
    drawRoundedBox(ctx, -18, -60, 16, 16, 2, "#dc2626", "#ffffff", 1.2);
    drawRect(ctx, -14.5, -53.5, 9, 3, "#ffffff");
    drawRect(ctx, -11.5, -56.5, 3, 9, "#ffffff");

    // Commander Cupola, Whip Antenna & Hero Helmet (when inside!)
    drawIsoCylinder(ctx, 3, -68, 10, 3.5, 6, "#365314", "#65a30d", "#1a2e05", "#4d7c0f", { shadow: false, lineWidth: 1.5 });
    if (!isParked) {
      drawRoundedBox(ctx, -1, -83, 11, 10, 4, f.skin || "#f4c29f", "#090d16", 1.3);
      drawRoundedBox(ctx, -3, -86, 15, 6, 3, "#365314", "#090d16", 1.2);
      drawRect(ctx, 4, -80, 5, 2.5, "#38bdf8"); // Tactical Visor!
    }
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-22, -70);
    ctx.lineTo(-28 + Math.sin(time * 0.02) * 3, -104);
    ctx.stroke();

    // 4. Cylindrically Shaded Aimable 120mm L/44 Smoothbore Cannon (Tracks Mouse Pitch + Firing Recoil!)
    const rawPitch = typeof f.tankBarrelPitch === "number" ? f.tankBarrelPitch : 0;
    const clampedPitch = Math.max(-0.42, Math.min(0.18, rawPitch));
    ctx.save();
    ctx.translate(22, -55);
    ctx.rotate(clampedPitch);
    const barGrad = ctx.createLinearGradient(0, -6, 0, 6);
    barGrad.addColorStop(0, "#a3e635");
    barGrad.addColorStop(0.35, "#4d7c0f");
    barGrad.addColorStop(1, "#1a2e05");
    // Thermal Sleeve + Bore Evacuator + Muzzle Reference Sensor
    drawRoundedBox(ctx, -2 - recoil, -5, 64, 10, 3, barGrad, "#090d16", 2.2);
    drawRoundedBox(ctx, 20 - recoil, -7, 16, 14, 4, "#365314", "#090d16", 1.8); // Bore Evacuator!
    drawRoundedBox(ctx, 58 - recoil, -6, 8, 12, 2, "#1e293b", "#090d16", 1.6); // Muzzle Tip

    // Explosive 120mm Muzzle Blast Flash on Fire!
    if (!isParked && (f.tankRecoil || 0) > 6) {
      ctx.fillStyle = "rgba(249, 115, 22, 0.85)";
      ctx.beginPath();
      ctx.moveTo(65 - recoil, -14);
      ctx.lineTo(106 - recoil, 0);
      ctx.lineTo(65 - recoil, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.moveTo(66 - recoil, -7);
      ctx.lineTo(88 - recoil, 0);
      ctx.lineTo(66 - recoil, 7);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Coaxial Machine Gun Muzzle Flash on [K]
    if (!isParked && f.state === "kick" && (f.stateTimer || 0) > 4) {
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.moveTo(36, -53);
      ctx.lineTo(58, -50);
      ctx.lineTo(36, -47);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();

    // Overhead Swiss Panzer 87 Armor Bar & Controls Tag
    const maxThp = Math.max(1, f.tankMaxHp || 650);
    const curThp = Math.max(0, Math.min(maxThp, f.tankHp !== undefined ? f.tankHp : maxThp));
    const tRatio = curThp / maxThp;
    const tBarCol = tRatio > 0.5 ? "#22c55e" : tRatio > 0.25 ? "#eab308" : "#ef4444";
    if (!isParked) {
      drawRoundedBox(ctx, sx - 104, sy - 118, 208, 30, 8, "rgba(15, 23, 42, 0.92)", "#4ade80", 1.8);
      drawCrispText(ctx, `🛡️ PANZER 87  ${curThp}/${maxThp} • [J] 120MM • [F] EXIT`, sx, sy - 103, {
        size: 9.5,
        align: "center",
        color: "#fde047",
        outline: null
      });
      drawRect(ctx, sx - 94, sy - 95, 188, 5, "#090d16");
      drawRect(ctx, sx - 94, sy - 95, Math.round(188 * tRatio), 5, tBarCol);
    }
  }

  // --- HD FIGHTER & MYTHIC HERO RENDERER: STREET, SKIING, LAKE SWIMMING & SKY PARAGLIDING! ---
  function drawFighter(ctx, f, camX, time, playerLevel = 1) {
    if (f.blinkHide) return;

    if (f.isPlayer && f.inTank && (f.tankHp || 0) > 0 && !f.isIllusion && !f._inDoorwayThreshold) {
      drawSwissPlayerTank(ctx, f, f.x - camX, f.z - (f.y || 0), f.z, time);
      return;
    }

    if (f.isPlayer && f.inFighterJet && !f.isIllusion && !f._inDoorwayThreshold) {
      drawSwissFighterJet(ctx, f, f.x - camX, f.z - (f.y || 0), f.z, time);
      return;
    }

    if (f.isPlayer && f.inRobot && (f.robotHp || 0) > 0 && !f.isIllusion && !f._inDoorwayThreshold) {
      drawZurichRobotMech(ctx, f, f.x - camX, f.z - (f.y || 0), f.z, time);
      return;
    }

    // 🚲🛴 STREET-MOUNTED PUBLIBIKE OR SWISS E-SCOOTER UNDERLAY (Hero sits on saddle / stands on deck)!
    const onBike = Boolean(f.isPlayer && f.microRide === "publibike" && !f.inWater && !f.isIllusion && !f._inDoorwayThreshold);
    const onScooter = Boolean(f.isPlayer && f.microRide === "escooter" && !f.inWater && !f.isIllusion && !f._inDoorwayThreshold);
    const rideLiftY = onBike ? 16 : onScooter ? 10 : 0;
    if (onBike || onScooter) {
      const mSx = f.x - camX;
      const mSy = f.z - (f.y || 0);
      const wheelSpin = time * 0.025;
      ctx.save();
      ctx.translate(mSx, mSy);
      ctx.scale(f.facing || 1, 1);
      if (onBike) {
        // Spinning PubliBike Spoked Wheels + Yellow Fenders + Cobalt-Blue Step-Through Frame & Saddle!
        for (const wx of [-28, 30]) {
          ctx.beginPath();
          ctx.arc(wx, -15, 14, 0, Math.PI * 2);
          ctx.strokeStyle = "#090d16";
          ctx.lineWidth = 4;
          ctx.stroke();
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 1.3;
          for (let s = 0; s < 3; s++) {
            const a = wheelSpin + (s * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(wx - Math.cos(a) * 11, -15 - Math.sin(a) * 11);
            ctx.lineTo(wx + Math.cos(a) * 11, -15 + Math.sin(a) * 11);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(wx, -15, 16.5, Math.PI * 1.08, Math.PI * 1.92);
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2.8;
          ctx.stroke();
        }
        ctx.strokeStyle = "#005bbb";
        ctx.lineWidth = 4.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-28, -15);
        ctx.lineTo(-2, -15);
        ctx.lineTo(-13, -38);
        ctx.moveTo(-2, -15);
        ctx.lineTo(21, -34);
        ctx.lineTo(30, -15);
        ctx.stroke();
        drawRoundedBox(ctx, 2, -29, 14, 6, 2, "#fde047", "#090d16", 1.2); // Yellow E-Battery
        drawRoundedBox(ctx, -21, -41, 16, 5, 2.5, "#1e293b", "#090d16", 1.2); // Saddle under hero!
      } else {
        // Sleek Teal & Coral Swiss E-Scooter Wheels & Low Battery Deck under hero's boots!
        for (const wx of [-22, 24]) {
          ctx.beginPath();
          ctx.arc(wx, -8, 7.5, 0, Math.PI * 2);
          ctx.fillStyle = "#090d16";
          ctx.fill();
          ctx.strokeStyle = "#2dd4bf";
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }
        drawRoundedBox(ctx, -23, -13, 48, 6, 3, "#0d9488", "#090d16", 1.6);
        drawRect(ctx, -15, -14.5, 30, 2, "#fb7185");
      }
      ctx.restore();

      const maxMhp = Math.max(1, f.microMaxHp || (onBike ? 65 : 45));
      const curMhp = Math.max(1, Math.min(maxMhp, f.microHp || maxMhp));
      const mRatio = curMhp / maxMhp;
      const mBarCol = mRatio > 0.5 ? "#22c55e" : mRatio > 0.25 ? "#eab308" : "#ef4444";
      drawRoundedBox(ctx, mSx - 78, mSy - 128, 156, 28, 7, onBike ? "#005bbb" : "#0f766e", "#fde047", 1.6);
      drawCrispText(ctx, `${onBike ? "🚲 PUBLIBIKE" : "🛴 E-SCOOTER"} ${curMhp}/${maxMhp} • [G] OFF`, mSx, mSy - 114, {
        size: 10,
        align: "center",
        color: "#ffffff",
        outline: null
      });
      drawRect(ctx, mSx - 70, mSy - 107, 140, 4, "#090d16");
      drawRect(ctx, mSx - 70, mSy - 107, Math.max(4, Math.round(140 * mRatio)), 4, mBarCol);
      if (mRatio <= 0.4) {
        // Low-HP battered bike sparks!
        const spX = mSx + Math.sin(time * 0.05) * 14;
        drawRoundedBox(ctx, spX - 2.5, mSy - 24 - ((time * 0.08) % 14), 5, 5, 2.5, "#fde047", "#ef4444", 1);
      }
    }

    const ultActive = Boolean(
      (f.isPlayer && (f.ultTimer > 0 || f.demonTimer > 0)) ||
        (!f.isPlayer && (f.enemyAvatarTimer > 0 || f.enemyBladestormTimer > 0))
    );
    const isDemon = Boolean(f.isPlayer && (f.demonTimer > 0 || (f.ultTimer > 0 && f.ultKind === "ult_metamorphosis")));
    const isAvatar = Boolean((f.isPlayer && f.ultTimer > 0 && f.ultKind === "ult_avatar") || (!f.isPlayer && f.enemyAvatarTimer > 0));
    const isBladestorm = Boolean((f.isPlayer && f.ultTimer > 0 && f.ultKind === "ult_bladestorm") || (!f.isPlayer && f.enemyBladestormTimer > 0));
    const isVengeance = Boolean(f.isPlayer && f.ultTimer > 0 && f.ultKind === "ult_vengeance");
    const hs = f.heroStyle || "";

    const sizeMult = isAvatar ? 1.38 : isDemon || isVengeance ? 1.28 : hs === "tauren" || hs === "cryptlord" ? 1.14 : 1;
    const depthPersp = !f._inDoorwayThreshold ? getDepthPerspectiveScale(f.z) : 1.0;
    const unit = 2.45 * (f.scale || 1) * sizeMult * depthPersp;
    const sx = f.x - camX;
    const groundY = f.z;
    const sy = f.z - f.y - rideLiftY;

    // Shadow Hunter HEX: Enemy temporarily turned into a green hopping Frog!
    if (!f.isPlayer && f.hexTimer > 0 && f.hp > 0) {
      const hop = Math.abs(Math.sin(time * 0.015)) * 8;
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.beginPath();
      ctx.ellipse(sx, groundY - 2, 16, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      drawRoundedBox(ctx, sx - 15, sy - 22 - hop, 30, 20, 9, "#22c55e", "#090d16", 2);
      drawRoundedBox(ctx, sx - 10, sy - 28 - hop, 8, 8, 4, "#fef08a", "#090d16", 1.5);
      drawRoundedBox(ctx, sx + 2, sy - 28 - hop, 8, 8, 4, "#fef08a", "#090d16", 1.5);
      drawRect(ctx, sx - 7, sy - 25 - hop, 3, 3, "#090d16");
      drawRect(ctx, sx + 5, sy - 25 - hop, 3, 3, "#090d16");
      drawEnemyHeader(ctx, f, sx, sy - 42, playerLevel);
      return;
    }

    // MOTORCYCLE GANG ENEMIES (Roaring V-Twin Choppers & Nitro Road Captains)!
    if (!f.isPlayer && f.isMotoGang) {
      drawMotorcycleGangEnemy(ctx, f, sx, sy, groundY, unit, time, playerLevel);
      return;
    }

    // NON-HUMAN BEAST & CREATURE ENEMIES (Bats, Dogs, Wolves, Bears, Robo-Dogs, Boars, Swans, Sharks)!
    if (!f.isPlayer && f.isBeast) {
      drawBeastEnemy(ctx, f, sx, sy, groundY, unit, time, playerLevel);
      return;
    }

    // Enemy Tactical Squad Buff / Combo Rush Ring!
    if (!f.isPlayer && ((f.allyBuffTimer || 0) > 0 || (f.collabRushTimer || 0) > 0) && f.hp > 0) {
      ctx.save();
      ctx.strokeStyle = (f.allyBuffTimer || 0) > 0 ? "#fb923c" : "#f43f5e";
      ctx.lineWidth = 2.2;
      if (ctx.setLineDash) ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.ellipse(sx, groundY - 2, 29 + Math.sin(time * 0.02) * 3, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Hero Ultimate & Invulnerability Ground Aura!
    if (ultActive || f.invulnShieldTimer > 0) {
      const pulse = Math.sin(time * 0.014) * 6;
      const auraCol = isDemon
        ? "rgba(147, 51, 234, 0.36)"
        : isAvatar
        ? "rgba(148, 163, 184, 0.42)"
        : f.invulnShieldTimer > 0
        ? "rgba(250, 204, 21, 0.38)"
        : "rgba(56, 189, 248, 0.32)";
      ctx.fillStyle = auraCol;
      ctx.beginPath();
      ctx.ellipse(sx, groundY - 2, 44 + pulse, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = f.invulnShieldTimer > 0 ? "#fde047" : f.accent || "#4ade80";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Evasion / Wind Walk Afterimage!
    if (f.evasionBuffTimer > 0 || f.windWalkTimer > 0) {
      ctx.save();
      ctx.globalAlpha = f.windWalkTimer > 0 ? 0.45 : 0.35;
      drawRoundedBox(ctx, sx - f.facing * 26 - 14, sy - 76, 28, 70, 8, f.accent || "#38bdf8", "#e0f2fe", 1.5);
      ctx.restore();
    }

    // 1. SWIMMING IN LAKE/RIVER MODE (Only when in water at surface y <= 4 and NOT Hydroflying!)
    if (f.inWater && !f.isHydroflying && f.y <= 4) {
      const swimBob = Math.sin(time * 0.008 + (f.id || 0)) * 3;
      ctx.strokeStyle = "rgba(224, 242, 254, 0.85)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(sx, groundY + 2, 34 + Math.sin(time * 0.01) * 5, 9, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.translate(sx, sy + 18 + swimBob);
      ctx.scale(f.facing * unit, unit);

      if (f.style === "diver") {
        drawRoundedBox(ctx, -11, -18, 5, 11, 2, "#facc15", "#090d16", 1);
        drawRect(ctx, -6, -33, 2, 14, "#fde047");
      }

      drawRoundedBox(ctx, -7.5, -18, 15, 11, 2, f.isPlayer ? "#0284c7" : f.shirt, "#090d16", 1);
      const headY = -32;
      drawRoundedBox(ctx, -7.5, headY, 15.5, 14.5, 2, f.skin, "#090d16", 1);
      drawRoundedBox(ctx, -8, headY - 3, 16, 5.5, 1.5, f.isPlayer ? "#dc2626" : f.hair, "#090d16", 0.8);
      drawRoundedBox(ctx, -1, headY + 3.5, 9.5, 4.5, 1.5, f.style === "diver" ? "#4ade80" : "#38bdf8", "#090d16", 1);

      if (f.state === "punch" || f.state === "kick") {
        drawRoundedBox(ctx, 4, -17, 15, 5.5, 1.5, f.skin, "#090d16", 1);
        drawRoundedBox(ctx, 16, -21, 8, 12, 3, "#bae6fd");
      } else {
        const strokeX = Math.sin(time * 0.015) * 5;
        drawRoundedBox(ctx, 2 + strokeX, -13, 9, 4.5, 1.5, f.skin, "#090d16", 0.8);
      }
      ctx.restore();
      drawRoundedBox(ctx, sx - 28, groundY - 4, 56, 10, 5, "rgba(14, 165, 233, 0.72)");

      if (!f.isPlayer && f.hp > 0) drawEnemyHeader(ctx, f, sx, sy - 64, playerLevel);
      return;
    }

    // 3D Directional Cast Shadow + Crisp Contact AO + Classic Warcraft III / 热血传奇 Tactical Ground Ring!
    const shadowY = groundY - (f.supportY || 0) - 1;
    const shRadX = (f.onSkis ? 34 : f.isParagliding ? 18 : 23) * (f.scale || 1) * depthPersp;
    const shRadY = 6.2 * (f.scale || 1) * depthPersp;
    const airHeight = Math.max(0, (f.y || 0) - (f.supportY || 0));
    drawUnitShadow3D(ctx, sx, shadowY, shRadX, shRadY, airHeight, {
      contactAlpha: f.isParagliding ? 0.16 : 0.44
    });
    const minRingZ = isIso45View() ? 410 : 440;
    if (f.isPlayer && !f.isIllusion && !f._inDoorwayThreshold && !f.isParagliding && f.state !== "ko" && f.z >= minRingZ) {
      drawGroundTacticalRing(ctx, sx, shadowY, shRadX * 1.18, shRadY * 1.24, f.accent || "#4ade80", {
        facing: f.facing || 1,
        time,
        showChevron: true
      });
    } else if (!f.isPlayer && (f.isBoss || f.isElite || f.isSceneLeader) && f.state !== "ko" && f.hp > 0 && f.z >= minRingZ) {
      drawGroundTacticalRing(
        ctx,
        sx,
        shadowY,
        shRadX * (f.isSceneLeader ? 1.28 : 1.20),
        shRadY * (f.isSceneLeader ? 1.32 : 1.24),
        f.isSceneLeader ? (f.leaderAura || "#facc15") : "#ef4444",
        {
          isBoss: true,
          time,
          facing: f.facing || -1
        }
      );
    } else if (!f.isPlayer && isIso45View() && f.state !== "ko" && f.hp > 0 && f.z >= minRingZ && !f.isAerial) {
      drawGroundTacticalRing(ctx, sx, shadowY, shRadX * 1.06, shRadY * 1.12, "#ef4444", {
        subtle: true,
        facing: f.facing || -1
      });
    }

    // 1b. RIVER, LAKE & STREET HYDROFLYING RIG (Over water: Surface Pump + Hose + Twin Water Columns; On street: Dorsal Tank + Mist Thrusters!)
    if (f.isHydroflying && f.state !== "ko" && !f._inDoorwayThreshold) {
      const overWater = Boolean(f.inWater || !f.isPlayer);
      const pumpX = sx - (f.facing || 1) * 28;
      const foamR = 26 + Math.sin(time * 0.02 + (f.id || 0)) * 5;

      // Churning Surface Foam / Street Mist Ring
      ctx.strokeStyle = overWater ? "rgba(224, 242, 254, 0.92)" : "rgba(125, 211, 252, 0.72)";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(sx, groundY + 1, overWater ? foamR : 22 + Math.sin(time * 0.03) * 4, 7, 0, 0, Math.PI * 2);
      ctx.stroke();

      if (overWater) {
        // Tow-Pump Unit on River/Lake Surface + High-Pressure Supply Hose
        drawRoundedBox(ctx, pumpX - 16, groundY - 6, 32, 11, 5, f.isPlayer ? "#dc2626" : "#f97316", "#ffffff", 1.8);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(pumpX, groundY - 2);
        ctx.quadraticCurveTo(sx - (f.facing || 1) * 34, (groundY + sy) * 0.52, sx, sy + 2);
        ctx.stroke();
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 1.8;
        ctx.stroke();
      } else {
        // Dorsal Swiss Pressurized Hydro-Tank Backpack when hovering over the street!
        const backX = sx - (f.facing || 1) * 15;
        drawRoundedBox(ctx, backX - 6, sy - 58, 12, 24, 4, "#0284c7", "#e0f2fe", 1.5);
        drawRect(ctx, backX - 4, sy - 50, 8, 5, "#fde047");
      }

      // Twin Pressurized White-Cyan Water Jet Columns Blasting Down!
      const jetHeight = Math.max(12, groundY - sy);
      for (const jx of [-10, 10]) {
        const spread = Math.sin(time * 0.04 + jx) * 2.5;
        ctx.fillStyle = overWater ? "rgba(56, 189, 248, 0.58)" : "rgba(56, 189, 248, 0.42)";
        ctx.beginPath();
        ctx.moveTo(sx + jx - 4, sy + 2);
        ctx.lineTo(sx + jx - 10 + spread, groundY + 2);
        ctx.lineTo(sx + jx + 10 + spread, groundY + 2);
        ctx.lineTo(sx + jx + 4, sy + 2);
        ctx.closePath();
        ctx.fill();

        // Bright White Pressurized Inner Core Stream
        ctx.fillStyle = "rgba(240, 249, 255, 0.92)";
        ctx.beginPath();
        ctx.moveTo(sx + jx - 2, sy + 2);
        ctx.lineTo(sx + jx - 4.5 - spread * 0.5, groundY + 1);
        ctx.lineTo(sx + jx + 4.5 - spread * 0.5, groundY + 1);
        ctx.lineTo(sx + jx + 2, sy + 2);
        ctx.closePath();
        ctx.fill();
      }

      // Cascading Spray Droplets Along the Water Columns
      ctx.fillStyle = "#ffffff";
      for (let d = 0; d < 5; d++) {
        const prog = ((time * 0.012 + d * 0.2) % 1);
        const dy = sy + 6 + prog * (jetHeight - 6);
        const dx = sx + (d % 2 === 0 ? -13 : 13) + Math.sin(time * 0.03 + d) * 4;
        ctx.beginPath();
        ctx.arc(dx, dy, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Carbon-Neon Hydro-Flyboard Deck & Jet Boots Under Feet
      drawRoundedBox(
        ctx,
        sx - 22,
        sy - 3,
        44,
        7,
        3,
        f.isPlayer ? "#06b6d4" : "#f97316",
        "#ffffff",
        2
      );
      if (f.isPlayer && !f.isIllusion) {
        drawRoundedBox(ctx, sx - 64, sy - 108, 128, 18, 6, "#0369a1", "#7dd3fc", 1.4);
        drawCrispText(ctx, "🌊 HYDROFLY • [H] MODE", sx, sy - 95, {
          size: 10,
          align: "center",
          color: "#ffffff",
          outline: null
        });
      }
    }

    // 2. PARAGLIDER WING CANOPY BILLOWING OVERHEAD!
    if (f.isParagliding && f.state !== "ko" && !f._inDoorwayThreshold) {
      const sway = Math.sin(time * 0.006 + (f.id || 0)) * 5;
      const wingY = sy - 168 + sway * 0.4;
      const wingMain = f.isPlayer ? "#dc2626" : "#f97316";
      const wingStripe = f.isPlayer ? "#ffffff" : "#0f172a";

      // Kevlar Suspension Lines from harness to canopy
      ctx.strokeStyle = "rgba(226, 232, 240, 0.8)";
      ctx.lineWidth = 1.5;
      for (const lx of [-58, -32, 32, 58]) {
        ctx.beginPath();
        ctx.moveTo(sx + lx + sway, wingY + 18);
        ctx.lineTo(sx + (lx > 0 ? 12 : -12), sy - 58);
        ctx.stroke();
      }

      // Curved Elliptical Paraglider Canopy
      ctx.save();
      ctx.translate(sx + sway, wingY);
      ctx.beginPath();
      ctx.ellipse(0, 14, 76, 26, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fillStyle = wingMain;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#090d16";
      ctx.stroke();

      // Center Swiss / Racing Stripe on Canopy
      drawRect(ctx, -18, -8, 36, 20, wingStripe);
      if (f.isPlayer) {
        drawRect(ctx, -8, -2, 16, 5, "#dc2626");
        drawRect(ctx, -2.5, -7.5, 5, 16, "#dc2626");
      }
      ctx.restore();
      if (f.isPlayer && !f.isIllusion) {
        drawRoundedBox(ctx, sx - 66, sy - 108, 132, 18, 6, "#991b1b", "#fde047", 1.4);
        drawCrispText(ctx, "🪂 PARAGLIDE • [P] OFF", sx, sy - 95, {
          size: 10,
          align: "center",
          color: "#ffffff",
          outline: null
        });
      }
    }

    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(f.facing * unit, unit);

    if (f.state === "jumpkick" && f.acroSpin) {
      ctx.translate(0, -18);
      ctx.rotate(time * 0.03);
      ctx.translate(0, 18);
    }

    if (f.state === "down" || f.state === "ko") {
      const airH = Math.max(0, (f.y || 0) - (f.supportY || 0));
      const inkC = "#0c111b";
      if (airH > 6) {
        // Grounded Upright Knockback Recoil (ZERO Upside-Down Flipping or Somersault Spin!)
        const leanBack = -Math.min(0.26, 0.14 + airH * 0.004);
        ctx.translate(0, -18);
        ctx.rotate(leanBack);
        ctx.translate(0, 18);
        // Subtle Motion Dust Streaks Behind
        ctx.strokeStyle = "rgba(226, 232, 240, 0.42)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-12, -28); ctx.lineTo(-22, -28);
        ctx.moveTo(-10, -16); ctx.lineTo(-19, -15);
        ctx.stroke();
        // Broader Athletic Staggered Legs & Boots (Staying Upright!)
        ctx.strokeStyle = inkC; ctx.lineWidth = 6.6; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(-4, -20); ctx.lineTo(-6, -10); ctx.lineTo(-3, -2); ctx.stroke();
        ctx.strokeStyle = f.pants || "#1e293b"; ctx.lineWidth = 4.6; ctx.stroke();
        ctx.strokeStyle = inkC; ctx.lineWidth = 6.6;
        ctx.beginPath(); ctx.moveTo(4, -20); ctx.lineTo(7, -11); ctx.lineTo(6, -3); ctx.stroke();
        ctx.strokeStyle = f.pants || "#1e293b"; ctx.lineWidth = 4.6; ctx.stroke();
        // Broader Athletic Torso Leaning Slightly Back
        ctx.fillStyle = f.shirt || "#dc2626"; ctx.strokeStyle = inkC; ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.moveTo(-8.4, -35); ctx.lineTo(8.4, -35); ctx.lineTo(6.4, -19.5); ctx.lineTo(-6.4, -19.5);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Bracing Arms
        ctx.strokeStyle = inkC; ctx.lineWidth = 5.0;
        ctx.beginPath(); ctx.moveTo(-7, -33); ctx.lineTo(-12, -26); ctx.lineTo(-10, -20); ctx.stroke();
        ctx.strokeStyle = f.skin || "#f4c29f"; ctx.lineWidth = 3.2; ctx.stroke();
        ctx.strokeStyle = inkC; ctx.lineWidth = 5.0;
        ctx.beginPath(); ctx.moveTo(7, -33); ctx.lineTo(13, -28); ctx.lineTo(11, -22); ctx.stroke();
        ctx.strokeStyle = f.skin || "#f4c29f"; ctx.lineWidth = 3.2; ctx.stroke();
        // Broader Sculpted Head Staying Upright with Gritty Impact Grimace!
        ctx.fillStyle = f.skin || "#f4c29f"; ctx.strokeStyle = inkC; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.ellipse(0, -42.5, 5.1, 4.9, -0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = f.hair || "#111827";
        ctx.beginPath(); ctx.arc(0, -44.2, 4.9, Math.PI * 0.95, Math.PI * 2.08); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = inkC; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(0.8, -43.2); ctx.lineTo(3.4, -42.4); ctx.lineTo(1.2, -41.4); ctx.stroke();
        ctx.fillStyle = "#7f1d1d"; ctx.fillRect(1.6, -40.2, 2.2, 1.2);
      } else {
        // Grounded Realistic Fallen Human Pose (Broader Athletic Proportions!)
        const sqX = typeof f.squashX === "number" ? Math.max(0.94, Math.min(1.06, f.squashX)) : 1.0;
        const sqY = typeof f.squashY === "number" ? Math.max(0.94, Math.min(1.06, f.squashY)) : 1.0;
        ctx.scale(sqX, sqY);
        ctx.translate(-8, -4.5);
        // Solid Athletic Legs + Combat Boots
        drawRoundedBox(ctx, -16, -2.0, 17, 6.2, 1.8, f.pants || "#1e293b", inkC, 0.95);
        drawRoundedBox(ctx, -19.5, -2.4, 5.0, 6.4, 1.2, "#111827", inkC, 0.9);
        // Broader Athletic Torso + Belt + Arm
        drawRoundedBox(ctx, 0, -4.0, 15.0, 8.8, 1.8, f.shirt || "#dc2626", inkC, 0.95);
        drawRect(ctx, 2.5, -3.8, 2.4, 8.4, f.beltColor || "#111827");
        drawRoundedBox(ctx, 3.5, 3.2, 11.5, 3.6, 1.2, f.skin || "#f4c29f", inkC, 0.8);
        // Proportional Sculpted Anime Head + Eyes Closed
        ctx.fillStyle = f.skin || "#f4c29f"; ctx.strokeStyle = inkC; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.ellipse(19.5, -0.2, 5.2, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = f.hair || "#111827";
        ctx.beginPath(); ctx.arc(21.2, -1.6, 4.2, -1.0, Math.PI * 0.72); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = inkC; ctx.lineWidth = 0.85;
        ctx.beginPath(); ctx.moveTo(16.8, -0.8); ctx.lineTo(19.4, -0.2); ctx.moveTo(17.5, 1.8); ctx.lineTo(19.6, 1.8); ctx.stroke();
      }
      ctx.restore();
      drawHitImpactFlash(ctx, f, sx, sy, unit, time);
      return;
    }

    // Skis
    if (f.onSkis) {
      const skiCol = f.isPlayer ? "#dc2626" : "#38bdf8";
      drawRoundedBox(ctx, -18, -3.5, 34, 2.5, 1, "#991b1b", "#090d16", 0.8);
      drawRoundedBox(ctx, -16, -1.5, 35, 3, 1, skiCol, "#090d16", 1);
      ctx.beginPath();
      ctx.moveTo(18, -1.5);
      ctx.lineTo(24, -6.5);
      ctx.lineTo(25, -4);
      ctx.lineTo(19, 1.5);
      ctx.closePath();
      ctx.fillStyle = "#fde047";
      ctx.fill();
    }

    const walkCycle = f._forcePortalWalk
      ? Math.sin(time * 0.014)
      : onScooter
      ? 0
      : onBike
      ? Math.sin(time * (f.state === "walk" || f.state === "run" ? 0.022 : 0.012))
      : !f.onSkis && !f.isParagliding && (f.state === "walk" || f.state === "run")
      ? Math.sin(time * (f.state === "run" ? 0.0102 : 0.0066) + (f.id || 0))
      : 0;
    const legOffset = walkCycle * 4.2;
    const bob = f._forcePortalWalk
      ? Math.abs(walkCycle * 1.2)
      : onBike || onScooter
      ? 0.4
      : f.onSkis || f.isParagliding
      ? 0.6
      : Math.abs(walkCycle * (f.state === "run" ? 1.5 : 0.95));

    // UNIFIED ACTION-MOVIE 3-PHASE KINETIC RIG TRANSFORM (Applies cleanly to ALL 26 Heroes & ALL Enemy Archetypes!)
    const pose = computeFighterActionPose(f, time);
    if (!onBike && !onScooter && !f.onSkis && !f.isParagliding && !f.isHydroflying && !f.onLadder) {
      ctx.translate(pose.offsetX, pose.offsetY);
      if (pose.leanRad !== 0) ctx.rotate(pose.leanRad);
      if (pose.shearX !== 0) ctx.transform(1, 0, -pose.shearX, 1, 0, 0);
      if (pose.scaleX !== 1 || pose.scaleY !== 1) ctx.scale(pose.scaleX, pose.scaleY);
    }

    // Shared Enemy Overlay Helper: guarantees saveDepth === 0 + action-movie slash arcs, telegraph glints & impact flashes!
    const finishEnemyDraw = (hdrOffY) => {
      ctx.restore();
      drawAttackSlashArc(ctx, f, sx, sy, unit, time);
      drawEnemyTelegraphGlint(ctx, f, sx, sy, unit, time);
      drawHitImpactFlash(ctx, f, sx, sy, unit, time);
      if (f.hp > 0) drawEnemyHeader(ctx, f, sx, sy - hdrOffY, playerLevel);
    };

    // ALL 26 PLAYABLE HEROES (AND MIRROR IMAGE CLONES!) RENDER AS DISTINCT MYTHIC HEROES WITH ACTION-MOVIE KINEMATICS!
    if (f.isPlayer && f.heroStyle) {
      // Blademaster Wind Walk: Semi-transparent stealth + swift wind streaks!
      if ((f.windWalkTimer || 0) > 0) {
        ctx.globalAlpha = 0.44;
      } else if (f.isIllusion) {
        ctx.globalAlpha = 0.78;
      }
      if (typeof f._portalAlpha === "number" && f._portalAlpha < 1) {
        ctx.globalAlpha *= Math.max(0, f._portalAlpha);
      }
      if (isBladestorm) {
        ctx.translate(0, -18);
        ctx.rotate((time * 0.045) % (Math.PI * 2));
        ctx.translate(0, 18);
      }
      if (f.cantonCode && !isDemon && !isAvatar) {
        drawCantonFlagBackCape(ctx, f, walkCycle, bob, time);
      }
      drawMythicHeroBody(ctx, f, walkCycle, bob, time, isDemon, isAvatar, isVengeance, pose);
      if (f.cantonCode && !isDemon && !isAvatar) {
        drawCantonFlagSurcoat(ctx, f, walkCycle, bob, time);
      }
      ctx.restore();

      // Foreground PubliBike / Swiss E-Scooter Handlebars, Basket, Pedaling Crank & Rider Steering Arm!
      if (onBike || onScooter) {
        const mSy = f.z - (f.y || 0);
        const pedalA = time * 0.025;
        ctx.save();
        ctx.translate(sx, mSy);
        ctx.scale(f.facing || 1, 1);
        if (onBike) {
          // Revolving Front Pedal Crank & Rider Boot at Bottom Bracket (-2, -15)
          const px = -2 + Math.cos(pedalA) * 8;
          const py = -15 + Math.sin(pedalA) * 8;
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(-2, -15);
          ctx.lineTo(px, py);
          ctx.stroke();
          drawRoundedBox(ctx, px - 4.5, py - 2.5, 9, 4.5, 1.5, "#1e293b", "#fde047", 1);

          // Extended Hero Steering Arm Gripping PubliBike Handlebars (18, -50)
          if (f.state !== "punch" && f.state !== "kick") {
            ctx.strokeStyle = "#090d16";
            ctx.lineWidth = 6;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(2, -56);
            ctx.lineTo(17, -49);
            ctx.stroke();
            ctx.strokeStyle = f.shirt || f.accent || "#dc2626";
            ctx.lineWidth = 3.8;
            ctx.beginPath();
            ctx.moveTo(2, -56);
            ctx.lineTo(17, -49);
            ctx.stroke();
          }

          // Handlebar Stem, Grip & Iconic Cobalt-Blue/Yellow Front PubliBike Basket!
          ctx.strokeStyle = "#005bbb";
          ctx.lineWidth = 4.2;
          ctx.beginPath();
          ctx.moveTo(21, -34);
          ctx.lineTo(18, -50);
          ctx.stroke();
          drawRoundedBox(ctx, 13, -53, 9, 4.5, 2, "#0f172a", "#fde047", 1);
          drawRoundedBox(ctx, 22, -48, 13, 11, 2.5, "#005bbb", "#fde047", 1.4);
        } else {
          // Extended Hero Steering Arm Gripping E-Scooter T-Bar (16, -50)
          if (f.state !== "punch" && f.state !== "kick") {
            ctx.strokeStyle = "#090d16";
            ctx.lineWidth = 6;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(2, -52);
            ctx.lineTo(15, -49);
            ctx.stroke();
            ctx.strokeStyle = f.shirt || f.accent || "#0d9488";
            ctx.lineWidth = 3.8;
            ctx.beginPath();
            ctx.moveTo(2, -52);
            ctx.lineTo(15, -49);
            ctx.stroke();
          }
          // Angled E-Scooter T-Bar Steering Column, Coral Grip & Bright LED Headlight!
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 3.8;
          ctx.beginPath();
          ctx.moveTo(21, -12);
          ctx.lineTo(16, -50);
          ctx.stroke();
          drawRoundedBox(ctx, 10, -53, 11, 4.5, 2, "#fb7185", "#090d16", 1.1);
          drawRoundedBox(ctx, 19, -43, 6, 5, 2, "#fef08a");
        }
        ctx.restore();
      }

      drawAttackSlashArc(ctx, f, sx, sy, unit, time);
      drawHitImpactFlash(ctx, f, sx, sy, unit, time);

      // EQUIPPED SWISS WATCH ON CHARACTER'S WRIST + CHRONOMETER SPEED STREAKS!
      if (f.isPlayer && f.equippedWatch && !f.isIllusion && !(f._portalAlpha < 0.25)) {
        const wSpec = (window.ZCR && window.ZCR.getWatchSpec && window.ZCR.getWatchSpec(f.equippedWatch)) || {
          caseColor: "#facc15",
          dialColor: "#065f46",
          accentColor: "#fef08a",
          strapColor: "#ca8a04",
          speedBonus: 0.2
        };
        const wFace = f.facing || 1;
        const wristBob = Math.sin(time * 0.018) * 1.8;
        const wx = sx + wFace * (f.state === "punch" ? 26 : 13);
        const wy = sy - (onBike || onScooter ? 50 : 38) + wristBob;

        ctx.save();
        // Chronometer Speed-Trail Ticks when moving with a Swiss Watch!
        if (Math.abs(f.vx || 0) > 0.6 || Math.abs(f.vz || 0) > 0.5 || f.state === "walk" || f.state === "run") {
          ctx.strokeStyle = wSpec.caseColor || "#fde047";
          ctx.lineWidth = 2.2;
          ctx.globalAlpha = 0.72;
          for (let ti = 0; ti < 3; ti++) {
            const tx = sx - wFace * (20 + ti * 13 + ((time * 0.16) % 10));
            const ty = sy - 10 - ti * 14;
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(tx - wFace * 14, ty);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }

        // Leather/Gold Watch Strap + Precision Bezel + Rotating Swiss Second Hand
        drawRoundedBox(ctx, wx - 4.5, wy - 7.5, 9, 15, 2, wSpec.strapColor, "#090d16", 1.1);
        ctx.beginPath();
        ctx.arc(wx, wy, 6.2, 0, Math.PI * 2);
        ctx.fillStyle = wSpec.caseColor;
        ctx.fill();
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = "#090d16";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(wx, wy, 4.3, 0, Math.PI * 2);
        ctx.fillStyle = wSpec.dialColor;
        ctx.fill();

        const secAng = (time * 0.012) % (Math.PI * 2);
        ctx.strokeStyle = wSpec.accentColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx + Math.cos(secAng) * 3.8, wy + Math.sin(secAng) * 3.8);
        ctx.stroke();

        // Periodic Sapphire-Crystal Glint Sparkle!
        const glint = Math.max(0, Math.sin(time * 0.01));
        if (glint > 0.55) {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(wx + 5, wy - 8);
          ctx.lineTo(wx + 5, wy - 2);
          ctx.moveTo(wx + 2, wy - 5);
          ctx.lineTo(wx + 8, wy - 5);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Street Swimsuit Mode Overlay & Badge (when player mounted Swimsuit via [H] on dry land!)
      if (f.isPlayer && f.waterGearMode === "swim" && !f.inWater && !f.isIllusion) {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.scale(f.facing || 1, 1);
        // Swiss Red/White Badi Swim Trunks & Aqua Swim Goggles on Forehead!
        drawRoundedBox(ctx, -14, -36, 28, 12, 4, "#dc2626", "#ffffff", 1.4);
        drawRect(ctx, -3, -34, 6, 2, "#ffffff");
        drawRect(ctx, -1, -36, 2, 6, "#ffffff");
        drawRoundedBox(ctx, -2, -82, 18, 7, 3, "#38bdf8", "#090d16", 1.3);
        ctx.restore();
        drawRoundedBox(ctx, sx - 64, sy - 108, 128, 18, 6, "#0284c7", "#fde047", 1.4);
        drawCrispText(ctx, "🏊 SWIMSUIT • [H] OFF", sx, sy - 95, {
          size: 10,
          align: "center",
          color: "#ffffff",
          outline: null
        });
      }

      // 🎅 FESTIVE CHRISTMAS SANTA HAT ON HEROES (Follows Hero Action Lean & Lunge Cleanly — Never Detaches!)
      const holHatOn =
        f.isPlayer &&
        !f.isIllusion &&
        !f._inDoorwayThreshold &&
        !isDemon &&
        !isAvatar &&
        !isVengeance &&
        f.state !== "down" &&
        f.state !== "ko" &&
        window.ZCR &&
        window.ZCR.isHolidayMode &&
        window.ZCR.isHolidayMode();
      if (holHatOn) {
        const isMountedHero = ["archmage", "farseer", "dk", "potm", "keeper"].includes(f.heroStyle);
        const headLocalH = isMountedHero && !onBike && !onScooter ? 42 : f.heroStyle === "mk" ? 34 : 39;
        const faceDir = f.facing || 1;
        const poseActive = !onBike && !onScooter && !f.onSkis && !f.isParagliding && !f.isHydroflying && !f.onLadder;
        const hatShiftX = poseActive
          ? faceDir * (pose.offsetX + Math.sin(pose.leanRad) * headLocalH + pose.shearX * headLocalH) * unit
          : 0;
        const hatShiftY = poseActive ? pose.offsetY * unit : 0;
        const hatTopY = sy - (isMountedHero && !onBike && !onScooter ? 104 : f.heroStyle === "mk" ? 84 : 96) * (f.scale || 1) + hatShiftY;
        const hatSway = Math.sin(time * 0.008 + (f.id || 0)) * 2.2;
        ctx.save();
        ctx.translate(sx + hatShiftX, hatTopY);
        ctx.scale(faceDir * (f.scale || 1), f.scale || 1);
        if (poseActive && pose.leanRad) ctx.rotate(pose.leanRad * 0.85);
        // Crimson Tilted Santa Cap
        ctx.fillStyle = "#dc2626";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-12, 2);
        ctx.quadraticCurveTo(-2, -16, 13, -10 + hatSway * 0.4);
        ctx.quadraticCurveTo(18, -5 + hatSway * 0.6, 17, 3 + hatSway);
        ctx.lineTo(9, -3);
        ctx.lineTo(12, 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Fluffy White Fur Brim & Swaying Pom-Pom!
        drawRoundedBox(ctx, -13.5, 0, 27, 6.2, 3, "#ffffff", "#cbd5e1", 1.2);
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(17.5, 4 + hatSway, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if ((f.windWalkTimer || 0) > 0) {
        ctx.save();
        ctx.strokeStyle = "rgba(224, 242, 254, 0.75)";
        ctx.lineWidth = 2.5;
        for (let w = 0; w < 3; w++) {
          const wy = sy - 20 - w * 20;
          const wx = sx - f.facing * (18 + ((time * 0.18 + w * 14) % 28));
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.lineTo(wx - f.facing * 26, wy);
          ctx.stroke();
        }
        ctx.restore();
      }
      if ((f.immolationTimer || 0) > 0 || (f.ultKind === "immolation_aura" && (f.ultTimer || 0) > 0)) {
        ctx.save();
        for (let fi = 0; fi < 6; fi++) {
          const ang = time * 0.012 + (fi * Math.PI) / 3;
          const fx = sx + Math.cos(ang) * 34;
          const fy = sy - 12 + Math.sin(ang) * 10;
          ctx.fillStyle = fi % 2 === 0 ? "#22c55e" : "#fde047";
          ctx.beginPath();
          ctx.arc(fx, fy - Math.abs(Math.sin(time * 0.02 + fi)) * 12, 6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (f.ultKind === "ult_locust" && (f.ultTimer || 0) > 0) {
        ctx.save();
        for (let li = 0; li < 8; li++) {
          const ang = time * 0.016 + li * 0.78;
          const lx = sx + Math.cos(ang) * (46 + (li % 3) * 14);
          const ly = sy - 36 + Math.sin(ang * 1.4) * 24;
          drawRoundedBox(ctx, lx - 4, ly - 2, 8, 4, 2, li % 2 === 0 ? "#a3e635" : "#fde047", "#090d16", 1);
        }
        ctx.restore();
      }
      if (isBladestorm) {
        ctx.save();
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 4;
        for (let b = 0; b < 3; b++) {
          ctx.beginPath();
          ctx.ellipse(sx, sy - 22 - b * 18, 54 - b * 6, 12, (time * 0.02) % Math.PI, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
      // Player Bad-Luck / CC Visual Overlays: Spinning Dizzy Stars & Bubbling Green Poison!
      if ((f.dizzyTimer || 0) > 0 || (f.stunTimer || 0) > 0) {
        ctx.save();
        ctx.strokeStyle = "rgba(250, 204, 21, 0.7)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(sx, sy - 86, 26, 7, 0, 0, Math.PI * 2);
        ctx.stroke();
        for (let s = 0; s < 3; s++) {
          const ang = time * 0.01 + (s * Math.PI * 2) / 3;
          const starX = sx + Math.cos(ang) * 26;
          const starY = sy - 86 + Math.sin(ang) * 7;
          drawCrispText(ctx, "★", starX, starY + 5, { size: 15, align: "center", color: s % 2 === 0 ? "#fde047" : "#f472b6" });
        }
        ctx.restore();
      }
      if ((f.poisonTimer || 0) > 0) {
        ctx.save();
        ctx.fillStyle = "rgba(34, 197, 94, 0.24)";
        ctx.beginPath();
        ctx.ellipse(sx, groundY - (f.supportY || 0) - 2, 30, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        for (let b = 0; b < 4; b++) {
          const phase = ((time * 0.045 + b * 17) % 52);
          const bx = sx + Math.sin(time * 0.008 + b * 2.1) * 18;
          const by = sy - 16 - phase;
          ctx.fillStyle = b % 2 === 0 ? "#4ade80" : "#a3e635";
          ctx.beginPath();
          ctx.arc(bx, by, 4.2, 0, Math.PI * 2);
          ctx.fill();
        }
        drawCrispText(ctx, "☠", sx, sy - 96, { size: 16, align: "center", color: "#4ade80" });
        ctx.restore();
      }
      return;
    }

    // ==================== ATTACK ON TITAN / LEVI-INSPIRED REALISTIC HUMAN ENEMIES ====================
    // All human enemy archetypes use sleek 1:5.6 anime human proportions, sculpted faces, layered hair,
    // billowing cloth, Hajime Isayama ink cross-hatching & weighted grounded martial choreography!
    // (Non-human zombies, mech_bots & special NPCs Federer/Heidi keep their dedicated renderers below!)
    const isNonHumanOrNpc =
      f.style === "zombie" ||
      f.style === "mech_bot" ||
      f.style === "federer" ||
      f.style === "heidi";
    if (!f.isPlayer && !isNonHumanOrNpc) {
      drawAoTHumanEnemy(ctx, f, pose, walkCycle, bob, time, isAvatar);
      ctx.restore();
      drawAttackSlashArc(ctx, f, sx, sy, unit, time);
      drawEnemyTelegraphGlint(ctx, f, sx, sy, unit, time);
      drawHitImpactFlash(ctx, f, sx, sy, unit, time);
      if (isBladestorm) {
        ctx.save();
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 2.6;
        for (let b = 0; b < 3; b++) {
          ctx.beginPath();
          ctx.ellipse(sx, sy - 24 - b * 18, 48 - b * 5, 10, (time * 0.016) % Math.PI, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
      if (f.rootTimer > 0 && f.hp > 0) {
        ctx.save();
        ctx.strokeStyle = "#16a34a"; ctx.lineWidth = 4.0;
        for (let r = 0; r < 3; r++) {
          ctx.beginPath(); ctx.ellipse(sx, sy - 8 - r * 11, 22 - r * 2, 6.5, r % 2 === 0 ? 0.18 : -0.18, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      }
      if (f.stunTimer > 0 && f.hp > 0) {
        const spin = time * 0.008;
        for (let s = 0; s < 3; s++) {
          const ang = spin + s * 2.09;
          drawRoundedBox(ctx, sx + Math.cos(ang) * 16 - 3.5, sy - 114 + Math.sin(ang) * 4.5, 7, 7, 3.5, "#fde047", "#090d16", 1);
        }
      }
      if (f.sleepTimer > 0 && f.hp > 0) {
        drawCrispText(ctx, "Zzz", sx + 16, sy - 114 - Math.sin(time * 0.006) * 5, { size: 14, color: "#c084fc" });
      }
      if ((f.quillPoisonTimer || 0) > 0 && f.hp > 0) {
        for (let vp = 0; vp < 3; vp++) {
          const vx = sx - 11 + vp * 11;
          const vy = sy - 38 - ((time * 0.03 + vp * 9) % 22);
          drawRoundedBox(ctx, vx - 2.6, vy - 2.6, 5.2, 5.2, 2.6, "#4ade80", "#14532d", 0.9);
        }
      }
      if (f.hp > 0 && f.type !== "boss") {
        const hdrY = f.isParagliding ? 192 : (f.style === "axe_gang" || f.style === "viking_berserker" || f.style === "soldier") ? 132 : 124;
        drawEnemyHeader(ctx, f, sx, sy - hdrY, playerLevel);
      }
      return;
    }

    // ==================== NON-HUMAN ENEMY ARCHETYPES (ZOMBIE, MECH BOT) & SPECIAL NPCS ====================
    if (!f.isPlayer && f.style === "boxer") {
      // HEAVYWEIGHT CHAMPIONSHIP BOXER — Satin Trunks, Gold Waistband, Sleeveless Vest, High-Top Laced Boots, Oversized Boxing Gloves, Peek-a-Boo Bob & Weave, Dash Straight & Turn Uppercut!
      const vestCol = f.shirt || "#1d4ed8";
      const trunkCol = f.pants || "#1d4ed8";
      const gloveCol = f.gloveColor || "#dc2626";
      const trimCol = f.trimColor || "#fde047";
      const weaveX = Math.sin(time * 0.016 + f.id) * 2.2;
      const bodyY = -24 - bob;
      const headY = bodyY - 14.5;
      const isDash = f.boxerMove === "dash_straight" && (f.boxerMoveTimer || 0) > 0;
      const isUpper = f.boxerMove === "uppercut" && (f.boxerMoveTimer || 0) > 0;

      // Blazing Rush Speed-Lines Behind Heavyweight Dash Straight!
      if (isDash) {
        ctx.save();
        ctx.strokeStyle = "#f97316";
        ctx.lineWidth = 2.6;
        for (const ly of [-34, -22, -12]) {
          ctx.beginPath();
          ctx.moveTo(-12, ly);
          ctx.lineTo(-34, ly);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Articulated Boxing Footwork Legs + High-Top Laced Championship Boots!
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, {
        pants: f.skin,
        boots: "#f8fafc",
        trim: gloveCol,
        hipY: -12.5
      });

      // Glossy Satin Boxing Trunks + Thick Gold Championship Waistband + Vertical Trim!
      drawRoundedBox(ctx, -9.5, -17.5, 19.5, 9.5, 1.8, trunkCol, "#090d16", 1.05);
      drawRect(ctx, -9.5, -17.5, 19.5, 2.8, trimCol); // Thick Gold Waistband
      drawRect(ctx, -8.5, -14.5, 2.2, 6, "#ffffff"); // Side Satin Stripe
      drawRect(ctx, 6.8, -14.5, 2.2, 6, "#ffffff");

      // Broad Muscular Torso + Sleeveless Satin Boxing Tank with White Trim!
      ctx.save();
      ctx.translate(weaveX, 0);
      drawRoundedBox(ctx, -10.5, bodyY - 0.5, 21, 14, 2.5, f.skin, "#090d16", 1.1); // Heavyweight Shoulders
      drawRoundedBox(ctx, -8.5, bodyY + 0.5, 17, 12.5, 2, vestCol, "#090d16", 1);
      drawRect(ctx, -6.5, bodyY + 0.5, 2, 12, "#ffffff"); // Classic Championship Tank Stripes
      drawRect(ctx, 4.5, bodyY + 0.5, 2, 12, "#ffffff");

      // Heavyweight Flat-Top Fade, Intense Scowl & Mouthguard!
      drawRoundedBox(ctx, -7.2, headY, 14.8, 14, 2.2, f.skin, "#090d16", 1);
      drawRoundedBox(ctx, -7.8, headY - 3.5, 15.8, 5.2, 1.2, f.hair || "#111827", "#090d16", 0.9);
      drawRect(ctx, 1, headY + 4.8, 2.4, 2.2, "#090d16");
      drawRect(ctx, 5.2, headY + 4.8, 2.4, 2.2, "#090d16");
      // Fierce Furrowed Brow + White Mouthguard!
      drawRect(ctx, 0.5, headY + 3.6, 7.8, 1.3, "#090d16");
      drawRect(ctx, 2, headY + 9.6, 4.4, 2, "#ffffff");

      // ICONIC OVERSIZED LACED BOXING GLOVES (Articulated 2-Segment Boxing Guard / Dash Straight / Corkscrew Uppercut!)
      if (isUpper) {
        // Rising Corkscrew Turn Uppercut Skyward with Blazing Gold Arc!
        drawRoundedBox(ctx, -11, bodyY + 4, 6, 7.5, 2, f.skin, "#090d16", 0.9);
        drawRoundedBox(ctx, -12, bodyY + 8, 7.5, 7, 3, gloveCol, "#090d16", 1);
        drawRoundedBox(ctx, 3, headY - 6, 6.2, 14, 2, f.skin, "#090d16", 1);
        drawRoundedBox(ctx, 1.5, headY - 14.5, 10, 9.5, 4, gloveCol, "#090d16", 1.15); // Huge Uppercut Glove!
        drawRect(ctx, 3, headY - 6.5, 7, 2.4, "#ffffff"); // Glove Wrist Cuff
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(4, headY - 2, 14, -Math.PI * 0.85, -Math.PI * 0.05);
        ctx.stroke();
      } else {
        drawArticulatedMartialArms(ctx, f, pose, walkCycle, time, {
          sleeve: f.skin,
          forearm: f.skin,
          glove: gloveCol,
          cuff: "#ffffff",
          gloveSize: 4.5,
          shoulderY: bodyY + 3.2,
          thick: 4.4
        });
      }
      ctx.restore(); // restore weaveX
      finishEnemyDraw(118);
      return;
    }

    if (!f.isPlayer && f.style === "karate") {
      // SHOTOKAN KARATE WARRIOR — Torn Sleeveless Gi, Fingerless Sparring Gloves, Long Flowing Headband, Hadou Blast, Fiery Rising Dragon Uppercut & Spinning Hurricane Kick!
      const giCol = f.shirt || "#f8fafc";
      const giPants = f.pants || "#f1f5f9";
      const beltCol = f.beltColor || "#111827";
      const bandCol = f.bandColor || "#dc2626";
      const gloveCol = f.gloveColor || "#dc2626";
      const bodyY = -23 - bob;
      const headY = bodyY - 14.5;
      const ribbonWave = Math.sin(time * 0.026 + f.id) * 3.4 + (pose.phase === "strike" ? pose.armExtend * 3.2 : 0);
      const isUpper = f.karateMove === "uppercut" && (f.karateMoveTimer || 0) > 0;
      const isHadou = f.karateMove === "hadou" && (f.karateMoveTimer || 0) > 0;
      const isHurricane = f.karateMove === "hurricane" && (f.karateMoveTimer || 0) > 0;

      if (isHurricane) {
        // Spinning Horizontal Hurricane Kick Vortex!
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.85)";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(0, -16, 22, 6, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(0, -24, 18, 5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      const tiltedKick = !isUpper && isHurricane;
      if (tiltedKick) {
        ctx.save();
        ctx.rotate(-0.14);
        drawRoundedBox(ctx, -6.5, -12, 5.5, 11.5, 1.2, giPants, "#090d16", 1);
        drawRoundedBox(ctx, -6.5, -2.5, 6.2, 2.8, 1, f.skin, "#090d16", 0.8);
        ctx.save();
        ctx.translate(1, -15);
        ctx.rotate(-0.08);
        drawRoundedBox(ctx, 0, -3, 19, 5.5, 1.5, giPants, "#090d16", 1);
        drawRoundedBox(ctx, 18, -3.5, 5.5, 5, 1.2, f.skin, "#090d16", 0.9);
        ctx.restore();
      } else {
        // Articulated Barefoot Shotokan Stance, High Roundhouse Kick & Dynamic Lunge!
        drawArticulatedMartialLegs(ctx, f, pose, walkCycle, {
          pants: giPants,
          barefoot: true,
          hipY: -12.2
        });
      }

      // Classic Sleeveless Torn-Shoulder Karate Gi (Showing Muscular Bare Arms!) + Knotted Black Obi Belt!
      drawRoundedBox(ctx, -8.5, bodyY, 17, 13.5, 1.6, giCol, "#090d16", 1);
      // Tattered sleeveless gi shoulder fringes
      drawRect(ctx, -9.2, bodyY + 0.5, 2.2, 5.5, giCol);
      drawRect(ctx, 7.2, bodyY + 0.5, 2.2, 5.5, giCol);
      // Exposed V-neck chest & folded collar lapel
      ctx.fillStyle = f.skin;
      ctx.beginPath();
      ctx.moveTo(-2.5, bodyY + 0.5);
      ctx.lineTo(3.5, bodyY + 0.5);
      ctx.lineTo(1, bodyY + 6.5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-3.2, bodyY + 0.5);
      ctx.lineTo(2.5, bodyY + 8.5);
      ctx.moveTo(4, bodyY + 0.5);
      ctx.lineTo(-0.5, bodyY + 7);
      ctx.stroke();
      // Obi Belt & Hanging Knotted Tails
      drawRect(ctx, -8.5, bodyY + 9.2, 17, 3.2, beltCol);
      drawRoundedBox(ctx, 0.5, bodyY + 8.8, 3.8, 3.8, 1, beltCol, "#090d16", 0.7);
      drawRect(ctx, -1, bodyY + 12, 2.4, 5.5, beltCol);
      drawRect(ctx, 2.5, bodyY + 12, 2.4, 4.8, beltCol);

      // Head + Determined Brow + Long Flowing Martial Headband!
      drawRoundedBox(ctx, -7.5, headY, 15.5, 14, 2.2, f.skin, "#090d16", 1);
      drawRoundedBox(ctx, -8, headY - 3, 16.5, 5.6, 1.5, f.hair || "#111827", "#090d16", 0.9);
      drawRect(ctx, -7.8, headY + 1.5, 16, 3, bandCol);
      ctx.strokeStyle = bandCol;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-7.5, headY + 2.8);
      ctx.quadraticCurveTo(-14, headY + 1.5 + ribbonWave, -20, headY + 5.5 + ribbonWave);
      ctx.moveTo(-7.5, headY + 3.4);
      ctx.quadraticCurveTo(-13, headY + 6 - ribbonWave * 0.5, -18, headY + 9.5 - ribbonWave * 0.5);
      ctx.stroke();
      drawRect(ctx, 1, headY + 5.5, 2.4, 2.4, "#090d16");
      drawRect(ctx, 5.2, headY + 5.5, 2.4, 2.4, "#090d16");
      drawRect(ctx, 2.2, headY + 10, 4.2, isUpper || isHadou || f.state === "punch" || f.state === "kick" ? 2.8 : 1.2, "#7f1d1d");

      // Iconic Arcade Shotokan Special Move & Combat Arm Poses (Bare Muscular Forearms + Red/Gold Sparring Gloves!)
      if (isUpper) {
        // BLAZING RISING DRAGON UPPERCUT SKYWARD!
        drawRoundedBox(ctx, 2, headY - 12, 5.8, 17, 1.5, f.skin, "#090d16", 1);
        drawRoundedBox(ctx, 1, headY - 17, 7.8, 6.8, 2, gloveCol, "#090d16", 1);
        // Blazing Flame Vortex Wrapping the Rising Fist!
        ctx.fillStyle = "rgba(249, 115, 22, 0.72)";
        ctx.beginPath();
        ctx.ellipse(5, headY - 12, 9, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(5, headY - 15, 5, 0, Math.PI * 2);
        ctx.fill();
      } else if (isHadou) {
        // TWO-HANDED OUTSTRETCHED ENERGY FIREBALL BLAST STANCE!
        drawRoundedBox(ctx, 2, bodyY + 1, 14, 4.4, 1.2, f.skin, "#090d16", 0.9);
        drawRoundedBox(ctx, 2, bodyY + 5.6, 14, 4.4, 1.2, f.skin, "#090d16", 0.9);
        drawRoundedBox(ctx, 14, bodyY + 0.8, 5, 9.4, 1.5, gloveCol, "#090d16", 0.95);
        // Glowing Blue-White Energy Sphere Between Outstretched Palms!
        ctx.fillStyle = "rgba(56, 189, 248, 0.75)";
        ctx.beginPath();
        ctx.arc(23, bodyY + 5.5, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(23, bodyY + 5.5, 3.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Articulated 2-Segment Shotokan Bare-Arm Sparring Guard & Explosive Reverse-Punch!
        drawArticulatedMartialArms(ctx, f, pose, walkCycle, time, {
          sleeve: f.skin,
          forearm: f.skin,
          glove: gloveCol,
          gloveSize: 3.1,
          shoulderY: bodyY + 3.2,
          thick: 3.9
        });
      }
      if (tiltedKick) ctx.restore();
      finishEnemyDraw(110);
      return;
    }

    if (!f.isPlayer && f.style === "gym_bro") {
      // CYCLONE GYM WRESTLER — Massive Broad-Shouldered Muscular Silhouette, Championship Belt, Mohawk/Beard & Spinning Double Cyclone Lariat!
      const tankCol = f.shirt || "#dc2626";
      const bandCol = f.bandColor || "#facc15";
      const bodyY = -25 - bob;
      const headY = bodyY - 13.5;
      const isLariat = (f.lariatTimer || 0) > 0;

      // Spinning Cyclone Tornado Rings During Double Lariat!
      if (isLariat) {
        ctx.save();
        ctx.strokeStyle = "rgba(250, 204, 21, 0.85)";
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.ellipse(0, bodyY + 5, 28, 7, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "rgba(249, 115, 22, 0.72)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(0, bodyY + 12, 23, 5.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Articulated Muscular Wrestling Legs & High Boots
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, {
        pants: f.skin,
        boots: tankCol,
        trim: bandCol,
        hipY: -12.5
      });
      // Wrestling Trunks + Thick Gold Championship Belt!
      drawRoundedBox(ctx, -9, -15, 18.5, 7, 1.5, f.pants || tankCol, "#090d16", 1);
      drawRect(ctx, -9, -15.5, 18.5, 2.8, bandCol);
      drawRoundedBox(ctx, -2.5, -16.2, 5.5, 4.2, 1, "#fde047", "#090d16", 0.8); // Gold Belt Buckle!

      // MASSIVE V-Taper Muscular Torso & Fitted Sleeveless Tank Top!
      drawRoundedBox(ctx, -12, bodyY - 1, 24, 15.5, 3, f.skin, "#090d16", 1.1);
      drawRoundedBox(ctx, -9, bodyY + 0.5, 18, 13, 2.2, tankCol, "#090d16", 1);
      ctx.strokeStyle = "rgba(9, 13, 22, 0.45)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-5, bodyY + 6);
      ctx.lineTo(5, bodyY + 6);
      ctx.moveTo(0, bodyY + 2);
      ctx.lineTo(0, bodyY + 11);
      ctx.stroke();

      // Thick Muscular Neck + Mohawk/Beard + Athletic Sweatband!
      drawRect(ctx, -4, headY + 11, 8, 4, f.skin);
      drawRoundedBox(ctx, -7, headY, 14.5, 13.5, 2.2, f.skin, "#090d16", 1);
      drawRoundedBox(ctx, -3.5, headY - 5.5, 7.5, 6, 1.4, f.hair || "#78350f", "#090d16", 0.9); // Wrestler Mohawk!
      drawRect(ctx, -7.2, headY + 1.2, 15, 2.5, bandCol);
      drawRect(ctx, 1, headY + 5, 2.2, 2.5, "#090d16");
      drawRect(ctx, 5, headY + 5, 2.2, 2.5, "#090d16");
      drawRoundedBox(ctx, -1.5, headY + 8.5, 9, 5, 1.4, f.hair || "#78350f", "#090d16", 0.8); // Full Powerhouse Beard!
      drawRect(ctx, 2, headY + 9.8, 3.8, 1.4, "#ffffff");

      // GIGANTIC Bare Muscular Arms (Outstretched Double Lariat Spin / Heavy Haymaker / Flexing!)
      if (isLariat) {
        drawRoundedBox(ctx, -24, bodyY + 2, 14, 6.2, 2.4, f.skin, "#090d16", 1.1);
        drawRoundedBox(ctx, 10, bodyY + 2, 14, 6.2, 2.4, f.skin, "#090d16", 1.1);
        drawRect(ctx, -21, bodyY + 2.2, 3, 5.8, bandCol);
        drawRect(ctx, 18, bodyY + 2.2, 3, 5.8, bandCol);
      } else if (f.state === "punch" || pose.phase === "windup") {
        const gReach = Math.max(-5, pose.armExtend * 11.5);
        drawRoundedBox(ctx, 3 + Math.min(0, gReach), bodyY + 1, Math.max(7, 8 + gReach), 7.5, 2.8, f.skin, "#090d16", 1.1);
        drawRect(ctx, 8 + gReach, bodyY + 1.5, 3, 6.5, bandCol);
        drawRoundedBox(ctx, 11 + gReach, bodyY, 7.5, 8.2, 2.5, f.skin, "#090d16", 1.1);
      } else {
        const flex = Math.sin(time * 0.014 + f.id) * 1.4;
        drawRoundedBox(ctx, -14.5, bodyY + 1 + flex, 6.5, 10.5, 2.8, f.skin, "#090d16", 1);
        drawRect(ctx, -14, bodyY + 9 + flex, 5.5, 2.2, bandCol);
        drawRoundedBox(ctx, 8, bodyY + 0.5 - flex, 7, 10.5, 2.8, f.skin, "#090d16", 1);
        drawRect(ctx, 8.5, bodyY + 8.5 - flex, 6, 2.2, bandCol);
      }
      finishEnemyDraw(118);
      return;
    }

    if (!f.isPlayer && f.style === "matrix_agent") {
      // MATRIX AGENT — Tailored Obsidian Suit, Coiled Earpiece, Iconic Glossy Wraparound Sunglasses & Bullet-Time Afterimage!
      const suitCol = f.shirt || "#090d16";
      const tieCol = f.tieColor || "#111827";
      const glintCol = f.shadeGlint || "#4ade80";
      const bodyY = -24 - bob;
      const headY = bodyY - 15;

      // Bullet-Time Emerald Afterimage Trail When Moving or Striking!
      if (f.state === "walk" || f.state === "run" || f.state === "punch" || f.state === "kick") {
        ctx.save();
        ctx.globalAlpha = 0.28;
        drawRoundedBox(ctx, -16, bodyY, 15, 24, 2, glintCol);
        drawRoundedBox(ctx, -15, headY, 15, 14, 2, glintCol);
        ctx.restore();
      }

      // Articulated Tailored Suit Legs & Martial Kicks
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, {
        pants: f.pants || suitCol,
        boots: "#020617",
        hipY: -12
      });

      // Crisp Black Suit Jacket + White Dress Shirt + Slim Black Tie + Silver Tie Clip!
      drawRoundedBox(ctx, -7.8, bodyY, 15.6, 14.5, 1.5, suitCol, "#334155", 1);
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.moveTo(-2.5, bodyY + 0.5);
      ctx.lineTo(3.5, bodyY + 0.5);
      ctx.lineTo(0.8, bodyY + 10);
      ctx.closePath();
      ctx.fill();
      drawRect(ctx, -0.2, bodyY + 1, 2, 9.5, tieCol);
      drawRect(ctx, -0.4, bodyY + 5.5, 2.4, 1, "#cbd5e1"); // Silver Tie Clip!

      // Head + Slicked-Back Hair + Coiled Secret-Service Earpiece + ICONIC MATRIX SUNGLASSES!
      drawRoundedBox(ctx, -7.5, headY, 15.5, 14.5, 2, f.skin, "#090d16", 1);
      drawRoundedBox(ctx, -8.2, headY - 3, 16.6, 5.2, 1.5, f.hair || "#1e293b", "#090d16", 0.9);
      // Coiled White Earpiece Cord Down Neck
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-4, headY + 7);
      ctx.quadraticCurveTo(-6, headY + 11, -3.5, bodyY + 1);
      ctx.stroke();
      // Iconic Glossy Dark Wraparound Matrix Sunglasses with Animated Green/Cyan Digital Glint!
      drawRoundedBox(ctx, -1.5, headY + 4, 10.5, 4.2, 1.2, "#020617", "#64748b", 0.9);
      const glintShift = ((time * 0.014) % 7);
      drawRect(ctx, -0.2 + glintShift * 0.8, headY + 4.8, 2.4, 1.4, glintCol);
      drawRect(ctx, 2, headY + 10.5, 3.8, 1.1, "#475569"); // Stoic Straight Face!

      // Articulated 2-Segment Matrix Kung-Fu Suit Arms (Bent Elbows, White Cuffs & Explosive Palm-Strike!)
      drawArticulatedMartialArms(ctx, f, pose, walkCycle, time, {
        sleeve: suitCol,
        forearm: suitCol,
        glove: f.skin,
        cuff: "#ffffff",
        gloveSize: 2.7,
        shoulderY: bodyY + 3.2,
        thick: 3.9
      });
      finishEnemyDraw(112);
      return;
    }

    if (!f.isPlayer && f.style === "axe_gang") {
      // THE AXE GANG (斧头帮) — Black Tuxedo Suit, Crisp Bow-Tie, Tall Black Top-Hat & Gleaming Silver Hatchet!
      const tuxCol = f.shirt || "#111827";
      const ribCol = f.hatRibbon || "#dc2626";
      const bodyY = -24 - bob;
      const headY = bodyY - 15;

      // Articulated Tuxedo Legs
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, {
        pants: f.pants || "#090d16",
        boots: "#020617",
        hipY: -12
      });

      // Tuxedo Coat + Crisp White Bib Shirt + Classic Black Bow-Tie!
      drawRoundedBox(ctx, -8, bodyY, 16, 14, 1.5, tuxCol, "#475569", 1);
      drawRect(ctx, -2.5, bodyY + 0.5, 5.5, 9.5, "#ffffff");
      // Bow-Tie
      drawRect(ctx, -1.8, bodyY + 1.8, 4.2, 2.2, ribCol);
      drawRect(ctx, -0.2, bodyY + 2, 1.2, 1.8, "#090d16");

      // Head + Iconic Tall Black Top-Hat with Crimson/Gold Hatband!
      drawRoundedBox(ctx, -7.5, headY, 15.5, 14.5, 2, f.skin, "#090d16", 1);
      // Top-Hat Brim & Tall Crown
      drawRoundedBox(ctx, -10.5, headY - 2, 21.5, 3.2, 1, "#090d16", "#475569", 0.9);
      drawRoundedBox(ctx, -7.5, headY - 12.5, 15.5, 11, 1.5, "#111827", "#475569", 1);
      drawRect(ctx, -7.3, headY - 4.2, 15.1, 2.4, ribCol); // Hat Ribbon!
      // Scowling Eyes & Menacing Grin
      drawRect(ctx, 1, headY + 4.8, 2.4, 2.4, "#090d16");
      drawRect(ctx, 5.2, headY + 4.8, 2.4, 2.4, "#090d16");
      drawRect(ctx, 1.5, headY + 9.8, 5, 1.8, "#7f1d1d");

      // Arm Holding Iconic Gleaming Silver AXE GANG HATCHET (3-Phase Overhead Cock-Back -> Whipping Downward Cleave!)
      const axeAng =
        pose.phase === "windup"
          ? -1.35
          : f.state === "punch"
          ? -0.45 + pose.armExtend * 1.45
          : -0.42 + Math.sin(time * 0.014 + f.id) * 0.14;
      ctx.save();
      ctx.translate(4, bodyY + 4);
      ctx.rotate(axeAng);
      drawRoundedBox(ctx, -2, -2, 8.5, 4.5, 1.2, tuxCol, "#475569", 0.9);
      drawRoundedBox(ctx, 5.5, -2, 4, 4.2, 1, f.skin, "#090d16", 0.8);
      // Wooden Hatchet Handle
      drawRoundedBox(ctx, 7, -14, 2.6, 17, 1, "#92400e", "#090d16", 0.8);
      // Gleaming Silver Curved Hatchet Blade!
      ctx.fillStyle = "#e2e8f0";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(9.4, -14);
      ctx.lineTo(17.5, -16);
      ctx.quadraticCurveTo(19, -10.5, 17, -6);
      ctx.lineTo(9.4, -8.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRect(ctx, 15.8, -14.5, 1.6, 7.5, "#ffffff"); // Razor Gleam Edge!
      ctx.restore();
      finishEnemyDraw(122);
      return;
    }

    if (!f.isPlayer && f.style === "soldier") {
      // CLASSIC ARCADE COMMANDO SOLDIER — Tall Golden Flat-Top Hair, Sleeveless Camo Combat Tank, Dog Tags, Somersault Golden Flash Kick & Crossed-Arm Sonic Blade!
      const camoCol = f.shirt || "#3f6212";
      const camoDark = f.pants || "#365314";
      const camoSpot = f.camoAccent || "#65a30d";
      const hairCol = f.hair || "#fde047";
      const bodyY = -24 - bob;
      const headY = bodyY - 15;
      const isFlash = f.soldierMove === "flash_kick" && (f.soldierMoveTimer || 0) > 0;
      const isSonic = f.soldierMove === "sonic_blade" && (f.soldierMoveTimer || 0) > 0;

      if (isFlash) {
        // BLAZING GOLDEN SOMERSAULT FLASH KICK CRESCENT!
        ctx.save();
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(4, -22, 24, -Math.PI * 0.9, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(4, -22, 19, -Math.PI * 0.85, Math.PI * 0.15);
        ctx.stroke();
        ctx.restore();
      }

      // Articulated Camo Combat Fatigues & Heavy Boots
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, {
        pants: camoDark,
        boots: "#18181b",
        trim: camoSpot,
        hipY: -12.2
      });

      // Sleeveless Commando Combat Tank (Muscular Bare Shoulders) + Hanging Silver Dog Tags!
      drawRoundedBox(ctx, -9.8, bodyY, 19.6, 14, 2, f.skin, "#090d16", 1);
      drawRoundedBox(ctx, -7.6, bodyY + 0.5, 15.2, 13.5, 1.5, camoCol, "#090d16", 1);
      drawRect(ctx, -5.8, bodyY + 3, 4, 3, camoSpot);
      drawRect(ctx, 1.8, bodyY + 7.5, 4, 3, camoSpot);
      // Silver Dog Tags on Chest
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-2, bodyY + 0.5);
      ctx.lineTo(0.5, bodyY + 5);
      ctx.lineTo(3, bodyY + 0.5);
      ctx.stroke();
      drawRect(ctx, -0.8, bodyY + 4.8, 2.6, 3.6, "#cbd5e1");

      // Head + ICONIC TALL SCULPTED FLAT-TOP HAIRCUT!
      drawRoundedBox(ctx, -7.2, headY, 15, 14, 2, f.skin, "#090d16", 1);
      ctx.fillStyle = hairCol;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-7.5, headY + 2);
      ctx.lineTo(-10.5, headY - 9.5);
      ctx.lineTo(10.5, headY - 9.5);
      ctx.lineTo(7.8, headY + 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRect(ctx, 1, headY + 4.8, 2.4, 2.4, "#090d16");
      drawRect(ctx, 5.2, headY + 4.8, 2.4, 2.4, "#090d16");
      drawRect(ctx, 1.8, headY + 9.8, 4.5, 1.4, "#7f1d1d");

      // Commando Arms: Crossed-Arm Sonic Blade Whip OR Heavy Bare-Armed Combat Punch!
      if (isSonic) {
        drawRoundedBox(ctx, 2, bodyY + 2, 14, 4.8, 1.4, f.skin, "#090d16", 1);
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(20, bodyY + 4.5, 9, 4.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        drawArticulatedMartialArms(ctx, f, pose, walkCycle, time, {
          sleeve: f.skin,
          forearm: f.skin,
          glove: f.skin,
          gloveSize: 3.0,
          shoulderY: bodyY + 3.2,
          thick: 4.1
        });
      }
      finishEnemyDraw(118);
      return;
    }

    if (!f.isPlayer && f.style === "zombie") {
      // GARDEN ZOMBIE (植物大战僵尸) — Outstretched Shambling Arms, Torn Suit, Crooked Tie & 4 Iconic Variants (Classic / Cone / Bucket / Flag)!
      const zVar = f.zombieVariant || "classic";
      const isChilled = (f.frostSlowTimer || 0) > 0;
      const skinCol = isChilled ? "#38bdf8" : f.skin || "#84cc16";
      const coatCol = isChilled ? "#1e3a8a" : f.shirt || "#57534e";
      const pantCol = f.pants || "#292524";
      const tieCol = f.tieColor || "#dc2626";
      const lurch = Math.sin(time * 0.008 + f.id) * 2.4;
      const bodyY = -24 - bob;
      const headY = bodyY - 14.5;

      // Shambling Uneven Legs & Scuffed Shoes
      drawRoundedBox(ctx, -7 - legOffset * 0.7, -12, 5.2, 10, 1.4, pantCol, "#090d16", 1);
      drawRoundedBox(ctx, 1.8 + legOffset * 0.7, -12, 5.2, 10, 1.4, pantCol, "#090d16", 1);
      drawRoundedBox(ctx, -7.8 - legOffset * 0.7, -3.5, 6.4, 3.5, 1.2, "#1c1917", "#090d16", 1);
      drawRoundedBox(ctx, 1.4 + legOffset * 0.7, -3.5, 6.4, 3.5, 1.2, "#1c1917", "#090d16", 1);

      // Hunched Torn Suit Jacket + Crooked Red Tie
      ctx.save();
      ctx.rotate(0.1 + lurch * 0.025);
      drawRoundedBox(ctx, -8.5, bodyY, 17.5, 14.5, 2, coatCol, "#090d16", 1.1);
      drawRect(ctx, -2.5, bodyY + 1, 5.5, 11, "#e7e5e4"); // Ragged undershirt
      // Crooked Red Tie
      ctx.fillStyle = tieCol;
      ctx.beginPath();
      ctx.moveTo(0, bodyY + 1.5);
      ctx.lineTo(3.4, bodyY + 10.5);
      ctx.lineTo(0.8, bodyY + 13);
      ctx.lineTo(-1.2, bodyY + 10);
      ctx.closePath();
      ctx.fill();

      // Zombie Pale Sage-Green Head + Unequal Goofy Eyes + Moaning Jaw!
      drawRoundedBox(ctx, -7.2, headY, 14.8, 14.2, 3.2, skinCol, "#090d16", 1.1);
      // Unequal Wide Undead Eyes
      ctx.fillStyle = "#fef9c3";
      ctx.beginPath();
      ctx.arc(1.2, headY + 5.2, 2.7, 0, Math.PI * 2);
      ctx.arc(5.4, headY + 5.6, 2.0, 0, Math.PI * 2);
      ctx.fill();
      drawRect(ctx, 1.0, headY + 4.7, 1.4, 1.4, "#090d16");
      drawRect(ctx, 5.1, headY + 5.2, 1.2, 1.2, "#090d16");
      // Open Moaning Jaw & Crooked Tooth
      drawRoundedBox(ctx, 0.2, headY + 9.2, 6.2, 3.6, 1, "#450a0a", "#090d16", 0.9);
      drawRect(ctx, 1.8, headY + 9.4, 1.6, 1.5, "#fef9c3");
      drawRect(ctx, 4.4, headY + 9.4, 1.4, 1.4, "#fef9c3");

      // 4 Iconic Zombie Headgear / Flag Variants!
      if (zVar === "cone") {
        // 3D Bright Orange Traffic Cone Helmet!
        ctx.fillStyle = "#f97316";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-8.5, headY + 1);
        ctx.lineTo(1.5, headY - 14.5);
        ctx.lineTo(9.5, headY + 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawRect(ctx, -4.2, headY - 5.2, 9.5, 2.4, "#f8fafc");
        drawRoundedBox(ctx, -9.5, headY - 0.5, 19.5, 3, 1, "#ea580c", "#090d16", 1);
      } else if (zVar === "bucket") {
        // Dented Galvanized Metal Bucket Helmet + Paint Splatter!
        drawRoundedBox(ctx, -8.8, headY - 11, 17.6, 13.5, 2.2, "#94a3b8", "#090d16", 1.2);
        drawRect(ctx, -7, headY - 9.2, 14, 2.8, "#cbd5e1");
        drawRect(ctx, 2, headY - 6, 4.5, 5, "#dc2626"); // Red paint drip
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, headY - 3, 9.5, 0.15, Math.PI - 0.15);
        ctx.stroke();
      } else {
        // Wispy Disheveled Hair Strands
        ctx.strokeStyle = "#18181b";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-4, headY);
        ctx.lineTo(-6, headY - 4.5);
        ctx.moveTo(0, headY);
        ctx.lineTo(1, headY - 5);
        ctx.moveTo(4, headY);
        ctx.lineTo(6.5, headY - 3.8);
        ctx.stroke();
      }

      // Flag Bearer Pole & Tattered Red Brain Banner!
      if (zVar === "flag") {
        drawRect(ctx, -10, headY - 26, 2.4, 40, "#78350f");
        const wave = Math.sin(time * 0.015 + f.id) * 2.5;
        ctx.fillStyle = "#dc2626";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-8, headY - 25);
        ctx.lineTo(10, headY - 22 + wave);
        ctx.lineTo(6, headY - 16 + wave);
        ctx.lineTo(11, headY - 11 + wave);
        ctx.lineTo(-8, headY - 11);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Little Pink Brain Emblem on Flag
        ctx.fillStyle = "#f9a8d4";
        ctx.beginPath();
        ctx.arc(0, headY - 18 + wave * 0.5, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outstretched Stiff Shambling Zombie Arms Reaching Forward (Lunging Bite/Claw when attacking!)
      const reach = f.state === "punch" || f.state === "kick" ? Math.max(-2, pose.armExtend * 7.5) : pose.phase === "windup" ? -3 : 0;
      const armWave = Math.sin(time * 0.011 + f.id) * 1.8;
      drawRoundedBox(ctx, 2, bodyY + 1 + armWave, 14 + reach, 4.2, 1.4, coatCol, "#090d16", 1);
      drawRoundedBox(ctx, 14 + reach, bodyY + 0.8 + armWave, 4.6, 4.4, 1.4, skinCol, "#090d16", 0.9);
      drawRoundedBox(ctx, 3, bodyY + 5.6 - armWave, 13 + reach, 4.0, 1.4, coatCol, "#090d16", 1);
      drawRoundedBox(ctx, 14 + reach, bodyY + 5.4 - armWave, 4.4, 4.2, 1.4, skinCol, "#090d16", 0.9);
      ctx.restore();

      finishEnemyDraw(zVar === "cone" || zVar === "bucket" ? 124 : 114);
      return;
    }

    // === AAA CULTURAL GLOBAL FACTION ENEMY RENDERERS (7 DISTINCT SILHOUETTES & 3-PHASE ANIMATED WEAPONS!) ===
    if (
      !f.isPlayer &&
      (f.style === "samurai_ronin" ||
        f.style === "kungfu_master" ||
        f.style === "street_ninja" ||
        f.style === "cyber_enforcer" ||
        f.style === "viking_berserker" ||
        f.style === "knight_sentinel" ||
        f.style === "street_skater")
    ) {
      const bodyY = -23 - bob;
      const headY = bodyY - 14;
      const atk = f.state === "punch" || f.state === "kick" || f.state === "jumpkick";
      const st = f.style;
      const wExt = pose.armExtend;

      if (st === "street_skater") {
        // URBAN SKATEBOARD STRIKER — Neon Skateboard Deck + Spinning Wheels + Graffiti Hoodie + Backwards Cap + Kickflip Spin!
        const bdCol = f.boardColor || "#22d3ee";
        const wheelSpin = (time * 0.038 + f.id) % (Math.PI * 2);
        ctx.save();
        if (atk) ctx.rotate(-0.18 + wExt * 0.14);
        // Skateboard Deck & Spinning Trucks/Wheels
        drawRoundedBox(ctx, -16, -5.5, 32, 3.6, 1.8, bdCol, "#090d16", 1.1);
        drawRect(ctx, -12, -4.6, 24, 1.4, f.trimColor || "#fde047");
        for (const wx of [-9.5, 9.5]) {
          ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(wx, -1.6, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = "#090d16";
          ctx.beginPath(); ctx.moveTo(wx, -1.6); ctx.lineTo(wx + Math.cos(wheelSpin) * 2, -1.6 + Math.sin(wheelSpin) * 2); ctx.stroke();
        }
        // Baggy Skate Pants & Sneakers planted on board
        drawRoundedBox(ctx, -9, -15, 6.5, 10, 1.5, f.pants || "#1e293b", "#090d16", 1);
        drawRoundedBox(ctx, 2.5, -15, 6.5, 10, 1.5, f.pants || "#1e293b", "#090d16", 1);
        // Graffiti Hoodie Torso
        drawRoundedBox(ctx, -9, bodyY, 18, 13, 2.2, f.shirt || "#ea580c", "#090d16", 1.05);
        drawRect(ctx, -4, bodyY + 3.5, 8, 4.5, f.trimColor || "#fde047");
        // Head + Backwards Snapback Cap + Shades
        drawRoundedBox(ctx, -7, headY, 14.5, 13.5, 2.4, f.skin || "#f4c29f", "#090d16", 1);
        drawRoundedBox(ctx, -8.5, headY - 3, 16, 5.2, 2, f.shirt || "#ea580c", "#090d16", 1);
        drawRoundedBox(ctx, -12.5, headY - 0.5, 6, 2.5, 1, "#090d16", "#090d16", 0.8); // Backwards cap brim
        drawRect(ctx, 0.5, headY + 4.5, 7.5, 3.2, "#090d16"); // Cool sunglasses
        // Dynamic balance / 3-phase strike arms
        drawRoundedBox(ctx, 4 + wExt * 4, bodyY + 2, 9 + Math.max(0, wExt * 6), 4.2, 1.5, f.shirt || "#ea580c", "#090d16", 0.9);
        drawRoundedBox(ctx, -13 - wExt * 2, bodyY + 3, 8, 4, 1.5, f.shirt || "#ea580c", "#090d16", 0.9);
        ctx.restore();
      } else if (st === "samurai_ronin") {
        // RONIN KATANA BLADE — Articulated Hakama, Armored Haori, Woven Kasa Hat & 3-Phase Blazing Iaijutsu Katana Draw/Cleave!
        const trim = f.trimColor || "#facc15";
        const bCol = f.bladeColor || "#38bdf8";
        drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: f.pants || "#111827", boots: "#1e293b", hipY: -12.5 });
        // Haori coat + gold sash obi
        drawRoundedBox(ctx, -9.5, bodyY, 19, 14, 1.8, f.shirt || "#7f1d1d", "#090d16", 1.05);
        drawRect(ctx, -9.5, bodyY + 9.2, 19, 3.2, trim);
        drawRoundedBox(ctx, -7, headY, 14.5, 13.5, 2.2, f.skin || "#f4c29f", "#090d16", 1);
        // Iconic Conical Straw Kasa Hat!
        ctx.fillStyle = "#d97706"; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(-16.5, headY + 2.5); ctx.lineTo(0, headY - 8.5); ctx.lineTo(16.5, headY + 2.5); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = trim; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(-12, headY + 1); ctx.lineTo(12, headY + 1); ctx.stroke();
        // Glowing Curved Katana Blade (Deep Iaijutsu Coil -> Full Whipping Cleave!)
        const katanaRot = pose.phase === "windup" ? -1.85 : atk ? -0.95 + wExt * 1.65 : -1.05 + Math.sin(time * 0.01 + f.id) * 0.08;
        ctx.save();
        ctx.translate(6 + wExt * 3.5, bodyY + 6);
        ctx.rotate(katanaRot);
        drawRect(ctx, -2, -1.8, 6, 3.6, "#111827"); // Hilt
        drawRect(ctx, 3.5, -3.5, 2.2, 7, trim); // Tsuba guard
        ctx.strokeStyle = "#f8fafc"; ctx.lineWidth = 3.0;
        ctx.beginPath(); ctx.moveTo(5.5, 0); ctx.quadraticCurveTo(17, -2.5, 27, -1); ctx.stroke();
        ctx.strokeStyle = bCol; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.restore();
      } else if (st === "kungfu_master") {
        // WING CHUN / SHAOLIN KUNG FU MASTER — Articulated Martial Legs, Silk Tangzhuang, Flowing Dragon Sash & 3-Phase Bo-Staff Thrust!
        const trim = f.trimColor || "#fde047";
        const sash = f.sashColor || "#eab308";
        drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: f.pants || "#18181b", boots: "#090d16", trim: "#ffffff", hipY: -12.2 });
        // Tangzhuang mandarin-collar silk martial tunic + 3 gold frog clasps!
        drawRoundedBox(ctx, -8.5, bodyY, 17, 13.5, 1.8, f.shirt || "#b91c1c", "#090d16", 1.05);
        for (let ci = 0; ci < 3; ci++) drawRect(ctx, -3, bodyY + 2 + ci * 3, 6, 1.4, trim);
        drawRect(ctx, -8.5, bodyY + 10, 17, 2.8, sash);
        // Flowing sash tail
        const sw = Math.sin(time * 0.024 + f.id) * 3.2 + wExt * 3;
        ctx.strokeStyle = sash; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(-4, bodyY + 12); ctx.quadraticCurveTo(-11, bodyY + 16 + sw, -15, bodyY + 21); ctx.stroke();
        drawRoundedBox(ctx, -7, headY, 14.5, 13.5, 2.4, f.skin || "#f4c29f", "#090d16", 1);
        drawRoundedBox(ctx, -7.5, headY - 2.5, 15.5, 5, 2, f.hair || "#111827", "#090d16", 0.9);
        drawRect(ctx, 1, headY + 5.5, 2.2, 2.2, "#090d16");
        drawRect(ctx, 5, headY + 5.5, 2.2, 2.2, "#090d16");
        // Rapid 3-Phase Bo-Staff Thrust & Overhead Whip!
        const staffRot = pose.phase === "windup" ? -1.1 : atk ? -0.4 + wExt * 0.85 : -0.52 + Math.sin(time * 0.012 + f.id) * 0.1;
        ctx.save();
        ctx.translate(6 + wExt * 5.5, bodyY + 5);
        ctx.rotate(staffRot);
        drawRoundedBox(ctx, -14, -1.6, 36, 3.2, 1.4, "#d97706", "#090d16", 0.9);
        drawRect(ctx, 18, -1.8, 4, 3.6, trim);
        ctx.restore();
      } else if (st === "street_ninja") {
        // CYBER-SHINOBI ASSASSIN — Agile Articulated Shinobi Legs, Fluttering Neon Scarf & 3-Phase Kunai Slash!
        const scCol = f.scarfColor || "#ec4899";
        const bCol = f.bladeColor || "#22d3ee";
        const sw = Math.sin(time * 0.032 + f.id) * 4.2 + wExt * 3.5;
        drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: f.pants || "#090d16", boots: "#1e1b4b", trim: scCol, hipY: -12.2 });
        drawRoundedBox(ctx, -8, bodyY, 16, 13, 1.8, f.shirt || "#1e1b4b", "#090d16", 1.05);
        // Fluttering Neon Shinobi Scarf
        ctx.strokeStyle = scCol; ctx.lineWidth = 3.2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(-5, bodyY + 2); ctx.quadraticCurveTo(-15, bodyY + sw, -25, bodyY + 5 - sw * 0.6); ctx.stroke();
        // Masked Stealth Cowl + Narrow Glowing Eyes
        drawRoundedBox(ctx, -7, headY, 14.5, 13.5, 2.8, f.shirt || "#1e1b4b", "#090d16", 1.05);
        drawRect(ctx, -2, headY + 4.2, 9.5, 3.8, f.skin || "#f4c29f");
        drawRect(ctx, 1, headY + 5.2, 2.4, 1.8, bCol);
        drawRect(ctx, 5, headY + 5.2, 2.4, 1.8, bCol);
        drawRect(ctx, -7.5, bodyY - 0.5, 15.5, 3, scCol);
        // Glowing 3-Phase Cyber-Kunai Slash!
        const kLen = Math.max(7, 10 + wExt * 8.5);
        drawRoundedBox(ctx, 6 + Math.min(0, wExt * 4), bodyY + 4, kLen, 3.2, 1.2, bCol, "#090d16", 0.9);
      } else if (st === "cyber_enforcer") {
        // EXOSUIT CYBER ENFORCER — Articulated Armored Legs, Glowing Reactor Core & 3-Phase Plasma Tonfa Strike!
        const vCol = f.visorColor || "#06b6d4";
        const trim = f.trimColor || "#38bdf8";
        drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: f.pants || "#1e293b", boots: "#0f172a", trim: vCol, hipY: -12.5 });
        // Exosuit Armored Chassis + Glowing Reactor Core
        drawRoundedBox(ctx, -10, bodyY, 20, 14, 2.4, f.shirt || "#0f172a", trim, 1.2);
        ctx.fillStyle = vCol; ctx.beginPath(); ctx.arc(1, bodyY + 6.5, 3.2, 0, Math.PI * 2); ctx.fill();
        // Shoulder Pauldrons
        drawRoundedBox(ctx, -12.5, bodyY - 1, 5.5, 6, 2, trim, "#090d16", 1);
        drawRoundedBox(ctx, 7.5, bodyY - 1, 5.5, 6, 2, trim, "#090d16", 1);
        // Sleek Cyber Visor Helmet
        drawRoundedBox(ctx, -7.5, headY - 1, 15.5, 14, 4, f.shirt || "#0f172a", trim, 1.15);
        drawRoundedBox(ctx, -2.5, headY + 4, 10.5, 4.2, 1.8, vCol, "#090d16", 0.9);
        // Twin Glowing 3-Phase Plasma Tonfa!
        drawRoundedBox(ctx, 6 + Math.min(0, wExt * 4), bodyY + 5, Math.max(8, 12 + wExt * 8), 3.6, 1.5, vCol, "#090d16", 1);
      } else if (st === "viking_berserker") {
        // NORDIC VIKING BERSERKER — Articulated Legs, Fur Mantle & 3-Phase Overhead Forged Battle-Axe Cleave!
        const fur = f.furColor || "#d6d3d1";
        const steel = f.trimColor || "#cbd5e1";
        drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: f.pants || "#1c1917", boots: "#451a03", trim: fur, hipY: -12.5 });
        // Leather Tunic + Thick Wolf-Fur Shoulder Mantle!
        drawRoundedBox(ctx, -10.5, bodyY, 21, 14.5, 2.2, f.shirt || "#78350f", "#090d16", 1.1);
        drawRoundedBox(ctx, -12.5, bodyY - 2, 25, 5.5, 2.5, fur, "#090d16", 1);
        // Head + Viking Beard + Horned Steel Helmet!
        drawRoundedBox(ctx, -7.5, headY, 15.5, 13.5, 2.4, f.skin || "#f6ccb0", "#090d16", 1);
        drawRoundedBox(ctx, -5, headY + 8.5, 12, 6.5, 2, f.hair || "#f59e0b", "#090d16", 0.9); // Epic braided beard
        drawRoundedBox(ctx, -8.5, headY - 3, 17, 6.5, 3, "#64748b", "#090d16", 1.1);
        // Twin Curved Viking Horns!
        ctx.strokeStyle = "#fef3c7"; ctx.lineWidth = 3.2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(-7.5, headY - 1); ctx.quadraticCurveTo(-15, headY - 6, -12, headY - 12); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(7.5, headY - 1); ctx.quadraticCurveTo(15, headY - 6, 12, headY - 12); ctx.stroke();
        // 3-Phase Overhead Forged Bearded Battle-Axe!
        const vRot = pose.phase === "windup" ? -1.25 : atk ? -0.35 + wExt * 1.35 : -0.35 + Math.sin(time * 0.012 + f.id) * 0.1;
        ctx.save();
        ctx.translate(8 + wExt * 2.5, bodyY + 4);
        ctx.rotate(vRot);
        drawRect(ctx, -1.5, -14, 3, 22, "#78350f");
        drawRoundedBox(ctx, 1, -13, 9.5, 8.5, 2.5, steel, "#090d16", 1.1);
        ctx.restore();
      } else {
        // ROYAL HALBERD SENTINEL (knight_sentinel) — Articulated Plate Legs, Plumed Helm & 3-Phase Halberd Cleave!
        const plume = f.plumeColor || "#dc2626";
        const gold = f.trimColor || "#facc15";
        drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: "#64748b", boots: "#334155", trim: gold, hipY: -12.5 });
        // Royal Heraldic Tabard over Plate Armor
        drawRoundedBox(ctx, -9.5, bodyY, 19, 14, 2, f.shirt || "#1d4ed8", gold, 1.2);
        drawRect(ctx, -1.5, bodyY + 2, 3, 10, gold);
        drawRect(ctx, -5, bodyY + 5, 10, 2.6, gold);
        // Polished Steel Barbute Helmet + Flowing Crimson Plume!
        drawRoundedBox(ctx, -7.5, headY - 1.5, 15.5, 14.5, 4, "#cbd5e1", "#090d16", 1.15);
        drawRect(ctx, 0, headY + 4.5, 7.5, 2.6, "#090d16"); // Helmet visor slit
        ctx.fillStyle = plume; ctx.strokeStyle = "#090d16"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(-3, headY - 4.5, 9, 3.8, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Kite Shield + 3-Phase Gleaming Halberd Polearm!
        drawRoundedBox(ctx, -13, bodyY + 2, 7.5, 12, 2.5, f.shirt || "#1d4ed8", gold, 1.15);
        const hRot = pose.phase === "windup" ? -0.95 : atk ? -0.2 + wExt * 1.15 : -0.18 + Math.sin(time * 0.011 + f.id) * 0.08;
        ctx.save();
        ctx.translate(9 + wExt * 2.5, bodyY + 5);
        ctx.rotate(hRot);
        drawRect(ctx, -1.4, -22, 2.8, 32, "#78350f");
        drawRoundedBox(ctx, 1, -21, 8, 9, 1.6, "#e2e8f0", "#090d16", 1.05);
        ctx.restore();
      }

      finishEnemyDraw(118);
      return;
    }

    if (!f.isPlayer && f.style === "mech_bot") {
      // AUTONOMOUS SECURITY ROBOT / HUMANOID MECH — Metallic Chassis, Scanning Visor, Reactor Core & Plasma Cannon!
      const chassisCol = f.shirt || "#64748b";
      const darkCol = f.pants || "#334155";
      const glowCol = f.visorColor || "#38bdf8";
      const bodyY = -25 - bob;
      const headY = bodyY - 14.5;

      // Articulated Piston Robotic Legs & Thruster Boots
      drawArticulatedMartialLegs(ctx, f, pose, walkCycle, { pants: darkCol, boots: chassisCol, trim: glowCol, hipY: -12.5 });

      // Armored Metallic Chassis + Glowing Plasma Core + Twin Shoulder Pads!
      drawRoundedBox(ctx, -10.5, bodyY - 1, 21, 15, 2.2, chassisCol, "#090d16", 1.1);
      drawRoundedBox(ctx, -12, bodyY - 2, 6, 5.5, 1.5, darkCol, glowCol, 0.9); // Left Pauldron
      drawRoundedBox(ctx, 6, bodyY - 2, 6, 5.5, 1.5, darkCol, glowCol, 0.9); // Right Pauldron
      // Glowing Chest Power Core
      ctx.fillStyle = glowCol;
      ctx.beginPath();
      ctx.arc(0, bodyY + 6.5, 3.8 + Math.sin(time * 0.015) * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, bodyY + 6.5, 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Trapezoidal Steel Droid Head + Antenna Fin + Scanning Cyber Visor!
      drawRect(ctx, -6, headY - 6, 2, 6, "#cbd5e1");
      drawRect(ctx, -6.6, headY - 7, 3.2, 2, glowCol);
      drawRoundedBox(ctx, -7.5, headY, 15.5, 12.5, 2.2, chassisCol, "#090d16", 1.1);
      drawRoundedBox(ctx, -3, headY + 3.5, 11.5, 4.2, 1.2, "#020617", glowCol, 0.9);
      const scanX = -1.5 + ((Math.sin(time * 0.012 + f.id) + 1) * 0.5) * 6.5;
      drawRect(ctx, scanX, headY + 4.3, 3.2, 2.4, glowCol);

      // Heavy Mechanical Arm & Integrated Plasma Cannon!
      if (f.state === "punch" || f.state === "kick" || pose.phase === "windup") {
        const mExt = Math.max(-4, pose.armExtend * 9);
        drawRoundedBox(ctx, 4 + Math.min(0, mExt), bodyY + 2, Math.max(8, 10 + mExt), 6.2, 1.6, darkCol, "#090d16", 1);
        drawRoundedBox(ctx, 13 + mExt, bodyY + 1, 6, 7.5, 2, glowCol, "#ffffff", 1);
      } else {
        drawRoundedBox(ctx, 5, bodyY + 3, 10, 5.5, 1.5, darkCol, "#090d16", 1);
        drawRect(ctx, 13.5, bodyY + 4.5, 3, 2.6, glowCol);
      }
      finishEnemyDraw(118);
      return;
    }

    // ARTICULATED MARTIAL LEGS (Street Gang Enemies, Terrorists, Bosses & NPCs!)
    drawArticulatedMartialLegs(ctx, f, pose, walkCycle, {
      pants: f.pants || "#1e293b",
      boots: f.state === "kick" || f.state === "jumpkick" ? "#f8fafc" : "#111827",
      hipY: -12
    });

    // TORSO (Enemies & NPCs)
    const bodyY = -24 - bob;
    const torsoFill = isAvatar ? "#94a3b8" : f.shirt;
    const torsoBorder = isAvatar ? "#38bdf8" : "#090d16";
    drawRoundedBox(ctx, -7.5, bodyY, 15, 13.5, 1.5, torsoFill, torsoBorder, 1);

    if (isAvatar) {
      drawRect(ctx, -4, bodyY + 2, 8, 9, "#cbd5e1");
      drawRect(ctx, -1.5, bodyY + 3, 3, 7, "#38bdf8");
    } else if (f.style === "tie") {
      drawRect(ctx, -2, bodyY + 0.5, 4, 10, "#f8fafc");
      drawRect(ctx, -1, bodyY + 1, 2, 9, "#ef4444");
    } else if (f.style === "boss") {
      drawRect(ctx, -7, bodyY + 0.5, 14, 3, "#facc15");
      drawRect(ctx, -2, bodyY + 3, 4, 9, "#fef08a");
    }

    // HEAD (Enemies & NPCs)
    const headY = bodyY - 15;
    const headFill = isAvatar ? "#cbd5e1" : f.skin;
    drawRoundedBox(ctx, -7.5, headY, 15.5, 14.5, 2, headFill, "#090d16", 1);

    if (f.style === "federer") {
      // ROGER FEDERER — 20× GRAND SLAM SWISS TENNIS LEGEND (Swiss Polo, Headband, Swiss Watch, Golden Racquet & Trophy!)
      const swing = f.state === "punch" ? -0.65 : Math.sin(time * 0.008) * 0.16;
      // Crisp White Championship Shorts & Swiss-Red Tennis Polo with White Swiss Cross
      drawRoundedBox(ctx, -6.5, -13, 13, 6.5, 1.5, "#ffffff", "#090d16", 0.9);
      drawRoundedBox(ctx, -7.5, bodyY, 15, 13, 2, "#dc2626", "#090d16", 1);
      drawRect(ctx, -7.5, bodyY + 1.5, 15, 2.2, "#ffffff"); // Championship Chest Stripe
      drawRect(ctx, 2.5, bodyY + 4, 3.6, 1.2, "#ffffff"); // Swiss Cross Horizontal
      drawRect(ctx, 3.7, bodyY + 2.8, 1.2, 3.6, "#ffffff"); // Swiss Cross Vertical
      // Head, Chestnut Hair & Iconic White/Red RF Headband
      drawRoundedBox(ctx, -7.5, headY, 15.5, 14.5, 2.5, f.skin, "#090d16", 1);
      drawRoundedBox(ctx, -8.5, headY - 3.5, 17, 6, 2, "#451a03", "#090d16", 0.9);
      drawRoundedBox(ctx, -8, headY + 0.5, 16.5, 3.2, 1, "#ffffff", "#090d16", 0.8);
      drawRect(ctx, -2, headY + 1.3, 10, 1.4, "#dc2626");
      drawRect(ctx, 1.2, headY + 5.5, 2.1, 2.6, "#111827");
      drawRect(ctx, 5.2, headY + 5.5, 2.1, 2.6, "#111827");
      drawRect(ctx, 2, headY + 10.2, 4.2, 1.4, "#ffffff"); // Confident Champion Smile!

      // Front Arm + White Sweatband + Gleaming Gold Swiss Perpetual Watch + Pro Carbon/Gold Tennis Racquet!
      ctx.save();
      ctx.translate(4, bodyY + 4);
      ctx.rotate(swing);
      drawRoundedBox(ctx, -2, -2, 8.5, 4.5, 1.5, f.skin, "#090d16", 0.9);
      drawRect(ctx, 3.2, -2, 2.2, 4.5, "#ffffff"); // Wristband
      drawRoundedBox(ctx, 5, -2.4, 2.6, 5.2, 1, "#facc15", "#090d16", 0.7); // Swiss Luxury Watch!
      // Racquet Grip, Throat & Oval Head with Cross-Strings
      drawRect(ctx, 6.5, -1.2, 6.5, 2.4, "#111827");
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(19.5, 0, 7.2, 5.2, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.85)";
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      for (let rx = 14.5; rx <= 24.5; rx += 2.5) {
        ctx.moveTo(rx, -4.2);
        ctx.lineTo(rx, 4.2);
      }
      for (let ry = -3; ry <= 3; ry += 2) {
        ctx.moveTo(13.5, ry);
        ctx.lineTo(25.5, ry);
      }
      ctx.stroke();
      ctx.restore();

      // Bouncing Optic-Yellow Tennis Ball!
      const ballBounce = Math.abs(Math.sin(time * 0.014)) * 13;
      ctx.beginPath();
      ctx.arc(14, -3 - ballBounce, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = "#bef264";
      ctx.fill();
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = "#090d16";
      ctx.stroke();

      // Basel Center-Court Pedestal & Gleaming 20× Grand Slam Gold Trophy Cup (when stationary NPC)!
      if (!f.isSummonAlly) {
        drawRoundedBox(ctx, -24, -10, 11, 10, 1.5, "#991b1b", "#facc15", 0.9);
        drawRoundedBox(ctx, -22.5, -20, 8, 10, 2.5, "#facc15", "#090d16", 0.9);
        drawRect(ctx, -20, -12, 3, 3, "#fde047");
      }
      ctx.restore();
      return;
    }

    if (f.style === "heidi") {
      // HEIDI OF MAIENFELD (Red Alpine Dirndl Bodice, White Puffed Sleeves, Twin Braids & Little White Goat Schwänli!)
      // White Puffed Sleeves + Red Laced Alpine Bodice + Warm Apron Skirt
      drawRoundedBox(ctx, -9.5, bodyY + 1, 19, 6.5, 2.5, "#ffffff", "#090d16", 0.9);
      drawRoundedBox(ctx, -7, bodyY + 1, 14, 12, 2, "#dc2626", "#090d16", 1);
      drawRect(ctx, -2, bodyY + 2, 4, 8, "#fef08a"); // Gold Dirndl Lacing
      drawRoundedBox(ctx, -8.5, bodyY + 9, 17, 7, 2, "#b91c1c", "#090d16", 0.9);
      drawRect(ctx, -5.5, bodyY + 9.5, 11, 6, "#ffffff"); // Crisp White Alpine Apron
      // Head, Rosy Cheeks, Warm Smile & Twin Chestnut Braids
      drawRoundedBox(ctx, -7.5, headY, 15.5, 14.5, 3, f.skin, "#090d16", 1);
      drawRoundedBox(ctx, -8.5, headY - 3, 17, 6.5, 2.5, "#451a03", "#090d16", 0.9);
      drawRoundedBox(ctx, -10, headY + 4, 3.5, 10, 1.5, "#451a03", "#090d16", 0.8); // Left Braid
      drawRoundedBox(ctx, 7, headY + 4, 3.5, 10, 1.5, "#451a03", "#090d16", 0.8); // Right Braid
      drawRect(ctx, 1, headY + 5, 2.2, 2.8, "#111827");
      drawRect(ctx, 5.2, headY + 5, 2.2, 2.8, "#111827");
      drawRect(ctx, -0.5, headY + 8.5, 2.5, 1.8, "#fb7185"); // Rosy Cheek
      drawRect(ctx, 6, headY + 8.5, 2.5, 1.8, "#fb7185");
      // Little White Alpine Goat "Schwänli" Standing Beside Heidi!
      const gBob = Math.sin(time * 0.01) * 1.2;
      drawRect(ctx, 14, -7, 2.4, 6.5, "#e2e8f0");
      drawRect(ctx, 21, -7, 2.4, 6.5, "#e2e8f0");
      drawRoundedBox(ctx, 12, -14 + gBob, 13, 8, 3, "#ffffff", "#090d16", 0.9);
      drawRect(ctx, 20, -13 + gBob, 3, 6, "#dc2626"); // Red Collar + Gold Goat Bell!
      drawRect(ctx, 21, -8 + gBob, 2.5, 2.5, "#facc15");
      drawRoundedBox(ctx, 21, -19 + gBob, 7.5, 6.5, 2, "#ffffff", "#090d16", 0.9);
      drawRect(ctx, 22, -22 + gBob, 2, 3.5, "#cbd5e1"); // Little Goat Horns
      drawRect(ctx, 25, -22 + gBob, 2, 3.5, "#cbd5e1");
      drawRect(ctx, 25.5, -17 + gBob, 1.8, 1.8, "#090d16");
      ctx.restore();
      return;
    }

    if (f.style === "mohawk") {
      drawRoundedBox(ctx, -3, headY - 6.5, 7, 7.5, 1, f.hair, "#090d16", 0.8);
    } else if (f.style === "cap" || f.style === "skier") {
      drawRoundedBox(ctx, -8, headY - 2.5, 16, 5.5, 1, f.style === "skier" ? "#e11d48" : "#1d4ed8", "#090d16", 0.8);
    } else if (f.style === "terrorist_commando" || f.style === "terrorist_heavy") {
      // Tactical Terrorist Balaclava Mask + Red Night-Vision Goggles + Armored Vest!
      const isHvy = f.style === "terrorist_heavy";
      drawRoundedBox(ctx, -8, headY - 2.5, 16.5, 15, 2.5, isHvy ? "#450a0a" : "#18181b", "#090d16", 1);
      drawRoundedBox(ctx, 0, headY + 3.5, 8.5, 3.8, 1.2, isHvy ? "#f97316" : "#ef4444", "#090d16", 0.8);
      drawRect(ctx, -6, bodyY + 2, 12, 7, isHvy ? "#7f1d1d" : "#27272a"); // Ballistic Plate
      drawRect(ctx, -3, bodyY + 4, 6, 2.2, "#ef4444"); // Red Hazard Stripe
      if (isHvy) {
        drawRoundedBox(ctx, 7, bodyY + 1, 5.5, 15, 1.5, "#3f3f46", "#fde047", 0.9); // Breacher Shield!
      }
    } else if (f.style === "nuclear_commander" || f.style === "bunker_commander") {
      // Terrorist Boss Commander: Armored Officer Beret/Peaked Cap, Glowing Visor & Pauldrons!
      const isNuc = f.style === "nuclear_commander";
      drawRoundedBox(ctx, -9.5, headY - 4.5, 19.5, 7, 2, isNuc ? "#b91c1c" : "#1e293b", "#fde047", 1);
      drawRect(ctx, 0, headY + 3.5, 9, 3.4, isNuc ? "#4ade80" : "#ef4444"); // Glowing Tactical Visor
      drawRoundedBox(ctx, -10, bodyY, 20, 4.5, 1.5, isNuc ? "#facc15" : "#dc2626", "#090d16", 0.9); // Armored Pauldrons
      drawRect(ctx, -4, bodyY + 5, 8, 5, isNuc ? "#16a34a" : "#7f1d1d");
    } else if (f.style === "boss") {
      drawRoundedBox(ctx, -8.5, headY - 4.5, 18.5, 6.5, 1.5, f.hair, "#090d16", 0.8);
      drawRect(ctx, 0, headY + 3, 8.5, 3.2, "#090d16");
    } else {
      drawRoundedBox(ctx, -8, headY - 2.5, 16, 5.5, 1, f.hair, "#090d16", 0.8);
    }

    if (f.onSkis || f.isParagliding) {
      drawRoundedBox(ctx, -1, headY + 3.2, 9.5, 4.2, 1.5, "#f97316", "#090d16", 0.9);
      drawRect(ctx, 0.5, headY + 4, 4, 1.5, "#fef08a");
    } else if (f.state === "hurt") {
      drawRect(ctx, 0, headY + 4, 3, 3, "#ffffff");
      drawRect(ctx, 5, headY + 4, 3, 3, "#ffffff");
    } else if (f.style !== "boss") {
      drawRect(ctx, 1, headY + 5, 2, 3, "#111827");
      drawRect(ctx, 5, headY + 5, 2, 3, "#111827");
    }
    drawRect(ctx, 2, headY + 10.2, 4, f.state === "punch" || f.state === "kick" ? 2.4 : 1.2, "#7f1d1d");

    // Articulated 2-Segment Street Brawler / Boss Arms + Held Weapon!
    drawArticulatedMartialArms(ctx, f, pose, walkCycle, time, {
      sleeve: f.shirt,
      forearm: f.shirt,
      glove: f.skin,
      gloveSize: 2.9,
      shoulderY: bodyY + 3.2,
      thick: 4.0
    });
    if (f.isAirportCriminal && f.state !== "punch") {
      drawRoundedBox(ctx, 3, bodyY + 10, 9, 7, 1.5, "#facc15", "#090d16", 1);
    } else if (f.weapon) {
      const pReach = Math.max(-5, pose.armExtend * 11);
      ctx.save();
      ctx.scale(1 / 2.45, 1 / 2.45);
      drawWeaponSprite(
        ctx,
        f.weapon,
        (f.state === "punch" ? 15 + pReach : 13) * 2.45,
        (bodyY + (f.state === "punch" ? 3 : 6)) * 2.45,
        pose.phase === "windup" ? -0.9 : f.state === "punch" ? 0.82 : -0.35
      );
      ctx.restore();
    }

    ctx.restore();
    drawAttackSlashArc(ctx, f, sx, sy, unit, time);
    drawEnemyTelegraphGlint(ctx, f, sx, sy, unit, time);
    drawHitImpactFlash(ctx, f, sx, sy, unit, time);

    // Enemy Bladestorm Spinning Cyclone!
    if (isBladestorm) {
      ctx.save();
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 4;
      for (let b = 0; b < 3; b++) {
        ctx.beginPath();
        ctx.ellipse(sx, sy - 22 - b * 18, 54 - b * 6, 12, (time * 0.02) % Math.PI, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Entangling Roots / Stun / Sleep Visuals on Enemies!
    if (f.rootTimer > 0 && f.hp > 0) {
      ctx.save();
      ctx.strokeStyle = "#16a34a";
      ctx.lineWidth = 4.5;
      for (let r = 0; r < 3; r++) {
        ctx.beginPath();
        ctx.ellipse(sx, sy - 8 - r * 11, 24 - r * 2, 7, r % 2 === 0 ? 0.18 : -0.18, 0, Math.PI * 2);
        ctx.stroke();
      }
      drawRoundedBox(ctx, sx - 18, sy - 4, 9, 6, 3, "#4ade80");
      drawRoundedBox(ctx, sx + 10, sy - 16, 9, 6, 3, "#fde047");
      ctx.restore();
    }
    if (f.stunTimer > 0 && f.hp > 0) {
      const spin = time * 0.01;
      for (let s = 0; s < 3; s++) {
        const ang = spin + s * 2.09;
        drawRoundedBox(ctx, sx + Math.cos(ang) * 18 - 4, sy - 96 + Math.sin(ang) * 5, 8, 8, 4, "#fde047", "#090d16", 1);
      }
    }
    if (f.sleepTimer > 0 && f.hp > 0) {
      drawCrispText(ctx, "Zzz", sx + 18, sy - 96 - Math.sin(time * 0.008) * 6, { size: 15, color: "#c084fc" });
    }
    if ((f.quillPoisonTimer || 0) > 0 && f.hp > 0) {
      // Quillbeast Passive Venom Bubbles (Slowed Move Speed & Attack Speed)!
      for (let vp = 0; vp < 3; vp++) {
        const vx = sx - 12 + vp * 12;
        const vy = sy - 34 - ((time * 0.04 + vp * 9) % 22);
        drawRoundedBox(ctx, vx - 3, vy - 3, 6, 6, 3, "#4ade80", "#14532d", 1);
      }
    }

    // Draw Enemy Level Badge, HP Bar & MP Bar!
    if (!f.isPlayer && f.hp > 0 && f.type !== "boss") {
      const badgeY = f.isParagliding ? sy - 186 : sy - 110;
      drawEnemyHeader(ctx, f, sx, badgeY, playerLevel);
    }
  }

  function drawMotorcycleGangEnemy(ctx, f, sx, sy, groundY, unit, time, playerLevel) {
    const isCaptain = f.type === "moto_captain" || f.style === "moto_captain";
    const dir = f.facing || -1;
    const isKO = f.state === "ko";
    const isHurt = f.state === "hurt" || f.state === "down";
    const isCharging = (f.motoChargeTimer || 0) > 0;
    const isRevving = (f.motoWindup || 0) > 0;
    const wheelSpin = (time * (isCharging ? 0.065 : 0.032)) % (Math.PI * 2);
    const engineVib = isKO ? 0 : Math.sin(time * (isCharging || isRevving ? 0.09 : 0.045)) * 1.4;

    // Wide 3D Chopper Directional Cast Shadow + Boss Captain Ring
    const motoDepth = getDepthPerspectiveScale(groundY);
    drawUnitShadow3D(ctx, sx, groundY - 1, 48 * (f.scale || 1) * motoDepth, 9 * (f.scale || 1) * motoDepth, f.y || 0, {
      contactAlpha: 0.42
    });
    if ((isCaptain || f.isElite || f.isBoss || f.isSceneLeader) && !isKO) {
      drawGroundTacticalRing(
        ctx,
        sx,
        groundY - 1,
        52 * (f.scale || 1) * motoDepth,
        10 * (f.scale || 1) * motoDepth,
        f.isSceneLeader ? (f.leaderAura || "#facc15") : "#ef4444",
        {
          isBoss: true,
          time,
          facing: dir
        }
      );
    }

    ctx.save();
    ctx.translate(sx, sy + engineVib);
    ctx.scale(dir * (f.scale || 1) * motoDepth, (f.scale || 1) * motoDepth);

    if (isKO) {
      ctx.translate(0, -8);
      ctx.rotate(-0.42);
    } else if (isCharging) {
      // Aggressive Front-Wheel Wheelie Tilt!
      ctx.rotate(-0.18);
    } else if (isRevving) {
      ctx.rotate(-0.09);
    }

    // 1. Twin Swept-Back Chrome Exhaust Pipes + Smoke / Nitro Flames!
    drawRoundedBox(ctx, -46, -18, 34, 5, 2, "#cbd5e1", "#090d16", 1.5);
    drawRoundedBox(ctx, -42, -12, 32, 5, 2, "#94a3b8", "#090d16", 1.5);
    if (!isKO) {
      if (isCharging) {
        // Blazing Orange/Yellow Nitro Exhaust Flame!
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.moveTo(-46, -19);
        ctx.lineTo(-72 - Math.sin(time * 0.08) * 8, -14);
        ctx.lineTo(-46, -9);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(-52, -14, 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Drifting Exhaust Smoke Puffs
        for (let pIdx = 0; pIdx < 2; pIdx++) {
          const puffT = ((time * 0.05 + pIdx * 12) % 24) / 24;
          ctx.fillStyle = `rgba(203, 213, 225, ${0.5 * (1 - puffT)})`;
          ctx.beginPath();
          ctx.arc(-48 - puffT * 22, -16 - puffT * 8, 4 + puffT * 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // 2. Fat Rear & Front Chopper Tires + Spinning Chrome Wire Spokes!
    for (const [wx, wy, rad] of [[-28, -15, 15], [31, -15, 15]]) {
      ctx.beginPath();
      ctx.arc(wx, wy, rad, 0, Math.PI * 2);
      ctx.fillStyle = "#090d16";
      ctx.fill();
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = isCaptain ? "#facc15" : "#cbd5e1";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(wx, wy, rad - 5, 0, Math.PI * 2);
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Rotating Chrome Spokes
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1.4;
      for (let sp = 0; sp < 4; sp++) {
        const a = wheelSpin + (sp * Math.PI) / 2;
        ctx.beginPath();
        ctx.moveTo(wx - Math.cos(a) * (rad - 4), wy - Math.sin(a) * (rad - 4));
        ctx.lineTo(wx + Math.cos(a) * (rad - 4), wy + Math.sin(a) * (rad - 4));
        ctx.stroke();
      }
    }

    // 3. V-Twin Chrome Engine Block, Chassis & Extended Chopper Front Forks!
    drawRoundedBox(ctx, -15, -28, 26, 17, 4, "#334155", "#090d16", 1.8);
    drawRoundedBox(ctx, -11, -25, 8, 12, 2, "#e2e8f0", "#090d16", 1.2);
    drawRoundedBox(ctx, -1, -25, 8, 12, 2, "#cbd5e1", "#090d16", 1.2);

    // Raked Chrome Front Forks + Glowing Halogen Headlight & Asphalt Light Cone
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(14, -44);
    ctx.lineTo(31, -15);
    ctx.stroke();

    if (!isKO) {
      ctx.fillStyle = isCharging || isRevving ? "rgba(254, 240, 138, 0.36)" : "rgba(254, 240, 138, 0.18)";
      ctx.beginPath();
      ctx.moveTo(26, -38);
      ctx.lineTo(86, -24);
      ctx.lineTo(86, -4);
      ctx.closePath();
      ctx.fill();
    }
    drawRoundedBox(ctx, 20, -43, 9, 8, 3, "#fef08a", "#090d16", 1.5);

    // 4. Sculpted Teardrop Fuel Tank & Stepped Leather Chopper Saddle (Regional Gang Colors)!
    const tankCol = isCaptain ? "#f59e0b" : f.hair || "#dc2626";
    drawRoundedBox(ctx, -4, -39, 24, 12, 5, tankCol, "#090d16", 1.8);
    drawRect(ctx, 0, -35, 16, 3, isCaptain ? "#090d16" : "#fde047"); // Flame / Racing Stripe!
    drawRoundedBox(ctx, -24, -35, 22, 8, 3, "#1e293b", "#090d16", 1.5);

    // 5. Outlaw Biker Rider Seated on Chopper (Leather Jacket, Spiked Shoulder, Visor Helmet & Steel Chain)!
    // Biker Boot on Forward Footpeg
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 6.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-12, -34);
    ctx.lineTo(6, -18);
    ctx.stroke();
    drawRoundedBox(ctx, 3, -21, 10, 6, 2, "#090d16", "#94a3b8", 1);

    // Studded Regional Gang Leather Biker Jacket Torso
    const jacketCol = isHurt ? "#ffffff" : f.shirt || (isCaptain ? "#7f1d1d" : "#18181b");
    drawRoundedBox(ctx, -20, -60, 22, 27, 4, jacketCol, "#090d16", 1.8);
    drawRect(ctx, -14, -56, 4, 18, "#e2e8f0"); // Chrome Zipper
    if (isCaptain) {
      drawRoundedBox(ctx, -22, -63, 12, 7, 2, "#facc15", "#090d16", 1.3); // Gold Road-Captain Epaulette!
    }

    // Outlaw Biker Helmet + Glowing Red/Gold Visor
    drawRoundedBox(ctx, -17, -77, 20, 18, 6, isCaptain ? "#090d16" : "#27272a", "#090d16", 1.8);
    drawRoundedBox(ctx, -5, -72, 10, 6, 2, isCaptain ? "#fde047" : "#ef4444", "#090d16", 1.1);
    if (isCaptain) {
      // Spiked Chrome Helmet Crest
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.moveTo(-12, -77);
      ctx.lineTo(-6, -85);
      ctx.lineTo(-2, -77);
      ctx.closePath();
      ctx.fill();
    }

    // Ape-Hanger Handlebars + Biker Arm (or Swinging Heavy Iron Chain / Pipe on Attack!)
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(14, -44);
    ctx.lineTo(9, -56);
    ctx.stroke();

    if (f.state === "punch" || f.state === "kick" || isCharging) {
      // Swinging Heavy Steel Biker Chain / Iron Pipe!
      drawRoundedBox(ctx, -6, -56, 22, 7, 3, jacketCol, "#090d16", 1.4);
      const chainSpin = time * 0.045;
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 3.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(15, -53);
      ctx.lineTo(36 + Math.cos(chainSpin) * 8, -58 + Math.sin(chainSpin) * 10);
      ctx.stroke();
      ctx.setLineDash([]);
      drawRoundedBox(ctx, 33 + Math.cos(chainSpin) * 8, -62 + Math.sin(chainSpin) * 10, 9, 9, 3, "#facc15", "#090d16", 1.3);
    } else {
      // Leather-Gloved Arm Gripping Chopper Throttle!
      ctx.strokeStyle = jacketCol;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-8, -54);
      ctx.lineTo(9, -55);
      ctx.stroke();
      drawRoundedBox(ctx, 6, -58, 7, 6, 2, "#090d16", "#ef4444", 1);
    }

    ctx.restore();

    if (f.hp > 0) {
      drawEnemyHeader(ctx, f, sx, sy - 96, playerLevel);
    }
  }

  function drawEnemyHeader(ctx, e, sx, topY, playerLevel) {
    const t = window.ZCR.t || ((k) => k);
    const lvCol =
      e.level > playerLevel + 1
        ? "#ef4444"
        : e.level > playerLevel
        ? "#facc15"
        : "#4ade80";

    const ccTag =
      e.hexTimer > 0
        ? ` 🐸${t("hudHexed")}`
        : e.stunTimer > 0
        ? ` ★${t("hudStunned")}`
        : e.sleepTimer > 0
        ? ` 💤${t("hudSlept")}`
        : e.rootTimer > 0
        ? ` 🌿${t("hudRooted")}`
        : (e.quillPoisonTimer || 0) > 0
        ? " ☠️VENOM"
        : "";
    const skIcon = e.skillBadge ? ` ${e.skillBadge}` : "";
    const nightIcon = window.ZCR && window.ZCR.game && window.ZCR.game.isNight ? " 🌙" : "";
    const isLead = Boolean(e.isSceneLeader);
    const tacticGlyph =
      isLead && e.leaderTactic === "focus_strike"
        ? " 🎯"
        : isLead && e.leaderTactic === "guard_me"
        ? " 🛡️"
        : isLead && e.leaderTactic === "regroup_heal"
        ? " 💚"
        : isLead
        ? " 🧭"
        : "";
    const label = e.isAirportCriminal
      ? `🚨 Lv.${e.level}${skIcon}${nightIcon}${ccTag}`
      : isLead
      ? `👑 Lv.${e.level}${tacticGlyph}${nightIcon}${ccTag}`
      : `Lv.${e.level}${skIcon}${nightIcon}${ccTag}`;

    // Drawn Golden 3-Point Hero Crown Emblem directly above Hero-Class Scene Leaders!
    if (isLead) {
      ctx.save();
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.6;
      const cy = topY - 24;
      ctx.beginPath();
      ctx.moveTo(sx - 10, cy + 4);
      ctx.lineTo(sx - 12, cy - 5);
      ctx.lineTo(sx - 5, cy - 1);
      ctx.lineTo(sx, cy - 8);
      ctx.lineTo(sx + 5, cy - 1);
      ctx.lineTo(sx + 12, cy - 5);
      ctx.lineTo(sx + 10, cy + 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    drawCrispText(ctx, label, sx, topY - 8, {
      size: isLead ? 13.5 : 13,
      align: "center",
      color: ccTag ? "#fde047" : isLead ? "#fde047" : lvCol,
      outlineWidth: 3
    });

    // Mini HP bar + Mini MP bar + 4 Hero Skill Readiness Pips for Scene Leaders!
    const bw = e.isAirportCriminal ? 64 : isLead ? 60 : 44;
    drawRoundedBox(ctx, sx - bw / 2, topY - 4, bw, isLead ? 7 : 6, 3, "#0f172a", isLead ? "#facc15" : null, isLead ? 1.4 : 0);
    const fillW = Math.max(2, Math.round((bw - 2) * (e.hp / e.maxHp)));
    drawRect(
      ctx,
      sx - bw / 2 + 1,
      topY - 3,
      fillW,
      isLead ? 5 : 4,
      e.isAirportCriminal ? "#f97316" : isLead ? (e.leaderAccent || "#f59e0b") : "#ef4444"
    );

    if (e.maxMp > 0) {
      const mpY = isLead ? topY + 4 : topY + 3;
      drawRoundedBox(ctx, sx - bw / 2, mpY, bw, 4.5, 2, "#090d16");
      const mpW = Math.round((bw - 2) * Math.max(0, e.mp / e.maxMp));
      if (mpW > 0) drawRect(ctx, sx - bw / 2 + 1, mpY + 1, mpW, 2.5, "#38bdf8");
    }

    if (isLead && Array.isArray(e.leaderSkills) && e.leaderSkills.length > 0) {
      const pipY = topY + 12;
      const count = Math.min(4, e.leaderSkills.length);
      const startX = sx - ((count - 1) * 10) * 0.5;
      for (let pi = 0; pi < count; pi++) {
        const sk = e.leaderSkills[pi];
        const ready = !e.leaderSkillCds || (e.leaderSkillCds[sk] || 0) <= 0;
        ctx.fillStyle = ready ? "#fde047" : "#334155";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(startX + pi * 10, pipY, 2.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
  }

  // --- WORLD RENDERER FOR ALL 18 SWISS ZONES ---
  function drawZoneWorld(
    ctx,
    zone,
    allZones,
    camX,
    time,
    tram,
    nearDoor,
    nearTransit,
    nearFountain,
    player
  ) {
    const W = 1280;
    const H = 720;
    const {
      drawVBZTramVehicle,
      drawVBZBusVehicle,
      drawMobilityCar,
      drawSwissTaxi,
      drawSwissAirplane,
      drawSBBTrainVehicle,
      drawLakeShipVehicle,
      drawAlpineGondola
    } = window.ZCR;

    // 1. Sky (Dynamic Day / Sunset / Starry Night + Sunny / Rainy / Snowy Overcast!)
    const env = window.ZCR && window.ZCR.game ? window.ZCR.game : null;
    const isIndoorZone = zone.theme === "hallenbad" || zone.theme === "prime_interior" || Boolean(zone.isUnderground);
    const tPhase = !isIndoorZone && env ? env.timePhase || "day" : "day";
    const wKind = !isIndoorZone && env ? env.weather || "sunny" : "indoor";

    const skyGrad = ctx.createLinearGradient(0, 0, 0, 440);
    if (tPhase === "night") {
      skyGrad.addColorStop(0, "#030712");
      skyGrad.addColorStop(0.55, "#0f172a");
      skyGrad.addColorStop(1, "#1e1b4b");
    } else if (tPhase === "dusk") {
      skyGrad.addColorStop(0, "#1e1b4b");
      skyGrad.addColorStop(0.52, "#9d174d");
      skyGrad.addColorStop(1, "#f97316");
    } else if (tPhase === "dawn") {
      skyGrad.addColorStop(0, "#1e3a8a");
      skyGrad.addColorStop(0.55, "#f472b6");
      skyGrad.addColorStop(1, "#fde047");
    } else if (wKind === "rainy") {
      skyGrad.addColorStop(0, "#1e293b");
      skyGrad.addColorStop(1, "#64748b");
    } else if (wKind === "snowy") {
      skyGrad.addColorStop(0, "#334155");
      skyGrad.addColorStop(1, "#cbd5e1");
    } else {
      skyGrad.addColorStop(0, zone.skyTop);
      skyGrad.addColorStop(1, zone.skyBottom);
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, 440);

    // Sky Celestials: Radiant Sun (Sunny Day), Crescent Moon & Stars (Night), or Storm/Snow Clouds!
    if (!isIndoorZone) {
      if (tPhase === "night") {
        // Twinkling Stars across Night Sky
        for (let si = 0; si < 28; si++) {
          const sxStar = ((si * 137 + 45) % 1240) + 20;
          const syStar = ((si * 61 + 18) % 210) + 16;
          const twinkle = 0.35 + Math.abs(Math.sin(time * 0.004 + si * 1.7)) * 0.65;
          ctx.fillStyle = `rgba(248, 250, 252, ${twinkle.toFixed(2)})`;
          ctx.fillRect(sxStar, syStar, si % 3 === 0 ? 3 : 2, si % 3 === 0 ? 3 : 2);
        }
        // Glowing Crescent Moon
        const moonX = 1060 - (camX * 0.04) % 120;
        const moonY = 82;
        ctx.fillStyle = "rgba(254, 240, 138, 0.18)";
        ctx.beginPath();
        ctx.arc(moonX, moonY, 44, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(moonX, moonY, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#080d1a";
        ctx.beginPath();
        ctx.arc(moonX + 9, moonY - 5, 20, 0, Math.PI * 2);
        ctx.fill();
      } else if (wKind === "sunny") {
        // Radiant Sun & Rotating Golden Corona Rays
        const sunX = tPhase === "dawn" ? 240 : tPhase === "dusk" ? 1040 : 980;
        const sunY = tPhase === "dawn" || tPhase === "dusk" ? 158 : 84;
        const sunCol = tPhase === "dusk" ? "#fb923c" : "#fde047";
        ctx.fillStyle = tPhase === "dusk" ? "rgba(251, 146, 60, 0.25)" : "rgba(253, 224, 71, 0.26)";
        ctx.beginPath();
        ctx.arc(sunX, sunY, 54 + Math.sin(time * 0.005) * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = sunCol;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 28, 0, Math.PI * 2);
        ctx.fill();
      }

      if (wKind === "rainy" || wKind === "snowy") {
        // Drifting Overcast Cloud Banks
        const cloudCol = tPhase === "night"
          ? "rgba(15, 23, 42, 0.78)"
          : wKind === "rainy"
          ? "rgba(51, 65, 85, 0.68)"
          : "rgba(226, 232, 240, 0.65)";
        ctx.fillStyle = cloudCol;
        for (let ci = 0; ci < 6; ci++) {
          const cx = ((ci * 250 + Math.floor(time * 0.018)) % 1460) - 90;
          const cy = 48 + (ci % 3) * 26;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 95, 26, 0, 0, Math.PI * 2);
          ctx.ellipse(cx + 48, cy + 6, 72, 22, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    const farX = -camX * 0.22;
    const iso45 = isIso45View();
    const hy = getWorldHorizonY();
    const zShortFn = (zObj) => (window.ZCR && window.ZCR.getZoneShortName ? window.ZCR.getZoneShortName(zObj) : (zObj && zObj.shortName) || "");
    const locFn = window.ZCR && window.ZCR.locText ? window.ZCR.locText : (o) => (o && o.en) || "";

    // In 45° Oblique Top-Down Isometric View, foreshorten background architecture vertically (cos 45° ≈ 0.68) anchored flush at hy=276!
    ctx.save();
    if (iso45) {
      ctx.translate(0, hy);
      ctx.scale(1, 0.68);
      ctx.translate(0, -464);
    } else {
      ctx.translate(0, WORLD_BG_SHIFT);
    }

    // 2. SPECIALIZED SWISS LANDMARKS & 3-LAYER VERTICAL SCENES (UPPER ROOFTOPS / SKYBRIDGES / UNDERGROUND)!
    if (zone.theme === "upper_rooftop" || zone.theme === "upper_skybridge" || zone.theme === "upper_ridge") {
      // HIGH-ALTITUDE PANORAMA: Clouds Below the Roofline + Distant Alps/City Skyline + 3D Rooftop Parapet!
      const isSky = zone.theme === "upper_skybridge";
      const isRidge = zone.theme === "upper_ridge";
      // Drifting High-Altitude Cloud Banks Below the Parapet
      ctx.fillStyle = tPhase === "night" ? "rgba(30, 41, 59, 0.55)" : "rgba(255, 255, 255, 0.42)";
      for (let ci = 0; ci < 8; ci++) {
        const cx = ((ci * 220 + Math.floor(time * 0.012) - Math.floor(camX * 0.14)) % 1560 + 1560) % 1560 - 120;
        const cy = 278 + (ci % 3) * 28;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 92, 22, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 50, cy + 5, 68, 18, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Distant Alpine Peaks & Panoramic City Towers Peeking Above the Parapet!
      for (let m = 0; m < 6; m++) {
        const mx = m * 310 - ((camX * 0.16) % 310);
        const mh = isRidge ? 195 + (m % 3) * 35 : 135 + (m % 2) * 32;
        drawFacetedMountain(ctx, mx, 398, 250, mh, {
          leftCol: tPhase === "night" ? "#1e293b" : "#64748b",
          rightCol: tPhase === "night" ? "#0f172a" : "#475569",
          snowRatio: isRidge ? 0.52 : 0.34
        });
      }
      if (!isRidge) {
        for (let t = 0; t < 11; t++) {
          const tx = t * 145 - ((camX * 0.28) % 145);
          const th = 95 + ((t * 47 + zone.id * 13) % 115);
          const tw = 66 + (t % 3) * 18;
          const bCol = isSky ? "#1e293b" : t % 2 === 0 ? "#334155" : "#475569";
          drawIsoBox(ctx, tx, 404 - th, tw, th, 10, 7, bCol, "#64748b", "#0f172a", { stroke: "#090d16", lineWidth: 1.4 });
          // Lit Skyline Windows
          for (let wy = 404 - th + 14; wy < 386; wy += 18) {
            for (let wx = tx + 10; wx < tx + tw - 12; wx += 14) {
              const lit = (wx + wy + t) % 3 !== 0;
              drawRect(ctx, wx, wy, 7, 9, lit ? (isSky ? "#38bdf8" : "#fef08a") : "#0f172a");
            }
          }
        }
      }

      // 3D Rooftop Concrete/Glass Safety Parapet Running Across Entire Arena!
      const paraBase = isSky ? "#1e293b" : isRidge ? "#57534e" : "#64748b";
      const paraTop = isSky ? "#38bdf8" : isRidge ? "#a8a29e" : "#94a3b8";
      drawIsoBox(ctx, -40, 396, W + 80, 68, 0, 12, paraBase, paraTop, "#1e293b", { stroke: "#090d16", lineWidth: 2 });
      // Metallic Safety Guardrail Along Parapet Top
      drawRect(ctx, 0, 366, W, 5, isSky ? "#7dd3fc" : "#cbd5e1");
      drawRect(ctx, 0, 381, W, 3, isSky ? "#38bdf8" : "#94a3b8");
      for (let rx = -(camX % 96); rx < W + 96; rx += 96) {
        drawRect(ctx, rx, 364, 5, 34, isSky ? "#0284c7" : "#475569");
        if (isSky) {
          ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
          ctx.fillRect(rx + 5, 369, 91, 27);
        }
      }

      // World-Anchored 3D Rooftop Features (Water Tower, Spinning HVAC Fans, Rooftop Billboard, Solar Panels, Helipad)!
      const numUnits = Math.ceil(zone.width / 520);
      for (let u = 0; u < numUnits; u++) {
        const ux = 260 + u * 520 - camX;
        if (ux < -220 || ux > W + 220) continue;
        if (isRidge) {
          // Alpine Summit Cairn & Pine Tops Peeking Over Cliff
          drawIsoBox(ctx, ux - 28, 358, 56, 42, 12, 8, "#78716c", "#d6d3d1", "#44403c", { stroke: "#090d16", lineWidth: 1.8 });
          if (u % 2 === 1) {
            drawIsoBox(ctx, ux - 6, 260, 12, 102, 5, 3, "#78350f", "#b45309", "#451a03", { stroke: "#090d16", lineWidth: 1.4 });
            drawIsoBox(ctx, ux - 52, 286, 104, 24, 6, 4, "#facc15", "#fef08a", "#ca8a04", { stroke: "#090d16", lineWidth: 1.8 });
            drawCrispText(ctx, `▲ ${zone.shortName}`, ux, 303, { size: 11.5, align: "center", color: "#090d16", outline: null });
          }
        } else if (isSky) {
          // Glowing Holographic Skybridge Arch & Tilted Solar Panels
          drawIsoBox(ctx, ux - 74, 332, 148, 66, 14, 10, "#0f172a", "#38bdf8", "#0284c7", { stroke: "#7dd3fc", lineWidth: 2 });
          drawRect(ctx, ux - 64, 342, 128, 44, "rgba(14, 165, 233, 0.28)");
          drawCrispText(ctx, u % 2 === 0 ? `SKYBRIDGE • 2F` : `${zone.city} LABS`, ux, 368, { size: 12.5, align: "center", color: "#7dd3fc", outline: null });
        } else {
          if (u % 3 === 0) {
            // Classic Arcade 3D Rooftop Water Tower on Steel Stilts!
            drawRect(ctx, ux - 26, 326, 6, 74, "#334155");
            drawRect(ctx, ux + 20, 326, 6, 74, "#334155");
            drawIsoCylinder(ctx, ux, 328, 36, 10, 68, "#92400e", "#d97706", "#451a03", "#b45309", { shadow: false, innerRim: false });
            ctx.fillStyle = "#475569";
            ctx.beginPath();
            ctx.moveTo(ux - 38, 260);
            ctx.lineTo(ux, 230);
            ctx.lineTo(ux + 38, 260);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = "#090d16";
            ctx.lineWidth = 2;
            ctx.stroke();
          } else if (u % 3 === 1) {
            // Glowing Neon Rooftop Billboard!
            drawRect(ctx, ux - 86, 338, 8, 62, "#334155");
            drawRect(ctx, ux + 78, 338, 8, 62, "#334155");
            drawIsoBox(ctx, ux - 104, 266, 208, 72, 10, 6, "#0f172a", "#475569", "#020617", { stroke: "#38bdf8", lineWidth: 2.4 });
            drawCrispText(ctx, `${zone.city} • 2F ROOFTOP`, ux, 298, { size: 14, align: "center", color: "#fde047", outline: null });
            drawCrispText(ctx, "★ UPPER FIGHT ARENA ★", ux, 320, { size: 11.5, align: "center", color: "#38bdf8", outline: null });
          } else {
            // 3D Industrial HVAC Unit with Spinning Fan Blades!
            drawIsoBox(ctx, ux - 52, 344, 104, 54, 14, 10, "#475569", "#94a3b8", "#1e293b", { stroke: "#090d16", lineWidth: 2 });
            ctx.fillStyle = "#0f172a";
            ctx.beginPath();
            ctx.arc(ux, 372, 19, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#cbd5e1";
            ctx.lineWidth = 3;
            const fAng = time * 0.012 + u;
            for (let b = 0; b < 4; b++) {
              const ba = fAng + (b * Math.PI) / 2;
              ctx.beginPath();
              ctx.moveTo(ux, 372);
              ctx.lineTo(ux + Math.cos(ba) * 16, 372 + Math.sin(ba) * 16);
              ctx.stroke();
            }
          }
        }
      }
      // Painted Rooftop Helipad Circle on Deck Center (visible after WORLD_BG_SHIFT restore below via subtle marking)
    } else if (
      zone.theme === "under_subway" ||
      zone.theme === "under_vault" ||
      zone.theme === "under_catacomb" ||
      zone.theme === "under_server" ||
      zone.theme === "under_cavern"
    ) {
      // SUBTERRANEAN UNDERGROUND ARENA: City-Specific Vaulted Arches, Overhead Tube/Torch Lighting & Real Architecture!
      const uProf =
        zone.underProfile ||
        (window.ZCR && window.ZCR.getUndergroundStyleProfile ? window.ZCR.getUndergroundStyleProfile(zone) : null) ||
        {};
      const dk = uProf.detailKind || "";
      const isVault = zone.theme === "under_vault" || dk === "vault";
      const isCatacomb = zone.theme === "under_catacomb" || dk.includes("catacomb");
      const isServer = zone.theme === "under_server" || dk === "server" || dk === "cern_lhc";
      const isCavern = zone.theme === "under_cavern" || dk === "cavern";
      const wallBack = uProf.wallBack || (isCatacomb ? "#1c1917" : isCavern ? "#0f172a" : isServer ? "#020617" : "#111827");
      const pillarFace = uProf.pillarCol || (isCatacomb ? "#44403c" : isCavern ? "#334155" : isVault ? "#475569" : "#334155");
      const pillarTop = uProf.trimCol || (isCatacomb ? "#78716c" : isServer ? "#0ea5e9" : "#64748b");
      const accentGlow = uProf.lightCol || (isServer ? "#22d3ee" : isCavern ? "#38bdf8" : isCatacomb ? "#f97316" : isVault ? "#facc15" : "#fef08a");

      // Solid Subterranean Ceiling & Back Tunnel Wall
      drawRect(ctx, 0, 56, W, 412, wallBack);
      // Heavy Ceiling Cross-Beams
      drawRect(ctx, 0, 56, W, 38, uProf.ceilingCol || "#090d16");
      drawRect(ctx, 0, 92, W, 6, uProf.trimCol || (isServer ? "#0284c7" : "#334155"));

      // Repeating 3D Tunnel Arches, Pillars & Overhead Lighting Cones
      const bayW = 340;
      const numBays = Math.ceil(zone.width / bayW) + 1;
      for (let bi = 0; bi < numBays; bi++) {
        const bx = bi * bayW - camX;
        if (bx > W + 80 || bx + bayW < -80) continue;

        // Recessed Arch Interior colored to match each city's signature tile/stone/bedrock!
        ctx.fillStyle = uProf.wallArchFill || (isCatacomb ? "#292524" : isCavern ? "#164e63" : isServer ? "#0f172a" : "#1e293b");
        ctx.beginPath();
        ctx.moveTo(bx + 36, 464);
        ctx.lineTo(bx + 36, 185);
        ctx.quadraticCurveTo(bx + bayW / 2, 108, bx + bayW - 36, 185);
        ctx.lineTo(bx + bayW - 36, 464);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 3;
        ctx.stroke();

        // Theme-Specific Subterranean Interior Details!
        const cx = bx + bayW / 2;
        if (isVault) {
          // Massive Circular 3D Armored Swiss Bank Vault Door!
          if (bi % 2 === 0) {
            ctx.fillStyle = "#64748b";
            ctx.beginPath();
            ctx.arc(cx, 310, 82, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#090d16";
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.fillStyle = "#334155";
            ctx.beginPath();
            ctx.arc(cx, 310, 66, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#facc15";
            ctx.lineWidth = 3;
            ctx.stroke();
            // Spoked Vault Locking Wheel
            for (let sp = 0; sp < 6; sp++) {
              const sa = (sp * Math.PI) / 3 + Math.sin(time * 0.001 + bi) * 0.08;
              ctx.beginPath();
              ctx.moveTo(cx, 310);
              ctx.lineTo(cx + Math.cos(sa) * 32, 310 + Math.sin(sa) * 32);
              ctx.stroke();
            }
            ctx.fillStyle = "#facc15";
            ctx.beginPath();
            ctx.arc(cx, 310, 12, 0, Math.PI * 2);
            ctx.fill();
            drawCrispText(ctx, `SWISS VAULT #${bi + 1}`, cx, 212, { size: 12, align: "center", color: "#fde047", outline: null });
          } else {
            // Stacked Gold Bullion Bars behind Security Grate!
            for (let r = 0; r < 4; r++) {
              for (let c = 0; c < 4 - r; c++) {
                drawIsoBox(ctx, cx - 58 + c * 28 + r * 14, 392 - r * 16, 24, 14, 6, 4, "#eab308", "#fef08a", "#a16207", { stroke: "#090d16", lineWidth: 1.2 });
              }
            }
            for (let gx = cx - 72; gx <= cx + 72; gx += 18) {
              drawRect(ctx, gx, 250, 3, 180, "rgba(148, 163, 184, 0.55)");
            }
          }
        } else if (isServer) {
          // Glowing AI Compute Server Racks & Fiber Pipes!
          for (let rk = -1; rk <= 1; rk++) {
            const rx = cx + rk * 72 - 26;
            drawIsoBox(ctx, rx, 224, 52, 226, 8, 5, "#0f172a", "#334155", "#020617", { stroke: "#0ea5e9", lineWidth: 1.6 });
            for (let ly = 238; ly < 430; ly += 16) {
              const on = Math.floor(time * 0.006 + ly + rk * 7 + bi) % 3 !== 0;
              drawRect(ctx, rx + 8, ly, 26, 5, "#1e293b");
              drawRect(ctx, rx + 38, ly, 6, 5, on ? (ly % 32 === 0 ? "#4ade80" : "#22d3ee") : "#334155");
            }
          }
        } else if (isCavern) {
          // Glowing Glacial Quartz/Ice Crystals & Timber Mine Supports!
          const crCols = ["#38bdf8", "#7dd3fc", "#0284c7"];
          for (let cr = -2; cr <= 2; cr++) {
            const cxh = cx + cr * 34;
            const ch = 48 + ((Math.abs(cr) * 19 + bi * 13) % 44);
            ctx.fillStyle = crCols[Math.abs(cr) % 3];
            ctx.beginPath();
            ctx.moveTo(cxh - 12, 444);
            ctx.lineTo(cxh, 444 - ch);
            ctx.lineTo(cxh + 12, 444);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = "#e0f2fe";
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
          drawRect(ctx, bx + 42, 190, 14, 270, "#78350f");
          drawRect(ctx, bx + bayW - 56, 190, 14, 270, "#78350f");
          drawRect(ctx, bx + 38, 184, bayW - 76, 16, "#92400e");
        } else if (isCatacomb) {
          // Medieval Stonework Courses & Iron Portcullis Cellar Grate!
          for (let sy = 220; sy < 450; sy += 26) {
            drawRect(ctx, bx + 44, sy, bayW - 88, 2, "rgba(12, 10, 9, 0.55)");
          }
          drawRoundedBox(ctx, cx - 54, 270, 108, 178, 18, "#0c0a09", "#78716c", 3);
          for (let gx = cx - 42; gx <= cx + 42; gx += 16) {
            drawRect(ctx, gx, 274, 4, 170, "#57534e");
          }
          for (let gy = 304; gy <= 424; gy += 30) {
            drawRect(ctx, cx - 50, gy, 100, 4, "#57534e");
          }
        } else {
          // City-Specific Underground Concourse: London Roundel, NYC Bullets, Stockholm Art, Berlin Yellow, Swiss Mondaine Clock, Asian Arcade, etc.!
          for (let ty = 210; ty < 420; ty += 28) {
            drawRect(ctx, bx + 40, ty, bayW - 80, 1.5, "rgba(15, 23, 42, 0.16)");
          }
          if (dk === "london_tube") {
            ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 9;
            ctx.beginPath(); ctx.arc(cx, 286, 30, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = "#ffffff";
            ctx.beginPath(); ctx.arc(cx, 286, 22, 0, Math.PI * 2); ctx.fill();
            drawRect(ctx, cx - 44, 276, 88, 20, "#1d4ed8");
            drawCrispText(ctx, "UNDERGROUND", cx, 290, { size: 9.8, align: "center", color: "#ffffff", outline: null });
          } else if (dk === "nyc_mta") {
            drawRect(ctx, bx + 42, 206, bayW - 84, 16, "#14532d");
            drawRect(ctx, cx - 102, 238, 204, 42, "#090d16");
            for (const [ox, ch, col] of [[-62, "A", "#2563eb"], [-32, "C", "#2563eb"], [-2, "1", "#dc2626"]]) {
              ctx.fillStyle = col;
              ctx.beginPath(); ctx.arc(cx + ox, 259, 11, 0, Math.PI * 2); ctx.fill();
              drawCrispText(ctx, ch, cx + ox, 263, { size: 12, align: "center", color: "#ffffff", outline: null });
            }
            drawCrispText(ctx, "SUBWAY", cx + 48, 263, { size: 12, align: "center", color: "#ffffff", outline: null });
          } else if (dk === "swiss_shopville") {
            drawIsoBox(ctx, cx - 104, 222, 208, 36, 6, 4, "#005bbb", "#1d4ed8", "#1e3a8a", { stroke: "#ffffff", lineWidth: 2 });
            drawCrispText(ctx, uProf.stationLabel || "SHOPVILLE • SBB", cx, 246, { size: 12.5, align: "center", color: "#ffffff", outline: null });
            ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#334155"; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(cx, 314, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2;
            const sa = (time * 0.004) % (Math.PI * 2);
            ctx.beginPath(); ctx.moveTo(cx, 314); ctx.lineTo(cx + Math.cos(sa) * 14, 314 + Math.sin(sa) * 14); ctx.stroke();
          } else {
            // Illuminated City-Branded Metro Station Nameplate
            const signCol = uProf.portalColor || "#1d4ed8";
            drawIsoBox(ctx, cx - 106, 224, 212, 36, 6, 4, signCol, uProf.trimCol || "#3b82f6", "#0f172a", { stroke: "#ffffff", lineWidth: 2 });
            drawCrispText(ctx, uProf.stationLabel || `U • B1 ${zone.shortName.replace(/ B1.*$/i, "")}`, cx, 248, { size: 12.5, align: "center", color: "#ffffff", outline: null, maxWidth: 196 });
          }
          // Recessed Metro Track Bed & Steel Rails
          drawRect(ctx, bx + 38, 396, bayW - 76, 68, "#090d16");
          drawRect(ctx, bx + 38, 412, bayW - 76, 4, "#94a3b8");
          drawRect(ctx, bx + 38, 434, bayW - 76, 4, "#94a3b8");
          drawRect(ctx, bx + 38, 456, bayW - 76, 8, "#facc15");
        }

        // Overhead Glowing Light Tube / Torch Sconce + Volumetric Light Cone!
        const lx = cx;
        const ly = 132;
        const coneGrad = ctx.createLinearGradient(lx, ly, lx, 464);
        coneGrad.addColorStop(0, isServer ? "rgba(34, 211, 238, 0.24)" : isCatacomb ? "rgba(251, 146, 60, 0.24)" : "rgba(254, 240, 138, 0.18)");
        coneGrad.addColorStop(1, "rgba(254, 240, 138, 0.0)");
        ctx.fillStyle = coneGrad;
        ctx.beginPath();
        ctx.moveTo(lx - 26, ly);
        ctx.lineTo(lx - 115, 464);
        ctx.lineTo(lx + 115, 464);
        ctx.lineTo(lx + 26, ly);
        ctx.closePath();
        ctx.fill();
        drawRoundedBox(ctx, lx - 34, ly - 8, 68, 12, 4, accentGlow, "#090d16", 1.8);

        // Thick 3D Support Column Between Tunnel Bays
        drawIsoBox(ctx, bx - 18, 94, 48, 372, 12, 8, pillarFace, pillarTop, "#090d16", { stroke: "#090d16", lineWidth: 2 });
        if (!isCatacomb && !isCavern) {
          // Hazard Yellow-Black Stripe at Pillar Base
          drawRect(ctx, bx - 14, 424, 40, 16, "#facc15");
          for (let hs = 0; hs < 4; hs++) {
            drawRect(ctx, bx - 10 + hs * 10, 424, 5, 16, "#090d16");
          }
        }
      }
      // Horizontal Industrial Conduit Pipes Along Upper Wall
      drawRect(ctx, 0, 106, W, 7, isServer ? "#0ea5e9" : "#475569");
      drawRect(ctx, 0, 118, W, 5, isVault ? "#eab308" : "#334155");
    } else if (zone.theme === "airport") {
      // ZÜRICH (ZRH) / GENÈVE (GVA) / BASEL (BSL) INTERNATIONAL AIRPORT!
      // Control Tower (3D Cylindrical Shaft + Extruded Observation Deck)
      const twX = 520 + farX;
      drawIsoCylinder(ctx, twX + 14, 330, 15, 5, 220, "#cbd5e1", "#f8fafc", "#64748b", "#e2e8f0", { shadow: false, innerRim: false });
      drawIsoBox(ctx, twX - 24, 78, 76, 38, 12, 8, "#1e293b", "#64748b", "#0f172a", { stroke: "#f8fafc", lineWidth: 2.4 });
      drawRect(ctx, twX - 4, 48, 4, 30, "#ef4444");

      // Runway + Parked Real Home-Carrier Jetliner!
      drawRect(ctx, 0, 315, W, 150, "#475569");
      drawSwissAirplane(ctx, 1080 - camX * 0.65, 240, zone.city === "USA" ? "united" : "swiss");

      // Modern 3D Extruded Glass Airport Terminal Building
      drawIsoBox(ctx, 160 - camX, 145, 1650, 320, 26, 16, "rgba(30, 41, 59, 0.92)", "#64748b", "#0f172a", { stroke: "#94a3b8", lineWidth: 2.6 });
      const gateTitle =
        zone.city === "USA"
          ? `✈ SAN FRANCISCO INT'L (${zone.airportCode})  •  UNITED INTERNATIONAL GATES`
          : `✈ FLUGHAFEN / AÉROPORT ${zone.airportCode}  •  SWISS INTERNATIONAL GATES`;
      drawCrispText(ctx, gateTitle, 950 - camX, 192, { size: 24, align: "center", color: "#fde047" });

      // Parked Mobility Car & Taxi outside Terminal!
      drawSwissTaxi(ctx, 1540 - camX, 392, zone.city === "USA");
      drawMobilityCar(ctx, 1790 - camX, 392);
    } else if (zone.theme === "prime_lobby" || zone.theme === "prime_interior" || zone.theme === "prime_top") {
      // PRIME TOWER ZÜRICH (126m Teal Faceted Glass Skyscraper — Floors 1, 18 & 35!)
      if (zone.theme === "prime_lobby") {
        // TECHNOPARK ZÜRICH (Zürich-West Startup Hub) + PRIME TOWER (35 Floors — 3D Faceted Teal Glass Prism)!
        const tpX = 210 - camX * 0.45;
        drawIsoBox(ctx, tpX, 152, 390, 314, 24, 14, "#1e293b", "#475569", "#0f172a", { stroke: "#38bdf8", lineWidth: 2.6 });
        for (let wy = 188; wy < 430; wy += 44) {
          drawRect(ctx, tpX + 20, wy, 350, 20, "rgba(56, 189, 248, 0.28)");
        }
        drawCrispText(ctx, "TECHNOPARK ZÜRICH • ROBOTICS", tpX + 195, 178, {
          size: 16.5,
          align: "center",
          color: "#38bdf8"
        });

        const ptX = 660 - camX * 0.45;
        drawIsoBox(ctx, ptX, 18, 420, 450, 38, 16, "#0d9488", "#5eead4", "#115e59", { stroke: "#2dd4bf", lineWidth: 3 });
        for (let gy = 36; gy < 430; gy += 36) {
          drawRect(ctx, ptX + 12, gy, 396, 3, "rgba(15, 23, 42, 0.4)");
        }
        drawCrispText(ctx, "PRIME TOWER ZÜRICH (35 FLOORS)", ptX + 210, 62, {
          size: 19,
          align: "center",
          color: "#ffffff"
        });
      } else {
        // Panoramic Floor-to-Ceiling Glass Windows overlooking Zürich from Fl.18 / Fl.35!
        drawRect(ctx, 0, 340, W, 125, "#1e293b");
        for (let wx = -(Math.floor(camX * 0.5) % 160); wx < W; wx += 160) {
          drawRect(ctx, wx, 64, 10, 405, "#0f172a");
        }
        drawCrispText(
          ctx,
          zone.towerFloor === 35
            ? "PRIME TOWER 35TH FLOOR PENTHOUSE — PANORAMIC ZÜRICH VIEW"
            : "PRIME TOWER 18TH FLOOR — SYNDICATE CYBER DECK",
          640,
          104,
          { size: 20, align: "center", color: "#5eead4" }
        );
      }
    } else if (zone.theme === "paris") {
      // PARIS: EIFFEL TOWER & ARC DE TRIOMPHE!
      const efX = 760 - camX * 0.35;
      ctx.fillStyle = "#78350f";
      ctx.beginPath();
      ctx.moveTo(efX - 95, 465);
      ctx.lineTo(efX - 18, 165);
      ctx.lineTo(efX - 6, 48);
      ctx.lineTo(efX + 6, 48);
      ctx.lineTo(efX + 18, 165);
      ctx.lineTo(efX + 95, 465);
      ctx.fill();
      drawRect(ctx, efX - 58, 315, 116, 12, "#92400e");
      drawRect(ctx, efX - 34, 210, 68, 10, "#92400e");

      // Arc de Triomphe
      const arcX = 280 - camX * 0.25;
      drawRoundedBox(ctx, arcX, 245, 170, 220, 6, "#d6ccc2", "#78716c", 3);
      drawRoundedBox(ctx, arcX + 52, 320, 66, 145, 33, "#1e3a8a");
    } else if (zone.theme === "silicon_valley") {
      // CUPERTINO INFINITE RING CAMPUS & AI SUMMIT DOME!
      const svX = 520 - camX * 0.36;
      // Silicon Valley Santa Cruz Foothills
      drawFacetedMountain(ctx, 40 - camX * 0.14, 465, 560, 295, "#4d7c0f", "#365314", null, null);
      drawFacetedMountain(ctx, 640 - camX * 0.14, 465, 620, 275, "#3f6212", "#1a2e05", null, null);
      // Curved Glass Spaceship Ring Main Structure
      drawRoundedBox(ctx, svX, 238, 660, 226, 84, "#0f172a", "#38bdf8", 4);
      drawRoundedBox(ctx, svX + 36, 266, 588, 174, 62, "#1e293b", "#7dd3fc", 2);
      for (let gx = svX + 76; gx < svX + 584; gx += 46) {
        drawRect(ctx, gx, 278, 30, 56, "rgba(56, 189, 248, 0.35)");
        drawRect(ctx, gx, 348, 30, 56, "rgba(186, 230, 253, 0.25)");
      }
      // Inner Green Courtyard Tree Canopy
      drawRoundedBox(ctx, svX + 230, 392, 200, 68, 22, "#15803d", "#22c55e", 2);
      drawCrispText(ctx, "CUPERTINO INFINITE RING • GLOBAL AI SUMMIT", svX + 330, 224, {
        size: 19,
        align: "center",
        color: "#38bdf8"
      });
    } else if (zone.theme === "sf_golden_gate") {
      // SAN FRANCISCO: ICONIC GOLDEN GATE BRIDGE, TRANSAMERICA PYRAMID & FERRY BUILDING!
      const brX = 120 - camX * 0.24;
      // Marin Headlands behind bridge
      drawFacetedMountain(ctx, brX - 80, 465, 420, 265, "#92400e", "#78350f", null, null);
      drawFacetedMountain(ctx, brX + 820, 465, 420, 290, "#78350f", "#451a03", null, null);
      // SF Downtown Skyline + Transamerica Pyramid on right
      const sfX = 880 - camX * 0.34;
      drawIsoBox(ctx, sfX, 210, 84, 255, 16, 10, "#475569", "#94a3b8", "#334155");
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.moveTo(sfX + 108, 465);
      ctx.lineTo(sfX + 150, 128);
      ctx.lineTo(sfX + 192, 465);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      // Golden Gate Bridge International Orange Twin Art-Deco Towers & Suspension Cables!
      const t1 = brX + 220;
      const t2 = brX + 660;
      for (const tx of [t1, t2]) {
        drawRect(ctx, tx, 130, 26, 335, "#c2410c");
        drawRect(ctx, tx + 42, 130, 26, 335, "#9a3412");
        for (const cy of [158, 214, 272, 332]) {
          drawRect(ctx, tx, cy, 68, 16, "#ea580c");
        }
      }
      // Road Deck & Suspension Parabolic Cables
      drawRect(ctx, brX - 40, 352, 980, 18, "#c2410c");
      ctx.strokeStyle = "#ea580c";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(brX - 40, 352);
      ctx.quadraticCurveTo(t1 - 60, 295, t1 + 34, 136);
      ctx.quadraticCurveTo((t1 + t2) / 2 + 34, 345, t2 + 34, 136);
      ctx.quadraticCurveTo(t2 + 120, 295, brX + 940, 352);
      ctx.stroke();
      drawCrispText(ctx, "SAN FRANCISCO • GOLDEN GATE & EMBARCADERO", brX + 474, 114, {
        size: 19,
        align: "center",
        color: "#fed7aa"
      });
    } else if (zone.theme === "sf_ai_labs") {
      // SF CEREBRAL VALLEY — FRONTIER AI LABS & 100K-GPU NEURAL COMPUTE CLUSTER!
      const aiX = 280 - camX * 0.35;
      for (let i = 0; i < 4; i++) {
        const bx = aiX + i * 240;
        const bh = 240 + (i % 2) * 58;
        drawIsoBox(ctx, bx, 465 - bh, 175, bh, 22, 12, "#0f172a", "#1e293b", "#020617", { stroke: "#38bdf8" });
        // Glowing Cyan/Violet GPU Rack LEDs
        for (let ry = 465 - bh + 22; ry < 448; ry += 22) {
          drawRect(ctx, bx + 16, ry, 142, 10, "#1e293b");
          const pulse = (Math.sin(time * 0.008 + ry + i) + 1) * 0.5;
          drawRect(ctx, bx + 20, ry + 2, 40 + pulse * 60, 6, i % 2 === 0 ? "#38bdf8" : "#a855f7");
        }
      }
      // Holographic Neural Transformer Billboard
      drawRoundedBox(ctx, aiX + 250, 124, 460, 82, 12, "rgba(9, 13, 22, 0.9)", "#38bdf8", 3);
      drawCrispText(ctx, "🧠 CEREBRAL VALLEY • FRONTIER AI LABS", aiX + 480, 160, { size: 19, align: "center", color: "#38bdf8" });
      drawCrispText(ctx, "100,000-GPU CLUSTER • AGI ALIGNMENT HQ", aiX + 480, 188, { size: 13.5, align: "center", color: "#c084fc", outline: null });
    } else if (zone.theme === "sf_soma") {
      // SF SOMA & SOUTH PARK — STARTUP INCUBATOR, DEMO DAY & SALESFORCE TOWER!
      const smX = 220 - camX * 0.36;
      // Salesforce Tower Spire in Background
      drawRoundedBox(ctx, smX + 760, 86, 94, 378, 42, "#334155", "#94a3b8", 2.5);
      drawRoundedBox(ctx, smX + 774, 100, 66, 36, 18, "#38bdf8");
      // Red-Brick SoMa Loft Startup Buildings
      for (let i = 0; i < 3; i++) {
        const bx = smX + i * 255;
        drawIsoBox(ctx, bx, 232, 210, 233, 20, 12, "#9a3412", "#c2410c", "#7c2d12");
        for (let wy = 258; wy < 410; wy += 44) {
          for (let wx = bx + 20; wx < bx + 185; wx += 48) {
            drawRect(ctx, wx, wy, 32, 28, "#fef08a");
          }
        }
      }
      // Iconic Orange Startup Incubator & Demo Day Banner!
      drawRoundedBox(ctx, smX + 266, 152, 430, 66, 10, "#ea580c", "#fde047", 3);
      drawCrispText(ctx, "🚀 SOMA INCUBATOR • DEMO DAY STAGE", smX + 481, 192, { size: 19, align: "center", color: "#ffffff" });
    } else if (zone.theme === "sv_sandhill") {
      // MENLO PARK — SAND HILL ROAD & a16z VENTURE CAPITAL CAMPUS!
      const shX = 240 - camX * 0.34;
      drawFacetedMountain(ctx, shX - 140, 465, 560, 278, "#65a30d", "#3f6212", null, null);
      drawFacetedMountain(ctx, shX + 640, 465, 560, 265, "#4d7c0f", "#365314", null, null);
      // Architectural Glass & Redwood Timber Venture Pavilions
      for (let i = 0; i < 3; i++) {
        const px = shX + i * 310;
        drawIsoBox(ctx, px, 250, 255, 215, 24, 14, "#1e293b", "#b45309", "#0f172a", { stroke: "#eab308" });
        drawRect(ctx, px + 18, 276, 218, 128, "rgba(254, 240, 138, 0.22)");
        for (let gx = px + 56; gx < px + 220; gx += 46) drawRect(ctx, gx, 276, 4, 128, "#eab308");
      }
      // Iconic a16z Venture Monolith Sign!
      drawRoundedBox(ctx, shX + 265, 144, 420, 86, 12, "#0f172a", "#facc15", 3.5);
      drawCrispText(ctx, "💎 a16z • SAND HILL ROAD VENTURE ROW", shX + 475, 182, { size: 19, align: "center", color: "#fde047" });
      drawCrispText(ctx, "SEED • SERIES A • ANGEL INVESTING • MENLO PARK", shX + 475, 210, { size: 12.5, align: "center", color: "#cbd5e1", outline: null });
    } else if (zone.theme === "sv_palo_alto") {
      // PALO ALTO & STANFORD UNIVERSITY HOOVER TOWER!
      const paX = 260 - camX * 0.35;
      // Iconic Sandstone Hoover Tower Spire
      drawIsoBox(ctx, paX + 440, 108, 76, 357, 16, 10, "#e7e5e4", "#dc2626", "#a8a29e");
      drawRoundedBox(ctx, paX + 450, 124, 56, 34, 6, "#991b1b");
      // Stanford Main Quad Sandstone Arches & Red Terracotta Roofs
      for (let i = 0; i < 3; i++) {
        const qx = paX + i * 310;
        if (i === 1) continue;
        drawIsoBox(ctx, qx, 265, 240, 200, 18, 12, "#d6ccc2", "#b91c1c", "#a8a29e");
        for (let ax = qx + 22; ax < qx + 206; ax += 48) {
          drawRoundedBox(ctx, ax, 355, 34, 110, 17, "#451a03");
        }
      }
      drawCrispText(ctx, "🎓 PALO ALTO • STANFORD UNIVERSITY & UNIVERSITY AVE", paX + 478, 92, { size: 18, align: "center", color: "#fef08a" });
    } else if (zone.theme === "sv_bigtech") {
      // MOUNTAIN VIEW — BIG TECH CAMPUS, GOOGLEPLEX CANOPIES & CLOUD TPU LAB!
      const btX = 220 - camX * 0.36;
      const techCols = ["#2563eb", "#dc2626", "#eab308", "#16a34a"];
      for (let i = 0; i < 4; i++) {
        const bx = btX + i * 240;
        drawIsoBox(ctx, bx, 244, 198, 221, 20, 14, "#f8fafc", techCols[i], "#cbd5e1");
        drawRect(ctx, bx + 14, 268, 170, 12, techCols[i]);
        for (let wy = 292; wy < 430; wy += 38) {
          drawRect(ctx, bx + 18, wy, 162, 24, "#0ea5e9");
        }
      }
      drawRoundedBox(ctx, btX + 240, 148, 480, 68, 14, "rgba(15, 23, 42, 0.88)", "#22c55e", 3);
      drawCrispText(ctx, "💻 MOUNTAIN VIEW • BIG TECH & CLOUD TPU CAMPUS", btX + 480, 189, { size: 18.5, align: "center", color: "#ffffff" });
    } else if (zone.theme === "sv_gpu_forge") {
      // SANTA CLARA — EXASCALE GPU FORGE & SILICON WAFER FOUNDRY!
      const gpX = 220 - camX * 0.35;
      for (let i = 0; i < 3; i++) {
        const fx = gpX + i * 315;
        drawIsoBox(ctx, fx, 210, 260, 255, 24, 14, "#0f172a", "#16a34a", "#020617", { stroke: "#4ade80" });
        // Neon Emerald Silicon Wafer Circuit Lines!
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 2.5;
        for (let cy = 246; cy < 430; cy += 34) {
          ctx.beginPath();
          ctx.moveTo(fx + 22, cy);
          ctx.lineTo(fx + 236, cy);
          ctx.stroke();
        }
        drawRoundedBox(ctx, fx + 88, 286, 84, 84, 8, "#052e16", "#4ade80", 3);
        drawCrispText(ctx, "GPU", fx + 130, 336, { size: 22, align: "center", color: "#4ade80" });
      }
      drawRoundedBox(ctx, gpX + 240, 118, 480, 74, 12, "#052e16", "#4ade80", 3.5);
      drawCrispText(ctx, "⚡ SANTA CLARA • EXASCALE GPU FORGE", gpX + 480, 163, { size: 20, align: "center", color: "#4ade80" });
    } else if (zone.theme === "global_metro") {
      // ALL 16 WORLD LANDMARK BACKDROPS (25 COUNTRIES)!
      const lm = zone.cityLandmark || "nyc_skyline";
      const gx = 320 - camX * 0.34;
      if (lm === "colosseum") {
        // Rome Colosseum Arched Amphitheatre
        drawRoundedBox(ctx, gx + 120, 200, 520, 265, 24, "#d6ccc2", "#78716c", 3.5);
        for (let row = 0; row < 3; row++) {
          for (let col = 0; col < 8; col++) {
            drawRoundedBox(ctx, gx + 148 + col * 58, 224 + row * 74, 38, 56, 18, "#44403c");
          }
        }
      } else if (lm === "duomo") {
        // Milan Gothic Cathedral Spires
        drawIsoBox(ctx, gx + 170, 235, 420, 230, 20, 12, "#f8fafc", "#e2e8f0", "#cbd5e1");
        for (let sp = 0; sp < 7; sp++) {
          const sx = gx + 195 + sp * 60;
          const sh = sp === 3 ? 115 : 70;
          ctx.fillStyle = "#f8fafc";
          ctx.beginPath();
          ctx.moveTo(sx - 18, 235);
          ctx.lineTo(sx, 235 - sh);
          ctx.lineTo(sx + 18, 235);
          ctx.closePath();
          ctx.fill();
        }
      } else if (lm === "brandenburg") {
        // Berlin Brandenburg Gate
        drawIsoBox(ctx, gx + 150, 210, 440, 42, 18, 10, "#d6ccc2", "#e7e5e4", "#a8a29e");
        drawRoundedBox(ctx, gx + 315, 164, 110, 46, 8, "#15803d", "#0f172a", 2); // Quadriga
        for (let c = 0; c < 6; c++) {
          drawIsoBox(ctx, gx + 172 + c * 74, 252, 28, 213, 8, 4, "#e7e5e4", "#f5f5f4", "#a8a29e");
        }
      } else if (lm === "sagrada") {
        // Barcelona Sagrada Família / Spanish Monumental Towers
        for (let t = 0; t < 4; t++) {
          const tx = gx + 180 + t * 110;
          const th = t === 1 || t === 2 ? 320 : 255;
          drawIsoBox(ctx, tx, 465 - th, 64, th, 14, 10, "#d97706", "#f59e0b", "#92400e");
          drawRoundedBox(ctx, tx + 10, 465 - th - 26, 44, 30, 18, "#fde047", "#92400e", 2);
        }
      } else if (lm === "belem") {
        // Lisbon Belém Tower & Terracotta Alfama Roofs
        drawIsoBox(ctx, gx + 230, 175, 220, 290, 22, 12, "#fef3c7", "#f59e0b", "#d6ccc2");
        for (let b = 0; b < 5; b++) drawRect(ctx, gx + 236 + b * 44, 155, 24, 24, "#fef3c7");
      } else if (lm === "aurora") {
        // Reykjavík Northern Lights Aurora Curtain & Hallgrímskirkja Organ Pipes!
        const aur = ctx.createLinearGradient(0, 60, W, 240);
        aur.addColorStop(0, "rgba(34, 211, 238, 0.0)");
        aur.addColorStop(0.35, "rgba(74, 222, 128, 0.55)");
        aur.addColorStop(0.68, "rgba(168, 85, 247, 0.45)");
        aur.addColorStop(1, "rgba(34, 211, 238, 0.0)");
        ctx.fillStyle = aur;
        ctx.fillRect(0, 56, W, 175);
        for (let step = -4; step <= 4; step++) {
          const h = 300 - Math.abs(step) * 38;
          drawIsoBox(ctx, gx + 360 + step * 34, 465 - h, 30, h, 8, 5, "#e2e8f0", "#ffffff", "#94a3b8");
        }
      } else if (lm === "dublin_spire") {
        // Dublin Spire & Georgian Brick Facades
        drawIsoBox(ctx, gx + 120, 260, 200, 205, 16, 10, "#9a3412", "#b45309", "#7c2d12");
        drawIsoBox(ctx, gx + 480, 260, 200, 205, 16, 10, "#15803d", "#16a34a", "#14532d");
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.moveTo(gx + 392, 465);
        ctx.lineTo(gx + 400, 68);
        ctx.lineTo(gx + 408, 465);
        ctx.closePath();
        ctx.fill();
      } else if (lm === "vienna_palace") {
        // Vienna Schönbrunn Imperial Palace (Habsburg Yellow + Green Copper Dome)
        drawIsoBox(ctx, gx + 110, 240, 540, 225, 22, 12, "#fde047", "#15803d", "#eab308");
        drawRoundedBox(ctx, gx + 310, 170, 140, 74, 48, "#15803d", "#0f172a", 2.5);
        for (let wx = gx + 140; wx < gx + 620; wx += 54) {
          drawRect(ctx, wx, 280, 26, 48, "#ffffff");
          drawRect(ctx, wx, 360, 26, 56, "#ffffff");
        }
      } else if (lm === "forbidden_city") {
        // Beijing Forbidden City Crimson Gate & Golden Imperial Roof!
        drawIsoBox(ctx, gx + 110, 265, 540, 200, 22, 12, "#b91c1c", "#eab308", "#7f1d1d");
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.moveTo(gx + 80, 265);
        ctx.lineTo(gx + 190, 175);
        ctx.lineTo(gx + 570, 175);
        ctx.lineTo(gx + 680, 265);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 3;
        ctx.stroke();
        drawRoundedBox(ctx, gx + 334, 345, 92, 120, 44, "#0f172a");
      } else if (lm === "hk_victoria") {
        // Hong Kong Victoria Harbour Neon Skyline + Bank of China Geometric Tower!
        const towers = [[110, 290, "#1e3a8a"], [225, 360, "#0f172a"], [350, 395, "#38bdf8"], [470, 320, "#312e81"], [590, 270, "#1e293b"]];
        for (const [tx, th, col] of towers) {
          drawIsoBox(ctx, gx + tx, 465 - th, 92, th, 16, 10, col, "#7dd3fc", "#020617", { stroke: "#f472b6" });
        }
        // Bank of China X-brace diagonals
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(gx + 350, 465);
        ctx.lineTo(gx + 442, 70);
        ctx.moveTo(gx + 442, 465);
        ctx.lineTo(gx + 350, 150);
        ctx.stroke();
      } else if (lm === "sky_tower") {
        // Auckland Sky Tower Needle & Observation Pod
        drawRect(ctx, gx + 372, 105, 32, 360, "#e2e8f0");
        drawRoundedBox(ctx, gx + 332, 175, 112, 46, 18, "#0284c7", "#ffffff", 3);
        drawRect(ctx, gx + 385, 42, 6, 68, "#dc2626");
      } else if (lm === "amsterdam_canals") {
        // Amsterdam Narrow Stepped-Gable Canal Houses!
        const houseCols = ["#991b1b", "#1e3a8a", "#14532d", "#78350f", "#334155", "#b45309"];
        for (let i = 0; i < 6; i++) {
          const hx = gx + 95 + i * 96;
          drawIsoBox(ctx, hx, 240 + (i % 2) * 18, 86, 225 - (i % 2) * 18, 12, 8, houseCols[i], "#f8fafc", "#0f172a");
          drawRect(ctx, hx + 18, 220 + (i % 2) * 18, 50, 22, houseCols[i]);
          for (let wy = 274; wy < 410; wy += 44) {
            drawRect(ctx, hx + 16, wy, 20, 28, "#fef08a");
            drawRect(ctx, hx + 48, wy, 20, 28, "#fef08a");
          }
        }
      } else if (lm === "atomium") {
        // Brussels Atomium & Grand-Place / Luxembourg Fortress Viaduct
        drawIsoBox(ctx, gx + 120, 280, 220, 185, 18, 10, "#d6ccc2", "#eab308", "#a8a29e");
        const nodes = [[480, 160], [415, 235], [545, 235], [480, 275], [415, 345], [545, 345]];
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 6;
        for (let i = 0; i < nodes.length - 1; i++) {
          ctx.beginPath();
          ctx.moveTo(gx + nodes[i][0], nodes[i][1]);
          ctx.lineTo(gx + nodes[i + 1][0], nodes[i + 1][1]);
          ctx.stroke();
        }
        for (const [nx, ny] of nodes) {
          ctx.fillStyle = "#f8fafc";
          ctx.beginPath();
          ctx.arc(gx + nx, ny, 22, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#475569";
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      } else if (lm === "burj_khalifa") {
        // Dubai Burj Khalifa Stepped Megatall Spire (828m)!
        const tiers = [[140, 120], [112, 180], [84, 245], [56, 315], [30, 385], [10, 428]];
        for (const [tw, th] of tiers) {
          drawIsoBox(ctx, gx + 390 - tw / 2, 465 - th, tw, th, 10, 6, "#cbd5e1", "#ffffff", "#64748b", { stroke: "#0284c7" });
        }
        drawIsoBox(ctx, gx + 120, 270, 110, 195, 16, 10, "#1e293b", "#fbbf24", "#0f172a");
        drawIsoBox(ctx, gx + 540, 240, 115, 225, 16, 10, "#0f172a", "#38bdf8", "#020617");
      } else if (lm === "nyc_skyline") {
        // New York Manhattan Skyline (Empire State Building, Chrysler & Times Square Neon!)
        drawIsoBox(ctx, gx + 100, 230, 110, 235, 18, 10, "#334155", "#64748b", "#1e293b");
        drawIsoBox(ctx, gx + 250, 145, 120, 320, 20, 12, "#475569", "#94a3b8", "#1e293b");
        drawIsoBox(ctx, gx + 282, 95, 56, 52, 10, 6, "#cbd5e1", "#ffffff", "#64748b");
        drawRect(ctx, gx + 307, 46, 6, 52, "#e2e8f0"); // Empire State Antenna
        drawIsoBox(ctx, gx + 430, 190, 125, 275, 18, 10, "#1e293b", "#f97316", "#0f172a");
        drawRoundedBox(ctx, gx + 446, 232, 94, 62, 6, "#dc2626", "#fde047", 2.5);
        drawCrispText(ctx, "NYC", gx + 493, 272, { size: 22, align: "center", color: "#fde047" });
      } else {
        // Nordic Opera House / Nyhavn Waterfront / Helsinki Cathedral
        drawIsoBox(ctx, gx + 140, 270, 480, 195, 24, 14, "#f8fafc", "#ffffff", "#cbd5e1");
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.moveTo(gx + 120, 465);
        ctx.lineTo(gx + 340, 245);
        ctx.lineTo(gx + 640, 275);
        ctx.lineTo(gx + 640, 465);
        ctx.closePath();
        ctx.fill();
      }
      drawCrispText(ctx, `${zone.shortName} • ${zone.city}`, gx + 390, 104, {
        size: 19,
        align: "center",
        color: "#fde047"
      });
    } else if (zone.theme === "shanghai") {
      // SHANGHAI PUDONG SKYLINE & ORIENTAL PEARL TOWER!
      drawRect(ctx, 0, 355, W, 110, "#0284c7");
      const opX = 720 - camX * 0.35;
      drawRect(ctx, opX - 10, 72, 20, 310, "#cbd5e1");
      ctx.fillStyle = "#ec4899";
      ctx.beginPath();
      ctx.arc(opX, 265, 38, 0, Math.PI * 2);
      ctx.arc(opX, 148, 26, 0, Math.PI * 2);
      ctx.fill();
      drawRoundedBox(ctx, opX + 120, 115, 76, 265, 8, "#38bdf8", "#0f172a", 2.5);
    } else if (zone.theme === "singapore") {
      // SINGAPORE MARINA BAY SANDS 3 TOWERS + SKYPARK SHIP!
      drawRect(ctx, 0, 360, W, 105, "#0d9488");
      const mbX = 620 - camX * 0.35;
      for (let t = 0; t < 3; t++) {
        drawRoundedBox(ctx, mbX + t * 110, 145, 64, 230, 4, "#cbd5e1", "#334155", 2.5);
      }
      drawRoundedBox(ctx, mbX - 30, 122, 340, 28, 14, "#f8fafc", "#0f172a", 3);
    } else if (zone.theme === "tokyo") {
      // TOKYO: MOUNT FUJI, RED/WHITE TOKYO TOWER & SHIBUYA NEON!
      const fjX = 360 - camX * 0.2;
      ctx.fillStyle = "#475569";
      ctx.beginPath();
      ctx.moveTo(fjX - 180, 380);
      ctx.lineTo(fjX - 25, 175);
      ctx.lineTo(fjX + 25, 175);
      ctx.lineTo(fjX + 180, 380);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(fjX - 65, 230);
      ctx.lineTo(fjX - 25, 175);
      ctx.lineTo(fjX + 25, 175);
      ctx.lineTo(fjX + 65, 230);
      ctx.fill();

      const ttX = 880 - camX * 0.38;
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.moveTo(ttX - 75, 465);
      ctx.lineTo(ttX - 8, 68);
      ctx.lineTo(ttX + 8, 68);
      ctx.lineTo(ttX + 75, 465);
      ctx.fill();
      drawRect(ctx, ttX - 36, 240, 72, 22, "#ffffff");
    } else if (zone.theme === "stadelhofen") {
      // SANTIAGO CALATRAVA'S BAHNHOF STADELHOFEN (Curved White Ribs & Green Promenade Archway!)
      const stX = 240 - camX * 0.45;
      drawRoundedBox(ctx, stX, 175, 1180, 290, 24, "#f1f5f9", "#94a3b8", 3);
      for (let rx = stX + 45; rx < stX + 1140; rx += 74) {
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(rx, 465);
        ctx.lineTo(rx - 22, 235);
        ctx.lineTo(rx + 28, 195);
        ctx.stroke();
      }
      // Signature green upper walkway railing
      drawRect(ctx, stX, 224, 1180, 12, "#15803d");
      drawCrispText(ctx, "ZÜRICH STADELHOFEN • CALATRAVA PROMENADE", stX + 590, 212, {
        size: 19,
        align: "center",
        color: "#0f172a",
        outline: "#ffffff",
        outlineWidth: 3
      });
    } else if (zone.theme === "zoo") {
      // ZOO ZÜRICH: MASOALA RAINFOREST DOME, ELEPHANT & KING PENGUINS!
      const msX = 560 - camX * 0.4;
      ctx.fillStyle = "rgba(22, 163, 74, 0.85)";
      ctx.beginPath();
      ctx.ellipse(msX + 260, 445, 310, 225, 0, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = "#bbf7d0";
      ctx.lineWidth = 4;
      ctx.stroke();
      drawCrispText(ctx, "ZOO ZÜRICH • MASOALA HALL", msX + 260, 265, {
        size: 20,
        align: "center",
        color: "#fef08a"
      });

      // Cute Penguins waddling on rock ledge!
      for (let p = 0; p < 3; p++) {
        const px = 1480 - camX + p * 44 + Math.sin(time * 0.005 + p) * 6;
        drawRoundedBox(ctx, px, 418, 22, 38, 10, "#0f172a");
        drawRoundedBox(ctx, px + 4, 428, 14, 24, 6, "#ffffff");
        drawRect(ctx, px + 16, 424, 8, 5, "#f97316");
      }
    } else if (zone.theme === "uetliberg") {
      // UETLIBERG (871M): PANORAMA OVER ZÜRICH & LAKE + LOOKOUT TOWER + TV TOWER + SATURN GLOBE!
      drawRect(ctx, 0, 325, W, 140, "#1e293b");
      drawRect(ctx, 180, 355, 760, 34, "#0284c7"); // Glittering Lake Zurich far below!

      // 186m Swisscom TV Tower
      const tvX = 480 - camX * 0.28;
      drawRect(ctx, tvX - 8, 95, 16, 265, "#cbd5e1");
      drawRoundedBox(ctx, tvX - 28, 155, 56, 22, 8, "#dc2626", "#ffffff", 2);
      drawRect(ctx, tvX - 2, 34, 4, 64, "#f8fafc");

      // 72m Steel Lattice Uetliberg Lookout Tower (Aussichtsturm)!
      const ltX = 1120 - camX * 0.45;
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(ltX - 38, 465);
      ctx.lineTo(ltX - 10, 118);
      ctx.lineTo(ltX + 10, 118);
      ctx.lineTo(ltX + 38, 465);
      ctx.stroke();
      drawRoundedBox(ctx, ltX - 34, 102, 68, 26, 6, "#facc15", "#0f172a", 2.5);
      drawCrispText(ctx, "UETLIBERG 871M", ltX, 90, { size: 16, align: "center", color: "#fde047" });

      // Planet Trail Saturn Globe near Foxtrail Post 3!
      const satX = 1545 - camX;
      drawRect(ctx, satX - 4, 395, 8, 70, "#475569");
      ctx.beginPath();
      ctx.arc(satX, 385, 22, 0, Math.PI * 2);
      ctx.fillStyle = "#fbbf24";
      ctx.fill();
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(satX, 385, 42, 10, -0.25, 0, Math.PI * 2);
      ctx.stroke();
    } else if (zone.theme === "oerlikon") {
      // ZÜRICH OERLIKON: VINE-COVERED MFO-PARK STEEL TRELLIS & HALLENSTADION!
      const mfoX = 460 - camX * 0.45;
      drawRoundedBox(ctx, mfoX, 110, 560, 355, 4, "rgba(21, 128, 61, 0.72)", "#94a3b8", 4);
      for (let gx = mfoX + 55; gx < mfoX + 530; gx += 65) {
        drawRect(ctx, gx, 112, 4, 350, "#cbd5e1");
      }
      drawCrispText(ctx, "ZÜRICH OERLIKON • MFO-PARK & HALLENSTADION", mfoX + 280, 150, {
        size: 19,
        align: "center",
        color: "#ffffff"
      });
    } else if (zone.theme === "altstetten") {
      // ZÜRICH ALTSTETTEN: SWISS LIFE ARENA & ALTSTETTEN TOWER!
      const slX = 520 - camX * 0.45;
      drawRoundedBox(ctx, slX, 175, 580, 290, 10, "#e2e8f0", "#475569", 3);
      for (let cx = slX + 24; cx < slX + 560; cx += 36) {
        drawRect(ctx, cx, 195, 14, 265, "#94a3b8");
      }
      drawCrispText(ctx, "ZÜRICH ALTSTETTEN • SWISS LIFE ARENA", slX + 290, 160, {
        size: 19,
        align: "center",
        color: "#38bdf8"
      });
    } else if (zone.theme === "hallenbad") {
      // HALLENBAD OERLIKON: ICONIC GLASS OLYMPIC 50M INDOOR POOL & 10M DIVING TOWER!
      const hallWallW = Math.max(2280, Math.round(zone.width * 0.85));
      drawRoundedBox(ctx, 80 - camX * 0.35, 72, hallWallW, 392, 8, "rgba(15, 23, 42, 0.55)", "#e2e8f0", 4);
      for (let gx = 160 - camX * 0.35; gx < 80 - camX * 0.35 + hallWallW - 40; gx += 150) {
        if (gx < -20 || gx > W + 20) continue;
        drawRect(ctx, gx, 74, 6, 388, "#cbd5e1");
      }
      // Concrete 5m & 10m Olympic Diving Platforms!
      const dtX = 1480 - camX * 0.5;
      drawIsoBox(ctx, dtX, 145, 22, 320, 10, 6, "#cbd5e1", "#f8fafc", "#64748b", { stroke: "#334155", lineWidth: 2 });
      drawIsoBox(ctx, dtX - 54, 152, 82, 16, 10, 6, "#f8fafc", "#ffffff", "#94a3b8", { stroke: "#475569", lineWidth: 1.8 });
      drawIsoBox(ctx, dtX - 44, 235, 72, 14, 10, 6, "#f8fafc", "#ffffff", "#94a3b8", { stroke: "#475569", lineWidth: 1.8 });
      // Crisp Hall Title Badge positioned cleanly below HUD buttons!
      const hTitleX = Math.max(360, Math.min(W - 360, 1180 - camX * 0.35));
      drawRoundedBox(ctx, hTitleX - 275, 200, 550, 32, 8, "rgba(15, 23, 42, 0.78)", "#38bdf8", 1.8);
      drawCrispText(ctx, "HALLENBAD OERLIKON • 50M OLYMPIC POOL", hTitleX, 222, {
        size: 16.5,
        align: "center",
        color: "#fde047",
        outline: null
      });
    } else if (zone.theme === "interlaken") {
      // INTERLAKEN OST: SNOW-CAPPED EIGER, MÖNCH & JUNGFRAU + TURQUOISE LAKES + PARAGLIDE MEADOW!
      const peaks = [
        { x: 340, h: 98, label: "EIGER 3967M" },
        { x: 680, h: 82, label: "MÖNCH 4107M" },
        { x: 1040, h: 64, label: "JUNGFRAU 4158M" }
      ];
      peaks.forEach((pk) => {
        const mx = pk.x - camX * 0.25;
        ctx.fillStyle = "#94a3b8";
        ctx.beginPath();
        ctx.moveTo(mx - 220, 360);
        ctx.lineTo(mx, pk.h);
        ctx.lineTo(mx + 220, 360);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(mx - 105, 220);
        ctx.lineTo(mx, pk.h);
        ctx.lineTo(mx + 105, 220);
        ctx.fill();
        drawCrispText(ctx, pk.label, mx, pk.h - 10, { size: 13.5, align: "center", color: "#fef08a" });
      });
      drawRect(ctx, 0, 345, W, 120, "#0d9488"); // Turquoise Brienzersee!
      for (const txWorld of [1680, 2080]) {
        const tx = txWorld - camX;
        const liftY = ((time * 0.06) % 90);
        ctx.strokeStyle = "rgba(253, 224, 71, 0.65)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(tx, 580 - liftY, 54, 16, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (zone.theme === "munich") {
      // MUNICH MARIENPLATZ: GOTHIC NEUES RATHAUS CLOCKSPIRE & BAVARIAN DIAMONDS!
      const mrX = 660 - camX * 0.42;
      drawRoundedBox(ctx, mrX - 240, 175, 480, 290, 4, "#d6ccc2", "#57534e", 3);
      drawRoundedBox(ctx, mrX - 42, 62, 84, 403, 4, "#a8a29e", "#44403c", 3);
      ctx.fillStyle = "#15803d";
      ctx.beginPath();
      ctx.moveTo(mrX - 44, 66);
      ctx.lineTo(mrX, 16);
      ctx.lineTo(mrX + 44, 66);
      ctx.fill();
      drawSBBClock(ctx, mrX, 128, 20, time);
      drawCrispText(ctx, "MÜNCHEN • MARIENPLATZ & HOFBRÄU", mrX, 212, { size: 18, align: "center", color: "#1d4ed8" });
    } else if (zone.theme === "london") {
      // LONDON WESTMINSTER: BIG BEN (ELIZABETH TOWER), THAMES & RED PHONE BOX!
      drawRect(ctx, 0, 340, W, 125, "#334155");
      const bbX = 660 - camX * 0.38;
      drawRoundedBox(ctx, bbX - 38, 66, 76, 398, 3, "#d6bfa1", "#785338", 3);
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.moveTo(bbX - 40, 68);
      ctx.lineTo(bbX, 14);
      ctx.lineTo(bbX + 40, 68);
      ctx.fill();
      drawSBBClock(ctx, bbX, 118, 22, time);
      // Iconic Red London Telephone Box!
      const pbX = 880 - camX;
      drawRoundedBox(ctx, pbX, 344, 48, 120, 6, "#dc2626", "#7f1d1d", 3);
      drawCrispText(ctx, "TELEPHONE", pbX + 24, 364, { size: 8.5, align: "center", color: "#ffffff", outline: null });
    } else if (zone.theme === "toronto") {
      // TORONTO: 553M CN TOWER NEEDLE & SKYLINE!
      const cnX = 680 - camX * 0.35;
      drawRect(ctx, cnX - 10, 40, 20, 425, "#cbd5e1");
      drawRoundedBox(ctx, cnX - 48, 136, 96, 32, 14, "#e2e8f0", "#dc2626", 3);
      drawRect(ctx, cnX - 3, 8, 6, 38, "#ef4444");
      drawCrispText(ctx, "TORONTO • CN TOWER", cnX + 120, 158, { size: 19, align: "center", color: "#fde047" });
    } else if (zone.theme === "vancouver") {
      // VANCOUVER: SNOWY NORTH SHORE MOUNTAINS & CANADA PLACE 5 WHITE SAILS!
      for (let i = -1; i < 6; i++) {
        const mx = farX + i * 310;
        ctx.fillStyle = "#475569";
        ctx.beginPath();
        ctx.moveTo(mx, 330);
        ctx.lineTo(mx + 155, 115);
        ctx.lineTo(mx + 310, 330);
        ctx.fill();
      }
      drawRect(ctx, 0, 325, W, 140, "#0284c7");
      const cpX = 560 - camX * 0.42;
      ctx.fillStyle = "#ffffff";
      for (let s = 0; s < 5; s++) {
        ctx.beginPath();
        ctx.moveTo(cpX + s * 62, 360);
        ctx.lineTo(cpX + s * 62 + 31, 248);
        ctx.lineTo(cpX + s * 62 + 62, 360);
        ctx.fill();
      }
    } else if (zone.theme === "seoul") {
      // SEOUL: NAMSAN N SEOUL TOWER & GLOWING MYEONGDONG HANGUL NEON SIGNS!
      const nsX = 680 - camX * 0.35;
      ctx.fillStyle = "#14532d";
      ctx.beginPath();
      ctx.moveTo(nsX - 280, 465);
      ctx.lineTo(nsX, 230);
      ctx.lineTo(nsX + 280, 465);
      ctx.fill();
      drawRect(ctx, nsX - 7, 74, 14, 165, "#e2e8f0");
      drawRoundedBox(ctx, nsX - 32, 110, 64, 24, 8, "#db2777", "#fde047", 2.5);
      drawRoundedBox(ctx, 360 - camX * 0.6, 170, 210, 56, 10, "#090d16", "#38bdf8", 2.5);
      drawCrispText(ctx, "서울 명동 • SEOUL", 465 - camX * 0.6, 206, { size: 20, align: "center", color: "#38bdf8" });
      drawRoundedBox(ctx, 1180 - camX * 0.6, 175, 210, 56, 10, "#090d16", "#fb7185", 2.5);
      drawCrispText(ctx, "태권도 • K-BBQ", 1285 - camX * 0.6, 211, { size: 20, align: "center", color: "#fb7185" });
    } else if (zone.theme === "sydney") {
      // SYDNEY OPERA HOUSE WHITE SAILS & HARBOUR BRIDGE!
      drawRect(ctx, 0, 320, W, 145, "#0284c7");
      const opX = 680 - camX * 0.38;
      ctx.fillStyle = "#ffffff";
      for (let s = 0; s < 3; s++) {
        ctx.beginPath();
        ctx.moveTo(opX + s * 68, 355);
        ctx.quadraticCurveTo(opX + s * 68 + 18, 215 - s * 12, opX + s * 68 + 76, 355);
        ctx.fill();
      }
    } else if (zone.theme === "paraglide") {
      // 2,450M PARAGLIDING SKY ARENA OVER INTERLAKEN / ALPS!
      // Deep Valley & Turquoise Lake 1,800m Below!
      const valleyGrad = ctx.createLinearGradient(0, 420, 0, H + 420);
      valleyGrad.addColorStop(0, "#0284c7");
      valleyGrad.addColorStop(0.55, "#0d9488");
      valleyGrad.addColorStop(1, "#14532d");
      ctx.fillStyle = valleyGrad;
      ctx.fillRect(0, 420, W, H + 440);

      // Snow-capped Eiger, Mönch & Jungfrau Peaks!
      for (let i = -1; i < 6; i++) {
        const mx = farX + i * 320;
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath();
        ctx.moveTo(mx, 440);
        ctx.lineTo(mx + 160, 105 + (i % 2) * 35);
        ctx.lineTo(mx + 320, 440);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(mx + 95, 245);
        ctx.lineTo(mx + 160, 105 + (i % 2) * 35);
        ctx.lineTo(mx + 225, 245);
        ctx.fill();
      }

      // Golden Rising Thermal Updraft Rings in the Sky Canyon (x > 800)!
      for (const txWorld of [1040, 1540, 2040]) {
        const tx = txWorld - camX;
        const liftY = ((time * 0.06) % 90);
        ctx.strokeStyle = "rgba(253, 224, 71, 0.65)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(tx, 580 - liftY, 54, 16, 0, 0, Math.PI * 2);
        ctx.stroke();
        drawCrispText(ctx, "▲ THERMAL UPDRAFT", tx, 610, {
          size: 13,
          align: "center",
          color: "#fef08a"
        });
      }
    } else if (zone.theme === "google") {
      // GOOGLE ZÜRICH EUROPAALLEE CAMPUS!
      const gx = 680 - camX * 0.7;
      drawRoundedBox(ctx, gx, 95, 620, 370, 10, "#1e293b", "#64748b", 3);
      const gCols = ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"];
      const gLetters = ["G", "o", "o", "g", "l", "e"];
      gLetters.forEach((ch, idx) => {
        drawCrispText(ctx, ch, gx + 195 + idx * 36, 158, {
          size: 44,
          color: gCols[idx],
          outline: "#ffffff",
          outlineWidth: 3
        });
      });
      drawCrispText(ctx, "ZÜRICH ENGINEERING HUB", gx + 310, 190, {
        size: 16,
        align: "center",
        color: "#e2e8f0"
      });
    } else if (zone.theme === "roche") {
      // BASEL ROCHE TWIN STEPPED WHITE SKYSCRAPERS ON THE RHINE!
      drawRect(ctx, 0, 330, W, 135, "#0284c7");
      const rx = 640 - camX * 0.45;
      for (let step = 0; step < 5; step++) {
        drawRoundedBox(ctx, rx + step * 10, 290 - step * 48, 130 - step * 14, 52, 2, "#f8fafc", "#94a3b8", 2);
        drawRoundedBox(ctx, rx + 180 + step * 10, 270 - step * 52, 140 - step * 14, 56, 2, "#f1f5f9", "#94a3b8", 2);
      }
      drawCrispText(ctx, "ROCHE INNOVATION TOWERS", rx + 150, 56, {
        size: 17,
        align: "center",
        color: "#38bdf8"
      });
    } else if (zone.theme === "cern") {
      // CERN 3D SPHERICAL GLOBE OF SCIENCE & LARGE HADRON COLLIDER!
      const cx = 720 - camX * 0.5;
      const gGrad = ctx.createRadialGradient(cx - 42, 236, 16, cx, 285, 130);
      gGrad.addColorStop(0, "#fbbf24");
      gGrad.addColorStop(0.45, "#b45309");
      gGrad.addColorStop(1, "#451a03");
      ctx.beginPath();
      ctx.arc(cx, 285, 125, 0, Math.PI * 2);
      ctx.fillStyle = gGrad;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#fde047";
      ctx.stroke();
      // Wooden latitude ribs giving spherical 3D curvature
      ctx.strokeStyle = "rgba(253, 224, 71, 0.26)";
      ctx.lineWidth = 1.8;
      for (const ryOff of [-60, -20, 20, 60]) {
        const wRib = Math.sqrt(Math.max(1, 125 * 125 - ryOff * ryOff));
        ctx.beginPath();
        ctx.ellipse(cx, 285 + ryOff, wRib, 14, 0, 0, Math.PI);
        ctx.stroke();
      }
      drawCrispText(ctx, "CERN • LARGE HADRON COLLIDER", cx, 138, {
        size: 20,
        align: "center",
        color: "#fde047"
      });
      // OP ANTIMATTER: 3D Isometric Interactive LHC Containment Vault Console (x = 1580)!
      const cernOp = window.ZCR && window.ZCR.game && window.ZCR.game.story && window.ZCR.game.story.specialOps ? window.ZCR.game.story.specialOps.cern : null;
      const cernSafe = Boolean(cernOp && (cernOp.consoleSecured || cernOp.completed));
      const cSx = 1580 - camX;
      if (cSx > -160 && cSx < W + 160) {
        drawIsoBox(ctx, cSx - 42, 378, 84, 88, 14, 10, "#1e293b", "#475569", "#0f172a", {
          stroke: cernSafe ? "#4ade80" : "#ef4444",
          lineWidth: 2.6,
          shadow: 12
        });
        drawRoundedBox(ctx, cSx - 32, 390, 64, 34, 4, cernSafe ? "#064e3b" : "#450a0a", cernSafe ? "#4ade80" : "#facc15", 1.8);
        drawCrispText(ctx, cernSafe ? "SAFE ✓" : "LOCK!", cSx, 412, {
          size: 12,
          align: "center",
          family: FONT_MONO,
          color: cernSafe ? "#4ade80" : "#fde047",
          outline: null
        });
        const bobC = Math.sin(time * 0.008) * 4;
        drawRoundedBox(ctx, cSx - 120, 326 + bobC, 240, 34, 8, cernSafe ? "#14532d" : "#991b1b", "#fde047", 2);
        drawCrispText(ctx, cernSafe ? "✅ LHC VAULT SECURED" : "⚛️ [E] LOCK LHC ANTIMATTER VAULT", cSx, 348 + bobC, {
          size: 12,
          align: "center",
          color: "#ffffff",
          outline: null
        });
      }
    } else if (zone.theme === "hb") {
      drawRect(ctx, 0, 120, W, 345, "#cfc5b4");
      for (let ax = (farX % 220) - 220; ax < W + 220; ax += 220) {
        drawRoundedBox(ctx, ax + 24, 150, 170, 220, 85, "#1e293b", "#948977", 6);
      }
      drawSBBTrainVehicle(ctx, 200 - camX, 314);
      drawMobilityCar(ctx, 1650 - camX, 392);
    } else if (zone.theme === "luzern") {
      for (let i = -1; i < 5; i++) {
        const mx = farX + i * 350;
        drawFacetedMountain(ctx, mx, 310, 350, 95, "#64748b", "#334155", "#f8fafc", "#cbd5e1");
      }
      drawRect(ctx, 0, 310, W, 155, "#0284c7");
      const kbX = 480 - camX * 0.55;
      drawIsoBox(ctx, kbX, 325, 520, 42, 16, 10, "#92400e", "#b45309", "#451a03", { stroke: "#451a03", lineWidth: 2.2 });
      drawIsoBox(ctx, kbX + 220, 215, 78, 162, 14, 10, "#d6ccc2", "#f5f5f4", "#78716c", { stroke: "#57534e", lineWidth: 2.5 });
      if (zone.id === 7) {
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(1380 - camX, 340);
        ctx.lineTo(1820 - camX, 50);
        ctx.stroke();
        drawAlpineGondola(ctx, 1520 - camX, 175);
      }
    } else if (zone.theme === "alps") {
      for (let i = -1; i < 6; i++) {
        const mx = farX + i * 300;
        drawFacetedMountain(ctx, mx, 465, 300, 110 + (i % 2) * 45, "#e2e8f0", "#94a3b8", "#ffffff", "#cbd5e1");
      }
      drawAlpineGondola(ctx, 290 - camX * 0.4, 225);
    } else if (zone.theme === "basel") {
      const bmX = farX + 520;
      drawIsoBox(ctx, bmX, 130, 52, 195, 14, 8, "#991b1b", "#dc2626", "#450a0a", { stroke: "#450a0a", lineWidth: 2.2 });
      drawIsoBox(ctx, bmX + 76, 130, 52, 195, 14, 8, "#991b1b", "#dc2626", "#450a0a", { stroke: "#450a0a", lineWidth: 2.2 });
      drawRect(ctx, 0, 315, W, 150, "#0369a1");
    } else if (zone.theme === "lake" || zone.theme === "geneva" || zone.theme === "lugano" || zone.theme === "lugano_staz") {
      for (let i = -1; i < 6; i++) {
        const mx = farX + i * 310;
        drawFacetedMountain(
          ctx,
          mx,
          285,
          310,
          118 + (i % 2) * 32,
          zone.city === "LUGANO" ? "#16a34a" : "#94a3b8",
          zone.city === "LUGANO" ? "#14532d" : "#475569",
          zone.city === "LUGANO" ? null : "#ffffff",
          "#cbd5e1"
        );
      }
      drawRect(ctx, 0, 280, W, 185, "#0284c7");
      if (zone.theme === "geneva") {
        const jetX = 940 - camX * 0.45;
        drawRoundedBox(ctx, jetX - 10, 62, 20, 265, 10, "rgba(255,255,255,0.92)");
        drawRoundedBox(ctx, jetX - 32, 74, 64, 120, 32, "rgba(224,242,254,0.65)");
      }
      const shipStop = zone.transitStops.find((s) => s.mode === "ship");
      if (shipStop) drawLakeShipVehicle(ctx, shipStop.x - camX - 190, 358, time);
    } else if (zone.theme === "poly") {
      // ETH POLYTERRASSE: GOTTFRIED SEMPER DOME + PANORAMIC GROSSMÜNSTER TWIN TOWERS OVER ZÜRICH!
      drawRect(ctx, 0, 315, W, 150, "#2e1065");
      // Distant Grossmünster Twin Towers Silhouette in the Limmat Valley Below!
      const gmFarX = 980 - camX * 0.25;
      for (const txOff of [0, 56]) {
        drawRoundedBox(ctx, gmFarX + txOff, 208, 34, 125, 2, "#4c1d95", "#a855f7", 1.5);
        ctx.fillStyle = "#b91c1c";
        ctx.beginPath();
        ctx.arc(gmFarX + txOff + 17, 208, 16, Math.PI, 0);
        ctx.fill();
        drawRect(ctx, gmFarX + txOff + 15, 182, 4, 14, "#fde047");
      }
      // Semper's Neoclassical ETH Hauptgebäude + Observatory Dome
      const ethX = 260 - camX * 0.55;
      ctx.fillStyle = "#475569";
      ctx.beginPath();
      ctx.ellipse(ethX + 270, 122, 115, 58, 0, Math.PI, 0);
      ctx.fill();
      drawRoundedBox(ctx, ethX, 118, 540, 345, 6, "#d6cebf", "#57534e", 3);
      for (let wx = ethX + 36; wx < ethX + 510; wx += 64) {
        drawRoundedBox(ctx, wx, 158, 36, 58, 18, "#1e293b", "#78716c", 2);
      }
      drawCrispText(ctx, "ETH ZÜRICH • POLYTERRASSE PANORAMA", ethX + 270, 145, {
        size: 18,
        align: "center",
        color: "#0f172a",
        outline: "#ffffff",
        outlineWidth: 3
      });
    } else if (zone.theme === "grossmunster") {
      // ZÜRICH GROSSMÜNSTER & LIMMATQUAI: TWIN ROMANESQUE KARLSTURM & GLOCKENTURM + MÜNSTERBRÜCKE!
      drawRect(ctx, 0, 348, W, 118, "#0284c7"); // Turquoise Limmat River
      // Arched Stone Münsterbrücke Spanning the Limmat
      for (let bx = (farX % 220) - 220; bx < W + 220; bx += 220) {
        drawRect(ctx, bx, 336, 222, 26, "#cbd5e1");
        ctx.fillStyle = "#0369a1";
        ctx.beginPath();
        ctx.ellipse(bx + 110, 368, 76, 24, 0, Math.PI, 0);
        ctx.fill();
      }
      // Limmatquai Historic Pastel Guildhouses (Zunfthäuser)
      const gColors = ["#e7e5e4", "#fed7aa", "#fef3c7", "#cbd5e1"];
      for (let g = 0; g < 5; g++) {
        const gx = 160 + g * 340 - camX * 0.45;
        drawRoundedBox(ctx, gx, 232, 190, 130, 3, gColors[g % gColors.length], "#57534e", 2.5);
        ctx.fillStyle = "#7c2d12";
        ctx.beginPath();
        ctx.moveTo(gx - 8, 234);
        ctx.lineTo(gx + 95, 190);
        ctx.lineTo(gx + 198, 234);
        ctx.closePath();
        ctx.fill();
      }
      // Monumental 3D Sandstone GROSSMÜNSTER Cathedral & Twin Neo-Gothic Copper-Domed Towers!
      const gmX = 640 - camX * 0.42;
      drawIsoBox(ctx, gmX + 58, 196, 184, 240, 18, 12, "#d6ccc2", "#e7e5e4", "#9ca3af", { stroke: "#57534e", lineWidth: 2.6 });
      // Glowing Sigmar Polke Agate Stained-Glass Nave Windows
      const agateCols = ["#38bdf8", "#f59e0b", "#10b981", "#ec4899"];
      for (let w = 0; w < 4; w++) {
        drawRoundedBox(ctx, gmX + 78 + w * 38, 238, 22, 68, 11, agateCols[w], "#44403c", 2);
      }
      for (const tOff of [0, 212]) {
        const tx = gmX + tOff;
        // 3D Extruded 3-Stage Romanesque Sandstone Tower Shaft
        drawIsoBox(ctx, tx, 98, 88, 340, 16, 10, "#d6bfa1", "#e7e5e4", "#9c8265", { stroke: "#57534e", lineWidth: 2.6 });
        drawRect(ctx, tx - 4, 166, 96, 7, "#a8a29e");
        drawRect(ctx, tx - 4, 242, 96, 7, "#a8a29e");
        // Arched Belfry Windows
        drawRoundedBox(ctx, tx + 18, 114, 20, 42, 10, "#1e293b", "#78716c", 2);
        drawRoundedBox(ctx, tx + 50, 114, 20, 42, 10, "#1e293b", "#78716c", 2);
        drawSBBClock(ctx, tx + 44, 198, 17, time);
        // Stone Balustrade + Iconic Octagonal Red-Copper Cupola Dome & Spire!
        drawRect(ctx, tx - 5, 90, 98, 10, "#e7e5e4");
        ctx.fillStyle = "#b91c1c";
        ctx.strokeStyle = "#450a0a";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(tx + 8, 90);
        ctx.quadraticCurveTo(tx + 12, 42, tx + 44, 34);
        ctx.quadraticCurveTo(tx + 76, 42, tx + 80, 90);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawRect(ctx, tx + 41, 10, 6, 26, "#facc15");
      }
      drawCrispText(ctx, "GROSSMÜNSTER ZÜRICH • KARLSTURM & LIMMATQUAI", gmX + 150, 184, {
        size: 18,
        align: "center",
        color: "#fde047"
      });
      const shipStop = zone.transitStops.find((s) => s.mode === "ship");
      if (shipStop) drawLakeShipVehicle(ctx, shipStop.x - camX - 180, 358, time);
    } else if (zone.theme === "opernhaus") {
      // ZÜRICH OPERNHAUS (1891 NEO-BAROQUE OPERA HOUSE) & SECHSELÄUTENPLATZ!
      const opX = 520 - camX * 0.42;
      // Curved Copper-Patina Auditorium Roof Dome Behind Pediment
      ctx.fillStyle = "#0f766e";
      ctx.beginPath();
      ctx.ellipse(opX + 270, 134, 210, 74, 0, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = "#5eead4";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      // Cream-White 3D Sculpted Sandstone Neo-Baroque Facade
      drawIsoBox(ctx, opX, 132, 540, 334, 24, 14, "#f5f5f4", "#ffffff", "#a8a29e", { stroke: "#78716c", lineWidth: 3 });
      // Classical Triangular Tympanum Pediment + Golden Apollo Lyre Crest
      ctx.fillStyle = "#e7e5e4";
      ctx.strokeStyle = "#57534e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(opX + 90, 134);
      ctx.lineTo(opX + 270, 68);
      ctx.lineTo(opX + 450, 134);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, opX + 258, 44, 24, 26, 8, "#facc15", "#713f12", 2);
      // Grand Second-Tier Corinthian Loggia with Warm Chandelier Glow
      for (let i = 0; i < 7; i++) {
        const ax = opX + 48 + i * 66;
        drawRoundedBox(ctx, ax, 168, 44, 86, 22, "#fef08a", "#78716c", 2.5);
        drawRect(ctx, ax - 9, 160, 10, 102, "#d6d3d1"); // Corinthian Column
      }
      drawRect(ctx, opX + 20, 262, 500, 14, "#d6d3d1");
      // Ground Portico Arches
      for (let i = 0; i < 5; i++) {
        drawRoundedBox(ctx, opX + 74 + i * 82, 304, 54, 158, 27, "#1e1b4b", "#a8a29e", 2.5);
      }
      drawCrispText(ctx, "OPERNHAUS ZÜRICH  •  SECHSELÄUTENPLATZ", opX + 270, 290, {
        size: 18.5,
        align: "center",
        color: "#991b1b",
        outline: "#ffffff",
        outlineWidth: 3
      });
    } else if (zone.theme === "landesmuseum") {
      // LANDESMUSEUM ZÜRICH: 1898 FAIRY-TALE CASTLE + MODERN CONCRETE BRIDGE WING AT PLATZSPITZ!
      drawRect(ctx, 0, 355, W, 110, "#0284c7"); // Confluence of Limmat & Sihl
      const lmX = 360 - camX * 0.42;
      // Historicist 3D Sandstone Castle Wings & Steep Slate Roofs
      drawIsoBox(ctx, lmX, 196, 520, 268, 22, 12, "#d6ccc2", "#e7e5e4", "#948977", { stroke: "#57534e", lineWidth: 2.6 });
      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.moveTo(lmX - 12, 198);
      ctx.lineTo(lmX + 60, 138);
      ctx.lineTo(lmX + 460, 138);
      ctx.lineTo(lmX + 532, 198);
      ctx.closePath();
      ctx.fill();
      // Grand Vaulted Stone Courtyard Archway
      drawRoundedBox(ctx, lmX + 216, 305, 88, 160, 44, "#0f172a", "#78716c", 4);
      // Central Tall Medieval-Revival Clock Tower & Conical Green-Copper Turrets!
      drawRoundedBox(ctx, lmX + 224, 68, 72, 240, 3, "#cfc5b4", "#57534e", 3);
      ctx.fillStyle = "#0f766e";
      ctx.beginPath();
      ctx.moveTo(lmX + 216, 70);
      ctx.lineTo(lmX + 260, 10);
      ctx.lineTo(lmX + 304, 70);
      ctx.closePath();
      ctx.fill();
      drawSBBClock(ctx, lmX + 260, 114, 18, time);
      for (const txOff of [-18, 488]) {
        drawRoundedBox(ctx, lmX + txOff, 148, 50, 316, 6, "#d6ccc2", "#57534e", 2.5);
        ctx.fillStyle = "#0f766e";
        ctx.beginPath();
        ctx.moveTo(lmX + txOff - 6, 150);
        ctx.lineTo(lmX + txOff + 25, 92);
        ctx.lineTo(lmX + txOff + 56, 150);
        ctx.closePath();
        ctx.fill();
      }
      // Christ & Gantenbein's Iconic Angular Modern Concrete Extension Wing!
      const modX = lmX + 565;
      ctx.fillStyle = "#cbd5e1";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(modX, 464);
      ctx.lineTo(modX, 205);
      ctx.lineTo(modX + 145, 155);
      ctx.lineTo(modX + 290, 225);
      ctx.lineTo(modX + 290, 464);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawCrispText(ctx, "LANDESMUSEUM ZÜRICH • PLATZSPITZ", lmX + 260, 228, {
        size: 18.5,
        align: "center",
        color: "#0f172a",
        outline: "#ffffff",
        outlineWidth: 3
      });
      const shipStop = zone.transitStops.find((s) => s.mode === "ship");
      if (shipStop) drawLakeShipVehicle(ctx, shipStop.x - camX - 185, 358, time);
    } else if (zone.theme === "swiss_forest") {
      // DEEP SWISS PRIMEVAL & HAUNTED FOLKLORE FORESTS (SIHLWALD, JURA SCHWARZWALD & PFYNWALD/ALETSCH)!
      for (let i = -1; i < 6; i++) {
        const mx = farX + i * 310;
        ctx.fillStyle = "rgba(6, 78, 59, 0.72)";
        ctx.beginPath();
        ctx.moveTo(mx, 465);
        ctx.lineTo(mx + 155, 115 + (i % 2) * 38);
        ctx.lineTo(mx + 310, 465);
        ctx.closePath();
        ctx.fill();
      }
      // Diagonal Emerald-Gold Forest Sunbeams / Moonbeams Piercing Canopy!
      ctx.save();
      for (let b = 0; b < 5; b++) {
        const bx = ((b * 340 - camX * 0.35) % (W + 320)) - 120;
        ctx.fillStyle = "rgba(134, 239, 172, 0.09)";
        ctx.beginPath();
        ctx.moveTo(bx, 60);
        ctx.lineTo(bx + 90, 60);
        ctx.lineTo(bx + 210, 470);
        ctx.lineTo(bx + 85, 470);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      // Dense Layered Ancient Spruce, Fir & Mossy Beech Trees Across Background!
      for (let tIdx = -1; tIdx < 13; tIdx++) {
        const tx = ((tIdx * 165 - camX * 0.52) % (W + 260));
        const treeX = tx < -120 ? tx + W + 260 : tx;
        drawRect(ctx, treeX - 11, 210, 22, 258, "#3f2718");
        for (let tier = 0; tier < 4; tier++) {
          const tw = 96 - tier * 16;
          const ty = 278 - tier * 52;
          ctx.fillStyle = tier % 2 === 0 ? "#064e3b" : "#14532d";
          ctx.beginPath();
          ctx.moveTo(treeX - tw / 2, ty + 54);
          ctx.lineTo(treeX, ty - 18);
          ctx.lineTo(treeX + tw / 2, ty + 54);
          ctx.closePath();
          ctx.fill();
        }
      }
      // Eerie Drifting Ground Mist & Floating Folklore Irrlichter (Will-o'-the-Wisps)!
      ctx.fillStyle = "rgba(186, 230, 253, 0.16)";
      ctx.fillRect(0, 412, W, 56);
      for (let w = 0; w < 7; w++) {
        const wx = ((w * 240 + time * 0.04 - camX * 0.65) % (W + 120)) - 40;
        const wy = 330 + Math.sin(time * 0.006 + w * 1.7) * 34;
        ctx.fillStyle = w % 2 === 0 ? "rgba(56, 189, 248, 0.72)" : "rgba(192, 132, 252, 0.72)";
        ctx.beginPath();
        ctx.arc(wx, wy, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
      const signX = 560 - camX * 0.75;
      drawRoundedBox(ctx, signX - 175, 146, 350, 42, 8, "rgba(20, 83, 45, 0.92)", "#fde047", 2.5);
      drawCrispText(ctx, `🌲 ${zone.forestRegion || "SWISS FOLKLORE FOREST"}`, signX, 173, {
        size: 16,
        align: "center",
        color: "#fde047"
      });
    } else if (zone.theme === "air_base") {
      // MEIRINGEN SWISS AIR FORCE BASE — LONG 6.8KM 3-SECTOR ALPINE FIGHTER JET GAUNTLET!
      const sectorIdx = camX < 2100 ? 1 : camX < 4400 ? 2 : 3;
      // Sector 3 Sunset Crimson-Gold Sky Wash at Summit Airspace!
      if (sectorIdx === 3) {
        const s3Grad = ctx.createLinearGradient(0, 0, 0, 420);
        s3Grad.addColorStop(0, "rgba(127, 29, 29, 0.35)");
        s3Grad.addColorStop(1, "rgba(251, 146, 60, 0.25)");
        ctx.fillStyle = s3Grad;
        ctx.fillRect(0, 0, W, 420);
      }
      // Endless Repeating High-Altitude Alpine Peaks Across All 6,800px!
      const peakSpan = 320;
      const startM = Math.floor((camX * 0.22) / peakSpan) - 1;
      for (let m = startM; m < startM + 7; m++) {
        const mx = m * peakSpan - camX * 0.22;
        const pH = 95 + (Math.abs(m * 37) % 72) + (sectorIdx === 3 ? 28 : 0);
        drawFacetedMountain(
          ctx,
          mx,
          464,
          peakSpan,
          pH,
          sectorIdx === 3 ? "#9a3412" : "#7c8ea3",
          sectorIdx === 3 ? "#450a0a" : "#475569",
          "#ffffff",
          "#cbd5e1"
        );
      }
      // Drifting High-Speed Canyon Clouds (Multi-Parallax Depth!)
      ctx.fillStyle = sectorIdx === 3 ? "rgba(254, 215, 170, 0.35)" : "rgba(255, 255, 255, 0.38)";
      for (let ci = 0; ci < 9; ci++) {
        const cx = (((ci * 290 - Math.floor(camX * 0.45) - Math.floor(time * 0.03)) % 1620) + 1620) % 1620 - 160;
        const cy = 110 + (ci % 3) * 58;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 88, 22, 0, 0, Math.PI * 2);
        ctx.ellipse(cx + 46, cy + 5, 62, 16, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Famous Swiss Air Force Alpine Mountain Cavern Hangar ("Fliegerkaverne") on Left Apron!
      const cavX = 120 - camX;
      if (cavX > -520 && cavX < W + 120) {
        drawIsoBox(ctx, cavX, 165, 430, 300, 26, 16, "#475569", "#64748b", "#1e293b", { stroke: "#1e293b", lineWidth: 3.5 });
        drawRoundedBox(ctx, cavX + 48, 252, 310, 212, 110, "#090d16", "#facc15", 4);
        drawSwissFlag(ctx, cavX + 64, 188, 38);
        drawCrispText(ctx, "SCHWEIZER LUFTWAFFE • MEIRINGEN", cavX + 232, 214, {
          size: 15.5,
          align: "center",
          color: "#ffffff"
        });
      }
      // 3D Extruded Control Tower & Windsock at Launch Threshold (x=620)
      const twX = (zone.jetLaunchX || 620) - 45 - camX;
      if (twX > -120 && twX < W + 120) {
        drawIsoBox(ctx, twX - 28, 210, 56, 254, 14, 8, "#cbd5e1", "#f8fafc", "#64748b", { stroke: "#334155", lineWidth: 2.2 });
        drawIsoBox(ctx, twX - 42, 176, 84, 42, 14, 9, "#0ea5e9", "#7dd3fc", "#0369a1", { stroke: "#090d16", lineWidth: 2.4 });
      }
      // Sector Radar Beacons & Canyon Waypoint Arches Along the 6.8km Corridor!
      const secMarks = [
        { x: 2250, title: "SECTOR 2 • EIGER ALPINE CANYON", col: "#38bdf8" },
        { x: 4550, title: "SECTOR 3 • SUMMIT ACE BOSS ZONE!", col: "#f97316" }
      ];
      for (const sm of secMarks) {
        const smx = sm.x - camX;
        if (smx > -240 && smx < W + 240) {
          drawIsoBox(ctx, smx - 16, 268, 32, 196, 10, 6, "#334155", "#64748b", "#0f172a", { stroke: sm.col, lineWidth: 2 });
          drawIsoBox(ctx, smx - 142, 224, 284, 42, 8, 5, "#0f172a", "#1e293b", "#020617", { stroke: sm.col, lineWidth: 2.4 });
          drawCrispText(ctx, sm.title, smx, 250, { size: 13.5, align: "center", color: sm.col, outline: null });
        }
      }
      // Parked FREE Swiss Air Force Fighter Jet on Tarmac When Player Not Yet Airborne!
      if (player && !player.inFighterJet) {
        const pjx = 515 - camX;
        drawSwissFighterJet(ctx, { facing: 1, isParkedJet: true, skin: player.skin }, pjx, 476, 476, time);
        const bobJ = Math.sin(time * 0.009) * 4;
        drawRoundedBox(ctx, pjx - 165, 360 + bobJ, 330, 42, 10, "#16a34a", "#ffffff", 2.8);
        drawCrispText(ctx, "✈️ FREE FIGHTER JET (CHF 0) — [E / F] OR WALK ►", pjx, 386 + bobJ, {
          size: 13.5,
          align: "center",
          color: "#ffffff",
          outline: null
        });
      }
    } else if (zone.theme === "tank_battle") {
      // 🛡️ 坦克大战 (CLASSIC BATTLE CITY TANK ARENA) — Armored Fortress Wall, Eagle Command HQ, Camo Bushes & Radar Towers!
      const wallSpan = 360;
      const startW = Math.floor(camX / wallSpan) - 1;
      for (let wi = startW; wi < startW + 6; wi++) {
        const wx = wi * wallSpan - camX;
        // Classic Battle City Armored Brick + Steel Perimeter Fortress Wall
        drawIsoBox(ctx, wx, 244, wallSpan - 12, 220, 14, 10, "#7c2d12", "#c2410c", "#431407", { stroke: "#090d16", lineWidth: 2.2 });
        // Brick Mortar Lines
        for (let by = 264; by < 456; by += 22) {
          drawRect(ctx, wx + 4, by, wallSpan - 20, 2.5, "#1c1917");
          const off = (by / 22) % 2 === 0 ? 0 : 22;
          for (let bx = wx + 18 + off; bx < wx + wallSpan - 22; bx += 44) {
            drawRect(ctx, bx, by, 2.5, 22, "#1c1917");
          }
        }
        // Steel Turret Battlement Pillars Between Brick Sections
        drawIsoBox(ctx, wx - 16, 198, 44, 266, 12, 8, "#64748b", "#cbd5e1", "#1e293b", { stroke: "#090d16", lineWidth: 2.4 });
        drawRect(ctx, wx - 6, 214, 24, 10, wi % 2 === 0 ? "#ef4444" : "#facc15");
      }
      // Iconic Golden EAGLE HQ Base Emblem on Left Side (x=560)!
      const hqX = 560 - camX;
      if (hqX > -220 && hqX < W + 220) {
        drawIsoBox(ctx, hqX - 66, 272, 132, 188, 16, 10, "#1e293b", "#475569", "#0f172a", { stroke: "#facc15", lineWidth: 3 });
        // Golden Winged Eagle Emblem
        ctx.fillStyle = "#facc15";
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(hqX, 316);
        ctx.lineTo(hqX - 46, 336);
        ctx.lineTo(hqX - 30, 368);
        ctx.lineTo(hqX - 10, 358);
        ctx.lineTo(hqX, 396);
        ctx.lineTo(hqX + 10, 358);
        ctx.lineTo(hqX + 30, 368);
        ctx.lineTo(hqX + 46, 336);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        drawCrispText(
          ctx,
          locFn({ en: "🦅 EAGLE HQ • TANK BATTLE", de: "🦅 ADLER-HQ • PANZERSCHLACHT", zh: "🦅 金鹰总部 • 坦克大战" }),
          hqX,
          298,
          { size: 13, align: "center", color: "#fde047", outline: null }
        );
      }
      // Classic Battle City Camo Green Forest Bushes Lining Upper Edge!
      for (let bi = 1; bi <= 9; bi++) {
        const bx = bi * 350 + 180 - camX;
        if (bx < -100 || bx > W + 100) continue;
        ctx.fillStyle = "#14532d";
        ctx.beginPath();
        ctx.arc(bx, 452, 34, 0, Math.PI * 2);
        ctx.arc(bx - 24, 456, 24, 0, Math.PI * 2);
        ctx.arc(bx + 24, 456, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#22c55e";
        ctx.beginPath();
        ctx.arc(bx - 6, 444, 18, 0, Math.PI * 2);
        ctx.arc(bx + 14, 446, 14, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (zone.theme === "zombie_lawn") {
      // 🌻 植物大战僵尸 (GARDEN LAWN VS. ZOMBIES) — Swiss Chalet House, White Picket Fence, Hedges & Foggy Zombie Graveyard!
      // Distant Green Rolling Hills & Trees
      ctx.fillStyle = "#15803d";
      for (let h = -1; h < 6; h++) {
        const hx = h * 340 - ((camX * 0.18) % 340);
        ctx.beginPath();
        ctx.ellipse(hx + 160, 430, 230, 95, 0, Math.PI, 0);
        ctx.fill();
      }
      // Left-Side Charming Swiss Garden Chalet House + Red Tiled Roof + Porch!
      const chX = 50 - camX;
      if (chX > -460 && chX < W + 120) {
        drawIsoBox(ctx, chX, 200, 355, 265, 24, 14, "#fef3c7", "#ffffff", "#d6d3d1", { stroke: "#78350f", lineWidth: 3 });
        // Pitched Terracotta Roof
        ctx.fillStyle = "#b91c1c";
        ctx.strokeStyle = "#450a0a";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(chX - 24, 206);
        ctx.lineTo(chX + 178, 118);
        ctx.lineTo(chX + 382, 206);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Warm Lit Chalet Windows & Front Door
        drawRoundedBox(ctx, chX + 48, 250, 64, 58, 4, "#fef08a", "#78350f", 3);
        drawRoundedBox(ctx, chX + 244, 250, 64, 58, 4, "#fef08a", "#78350f", 3);
        drawRoundedBox(ctx, chX + 146, 328, 66, 134, 6, "#92400e", "#451a03", 3);
        drawRoundedBox(ctx, chX + 54, 152, 250, 34, 8, "#16a34a", "#fde047", 2.4);
        drawCrispText(
          ctx,
          locFn({ en: "🏡 PROTECT THE CHALET • LAWN DEFENSE", de: "🏡 CHALET SCHÜTZEN • GARTEN-DEFENSE", zh: "🏡 守护木屋 • 植物大战僵尸" }),
          chX + 179,
          174,
          { size: 12.5, align: "center", color: "#ffffff", outline: null }
        );
      }
      // Trimmed Garden Hedge & Crisp White Picket Fence Running Along the Lawn (x: 420..2560)!
      const fenceStart = Math.max(420, Math.floor(camX / 32) * 32 - 64);
      const fenceEnd = Math.min(2560, camX + W + 96);
      if (fenceEnd > fenceStart) {
        drawRect(ctx, fenceStart - camX, 345, fenceEnd - fenceStart, 118, "#166534");
        drawRect(ctx, fenceStart - camX, 384, fenceEnd - fenceStart, 10, "#f8fafc");
        drawRect(ctx, fenceStart - camX, 424, fenceEnd - fenceStart, 10, "#f8fafc");
        for (let px = fenceStart; px < fenceEnd; px += 32) {
          const sxp = px - camX;
          drawRoundedBox(ctx, sxp, 356, 18, 106, 4, "#ffffff", "#94a3b8", 1.5);
        }
      }
      // Right-Side Eerie Foggy Zombie Graveyard & Crooked Headstones (x: 2560..3200)!
      const gyX = 2560 - camX;
      if (gyX < W + 120) {
        const fogGrad = ctx.createLinearGradient(Math.max(0, gyX), 0, Math.min(W, gyX + 640), 0);
        fogGrad.addColorStop(0, "rgba(88, 28, 135, 0.0)");
        fogGrad.addColorStop(0.5, "rgba(88, 28, 135, 0.36)");
        fogGrad.addColorStop(1, "rgba(30, 27, 75, 0.72)");
        ctx.fillStyle = fogGrad;
        ctx.fillRect(Math.max(0, gyX), 110, W, 360);
        for (let gi = 0; gi < 6; gi++) {
          const tx = gyX + 55 + gi * 96;
          if (tx < -80 || tx > W + 80) continue;
          drawRoundedBox(ctx, tx, 382 + (gi % 2) * 14, 46, 76, 16, "#475569", "#0f172a", 2.4);
          drawCrispText(ctx, "R.I.P", tx + 23, 418 + (gi % 2) * 14, { size: 11, align: "center", color: "#cbd5e1", outline: null });
        }
      }
    } else if (zone.theme === "heididorf") {
      // HEIDIDORF MAIENFELD (GRAUBÜNDEN): 3D FACETED FALKNIS ALPS, EDELWEISS MEADOW & 3D TIMBER ALM-ÖHI HUT!
      for (let i = -1; i < 6; i++) {
        const mx = farX + i * 310;
        drawFacetedMountain(ctx, mx, 430, 310, 92 + (i % 2) * 34, "#94a3b8", "#64748b", "#ffffff", "#dbeafe");
      }
      ctx.fillStyle = "#16a34a";
      ctx.fillRect(0, 350, W, 118);
      // Grandfather Alm-Öhi's 3D Extruded Sun-Weathered Timber Chalet & Sloped Stone Roof!
      const hutX = 965 - camX * 0.85;
      drawIsoBox(ctx, hutX, 232, 310, 232, 26, 14, "#78350f", "#92400e", "#451a03", { stroke: "#451a03", lineWidth: 3 });
      ctx.fillStyle = "#57534e";
      ctx.strokeStyle = "#292524";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(hutX - 24, 240);
      ctx.lineTo(hutX + 155, 162);
      ctx.lineTo(hutX + 334, 240);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (const wxOff of [36, 216]) {
        drawRoundedBox(ctx, hutX + wxOff, 276, 54, 52, 4, "#fef08a", "#14532d", 3);
        drawRoundedBox(ctx, hutX + wxOff - 4, 324, 62, 12, 4, "#dc2626");
      }
      drawCrispText(ctx, "🌼 HEIDIDORF MAIENFELD • ALM-ÖHI HUT", hutX + 155, 146, {
        size: 18,
        align: "center",
        color: "#fef08a"
      });
      for (let fl = 0; fl < 10; fl++) {
        const fx = ((fl * 190 - camX * 0.7) % (W + 140));
        const flowerX = fx < -40 ? fx + W + 140 : fx;
        drawRoundedBox(ctx, flowerX, 444 + (fl % 3) * 5, 8, 8, 4, "#ffffff", "#facc15", 1.5);
      }
    } else if (zone.theme === "nuclear_plant") {
      // KKW LEIBSTADT SWISS NUCLEAR POWER PLANT: TWIN COOLING TOWERS, REACTOR DOME, PANZER 87 DEPOT & 3 CONTROL CONSOLES!
      const nucOp = window.ZCR && window.ZCR.game && window.ZCR.game.story && window.ZCR.game.story.specialOps ? window.ZCR.game.story.specialOps.nuclear : null;
      const nucSafe = Boolean(nucOp && nucOp.completed);
      const alertPulse = 0.45 + Math.abs(Math.sin(time * 0.01)) * 0.45;

      // Ambient Emergency Red Glow (turns safe sky-blue when recaptured!)
      if (!nucSafe) {
        ctx.fillStyle = `rgba(220, 38, 38, ${0.12 + alertPulse * 0.14})`;
        ctx.fillRect(0, 0, W, 464);
      } else {
        ctx.fillStyle = "rgba(14, 165, 233, 0.28)";
        ctx.fillRect(0, 0, W, 464);
      }

      // Twin Iconic Hyperbolic Concrete Cooling Towers (KKW Leibstadt)!
      for (const ctOff of [360, 1080]) {
        const tx = ctOff - camX * 0.42;
        // Billowing Steam Plumes Above Cooling Tower!
        for (let s = 0; s < 5; s++) {
          const sxP = tx + 110 + Math.sin(time * 0.002 + s * 1.4) * 28 + s * 16;
          const syP = 96 - s * 18 - ((time * 0.02 + s * 12) % 34);
          ctx.fillStyle = nucSafe ? "rgba(248, 250, 252, 0.72)" : "rgba(254, 202, 202, 0.62)";
          ctx.beginPath();
          ctx.arc(sxP, syP, 34 + s * 7, 0, Math.PI * 2);
          ctx.fill();
        }
        // 3D Cylindrically Shaded Hyperbolic Concrete Cooling Tower Silhouette (KKW Leibstadt)!
        const ctGrad = ctx.createLinearGradient(tx, 0, tx + 220, 0);
        ctGrad.addColorStop(0, "#64748b");
        ctGrad.addColorStop(0.28, "#e2e8f0");
        ctGrad.addColorStop(0.62, "#94a3b8");
        ctGrad.addColorStop(1, "#334155");
        ctx.fillStyle = ctGrad;
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(tx, 464);
        ctx.quadraticCurveTo(tx + 46, 260, tx + 26, 112);
        ctx.lineTo(tx + 194, 112);
        ctx.quadraticCurveTo(tx + 174, 260, tx + 220, 464);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Dark 3D Open Top Exhaust Rim Ellipse
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.ellipse(tx + 110, 112, 84, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 2;
        ctx.stroke();
        // Red-White Aviation Warning Band & Swiss Cross Emblem
        drawRect(ctx, tx + 26, 128, 168, 12, nucSafe ? "#16a34a" : "#dc2626");
        drawSwissFlag(ctx, tx + 92, 212, 36);
      }

      // 3D Spherical-Shaded Reactor Containment Dome & Extruded Steel Turbine Hall (Right Wing!)
      const domeX = 1620 - camX * 0.65;
      const dGrad = ctx.createRadialGradient(domeX + 125, 200, 20, domeX + 180, 260, 165);
      dGrad.addColorStop(0, "#f8fafc");
      dGrad.addColorStop(0.5, "#cbd5e1");
      dGrad.addColorStop(1, "#475569");
      ctx.fillStyle = dGrad;
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(domeX + 180, 260, 145, Math.PI, 0);
      ctx.lineTo(domeX + 325, 464);
      ctx.lineTo(domeX + 35, 464);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawIsoBox(ctx, domeX - 180, 272, 680, 192, 28, 16, "#334155", "#64748b", "#0f172a", { stroke: "#090d16", lineWidth: 3 });
      // Giant Glowing Reactor Status Signboard!
      drawRoundedBox(ctx, domeX - 130, 164, 590, 56, 10, "#090d16", nucSafe ? "#4ade80" : "#ef4444", 3);
      drawCrispText(
        ctx,
        nucSafe
          ? "✅ KKW LEIBSTADT SAFE • SWISS GRID CONTROL RESTORED!"
          : "☢️ KKW LEIBSTADT ALERT • TERRORIST LOCKOUT — RECLAIM CONTROL!",
        domeX + 165,
        198,
        { size: 17, align: "center", color: nucSafe ? "#4ade80" : "#fde047" }
      );
      // Yellow-Black Nuclear Hazard Stripes Along Perimeter Wall
      for (let hx = -((camX * 1.0) % 48); hx < W + 48; hx += 48) {
        drawRect(ctx, hx, 446, 24, 18, "#facc15");
        drawRect(ctx, hx + 24, 446, 24, 18, "#090d16");
      }

      // Parked Swiss Panzer 87 Depot Bay (Tank itself renders un-squashed on ground plane after architectural restore!)
      const depotX = (zone.tankDepotX || 600) - camX;
      if (depotX > -240 && depotX < W + 240) {
        drawIsoBox(ctx, depotX - 96, 360, 192, 104, 20, 12, "#1e293b", "#475569", "#0f172a", { stroke: "#4ade80", lineWidth: 2.4, shadow: 14 });
        drawCrispText(ctx, "SWISS ARMY PANZER 87 DEPOT", depotX, 382, { size: 11.5, align: "center", color: "#4ade80", outline: null });
      }

      // 3 Interactive 3D Isometric Nuclear Reactor Control Consoles!
      const consoles = zone.nuclearConsoles || [];
      const secSet = nucOp && nucOp.consolesSecured ? nucOp.consolesSecured : new Set();
      consoles.forEach((con, ci) => {
        const cx = con.x - camX;
        if (cx < -160 || cx > W + 160) return;
        const done = nucSafe || secSet.has(con.id);
        drawIsoBox(ctx, cx - 44, 376, 88, 88, 16, 11, "#1e293b", "#475569", "#0f172a", {
          stroke: done ? "#4ade80" : "#ef4444",
          lineWidth: 2.6,
          shadow: 14
        });
        drawRoundedBox(ctx, cx - 34, 388, 68, 34, 4, done ? "#052e16" : "#450a0a", done ? "#4ade80" : "#facc15", 1.8);
        drawCrispText(ctx, done ? "SAFE ✓" : `CORE ${ci + 1}`, cx, 410, {
          size: 12,
          align: "center",
          family: FONT_MONO,
          color: done ? "#4ade80" : "#fde047",
          outline: null
        });
        // Blinking Console Lamp
        ctx.fillStyle = done ? "#4ade80" : Math.floor(time / 220) % 2 === 0 ? "#ef4444" : "#facc15";
        ctx.beginPath();
        ctx.arc(cx, 368, 7, 0, Math.PI * 2);
        ctx.fill();
        const bobCon = Math.sin(time * 0.008 + ci) * 3.5;
        drawRoundedBox(ctx, cx - 122, 320 + bobCon, 244, 34, 8, done ? "#14532d" : "#991b1b", done ? "#4ade80" : "#fde047", 2);
        drawCrispText(ctx, done ? `✅ ${con.label}` : `☢️ [E] ${con.label}`, cx, 342 + bobCon, {
          size: 11,
          align: "center",
          color: "#ffffff",
          outline: null
        });
      });
    } else if (zone.theme === "swiss_bunker") {
      // GOTTHARD ALPINE FORTRESS BUNKER (SCHWEIZER RÉDUIT): MOUNTAIN PORTAL, VAULTED CONCRETE TUNNELS, 2 BLAST DOORS & COMMAND VAULT!
      const bOp = window.ZCR && window.ZCR.game && window.ZCR.game.story && window.ZCR.game.story.specialOps ? window.ZCR.game.story.specialOps.bunker : null;
      const bSafe = Boolean(bOp && bOp.completed);
      const portalEdgeX = 540 - camX;

      // Exterior 3D Faceted Alpine Granite Mountainside (Left of x=540)
      if (portalEdgeX > 0) {
        drawRect(ctx, 0, 0, Math.min(W, portalEdgeX), 464, "#1e293b");
        drawFacetedMountain(ctx, -40, 464, portalEdgeX + 100, 72, "#64748b", "#334155", "#f8fafc", "#cbd5e1");
        // Camouflaged 3D Reinforced Blast Tunnel Entrance Massif
        drawIsoBox(ctx, portalEdgeX - 240, 148, 250, 316, 20, 14, "#3f3f46", "#71717a", "#18181b", { stroke: "#090d16", lineWidth: 3.5 });
        drawSwissFlag(ctx, portalEdgeX - 216, 174, 34);
        // Swiss Civil Defense (Zivilschutz) Blue Triangle on Yellow Square!
        drawRoundedBox(ctx, portalEdgeX - 66, 174, 34, 34, 3, "#facc15", "#090d16", 1.8);
        ctx.fillStyle = "#1d4ed8";
        ctx.beginPath();
        ctx.moveTo(portalEdgeX - 49, 180);
        ctx.lineTo(portalEdgeX - 61, 202);
        ctx.lineTo(portalEdgeX - 37, 202);
        ctx.closePath();
        ctx.fill();
        drawCrispText(ctx, "FESTUNG GOTTHARD", portalEdgeX - 116, 232, { size: 14, align: "center", color: "#fde047" });
        drawCrispText(ctx, "SCHWEIZER RÉDUIT", portalEdgeX - 116, 252, { size: 11.5, align: "center", color: "#cbd5e1", outline: null });
      }

      // Underground Vaulted Concrete Subterranean Bunker Ceiling & Walls (Right of x=540)!
      const bunkStart = Math.max(0, portalEdgeX);
      if (bunkStart < W) {
        drawRect(ctx, bunkStart, 0, W - bunkStart, 464, "#18181b");
        // Overhead Vaulted Concrete Ribs & Industrial Ventilation Pipes
        drawRect(ctx, bunkStart, 0, W - bunkStart, 92, "#27272a");
        drawRect(ctx, bunkStart, 88, W - bunkStart, 14, "#52525b");
        for (let bx = Math.max(560, Math.floor(camX / 220) * 220); bx < camX + W + 220; bx += 220) {
          const sxB = bx - camX;
          if (sxB < bunkStart - 30) continue;
          // 3D Extruded Concrete Bunker Arch Buttress Pillar
          drawIsoBox(ctx, sxB, 68, 34, 396, 14, 8, "#3f3f46", "#71717a", "#18181b", { stroke: "#090d16", lineWidth: 2.2 });
          // Rotating Bunker Warning Light (Red/Amber -> Safe Green when secured!)
          const lampOn = bSafe || Math.floor(time / 280 + bx) % 2 === 0;
          ctx.fillStyle = bSafe ? "#22c55e" : lampOn ? "#ef4444" : "#f59e0b";
          ctx.beginPath();
          ctx.arc(sxB + 17, 114, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = bSafe ? "rgba(34, 197, 94, 0.09)" : lampOn ? "rgba(239, 68, 68, 0.12)" : "rgba(245, 158, 11, 0.07)";
          ctx.beginPath();
          ctx.moveTo(sxB + 17, 120);
          ctx.lineTo(sxB - 64, 464);
          ctx.lineTo(sxB + 98, 464);
          ctx.closePath();
          ctx.fill();
        }
        // Swiss Bunker Sector Stencils
        const sectorSigns = [
          { x: 880, title: "SEKTOR 01 • AIRLOCK BARRACKS" },
          { x: 1640, title: "SEKTOR 02 • SUBTERRANEAN ARMORY" },
          { x: 2420, title: "SEKTOR 03 • REDOUBT COMMAND VAULT" }
        ];
        sectorSigns.forEach((sg) => {
          const sxS = sg.x - camX;
          if (sxS > bunkStart && sxS < W + 160) {
            drawRoundedBox(ctx, sxS - 155, 134, 310, 38, 6, "#090d16", bSafe ? "#4ade80" : "#facc15", 2);
            drawCrispText(ctx, sg.title, sxS, 159, { size: 13.5, align: "center", family: FONT_MONO, color: bSafe ? "#4ade80" : "#fde047", outline: null });
          }
        });
        // Yellow/Black Bunker Wall Trim
        for (let hx = Math.max(bunkStart, -((camX * 1.0) % 48)); hx < W + 48; hx += 48) {
          drawRect(ctx, hx, 448, 24, 16, "#eab308");
          drawRect(ctx, hx + 24, 448, 24, 16, "#090d16");
        }
      }

      // 2 Heavy Armored Steel Blast Bulkhead Doors + Override Consoles!
      const bGates = zone.bunkerGates || [];
      const gateAnims = (window.ZCR && window.ZCR.game && window.ZCR.game.bunkerGateAnims) || { gate1: 0, gate2: 0 };
      bGates.forEach((gt, gi) => {
        const gx = gt.x - camX;
        const cx = gt.consoleX - camX;
        const isOpen = Boolean(bOp && (gt.id === "gate1" ? bOp.gate1Open : bOp.gate2Open));
        const animP = isOpen ? Math.max(0.1, gateAnims[gt.id] !== undefined ? gateAnims[gt.id] : 1) : 0;

        // 3D Isometric Blast Door Override Console
        if (cx > -140 && cx < W + 140) {
          drawIsoBox(ctx, cx - 34, 382, 68, 82, 12, 9, "#1e293b", "#475569", "#0f172a", {
            stroke: isOpen ? "#4ade80" : "#facc15",
            lineWidth: 2.4,
            shadow: 12
          });
          drawRoundedBox(ctx, cx - 24, 392, 48, 28, 3, isOpen ? "#052e16" : "#450a0a", isOpen ? "#4ade80" : "#ef4444", 1.5);
          drawCrispText(ctx, isOpen ? "OPEN" : "LOCK", cx, 411, { size: 11, align: "center", family: FONT_MONO, color: isOpen ? "#4ade80" : "#fde047", outline: null });
          if (!isOpen) {
            const bobG = Math.sin(time * 0.009 + gi) * 3.5;
            drawRoundedBox(ctx, cx - 115, 336 + bobG, 230, 32, 7, "#991b1b", "#fde047", 2);
            drawCrispText(ctx, `🔒 [E] OPEN BLAST DOOR #${gi + 1}`, cx, 357 + bobG, { size: 11.5, align: "center", color: "#ffffff", outline: null });
          }
        }

        // Giant 3D Extruded Hydraulic Ribbed Steel Blast Door Slab (Slides Upward when Open!)
        if (gx > -120 && gx < W + 120) {
          const slideUp = Math.round(animP * 260);
          drawIsoBox(ctx, gx - 26, 94, 52, 372, 18, 10, "#27272a", "#52525b", "#090d16", { stroke: "#090d16", lineWidth: 2.8, shadow: 16 });
          const doorH = Math.max(24, 350 - slideUp);
          drawIsoBox(ctx, gx - 20, 102, 40, doorH, 10, 6, isOpen ? "#334155" : "#52525b", "#94a3b8", "#1e293b", { stroke: "#090d16", lineWidth: 2.4 });
          if (!isOpen) {
            for (let ry = 132; ry < 420; ry += 56) {
              drawIsoBox(ctx, gx - 16, ry, 32, 8, 5, 3, "#facc15", "#fef08a", "#b45309", { stroke: "#090d16", lineWidth: 1.2 });
            }
            drawRoundedBox(ctx, gx - 14, 240, 28, 34, 4, "#991b1b", "#fde047", 2);
            drawCrispText(ctx, `B${gi + 1}`, gx, 263, { size: 13, align: "center", family: FONT_MONO, color: "#fde047", outline: null });
          }
        }
      });

      // Deep Chamber 3 Redoubt Strategic Radar Wall & Command Terminal (x = 2620)!
      const termX = (zone.bunkerTerminalX || 2620) - camX;
      if (termX > -220 && termX < W + 220) {
        drawRoundedBox(ctx, termX - 115, 198, 230, 124, 10, "#090d16", bSafe ? "#4ade80" : "#ef4444", 3);
        drawCrispText(ctx, bSafe ? "🇨🇭 REDOUBT SECURE" : "🚨 BUNKER COMPROMISED", termX, 230, { size: 13, align: "center", family: FONT_MONO, color: bSafe ? "#4ade80" : "#ef4444", outline: null });
        // Sweeping Tactical Radar Ring on Wall
        ctx.strokeStyle = bSafe ? "#4ade80" : "#38bdf8";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(termX, 276, 32, 0, Math.PI * 2);
        ctx.stroke();
        const radA = time * 0.004;
        ctx.beginPath();
        ctx.moveTo(termX, 276);
        ctx.lineTo(termX + Math.cos(radA) * 30, 276 + Math.sin(radA) * 30);
        ctx.stroke();

        // Interactive 3D Isometric Redoubt Command Console Desk
        drawIsoBox(ctx, termX - 48, 376, 96, 88, 16, 11, "#1e293b", "#475569", "#0f172a", {
          stroke: bSafe ? "#4ade80" : "#facc15",
          lineWidth: 2.8,
          shadow: 14
        });
        const bobTerm = Math.sin(time * 0.009) * 4;
        drawRoundedBox(ctx, termX - 134, 328 + bobTerm, 268, 34, 8, bSafe ? "#14532d" : "#991b1b", "#fde047", 2.2);
        drawCrispText(ctx, bSafe ? "✅ GOTTHARD BUNKER RECLAIMED!" : "🏔️ [E] SECURE REDOUBT TERMINAL!", termX, 350 + bobTerm, {
          size: 12,
          align: "center",
          color: "#ffffff",
          outline: null
        });
      }
    } else if (zone.theme === "honggerberg") {
      // ETH HÖNGGERBERG (SCIENCE CITY): HCI FIVE-FINGER LABS, HIL TOWER & ETH eLINK SHUTTLE!
      drawRect(ctx, 0, 345, W, 120, "#14532d"); // Green Käferberg / Hönggerberg Ridge
      const hbX = 360 - camX * 0.42;
      // Modernist HIL Physics & HCI Chemistry Five-Finger Glass/Concrete Wings
      for (let f = 0; f < 4; f++) {
        const fx = hbX + f * 175;
        drawRoundedBox(ctx, fx, 124 + (f % 2) * 24, 142, 336 - (f % 2) * 24, 6, "#1e293b", "#94a3b8", 3);
        for (let gy = 152; gy < 410; gy += 42) {
          drawRect(ctx, fx + 14, gy, 114, 18, "rgba(56, 189, 248, 0.35)");
        }
        // Rooftop Solar PV Array
        drawRect(ctx, fx + 8, 114 + (f % 2) * 24, 126, 8, "#0284c7");
      }
      // Elevated Science City Skybridge Connecting HCI Labs
      drawRect(ctx, hbX, 242, 670, 20, "#cbd5e1");
      drawCrispText(ctx, "ETH ZÜRICH • CAMPUS HÖNGGERBERG (SCIENCE CITY)", hbX + 335, 102, {
        size: 19.5,
        align: "center",
        color: "#fde047"
      });
      // Rotating 3D Molecular Lattice Sculpture on Vladimir-Prelog-Weg Plaza!
      const molX = 1420 - camX * 0.55;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(molX, 290, 44, 0, Math.PI * 2);
      ctx.stroke();
      for (let a = 0; a < 4; a++) {
        const ang = time * 0.003 + (a * Math.PI) / 2;
        drawRoundedBox(ctx, molX + Math.cos(ang) * 44 - 8, 290 + Math.sin(ang) * 44 - 8, 16, 16, 8, "#4ade80", "#090d16", 2);
      }
      // Parked Electric ETH Link Campus Shuttle Bus!
      drawVBZBusVehicle(ctx, 1520 - camX, 356, "ETH LINK • ZENTRUM", "#1d4ed8");
    } else if (zone.theme === "irchel") {
      // USZ & UZH IRCHEL: STEPPED BIOMEDICAL CAMPUS TERRACES, IRCHELPARK POND & MEDICAL HELIPAD!
      // Lush Green Irchelpark Hills & Reflecting Pond
      drawRect(ctx, 0, 330, W, 135, "#15803d");
      ctx.fillStyle = "#0284c7";
      ctx.beginPath();
      ctx.ellipse(1480 - camX * 0.45, 412, 260, 36, 0, 0, Math.PI * 2);
      ctx.fill();
      // Stepped Brutalist/Glass UZH & USZ Irchel Research Terraces with Terracotta/Teal Accents
      const irX = 340 - camX * 0.42;
      for (let tier = 0; tier < 3; tier++) {
        const ty = 290 - tier * 62;
        const tw = 680 - tier * 110;
        const tx = irX + tier * 55;
        drawRoundedBox(ctx, tx, ty, tw, 72, 4, "#e2e8f0", "#475569", 3);
        drawRect(ctx, tx + 6, ty + 6, tw - 12, 10, tier === 2 ? "#dc2626" : "#0d9488");
        for (let wx = tx + 22; wx < tx + tw - 30; wx += 44) {
          drawRect(ctx, wx, ty + 24, 28, 34, "#0f172a");
        }
      }
      // Rooftop USZ Irchel [ H ] Medical Helipad Beacon
      drawRoundedBox(ctx, irX + 295, 132, 90, 34, 6, "#dc2626", "#ffffff", 2.5);
      drawCrispText(ctx, "🚁 USZ [H]", irX + 340, 155, { size: 14, align: "center", color: "#ffffff", outline: null });
      drawCrispText(ctx, "USZ & UNIVERSITÄT ZÜRICH • CAMPUS IRCHEL & IRCHELPARK", irX + 340, 114, {
        size: 19,
        align: "center",
        color: "#fde047"
      });
    } else if (zone.theme === "canton_sbb") {
      // 26-CANTON SWISS SBB STATION & REGIONAL LANDMARK ARCHITECTURE (Bern Bundeshaus, Matterhorn, Chur Viaduct, Lakes & Guildhalls)!
      const cCode = (window.ZCR.getZoneCantonCode && window.ZCR.getZoneCantonCode(zone)) || zone.canton || "BE";
      if (zone.cantonAlps) {
        // 3D Faceted Towering Alpine Peaks (including iconic Matterhorn pyramid in Valais!)
        for (let m = 0; m < 5; m++) {
          const mx = m * 360 + farX;
          const isMh = zone.cantonLandmark === "matterhorn" && m === 2;
          drawFacetedMountain(
            ctx,
            mx - 160,
            440,
            345,
            isMh ? 78 : 145 + (m % 2) * 35,
            "#64748b",
            "#334155",
            "#ffffff",
            "#cbd5e1",
            isMh ? 25 : 0
          );
        }
      }
      if (zone.cantonLake) {
        // Sparkling Cantonal Lake Horizon (Lac Léman, Lac de Neuchâtel, Zugersee, Sarnersee, Rheinfall!)
        drawRect(ctx, 0, 352, W, 110, "#0284c7");
        for (let wv = 40; wv < W; wv += 130) {
          drawRect(ctx, wv + Math.sin(time * 0.003 + wv) * 12, 376 + (wv % 3) * 16, 48, 3, "rgba(224, 242, 254, 0.7)");
        }
      }
      if (zone.cantonLandmark === "bundeshaus") {
        // Bern Federal Palace (Bundeshaus) with iconic Copper-Green Patina Dome!
        const bhX = 760 - camX * 0.42;
        drawRoundedBox(ctx, bhX - 240, 190, 480, 270, 6, "#d6d3d1", "#57534e", 3);
        ctx.fillStyle = "#2dd4bf";
        ctx.beginPath();
        ctx.arc(bhX, 190, 74, Math.PI, 0);
        ctx.fill();
        drawRect(ctx, bhX - 4, 94, 8, 26, "#facc15");
      } else if (zone.cantonLandmark === "viaduct") {
        // Graubünden / Andermatt Stone Arch Railway Viaduct!
        const vdX = 780 - camX * 0.38;
        drawRect(ctx, vdX - 260, 224, 520, 22, "#a8a29e");
        for (let p = -220; p <= 220; p += 110) {
          drawRect(ctx, vdX + p - 14, 244, 28, 210, "#78716c");
        }
      } else if (zone.cantonLandmark === "abbey") {
        // Kloster Einsiedeln (Schwyz) Iconic Twin-Tower Baroque Abbey!
        const abX = 820 - camX * 0.36;
        drawRoundedBox(ctx, abX - 250, 210, 500, 235, 6, "#f5f5f4", "#a8a29e", 2.5);
        // Twin Baroque Bell Towers & Onion Domes
        for (const off of [-64, 64]) {
          drawRoundedBox(ctx, abX + off - 24, 126, 48, 220, 4, "#fafaf9", "#78716c", 2);
          ctx.fillStyle = "#475569";
          ctx.beginPath();
          ctx.moveTo(abX + off - 26, 128);
          ctx.quadraticCurveTo(abX + off, 72, abX + off + 26, 128);
          ctx.closePath();
          ctx.fill();
          drawRect(ctx, abX + off - 3, 78, 6, 18, "#facc15");
        }
        drawRoundedBox(ctx, abX - 36, 184, 72, 260, 4, "#e7e5e4", "#78716c", 2);
      } else if (zone.cantonLandmark === "castle") {
        // Swiss Medieval Fortress (Château de Chillon, Bellinzona Castles, Gruyères, Schloss Thun, Rapperswil)!
        const csX = 820 - camX * 0.38;
        drawRoundedBox(ctx, csX - 200, 230, 400, 210, 4, "#a8a29e", "#44403c", 2.5);
        // Battlements + Twin Stone Keeps with Steep Red Swiss Roofs
        for (let b = -180; b <= 160; b += 40) {
          drawRect(ctx, csX + b, 216, 22, 16, "#d6d3d1");
        }
        for (const [tx, tw, th] of [[-120, 58, 120], [100, 66, 145]]) {
          drawRoundedBox(ctx, csX + tx, 230 - th, tw, th + 120, 3, "#d6d3d1", "#44403c", 2);
          ctx.fillStyle = "#b91c1c";
          ctx.beginPath();
          ctx.moveTo(csX + tx - 8, 230 - th);
          ctx.lineTo(csX + tx + tw / 2, 174 - th);
          ctx.lineTo(csX + tx + tw + 8, 230 - th);
          ctx.closePath();
          ctx.fill();
        }
      } else if (zone.cantonLandmark === "waterfall") {
        // Rheinfall (Schaffhausen) Thundering Cascades + Central Cliff Rock + Mist Plumes!
        const wfX = 820 - camX * 0.35;
        drawRect(ctx, wfX - 280, 210, 560, 230, "#0284c7");
        for (let i = 0; i < 12; i++) {
          const drop = (time * 0.25 + i * 24) % 180;
          const fx = wfX - 260 + i * 46;
          drawRect(ctx, fx, 212, 22, 220, "rgba(224, 242, 254, 0.72)");
          ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
          ctx.beginPath();
          ctx.arc(fx + 11, 220 + drop, 10 + (i % 3) * 3, 0, Math.PI * 2);
          ctx.fill();
        }
        // Iconic Rheinfallfelsen Rock in the Center with Swiss Flag!
        drawRoundedBox(ctx, wfX - 38, 250, 76, 140, 14, "#57534e", "#292524", 2.5);
        drawSwissFlag(ctx, wfX - 10, 226, 20);
      } else if (zone.cantonLandmark === "funicular") {
        // Stoosbahn (World's Steepest Funicular) / Arth-Rigi-Bahn / Säntis / Stanserhorn / Braunwald Cableway!
        const fnX = 820 - camX * 0.34;
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(fnX - 220, 420);
        ctx.lineTo(fnX + 210, 118);
        ctx.stroke();
        ctx.strokeStyle = "#dc2626";
        ctx.lineWidth = 3;
        ctx.stroke();
        // Animated Yellow/Blue Cylindrical Swiss Mountain Cabin Climbing the Track!
        const tProg = (Math.sin(time * 0.0008) + 1) * 0.5;
        const cx = fnX - 160 + tProg * 300;
        const cy = 378 - tProg * 212;
        drawRoundedBox(ctx, cx - 24, cy - 16, 48, 24, 10, "#facc15", "#090d16", 2);
        drawRect(ctx, cx - 16, cy - 11, 32, 9, "#38bdf8");
      } else if (zone.cantonLandmark === "harbor") {
        // Swiss Lake & River Ferry Harbor (Bodensee, Lake Lucerne, Ouchy, Locarno, Flüelen): Lighthouse + Pier + Paddle Steamer!
        const hbX = 840 - camX * 0.36;
        // Harbor Breakwater & Red-White Striped Lighthouse
        drawRoundedBox(ctx, hbX - 240, 342, 480, 22, 4, "#94a3b8", "#334155", 2);
        drawIsoBox(ctx, hbX + 150, 214, 34, 130, 8, 5, "#f8fafc", "#ffffff", "#cbd5e1", { stroke: "#090d16", lineWidth: 2 });
        drawRect(ctx, hbX + 150, 244, 34, 18, "#dc2626");
        drawRect(ctx, hbX + 150, 286, 34, 18, "#dc2626");
        drawRoundedBox(ctx, hbX + 146, 198, 42, 18, 4, "#fde047", "#090d16", 2);
        // Animated Swiss Belle-Époque Paddle Steamer / Lake Ferry Gliding Past Harbor!
        const shipX = hbX - 180 + ((time * 0.025) % 280);
        const bob = Math.sin(time * 0.005) * 2.5;
        drawRoundedBox(ctx, shipX, 340 + bob, 118, 20, 6, "#f8fafc", "#0f172a", 2);
        drawRect(ctx, shipX + 6, 353 + bob, 106, 5, "#dc2626");
        drawRoundedBox(ctx, shipX + 18, 322 + bob, 76, 19, 4, "#ffffff", "#475569", 1.8);
        for (let wx = 0; wx < 5; wx++) drawRect(ctx, shipX + 24 + wx * 13, 327 + bob, 9, 8, "#38bdf8");
        drawRect(ctx, shipX + 52, 304 + bob, 12, 18, "#facc15");
        drawRect(ctx, shipX + 52, 304 + bob, 12, 5, "#090d16");
        drawCountryFlag(ctx, getZoneCountryCode(zone), shipX + 102, 314 + bob, 14);
      } else if (zone.cantonLandmark === "clocktower") {
        // Historic Swiss Clock Tower (Zug Zytturm, La Chaux-de-Fonds Watch Tower, Olten/Liestal/Altdorf)!
        const ctX = 830 - camX * 0.36;
        drawIsoBox(ctx, ctX - 46, 162, 92, 278, 16, 10, "#e7e5e4", "#fafaf9", "#a8a29e", { stroke: "#44403c", lineWidth: 2.4 });
        // Steep Red Swiss Roof Spire & Golden Finial
        ctx.fillStyle = "#b91c1c";
        ctx.beginPath();
        ctx.moveTo(ctX - 54, 164);
        ctx.lineTo(ctX, 74);
        ctx.lineTo(ctX + 54, 164);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#450a0a";
        ctx.lineWidth = 2;
        ctx.stroke();
        drawRect(ctx, ctX - 2, 56, 4, 20, "#facc15");
        // Ornate Astronomical Clock Dial with Live Hands!
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.arc(ctX, 224, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#facc15";
        ctx.lineWidth = 3.5;
        ctx.stroke();
        const ang = time * 0.0012;
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(ctX, 224);
        ctx.lineTo(ctX + Math.cos(ang) * 20, 224 + Math.sin(ang) * 20);
        ctx.moveTo(ctX, 224);
        ctx.lineTo(ctX + Math.cos(ang * 0.15) * 14, 224 + Math.sin(ang * 0.15) * 14);
        ctx.stroke();
        // Stone Town Archway at Base
        drawRoundedBox(ctx, ctX - 24, 356, 48, 84, 22, "#1e293b", "#57534e", 2.5);
      } else if (zone.cantonLandmark === "roman") {
        // Augusta Raurica (BL) 2,000-Year-Old Roman Stone Amphitheatre & Classical Temple Columns!
        const rmX = 830 - camX * 0.36;
        // Stepped Curved Amphitheatre Tiers
        for (let t = 0; t < 4; t++) {
          drawRoundedBox(ctx, rmX - 220 + t * 24, 270 + t * 32, 440 - t * 48, 34, 10, t % 2 === 0 ? "#d6d3d1" : "#a8a29e", "#57534e", 2);
        }
        // Classical Roman Temple Pediment & Fluted Marble Columns
        ctx.fillStyle = "#e7e5e4";
        ctx.beginPath();
        ctx.moveTo(rmX - 120, 174);
        ctx.lineTo(rmX, 118);
        ctx.lineTo(rmX + 120, 174);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#57534e";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        drawRect(ctx, rmX - 116, 174, 232, 12, "#d6d3d1");
        for (let c = -90; c <= 90; c += 45) {
          drawIsoBox(ctx, rmX + c - 9, 186, 18, 92, 5, 3, "#f5f5f4", "#ffffff", "#a8a29e", { stroke: "#57534e", lineWidth: 1.5 });
        }
      } else if (zone.cantonLandmark === "jetdeau") {
        // Genève Rade — Iconic 140m Animated Jet d'Eau Water Plume over Lac Léman!
        const jdX = 830 - camX * 0.34;
        // Stone Jetty Pier extending into Lake Geneva
        drawRect(ctx, jdX - 200, 368, 220, 12, "#cbd5e1");
        // Towering Animated Jet d'Eau Water Plume
        const sway = Math.sin(time * 0.003) * 14;
        const plumeGrad = ctx.createLinearGradient(jdX, 370, jdX + sway, 68);
        plumeGrad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
        plumeGrad.addColorStop(0.65, "rgba(224, 242, 254, 0.85)");
        plumeGrad.addColorStop(1, "rgba(186, 230, 253, 0.25)");
        ctx.fillStyle = plumeGrad;
        ctx.beginPath();
        ctx.moveTo(jdX - 9, 372);
        ctx.quadraticCurveTo(jdX - 18 + sway * 0.4, 210, jdX - 38 + sway, 72);
        ctx.quadraticCurveTo(jdX + sway, 46, jdX + 38 + sway, 72);
        ctx.quadraticCurveTo(jdX + 18 + sway * 0.4, 210, jdX + 9, 372);
        ctx.closePath();
        ctx.fill();
        for (let sp = 0; sp < 7; sp++) {
          const dropY = 82 + ((time * 0.12 + sp * 38) % 250);
          ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
          ctx.beginPath();
          ctx.arc(jdX + sway * 0.8 + (sp - 3) * 12, dropY, 7 + (sp % 3) * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Regional Foreground Architecture: SBB/CFF/FFS Station Canopy on Rail Hubs OR Cantonal Altstadt Pavilion on Non-Rail Landmark Scenes!
      const stX = 280 - camX * 0.55;
      if (zone.isSBBHub) {
        const railBrand = ["GE", "VD", "NE", "JU", "FR"].includes(cCode) || zone.id === 53
          ? "CFF • GARE"
          : cCode === "TI"
          ? "FFS • STAZIONE"
          : cCode === "GR"
          ? "RhB / SBB"
          : "SBB • BAHNHOF";
        drawIsoBox(ctx, stX, 206, 520, 252, 22, 14, "#1e293b", "#475569", "#0f172a", { stroke: "#cbd5e1", lineWidth: 2.6 });
        drawRect(ctx, stX + 12, 218, 496, 28, "#dc2626");
        drawCrispText(ctx, `${railBrand} • ${zone.shortName}`, stX + 260, 238, { size: 16, align: "center", color: "#ffffff", outline: null });
        drawSBBTrainVehicle(ctx, stX + 35, 316, `IC • ${cCode}`, false);
        drawCantonFlag(ctx, cCode, stX + 462, 258, 34);
      } else {
        // Charming Swiss Altstadt Guildhall / Lakeside Promenade Facade (keeps Abbeys, Piers & Old Towns looking authentic!)
        drawIsoBox(ctx, stX + 20, 224, 420, 234, 18, 12, "#e5ded2", "#f5f5f4", "#a8a29e", { stroke: "#44403c", lineWidth: 2.4 });
        // Pitched Terracotta Swiss Old-Town Roof
        ctx.fillStyle = "#991b1b";
        ctx.beginPath();
        ctx.moveTo(stX + 10, 226);
        ctx.lineTo(stX + 58, 178);
        ctx.lineTo(stX + 412, 178);
        ctx.lineTo(stX + 452, 226);
        ctx.closePath();
        ctx.fill();
        drawRect(ctx, stX + 34, 236, 392, 24, "#1e293b");
        drawCrispText(ctx, `${zone.shortName}`, stX + 230, 253, { size: 14.5, align: "center", color: "#fde047", outline: null });
        for (let wy = 280; wy <= 356; wy += 62) {
          for (let wx = stX + 52; wx <= stX + 360; wx += 74) {
            drawRoundedBox(ctx, wx, wy, 42, 44, 3, "#1e293b", "#78350f", 2);
            drawRect(ctx, wx + 4, wy + 4, 34, 36, "#fef08a");
            drawRect(ctx, wx + 19, wy + 4, 3, 36, "#78350f");
          }
        }
        drawCantonFlag(ctx, cCode, stX + 392, 188, 32);
      }
    }

    // 3. 3D-Extruded Swiss Townhouses on Bahnhofstrasse (Sloped Slate Mansard Roofs, Pilasters & Recessed Windows!)
    if (zone.theme === "bahnhof") {
      const numBlocks = Math.ceil(zone.width / 380) + 1;
      for (let b = 0; b < numBlocks; b++) {
        const bx = b * 380 - camX;
        if (bx > W + 70 || bx + 380 < -70) continue;
        const wallBase = b % 2 === 0 ? "#e5ded2" : "#dfd6c7";
        const wallDark = b % 2 === 0 ? "#bdb4a5" : "#b5aa98";
        // Main Facade with Vertical Light Gradient & 3D Right-Side Stone Pilaster Depth
        const fGrad = ctx.createLinearGradient(0, 76, 0, 464);
        fGrad.addColorStop(0, wallBase);
        fGrad.addColorStop(0.82, wallBase);
        fGrad.addColorStop(1, wallDark);
        ctx.fillStyle = fGrad;
        ctx.fillRect(bx, 76, 366, 388);
        // Shaded Recessed Alley / Side Pilaster Depth Seam Between Townhouses
        drawRect(ctx, bx + 366, 76, 14, 388, "#948c7e");
        drawRect(ctx, bx + 375, 76, 5, 388, "#475569");
        // Sunlit Left Stone Quoin Highlight
        drawRect(ctx, bx, 76, 5, 388, "rgba(255, 255, 255, 0.32)");

        // 3D Sloped Slate Mansard Roof with Sunlit Slope & Dormer Pediments!
        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.moveTo(bx - 4, 78);
        ctx.lineTo(bx + 14, 42);
        ctx.lineTo(bx + 366, 42);
        ctx.lineTo(bx + 380, 78);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#475569";
        ctx.fillRect(bx + 14, 42, 352, 8);
        // Overhanging 3D Cornice Ledge + Cast Shadow Beneath Roof
        drawIsoBox(ctx, bx - 4, 72, 376, 10, 6, 4, "#cbd5e1", "#f8fafc", "#64748b", { stroke: "#1e293b", lineWidth: 1.5 });
        drawRect(ctx, bx, 82, 368, 9, "rgba(15, 23, 42, 0.24)");

        // Floor Stringcourse Molding
        drawRect(ctx, bx + 2, 192, 362, 6, "#f8fafc");
        drawRect(ctx, bx + 2, 198, 362, 4, "rgba(15, 23, 42, 0.2)");

        for (let wy = 108; wy <= 210; wy += 96) {
          for (let wx = bx + 38; wx < bx + 330; wx += 96) {
            // Deep Recessed 3D Window Alcove + Specular Diagonal Glass Glint
            drawRect(ctx, wx - 4, wy - 4, 60, 68, "rgba(15, 23, 42, 0.22)");
            drawRoundedBox(ctx, wx, wy, 52, 62, 3, "#0f172a", "#64748b", 3);
            // Inner window jamb depth shadow (top + left)
            drawRect(ctx, wx + 3, wy + 3, 46, 8, "rgba(2, 6, 18, 0.55)");
            drawRect(ctx, wx + 3, wy + 3, 6, 56, "rgba(2, 6, 18, 0.4)");
            // Diagonal Glass Reflection Sheen
            ctx.fillStyle = "rgba(186, 230, 253, 0.20)";
            ctx.beginPath();
            ctx.moveTo(wx + 8, wy + 52);
            ctx.lineTo(wx + 32, wy + 8);
            ctx.lineTo(wx + 44, wy + 8);
            ctx.lineTo(wx + 20, wy + 52);
            ctx.closePath();
            ctx.fill();
            // Crisp Window Mullion Cross
            drawRect(ctx, wx + 25, wy + 3, 2, 56, "#94a3b8");
            drawRect(ctx, wx + 3, wy + 30, 46, 2, "#94a3b8");
            // 3D Extruded Flowerbox + Cast Shadow Underneath!
            drawRect(ctx, wx - 2, wy + 66, 62, 6, "rgba(15, 23, 42, 0.28)");
            drawIsoBox(ctx, wx - 5, wy + 56, 60, 10, 5, 4, "#6b4226", "#92400e", "#451a03", { stroke: "#090d16", lineWidth: 1.4 });
            // Lush 3D Geranium Blooms
            drawRoundedBox(ctx, wx + 4, wy + 49, 14, 9, 4, "#15803d");
            drawRoundedBox(ctx, wx + 22, wy + 48, 16, 10, 4, "#16a34a");
            drawRoundedBox(ctx, wx + 9, wy + 49, 10, 7, 3, "#ef4444");
            drawRoundedBox(ctx, wx + 32, wy + 49, 12, 7, 3, "#f43f5e");
          }
        }
      }
    }

    // 4. Passing City Tram (Blue VBZ in Zurich, Green BVB in Basel, Orange TPG in Geneva!)
    if (zone.hasStreetTram && tram) {
      drawRect(ctx, 0, 454, W, 4, "#cbd5e1");
      drawRect(ctx, 0, 462, W, 4, "#475569");
      const tx = tram.x - camX;
      if (tx > -580 && tx < W + 120) {
        drawVBZTramVehicle(ctx, tx, 344, zone.tramLabel || "11 TRAM", zone.tramColor || "#005bbb");
      }
    }

    // 5. Enterable Shops, Buildings & Training Campuses (with Animated Opening/Closing Double Doors!)
    const portalAnim = (window.ZCR.game && window.ZCR.game.portalAnim) || null;
    const getPortalOpenRatio = (pa) => {
      if (!pa) return 0;
      const u = Math.max(0, Math.min(1, (pa.timer || 0) / Math.max(1, pa.totalTicks || 40)));
      if (pa.phase === "enter") {
        return u < 0.24 ? u / 0.24 : u < 0.80 ? 1 : Math.max(0, 1 - (u - 0.80) / 0.20);
      }
      return u < 0.22 ? u / 0.22 : u < 0.82 ? 1 : Math.max(0, 1 - (u - 0.82) / 0.18);
    };

    for (const door of zone.doors) {
      const dx = door.x - camX;
      if (dx < -240 || dx > W + 240) continue;

      // 3D Extruded Storefront Structure (Front Facade + Shaded Right Depth Wall + Roof Cornice + Cast Sidewalk Shadow!)
      drawIsoBox(ctx, dx - 142, 272, 284, 194, 18, 12, "#1e293b", "#475569", "#0f172a", {
        stroke: "#090d16",
        lineWidth: 3,
        shadow: 16,
        shadowAlpha: 0.30
      });
      // Recessed Stone/Brick Inner Facade Panel with Vertical Lighting
      const innerGrad = ctx.createLinearGradient(0, 284, 0, 464);
      innerGrad.addColorStop(0, "#475569");
      innerGrad.addColorStop(1, "#273449");
      ctx.fillStyle = innerGrad;
      ctx.fillRect(dx - 132, 284, 264, 180);

      // 3D Extruded Illuminated Shop Signboard Box
      drawIsoBox(ctx, dx - 154, 232, 308, 42, 12, 8, door.awning, "#ffffff", "#0f172a", {
        stroke: "#090d16",
        lineWidth: 2.2
      });
      drawRoundedBox(ctx, dx - 152, 234, 304, 38, 6, door.awning, "rgba(255,255,255,0.65)", 1.6);
      drawCrispText(ctx, door.label, dx, 260, { size: 17.5, align: "center", color: "#ffffff" });

      // 3D Forward-Sloping Striped Canvas Awning + Cast Drop Shadow Over Display Windows!
      drawRect(ctx, dx - 136, 298, 278, 12, "rgba(2, 6, 18, 0.36)");
      ctx.save();
      for (let s = -135; s < 135; s += 27) {
        // Sloped top awning stripe
        ctx.fillStyle = door.awning;
        ctx.beginPath();
        ctx.moveTo(dx + s, 274);
        ctx.lineTo(dx + s + 14, 274);
        ctx.lineTo(dx + s + 18, 294);
        ctx.lineTo(dx + s + 4, 294);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.moveTo(dx + s + 14, 274);
        ctx.lineTo(dx + s + 27, 274);
        ctx.lineTo(dx + s + 31, 294);
        ctx.lineTo(dx + s + 18, 294);
        ctx.closePath();
        ctx.fill();
        // Front vertical scalloped valance lip
        drawRect(ctx, dx + s + 4, 294, 14, 7, door.awning);
        drawRect(ctx, dx + s + 18, 294, 13, 7, "#e2e8f0");
      }
      ctx.restore();

      // Recessed 3D Illuminated Shop Display Windows with Glass Glare & Protruding Sills!
      for (const wxWin of [dx - 118, dx + 46]) {
        const wGrad = ctx.createLinearGradient(wxWin, 316, wxWin, 392);
        wGrad.addColorStop(0, "#fef9c3");
        wGrad.addColorStop(0.55, "#fde047");
        wGrad.addColorStop(1, "#ca8a04");
        drawRoundedBox(ctx, wxWin, 316, 72, 76, 4, wGrad, "#0f172a", 3);
        // Inner window top recess shadow & interior shelf silhouette
        drawRect(ctx, wxWin + 3, 319, 66, 9, "rgba(15, 23, 42, 0.25)");
        drawRect(ctx, wxWin + 8, 366, 56, 4, "rgba(120, 53, 15, 0.45)");
        // Specular diagonal glass glare
        ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
        ctx.beginPath();
        ctx.moveTo(wxWin + 8, 386);
        ctx.lineTo(wxWin + 38, 322);
        ctx.lineTo(wxWin + 52, 322);
        ctx.lineTo(wxWin + 22, 386);
        ctx.closePath();
        ctx.fill();
        // Extruded Stone Window Sill Ledge
        drawIsoBox(ctx, wxWin - 4, 390, 80, 8, 5, 3, "#cbd5e1", "#f8fafc", "#64748b", { stroke: "#090d16", lineWidth: 1.4 });
      }

      // 3D Granite Entrance Step Slab at Threshold
      drawIsoBox(ctx, dx - 42, 462, 84, 7, 8, 5, "#94a3b8", "#e2e8f0", "#475569", { stroke: "#090d16", lineWidth: 1.5 });

      const isActiveShopDoor = portalAnim && portalAnim.targetType === "shop" && Math.abs(portalAnim.doorX - door.x) <= 12;
      const openAmt = isActiveShopDoor ? getPortalOpenRatio(portalAnim) : 0;

      // Doorway Frame & Warm Lit Shop Interior Cavity (revealed as doors swing/slide open!)
      drawRoundedBox(ctx, dx - 34, 314, 68, 152, 4, "#090d16", "#eab308", 2.5);
      if (openAmt > 0.02) {
        drawRect(ctx, dx - 30, 318, 60, 126, "#fef08a");
        drawRect(ctx, dx - 30, 434, 60, 30, "#92400e");
        // Warm golden shop light spilling onto the sidewalk!
        ctx.fillStyle = `rgba(253, 224, 71, ${(0.36 * openAmt).toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(dx - 30, 466);
        ctx.lineTo(dx + 30, 466);
        ctx.lineTo(dx + 52, 504);
        ctx.lineTo(dx - 52, 504);
        ctx.closePath();
        ctx.fill();
      }

      // Animated Double Shop Door Leaves (swing/slide apart when entering or exiting!)
      const leafW = Math.max(5, Math.round(31 * (1 - openAmt * 0.82)));
      drawRoundedBox(ctx, dx - 32, 317, leafW, 147, 2, "#1e293b", "#eab308", 1.5);
      drawRoundedBox(ctx, dx + 32 - leafW, 317, leafW, 147, 2, "#1e293b", "#eab308", 1.5);
      if (leafW >= 12) {
        drawRect(ctx, dx - 28, 326, Math.max(4, leafW - 8), 54, "rgba(186, 230, 253, 0.45)");
        drawRect(ctx, dx + 36 - leafW, 326, Math.max(4, leafW - 8), 54, "rgba(186, 230, 253, 0.45)");
        drawRect(ctx, dx - 32 + leafW - 5, 392, 3, 14, "#facc15");
        drawRect(ctx, dx + 34 - leafW, 392, 3, 14, "#facc15");
      }

      // 🎄 Christmas Holly Wreath & Red Silk Bow Above Every Shop Doorway in Holiday Mode!
      if (window.ZCR && window.ZCR.isHolidayMode && window.ZCR.isHolidayMode()) {
        drawHolidayWreath(ctx, dx, 314, time);
      }

      if (nearDoor && nearDoor.shopId === door.shopId && !portalAnim) {
        const floatY = Math.sin(time * 0.008) * 5;
        drawRoundedBox(ctx, dx - 116, 182 + floatY, 232, 38, 10, "#facc15", "#090d16", 3);
        drawCrispText(ctx, "▲ ENTER [E]", dx, 208 + floatY, { size: 18, align: "center", color: "#090d16", outline: null });
      }
    }

    // 5b. PRIME TOWER SKYSCRAPER ELEVATORS (with Animated Sliding Doors)!
    for (const elev of zone.elevators || []) {
      const ex = elev.x - camX;
      if (ex < -200 || ex > W + 200) continue;

      const enemiesLeft = (player && player._floorEnemiesLeft) || 0;
      const locked = elev.requireClear && enemiesLeft > 0;
      const isActiveElev = portalAnim && portalAnim.targetType === "elevator" && Math.abs(portalAnim.doorX - elev.x) <= 12;
      const elevOpen = isActiveElev ? getPortalOpenRatio(portalAnim) : 0;

      // Brushed Steel & Teal Glass 3D Extruded Elevator Portal
      drawIsoBox(ctx, ex - 76, 268, 152, 198, 14, 10, "#0f172a", "#334155", "#020617", {
        stroke: locked ? "#ef4444" : "#2dd4bf",
        lineWidth: 3,
        shadow: 12
      });
      // Digital Floor Counter Header
      drawIsoBox(ctx, ex - 56, 232, 112, 32, 8, 6, "#090d16", "#334155", "#020617", { stroke: "#facc15", lineWidth: 2 });
      drawCrispText(ctx, `FL. ${elev.floorLabel}`, ex, 254, {
        size: 16,
        align: "center",
        color: locked ? "#f87171" : "#4ade80",
        family: FONT_MONO,
        outline: null
      });

      if (elevOpen > 0.02) {
        drawRect(ctx, ex - 56, 288, 112, 172, "#e0f2fe");
        drawRect(ctx, ex - 56, 434, 112, 26, "#475569");
      }

      // Double Sliding Doors
      const eLeafW = Math.max(7, Math.round(55 * (1 - elevOpen * 0.8)));
      drawRoundedBox(ctx, ex - 58, 286, eLeafW, 176, 3, locked ? "#334155" : "#0d9488", "#cbd5e1", 2);
      drawRoundedBox(ctx, ex + 58 - eLeafW, 286, eLeafW, 176, 3, locked ? "#334155" : "#0d9488", "#cbd5e1", 2);

      const statusMsg = locked
        ? `🔒 CLEAR ${enemiesLeft} GUARD${enemiesLeft > 1 ? "S" : ""}`
        : `🛗 [E] ${elev.buttonText}`;
      drawRoundedBox(
        ctx,
        ex - 135,
        186,
        270,
        38,
        10,
        locked ? "rgba(127, 29, 29, 0.92)" : "#4ade80",
        "#090d16",
        2.5
      );
      drawCrispText(ctx, statusMsg, ex, 211, {
        size: 15,
        align: "center",
        color: locked ? "#fecaca" : "#090d16",
        outline: null
      });
    }

    // 5c. ZÜRICH FOXTRAIL CLUE POSTS (🦊 TRAIL ZÜRI-FUCHS)!
    if (zone.foxtrailPost) {
      const fp = zone.foxtrailPost;
      const fx = fp.x - camX;
      if (fx > -180 && fx < W + 180) {
        const solved = player && player._foxStep >= fp.id;
        // Official Orange & White 3D Foxtrail Post Pedestal!
        drawUnitShadow3D(ctx, fx, 470, 24, 6, 0, { contactAlpha: 0.34 });
        drawIsoCylinder(ctx, fx, 470, 6.5, 3, 78, "#475569", "#94a3b8", "#1e293b", "#cbd5e1", { shadow: false, innerRim: false });
        drawIsoBox(ctx, fx - 34, 338, 68, 58, 10, 7, solved ? "#15803d" : "#ea580c", solved ? "#4ade80" : "#fb923c", solved ? "#052e16" : "#9a3412", {
          stroke: "#ffffff",
          lineWidth: 2.4
        });
        // Cute Fox Ears Silhouette
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(fx - 16, 368);
        ctx.lineTo(fx - 12, 348);
        ctx.lineTo(fx, 360);
        ctx.lineTo(fx + 12, 348);
        ctx.lineTo(fx + 16, 368);
        ctx.lineTo(fx, 382);
        ctx.closePath();
        ctx.fill();

        const floatY = Math.sin(time * 0.009) * 5;
        drawRoundedBox(
          ctx,
          fx - 142,
          284 + floatY,
          284,
          40,
          10,
          solved ? "#166534" : "#facc15",
          "#090d16",
          3
        );
        drawCrispText(
          ctx,
          solved ? `✓ FOXTRAIL POST ${fp.id} SOLVED` : `🦊 [E] ${fp.title}`,
          fx,
          310 + floatY,
          { size: 14, align: "center", color: solved ? "#bbf7d0" : "#090d16", outline: null }
        );
      }
    }

    // 5d. 26-CANTON SWISS CONFEDERATION MISSION SEAL POST (Fly Every Canton's Own Coat-of-Arms Flag)!
    const cantonCode = window.ZCR.getZoneCantonCode ? window.ZCR.getZoneCantonCode(zone) : null;
    const cantonPostX = cantonCode && window.ZCR.getCantonPostX ? window.ZCR.getCantonPostX(zone) : null;
    if (cantonCode && cantonPostX !== null) {
      const cpx = cantonPostX - camX;
      if (cpx > -210 && cpx < W + 210) {
        const gRef = window.ZCR.game;
        const doneSet = (gRef && gRef.completedCantons) || new Set();
        const isDone = doneSet.has(cantonCode);
        const cInfo = window.ZCR.getCantonInfo ? window.ZCR.getCantonInfo(cantonCode) : null;
        const loc = window.ZCR.locText || ((o) => (o && o.en) || "");
        const tFn = window.ZCR.t || ((k) => k);
        const cName = cInfo ? loc(cInfo.name) : cantonCode;
        const guardsNear =
          !isDone &&
          gRef &&
          Array.isArray(gRef.enemies) &&
          gRef.enemies.some((e) => e.state !== "ko" && !e.inWater && Math.abs(e.x - cantonPostX) <= 250);

        // 3D Granite Confederation Pedestal + Heraldic Canton Flag Shield!
        drawIsoBox(ctx, cpx - 22, 412, 44, 58, 10, 7, "#64748b", "#cbd5e1", "#334155", { stroke: "#090d16", lineWidth: 2.4, shadow: 12 });
        drawIsoCylinder(ctx, cpx, 412, 4.5, 2.2, 108, "#cbd5e1", "#ffffff", "#64748b", "#f8fafc", { shadow: false, innerRim: false });
        drawIsoBox(ctx, cpx - 30, 326, 60, 60, 8, 6, isDone ? "#14532d" : "#1e293b", isDone ? "#4ade80" : "#64748b", "#090d16", {
          stroke: isDone ? "#4ade80" : "#facc15",
          lineWidth: 2.5
        });
        drawCantonFlag(ctx, cantonCode, cpx - 22, 334, 44);

        const floatY = Math.sin(time * 0.008) * 4;
        const bannerText = isDone
          ? tFn("cantonPostDone", { code: cantonCode, done: doneSet.size })
          : guardsNear
          ? tFn("cantonPostGuardWarn", { code: cantonCode })
          : tFn("cantonPostReady", { name: cName, code: cantonCode });
        const bannerBg = isDone ? "#166534" : guardsNear ? "rgba(127, 29, 29, 0.94)" : "#facc15";
        const bannerFg = isDone ? "#bbf7d0" : guardsNear ? "#fecaca" : "#090d16";

        drawRoundedBox(ctx, cpx - 155, 268 + floatY, 310, 38, 10, bannerBg, "#090d16", 2.8);
        drawCrispText(ctx, bannerText, cpx, 293 + floatY, {
          size: 13.5,
          align: "center",
          color: bannerFg,
          outline: null
        });
      }
    }

    // 5e. 🚲🛴 SWISS PUBLIBIKE & E-SCOOTER STREET DOCKING STATIONS ACROSS SWITZERLAND!
    const microX = window.ZCR.getZoneMicromobilityDockX ? window.ZCR.getZoneMicromobilityDockX(zone) : null;
    if (microX !== null) {
      const mx = microX - camX;
      if (mx > -210 && mx < W + 210) {
        const tFn = window.ZCR.t || ((k) => k);
        // 3D Sidewalk Docking Baseplate + Cobalt-Blue & Lime-Yellow PubliBike Totem Kiosk!
        drawIsoBox(ctx, mx - 68, 452, 136, 14, 12, 8, "#334155", "#64748b", "#1e293b", { stroke: "#090d16", lineWidth: 2, shadow: 10 });
        drawIsoBox(ctx, mx - 62, 356, 28, 98, 9, 6, "#005bbb", "#38bdf8", "#003570", { stroke: "#ffffff", lineWidth: 2 });
        drawRect(ctx, mx - 59, 362, 22, 18, "#fde047");
        drawCrispText(ctx, "P", mx - 48, 376, { size: 13, align: "center", color: "#005bbb", outline: null });

        // 2 Parked Blue/Yellow PubliBikes in Rack
        for (const bxOff of [-16, 12]) {
          const bx = mx + bxOff;
          ctx.strokeStyle = "#090d16";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(bx - 8, 444, 8, 0, Math.PI * 2);
          ctx.arc(bx + 9, 444, 8, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = "#005bbb";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(bx - 8, 444);
          ctx.lineTo(bx + 1, 432);
          ctx.lineTo(bx + 9, 444);
          ctx.stroke();
          drawRect(ctx, bx + 5, 427, 6, 5, "#fde047");
        }

        // 2 Parked Teal/Coral Swiss E-Scooters Beside the Rack!
        for (const scOff of [38, 54]) {
          const scx = mx + scOff;
          drawRoundedBox(ctx, scx - 6, 447, 14, 4, 2, "#0d9488", "#090d16", 1);
          drawRect(ctx, scx + 4, 424, 3, 24, "#1e293b");
          drawRect(ctx, scx + 1, 423, 8, 3, "#fb7185");
        }

        drawRoundedBox(ctx, mx - 88, 320, 176, 28, 6, "#005bbb", "#fde047", 2);
        drawCrispText(ctx, "🚲 PUBLIBIKE • 🛴 E-SCOOTER", mx, 339, {
          size: 11.5,
          align: "center",
          color: "#ffffff",
          outline: null
        });

        if (player && Math.abs(player.x - microX) <= 84 && (player.y || 0) <= 14 && !player.inWater) {
          const floatY = Math.sin(time * 0.009) * 4;
          drawRoundedBox(ctx, mx - 186, 268 + floatY, 372, 38, 10, "#fde047", "#090d16", 2.8);
          drawCrispText(ctx, tFn("microDockPrompt"), mx, 293 + floatY, {
            size: 13,
            align: "center",
            color: "#090d16",
            outline: null
          });
        }
      }
    }

    // 6. Transit / Rega Helipad / Mobility / Taxi Stops (with Automatic Sliding Glass Station Doors!)
    const tLoc = window.ZCR.t || ((k) => k);
    for (const stop of zone.transitStops) {
      const sx = stop.x - camX;
      if (sx < -260 || sx > W + 260) continue;

      const isActiveStation = portalAnim && portalAnim.targetType === "station" && Math.abs(portalAnim.doorX - stop.x) <= 16;
      const stOpen = isActiveStation ? getPortalOpenRatio(portalAnim) : 0;

      const modeInfo = window.ZCR.TRANSIT_MODES[stop.mode];
      if (stop.mode === "rega") {
        // 3D Raised Swiss Alpine Concrete [ H ] Helipad Platform + Parked Rega 1414 Helicopter!
        drawIsoBox(ctx, sx - 118, 444, 224, 22, 16, 12, "#334155", "#64748b", "#1e293b", { stroke: "#090d16", lineWidth: 2.4, shadow: 14 });
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(sx - 2, 439, 76, 10, 0, 0, Math.PI * 2);
        ctx.stroke();
        drawCrispText(ctx, "H", sx - 2, 444, { size: 15, align: "center", color: "#fde047", outline: null });
        // Corner Helipad Perimeter Beacon Lights
        const bBlink = Math.floor(time / 300) % 2 === 0;
        for (const [bxOff, byOff] of [[-110, 444], [98, 444], [-98, 434], [108, 434]]) {
          ctx.fillStyle = bBlink ? "#fde047" : "#f97316";
          ctx.beginPath();
          ctx.arc(sx + bxOff, byOff, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        if (window.ZCR.drawRegaHelicopter) {
          window.ZCR.drawRegaHelicopter(ctx, sx - 108, 364, time * 0.2, 0.58);
        }
        if (stOpen > 0.02) {
          drawRoundedBox(ctx, sx - 18, 392, Math.round(28 * stOpen), 38, 4, "#fef08a", "#dc2626", 2);
        }
        drawIsoBox(ctx, sx - 134, 290, 256, 36, 10, 7, "#dc2626", "#f87171", "#7f1d1d", { stroke: "#ffffff", lineWidth: 2 });
        drawCrispText(ctx, stop.label, sx - 6, 314, { size: 13, align: "center", color: "#ffffff", outlineWidth: 3 });
      } else {
        // 3D Cantilevered Station / Terminal / Shelter Facade centered cleanly around stop.x (sx)!
        drawIsoBox(ctx, sx - 76, 336, 152, 128, 16, 11, "rgba(30, 41, 59, 0.90)", "#475569", "#0f172a", {
          stroke: "#cbd5e1",
          lineWidth: 2.2,
          shadow: 14
        });
        // Extruded 3D Cantilevered Canopy Roof Overhang
        drawIsoBox(ctx, sx - 84, 328, 168, 12, 18, 10, modeInfo.badgeColor, "#f8fafc", "#0f172a", {
          stroke: "#090d16",
          lineWidth: 2
        });
        drawIsoBox(ctx, sx - 118, 290, 236, 34, 10, 7, modeInfo.badgeColor, "#e2e8f0", "#0f172a", {
          stroke: "#ffffff",
          lineWidth: 1.8
        });
        drawCrispText(ctx, stop.label, sx, 313, { size: 13, align: "center", color: "#ffffff", outlineWidth: 3 });
        // 3D Granite Station Threshold Step
        drawIsoBox(ctx, sx - 42, 461, 84, 6, 8, 4, "#94a3b8", "#e2e8f0", "#475569", { stroke: "#090d16", lineWidth: 1.4 });

        // Station Automatic Sliding Glass Entrance Frame (sx - 34 .. sx + 34)
        drawRoundedBox(ctx, sx - 36, 356, 72, 108, 4, "#090d16", "#94a3b8", 2);
        if (stOpen > 0.02) {
          drawRect(ctx, sx - 33, 359, 66, 82, "#fef9c3");
          drawRect(ctx, sx - 33, 441, 66, 21, "#475569");
          ctx.fillStyle = `rgba(186, 230, 253, ${(0.34 * stOpen).toFixed(2)})`;
          ctx.beginPath();
          ctx.moveTo(sx - 33, 464);
          ctx.lineTo(sx + 33, 464);
          ctx.lineTo(sx + 54, 502);
          ctx.lineTo(sx - 54, 502);
          ctx.closePath();
          ctx.fill();
        }
        const sLeafW = Math.max(5, Math.round(33 * (1 - stOpen * 0.82)));
        drawRoundedBox(ctx, sx - 34, 358, sLeafW, 104, 2, "rgba(56, 189, 248, 0.45)", "#e2e8f0", 1.5);
        drawRoundedBox(ctx, sx + 34 - sLeafW, 358, sLeafW, 104, 2, "rgba(56, 189, 248, 0.45)", "#e2e8f0", 1.5);
      }

      if (nearTransit && nearTransit.label === stop.label && !portalAnim) {
        const floatY = Math.sin(time * 0.008) * 5;
        drawRoundedBox(ctx, sx - 152, 198 + floatY, 304, 40, 10, "#38bdf8", "#090d16", 3);
        drawCrispText(ctx, tLoc("enterStationPrompt"), sx, 224 + floatY, {
          size: 16,
          align: "center",
          color: "#090d16",
          outline: null
        });
      }
    }

    if (portalAnim) {
      const paSx = portalAnim.doorX - camX;
      const paBanner =
        portalAnim.phase === "enter"
          ? tLoc("portalEntering", { label: portalAnim.label || "" })
          : tLoc("portalExiting");
      drawRoundedBox(ctx, paSx - 175, 182, 350, 36, 9, "#0f172a", "#4ade80", 2.4);
      drawCrispText(ctx, paBanner, paSx, 206, {
        size: 13.5,
        align: "center",
        color: "#4ade80",
        outline: null
      });
    }

    // Restore unshifted screen coordinates for the wider Ground, Olympic Pool, Lakes & Crosswalks!
    ctx.restore();

    // 7. WIDE 45° ISOMETRIC GROUND / MASSIVE 50M OLYMPIC POOL / SWIMMABLE LAKES / SKI SLOPE / PARAGLIDING CLIFF!
    if (zone.isParaglideZone) {
      // Left Wooden Cliff Launch Deck (x: 0..740), Right Open Sky Drop-off!
      const cliffScreenX = zone.cliffLaunchX - camX;
      if (cliffScreenX > 0) {
        drawRect(ctx, 0, hy, cliffScreenX, 34, "#a8a29e");
        drawRect(ctx, 0, hy + 34, cliffScreenX, H - (hy + 34), "#15803d");
        // Wooden Paragliding Takeoff Ramp at x=740!
        drawRoundedBox(ctx, cliffScreenX - 110, hy + 30, 118, H - hy - 42, 6, "#92400e", "#451a03", 3);
        const launchMsg = player.isParagliding
          ? "🪂 PARAGLIDING ([P] OFF) ►"
          : player.paraglideGear
          ? "🪂 PRESS [P] TO MOUNT WING ►"
          : "🔒 BUY WING AT SHOP!";
        drawCrispText(ctx, launchMsg, cliffScreenX - 55, hy + 20, {
          size: 15,
          align: "center",
          color: player.isParagliding || player.paraglideGear ? "#4ade80" : "#fde047"
        });
      }
    } else if (zone.isAirBaseZone) {
      // Wide Swiss Air Force Asphalt Runway & Alpine Canyon Floor + Kilometer Markers!
      drawRect(ctx, 0, hy, W, 28, "#64748b");
      drawRect(ctx, 0, hy + 28, W, H - (hy + 28), "#1e293b");
      const rwMidY = worldZToScreenY(560);
      for (let rx = -((camX * 1.0) % 120); rx < W + 120; rx += 120) {
        drawRect(ctx, rx, rwMidY, 64, 9, "#f8fafc");
        drawRoundedBox(ctx, rx + 26, hy + 40, 10, 6, 3, "#4ade80");
        drawRoundedBox(ctx, rx + 26, 686, 10, 6, 3, "#facc15");
      }
      for (let km = 1; km <= 6; km++) {
        const kmx = km * 1000 - camX;
        if (kmx > -80 && kmx < W + 80) {
          drawRoundedBox(ctx, kmx - 36, hy + 48, 72, 22, 4, "#0f172a", "#38bdf8", 1.5);
          drawCrispText(ctx, `${km} KM ►`, kmx, hy + 64, { size: 11.5, align: "center", color: "#7dd3fc", outline: null });
        }
      }
      const jetLineX = (zone.jetLaunchX || 620) - camX;
      if (jetLineX > -80 && jetLineX < W + 80) {
        drawRect(ctx, jetLineX - 4, hy + 30, 8, H - (hy + 30), "#facc15");
        drawCrispText(ctx, "✈️ SCRAMBLE RUNWAY (FREE JET ►)", jetLineX + 12, hy + 60, {
          size: 14,
          align: "left",
          color: "#4ade80"
        });
      }
    } else if (zone.isTankBattleZone) {
      // Tactical Armored Steel Battlefield Base (45° diamond armor plating overlays via drawPerspectiveStreetSurface!)
      drawRect(ctx, 0, hy, W, 28, "#3f3f46");
      drawRect(ctx, 0, hy + 28, W, H - (hy + 28), "#18181b");
      if (!iso45) {
        const tileW = 72;
        const startTile = Math.floor(camX / tileW);
        for (let tx = startTile; tx <= startTile + 20; tx++) {
          const sx = tx * tileW - camX;
          for (let row = 0; row < 5; row++) {
            const ry = hy + 32 + row * 60;
            drawRect(ctx, sx, ry, tileW - 2, 58, (tx + row) % 2 === 0 ? "#27272a" : "#1f2024");
          }
        }
      }
      const depX = (zone.tankDepotX || 460) + 165 - camX;
      if (depX > -80 && depX < W + 80) {
        drawRect(ctx, depX - 4, hy + 30, 8, H - (hy + 30), "#facc15");
        drawCrispText(
          ctx,
          locFn({ en: "🛡️ BATTLE LINE — ROLL OUT ►", de: "🛡️ KAMPFLINIE — AUSRÜCKEN ►", zh: "🛡️ 装甲战线 — 驶出出击 ►" }),
          depX + 12,
          hy + 56,
          { size: 13.5, align: "left", color: "#fde047" }
        );
      }
    } else if (zone.isZombieLawnZone) {
      // Checkerboard Mowed Green Grass Lawn (5 Combat Lanes — 45° diamond turf bevels overlay cleanly!)
      drawRect(ctx, 0, hy, W, 26, "#78350f"); // Garden wood border curb
      const laneH = Math.ceil((H - (hy + 26)) / 5);
      const colW = 96;
      const startCol = Math.floor(camX / colW);
      for (let row = 0; row < 5; row++) {
        const ry = hy + 26 + row * laneH;
        for (let col = startCol; col <= startCol + 16; col++) {
          const sx = col * colW - camX;
          const worldTileX = col * colW;
          const isPorch = worldTileX < 440;
          const isGrave = worldTileX >= 2620;
          let tileCol = (row + col) % 2 === 0 ? "#22c55e" : "#16a34a";
          if (isPorch) tileCol = (row + col) % 2 === 0 ? "#d6d3d1" : "#a8a29e";
          else if (isGrave) tileCol = (row + col) % 2 === 0 ? "#3f6212" : "#365314";
          drawRect(ctx, sx, ry, colW + 1, laneH + 1, tileCol);
        }
      }
    } else if (zone.isNuclearPlantZone) {
      // Wide Reinforced Concrete Nuclear Plant Tank Yard + Yellow Caution Lanes!
      drawRect(ctx, 0, hy, W, 28, "#64748b");
      drawRect(ctx, 0, hy + 28, W, H - (hy + 28), "#334155");
      const nucLaneY = worldZToScreenY(560);
      for (let rx = -((camX * 1.0) % 130); rx < W + 130; rx += 130) {
        drawRect(ctx, rx, nucLaneY, 58, 7, "#facc15");
      }
    } else if (zone.isBunkerZone) {
      // Wide Subterranean Reinforced Concrete Bunker Floor + Tactical Drainage Grates!
      drawRect(ctx, 0, hy, W, 28, "#52525b");
      drawRect(ctx, 0, hy + 28, W, H - (hy + 28), "#27272a");
      const grY = worldZToScreenY(488);
      const lnY = worldZToScreenY(616);
      for (let rx = -((camX * 1.0) % 150); rx < W + 150; rx += 150) {
        drawRoundedBox(ctx, rx + 20, grY, 46, 12, 2, "#18181b", "#52525b", 1.2);
        drawRect(ctx, rx, lnY, 62, 5, "#eab308");
      }
    } else if (zone.hasSwimmableLake) {
      const rawWaterStart = zone.waterZStart || (zone.isIndoorPool ? 492 : 536);
      const waterStart = worldZToScreenY(rawWaterStart);
      const quayEdgeY = waterStart - 10;
      drawRect(ctx, 0, hy, W, 32, "#cbd5e1");
      drawRect(ctx, 0, hy + 30, W, 6, "#64748b");
      drawRect(ctx, 0, hy + 36, W, Math.max(20, quayEdgeY - (hy + 36)), zone.groundTop);
      drawRect(ctx, 0, quayEdgeY, W, 12, zone.isIndoorPool ? "#cbd5e1" : "#78350f");

      const waterGrad = ctx.createLinearGradient(0, waterStart, 0, H);
      waterGrad.addColorStop(0, zone.isIndoorPool ? "#06b6d4" : "#0284c7");
      waterGrad.addColorStop(0.6, zone.isIndoorPool ? "#0284c7" : "#0369a1");
      waterGrad.addColorStop(1, zone.isIndoorPool ? "#0369a1" : "#075985");
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, waterStart, W, H - waterStart);

      if (zone.isIndoorPool) {
        // MASSIVE 5-LANE HALLENBAD OERLIKON 50M OLYMPIC SWIMMING POOL!
        // Scrolling Underwater Ceramic Tile Grid & Navy Lane Centerlines with T-Turn Markers!
        ctx.strokeStyle = "rgba(224, 242, 254, 0.16)";
        ctx.lineWidth = 1.2;
        const tStep = 96;
        const tOff = ((camX % tStep) + tStep) % tStep;
        for (let tx = -tOff - tStep; tx < W + tStep * 2; tx += tStep) {
          ctx.beginPath();
          ctx.moveTo(tx, waterStart);
          ctx.lineTo(tx + ((tx - W * 0.5) / W) * 140, H);
          ctx.stroke();
        }
        ctx.fillStyle = "rgba(15, 23, 42, 0.30)";
        const leftWallX = 140 - camX;
        const rightWallX = zone.width - 140 - camX;
        for (const rawLaneY of [514, 554, 594, 634, 676]) {
          const laneMidY = worldZToScreenY(rawLaneY);
          const lineStart = Math.max(0, leftWallX);
          const lineEnd = Math.min(W, rightWallX);
          if (lineEnd > lineStart) {
            ctx.fillRect(lineStart, laneMidY, lineEnd - lineStart, 5);
          }
          if (leftWallX > -20 && leftWallX < W + 20) ctx.fillRect(leftWallX, laneMidY - 8, 6, 21);
          if (rightWallX > -20 && rightWallX < W + 20) ctx.fillRect(rightWallX - 6, laneMidY - 8, 6, 21);
        }
        // 5 Floating Olympic Red-White-Blue Buoy Lane Ropes!
        for (const rawLy of [532, 572, 612, 654, 696]) {
          const ly = worldZToScreenY(rawLy);
          for (let rx = -((camX % 36)); rx < W + 36; rx += 36) {
            drawRoundedBox(ctx, rx, ly, 16, 6, 3, "#ef4444");
            drawRoundedBox(ctx, rx + 18, ly, 16, 6, 3, "#f8fafc");
          }
        }
        // 3D Poolside Olympic Starting Diving Blocks along the tiled pool edge!
        for (let bWorld = 340; bWorld < zone.width - 200; bWorld += 340) {
          const bx = bWorld - camX;
          if (bx < -60 || bx > W + 60) continue;
          drawIsoBox(ctx, bx - 14, quayEdgeY - 14, 28, 14, 6, 5, "#f8fafc", "#ffffff", "#94a3b8", { stroke: "#0f172a", lineWidth: 1.6 });
          drawRect(ctx, bx - 12, quayEdgeY - 13, 24, 3, "#dc2626");
        }
      }

      if (zone.isRiver) {
        // Animated Flowing Swiss River Current Streaks (Limmat / Rhine)!
        ctx.strokeStyle = "rgba(186, 230, 253, 0.42)";
        ctx.lineWidth = 2;
        for (let ry = waterStart + 16; ry <= H - 14; ry += 26) {
          const shift = ((Math.floor(time * 0.14) + ry * 7) % 140);
          for (let rx = -140 + shift; rx < W + 140; rx += 140) {
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx + 48, ry);
            ctx.stroke();
          }
        }
      }

      const ladderSpots = zone.width >= 2600 ? [580, 1180, 1780, 2380] : [580, 1180, 1780];
      for (const lxWorld of ladderSpots) {
        const lx = lxWorld - camX;
        if (lx < -80 || lx > W + 80) continue;
        drawRect(ctx, lx - 14, quayEdgeY - 6, 5, 36, "#e2e8f0");
        drawRect(ctx, lx + 14, quayEdgeY - 6, 5, 36, "#e2e8f0");
        drawRect(ctx, lx - 14, quayEdgeY + 6, 33, 4, "#cbd5e1");
        const waterPrompt = zone.isIndoorPool
          ? player.waterGearMode === "swim"
            ? "▼ SWIM 50M LAPS ([H] OFF)"
            : player.swimGear
            ? "🏊 PRESS [H] TO PUT ON SWIMSUIT"
            : "🔒 TAKE SWIM COURSE"
          : player.waterGearMode === "hydrofly"
          ? "🌊 HYDROFLY OVER WATER ([H] MODE)"
          : player.waterGearMode === "swim"
          ? "🏊 SWIM READY ([H] SWITCH/OFF)"
          : player.hydroflyGear || player.swimGear
          ? "🌊 PRESS [H] TO MOUNT WATER GEAR"
          : "🔒 BUY SWIM / HYDROFLY GEAR";
        drawCrispText(ctx, waterPrompt, lx, quayEdgeY - 10, {
          size: 13,
          align: "center",
          color: player.waterGearMode ? "#4ade80" : player.hydroflyGear || player.swimGear ? "#7dd3fc" : "#fde047"
        });
      }
    } else {
      drawRect(ctx, 0, hy, W, 32, zone.isSkiZone ? "#f1f5f9" : "#cbd5e1");
      drawRect(ctx, 0, hy + 30, W, 6, zone.isSkiZone ? "#93c5fd" : "#64748b");

      const streetGrad = ctx.createLinearGradient(0, hy + 36, 0, H);
      streetGrad.addColorStop(0, zone.groundTop);
      streetGrad.addColorStop(1, zone.groundBottom);
      ctx.fillStyle = streetGrad;
      ctx.fillRect(0, hy + 36, W, H - (hy + 36));

      if (zone.isSkiZone) {
        for (const ramp of zone.skiRamps || []) {
          const rx = ramp.x - camX;
          const rY = worldZToScreenY(ramp.z);
          // 3D Extruded Snow Ski-Jump Wedge (Cast Shadow + Sunlit Top Ramp Deck + Shaded Side Wall!)
          drawCastShadow(ctx, rx - 46, rY + 8, 94, 12, 18, 0.24);
          // Top Sloped Sunlit Snow Deck
          ctx.fillStyle = "#f0f9ff";
          ctx.beginPath();
          ctx.moveTo(rx - 48, rY + 8);
          ctx.lineTo(rx - 32, rY - 4);
          ctx.lineTo(rx + 56, rY - 38);
          ctx.lineTo(rx + 42, rY - 28);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 2;
          ctx.stroke();
          // Shaded Right Back Edge Face
          ctx.fillStyle = "#0284c7";
          ctx.beginPath();
          ctx.moveTo(rx + 42, rY - 28);
          ctx.lineTo(rx + 56, rY - 38);
          ctx.lineTo(rx + 60, rY - 2);
          ctx.lineTo(rx + 46, rY + 8);
          ctx.closePath();
          ctx.fill();
          // Front Wedge Facet
          ctx.fillStyle = "#bae6fd";
          ctx.beginPath();
          ctx.moveTo(rx - 48, rY + 8);
          ctx.lineTo(rx + 42, rY - 28);
          ctx.lineTo(rx + 46, rY + 8);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#0284c7";
          ctx.lineWidth = 2.5;
          ctx.stroke();
          drawCrispText(ctx, "SKI JUMP ►", rx, rY + 24, {
            size: 13,
            align: "center",
            color: "#0284c7",
            outline: "#ffffff",
            outlineWidth: 3
          });
        }
      }
    }

    // 7b. 45° ISOMETRIC DIAMOND TERRAIN / PERSPECTIVE PAVERS, GRANITE CURB BEVELS, WALL AO & WATER CAUSTICS!
    drawPerspectiveStreetSurface(ctx, zone, camX, time, W, H);

    // 7c. UN-SQUASHED PARKED PLAYER TANK ON GROUND PLANE (Tank Battle Arena & KKW Leibstadt Nuclear Plant!)
    if ((zone.isTankBattleZone || zone.isNuclearPlantZone) && player && !player.inTank) {
      const parkedX =
        player.parkedTank && player.parkedTank.zoneId === zone.id
          ? player.parkedTank.x
          : zone.tankDepotX || (zone.isTankBattleZone ? 460 : 600);
      const parkedZ = player.parkedTank && player.parkedTank.zoneId === zone.id ? player.parkedTank.z : 520;
      const pTx = parkedX - camX;
      if (pTx > -220 && pTx < W + 220) {
        const drawTankY = worldZToScreenY(parkedZ);
        const hasTankReady = (player.tankHp || 0) > 0 || !player.parkedTank;
        if (hasTankReady) {
          drawSwissPlayerTank(
            ctx,
            {
              facing: 1,
              isParkedTank: true,
              tankHp: player.tankHp || (zone.isTankBattleZone ? 750 : 650),
              tankMaxHp: player.tankMaxHp || (zone.isTankBattleZone ? 750 : 650),
              tankBarrelPitch: 0,
              tankRecoil: 0
            },
            pTx,
            drawTankY - 4,
            drawTankY,
            time
          );
        }
        const bobT = Math.sin(time * 0.009) * 4;
        const tankBanner = zone.isTankBattleZone
          ? locFn({
              en: "🛡️ FREE BATTLE TANK — [E / F] OR ROLL ►",
              de: "🛡️ GRATIS KAMPFPANZER — [E / F] ODER VOR ►",
              zh: "🛡️ 免费重型坦克 — 按 [E / F] 或向右驶出 ►"
            })
          : hasTankReady
          ? "🛡️ SWISS PANZER 87 TANK — PRESS [E / F] TO DRIVE!"
          : "🔧 PRESS [E] AT DEPOT TO DEPLOY RESERVE PANZER 87!";
        drawRoundedBox(ctx, pTx - 175, drawTankY - 118 + bobT, 350, 38, 10, "#15803d", "#fde047", 2.6);
        drawCrispText(ctx, tankBanner, pTx, drawTankY - 94 + bobT, {
          size: 12.5,
          align: "center",
          color: "#ffffff",
          outline: null
        });
      }
    }

    // 8. 3D Perspective Crosswalk Stripes & Beveled Swiss Direction Signs (Anchored to Wide Street!)
    const cwMaxY = zone.hasSwimmableLake ? worldZToScreenY(zone.waterZStart || 536) - 24 : 660;
    if (zone.walkLeft !== null && zone.walkLeft !== undefined) {
      const prevZone = allZones[zone.walkLeft];
      const prevShort = zShortFn(prevZone);
      const lx = 70 - camX;
      if (lx > -160 && lx < W) {
        for (let zi = 0; zi < 5; zi++) {
          const zy = hy + 46 + zi * (iso45 ? 46 : 34);
          if (zy > cwMaxY) break;
          const halfW = 42 + zi * 6;
          ctx.fillStyle = "#facc15";
          ctx.beginPath();
          ctx.moveTo(lx - halfW + 4, zy);
          ctx.lineTo(lx + halfW - 4, zy);
          ctx.lineTo(lx + halfW, zy + 16);
          ctx.lineTo(lx - halfW, zy + 16);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "rgba(180, 83, 9, 0.45)";
          ctx.fillRect(lx - halfW, zy + 16, halfW * 2, 2.5);
        }
        const sLx = Math.max(16, lx - 52);
        const edgeFill = zone.isUpperFloor ? "#0284c7" : zone.isUnderground ? "#b45309" : "#005bbb";
        const edgeTop = zone.isUpperFloor ? "#7dd3fc" : zone.isUnderground ? "#facc15" : "#38bdf8";
        const edgeDark = zone.isUpperFloor ? "#0369a1" : zone.isUnderground ? "#78350f" : "#003570";
        const edgeTag = zone.isUpperFloor ? `◄ SKYBRIDGE: ${prevShort}` : zone.isUnderground ? `◄ TUNNEL: ${prevShort}` : `◄ ${prevShort}`;
        drawIsoCylinder(ctx, sLx + 22, hy + 8, 4, 2, 18, "#64748b", "#cbd5e1", "#1e293b", "#e2e8f0", { shadow: true, innerRim: false });
        drawIsoBox(ctx, sLx, hy - 46, 275, 44, 8, 6, edgeFill, edgeTop, edgeDark, { stroke: "#ffffff", lineWidth: 2.4 });
        drawCrispText(ctx, edgeTag, Math.max(153, lx + 85), hy - 17, { size: 15.5, align: "center", color: "#ffffff" });
      }
    }

    if (zone.walkRight !== null && zone.walkRight !== undefined) {
      const nextZone = allZones[zone.walkRight];
      const nextShort = zShortFn(nextZone);
      const rx = zone.width - 70 - camX;
      if (rx > 0 && rx < W + 160) {
        for (let zi = 0; zi < 5; zi++) {
          const zy = hy + 46 + zi * (iso45 ? 46 : 34);
          if (zy > cwMaxY) break;
          const halfW = 42 + zi * 6;
          ctx.fillStyle = "#facc15";
          ctx.beginPath();
          ctx.moveTo(rx - halfW + 4, zy);
          ctx.lineTo(rx + halfW - 4, zy);
          ctx.lineTo(rx + halfW, zy + 16);
          ctx.lineTo(rx - halfW, zy + 16);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "rgba(180, 83, 9, 0.45)";
          ctx.fillRect(rx - halfW, zy + 16, halfW * 2, 2.5);
        }
        const signX = Math.min(W - 291, rx - 210);
        const edgeFillR = zone.isUpperFloor ? "#0284c7" : zone.isUnderground ? "#b45309" : "#005bbb";
        const edgeTopR = zone.isUpperFloor ? "#7dd3fc" : zone.isUnderground ? "#facc15" : "#38bdf8";
        const edgeDarkR = zone.isUpperFloor ? "#0369a1" : zone.isUnderground ? "#78350f" : "#003570";
        const edgeTagR = zone.isUpperFloor ? `SKYBRIDGE: ${nextShort} ►` : zone.isUnderground ? `TUNNEL: ${nextShort} ►` : `${nextShort} ►`;
        drawIsoCylinder(ctx, signX + 253, hy + 8, 4, 2, 18, "#64748b", "#cbd5e1", "#1e293b", "#e2e8f0", { shadow: true, innerRim: false });
        drawIsoBox(ctx, signX, hy - 46, 275, 44, 8, 6, edgeFillR, edgeTopR, edgeDarkR, { stroke: "#ffffff", lineWidth: 2.4 });
        drawCrispText(ctx, edgeTagR, signX + 137, hy - 17, { size: 15.5, align: "center", color: "#ffffff" });
      }
    }

    // Re-apply un-squashed horizon shift for sidewalk-mounted Street Props & Featured Holiday Trees!
    ctx.save();
    ctx.translate(0, hy - 464);

    // 9. Volumetric 3D Street Props (Multi-Lobe Trees, 2-Facet Pines, 3D Stone Fountains, Metallic Clocks & Flagpoles!)
    for (const prop of zone.props) {
      const px = prop.x - camX;
      if (px < -120 || px > W + 120) continue;
      if (prop.type === "tree") {
        // Directional Ground Shadow + 3D Cylindrical Shaded Trunk + Multi-Sphere Volumetric Canopy!
        drawUnitShadow3D(ctx, px, 473, 46, 11, 0, { contactAlpha: 0.36 });
        drawIsoCylinder(ctx, px, 472, 9, 4, 118, "#6b4226", "#9a5d34", "#3b2313", "#5c3a21", { shadow: false, innerRim: false });
        // Deep Shaded Lower Foliage Lobes
        ctx.fillStyle = "#14532d";
        ctx.beginPath();
        ctx.arc(px + 12, 336, 36, 0, Math.PI * 2);
        ctx.arc(px - 18, 338, 32, 0, Math.PI * 2);
        ctx.fill();
        // Mid Rich Emerald Canopy
        ctx.fillStyle = "#15803d";
        ctx.beginPath();
        ctx.arc(px, 322, 44, 0, Math.PI * 2);
        ctx.arc(px + 20, 324, 28, 0, Math.PI * 2);
        ctx.fill();
        // Sunlit Upper-Left Lime Foliage Highlights!
        ctx.fillStyle = "#22c55e";
        ctx.beginPath();
        ctx.arc(px - 14, 306, 26, 0, Math.PI * 2);
        ctx.arc(px + 6, 302, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(187, 247, 208, 0.38)";
        ctx.beginPath();
        ctx.arc(px - 20, 297, 13, 0, Math.PI * 2);
        ctx.fill();
      } else if (prop.type === "pine") {
        if (window.ZCR && window.ZCR.isHolidayMode && window.ZCR.isHolidayMode()) {
          drawHolidayTree(ctx, px, 472, 1.0, time);
        } else {
          // 2-Facet 3D Conical Layered Alpine Spruce with Cast Shadow!
          drawUnitShadow3D(ctx, px, 473, 42, 10, 0, { contactAlpha: 0.36 });
          drawIsoCylinder(ctx, px, 472, 7.5, 3.2, 58, "#5c3a21", "#854d27", "#2e190c", "#451a03", { shadow: false, innerRim: false });
          const pTiers = [
            { bot: 424, top: 360, hw: 46 },
            { bot: 382, top: 326, hw: 36 },
            { bot: 344, top: 294, hw: 25 }
          ];
          for (const tr of pTiers) {
            // Sunlit Left Conical Facet
            ctx.fillStyle = "#166534";
            ctx.beginPath();
            ctx.moveTo(px - tr.hw, tr.bot);
            ctx.lineTo(px, tr.top);
            ctx.lineTo(px, tr.bot + 4);
            ctx.closePath();
            ctx.fill();
            // Shaded Deep-Forest Right Facet
            ctx.fillStyle = "#052e16";
            ctx.beginPath();
            ctx.moveTo(px, tr.top);
            ctx.lineTo(px + tr.hw, tr.bot);
            ctx.lineTo(px, tr.bot + 4);
            ctx.closePath();
            ctx.fill();
          }
        }
      } else if (prop.type === "palm") {
        drawUnitShadow3D(ctx, px, 473, 34, 8, 0, { contactAlpha: 0.32 });
        drawIsoCylinder(ctx, px, 472, 6.5, 3, 134, "#78350f", "#b45309", "#451a03", "#78350f", { shadow: false, innerRim: false });
        for (const ang of [-2.4, -1.8, -1.2, -0.6, 0]) {
          ctx.save();
          ctx.translate(px, 338);
          ctx.rotate(ang);
          drawRoundedBox(ctx, 0, -6, 56, 12, 6, ang < -1.2 ? "#22c55e" : "#15803d", "#052e16", 1.2);
          drawRect(ctx, 4, -2, 46, 2.5, "rgba(187, 247, 208, 0.45)");
          ctx.restore();
        }
      } else if (prop.type === "flag") {
        drawUnitShadow3D(ctx, px, 473, 16, 4.5, 0, { contactAlpha: 0.3 });
        drawIsoCylinder(ctx, px, 472, 3.8, 1.8, 192, "#94a3b8", "#f8fafc", "#475569", "#fde047", { shadow: false, innerRim: false });
        drawCountryFlag(ctx, getZoneCountryCode(zone), px + 4, 284, 38);
        const propCanton = window.ZCR.getZoneCantonCode ? window.ZCR.getZoneCantonCode(zone) : null;
        if (propCanton) {
          drawCantonFlag(ctx, propCanton, px + 4, 330, 36);
        }
      } else if (prop.type === "clock" || prop.type === "sbb_clock") {
        drawUnitShadow3D(ctx, px, 473, 18, 5, 0, { contactAlpha: 0.34 });
        drawIsoCylinder(ctx, px, 472, 4.8, 2.2, 154, "#334155", "#94a3b8", "#0f172a", "#475569", { shadow: false, innerRim: false });
        // 3D Clock Side Bezel Thickness
        const cRad = prop.type === "sbb_clock" ? 30 : 22;
        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.arc(px + 4, 304, cRad + 2, 0, Math.PI * 2);
        ctx.fill();
        drawSBBClock(ctx, px, 305, cRad, time);
      } else if (prop.type === "fountain") {
        // 3D Extruded Granite Swiss Drinking Fountain Basin + Shimmering Water + Animated Parabolic Spout!
        drawIsoBox(ctx, px - 38, 434, 76, 38, 14, 10, "#94a3b8", "#e2e8f0", "#475569", { stroke: "#1e293b", lineWidth: 2.2, shadow: 12 });
        // Sparkling Recessed Water Basin on Top Face
        ctx.fillStyle = "#0284c7";
        ctx.beginPath();
        ctx.moveTo(px - 31, 433);
        ctx.lineTo(px - 20, 426);
        ctx.lineTo(px + 44, 426);
        ctx.lineTo(px + 33, 433);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "rgba(186, 230, 253, 0.72)";
        ctx.fillRect(px - 20 + Math.sin(time * 0.008) * 6, 428, 34, 2.5);
        // 3D Cylindrical Marble Fountain Column + Brass Spout + Arcing Water Stream!
        drawIsoCylinder(ctx, px - 14, 434, 8, 3.5, 62, "#cbd5e1", "#ffffff", "#64748b", "#f8fafc", { shadow: false, innerRim: true });
        drawRect(ctx, px - 7, 392, 14, 4, "#eab308");
        ctx.strokeStyle = "#7dd3fc";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(px + 7, 394);
        ctx.quadraticCurveTo(px + 20, 396, px + 22, 430);
        ctx.stroke();
        // Animated Splash Ring
        const spR = 4 + (Math.floor(time * 0.03) % 6);
        ctx.strokeStyle = "rgba(224, 242, 254, 0.85)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(px + 22, 430, spR, spR * 0.35, 0, 0, Math.PI * 2);
        ctx.stroke();
        if (nearFountain && nearFountain.x === prop.x) {
          drawRoundedBox(ctx, px - 108, 314, 216, 34, 8, "#0f172a", "#7dd3fc", 2);
          drawCrispText(ctx, "[E] SIP WATER", px, 337, { size: 15, align: "center", color: "#7dd3fc", outline: null });
        }
      }
    }

    // 10. 🎄 SWISS CHRISTMAS & NEW YEAR FEATURED TREE (Zürich HB Swarovski Tree / Festive Plaza Trees!)
    if (
      window.ZCR &&
      window.ZCR.isHolidayMode &&
      window.ZCR.isHolidayMode() &&
      !zone.isIndoorPool &&
      !zone.isBunkerZone &&
      !zone.isParaglideZone &&
      !zone.isUnderground &&
      zone.towerFloor !== 18
    ) {
      const hasPineProp = (zone.props || []).some((pr) => pr.type === "pine");
      if (!hasPineProp) {
        const treeSpots = zone.id === 0 ? [840] : [Math.round(zone.width * 0.47)];
        const avoidXs = [
          ...(zone.doors || []).map((d) => d.x),
          ...(zone.transitStops || []).map((s) => s.x),
          ...(zone.elevators || []).map((e) => e.x)
        ];
        for (const baseSpot of treeSpots) {
          let chosenX = baseSpot;
          for (const off of [0, 160, -160, 310, -310]) {
            const cand = Math.max(200, Math.min(zone.width - 200, baseSpot + off));
            if (avoidXs.every((ax) => Math.abs(cand - ax) >= 125)) {
              chosenX = cand;
              break;
            }
          }
          const tsx = chosenX - camX;
          if (tsx > -130 && tsx < W + 130) {
            drawHolidayTree(ctx, tsx, 470, zone.id === 0 ? 1.24 : 1.05, time);
          }
        }
      }
    }
    ctx.restore();
  }

  function drawCaptiveRoli(ctx, x, z, camX, rescued, time, ambassadorKidnapped = false) {
    const sx = x - camX;
    if (sx < -140 || sx > 1420) return;

    const hop = rescued ? Math.abs(Math.sin(time * 0.012) * 14) : 0;

    // Draw Captive Ambassador Keller right next to Roli when kidnapped!
    if (ambassadorKidnapped) {
      drawFighter(
        ctx,
        {
          x: x - 68,
          z: z + 8 - hop,
          y: 0,
          facing: -1,
          state: "idle",
          isPlayer: false,
          shirt: "#1e3a8a",
          pants: "#0f172a",
          skin: "#f4c29f",
          hair: "#e2e8f0",
          style: "tie",
          hp: 0
        },
        camX,
        time
      );
      if (!rescued) {
        drawRect(ctx, sx - 88, z - 44, 40, 5, "#d97706");
      }
    }

    drawFighter(
      ctx,
      { x, z: z - hop, y: 0, facing: -1, state: "idle", isPlayer: false, shirt: "#16a34a", pants: "#1d4ed8", skin: "#f4c29f", hair: "#92400e", hp: 0 },
      camX,
      time
    );

    if (!rescued) {
      drawRect(ctx, sx - 20, z - 52, 40, 5, "#d97706");
      drawRect(ctx, sx - 20, z - 42, 40, 5, "#d97706");
    }

    const activeHero =
      window.ZCR && window.ZCR.game && window.ZCR.game.player
        ? (window.ZCR.game.player.heroNameObj && window.ZCR.locText
            ? window.ZCR.locText(window.ZCR.game.player.heroNameObj)
            : window.ZCR.game.player.name) || "HERO"
        : "HERO";
    const msg = rescued
      ? `MERCI ${String(activeHero).toUpperCase()}!! AMBASSADOR KELLER IS RESCUED!`
      : ambassadorKidnapped
      ? "AMBASSADOR KELLER: 'DEFEAT BIG UELI TO FREE US!'"
      : "WATCH OUT! BIG UELI IS LEVEL 6!";
    drawRoundedBox(ctx, sx - 215, z - 138 - hop, 390, 34, 8, "#0f172a", "#fde047", 2);
    drawCrispText(ctx, msg, sx - 20, z - 115 - hop, {
      size: 14.5,
      align: "center",
      color: rescued ? "#4ade80" : "#fde047",
      outline: null
    });
  }

  function getShopRowLayout(count) {
    const safeCount = Math.max(1, count || 1);
    const yTop = 430;
    const availH = 216;
    const rowStep = Math.min(40, Math.floor(availH / safeCount));
    const fontSize = safeCount >= 10 ? 12.2 : safeCount >= 8 ? 13.5 : safeCount >= 6 ? 15 : 17;
    const textOffsetY = Math.round(rowStep * 0.72);
    return { yTop, rowStep, fontSize, textOffsetY };
  }

  // --- SHOP & SKILL TRAINING LAB INTERIOR ---
  function drawShopInterior(ctx, shop, shopState, player, time, currentZone) {
    const W = 1280;
    const use3DShop = Boolean(window.ZCR && window.ZCR.isShop3DActive && window.ZCR.isShop3DActive());
    if (use3DShop) {
      ctx.clearRect(0, 0, W, 720);
      // Floating live greeting speech bubble right beside the animated waving 3D Shopkeeper!
      if (shop && shopState && shopState.message) {
        const rawMsg = String(shopState.message).trim();
        let bubbleTxt = rawMsg;
        if (bubbleTxt.length > 68) {
          const cut = bubbleTxt.lastIndexOf(" ", 66);
          bubbleTxt = `${bubbleTxt.slice(0, cut > 36 ? cut : 64).trim()}…`;
        }
        ctx.save();
        ctx.font = `700 12.5px ${FONT_UI}`;
        const measuredW = Math.ceil(ctx.measureText(bubbleTxt).width);
        ctx.restore();
        const bw = Math.min(550, Math.max(240, measuredW + 34));
        const bx = 54;
        const by = 84 + Math.sin((time || 0) * 0.004) * 2.5;
        drawRoundedBox(ctx, bx, by, bw, 46, 12, "rgba(15, 23, 42, 0.86)", shop.accentColor || "#fde047", 2.2);
        drawCrispText(ctx, `👋 ${shop.keeperName || "HOST"}:`, bx + 14, by + 17, {
          size: 11.5, color: shop.accentColor || "#fde047", outline: null, maxWidth: bw - 28
        });
        drawCrispText(ctx, bubbleTxt, bx + 14, by + 35, {
          size: 12.5, color: "#f8fafc", outline: null, maxWidth: bw - 28
        });
      }
    } else {
      drawRect(ctx, 0, 64, W, 230, shop.wallColor);
      drawRect(ctx, 0, 294, W, 68, shop.floorColor);
    }

    if (!use3DShop && shop.theme === "drones") {
      // ZÜRICH AUTONOMOUS DRONE SHOP FLIGHT CAGE & SQUADRON TELEMETRY!
      drawRoundedBox(ctx, 78, 86, 460, 198, 10, "#090d16", "#4ade80", 2.5);
      for (let gx = 110; gx < 520; gx += 46) {
        drawRect(ctx, gx, 90, 1, 190, "rgba(74, 222, 128, 0.2)");
      }
      ["weak", "medium", "strong"].forEach((tr, idx) => {
        drawPlayerDrone(
          ctx,
          {
            id: idx + 1,
            tier: tr,
            x: 165 + idx * 140,
            z: 245,
            y: 78 + Math.sin(time * 0.006 + idx) * 8,
            facing: 1,
            scale: idx === 2 ? 1.25 : idx === 1 ? 1.08 : 0.9,
            shotsLeft: 100,
            maxShots: 100,
            color: idx === 2 ? "#ef4444" : idx === 1 ? "#facc15" : "#38bdf8"
          },
          0,
          time
        );
      });
      const activeDrones = (player.drones && player.drones.length) || 0;
      drawRoundedBox(ctx, 760, 88, 468, 194, 12, "#090d16", "#4ade80", 3);
      drawSwissFlag(ctx, 782, 104, 28);
      drawCrispText(ctx, "ZÜRICH AUTONOMOUS DRONE HANGAR", 824, 125, { size: 18.5, color: "#fde047" });
      drawCrispText(ctx, `🚁 ACTIVE DRONE WING: ${activeDrones} / 3 DRONES`, 994, 174, {
        size: 18,
        align: "center",
        family: FONT_MONO,
        color: "#4ade80"
      });
      drawCrispText(ctx, "CHF 1k (Weak)  •  CHF 2k (Medium)  •  CHF 3k (Strong Gunship)", 994, 212, {
        size: 13.5,
        align: "center",
        family: FONT_MONO,
        color: "#7dd3fc",
        outline: null
      });
      drawCrispText(ctx, "Drones fly alongside you & automatically shoot enemies!", 994, 246, {
        size: 12.5,
        align: "center",
        color: "#fde047",
        outline: null
      });
    } else if (shop.theme === "robotics") {
      // ZÜRICH ROBOTICS STARTUP HANGAR (Exo-Mech Gantry Bay, Servo Blueprints & Live Robot Telemetry)!
      for (let gx = 84; gx < 540; gx += 145) {
        drawRoundedBox(ctx, gx, 86, 118, 200, 8, "#090d16", "#38bdf8", 2.5);
        drawRect(ctx, gx + 14, 106, 90, 6, "#0284c7");
        drawRect(ctx, gx + 14, 126, 64, 6, "#4ade80");
        drawRoundedBox(ctx, gx + 28, 152, 62, 92, 8, "#1e293b", "#facc15", 2);
      }
      drawRoundedBox(ctx, 760, 88, 468, 194, 12, "#090d16", player.inRobot ? "#4ade80" : "#38bdf8", 3);
      drawSwissFlag(ctx, 782, 104, 28);
      drawCrispText(ctx, "ZÜRICH ROBOTICS EXO-MECH BAY", 824, 125, { size: 19, color: "#fde047" });
      drawCrispText(
        ctx,
        player.inRobot
          ? `🤖 ACTIVE ROBOT: ${player.robotHp} / ${player.robotMaxHp} HP`
          : "🤖 NO ROBOT ACTIVE — SELECT MK-I OR MK-II BELOW!",
        994,
        172,
        { size: 17.5, align: "center", family: FONT_MONO, color: player.inRobot ? "#4ade80" : "#7dd3fc" }
      );
      drawCrispText(
        ctx,
        `HERO SAFE INSIDE: ${player.hp}/${player.maxHp} HP  •  SKILL MP: ${player.mp}/${player.maxMp}`,
        994,
        208,
        { size: 13.5, align: "center", family: FONT_MONO, color: "#cbd5e1", outline: null }
      );
      drawCrispText(
        ctx,
        "Enemies hit ONLY Robot HP! At 0 Robot HP, mech breaks & you return to normal.",
        994,
        246,
        { size: 12, align: "center", color: "#fde047", outline: null }
      );
    } else if (shop.theme === "luxury") {
      // BAHNHOFSTRASSE LUXURY FLAGSHIP SALON (Marble Wainscoting, Crystal Chandeliers & Illuminated Velvet Display Vitrines!)
      // Subtle vertical cream-and-gold architectural wall paneling
      for (let px = 36; px < W; px += 92) {
        drawRect(ctx, px, 68, 2, 224, "rgba(253, 224, 71, 0.16)");
      }
      drawRect(ctx, 0, 286, W, 8, "#d4af37");
      // Twin Warm Crystal Chandeliers overhead
      for (const chX of [280, 990]) {
        const chGlow = ctx.createRadialGradient(chX, 94, 4, chX, 94, 96);
        chGlow.addColorStop(0, "rgba(254, 243, 199, 0.55)");
        chGlow.addColorStop(0.5, "rgba(250, 204, 21, 0.18)");
        chGlow.addColorStop(1, "rgba(250, 204, 21, 0)");
        ctx.fillStyle = chGlow;
        ctx.fillRect(chX - 96, 64, 192, 130);
        drawRect(ctx, chX - 3, 64, 6, 18, "#d4af37");
        drawRoundedBox(ctx, chX - 42, 80, 84, 14, 6, "#fef08a", "#b45309", 1.8);
        for (let di = -30; di <= 30; di += 15) {
          drawRect(ctx, chX + di - 2, 94, 4, 10 + ((di + 30) % 2 === 0 ? 4 : 0), "#fef9c3");
        }
      }
      // Three Illuminated Glass Luxury Display Vitrines on the Left Gallery Wall!
      const luxKind = shop.luxuryKind || "watches";
      for (let vi = 0; vi < 3; vi++) {
        const vx = 72 + vi * 164;
        drawRoundedBox(ctx, vx, 98, 128, 178, 8, "rgba(15, 23, 42, 0.72)", "#d4af37", 2.4);
        drawRect(ctx, vx + 8, 106, 112, 136, "rgba(254, 249, 195, 0.12)");
        // Velvet display plinth
        drawRoundedBox(ctx, vx + 26, 204, 76, 36, 4, luxKind === "watches" ? "#064e3b" : luxKind === "jewelry" ? "#1e1b4b" : "#450a0a", "#facc15", 1.5);
        const glint = 0.55 + Math.sin(time * 0.008 + vi * 1.9) * 0.45;
        if (luxKind === "watches") {
          // Luxury Swiss Chronograph Dial on Velvet Pillow
          ctx.save();
          ctx.fillStyle = "#facc15";
          ctx.beginPath(); ctx.arc(vx + 64, 174, 22, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = vi === 0 ? "#065f46" : vi === 1 ? "#1e3a8a" : "#fefce8";
          ctx.beginPath(); ctx.arc(vx + 64, 174, 17, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = vi === 2 ? "#dc2626" : "#fde047"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(vx + 64, 174); ctx.lineTo(vx + 64, 161); ctx.moveTo(vx + 64, 174); ctx.lineTo(vx + 74, 177); ctx.stroke();
          ctx.restore();
        } else if (luxKind === "jewelry") {
          // Diamond & Sapphire Collier on Velvet Bust
          ctx.save();
          ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.arc(vx + 64, 166, 20, 0.25, Math.PI - 0.25); ctx.stroke();
          ctx.fillStyle = vi === 0 ? "#38bdf8" : vi === 1 ? "#34d399" : "#f43f5e";
          ctx.beginPath();
          ctx.moveTo(vx + 64, 176); ctx.lineTo(vx + 74, 188); ctx.lineTo(vx + 64, 200); ctx.lineTo(vx + 54, 188);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = `rgba(255,255,255,${glint.toFixed(2)})`;
          ctx.fillRect(vx + 62, 182, 4, 4);
          ctx.restore();
        } else {
          // Haute Couture Gown Silhouette & Designer Leather Handbag
          const gownCol = vi === 0 ? "#be123c" : vi === 1 ? "#f8fafc" : "#d97706";
          drawRoundedBox(ctx, vx + 48, 126, 32, 32, 6, gownCol, "#fde047", 1.4);
          ctx.save();
          ctx.fillStyle = gownCol;
          ctx.beginPath();
          ctx.moveTo(vx + 52, 156); ctx.lineTo(vx + 76, 156); ctx.lineTo(vx + 88, 202); ctx.lineTo(vx + 40, 202);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        // Subtle animated specular glint across display glass
        drawRect(ctx, vx + 16 + vi * 6, 114, 10, 4, `rgba(255,255,255,${(glint * 0.45).toFixed(2)})`);
      }
      // Luxury Salon Plaque & Authentic Local City/Country Crest on Right Wall (NEVER hardcode Bahnhofstrasse Zürich in Paris/Shanghai/NYC!)
      const luxCountry =
        (currentZone && currentZone.country) ||
        (shop && shop.country) ||
        (window.ZCR && window.ZCR.getZoneCountryCode ? window.ZCR.getZoneCountryCode(currentZone) : "CH");
      const isZurichLuxury = (!luxCountry || luxCountry === "CH") && (!currentZone || currentZone.city === "ZÜRICH" || currentZone.id === 1);
      const luxHeader = isZurichLuxury
        ? "BAHNHOFSTRASSE • ZÜRICH"
        : currentZone && currentZone.city
        ? `${(currentZone.shortName || shop.name || "FLAGSHIP BOUTIQUE").slice(0, 22)} • ${currentZone.city}`
        : (shop.name || "GRAND FLAGSHIP BOUTIQUE").slice(0, 30);
      drawRoundedBox(ctx, 760, 110, 462, 164, 12, "rgba(9, 13, 22, 0.86)", "#d4af37", 3);
      if (luxCountry && luxCountry !== "CH" && window.ZCR && window.ZCR.drawCountryFlag) {
        window.ZCR.drawCountryFlag(ctx, luxCountry, 782, 128, 28);
      } else {
        drawSwissFlag(ctx, 782, 128, 28);
      }
      drawCrispText(ctx, luxHeader, 822, 148, { size: 17.0, color: "#fde047", maxWidth: 388 });
      drawCrispText(
        ctx,
        luxKind === "watches"
          ? (isZurichLuxury ? "⌚ HAUTE HORLOGERIE SUISSE" : "⌚ HAUTE HORLOGERIE • GRAND SALON")
          : luxKind === "jewelry"
          ? (isZurichLuxury ? "💎 HAUTE JOAILLERIE • PARADEPLATZ" : "💎 HAUTE JOAILLERIE • LUXURY SALON")
          : "👗 HAUTE COUTURE & MAROQUINERIE",
        991,
        192,
        { size: 17, align: "center", color: "#f8fafc" }
      );
      const vipZoneOrCountry = shop && shop.dynamicLocal ? currentZone : shop.country || currentZone;
      const vipBudgetStr = window.ZCR.formatLocalMoney
        ? window.ZCR.formatLocalMoney(player.chf, vipZoneOrCountry)
        : `CHF ${player.chf}`;
      drawCrispText(ctx, `VIP CLIENT BUDGET: ${vipBudgetStr}   •   LV.${player.level}`, 991, 232, {
        size: 14,
        align: "center",
        family: FONT_MONO,
        color: "#4ade80",
        outline: null
      });
      // Marble & Brass Boutique Counter
      drawRoundedBox(ctx, 148, 218, 444, 100, 6, "#f5f0e6", "#b45309", 3);
      drawRect(ctx, 154, 226, 432, 8, "#d4af37");
    } else if (!use3DShop && shop.theme === "lab") {
      // High-Tech Google Zürich / CERN LHC / Roche / CSCS Lab Interior!
      for (let rx = 90; rx < 560; rx += 110) {
        drawRoundedBox(ctx, rx, 92, 84, 195, 6, "#090d16", shop.accentColor, 2.5);
        for (let ly = 110; ly < 260; ly += 24) {
          const blink = Math.floor(time / 180 + rx + ly) % 2 === 0;
          drawRect(ctx, rx + 14, ly, 56, 8, blink ? shop.accentColor : "#334155");
        }
      }
      drawRoundedBox(ctx, 780, 110, 410, 165, 12, "#090d16", "#fde047", 3);
      drawCrispText(ctx, `CURRENT SKILL LEVEL: LV.${player.level}`, 985, 175, {
        size: 24,
        align: "center",
        color: "#fde047"
      });
      drawCrispText(
        ctx,
        `COMBAT POWER MULTIPLIER: ${(1 + (player.level - 1) * 0.35).toFixed(2)}x`,
        985,
        220,
        { size: 18, align: "center", color: "#4ade80" }
      );
    } else if (!use3DShop) {
      drawCountryFlag(ctx, shop.country || getZoneCountryCode(currentZone), 110, 96, 56);
      drawRoundedBox(ctx, 140, 216, 450, 102, 6, "#78350f", "#291d18", 3);
    }

    if (!use3DShop) {
      const kx = 375;
      const ky = 216;
      drawRoundedBox(ctx, kx - 30, ky - 56, 60, 58, 8, shop.keeperShirt, "#0f172a", 2.5);
      drawRoundedBox(ctx, kx - 22, ky - 50, 44, 52, 4, shop.keeperApron);
      drawRoundedBox(ctx, kx - 28, ky - 106, 56, 52, 10, "#f4c29f", "#0f172a", 2.5);
      drawRoundedBox(ctx, kx - 32, ky - 116, 64, 20, 6, shop.keeperHair, "#0f172a", 2);
      drawRect(ctx, kx - 15, ky - 88, 7, 8, "#111827");
      drawRect(ctx, kx + 8, ky - 88, 7, 8, "#111827");

      drawFighter(
        ctx,
        {
          x: 660,
          z: 332,
          y: 0,
          facing: -1,
          state: "idle",
          isPlayer: true,
          heroStyle: player.heroStyle,
          inRobot: Boolean(player.inRobot && (player.robotHp || 0) > 0),
          inShopPreview: true,
          robotModel: player.robotModel,
          robotHp: player.robotHp,
          robotMaxHp: player.robotMaxHp,
          scale: player.inRobot ? 0.78 : 1,
          shirt: player.shirt || "#dc2626",
          pants: player.pants || "#1d4ed8",
          skin: player.skin || "#f4c29f",
          hair: player.hair || "#291d18",
          accent: player.accent || "#fde047"
        },
        0,
        time
      );
    }

    // SWISSLOS SCRATCH CARD / SWISS LOTTO POPUP TICKET ON COUNTER!
    const shopZoneOrCountry = shop && shop.dynamicLocal ? currentZone : shop.country || currentZone;
    const fmtShopMoney = (amt, opts) =>
      window.ZCR.formatLocalMoney ? window.ZCR.formatLocalMoney(amt, shopZoneOrCountry, opts) : `CHF ${amt}`;

    if (shopState.swisslosResult) {
      const sr = shopState.swisslosResult;
      const win = sr.prize > 0;
      drawRoundedBox(ctx, 760, 82, 488, 240, 14, win ? "#14532d" : "#1e293b", win ? "#fde047" : "#94a3b8", 3.5);
      drawRoundedBox(ctx, 764, 86, 480, 48, 10, "#dc2626");
      drawSwissFlag(ctx, 780, 96, 28);
      drawCrispText(
        ctx,
        sr.type === "lotto" ? "SWISSLOS  •  SWISS LOTTO 6/42" : "SWISSLOS  •  SUBITO! SCRATCH",
        822,
        118,
        { size: 19, color: "#ffffff" }
      );

      // Scratched Boxes or Lotto Balls
      if (sr.type === "lotto" && sr.balls) {
        sr.balls.forEach((num, bIdx) => {
          const isStar = bIdx === sr.balls.length - 1;
          const bx = 804 + bIdx * 66;
          ctx.beginPath();
          ctx.arc(bx, 184, 23, 0, Math.PI * 2);
          ctx.fillStyle = isStar ? "#facc15" : "#f8fafc";
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = isStar ? "#b45309" : "#dc2626";
          ctx.stroke();
          drawCrispText(ctx, isStar ? `★${num}` : String(num), bx, 191, {
            size: 15.5,
            align: "center",
            color: "#090d16",
            outline: null
          });
        });
      } else if (sr.symbols) {
        sr.symbols.forEach((sym, sIdx) => {
          const bx = 796 + sIdx * 144;
          drawRoundedBox(ctx, bx, 152, 128, 62, 10, "#fef08a", win ? "#16a34a" : "#64748b", 3);
          drawCrispText(ctx, sym, bx + 64, 191, {
            size: 20,
            align: "center",
            color: "#090d16",
            outline: null
          });
        });
      }

      drawRoundedBox(ctx, 784, 234, 440, 68, 10, "#090d16", win ? "#4ade80" : "#475569", 2);
      drawCrispText(
        ctx,
        win ? `🎉 WINNER: ${fmtShopMoney(sr.prize, { signed: true })}!!` : "NO WIN THIS TIME — TRY AGAIN!",
        1004,
        265,
        { size: 22, align: "center", color: win ? "#fde047" : "#cbd5e1" }
      );
      drawCrispText(ctx, sr.detail, 1004, 291, {
        size: 13.5,
        align: "center",
        color: win ? "#86efac" : "#94a3b8",
        outline: null
      });
    }

    const shopFlagCode = shop && shop.dynamicLocal ? getZoneCountryCode(currentZone) : shop.country || getZoneCountryCode(currentZone);
    drawRect(ctx, 0, 0, W, 64, "#090d16");
    drawCountryFlag(ctx, shopFlagCode, 18, 14, 36);
    drawCrispText(ctx, shop.name, 82, 41, { size: 22.5, color: "#fde047", maxWidth: 780 });
    drawCrispText(ctx, `LV.${player.level}  •  ${fmtShopMoney(player.chf, { showCents: true })}`, W - 28, 41, {
      size: 21,
      align: "right",
      color: "#4ade80",
      family: FONT_MONO
    });

    drawRoundedBox(ctx, 20, 348, W - 40, 356, 12, use3DShop ? "rgba(15, 23, 42, 0.90)" : "#0f172a", "#475569", 3);
    drawRoundedBox(ctx, 36, 362, W - 72, 62, 8, use3DShop ? "rgba(30, 41, 59, 0.88)" : "#1e293b", shop.accentColor, 2);
    drawCrispText(ctx, `${shop.keeperName}:`, 54, 385, { size: 15.5, color: shop.accentColor });
    drawCrispText(ctx, shopState.message, 54, 410, { size: 16.5, weight: "600", color: "#f8fafc", maxWidth: W - 108 });

    const t = window.ZCR.t || ((k) => k);
    const allChoices = [...shop.items, { id: "_exit", name: t("shopLeave"), price: 0, isExit: true }];
    const layout = getShopRowLayout(allChoices.length);
    allChoices.forEach((item, idx) => {
      const rowTop = layout.yTop + idx * layout.rowStep;
      const iy = rowTop + layout.textOffsetY;
      const selected = idx === shopState.cursor;
      const ownedCsGun = Boolean(item.grantCsWeapon && player.ownedCsGuns && player.ownedCsGuns[item.grantCsWeapon]);
      const ownedOutfit = Boolean(item.grantOutfit && item.grantOutfit !== "__default__" && Array.isArray(player.ownedOutfits) && player.ownedOutfits.includes(item.grantOutfit));
      const wornOutfit = Boolean(item.grantOutfit && ((item.grantOutfit === "__default__" && !player.outfitId) || player.outfitId === item.grantOutfit));
      const fullKevlar = Boolean(item.grantKevlar && (player.kevlar || 0) >= 100);
      const owned =
        (item.skill && player.skills[item.skill]) ||
        (item.grantWatch && Array.isArray(player.ownedWatches) && player.ownedWatches.includes(item.grantWatch)) ||
        (item.grantGear && !item.storyTrigger && player[item.grantGear]) ||
        (item.robotModel && player.robotModel === item.robotModel && player.robotHp >= player.robotMaxHp) ||
        (item.trainingId && player.completedTrainings.has(item.trainingId)) ||
        fullKevlar;

      if (selected) {
        drawRoundedBox(ctx, 36, rowTop, 760, Math.max(18, layout.rowStep - 1), 7, shop.theme === "boutique" ? "#78350f" : shop.theme === "restaurant" ? "#7f1d1d" : "#1d4ed8", "#fde047", 2);
      }

      const nameCol = item.isExit ? "#fca5a5" : wornOutfit ? "#fde047" : (owned || ownedCsGun || ownedOutfit) ? "#7dd3fc" : selected ? "#fde047" : "#f8fafc";
      drawCrispText(ctx, (selected ? "►  " : "    ") + item.name, 48, iy, { size: layout.fontSize, color: nameCol, maxWidth: 600 });

      if (!item.isExit) {
        const effCostChf = window.ZCR.getEffectiveShopItemPriceChf
          ? window.ZCR.getEffectiveShopItemPriceChf(shop, item, currentZone)
          : item.price;
        const priceStr = wornOutfit ? "★ WEARING" : ownedOutfit ? "EQUIP (FREE)" : ownedCsGun ? "EQUIP (OWNED)" : owned ? t("shopCompleted") : effCostChf === 0 ? "FREE" : fmtShopMoney(effCostChf, { prettyPrice: true });
        drawCrispText(ctx, priceStr, 780, iy, {
          size: layout.fontSize,
          align: "right",
          family: FONT_MONO,
          color: wornOutfit ? "#fde047" : (owned || ownedCsGun || ownedOutfit) ? "#38bdf8" : player.chf >= effCostChf ? "#4ade80" : "#f87171"
        });
      }
    });

    // Right Column Stats (HP, MP & Hero Skills!)
    drawRoundedBox(ctx, 816, 434, 426, 206, 10, "#1e293b", "#334155", 2);
    drawCrispText(ctx, t("shopHeroLv", { lv: player.level, xp: player.xp, next: player.xpNext }), 838, 460, {
      size: 16.5,
      color: "#fde047",
      family: FONT_MONO
    });
    drawCrispText(ctx, `❤️ ${t("hudHp")}: ${player.hp}/${player.maxHp}   💙 ${t("hudMp")}: ${player.mp || 0}/${player.maxMp || 65}`, 838, 488, {
      size: 16,
      color: "#38bdf8",
      family: FONT_MONO
    });
    drawCrispText(
      ctx,
      `PUNCH ${player.stats.punch}  •  KICK ${player.stats.kick}  •  DEF ${player.stats.defense}`,
      838,
      520,
      { size: 15.5, color: "#e2e8f0", family: FONT_MONO }
    );

    const eq = [];
    if (Array.isArray(player.equipBar) && typeof player.activeEquipSlot === "number" && player.activeEquipSlot !== 5) {
      const act = player.equipBar[player.activeEquipSlot];
      if (act && act.id) {
        const csW = window.ZCR && window.ZCR.CS_WEAPONS && window.ZCR.CS_WEAPONS[act.id];
        const wt = window.ZCR && window.ZCR.WEAPON_TYPES && window.ZCR.WEAPON_TYPES[act.id];
        const nm = csW ? `${csW.icon || "🔪"} ${csW.name}` : wt ? `${wt.icon || "🔧"} ${wt.name}` : String(act.id).toUpperCase();
        eq.push(`[${player.activeEquipSlot + 5}] ${nm}`);
      }
    }
    if (player.outfitId && window.ZCR && window.ZCR.OUTFIT_CATALOG && window.ZCR.OUTFIT_CATALOG[player.outfitId]) {
      eq.push(`👔 ${window.ZCR.OUTFIT_CATALOG[player.outfitId].brand}`);
    }
    if (player.ownedCsGuns) {
      const gunList = Object.keys(player.ownedCsGuns).map((id) => id.toUpperCase());
      if (gunList.length) eq.push(`🔫 ${gunList.slice(0, 3).join("/")}`);
    }
    if ((player.kevlar || 0) > 0) eq.push(`🦺 ${Math.round(player.kevlar)} AP`);
    if (player.robotModel && (player.robotHp || 0) > 0) eq.push("ROBOT [F]");
    if (Array.isArray(player.ownedWatches) && player.ownedWatches.length > 0) eq.push("⌚ WATCH [Y]");
    if (player.hydroflyGear) eq.push("HYDROFLY [H]");
    if (player.swimGear) eq.push("SWIM [H/O]");
    if (player.skiGear) eq.push("SKIS");
    if (player.paraglideGear) eq.push("PARAGLIDE [P]");
    drawCrispText(ctx, `${t("shopGear")}: ${eq.length ? eq.join(" • ") : t("shopGearNone")}`, 838, 554, {
      size: 13.5,
      color: "#38bdf8",
      maxWidth: 392
    });
    if (shop.theme === "boutique") {
      drawCrispText(ctx, `✨ LIVE 3D TRY-ON ACTIVE • OWNED: ${(player.ownedOutfits && player.ownedOutfits.length) || 0} OUTFITS`, 838, 584, {
        size: 13.5,
        color: "#fde047",
        maxWidth: 392
      });
    } else if (shop.theme === "restaurant") {
      drawCrispText(ctx, `🍽️ MULTI-COURSE MENU • ORDER TO RESTORE HP & MP!`, 838, 584, {
        size: 13.5,
        color: "#4ade80",
        maxWidth: 392
      });
    } else {
      drawCrispText(ctx, `${t("shopPocket")}: ${player.bag ? player.bag.name : t("shopPocketEmpty")}`, 838, 584, {
        size: 15,
        color: "#cbd5e1",
        maxWidth: 392
      });
    }

    const curr = allChoices[shopState.cursor];
    drawRoundedBox(ctx, 36, 650, W - 72, 42, 8, "#090d16", "#334155", 1.5);
    const descText = curr.isExit ? t("shopExitDesc") : curr.desc;
    const shopHint = (window.ZCR && window.ZCR.getLang && window.ZCR.getLang() === "zh")
      ? "[↑/↓] 选择 • [Enter] 购买 • [ESC] 离开"
      : (window.ZCR && window.ZCR.getLang && window.ZCR.getLang() === "de")
      ? "[↑/↓] Wählen • [Enter] Kaufen • [ESC] Verlassen"
      : "[↑/↓] Select • [Enter] Buy • [ESC] Leave";
    drawCrispText(ctx, descText, 54, 677, { size: 16, weight: "600", color: "#93c5fd", maxWidth: W - 108 - 330 });
    drawCrispText(ctx, shopHint, W - 54, 677, { size: 13.5, align: "right", family: FONT_MONO, color: "#94a3b8", maxWidth: 320 });
  }

  // --- 2.5D JUMPABLE PLATFORMS, CLIMBABLE LADDERS, TREASURE CHESTS, CRATES & HAZARDS! ---
  function drawPlatformObject(ctx, plat, camX) {
    const sx = plat.x - camX;
    if (sx < -220 || sx > 1500) return;

    const halfW = plat.w / 2;
    const topY = plat.z - plat.height;
    const deckThick = plat.isCatwalk ? 16 : plat.height;
    const st = plat.style || "street_awning";
    const isoDx = 16;
    const isoDy = 11;

    // Ground Contact & Directional Cast Shadow under 3D Platform
    drawCastShadow(ctx, sx - halfW, plat.z, plat.w + isoDx * 0.7, plat.isCatwalk ? 18 : 14, null, 0.28);

    if (plat.isCatwalk) {
      // High 3D Balcony / Scaffolding / Lab Catwalk: 4-Corner Depth Pillars + Extruded Deck + 3D Railing!
      const pillarFront = st === "lab_catwalk" ? "#475569" : st === "stone_balcony" ? "#a8a29e" : "#92400e";
      const pillarSide = st === "lab_catwalk" ? "#1e293b" : st === "stone_balcony" ? "#57534e" : "#451a03";
      const pillarRear = st === "lab_catwalk" ? "#1e293b" : st === "stone_balcony" ? "#78716c" : "#5c2d0c";

      // Rear Recessed Support Pillars (at +isoDx, -isoDy)
      drawRect(ctx, sx - halfW + 10 + isoDx, topY + 12 - isoDy, 9, plat.height - 12, pillarRear);
      drawRect(ctx, sx + halfW - 19 + isoDx, topY + 12 - isoDy, 9, plat.height - 12, pillarRear);

      // Front 3D Extruded Support Pillars
      drawIsoBox(ctx, sx - halfW + 10, topY + 12, 10, plat.height - 12, 5, 3, pillarFront, "#cbd5e1", pillarSide, { stroke: "#090d16", lineWidth: 1.5 });
      drawIsoBox(ctx, sx + halfW - 20, topY + 12, 10, plat.height - 12, 5, 3, pillarFront, "#cbd5e1", pillarSide, { stroke: "#090d16", lineWidth: 1.5 });

      // Cross-bracing on scaffolding/lab catwalks
      ctx.strokeStyle = st === "lab_catwalk" ? "#38bdf8" : "rgba(148, 163, 184, 0.65)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(sx - halfW + 15, topY + 16);
      ctx.lineTo(sx + halfW - 15, plat.z - 6);
      ctx.moveTo(sx + halfW - 15, topY + 16);
      ctx.lineTo(sx - halfW + 15, plat.z - 6);
      ctx.stroke();

      // 3D Back Safety Handrail (Positioned along rear top edge of catwalk deck!)
      const railCol = st === "lab_catwalk" ? "#38bdf8" : st === "stone_balcony" ? "#e7e5e4" : "#facc15";
      drawRect(ctx, sx - halfW + 4 + isoDx, topY - 22 - isoDy, plat.w - 8, 4, railCol);
      for (let rx = sx - halfW + 14; rx <= sx + halfW - 14; rx += 46) {
        drawRect(ctx, rx + isoDx, topY - 22 - isoDy, 4, 22, railCol);
      }
      // Side Depth Handrail Connecting Rear & Front Right Corner
      ctx.strokeStyle = railCol;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(sx + halfW - 4, topY - 20);
      ctx.lineTo(sx + halfW - 4 + isoDx, topY - 20 - isoDy);
      ctx.stroke();

      // 3D Isometric Extruded Catwalk Deck Slab
      const deckFill = st === "lab_catwalk" ? "#1e293b" : st === "stone_balcony" ? "#a8a29e" : "#92400e";
      const deckTop = st === "lab_catwalk" ? "#64748b" : st === "stone_balcony" ? "#f5f5f4" : "#d97706";
      const deckSide = st === "lab_catwalk" ? "#0f172a" : st === "stone_balcony" ? "#57534e" : "#451a03";
      drawIsoBox(ctx, sx - halfW, topY, plat.w, deckThick, isoDx, isoDy, deckFill, deckTop, deckSide, { stroke: "#090d16", lineWidth: 2.2 });
      // Tread Grip Grooves on Front Lip
      drawRect(ctx, sx - halfW + 6, topY + 5, plat.w - 12, 3, st === "lab_catwalk" ? "#38bdf8" : "#fde047");
      return;
    }

    // Low/Mid Jumpable 3D Isometric Street Blocks (Crates/Pallets, Stone Ledges, Tech Pods, Ice Ledges!)
    let frontCol = "#78350f";
    let topCol = "#d97706";
    let sideCol = "#451a03";
    let trimCol = "#fde047";
    if (st === "stone_ledge") {
      frontCol = "#78716c";
      topCol = "#e7e5e4";
      sideCol = "#44403c";
      trimCol = "#f5f5f4";
    } else if (st === "tech_pod") {
      frontCol = "#1e293b";
      topCol = "#475569";
      sideCol = "#0f172a";
      trimCol = "#38bdf8";
    } else if (st === "cargo_pallet") {
      frontCol = "#1d4ed8";
      topCol = "#60a5fa";
      sideCol = "#1e3a8a";
      trimCol = "#facc15";
    } else if (st === "ice_ledge") {
      frontCol = "#38bdf8";
      topCol = "#f0f9ff";
      sideCol = "#0369a1";
      trimCol = "#ffffff";
    } else if (st === "steel_block") {
      // Classic Battle City Indestructible White-Silver Steel Armor Tile!
      frontCol = "#94a3b8";
      topCol = "#f8fafc";
      sideCol = "#475569";
      trimCol = "#e2e8f0";
    }

    drawIsoBox(ctx, sx - halfW, topY, plat.w, plat.height, isoDx, isoDy, frontCol, topCol, sideCol, {
      stroke: "#090d16",
      lineWidth: 2.3
    });
    // Panel Trim Stripe & Recessed Corner Rivets
    drawRect(ctx, sx - halfW + 10, topY + 11, plat.w - 20, 4, trimCol);
    if (plat.height >= 28) {
      drawRect(ctx, sx - halfW + 8, topY + plat.height - 9, plat.w - 16, 3, "rgba(0, 0, 0, 0.25)");
    }
  }

  function drawLadderObject(ctx, lad, camX, nearLadder, time) {
    const sx = lad.x - camX;
    if (sx < -80 || sx > 1360) return;

    const botScreenY = lad.z - (lad.bottomY || 0);
    const topScreenY = lad.z - lad.topY;
    const ladH = botScreenY - topScreenY + 10;

    // Ground & Wall Cast Shadow for 3D Depth
    drawRect(ctx, sx - 10, topScreenY - 6, 32, ladH, "rgba(2, 6, 18, 0.22)");

    // Twin 3D Extruded Brushed-Steel Side Rails
    drawIsoBox(ctx, sx - 15, topScreenY - 8, 5, ladH, 4, 2, "#cbd5e1", "#ffffff", "#475569", { stroke: "#090d16", lineWidth: 1.4 });
    drawIsoBox(ctx, sx + 10, topScreenY - 8, 5, ladH, 4, 2, "#cbd5e1", "#ffffff", "#475569", { stroke: "#090d16", lineWidth: 1.4 });

    // 3D Beveled Horizontal Rungs Every 16px
    for (let ry = botScreenY - 12; ry >= topScreenY; ry -= 16) {
      drawIsoBox(ctx, sx - 12, ry, 24, 4.5, 3, 2, "#eab308", "#fef08a", "#a16207", { stroke: "#090d16", lineWidth: 1 });
    }

    if (nearLadder) {
      const floatY = Math.sin(time * 0.01) * 4;
      drawRoundedBox(ctx, sx - 68, topScreenY - 38 + floatY, 136, 28, 8, "#fde047", "#090d16", 2.5);
      drawCrispText(ctx, "▲ CLIMB [W / ↑]", sx, topScreenY - 19 + floatY, {
        size: 13,
        align: "center",
        color: "#090d16",
        outline: null
      });
    }
  }

  // --- 3D VERTICAL SCENE PORTALS (ROOFTOP LADDERS, UPPER FLOOR STAIRCASES, SUBWAY STAIRWELLS & OPEN MANHOLES!) ---
  function drawVerticalPortal(ctx, portal, camX, isNear, time) {
    if (!portal) return;
    const sx = portal.x - camX;
    if (sx < -160 || sx > 1440) return;

    const pulse = 0.55 + Math.abs(Math.sin(time * 0.006)) * 0.45;
    const floatY = Math.sin(time * 0.01) * 4;
    const isUp = portal.dir === "up";
    const baseY = portal.z;

    if (isUp && portal.style === "ladder") {
      // TALL 3D ROOFTOP / CEILING SHAFT LADDER WITH GLOWING UPPER HATCH!
      const topY = baseY - (portal.topY || 168);
      const ladH = baseY - topY + 8;

      // Structural 3D Vertical Access Column & Open Glowing Upper Hatch
      drawIsoBox(ctx, sx - 32, topY - 22, 64, ladH + 18, 12, 8, "#334155", "#64748b", "#0f172a", { stroke: "#090d16", lineWidth: 2 });
      // Bright Open Hatchway at the Top Leading to Next Scene!
      const hatchCol = portal.isUnderExit ? "#fef08a" : "#7dd3fc";
      drawRoundedBox(ctx, sx - 26, topY - 18, 52, 26, 6, "#090d16", hatchCol, 2.2);
      ctx.fillStyle = portal.isUnderExit ? `rgba(254, 240, 138, ${0.32 + pulse * 0.28})` : `rgba(56, 189, 248, ${0.28 + pulse * 0.25})`;
      ctx.beginPath();
      ctx.moveTo(sx - 22, topY + 6);
      ctx.lineTo(sx - 34, topY + 64);
      ctx.lineTo(sx + 34, topY + 64);
      ctx.lineTo(sx + 22, topY + 6);
      ctx.closePath();
      ctx.fill();

      // Twin 3D Brushed-Steel Side Rails + Golden Rungs
      drawIsoBox(ctx, sx - 17, topY - 4, 5, ladH, 4, 2, "#e2e8f0", "#ffffff", "#475569", { stroke: "#090d16", lineWidth: 1.4 });
      drawIsoBox(ctx, sx + 12, topY - 4, 5, ladH, 4, 2, "#e2e8f0", "#ffffff", "#475569", { stroke: "#090d16", lineWidth: 1.4 });
      for (let ry = baseY - 10; ry >= topY + 4; ry -= 16) {
        drawIsoBox(ctx, sx - 13, ry, 26, 4.5, 3, 2, "#facc15", "#fef08a", "#a16207", { stroke: "#090d16", lineWidth: 1 });
      }

      // Signboard above the Ladder Hatch
      drawIsoBox(ctx, sx - 64, topY - 50, 128, 26, 6, 4, "#0284c7", "#38bdf8", "#0369a1", { stroke: "#ffffff", lineWidth: 2 });
      drawCrispText(ctx, portal.label || "▲ 2F ROOFTOP", sx, topY - 32, { size: 12, align: "center", color: "#ffffff", outline: null });

      if (isNear) {
        drawRoundedBox(ctx, sx - 96, topY - 84 + floatY, 192, 28, 8, "#fde047", "#090d16", 2.5);
        drawCrispText(ctx, portal.prompt || "▲ CLIMB UP [W / ↑ or E]", sx, topY - 65 + floatY, { size: 12.5, align: "center", color: "#090d16", outline: null });
      }
    } else if (isUp && portal.style === "stairs") {
      // 3D EXTERIOR UPPER-FLOOR / SUBWAY EXIT ASCENDING STAIRCASE!
      const steps = 8;
      const stepW = 54;
      const stepRise = 15;
      const stepRun = 10;
      const topX = sx + 28;
      const topY = baseY - steps * stepRise;

      // Upper Landing Platform & Glowing Entry Archway
      drawIsoBox(ctx, topX - 30, topY - 62, 76, 66, 12, 8, "#1e293b", "#475569", "#090d16", { stroke: "#7dd3fc", lineWidth: 2 });
      drawRoundedBox(ctx, topX - 18, topY - 52, 52, 54, 6, "#090d16", "#38bdf8", 2);
      ctx.fillStyle = portal.isUnderExit ? `rgba(254, 240, 138, ${0.35 + pulse * 0.25})` : `rgba(56, 189, 248, ${0.32 + pulse * 0.25})`;
      ctx.fillRect(topX - 15, topY - 49, 46, 49);

      // 8 Ascending 3D Isometric Steps (Back-to-Front!)
      for (let i = steps - 1; i >= 0; i--) {
        const stX = sx - 44 + i * stepRun;
        const stY = baseY - (i + 1) * stepRise;
        const shade = i % 2 === 0 ? "#94a3b8" : "#cbd5e1";
        drawIsoBox(ctx, stX, stY, stepW, stepRise + 2, 10, 7, shade, "#f8fafc", "#475569", { stroke: "#090d16", lineWidth: 1.4 });
      }
      // Diagonal Brushed-Steel Handrail
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sx - 44, baseY - 26);
      ctx.lineTo(sx - 44 + steps * stepRun, baseY - steps * stepRise - 26);
      ctx.stroke();
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Overhead Sign Plate
      drawIsoBox(ctx, topX - 58, topY - 92, 132, 26, 6, 4, "#0284c7", "#38bdf8", "#0369a1", { stroke: "#ffffff", lineWidth: 2 });
      drawCrispText(ctx, portal.label || "▲ 2F ROOFTOP", topX + 8, topY - 74, { size: 12, align: "center", color: "#ffffff", outline: null });

      if (isNear) {
        drawRoundedBox(ctx, sx - 94, topY - 124 + floatY, 206, 28, 8, "#fde047", "#090d16", 2.5);
        drawCrispText(ctx, portal.prompt || "▲ UPSTAIRS [W / ↑ or E]", sx + 9, topY - 105 + floatY, { size: 12.5, align: "center", color: "#090d16", outline: null });
      }
    } else if (!isUp && portal.style === "stairs") {
      // 3D RECESSED UNDERGROUND SUBWAY / VAULT / ROOFTOP DESCENDING STAIRWELL!
      const pitW = 104;
      const pitH = 44;

      // Ground Shadow & Recessed Dark Stairwell Pit
      drawRoundedBox(ctx, sx - pitW / 2, baseY - pitH, pitW, pitH + 6, 6, "#090d16", "#facc15", 2.2);
      // 5 Visible Descending Steps Going Down into Underground Light!
      for (let si = 0; si < 5; si++) {
        const sy = baseY - pitH + 6 + si * 7;
        const inset = si * 4;
        const stepCol = si === 4 ? "#1e293b" : si % 2 === 0 ? "#64748b" : "#475569";
        drawRect(ctx, sx - pitW / 2 + 8 + inset, sy, pitW - 16 - inset * 2, 5.5, stepCol);
      }
      // Subtle Subterranean Glow Rising Out of Stairwell
      ctx.fillStyle = `rgba(250, 204, 21, ${0.14 + pulse * 0.14})`;
      ctx.fillRect(sx - pitW / 2 + 10, baseY - pitH + 4, pitW - 20, pitH - 6);

      // Left & Right Protective Steel Balustrade Walls + Overhead Subway/Stairs Canopy Arch
      drawIsoBox(ctx, sx - pitW / 2 - 8, baseY - pitH - 22, 10, pitH + 26, 5, 4, "#475569", "#94a3b8", "#1e293b", { stroke: "#090d16", lineWidth: 1.4 });
      drawIsoBox(ctx, sx + pitW / 2 - 2, baseY - pitH - 22, 10, pitH + 26, 5, 4, "#475569", "#94a3b8", "#1e293b", { stroke: "#090d16", lineWidth: 1.4 });

      // Illuminated Underground Entrance Sign Arch!
      drawRect(ctx, sx - pitW / 2 - 4, baseY - pitH - 64, 5, 44, "#94a3b8");
      drawRect(ctx, sx + pitW / 2, baseY - pitH - 64, 5, 44, "#94a3b8");
      const signBg = portal.targetLevel === 0 ? "#0284c7" : "#b45309";
      const signTop = portal.targetLevel === 0 ? "#38bdf8" : "#facc15";
      const signDark = portal.targetLevel === 0 ? "#0369a1" : "#78350f";
      drawIsoBox(ctx, sx - 68, baseY - pitH - 86, 136, 28, 6, 4, signBg, signTop, signDark, { stroke: "#ffffff", lineWidth: 2 });
      drawCrispText(ctx, portal.label || "▼ B1 SUBWAY", sx, baseY - pitH - 67, { size: 12, align: "center", color: "#ffffff", outline: null });

      if (isNear) {
        drawRoundedBox(ctx, sx - 96, baseY - pitH - 120 + floatY, 192, 28, 8, "#fde047", "#090d16", 2.5);
        drawCrispText(ctx, portal.prompt || "▼ GO DOWN [S / ↓ or E]", sx, baseY - pitH - 101 + floatY, { size: 12.5, align: "center", color: "#090d16", outline: null });
      }
    } else {
      // 3D OPEN STEEL MANHOLE / ROOFTOP HATCH WITH DESCENDING LADDER!
      const isRoof = Boolean(portal.isRoofHatch);

      // Yellow-Black Safety Hazard Border Pad
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.ellipse(sx, baseY - 2, 42, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Dark Open Circular Shaft with Soft Internal Glow
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.ellipse(sx, baseY - 2, 33, 12.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isRoof ? `rgba(56, 189, 248, ${0.22 + pulse * 0.2})` : `rgba(250, 204, 21, ${0.2 + pulse * 0.2})`;
      ctx.beginPath();
      ctx.ellipse(sx, baseY - 1, 25, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Top Protruding Steel Ladder Rails & 3 Golden Rungs Descending into the Shaft!
      drawRect(ctx, sx - 12, baseY - 22, 4, 24, "#cbd5e1");
      drawRect(ctx, sx + 8, baseY - 22, 4, 24, "#cbd5e1");
      drawRect(ctx, sx - 10, baseY - 18, 20, 3.5, "#facc15");
      drawRect(ctx, sx - 10, baseY - 10, 20, 3.5, "#facc15");
      drawRect(ctx, sx - 10, baseY - 2, 20, 3.5, "#eab308");

      // Heavy Ribbed Steel Hatch Lid Propped Open Beside the Hole!
      drawIsoBox(ctx, sx + 26, baseY - 24, 24, 20, 6, 4, "#475569", "#94a3b8", "#1e293b", { stroke: "#090d16", lineWidth: 1.8 });
      // Orange Safety Cone on Left Side
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(sx - 44, baseY + 2);
      ctx.lineTo(sx - 36, baseY - 20);
      ctx.lineTo(sx - 28, baseY + 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.6;
      ctx.stroke();
      drawRect(ctx, sx - 40, baseY - 10, 8, 4, "#ffffff");

      // Floating Label Badge
      const mBg = isRoof ? "#0284c7" : "#b45309";
      drawRoundedBox(ctx, sx - 58, baseY - 56, 116, 22, 6, mBg, "#ffffff", 1.8);
      drawCrispText(ctx, portal.label || "▼ B1 TUNNEL", sx, baseY - 41, { size: 11.5, align: "center", color: "#ffffff", outline: null });

      if (isNear) {
        drawRoundedBox(ctx, sx - 96, baseY - 90 + floatY, 192, 28, 8, "#fde047", "#090d16", 2.5);
        drawCrispText(ctx, portal.prompt || "▼ CLIMB DOWN [S / ↓ or E]", sx, baseY - 71 + floatY, { size: 12.5, align: "center", color: "#090d16", outline: null });
      }
    }
  }

  function drawTreasureChest(ctx, ch, camX, time) {
    const sx = ch.x - camX;
    const sy = ch.z - (ch.y || 0);
    if (sx < -90 || sx > 1370) return;

    drawUnitShadow3D(ctx, sx + 4, ch.z, 28, 7, ch.y || 0, { contactAlpha: 0.36 });

    if (ch.opened) {
      drawIsoBox(ctx, sx - 22, sy - 20, 44, 20, 10, 8, "#78350f", "#451a03", "#3b1806", { stroke: "#090d16", lineWidth: 2 });
      drawIsoBox(ctx, sx - 22, sy - 33, 44, 10, 10, 7, "#92400e", "#d97706", "#451a03", { stroke: "#facc15", lineWidth: 1.8 });
      return;
    }

    const glow = 0.25 + Math.abs(Math.sin(time * 0.006)) * 0.3;
    ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
    ctx.beginPath();
    ctx.ellipse(sx + 4, sy - 16, 34, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3D Isometric Reinforced Swiss Gold Vault Chest
    drawIsoBox(ctx, sx - 22, sy - 28, 44, 28, 12, 9, "#92400e", "#d97706", "#451a03", { stroke: "#090d16", lineWidth: 2.2 });
    // Golden Iron Straps Wrapping Front & Top!
    drawRect(ctx, sx - 22, sy - 18, 44, 5, "#facc15");
    drawRect(ctx, sx - 14, sy - 28, 4, 28, "#facc15");
    drawRect(ctx, sx + 10, sy - 28, 4, 28, "#facc15");
    // Protruding 3D Brass Clasp
    drawIsoBox(ctx, sx - 6, sy - 21, 12, 11, 3, 2, "#fde047", "#fef9c3", "#b45309", { stroke: "#090d16", lineWidth: 1.4 });
    drawCrispText(ctx, "★ CHEST", sx + 4, sy - 42, { size: 11.5, align: "center", color: "#fde047" });
  }

  function drawMysteryBox(ctx, mb, camX, time) {
    const sx = mb.x - camX;
    if (sx < -90 || sx > 1370) return;

    const bob = !mb.opened && mb.floating ? Math.sin(time * 0.007 + (mb.x || 0) * 0.02) * 5 : 0;
    const bonk = mb.bonkOffset || 0;
    const sy = mb.z - (mb.y || 0) + bob - bonk;
    const liftH = Math.max(0, (mb.y || 0) - bob + bonk);

    // Ground 3D Shadow beneath floating or grounded Mystery Box
    drawUnitShadow3D(ctx, sx + 4, mb.z - 2, 22, 6, liftH, { contactAlpha: mb.opened ? 0.22 : 0.34 });

    if (mb.opened) {
      // Spent 3D Isometric Iron/Bronze Mystery Block
      drawIsoBox(ctx, sx - 20, sy - 38, 40, 38, 11, 9, "#475569", "#94a3b8", "#1e293b", { stroke: "#090d16", lineWidth: 2.2 });
      drawRoundedBox(ctx, sx - 16, sy - 34, 32, 30, 4, "#334155", "#1e293b", 1.5);
      for (const [rx, ry] of [[-13, -31], [10, -31], [-13, -9], [10, -9]]) {
        drawRect(ctx, sx + rx, sy + ry, 3, 3, "#94a3b8");
      }
      return;
    }

    // Glowing Serendipity Aura!
    const isHolidayGift = Boolean(window.ZCR && window.ZCR.isHolidayMode && window.ZCR.isHolidayMode());
    const pulse = 0.26 + Math.abs(Math.sin(time * 0.008)) * 0.32;
    ctx.fillStyle = isHolidayGift ? `rgba(239, 68, 68, ${pulse})` : `rgba(250, 204, 21, ${pulse})`;
    ctx.beginPath();
    ctx.arc(sx + 5, sy - 22, 33, 0, Math.PI * 2);
    ctx.fill();

    if (isHolidayGift) {
      // 🎁 True 3D Isometric Red-and-Gold Gift-Wrapped Christmas Present Mystery Cube!
      drawIsoBox(ctx, sx - 21, sy - 40, 42, 40, 12, 10, "#dc2626", "#f87171", "#991b1b", { stroke: "#090d16", lineWidth: 2.4 });
      // Overhanging 3D Gift Box Lid
      drawIsoBox(ctx, sx - 23, sy - 43, 46, 10, 12, 9, "#ef4444", "#fca5a5", "#b91c1c", { stroke: "#090d16", lineWidth: 2 });
      // Golden Ribbon Cross Wrapping Front, Top & Right Depth Face!
      drawRect(ctx, sx - 4, sy - 42, 8, 41, "#facc15");
      drawRect(ctx, sx - 20, sy - 23, 40, 7, "#facc15");
      // Top Face Ribbon Crossing
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.moveTo(sx - 4, sy - 43);
      ctx.lineTo(sx + 4, sy - 43);
      ctx.lineTo(sx + 16, sy - 52);
      ctx.lineTo(sx + 8, sy - 52);
      ctx.closePath();
      ctx.fill();
      // Right Side Face Ribbon
      ctx.fillStyle = "#eab308";
      ctx.beginPath();
      ctx.moveTo(sx + 21, sy - 23);
      ctx.lineTo(sx + 33, sy - 33);
      ctx.lineTo(sx + 33, sy - 26);
      ctx.lineTo(sx + 21, sy - 16);
      ctx.closePath();
      ctx.fill();
      // Festive Silk Ribbon Bow on Top Center
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sx - 2, sy - 52, 7, 4.2, -0.45, 0, Math.PI * 2);
      ctx.ellipse(sx + 14, sy - 52, 7, 4.2, 0.45, 0, Math.PI * 2);
      ctx.stroke();
      drawCrispText(ctx, "?", sx, sy - 11, {
        size: 24,
        align: "center",
        color: "#ffffff"
      });
      return;
    }

    // 3D Floating Isometric Golden Serendipity Cube!
    const borderCol = Math.floor(time / 180) % 2 === 0 ? "#fde047" : "#e879f9";
    drawIsoBox(ctx, sx - 21, sy - 40, 42, 40, 12, 10, "#d97706", "#fef08a", "#92400e", { stroke: "#090d16", lineWidth: 2.5 });
    drawRoundedBox(ctx, sx - 17, sy - 36, 34, 32, 4, "#facc15", borderCol, 2);

    // 4 Corner Arcade Rivets
    for (const [rx, ry] of [[-14, -33], [11, -33], [-14, -9], [11, -9]]) {
      drawRect(ctx, sx + rx, sy + ry, 3.2, 3.2, "#78350f");
    }

    // Bold Crisp Question Mark (?) with Drop Shadow
    drawCrispText(ctx, "?", sx + 1.5, sy - 10.5, {
      size: 27,
      align: "center",
      color: "#78350f",
      outline: null
    });
    drawCrispText(ctx, "?", sx, sy - 12, {
      size: 27,
      align: "center",
      color: "#ffffff"
    });
  }

  // --- 🌻 植物大战僵尸: GARDEN DEFENSE PLANTS, SUN ORBS, LAWNMOWERS & ✈️ AERIAL BOOST RINGS! ---
  function drawLawnPlant(ctx, pl, camX, isNear, time) {
    if (!pl) return;
    const sx = pl.x - camX;
    const sy = pl.z;
    if (sx < -100 || sx > 1380) return;

    const bob = Math.sin(time * 0.008 + pl.x * 0.03) * 3;
    const recoil = (pl.shootAnim || 0) > 0 ? Math.sin((pl.shootAnim / 12) * Math.PI) * 5 : 0;

    // Garden Soil Mulch Ring Base
    ctx.fillStyle = "#78350f";
    ctx.beginPath();
    ctx.ellipse(sx, sy + 2, 26, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = pl.kind === "empty" ? "#facc15" : "#451a03";
    ctx.lineWidth = pl.kind === "empty" ? 2.2 : 1.6;
    ctx.stroke();

    if (pl.kind === "empty") {
      const pulse = 0.25 + Math.abs(Math.sin(time * 0.007)) * 0.35;
      ctx.fillStyle = `rgba(250, 204, 21, ${pulse})`;
      ctx.beginPath();
      ctx.ellipse(sx, sy + 1, 20, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      drawCrispText(ctx, "🌱", sx, sy - 4 + bob * 0.5, { size: 15, align: "center", outline: null });
      if (isNear) {
        drawRoundedBox(ctx, sx - 88, sy - 48 + bob, 176, 26, 7, "#fde047", "#090d16", 2.2);
        drawCrispText(ctx, pl.prompt || "[E] 🌱 PLANT (50 ☀️)", sx, sy - 31 + bob, { size: 11.5, align: "center", color: "#090d16", outline: null });
      }
      return;
    }

    if (pl.kind === "sunflower") {
      // Swaying Green Stem & Leaves
      ctx.strokeStyle = "#16a34a";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + bob * 0.6, sy - 18, sx + bob * 0.8, sy - 34);
      ctx.stroke();
      ctx.fillStyle = "#22c55e";
      ctx.beginPath();
      ctx.ellipse(sx - 12, sy - 10, 11, 5, -0.3, 0, Math.PI * 2);
      ctx.ellipse(sx + 12, sy - 10, 11, 5, 0.3, 0, Math.PI * 2);
      ctx.fill();
      // 10 Radiant Golden Petals Around Happy Smiling Brown Face!
      const hx = sx + bob * 0.8;
      const hy = sy - 42;
      const sunGlow = (pl.sunCharge || 0) > 150 ? 1.15 : 1;
      for (let pi = 0; pi < 10; pi++) {
        const pa = (pi * Math.PI * 2) / 10 + time * 0.0015;
        ctx.fillStyle = pi % 2 === 0 ? "#facc15" : "#fde047";
        ctx.beginPath();
        ctx.ellipse(hx + Math.cos(pa) * 16 * sunGlow, hy + Math.sin(pa) * 16 * sunGlow, 7, 4.5, pa, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#92400e";
      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(hx, hy, 12.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Cute Smiling Face
      drawRect(ctx, hx - 5, hy - 4, 2.8, 3.2, "#090d16");
      drawRect(ctx, hx + 2.5, hy - 4, 2.8, 3.2, "#090d16");
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(hx, hy + 1, 5.5, 0.2, Math.PI - 0.2);
      ctx.stroke();
    } else if (pl.kind === "peashooter" || pl.kind === "snowpea") {
      const isIce = pl.kind === "snowpea";
      const mainCol = isIce ? "#38bdf8" : "#22c55e";
      const darkCol = isIce ? "#0284c7" : "#15803d";
      const lightCol = isIce ? "#bae6fd" : "#86efac";
      // Leafy Base + Curved Stem
      ctx.fillStyle = "#16a34a";
      ctx.beginPath();
      ctx.ellipse(sx - 13, sy - 4, 12, 5.5, -0.2, 0, Math.PI * 2);
      ctx.ellipse(sx + 13, sy - 4, 12, 5.5, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#15803d";
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy - 2);
      ctx.quadraticCurveTo(sx - 5 - recoil * 0.5, sy - 18, sx - recoil, sy - 34);
      ctx.stroke();
      const hx = sx - recoil;
      const hy = sy - 42 + bob * 0.4;
      // Ice Crystal Spikes on Back of Snow Pea Head!
      if (isIce) {
        ctx.fillStyle = "#e0f2fe";
        ctx.beginPath();
        ctx.moveTo(hx - 12, hy - 6);
        ctx.lineTo(hx - 24, hy - 14);
        ctx.lineTo(hx - 14, hy + 2);
        ctx.lineTo(hx - 23, hy + 6);
        ctx.lineTo(hx - 10, hy + 8);
        ctx.closePath();
        ctx.fill();
      }
      // Bulbous Head + Round Pea Cannon Snout Pointing Right!
      ctx.fillStyle = mainCol;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(hx, hy, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, hx + 8, hy - 7, 15, 14, 5, mainCol, "#090d16", 2);
      ctx.fillStyle = darkCol;
      ctx.beginPath();
      ctx.ellipse(hx + 22, hy, 4.5, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Determined Eyes + Highlight
      ctx.fillStyle = lightCol;
      ctx.beginPath();
      ctx.arc(hx - 5, hy - 6, 4, 0, Math.PI * 2);
      ctx.fill();
      drawRect(ctx, hx + 2, hy - 5, 3.6, 4.4, "#090d16");
      drawRect(ctx, hx + 3.2, hy - 4.4, 1.5, 1.5, "#ffffff");
    } else if (pl.kind === "wallnut") {
      // Plump Tough Smiling Wall-Nut Barricade!
      const hpPct = Math.max(0.1, (pl.hp || 180) / Math.max(1, pl.maxHp || 180));
      ctx.fillStyle = "#b45309";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(sx, sy - 24, 19, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#d97706";
      ctx.beginPath();
      ctx.ellipse(sx - 5, sy - 30, 8, 11, -0.2, 0, Math.PI * 2);
      ctx.fill();
      // Expressive Big Eyes
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(sx - 6, sy - 28, 4.8, 0, Math.PI * 2);
      ctx.arc(sx + 6, sy - 28, 4.8, 0, Math.PI * 2);
      ctx.fill();
      drawRect(ctx, sx - 5, sy - 29, 2.4, 2.6, "#090d16");
      drawRect(ctx, sx + 7, sy - 29, 2.4, 2.6, "#090d16");
      // Crack When Damaged
      if (hpPct < 0.6) {
        ctx.strokeStyle = "#451a03";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx - 12, sy - 40);
        ctx.lineTo(sx - 4, sy - 34);
        ctx.lineTo(sx - 8, sy - 26);
        ctx.stroke();
      }
      // Small Plant HP Bar
      drawRect(ctx, sx - 18, sy - 54, 36, 4.5, "#090d16");
      drawRect(ctx, sx - 17, sy - 53, Math.round(34 * hpPct), 2.5, "#4ade80");
    }
  }

  function drawLawnmower(ctx, mw, camX, time) {
    if (!mw || mw.done) return;
    const sx = mw.x - camX;
    const sy = mw.z;
    if (sx < -100 || sx > 1380) return;
    const vib = mw.active ? Math.sin(time * 0.12) * 2 : 0;
    // Handlebar Frame
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(sx - 18, sy - 16 + vib);
    ctx.lineTo(sx - 34, sy - 40 + vib);
    ctx.lineTo(sx - 42, sy - 38 + vib);
    ctx.stroke();
    // Red 3D Mower Chassis + Engine Block
    drawIsoBox(ctx, sx - 20, sy - 22 + vib, 44, 16, 10, 7, "#dc2626", "#f87171", "#7f1d1d", { stroke: "#090d16", lineWidth: 2 });
    drawIsoBox(ctx, sx - 8, sy - 32 + vib, 22, 12, 6, 4, "#334155", "#94a3b8", "#0f172a", { stroke: "#090d16", lineWidth: 1.5 });
    // Wheels
    for (const wx of [-12, 16]) {
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.arc(sx + wx, sy - 4, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(sx + wx, sy - 4, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (mw.active) {
      // Flying Green Grass Clippings!
      ctx.fillStyle = "#4ade80";
      for (let g = 0; g < 4; g++) {
        drawRect(ctx, sx - 26 - ((time * 0.2 + g * 11) % 24), sy - 10 - (g % 3) * 8, 5, 3, "#4ade80");
      }
    }
  }

  function drawSunOrb(ctx, sun, camX, time) {
    if (!sun) return;
    const sx = sun.x - camX;
    const sy = sun.z - (sun.y || 24) + Math.sin(time * 0.009 + sun.id) * 4;
    if (sx < -60 || sx > 1340) return;
    const pulse = 1 + Math.sin(time * 0.012 + sun.id) * 0.1;
    ctx.fillStyle = "rgba(250, 204, 21, 0.35)";
    ctx.beginPath();
    ctx.arc(sx, sy, 22 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#facc15";
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(sx, sy, 13 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fef9c3";
    ctx.beginPath();
    ctx.arc(sx - 3, sy - 3, 5.5, 0, Math.PI * 2);
    ctx.fill();
    drawCrispText(ctx, "+25☀️", sx, sy - 20, { size: 10.5, align: "center", color: "#fef08a" });
  }

  function drawAirBoostRing(ctx, ring, camX, time) {
    if (!ring) return;
    const sx = ring.x - camX;
    const sy = ring.z - (ring.y || 118);
    if (sx < -90 || sx > 1370) return;
    const used = Boolean(ring.passed);
    const col = used ? "#4ade80" : "#facc15";
    const glow = used ? "rgba(74, 222, 128, 0.22)" : "rgba(250, 204, 21, 0.34)";
    ctx.save();
    ctx.strokeStyle = glow;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.ellipse(sx, sy, 24, 58, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = col;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(sx, sy, 24, 58, 0, 0, Math.PI * 2);
    ctx.stroke();
    drawCrispText(ctx, used ? "✓ BOOST!" : "⚡ SPEED RING ►", sx, sy - 66, {
      size: 12,
      align: "center",
      color: col
    });
    ctx.restore();
  }

  function drawBreakableCrate(ctx, cr, camX) {
    const sx = cr.x - camX;
    const sy = cr.z - (cr.y || 0);
    if (sx < -80 || sx > 1360) return;

    const shakeX = (cr.hitShake || 0) > 0 ? (cr.hitShake % 2 === 0 ? -3 : 3) : 0;
    if (cr.kind === "barrel") {
      // True 3D Cylindrical Shaded Oak/Steel Barrel with Curved Iron Hoops!
      drawIsoCylinder(ctx, sx + shakeX, sy - 2, 18, 6.5, 36, "#92400e", "#d97706", "#451a03", "#b45309", {
        stroke: "#090d16",
        lineWidth: 2.2
      });
      // Curved Steel Hoops Wrapping Around Cylinder
      ctx.save();
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 4;
      for (const hy of [sy - 29, sy - 12]) {
        ctx.beginPath();
        ctx.ellipse(sx + shakeX, hy, 18, 5, 0, 0, Math.PI);
        ctx.stroke();
      }
      ctx.restore();
    } else if (cr.kind === "brick_wall") {
      // Classic 坦克大战 Destructible 3D Red-Brick Fortress Wall (visibly crumbles as HP drops!)
      const hpRatio = Math.max(0.25, (cr.hp || 45) / Math.max(1, cr.maxHp || 45));
      const wallH = Math.round(48 * (0.45 + hpRatio * 0.55));
      drawIsoBox(ctx, sx - 26 + shakeX, sy - wallH, 52, wallH, 12, 9, "#c2410c", "#ea580c", "#7c2d12", {
        stroke: "#090d16",
        lineWidth: 2.2,
        shadow: 12
      });
      // Crisp Classic Brick Courses & Mortar Lines
      for (let by = sy - wallH + 10; by < sy - 3; by += 11) {
        drawRect(ctx, sx - 24 + shakeX, by, 48, 2, "#1c1917");
        const bOff = Math.round((by - (sy - wallH)) / 11) % 2 === 0 ? 0 : 12;
        for (let bx = sx - 16 + bOff + shakeX; bx < sx + 22 + shakeX; bx += 22) {
          drawRect(ctx, bx, by, 2, 11, "#1c1917");
        }
      }
      if (hpRatio < 0.72) {
        // Battle-Damage Crack Lines!
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx - 8 + shakeX, sy - wallH + 4);
        ctx.lineTo(sx + 2 + shakeX, sy - wallH * 0.55);
        ctx.lineTo(sx - 5 + shakeX, sy - wallH * 0.25);
        ctx.stroke();
      }
    } else if (cr.kind === "tech_crate" || cr.kind === "ammo") {
      // 3D Isometric Armored Tactical Supply Crate (Beveled Alloy + Glowing Status LEDs + Side Vents!)
      drawIsoBox(ctx, sx - 20 + shakeX, sy - 36, 40, 36, 12, 10, "#1e293b", "#475569", "#0f172a", {
        stroke: "#38bdf8",
        lineWidth: 2.2,
        shadow: 12
      });
      // Recessed Top Lid Handle & Front Status LED Bar
      drawRect(ctx, sx - 13 + shakeX, sy - 23, 26, 7, "#090d16");
      drawRect(ctx, sx - 11 + shakeX, sy - 21, 22, 3.5, "#4ade80");
      // Shaded Side Cooling Louvers
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.4;
      for (let vy = -28; vy <= -12; vy += 7) {
        ctx.beginPath();
        ctx.moveTo(sx + 23 + shakeX, sy + vy);
        ctx.lineTo(sx + 29 + shakeX, sy + vy - 4);
        ctx.stroke();
      }
    } else {
      // True 3D Isometric X-Braced Wooden Supply Crate!
      drawIsoBox(ctx, sx - 20 + shakeX, sy - 36, 40, 36, 12, 10, "#b45309", "#f59e0b", "#78350f", {
        stroke: "#090d16",
        lineWidth: 2.3,
        shadow: 12
      });
      // Recessed Front Frame & Diagonal Timber Cross-Brace
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 3;
      ctx.strokeRect(sx - 16 + shakeX, sy - 32, 32, 28);
      ctx.beginPath();
      ctx.moveTo(sx - 16 + shakeX, sy - 32);
      ctx.lineTo(sx + 16 + shakeX, sy - 4);
      ctx.moveTo(sx + 16 + shakeX, sy - 32);
      ctx.lineTo(sx - 16 + shakeX, sy - 4);
      ctx.stroke();
      // Sunlit Plank Grain Lines on Top Face
      ctx.strokeStyle = "rgba(120, 53, 15, 0.45)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(sx - 7 + shakeX, sy - 36);
      ctx.lineTo(sx + 5 + shakeX, sy - 46);
      ctx.moveTo(sx + 7 + shakeX, sy - 36);
      ctx.lineTo(sx + 19 + shakeX, sy - 46);
      ctx.stroke();
    }
  }

  function drawStreetHazard(ctx, hz, camX, time) {
    const sx = hz.x - camX;
    const sy = hz.z;
    if (sx < -120 || sx > 1400) return;

    drawUnitShadow3D(ctx, sx, sy, 28, 7, hz.kind === "laser_drone" ? 18 : 0, { contactAlpha: 0.32 });
    // Subtle Red Ground Danger Ring
    ctx.strokeStyle = "rgba(239, 68, 68, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(sx, sy, 30, 8, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(sx, sy - 18);
    if (hz.kind === "luggage_cart") {
      drawIsoBox(ctx, -24, -14, 48, 20, 10, 7, "#eab308", "#fef08a", "#a16207", { stroke: "#090d16", lineWidth: 2.2 });
      drawIsoBox(ctx, -16, -30, 30, 16, 8, 6, "#dc2626", "#f87171", "#7f1d1d", { stroke: "#090d16", lineWidth: 1.8 });
      for (const wx of [-14, 14]) {
        ctx.fillStyle = "#090d16";
        ctx.beginPath();
        ctx.arc(wx, 12, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath();
        ctx.arc(wx, 12, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (hz.kind === "laser_drone") {
      // Hovering 3D Metallic Dome Patrol Drone with Glowing Thruster Ring
      const dGrad = ctx.createRadialGradient(-6, -6, 2, 0, 0, 22);
      dGrad.addColorStop(0, "#64748b");
      dGrad.addColorStop(0.55, "#1e293b");
      dGrad.addColorStop(1, "#020617");
      drawRoundedBox(ctx, -22, -9, 44, 18, 9, dGrad, "#ef4444", 2.4);
      drawRect(ctx, -14, -2, 28, 4, "#38bdf8");
      ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
      ctx.beginPath();
      ctx.ellipse(0, 11, 14, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (hz.kind === "snowball") {
      ctx.rotate(hz.angle || 0);
      const sGrad = ctx.createRadialGradient(-7, -7, 3, 0, 0, 21);
      sGrad.addColorStop(0, "#ffffff");
      sGrad.addColorStop(0.6, "#e0f2fe");
      sGrad.addColorStop(1, "#7dd3fc");
      ctx.fillStyle = sGrad;
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Rolling 3D Shaded Wooden Barrel!
      ctx.rotate(hz.angle || 0);
      const bGrad = ctx.createRadialGradient(-6, -6, 3, 0, 0, 22);
      bGrad.addColorStop(0, "#d97706");
      bGrad.addColorStop(0.65, "#92400e");
      bGrad.addColorStop(1, "#451a03");
      drawRoundedBox(ctx, -19, -19, 38, 38, 12, bGrad, "#090d16", 2.4);
      drawRect(ctx, -18, -5, 36, 4, "#facc15");
      drawRect(ctx, -5, -18, 4, 36, "#475569");
    }
    ctx.restore();

    if (Math.floor(time / 140) % 2 === 0) {
      drawCrispText(ctx, "⚠️ JUMP!", sx, sy - 48, { size: 13, align: "center", color: "#fde047" });
    }
  }

  function drawGroundShockwave(ctx, gw, camX) {
    const sx = gw.x - camX;
    const alpha = Math.max(0.15, gw.life / gw.maxLife);
    const ryRatio = isIso45View() ? 0.45 : 0.28;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = gw.isPlayerWave ? "#38bdf8" : "#ef4444";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(sx, gw.z, gw.radius, Math.max(12, gw.radius * ryRatio), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(sx, gw.z, gw.radius * 0.88, Math.max(10, gw.radius * (ryRatio * 0.88)), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // --- FOREGROUND DAY/NIGHT LIGHTING & DYNAMIC WEATHER OVERLAY (SUNBEAMS, RAIN + SPLASHES, SNOWFLAKES)! ---
  function drawWorldAtmosphereAndWeather(ctx, zone, camX, gameEnv, time) {
    if (!zone || !gameEnv) return;
    const W = 1280;
    const H = 720;
    const isIndoor = zone.theme === "hallenbad" || zone.theme === "prime_interior" || Boolean(zone.isUnderground);
    if (isIndoor) return;

    const phase = gameEnv.timePhase || "day";
    const weather = gameEnv.weather || "sunny";

    // 1. Evening Sunset Warmth or Nighttime Darkness Veil + Glowing Streetlight Cones!
    if (phase === "dusk") {
      ctx.save();
      const duskGrad = ctx.createLinearGradient(0, 0, W, H);
      duskGrad.addColorStop(0, "rgba(251, 146, 60, 0.16)");
      duskGrad.addColorStop(0.55, "rgba(194, 65, 12, 0.12)");
      duskGrad.addColorStop(1, "rgba(88, 28, 135, 0.14)");
      ctx.fillStyle = duskGrad;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    } else if (phase === "dawn") {
      ctx.save();
      const dawnGrad = ctx.createLinearGradient(0, 0, W, H * 0.8);
      dawnGrad.addColorStop(0, "rgba(251, 207, 232, 0.13)");
      dawnGrad.addColorStop(0.6, "rgba(254, 240, 138, 0.08)");
      dawnGrad.addColorStop(1, "rgba(56, 189, 248, 0.05)");
      ctx.fillStyle = dawnGrad;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    } else if (phase === "night") {
      ctx.fillStyle = "rgba(6, 11, 28, 0.36)";
      ctx.fillRect(0, 0, W, H);

      // Warm Golden Streetlamp Light Cones & Lit Pavement Pools every 420px!
      const lampY = getWorldHorizonY() - 50;
      const coneBot = lampY + 250;
      ctx.save();
      for (let wx = 220; wx < zone.width - 120; wx += 420) {
        const lx = wx - camX;
        if (lx < -160 || lx > W + 160) continue;
        // Glowing Lamp Bulb Halo
        ctx.fillStyle = "rgba(254, 240, 138, 0.32)";
        ctx.beginPath();
        ctx.arc(lx, lampY, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath();
        ctx.arc(lx, lampY, 6.5, 0, Math.PI * 2);
        ctx.fill();

        // Warm Light Cone onto Street
        const coneGrad = ctx.createLinearGradient(lx, lampY + 2, lx, coneBot);
        coneGrad.addColorStop(0, "rgba(253, 224, 71, 0.18)");
        coneGrad.addColorStop(1, "rgba(253, 224, 71, 0.02)");
        ctx.fillStyle = coneGrad;
        ctx.beginPath();
        ctx.moveTo(lx - 10, lampY + 2);
        ctx.lineTo(lx - 96, coneBot);
        ctx.lineTo(lx + 96, coneBot);
        ctx.lineTo(lx + 10, lampY + 2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 2. Weather Particles: Sunny Rays, Slanted Rain + Puddle Ripples, or Swirling Snowflakes!
    if (weather === "sunny" && (phase === "day" || phase === "dawn")) {
      ctx.save();
      ctx.fillStyle = "rgba(254, 249, 195, 0.06)";
      for (let ri = 0; ri < 3; ri++) {
        const rx = 680 + ri * 175 + Math.sin(time * 0.0015 + ri) * 20;
        ctx.beginPath();
        ctx.moveTo(rx, 0);
        ctx.lineTo(rx - 180, H);
        ctx.lineTo(rx - 95, H);
        ctx.lineTo(rx + 65, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    } else if (weather === "rainy") {
      ctx.save();
      ctx.strokeStyle = phase === "night" ? "rgba(125, 211, 252, 0.52)" : "rgba(186, 230, 253, 0.62)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 68; i++) {
        const rx = ((i * 97 + Math.floor(time * 0.45) * -1 + 90000) % (W + 120)) - 40;
        const ry = ((i * 73 + Math.floor(time * 0.98)) % (H + 60)) - 30;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 9, ry + 22);
      }
      ctx.stroke();

      // Street Pavement Raindrop Splash Ripples (45° Isometric Ovals in ISO45 View)!
      ctx.strokeStyle = "rgba(224, 242, 254, 0.48)";
      ctx.lineWidth = 1.5;
      const isoRain = isIso45View();
      for (let s = 0; s < 14; s++) {
        const prog = ((time * 0.005 + s * 0.37) % 1);
        const px = ((s * 163 + Math.floor(camX * -0.3) + 50000) % W);
        const pz = worldZToScreenY(455 + (s % 7) * 34);
        ctx.beginPath();
        ctx.ellipse(px, pz, 4 + prog * 14, (isoRain ? 2.6 : 1.5) + prog * (isoRain ? 6.2 : 4), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    } else if (weather === "snowy") {
      ctx.save();
      for (let i = 0; i < 64; i++) {
        const speedY = 0.08 + (i % 3) * 0.045;
        const drift = Math.sin(time * 0.0022 + i * 0.9) * 26;
        const sx = ((i * 89 + Math.floor(drift) + 50000) % (W + 60)) - 30;
        const sy = ((i * 67 + Math.floor(time * speedY)) % (H + 40)) - 20;
        const rad = i % 4 === 0 ? 4.2 : i % 2 === 0 ? 3.0 : 2.1;
        ctx.fillStyle = i % 3 === 0 ? "rgba(255, 255, 255, 0.92)" : "rgba(224, 242, 254, 0.78)";
        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. 🎄🎆 CHRISTMAS & NEW YEAR OVERLAY: Overhead Zürich "Lucy" Fairy Lights, Gentle Flurries & New Year Fireworks!
    if (window.ZCR && window.ZCR.isHolidayMode && window.ZCR.isHolidayMode() && zone.theme !== "swiss_bunker") {
      // Overhead Festive Fairy-Light Garlands Across Street Sky (never blocks HUD or fighters!)
      drawHolidayGarland(ctx, W, 94, time);

      // Gentle Magical Winter Snowflakes on Clear / Sunny Days (preserves native game.weather state!)
      if (weather !== "snowy" && weather !== "rainy") {
        ctx.save();
        for (let i = 0; i < 28; i++) {
          const speedY = 0.055 + (i % 3) * 0.025;
          const drift = Math.sin(time * 0.0018 + i * 1.1) * 22;
          const sx = ((i * 109 + Math.floor(drift) + 50000) % (W + 40)) - 20;
          const sy = ((i * 71 + Math.floor(time * speedY)) % (H + 30)) - 15;
          ctx.fillStyle = i % 4 === 0 ? "rgba(254, 240, 138, 0.7)" : "rgba(255, 255, 255, 0.75)";
          ctx.beginPath();
          ctx.arc(sx, sy, i % 3 === 0 ? 2.8 : 2.0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Sparkling New Year 2027 Fireworks in the Sky at Dusk & Night!
      if (phase === "night" || phase === "dusk") {
        drawHolidayFireworks(ctx, W, 270, time, phase === "night" ? 1.0 : 0.65);
      }
    }

    // 4. 🌍 AAA REGIONAL AMBIENT CITY LIFE PARTICLES (Sakura Petals, Boulevard Leaves, Nordic Aurora, Cyber Neon Bokeh & Sun Motes!)
    const cityKey = String((zone && (zone.city || zone.shortName)) || "").toUpperCase();
    const isNordic = /OSLO|STOCKHOLM|COPENHAGEN|HELSINKI|REYKJAV|ICELAND|NORWAY|SWEDEN|FINLAND|DENMARK/.test(cityKey);
    const isEastAsiaBlossom = /TOKYO|OSAKA|KYOTO|SEOUL|BUSAN|SHANGHAI|HANGZHOU|NINGBO|BEIJING|HONG KONG|SINGAPORE/.test(cityKey);
    const isSunnyCoast = /BARCELONA|ROME|LISBON|SYDNEY|AUCKLAND|DUBAI|HONOLULU|HAWAII|BUSAN|MILAN|SAN FRANCISCO|SILICON VALLEY/.test(cityKey);
    const isCyberMegacity = /TOKYO|OSAKA|SHANGHAI|HONG KONG|SEOUL|BUSAN|SINGAPORE|NEW YORK|DUBAI|LONDON|PARIS|FRANKFURT|BERLIN|VANCOUVER|TORONTO|BEIJING/.test(cityKey);

    // 4a. Nordic Aurora Borealis Undulating Sky Ribbons (Oslo / Stockholm / Helsinki / Reykjavík / Copenhagen at Night/Dusk)
    if (isNordic && (phase === "night" || phase === "dusk")) {
      ctx.save();
      ctx.globalAlpha = phase === "night" ? 0.30 : 0.16;
      for (let band = 0; band < 3; band++) {
        const yBase = 88 + band * 26;
        const aurGrad = ctx.createLinearGradient(0, yBase - 24, W, yBase + 24);
        aurGrad.addColorStop(0, "rgba(52, 211, 153, 0)");
        aurGrad.addColorStop(0.28, band === 1 ? "rgba(56, 189, 248, 0.72)" : "rgba(52, 211, 153, 0.78)");
        aurGrad.addColorStop(0.65, band === 2 ? "rgba(192, 132, 252, 0.65)" : "rgba(34, 211, 238, 0.72)");
        aurGrad.addColorStop(1, "rgba(167, 139, 250, 0)");
        ctx.fillStyle = aurGrad;
        ctx.beginPath();
        ctx.moveTo(0, yBase);
        for (let ax = 0; ax <= W; ax += 80) {
          const wave = Math.sin(ax * 0.0055 + time * 0.0011 + band * 1.7) * 18;
          ctx.lineTo(ax, yBase + wave);
        }
        for (let ax = W; ax >= 0; ax -= 80) {
          const wave = Math.sin(ax * 0.0055 + time * 0.0011 + band * 1.7 + 0.5) * 18;
          ctx.lineTo(ax, yBase + wave + 24);
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 4b. Cyber-Metropolis Nighttime Neon Horizon Bokeh Orbs (Tokyo / Shanghai / HK / NYC / Seoul / Paris / London / Vancouver / Dubai)
    if (isCyberMegacity && phase === "night") {
      const neonCols = ["rgba(56, 189, 248, 0.16)", "rgba(244, 114, 182, 0.15)", "rgba(250, 204, 21, 0.14)", "rgba(168, 85, 247, 0.14)"];
      ctx.save();
      for (let bi = 0; bi < 14; bi++) {
        const bx = ((bi * 113 + Math.floor(camX * -0.12) + Math.floor(Math.sin(time * 0.0008 + bi) * 28) + 80000) % (W + 80)) - 40;
        const by = 148 + (bi % 5) * 34 + Math.cos(time * 0.001 + bi * 1.3) * 10;
        const br = 8 + (bi % 4) * 5;
        ctx.fillStyle = neonCols[bi % neonCols.length];
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 4c. Region-Authentic Drifting Organic Particles on Clear/Sunny Weather (Sakura Petals, Golden Boulevard Leaves, or Sun Motes)
    if (weather === "sunny") {
      ctx.save();
      if (isEastAsiaBlossom) {
        // Gentle drifting pink & ivory Sakura / Magnolia petals
        for (let pi = 0; pi < 18; pi++) {
          const px = ((pi * 97 + Math.floor(time * (0.045 + (pi % 3) * 0.015)) * -1 + Math.floor(Math.sin(time * 0.0016 + pi) * 24) + 90000) % (W + 40)) - 20;
          const py = ((pi * 67 + Math.floor(time * (0.04 + (pi % 4) * 0.014))) % (H - 80)) + 68;
          const rot = time * 0.0028 + pi * 1.1;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(rot);
          ctx.fillStyle = pi % 3 === 0 ? "rgba(255, 241, 242, 0.80)" : "rgba(249, 168, 212, 0.78)";
          ctx.beginPath();
          ctx.ellipse(0, 0, 5.2, 2.6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (isSunnyCoast && phase !== "night") {
        // Shimmering Mediterranean / Pacific sunlit air motes
        for (let mi = 0; mi < 16; mi++) {
          const mx = ((mi * 103 + Math.floor(time * 0.025) + 50000) % (W + 20)) - 10;
          const my = 96 + ((mi * 59 + Math.floor(Math.sin(time * 0.0014 + mi * 1.4) * 24)) % (H - 160));
          const ma = 0.25 + 0.35 * Math.abs(Math.sin(time * 0.002 + mi));
          ctx.fillStyle = `rgba(254, 240, 138, ${ma.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(mx, my, 2.2 + (mi % 3) * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (!isNordic && phase !== "night") {
        // Warm drifting golden & amber European / North American boulevard leaves
        const leafCols = ["rgba(245, 158, 11, 0.72)", "rgba(234, 88, 12, 0.68)", "rgba(250, 204, 21, 0.70)", "rgba(132, 204, 22, 0.62)"];
        for (let li = 0; li < 14; li++) {
          const lx = ((li * 117 + Math.floor(time * (0.04 + (li % 3) * 0.012)) * -1 + Math.floor(Math.sin(time * 0.0015 + li) * 28) + 90000) % (W + 40)) - 20;
          const ly = ((li * 79 + Math.floor(time * (0.036 + (li % 3) * 0.012))) % (H - 90)) + 72;
          const lrot = time * 0.0025 + li * 0.9;
          ctx.save();
          ctx.translate(lx, ly);
          ctx.rotate(lrot);
          ctx.fillStyle = leafCols[li % leafCols.length];
          ctx.beginPath();
          ctx.ellipse(0, 0, 5.4, 2.4, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.restore();
    }
  }

  // --- 🎄🎆 CHRISTMAS & NEW YEAR HOLIDAY ART HELPERS (Trees, Wreaths, Bahnhofstrasse Lights & Fireworks!) ---
  function drawHolidayTree(ctx, tx, baseY, scale = 1.0, time = 0) {
    ctx.save();
    ctx.translate(tx, baseY);
    ctx.scale(scale, scale);

    // Directional Ground Shadow + Snow Mound Base + Cylindrical Shaded Trunk
    drawUnitShadow3D(ctx, 0, 4, 52, 12, 0, { contactAlpha: 0.34 });
    ctx.fillStyle = "rgba(241, 245, 249, 0.88)";
    ctx.beginPath();
    ctx.ellipse(0, 2, 46, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    drawIsoCylinder(ctx, 0, 2, 9.5, 4, 32, "#6b4226", "#9a5d34", "#3b2313", "#5c3a21", { shadow: false, innerRim: false });

    // 3 Lush 2-Facet 3D Layered Alpine Pine Tiers (Sunlit Left + Shaded Deep-Forest Right!)
    const tiers = [
      { yBot: -24, yTop: -82, halfW: 52 },
      { yBot: -62, yTop: -120, halfW: 41 },
      { yBot: -102, yTop: -158, halfW: 28 }
    ];
    tiers.forEach((tr, ti) => {
      // Sunlit Left Conical Half
      ctx.fillStyle = ti === 1 ? "#16a34a" : "#15803d";
      ctx.beginPath();
      ctx.moveTo(-tr.halfW, tr.yBot);
      ctx.lineTo(0, tr.yTop);
      ctx.lineTo(0, tr.yBot + 5);
      ctx.closePath();
      ctx.fill();
      // Shaded Right Conical Half
      ctx.fillStyle = ti === 1 ? "#14532d" : "#052e16";
      ctx.beginPath();
      ctx.moveTo(0, tr.yTop);
      ctx.lineTo(tr.halfW, tr.yBot);
      ctx.lineTo(0, tr.yBot + 5);
      ctx.closePath();
      ctx.fill();
      // Crisp Outer Silhouette Outline
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-tr.halfW, tr.yBot);
      ctx.lineTo(0, tr.yTop);
      ctx.lineTo(tr.halfW, tr.yBot);
      ctx.quadraticCurveTo(0, tr.yBot + 6, -tr.halfW, tr.yBot);
      ctx.closePath();
      ctx.stroke();

      // Golden Tinsel Swoop Across Tier
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-tr.halfW * 0.72, tr.yBot - 12);
      ctx.quadraticCurveTo(0, tr.yBot - 2, tr.halfW * 0.72, tr.yBot - 14);
      ctx.stroke();
    });

    // Twinkling Colorful Bauble Ornaments
    const ornSpots = [
      [-24, -40, "#ef4444"], [18, -36, "#fde047"], [0, -54, "#38bdf8"],
      [-18, -76, "#fde047"], [16, -80, "#ef4444"], [-8, -112, "#4ade80"],
      [10, -118, "#f472b6"], [0, -134, "#fde047"]
    ];
    ornSpots.forEach(([ox, oy, col], oi) => {
      const lit = Math.floor(time / 280 + oi) % 2 === 0;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(ox, oy, lit ? 4.8 : 3.6, 0, Math.PI * 2);
      ctx.fill();
      if (lit) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.beginPath();
        ctx.arc(ox - 1.2, oy - 1.2, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Radiant Golden 5-Point Star Topper!
    const starGlow = 0.32 + Math.abs(Math.sin(time * 0.008)) * 0.35;
    ctx.fillStyle = `rgba(253, 224, 71, ${starGlow})`;
    ctx.beginPath();
    ctx.arc(0, -162, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fde047";
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let k = 0; k < 5; k++) {
      const aO = (k * Math.PI * 2) / 5 - Math.PI / 2;
      const aI = aO + Math.PI / 5;
      if (k === 0) ctx.moveTo(Math.cos(aO) * 11, -162 + Math.sin(aO) * 11);
      else ctx.lineTo(Math.cos(aO) * 11, -162 + Math.sin(aO) * 11);
      ctx.lineTo(Math.cos(aI) * 4.8, -162 + Math.sin(aI) * 4.8);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3 True 3D Isometric Wrapped Christmas Gift Boxes Nestled Under the Tree!
    drawIsoBox(ctx, -38, -16, 18, 16, 6, 5, "#dc2626", "#f87171", "#991b1b", { stroke: "#090d16", lineWidth: 1.5 });
    drawRect(ctx, -31, -16, 4, 16, "#fde047");
    drawIsoBox(ctx, 16, -18, 20, 18, 6, 5, "#2563eb", "#60a5fa", "#1e3a8a", { stroke: "#090d16", lineWidth: 1.5 });
    drawRect(ctx, 24, -18, 4, 18, "#facc15");
    drawIsoBox(ctx, -10, -13, 16, 13, 5, 4, "#16a34a", "#4ade80", "#14532d", { stroke: "#090d16", lineWidth: 1.4 });
    drawRect(ctx, -4, -13, 4, 13, "#ef4444");

    ctx.restore();
  }

  function drawHolidayWreath(ctx, wx, wy, time = 0) {
    ctx.save();
    ctx.translate(wx, wy);
    ctx.strokeStyle = "#15803d";
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.stroke();
    // Red Bow & Twinkling Gold Berries
    drawRoundedBox(ctx, -7, -14, 14, 6, 2.5, "#dc2626", "#090d16", 1.2);
    const berryLit = Math.floor(time / 300) % 2 === 0;
    for (const [bx, by] of [[-9, 3], [9, 3], [0, 10]]) {
      ctx.fillStyle = berryLit ? "#fde047" : "#ef4444";
      ctx.beginPath();
      ctx.arc(bx, by, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawHolidayGarland(ctx, W = 1280, topY = 94, time = 0) {
    const segW = 214;
    const bulbCols = ["#fde047", "#ef4444", "#4ade80", "#38bdf8", "#f472b6"];
    ctx.save();
    // Draped Evergreen Garland Wire Across Top Sky
    ctx.strokeStyle = "rgba(20, 83, 45, 0.82)";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    for (let gx = 0; gx < W; gx += segW) {
      ctx.moveTo(gx, topY);
      ctx.quadraticCurveTo(gx + segW / 2, topY + 26, gx + segW, topY);
    }
    ctx.stroke();

    // Twinkling Bahnhofstrasse "Lucy" Fairy Bulbs Along Every Scallop!
    let bulbIdx = 0;
    for (let gx = 0; gx < W; gx += segW) {
      for (let k = 1; k <= 5; k++) {
        const u = k / 6;
        const bx = gx + u * segW;
        const by = topY + 4 * u * (1 - u) * 26;
        const col = bulbCols[bulbIdx % bulbCols.length];
        const glow = 0.52 + 0.48 * Math.sin(time * 0.006 + bulbIdx * 1.15);
        ctx.fillStyle = col;
        ctx.globalAlpha = glow * 0.32;
        ctx.beginPath();
        ctx.arc(bx, by + 3, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.55 + glow * 0.45;
        ctx.beginPath();
        ctx.arc(bx, by + 3, 3.6, 0, Math.PI * 2);
        ctx.fill();
        bulbIdx++;
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  function drawHolidayFireworks(ctx, W = 1280, maxY = 260, time = 0, alphaMult = 1.0) {
    const bursts = [
      { cx: W * 0.20, cy: maxY * 0.52, period: 2600, offset: 0, col: "#fde047", col2: "#f97316" },
      { cx: W * 0.52, cy: maxY * 0.40, period: 3100, offset: 950, col: "#38bdf8", col2: "#e0f2fe" },
      { cx: W * 0.80, cy: maxY * 0.56, period: 2800, offset: 1750, col: "#f43f5e", col2: "#fde047" },
      { cx: W * 0.36, cy: maxY * 0.62, period: 3400, offset: 2200, col: "#4ade80", col2: "#fef08a" }
    ];
    ctx.save();
    for (const b of bursts) {
      const p = ((time + b.offset) % b.period) / b.period;
      if (p < 0.12 || p > 0.86) continue;
      const tExp = (p - 0.12) / 0.74;
      const radius = 14 + tExp * 62;
      const fade = Math.max(0, 1 - tExp) * alphaMult;
      const rays = 14;
      for (let r = 0; r < rays; r++) {
        const ang = (r * Math.PI * 2) / rays + tExp * 0.15;
        const rx = b.cx + Math.cos(ang) * radius;
        const ry = b.cy + Math.sin(ang) * radius + tExp * tExp * 16;
        const tx = b.cx + Math.cos(ang) * Math.max(4, radius - 16);
        const ty = b.cy + Math.sin(ang) * Math.max(4, radius - 16) + tExp * tExp * 12;
        ctx.strokeStyle = r % 2 === 0 ? b.col : b.col2;
        ctx.globalAlpha = fade * 0.78;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(rx, ry);
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = fade;
        ctx.beginPath();
        ctx.arc(rx, ry, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // --- GEOGRAPHIC MAP OF SWITZERLAND SHOWING ALL 26 CANTONS & COLORED COMPLETION ([C])! ---
  const SWISS_CANTON_GEO_POLYS = [
    // Drawn back-to-front so smaller enclaves (BS, AR, AI, ZG, OW, NW) sit crisply atop surrounding cantons!
    { code: "GR", labelPos: [835, 345], pts: [[718, 286], [796, 284], [892, 238], [972, 272], [948, 386], [872, 420], [786, 434], [710, 408], [638, 400], [640, 326], [718, 326]] },
    { code: "VS", labelPos: [388, 456], pts: [[216, 444], [272, 408], [394, 396], [520, 380], [548, 448], [438, 510], [284, 514], [218, 484]] },
    { code: "BE", labelPos: [368, 296], pts: [[244, 198], [316, 198], [318, 212], [424, 200], [458, 262], [472, 356], [394, 396], [324, 386], [314, 280], [262, 256]] },
    { code: "VD", labelPos: [176, 376], pts: [[88, 436], [92, 350], [184, 314], [244, 344], [268, 408], [214, 442], [132, 418]] },
    { code: "TI", labelPos: [634, 466], pts: [[548, 398], [638, 402], [708, 410], [684, 504], [638, 544], [586, 492]] },
    { code: "SG", labelPos: [724, 248], pts: [[642, 126], [768, 118], [812, 168], [796, 284], [718, 286], [662, 224]] },
    { code: "ZH", labelPos: [580, 142], pts: [[516, 86], [626, 72], [642, 196], [580, 216], [524, 188]] },
    { code: "AG", labelPos: [468, 142], pts: [[416, 94], [516, 86], [524, 188], [424, 198]] },
    { code: "LU", labelPos: [478, 238], pts: [[424, 200], [524, 190], [530, 276], [458, 286]] },
    { code: "FR", labelPos: [284, 344], pts: [[246, 292], [314, 280], [324, 386], [268, 408], [244, 344]] },
    { code: "NE", labelPos: [204, 262], pts: [[154, 246], [238, 212], [262, 256], [188, 310]] },
    { code: "JU", labelPos: [272, 152], pts: [[212, 126], [316, 106], [336, 158], [242, 196]] },
    { code: "SO", labelPos: [368, 182], pts: [[316, 160], [418, 148], [424, 200], [318, 212]] },
    { code: "BL", labelPos: [368, 124], pts: [[318, 106], [408, 96], [418, 148], [336, 158]] },
    { code: "TG", labelPos: [692, 96], pts: [[628, 68], [748, 66], [764, 118], [642, 126]] },
    { code: "SH", labelPos: [588, 42], pts: [[546, 16], [630, 16], [634, 66], [548, 68]] },
    { code: "SZ", labelPos: [620, 252], pts: [[580, 216], [662, 216], [662, 288], [576, 288]] },
    { code: "GL", labelPos: [680, 280], pts: [[662, 226], [718, 232], [718, 326], [640, 326]] },
    { code: "UR", labelPos: [586, 352], pts: [[526, 340], [578, 288], [640, 296], [638, 402], [548, 398]] },
    { code: "OW", labelPos: [492, 318], pts: [[458, 288], [524, 280], [526, 342], [472, 354]] },
    { code: "NW", labelPos: [550, 308], pts: [[524, 278], [576, 274], [576, 336], [526, 338]] },
    { code: "ZG", labelPos: [552, 210], pts: [[524, 188], [580, 186], [580, 232], [528, 236]] },
    { code: "AR", labelPos: [744, 162], pts: [[708, 140], [782, 138], [780, 182], [708, 184]] },
    { code: "AI", labelPos: [754, 204], pts: [[722, 184], [786, 182], [784, 222], [722, 222]] },
    { code: "BS", labelPos: [344, 82], pts: [[318, 62], [370, 62], [370, 104], [318, 104]] },
    { code: "GE", labelPos: [92, 468], pts: [[58, 450], [120, 432], [128, 480], [70, 498]] }
  ];

  function drawCantonsModal(ctx, completedSet, currentZone, time, storyArg) {
    const W = 1280;
    const H = 720;
    const t = window.ZCR.t || ((k) => k);
    const loc = window.ZCR.locText || ((o) => (o && o.en) || "");
    const countries = (window.ZCR && window.ZCR.COUNTRY_MISSIONS) || [];
    const story = storyArg || (window.ZCR && window.ZCR.game && window.ZCR.game.story) || null;
    const getCmState = window.ZCR && window.ZCR.getCountryMissionState;
    const getCmZone = window.ZCR && window.ZCR.getCountryMissionForZone;
    const currCm = currentZone && getCmZone ? getCmZone(currentZone) : null;
    const currCountry =
      (currCm && currCm.country) ||
      (window.ZCR && window.ZCR.getZoneCountryCode ? window.ZCR.getZoneCountryCode(currentZone) : "CH");
    const totalCountries = countries.length || 27;
    const doneCountries =
      story && window.ZCR && window.ZCR.getCompletedCountryMissionsCount
        ? window.ZCR.getCompletedCountryMissionsCount(story)
        : 0;
    const pct = Math.round((doneCountries / Math.max(1, totalCountries)) * 100);
    const cantonsDone = completedSet ? completedSet.size : 0;

    ctx.fillStyle = "rgba(5, 9, 18, 0.95)";
    ctx.fillRect(0, 0, W, H);

    drawRoundedBox(ctx, 28, 16, W - 56, H - 32, 16, "#0b1220", "#facc15", 3);
    drawRoundedBox(ctx, 32, 20, W - 64, 66, 13, "#1e3a8a");
    if (drawGlobalCityLogo) {
      drawGlobalCityLogo(ctx, 46, 30, 44, time);
    } else if (drawCountryFlag) {
      drawCountryFlag(ctx, currCountry, 48, 35, 34);
    } else {
      drawSwissFlag(ctx, 52, 33, 40);
    }
    drawCrispText(ctx, t("cantonsModalTitle"), 112, 50, { size: 20.5, color: "#fde047" });
    drawCrispText(ctx, t("cantonsModalSub"), 112, 74, { size: 13, color: "#e0f2fe", outline: null });

    // Top-Right Progress Pill & Bar
    drawRoundedBox(ctx, W - 298, 29, 248, 48, 10, "#090d16", doneCountries >= totalCountries ? "#4ade80" : "#fde047", 2);
    drawCrispText(ctx, `${doneCountries} / ${totalCountries} (${pct}%)`, W - 174, 51, {
      size: 18,
      align: "center",
      family: FONT_MONO,
      color: doneCountries >= totalCountries ? "#4ade80" : "#fde047",
      outline: null
    });
    drawRoundedBox(ctx, W - 282, 59, 216, 10, 5, "#1e293b");
    if (doneCountries > 0) {
      drawRoundedBox(
        ctx,
        W - 282,
        59,
        Math.max(8, Math.round((216 * doneCountries) / Math.max(1, totalCountries))),
        10,
        5,
        "#22c55e"
      );
    }

    // 27-Country World Missions Grid (3 cols × 9 rows inside x: 44..1236, y: 94..614)
    drawRoundedBox(ctx, 44, 94, W - 88, 522, 14, "#0f172a", "#334155", 2);

    const cols = 3;
    const padX = 56;
    const padY = 104;
    const gapX = 12;
    const gapY = 6;
    const cardW = Math.floor((W - padX * 2 - gapX * (cols - 1)) / cols); // 381px
    const cardH = 50;
    if (window.ZCR) window.ZCR._worldPassportRects = [];

    countries.forEach((cm, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = padX + col * (cardW + gapX);
      const cy = padY + row * (cardH + gapY);
      if (window.ZCR && window.ZCR._worldPassportRects) {
        window.ZCR._worldPassportRects.push({ x: cx, y: cy, w: cardW, h: cardH, country: cm.country, primaryZoneId: cm.primaryZoneId, name: loc(cm.countryName) });
      }
      const st = story && getCmState ? getCmState(story, cm.country) : { kills: 0, leaderDefeated: false, exploredLocal: false, completed: false };
      const done = Boolean(st && st.completed);
      const isHere = currCountry === cm.country;
      const pulse = isHere ? 0.5 + 0.5 * Math.sin((time || 0) * 0.008) : 0;

      const bg = done
        ? isHere
          ? "#14532d"
          : "#052e16"
        : isHere
        ? "#1e3a8a"
        : "#162033";
      const border = isHere ? (pulse > 0.5 ? "#fde047" : "#facc15") : done ? "#4ade80" : "#334155";
      drawRoundedBox(ctx, cx, cy, cardW, cardH, 8, bg, border, isHere ? 2.4 : 1.4);

      // Authentic National Flag
      drawCountryFlag(ctx, cm.country, cx + 8, cy + 13, 22);

      // Country Name & Mission Operation CodeName (clean maxWidth, zero harsh mid-word clipping!)
      const cTitle = `${loc(cm.countryName)} (${cm.country})`;
      const mSub = loc(cm.codeName || cm.title);
      drawCrispText(ctx, cTitle, cx + 48, cy + 21, {
        size: 12.5,
        color: isHere ? "#fde047" : done ? "#86efac" : "#f8fafc",
        outline: null,
        maxWidth: cardW - 154
      });
      drawCrispText(ctx, mSub, cx + 48, cy + 39, {
        size: 10.2,
        color: done ? "#bbf7d0" : "#94a3b8",
        outline: null,
        maxWidth: cardW - 154
      });

      // Right-Side Status Pill (DONE badge OR live 3-objective icons: Kills / Leader / Hub)
      if (done) {
        drawRoundedBox(ctx, cx + cardW - 84, cy + 12, 76, 26, 6, "#15803d", "#86efac", 1.2);
        drawCrispText(ctx, "✓ DONE", cx + cardW - 46, cy + 29, {
          size: 11.2,
          align: "center",
          family: FONT_MONO,
          color: "#ffffff",
          outline: null
        });
      } else {
        const kNow = Math.min(cm.killTarget || 4, (st && st.kills) || 0);
        const kReq = cm.killTarget || 4;
        const statusStr = `${kNow}/${kReq} ${st && st.leaderDefeated ? "👑" : "○"} ${st && st.exploredLocal ? "🚇" : "○"}`;
        drawRoundedBox(ctx, cx + cardW - 102, cy + 12, 94, 26, 6, "#0b1220", isHere ? "#fde047" : "#475569", 1.1);
        drawCrispText(ctx, statusStr, cx + cardW - 55, cy + 29, {
          size: 10.5,
          align: "center",
          family: FONT_MONO,
          color: isHere ? "#fde047" : "#cbd5e1",
          outline: null
        });
      }
    });

    // Bottom Color Legend + Current Country + Swiss Cantons Summary + Close Hint
    drawRoundedBox(ctx, 44, 622, W - 88, 36, 8, "#162033", "#334155", 1.5);
    drawRoundedBox(ctx, 62, 631, 18, 18, 4, "#052e16", "#4ade80", 1.5);
    drawCrispText(ctx, t("mapLegendDone"), 88, 645, { size: 12.5, color: "#86efac", outline: null });

    drawRoundedBox(ctx, 250, 631, 18, 18, 4, "#162033", "#64748b", 1.5);
    drawCrispText(ctx, t("mapLegendTodo"), 276, 645, { size: 12.5, color: "#cbd5e1", outline: null });

    drawRoundedBox(ctx, 448, 631, 18, 18, 4, "#1e3a8a", "#fde047", 2);
    const hereName = currCm ? `${currCm.flag} ${loc(currCm.countryName)}` : currCountry;
    drawCrispText(ctx, `${t("mapLegendHere")}: ${hereName}`, 474, 645, { size: 12.5, color: "#fde047", outline: null });

    // Swiss Cantons Sub-Badge on the Right
    drawCrispText(ctx, `🇨🇭 Swiss Cantons: ${cantonsDone}/26  •  ⚔️Foes 👑Leader 🚇Hub`, W - 62, 645, {
      size: 12,
      align: "right",
      family: FONT_MONO,
      color: "#7dd3fc",
      outline: null
    });

    drawCrispText(
      ctx,
      loc({
        en: "✈ CLICK ANY COUNTRY CARD TO TRAVEL DIRECTLY THERE  •  [C / ESC] CLOSE",
        zh: "✈ 点击任意国家卡片即可直飞该国首都执行任务  •  按 [C / ESC] 关闭",
        de: "✈ KLICKE AUF EIN LAND FÜR DIREKTREISE  •  [C / ESC] SCHLIESSEN"
      }),
      W / 2,
      682,
      {
        size: 13.5,
        align: "center",
        color: "#fde047",
        outline: null
      }
    );
  }

  // --- AUTHENTIC ANIMATED HERO SUMMONS, MIRROR IMAGES, SPELL ZONES & SHAPED PROJECTILES (ZERO PLAIN BOXES!) ---
  function drawSummonedUnit(ctx, sm, player, camX, time) {
    const sx = sm.x - camX;
    if (sx < -140 || sx > 1420) return;

    // 1. BLADEMASTER MIRROR IMAGE & WARDEN SPIRIT CLONE: Exact Animated Mythic Hero Body + Weapon Slash!
    if (sm.kind === "blade_clone" || sm.kind === "vengeance_clone") {
      const p = player || {};
      ctx.fillStyle = sm.kind === "vengeance_clone" ? "rgba(147, 51, 234, 0.32)" : "rgba(56, 189, 248, 0.28)";
      ctx.strokeStyle = sm.kind === "vengeance_clone" ? "#c084fc" : "#38bdf8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(sx, sm.z - 2, 26, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawFighter(
        ctx,
        {
          id: sm.id,
          isPlayer: true,
          isIllusion: true,
          heroStyle: p.heroStyle || "blademaster",
          x: sm.x,
          z: sm.z,
          y: sm.y || 0,
          facing: sm.facing,
          state: (sm.atkAnim || 0) > 0 ? "punch" : "walk",
          stateTimer: sm.atkAnim || 0,
          attackMaxTimer: 15,
          comboStep: (sm.id % 3) + 1,
          shirt: sm.kind === "vengeance_clone" ? "#1e1b4b" : p.shirt || "#b91c1c",
          pants: p.pants || "#1e293b",
          skin: sm.kind === "vengeance_clone" ? "#a855f7" : p.skin || "#fce0c8",
          hair: p.hair || "#0f172a",
          accent: sm.kind === "vengeance_clone" ? "#c084fc" : "#facc15",
          scale: 0.96
        },
        camX,
        time,
        p.level || 1
      );
      return;
    }

    // 1b. ROGER FEDERER RALLY ALLY: Swiss Tennis Legend Following Across Scenes & Firing Golden Aces!
    if (sm.kind === "federer_ally") {
      ctx.fillStyle = "rgba(250, 204, 21, 0.28)";
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(sx, sm.z - 2, 24, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawFighter(
        ctx,
        {
          id: sm.id,
          isPlayer: false,
          isSummonAlly: true,
          style: "federer",
          x: sm.x,
          z: sm.z,
          y: sm.y || 0,
          facing: sm.facing || 1,
          state: (sm.atkAnim || 0) > 0 ? "punch" : "walk",
          shirt: "#dc2626",
          pants: "#ffffff",
          skin: "#f4c29f",
          hair: "#451a03",
          hp: 0
        },
        camX,
        time,
        (player && player.level) || 1
      );
      drawCrispText(ctx, "🎾 FEDERER", sx, sm.z - 98, {
        size: 11.5,
        align: "center",
        color: "#fde047"
      });
      return;
    }

    // 2. FAR SEER FERAL SPIRIT WOLF: Full Quadruped Wolf Sprite with Ghostly Spirit Aura!
    if (sm.kind === "wolf") {
      ctx.fillStyle = "rgba(125, 211, 252, 0.28)";
      ctx.beginPath();
      ctx.ellipse(sx, sm.z - 2, 24, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      drawFighter(
        ctx,
        {
          id: sm.id,
          isPlayer: false,
          isBeast: true,
          beastKind: "wolf",
          x: sm.x,
          z: sm.z,
          y: sm.y || 0,
          facing: sm.facing,
          state: (sm.atkAnim || 0) > 0 ? "punch" : "walk",
          hp: 0,
          scale: 0.96
        },
        camX,
        time,
        1
      );
      return;
    }

    const bob = Math.sin(time * 0.01 + (sm.id || 0)) * 4;
    const sy = sm.z - (sm.y || 0) + bob;

    // Ground shadow
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.beginPath();
    ctx.ellipse(sx, sm.z - 2, 22, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(sm.facing || 1, 1);

    if (sm.kind === "water_elemental") {
      // Swirling Cresting Ocean Wave Elemental!
      ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
      ctx.beginPath();
      ctx.ellipse(0, -4, 28, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0284c7";
      ctx.strokeStyle = "#bae6fd";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-20, -2);
      ctx.quadraticCurveTo(-24, -32, -8, -54);
      ctx.quadraticCurveTo(6, -66, 18, -50);
      ctx.quadraticCurveTo(24, -26, 18, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // White Seafoam Crest & Bracers + Glowing Eyes
      drawRoundedBox(ctx, -10, -60, 22, 9, 4, "#f0f9ff", "#38bdf8", 1.5);
      drawRoundedBox(ctx, 12, -38, 16, 10, 5, "#38bdf8", "#f0f9ff", 2);
      drawRect(ctx, 4, -44, 5, 4, "#fef08a");
      drawRect(ctx, 11, -44, 5, 4, "#fef08a");
    } else if (sm.kind === "treant") {
      // Walking Gnarled Oak Treant with Leafy Canopy & Branch Fists!
      const step = Math.sin(time * 0.015 + sm.id) * 4;
      drawRoundedBox(ctx, -12 + step, -18, 9, 18, 3, "#5c3a21", "#090d16", 2);
      drawRoundedBox(ctx, 3 - step, -18, 9, 18, 3, "#5c3a21", "#090d16", 2);
      drawRoundedBox(ctx, -15, -46, 30, 30, 6, "#78350f", "#090d16", 2.5);
      // Leafy Forest Crown
      ctx.fillStyle = "#15803d";
      ctx.beginPath();
      ctx.arc(-10, -54, 16, 0, Math.PI * 2);
      ctx.arc(10, -54, 16, 0, Math.PI * 2);
      ctx.arc(0, -64, 18, 0, Math.PI * 2);
      ctx.fill();
      drawRect(ctx, 3, -38, 5, 4, "#fde047");
      drawRect(ctx, 10, -38, 5, 4, "#fde047");
      drawRoundedBox(ctx, 12, -34, 15, 9, 3, "#5c3a21", "#090d16", 2);
    } else if (sm.kind === "serpent_ward") {
      // Carved Tiki Stake + Coiled Hooded Fire-Cobra!
      const sway = Math.sin(time * 0.012 + sm.id) * 3;
      drawRoundedBox(ctx, -7, -28, 14, 28, 3, "#78350f", "#090d16", 2);
      ctx.fillStyle = "#eab308";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(sway, -42, 16, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -6 + sway, -54, 16, 12, 5, "#16a34a", "#fde047", 2);
      drawRect(ctx, 5 + sway, -50, 4, 3, "#ef4444");
      drawRect(ctx, 10 + sway, -46, 7, 2, "#ef4444"); // Forked tongue!
    } else if (sm.kind === "beetle") {
      // 6-Legged Horned Armored Carrion Scarab!
      const legWig = Math.sin(time * 0.03 + sm.id) * 3;
      for (const lx of [-12, 0, 10]) {
        drawRect(ctx, lx + legWig * 0.4, -8, 4, 8, "#1e1b4b");
      }
      drawRoundedBox(ctx, -18, -24, 34, 18, 9, "#312e81", "#a855f7", 2.2);
      // Curved Golden Rhinoceros Beetle Horn!
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.moveTo(14, -16);
      ctx.lineTo(27, -28);
      ctx.lineTo(19, -12);
      ctx.closePath();
      ctx.fill();
      drawRect(ctx, 11, -20, 4, 3, "#4ade80");
    } else if (sm.kind === "phoenix") {
      // Blazing Winged Fire-Phoenix Soaring Overhead!
      const flap = Math.sin(time * 0.03) * 18;
      ctx.fillStyle = "#f97316";
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(sgn * 34, -34 + flap);
        ctx.lineTo(sgn * 22, -6 + flap * 0.4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      drawRoundedBox(ctx, -14, -22, 28, 16, 8, "#ef4444", "#fde047", 2);
      drawRoundedBox(ctx, 10, -28, 14, 12, 6, "#fde047", "#ea580c", 1.8);
      drawRect(ctx, 22, -23, 8, 4, "#ffffff"); // Beak
      drawRect(ctx, -28, -18, 16, 5, "#fde047"); // Flame tail
    } else if (sm.kind === "owl_companion") {
      // Silver-Cyan Spectral Moon Owl!
      const flap = Math.sin(time * 0.032) * 14;
      ctx.fillStyle = "rgba(125, 211, 252, 0.85)";
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 2;
      for (const sgn of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(sgn * 26, -24 + flap);
        ctx.lineTo(sgn * 16, -4 + flap * 0.3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      drawRoundedBox(ctx, -10, -18, 20, 14, 7, "#38bdf8", "#ffffff", 1.8);
      drawRect(ctx, 4, -14, 4, 4, "#fde047");
    } else if (sm.kind === "infernal") {
      // Towering Obsidian & Neon-Green Fel Meteor Golem!
      const step = Math.sin(time * 0.014 + sm.id) * 4;
      drawRoundedBox(ctx, -16 + step, -24, 12, 24, 3, "#18181b", "#22c55e", 2.2);
      drawRoundedBox(ctx, 4 - step, -24, 12, 24, 3, "#18181b", "#22c55e", 2.2);
      drawRoundedBox(ctx, -22, -62, 44, 40, 8, "#18181b", "#4ade80", 3);
      drawRoundedBox(ctx, -12, -76, 24, 18, 5, "#14532d", "#4ade80", 2.5);
      drawRect(ctx, 2, -70, 7, 5, "#a3e635");
      drawRoundedBox(ctx, 16, -52, 16, 18, 5, "#18181b", "#4ade80", 2.5);
    } else if (sm.kind === "undead_knight") {
      // Armored Skeletal Runeblade Death-Warrior!
      const step = Math.sin(time * 0.018 + sm.id) * 4;
      drawRoundedBox(ctx, -10 + step, -20, 8, 20, 2, "#1e293b", "#090d16", 2);
      drawRoundedBox(ctx, 2 - step, -20, 8, 20, 2, "#1e293b", "#090d16", 2);
      drawRoundedBox(ctx, -13, -46, 26, 28, 4, "#1e1b4b", "#38bdf8", 2.2);
      drawRoundedBox(ctx, -10, -62, 20, 16, 5, "#e2e8f0", "#090d16", 2);
      drawRect(ctx, 2, -57, 5, 4, "#38bdf8");
      // Glowing Cyan Runeblade!
      drawRoundedBox(ctx, 12, -48, 22, 6, 2, "#38bdf8", "#ffffff", 1.5);
    } else if (sm.kind === "key_sentinel") {
      // Obwalden Red-White Heraldic Key Sentinel Knight!
      const step = Math.sin(time * 0.018 + sm.id) * 4;
      drawRoundedBox(ctx, -10 + step, -20, 8, 20, 2, "#ffffff", "#090d16", 2);
      drawRoundedBox(ctx, 2 - step, -20, 8, 20, 2, "#dc2626", "#090d16", 2);
      drawRoundedBox(ctx, -13, -46, 26, 28, 4, "#dc2626", "#facc15", 2.2);
      drawRect(ctx, -12, -32, 24, 13, "#ffffff");
      drawRoundedBox(ctx, -9, -60, 18, 15, 5, "#f8fafc", "#dc2626", 2);
      drawRoundedBox(ctx, 12, -46, 24, 7, 2, "#facc15", "#ffffff", 1.5);
    } else if (sm.kind === "golden_lion") {
      // Thurgau Golden Heraldic Lion Summon!
      const step = Math.sin(time * 0.022 + sm.id) * 5;
      drawRoundedBox(ctx, -18 + step, -16, 8, 16, 3, "#ca8a04", "#090d16", 2);
      drawRoundedBox(ctx, 8 - step, -16, 8, 16, 3, "#ca8a04", "#090d16", 2);
      drawRoundedBox(ctx, -20, -34, 38, 20, 8, "#facc15", "#92400e", 2.2);
      // Radiant Golden Mane & Head
      ctx.fillStyle = "#b45309";
      ctx.beginPath();
      ctx.arc(16, -34, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(18, -34, 10, 0, Math.PI * 2);
      ctx.fill();
      drawRect(ctx, 21, -37, 4, 3, "#dc2626");
      drawRoundedBox(ctx, -30, -34 + step * 0.5, 12, 4, 2, "#facc15", "#92400e", 1.2);
    } else if (sm.kind === "gold_drone") {
      // Zug Sovereign Bullion Security Drone!
      const hover = Math.sin(time * 0.015 + sm.id) * 6;
      drawRoundedBox(ctx, -18, -58 + hover, 36, 16, 6, "#facc15", "#0284c7", 2.5);
      drawRect(ctx, -14, -52 + hover, 28, 5, "#0284c7");
      drawRect(ctx, -26, -63 + hover, 18, 3, "#e2e8f0");
      drawRect(ctx, 8, -63 + hover, 18, 3, "#e2e8f0");
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(0, -49 + hover, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSpellZoneEffect(ctx, sz, camX, time) {
    const sx = sz.x - camX;
    if (sx < -220 || sx > 1500) return;

    const isoSpell = isIso45View();
    const ellMult = isoSpell ? 1.62 : 1.0;
    ctx.save();
    if (sz.kind === "blizzard") {
      ctx.fillStyle = "rgba(56, 189, 248, 0.24)";
      ctx.strokeStyle = "rgba(186, 230, 253, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, 26 * ellMult, 0, 0, Math.PI * 2);
      ctx.fill();
      if (isoSpell) ctx.stroke();
      // Falling Crystalline Ice Shards from the Sky!
      for (let i = 0; i < 9; i++) {
        const dropProg = ((time * 0.38 + i * 31) % 180);
        const ix = sx - sz.radius * 0.8 + ((i * 37) % Math.max(40, sz.radius * 1.6));
        const iy = sz.z - 180 + dropProg;
        ctx.fillStyle = i % 2 === 0 ? "#bae6fd" : "#38bdf8";
        ctx.beginPath();
        ctx.moveTo(ix, iy - 16);
        ctx.lineTo(ix - 5, iy);
        ctx.lineTo(ix, iy + 8);
        ctx.lineTo(ix + 5, iy);
        ctx.closePath();
        ctx.fill();
      }
    } else if (sz.kind === "flame_strike") {
      ctx.fillStyle = "rgba(239, 68, 68, 0.30)";
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, 24 * ellMult, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Roaring Rising Pillars of Fire!
      for (let f = 0; f < 7; f++) {
        const rise = ((time * 0.32 + f * 23) % 115);
        const fx = sx + Math.sin(time * 0.01 + f * 1.3) * (sz.radius * 0.65);
        const fy = sz.z - 8 - rise;
        const r = Math.max(4, 18 - rise * 0.11);
        ctx.fillStyle = f % 2 === 0 ? "rgba(239, 68, 68, 0.82)" : "rgba(250, 204, 21, 0.85)";
        ctx.beginPath();
        ctx.arc(fx, fy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (sz.kind === "impale") {
      // Erupting 2.5D Subterranean Stone Spikes along aimed vector!
      const count = 6;
      const stepX = typeof sz.stepX === "number" ? sz.stepX : (sz.dir || 1) * 46;
      const stepZ = typeof sz.stepZ === "number" ? sz.stepZ : 0;
      const dirSign = Math.sign(stepX || sz.dir || 1) || 1;
      for (let s = 0; s < count; s++) {
        const spX = sx + stepX * s;
        const spZ = sz.z + stepZ * s;
        const h = 48 + Math.sin((sz.timer / 26) * Math.PI) * 28;
        ctx.fillStyle = "#57534e";
        ctx.strokeStyle = "#a855f7";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(spX - 13, spZ + 2);
        ctx.lineTo(spX + dirSign * 6, spZ - h);
        ctx.lineTo(spX + 13, spZ + 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (sz.kind === "death_decay") {
      // Lich Mouse-Targeted Swirling Crimson Death & Decay Vortex!
      const spin = time * 0.012;
      ctx.fillStyle = "rgba(153, 27, 27, 0.28)";
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, Math.max(28, sz.radius * 0.24) * ellMult, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (let r = 0; r < 6; r++) {
        const ang = spin + (r * Math.PI) / 3;
        const rx = sx + Math.cos(ang) * (sz.radius * 0.65);
        const ry = sz.z + Math.sin(ang) * (sz.radius * 0.16);
        drawRoundedBox(ctx, rx - 6, ry - 12 - ((time * 0.08 + r * 9) % 36), 12, 12, 6, "#dc2626", "#fca5a5", 1.2);
      }
    } else if (sz.kind === "earthquake") {
      // Far Seer Mouse-Targeted Tectonic Fault Crater!
      ctx.fillStyle = "rgba(180, 83, 9, 0.26)";
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, Math.max(30, sz.radius * 0.24), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 2.5;
      for (let c = -2; c <= 2; c++) {
        ctx.beginPath();
        ctx.moveTo(sx + c * 52 - 18, sz.z - 10);
        ctx.lineTo(sx + c * 52 + 4, sz.z + 2);
        ctx.lineTo(sx + c * 52 + 22, sz.z + 11);
        ctx.stroke();
      }
    } else if (sz.kind === "holy_pillar") {
      // Paladin / Celestial Sky Light Pillar!
      const alpha = Math.min(0.78, (sz.timer / 28) * 0.78);
      ctx.fillStyle = `rgba(253, 224, 71, ${alpha.toFixed(2)})`;
      ctx.fillRect(sx - 26, 64, 52, Math.max(40, sz.z - 64));
      ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.85).toFixed(2)})`;
      ctx.fillRect(sx - 10, 64, 20, Math.max(40, sz.z - 64));
    } else if (sz.kind === "sanctuary_ward" || sz.kind === "citadel_gate") {
      // Obwalden Red-White Heraldic Sanctuary Ward / Citadel Gate!
      ctx.fillStyle = sz.kind === "citadel_gate" ? "rgba(220, 38, 38, 0.28)" : "rgba(250, 204, 21, 0.22)";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, Math.max(24, sz.radius * 0.24), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (sz.kind === "citadel_gate") {
        drawRoundedBox(ctx, sx - 44, sz.z - 108, 88, 108, 12, "#dc2626", "#facc15", 3);
        drawRect(ctx, sx - 42, sz.z - 54, 84, 52, "#ffffff");
        drawRoundedBox(ctx, sx - 16, sz.z - 86, 32, 64, 6, "#090d16", "#facc15", 2);
      } else {
        drawRect(ctx, sx - 6, sz.z - 36, 12, 34, "#dc2626");
        drawRect(ctx, sx - 18, sz.z - 34, 36, 10, "#ffffff");
      }
    } else if (sz.kind === "alpine_barrage") {
      // Nidwalden Silver Crossbow Volley Storm!
      ctx.fillStyle = "rgba(220, 38, 38, 0.18)";
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 10; i++) {
        const drop = (time * 0.55 + i * 29) % 190;
        const bx = sx - sz.radius * 0.78 + ((i * 39) % Math.max(40, sz.radius * 1.55));
        const by = sz.z - 190 + drop;
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(bx - 10, by - 22);
        ctx.lineTo(bx + 4, by);
        ctx.stroke();
      }
    } else if (sz.kind === "market_freeze" || sz.kind === "sovereign_vault") {
      // Zug Crypto-Blue Freeze / Sovereign Gold Vault!
      ctx.fillStyle = sz.kind === "sovereign_vault" ? "rgba(250, 204, 21, 0.26)" : "rgba(2, 132, 199, 0.28)";
      ctx.strokeStyle = sz.kind === "sovereign_vault" ? "#fde047" : "#38bdf8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (sz.kind === "sovereign_vault") {
        drawRoundedBox(ctx, sx - 42, sz.z - 72, 84, 68, 8, "#facc15", "#090d16", 3);
        drawRoundedBox(ctx, sx - 20, sz.z - 52, 40, 28, 14, "#0284c7", "#ffffff", 2.5);
      }
    } else if (sz.kind === "acid_flask" || sz.kind === "remedy_mist" || sz.kind === "panacea_nova") {
      // Basel-Landschaft Alchemical Acid / Pharma Remedy / Panacea Nova!
      const isAcid = sz.kind === "acid_flask";
      ctx.fillStyle = isAcid ? "rgba(74, 222, 128, 0.30)" : "rgba(248, 113, 113, 0.25)";
      ctx.strokeStyle = isAcid ? "#22c55e" : "#ffffff";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (let b = 0; b < 7; b++) {
        const rise = (time * 0.22 + b * 19) % 58;
        const bx = sx + Math.sin(time * 0.008 + b * 1.6) * (sz.radius * 0.65);
        ctx.fillStyle = isAcid ? "#86efac" : b % 2 === 0 ? "#ffffff" : "#ef4444";
        ctx.beginPath();
        ctx.arc(bx, sz.z - 6 - rise, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (sz.kind === "rheinfall_deluge" || sz.kind === "reuss_geyser" || sz.kind === "three_river_maelstrom") {
      // Schaffhausen Rheinfall & Aargau Three-River Hydro Zones!
      ctx.fillStyle = "rgba(14, 165, 233, 0.28)";
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const cols = sz.kind === "reuss_geyser" ? 3 : 5;
      for (let g = 0; g < cols; g++) {
        const gx = sx + (g - (cols - 1) / 2) * (sz.radius * 0.45);
        const gh = 78 + Math.sin(time * 0.025 + g) * 26;
        ctx.fillStyle = "rgba(186, 230, 253, 0.72)";
        ctx.fillRect(gx - 12, sz.z - gh, 24, gh);
        if (sz.kind === "three_river_maelstrom" && g < 3) {
          const ang = time * 0.015 + g * 2.1;
          drawStar5(ctx, sx + Math.cos(ang) * (sz.radius * 0.62), sz.z - 26 + Math.sin(ang) * 14, 10, "#ffffff");
        }
      }
    } else if (sz.kind === "alpine_yodel" || sz.kind === "edelweiss_trap" || sz.kind === "santis_avalanche") {
      // Appenzell Yodel Rings / Edelweiss Snare / Säntis Avalanche!
      const ringR = sz.kind === "alpine_yodel" ? (sz.radius * ((time * 0.008) % 1)) : sz.radius;
      ctx.fillStyle = sz.kind === "santis_avalanche" ? "rgba(224, 242, 254, 0.34)" : "rgba(74, 222, 128, 0.20)";
      ctx.strokeStyle = sz.kind === "alpine_yodel" ? "#38bdf8" : "#ffffff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, Math.max(18, ringR), Math.max(12, ringR * 0.26), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      if (sz.kind === "santis_avalanche") {
        for (let k = 0; k < 8; k++) {
          const drop = (time * 0.42 + k * 27) % 170;
          const ax = sx - sz.radius * 0.75 + ((k * 43) % Math.max(40, sz.radius * 1.5));
          ctx.fillStyle = "#f8fafc";
          ctx.beginPath();
          ctx.arc(ax, sz.z - 170 + drop, 11 + (k % 3) * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (sz.kind === "alpine_cataclysm") {
      // Graubünden Tri-League Cataclysm (Black Rock + Blue Frost + Gold Lightning)!
      ctx.fillStyle = "rgba(2, 132, 199, 0.26)";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, 30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const lx = sx - sz.radius * 0.6 + i * (sz.radius * 0.4);
        ctx.strokeStyle = i % 2 === 0 ? "#fde047" : "#38bdf8";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(lx, 70);
        ctx.lineTo(lx + 10, sz.z * 0.55);
        ctx.lineTo(lx - 8, sz.z);
        ctx.stroke();
      }
    } else if (sz.kind === "chrono_slow" || sz.kind === "grand_tourbillon") {
      // Neuchâtel Horology Golden Swiss Watch Dial & Tourbillon Gears!
      ctx.fillStyle = sz.kind === "grand_tourbillon" ? "rgba(250, 204, 21, 0.24)" : "rgba(21, 128, 61, 0.22)";
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(sx, sz.z, sz.radius, Math.max(26, sz.radius * 0.28), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Rotating Clock Hands
      const hAng = time * 0.004;
      const mAng = time * 0.025;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sx, sz.z);
      ctx.lineTo(sx + Math.cos(hAng) * sz.radius * 0.52, sz.z + Math.sin(hAng) * sz.radius * 0.14);
      ctx.moveTo(sx, sz.z);
      ctx.lineTo(sx + Math.cos(mAng) * sz.radius * 0.82, sz.z + Math.sin(mAng) * sz.radius * 0.22);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSkillProjectile(ctx, orb, camX, time) {
    const ox = orb.x - camX;
    const oy = orb.z - (orb.y || 42);
    if (ox < -80 || ox > 1360) return;

    const dir = Math.sign(orb.vx || 1) || 1;
    ctx.save();
    ctx.translate(ox, oy);
    if (orb.visualKind === "plant_pea" || orb.visualKind === "frost_pea") {
      // 🌱 植物大战僵尸: Classic Round Bouncy Green Pea / Icy Frost Pea Projectile!
      const isIce = orb.visualKind === "frost_pea";
      ctx.fillStyle = isIce ? "rgba(56, 189, 248, 0.35)" : "rgba(74, 222, 128, 0.32)";
      ctx.beginPath();
      ctx.arc(-4 * dir, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isIce ? "#38bdf8" : "#22c55e";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isIce ? "#e0f2fe" : "#bbf7d0";
      ctx.beginPath();
      ctx.arc(-2.5, -3, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (orb.visualKind === "storm_bolt") {
      ctx.rotate(time * 0.035 * dir);
      drawRect(ctx, -3, -12, 6, 26, "#78350f");
      drawRoundedBox(ctx, -14, -18, 28, 14, 3, "#93c5fd", "#ffffff", 2);
    } else if (orb.visualKind === "quill_venom") {
      // 🦔 Quillbeast Banded Venom-Tipped Spine Quill!
      const qAng = Math.atan2(orb.vz || 0, orb.vx || dir);
      ctx.rotate(qAng);
      drawRoundedBox(ctx, -14, -2.5, 24, 5, 2, "#fef3c7", "#090d16", 1.2);
      drawRect(ctx, -6, -2, 6, 4, "#78350f");
      ctx.fillStyle = "#4ade80";
      ctx.beginPath();
      ctx.moveTo(8, -4.5);
      ctx.lineTo(19, 0);
      ctx.lineTo(8, 4.5);
      ctx.closePath();
      ctx.fill();
    } else if (orb.visualKind === "hawk_lightning") {
      // 🦅 War Hawk Crackling Sky-Thunderbolt!
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-dir * 18, -8);
      ctx.lineTo(-dir * 4, 2);
      ctx.lineTo(dir * 4, -4);
      ctx.lineTo(dir * 16, 5);
      ctx.stroke();
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 2.4;
      ctx.stroke();
    } else if (orb.visualKind === "tennis_ace") {
      // Blistering Golden-Green Roger Federer Tennis Ace Volley!
      ctx.strokeStyle = "rgba(250, 204, 21, 0.78)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-dir * 26, 0);
      ctx.lineTo(0, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = "#bef264";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();
    } else if (orb.visualKind === "hero_arrow") {
      // 🏹 Crisp Swiss Alpine Hunting Arrow (弓箭): Glinting Steel Broadhead, Wooden Shaft, Swiss Feathered Fletching & Wind Contrail!
      const ang = Math.atan2((orb.vz || 0) * 0.45, orb.vx || dir);
      ctx.rotate(ang);
      const isPower = Boolean(orb.isPowerShot || orb.pierce);
      // Luminous wind / starlight flight contrail behind the arrow
      const trGrad = ctx.createLinearGradient(-46, 0, 14, 0);
      trGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
      trGrad.addColorStop(0.55, orb.trailColor || "rgba(254, 240, 138, 0.52)");
      trGrad.addColorStop(1, "rgba(255, 255, 255, 0.88)");
      ctx.strokeStyle = trGrad;
      ctx.lineWidth = isPower ? 6.5 : 3.8;
      ctx.beginPath();
      ctx.moveTo(isPower ? -52 : -38, 0);
      ctx.lineTo(14, 0);
      ctx.stroke();
      // Sleek wooden / silver arrow shaft
      drawRoundedBox(ctx, -24, -1.8, 38, 3.6, 1.4, "#fef3c7", "#090d16", 1.0);
      // Red-and-White Feathered Fletching at the tail
      ctx.fillStyle = orb.trailColor || "#dc2626";
      ctx.beginPath();
      ctx.moveTo(-26, -1.5);
      ctx.lineTo(-17, -7.5);
      ctx.lineTo(-12, -1.5);
      ctx.moveTo(-26, 1.5);
      ctx.lineTo(-17, 7.5);
      ctx.lineTo(-12, 1.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-21, -2.5, 4, 5);
      // Razor-Sharp Glinting Steel Broadhead Tip!
      ctx.fillStyle = isPower ? "#fde047" : (orb.color || "#f8fafc");
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(12, isPower ? -7.5 : -5.5);
      ctx.lineTo(isPower ? 29 : 25, 0);
      ctx.lineTo(12, isPower ? 7.5 : 5.5);
      ctx.lineTo(15, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (orb.visualKind === "hero_frost_bolt") {
      // ❄️ Faceted Alpine Glacial Ice Lance!
      const ang = Math.atan2((orb.vz || 0) * 0.45, orb.vx || dir);
      ctx.rotate(ang);
      ctx.fillStyle = "rgba(56, 189, 248, 0.34)";
      ctx.beginPath();
      ctx.ellipse(-10, 0, 26, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = orb.color || "#38bdf8";
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-20, 0);
      ctx.lineTo(2, -7.5);
      ctx.lineTo(24, 0);
      ctx.lineTo(2, 7.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(8, 0, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (orb.visualKind === "hero_fire_bolt") {
      // 🔥 Blazing Baroque Fireball Orb!
      const ang = Math.atan2((orb.vz || 0) * 0.45, orb.vx || dir);
      ctx.rotate(ang);
      ctx.fillStyle = "rgba(249, 115, 22, 0.45)";
      ctx.beginPath();
      ctx.moveTo(-34, 0);
      ctx.quadraticCurveTo(-8, -14, 14, 0);
      ctx.quadraticCurveTo(-8, 14, -34, 0);
      ctx.fill();
      ctx.fillStyle = "#f97316";
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(4, 0, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(7, 0, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (orb.visualKind === "hero_arcane_bolt" || orb.visualKind === "hero_gold_bolt" || orb.visualKind === "hero_nature_bolt") {
      // ✨ Swirling Arcane / Gold / Emerald Nature Magic Bolt!
      ctx.rotate(time * 0.03 * dir);
      const mainC = orb.color || "#38bdf8";
      const trailC = orb.trailColor || "#fde047";
      ctx.fillStyle = mainC;
      ctx.strokeStyle = trailC;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        const r = k % 2 === 0 ? 13 : 6;
        if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (orb.visualKind === "hero_lightning_bolt") {
      // ⚡ Crackling Thunder-Wolf Lightning Orb!
      ctx.scale(dir, 1);
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(-24, -4);
      ctx.lineTo(-9, 4);
      ctx.lineTo(2, -5);
      ctx.lineTo(18, 2);
      ctx.stroke();
      ctx.fillStyle = orb.color || "#4ade80";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(10, 0, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (orb.visualKind === "hero_alch_bolt") {
      // 🧪 Spinning Red-Stab Alchemical Potion Flask!
      ctx.rotate(time * 0.045 * dir);
      ctx.fillStyle = orb.color || "#ef4444";
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 3, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawRoundedBox(ctx, -3.5, -10, 7, 7, 1.5, "#cbd5e1", "#090d16", 1.2);
      ctx.fillStyle = orb.trailColor || "#4ade80";
      ctx.beginPath();
      ctx.arc(-2, 4, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (orb.visualKind === "hero_spirit_bolt") {
      // 🪶 Pilgrim Shaman Spirit Dart!
      const ang = Math.atan2((orb.vz || 0) * 0.45, orb.vx || dir);
      ctx.rotate(ang);
      ctx.strokeStyle = orb.trailColor || "#ef4444";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-28, Math.sin(time * 0.05) * 4);
      ctx.lineTo(8, 0);
      ctx.stroke();
      ctx.fillStyle = orb.color || "#fbbf24";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-6, -5.5);
      ctx.lineTo(20, 0);
      ctx.lineTo(-6, 5.5);
      ctx.lineTo(-1, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (orb.visualKind === "hero_chrono_disc") {
      // ⚙️ Swiss Watchmaker Spinning Golden Chrono-Gear Blade!
      ctx.rotate(time * 0.06 * dir);
      ctx.fillStyle = orb.color || "#facc15";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let k = 0; k < 12; k++) {
        const a = (k * Math.PI) / 6;
        const r = k % 2 === 0 ? 13.5 : 9;
        if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = orb.trailColor || "#16a34a";
      ctx.beginPath();
      ctx.arc(0, 0, 4.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (orb.visualKind === "arrow") {
      ctx.scale(dir, 1);
      drawRect(ctx, -20, -2, 34, 4, "#fde047");
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(14, -7);
      ctx.lineTo(26, 0);
      ctx.lineTo(14, 7);
      ctx.closePath();
      ctx.fill();
      drawRect(ctx, -24, -5, 8, 10, "#ef4444");
    } else if (orb.visualKind === "dagger" || orb.visualKind === "glaive") {
      ctx.rotate(time * 0.04);
      const col = orb.visualKind === "glaive" ? "#22c55e" : "#e2e8f0";
      ctx.strokeStyle = col;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, orb.visualKind === "glaive" ? 13 : 9, 0, Math.PI * 1.4);
      ctx.stroke();
    } else if (orb.visualKind === "bats") {
      const flap = Math.sin(time * 0.04 + orb.id) * 9;
      ctx.fillStyle = "#581c87";
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-16, -12 + flap);
      ctx.lineTo(-8, 4);
      ctx.lineTo(0, 2);
      ctx.lineTo(16, -12 + flap);
      ctx.lineTo(8, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (orb.visualKind === "jet_bullet") {
      ctx.scale(dir, 1);
      drawRoundedBox(ctx, -20, -5, 36, 4, 2, "#fde047", "#f97316", 1);
      drawRoundedBox(ctx, -14, 2, 32, 4, 2, "#fef08a", "#f97316", 1);
    } else if (orb.visualKind === "jet_missile") {
      ctx.scale(dir, 1);
      // Orange Rocket Exhaust Plume + White Swiss Air-to-Air Missile Body!
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(-20, -4);
      ctx.lineTo(-36 - Math.abs(Math.sin(time * 0.08)) * 10, 0);
      ctx.lineTo(-20, 4);
      ctx.closePath();
      ctx.fill();
      drawRoundedBox(ctx, -20, -4.5, 34, 9, 3, "#ffffff", "#090d16", 1.5);
      drawRect(ctx, 10, -4, 8, 8, "#dc2626");
      drawRect(ctx, -6, -3, 6, 6, "#dc2626");
    } else if (orb.visualKind === "tank_shell") {
      // High-Velocity 120mm Swiss Panzer 87 APFSDS / HE Cannon Shell!
      ctx.scale(dir, 1);
      ctx.fillStyle = "rgba(249, 115, 22, 0.88)";
      ctx.beginPath();
      ctx.moveTo(-18, -7);
      ctx.lineTo(-42 - Math.abs(Math.sin(time * 0.09)) * 12, 0);
      ctx.lineTo(-18, 7);
      ctx.closePath();
      ctx.fill();
      drawRoundedBox(ctx, -16, -6, 30, 12, 5, "#fde047", "#090d16", 2);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(10, -5);
      ctx.lineTo(24, 0);
      ctx.lineTo(10, 5);
      ctx.closePath();
      ctx.fill();
    } else if (orb.visualKind === "tank_mg") {
      ctx.scale(dir, 1);
      drawRoundedBox(ctx, -16, -2.5, 30, 5, 2, "#fde047", "#f97316", 1);
    } else if (orb.visualKind === "shockwave") {
      ctx.scale(dir, 1);
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(-8, 4, 24, -0.9, 0.9);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    } else if (orb.visualKind === "heraldic_key") {
      // Obwalden Spinning Counterchanged Red-White Key!
      ctx.rotate(time * 0.03 * dir);
      drawRoundedBox(ctx, -16, -4, 26, 8, 3, "#dc2626", "#ffffff", 1.8);
      drawRect(ctx, 4, -10, 8, 20, "#ffffff");
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(-18, 0, 7, 0, Math.PI * 2);
      ctx.stroke();
    } else if (orb.visualKind === "twin_bolt") {
      // Nidwalden Silver Double-Bitted Crossbow Bolt!
      ctx.scale(dir, 1);
      drawRoundedBox(ctx, -20, -3, 36, 6, 2, "#f8fafc", "#dc2626", 1.5);
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.moveTo(14, -7);
      ctx.lineTo(27, 0);
      ctx.lineTo(14, 7);
      ctx.closePath();
      ctx.fill();
    } else if (orb.visualKind === "gold_bullion") {
      // Zug Spinning Swiss Gold Bullion Bar!
      ctx.rotate(time * 0.038 * dir);
      drawRoundedBox(ctx, -14, -7, 28, 14, 3, "#facc15", "#ffffff", 2);
      drawRect(ctx, -8, -3, 16, 6, "#ca8a04");
    } else if (orb.visualKind === "rhine_wave") {
      // Schaffhausen Foaming Rheinfall Torrent Crest!
      ctx.scale(dir, 1);
      ctx.strokeStyle = "#0284c7";
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(-8, 4, 26, -0.95, 0.95);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3.5;
      ctx.stroke();
    } else if (orb.visualKind === "tri_orb") {
      // Graubünden Tri-League Elemental Orb!
      ctx.fillStyle = orb.color || "#0284c7";
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (orb.visualKind === "lion_claw") {
      // Thurgau Golden Twin Lion Claw Wave!
      ctx.scale(dir, 1);
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(-10, -4, 22, -0.8, 0.8);
      ctx.stroke();
      ctx.strokeStyle = "#16a34a";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(-4, 6, 20, -0.75, 0.75);
      ctx.stroke();
    } else if (orb.visualKind === "chrono_gear") {
      // Neuchâtel Spinning Golden Horology Gear!
      ctx.rotate(time * 0.04);
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.stroke();
      drawRect(ctx, -16, -2, 32, 4, "#fde047");
      drawRect(ctx, -2, -16, 4, 32, "#fde047");
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(168, 85, 247, 0.72)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
      ctx.fillStyle = orb.color || "#4ade80";
      ctx.fill();
    }
    ctx.restore();
  }

  // --- MODERN URBAN EMERGENCY MEDICAL RECOVERY EFFECT (PARAMEDIC PULSE RING & HOSPITAL RECOVERY!) ---
  function drawResurrectionCeremony(ctx, p, camX, time) {
    if (!p || (p.resurrectTimer || 0) <= 0) return;
    const maxT = p.resurrectMaxTimer || 600;
    const progress = Math.max(0, Math.min(1, 1 - p.resurrectTimer / maxT));
    const sx = p.x - camX;
    const groundY = p.z - (p.supportY || 0);
    const pulse = Math.sin(time * 0.012) * 5;

    ctx.save();

    // 1. Modern Emergency Medical / Paramedic Recovery Ring on the Pavement
    const outerR = 64 + pulse;
    ctx.fillStyle = "rgba(34, 197, 94, 0.20)";
    ctx.beginPath();
    ctx.ellipse(sx, groundY, outerR, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(sx, groundY, 42 - pulse * 0.5, 12, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Soft rising emerald-cyan vitals beacon
    const beamAlpha = progress < 0.15 ? progress / 0.15 : progress > 0.92 ? (1 - progress) / 0.08 + 0.35 : 0.72;
    const outerBeamW = 76 + Math.sin(time * 0.016) * 8;
    ctx.fillStyle = `rgba(56, 189, 248, ${(0.14 * Math.min(1, beamAlpha)).toFixed(3)})`;
    ctx.fillRect(sx - outerBeamW / 2, Math.max(0, groundY - 260), outerBeamW, 266);

    // Rising Medical Cross (+) Healing Motes
    for (let m = 0; m < 6; m++) {
      const cycle = ((time * 0.0018 + m * 0.166) % 1);
      const mx = sx + Math.sin(time * 0.008 + m * 1.4) * 34;
      const my = groundY - cycle * 190;
      ctx.fillStyle = m % 2 === 0 ? "#4ade80" : "#ffffff";
      ctx.fillRect(mx - 4, my - 1.5, 8, 3);
      ctx.fillRect(mx - 1.5, my - 4, 3, 8);
    }

    // 5. Overhead World Countdown Badge Above Player!
    const remSec = (p.resurrectTimer / 60).toFixed(1);
    const bodyY = groundY - 40;
    const badgeY = Math.max(92, bodyY - 108);
    drawRoundedBox(ctx, sx - 58, badgeY - 22, 116, 26, 8, "rgba(15, 23, 42, 0.92)", "#fde047", 2);
    drawCrispText(ctx, `⚱️ ${remSec}s`, sx, badgeY - 4, {
      size: 14,
      align: "center",
      family: FONT_MONO,
      color: "#fde047",
      outline: null
    });

    ctx.restore();
  }

  function drawResurrectionOverlayBanner(ctx, p, time) {
    if (!p || (p.resurrectTimer || 0) <= 0) return;
    const t = window.ZCR.t || ((k) => k);
    const maxT = p.resurrectMaxTimer || 600;
    const progress = Math.max(0, Math.min(1, 1 - p.resurrectTimer / maxT));
    const remSec = (p.resurrectTimer / 60).toFixed(1);
    const pct = Math.round(progress * 100);

    // Subtle dramatic golden-twilight frame around the screen so player immediately notices resurrection!
    ctx.save();
    ctx.strokeStyle = `rgba(250, 204, 21, ${(0.45 + Math.sin(time * 0.012) * 0.2).toFixed(3)})`;
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 68, 1272, 648);

    // Center-Top Altar of Heroes Ceremony Banner + 10-Second Progress Bar (clear of top HUD buttons!)
    const bx = 230;
    const by = 148;
    const bw = 820;
    const bh = 104;
    drawRoundedBox(ctx, bx, by, bw, bh, 14, "rgba(15, 23, 42, 0.94)", "#fde047", 3);
    drawRoundedBox(ctx, bx + 4, by + 4, bw - 8, 38, 10, "#7f1d1d");

    drawCrispText(ctx, t("resurrectBannerTitle", { sec: remSec }), bx + bw / 2, by + 29, {
      size: 18.5,
      align: "center",
      color: "#fde047"
    });

    const activeZ = window.ZCR && window.ZCR.getActiveZone ? window.ZCR.getActiveZone() : null;
    const fmtRes = (v) => (window.ZCR && window.ZCR.formatLocalMoney ? window.ZCR.formatLocalMoney(v, activeZ) : `CHF ${v}`);
    const subText = p.resurrectFree
      ? t("resurrectBannerSubFree")
      : t("resurrectBannerSubPaid", { cost: fmtRes(p.resurrectCost || 0), chf: fmtRes(p.chf) });
    drawCrispText(ctx, subText, bx + bw / 2, by + 63, {
      size: 14,
      align: "center",
      family: FONT_MONO,
      color: "#f8fafc",
      outline: null
    });

    // Animated Golden Recharge Bar (0% -> 100% over 10.0 seconds)
    const barX = bx + 36;
    const barY = by + 76;
    const barW = bw - 72;
    drawRoundedBox(ctx, barX, barY, barW, 20, 8, "#090d16", "#facc15", 1.8);
    const fillW = Math.max(10, Math.round((barW - 4) * progress));
    drawRoundedBox(ctx, barX + 2, barY + 2, fillW, 16, 6, progress > 0.8 ? "#4ade80" : "#eab308");
    drawCrispText(ctx, `${pct}%`, bx + bw / 2, barY + 15, {
      size: 12,
      align: "center",
      family: FONT_MONO,
      color: "#ffffff"
    });
    ctx.restore();
  }

  // --- HERO LEVEL-UP ASCENSION CEREMONY (GOLDEN SKY PILLAR, SHOCKWAVES, WINGS, RISING STARS & OVERHEAD CREST!) ---
  function drawLevelUpCeremony(ctx, p, camX, time) {
    if (!p || (p.levelUpTimer || 0) <= 0 || (p.resurrectTimer || 0) > 0) return;
    const maxT = p.levelUpMaxTimer || 210;
    const progress = Math.max(0, Math.min(1, 1 - p.levelUpTimer / maxT));
    const fadeIn = Math.min(1, progress / 0.08);
    const fadeOut = progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.28) : 1;
    const env = fadeIn * fadeOut;
    if (env <= 0.01) return;

    const sx = p.x - camX;
    const groundY = p.z - (p.supportY || 0);
    const bodyY = p.z - (p.y || 0);
    const pulse = Math.sin(time * 0.018) * 5;

    ctx.save();

    // 1. Two Staggered Expanding Golden Shockwave Rings Rippling Across the Street!
    for (let ringIdx = 0; ringIdx < 2; ringIdx++) {
      const rp = Math.max(0, Math.min(1, (progress - ringIdx * 0.14) / 0.55));
      if (rp > 0 && rp < 1) {
        const ringR = 26 + rp * 155;
        const ringAlpha = (1 - rp) * 0.85 * fadeOut;
        ctx.strokeStyle = ringIdx === 0 ? `rgba(253, 224, 71, ${ringAlpha.toFixed(3)})` : `rgba(255, 255, 255, ${(ringAlpha * 0.9).toFixed(3)})`;
        ctx.lineWidth = (1 - rp) * 5 + 1.5;
        ctx.beginPath();
        ctx.ellipse(sx, groundY, ringR, ringR * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 2. Sacred Golden-Cyan Ground Ascension Rune Circle under Hero's Feet!
    const discR = 66 + pulse;
    ctx.fillStyle = `rgba(250, 204, 21, ${(0.26 * env).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(sx, groundY, discR, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(253, 224, 71, ${(0.95 * env).toFixed(3)})`;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.strokeStyle = `rgba(255, 255, 255, ${(0.85 * env).toFixed(3)})`;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(sx, groundY, 42 - pulse * 0.4, 12, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 8 Rotating Golden & Cyan Ascension Runes Around the Ground Circle
    ctx.globalAlpha = env;
    for (let i = 0; i < 8; i++) {
      const ang = time * 0.0055 + (i * Math.PI) / 4;
      const rx = sx + Math.cos(ang) * 56;
      const ry = groundY + Math.sin(ang) * 15;
      drawRoundedBox(ctx, rx - 4, ry - 4, 8, 8, 2, i % 2 === 0 ? "#fde047" : "#38bdf8", "#ffffff", 1.1);
    }
    ctx.globalAlpha = 1;

    // 3. Towering Celestial Golden Pillar of Light Dropping from the Sky!
    const outerBeamW = (114 + Math.sin(time * 0.022) * 10) * (0.75 + 0.25 * fadeIn);
    const innerBeamW = (52 + Math.cos(time * 0.026) * 6) * (0.75 + 0.25 * fadeIn);
    const beamGrad = ctx.createLinearGradient(0, 0, 0, groundY + 10);
    beamGrad.addColorStop(0, `rgba(254, 249, 195, ${(0.08 * env).toFixed(3)})`);
    beamGrad.addColorStop(0.55, `rgba(250, 204, 21, ${(0.28 * env).toFixed(3)})`);
    beamGrad.addColorStop(1, `rgba(253, 224, 71, ${(0.44 * env).toFixed(3)})`);
    ctx.fillStyle = beamGrad;
    ctx.fillRect(sx - outerBeamW / 2, 0, outerBeamW, groundY + 6);

    ctx.fillStyle = `rgba(254, 249, 195, ${(0.38 * env).toFixed(3)})`;
    ctx.fillRect(sx - innerBeamW / 2, 0, innerBeamW, groundY + 4);

    // Dazzling initial white core lightning-flash bolt on first 0.55s!
    if (progress < 0.22) {
      const flashA = 1 - progress / 0.22;
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.72 * flashA).toFixed(3)})`;
      ctx.fillRect(sx - 12, 0, 24, groundY + 4);
    }

    // 4. Radiant Sunburst Halo & Unfurling Golden Ascension Wings Behind Hero!
    const wingCenterY = bodyY - 46;
    ctx.save();
    ctx.translate(sx, wingCenterY);
    ctx.globalAlpha = 0.45 * env;
    for (let r = 0; r < 10; r++) {
      const rayA = time * 0.0025 + (r * Math.PI * 2) / 10;
      ctx.fillStyle = r % 2 === 0 ? "#fde047" : "#ffffff";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(rayA - 0.07) * 76, Math.sin(rayA - 0.07) * 76);
      ctx.lineTo(Math.cos(rayA + 0.07) * 76, Math.sin(rayA + 0.07) * 76);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    const wingSpread = (58 + Math.sin(time * 0.02) * 8) * Math.min(1, progress / 0.16);
    ctx.fillStyle = `rgba(253, 224, 71, ${(0.62 * env).toFixed(3)})`;
    ctx.strokeStyle = `rgba(255, 255, 255, ${(0.92 * env).toFixed(3)})`;
    ctx.lineWidth = 2;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sx, wingCenterY + 6);
      ctx.quadraticCurveTo(sx + side * (wingSpread * 0.65), wingCenterY - 46, sx + side * wingSpread, wingCenterY - 20);
      ctx.quadraticCurveTo(sx + side * (wingSpread * 0.72), wingCenterY + 12, sx, wingCenterY + 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 5. 12 Spiraling Rising Golden Stars & Cyan Energy Motes Ascending the Pillar!
    ctx.globalAlpha = env;
    for (let m = 0; m < 12; m++) {
      const cycle = (time * 0.0024 + m * 0.0833) % 1;
      const mx = sx + Math.sin(time * 0.01 + m * 1.3) * (44 - cycle * 16);
      const my = groundY - cycle * 290;
      const sz = 5.5 + (1 - cycle) * 4;
      if (m % 3 === 0) {
        drawStar5(ctx, mx, my, sz, "#fde047");
      } else {
        ctx.fillStyle = m % 2 === 0 ? "#ffffff" : "#38bdf8";
        ctx.beginPath();
        ctx.arc(mx, my, sz * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawLevelUpOverlayBanner(ctx, p, time) {
    if (!p || (p.levelUpTimer || 0) <= 0 || (p.resurrectTimer || 0) > 0) return;
    const maxT = p.levelUpMaxTimer || 210;
    const progress = Math.max(0, Math.min(1, 1 - p.levelUpTimer / maxT));
    const fadeIn = Math.min(1, progress / 0.10);
    const fadeOut = progress > 0.78 ? Math.max(0, 1 - (progress - 0.78) / 0.22) : 1;
    const alpha = fadeIn * fadeOut;
    if (alpha <= 0.01) return;

    const info = p.levelUpInfo || {
      prevLv: Math.max(1, (p.level || 2) - 1),
      newLv: p.level || 2,
      hpGain: 24,
      mpGain: 36,
      statGain: 1,
      unlockedSkill: null
    };
    const lang = window.ZCR && window.ZCR.getLang ? window.ZCR.getLang() : "en";

    ctx.save();

    // 1. Opening Radiant Golden Screen Flash (first 0.45s) + Pulsing Golden Viewport Border!
    if (progress < 0.14) {
      const flash = (1 - progress / 0.14) * 0.24;
      ctx.fillStyle = `rgba(254, 240, 138, ${flash.toFixed(3)})`;
      ctx.fillRect(0, 0, 1280, 720);
    }
    const borderA = (0.48 + Math.sin(time * 0.018) * 0.22) * alpha;
    ctx.strokeStyle = `rgba(250, 204, 21, ${borderA.toFixed(3)})`;
    ctx.lineWidth = 7;
    ctx.strokeRect(4, 68, 1272, 648);

    // 2. Center-Top Animated Slide-In Royal Gold Celebration Crest Banner!
    const slideOff = (1 - fadeIn) * -32 + (1 - fadeOut) * -22;
    const hasSkill = Boolean(info.unlockedSkill);
    const bw = 688;
    const bh = hasSkill ? 114 : 84;
    const bx = Math.round((1280 - bw) / 2);
    const by = Math.round(78 + slideOff);

    ctx.globalAlpha = alpha;
    drawRoundedBox(ctx, bx, by, bw, bh, 14, "rgba(15, 23, 42, 0.95)", "#fde047", 3.2);

    // Gold-Crimson Header Ribbon with Animated Shimmer Sweep
    const ribGrad = ctx.createLinearGradient(bx + 4, by + 4, bx + bw - 4, by + 44);
    ribGrad.addColorStop(0, "#92400e");
    ribGrad.addColorStop(0.5, "#ca8a04");
    ribGrad.addColorStop(1, "#92400e");
    drawRoundedBox(ctx, bx + 4, by + 4, bw - 8, 40, 10, ribGrad);

    const sweepX = bx + 16 + ((time * 0.42) % (bw - 64));
    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    ctx.fillRect(sweepX, by + 6, 44, 36);

    // Pulsing Twin 5-Point Gold Stars Flanking the Title!
    const starR = 11 + Math.sin(time * 0.022) * 2;
    drawStar5(ctx, bx + 34, by + 24, starR, "#fef08a");
    drawStar5(ctx, bx + bw - 34, by + 24, starR, "#fef08a");

    const titleStr =
      lang === "zh"
        ? `★ 英雄升级！   LV.${info.prevLv}  ➜  LV.${info.newLv} ★`
        : lang === "de"
        ? `★ LEVEL UP!   STUFE ${info.prevLv}  ➜  ${info.newLv} ★`
        : `★ LEVEL UP!   LV.${info.prevLv}  ➜  LV.${info.newLv} ★`;
    drawCrispText(ctx, titleStr, bx + bw / 2, by + 31, {
      size: 22,
      align: "center",
      color: "#fef08a"
    });

    // Stat Boost Pill Row
    const statsLine =
      lang === "zh"
        ? `+${info.hpGain} 生命上限  •  +${info.mpGain} 法力上限  •  +${info.statGain} 全属性  •  满血复活状态！`
        : lang === "de"
        ? `+${info.hpGain} MAX HP  •  +${info.mpGain} MAX MP  •  +${info.statGain} ALLE WERTE  •  VOLL HEILUNG!`
        : `+${info.hpGain} MAX HP  •  +${info.mpGain} MAX MP  •  +${info.statGain} ALL STATS  •  FULL HP RESTORED!`;
    drawCrispText(ctx, statsLine, bx + bw / 2, by + 68, {
      size: 14,
      align: "center",
      family: FONT_MONO,
      color: "#4ade80",
      outline: null
    });

    // Optional Glowing New Skill Unlocked Ribbon!
    if (hasSkill) {
      drawRoundedBox(ctx, bx + 28, by + 78, bw - 56, 28, 7, "#064e3b", "#38bdf8", 1.8);
      const skBanner =
        lang === "zh"
          ? `⚡ 解锁新英雄技能：${info.unlockedSkill}`
          : lang === "de"
          ? `⚡ NEUE HELDEN-FÄHIGKEIT: ${info.unlockedSkill}`
          : `⚡ NEW HERO SKILL UNLOCKED: ${info.unlockedSkill}`;
      drawCrispText(ctx, skBanner, bx + bw / 2, by + 97, {
        size: 13.5,
        align: "center",
        color: "#7dd3fc",
        outline: null
      });
    }

    ctx.restore();
  }

  // --- VISIBLE OVERHEAD FREEZE / STUN / ROOT / CHILL / DIZZY / POISON COUNTDOWN TIMER FOR PLAYER! ---
  function drawPlayerStatusTimerBadge(ctx, p, camX, time) {
    if (!p || (p.resurrectTimer || 0) > 0) return;
    const tFn = window.ZCR.t || ((k) => k);

    let activeTicks = 0;
    let maxTicks = 120;
    let label = "";
    let barCol = "#38bdf8";
    let bgCol = "rgba(12, 74, 110, 0.94)";
    let isIce = false;

    if ((p.dizzyTimer || 0) > 0) {
      activeTicks = p.dizzyTimer;
      maxTicks = 180;
      label = tFn("statusDizzyTimer", { sec: (activeTicks / 60).toFixed(1) });
      barCol = "#f472b6";
      bgCol = "rgba(80, 7, 36, 0.94)";
    } else if ((p.stunTimer || 0) > 0) {
      activeTicks = p.stunTimer;
      maxTicks = 60;
      label = tFn("statusStunTimer", { sec: (activeTicks / 60).toFixed(1) });
      barCol = "#fde047";
      bgCol = "rgba(30, 41, 59, 0.94)";
      isIce = true;
    } else if ((p.rootTimer || 0) > 0) {
      activeTicks = p.rootTimer;
      maxTicks = 70;
      label = tFn("statusRootTimer", { sec: (activeTicks / 60).toFixed(1) });
      barCol = "#4ade80";
      bgCol = "rgba(6, 78, 59, 0.94)";
    } else if ((p.slowTimer || 0) > 0 && (p.poisonTimer || 0) <= 0) {
      activeTicks = p.slowTimer;
      maxTicks = 120;
      label = tFn("statusFrozenTimer", { sec: (activeTicks / 60).toFixed(1) });
      barCol = "#38bdf8";
      bgCol = "rgba(12, 74, 110, 0.95)";
      isIce = true;
    } else if ((p.poisonTimer || 0) > 0) {
      activeTicks = p.poisonTimer;
      maxTicks = 390;
      label = tFn("statusPoisonTimer", { sec: (activeTicks / 60).toFixed(1) });
      barCol = "#a3e635";
      bgCol = "rgba(20, 83, 45, 0.94)";
    }

    if (activeTicks <= 0) return;

    const sx = p.x - camX;
    const sy = p.z - (p.y || 0);

    ctx.save();
    if (isIce) {
      // Translucent Cyan Ice-Crystal Shards Around Frozen / Frost-Chilled Character (even in water or hydroflying)!
      ctx.fillStyle = "rgba(56, 189, 248, 0.34)";
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 2;
      for (const ixOff of [-18, -6, 6, 18]) {
        const ih = 26 + (Math.abs(ixOff) === 6 ? 12 : 0);
        ctx.beginPath();
        ctx.moveTo(sx + ixOff - 7, sy - 4);
        ctx.lineTo(sx + ixOff, sy - 4 - ih);
        ctx.lineTo(sx + ixOff + 7, sy - 4);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if ((p.rootTimer || 0) > 0) {
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 3;
      for (let rv = -16; rv <= 16; rv += 10) {
        ctx.beginPath();
        ctx.moveTo(sx + rv, sy);
        ctx.quadraticCurveTo(sx + rv + Math.sin(time * 0.02 + rv) * 8, sy - 18, sx + rv * 0.6, sy - 32);
        ctx.stroke();
      }
    }

    const badgeY = Math.max(94, sy - (p.inRobot ? 148 : p.isHydroflying ? 112 : 116));
    const bw = 204;
    const bh = 32;
    drawRoundedBox(ctx, sx - bw / 2, badgeY - bh, bw, bh, 8, bgCol, barCol, 2.2);
    drawCrispText(ctx, label, sx, badgeY - 13, {
      size: 12,
      align: "center",
      family: FONT_MONO,
      color: "#ffffff",
      outline: null
    });
    const ratio = Math.max(0.05, Math.min(1, activeTicks / maxTicks));
    drawRect(ctx, sx - bw / 2 + 8, badgeY - 7, bw - 16, 4, "#090d16");
    drawRect(ctx, sx - bw / 2 + 8, badgeY - 7, Math.round((bw - 16) * ratio), 4, barCol);
    ctx.restore();
  }

  function drawParkedMicromobility(ctx, pm, sx, sy, nearPlayer, time = 0) {
    if (!pm) return;
    const onBike = pm.kind === "publibike";
    ctx.save();
    ctx.translate(sx, sy);
    ctx.fillStyle = "rgba(9, 13, 22, 0.28)";
    ctx.beginPath();
    ctx.ellipse(0, -2, 30, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.scale(pm.facing || 1, 1);
    if (onBike) {
      for (const wx of [-24, 24]) {
        ctx.beginPath();
        ctx.arc(wx, -13, 12, 0, Math.PI * 2);
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 3.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(wx, -13, 14, Math.PI * 1.1, Math.PI * 1.9);
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }
      ctx.strokeStyle = "#005bbb";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-24, -13);
      ctx.lineTo(-2, -13);
      ctx.lineTo(-11, -34);
      ctx.moveTo(-2, -13);
      ctx.lineTo(18, -30);
      ctx.lineTo(24, -13);
      ctx.moveTo(18, -30);
      ctx.lineTo(15, -44);
      ctx.stroke();
      drawRoundedBox(ctx, -18, -37, 14, 4.5, 2, "#1e293b");
      drawRoundedBox(ctx, 19, -42, 11, 9, 2, "#005bbb", "#fde047", 1.3);
    } else {
      for (const wx of [-19, 20]) {
        ctx.beginPath();
        ctx.arc(wx, -7, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = "#090d16";
        ctx.fill();
        ctx.strokeStyle = "#2dd4bf";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      drawRoundedBox(ctx, -20, -12, 42, 5.5, 2.5, "#0d9488", "#090d16", 1.4);
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(18, -11);
      ctx.lineTo(14, -44);
      ctx.stroke();
      drawRoundedBox(ctx, 9, -47, 10, 4, 2, "#fb7185", "#090d16", 1);
    }
    ctx.restore();

    const bob = nearPlayer ? Math.sin(time * 0.01) * 3 : 0;
    const maxHp = Math.max(1, pm.maxHp || (onBike ? 65 : 45));
    const curHp = Math.max(1, pm.hp || maxHp);
    drawRoundedBox(
      ctx,
      sx - 68,
      sy - 68 + bob,
      136,
      20,
      6,
      nearPlayer ? "#16a34a" : "rgba(15, 23, 42, 0.88)",
      "#fde047",
      1.5
    );
    drawCrispText(ctx, `${onBike ? "🚲" : "🛴"} [G] RIDE (${curHp}/${maxHp} HP)`, sx, sy - 54 + bob, {
      size: 10,
      align: "center",
      color: "#ffffff",
      outline: null
    });
  }

  function drawSkillTargetReticle(ctx, skillTarget, resolved, player, camX, time = 0) {
    if (!skillTarget || !resolved || !player) return;
    const tFn = window.ZCR.t || ((k) => k);
    const W = 1280;
    const pSx = player.x - camX;
    const pSy = player.z - (player.y || 0) - 36;
    const tx = resolved.worldX - camX;
    const ty = resolved.worldZ - (resolved.landingY || 0);
    const col = skillTarget.color || "#38bdf8";
    const pulse = 1 + Math.sin(time * 0.014) * 0.08;

    ctx.save();

    // 1. Dashed Trajectory Preview Line from Hero to Cursor Reticle
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    if (skillTarget.mode === "blink") {
      const midX = (pSx + tx) * 0.5;
      const midY = Math.min(pSy, ty) - 75;
      ctx.moveTo(pSx, pSy);
      ctx.quadraticCurveTo(midX, midY, tx, ty - 18);
    } else {
      ctx.moveTo(pSx, pSy);
      ctx.lineTo(tx, ty - (skillTarget.mode === "unit" && resolved.lockedEnemy ? 38 : 6));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Mode-Specific Ground / Enemy / Line Reticle
    if (skillTarget.mode === "blink") {
      // Glowing Teleport Destination Portal Rings + Hero Landing Preview!
      ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
      ctx.strokeStyle = col;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(tx, ty, 38 * pulse, 13 * pulse, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(tx, ty, 22, 8, (time * 0.01) % Math.PI, 0, Math.PI * 2);
      ctx.stroke();

      // Translucent Ghost Silhouette at Destination
      drawRoundedBox(ctx, tx - 14, ty - 68, 28, 64, 8, "rgba(125, 211, 252, 0.34)", col, 2);
      const tag = resolved.onPlatform ? "✨ CLICK: TELEPORT TO PLATFORM" : "✨ CLICK: TELEPORT HERE";
      drawRoundedBox(ctx, tx - 98, ty - 96, 196, 22, 6, "#090d16", "#fde047", 1.6);
      drawCrispText(ctx, tag, tx, ty - 81, { size: 10.5, align: "center", color: "#fde047", outline: null });
    } else if (skillTarget.mode === "aoe") {
      const rad = Math.max(60, skillTarget.radius || 120);
      ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
      ctx.strokeStyle = col;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(tx, ty, rad * pulse, Math.max(22, rad * 0.25) * pulse, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Inner Crosshair Ring
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx - 18, ty);
      ctx.lineTo(tx + 18, ty);
      ctx.moveTo(tx, ty - 12);
      ctx.lineTo(tx, ty + 12);
      ctx.stroke();
    } else if (skillTarget.mode === "unit") {
      const le = resolved.lockedEnemy;
      const ux = le ? le.x - camX : tx;
      const uy = le ? le.z - (le.y || 0) - 38 : ty - 28;
      ctx.strokeStyle = le ? "#4ade80" : "#fde047";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(ux, uy, 30 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      const label = le
        ? `🎯 ${le.name || "TARGET"} (Lv.${le.level || 1})`
        : resolved.selfTarget
        ? "💚 SELF HEAL / CAST"
        : "🎯 HOVER ENEMY & CLICK";
      drawRoundedBox(ctx, ux - 86, uy - 54, 172, 22, 6, "#090d16", le ? "#4ade80" : "#fde047", 1.6);
      drawCrispText(ctx, label, ux, uy - 39, {
        size: 10.5,
        align: "center",
        color: le ? "#4ade80" : "#fde047",
        outline: null
      });
    } else if (skillTarget.mode === "line") {
      const dx = resolved.worldX - player.x;
      const dz = resolved.worldZ - player.z;
      const len = Math.max(1, Math.hypot(dx, dz));
      const reach = skillTarget.radius || 320;
      const endX = pSx + (dx / len) * reach;
      const endY = (player.z - 12) + (dz / len) * Math.min(130, reach * 0.45);
      ctx.strokeStyle = col;
      ctx.lineWidth = 10;
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.moveTo(pSx, player.z - 12);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(endX, endY, 14 * pulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 3. Bottom-Center Aiming Instruction Banner (Never overlaps top HUD, Boss Bar, CC Banner, or Gear Pills!)
    const keyNum = (skillTarget.slotIdx || 0) + 1;
    const promptKey =
      skillTarget.mode === "blink"
        ? "aimTeleportPrompt"
        : skillTarget.mode === "aoe"
        ? "aimAoePrompt"
        : skillTarget.mode === "unit"
        ? "aimUnitPrompt"
        : "aimLinePrompt";
    const bannerStr = tFn(promptKey, { skill: skillTarget.name || "SKILL", key: keyNum });
    const bw = Math.min(860, Math.max(480, bannerStr.length * 8.4 + 40));
    drawRoundedBox(ctx, (W - bw) / 2, 668, bw, 34, 9, "rgba(9, 13, 22, 0.95)", "#4ade80", 2.4);
    drawCrispText(ctx, bannerStr, W / 2, 690, {
      size: 13,
      align: "center",
      family: FONT_MONO,
      color: "#4ade80",
      outline: null
    });

    ctx.restore();
  }

  // --- ON-SCREEN PULSING MISSION WAYPOINT COMPASS (GUIDES PLAYER TO STATION, TANK, CONSOLE OR BLAST DOOR!) ---
  function drawMissionWaypointArrow(ctx, waypoint, camX, time) {
    if (!waypoint || !waypoint.label) return;
    const W = 1280;
    const pulse = Math.sin(time * 0.009) * 5;
    let targetScreenX = waypoint.worldX !== null && waypoint.worldX !== undefined ? waypoint.worldX - camX : null;
    const Z = window.ZCR;
    if (targetScreenX !== null && Z && Z.game) {
      const gEnv = Z.game;
      const wz = typeof waypoint.worldZ === "number" ? waypoint.worldZ : (gEnv.player ? gEnv.player.z : 540);
      if (Z.ThreeEngine && Z.ThreeEngine.isAvailable && Z.ThreeEngine.isAvailable() && Z.ThreeEngine.projectWorldToScreen) {
        const pt3 = Z.ThreeEngine.projectWorldToScreen(waypoint.worldX, 46, wz);
        if (pt3 && typeof pt3.sx === "number") {
          targetScreenX = pt3.visible ? pt3.sx : (pt3.sx < W * 0.5 ? -999 : W + 999);
        }
      } else if (Z.projectIso) {
        const isoX = typeof gEnv.isoCamX === "number" ? gEnv.isoCamX : (gEnv.player ? gEnv.player.x : camX + 640);
        const isoZ = typeof gEnv.isoCamZ === "number" ? gEnv.isoCamZ : (gEnv.player ? gEnv.player.z : 556);
        targetScreenX = Z.projectIso(waypoint.worldX, wz, 40, isoX, isoZ).sx;
      }
    }

    ctx.save();
    if (waypoint.edge === "left" || (targetScreenX !== null && targetScreenX < 88)) {
      const bw = Math.min(360, Math.max(195, waypoint.label.length * 7.8 + 42));
      drawRoundedBox(ctx, 16 + Math.max(0, pulse), 166, bw, 34, 10, "rgba(185, 28, 28, 0.92)", "#fde047", 2.4);
      drawCrispText(ctx, `◄ ${waypoint.label}`, 16 + Math.max(0, pulse) + bw / 2, 188, {
        size: 12.5,
        align: "center",
        color: "#fde047",
        outline: null
      });
    } else if (waypoint.edge === "right" || (targetScreenX !== null && targetScreenX > W - 88)) {
      const bw = Math.min(360, Math.max(195, waypoint.label.length * 7.8 + 42));
      const bx = W - 16 - bw - Math.max(0, pulse);
      drawRoundedBox(ctx, bx, 166, bw, 34, 10, "rgba(185, 28, 28, 0.92)", "#fde047", 2.4);
      drawCrispText(ctx, `${waypoint.label} ►`, bx + bw / 2, 188, {
        size: 12.5,
        align: "center",
        color: "#fde047",
        outline: null
      });
    } else if (targetScreenX !== null) {
      // Target is right on screen! Bounce a crisp golden chevron marker cleanly above its 3D world label!
      const clampedX = Math.max(120, Math.min(W - 120, targetScreenX));
      const markerY = 186 + pulse * 0.5;
      ctx.font = `700 11.5px ${FONT_UI}`;
      const bw = Math.min(340, Math.max(170, Math.ceil(ctx.measureText(`▼ ${waypoint.label}`).width) + 28));
      drawRoundedBox(ctx, clampedX - bw / 2, markerY - 26, bw, 26, 8, "rgba(15, 23, 42, 0.92)", "#fde047", 2.0);
      drawCrispText(ctx, `▼ ${waypoint.label}`, clampedX, markerY - 9, {
        size: 11.5,
        align: "center",
        color: "#fde047",
        outline: null,
        maxWidth: bw - 16
      });
    }
    ctx.restore();
  }

  window.ZCR = window.ZCR || {};
  // --- WARCRAFT III / 热血传奇 CORNER TACTICAL MINIMAP RADAR (WITH [0] 3D / CLASSIC CAMERA SWITCHER!) ---
  function drawIso45TacticalMinimap(ctx, zone, gameEnv, time) {
    if (!zone || !gameEnv || !gameEnv.player) return;
    const W = 1280;
    const H = 720;
    const boxW = 216;
    const boxH = 86;
    const bx = W - boxW - 12;
    const by = H - boxH - 12;
    const padX = 8;
    const mapX = bx + padX;
    const mapY = by + 22;
    const mapW = boxW - padX * 2;
    const mapH = boxH - 28;
    const zW = Math.max(1280, zone.width || 2400);
    const zMin = zone.isUnderground ? 280 : 416;
    const zMax = zone.isUnderground ? 920 : 696;
    const toMx = (wx) => mapX + Math.max(2, Math.min(mapW - 2, (wx / zW) * mapW));
    const toMy = (wz) => mapY + Math.max(2, Math.min(mapH - 2, ((wz - zMin) / (zMax - zMin)) * mapH));

    ctx.save();
    // Ornate Dark Obsidian & Gold Warcraft III / Mir-2 Minimap Frame
    drawRoundedBox(ctx, bx, by, boxW, boxH, 9, "rgba(9, 13, 22, 0.86)", "#ca8a04", 2.2);
    drawRoundedBox(ctx, bx + 2, by + 2, boxW - 4, 17, 6, "rgba(30, 41, 59, 0.92)", null, 0);

    const loc = window.ZCR.locText || ((o) => (o && o.en) || "");
    const camLabel = loc({ en: "🧭 TACTICAL MAP", de: "🧭 TAKTIKKARTE", zh: "🧭 战术地图" });
    drawCrispText(ctx, camLabel, bx + boxW / 2, by + 14, {
      size: 10.5,
      align: "center",
      family: FONT_MONO,
      color: "#fde047",
      outline: null
    });

    // Terrain Minimap Fill
    let bgFill = "#334155";
    if (zone.isZombieLawnZone || zone.theme === "swiss_forest" || zone.theme === "heididorf") bgFill = "#14532d";
    else if (zone.isSkiZone) bgFill = "#cbd5e1";
    else if (zone.isTankBattleZone || zone.isBunkerZone) bgFill = "#27272a";
    else if (zone.isAirBaseZone) bgFill = "#0c4a6e";
    drawRoundedBox(ctx, mapX, mapY, mapW, mapH, 4, bgFill, "#475569", 1.2);

    // Subtle 45° Diamond Hatch Inside Minimap
    ctx.save();
    ctx.beginPath();
    ctx.rect(mapX, mapY, mapW, mapH);
    ctx.clip();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    for (let dx = -mapH; dx < mapW + mapH; dx += 16) {
      ctx.beginPath();
      ctx.moveTo(mapX + dx, mapY);
      ctx.lineTo(mapX + dx + mapH, mapY + mapH);
      ctx.moveTo(mapX + dx + mapH, mapY);
      ctx.lineTo(mapX + dx, mapY + mapH);
      ctx.stroke();
    }
    if (zone.isUnderground) {
      // Full 3D Underpass Floorplan Minimap: North Mall Stores + Fare-Gate Line + Dedicated South Rail Wing!
      const uProf = zone.underProfile || {};
      ctx.fillStyle = "rgba(226, 232, 240, 0.24)";
      ctx.fillRect(mapX, mapY, mapW, toMy(600) - mapY);
      if (uProf.hasTracks) {
        const fgY = toMy(602);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(mapX, fgY); ctx.lineTo(mapX + mapW, fgY); ctx.stroke();
        const trY = toMy(796);
        ctx.fillStyle = "#090d16";
        ctx.fillRect(mapX, trY, mapW, mapY + mapH - trY);
        ctx.fillStyle = "#facc15";
        ctx.fillRect(mapX, trY - 1, mapW, 1.5);
      }
    }
    if (zone.hasSwimmableLake) {
      const wy = toMy(zone.waterZStart || (zone.isIndoorPool ? 492 : 536));
      ctx.fillStyle = "rgba(14, 165, 233, 0.55)";
      ctx.fillRect(mapX, wy, mapW, mapY + mapH - wy);
    }

    // Shops (Gold), Transit Stops (Cyan), Vertical Portals (Amber)
    for (const d of zone.doors || []) {
      ctx.fillStyle = "#facc15";
      ctx.fillRect(toMx(d.x) - 2, mapY + 1, 4, 4);
    }
    for (const s of zone.transitStops || []) {
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(toMx(s.x) - 2, mapY + 1, 4, 4);
    }
    for (const vp of gameEnv.verticalPortals || []) {
      ctx.fillStyle = "#fb923c";
      ctx.fillRect(toMx(vp.x) - 2, toMy(vp.z) - 2, 4, 4);
    }

    // Friendly Lawn Plants & Summoned Allies (Emerald/Cyan)
    for (const pl of gameEnv.lawnPlants || []) {
      if (pl.kind === "empty") continue;
      ctx.fillStyle = "#4ade80";
      ctx.fillRect(toMx(pl.x) - 1.5, toMy(pl.z) - 1.5, 3, 3);
    }
    for (const sm of gameEnv.summons || []) {
      ctx.fillStyle = "#22d3ee";
      ctx.beginPath();
      ctx.arc(toMx(sm.x), toMy(sm.z), 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Enemies (Red Dots, Pulsing Gold-Crimson for Bosses)
    for (const en of gameEnv.enemies || []) {
      if (en.state === "ko" || en.hp <= 0) continue;
      const ex = toMx(en.x);
      const ey = toMy(en.z);
      ctx.fillStyle = en.isBoss ? "#facc15" : "#ef4444";
      ctx.beginPath();
      ctx.arc(ex, ey, en.isBoss ? 3.5 : 2.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Active Camera Viewport Box
    const camLeft = mapX + (Math.max(0, gameEnv.camX || 0) / zW) * mapW;
    const camBoxW = Math.min(mapW, (W / zW) * mapW);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(camLeft, mapY + 1, camBoxW, mapH - 2);

    // Player Hero Marker (Glowing Gold Diamond!)
    const px = toMx(gameEnv.player.x);
    const py = toMy(gameEnv.player.z);
    const pulse = 1 + Math.sin(time * 0.012) * 0.22;
    ctx.fillStyle = "#4ade80";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(px, py - 4.5 * pulse);
    ctx.lineTo(px + 4.5 * pulse, py);
    ctx.lineTo(px, py + 4.5 * pulse);
    ctx.lineTo(px - 4.5 * pulse, py);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
    ctx.restore();

    // Save clickable rect on gameEnv so clicking the badge toggles 45° ISO <-> CLASSIC!
    gameEnv._cameraToggleRect = null;
  }

  // --- HARMLESS INVULNERABLE SWISS PEDESTRIANS (STREETS, PARKS, MEADOWS & LAKE SWIMMERS!) ---
  // Strictly civilian atmosphere: NO red HP bar, NO hostile indicator, 100% untargetable & unharmable!
  function drawSwissPedestrian(ctx, ped, camX, time, isNearPlayer) {
    if (!ped) return;
    const sx = ped.x - camX;
    const sy = ped.z;
    const facing = ped.facing >= 0 ? 1 : -1;
    const kind = ped.kind || "commuter";
    const moving = Math.abs(ped.vx || 0) > 0.05 || Math.abs(ped.vz || 0) > 0.05;
    const phase = (time || 0) * (kind === "jogger" ? 0.015 : 0.0085) + (ped.phase || 0);
    const stride = moving ? Math.sin(phase) : 0;
    const bob = moving ? Math.abs(Math.sin(phase)) * (kind === "jogger" ? 3.8 : 2.1) : Math.sin((time || 0) * 0.003 + (ped.phase || 0)) * 0.6;

    ctx.save();
    ctx.translate(sx, sy);

    // 1. PEACEFUL SWISS LAKE SWIMMER (Submerged waist-deep with rippling turquoise water rings & breaststroke arms!)
    if (kind === "swimmer") {
      const ripple = ((time || 0) * 0.0022 + (ped.phase || 0)) % 1;
      const stroke = Math.sin((time || 0) * 0.007 + (ped.phase || 0));
      const bobW = Math.sin((time || 0) * 0.005 + (ped.phase || 0)) * 2.2;

      // Concentric water ripple rings
      ctx.strokeStyle = `rgba(224, 242, 254, ${(0.72 * (1 - ripple)).toFixed(2)})`;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.ellipse(0, 2, 16 + ripple * 22, 6 + ripple * 9, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(186, 230, 253, 0.55)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(-facing * 12, 3, 14, 5.2, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.scale(facing, 1);

      // Torso & shoulders gliding just at the water surface
      drawRoundedBox(ctx, -12, -8 + bobW, 20, 10, 4, ped.shirt || "#0ea5e9", "#0f172a", 1.5);
      // Animated breaststroke / freestyle arm with splash droplet
      ctx.strokeStyle = ped.skin || "#f3c7a6";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(4, -4 + bobW);
      ctx.lineTo(13 + stroke * 7, -5 - Math.max(0, stroke) * 8 + bobW);
      ctx.stroke();
      if (stroke > 0.35) {
        ctx.fillStyle = "rgba(240, 249, 255, 0.85)";
        ctx.beginPath();
        ctx.arc(17 + stroke * 5, -2 + bobW, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      // Head & colorful Swiss swim cap + goggles
      ctx.fillStyle = ped.skin || "#f3c7a6";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(8, -14 + bobW, 8.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ped.accent || "#ef4444";
      ctx.beginPath();
      ctx.arc(8, -16 + bobW, 8.0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Swim goggles
      drawRoundedBox(ctx, 9, -15 + bobW, 6.5, 3.6, 1.5, "#38bdf8", "#0f172a", 1.1);
      // Front water foam wave clipping waist cleanly into the lake
      ctx.fillStyle = "rgba(186, 230, 253, 0.78)";
      ctx.beginPath();
      ctx.ellipse(2, 2, 18, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      // 2. LAND PEDESTRIANS (Commuter, Shopper, Tourist, Jogger, Alpine Hiker, Dog Walker!)
      // Subtle soft ground shadow (NO combat ring!)
      ctx.fillStyle = "rgba(9, 13, 22, 0.28)";
      ctx.beginPath();
      ctx.ellipse(0, 2, 15, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cute trotting Swiss Dog beside Dog Walker!
      if (kind === "dogwalker") {
        const dogOffX = facing * 26;
        const dogBob = moving ? Math.abs(Math.sin(phase * 1.45)) * 2.6 : 0;
        const tailWag = Math.sin((time || 0) * 0.022 + (ped.phase || 0)) * 3.5;
        // Leash from walker's hand to dog collar
        ctx.strokeStyle = "#78350f";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(facing * 9, -31 - bob);
        ctx.quadraticCurveTo(facing * 18, -18, dogOffX - facing * 4, -14 - dogBob);
        ctx.stroke();

        ctx.save();
        ctx.translate(dogOffX, 0);
        ctx.scale(facing, 1);
        ctx.fillStyle = "rgba(9, 13, 22, 0.24)";
        ctx.beginPath();
        ctx.ellipse(0, 2, 10, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Little paws
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-6, -6 - dogBob); ctx.lineTo(-6 - stride * 3.5, 0);
        ctx.moveTo(5, -6 - dogBob); ctx.lineTo(5 + stride * 3.5, 0);
        ctx.stroke();
        // Wagging tail
        ctx.strokeStyle = "#92400e";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-8, -12 - dogBob);
        ctx.lineTo(-14, -17 - dogBob + tailWag * 0.5);
        ctx.stroke();
        // Warm Bernese/Appenzeller brown-white pup body & head
        drawRoundedBox(ctx, -9, -15 - dogBob, 17, 10, 4, "#92400e", "#090d16", 1.3);
        drawRoundedBox(ctx, 2, -13 - dogBob, 6, 6, 2, "#f8fafc", null, 0);
        drawRoundedBox(ctx, 5, -21 - dogBob, 9, 8.5, 3.5, "#78350f", "#090d16", 1.3);
        // Cute floppy ear & red Swiss collar
        drawRect(ctx, 4, -15 - dogBob, 4, 2.2, "#dc2626");
        drawRoundedBox(ctx, 6, -19 - dogBob, 3, 5, 1.5, "#451a03", null, 0);
        ctx.fillStyle = "#090d16";
        ctx.beginPath();
        ctx.arc(11.5, -18 - dogBob, 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.scale(facing, 1);

      const legSwing = stride * (kind === "jogger" ? 9.5 : 6.2);
      const armSwing = -stride * (kind === "jogger" ? 8.5 : 5.2);
      const pantsCol = ped.pants || "#1e293b";
      const shirtCol = ped.shirt || "#2563eb";
      const skinCol = ped.skin || "#f3c7a6";
      const hairCol = ped.hair || "#451a03";
      const accentCol = ped.accent || "#facc15";

      // Back Leg & Shoe
      ctx.strokeStyle = pantsCol;
      ctx.lineWidth = 5.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-3, -22 - bob);
      ctx.lineTo(-3 - legSwing, -3);
      ctx.stroke();
      drawRoundedBox(ctx, -6 - legSwing, -5, 8, 4.5, 2, "#1f2937", "#090d16", 1.1);

      // Front Leg & Shoe
      ctx.beginPath();
      ctx.moveTo(3, -22 - bob);
      ctx.lineTo(3 + legSwing, -3);
      ctx.stroke();
      drawRoundedBox(ctx, 0 + legSwing, -5, 8.5, 4.5, 2, kind === "hiker" ? "#78350f" : "#334155", "#090d16", 1.1);

      // Alpine Hiker Red Swiss Backpack (behind torso!)
      if (kind === "hiker") {
        drawRoundedBox(ctx, -14, -44 - bob, 10, 20, 3, "#dc2626", "#090d16", 1.4);
        drawRect(ctx, -10.2, -37 - bob, 2.4, 7.5, "#ffffff");
        drawRect(ctx, -12.6, -34.5 - bob, 7.2, 2.4, "#ffffff");
      }

      // Torso / Jacket / Coat
      drawRoundedBox(ctx, -9, -45 - bob, 18, 24, 5, shirtCol, "#090d16", 1.7);
      if (kind === "commuter") {
        // Crisp white shirt collar & tie
        drawRect(ctx, -2, -44 - bob, 5, 11, "#f8fafc");
        drawRect(ctx, 0, -42 - bob, 2, 9, accentCol);
      } else if (kind === "jogger") {
        // Sporty stripe
        drawRect(ctx, -8, -36 - bob, 16, 3.2, accentCol);
      } else if (kind === "tourist") {
        // Camera strap + black SLR camera on chest!
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-4, -45 - bob);
        ctx.lineTo(3, -34 - bob);
        ctx.lineTo(6, -45 - bob);
        ctx.stroke();
        drawRoundedBox(ctx, -1, -35 - bob, 9, 6.5, 1.5, "#1e293b", "#090d16", 1.1);
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(3.5, -31.8 - bob, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Front Arm & Carried Prop
      ctx.strokeStyle = shirtCol;
      ctx.lineWidth = 4.8;
      ctx.beginPath();
      ctx.moveTo(2, -41 - bob);
      ctx.lineTo(4 + armSwing, -28 - bob);
      ctx.stroke();
      ctx.fillStyle = skinCol;
      ctx.beginPath();
      ctx.arc(4 + armSwing, -27 - bob, 2.8, 0, Math.PI * 2);
      ctx.fill();

      if (kind === "commuter") {
        // Leather briefcase
        drawRoundedBox(ctx, 0 + armSwing, -25 - bob, 12, 9, 2, "#78350f", "#090d16", 1.3);
        drawRect(ctx, 4 + armSwing, -22 - bob, 4, 2, "#facc15");
      } else if (kind === "shopper") {
        // Two colorful Bahnhofstrasse shopping bags!
        drawRoundedBox(ctx, 1 + armSwing, -25 - bob, 9.5, 11, 1.5, accentCol, "#090d16", 1.2);
        drawRoundedBox(ctx, -7 - armSwing * 0.5, -24 - bob, 8.5, 10, 1.5, "#f43f5e", "#090d16", 1.2);
      } else if (kind === "hiker") {
        // Metallic Alpine trekking pole!
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(5 + armSwing, -28 - bob);
        ctx.lineTo(11 + armSwing * 0.6, -1);
        ctx.stroke();
      }

      // Head, Hair / Hat & Friendly Smile
      ctx.fillStyle = skinCol;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, -54 - bob, 8.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (kind === "tourist") {
        // Wide straw sunhat
        drawRoundedBox(ctx, -12, -62 - bob, 24, 3.6, 1.8, "#fde68a", "#92400e", 1.1);
        drawRoundedBox(ctx, -7.5, -67 - bob, 15, 6, 2.5, "#fde68a", "#92400e", 1.1);
        drawRect(ctx, -7.5, -63 - bob, 15, 2, "#ef4444");
      } else if (kind === "hiker" || kind === "jogger") {
        // Sporty cap
        ctx.fillStyle = accentCol;
        ctx.beginPath();
        ctx.arc(0, -56 - bob, 8.5, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawRoundedBox(ctx, 2, -57.5 - bob, 9, 2.6, 1, accentCol, "#090d16", 1.0);
      } else {
        // Neat hair crown
        ctx.fillStyle = hairCol;
        ctx.beginPath();
        ctx.arc(-0.5, -56.5 - bob, 8.4, Math.PI * 0.92, Math.PI * 2.05);
        ctx.fill();
      }

      // Friendly Eye
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.arc(3.6, -54.5 - bob, 1.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // 3. Charming Peaceful Swiss Greeting Bubble when Hero Strolls Close (100% Friendly Civilian Cue!)
    if (isNearPlayer && ped.greeting && drawRoundedBox && drawCrispText) {
      const floatY = (kind === "swimmer" ? -34 : -76) + Math.sin((time || 0) * 0.008 + (ped.phase || 0)) * 2.5;
      const bw = Math.max(66, ped.greeting.length * 6.8 + 16);
      drawRoundedBox(ctx, -bw * 0.5, floatY - 12, bw, 20, 7, "rgba(255, 255, 255, 0.92)", "#38bdf8", 1.4);
      drawCrispText(ctx, ped.greeting, 0, floatY + 2, {
        size: 10.5,
        align: "center",
        family: FONT_MONO,
        color: "#0f172a",
        outline: null
      });
    }

    ctx.restore();
  }

  Object.assign(window.ZCR, {
    FONT_UI,
    FONT_MONO,
    isIso45View,
    getWorldHorizonY,
    worldZToScreenY,
    screenYToWorldZ,
    getIsoZShift,
    drawIso45TacticalMinimap,
    drawSwissPedestrian,
    drawRect,
    drawRoundedBox,
    getDepthPerspectiveScale,
    getDirectionalShadowVec,
    drawCastShadow,
    drawUnitShadow3D,
    drawGroundTacticalRing,
    drawIsoBox,
    drawIsoCylinder,
    drawFacetedMountain,
    drawPerspectiveStreetSurface,
    drawCrispText,
    drawSwissFlag,
    drawGlobalCityLogo,
    drawCantonFlag,
    drawCountryFlag,
    getZoneCountryCode,
    drawSBBClock,
    drawWeaponSprite,
    drawCoin,
    drawFighter,
    drawPlatformObject,
    drawLadderObject,
    drawVerticalPortal,
    drawTreasureChest,
    drawMysteryBox,
    drawBreakableCrate,
    drawLawnPlant,
    drawLawnmower,
    drawSunOrb,
    drawAirBoostRing,
    drawStreetHazard,
    drawGroundShockwave,
    drawWorldAtmosphereAndWeather,
    drawHolidayTree,
    drawHolidayWreath,
    drawHolidayGarland,
    drawHolidayFireworks,
    drawSummonedUnit,
    drawSpellZoneEffect,
    drawSkillProjectile,
    drawZurichRobotMech,
    drawSwissFighterJet,
    drawSwissPlayerTank,
    drawPlayerDrone,
    drawResurrectionCeremony,
    drawResurrectionOverlayBanner,
    drawLevelUpCeremony,
    drawLevelUpOverlayBanner,
    drawPlayerStatusTimerBadge,
    drawParkedMicromobility,
    drawSkillTargetReticle,
    drawMissionWaypointArrow,
    drawZoneWorld,
    drawCaptiveRoli,
    getShopRowLayout,
    drawShopInterior,
    drawCantonsModal
  });
})();
