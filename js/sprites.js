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

  function drawCrispText(ctx, text, x, y, opts = {}) {
    const {
      size = 18,
      weight = "700",
      family = FONT_UI,
      color = "#ffffff",
      align = "left",
      outline = "#090d16",
      outlineWidth = 4
    } = opts;

    ctx.save();
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    ctx.lineJoin = "round";
    if (outline && outlineWidth > 0) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = outlineWidth;
      ctx.strokeText(text, x, y);
    }
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawSwissFlag(ctx, x, y, size = 32) {
    drawRoundedBox(ctx, x, y, size, size, 4, "#dc2626", "#ffffff", 1.5);
    const armW = Math.round(size * 0.62);
    const armT = Math.round(size * 0.22);
    drawRect(ctx, x + (size - armW) / 2, y + (size - armT) / 2, armW, armT, "#ffffff");
    drawRect(ctx, x + (size - armT) / 2, y + (size - armW) / 2, armT, armW, "#ffffff");
  }

  function getZoneCountryCode(zone) {
    if (!zone) return "CH";
    if (zone.country) return zone.country;
    const byCity = {
      "SHANGHAI": "CN",
      "SINGAPORE": "SG",
      "TOKYO": "JP",
      "SYDNEY": "AU",
      "PARIS": "FR",
      "USA": "US",
      "MUNICH": "DE",
      "LONDON": "GB",
      "CANADA": "CA",
      "SEOUL": "KR"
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

  // --- NON-HUMAN MYTHIC SILHOUETTES FOR ALL 16 PLAYABLE HEROES! ---
  function drawMythicHeroBody(ctx, f, walkCycle, bob, time, isDemon, isAvatar, isVengeance) {
    const hs = isDemon ? "demon_form" : f.heroStyle || "demonhunter";
    const atk = f.state === "punch" || f.state === "kick" || f.state === "jumpkick";
    const swing = atk ? 6.5 : -walkCycle * 3;
    const legA = walkCycle * 4.2;

    const drawHeldItemIfAny = (wx, wy) => {
      if (!f.weapon) return false;
      ctx.save();
      ctx.scale(1 / 2.45, 1 / 2.45);
      drawWeaponSprite(ctx, f.weapon, wx * 2.45, wy * 2.45, atk ? 0.65 : -0.35);
      ctx.restore();
      return true;
    };

    // 1. KEEPER OF THE GROVE — 4-Legged Antlered Forest Centaur Stag!
    if (hs === "keeper") {
      const cy = -15 - bob * 0.6;
      // Mossy Stag Tail & 4 Cloven-Hooved Quadruped Legs
      drawRoundedBox(ctx, -19, cy - 2, 5, 4, 2, "#15803d");
      for (const [lx, phase] of [[-14, -legA], [-8, legA], [2, -legA], [7, legA]]) {
        drawRoundedBox(ctx, lx + phase * 0.5, -12, 4, 10, 1, "#78350f", "#090d16", 0.8);
        drawRect(ctx, lx + phase * 0.5 - 0.5, -2.5, 5, 2.5, "#1c1917");
      }
      // Quadruped Stag Equine Barrel Body + Leafy Garland
      drawRoundedBox(ctx, -16, cy - 4, 26, 10, 4, "#92400e", "#090d16", 1);
      drawRoundedBox(ctx, -4, cy - 5, 14, 4, 2, "#16a34a");
      // Bark-Armored Sylvan Upper Torso
      const ty = cy - 15;
      drawRoundedBox(ctx, -2, ty, 12, 13, 2, "#14532d", "#090d16", 1);
      drawRoundedBox(ctx, -4, ty + 1, 5, 6, 2, "#854d0e", "#4ade80", 0.7);
      // Sylvan Stag-Lord Head + Leaf Beard + Glowing Emerald Eyes + Giant 6-Point Antlers!
      const hy = ty - 13;
      drawRoundedBox(ctx, -2, hy, 12.5, 12, 3, "#86efac", "#090d16", 1);
      drawRoundedBox(ctx, -8, hy + 3, 6, 3, 1, "#86efac", "#090d16", 0.7); // Long Elven Ear
      drawRoundedBox(ctx, 1, hy + 8, 9, 7, 2, "#15803d"); // Flowing Moss Beard
      drawRect(ctx, 3, hy + 4, 6, 2.5, "#fef08a"); // Glowing Golden-Emerald Eyes
      ctx.strokeStyle = "#fde68a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(1, hy);
      ctx.lineTo(-7, hy - 12);
      ctx.lineTo(-11, hy - 15);
      ctx.moveTo(-5, hy - 8);
      ctx.lineTo(-1, hy - 14);
      ctx.moveTo(6, hy);
      ctx.lineTo(13, hy - 12);
      ctx.lineTo(17, hy - 15);
      ctx.moveTo(10, hy - 8);
      ctx.lineTo(7, hy - 14);
      ctx.stroke();
      // Gnarled Emerald Crescent Staff
      drawRoundedBox(ctx, 4 + swing * 0.7, ty + 2, 9, 4.5, 1.5, "#78350f", "#090d16", 0.8);
      if (!drawHeldItemIfAny(14 + swing, ty + 2)) {
        drawRect(ctx, 11 + swing, ty - 13, 2.5, 24, "#713f12");
        ctx.strokeStyle = "#4ade80";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(12.5 + swing, ty - 15, 4.5, 0, Math.PI * 1.6);
        ctx.stroke();
      }
      return;
    }

    // 2. CRYPT LORD — Giant 6-Legged Armored Scarab Beetle Monster!
    if (hs === "cryptlord") {
      const cy = -14 - bob * 0.5;
      // 6 Scuttling Chitinous Insectoid Legs!
      for (let i = 0; i < 3; i++) {
        const lx = -13 + i * 9;
        const sc = (i % 2 === 0 ? legA : -legA) * 0.6;
        ctx.strokeStyle = "#3b0764";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(lx, cy + 5);
        ctx.lineTo(lx - 3 + sc, -6);
        ctx.lineTo(lx - 1 + sc, 0);
        ctx.stroke();
      }
      // Massive Domed Purple-Gold Scarab Carapace Abdomen & Thorax
      drawRoundedBox(ctx, -19, cy - 8, 24, 15, 7, "#4c1d95", "#090d16", 1.1);
      drawRoundedBox(ctx, -15, cy - 5, 16, 6, 3, "#a855f7");
      drawRect(ctx, -12, cy - 3, 10, 2.5, "#facc15");
      drawRoundedBox(ctx, -4, cy - 11, 16, 17, 5, "#2e1065", "#facc15", 1);
      // Insectoid Head, 4 Glowing Eyes, Serrated Mandibles & Colossal Curved Beetle Horn!
      drawRoundedBox(ctx, 6, cy - 10, 11, 12, 3, "#1e1b4b", "#a855f7", 1);
      drawRect(ctx, 10, cy - 7, 3, 2.5, "#ef4444");
      drawRect(ctx, 13.5, cy - 5, 2.5, 2, "#fde047");
      // Giant Upward-Curving Rhino-Scarab Horn
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(11, cy - 8);
      ctx.quadraticCurveTo(22, cy - 14, 20, cy - 26);
      ctx.quadraticCurveTo(15, cy - 16, 8, cy - 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Raptorial Spiked Fore-Claw Strike!
      if (!drawHeldItemIfAny(18 + swing, cy - 2)) {
        drawRoundedBox(ctx, 9 + swing * 0.8, cy - 2, 12, 5, 2, "#581c87", "#facc15", 0.9);
        ctx.fillStyle = "#a855f7";
        ctx.beginPath();
        ctx.moveTo(20 + swing * 0.8, cy - 3);
        ctx.lineTo(27 + swing, cy + 1);
        ctx.lineTo(19 + swing * 0.8, cy + 4);
        ctx.closePath();
        ctx.fill();
      }
      return;
    }

    // 3. LICH — Legless Floating Skeletal Frost-Wraith!
    if (hs === "lich") {
      const floatY = Math.sin(time * 0.008) * 2.8;
      const by = -25 + floatY;
      // Swirling Icy Mist & Tattered Floating Necrotic Ribbons (NO LEGS!)
      ctx.fillStyle = "rgba(56, 189, 248, 0.42)";
      ctx.beginPath();
      ctx.ellipse(0, -3, 12, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      drawRoundedBox(ctx, -6, by + 11, 4, 12, 1, "#1e3a8a", "#38bdf8", 0.7);
      drawRoundedBox(ctx, -1, by + 12, 4.5, 14, 1, "#0284c7", "#090d16", 0.7);
      drawRoundedBox(ctx, 4.5, by + 10, 3.5, 11, 1, "#1e3a8a", "#facc15", 0.7);
      // Exposed Bone Ribcage & Spine + Jagged Ice-Crystal Pauldrons
      drawRoundedBox(ctx, -7, by, 14, 12, 2, "#0f172a", "#38bdf8", 0.9);
      for (let r = 0; r < 3; r++) {
        drawRect(ctx, -4.5, by + 2 + r * 3.2, 9, 1.8, "#e2e8f0");
      }
      ctx.fillStyle = "#7dd3fc";
      ctx.beginPath();
      ctx.moveTo(-7, by + 2);
      ctx.lineTo(-15, by - 6);
      ctx.lineTo(-4, by - 2);
      ctx.moveTo(7, by + 2);
      ctx.lineTo(15, by - 6);
      ctx.lineTo(4, by - 2);
      ctx.fill();
      // Stark White Skull Face + Hollow Sockets + Blazing Cyan Eyes + Tall Glacier Crown!
      const hy = by - 14;
      drawRoundedBox(ctx, -6.5, hy, 13, 12, 3, "#f1f5f9", "#090d16", 1);
      drawRect(ctx, -3, hy + 9, 8, 3, "#cbd5e1"); // Jaw teeth
      drawRect(ctx, -1, hy + 3.5, 3.5, 3.5, "#090d16");
      drawRect(ctx, 4, hy + 3.5, 3.5, 3.5, "#090d16");
      drawRect(ctx, 0, hy + 4.2, 2.2, 2.2, "#38bdf8");
      drawRect(ctx, 4.8, hy + 4.2, 2.2, 2.2, "#38bdf8");
      // Tall Spiked Golden-Frost Lich Crown
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.moveTo(-6, hy);
      ctx.lineTo(-7, hy - 10);
      ctx.lineTo(-2, hy - 5);
      ctx.lineTo(1, hy - 12);
      ctx.lineTo(4, hy - 5);
      ctx.lineTo(8, hy - 10);
      ctx.lineTo(6.5, hy);
      ctx.closePath();
      ctx.fill();
      // Skeletal Bone Arm & Floating Frost Phylactery Orb
      drawRect(ctx, 4, by + 3, 8 + swing * 0.7, 2.5, "#e2e8f0");
      if (!drawHeldItemIfAny(15 + swing, by + 2)) {
        drawRoundedBox(ctx, 12 + swing, by - 3, 7, 7, 3.5, "#38bdf8", "#ffffff", 1);
      }
      return;
    }

    // 4. DEATH KNIGHT — Horned Undead Lord Mounted on Skeletal Warhorse!
    if (hs === "dk") {
      const my = -13 - bob * 0.6;
      // 4 Galloping Bone Legs with Glowing Fel-Cyan Hooves!
      for (const [lx, ph] of [[-13, -legA], [-7, legA], [3, -legA], [9, legA]]) {
        drawRect(ctx, lx + ph * 0.5, -11, 3, 9, "#cbd5e1");
        drawRect(ctx, lx + ph * 0.5 - 0.5, -2.5, 4.5, 2.5, "#38bdf8");
      }
      // Skeletal Deathcharger Ribbed Steed Body + Runic Barding + Bone Horse Skull!
      drawRoundedBox(ctx, -16, my - 4, 28, 10, 3, "#1e1b4b", "#38bdf8", 0.9);
      for (let r = -10; r <= 2; r += 4) drawRect(ctx, r, my - 2, 2, 6, "#e2e8f0");
      drawRoundedBox(ctx, -20, my - 3, 5, 9, 2, "#312e81"); // Spectral Tail
      // Horned Skeletal Horse Neck & Skull
      drawRoundedBox(ctx, 9, my - 13, 9, 10, 2, "#e2e8f0", "#090d16", 0.9);
      drawRect(ctx, 13, my - 10, 3, 2.5, "#4ade80"); // Horse Glowing Eye
      drawRect(ctx, 12, my - 17, 5, 4, "#94a3b8"); // Steed Horn
      // Seated Horned Skull-Helm Rider & Glowing Frost Runeblade!
      const ry = my - 17;
      drawRoundedBox(ctx, -10, ry, 7, 13, 1.5, "#312e81", "#090d16", 0.8); // Flowing Cloak
      drawRoundedBox(ctx, -5, ry, 11, 12, 2, "#0f172a", "#94a3b8", 1);
      drawRoundedBox(ctx, -5.5, ry - 11, 11.5, 11, 2.5, "#334155", "#090d16", 1); // Skull-Visor Helm
      drawRect(ctx, -1, ry - 7, 7, 2.5, "#38bdf8"); // Glowing Cyan Visor Slit
      drawRect(ctx, -9, ry - 14, 4, 5, "#e2e8f0"); // Left Horn
      drawRect(ctx, 5, ry - 14, 4, 5, "#e2e8f0"); // Right Horn
      if (!drawHeldItemIfAny(16 + swing, ry + 2)) {
        drawRoundedBox(ctx, 6 + swing * 0.7, ry - 6, 16, 3.8, 1, "#38bdf8", "#e0f2fe", 0.8);
      }
      return;
    }

    // 5. PRIESTESS OF THE MOON — Night Elf Huntress Mounted on White Frostsaber Tiger!
    if (hs === "potm") {
      const my = -13 - bob * 0.6;
      // 4 Bounding White Tiger Legs & Curling Striped Tail
      for (const [lx, ph] of [[-13, -legA], [-7, legA], [3, -legA], [9, legA]]) {
        drawRoundedBox(ctx, lx + ph * 0.5, -11, 4, 10, 1.5, "#f8fafc", "#090d16", 0.8);
      }
      drawRoundedBox(ctx, -21, my - 5, 6, 3.5, 1.5, "#f8fafc", "#090d16", 0.7);
      // White Frostsaber Body + Midnight Tiger Stripes + Sabertooth Cat Head!
      drawRoundedBox(ctx, -16, my - 4, 29, 10.5, 4, "#f8fafc", "#090d16", 1);
      for (const sxp of [-11, -5, 1]) drawRect(ctx, sxp, my - 3, 2, 7, "#1e293b");
      drawRoundedBox(ctx, 9, my - 11, 10, 10, 3, "#f8fafc", "#090d16", 1); // Tiger Head
      drawRect(ctx, 14, my - 8, 3, 2, "#38bdf8"); // Cat Eye
      drawRect(ctx, 16, my - 1, 2.2, 4.5, "#e2e8f0"); // White Sabertooth Fang!
      // Violet-Skinned Long-Eared Moon Rider + Crescent Diadem + Starlight Bow!
      const ry = my - 17;
      drawRoundedBox(ctx, -4.5, ry, 10, 12, 2, "#1e3a8a", "#e2e8f0", 0.9);
      drawRoundedBox(ctx, -4.5, ry - 11, 10.5, 10.5, 2.5, "#c084fc", "#090d16", 0.9); // Violet Elven Skin
      drawRoundedBox(ctx, -11, ry - 8, 6.5, 2.8, 1, "#c084fc", "#090d16", 0.7); // Long Swept Night-Elf Ear
      drawRoundedBox(ctx, -5.5, ry - 13, 11.5, 4.5, 1.5, "#38bdf8", "#090d16", 0.8); // Azure Hair
      drawRect(ctx, 1, ry - 7, 5, 2.2, "#f8fafc"); // Glowing Silver Moon Eyes
      if (!drawHeldItemIfAny(15 + swing, ry + 1)) {
        ctx.strokeStyle = "#7dd3fc";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(9 + swing * 0.6, ry + 2, 9, -1.15, 1.15);
        ctx.stroke();
      }
      return;
    }

    // 6. TAUREN CHIEFTAIN — Towering Minotaur Bull-Beast with Twin Totems & Halberd!
    if (hs === "tauren") {
      // Digitigrade Furry legs + Heavy Cloven Hooves
      drawRoundedBox(ctx, -7 - legA * 0.7, -12, 6.5, 9.5, 2, "#451a03", "#090d16", 1);
      drawRect(ctx, -7.5 - legA * 0.7, -3, 7.5, 3, "#1c1917");
      drawRoundedBox(ctx, 1.5 + legA * 0.7, -12, 6.5, 9.5, 2, "#451a03", "#090d16", 1);
      drawRect(ctx, 1 + legA * 0.7, -3, 7.5, 3, "#1c1917");

      const by = -28 - bob;
      // Giant Crossed Carved Ancestral Totem Trunks on Back!
      drawRoundedBox(ctx, -14, by - 14, 6.5, 26, 1.5, "#92400e", "#fde047", 1);
      drawRect(ctx, -13, by - 9, 4.5, 4, "#ef4444");
      drawRect(ctx, -13, by - 2, 4.5, 4, "#38bdf8");
      // Massive Hunched Furry Bovine Torso & Mane
      drawRoundedBox(ctx, -10.5, by, 21, 16.5, 4, "#78350f", "#090d16", 1.1);
      drawRoundedBox(ctx, -9, by - 3, 16, 7, 3, "#291d18"); // Dark Shaggy Shoulder Mane
      drawRect(ctx, -8, by + 12, 16, 3.5, "#dc2626"); // Tribal Belt
      // Forward-Jutting Minotaur Bull Snout, Sweeping Ivory Horns & Gold Nose Ring!
      const hy = by - 11;
      drawRoundedBox(ctx, -4, hy, 15.5, 12, 3, "#5c3a21", "#090d16", 1);
      drawRoundedBox(ctx, 6, hy + 3, 9, 8.5, 2.5, "#451a03", "#090d16", 0.9); // Muzzle Snout
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(13.5, hy + 11, 2.8, 0, Math.PI * 2); // Gold Bull Nose Ring!
      ctx.stroke();
      drawRect(ctx, 3, hy + 3, 4.5, 2.5, "#fde047"); // Glowing Amber Eye
      // Sweeping Curved Bull Horns
      ctx.fillStyle = "#fef3c7";
      ctx.beginPath();
      ctx.moveTo(-2, hy + 1);
      ctx.lineTo(-13, hy - 7);
      ctx.lineTo(-5, hy - 3);
      ctx.moveTo(5, hy + 1);
      ctx.lineTo(16, hy - 8);
      ctx.lineTo(9, hy - 2);
      ctx.fill();
      // Giant Chieftain Crescent Halberd
      drawRoundedBox(ctx, 4 + swing * 0.6, by + 3, 10, 6, 2, "#5c3a21", "#090d16", 0.9);
      if (!drawHeldItemIfAny(16 + swing, by + 3)) {
        drawRect(ctx, 11 + swing * 0.7, by - 15, 2.8, 29, "#78350f");
        drawRoundedBox(ctx, 12 + swing * 0.7, by - 14, 7.5, 11, 2, "#e2e8f0", "#090d16", 0.9);
      }
      return;
    }

    // 7. DREADLORD & DEMON METAMORPHOSIS — Winged Cloven-Hooved Gargoyle / Demon Titan!
    if (hs === "dreadlord" || hs === "demon_form") {
      const fel = hs === "demon_form";
      const flap = Math.sin(time * 0.016) * 4;
      // Cloven Hooves & Digitigrade Gargoyle Legs
      drawRoundedBox(ctx, -6.5 - legA * 0.7, -12, 5.5, 9.5, 1.5, fel ? "#1e1b4b" : "#334155", "#090d16", 1);
      drawRect(ctx, -7 - legA * 0.7, -3, 6.5, 3, "#090d16");
      drawRoundedBox(ctx, 1.5 + legA * 0.7, -12, 5.5, 9.5, 1.5, fel ? "#1e1b4b" : "#334155", "#090d16", 1);
      drawRect(ctx, 1 + legA * 0.7, -3, 6.5, 3, "#090d16");

      const by = -26 - bob;
      // Huge Bat-Like Gargoyle Wings!
      ctx.fillStyle = fel ? "#3b0764" : "#4c0519";
      ctx.strokeStyle = fel ? "#4ade80" : "#f43f5e";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-2, by + 3);
      ctx.lineTo(-25, by - 17 + flap);
      ctx.lineTo(-19, by + 1);
      ctx.lineTo(-26, by + 11 + flap * 0.5);
      ctx.lineTo(-4, by + 11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Armored Stone/Shadow Demon Torso
      drawRoundedBox(ctx, -8.5, by, 17, 14.5, 2.5, fel ? "#090d16" : "#312e81", fel ? "#4ade80" : "#f43f5e", 1);
      drawRoundedBox(ctx, -10.5, by - 1, 5.5, 6, 1.5, "#1e1b4b", fel ? "#a855f7" : "#facc15", 0.9);
      drawRoundedBox(ctx, 5, by - 1, 5.5, 6, 1.5, "#1e1b4b", fel ? "#a855f7" : "#facc15", 0.9);
      // Fanged Gargoyle Visage + Curved Ram Horns + Blazing Eyes!
      const hy = by - 14;
      drawRoundedBox(ctx, -6.5, hy, 14, 13, 2.5, fel ? "#2e1065" : "#94a3b8", "#090d16", 1);
      drawRoundedBox(ctx, -11, hy + 2, 5, 2.5, 1, fel ? "#2e1065" : "#94a3b8"); // Pointed Bat Ear
      ctx.fillStyle = "#090d16";
      ctx.beginPath();
      ctx.moveTo(-4, hy + 1);
      ctx.lineTo(-14, hy - 10);
      ctx.lineTo(-1, hy - 3);
      ctx.moveTo(4, hy + 1);
      ctx.lineTo(14, hy - 10);
      ctx.lineTo(8, hy - 2);
      ctx.fill();
      drawRect(ctx, 0, hy + 4, 7.5, 3, fel ? "#4ade80" : "#ef4444");
      drawRect(ctx, 3, hy + 9.5, 1.8, 3, "#ffffff"); // Vampire Fangs
      drawRect(ctx, 6.5, hy + 9.5, 1.8, 3, "#ffffff");
      // Wicked Taloned Demon Claws
      drawRoundedBox(ctx, 4 + swing * 0.8, by + 3, 11, 5, 1.5, fel ? "#2e1065" : "#94a3b8", "#090d16", 0.9);
      drawRect(ctx, 14 + swing * 0.8, by + 2, 5, 1.8, fel ? "#4ade80" : "#f43f5e");
      drawRect(ctx, 14 + swing * 0.8, by + 5.5, 5, 1.8, fel ? "#4ade80" : "#f43f5e");
      return;
    }

    // 8. DEMON HUNTER — Violet Horned Long-Eared Fel-Stalker with Dual Crescent Warglaives!
    if (hs === "demonhunter") {
      drawRoundedBox(ctx, -6 - legA * 0.7, -11.5, 5.5, 10, 1.5, "#1e1b4b", "#4ade80", 0.8);
      drawRoundedBox(ctx, 1 + legA * 0.7, -11.5, 5.5, 10, 1.5, "#1e1b4b", "#4ade80", 0.8);
      const by = -25 - bob;
      // Back Off-Hand Twin Crescent Warglaive!
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(-7, by + 5, 9.5, Math.PI * 0.45, Math.PI * 1.55);
      ctx.stroke();
      // Violet Fel-Tattooed Nocturnal Torso
      drawRoundedBox(ctx, -7.5, by, 15, 13.5, 2, "#581c87", "#090d16", 1);
      drawRect(ctx, -5, by + 2, 10, 2.2, "#4ade80"); // Glowing Fel Runes
      drawRect(ctx, -1.5, by + 2, 3, 8, "#4ade80");
      drawRect(ctx, -7.5, by + 10, 15, 3.5, "#1e1b4b");
      // Long Swept Ears + Curved Horns + Streaming Black Blindfold + Blazing Green Eye-Flames!
      const hy = by - 14;
      drawRoundedBox(ctx, -6.5, hy, 13.5, 13, 2.5, "#a855f7", "#090d16", 1);
      drawRoundedBox(ctx, -14, hy + 3, 8, 2.6, 1, "#a855f7", "#090d16", 0.7); // Ultra-long Night-Elf Ear
      drawRoundedBox(ctx, -8, hy - 4, 16, 6, 2, "#090d16"); // Swept Midnight Mane
      drawRect(ctx, -16, hy + 4, 23, 3.8, "#090d16"); // Blindfold + Streaming Tails
      drawRect(ctx, 0.5, hy + 4.5, 6.5, 2.4, "#4ade80"); // Fel Flame Through Blindfold!
      ctx.fillStyle = "#1e1b4b";
      ctx.beginPath();
      ctx.moveTo(-3, hy);
      ctx.lineTo(-9, hy - 9);
      ctx.lineTo(0, hy - 2);
      ctx.moveTo(4, hy);
      ctx.lineTo(10, hy - 9);
      ctx.lineTo(7, hy - 1);
      ctx.fill();
      // Main-Hand Giant Curved Emerald Crescent Warglaive!
      drawRoundedBox(ctx, 4 + swing * 0.7, by + 3, 8, 4.5, 1.5, "#a855f7", "#090d16", 0.8);
      if (!drawHeldItemIfAny(15 + swing, by + 3)) {
        ctx.strokeStyle = "#4ade80";
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.arc(13 + swing, by + 4, 10.5, -Math.PI * 0.65, Math.PI * 0.65);
        ctx.stroke();
      }
      return;
    }

    // 9. WARDEN — Faceless Spiked Chakram-Cloak Shadow Avatar!
    if (hs === "warden" || isVengeance) {
      const veng = Boolean(isVengeance);
      drawRoundedBox(ctx, -6 - legA * 0.6, -11, 5.5, 10, 1, "#022c22", "#090d16", 0.9);
      drawRoundedBox(ctx, 1 + legA * 0.6, -11, 5.5, 10, 1, "#022c22", "#090d16", 0.9);
      const by = -25 - bob;
      // Iconic Giant 6-Blade Spiked Cloak-Ring Halo!
      ctx.save();
      ctx.translate(-1, by + 3);
      ctx.strokeStyle = veng ? "#a855f7" : "#fde047";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, 14.5, 0, Math.PI * 2);
      ctx.stroke();
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3 + (atk ? time * 0.02 : 0);
        ctx.fillStyle = veng ? "#c084fc" : "#e2e8f0";
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
        ctx.lineTo(Math.cos(a) * 20, Math.sin(a) * 20);
        ctx.lineTo(Math.cos(a + 0.2) * 14, Math.sin(a + 0.2) * 14);
        ctx.fill();
      }
      ctx.restore();
      // Faceless Emerald-Obsidian Shadow Plate & Owl-Horned Greathelm
      drawRoundedBox(ctx, -8, by, 16, 14, 2, veng ? "#090d16" : "#064e3b", veng ? "#a855f7" : "#fde047", 1);
      const hy = by - 14;
      drawRoundedBox(ctx, -7, hy, 14, 13.5, 2.5, veng ? "#1e1b4b" : "#065f46", "#fde047", 1);
      drawRect(ctx, -1, hy + 4.5, 7.5, 2.6, veng ? "#4ade80" : "#fef08a"); // Glowing Visor Slit (Zero Skin!)
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.moveTo(-6, hy + 1);
      ctx.lineTo(-12, hy - 8);
      ctx.lineTo(-1, hy - 2);
      ctx.moveTo(6, hy + 1);
      ctx.lineTo(12, hy - 8);
      ctx.lineTo(2, hy - 2);
      ctx.fill();
      if (!drawHeldItemIfAny(15 + swing, by + 3)) {
        ctx.strokeStyle = "#4ade80";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(13 + swing, by + 4, 6.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      return;
    }

    // 10 & 11. BLADEMASTER & FAR SEER — Tusked Green-Skinned Orc Beasts!
    if (hs === "blademaster" || hs === "farseer") {
      const isFS = hs === "farseer";
      drawRoundedBox(ctx, -6.5 - legA * 0.7, -11.5, 6, 10, 1.5, isFS ? "#1e293b" : "#991b1b", "#090d16", 1);
      drawRoundedBox(ctx, 1 + legA * 0.7, -11.5, 6, 10, 1.5, isFS ? "#1e293b" : "#991b1b", "#090d16", 1);
      const by = -25 - bob;
      if (!isFS) {
        // Clan War-Banner on Back!
        drawRect(ctx, -9.5, by - 22, 2, 29, "#78350f");
        drawRoundedBox(ctx, -18.5, by - 21, 9.5, 16, 1, "#dc2626", "#fde047", 0.9);
      } else {
        // Flowing Shamanic Fur Mantle
        drawRoundedBox(ctx, -11, by - 1, 8, 15, 2, "#cbd5e1", "#090d16", 0.8);
      }
      // Broad Muscular Green Orc Torso
      drawRoundedBox(ctx, -8.5, by, 17, 14, 2.5, isFS ? "#0f766e" : "#16a34a", "#090d16", 1);
      if (!isFS) {
        for (let b = -5; b <= 5; b += 3.3) drawRoundedBox(ctx, b, by + 1, 2.8, 2.8, 1.4, "#ef4444"); // Red War-Beads
        drawRect(ctx, -8, by + 10.5, 16, 3.5, "#dc2626");
      } else {
        drawRect(ctx, -3, by + 2, 6, 10, "#fde047");
      }
      // Fierce Green Orc Jaw, Pointed Ears & Protruding Lower Ivory Boar-Tusks!
      const hy = by - 13.5;
      drawRoundedBox(ctx, -6.5, hy, 14.5, 12.5, 2.5, "#22c55e", "#090d16", 1);
      drawRoundedBox(ctx, -11, hy + 3, 5, 2.6, 1, "#22c55e", "#090d16", 0.7); // Pointed Orc Ear
      drawRect(ctx, 1.5, hy + 4.5, 6, 2.4, isFS ? "#38bdf8" : "#ef4444"); // Glowing Storm/Rage Eyes
      drawRect(ctx, 2, hy + 8.5, 2.2, 4, "#ffffff"); // Left Orc Tusk!
      drawRect(ctx, 6.5, hy + 8.5, 2.2, 4, "#ffffff"); // Right Orc Tusk!
      if (isFS) {
        // White Fanged Dire-Wolf Skull & Pelt Hood Over Head!
        drawRoundedBox(ctx, -8, hy - 6, 17.5, 8, 3, "#e2e8f0", "#090d16", 0.9);
        drawRect(ctx, -6, hy - 10, 4, 4.5, "#cbd5e1"); // Wolf Ears
        drawRect(ctx, 4, hy - 10, 4, 4.5, "#cbd5e1");
        drawRect(ctx, 6, hy - 1, 2, 3, "#ffffff"); // Wolf Hood Fangs
        drawRoundedBox(ctx, 1, hy + 10, 8, 6, 2, "#f8fafc"); // White Shaman Beard
      } else {
        // Sweeping White Ronin Topknot
        drawRoundedBox(ctx, -7, hy - 6, 12, 7, 2, "#f8fafc", "#090d16", 0.8);
      }
      drawRoundedBox(ctx, 4 + swing * 0.7, by + 3, 9, 5, 1.5, "#22c55e", "#090d16", 0.9);
      if (!drawHeldItemIfAny(16 + swing, by + 2)) {
        if (isFS) {
          drawRect(ctx, 12 + swing, by - 12, 2.5, 24, "#78350f");
          drawRoundedBox(ctx, 10 + swing, by - 16, 6.5, 6.5, 3, "#38bdf8", "#ffffff", 0.9);
        } else {
          drawRoundedBox(ctx, 11 + swing, by - 11, 18, 2.8, 1, "#f8fafc", "#090d16", 0.8); // Long Curved Katana!
        }
      }
      return;
    }

    // 12. SHADOW HUNTER — Hunched Teal Jungle Troll with Giant Tusks & Wooden Voodoo Tiki Mask!
    if (hs === "shadowhunter") {
      drawRoundedBox(ctx, -6 - legA * 0.7, -11, 5, 10, 1.5, "#0d9488", "#090d16", 0.9);
      drawRoundedBox(ctx, 1.5 + legA * 0.7, -11, 5, 10, 1.5, "#0d9488", "#090d16", 0.9);
      const by = -23 - bob; // Hunched lanky troll posture
      drawRoundedBox(ctx, -7.5, by, 15, 13, 2.5, "#0f766e", "#090d16", 1);
      drawRoundedBox(ctx, -11, by - 3, 5, 12, 2, "#ca8a04", "#090d16", 0.8); // Voodoo Fetish Pole
      // Tall Painted Wooden Voodoo Tiki Mask + Huge Curved Ivory Troll Tusks + Towering Red Mohawk!
      const hy = by - 15;
      drawRoundedBox(ctx, -5, hy - 11, 8, 12, 2, "#ef4444", "#090d16", 0.9); // Towering Crimson Crest
      drawRoundedBox(ctx, -5.5, hy - 1, 13.5, 15, 2.5, "#78350f", "#fde047", 1.1); // Carved Tiki Mask!
      drawRect(ctx, -3.5, hy + 1, 10, 2.5, "#a855f7");
      drawRect(ctx, -1, hy + 5, 3, 2.8, "#fef08a"); // Glowing Tiki Spirit Eyes
      drawRect(ctx, 4, hy + 5, 3, 2.8, "#fef08a");
      // Long Side-Swept Ivory Troll Tusks!
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(-4, hy + 10);
      ctx.lineTo(-13, hy + 6);
      ctx.lineTo(-4, hy + 12.5);
      ctx.moveTo(7, hy + 10);
      ctx.lineTo(17, hy + 6);
      ctx.lineTo(7, hy + 12.5);
      ctx.fill();
      if (!drawHeldItemIfAny(15 + swing, by + 3)) {
        drawRoundedBox(ctx, 8 + swing, by - 5, 14, 3.2, 1, "#fde047", "#090d16", 0.8); // Twin Voodoo Glaive
      }
      return;
    }

    // 13. PALADIN — Faceless Golden Winged Celestial Seraph Archon!
    if (hs === "paladin") {
      drawRoundedBox(ctx, -6.5 - legA * 0.6, -11.5, 6, 10.5, 1.5, "#cbd5e1", "#090d16", 1);
      drawRoundedBox(ctx, 1 + legA * 0.6, -11.5, 6, 10.5, 1.5, "#cbd5e1", "#090d16", 1);
      const by = -26 - bob;
      // Radiant Golden Seraph Light-Wings!
      const glowW = Math.sin(time * 0.01) * 2;
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.moveTo(-2, by + 2);
      ctx.lineTo(-22, by - 14 + glowW);
      ctx.lineTo(-16, by + 6);
      ctx.closePath();
      ctx.fill();
      // Full Golden-Silver Lion Plate & Enclosed Winged Greathelm (Zero Human Skin!)
      drawRoundedBox(ctx, -8.5, by, 17, 15, 2.5, "#1d4ed8", "#facc15", 1.2);
      drawRoundedBox(ctx, -11, by - 1.5, 6, 6.5, 2, "#facc15", "#090d16", 0.9);
      drawRoundedBox(ctx, 5, by - 1.5, 6, 6.5, 2, "#facc15", "#090d16", 0.9);
      drawRect(ctx, -2, by + 2, 4, 11, "#fef08a");
      const hy = by - 14;
      drawRoundedBox(ctx, -6.5, hy, 13.5, 13.5, 3, "#e2e8f0", "#facc15", 1.1);
      drawRect(ctx, -0.5, hy + 4, 7.5, 2.5, "#38bdf8"); // Glowing Celestial T-Visor!
      drawRect(ctx, 2.5, hy + 4, 2.2, 7.5, "#38bdf8");
      drawRect(ctx, -11, hy - 4, 5, 6, "#fde047"); // Temple Helm Wings
      drawRect(ctx, 6.5, hy - 4, 5, 6, "#fde047");
      if (!drawHeldItemIfAny(16 + swing, by + 2)) {
        drawRect(ctx, 10 + swing, by - 11, 2.6, 22, "#92400e");
        drawRoundedBox(ctx, 7 + swing, by - 15, 9, 7, 1.5, "#38bdf8", "#fde047", 1); // Radiant Crystal Warhammer!
      }
      return;
    }

    // 14. MOUNTAIN KING — Stocky Granite-Forged Horned Runic Dwarf!
    if (hs === "mk" || isAvatar) {
      const stone = Boolean(isAvatar);
      // Short, Extra-Wide Heavy Runic Boots & Stance
      drawRoundedBox(ctx, -8 - legA * 0.5, -9.5, 7, 8.5, 1.5, stone ? "#64748b" : "#334155", "#090d16", 1);
      drawRoundedBox(ctx, 1.5 + legA * 0.5, -9.5, 7, 8.5, 1.5, stone ? "#64748b" : "#334155", "#090d16", 1);
      const by = -21.5 - bob * 0.7; // Compact stocky dwarven height, extra broad!
      drawRoundedBox(ctx, -10.5, by, 21, 13, 3, stone ? "#94a3b8" : "#475569", stone ? "#38bdf8" : "#090d16", 1.1);
      // Enclosed Horned Iron Faceplate + Giant Braided Beard to the Boots (Zero Human Skin!)
      const hy = by - 12.5;
      drawRoundedBox(ctx, -8, hy, 16, 11.5, 2.5, stone ? "#cbd5e1" : "#64748b", "#090d16", 1);
      drawRect(ctx, -13, hy - 5, 6, 4.5, "#f8fafc"); // Left Ram/Bull Horn
      drawRect(ctx, 7, hy - 5, 6, 4.5, "#f8fafc"); // Right Horn
      drawRect(ctx, -1, hy + 4, 7.5, 2.5, "#38bdf8"); // Glowing Runic Eyes under Iron Brow!
      // Massive Twin-Braided Beard Reaching Down Over Chest!
      drawRoundedBox(ctx, -4, hy + 7.5, 13, 13.5, 3, stone ? "#94a3b8" : "#b45309", "#090d16", 0.9);
      drawRect(ctx, -1, hy + 15, 3.5, 2, "#facc15"); // Gold Beard Clasp
      drawRect(ctx, 4.5, hy + 15, 3.5, 2, "#facc15");
      if (!drawHeldItemIfAny(15 + swing, by + 2)) {
        drawRoundedBox(ctx, 9 + swing, by - 7, 8, 6.5, 1.5, "#93c5fd", "#090d16", 0.9); // Storm-Hammer!
      }
      return;
    }

    // 15 & 16. ARCHMAGE & BLOOD MAGE — Levitating Astral Construct & Flame-Crowned Phoenix-Born!
    const isBM = hs === "bloodmage";
    const floatY = Math.sin(time * 0.008) * 2.6;
    const by = -25 + floatY;
    // Rotating Ground Rune Halo / Solar Embers (Levitating — No Human Walk!)
    ctx.strokeStyle = isBM ? "#f97316" : "#38bdf8";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -2.5, 13, 3.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Billowing Levitating Astral / Phoenix Robes
    drawRoundedBox(ctx, -8, by + 9, 16, 13, 3, isBM ? "#991b1b" : "#1e3a8a", isBM ? "#facc15" : "#38bdf8", 1);
    drawRoundedBox(ctx, -8.5, by, 17, 12, 2.5, isBM ? "#dc2626" : "#1d4ed8", "#facc15", 1);
    if (isBM) {
      // High Sweeping Golden-Crimson Phoenix Wing Collar!
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.moveTo(-7, by + 2);
      ctx.lineTo(-14, by - 11);
      ctx.lineTo(-3, by - 3);
      ctx.closePath();
      ctx.fill();
    }
    const hy = by - 13.5;
    if (isBM) {
      // Pointed-Eared Solar Visage + Crown of Living Fire + 3 Orbiting Verdant Spheres!
      drawRoundedBox(ctx, -6, hy, 13, 12, 2.5, "#fde68a", "#090d16", 0.9);
      drawRoundedBox(ctx, -12, hy + 2.5, 6.5, 2.5, 1, "#fde68a", "#090d16", 0.7); // Long Solar-Elf Ear
      drawRect(ctx, 1, hy + 4.2, 6, 2.5, "#22c55e"); // Glowing Emerald Fel Eyes!
      // Living Flame Hair-Crown
      ctx.fillStyle = "#f97316";
      ctx.beginPath();
      ctx.moveTo(-6, hy + 1);
      ctx.lineTo(-4, hy - 9);
      ctx.lineTo(1, hy - 4);
      ctx.lineTo(4, hy - 11);
      ctx.lineTo(8, hy - 2);
      ctx.closePath();
      ctx.fill();
      for (let s = 0; s < 3; s++) {
        const ang = time * 0.005 + s * 2.09;
        drawRoundedBox(ctx, Math.cos(ang) * 14 - 2, hy - 6 + Math.sin(ang) * 4, 4.2, 4.2, 2.1, "#22c55e");
      }
      drawRoundedBox(ctx, 9 + swing, by + 1, 6, 6, 3, "#f97316", "#fde047", 0.9);
    } else {
      // Deep Shadowed Hood with Zero Skin — Only Blazing Star-Eyes & Glowing Silver Astral Beard!
      drawRoundedBox(ctx, -7.5, hy - 2, 15, 14, 4, "#090d16", "#38bdf8", 1.1);
      drawRect(ctx, 0, hy + 4, 2.8, 2.8, "#e0f2fe");
      drawRect(ctx, 4.5, hy + 4, 2.8, 2.8, "#e0f2fe");
      drawRoundedBox(ctx, 0, hy + 8.5, 9, 9, 2, "#e0f2fe");
      if (!drawHeldItemIfAny(15 + swing, by + 2)) {
        drawRect(ctx, 11 + swing, by - 14, 2.4, 26, "#cbd5e1");
        drawRoundedBox(ctx, 9.5 + swing, by - 18, 5.5, 5.5, 2.5, "#38bdf8", "#ffffff", 1);
      }
    }
  }

  // --- HD FIGHTER & MYTHIC HERO RENDERER: STREET, SKIING, LAKE SWIMMING & SKY PARAGLIDING! ---
  function drawFighter(ctx, f, camX, time, playerLevel = 1) {
    if (f.blinkHide) return;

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
    const unit = 2.45 * (f.scale || 1) * sizeMult;
    const sx = f.x - camX;
    const groundY = f.z;
    const sy = f.z - f.y;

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

    // 1. SWIMMING IN LAKE MODE
    if (f.inWater && f.y <= 4) {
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

    // Shadow (smaller & fainter when soaring high on Paraglider!)
    ctx.fillStyle = f.isParagliding ? "rgba(0, 0, 0, 0.16)" : "rgba(0, 0, 0, 0.34)";
    ctx.beginPath();
    ctx.ellipse(
      sx,
      groundY - 2,
      (f.onSkis ? 34 : f.isParagliding ? 16 : 22) * (f.scale || 1),
      5 * (f.scale || 1),
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // 2. PARAGLIDER WING CANOPY BILLOWING OVERHEAD!
    if (f.isParagliding && f.state !== "ko") {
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
      ctx.translate(-12, -5);
      drawRoundedBox(ctx, -7, -1, 12, 7, 1.5, f.pants, "#090d16", 1);
      drawRoundedBox(ctx, 3, -3, 13, 9, 1.5, f.shirt, "#090d16", 1);
      drawRoundedBox(ctx, 15, -6, 13, 12, 2, f.skin, "#090d16", 1);
      drawRect(ctx, 18, -8, 10, 5, f.hair);
      drawRect(ctx, 20, -2, 2, 2, "#111827");
      drawRect(ctx, 21, 2, 3, 3, "#7f1d1d");
      ctx.restore();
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

    const walkCycle =
      !f.onSkis && !f.isParagliding && (f.state === "walk" || f.state === "run")
        ? Math.sin(time * (f.state === "run" ? 0.025 : 0.015))
        : 0;
    const legOffset = walkCycle * 4.2;
    const bob = f.onSkis || f.isParagliding ? 1 : Math.abs(walkCycle * 1.5);

    // ALL 16 PLAYABLE HEROES RENDER AS DISTINCT NON-HUMAN MYTHIC BEINGS!
    if (f.isPlayer && f.heroStyle) {
      drawMythicHeroBody(ctx, f, walkCycle, bob, time, isDemon, isAvatar, isVengeance);
      ctx.restore();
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
      return;
    }

    // LEGS (Street Gang Enemies & NPCs)
    if (f.state === "kick" || f.state === "jumpkick") {
      drawRoundedBox(ctx, -6, -11, 5.5, 10, 1, f.pants, "#090d16", 1);
      drawRect(ctx, -7, -2, 6.5, 3, "#111827");
      drawRoundedBox(ctx, 1, -15.5, 14, 5.5, 1, f.pants, "#090d16", 1);
      drawRoundedBox(ctx, 13.5, -16.5, 5.5, 6.5, 1, "#f8fafc", "#090d16", 1);
      if (f.dragonFeetFx) {
        drawRect(ctx, 10, -21, 10, 3.5, "#38bdf8");
        drawRect(ctx, 12, -9.5, 9, 3, "#fde047");
      }
    } else {
      drawRoundedBox(ctx, -6 - legOffset, -11, 5.5, 9.5, 1, f.pants, "#090d16", 1);
      drawRect(ctx, -6.5 - legOffset, -3, 6.5, 3, "#111827");
      drawRoundedBox(ctx, 1 + legOffset, -11, 5.5, 9.5, 1, f.pants, "#090d16", 1);
      drawRect(ctx, 1 + legOffset, -3, 6.5, 3, "#111827");
    }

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

    if (f.style === "mohawk") {
      drawRoundedBox(ctx, -3, headY - 6.5, 7, 7.5, 1, f.hair, "#090d16", 0.8);
    } else if (f.style === "cap" || f.style === "skier") {
      drawRoundedBox(ctx, -8, headY - 2.5, 16, 5.5, 1, f.style === "skier" ? "#e11d48" : "#1d4ed8", "#090d16", 0.8);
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

    if (f.state === "punch") {
      drawRoundedBox(ctx, 3, bodyY + 2, 12.5, 5.5, 1, f.shirt, "#090d16", 1);
      drawRoundedBox(ctx, 14.5, bodyY + 1, 6.5, 6.5, 1.5, f.skin, "#090d16", 1);
      if (f.weapon) {
        ctx.save();
        ctx.scale(1 / 2.45, 1 / 2.45);
        drawWeaponSprite(ctx, f.weapon, 54, (bodyY + 3) * 2.45, 0.7);
        ctx.restore();
      }
    } else {
      const armSwing = -walkCycle * 3;
      drawRoundedBox(ctx, -3 + armSwing, bodyY + 2, 5.5, 8.5, 1, f.shirt, "#090d16", 1);
      drawRoundedBox(ctx, -3 + armSwing, bodyY + 9, 5.5, 4.2, 1, f.skin, "#090d16", 1);
      if (f.isAirportCriminal) {
        drawRoundedBox(ctx, 3, bodyY + 10, 9, 7, 1.5, "#facc15", "#090d16", 1);
      } else if (f.weapon) {
        ctx.save();
        ctx.scale(1 / 2.45, 1 / 2.45);
        drawWeaponSprite(ctx, f.weapon, 18, (bodyY + 9) * 2.45, -0.35);
        ctx.restore();
      }
    }

    ctx.restore();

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

    // Draw Enemy Level Badge, HP Bar & MP Bar!
    if (!f.isPlayer && f.hp > 0 && f.type !== "boss") {
      const badgeY = f.isParagliding ? sy - 186 : sy - 110;
      drawEnemyHeader(ctx, f, sx, badgeY, playerLevel);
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
        : "";
    const skIcon = e.skillBadge ? ` ${e.skillBadge}` : "";
    const label = e.isAirportCriminal
      ? `🚨 Lv.${e.level}${skIcon}${ccTag}`
      : `Lv.${e.level}${skIcon}${ccTag}`;

    drawCrispText(ctx, label, sx, topY - 8, {
      size: 13,
      align: "center",
      color: ccTag ? "#fde047" : lvCol,
      outlineWidth: 3
    });

    // Mini HP bar + Mini MP bar underneath!
    const bw = e.isAirportCriminal ? 64 : 44;
    drawRoundedBox(ctx, sx - bw / 2, topY - 4, bw, 6, 3, "#0f172a");
    const fillW = Math.max(2, Math.round((bw - 2) * (e.hp / e.maxHp)));
    drawRect(ctx, sx - bw / 2 + 1, topY - 3, fillW, 4, e.isAirportCriminal ? "#f97316" : "#ef4444");

    if (e.maxMp > 0) {
      drawRoundedBox(ctx, sx - bw / 2, topY + 3, bw, 4.5, 2, "#090d16");
      const mpW = Math.round((bw - 2) * Math.max(0, e.mp / e.maxMp));
      if (mpW > 0) drawRect(ctx, sx - bw / 2 + 1, topY + 4, mpW, 2.5, "#38bdf8");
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

    // 1. Sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 440);
    skyGrad.addColorStop(0, zone.skyTop);
    skyGrad.addColorStop(1, zone.skyBottom);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, 440);

    const farX = -camX * 0.22;

    // 2. SPECIALIZED SWISS LANDMARKS!
    if (zone.theme === "airport") {
      // ZÜRICH (ZRH) / GENÈVE (GVA) / BASEL (BSL) INTERNATIONAL AIRPORT!
      // Control Tower
      const twX = 520 + farX;
      drawRect(ctx, twX, 110, 28, 220, "#cbd5e1");
      drawRoundedBox(ctx, twX - 24, 78, 76, 38, 6, "#1e293b", "#f8fafc", 3);
      drawRect(ctx, twX - 4, 48, 4, 30, "#ef4444");

      // Runway + Parked Real Home-Carrier Jetliner!
      drawRect(ctx, 0, 315, W, 150, "#475569");
      drawSwissAirplane(ctx, 1080 - camX * 0.65, 240, zone.city === "USA" ? "united" : "swiss");

      // Modern Glass Airport Terminal Building
      drawRoundedBox(ctx, 160 - camX, 145, 1650, 320, 8, "rgba(30, 41, 59, 0.9)", "#94a3b8", 3);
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
        const ptX = 640 - camX * 0.45;
        drawRoundedBox(ctx, ptX, 18, 420, 450, 6, "#0d9488", "#2dd4bf", 3.5);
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
      // SILICON VALLEY RING CAMPUS & AI SUMMIT DOME!
      const svX = 680 - camX * 0.4;
      drawRoundedBox(ctx, svX, 185, 580, 280, 90, "rgba(15, 23, 42, 0.88)", "#38bdf8", 4);
      drawCrispText(ctx, "SILICON VALLEY FRONTIER AI SUMMIT", svX + 290, 245, {
        size: 22,
        align: "center",
        color: "#38bdf8"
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
      drawRoundedBox(ctx, 80 - camX * 0.35, 72, 1620, 392, 8, "rgba(15, 23, 42, 0.55)", "#e2e8f0", 4);
      for (let gx = 160 - camX * 0.35; gx < 1660; gx += 150) {
        drawRect(ctx, gx, 74, 6, 388, "#cbd5e1");
      }
      // Concrete 5m & 10m Olympic Diving Platforms!
      const dtX = 1360 - camX * 0.5;
      drawRect(ctx, dtX, 145, 22, 320, "#cbd5e1");
      drawRoundedBox(ctx, dtX - 54, 152, 82, 16, 4, "#f8fafc", "#475569", 2);
      drawRoundedBox(ctx, dtX - 44, 235, 72, 14, 4, "#f8fafc", "#475569", 2);
      drawCrispText(ctx, "HALLENBAD OERLIKON • 50M OLYMPIC POOL & SCHWIIZERDÜTSCH", 640, 118, {
        size: 20,
        align: "center",
        color: "#fde047"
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
      const valleyGrad = ctx.createLinearGradient(0, 420, 0, H);
      valleyGrad.addColorStop(0, "#0284c7");
      valleyGrad.addColorStop(0.55, "#0d9488");
      valleyGrad.addColorStop(1, "#14532d");
      ctx.fillStyle = valleyGrad;
      ctx.fillRect(0, 420, W, H - 420);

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
      // CERN GLOBE OF SCIENCE & LARGE HADRON COLLIDER!
      const cx = 720 - camX * 0.5;
      ctx.beginPath();
      ctx.arc(cx, 285, 125, 0, Math.PI * 2);
      ctx.fillStyle = "#b45309";
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#fde047";
      ctx.stroke();
      drawCrispText(ctx, "CERN • LARGE HADRON COLLIDER", cx, 138, {
        size: 20,
        align: "center",
        color: "#fde047"
      });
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
        ctx.fillStyle = "#475569";
        ctx.beginPath();
        ctx.moveTo(mx, 310);
        ctx.lineTo(mx + 175, 95);
        ctx.lineTo(mx + 350, 310);
        ctx.fill();
      }
      drawRect(ctx, 0, 310, W, 155, "#0284c7");
      const kbX = 480 - camX * 0.55;
      drawRoundedBox(ctx, kbX, 325, 520, 42, 4, "#92400e", "#451a03", 2.5);
      drawRoundedBox(ctx, kbX + 220, 215, 78, 162, 6, "#d6ccc2", "#57534e", 3);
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
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath();
        ctx.moveTo(mx, 465);
        ctx.lineTo(mx + 150, 110 + (i % 2) * 45);
        ctx.lineTo(mx + 300, 465);
        ctx.fill();
      }
      drawAlpineGondola(ctx, 290 - camX * 0.4, 225);
    } else if (zone.theme === "basel") {
      const bmX = farX + 520;
      drawRoundedBox(ctx, bmX, 130, 52, 195, 4, "#991b1b", "#450a0a", 2.5);
      drawRoundedBox(ctx, bmX + 76, 130, 52, 195, 4, "#991b1b", "#450a0a", 2.5);
      drawRect(ctx, 0, 315, W, 150, "#0369a1");
    } else if (zone.theme === "lake" || zone.theme === "geneva" || zone.theme === "lugano" || zone.theme === "lugano_staz") {
      for (let i = -1; i < 6; i++) {
        const mx = farX + i * 310;
        ctx.fillStyle = zone.city === "LUGANO" ? "#15803d" : "#94a3b8";
        ctx.beginPath();
        ctx.moveTo(mx, 285);
        ctx.lineTo(mx + 155, 118 + (i % 2) * 32);
        ctx.lineTo(mx + 310, 285);
        ctx.fill();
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
      drawRect(ctx, 0, 315, W, 150, "#2e1065");
      drawRoundedBox(ctx, 280 - camX, 118, 540, 345, 6, "#d6cebf", "#57534e", 3);
    }

    // 3. Townhouses on Bahnhofstrasse
    if (zone.theme === "bahnhof") {
      const numBlocks = Math.ceil(zone.width / 380) + 1;
      for (let b = 0; b < numBlocks; b++) {
        const bx = b * 380 - camX;
        if (bx > W + 50 || bx + 380 < -50) continue;
        drawRect(ctx, bx, 76, 376, 388, "#e5ded2");
        drawRect(ctx, bx - 2, 52, 380, 26, "#334155");
        for (let wy = 108; wy <= 210; wy += 96) {
          for (let wx = bx + 38; wx < bx + 330; wx += 96) {
            drawRoundedBox(ctx, wx, wy, 52, 62, 3, "#1e293b", "#64748b", 3);
            drawRect(ctx, wx - 4, wy + 56, 60, 10, "#5c3a21");
            drawRect(ctx, wx + 10, wy + 50, 14, 8, "#ef4444");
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

    // 5. Enterable Shops & Training Campuses
    for (const door of zone.doors) {
      const dx = door.x - camX;
      if (dx < -220 || dx > W + 220) continue;

      drawRoundedBox(ctx, dx - 142, 272, 284, 194, 8, "#1e293b", "#0f172a", 4);
      drawRect(ctx, dx - 132, 284, 264, 180, "#334155");
      drawRoundedBox(ctx, dx - 154, 232, 308, 42, 8, door.awning, "#ffffff", 2.5);
      drawCrispText(ctx, door.label, dx, 260, { size: 17.5, align: "center", color: "#ffffff" });

      for (let s = -135; s < 135; s += 27) {
        drawRect(ctx, dx + s, 276, 14, 24, door.awning);
        drawRect(ctx, dx + s + 14, 276, 13, 24, "#f8fafc");
      }

      drawRoundedBox(ctx, dx - 118, 316, 72, 76, 4, "#fef08a", "#0f172a", 3);
      drawRoundedBox(ctx, dx + 46, 316, 72, 76, 4, "#fef08a", "#0f172a", 3);
      drawRoundedBox(ctx, dx - 30, 316, 60, 150, 4, "#090d16", "#eab308", 2.5);

      if (nearDoor && nearDoor.shopId === door.shopId) {
        const floatY = Math.sin(time * 0.008) * 5;
        drawRoundedBox(ctx, dx - 116, 182 + floatY, 232, 38, 10, "#facc15", "#090d16", 3);
        drawCrispText(ctx, "▲ ENTER [E]", dx, 208 + floatY, { size: 18, align: "center", color: "#090d16", outline: null });
      }
    }

    // 5b. PRIME TOWER SKYSCRAPER ELEVATORS!
    for (const elev of zone.elevators || []) {
      const ex = elev.x - camX;
      if (ex < -200 || ex > W + 200) continue;

      const enemiesLeft = (player && player._floorEnemiesLeft) || 0;
      const locked = elev.requireClear && enemiesLeft > 0;

      // Brushed Steel & Teal Glass Elevator Portal
      drawRoundedBox(ctx, ex - 76, 268, 152, 198, 8, "#0f172a", locked ? "#ef4444" : "#2dd4bf", 3.5);
      // Digital Floor Counter Header
      drawRoundedBox(ctx, ex - 56, 232, 112, 32, 6, "#090d16", "#facc15", 2);
      drawCrispText(ctx, `FL. ${elev.floorLabel}`, ex, 254, {
        size: 16,
        align: "center",
        color: locked ? "#f87171" : "#4ade80",
        family: FONT_MONO,
        outline: null
      });

      // Double Sliding Doors
      drawRoundedBox(ctx, ex - 58, 286, 55, 176, 3, locked ? "#334155" : "#0d9488", "#cbd5e1", 2);
      drawRoundedBox(ctx, ex + 3, 286, 55, 176, 3, locked ? "#334155" : "#0d9488", "#cbd5e1", 2);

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
        // Official Orange & White Foxtrail Post Pedestal!
        drawRect(ctx, fx - 6, 392, 12, 78, "#475569");
        drawRoundedBox(ctx, fx - 34, 338, 68, 58, 10, solved ? "#15803d" : "#ea580c", "#ffffff", 3);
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

    // 6. Transit / Rega Helipad / Mobility / Taxi Stops
    const tLoc = window.ZCR.t || ((k) => k);
    for (const stop of zone.transitStops) {
      const sx = stop.x - camX;
      if (sx < -260 || sx > W + 260) continue;

      const modeInfo = window.ZCR.TRANSIT_MODES[stop.mode];
      if (stop.mode === "rega") {
        // Swiss Alpine Concrete [ H ] Helipad + Parked Rega 1414 Helicopter!
        drawRoundedBox(ctx, sx - 118, 434, 224, 34, 14, "#334155", "#f8fafc", 2.5);
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(sx - 6, 451, 74, 11, 0, 0, Math.PI * 2);
        ctx.stroke();
        drawCrispText(ctx, "H", sx - 6, 456, { size: 15, align: "center", color: "#fde047", outline: null });
        if (window.ZCR.drawRegaHelicopter) {
          window.ZCR.drawRegaHelicopter(ctx, sx - 108, 366, time * 0.2, 0.58);
        }
        drawRoundedBox(ctx, sx - 134, 290, 256, 36, 6, "#dc2626", "#ffffff", 2);
        drawCrispText(ctx, stop.label, sx - 6, 314, { size: 13, align: "center", color: "#ffffff", outlineWidth: 3 });
      } else {
        drawRoundedBox(ctx, sx - 82, 336, 128, 128, 6, "rgba(30, 41, 59, 0.78)", "#cbd5e1", 2.5);
        drawRect(ctx, sx - 86, 330, 136, 10, modeInfo.badgeColor);
        drawRoundedBox(ctx, sx - 122, 290, 228, 36, 6, modeInfo.badgeColor, "#ffffff", 2);
        drawCrispText(ctx, stop.label, sx - 8, 314, { size: 13, align: "center", color: "#ffffff", outlineWidth: 3 });
      }

      if (nearTransit && nearTransit.label === stop.label) {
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

    // 7. GROUND / SWIMMABLE LAKE / SKI SLOPE / PARAGLIDING CLIFF!
    if (zone.isParaglideZone) {
      // Left Wooden Cliff Launch Deck (x: 0..740), Right Open Sky Drop-off!
      const cliffScreenX = zone.cliffLaunchX - camX;
      if (cliffScreenX > 0) {
        drawRect(ctx, 0, 464, cliffScreenX, 34, "#a8a29e");
        drawRect(ctx, 0, 498, cliffScreenX, H - 498, "#15803d");
        // Wooden Paragliding Takeoff Ramp at x=740!
        drawRoundedBox(ctx, cliffScreenX - 110, 495, 118, 210, 6, "#92400e", "#451a03", 3);
        const launchMsg = player.paraglideGear
          ? "PARAGLIDER LAUNCH ►"
          : "🔒 BUY WING AT SHOP!";
        drawCrispText(ctx, launchMsg, cliffScreenX - 55, 485, {
          size: 15,
          align: "center",
          color: player.paraglideGear ? "#4ade80" : "#fde047"
        });
      }
    } else if (zone.hasSwimmableLake) {
      drawRect(ctx, 0, 464, W, 32, "#cbd5e1");
      drawRect(ctx, 0, 494, W, 6, "#64748b");
      drawRect(ctx, 0, 500, W, 88, zone.groundTop);
      drawRect(ctx, 0, 584, W, 10, "#78350f");

      const waterGrad = ctx.createLinearGradient(0, 594, 0, H);
      waterGrad.addColorStop(0, zone.isIndoorPool ? "#06b6d4" : "#0284c7");
      waterGrad.addColorStop(1, zone.isIndoorPool ? "#0284c7" : "#0369a1");
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, 594, W, H - 594);

      if (zone.isIndoorPool) {
        // Floating Olympic 50m Red-White-Blue Lane Ropes in Hallenbad Oerlikon!
        for (const ly of [624, 668, 706]) {
          for (let rx = -((camX % 36)); rx < W + 36; rx += 36) {
            drawRoundedBox(ctx, rx, ly, 16, 6, 3, "#ef4444");
            drawRoundedBox(ctx, rx + 18, ly, 16, 6, 3, "#f8fafc");
          }
        }
      }

      for (const lxWorld of [580, 1180, 1780]) {
        const lx = lxWorld - camX;
        if (lx < -80 || lx > W + 80) continue;
        drawRect(ctx, lx - 14, 578, 5, 36, "#e2e8f0");
        drawRect(ctx, lx + 14, 578, 5, 36, "#e2e8f0");
        drawRect(ctx, lx - 14, 590, 33, 4, "#cbd5e1");
        drawCrispText(
          ctx,
          player.swimGear ? (zone.isIndoorPool ? "▼ SWIM 50M LAPS" : "▼ SWIM IN LAKE") : "🔒 TAKE SWIM COURSE",
          lx,
          574,
          { size: 13, align: "center", color: player.swimGear ? "#7dd3fc" : "#fde047" }
        );
      }
    } else {
      drawRect(ctx, 0, 464, W, 32, zone.isSkiZone ? "#f1f5f9" : "#cbd5e1");
      drawRect(ctx, 0, 494, W, 6, zone.isSkiZone ? "#93c5fd" : "#64748b");

      const streetGrad = ctx.createLinearGradient(0, 500, 0, H);
      streetGrad.addColorStop(0, zone.groundTop);
      streetGrad.addColorStop(1, zone.groundBottom);
      ctx.fillStyle = streetGrad;
      ctx.fillRect(0, 500, W, H - 500);

      if (zone.isSkiZone) {
        for (const ramp of zone.skiRamps || []) {
          const rx = ramp.x - camX;
          ctx.fillStyle = "#bae6fd";
          ctx.beginPath();
          ctx.moveTo(rx - 48, ramp.z + 8);
          ctx.lineTo(rx + 42, ramp.z - 28);
          ctx.lineTo(rx + 46, ramp.z + 8);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#0284c7";
          ctx.lineWidth = 3;
          ctx.stroke();
          drawCrispText(ctx, "SKI JUMP ►", rx, ramp.z + 24, {
            size: 13,
            align: "center",
            color: "#0284c7",
            outline: "#ffffff",
            outlineWidth: 3
          });
        }
      }
    }

    // 8. Crosswalk Signs
    if (zone.walkLeft !== null && zone.walkLeft !== undefined) {
      const prevZone = allZones[zone.walkLeft];
      const lx = 70 - camX;
      if (lx > -160 && lx < W) {
        for (let zy = 512; zy < 582; zy += 28) drawRoundedBox(ctx, lx - 48, zy, 96, 16, 3, "#facc15");
        drawRoundedBox(ctx, Math.max(16, lx - 52), 418, 255, 44, 8, "#005bbb", "#ffffff", 3);
        drawCrispText(ctx, `◄ ${prevZone.shortName}`, Math.max(143, lx + 75), 447, { size: 17, align: "center", color: "#ffffff" });
      }
    }

    if (zone.walkRight !== null && zone.walkRight !== undefined) {
      const nextZone = allZones[zone.walkRight];
      const rx = zone.width - 70 - camX;
      if (rx > 0 && rx < W + 160) {
        for (let zy = 512; zy < 582; zy += 28) drawRoundedBox(ctx, rx - 48, zy, 96, 16, 3, "#facc15");
        const signX = Math.min(W - 271, rx - 200);
        drawRoundedBox(ctx, signX, 418, 255, 44, 8, "#005bbb", "#ffffff", 3);
        drawCrispText(ctx, `${nextZone.shortName} ►`, signX + 127, 447, { size: 17, align: "center", color: "#ffffff" });
      }
    }

    // 9. Props
    for (const prop of zone.props) {
      const px = prop.x - camX;
      if (px < -120 || px > W + 120) continue;
      if (prop.type === "tree") {
        drawRect(ctx, px - 8, 355, 16, 118, "#5c3a21");
        ctx.fillStyle = "#15803d";
        ctx.beginPath();
        ctx.arc(px, 322, 46, 0, Math.PI * 2);
        ctx.fill();
      } else if (prop.type === "pine") {
        drawRect(ctx, px - 7, 415, 14, 58, "#451a03");
        ctx.fillStyle = "#14532d";
        ctx.beginPath();
        ctx.moveTo(px - 44, 420);
        ctx.lineTo(px, 305);
        ctx.lineTo(px + 44, 420);
        ctx.fill();
      } else if (prop.type === "palm") {
        drawRect(ctx, px - 6, 338, 12, 134, "#78350f");
        for (const ang of [-2.4, -1.8, -1.2, -0.6, 0]) {
          ctx.save();
          ctx.translate(px, 338);
          ctx.rotate(ang);
          drawRoundedBox(ctx, 0, -6, 56, 12, 6, "#16a34a");
          ctx.restore();
        }
      } else if (prop.type === "flag") {
        drawRect(ctx, px - 3, 280, 6, 192, "#cbd5e1");
        drawCountryFlag(ctx, getZoneCountryCode(zone), px + 4, 284, 38);
      } else if (prop.type === "clock" || prop.type === "sbb_clock") {
        drawRect(ctx, px - 4, 318, 8, 154, "#1e293b");
        drawSBBClock(ctx, px, 305, prop.type === "sbb_clock" ? 30 : 22, time);
      } else if (prop.type === "fountain") {
        drawRoundedBox(ctx, px - 36, 434, 72, 40, 6, "#94a3b8", "#334155", 2.5);
        drawRect(ctx, px - 30, 440, 60, 14, "#38bdf8");
        drawRect(ctx, px - 7, 372, 14, 64, "#cbd5e1");
        if (nearFountain && nearFountain.x === prop.x) {
          drawRoundedBox(ctx, px - 108, 314, 216, 34, 8, "#0f172a", "#7dd3fc", 2);
          drawCrispText(ctx, "[E] SIP WATER", px, 337, { size: 15, align: "center", color: "#7dd3fc", outline: null });
        }
      }
    }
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

    const msg = rescued
      ? "MERCI AGENT KUNIO!! AMBASSADOR KELLER IS RESCUED!"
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

  // --- SHOP & SKILL TRAINING LAB INTERIOR ---
  function drawShopInterior(ctx, shop, shopState, player, time, currentZone) {
    const W = 1280;
    drawRect(ctx, 0, 64, W, 230, shop.wallColor);
    drawRect(ctx, 0, 294, W, 68, shop.floorColor);

    if (shop.theme === "lab") {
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
    } else {
      drawSwissFlag(ctx, 110, 96, 56);
      drawRoundedBox(ctx, 140, 216, 450, 102, 6, "#78350f", "#291d18", 3);
    }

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
        shirt: player.shirt || "#dc2626",
        pants: player.pants || "#1d4ed8",
        skin: player.skin || "#f4c29f",
        hair: player.hair || "#291d18",
        accent: player.accent || "#fde047"
      },
      0,
      time
    );

    // SWISSLOS SCRATCH CARD / SWISS LOTTO POPUP TICKET ON COUNTER!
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
        win ? `🎉 WINNER: +CHF ${sr.prize}!!` : "NO WIN THIS TIME — TRY AGAIN!",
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

    const shopFlagCode = shop.country || getZoneCountryCode(currentZone);
    drawRect(ctx, 0, 0, W, 64, "#090d16");
    drawCountryFlag(ctx, shopFlagCode, 18, 14, 36);
    drawCrispText(ctx, shop.name, 82, 41, { size: 22.5, color: "#fde047" });
    drawCrispText(ctx, `LV.${player.level}  •  CHF ${player.chf}.00`, W - 28, 41, {
      size: 22,
      align: "right",
      color: "#4ade80",
      family: FONT_MONO
    });

    drawRoundedBox(ctx, 20, 348, W - 40, 356, 12, "#0f172a", "#475569", 3);
    drawRoundedBox(ctx, 36, 362, W - 72, 62, 8, "#1e293b", shop.accentColor, 2);
    drawCrispText(ctx, `${shop.keeperName}:`, 54, 385, { size: 15.5, color: shop.accentColor });
    drawCrispText(ctx, shopState.message, 54, 410, { size: 16.5, weight: "600", color: "#f8fafc" });

    const t = window.ZCR.t || ((k) => k);
    const allChoices = [...shop.items, { id: "_exit", name: t("shopLeave"), price: 0, isExit: true }];
    const rowStep = allChoices.length >= 6 ? 36 : 42;
    allChoices.forEach((item, idx) => {
      const iy = 448 + idx * rowStep;
      const selected = idx === shopState.cursor;
      const owned =
        (item.skill && player.skills[item.skill]) ||
        (item.grantPass === "halbtax" && player.hasHalbtax) ||
        (item.grantPass === "ga" && player.hasGA) ||
        (item.grantGear && player[item.grantGear]) ||
        (item.trainingId && player.completedTrainings.has(item.trainingId));

      if (selected) {
        drawRoundedBox(ctx, 36, iy - 24, 760, rowStep - 4, 8, "#1d4ed8", "#fde047", 2);
      }

      const nameCol = item.isExit ? "#fca5a5" : owned ? "#94a3b8" : selected ? "#fde047" : "#f8fafc";
      drawCrispText(ctx, (selected ? "►  " : "    ") + item.name, 48, iy, { size: allChoices.length >= 6 ? 16 : 17.5, color: nameCol });

      if (!item.isExit) {
        const priceStr = owned ? t("shopCompleted") : `CHF ${item.price}`;
        drawCrispText(ctx, priceStr, 780, iy, {
          size: allChoices.length >= 6 ? 16.5 : 18,
          align: "right",
          family: FONT_MONO,
          color: owned ? "#38bdf8" : player.chf >= item.price ? "#4ade80" : "#f87171"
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
    if (player.swimGear) eq.push("SWIM");
    if (player.skiGear) eq.push("SKIS");
    if (player.paraglideGear) eq.push("PARAGLIDER");
    drawCrispText(ctx, `${t("shopGear")}: ${eq.length ? eq.join(" • ") : t("shopGearNone")}`, 838, 554, {
      size: 15.5,
      color: "#38bdf8"
    });
    drawCrispText(ctx, `${t("shopPocket")}: ${player.bag ? player.bag.name : t("shopPocketEmpty")}`, 838, 584, {
      size: 15,
      color: "#cbd5e1"
    });

    const curr = allChoices[shopState.cursor];
    drawRoundedBox(ctx, 36, 650, W - 72, 42, 8, "#090d16", "#334155", 1.5);
    const descText = curr.isExit ? t("shopExitDesc") : curr.desc;
    drawCrispText(ctx, descText, 54, 677, { size: 16, weight: "600", color: "#93c5fd" });
  }

  window.ZCR = window.ZCR || {};
  Object.assign(window.ZCR, {
    FONT_UI,
    FONT_MONO,
    drawRect,
    drawRoundedBox,
    drawCrispText,
    drawSwissFlag,
    drawCountryFlag,
    getZoneCountryCode,
    drawSBBClock,
    drawWeaponSprite,
    drawCoin,
    drawFighter,
    drawZoneWorld,
    drawCaptiveRoli,
    drawShopInterior
  });
})();
