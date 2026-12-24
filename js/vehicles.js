// Swiss & Global Vehicles: Trams, Buses, SBB, TGV Lyria, SWISS & United Airlines Jets, Mobility/Taxi & Prime Tower Glass Elevator!
(function () {
  "use strict";

  const FONT_UI = '-apple-system, BlinkMacSystemFont, "Avenir Next", "Segoe UI", sans-serif';
  const FONT_MONO = '"SF Mono", Menlo, Consolas, monospace';

  function rect(ctx, x, y, w, h, col) {
    ctx.fillStyle = col;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function rbox(ctx, x, y, w, h, r, fill, stroke = null, lw = 2) {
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
      ctx.lineWidth = lw;
      ctx.stroke();
    }
    ctx.restore();
  }

  function text(ctx, str, x, y, opts = {}) {
    const {
      size = 17,
      weight = "700",
      family = FONT_UI,
      color = "#ffffff",
      align = "left",
      outline = "#090d16",
      outlineWidth = 3.5,
      maxWidth = 0
    } = opts;
    ctx.save();
    ctx.font = `${weight} ${size}px ${family}`;
    ctx.textAlign = align;
    ctx.lineJoin = "round";
    if (outline && outlineWidth > 0) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = outlineWidth;
      if (maxWidth > 0) ctx.strokeText(str, x, y, maxWidth);
      else ctx.strokeText(str, x, y);
    }
    ctx.fillStyle = color;
    if (maxWidth > 0) ctx.fillText(str, x, y, maxWidth);
    else ctx.fillText(str, x, y);
    ctx.restore();
  }

  // 1. REAL 3-CAR ARTICULATED SWISS TRAM (with Animated Automatic Boarding Doors!)
  function drawVBZTramVehicle(ctx, x, y, routeLabel = "11 PARADEPLATZ", liveryColor = "#005bbb", doorOpen = 0) {
    ctx.save();
    ctx.translate(x, y);
    const dOpen = Math.max(0, Math.min(1, doorOpen || 0));

    // 3D Grounded Undercarriage Cast Shadow Beneath Tram
    ctx.fillStyle = "rgba(4, 9, 20, 0.36)";
    ctx.beginPath();
    ctx.ellipse(264, 113, 256, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3D Perspective Sloped Roof Plane (gives unmistakable 2.5D volume to the VBZ Tram!)
    ctx.fillStyle = "#e2e8f0";
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(24, 2);
    ctx.lineTo(42, -10);
    ctx.lineTo(516, -10);
    ctx.lineTo(500, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(96, 4);
    ctx.lineTo(68, -42);
    ctx.lineTo(108, -84);
    ctx.stroke();
    rect(ctx, 88, -86, 40, 4, "#1e293b");

    rbox(ctx, 36, -8, 92, 10, 4, "#e2e8f0", "#475569", 1.5);
    rbox(ctx, 376, -8, 94, 10, 4, "#e2e8f0", "#475569", 1.5);

    for (const bx of [54, 232, 412]) {
      rect(ctx, bx, 102, 58, 10, "#1e293b");
      rect(ctx, bx + 8, 108, 14, 5, "#64748b");
      rect(ctx, bx + 36, 108, 14, 5, "#64748b");
    }

    for (const gx of [172, 336]) {
      rect(ctx, gx, 6, 18, 96, "#1e293b");
      for (let s = 3; s < 16; s += 4) rect(ctx, gx + s, 8, 2, 92, "#475569");
    }

    ctx.beginPath();
    ctx.moveTo(24, 2);
    ctx.lineTo(173, 2);
    ctx.lineTo(173, 104);
    ctx.lineTo(6, 104);
    ctx.lineTo(0, 68);
    ctx.closePath();
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#0f172a";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(2, 66);
    ctx.lineTo(173, 66);
    ctx.lineTo(173, 102);
    ctx.lineTo(7, 102);
    ctx.closePath();
    ctx.fillStyle = liveryColor;
    ctx.fill();
    rect(ctx, 24, 4, 149, 8, liveryColor);

    ctx.beginPath();
    ctx.moveTo(24, 12);
    ctx.lineTo(48, 12);
    ctx.lineTo(48, 60);
    ctx.lineTo(4, 60);
    ctx.closePath();
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    rbox(ctx, 6, 72, 14, 10, 3, "#fef08a");
    rbox(ctx, 24, 70, 26, 20, 4, "#ffffff");
    text(ctx, routeLabel.split(" ")[0], 37, 85, { size: 12, align: "center", color: liveryColor, outline: null });

    rbox(ctx, 56, 20, 52, 42, 3, "#0f172a", "#94a3b8", 1.5);
    // Front Double Boarding Door (118..160) — Slides Open to Reveal Warm Lit Tram Cabin!
    rbox(ctx, 118, 18, 42, 78, 3, dOpen > 0.02 ? "#fef08a" : "#0f172a", "#facc15", 2.5);
    if (dOpen > 0.02) {
      rect(ctx, 120, 84, 38, 11, "#475569");
      const leafW = Math.max(3, Math.round(20 * (1 - dOpen * 0.84)));
      rbox(ctx, 118 - dOpen * 8, 18, leafW, 78, 2, "#0f172a", "#facc15", 1.8);
      rbox(ctx, 160 - leafW + dOpen * 8, 18, leafW, 78, 2, "#0f172a", "#facc15", 1.8);
    } else {
      rect(ctx, 138, 20, 2, 74, "#facc15");
    }

    rbox(ctx, 189, 2, 148, 102, 2, "#f8fafc", "#0f172a", 3);
    rect(ctx, 191, 4, 144, 8, liveryColor);
    rect(ctx, 191, 66, 144, 36, liveryColor);
    rbox(ctx, 198, 13, 130, 18, 3, "#0f172a");
    text(ctx, routeLabel, 263, 27, { size: 10.5, align: "center", color: "#facc15", outline: null, family: FONT_MONO });
    rbox(ctx, 198, 34, 60, 28, 3, "#0f172a", "#94a3b8", 1.5);
    if (dOpen === 0 && window.ZCR && window.ZCR.game && window.ZCR.game.player) {
      const pCol = window.ZCR.game.player.shirt || "#dc2626";
      const sCol = window.ZCR.game.player.skin || "#fed7aa";
      rbox(ctx, 218, 40, 14, 12, 4, sCol);
      rbox(ctx, 215, 51, 20, 10, 3, pCol);
    }
    rbox(ctx, 268, 34, 60, 28, 3, "#0f172a", "#94a3b8", 1.5);
    const tramBanner = routeLabel.includes("CABLE")
      ? "SF CABLE CAR"
      : routeLabel.includes("VTA")
      ? "VTA LIGHT RAIL"
      : "VBZ • ZVV";
    // Heraldic Zürich diagonal accent stripe & embodied VBZ + ZVV badge directly on tram flank!
    if (tramBanner === "VBZ • ZVV") {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(191, 66);
      ctx.lineTo(208, 66);
      ctx.lineTo(198, 102);
      ctx.lineTo(191, 102);
      ctx.closePath();
      ctx.fill();
      rbox(ctx, 212, 74, 34, 18, 3, "#ffffff");
      text(ctx, "ZVV", 229, 87, { size: 10.5, align: "center", color: liveryColor, outline: null });
      text(ctx, "VBZ", 274, 88, { size: 13.5, align: "center", color: "#ffffff", outline: null });
    } else {
      text(ctx, tramBanner, 263, 88, { size: 12, align: "center", color: "#ffffff", outline: null });
    }

    ctx.beginPath();
    ctx.moveTo(353, 2);
    ctx.lineTo(500, 2);
    ctx.lineTo(524, 68);
    ctx.lineTo(518, 104);
    ctx.lineTo(353, 104);
    ctx.closePath();
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#0f172a";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(353, 66);
    ctx.lineTo(522, 66);
    ctx.lineTo(517, 102);
    ctx.lineTo(353, 102);
    ctx.closePath();
    ctx.fillStyle = liveryColor;
    ctx.fill();
    rect(ctx, 353, 4, 147, 8, liveryColor);

    rbox(ctx, 364, 18, 42, 78, 3, "#0f172a", "#facc15", 2.5);
    rbox(ctx, 416, 20, 52, 42, 3, "#0f172a", "#94a3b8", 1.5);
    ctx.beginPath();
    ctx.moveTo(476, 12);
    ctx.lineTo(500, 12);
    ctx.lineTo(520, 60);
    ctx.lineTo(476, 60);
    ctx.closePath();
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    rbox(ctx, 504, 72, 12, 10, 3, "#ef4444");

    ctx.restore();
  }

  // 2. WHEELED CITY BUS (with Animated Folding/Sliding Boarding Doors!)
  function drawVBZBusVehicle(ctx, x, y, busLabel = "CITY BUS", stripeCol = "#0284c7", doorOpen = 0) {
    ctx.save();
    ctx.translate(x, y);
    const dOpen = Math.max(0, Math.min(1, doorOpen || 0));
    // 3D Undercarriage Cast Shadow & Perspective Roof Plane!
    ctx.fillStyle = "rgba(4, 9, 20, 0.34)";
    ctx.beginPath();
    ctx.ellipse(174, 118, 174, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e2e8f0";
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(10, 2);
    ctx.lineTo(26, -10);
    ctx.lineTo(358, -10);
    ctx.lineTo(342, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    rbox(ctx, 88, -17, 155, 14, 7, "#cbd5e1", "#334155", 2);
    rbox(ctx, 0, 0, 348, 106, 10, "#f8fafc", "#0f172a", 3);
    rect(ctx, 3, 56, 342, 32, stripeCol);
    rect(ctx, 3, 88, 342, 15, "#1e293b");

    rbox(ctx, -14, 22, 14, 8, 3, "#0f172a");
    rbox(ctx, -16, 26, 8, 22, 3, "#0f172a");

    rbox(ctx, 6, 12, 44, 52, 4, "#0f172a", "#94a3b8", 2);
    rbox(ctx, 8, 72, 14, 10, 4, "#fde047");
    rbox(ctx, 26, 74, 10, 8, 3, "#f97316");

    rbox(ctx, 58, 8, 164, 20, 4, "#0f172a");
    text(ctx, busLabel, 140, 22, { size: 11.5, align: "center", color: "#fb923c", outline: null, family: FONT_MONO });

    rbox(ctx, 58, 32, 66, 36, 4, "#1e293b", "#cbd5e1", 2);
    // Double Bus Boarding Door (132..176) — Opens with Warm Interior Light & Low-Floor Step!
    rbox(ctx, 132, 28, 44, 68, 4, dOpen > 0.02 ? "#fef08a" : "#0f172a", "#38bdf8", 2);
    if (dOpen > 0.02) {
      rect(ctx, 134, 86, 40, 9, "#475569");
      const bLeafW = Math.max(3, Math.round(21 * (1 - dOpen * 0.82)));
      rbox(ctx, 132 - dOpen * 6, 28, bLeafW, 68, 2, "#0f172a", "#38bdf8", 1.6);
      rbox(ctx, 176 - bLeafW + dOpen * 6, 28, bLeafW, 68, 2, "#0f172a", "#38bdf8", 1.6);
    } else {
      rect(ctx, 153, 30, 2, 64, "#38bdf8");
    }
    rbox(ctx, 186, 32, 72, 36, 4, "#1e293b", "#cbd5e1", 2);
    if (dOpen === 0 && window.ZCR && window.ZCR.game && window.ZCR.game.player) {
      const pCol = window.ZCR.game.player.shirt || "#dc2626";
      const sCol = window.ZCR.game.player.skin || "#fed7aa";
      rbox(ctx, 208, 40, 14, 13, 4, sCol);
      rbox(ctx, 205, 52, 20, 14, 3, pCol);
    }
    rbox(ctx, 266, 32, 68, 36, 4, "#1e293b", "#cbd5e1", 2);

    for (const wx of [78, 268]) {
      ctx.beginPath();
      ctx.arc(wx, 106, 22, 0, Math.PI * 2);
      ctx.fillStyle = "#111827";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#374151";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(wx, 106, 10, 0, Math.PI * 2);
      ctx.fillStyle = "#cbd5e1";
      ctx.fill();
    }
    ctx.restore();
  }

  // 3. MOBILITY CAR & METERED TAXI
  function drawMobilityCar(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    // 3D Ground Shadow & Oblique Roof Plane
    ctx.fillStyle = "rgba(4, 9, 20, 0.34)";
    ctx.beginPath();
    ctx.ellipse(106, 84, 104, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fb7185";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(66, 4);
    ctx.lineTo(78, -4);
    ctx.lineTo(168, -4);
    ctx.lineTo(158, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(28, 34);
    ctx.lineTo(66, 4);
    ctx.lineTo(158, 4);
    ctx.lineTo(188, 34);
    ctx.lineTo(206, 42);
    ctx.lineTo(206, 74);
    ctx.lineTo(4, 74);
    ctx.lineTo(4, 42);
    ctx.closePath();
    ctx.fillStyle = "#e11d48";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#0f172a";
    ctx.stroke();

    rbox(ctx, 68, 10, 42, 24, 4, "#0f172a", "#fda4af", 1.5);
    rbox(ctx, 116, 10, 44, 24, 4, "#0f172a", "#fda4af", 1.5);
    rbox(ctx, 192, 46, 12, 10, 3, "#fef08a");
    text(ctx, "mobility", 112, 57, { size: 16, align: "center", color: "#ffffff", outline: "#881337", outlineWidth: 2.5 });

    for (const wx of [46, 164]) {
      ctx.beginPath();
      ctx.arc(wx, 74, 17, 0, Math.PI * 2);
      ctx.fillStyle = "#0f172a";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(wx, 74, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#e2e8f0";
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSwissTaxi(ctx, x, y, isWaymoUS = false) {
    ctx.save();
    ctx.translate(x, y);
    // 3D Ground Shadow & Oblique Roof Plane
    ctx.fillStyle = "rgba(4, 9, 20, 0.34)";
    ctx.beginPath();
    ctx.ellipse(112, 84, 110, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isWaymoUS ? "#e2e8f0" : "#475569";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, 4);
    ctx.lineTo(76, -4);
    ctx.lineTo(174, -4);
    ctx.lineTo(164, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (isWaymoUS) {
      // Autonomous Waymo LiDAR Sensor Dome + Cyan Telemetry Ring!
      rbox(ctx, 98, -22, 40, 18, 7, "#0f172a", "#38bdf8", 2.2);
      rect(ctx, 104, -15, 28, 4, "#38bdf8");
      rbox(ctx, 186, 20, 10, 10, 5, "#0f172a", "#38bdf8", 1.5); // Front bumper LiDAR
    } else {
      rbox(ctx, 92, -14, 52, 16, 4, "#facc15", "#0f172a", 2);
      text(ctx, "TAXI", 118, 0, { size: 11, align: "center", color: "#0f172a", outline: null });
    }

    ctx.beginPath();
    ctx.moveTo(26, 34);
    ctx.lineTo(64, 4);
    ctx.lineTo(164, 4);
    ctx.lineTo(196, 34);
    ctx.lineTo(222, 42);
    ctx.lineTo(222, 74);
    ctx.lineTo(4, 74);
    ctx.lineTo(4, 42);
    ctx.closePath();
    ctx.fillStyle = isWaymoUS ? "#f8fafc" : "#1e293b";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = isWaymoUS ? "#0284c7" : "#facc15";
    ctx.stroke();

    rbox(ctx, 68, 10, 44, 24, 4, "#090d16", "#94a3b8", 1.5);
    rbox(ctx, 118, 10, 46, 24, 4, "#090d16", "#94a3b8", 1.5);
    if (isWaymoUS) {
      rect(ctx, 18, 44, 184, 6, "#0284c7");
      text(ctx, "WAYMO • AI TAXI", 114, 65, { size: 12, align: "center", color: "#0f172a", outline: null });
    } else {
      rect(ctx, 18, 46, 184, 7, "#facc15");
    }

    for (const wx of [48, 176]) {
      ctx.beginPath();
      ctx.arc(wx, 74, 17, 0, Math.PI * 2);
      ctx.fillStyle = "#090d16";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(wx, 74, 8, 0, Math.PI * 2);
      ctx.fillStyle = isWaymoUS ? "#38bdf8" : "#fde047";
      ctx.fill();
    }
    ctx.restore();
  }

  // 3b. SWISS PUBLIBIKE E-BIKE & ELECTRIC E-SCOOTER (SHORT-DISTANCE MICROMOBILITY WITH LIVE HERO RIDER)!
  function drawCutsceneMicromobilityRider(ctx, seatX, seatY, groundY, gripX, gripY, pedalPhase, time) {
    const livePlayer = window.ZCR && window.ZCR.game && window.ZCR.game.player;
    const armColor = (livePlayer && (livePlayer.shirt || livePlayer.accent)) || "#dc2626";
    const handColor = (livePlayer && livePlayer.skin) || "#fed7aa";
    const scarfWave = Math.sin(time * 0.022) * 5;

    if (livePlayer && typeof window.ZCR.drawFighter === "function") {
      // Render the player's actual chosen Mythic Hero seated on the saddle / standing on the scooter deck!
      const riderClone = Object.assign({}, livePlayer, {
        isPlayer: true,
        x: seatX,
        z: groundY,
        y: groundY - seatY,
        supportY: 0,
        facing: 1,
        state: pedalPhase !== null ? "walk" : "idle",
        inWater: false,
        isHydroflying: false,
        isParagliding: false,
        onSkis: false,
        inRobot: false,
        inFighterJet: false,
        microRide: null,
        isIllusion: false,
        windWalkTimer: 0,
        evasionBuffTimer: 0,
        invulnShieldTimer: 0,
        ultTimer: 0,
        demonTimer: 0,
        dizzyTimer: 0,
        stunTimer: 0,
        poisonTimer: 0,
        slowTimer: 0,
        rootTimer: 0,
        scale: 1.15
      });
      window.ZCR.drawFighter(ctx, riderClone, 0, time, riderClone.level || 1);
    } else {
      // Fallback stylized Swiss cyclist if rendered outside an active session
      rbox(ctx, seatX - 9, seatY - 30, 14, 24, 5, "#1e293b", "#090d16", 2);
      rbox(ctx, seatX - 11, seatY - 62, 22, 34, 6, "#dc2626", "#090d16", 2);
      rbox(ctx, seatX - 8, seatY - 86, 20, 22, 6, "#fed7aa", "#090d16", 2);
      rbox(ctx, seatX - 10, seatY - 92, 24, 10, 5, "#005bbb", "#fde047", 1.8);
    }

    // Fluttering Swiss Veloweg Rider Scarf in the slipstream!
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(seatX - 6, seatY - 58);
    ctx.quadraticCurveTo(seatX - 24, seatY - 60 + scarfWave, seatX - 40, seatY - 53 - scarfWave * 0.7);
    ctx.stroke();

    // Extended Rider Arm & Hand Reaching Forward to Grip the Handlebars!
    const shoulderX = seatX + 8;
    const shoulderY = seatY - 54;
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 9.5;
    ctx.beginPath();
    ctx.moveTo(shoulderX, shoulderY);
    ctx.lineTo(gripX - 2, gripY + 2);
    ctx.stroke();
    ctx.strokeStyle = armColor;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(shoulderX, shoulderY);
    ctx.lineTo(gripX - 2, gripY + 2);
    ctx.stroke();
    rbox(ctx, gripX - 6, gripY - 3, 10, 9, 4, handColor, "#090d16", 1.8);
  }

  function drawPubliBikeVehicle(ctx, x, y, time = 0) {
    ctx.save();
    ctx.translate(x, y);
    const spin = time * 0.025;

    // Ground shadow along the Swiss Veloweg
    ctx.fillStyle = "rgba(9, 13, 22, 0.32)";
    ctx.beginPath();
    ctx.ellipse(84, 90, 68, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Back Pedal Crank (behind frame & rider)
    const backPedX = 76 - Math.cos(spin) * 12;
    const backPedY = 68 - Math.sin(spin) * 12;
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(76, 68);
    ctx.lineTo(backPedX, backPedY);
    ctx.stroke();
    rbox(ctx, backPedX - 6, backPedY - 2.5, 12, 5, 2, "#0f172a");

    // Front & Rear Spoked Bicycle Wheels + Yellow PubliBike Mudguards
    for (const wx of [34, 134]) {
      ctx.beginPath();
      ctx.arc(wx, 68, 25, Math.PI * 1.08, Math.PI * 1.92);
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(wx, 68, 21, 0, Math.PI * 2);
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 5.5;
      ctx.stroke();

      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 1.8;
      for (let s = 0; s < 4; s++) {
        const a = spin + (s * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(wx - Math.cos(a) * 18, 68 - Math.sin(a) * 18);
        ctx.lineTo(wx + Math.cos(a) * 18, 68 + Math.sin(a) * 18);
        ctx.stroke();
      }
    }

    // Iconic Cobalt-Blue PubliBike Step-Through Frame + Integrated E-Bike Battery + Saddle!
    ctx.strokeStyle = "#005bbb";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(34, 68);
    ctx.lineTo(76, 68);
    ctx.lineTo(62, 30);
    ctx.moveTo(76, 68);
    ctx.lineTo(118, 36);
    ctx.lineTo(134, 68);
    ctx.stroke();
    rbox(ctx, 76, 40, 32, 12, 4, "#fde047", "#090d16", 1.8); // Yellow E-Battery
    rbox(ctx, 48, 24, 26, 8, 4, "#1e293b", "#090d16", 1.5); // Saddle

    // PLAYER CHARACTER SEATED ON THE PUBLIBIKE SADDLE & PEDALING!
    drawCutsceneMicromobilityRider(ctx, 62, 53, 90, 112, 15, spin, time);

    // Foreground Pedaling Crank, Chainring & Rider Boot on Front Pedal!
    const frontPedX = 76 + Math.cos(spin) * 12;
    const frontPedY = 68 + Math.sin(spin) * 12;
    ctx.beginPath();
    ctx.arc(76, 68, 7, 0, Math.PI * 2);
    ctx.fillStyle = "#94a3b8";
    ctx.fill();
    ctx.strokeStyle = "#090d16";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(76, 68);
    ctx.lineTo(frontPedX, frontPedY);
    ctx.stroke();
    rbox(ctx, frontPedX - 7, frontPedY - 4, 14, 7, 2.5, "#1e293b", "#fde047", 1.4);

    // Foreground Handlebar Stem, Grip & Front PubliBike Basket!
    ctx.strokeStyle = "#005bbb";
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(118, 36);
    ctx.lineTo(114, 16);
    ctx.stroke();
    rbox(ctx, 104, 12, 16, 6, 3, "#0f172a", "#fde047", 1.4); // Handlebar Grip
    rbox(ctx, 122, 20, 22, 18, 4, "#005bbb", "#fde047", 2); // Front PubliBike Basket!
    text(ctx, "PubliBike", 86, 102, { size: 13, align: "center", color: "#fde047" });
    ctx.restore();
  }

  function drawEScooterVehicle(ctx, x, y, time = 0) {
    ctx.save();
    ctx.translate(x, y);

    // Ground shadow under Swiss E-Scooter
    ctx.fillStyle = "rgba(9, 13, 22, 0.32)";
    ctx.beginPath();
    ctx.ellipse(81, 88, 56, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Compact Electric Scooter Wheels
    for (const wx of [36, 126]) {
      ctx.beginPath();
      ctx.arc(wx, 74, 13, 0, Math.PI * 2);
      ctx.fillStyle = "#090d16";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#2dd4bf";
      ctx.stroke();
    }
    // Low Battery Deck
    rbox(ctx, 32, 66, 96, 10, 5, "#0d9488", "#090d16", 2.5);
    rect(ctx, 46, 63, 64, 3, "#fb7185");

    // PLAYER CHARACTER STANDING ON THE SWISS E-SCOOTER DECK & STEERING!
    drawCutsceneMicromobilityRider(ctx, 68, 66, 88, 105, 12, null, time);

    // Foreground Angled T-Bar Steering Column + Handlebar Grip + Bright LED Headlight!
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(122, 68);
    ctx.lineTo(108, 12);
    ctx.stroke();
    rbox(ctx, 96, 8, 22, 7, 3, "#fb7185", "#090d16", 1.8);
    rbox(ctx, 114, 20, 10, 8, 3, "#fef08a"); // Bright LED Headlight!
    text(ctx, "SWISS E-SCOOTER", 82, 102, { size: 12.5, align: "center", color: "#5eead4" });
    ctx.restore();
  }

  // 4. REAL-WORLD COMMERCIAL AIRLINERS (SWISS, UNITED, KOREAN AIR, CHINA EASTERN, SINGAPORE, ANA, QANTAS, BA, LUFTHANSA, AIR FRANCE, AIR CANADA)!
  function drawSwissAirplane(ctx, x, y, airline = "swiss") {
    ctx.save();
    ctx.translate(x, y);

    const liveries = {
      swiss: { tail: "#dc2626", body: "#f8fafc", belly: "#e2e8f0", stripe: null, engine: "#e2e8f0", title: "+ SWISS INTERNATIONAL", titleCol: "#dc2626" },
      united: { tail: "#1d4ed8", body: "#f8fafc", belly: "#cbd5e1", stripe: "#0284c7", engine: "#1d4ed8", title: "UNITED AIRLINES", titleCol: "#1d4ed8" },
      korean: { tail: "#38bdf8", body: "#7dd3fc", belly: "#f8fafc", stripe: "#cbd5e1", engine: "#38bdf8", title: "KOREAN AIR 대한항공", titleCol: "#0f172a" },
      china_eastern: { tail: "#f8fafc", body: "#f8fafc", belly: "#e2e8f0", stripe: "#dc2626", engine: "#1d4ed8", title: "CHINA EASTERN / AIR CHINA", titleCol: "#b91c1c" },
      cathay: { tail: "#0f766e", body: "#f8fafc", belly: "#e2e8f0", stripe: "#14b8a6", engine: "#0f766e", title: "CATHAY PACIFIC 國泰航空", titleCol: "#0f766e" },
      singapore: { tail: "#172554", body: "#f8fafc", belly: "#e2e8f0", stripe: "#d97706", engine: "#172554", title: "SINGAPORE AIRLINES", titleCol: "#1e3a8a" },
      ana: { tail: "#1d4ed8", body: "#f8fafc", belly: "#e2e8f0", stripe: "#0284c7", engine: "#1d4ed8", title: "ANA • INSPIRATION OF JAPAN", titleCol: "#1e3a8a" },
      qantas: { tail: "#dc2626", body: "#f8fafc", belly: "#e2e8f0", stripe: "#dc2626", engine: "#dc2626", title: "QANTAS AIRWAYS", titleCol: "#0f172a" },
      air_nz: { tail: "#090d16", body: "#f8fafc", belly: "#0f172a", stripe: "#14b8a6", engine: "#090d16", title: "AIR NEW ZEALAND", titleCol: "#0f172a" },
      air_canada: { tail: "#090d16", body: "#f8fafc", belly: "#090d16", stripe: "#dc2626", engine: "#090d16", title: "AIR CANADA", titleCol: "#090d16" },
      ba: { tail: "#1e3a8a", body: "#f8fafc", belly: "#172554", stripe: "#dc2626", engine: "#172554", title: "BRITISH AIRWAYS", titleCol: "#1e3a8a" },
      lufthansa: { tail: "#172554", body: "#f8fafc", belly: "#e2e8f0", stripe: "#facc15", engine: "#f8fafc", title: "LUFTHANSA", titleCol: "#172554" },
      air_france: { tail: "#f8fafc", body: "#f8fafc", belly: "#e2e8f0", stripe: "#1d4ed8", engine: "#f8fafc", title: "AIR FRANCE", titleCol: "#1e3a8a" },
      ita: { tail: "#0284c7", body: "#0369a1", belly: "#0284c7", stripe: "#22c55e", engine: "#0284c7", title: "ITA AIRWAYS • ITALIA", titleCol: "#ffffff" },
      iberia: { tail: "#dc2626", body: "#f8fafc", belly: "#e2e8f0", stripe: "#eab308", engine: "#dc2626", title: "IBERIA • ESPAÑA", titleCol: "#dc2626" },
      tap: { tail: "#15803d", body: "#f8fafc", belly: "#e2e8f0", stripe: "#dc2626", engine: "#15803d", title: "TAP AIR PORTUGAL", titleCol: "#15803d" },
      sas: { tail: "#1e3a8a", body: "#f8fafc", belly: "#e2e8f0", stripe: "#0284c7", engine: "#1e3a8a", title: "SAS SCANDINAVIAN", titleCol: "#1e3a8a" },
      icelandair: { tail: "#0369a1", body: "#f8fafc", belly: "#e2e8f0", stripe: "#facc15", engine: "#0369a1", title: "ICELANDAIR • ÍSLAND", titleCol: "#0369a1" },
      aer_lingus: { tail: "#15803d", body: "#f8fafc", belly: "#15803d", stripe: "#22c55e", engine: "#15803d", title: "AER LINGUS • ÉIRE", titleCol: "#15803d" },
      finnair: { tail: "#f8fafc", body: "#f8fafc", belly: "#e2e8f0", stripe: "#1e3a8a", engine: "#f8fafc", title: "FINNAIR • SUOMI", titleCol: "#1e3a8a" },
      austrian: { tail: "#dc2626", body: "#f8fafc", belly: "#dc2626", stripe: "#f8fafc", engine: "#dc2626", title: "AUSTRIAN AIRLINES", titleCol: "#dc2626" },
      klm: { tail: "#0284c7", body: "#38bdf8", belly: "#f8fafc", stripe: "#1e3a8a", engine: "#0284c7", title: "KLM ROYAL DUTCH", titleCol: "#ffffff" },
      luxair: { tail: "#0ea5e9", body: "#f8fafc", belly: "#e2e8f0", stripe: "#dc2626", engine: "#0ea5e9", title: "LUXAIR • LUXEMBOURG", titleCol: "#0284c7" },
      brussels: { tail: "#1e3a8a", body: "#f8fafc", belly: "#e2e8f0", stripe: "#dc2626", engine: "#1e3a8a", title: "BRUSSELS AIRLINES", titleCol: "#1e3a8a" },
      emirates: { tail: "#dc2626", body: "#f8fafc", belly: "#e2e8f0", stripe: "#ca8a04", engine: "#f8fafc", title: "Emirates • طيران الإمارات", titleCol: "#b45309" }
    };
    const lv = liveries[airline] || liveries.swiss;

    // Tail Fin
    ctx.beginPath();
    ctx.moveTo(32, 44);
    ctx.lineTo(4, -56);
    ctx.lineTo(48, -56);
    ctx.lineTo(92, 44);
    ctx.closePath();
    ctx.fillStyle = lv.tail;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#0f172a";
    ctx.stroke();

    // Authentic Tail Emblem by Airline!
    if (airline === "united") {
      ctx.beginPath();
      ctx.arc(42, -16, 18, 0, Math.PI * 2);
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(42, -16, 9, 18, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (airline === "korean") {
      // Red & Blue Taegeuk Circle on Sky-Blue Tail!
      ctx.beginPath();
      ctx.arc(42, -16, 17, Math.PI, 0);
      ctx.fillStyle = "#dc2626";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(42, -16, 17, 0, Math.PI);
      ctx.fillStyle = "#1d4ed8";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (airline === "china_eastern") {
      // Red & Blue Swallow Wings on White Tail!
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(22, -32);
      ctx.lineTo(62, -22);
      ctx.lineTo(36, -12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#1d4ed8";
      ctx.beginPath();
      ctx.moveTo(26, -8);
      ctx.lineTo(64, -14);
      ctx.lineTo(38, 6);
      ctx.closePath();
      ctx.fill();
    } else if (airline === "singapore") {
      // Golden SilverKris Bird on Navy Tail!
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.moveTo(26, 6);
      ctx.lineTo(40, -40);
      ctx.lineTo(58, -8);
      ctx.lineTo(42, -4);
      ctx.closePath();
      ctx.fill();
    } else if (airline === "ana") {
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.moveTo(42, 34);
      ctx.lineTo(26, -54);
      ctx.lineTo(48, -54);
      ctx.lineTo(74, 34);
      ctx.closePath();
      ctx.fill();
      text(ctx, "ANA", 44, -8, { size: 15, align: "center", color: "#ffffff", outline: null });
    } else if (airline === "qantas") {
      // White Flying Kangaroo Triangle/Silhouette on Red Tail!
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(22, 4);
      ctx.lineTo(44, -30);
      ctx.lineTo(64, -16);
      ctx.lineTo(42, -6);
      ctx.closePath();
      ctx.fill();
    } else if (airline === "air_canada") {
      // Red Circle Rondel + Maple Star on Black Tail!
      ctx.beginPath();
      ctx.arc(42, -16, 17, 0, Math.PI * 2);
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 3;
      ctx.stroke();
      rect(ctx, 36, -24, 12, 14, "#dc2626");
    } else if (airline === "lufthansa") {
      ctx.beginPath();
      ctx.arc(42, -16, 17, 0, Math.PI * 2);
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      rect(ctx, 30, -18, 24, 4, "#facc15");
    } else if (airline === "air_france" || airline === "ba") {
      rect(ctx, 20, -42, 12, 68, "#1d4ed8");
      rect(ctx, 35, -42, 10, 68, "#ffffff");
      rect(ctx, 48, -42, 14, 68, "#dc2626");
    } else if (airline === "emirates") {
      // Iconic UAE Tricolore Tail on Emirates A380!
      rect(ctx, 18, -46, 12, 74, "#dc2626");
      rect(ctx, 30, -46, 30, 24, "#15803d");
      rect(ctx, 30, -22, 30, 24, "#ffffff");
      rect(ctx, 30, 2, 30, 26, "#090d16");
    } else if (airline === "ita") {
      rect(ctx, 22, -44, 11, 70, "#16a34a");
      rect(ctx, 33, -44, 11, 70, "#ffffff");
      rect(ctx, 44, -44, 11, 70, "#dc2626");
    } else if (airline === "iberia") {
      rect(ctx, 16, -24, 48, 18, "#facc15");
    } else if (airline === "tap") {
      rect(ctx, 16, -46, 48, 36, "#dc2626");
      text(ctx, "TP", 42, -12, { size: 15, align: "center", color: "#ffffff", outline: null });
    } else if (airline === "sas") {
      text(ctx, "SAS", 42, -10, { size: 15, align: "center", color: "#ffffff", outline: null });
    } else if (airline === "icelandair") {
      rect(ctx, 18, -32, 46, 12, "#22d3ee");
      rect(ctx, 18, -16, 46, 10, "#facc15");
    } else if (airline === "aer_lingus") {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(36, -18, 7, 0, Math.PI * 2);
      ctx.arc(48, -18, 7, 0, Math.PI * 2);
      ctx.arc(42, -28, 7, 0, Math.PI * 2);
      ctx.fill();
    } else if (airline === "finnair") {
      text(ctx, "F", 42, -6, { size: 28, align: "center", color: "#1e3a8a", outline: null });
    } else if (airline === "austrian") {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(22, 4);
      ctx.lineTo(44, -36);
      ctx.lineTo(62, -10);
      ctx.lineTo(44, -14);
      ctx.closePath();
      ctx.fill();
    } else if (airline === "cathay") {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(20, 4);
      ctx.quadraticCurveTo(42, -32, 62, -28);
      ctx.stroke();
    } else if (airline === "air_nz") {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(42, -16, 14, 0.3, Math.PI * 1.65);
      ctx.stroke();
    } else if (airline === "klm") {
      text(ctx, "KLM", 42, -10, { size: 14, align: "center", color: "#ffffff", outline: null });
      rect(ctx, 30, -32, 24, 5, "#facc15");
    } else if (airline === "luxair") {
      rect(ctx, 18, -22, 46, 12, "#dc2626");
      rect(ctx, 18, -10, 46, 8, "#ffffff");
    } else if (airline === "brussels") {
      for (const [dx, dy] of [[32, -26], [42, -26], [52, -26], [37, -14], [47, -14], [42, -2]]) {
        ctx.beginPath();
        ctx.arc(dx, dy, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#ef4444";
        ctx.fill();
      }
    } else {
      // SWISS White Cross on Red Tail
      rect(ctx, 28, -28, 22, 7, "#ffffff");
      rect(ctx, 35.5, -35.5, 7, 22, "#ffffff");
    }

    // Main Fuselage + Belly + Airline Cheatline Stripe
    rbox(ctx, 16, 36, 445, 64, 28, lv.body, "#0f172a", 2.5);
    if (airline === "korean" || airline === "ba" || airline === "air_canada" || airline === "klm" || airline === "air_nz" || airline === "aer_lingus" || airline === "austrian") {
      rbox(ctx, 24, 76, 428, 22, 10, lv.belly);
    }
    if (lv.stripe) {
      rect(ctx, 26, 72, 422, 6, lv.stripe);
    }
    text(ctx, lv.title, 118, 65, { size: 17.5, color: lv.titleCol, outline: null });

    // Cockpit Windows (with Air Canada Raccoon Mask!)
    if (airline === "air_canada") {
      rbox(ctx, 412, 44, 40, 22, 7, "#090d16");
    }
    rbox(ctx, 418, 48, 32, 16, 5, "#0f172a");
    for (let wx = 285; wx < 405; wx += 18) {
      rbox(ctx, wx, 52, 9, 12, 3, "#1e293b");
    }

    ctx.beginPath();
    ctx.moveTo(210, 74);
    ctx.lineTo(155, 110);
    ctx.lineTo(275, 84);
    ctx.closePath();
    ctx.fillStyle = "#cbd5e1";
    ctx.fill();
    rbox(ctx, 205, 92, 56, 24, 10, lv.engine, "#0f172a", 2);
    ctx.restore();
  }

  // 5. RAIL VEHICLES: SBB CFF FFS, SZU S10, TGV LYRIA, CANADA VIA RAIL, SF BART, CALTRAIN ELECTRIC & EURO HIGH-SPEED RAIL!
  function drawSBBTrainVehicle(ctx, x, y, isTGV = false, isSZU = false, doorOpen = 0, trainVariant = null) {
    ctx.save();
    ctx.translate(x, y);
    const dOpen = Math.max(0, Math.min(1, doorOpen || 0));
    const variant = trainVariant || (isTGV ? "tgv" : isSZU ? "szu" : "sbb");
    const isAerodynamic = variant === "tgv" || variant === "euro_rail";
    const isViaRail = variant === "via_rail";
    const isBart = variant === "bart";
    const isCaltrain = variant === "caltrain";
    const isEuroRail = variant === "euro_rail";

    // 3D Undercarriage Rail Shadow & Perspective Sloped Train Roof Plane!
    ctx.fillStyle = "rgba(4, 9, 20, 0.38)";
    ctx.beginPath();
    ctx.ellipse(278, 138, 272, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    const roofCol =
      isViaRail ? "#cbd5e1" : isBart ? "#e2e8f0" : isCaltrain ? "#f8fafc" : isEuroRail ? "#f8fafc" : isTGV ? "#f8fafc" : isSZU ? "#fb923c" : "#f87171";
    ctx.fillStyle = roofCol;
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(isAerodynamic ? 68 : 32, 0);
    ctx.lineTo((isAerodynamic ? 68 : 32) + 20, -11);
    ctx.lineTo(566, -11);
    ctx.lineTo(548, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Overhead Electric Pantograph (Electric trains only — VIA Rail Canada diesel-electric & BART 3rd-rail omit overhead wire!)
    if (!isViaRail && !isBart) {
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(115, 2);
      ctx.lineTo(95, -36);
      ctx.lineTo(135, -66);
      ctx.stroke();
      rect(ctx, 115, -68, 38, 4, "#1e293b");
    }

    const bodyCol =
      isViaRail ? "#e2e8f0" : isBart ? "#f1f5f9" : isCaltrain ? "#f8fafc" : isEuroRail ? "#f8fafc" : isTGV ? "#e2e8f0" : isSZU ? "#ea580c" : "#ffffff";
    ctx.beginPath();
    ctx.moveTo(isAerodynamic ? 68 : 32, 0);
    ctx.lineTo(548, 0);
    ctx.lineTo(548, 134);
    ctx.lineTo(8, 134);
    ctx.lineTo(0, isAerodynamic ? 98 : 86);
    ctx.closePath();
    ctx.fillStyle = bodyCol;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#0f172a";
    ctx.stroke();

    if (isViaRail) {
      // Authentic VIA Rail Canada "The Canadian" Stainless-Steel + Gold & Navy Livery (ZERO SBB!)
      rect(ctx, 8, 80, 537, 20, "#0f172a");
      rect(ctx, 24, 54, 521, 26, "#eab308");
      rect(ctx, 30, 8, 515, 8, "#0284c7");
      rbox(ctx, 56, 56, 152, 22, 4, "#0f172a");
      text(ctx, "VIA RAIL CANADA", 132, 72, { size: 12.5, align: "center", color: "#fde047", outline: null });
      text(ctx, "THE CANADIAN", 404, 72, { size: 12.5, align: "center", color: "#0f172a", outline: null });
    } else if (isBart) {
      // Authentic SF Bay Area BART Silver & Cyan/Navy Rapid Transit Train!
      rect(ctx, 14, 50, 531, 18, "#0284c7");
      rect(ctx, 12, 68, 533, 24, "#1e3a8a");
      rbox(ctx, 64, 54, 144, 28, 4, "#0f172a", "#38bdf8", 1.5);
      text(ctx, "ba  BART", 136, 73, { size: 15, align: "center", color: "#38bdf8", outline: null });
    } else if (isCaltrain) {
      // Authentic Caltrain Electric (Stadler KISS) Crimson Nose + Glossy Silver-White Double-Deck!
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(32, 0);
      ctx.lineTo(106, 0);
      ctx.lineTo(106, 114);
      ctx.lineTo(8, 114);
      ctx.lineTo(0, 86);
      ctx.closePath();
      ctx.fill();
      rect(ctx, 104, 48, 441, 22, "#dc2626");
      rect(ctx, 104, 72, 441, 16, "#1e293b");
      rbox(ctx, 110, 50, 104, 20, 3, "#ffffff");
      text(ctx, "Caltrain", 162, 65, { size: 13.5, align: "center", color: "#dc2626", outline: null });
    } else if (isEuroRail) {
      // European High-Speed Rail (ICE / Frecciarossa / AVE / ÖBB Railjet)!
      rect(ctx, 26, 48, 519, 26, "#dc2626");
      rect(ctx, 18, 76, 527, 22, "#1e3a8a");
      text(ctx, "EURO RAIL HIGH-SPEED", 185, 67, { size: 14, color: "#ffffff", outline: null });
    } else if (variant === "tgv") {
      rect(ctx, 32, 48, 513, 38, "#dc2626");
      rect(ctx, 18, 86, 527, 26, "#6b21a8");
      text(ctx, "TGV LYRIA • EUROSTAR", 185, 73, { size: 15, color: "#ffffff", outline: null });
    } else if (variant === "szu") {
      // Iconic Orange-Red & White SZU S10 Uetlibergbahn!
      rect(ctx, 28, 50, 517, 42, "#ffffff");
      rbox(ctx, 68, 56, 152, 28, 4, "#ea580c");
      text(ctx, "SZU S10 • UETLIBERG", 144, 75, { size: 12.5, align: "center", color: "#ffffff", outline: null });
    } else {
      // Authentic SBB IC 2000 / RABe 511 KISS Double-Decker: Crisp White Body, Bold Red Cab Nose, Golden 1st-Class Roof Stripe, Black Window Ribbon & Red <+> SBB CFF FFS!
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(32, 0);
      ctx.lineTo(106, 0);
      ctx.lineTo(106, 114);
      ctx.lineTo(8, 114);
      ctx.lineTo(0, 86);
      ctx.closePath();
      ctx.fill();
      rect(ctx, 106, 2, 439, 7, "#facc15"); // Signature SBB 1st-class yellow roof stripe
      rect(ctx, 106, 108, 439, 6, "#dc2626"); // Lower red sill line
      rbox(ctx, 114, 56, 28, 20, 2, "#dc2626");
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(118, 66); ctx.lineTo(138, 66);
      ctx.moveTo(128, 60); ctx.lineTo(128, 72);
      ctx.moveTo(122, 61); ctx.lineTo(118, 66); ctx.lineTo(122, 71);
      ctx.moveTo(134, 61); ctx.lineTo(138, 66); ctx.lineTo(134, 71);
      ctx.stroke();
      text(ctx, "SBB CFF FFS", 148, 71, { size: 13.5, align: "left", color: "#0f172a", outline: null });
    }
    rect(ctx, 10, 114, 535, 17, "#334155");

    ctx.beginPath();
    ctx.moveTo(isAerodynamic ? 68 : 32, 12);
    ctx.lineTo(96, 12);
    ctx.lineTo(96, 46);
    ctx.lineTo(16, 46);
    ctx.closePath();
    ctx.fillStyle = "#0f172a";
    ctx.fill();

    // Automatic Sliding Double Passenger Doors (220..268)!
    const doorFill =
      isViaRail ? "#eab308" : isBart ? "#0284c7" : isCaltrain ? "#dc2626" : isEuroRail ? "#dc2626" : variant === "tgv" ? "#cbd5e1" : variant === "szu" ? "#ea580c" : "#dc2626";
    rbox(ctx, 220, 14, 48, 112, 4, dOpen > 0.02 ? "#fef08a" : "#0f172a", "#f8fafc", 2);
    if (dOpen > 0.02) {
      rect(ctx, 222, 112, 44, 13, "#475569");
      rect(ctx, 218, 124, 52, 5, "#fde047"); // Extendable yellow-edged boarding step!
      const tLeafW = Math.max(4, Math.round(23 * (1 - dOpen * 0.84)));
      rbox(ctx, 220 - dOpen * 10, 14, tLeafW, 112, 3, doorFill, "#0f172a", 1.8);
      rbox(ctx, 268 - tLeafW + dOpen * 10, 14, tLeafW, 112, 3, doorFill, "#0f172a", 1.8);
    } else {
      rbox(ctx, 221, 15, 22, 110, 2, doorFill, "#0f172a", 1.4);
      rbox(ctx, 245, 15, 22, 110, 2, doorFill, "#0f172a", 1.4);
      rbox(ctx, 226, 26, 12, 36, 2, "#0f172a");
      rbox(ctx, 250, 26, 12, 36, 2, "#0f172a");
      rbox(ctx, 239, 70, 4, 4, 2, "#4ade80"); // Iconic green SBB door-open button!
      rbox(ctx, 245, 70, 4, 4, 2, "#4ade80");
    }

    for (let wx = 282; wx < 520; wx += 58) {
      rbox(ctx, wx, 12, 44, 26, 4, "#0f172a", "#cbd5e1", 1.5);
      if (!isTGV) rbox(ctx, wx, 54, 44, 30, 4, "#0f172a", "#64748b", 1.5);
      if (wx === 282 && dOpen === 0 && window.ZCR && window.ZCR.game && window.ZCR.game.player) {
        const pCol = window.ZCR.game.player.shirt || "#dc2626";
        const sCol = window.ZCR.game.player.skin || "#fed7aa";
        rbox(ctx, wx + 15, 60, 13, 12, 4, sCol);
        rbox(ctx, wx + 12, 71, 19, 11, 3, pCol);
      }
    }
    ctx.restore();
  }

  function drawLakeShipVehicle(ctx, x, y, time, boatName = "MS HELVETIA") {
    const rock = Math.sin(time * 0.003) * 3;
    ctx.save();
    ctx.translate(x, y + rock);
    rbox(ctx, 185, -56, 26, 58, 3, "#facc15", "#0f172a", 2.5);
    rbox(ctx, 48, -28, 295, 34, 6, "#ffffff", "#0f172a", 2.5);
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(410, 4);
    ctx.lineTo(378, 52);
    ctx.lineTo(24, 52);
    ctx.closePath();
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#0f172a";
    ctx.stroke();
    rect(ctx, 22, 38, 360, 8, boatName.includes("SF") ? "#0284c7" : "#dc2626");
    text(ctx, boatName, 205, 28, { size: 15, align: "center", color: "#0f172a", outline: "#ffffff", outlineWidth: 3 });
    ctx.restore();
  }

  function drawAlpineGondola(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    rect(ctx, 76, -58, 8, 60, "#334155");
    rbox(ctx, 56, -66, 48, 12, 4, "#1e293b");
    rbox(ctx, 0, 0, 160, 118, 18, "#dc2626", "#0f172a", 3.5);
    rbox(ctx, 12, 16, 64, 56, 6, "#bae6fd", "#0f172a", 2);
    rbox(ctx, 84, 16, 64, 56, 6, "#bae6fd", "#0f172a", 2);
    text(ctx, "BERGBAHN", 80, 98, { size: 14, align: "center", color: "#ffffff", outlineWidth: 3 });
    ctx.restore();
  }

  // 6. AUTHENTIC SWISS REGA H145 AIR-RESCUE HELICOPTER (1414)!
  function drawRegaHelicopter(ctx, x, y, animClock = 0, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    if (scale !== 1) ctx.scale(scale, scale);

    // Landing Skids & Struts
    rect(ctx, 138, 96, 8, 24, "#334155");
    rect(ctx, 242, 96, 8, 24, "#334155");
    rbox(ctx, 102, 118, 186, 8, 4, "#1e293b", "#94a3b8", 1.5);
    ctx.beginPath();
    ctx.moveTo(286, 122);
    ctx.lineTo(304, 110);
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 5;
    ctx.stroke();

    // Red Tail Boom + Shrouded Fenestron Tail Fin with White Swiss Cross
    ctx.beginPath();
    ctx.moveTo(18, 44);
    ctx.lineTo(132, 36);
    ctx.lineTo(132, 62);
    ctx.lineTo(24, 60);
    ctx.closePath();
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#0f172a";
    ctx.stroke();

    // Vertical Tail Fin + Fenestron Ring
    ctx.beginPath();
    ctx.moveTo(6, 56);
    ctx.lineTo(2, -14);
    ctx.lineTo(36, -8);
    ctx.lineTo(44, 58);
    ctx.closePath();
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    ctx.stroke();

    // Swiss Cross on Tail Fin
    rect(ctx, 11, 5, 16, 5, "#ffffff");
    rect(ctx, 16.5, -0.5, 5, 16, "#ffffff");

    // Fenestron Tail Rotor Disc
    ctx.beginPath();
    ctx.arc(23, 44, 13, 0, Math.PI * 2);
    ctx.fillStyle = "#1e293b";
    ctx.fill();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.save();
    ctx.translate(23, 44);
    ctx.rotate(animClock * 0.045);
    rect(ctx, -11, -2, 22, 4, "#cbd5e1");
    rect(ctx, -2, -11, 4, 22, "#cbd5e1");
    ctx.restore();

    // Main Cabin Fuselage (Glacier White Lower + Swiss Rescue Red Upper Cowling)
    ctx.beginPath();
    ctx.moveTo(116, 32);
    ctx.lineTo(256, 26);
    ctx.quadraticCurveTo(318, 38, 324, 78);
    ctx.quadraticCurveTo(318, 100, 276, 100);
    ctx.lineTo(122, 100);
    ctx.quadraticCurveTo(104, 86, 116, 32);
    ctx.closePath();
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#0f172a";
    ctx.stroke();

    // Red Upper Roof & Engine Deck +Diagonal Rescue Stripe
    ctx.beginPath();
    ctx.moveTo(115, 52);
    ctx.lineTo(118, 30);
    ctx.lineTo(260, 26);
    ctx.lineTo(298, 52);
    ctx.closePath();
    ctx.fillStyle = "#dc2626";
    ctx.fill();
    rect(ctx, 126, 20, 96, 12, "#b91c1c");

    // Cockpit Bubble Canopy & Medical Cabin Windows
    ctx.beginPath();
    ctx.moveTo(246, 34);
    ctx.quadraticCurveTo(304, 40, 314, 74);
    ctx.lineTo(246, 74);
    ctx.closePath();
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    rbox(ctx, 254, 42, 34, 12, 4, "rgba(125, 211, 252, 0.35)");

    rbox(ctx, 146, 44, 42, 28, 5, "#1e293b", "#94a3b8", 1.5);
    rbox(ctx, 196, 44, 42, 28, 5, "#1e293b", "#94a3b8", 1.5);

    // Official REGA + Red Cross + 1414 Markings
    rect(ctx, 130, 79, 14, 4, "#dc2626");
    rect(ctx, 135, 74, 4, 14, "#dc2626");
    text(ctx, "REGA", 184, 92, { size: 18, align: "center", color: "#dc2626", outline: null });
    text(ctx, "1414", 242, 91, { size: 13.5, align: "center", color: "#0f172a", family: FONT_MONO, outline: null });

    // Overhead Main Rotor Mast & High-Speed Spinning Rotor Blur!
    rect(ctx, 192, 2, 10, 22, "#334155");
    rbox(ctx, 184, -4, 26, 9, 4, "#0f172a");
    const bladeSpan = 165 * (0.35 + 0.65 * Math.abs(Math.cos(animClock * 0.035)));
    rect(ctx, 197 - bladeSpan, -2, bladeSpan * 2, 4.5, "#1e293b");
    rect(ctx, 197 - 168, -1, 336, 2, "rgba(226, 232, 240, 0.55)");

    ctx.restore();
  }

  // --- ANIMATED PRIME TOWER GLASS ELEVATOR CUTSCENE! ---
  function drawElevatorRideScene(ctx, elevRide, time) {
    const W = 1280;
    const H = 720;
    const { drawFighter } = window.ZCR;

    const progress = 1 - elevRide.timer / elevRide.totalTimer;
    const currFloor = Math.round(
      elevRide.fromFloor + (elevRide.toFloor - elevRide.fromFloor) * progress
    );

    // Panoramic Zürich Skyline scrolling outside the Teal Prime Tower Glass Shaft!
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#090d16");
    sky.addColorStop(0.5, "#0d9488");
    sky.addColorStop(1, "#38bdf8");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    const cityOffsetY = progress * 180;
    rect(ctx, 0, 480 + cityOffsetY, W, 300, "#1e293b");

    // Rushing Steel Floor Beams outside glass shaft!
    const dirSign = elevRide.toFloor > elevRide.fromFloor ? 1 : -1;
    const beamShift = ((time * 0.9 * dirSign) % 140 + 140) % 140;
    for (let by = -140 + beamShift; by < H + 140; by += 140) {
      rect(ctx, 0, by, W, 14, "rgba(15, 23, 42, 0.55)");
    }

    // Left & Right Teal Prime Tower Structural Columns
    rect(ctx, 0, 0, 290, H, "#0f172a");
    rect(ctx, W - 290, 0, 290, H, "#0f172a");
    rect(ctx, 290, 0, 14, H, "#14b8a6");
    rect(ctx, W - 304, 0, 14, H, "#14b8a6");

    // Panoramic Glass Elevator Car in Center!
    rbox(ctx, 410, 145, 460, 440, 16, "rgba(15, 23, 42, 0.72)", "#2dd4bf", 5);
    rbox(ctx, 430, 175, 420, 340, 8, "rgba(186, 230, 253, 0.16)", "#94a3b8", 2);
    rect(ctx, 420, 525, 440, 52, "#334155");

    // Digital Floor Counter Display Inside Elevator!
    rbox(ctx, 535, 160, 210, 48, 8, "#090d16", "#facc15", 2.5);
    const arrow = elevRide.toFloor > elevRide.fromFloor ? "▲" : "▼";
    text(ctx, `${arrow} FLOOR ${String(currFloor).padStart(2, "0")}`, 640, 192, {
      size: 24,
      align: "center",
      color: "#4ade80",
      family: FONT_MONO,
      outline: null
    });

    if (drawFighter) {
      const gp = (window.ZCR.game && window.ZCR.game.player) || {};
      drawFighter(
        ctx,
        {
          x: 640,
          z: 522,
          y: 0,
          facing: 1,
          state: "idle",
          isPlayer: true,
          heroStyle: gp.heroStyle || "paladin",
          shirt: gp.shirt || "#e2e8f0",
          pants: gp.pants || "#1d4ed8",
          skin: gp.skin || "#f4c29f",
          hair: gp.hair || "#eab308",
          accent: gp.accent || "#facc15",
          scale: 1.25
        },
        0,
        time
      );
    }

    rbox(ctx, 320, 44, 640, 74, 12, "rgba(9, 13, 22, 0.9)", "#14b8a6", 3);
    text(ctx, "PRIME TOWER ZÜRICH — HIGH-SPEED GLASS ELEVATOR", 640, 76, {
      size: 21,
      align: "center",
      color: "#fde047"
    });
    text(ctx, `GOING TO FLOOR ${elevRide.toFloor}  •  [SPACE] ARRIVE`, 640, 104, {
      size: 15,
      align: "center",
      color: "#7dd3fc",
      outline: null
    });
  }

  // --- 2-PANE GLOBAL + SWISS TRANSPORT BOARD ---
  function drawTransitMenu(ctx, transitState, currentZoneId, player, caughtAirports) {
    const W = 1280;
    const H = 720;
    const { CITY_GROUPS, ZONES, TRANSIT_MODES, getRouteTransportInfo, computeSwissFare } = window.ZCR;

    ctx.fillStyle = "rgba(9, 13, 22, 0.92)";
    ctx.fillRect(0, 0, W, H);

    rbox(ctx, 36, 18, W - 72, H - 36, 16, "#0f172a", "#dc2626", 3);

    const currZone = ZONES[currentZoneId];
    const t = window.ZCR.t || ((k) => k);
    const zShort = (z) => (window.ZCR.getZoneShortName ? window.ZCR.getZoneShortName(z) : z.shortName);
    const zSub = (z) => (window.ZCR.getZoneSubtitle ? window.ZCR.getZoneSubtitle(z) : z.subtitle);
    const gLabel = (cg) => (window.ZCR.getGroupLabel ? window.ZCR.getGroupLabel(cg) : cg.label);
    const gAgency = (cg) => (window.ZCR.getGroupAgency ? window.ZCR.getGroupAgency(cg) : cg.tramAgency);

    const stationMode = transitState.stationMode || null;
    const reachableGroups = window.ZCR.getReachableCityGroups
      ? window.ZCR.getReachableCityGroups(currentZoneId, stationMode)
      : [];
    const isShMetroBoard = Boolean(
      stationMode === "sh_metro" ||
        stationMode === "city_metro" ||
        stationMode === "yrd_coach" ||
        (reachableGroups.length > 0 && reachableGroups.every((g) => g.id === "shanghai_metro" || g.isCityMetroGroup))
    );
    const isShanghaiOnly = currentZoneId === 24;
    const isAirportBoard = Boolean(
      !isShMetroBoard &&
        (stationMode === "flight" ||
          stationMode === "united" ||
          (reachableGroups.length > 0 && reachableGroups.every((g) => g.isAirportFlightGroup)))
    );

    const curSubRaw =
      window.ZCR.game && window.ZCR.game.player && window.ZCR.getExactCityCellAt
        ? window.ZCR.getExactCityCellAt(window.ZCR.game.player.x, window.ZCR.game.player.z)
        : null;
    const curShCell = curSubRaw && curSubRaw.zoneId === currentZoneId ? curSubRaw : null;
    const cityMetroMeta = window.ZCR.getCityMetroMeta ? window.ZCR.getCityMetroMeta(currentZoneId) : null;
    const curAirDisplay = window.ZCR.getAirportFlightDisplay ? window.ZCR.getAirportFlightDisplay(currZone) : null;
    const headerBg = isShMetroBoard
      ? (cityMetroMeta && cityMetroMeta.color) || "#0284c7"
      : isAirportBoard
      ? "#1e3a8a"
      : "#dc2626";
    const fromLabel = isShMetroBoard
      ? (curShCell && curShCell.subDistrict && curShCell.subDistrict.shortLabel) ||
        (isShanghaiOnly ? "SHANGHAI METRO" : `${currZone.city} METRO`)
      : isAirportBoard
      ? isShanghaiOnly && curShCell && curShCell.subDistrict && curShCell.subDistrict.id === "hongqiao"
        ? "SHANGHAI HONGQIAO INT'L (SHA)"
        : (curShCell && curShCell.subDistrict && curShCell.subDistrict.isAirport && curShCell.subDistrict.enName) ||
          (curAirDisplay && curAirDisplay.name.replace(/^✈\s*/, "")) ||
          zShort(currZone)
      : (curShCell && curShCell.subDistrict && curShCell.subDistrict.shortLabel) || zShort(currZone);
    const activeTabObj = reachableGroups.length > 0 ? reachableGroups[Math.min(transitState.cityTab || 0, reachableGroups.length - 1)] : null;
    const activeTabId = activeTabObj ? activeTabObj.id : "";
    const headerTitle = isShMetroBoard
      ? isShanghaiOnly
        ? activeTabId === "yrd_coach"
          ? `🚌 LONG-DISTANCE COACH • 长途汽车客运站 — ${fromLabel}`
          : activeTabId === "yrd_hsr"
          ? `🚄 YANGTZE DELTA HSR • 高铁火车站 — ${fromLabel}`
          : activeTabId === "hangzhou_metro"
          ? `🚇 HANGZHOU METRO • 杭州地铁 — ${fromLabel}`
          : activeTabId === "ningbo_metro"
          ? `🚇 NINGBO METRO • 宁波轨道交通 — ${fromLabel}`
          : `🚇 SHANGHAI METRO & MAGLEV • 上海地铁与磁浮 — ${fromLabel}`
        : `${(cityMetroMeta && cityMetroMeta.title) || "🚇 LOCAL CITY METRO"} — ${fromLabel}`
      : isAirportBoard
      ? `✈ INT'L AIRPORT DEPARTURES • 国际航班 — ${fromLabel}`
      : t("transitHeader", { from: fromLabel });

    const fmtM = (amt, opts) =>
      window.ZCR && window.ZCR.formatLocalMoney ? window.ZCR.formatLocalMoney(amt, currZone, opts) : `CHF ${amt}`;

    rbox(ctx, 39, 21, W - 78, 58, 14, headerBg);
    text(ctx, headerTitle, 66, 58, {
      size: 20,
      color: "#ffffff",
      outline: null
    });
    text(ctx, fmtM(player.chf, { showCents: true }), W - 64, 58, {
      size: 21,
      align: "right",
      color: "#fef08a",
      family: FONT_MONO,
      outline: null
    });

    // ROW 1: LIVE STATION INFO BANNER & LUCKY TICKET (Clean Direct Ticketing — No Clutter Pass Cards!)
    rbox(ctx, 58, 90, 866, 50, 10, "#162033", "#38bdf8", 2);
    const walletStr = fmtM(player.chf);
    const bannerTitle = isShMetroBoard
      ? isShanghaiOnly
        ? activeTabId === "hangzhou_metro"
          ? `🚇 HANGZHOU METRO • 杭州地铁 ALL 13 LINES (仅限杭州市内)  •  WALLET: ${walletStr}`
          : activeTabId === "ningbo_metro"
          ? `🚇 NINGBO RAIL TRANSIT • 宁波轨道交通 ALL 10 LINES (含宁慈线 • 仅限宁波/慈溪)  •  WALLET: ${walletStr}`
          : activeTabId === "yrd_hsr"
          ? `🚄 YANGTZE DELTA HSR • 沪杭 / 杭甬 / 通苏嘉甬高铁 (仅限高铁火车站上下 • 350 km/h)  •  WALLET: ${walletStr}`
          : activeTabId === "yrd_coach"
          ? `🚌 LONG-DISTANCE COACH • 长途汽车客运站 (上海南站/杭州/慈溪/前湾东方神画/湿地公园/宁波)  •  WALLET: ${walletStr}`
          : `🚇 SHANGHAI METRO & MAGLEV • ALL 22 LINES (7 HSR HUBS • 仅限上海市内)  •  WALLET: ${walletStr}`
        : currentZoneId === 124
        ? `🚇 BEIJING SUBWAY, 2 AIRPORTS (PEK/PKX), 7 HSR HUBS & GREAT WALL • ALL 27 LINES  •  WALLET: ${walletStr}`
        : `🚇 ${currZone.city} METRO & RAPID TRANSIT  •  WALLET: ${walletStr}`
      : isAirportBoard
      ? `✈ INTERNATIONAL FLIGHT DEPARTURES  •  WALLET: ${walletStr}`
      : `🚆 DIRECT TICKETING & TRANSIT BOARD  •  WALLET: ${walletStr}`;
    text(ctx, bannerTitle, 80, 114, {
      size: 14,
      color: "#fde047",
      outline: null
    });
    const yrdBoardHint =
      isShMetroBoard && isShanghaiOnly
        ? activeTabId === "yrd_coach"
          ? "长途汽车客运大巴直达各长途汽车站 (经G60/杭州湾跨海大桥/胜陆高架) • 按 [ENTER] 发车！"
          : activeTabId === "yrd_hsr"
          ? "复兴号高铁仅限高铁火车站之间上下车 (慈溪仅慈溪站1座高铁站) • 按 [ENTER] 发车！"
          : activeTabId === "hangzhou_metro"
          ? "杭州地铁仅限杭州市内 • 前往上海/宁波/慈溪/前湾请先至【杭州东站/杭州南站】换乘高铁或长途汽车！"
          : activeTabId === "ningbo_metro"
          ? "宁波地铁仅限宁波/慈溪 • 前往上海/杭州/前湾东方神画/湿地公园请至【宁波站/慈溪站】换乘高铁或长途汽车！"
          : "上海地铁仅限上海市内 • 前往杭州/宁波/慈溪/前湾东方神画请至【上海虹桥站/上海南站】换乘高铁或长途汽车！"
        : isShMetroBoard
        ? "Select any district & line below • Press [ENTER] to board directly!"
        : isAirportBoard
        ? "Direct flights between international airports worldwide • Press [ENTER] to board!"
        : "Pick a region & station below • Press [Q] to switch mode • [ENTER] to depart!";
    text(ctx, yrdBoardHint, 80, 132, { size: 10.6, color: "#cbd5e1", outline: null });

    rbox(ctx, 936, 90, 286, 50, 10, "#15803d", "#fde047", 2.5);
    const lottoCostStr = fmtM(10, { prettyPrice: true });
    const lottoMaxStr = fmtM(600, { prettyPrice: true });
    const isSwissLotto = Boolean(currZone && (currZone.country === "CH" || (!currZone.country && currZone.id <= 110 && ![21,22,23,24,25,26,27,35,36,37,38,39].includes(currZone.id))));
    text(ctx, isAirportBoard ? `🍀 [L] DUTY-FREE LOTTO — ${lottoCostStr}` : !isSwissLotto || isShMetroBoard ? `🍀 [L] LUCKY TICKET — ${lottoCostStr}` : `🍀 [L] SWISSLOS — ${lottoCostStr}`, 1079, 114, {
      size: 13.0,
      align: "center",
      color: "#fde047",
      outline: null
    });
    text(ctx, isSwissLotto && !isAirportBoard && !isShMetroBoard ? `Scratch Subito! Win up to ${lottoMaxStr}!` : `Instant Scratch Ticket! Win up to ${lottoMaxStr}!`, 1079, 132, { size: 10.5, align: "center", color: "#ffffff", outline: null, maxWidth: 270 });

    // LEFT SIDEBAR + RIGHT PANE: ONLY DIRECTLY REACHABLE REGIONS & DESTINATIONS FOR THIS STATION!
    const getModesFor = (zObj, grpObj = activeTabObj) => {
      if (zObj && zObj.shDistrictId) {
        if (grpObj && grpObj.forcedMode) return [grpObj.forcedMode];
        if (stationMode === "bus" || stationMode === "yrd_coach") return ["bus"];
        return ["sbb", "bus", "taxi"];
      }
      const toId = typeof zObj === "object" && zObj !== null ? zObj.id : zObj;
      return window.ZCR.getStationFilteredModes
        ? window.ZCR.getStationFilteredModes(currentZoneId, toId, stationMode)
        : getRouteTransportInfo(currentZoneId, toId).validModes;
    };
    const getFareFor = (zObj, mKey, grpObj = activeTabObj) => {
      if (zObj && zObj.shDistrictId) {
        if (grpObj && grpObj.isHsrGroup) return 28;
        if (grpObj && grpObj.isCoachGroup) return 18;
        return mKey === "taxi" ? 12 : mKey === "bus" ? 3 : 6;
      }
      return computeSwissFare(currentZoneId, zObj.id, mKey, player);
    };

    if (reachableGroups.length === 0) {
      rbox(ctx, 58, 156, 1164, 460, 12, "#162033", "#475569", 2);
      text(ctx, t("transitNoRoutes"), 640, 390, {
        size: 20,
        align: "center",
        color: "#fca5a5",
        outline: null
      });
    } else {
      const clampedTab = Math.min(transitState.cityTab || 0, reachableGroups.length - 1);
      const tabStep = Math.min(68, Math.floor(408 / reachableGroups.length));
      const tabH = tabStep - 6;

      reachableGroups.forEach((cg, cIdx) => {
        const cy = 152 + cIdx * tabStep;
        const active = clampedTab === cIdx;
        rbox(ctx, 58, cy, 248, tabH, 9, active ? cg.tramColor : "#162033", active ? "#fde047" : "#334155", active ? 3 : 1.5);
        text(ctx, `${gLabel(cg)} (${cg.zones.length})`, 182, cy + (tabH < 42 ? Math.round(tabH * 0.64) : Math.min(23, Math.round(tabH * 0.46))), {
          size: tabH < 42 ? 12.5 : 14,
          align: "center",
          color: "#ffffff",
          maxWidth: 230
        });
        if (tabH >= 42) {
          text(ctx, gAgency(cg), 182, cy + Math.min(41, Math.round(tabH * 0.78)), {
            size: 10.5,
            align: "center",
            color: active ? "#fef08a" : "#94a3b8",
            outline: null,
            maxWidth: 230
          });
        }
      });

      const group = reachableGroups[clampedTab];
      const cityZones = group.zones;
      const clampedIdx = Math.min(transitState.zoneRow || 0, cityZones.length - 1);
      const targetZone = cityZones[clampedIdx];
      const validModes = getModesFor(targetZone);
      const activeMode = validModes.includes(transitState.selectedMode)
        ? transitState.selectedMode
        : validModes[0] || null;

      const MAX_VISIBLE_ROWS = 7;
      const visibleCount = Math.min(MAX_VISIBLE_ROWS, cityZones.length);
      const scrollStart =
        cityZones.length > MAX_VISIBLE_ROWS
          ? Math.max(0, Math.min(cityZones.length - MAX_VISIBLE_ROWS, clampedIdx - Math.floor(MAX_VISIBLE_ROWS / 2)))
          : 0;
      const visibleZones = cityZones.slice(scrollStart, scrollStart + MAX_VISIBLE_ROWS);
      const rowStep = visibleCount >= 7 ? 57 : 64;
      const rowH = rowStep - 5;
      const compact = visibleCount >= 7;

      visibleZones.forEach((z, vIdx) => {
        const rIdx = scrollStart + vIdx;
        const ry = 152 + vIdx * rowStep;
        const selected = rIdx === clampedIdx;
        const zModes = getModesFor(z);
        const mForPrice = zModes.includes(activeMode) ? activeMode : zModes[0];
        const fare = getFareFor(z, mForPrice);

        rbox(
          ctx,
          322,
          ry,
          900,
          rowH,
          9,
          selected ? "#1e3a8a" : "#162033",
          selected ? "#fde047" : "#334155",
          selected ? 3 : 1.5
        );

        const isAirRow = Boolean(group.isAirportFlightGroup);
        const airDisplay = isAirRow && window.ZCR.getAirportFlightDisplay ? window.ZCR.getAirportFlightDisplay(z) : null;
        const zCanton = !isAirRow && window.ZCR.getZoneCantonCode ? window.ZCR.getZoneCantonCode(z) : null;
        const doneCantons = (window.ZCR.game && window.ZCR.game.completedCantons) || new Set();
        if (zCanton && window.ZCR.drawCantonFlag) {
          window.ZCR.drawCantonFlag(ctx, zCanton, 334, ry + Math.round((rowH - 24) / 2), 24);
        } else if (window.ZCR.drawCountryFlag && window.ZCR.getZoneCountryCode) {
          window.ZCR.drawCountryFlag(ctx, window.ZCR.getZoneCountryCode(z), 334, ry + Math.round((rowH - 22) / 2), 22);
        }

        const cantonBadge = zCanton
          ? doneCantons.has(zCanton)
            ? `  ✓[${zCanton}]`
            : `  🎯[${zCanton}]`
          : "";
        const missionFocusId =
          window.ZCR && window.ZCR.getMissionTargetZoneForTransit && window.ZCR.game
            ? window.ZCR.getMissionTargetZoneForTransit(
                window.ZCR.game.story,
                player,
                currentZoneId,
                doneCantons
              )
            : null;
        const visitedSet = (window.ZCR.game && window.ZCR.game.visitedZones) || new Set();
        const isVisited = visitedSet.has(z.id);
        const visitTag = isVisited ? "  ✓" : "  ✨NEW";
        const missionTag = !z.shDistrictId && missionFocusId === z.id ? "  ★ MISSION TARGET" : visitTag;

        const shortTxt = zShort(z);
        const cityTxt = z.city || currZone.city || "";
        const hasCityAlready = cityTxt && shortTxt.toUpperCase().includes(cityTxt.toUpperCase());
        const rowTitle = airDisplay
          ? airDisplay.name
          : z.shDistrictId
          ? `${shortTxt} (${cityTxt})`
          : hasCityAlready
          ? shortTxt
          : `${shortTxt} (${cityTxt})`;
        const rowSub = airDisplay ? airDisplay.subtitle : zSub(z);

        text(ctx, `${selected ? "► " : ""}${rowTitle}${cantonBadge}${missionTag}`, 374, ry + (compact ? 21 : 24), {
          size: compact ? 15 : 17,
          color: !z.shDistrictId && missionFocusId === z.id ? "#4ade80" : selected ? "#fde047" : !isVisited ? "#fef08a" : "#cbd5e1"
        });
        text(ctx, rowSub, 376, ry + (compact ? 40 : 44), {
          size: compact ? 11.5 : 12.5,
          weight: "600",
          color: "#cbd5e1",
          outline: null,
          maxWidth: 700
        });

        const getContextualModeShort = (mKey, destZ) => {
          if (mKey === "euro_rail" && destZ) {
            const pairIds = [currentZoneId, destZ.id];
            if (pairIds.some((id) => [26, 155, 156].includes(id))) return "SHINKANSEN";
            if (pairIds.some((id) => [39, 157].includes(id))) return "KORAIL KTX";
            if (pairIds.every((id) => [35, 113, 154].includes(id)) || pairIds.some((id) => [35, 113, 154].includes(id))) return "DB ICE";
            if (pairIds.some((id) => [111, 112].includes(id))) return "FRECCIAROSSA";
            if (pairIds.some((id) => [114, 115].includes(id))) return "RENFE AVE";
            if (pairIds.some((id) => id === 123)) return "RAILJET";
            if (pairIds.some((id) => [117, 118, 119].includes(id))) return "SJ / VY";
          }
          return (TRANSIT_MODES[mKey] && TRANSIT_MODES[mKey].short) || mKey;
        };
        const modeSummary = z.shDistrictId
          ? `🚇 ${z.shortLinePreview || z.linePreview || "M2"}`
          : zModes.map((m) => getContextualModeShort(m, z)).join(" / ");
        text(ctx, modeSummary, 1072, ry + (compact ? 21 : 24), { size: 11.2, align: "right", color: "#7dd3fc", outline: null });

        const priceStr = fare === 0 ? t("transitFree") : fmtM(fare, { prettyPrice: true });
        text(ctx, priceStr, 1206, ry + Math.round(rowH * 0.62), {
          size: compact ? 15 : 16.5,
          align: "right",
          family: FONT_MONO,
          color: fare === 0 ? "#4ade80" : "#fde047"
        });
      });

      // Scroll Position Indicator Pill when Region Has > 7 Destinations!
      if (cityZones.length > MAX_VISIBLE_ROWS) {
        const upTxt = scrollStart > 0 ? "▲ " : "";
        const dnTxt = scrollStart + MAX_VISIBLE_ROWS < cityZones.length ? " ▼" : "";
        rbox(ctx, 1084, 548, 138, 18, 5, "#1e293b", "#facc15", 1.2);
        text(ctx, `${upTxt}${clampedIdx + 1}/${cityZones.length} [▲/▼]${dnTxt}`, 1153, 561, {
          size: 10.5,
          align: "center",
          family: FONT_MONO,
          color: "#fde047",
          outline: null
        });
      }

      // Official Color-Coded Rapid Transit / Metro Line Strip (All World Cities + SF Bay Area BART/Muni/Caltrain/VTA + Zürich S-Bahn/VBZ!)
      let stripLines = null;
      if ((group.id === "shanghai_metro" || group.isCityMetroGroup) && window.ZCR.getCityMetroLines) {
        stripLines = Array.isArray(group.metroLines) && group.metroLines.length > 0
          ? group.metroLines
          : window.ZCR.getCityMetroLines(currentZoneId);
      } else if (group.id === "USA_BAY") {
        stripLines = [
          { code: "BART_Y", num: "YEL", color: "#facc15" },
          { code: "BART_R", num: "RED", color: "#dc2626" },
          { code: "BART_B", num: "BLU", color: "#0284c7" },
          { code: "BART_G", num: "GRN", color: "#16a34a" },
          { code: "BART_O", num: "ORG", color: "#f97316" },
          { code: "CAL", num: "CALT", color: "#b91c1c" },
          { code: "MJ", num: "J", color: "#ea580c" },
          { code: "MK", num: "K", color: "#38bdf8" },
          { code: "ML", num: "L", color: "#9333ea" },
          { code: "MM", num: "M", color: "#15803d" },
          { code: "MN", num: "N", color: "#1d4ed8" },
          { code: "MT", num: "T", color: "#dc2626" },
          { code: "VTA", num: "VTA", color: "#0284c7" }
        ];
      } else if (group.id === "ZH") {
        stripLines = [
          { code: "S2", num: "S2", color: "#dc2626" },
          { code: "S3", num: "S3", color: "#15803d" },
          { code: "S5", num: "S5", color: "#1d4ed8" },
          { code: "S6", num: "S6", color: "#7c3aed" },
          { code: "S7", num: "S7", color: "#eab308" },
          { code: "S8", num: "S8", color: "#0284c7" },
          { code: "S10", num: "S10", color: "#f97316" },
          { code: "S11", num: "S11", color: "#be123c" },
          { code: "S12", num: "S12", color: "#dc2626" },
          { code: "S14", num: "S14", color: "#0d9488" },
          { code: "S15", num: "S15", color: "#9333ea" },
          { code: "S16", num: "S16", color: "#16a34a" },
          { code: "T4", num: "T4", color: "#005bbb" },
          { code: "T6", num: "T6", color: "#005bbb" },
          { code: "T10", num: "T10", color: "#005bbb" },
          { code: "T11", num: "T11", color: "#005bbb" }
        ];
      }
      if (stripLines && stripLines.length > 0) {
        const hasScrollPill = cityZones.length > MAX_VISIBLE_ROWS;
        const availW = hasScrollPill ? 752 : 892;
        const maxStripW = Math.min(availW, stripLines.length * 104);
        const stripW = Math.floor(maxStripW / Math.max(1, stripLines.length));
        const isLightHex = (hx) => {
          if (!hx || hx[0] !== "#" || hx.length !== 7) return false;
          const r = parseInt(hx.slice(1, 3), 16);
          const g = parseInt(hx.slice(3, 5), 16);
          const b = parseInt(hx.slice(5, 7), 16);
          return r * 0.299 + g * 0.587 + b * 0.114 > 172;
        };
        stripLines.forEach((ln, li) => {
          const lx = 326 + li * stripW;
          const bw = Math.max(20, stripW - 2);
          rbox(ctx, lx, 545, bw, 17, 4, ln.color, "#ffffff", 0.85);
          const darkTxt = ln.code === "M3" || isLightHex(ln.color);
          const lbl = String(ln.num || ln.code || "");
          text(ctx, lbl, lx + bw * 0.5, 557, {
            size: lbl.length > 4 || bw < 28 ? 6.8 : lbl.length > 2 ? 7.8 : 9.0,
            align: "center",
            family: FONT_MONO,
            color: darkTxt ? "#090d16" : "#ffffff",
            outline: null
          });
        });
      }

      // MODE SELECTOR BAR AT BOTTOM RIGHT
      rbox(ctx, 322, 566, 900, 64, 10, "#090d16", "#475569", 2);
      const slotW = Math.min(215, Math.floor(868 / validModes.length) - 8);
      const curShSub =
        targetZone.shDistrictId && curShCell && curShCell.subDistrict ? curShCell : null;
      const bestShLine =
        targetZone.shDistrictId && window.ZCR.pickBestCityMetroLine
          ? window.ZCR.pickBestCityMetroLine(
              currentZoneId,
              (curShSub && curShSub.subDistrict && curShSub.subDistrict.id) || (isShanghaiOnly ? "pvg" : null),
              targetZone.shDistrictId
            )
          : null;
      validModes.forEach((mKey, mIdx) => {
        const m = TRANSIT_MODES[mKey];
        const mx = 336 + mIdx * (slotW + 10);
        const isSel = activeMode === mKey;
        const mFare = getFareFor(targetZone, mKey);
        const modeLbl = targetZone.shDistrictId
          ? mKey === "sbb"
            ? bestShLine
              ? `${bestShLine.isMaglev ? "🚄 磁浮431" : bestShLine.isExpress ? "⚡ " + bestShLine.num : "🚇 " + bestShLine.num}`
              : "🚇 METRO"
            : mKey === "bus"
            ? isShanghaiOnly ? "🚌 SH-BUS" : "🚌 LOCAL BUS"
            : isShanghaiOnly ? "🚕 SH-TAXI" : "🚕 CITY TAXI"
          : mKey === "euro_rail" && targetZone
          ? [26, 155, 156].includes(currentZoneId) || [26, 155, 156].includes(targetZone.id)
            ? "🚅 SHINKANSEN"
            : [39, 157].includes(currentZoneId) || [39, 157].includes(targetZone.id)
            ? "🚄 KORAIL KTX"
            : [35, 113, 154].includes(currentZoneId) || [35, 113, 154].includes(targetZone.id)
            ? "🚄 DB ICE"
            : [111, 112].includes(currentZoneId) || [111, 112].includes(targetZone.id)
            ? "🚄 FRECCIAROSSA"
            : [114, 115].includes(currentZoneId) || [114, 115].includes(targetZone.id)
            ? "🚄 RENFE AVE"
            : m.short
          : m.short;
        const btnBg = isSel ? (targetZone.shDistrictId && mKey === "sbb" && bestShLine ? bestShLine.color : m.badgeColor) : "#1e293b";

        rbox(ctx, mx, 574, slotW, 48, 8, btnBg, isSel ? "#fde047" : "#64748b", isSel ? 3 : 1.5);
        const modePriceStr = mFare === 0 ? t("transitFree") : fmtM(mFare, { prettyPrice: true });
        text(ctx, `${modeLbl}: ${modePriceStr}`, mx + slotW / 2, 604, {
          size: modePriceStr.length > 8 ? 12.2 : 13.8,
          align: "center",
          color: "#ffffff",
          maxWidth: slotW - 14
        });
      });

      let routePreview = "[◄/►] • [▲/▼] • [Q / Click] • [ENTER / J]";
      if (targetZone.shDistrictId) {
        const lnName = bestShLine ? bestShLine.name : `${currZone.city} METRO`;
        routePreview = `🚇 ${lnName}  →  ${targetZone.shortName}  (${targetZone.linePreview || ""})`;
      } else if (activeMode && window.ZCR.getLineRouteDetails) {
        const ld = window.ZCR.getLineRouteDetails(currentZoneId, targetZone.id, activeMode);
        routePreview = `${ld.lineBadge}:  ${ld.stops.join("  →  ")}`;
      }
      const msg = transitState.message || routePreview;
      text(ctx, msg, 514, 668, { size: 13.0, align: "center", color: transitState.message ? "#fde047" : "#7dd3fc", outline: null, maxWidth: 896 });
    }

    // RANDOM UNVISITED DESTINATION BUTTON AT BOTTOM LEFT (x: 58..306, y: 566..630) — GUARANTEED NEVER VISITED!
    const visitedSetAll = (window.ZCR.game && window.ZCR.game.visitedZones) || new Set([currentZoneId]);
    const unvisitedLeft = window.ZCR.getUnvisitedEligibleZones
      ? window.ZCR.getUnvisitedEligibleZones(currentZoneId, visitedSetAll).length
      : 0;
    const langNow = window.ZCR.getLang ? window.ZCR.getLang() : "en";
    const randTitle =
      unvisitedLeft === 0
        ? langNow === "zh"
          ? "🏆 全部地点已探索！"
          : langNow === "de"
          ? "🏆 ALLE ORTE BESUCHT!"
          : "🏆 ALL ZONES EXPLORED!"
        : langNow === "zh"
        ? "🎲 [T] 随机新地点"
        : langNow === "de"
        ? "🎲 [T] ZUFALLSZIEL (NEU)"
        : "🎲 [T] RANDOM NEW PLACE";
    const randSub =
      unvisitedLeft === 0
        ? langNow === "zh"
          ? "无未访问站点"
          : "No unvisited places left"
        : langNow === "zh"
        ? `剩余 ${unvisitedLeft} 个未去过 • 绝不重复!`
        : langNow === "de"
        ? `${unvisitedLeft} unbesucht • garantiert neu!`
        : `${unvisitedLeft} unvisited • never repeats!`;
    rbox(
      ctx,
      58,
      566,
      248,
      64,
      10,
      unvisitedLeft > 0 ? "#6d28d9" : "#1e293b",
      unvisitedLeft > 0 ? "#fde047" : "#475569",
      unvisitedLeft > 0 ? 3 : 1.5
    );
    text(ctx, randTitle, 182, 594, {
      size: 14.5,
      align: "center",
      color: unvisitedLeft > 0 ? "#fef08a" : "#94a3b8"
    });
    text(ctx, randSub, 182, 616, {
      size: 11,
      align: "center",
      color: unvisitedLeft > 0 ? "#e9d5ff" : "#64748b",
      outline: null
    });

    rbox(ctx, 1006, 644, 216, 38, 8, "#334155", "#94a3b8", 1.5);
    text(ctx, t("transitClose"), 1114, 669, { size: 15, align: "center", color: "#fca5a5", outline: null });
  }

  // --- ANIMATED RIDE CUTSCENES WITH LIVE INTERMEDIATE STATIONS (PERLSCHNUR + PASSING PLATFORM SIGNS!) ---
  function drawTransitRideScene(ctx, ride, time) {
    const W = 1280;
    const H = 720;
    const { TRANSIT_MODES, ZONES, CITY_GROUPS } = window.ZCR;
    const modeObj = TRANSIT_MODES[ride.mode];
    const destZone = ZONES[ride.targetZoneId];
    const fromZone = ZONES[ride.fromZoneId];
    const cityGroup = CITY_GROUPS.find((c) => c.filterFn(destZone)) || CITY_GROUPS[0];

    const stops =
      ride.stops && ride.stops.length >= 2
        ? ride.stops
        : [ZONES[ride.fromZoneId || 0].shortName, destZone.shortName];
    const totalT = ride.totalTimer || 480;
    const progress = Math.max(0, Math.min(0.9999, 1 - ride.timer / totalT));

    const isBoarding = ride.phase === "boarding";
    const isAlighting = ride.phase === "alighting";
    const phaseProg =
      isBoarding || isAlighting
        ? Math.max(0, Math.min(1, 1 - (ride.phaseTimer || 0) / Math.max(1, ride.phaseMaxTimer || 54)))
        : 0;
    const transitDoorOpen = isBoarding
      ? phaseProg < 0.22
        ? phaseProg / 0.22
        : phaseProg < 0.78
        ? 1
        : Math.max(0, 1 - (phaseProg - 0.78) / 0.22)
      : isAlighting
      ? phaseProg < 0.22
        ? phaseProg / 0.22
        : phaseProg < 0.82
        ? 1
        : Math.max(0, 1 - (phaseProg - 0.82) / 0.18)
      : 0;

    // Give EVERY station an equal, unhurried dwell window (~2.3s per stop)!
    const rawSlotFloat = progress * stops.length;
    const activeStopIdx = isBoarding
      ? 0
      : isAlighting
      ? stops.length - 1
      : Math.min(stops.length - 1, Math.floor(rawSlotFloat));
    const localT = isBoarding || isAlighting ? 0.5 : rawSlotFloat - activeStopIdx; // 0..1 within this station's window
    const currentStopName = stops[activeStopIdx];
    const nextStopName = activeStopIdx < stops.length - 1 ? stops[activeStopIdx + 1] : null;

    // Station platform sign glides in (0..0.18), PAUSES STILL in center (0.18..0.82 = ~1.5s!), then glides out (0.82..1.0)
    let signOffsetPx = 0;
    let motionSpeed = isBoarding || isAlighting ? 0 : 0.12; // Stopped at platform during boarding & alighting!
    if (!isBoarding && !isAlighting && localT < 0.18 && activeStopIdx > 0) {
      const u = 1 - localT / 0.18; // 1 -> 0
      signOffsetPx = u * u * 860;
      motionSpeed = 0.25 + u * 0.75;
    } else if (!isBoarding && !isAlighting && localT > 0.82 && activeStopIdx < stops.length - 1) {
      const u = (localT - 0.82) / 0.18; // 0 -> 1
      signOffsetPx = -u * u * 860;
      motionSpeed = 0.25 + u * 0.75;
    }
    if (ride.paused) motionSpeed = 0;

    // Smooth Perlschnur bar fill matching activeStopIdx + transition between dots
    const dotTransition = localT <= 0.82 ? 0 : (localT - 0.82) / 0.18;
    const barProgress =
      stops.length <= 1
        ? 1
        : Math.min(1, (activeStopIdx + (activeStopIdx < stops.length - 1 ? dotTransition : 0)) / (stops.length - 1));

    const animClock = ride.paused ? 0 : time;

    if (ride.mode === "rega") {
      // Swiss Alpine Air-Rescue Helicopter Flight Scene!
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#0f172a");
      sky.addColorStop(0.5, "#0284c7");
      sky.addColorStop(1, "#bae6fd");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Scrolling Snow-Capped Swiss Alps Below!
      const peakShift = (animClock * 0.14) % 360;
      for (let p = -1; p < 6; p++) {
        const px = p * 360 - peakShift;
        ctx.fillStyle = "#475569";
        ctx.beginPath();
        ctx.moveTo(px - 80, 520);
        ctx.lineTo(px + 110, 315 + (p % 2) * 35);
        ctx.lineTo(px + 300, 520);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.moveTo(px + 54, 375 + (p % 2) * 20);
        ctx.lineTo(px + 110, 315 + (p % 2) * 35);
        ctx.lineTo(px + 166, 375 + (p % 2) * 20);
        ctx.closePath();
        ctx.fill();
      }
      const bob = Math.sin(animClock * 0.006) * 9;
      drawRegaHelicopter(ctx, 455, 250 + bob, animClock || 12, 1.15);
    } else if (ride.mode === "flight" || ride.mode === "united") {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#090d16");
      sky.addColorStop(0.45, "#1d4ed8");
      sky.addColorStop(1, "#93c5fd");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      for (let c = -1; c < 6; c++) {
        const cx = W - (((animClock * 0.18) + c * 280) % (W + 320));
        const cy = 450 + (c % 3) * 42;
        rbox(ctx, cx, cy, 240, 56, 28, "rgba(255,255,255,0.82)");
        rbox(ctx, cx + 40, cy - 24, 140, 48, 24, "rgba(255,255,255,0.9)");
      }
      const bob = Math.sin(animClock * 0.004) * 8;
      drawSwissAirplane(ctx, 410, 280 + bob, ride.airlineKey || (ride.mode === "united" ? "united" : "swiss"));
    } else if (ride.mode === "mobility" || ride.mode === "taxi") {
      const sky = ctx.createLinearGradient(0, 0, 0, 380);
      sky.addColorStop(0, "#1d4ed8");
      sky.addColorStop(1, "#bae6fd");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, 380);

      const signW = 380;
      const signX = Math.round((W - signW) / 2 + signOffsetPx);
      rect(ctx, signX + signW / 2 - 5, 220, 10, 170, "#94a3b8");
      rbox(ctx, signX, 168, signW, 64, 8, "#15803d", "#ffffff", 3);
      text(ctx, `► ${currentStopName}`, signX + signW / 2, 208, {
        size: 21,
        align: "center",
        color: "#ffffff",
        outline: null
      });

      rect(ctx, 0, 380, W, 60, "#16a34a");
      rect(ctx, 0, 420, W, 300, "#334155");
      for (let dx = -((animClock * 0.38) % 140); dx < W + 140; dx += 140) rect(ctx, dx, 492, 74, 8, "#f8fafc");

      if (ride.mode === "mobility") drawMobilityCar(ctx, 520, 412);
      else drawSwissTaxi(ctx, 510, 412, destZone.city === "USA");
    } else if (ride.mode === "publibike" || ride.mode === "escooter") {
      // Swiss Yellow-Marked Veloweg (Short-Distance Cycle & E-Scooter Lane)!
      const sky = ctx.createLinearGradient(0, 0, 0, 380);
      sky.addColorStop(0, "#0284c7");
      sky.addColorStop(1, "#bbf7d0");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, 380);

      const signW = 390;
      const signX = Math.round((W - signW) / 2 + signOffsetPx);
      rect(ctx, signX + signW / 2 - 4, 220, 8, 165, "#64748b");
      rbox(ctx, signX, 168, signW, 60, 8, "#dc2626", "#ffffff", 3);
      text(ctx, `🚲 ${currentStopName}`, signX + signW / 2, 206, {
        size: 21,
        align: "center",
        color: "#ffffff",
        outline: null
      });

      rect(ctx, 0, 380, W, 44, "#16a34a");
      rect(ctx, 0, 424, W, 296, "#334155");
      // Iconic Yellow Dashed Swiss Veloweg Bike Lane!
      rect(ctx, 0, 442, W, 56, "rgba(234, 179, 8, 0.22)");
      for (let dx = -((animClock * 0.34) % 110); dx < W + 110; dx += 110) {
        rect(ctx, dx, 442, 56, 5, "#facc15");
        rect(ctx, dx, 496, 56, 5, "#facc15");
      }
      if (ride.mode === "publibike") drawPubliBikeVehicle(ctx, 555, 398, animClock);
      else drawEScooterVehicle(ctx, 560, 398, animClock);
    } else if (ride.mode === "gondola") {
      // Panoramic Alpine Bergbahn Gondola Ascent (Snow-Capped Peaks, Lattice Pylons, Passing Cabin, Snowflakes & Live Elevation!)
      const prog = ride.totalTimer > 0 ? Math.max(0, Math.min(1, 1 - ride.timer / ride.totalTimer)) : 0.5;
      const goingUp = Boolean(destZone && (destZone.isSkiZone || destZone.isParaglideZone || destZone.id === 8 || destZone.id === 9));
      const altStart = goingUp ? 1050 : 3020;
      const altEnd = goingUp ? (destZone && destZone.id === 9 ? 2450 : 3020) : 1050;
      const curAlt = Math.round(altStart + (altEnd - altStart) * prog);
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#0b1936");
      sky.addColorStop(0.45, "#1d4ed8");
      sky.addColorStop(1, "#bae6fd");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      // Distant & Midground Snow-Capped Swiss Alpine Peaks parallaxing smoothly
      const mShift = (animClock * 0.6) % 440;
      for (let layer = 0; layer < 2; layer++) {
        ctx.fillStyle = layer === 0 ? "#cbd5e1" : "#f8fafc";
        ctx.beginPath();
        ctx.moveTo(-40, H);
        for (let mx = -440; mx <= W + 440; mx += 220) {
          const px = mx - (layer === 0 ? mShift * 0.4 : mShift);
          const peakY = (layer === 0 ? 255 : 350) + Math.sin(mx * 0.013 + layer * 2) * 58;
          ctx.lineTo(px, peakY);
          ctx.lineTo(px + 110, peakY + 125);
        }
        ctx.lineTo(W + 40, H);
        ctx.closePath();
        ctx.fill();
      }
      // Steep Pine Forest Valley Floor far below
      const slopeGrad = ctx.createLinearGradient(0, 480, 0, H);
      slopeGrad.addColorStop(0, "#e2e8f0");
      slopeGrad.addColorStop(1, "#94a3b8");
      ctx.fillStyle = slopeGrad;
      ctx.beginPath();
      ctx.moveTo(0, 595); ctx.lineTo(W, 435); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();
      // Passing Steel Lattice Cableway Pylons
      const pylonShift = ((animClock * 2.2) % 520);
      for (let i = -1; i <= 3; i++) {
        const tx = W + 140 - pylonShift - i * 520;
        const tyTop = 445 - (tx / W) * 275;
        ctx.strokeStyle = "#334155"; ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(tx - 24, H); ctx.lineTo(tx - 6, tyTop);
        ctx.moveTo(tx + 24, H); ctx.lineTo(tx + 6, tyTop);
        ctx.moveTo(tx - 32, tyTop + 8); ctx.lineTo(tx + 32, tyTop + 8);
        ctx.stroke();
      }
      // Twin Steel Haulage Cables (Opposite Track + Main Track)
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 425); ctx.lineTo(W, 140); ctx.stroke();
      // Passing Oncoming Red Swiss Gondola on Opposite Cable!
      const oppX = W + 120 - ((animClock * 3.8) % (W + 300));
      const oppY = 425 - (oppX / W) * 285;
      ctx.save();
      ctx.translate(oppX, oppY);
      ctx.scale(0.62, 0.62);
      drawAlpineGondola(ctx, -60, -10);
      ctx.restore();
      // Primary Haulage Cable + Hero's Rotating Titlis Rotair Cabin!
      ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 5.5;
      ctx.beginPath(); ctx.moveTo(0, 455); ctx.lineTo(W, 170); ctx.stroke();
      const sway = Math.sin(animClock * 0.055) * 4.5;
      ctx.save();
      ctx.translate(sway, Math.sin(animClock * 0.03) * 2.5);
      drawAlpineGondola(ctx, 560, 316);
      ctx.restore();
      // Gentle Alpine Snowflakes
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      for (let s = 0; s < 32; s++) {
        const sx = ((s * 97 - animClock * (2.2 + (s % 3))) % W + W) % W;
        const sy = ((s * 61 + animClock * (1.6 + (s % 2))) % H + H) % H;
        ctx.beginPath(); ctx.arc(sx, sy, 2 + (s % 2), 0, Math.PI * 2); ctx.fill();
      }
      // Crisp Live Elevation HUD Pill (Swiss Titlis Rotair vs Sierra Nevada Heavenly / Palisades Lake Tahoe!)
      const isTahoeGond = Boolean((destZone && destZone.isTahoeSkiZone) || (fromZone && fromZone.isTahoeSkiZone) || (destZone && destZone.id === 144) || (fromZone && fromZone.id === 144));
      const gondTitle = isTahoeGond
        ? `🚡 HEAVENLY / PALISADES TAHOE GONDOLA • ${Math.round(curAlt * 0.89).toLocaleString()} m (SIERRA NEVADA)`
        : `🚡 TITLIS ROTAIR BERGBAHN • ALTITUDE: ${curAlt.toLocaleString()} m`;
      rbox(ctx, W * 0.5 - 240, 118, 480, 34, 8, "rgba(15, 23, 42, 0.88)", "#38bdf8", 2.0);
      text(ctx, gondTitle, W * 0.5, 140, {
        size: 13.0, align: "center", color: "#fef08a", outline: null
      });
    } else if (ride.mode === "ship") {
      rect(ctx, 0, 0, W, 340, "#0284c7");
      rect(ctx, 0, 340, W, 380, "#0369a1");
      drawLakeShipVehicle(ctx, 430, 355, animClock, destZone.city === "USA" ? "SF BAY FERRY" : "MS HELVETIA");
    } else {
      const isRailMode = ["sbb", "tgv", "via_rail", "bart", "caltrain", "euro_rail"].includes(ride.mode);
      const sky = ctx.createLinearGradient(0, 0, 0, 410);
      sky.addColorStop(0, ride.mode === "tgv" ? "#4c1d95" : ride.mode === "via_rail" ? "#0f172a" : ride.mode === "bart" ? "#0369a1" : "#1e3a8a");
      sky.addColorStop(1, "#93c5fd");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, 410);

      // Station platform & shelter backdrop
      rect(ctx, 0, 335, W, 120, isRailMode ? (ride.mode === "bart" || ride.mode === "caltrain" ? "#334155" : "#15803d") : "#cbd5e1");
      rect(ctx, 0, 442, W, 278, "#475569");

      // Physical Station Sign — pauses STILL in the center at each stop so it is effortless to read!
      const boardW = 390;
      const boardX = Math.round((W - boardW) / 2 + signOffsetPx);
      // Platform canopy & posts
      rbox(ctx, boardX - 30, 250, boardW + 60, 95, 6, "rgba(30, 41, 59, 0.35)");
      rect(ctx, boardX + 64, 218, 8, 148, "#64748b");
      rect(ctx, boardX + boardW - 72, 218, 8, 148, "#64748b");
      const isYellowSign = ride.mode === "tram" || ride.mode === "bus";
      const signFill =
        ride.mode === "via_rail"
          ? "#0f172a"
          : ride.mode === "bart"
          ? "#0284c7"
          : ride.mode === "caltrain"
          ? "#dc2626"
          : isYellowSign
          ? "#fde047"
          : "#005bbb";
      rbox(
        ctx,
        boardX,
        166,
        boardW,
        58,
        8,
        signFill,
        ride.mode === "via_rail" ? "#eab308" : "#ffffff",
        3
      );
      text(ctx, currentStopName, boardX + boardW / 2, 203, {
        size: 22,
        align: "center",
        color: isYellowSign ? "#003380" : ride.mode === "via_rail" ? "#fde047" : "#ffffff",
        outline: null
      });

      const scrollStep = isBoarding || isAlighting ? 0 : (animClock * 0.28 * (0.3 + motionSpeed)) % 320;
      let doorWorldX = 609;
      let doorStepZ = 448;
      let platformWalkZ = 486;
      if (isRailMode) {
        rect(ctx, 0, 458, W, 8, "#cbd5e1");
        for (let px = W - scrollStep; px > -100; px -= 320) rect(ctx, px, 175, 10, 286, "#334155");
        const trainVariant = ride.isSZU ? "szu" : ride.mode;
        drawSBBTrainVehicle(ctx, 365, 322, ride.mode === "tgv", Boolean(ride.isSZU), transitDoorOpen, trainVariant);
        doorWorldX = 609;
        doorStepZ = 448;
        platformWalkZ = 488;
      } else if (ride.mode === "tram") {
        rect(ctx, 0, 246, W, 3, "#1e293b");
        rect(ctx, 0, 434, W, 5, "#cbd5e1");
        const tLabel = ride.lineBadge ? ride.lineBadge.replace("VBZ ", "") : `11 ${destZone.shortName}`;
        drawVBZTramVehicle(ctx, 375, 326, tLabel, ride.badgeColor || cityGroup.tramColor, transitDoorOpen);
        doorWorldX = 516;
        doorStepZ = 424;
        platformWalkZ = 478;
      } else {
        drawVBZBusVehicle(
          ctx,
          460,
          330,
          ride.lineBadge || `${cityGroup.tramAgency} BUS`,
          ride.badgeColor || cityGroup.tramColor,
          transitDoorOpen
        );
        doorWorldX = 614;
        doorStepZ = 428;
        platformWalkZ = 480;
      }

      // Render Character Walking Across Platform INTO Open Train/Tram/Bus Door (Boarding) or OUT Onto Platform (Alighting)!
      if ((isBoarding || isAlighting) && window.ZCR && typeof window.ZCR.drawFighter === "function") {
        const liveP = (window.ZCR.game && window.ZCR.game.player) || {
          isPlayer: true,
          heroStyle: "paladin",
          shirt: "#e2e8f0",
          pants: "#1d4ed8",
          skin: "#f4c29f",
          hair: "#eab308",
          level: 1
        };
        const walkU = isBoarding
          ? Math.max(0, Math.min(1, (phaseProg - 0.10) / 0.68))
          : Math.max(0, Math.min(1, (phaseProg - 0.14) / 0.70));
        const px = isBoarding
          ? doorWorldX - 132 + walkU * 132
          : doorWorldX + walkU * 136;
        const pz = isBoarding
          ? platformWalkZ - walkU * (platformWalkZ - doorStepZ)
          : doorStepZ + walkU * (platformWalkZ - doorStepZ);
        const pScale = isBoarding ? 1.04 - walkU * 0.24 : 0.80 + walkU * 0.24;
        const pAlpha = isBoarding
          ? walkU > 0.76
            ? Math.max(0, 1 - (walkU - 0.76) / 0.24)
            : 1
          : walkU < 0.20
          ? walkU / 0.20
          : 1;
        if (pAlpha > 0.02) {
          const paxClone = Object.assign({}, liveP, {
            isPlayer: true,
            x: px,
            z: pz,
            y: 0,
            supportY: 0,
            facing: 1,
            state: "walk",
            _forcePortalWalk: true,
            _inDoorwayThreshold: true,
            _portalAlpha: pAlpha,
            inWater: false,
            isHydroflying: false,
            isParagliding: false,
            onSkis: false,
            inRobot: false,
            inFighterJet: false,
            microRide: null,
            isIllusion: false,
            windWalkTimer: 0,
            ultTimer: 0,
            demonTimer: 0,
            dizzyTimer: 0,
            stunTimer: 0,
            poisonTimer: 0,
            slowTimer: 0,
            rootTimer: 0,
            scale: pScale
          });
          window.ZCR.drawFighter(ctx, paxClone, 0, time || 120, paxClone.level || 1);
        }
      }
    }

    // TOP HEADER: REAL-LIFE ZVV / SBB DIGITAL PASSENGER DISPLAY!
    const t = window.ZCR.t || ((k) => k);
    rbox(ctx, 110, 18, W - 220, 118, 14, "rgba(9, 13, 22, 0.95)", ride.badgeColor || modeObj.badgeColor, 3.5);
    text(ctx, `${ride.lineBadge || modeObj.name}   •   ${ride.receiptText}`, 640, 52, {
      size: 20,
      align: "center",
      color: "#fde047"
    });

    const mainStopBanner = isBoarding
      ? t("rideBoarding", { stop: stops[0] })
      : isAlighting
      ? t("rideAlighting", { stop: stops[stops.length - 1] })
      : activeStopIdx === 0
      ? t("rideDeparting", { idx: activeStopIdx + 1, total: stops.length, stop: currentStopName })
      : activeStopIdx === stops.length - 1
      ? t("rideArriving", { idx: activeStopIdx + 1, total: stops.length, stop: currentStopName })
      : t("rideAtStation", { idx: activeStopIdx + 1, total: stops.length, stop: currentStopName });
    text(ctx, mainStopBanner, 640, 89, {
      size: 23,
      align: "center",
      color: isAlighting || activeStopIdx === stops.length - 1 ? "#4ade80" : isBoarding ? "#fde047" : "#ffffff"
    });

    const subBanner = ride.paused
      ? t("ridePaused")
      : nextStopName
      ? t("rideNext", { stop: nextStopName })
      : t("rideFinal");
    text(ctx, subBanner, 640, 120, {
      size: 16,
      align: "center",
      color: ride.paused ? "#facc15" : "#7dd3fc",
      outline: null
    });

    // BOTTOM LIVE ZVV / SBB ONBOARD ROUTE STOP STRIP ("PERLSCHNUR")!
    rbox(ctx, 34, 510, W - 68, 138, 14, "rgba(9, 13, 22, 0.95)", "#64748b", 2.5);
    const lineStartX = 114;
    const lineEndX = W - 114;
    const spanW = lineEndX - lineStartX;

    rect(ctx, lineStartX, 554, spanW, 7, "#334155");
    rect(ctx, lineStartX, 554, Math.round(spanW * barProgress), 7, "#4ade80");

    stops.forEach((stName, idx) => {
      const sx = stops.length === 1 ? W / 2 : lineStartX + (idx / (stops.length - 1)) * spanW;
      const passed = idx < activeStopIdx;
      const isCurrent = idx === activeStopIdx;

      if (isCurrent) {
        ctx.beginPath();
        ctx.arc(sx, 557.5, 16, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(250, 204, 21, 0.28)";
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(sx, 557.5, isCurrent ? 11.5 : 8, 0, Math.PI * 2);
      ctx.fillStyle = isCurrent ? "#fde047" : passed ? "#4ade80" : "#1e293b";
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();

      const useTwoRows = stops.length >= 5;
      const labelY = useTwoRows && idx % 2 === 1 ? 626 : 595;
      if (useTwoRows && idx % 2 === 1) {
        rect(ctx, sx - 1, 569, 2, 36, "rgba(148, 163, 184, 0.45)");
      }

      const shortSt = stName.length > 24 ? stName.slice(0, 23) + "…" : stName;
      text(ctx, shortSt, sx, labelY, {
        size: isCurrent ? 16.5 : 14.5,
        align: "center",
        color: isCurrent ? "#fde047" : passed ? "#86efac" : "#f1f5f9",
        outlineWidth: 3
      });
    });

    rbox(ctx, 290, 658, 700, 40, 10, "rgba(15, 23, 42, 0.92)", "#cbd5e1", 1.5);
    text(
      ctx,
      ride.paused ? t("ridePaused") : t("rideControls"),
      640,
      684,
      {
        size: 15,
        align: "center",
        color: "#f8fafc",
        outline: null
      }
    );
  }

  window.ZCR = window.ZCR || {};
  Object.assign(window.ZCR, {
    drawVBZTramVehicle,
    drawVBZBusVehicle,
    drawMobilityCar,
    drawSwissTaxi,
    drawPubliBikeVehicle,
    drawEScooterVehicle,
    drawSwissAirplane,
    drawSBBTrainVehicle,
    drawLakeShipVehicle,
    drawAlpineGondola,
    drawRegaHelicopter,
    drawElevatorRideScene,
    drawTransitMenu,
    drawTransitRideScene
  });
})();
