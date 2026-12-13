// Swiss City Ransom: Global Mission Impossible HD — Main Gameplay, Story Chapters, Elevators, TGV/United Flights & Combat
(function () {
  "use strict";

  const {
    audio,
    FONT_MONO,
    CITY_GROUPS,
    ZONES,
    SHOPS,
    TRANSIT_MODES,
    WEAPON_TYPES,
    HERO_SKILLS,
    HERO_FACTIONS,
    MYTHIC_HEROES,
    getLang,
    setLang,
    cycleLang,
    isHolidayMode,
    toggleHolidayMode,
    t,
    locText,
    getHeroById,
    getHeroSelectTileRect,
    getSkillTargetSpec,
    syncDOMLanguage,
    drawHeroSelectScreen,
    computeSkillMpCost,
    computeSkillCooldownTicks,
    computeAltarReviveCost,
    drawAltarReviveScreen,
    drawGameOverScreen,
    ENEMY_TEMPLATES,
    KO_QUOTES,
    WATER_KO_QUOTES,
    HYDRO_KO_QUOTES,
    SKI_KO_QUOTES,
    PARA_KO_QUOTES,
    MOTO_KO_QUOTES,
    SWISS_WATCHES,
    getWatchSpec,
    BEAST_KO_QUOTES,
    TAUNT_QUOTES,
    SWISS_CANTONS,
    FOXTRAIL_CLUES,
    getZoneCantonCode,
    getCantonInfo,
    getCantonPostX,
    hasMicromobilityStation,
    getZoneMicromobilityDockX,
    getZoneBeastPool,
    getZoneWaterBeastPool,
    getZoneEnemySquadPlan,
    getZoneOutfitVariant,
    getZoneVerticalLayout,
    zoneSupportsVerticalScenes,
    buildSubLevelZone,
    getZoneVerticalPortals,
    getTimeOfDayInfo,
    rollZoneWeather,
    getRouteTransportInfo,
    getStationFilteredModes,
    getReachableCityGroups,
    getUnvisitedEligibleZones,
    pickRandomUnvisitedDestination,
    getLineRouteDetails,
    computeSwissFare,
    createStoryState,
    getCurrentMission,
    getSpecialMissionById,
    getGuideEntries,
    getActiveMissionHudInfo,
    getMissionTargetZoneForTransit,
    GUIDE_LAYOUT,
    getZoneStoryNPC,
    drawMissionDossierModal,
    drawRect,
    drawRoundedBox,
    drawCrispText,
    drawSwissFlag,
    drawCantonFlag,
    drawWeaponSprite,
    drawCoin,
    drawFighter,
    drawPlatformObject,
    drawLadderObject,
    drawVerticalPortal,
    drawTreasureChest,
    drawMysteryBox,
    drawBreakableCrate,
    drawStreetHazard,
    drawGroundShockwave,
    drawWorldAtmosphereAndWeather,
    drawHolidayTree,
    drawHolidayGarland,
    drawHolidayFireworks,
    drawSummonedUnit,
    drawSpellZoneEffect,
    drawSkillProjectile,
    drawZurichRobotMech,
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
    drawShopInterior,
    drawCantonsModal,
    drawElevatorRideScene,
    drawTransitMenu,
    drawTransitRideScene
  } = window.ZCR;

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const VIEW_W = 1280;
  const VIEW_H = 720;
  const Z_MIN = 416;
  const Z_MAX = 696;
  const DOOR_THRESHOLD_Z = 394;

  function syncRetinaResolution() {
    const dpr = Math.min(2.5, window.devicePixelRatio || 1);
    const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : null;
    const cssW = rect && rect.width >= 320 ? rect.width : VIEW_W;
    const cssH = rect && rect.height >= 200 ? rect.height : VIEW_H;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(canvas.width / VIEW_W, 0, 0, canvas.height / VIEW_H, 0, 0);
  }
  syncRetinaResolution();
  window.addEventListener("resize", syncRetinaResolution);

  // --- INPUT STATE ---
  const keys = {};
  const justPressed = {};
  const lastDirTap = { left: 0, right: 0 };
  let dashIntent = 0;

  window.addEventListener("keydown", (e) => {
    const code = e.code;
    if (e.metaKey || code === "MetaLeft" || code === "MetaRight") {
      clearAllHeldKeys();
      return;
    }
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space", "Tab"].includes(code)) {
      e.preventDefault();
    }
    if (!keys[code]) {
      justPressed[code] = true;
      const now = performance.now();
      if (code === "ArrowLeft" || code === "KeyA") {
        if (now - lastDirTap.left < 260) dashIntent = -1;
        lastDirTap.left = now;
      }
      if (code === "ArrowRight" || code === "KeyD") {
        if (now - lastDirTap.right < 260) dashIntent = 1;
        lastDirTap.right = now;
      }
    }
    keys[code] = true;
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "MetaLeft" || e.code === "MetaRight") {
      clearAllHeldKeys();
      return;
    }
    keys[e.code] = false;
    if ((e.code === "ArrowLeft" || e.code === "KeyA") && dashIntent === -1) dashIntent = 0;
    if ((e.code === "ArrowRight" || e.code === "KeyD") && dashIntent === 1) dashIntent = 0;
  });

  function clearAllHeldKeys() {
    for (const k in keys) keys[k] = false;
    for (const k in justPressed) delete justPressed[k];
    dashIntent = 0;
  }

  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("blur", clearAllHeldKeys);
    window.addEventListener("contextmenu", clearAllHeldKeys);
  }
  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearAllHeldKeys();
    });
  }

  function syncHeaderButtonStates() {
    if (btnMission) btnMission.classList.toggle("active", game.mode === "dossier");
    if (btnCantons) btnCantons.classList.toggle("active", game.mode === "cantons");
    if (btnStats) btnStats.classList.toggle("active", game.mode === "stats");
  }

  function toggleOverlayModal(targetMode) {
    const canToggleFrom = ["street", "dossier", "cantons", "stats"];
    if (!canToggleFrom.includes(game.mode)) return;
    if (game.player && (game.player.resurrectTimer || 0) > 0) return;
    game.skillTarget = null;
    game.hitstopTimer = 0;
    if (game.mode === targetMode) {
      game.mode = "street";
    } else {
      game.mode = targetMode;
    }
    syncHeaderButtonStates();
    audio.sfxCursor();
  }

  // Header Buttons
  const btnHoliday = document.getElementById("btn-holiday");
  const btnLang = document.getElementById("btn-lang");
  const btnMission = document.getElementById("btn-mission");
  const btnCantons = document.getElementById("btn-cantons");
  const btnStats = document.getElementById("btn-stats");
  const btnCrt = document.getElementById("btn-crt");
  const btnMute = document.getElementById("btn-mute");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const screenWrapper = document.getElementById("screen-wrapper");

  syncDOMLanguage();

  if (btnFullscreen) {
    const updateFsLabel = () => {
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      btnFullscreen.textContent = isFs ? "⛶ EXIT" : "⛶ FULL";
      btnFullscreen.classList.toggle("active", isFs);
    };
    btnFullscreen.addEventListener("click", (e) => {
      if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      try {
        if (!isFs) {
          const el = document.documentElement;
          if (el.requestFullscreen) el.requestFullscreen();
          else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        } else {
          if (document.exitFullscreen) document.exitFullscreen();
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        }
      } catch (_) {}
      setTimeout(() => {
        updateFsLabel();
        syncRetinaResolution();
      }, 120);
    });
    document.addEventListener("fullscreenchange", () => {
      updateFsLabel();
      syncRetinaResolution();
    });
  }

  if (btnHoliday) {
    btnHoliday.addEventListener("click", (e) => {
      if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
      const on = toggleHolidayMode ? toggleHolidayMode() : false;
      if (on && audio.sfxHolidayBells) audio.sfxHolidayBells();
      else audio.sfxCursor();
      if (audio.desiredTrack) {
        audio.playMusic(audio.desiredTrack, true);
      }
    });
  }

  if (btnLang) {
    btnLang.addEventListener("click", (e) => {
      if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
      cycleLang();
      audio.sfxCursor();
    });
  }

  btnCrt.addEventListener("click", (e) => {
    if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
    const active = screenWrapper.classList.toggle("crt");
    btnCrt.classList.toggle("active", active);
    btnCrt.textContent = active ? t("btnCrtOn") : t("btnCrtOff");
  });

  btnMute.addEventListener("click", (e) => {
    if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
    const muted = audio.toggleMute();
    btnMute.textContent = muted ? t("btnSoundOff") : t("btnSoundOn");
  });

  btnMission.addEventListener("click", (e) => {
    if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
    toggleOverlayModal("dossier");
  });

  if (btnCantons) {
    btnCantons.addEventListener("click", (e) => {
      if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
      toggleOverlayModal("cantons");
    });
  }

  btnStats.addEventListener("click", (e) => {
    if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
    toggleOverlayModal("stats");
  });

  // Live Mouse Tracking & Right-Click Cancel for Hero Skill Targeting!
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    game.mouse.screenX = ((e.clientX - rect.left) / rect.width) * VIEW_W;
    game.mouse.screenY = ((e.clientY - rect.top) / rect.height) * VIEW_H;
    game.mouse.active = true;
  });

  canvas.addEventListener("wheel", (e) => {
    if (game.mode !== "transit_menu" || !game.transitState) return;
    const cityZones = getZonesInSelectedGroup();
    if (!cityZones || cityZones.length <= 1) return;
    e.preventDefault();
    const dir = e.deltaY >= 0 ? 1 : -1;
    game.transitState.zoneRow = Math.max(0, Math.min(cityZones.length - 1, (game.transitState.zoneRow || 0) + dir));
    syncValidTransitMode();
    audio.sfxCursor();
  }, { passive: false });

  // Mouse Click Support across Screens!
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * VIEW_W;
    const my = ((e.clientY - rect.top) / rect.height) * VIEW_H;
    game.mouse.screenX = mx;
    game.mouse.screenY = my;
    game.mouse.active = true;

    // Language Switcher Pills on Title & Hero Select Screens (top-right x: 936..1240, y: 18..68)
    if ((game.mode === "title" || game.mode === "hero_select") && my >= 18 && my <= 68 && mx >= 936 && mx <= 1248) {
      const langIds = ["en", "zh", "de"];
      const lIdx = Math.min(2, Math.floor((mx - 936) / 104));
      setLang(langIds[lIdx]);
      audio.sfxCursor();
      return;
    }

    // Tick Hero Level-Up Celebration Timer Across Street / Shop / Dialogue + Trigger Pending Street Pillar on Return!
    if (game.player) {
      if (game.mode === "street" && game.player.levelUpPendingStreetBurst) {
        game.player.levelUpPendingStreetBurst = false;
        game.player.levelUpMaxTimer = Math.max(game.player.levelUpMaxTimer || 210, 150);
        game.player.levelUpTimer = Math.max(game.player.levelUpTimer || 0, 150);
        game.shakeTimer = Math.max(game.shakeTimer || 0, 10);
        game.shakeMag = Math.max(game.shakeMag || 0, 4.5);
        game.groundWaves.push({ x: game.player.x, z: game.player.z, radius: 18, maxRadius: 175, life: 22, maxLife: 22, isPlayerWave: true });
        addHitSparks(game.player.x - game.camX, game.player.z - game.player.y - 44, "#fde047", 18);
      }
      if ((game.player.levelUpTimer || 0) > 0 && ["street", "portal_anim", "shop", "dialogue", "dossier"].includes(game.mode)) {
        game.player.levelUpTimer--;
        if (game.mode === "street" && game.player.levelUpTimer > 45 && game.player.levelUpTimer % 12 === 0) {
          addHitSparks(game.player.x - game.camX, game.player.z - game.player.y - 52, "#fde047", 3);
        }
      }
    }

    if (game.mode === "title") {
      openHeroSelectNewGame();
      return;
    }

    if (game.mode === "hero_select") {
      for (let i = 0; i < MYTHIC_HEROES.length; i++) {
        const r = getHeroSelectTileRect ? getHeroSelectTileRect(i) : { x: 20 + (i % 4) * 218, y: 76 + Math.floor(i / 4) * 74, w: 210, h: 68 };
        if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) {
          if (game.heroSelectIndex === i) {
            confirmHeroSelection();
          } else {
            game.heroSelectIndex = i;
            audio.sfxCursor();
          }
          return;
        }
      }
      if (my >= 596 && my <= 662) {
        if (mx >= 20 && mx <= 256) {
          pickRandomHeroSelection();
        } else {
          confirmHeroSelection();
        }
        return;
      }
      if (mx >= 896 && mx <= 1260 && my >= 76 && my <= 588) {
        confirmHeroSelection();
        return;
      }
      return;
    }

    if (game.mode === "dialogue") {
      const rects = (game.rpg && game.rpg._uiRects && game.rpg._uiRects.dialogueChoices) || [];
      for (const r of rects) {
        if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) {
          selectDialogueChoice(r.idx);
          return;
        }
      }
      return;
    }

    if (game.mode === "game_over") {
      openHeroSelectNewGame();
      return;
    }

    if (game.mode === "altar_revive") {
      const cost = computeAltarReviveCost(game.player.level);
      if (game.player.chf >= cost && my >= 496 && my <= 558 && mx >= 230 && mx <= 1050) {
        payAltarRevive();
      } else if (game.player.chf < cost) {
        if (game.player.chf >= 10 && my >= 518 && my <= 558 && mx >= 230 && mx <= 1050) {
          playAltarSwisslos();
        } else if (my >= 566 && my <= 610 && mx >= 230 && mx <= 1050) {
          useAltarEmergencyBailout();
        }
      }
      if (my >= 626 && my <= 662) {
        openHeroSelectNewGame();
      }
      return;
    }

    if (game.mode === "dossier") {
      // Clean 2-Tab RPG Story & Special Ops Board click handling!
      if (game.rpg && window.ZCR && window.ZCR.drawStoryAndCareerBoard && game.rpg._uiRects) {
        const ur = game.rpg._uiRects;
        for (const tb of ur.tabs || []) {
          if (mx >= tb.x && mx <= tb.x + tb.w && my >= tb.y && my <= tb.y + tb.h) {
            game.rpg.boardTab = tb.idx;
            audio.sfxCursor();
            return;
          }
        }
        if (ur.failActiveBtn && mx >= ur.failActiveBtn.x && mx <= ur.failActiveBtn.x + ur.failActiveBtn.w && my >= ur.failActiveBtn.y && my <= ur.failActiveBtn.y + ur.failActiveBtn.h) {
          resolveActiveRpgMission(false, "retreat");
          return;
        }
        for (const sb of ur.storyButtons || []) {
          if (mx >= sb.x && mx <= sb.x + sb.w && my >= sb.y && my <= sb.y + sb.h) {
            acceptRpgStoryMission(sb.missionId);
            game.mode = "street";
            syncHeaderButtonStates();
            return;
          }
        }
        if (ur.closeBtn && mx >= ur.closeBtn.x && mx <= ur.closeBtn.x + ur.closeBtn.w && my >= ur.closeBtn.y && my <= ur.closeBtn.y + ur.closeBtn.h) {
          game.mode = "street";
          syncHeaderButtonStates();
          audio.sfxCursor();
          return;
        }
        return;
      }
      const GL = GUIDE_LAYOUT;
      const entries = getGuideEntries ? getGuideEntries(game.story) : [];
      if (GL && entries.length > 0) {
        // 1. Click a Mission Row in Left Sidebar
        if (mx >= GL.listX && mx <= GL.listX + GL.listW) {
          for (let i = 0; i < entries.length; i++) {
            const ry = GL.listY + i * GL.rowStep;
            if (my >= ry && my <= ry + GL.rowH) {
              const alreadySel = game.story.guideSelectedIndex === i;
              game.story.guideSelectedIndex = i;
              if (alreadySel) {
                game.story.trackedMissionId = entries[i].id;
                audio.sfxMissionComplete();
              } else {
                audio.sfxCursor();
              }
              return;
            }
          }
        }
        // 2. Click "★ TRACK THIS MISSION [T]" Button
        const tb = GL.trackBtn;
        if (mx >= tb.x && mx <= tb.x + tb.w && my >= tb.y && my <= tb.y + tb.h) {
          const selIdx = Math.max(0, Math.min(entries.length - 1, game.story.guideSelectedIndex || 0));
          game.story.trackedMissionId = entries[selIdx].id;
          audio.sfxMissionComplete();
          return;
        }
        // 3. Click "► DEPLOY / RESUME" Button or Outside Panel -> Close Guide
        const rb = GL.resumeBtn;
        const inResume = mx >= rb.x && mx <= rb.x + rb.w && my >= rb.y && my <= rb.y + rb.h;
        const outside =
          mx < GL.panelX || mx > GL.panelX + GL.panelW || my < GL.panelY || my > GL.panelY + GL.panelH;
        if (inResume || outside) {
          game.mode = "street";
          syncHeaderButtonStates();
          audio.sfxCursor();
        }
        return;
      }
      game.mode = "street";
      syncHeaderButtonStates();
      audio.sfxCursor();
      return;
    }

    if (game.mode === "cantons") {
      game.mode = "street";
      syncHeaderButtonStates();
      audio.sfxCursor();
      return;
    }

    if (game.mode === "stats") {
      game.mode = "street";
      syncHeaderButtonStates();
      audio.sfxCursor();
      return;
    }

    if (game.mode === "victory") {
      game.mode = "street";
      audio.playMusic("street");
      return;
    }

    if (game.mode === "transit_ride") {
      const r = game.transitRide;
      if (r && r.phase === "boarding") {
        r.phase = "cruising";
        r.phaseTimer = 0;
      } else if (r && r.phase === "cruising" && ["sbb", "tgv", "via_rail", "bart", "caltrain", "euro_rail", "tram", "bus"].includes(r.mode)) {
        r.phase = "alighting";
        r.phaseTimer = 52;
        r.phaseMaxTimer = 52;
        r.timer = 0;
        if (audio.sfxSlideDoor) audio.sfxSlideDoor(true);
      } else {
        finishTransitRide();
      }
      return;
    }

    if (game.mode === "elevator_ride") {
      finishElevatorRide();
      return;
    }

    if (game.mode === "street") {
      if (game.player && (game.player.resurrectTimer || 0) > 0) return;
      const activeSkills = (game.player && game.player.heroSkills) || HERO_SKILLS;
      if (my >= 9 && my <= 55) {
        for (let i = 0; i < activeSkills.length; i++) {
          const sx = 520 + i * 114;
          if (mx >= sx && mx <= sx + 108) {
            triggerSkillSlot(i);
            return;
          }
        }
      }
      // Clickable Live Mission Objective Strip (y: 66..94) -> Open Mission Guide Immediately!
      if (my >= 66 && my <= 94) {
        toggleOverlayModal("dossier");
        return;
      }
      // Clickable 26-Cantons Progress Pill (top-left x: 12..246, y: 98..128)
      if (mx >= 12 && mx <= 246 && my >= 98 && my <= 128) {
        toggleOverlayModal("cantons");
        return;
      }
      // Clickable Mission Guide HUD Pill (top-left x: 254..468, y: 98..128)
      if (mx >= 254 && mx <= 468 && my >= 98 && my <= 128) {
        toggleOverlayModal("dossier");
        return;
      }
      // Driving Swiss Panzer 87 Tank -> Left-Click Anywhere on Battlefield Aims Turret & Fires 120mm Cannon!
      if (game.player && game.player.inTank && (game.player.tankHp || 0) > 0 && my > 128) {
        const worldClickX = mx + game.camX;
        const dxClick = worldClickX - game.player.x;
        if (Math.abs(dxClick) > 12) {
          game.player.facing = dxClick >= 0 ? 1 : -1;
        }
        const turretY = game.player.z - 55;
        const dyClick = my - turretY;
        const rawPitch = Math.atan2(dyClick, Math.max(45, Math.abs(dxClick)));
        game.player.tankBarrelPitch = Math.max(-0.42, Math.min(0.18, rawPitch));
        performPlayerAttack("punch", my);
        return;
      }
    }

    if (game.mode === "transit_menu") {
      const ts = game.transitState;
      if (my >= 90 && my <= 140) {
        if (mx >= 58 && mx <= 336) return buySwissPassCard("halbtax");
        if (mx >= 348 && mx <= 626) return buySwissPassCard("ga");
        if (mx >= 638 && mx <= 924) return toggleEasyRide();
        if (mx >= 936 && mx <= 1222) return buyTransitSwisslos();
      }

      if (mx >= 58 && mx <= 306 && my >= 566 && my <= 630) return travelToRandomUnvisitedDestination();
      if (mx >= 1006 && mx <= 1222 && my >= 644 && my <= 682) return closeTransitBoard();

      const reachableGroups = getReachableCityGroups(game.zoneIndex, ts.stationMode);
      if (reachableGroups.length === 0) return;

      const tabStep = Math.min(68, Math.floor(408 / reachableGroups.length));
      const tabH = tabStep - 6;
      for (let cIdx = 0; cIdx < reachableGroups.length; cIdx++) {
        const cy = 152 + cIdx * tabStep;
        if (mx >= 58 && mx <= 306 && my >= cy && my <= cy + tabH) {
          ts.cityTab = cIdx;
          ts.zoneRow = 0;
          ts.message = "";
          syncValidTransitMode();
          audio.sfxCursor();
          return;
        }
      }

      const cityZones = getZonesInSelectedGroup();
      const MAX_VISIBLE_ROWS = 7;
      const clampedRow = Math.min(ts.zoneRow || 0, Math.max(0, cityZones.length - 1));
      const scrollStart =
        cityZones.length > MAX_VISIBLE_ROWS
          ? Math.max(0, Math.min(cityZones.length - MAX_VISIBLE_ROWS, clampedRow - Math.floor(MAX_VISIBLE_ROWS / 2)))
          : 0;
      const visibleCount = Math.min(MAX_VISIBLE_ROWS, cityZones.length);
      const rowStep = visibleCount >= 7 ? 57 : 64;
      const rowH = rowStep - 5;
      for (let vIdx = 0; vIdx < visibleCount; vIdx++) {
        const rIdx = scrollStart + vIdx;
        const ry = 152 + vIdx * rowStep;
        if (mx >= 322 && mx <= 1222 && my >= ry && my <= ry + rowH) {
          const already = ts.zoneRow === rIdx;
          ts.zoneRow = rIdx;
          syncValidTransitMode();
          if (already) confirmTransitSelection();
          else audio.sfxCursor();
          return;
        }
      }

      const targetZ = cityZones[Math.min(ts.zoneRow, cityZones.length - 1)];
      if (targetZ) {
        const vModes = getStationFilteredModes(game.zoneIndex, targetZ.id, ts.stationMode);
        if (vModes.length > 0 && my >= 574 && my <= 622) {
          const slotW = Math.min(215, Math.floor(868 / vModes.length) - 8);
          for (let mIdx = 0; mIdx < vModes.length; mIdx++) {
            const bx = 336 + mIdx * (slotW + 10);
            if (mx >= bx && mx <= bx + slotW) {
              ts.selectedMode = vModes[mIdx];
              confirmTransitSelection();
              return;
            }
          }
        }
      }
      return;
    }

    if (game.mode === "shop") {
      const shop = SHOPS[game.shopState.shopId];
      if (!shop) return;
      const count = shop.items.length + 1;
      const layout = window.ZCR.getShopRowLayout
        ? window.ZCR.getShopRowLayout(count)
        : { yTop: 432, rowStep: Math.min(42, Math.floor(214 / Math.max(1, count))) };
      for (let idx = 0; idx < count; idx++) {
        const rowTop = layout.yTop + idx * layout.rowStep;
        if (mx >= 36 && mx <= 796 && my >= rowTop && my <= rowTop + layout.rowStep - 2) {
          game.shopState.cursor = idx;
          confirmShopSelection();
          return;
        }
      }
    }
  });

  // --- GAME STATE ---
  let uidCounter = 1;

  function loadSavedHeroSelectIndex() {
    try {
      if (typeof localStorage !== "undefined") {
        const savedId = localStorage.getItem("zcr_last_hero_id");
        if (savedId) {
          const resolved = getHeroById(savedId);
          const foundIdx = MYTHIC_HEROES.findIndex((h) => h.id === resolved.id);
          if (foundIdx >= 0) return foundIdx;
        }
      }
    } catch (_) {}
    return 0; // Start cleanly at index 0 (Zürich ZH — first Swiss Canton in roster)!
  }

  function saveHeroSelectId(heroId) {
    try {
      if (typeof localStorage !== "undefined" && heroId) {
        localStorage.setItem("zcr_last_hero_id", heroId);
      }
    } catch (_) {}
  }

  const game = {
    sessionId: 0,
    mode: "title", // title | hero_select | job_select | dialogue | altar_revive | dossier | street | shop | transit_menu | transit_ride | elevator_ride | stats | victory
    heroSelectIndex: loadSavedHeroSelectIndex(),
    jobSelectIndex: 0,
    rpg: null,
    altarState: { message: "" },
    gameOverInfo: null,
    zoneIndex: 1,
    verticalLevel: 0,
    activeZoneObj: null,
    verticalPortals: [],
    camX: 0,
    bannerTimer: 0,
    fountainCooldown: 0,
    warnCooldown: 0,
    bossDefeated: false,
    story: createStoryState(),
    visitedCities: new Set(),
    visitedZones: new Set(),
    completedCantons: new Set(),
    caughtAirports: new Set(),
    clearedPrimeFloors: new Set(),
    openedChests: new Set(),
    worldMinutes: 630, // Starts at 10:30 AM on Bahnhofstrasse!
    clockTick: 0,
    timePhase: "day",
    isNight: false,
    nocturnalEpochs: 0,
    zoneRespawnState: {},
    weather: "sunny", // sunny | rainy | snowy | indoor
    weatherTimer: 2100,
    hitstopTimer: 0,
    shakeTimer: 0,
    shakeMag: 0,
    transitionAlpha: 0,
    tram: { x: -560, dir: 1, speed: 4.8, waitTimer: 80, bellPlayed: false },
    mouse: { screenX: 640, screenY: 540, active: false },
    skillTarget: null,
    shopState: { shopId: null, cursor: 0, message: "", talkTimer: 0, eatingAnim: 0 },
    transitState: { cityTab: 0, zoneRow: 0, selectedMode: "sbb", stationMode: null, message: "" },
    transitRide: { mode: "sbb", targetZoneId: 0, fareToBill: 0, usedEasyRide: false, receiptText: "", timer: 0 },
    elevatorRide: { fromFloor: 1, toFloor: 18, targetZoneId: 19, timer: 0, totalTimer: 120 },
    player: null,
    enemies: [],
    platforms: [],
    ladders: [],
    chests: [],
    mysteryBoxes: [],
    crates: [],
    hazards: [],
    groundWaves: [],
    hazardKind: "barrel",
    hazardSpawnCd: 240,
    summons: [],
    enemyOrbs: [],
    coins: [],
    groundWeapons: [],
    thrownWeapons: [],
    chaosOrbs: [],
    spellZones: [],
    spellBeams: [],
    particles: [],
    bubbles: [],
    floatTexts: []
  };

  function applyHeroToPlayer(p, heroId, resetResources = false) {
    const hero = getHeroById(heroId);
    p.heroId = hero.id;
    p.heroStyle = hero.style;
    p.cantonCode = hero.canton || "ZH";
    p.flagDress = hero.flagDress || null;
    p.cantonNameObj = hero.cantonName || null;
    p.homeZoneId = typeof hero.homeZoneId === "number" ? hero.homeZoneId : 0;
    p.heroNameObj = hero.name;
    p.name = locText(hero.name);
    p.shirt = hero.shirt;
    p.pants = hero.pants;
    p.skin = hero.skin;
    p.hair = hero.hair;
    p.accent = hero.accent;
    p.passive = hero.passive;
    p.heroSkills = hero.skills;
    p.starlightShieldTimer = 0;
    p.orchardHasteTimer = 0;

    const lvBonusHp = Math.max(0, p.level - 1) * 12;
    const lvBonusMp = Math.max(0, p.level - 1) * 18;
    const prevHpRatio = p.maxHp > 0 ? p.hp / p.maxHp : 1;
    const prevMpRatio = p.maxMp > 0 ? p.mp / p.maxMp : 1;

    p.maxHp = hero.baseHp + lvBonusHp;
    p.maxMp = hero.baseMp + lvBonusMp;
    p.hp = resetResources ? p.maxHp : Math.max(12, Math.round(p.maxHp * prevHpRatio));
    p.mp = resetResources ? p.maxMp : Math.max(10, Math.round(p.maxMp * prevMpRatio));
    p.ultTimer = 0;
    p.ultKind = null;
    p.demonTimer = 0;
    p.evasionBuffTimer = 0;
    p.reincarnationCd = 0;
    p.invulnShieldTimer = 0;
    p.windWalkTimer = 0;
    p.frostArmorTimer = 0;
    p.searingTimer = 0;
    p.roarTimer = 0;
    p.immolationTimer = 0;
    game.skillTarget = null;
    if (!p.skillCds) p.skillCds = {};
    for (const sk of hero.skills) {
      const k = sk.kind || sk.id;
      if (p.skillCds[k] === undefined) p.skillCds[k] = 0;
    }
  }

  function createPlayer(heroId = "paladin") {
    const p = {
      isPlayer: true,
      name: "Dawn Knight",
      heroId,
      heroStyle: "paladin",
      level: 1,
      xp: 0,
      xpNext: 60,
      completedTrainings: new Set(),
      x: 360,
      z: 550,
      y: 0,
      vx: 0,
      vz: 0,
      vy: 0,
      facing: 1,
      state: "idle",
      stateTimer: 0,
      invulnTimer: 0,
      blinkHide: false,
      weapon: null,
      bag: null,
      hasHalbtax: false,
      hasGA: false,
      easyRide: false,
      swimGear: false,
      hydroflyGear: false,
      skiGear: false,
      paraglideGear: false,
      learnedSwiss: false,
      zrhCourierMet: false,
      inWater: false,
      isHydroflying: false,
      onSkis: false,
      isParagliding: false,
      paraglideMounted: false,
      waterGearMode: null, // "hydrofly" | "swim" | null
      ownedWatches: [],
      equippedWatch: null,
      _floorEnemiesLeft: 0,
      hp: 94,
      maxHp: 94,
      mp: 72,
      maxMp: 72,
      mpRegenTick: 0,
      hpRegenTick: 0,
      skillCds: {},
      evasionBuffTimer: 0,
      invulnShieldTimer: 0,
      windWalkTimer: 0,
      frostArmorTimer: 0,
      searingTimer: 0,
      roarTimer: 0,
      immolationTimer: 0,
      demonTimer: 0,
      demonMaxTimer: 900,
      ultTimer: 0,
      ultMaxTimer: 780,
      ultKind: null,
      reincarnationCd: 0,
      resurrectTimer: 0,
      resurrectMaxTimer: 600,
      resurrectCost: 0,
      resurrectFree: false,
      levelUpTimer: 0,
      levelUpMaxTimer: 210,
      levelUpInfo: null,
      levelUpPendingStreetBurst: false,
      inRobot: false,
      robotModel: null,
      robotScale: 1.2,
      robotHp: 0,
      robotMaxHp: 0,
      robotBreakAnim: 0,
      parkedRobot: null,
      drones: [],
      stunTimer: 0,
      dizzyTimer: 0,
      poisonTimer: 0,
      poisonDotTick: 0,
      rootTimer: 0,
      slowTimer: 0,
      ccImmuneTimer: 0,
      chf: 65,
      shirt: "#3b0764",
      pants: "#1e1b4b",
      skin: "#d8b4fe",
      hair: "#1e1b4b",
      accent: "#4ade80",
      stats: { punch: 5, kick: 5, weapon: 6, throw: 5, agility: 7, defense: 5, strength: 5, will: 6 },
      skills: { stoneHands: false, dragonFeet: false, acroCircus: false, grandSlam: false },
      stoneHandsFx: false,
      dragonFeetFx: false,
      acroSpin: false,
      comboStep: 1,
      comboWindowTimer: 0,
      attackMaxTimer: 14,
      onLadder: false,
      activeLadder: null,
      supportY: 0,
      dropThroughTimer: 0,
      ladderStepTick: 0,
      hitTargets: new Set(),
      inFighterJet: false,
      jetCannonToggle: 0,
      inTank: false,
      tankHp: 650,
      tankMaxHp: 650,
      tankRecoil: 0,
      tankCannonCd: 0,
      tankMgCd: 0,
      tankBarrelPitch: 0,
      parkedTank: null,
      microRide: null, // "publibike" | "escooter" | null
      microTimer: 0,
      microHp: 0,
      microMaxHp: 0,
      parkedMicro: null
    };
    applyHeroToPlayer(p, heroId, true);
    return p;
  }

  function grantPlayerLevelUp(levelsGained = 1) {
    const p = game.player;
    const prevLv = p.level;
    const gainCount = Math.max(1, levelsGained || 1);
    for (let i = 0; i < gainCount; i++) {
      p.level++;
      p.maxHp += 12;
      p.hp = p.maxHp;
      p.maxMp += 18;
      p.mp = Math.min(p.maxMp, p.mp + 45);
      p.stats.punch += 1;
      p.stats.kick += 1;
      p.stats.strength += 1;
      p.stats.defense += 1;
      p.xpNext = Math.round(p.xpNext * 1.38);
    }
    audio.sfxLevelUp();
    const hSkills = p.heroSkills || HERO_SKILLS;
    let unlockedSkill = null;
    let unlockMsg = `★ LV.${p.level} (+${gainCount * 18} MAX MP)! ★`;
    if (prevLv < 6 && p.level >= 6 && hSkills[3]) {
      unlockedSkill = `[4] ${locText(hSkills[3].name)}`;
      unlockMsg = `★ LV.${p.level}! ${unlockedSkill}! ★`;
    } else if (prevLv < 4 && p.level >= 4 && hSkills[2]) {
      unlockedSkill = `[3] ${locText(hSkills[2].name)}`;
      unlockMsg = `★ LV.${p.level}! ${unlockedSkill}! ★`;
    } else if (prevLv < 2 && p.level >= 2 && hSkills[1]) {
      unlockedSkill = `[2] ${locText(hSkills[1].name)}`;
      unlockMsg = `★ LV.${p.level}! ${unlockedSkill}! ★`;
    }

    // Dramatic Ascension Visual Ceremony (Golden Sky Pillar, Ground Shockwaves, Wings, Stars & Crest Banner!)
    p.levelUpMaxTimer = 210;
    p.levelUpTimer = 210;
    p.levelUpInfo = {
      prevLv,
      newLv: p.level,
      levelsGained: gainCount,
      hpGain: gainCount * 12,
      mpGain: gainCount * 18,
      statGain: gainCount,
      unlockedSkill
    };
    if (game.mode !== "street") {
      // Carry over a fresh street-pillar burst as soon as player exits a shop/dialogue back to the street!
      p.levelUpPendingStreetBurst = true;
    } else {
      p.levelUpPendingStreetBurst = false;
      game.shakeTimer = Math.max(game.shakeTimer || 0, 12);
      game.shakeMag = Math.max(game.shakeMag || 0, 5);
      game.groundWaves.push({ x: p.x, z: p.z, radius: 18, maxRadius: 175, life: 22, maxLife: 22, isPlayerWave: true });
      addHitSparks(p.x - game.camX, p.z - p.y - 44, "#fde047", 20);
      addHitSparks(p.x - game.camX, p.z - p.y - 68, "#ffffff", 12);
    }
    addFloatText(unlockMsg, p.x - game.camX, p.z - p.y - 128, "#fde047");
  }

  function openHeroSelectNewGame() {
    audio.ensureContext();
    audio.sfxCursor();
    game.skillTarget = null;
    game.hitstopTimer = 0;
    game.mode = "hero_select";
    syncHeaderButtonStates();
  }

  function pickRandomHeroSelection() {
    let nextIdx = Math.floor(Math.random() * MYTHIC_HEROES.length);
    if (MYTHIC_HEROES.length > 1 && nextIdx === game.heroSelectIndex) {
      nextIdx = (nextIdx + 1) % MYTHIC_HEROES.length;
    }
    game.heroSelectIndex = nextIdx;
    audio.sfxCursor();
  }

  function confirmHeroSelection() {
    const chosen = MYTHIC_HEROES[game.heroSelectIndex] || MYTHIC_HEROES[0];
    saveHeroSelectId(chosen.id);
    startNewGame(chosen.id, null, { openPrologue: true });
  }

  function updateHeroSelect() {
    // 4 cols × 7 rows across all 26 Swiss Canton Heroes!
    const total = MYTHIC_HEROES.length;
    let idx = game.heroSelectIndex || 0;
    if (justPressed["ArrowLeft"] || justPressed["KeyA"]) {
      idx = (idx - 1 + total) % total;
      game.heroSelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["ArrowRight"] || justPressed["KeyD"]) {
      idx = (idx + 1) % total;
      game.heroSelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["ArrowUp"] || justPressed["KeyW"]) {
      idx = idx - 4 >= 0 ? idx - 4 : total - 1;
      game.heroSelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["ArrowDown"] || justPressed["KeyS"]) {
      idx = idx + 4 < total ? idx + 4 : idx % 4;
      game.heroSelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["KeyR"]) {
      pickRandomHeroSelection();
    }
    if (justPressed["KeyL"]) {
      cycleLang();
      audio.sfxCursor();
    }
    if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
      confirmHeroSelection();
    }
  }

  function acceptRpgStoryMission(missionId) {
    if (!game.rpg || !window.ZCR || !window.ZCR.startStoryMission) return false;
    const ok = window.ZCR.startStoryMission(game.rpg, missionId);
    if (ok) {
      audio.sfxMissionComplete();
      const c = game.rpg.activeContract;
      if (game.player && c) {
        addFloatText(`📜 ${locText(c.title)}`, VIEW_W / 2, 165, "#fde047");
      }
    }
    return ok;
  }

  function resolveActiveRpgMission(succeeded, reason) {
    if (!game.rpg || !game.rpg.activeContract || !window.ZCR || !window.ZCR.resolveContractOutcome) return null;
    const res = window.ZCR.resolveContractOutcome(game.rpg, game.player, succeeded, reason);
    if (!res) return null;
    if (res.kind === "shift") {
      if (res.succeeded) {
        audio.sfxMissionComplete();
        addFloatText(`💼 SHIFT DONE! +CHF ${res.pay}${res.promoted ? " ★ PROMOTED!" : ""}`, VIEW_W / 2, 168, "#4ade80");
      } else {
        audio.sfxError();
        addFloatText(`💼 SHIFT FAILED (-6 CIVIC REP)`, VIEW_W / 2, 168, "#f87171");
      }
    } else if (res.kind === "story") {
      if (res.rewardXp) gainCombatXP(res.rewardXp);
      if (res.succeeded) {
        audio.sfxMissionComplete();
        addFloatText(`📜 STORY MISSION SUCCEEDED!`, VIEW_W / 2, 168, "#4ade80");
      } else {
        audio.sfxError();
        addFloatText(`🚨 STORY MISSION FAILED — TIMELINE BRANCHED!`, VIEW_W / 2, 168, "#f87171");
      }
      if (res.dialogue && game.mode !== "game_over") {
        game.skillTarget = null;
        game.mode = "dialogue";
        syncHeaderButtonStates();
      }
    }
    return res;
  }

  function selectDialogueChoice(choiceIdx) {
    if (!game.rpg || !game.rpg.activeDialogue || !window.ZCR || !window.ZCR.applyDialogueChoice) return null;
    const res = window.ZCR.applyDialogueChoice(game.rpg, game.player, choiceIdx);
    if (res && res.eff && res.eff.xp) {
      gainCombatXP(res.eff.xp);
    }
    audio.sfxMissionComplete();
    if (res && res.triggerVictory) {
      game.bossDefeated = true;
      game.mode = "victory";
      syncHeaderButtonStates();
      audio.playMusic("victory");
      return res;
    }
    game.mode = "street";
    syncHeaderButtonStates();
    if (game.rpg && game.rpg.activeContract) {
      addFloatText(`🎯 ${locText(game.rpg.activeContract.title)}`, VIEW_W / 2, 146, "#fde047");
    }
    return res;
  }

  function updateDialogueMode() {
    if (!game.rpg || !game.rpg.activeDialogue) {
      game.mode = "street";
      return;
    }
    const choices = game.rpg.activeDialogue.choices || [];
    const total = Math.max(1, choices.length);
    if (justPressed["ArrowUp"] || justPressed["KeyW"]) {
      game.rpg.dialogueCursor = ((game.rpg.dialogueCursor || 0) - 1 + total) % total;
      audio.sfxCursor();
    } else if (justPressed["ArrowDown"] || justPressed["KeyS"]) {
      game.rpg.dialogueCursor = ((game.rpg.dialogueCursor || 0) + 1) % total;
      audio.sfxCursor();
    } else if (justPressed["Digit1"] && choices[0]) {
      selectDialogueChoice(0);
    } else if (justPressed["Digit2"] && choices[1]) {
      selectDialogueChoice(1);
    } else if (justPressed["Digit3"] && choices[2]) {
      selectDialogueChoice(2);
    } else if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"]) {
      selectDialogueChoice(game.rpg.dialogueCursor || 0);
    }
  }

  // --- ALTAR OF HEROES RESURRECTION HANDLERS (LEVEL-SCALED CHF COST!) ---
  function payAltarRevive() {
    const p = game.player;
    const cost = computeAltarReviveCost(p.level);
    if (p.chf < cost) {
      audio.sfxError();
      game.altarState.message = t("altarBrokeWarn", { cost, short: cost - p.chf });
      return false;
    }
    p.chf -= cost;
    p.hp = p.maxHp;
    p.mp = p.maxMp;
    p.stunTimer = 0;
    p.dizzyTimer = 0;
    p.poisonTimer = 0;
    p.rootTimer = 0;
    p.slowTimer = 0;
    p.invulnTimer = 110;
    game.mode = "street";
    audio.sfxMetamorphosis();
    addBubble(t("altarRevivedMsg", { cost }), p, 105);
    return true;
  }

  function playAltarSwisslos() {
    const p = game.player;
    if (p.chf < 10) {
      audio.sfxError();
      return;
    }
    p.chf -= 10;
    const res = rollSwisslosTicket("subito");
    p.chf += res.prize;
    if (res.prize > 0) audio.sfxMissionComplete();
    else audio.sfxCursor();
    game.altarState.message =
      res.prize > 0
        ? `🍀 SWISSLOS +CHF ${res.prize}! (${res.symbols.join(" | ")})`
        : `🍀 [${res.symbols.join(" | ")}] — CHF 0`;
  }

  function useAltarEmergencyBailout() {
    const p = game.player;
    p.chf = 0;
    p.xp = Math.floor(p.xp * 0.5);
    p.hp = Math.max(25, Math.round(p.maxHp * 0.55));
    p.mp = Math.max(20, Math.round(p.maxMp * 0.5));
    p.stunTimer = 0;
    p.dizzyTimer = 0;
    p.poisonTimer = 0;
    p.rootTimer = 0;
    p.slowTimer = 0;
    p.invulnTimer = 110;
    loadZone(1, 420); // Emergency bailout back to Bahnhofstrasse!
    game.mode = "street";
    audio.sfxDoor();
    addBubble(t("altarBailoutMsg"), p, 110);
  }

  function updateAltarRevive() {
    const p = game.player;
    const cost = computeAltarReviveCost(p.level);
    if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
      payAltarRevive();
    } else if (justPressed["KeyL"] && p.chf < cost && p.chf >= 10) {
      playAltarSwisslos();
    } else if (justPressed["KeyB"] && p.chf < cost) {
      useAltarEmergencyBailout();
    } else if (justPressed["KeyR"]) {
      openHeroSelectNewGame();
    }
  }

  function gainCombatXP(amount) {
    const p = game.player;
    const boosted = Math.max(1, Math.round(amount * (p.jobXpGainMult || 1)));
    p.xp += boosted;
    while (p.xp >= p.xpNext) {
      p.xp -= p.xpNext;
      grantPlayerLevelUp(1);
    }
  }

  function advanceStoryChapter(nextChap, rewardChf = 0, rewardLevels = 0) {
    if (game.story.chapter >= nextChap) return;
    game.story.chapter = nextChap;
    if (rewardChf > 0) game.player.chf += rewardChf;
    if (rewardLevels > 0) grantPlayerLevelUp(rewardLevels);
    audio.sfxMissionComplete();
    // Open the next Mission Impossible Dossier Briefing!
    game.skillTarget = null;
    game.mode = "dossier";
    syncHeaderButtonStates();
  }

  function startNewGame(heroId, jobId = null, opts = null) {
    audio.ensureContext();
    game.sessionId = (game.sessionId || 0) + 1;
    const rawChosenHero = heroId || (MYTHIC_HEROES[game.heroSelectIndex] && MYTHIC_HEROES[game.heroSelectIndex].id) || "zh";
    const resolvedHero = getHeroById(rawChosenHero);
    const chosenIdx = MYTHIC_HEROES.findIndex((h) => h.id === resolvedHero.id);
    if (chosenIdx >= 0) game.heroSelectIndex = chosenIdx;
    game.skillTarget = null;
    game.player = createPlayer(resolvedHero.id);
    game.bossDefeated = false;
    game.story = createStoryState();

    const startZoneId =
      resolvedHero.canton === "ZH"
        ? 1
        : typeof resolvedHero.homeZoneId === "number" && ZONES[resolvedHero.homeZoneId]
        ? resolvedHero.homeZoneId
        : 1;

    // Initialize Branching Swiss Canton Story RPG State (when js/rpg.js is loaded)!
    if (window.ZCR && window.ZCR.createRpgState) {
      game.rpg = window.ZCR.createRpgState(resolvedHero.canton || "ZH", null, {
        canton: resolvedHero.canton || "ZH",
        cantonName: resolvedHero.cantonName,
        homeStation: resolvedHero.canton === "ZH" ? "Bahnhofstrasse / Zürich HB" : resolvedHero.homeStation,
        homeZoneId: startZoneId
      });
    } else {
      game.rpg = null;
    }

    const startCity = (ZONES[startZoneId] && ZONES[startZoneId].city) || "ZÜRICH";
    game.visitedCities = new Set([startCity]);
    game.visitedZones = new Set([startZoneId]);
    game.completedCantons = new Set();
    game.caughtAirports = new Set();
    game.clearedPrimeFloors = new Set();
    game.openedChests = new Set();
    game.worldMinutes = 630;
    game.clockTick = 0;
    game.timePhase = "day";
    game.isNight = false;
    game.nocturnalEpochs = 0;
    game.zoneRespawnState = {};
    game.bunkerGateAnims = { gate1: 0, gate2: 0 };
    game.zoneIndex = -1;
    game.weather = "sunny";
    game.weatherTimer = 2100;
    game.hitstopTimer = 0;
    game.shakeTimer = 0;
    game.summons = [];
    // Start each Canton Hero right in their own Home Canton!
    loadZone(startZoneId, 420);
    if (isHolidayMode && isHolidayMode()) {
      game.player.chf += 50;
      addFloatText(t("holidayGiftToast"), VIEW_W / 2, 185, "#fde047");
      if (audio.sfxHolidayBells) audio.sfxHolidayBells();
    }
    if (game.rpg && opts && opts.openPrologue && window.ZCR && window.ZCR.buildDialogue) {
      game.rpg.activeDialogue = window.ZCR.buildDialogue("dlg_prologue", game.rpg, game.player);
      game.rpg.dialogueCursor = 0;
      game.mode = "dialogue";
    } else {
      game.mode = "dossier"; // Present Mission / Story Board!
    }
    syncHeaderButtonStates();
    audio.sfxMissionComplete();
    audio.playMusic("street");
  }

  function getActiveZone() {
    return game.activeZoneObj || ZONES[game.zoneIndex];
  }

  function getRespawnKey(zIdx, vLvl = 0) {
    return vLvl ? `${zIdx}_${vLvl}` : zIdx;
  }

  function spawnEnemy(templateKey, x, z, inWater = false, zoneForOutfit = null) {
    const tpl = ENEMY_TEMPLATES[templateKey] || ENEMY_TEMPLATES.rowdy;
    const outfitZone = zoneForOutfit || getActiveZone();
    const outfit = getZoneOutfitVariant ? getZoneOutfitVariant(outfitZone, templateKey) : null;
    const isPara = Boolean(tpl.isParagliding);
    const isHydro = Boolean(tpl.isHydroflying);
    const pLv = game.player ? game.player.level : 1;

    // Challenging Enemy Level, Tougher HP/Attack, Enemy MP, and Steeper Level-Scaled XP & Dropped CHF!
    let scaledLv = (tpl.level || 1) + (outfitZone && outfitZone.levelBonus ? outfitZone.levelBonus : 0);
    if (tpl.type === "boss") {
      scaledLv = Math.max(tpl.level, pLv + 3);
    } else if (tpl.isAirportCriminal) {
      scaledLv = Math.max(tpl.level, pLv + 2);
    } else if (pLv >= 2) {
      const tierBonus = tpl.level >= 3 ? 1 : 0;
      scaledLv = Math.max(tpl.level, pLv + tierBonus);
    }

    const lvGain = Math.max(0, scaledLv - (tpl.level || 1));
    const scaledHp = Math.round(tpl.hp * (1 + lvGain * 0.62 + Math.pow(lvGain, 1.28) * 0.14));
    const scaledDmg = Math.round(tpl.damage * (1 + lvGain * 0.34));
    const scaledXp = Math.round((tpl.xp || 24) * (1 + (scaledLv - 1) * 0.68 + Math.max(0, scaledLv - 4) * 0.25));
    const moneyMult = 1 + (scaledLv - 1) * 0.9 + Math.max(0, scaledLv - 5) * 0.55;
    const scaledCoins = [
      Math.round(tpl.coins[0] * moneyMult),
      Math.round(tpl.coins[1] * moneyMult)
    ];
    const maxMp = 30 + scaledLv * 14;

    // Assign Tactical Squad Roles & Hero-Like Crowd-Control / Support Skill Kits to Enemies!
    let enemySkills = ["storm_bolt", "dizzy_star"];
    let skillBadge = "💫";
    let squadRole = "vanguard";
    if (tpl.isBeast) {
      enemySkills = [];
      squadRole = "beast";
      const bIcons = {
        bat: "🦇",
        dog: "🐕",
        wolf: "🐺",
        bear: "🐻",
        robodog: "🤖",
        boar: "🐗",
        swan: "🦢",
        shark: "🦈",
        lynx: "🐈",
        tatzelwurm: "🐉",
        berggeist: "👻",
        enemy_jet: "✈️",
        sky_gunship: "🚁",
        enemy_drone: "🛸",
        terrorist_tank: "🛡️",
        heavy_tank: "🔥",
        bunker_turret: "🎯"
      };
      skillBadge = bIcons[tpl.beastKind] || "🐾";
    } else if (tpl.isMotoGang) {
      enemySkills = [];
      squadRole = "flanker";
      skillBadge = "🏍️";
    } else if (tpl.isBoxer) {
      enemySkills = ["boxer_dash_straight", "boxer_uppercut", "boxer_flurry"];
      squadRole = "vanguard";
      skillBadge = "🥊";
    } else if (tpl.isKarate) {
      enemySkills = ["karate_hadou", "karate_dragon_uppercut", "karate_hurricane"];
      squadRole = "vanguard";
      skillBadge = "🥋";
    } else if (tpl.isSoldier) {
      enemySkills = ["sonic_blade", "flash_kick", "dizzy_star"];
      squadRole = "caster";
      skillBadge = "🎖️";
    } else if (tpl.isGymBro) {
      enemySkills = ["cyclone_lariat", "gym_slam", "squad_roar"];
      squadRole = "vanguard";
      skillBadge = "💪";
    } else if (tpl.isMatrixAgent) {
      enemySkills = ["matrix_dash", "mana_burn", "dizzy_star"];
      squadRole = "flanker";
      skillBadge = "🕶️";
    } else if (tpl.isAxeGang) {
      enemySkills = ["axe_throw", "bladestorm", "squad_roar"];
      squadRole = "vanguard";
      skillBadge = "🪓";
    } else if (tpl.isMechBot) {
      enemySkills = ["mech_laser", "shockwave", "cripple_slow"];
      squadRole = "vanguard";
      skillBadge = "🤖";
    } else if (tpl.isNuclearBoss) {
      enemySkills = ["dizzy_star", "cripple_slow", "storm_bolt", "squad_roar", "shockwave"];
      squadRole = "boss";
      skillBadge = "☢️";
    } else if (tpl.isBunkerBoss) {
      enemySkills = ["dizzy_star", "storm_bolt", "squad_roar", "bladestorm", "avatar"];
      squadRole = "boss";
      skillBadge = "🏔️";
    } else if (tpl.type === "terrorist_heavy") {
      enemySkills = ["dizzy_star", "shockwave", "squad_roar"];
      squadRole = "vanguard";
      skillBadge = "🛡️";
    } else if (tpl.type === "terrorist_commando") {
      enemySkills = ["cripple_slow", "dizzy_star"];
      squadRole = "caster";
      skillBadge = "🔫";
    } else if (tpl.type === "boss") {
      enemySkills = ["dizzy_star", "cripple_slow", "storm_bolt", "squad_heal", "bladestorm", "avatar"];
      squadRole = "boss";
      skillBadge = "👑";
    } else if (tpl.isAirportCriminal) {
      enemySkills = scaledLv >= 4 ? ["dizzy_star", "cripple_slow", "wind_walk", "squad_roar", "bladestorm"] : ["dizzy_star", "cripple_slow", "wind_walk"];
      squadRole = "vanguard";
      skillBadge = "🌪️";
    } else if (templateKey === "hydroflyer" || templateKey === "skier") {
      enemySkills = ["cripple_slow", "frost_nova", "shockwave"];
      squadRole = "caster";
      skillBadge = "❄️";
    } else if (templateKey === "suit" || templateKey === "diver") {
      enemySkills = scaledLv >= 3 ? ["cripple_slow", "frost_nova", "mana_burn", "dizzy_star"] : ["cripple_slow", "frost_nova", "mana_burn"];
      squadRole = "caster";
      skillBadge = "❄️";
    } else if (templateKey === "punk" || templateKey === "paraglider") {
      enemySkills = scaledLv >= 3 ? ["dizzy_star", "entangle", "squad_heal", "chain_lightning"] : ["dizzy_star", "entangle", "squad_heal"];
      squadRole = "support";
      skillBadge = "🌿";
    } else {
      enemySkills = scaledLv >= 3 ? ["dizzy_star", "storm_bolt", "squad_roar", "shockwave"] : ["dizzy_star", "storm_bolt", "squad_roar"];
      squadRole = "vanguard";
      skillBadge = "💫";
    }

    const startY = isPara ? 78 + Math.random() * 30 : isHydro ? 68 + Math.random() * 14 : tpl.isAerial ? tpl.hoverY || 74 : 0;

    return {
      id: uidCounter++,
      isPlayer: false,
      type: tpl.type,
      isBeast: Boolean(tpl.isBeast),
      beastKind: tpl.beastKind || null,
      isMotoGang: Boolean(tpl.isMotoGang),
      isBoxer: Boolean(tpl.isBoxer),
      isKarate: Boolean(tpl.isKarate),
      isSoldier: Boolean(tpl.isSoldier),
      isGymBro: Boolean(tpl.isGymBro),
      boxerMove: null,
      boxerMoveTimer: 0,
      karateMove: null,
      karateMoveTimer: 0,
      soldierMove: null,
      soldierMoveTimer: 0,
      lariatTimer: 0,
      isMatrixAgent: Boolean(tpl.isMatrixAgent),
      isAxeGang: Boolean(tpl.isAxeGang),
      isMechBot: Boolean(tpl.isMechBot),
      isTerrorist: Boolean(tpl.isTerrorist),
      isEnemyTank: Boolean(tpl.isEnemyTank),
      isTurret: Boolean(tpl.isTurret),
      isNuclearBoss: Boolean(tpl.isNuclearBoss),
      isBunkerBoss: Boolean(tpl.isBunkerBoss),
      tankTelegraph: 0,
      tankRecoil: 0,
      bunkerChamber: 0,
      motoWindup: 0,
      motoChargeTimer: 0,
      isAerial: Boolean(tpl.isAerial),
      hoverY: tpl.hoverY || 0,
      lowProfile: Boolean(tpl.lowProfile),
      superArmor: Boolean(tpl.superArmor),
      beastWindup: 0,
      beastChargeTimer: 0,
      bearSlamWindup: 0,
      supportY: 0,
      attackMaxTimer: 15,
      name: tpl.name,
      level: scaledLv,
      xp: scaledXp,
      isAirportCriminal: Boolean(tpl.isAirportCriminal),
      squadRole,
      allyBuffTimer: 0,
      collabRushTimer: 0,
      spawnSlotKey: null,
      enemySkills,
      skillBadge,
      skillCd: 38 + Math.floor(Math.random() * 44),
      mpRegenTick: 0,
      enemyAvatarTimer: 0,
      enemyBladestormTimer: 0,
      x,
      z,
      y: startY,
      vx: 0,
      vz: 0,
      vy: 0,
      facing: -1,
      state: "idle",
      stateTimer: 0,
      aiCooldown: 24 + Math.floor(Math.random() * 32),
      hp: scaledHp,
      maxHp: scaledHp,
      mp: maxMp,
      maxMp,
      rootTimer: 0,
      rootDotTick: 0,
      stunTimer: 0,
      hexTimer: 0,
      sleepTimer: 0,
      speed: tpl.speed,
      damage: scaledDmg,
      coins: scaledCoins,
      shirt: (outfit && outfit.shirt) || tpl.shirt,
      pants: (outfit && outfit.pants) || tpl.pants,
      hair: (outfit && outfit.hair) || tpl.hair,
      skin: (outfit && outfit.skin) || tpl.skin,
      beltColor: (outfit && outfit.beltColor) || tpl.beltColor || null,
      bandColor: (outfit && outfit.bandColor) || tpl.bandColor || null,
      camoAccent: (outfit && outfit.camoAccent) || tpl.camoAccent || null,
      visorColor: (outfit && outfit.visorColor) || tpl.visorColor || null,
      tieColor: (outfit && outfit.tieColor) || tpl.tieColor || null,
      shadeGlint: (outfit && outfit.shadeGlint) || tpl.shadeGlint || null,
      hatRibbon: (outfit && outfit.hatRibbon) || tpl.hatRibbon || null,
      gloveColor: (outfit && outfit.gloveColor) || tpl.gloveColor || null,
      trimColor: (outfit && outfit.trimColor) || tpl.trimColor || null,
      outfitTag: (outfit && outfit.tag) || null,
      style: tpl.style,
      scale: tpl.scale || 1,
      onSkis: Boolean(tpl.onSkis),
      isParagliding: isPara,
      isHydroflying: isHydro,
      inWater: Boolean(inWater || tpl.inWaterOnly),
      weapon: null,
      invulnTimer: 0,
      blinkHide: false
    };
  }

  function loadZone(index, spawnX, speakArrival = false, verticalLevel = 0) {
    const prevZoneIndex = game.zoneIndex;
    const prevVerticalLevel = game.verticalLevel || 0;
    const prevCity = prevZoneIndex !== undefined && prevZoneIndex >= 0 && ZONES[prevZoneIndex] ? ZONES[prevZoneIndex].city : null;
    const resolvedLevel = verticalLevel || 0;
    if (prevZoneIndex !== undefined && prevZoneIndex >= 0 && (prevZoneIndex !== index || prevVerticalLevel !== resolvedLevel)) {
      const prevKey = getRespawnKey(prevZoneIndex, prevVerticalLevel);
      const prevResp = game.zoneRespawnState && game.zoneRespawnState[prevKey];
      if (prevResp && prevResp.killedSlots && prevResp.killedSlots.size > 0) {
        prevResp.playerHasLeftSinceKill = true;
      }
    }
    const baseZone = ZONES[index];
    const zone = resolvedLevel && buildSubLevelZone ? buildSubLevelZone(baseZone, resolvedLevel) : baseZone;
    game.zoneIndex = index;
    game.verticalLevel = zone.verticalLevel || 0;
    game.activeZoneObj = zone;
    const p = game.player;

    game.visitedCities.add(zone.city);
    if (!game.visitedZones) game.visitedZones = new Set();
    game.visitedZones.add(index);
    if (!zone.isSubScene && (speakArrival || (prevCity && prevCity !== zone.city) || zone.theme === "hallenbad")) {
      audio.speakZoneArrival(zone);
    }
    p.x = Math.max(80, Math.min(zone.width - 80, zone.isParaglideZone ? Math.min(spawnX, 580) : spawnX));
    p.z = zone.isIndoorPool ? 454 : zone.hasSwimmableLake ? 484 : 556;
    p.y = 0;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.inWater = false;
    p.inFighterJet = Boolean(zone.isAirBaseZone && p.x >= (zone.jetLaunchX || 620));
    if (!zone.isNuclearPlantZone) {
      p.inTank = false;
      if (p.parkedTank && p.parkedTank.zoneId !== index) p.parkedTank = null;
    } else if ((p.tankHp || 0) <= 0 && !p.parkedTank) {
      p.tankMaxHp = 650;
      p.tankHp = 650;
    }
    if (zone.isBunkerZone && game.story && game.story.specialOps && game.story.specialOps.bunker) {
      const bOp = game.story.specialOps.bunker;
      game.bunkerGateAnims = { gate1: bOp.gate1Open ? 1 : 0, gate2: bOp.gate2Open ? 1 : 0 };
    }
    if (zone.isIndoorPool) {
      p.paraglideMounted = false;
      if (p.waterGearMode === "hydrofly") p.waterGearMode = p.swimGear ? "swim" : null;
    }
    if (p.inFighterJet || p.inRobot) {
      p.isParagliding = false;
      p.isHydroflying = false;
    } else {
      // Preserve player's mounted Paraglider ([P]) or Hydrofly/Swimsuit ([H]) across streets & scenes!
      p.isParagliding = Boolean(p.paraglideMounted && p.paraglideGear && !zone.isIndoorPool);
      p.isHydroflying = Boolean(p.waterGearMode === "hydrofly" && p.hydroflyGear && !zone.isIndoorPool);
    }
    if (p.inFighterJet) p.y = 116;
    else if (p.isParagliding) p.y = 85;
    else if (p.isHydroflying) p.y = 44;
    if (p.parkedMicro && p.parkedMicro.zoneId !== game.zoneIndex) {
      p.parkedMicro = null;
    }
    if (p.microRide && (!hasMicromobilityStation || !hasMicromobilityStation(zone) || p.inFighterJet || p.inRobot)) {
      p.microRide = null;
      p.microTimer = 0;
      p.microHp = 0;
      p.microMaxHp = 0;
    } else if (p.microRide && (p.microHp || 0) <= 0) {
      const defHp = p.microRide === "publibike" ? 65 : 45;
      p.microMaxHp = defHp;
      p.microHp = defHp;
    }
    p.onSkis = Boolean(zone.isSkiZone && p.skiGear);
    p.onLadder = false;
    p.activeLadder = null;
    p.supportY = 0;
    p.dropThroughTimer = 0;
    p.vPortalCooldown = 0;
    p.comboStep = 1;
    p.comboWindowTimer = 0;
    if (p.drones && p.drones.length > 0) {
      p.drones.forEach((dr, di) => {
        dr.x = p.x + (di === 0 ? -42 : di === 1 ? 44 : -76);
        dr.z = p.z;
        dr.y = 98 + di * 12;
        dr.vx = 0;
        dr.vz = 0;
        dr.mode = "escort";
        dr.targetId = null;
      });
    }
    if ((p.resurrectTimer || 0) > 0) {
      p.resurrectTimer = 0;
      p.hp = p.maxHp;
      p.mp = p.maxMp;
    }
    p.state = "idle";

    game.camX = Math.max(0, Math.min(zone.width - VIEW_W, p.x - VIEW_W / 2));
    game.bannerTimer = 155;
    game.transitionAlpha = 0.75;
    game.hitstopTimer = 0;
    game.shakeTimer = 0;
    game.skillTarget = null;

    // Sync City-Authentic Weather (Sunny / Rainy / Snowy / Indoor) on city changes or Alpine peaks!
    const cityChanged = prevCity !== zone.city;
    const isIndoor = zone.theme === "hallenbad" || zone.theme === "prime_interior" || Boolean(zone.isUnderground);
    if (isIndoor) {
      game.weather = "indoor";
    } else if (cityChanged || game.weather === "indoor" || zone.isSkiZone || game.weatherTimer <= 0) {
      game.weather = rollZoneWeather ? rollZoneWeather(zone) : "sunny";
      game.weatherTimer = 1800 + Math.floor(Math.random() * 900);
    }
    const td = getTimeOfDayInfo ? getTimeOfDayInfo(game.worldMinutes) : { phase: "day", isNight: false };
    game.timePhase = td.phase;
    game.isNight = td.isNight;

    const vLayout = getZoneVerticalLayout ? getZoneVerticalLayout(zone) : { platforms: [], ladders: [], chests: [], crates: [], hazardKind: "barrel" };
    game.platforms = vLayout.platforms || [];
    game.ladders = vLayout.ladders || [];
    game.verticalPortals = getZoneVerticalPortals ? getZoneVerticalPortals(zone) : [];
    game.chests = (vLayout.chests || []).map((ch) => ({
      ...ch,
      opened: game.openedChests.has(ch.id)
    }));
    game.mysteryBoxes = (vLayout.mysteryBoxes || []).map((mb) => ({
      ...mb,
      opened: false,
      bonkOffset: 0
    }));
    game.crates = (vLayout.crates || []).map((cr) => ({
      id: uidCounter++,
      ...cr,
      hp: 16,
      hitShake: 0
    }));
    // Ensure the player never spawns inside a solid street blockage (platform, crate, mystery box, or ladder)!
    if (!p.inFighterJet && !p.isParagliding && !p.isHydroflying && !p.inWater) {
      const safeP = pushOutOfSolidObstacles(p.x, p.z, p.y || 0, {
        extraPadX: p.inTank ? 26 : p.inRobot ? 12 : 0,
        maxZ: zone.hasSwimmableLake && !p.waterGearMode ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 6 : Z_MAX
      });
      p.x = safeP.x;
      p.z = safeP.z;
    }
    game.hazards = [];
    game.groundWaves = [];
    game.hazardKind = vLayout.hazardKind || "barrel";
    game.hazardSpawnCd = 220;

    // Preserve Active Mobile Allies (?-Box Animal Companions & Hero Summons) Across Scene Transitions!
    const carrySummons = Array.isArray(game.summons)
      ? game.summons.filter((sm) => sm && sm.timer > 0 && sm.kind !== "serpent_ward")
      : [];
    carrySummons.forEach((sm, idx) => {
      if (sm.isAnimalAlly) sm.timer = Math.max(sm.timer, 1200);
      const sideOff = idx % 2 === 0 ? -48 - idx * 16 : 48 + idx * 16;
      sm.x = Math.max(54, Math.min(zone.width - 54, p.x + sideOff));
      sm.z = clampSummonZToDryLand(sm, p.z + (idx % 2 === 0 ? -10 : 10), zone);
      sm.y = sm.isFlyingAlly || sm.beastKind === "war_hawk" || sm.kind === "phoenix" || sm.kind === "owl_companion" ? 88 : 0;
      sm.vy = 0;
      sm.facing = p.facing || 1;
    });

    game.enemies = [];
    game.summons = carrySummons;
    game.spellZones = [];
    game.enemyOrbs = [];
    game.coins = [];
    game.thrownWeapons = [];
    game.chaosOrbs = [];
    game.spellBeams = [];
    game.particles = [];
    game.bubbles = [];
    game.floatTexts = [];
    if (carrySummons.length > 0) {
      addFloatText(t("allyFollowedToast"), p.x - game.camX, p.z - 125, "#4ade80");
    }

    game.groundWeapons = (zone.initialWeapons || []).map((w) => ({
      id: uidCounter++,
      type: w.type,
      x: w.x,
      z: w.z
    }));

    // Don't re-populate a Prime Tower floor once you already cleared it!
    if (zone.isPrimeTower && game.clearedPrimeFloors.has(index)) {
      p._floorEnemiesLeft = 0;
      audio.playMusic(zone.music);
      return;
    }

    // Zone Persistence & Nocturnal Regeneration:
    // Killed enemies stay dead if you re-enter prematurely; they ONLY regenerate AFTER a nocturnal change
    // AND after the character has left the scene and re-entered!
    if (!game.zoneRespawnState) game.zoneRespawnState = {};
    const respKey = getRespawnKey(index, game.verticalLevel || 0);
    let zResp = game.zoneRespawnState[respKey];
    let regeneratedAfterNocturnal = false;
    if (zResp && zResp.killedSlots && zResp.killedSlots.size > 0) {
      if (zResp.playerHasLeftSinceKill && (game.nocturnalEpochs || 0) > (zResp.lastKillEpoch || 0)) {
        zResp.killedSlots.clear();
        zResp.playerHasLeftSinceKill = false;
        regeneratedAfterNocturnal = true;
      }
    } else if (!zResp) {
      zResp = { killedSlots: new Set(), lastKillEpoch: game.nocturnalEpochs || 0, playerHasLeftSinceKill: false };
      game.zoneRespawnState[respKey] = zResp;
    }

    const pushZoneSlotEnemy = (slotKey, templateKey, ex, ez, inWater = false) => {
      if (zResp && zResp.killedSlots && zResp.killedSlots.has(slotKey)) return null;
      const clampedEx = Math.max(120, Math.min(zone.width - 120, ex));
      const foe = spawnEnemy(templateKey, clampedEx, ez, inWater, zone);
      // On regular street zones (outside the Nuclear Plant tank-vs-tank stage), tune patrol tanks so foot heroes can beat them cleanly!
      if (!zone.isNuclearPlantZone && foe.isEnemyTank) {
        foe.maxHp = Math.round(foe.maxHp * 0.72);
        foe.hp = foe.maxHp;
      }
      if (!inWater && !foe.isAerial && !foe.isParagliding && !foe.isHydroflying) {
        const safeE = pushOutOfSolidObstacles(foe.x, foe.z, foe.y || 0, {
          extraPadX: foe.isEnemyTank ? 22 : 0,
          maxZ: zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX
        });
        foe.x = safeE.x;
        foe.z = safeE.z;
      }
      foe.spawnSlotKey = slotKey;
      game.enemies.push(foe);
      return foe;
    };

    const beastPool = getZoneBeastPool ? getZoneBeastPool(zone) : ["dog", "bat"];

    const squadPlan = getZoneEnemySquadPlan ? getZoneEnemySquadPlan(zone) : { squadName: "KARATE SQUAD", enemyType: "karate", roster: ["karate"] };
    const pureType = squadPlan.enemyType || (squadPlan.roster && squadPlan.roster[0]) || "karate";
    const pureTpl = ENEMY_TEMPLATES[pureType] || ENEMY_TEMPLATES.karate;

    if (zone.isAirBaseZone) {
      // Swiss Air Force Base Pure Fighter Jet Squadron (7 Viper Fighter Jets — 1 pure enemy type!)
      [880, 1120, 1360, 1600, 1840, 2060, 2280].forEach((px, i) => {
        pushZoneSlotEnemy(`air_${i}`, "enemy_jet", px, 530 + (i % 3) * 42, false);
      });
    } else if (zone.isNuclearPlantZone) {
      // KKW Leibstadt Nuclear Plant Crisis: Pure Armored Battle Tank Division (4 Tanks + Commander Krypton Boss)!
      const nucOp = game.story && game.story.specialOps ? game.story.specialOps.nuclear : null;
      if (!nucOp || !nucOp.completed) {
        const tankSpecs = [
          { key: "nuc_tank_0", type: "terrorist_tank", x: 1020, z: 548 },
          { key: "nuc_tank_1", type: "terrorist_tank", x: 1420, z: 590 },
          { key: "nuc_tank_2", type: "terrorist_tank", x: 1840, z: 545 },
          { key: "nuc_tank_3", type: "terrorist_tank", x: 2220, z: 586 }
        ];
        tankSpecs.forEach((ts) => pushZoneSlotEnemy(ts.key, ts.type, ts.x, ts.z, false));
        if (!nucOp || !nucOp.bossDefeated) {
          const bossFoe = spawnEnemy("nuclear_commander", 2480, 565, false, zone);
          bossFoe.spawnSlotKey = "nuc_boss";
          game.enemies.push(bossFoe);
        }
      }
    } else if (zone.isBunkerZone) {
      // Gotthard Alpine Fortress Bunker 3-Chamber Pure Military Soldier Garrison (+ Iron Kommandant Boss)!
      const bOp = game.story && game.story.specialOps ? game.story.specialOps.bunker : null;
      if (!bOp || !bOp.completed) {
        const addChamberEnemy = (slotKey, tplKey, ex, ez, chamber) => {
          const foe = pushZoneSlotEnemy(slotKey, tplKey, ex, ez, false);
          if (foe) foe.bunkerChamber = chamber;
          return foe;
        };
        // Chamber 1: Airlock & Guard Barracks (x: 560..1290)
        addChamberEnemy("bunk_c1_0", "soldier", 830, 540, 1);
        addChamberEnemy("bunk_c1_1", "soldier", 1010, 592, 1);
        addChamberEnemy("bunk_c1_2", "soldier", 1145, 558, 1);
        // Chamber 2: Subterranean Armory & Generator Hall (x: 1290..2040)
        addChamberEnemy("bunk_c2_0", "soldier", 1475, 546, 2);
        addChamberEnemy("bunk_c2_1", "soldier", 1630, 596, 2);
        addChamberEnemy("bunk_c2_2", "soldier", 1775, 552, 2);
        addChamberEnemy("bunk_c2_3", "soldier", 1895, 574, 2);
        // Chamber 3: Deep Redoubt Command Vault (x: 2040..2880)
        addChamberEnemy("bunk_c3_0", "soldier", 2245, 542, 3);
        addChamberEnemy("bunk_c3_1", "soldier", 2365, 594, 3);
        if (!bOp || !bOp.bossDefeated) {
          const bBoss = spawnEnemy("bunker_commander", 2500, 565, false, zone);
          bBoss.spawnSlotKey = "bunk_boss";
          bBoss.bunkerChamber = 3;
          game.enemies.push(bBoss);
        }
      }
    } else if (zone.isForestZone) {
      // Swiss Primeval Forest: Pure Single-Species Wild Animal Pack (e.g. All Boars, All Lynx, or All Wolves)!
      [520, 740, 960, 1180, 1420, 1660, 1890, 2110].forEach((px, i) => {
        if (Math.abs(px - p.x) < 145) return;
        const pz = Z_MIN + 20 + ((i * 33) % Math.max(30, Z_MAX - Z_MIN - 40));
        pushZoneSlotEnemy(`forest_${i}`, pureType, px, pz, false);
      });
    } else if (zone.isParaglideZone) {
      // Pure Paraglider Squadron (100% paragliders — zero mixed bats!)
      [980, 1260, 1540, 1820, 2100].forEach((px, i) => {
        pushZoneSlotEnemy(`para_${i}`, "paraglider", px, 535 + (i % 3) * 38, false);
      });
    } else if (zone.isPrimeTower) {
      // Prime Tower Floor-by-Floor Pure 1-Type Security Squad!
      const floorPositions = [580, 820, 1060, 1280, 1480];
      floorPositions.forEach((px, i) => {
        pushZoneSlotEnemy(`tower_${i}`, pureType, px, 535 + (i % 3) * 38, false);
      });
    } else if (pureTpl.inWaterOnly && zone.hasSwimmableLake) {
      // Pure 1-Type Aquatic Battle Zone (e.g. 100% Hydroflyers, 100% Divers, 100% Sharks, or 100% Swans!)
      const totalWater = Math.max(5, (zone.waterEnemyCount || 3) + 2);
      const wl = zone.waterZStart || (zone.isIndoorPool ? 492 : 536);
      const waterBand = Math.max(50, Z_MAX - wl - 38);
      for (let w = 0; w < totalWater; w++) {
        const wz = Math.min(Z_MAX - 14, Math.round(wl + 22 + ((w % 3) / 2.2) * waterBand));
        pushZoneSlotEnemy(`water_${w}`, pureType, 480 + w * 360, wz, true);
      }
    } else {
      // Pure Single-Type Scene Squad (100% ONE enemy type per scene — never mixed!)
      const positions =
        pureType === "terrorist_tank"
          ? [680, 1040, 1420, 1780, 2060]
          : zone.hasBoss
          ? [640, 880, 1120, 1340, 1520, 1640]
          : [540, 770, 1020, 1280, 1540, 1790, 2010];
      positions.forEach((px, i) => {
        if (Math.abs(px - p.x) < 155) return;
        const maxLandZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 18 : Z_MAX - 24;
        const pz = Z_MIN + 18 + ((i * 37) % Math.max(30, maxLandZ - Z_MIN - 18));
        pushZoneSlotEnemy(`land_${i}`, pureType, px, pz, false);
      });
    }

    // Spawn Airport Criminals (ZRH/BSL/GVA) OR Asia-Pacific Station Chiefs (Shanghai/Singapore/Tokyo/Sydney) on Street level!
    if (!zone.isSubScene && zone.airportCode && ["ZRH", "BSL", "GVA"].includes(zone.airportCode) && !game.caughtAirports.has(zone.airportCode)) {
      game.enemies.push(spawnEnemy("fugitive", 1780, 560, false, zone));
    }
    if (!zone.isSubScene && zone.apacBossId && !game.story.apacCleared.has(zone.apacBossId)) {
      game.enemies.push(spawnEnemy("fugitive", 1720, zone.hasSwimmableLake ? 486 : 560, false, zone));
    }

    if (!zone.isSubScene && zone.hasBoss && !game.bossDefeated) {
      game.enemies.push(spawnEnemy("boss", 1720, 590, false, zone));
    }

    // OP ANTIMATTER: Additional CERN Robots Guarding the LHC Containment Console (Zone 14 Street — keeps Zone 14 100% pure Robots!)
    if (!zone.isSubScene && zone.id === 14 && game.story && game.story.specialOps && game.story.specialOps.cern && !game.story.specialOps.cern.completed) {
      pushZoneSlotEnemy("cern_raider_0", "mech_bot", 1420, 548, false);
      pushZoneSlotEnemy("cern_raider_1", "mech_bot", 1560, 586, false);
    }

    if (regeneratedAfterNocturnal && game.enemies.length > 0) {
      addFloatText("🌙 NOCTURNAL SHIFT — GANGS REGENERATED!", VIEW_W / 2, 192, "#fca5a5");
    }

    p._floorEnemiesLeft = game.enemies.filter((e) => !e.inWater).length;
    audio.playMusic(zone.music);
  }

  // --- HELPERS ---
  function addBubble(text, target, duration = 70, isKO = false) {
    game.bubbles.push({ text, x: target.x, z: target.z - (target.y || 0), timer: duration, isKO });
  }

  function addFloatText(text, x, y, color = "#fde047") {
    game.floatTexts.push({ text, x, y, vy: -1.2, timer: 56, color });
  }

  function addHitSparks(x, y, color = "#fef08a", count = 8) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 2.8 + Math.random() * 4.5;
      game.particles.push({ x, y, vx: Math.cos(angle) * spd, vy: Math.sin(angle) * spd, timer: 15 + Math.floor(Math.random() * 8), color });
    }
  }

  function triggerImpact(hitstop = 3, shakeFrames = 8, mag = 5) {
    game.hitstopTimer = Math.max(game.hitstopTimer || 0, hitstop);
    game.shakeTimer = Math.max(game.shakeTimer || 0, shakeFrames);
    game.shakeMag = Math.max(game.shakeMag || 0, mag);
  }

  // --- WORLD CLOCK (DAY / EVENING / NIGHT) & WEATHER CONTROLLERS ---
  function advanceWorldMinutes(deltaMinutes, announceTransition = true) {
    const prevPhase = game.timePhase || "day";
    const prevIsNight = Boolean(game.isNight);
    game.worldMinutes = (((game.worldMinutes + deltaMinutes) % 1440) + 1440) % 1440;
    const info = getTimeOfDayInfo ? getTimeOfDayInfo(game.worldMinutes) : { phase: "day", isNight: false };
    game.timePhase = info.phase;
    game.isNight = info.isNight;

    // Count a nocturnal shift whenever Day/Dusk <-> Night flips OR a >=12h journey crosses night!
    if (prevIsNight !== Boolean(info.isNight) || Math.abs(deltaMinutes) >= 720) {
      game.nocturnalEpochs = (game.nocturnalEpochs || 0) + 1;
    }

    if (announceTransition && game.player && game.mode === "street") {
      if (prevPhase !== "night" && info.phase === "night") {
        audio.sfxNightfall();
        addFloatText(t("nightfallWarn"), VIEW_W / 2, 162, "#f87171");
      } else if (prevPhase === "night" && info.phase !== "night") {
        audio.sfxDaybreak();
        addFloatText(t("daybreakMsg"), VIEW_W / 2, 162, "#fde047");
      }
    }
    return info;
  }

  function setWorldTime(minutes, announce = false) {
    const prevPhase = game.timePhase || "day";
    const prevIsNight = Boolean(game.isNight);
    game.worldMinutes = (((minutes) % 1440) + 1440) % 1440;
    const info = getTimeOfDayInfo ? getTimeOfDayInfo(game.worldMinutes) : { phase: "day", isNight: false };
    game.timePhase = info.phase;
    game.isNight = info.isNight;
    if (prevIsNight !== Boolean(info.isNight)) {
      game.nocturnalEpochs = (game.nocturnalEpochs || 0) + 1;
    }
    if (announce && game.player && game.mode === "street") {
      if (prevPhase !== "night" && info.phase === "night") {
        audio.sfxNightfall();
        addFloatText(t("nightfallWarn"), VIEW_W / 2, 162, "#f87171");
      } else if (prevPhase === "night" && info.phase !== "night") {
        audio.sfxDaybreak();
        addFloatText(t("daybreakMsg"), VIEW_W / 2, 162, "#fde047");
      }
    }
    return info;
  }

  function setWeather(weatherKind) {
    game.weather = weatherKind;
    game.weatherTimer = 2400;
    return game.weather;
  }

  function getEnemyNightSpeedMult() {
    return game.timePhase === "night" ? 1.42 : game.timePhase === "dusk" ? 1.16 : 1.0;
  }

  function getEnemyNightDamageMult() {
    return game.timePhase === "night" ? 1.32 : game.timePhase === "dusk" ? 1.12 : 1.0;
  }

  // --- 26 SWISS CANTONS MISSION COMPLETION HANDLER ---
  function completeCantonMission(cantonCode) {
    if (!cantonCode || !game.player) return false;
    if (game.completedCantons.has(cantonCode)) return false;

    game.completedCantons.add(cantonCode);
    const p = game.player;
    const cInfo = getCantonInfo ? getCantonInfo(cantonCode) : null;
    const cName = cInfo ? locText(cInfo.name) : cantonCode;
    const done = game.completedCantons.size;

    p.chf += 135;
    p.hp = Math.min(p.maxHp, p.hp + 35);
    p.mp = Math.min(p.maxMp, p.mp + 40);
    gainCombatXP(45);
    audio.sfxMissionComplete();
    triggerImpact(3, 9, 5);
    addHitSparks(p.x - game.camX, p.z - p.y - 44, "#fde047", 16);
    addHitSparks(p.x - game.camX, p.z - p.y - 44, "#ef4444", 10);
    addFloatText(t("cantonSecuredToast", { name: cName, code: cantonCode, done }), p.x - game.camX, p.z - p.y - 118, "#4ade80");
    addBubble(`🇨🇭 ${cantonCode} (${done}/26)!`, p, 90);

    if (done === 26) {
      audio.sfxLevelUp();
      addFloatText(t("allCantonsDoneBanner"), VIEW_W / 2, 165, "#fde047");
    }
    return true;
  }

  // --- 2.5D PLATFORM SURFACE, SOLID STREET BLOCKAGE & LADDER HELPERS ---
  function getPlatformSolidHalfZ(plat) {
    return Math.min((plat && plat.zHalf) || 24, 20);
  }

  function getSupportingPlatformY(x, z, currY, prevY = currY, dropThrough = false) {
    let bestH = 0;
    for (const plat of game.platforms) {
      // Only allow ↓+Space drop-through on open elevated catwalks, NEVER inside solid ground blocks!
      if (dropThrough && plat.isCatwalk) continue;
      const halfW = plat.w / 2 + 10;
      const halfZ = getPlatformSolidHalfZ(plat);
      if (Math.abs(x - plat.x) <= halfW && Math.abs(z - plat.z) <= halfZ) {
        if (prevY >= plat.height - 10 && plat.height > bestH) {
          bestH = plat.height;
        }
      }
    }
    return bestH;
  }

  function findNearbyLadder() {
    const p = game.player;
    if (!p || p.inWater || p.isParagliding || p.inFighterJet || p.inTank) return null;
    for (const lad of game.ladders) {
      if (
        Math.abs(p.x - lad.x) <= 36 &&
        Math.abs(p.z - lad.z) <= 34 &&
        p.y >= (lad.bottomY || 0) - 8 &&
        p.y <= lad.topY + 14
      ) {
        return lad;
      }
    }
    if (game.verticalPortals && game.verticalPortals.length > 0) {
      for (const vp of game.verticalPortals) {
        if (
          vp.dir === "up" &&
          vp.style === "ladder" &&
          Math.abs(p.x - vp.x) <= 44 &&
          Math.abs(p.z - vp.z) <= 42 &&
          p.y >= (vp.bottomY || 0) - 8 &&
          p.y <= (vp.topY || 168) + 14
        ) {
          return vp;
        }
      }
    }
    return null;
  }

  function findNearbyVerticalPortal() {
    const p = game.player;
    if (!p || !game.verticalPortals || game.verticalPortals.length === 0) return null;
    if (p.inWater || p.inFighterJet || p.inTank || p.isParagliding || p.isHydroflying || p.y > 42) return null;
    let best = null;
    let bestDist = 72;
    for (const vp of game.verticalPortals) {
      const dx = Math.abs(p.x - vp.x);
      const dz = Math.abs(p.z - vp.z);
      if (dx <= 60 && dz <= 48) {
        const d = Math.hypot(dx, dz);
        if (d < bestDist) {
          bestDist = d;
          best = vp;
        }
      }
    }
    return best;
  }

  function resolveSingleObstacleAABB(prevX, prevZ, rx, rz, cx, cz, halfW, halfZ, minZ, maxZ, minX, maxX) {
    if (Math.abs(rx - cx) >= halfW || Math.abs(rz - cz) >= halfZ) {
      return { x: rx, z: rz, blockedX: false, blockedZ: false, hit: false };
    }
    const wasOutsideX = Math.abs(prevX - cx) >= halfW - 0.5;
    const wasOutsideZ = Math.abs(prevZ - cz) >= halfZ - 0.5;
    let outX = rx;
    let outZ = rz;
    let blockedX = false;
    let blockedZ = false;
    if (wasOutsideX && !wasOutsideZ) {
      outX = prevX < cx ? cx - halfW : cx + halfW;
      blockedX = true;
    } else if (wasOutsideZ && !wasOutsideX) {
      const candZ = prevZ < cz ? cz - halfZ : cz + halfZ;
      if (candZ >= minZ && candZ <= maxZ) {
        outZ = candZ;
        blockedZ = true;
      } else {
        outX = prevX < cx ? cx - halfW : cx + halfW;
        blockedX = true;
      }
    } else {
      const penX = halfW - Math.abs(rx - cx);
      const penZ = halfZ - Math.abs(rz - cz);
      const candZ = rz <= cz ? cz - halfZ : cz + halfZ;
      if (penX <= penZ || candZ < minZ || candZ > maxZ) {
        outX = rx <= cx ? cx - halfW : cx + halfW;
        blockedX = true;
      } else {
        outZ = candZ;
        blockedZ = true;
      }
    }
    outX = Math.max(minX, Math.min(maxX, outX));
    outZ = Math.max(minZ, Math.min(maxZ, outZ));
    return { x: outX, z: outZ, blockedX, blockedZ, hit: true };
  }

  function resolveLadderCollision(prevX, prevZ, nextX, nextZ, yVal, extraPadX = 0) {
    if (!game.ladders || game.ladders.length === 0) {
      return { x: nextX, z: nextZ, blockedX: false, blockedZ: false };
    }
    const zone = getActiveZone();
    const maxX = zone ? zone.width - 42 : 2400;
    let rx = nextX;
    let rz = nextZ;
    let blockedX = false;
    let blockedZ = false;
    const halfW = 24 + extraPadX; // Solid ladder rail width + shoulder clearance
    const halfZ = 15;             // Solid depth footprint around lad.z
    for (const lad of game.ladders) {
      const botY = lad.bottomY || 0;
      // Clear when standing/walking atop the upper catwalk or jumping above the ladder!
      if (yVal >= lad.topY - 8 || yVal + 72 < botY) continue;
      const res = resolveSingleObstacleAABB(prevX, prevZ, rx, rz, lad.x, lad.z, halfW, halfZ, Z_MIN, Z_MAX, 42, maxX);
      if (res.hit) {
        rx = res.x;
        rz = res.z;
        if (res.blockedX) blockedX = true;
        if (res.blockedZ) blockedZ = true;
      }
    }
    return { x: rx, z: rz, blockedX, blockedZ };
  }

  // Unified Solid 3D Street Blockage Collision (Solid Platforms, Catwalk Pillars, Breakable Crates, Grounded Mystery Boxes & Ladders!)
  function resolveWorldObstacleCollision(prevX, prevZ, nextX, nextZ, yVal, opts = {}) {
    const zone = getActiveZone();
    const minX = 42;
    const maxX = zone ? zone.width - 42 : 2400;
    const minZ = typeof opts.minZ === "number" ? opts.minZ : Z_MIN;
    const maxZ = typeof opts.maxZ === "number" ? opts.maxZ : Z_MAX;
    const extraPadX = opts.extraPadX || 0;
    const includeLadders = opts.includeLadders !== false;
    const crushCrates = Boolean(opts.crushCrates);

    let rx = nextX;
    let rz = nextZ;
    let blockedX = false;
    let blockedZ = false;
    let hitBox = null;

    const applyBox = (cx, cz, halfW, halfZ) => {
      const res = resolveSingleObstacleAABB(prevX, prevZ, rx, rz, cx, cz, halfW, halfZ, minZ, maxZ, minX, maxX);
      if (res.hit) {
        rx = res.x;
        rz = res.z;
        if (res.blockedX) {
          blockedX = true;
          hitBox = { cx, cz, halfW, halfZ };
        }
        if (res.blockedZ) {
          blockedZ = true;
          if (!hitBox) hitBox = { cx, cz, halfW, halfZ };
        }
      }
    };

    // Two solver passes ensure adjacent obstacles cleanly separate without tunneling!
    for (let pass = 0; pass < 2; pass++) {
      // 1. Solid Street Platforms & Elevated Catwalk Support Pillars
      if (game.platforms && game.platforms.length > 0) {
        for (const plat of game.platforms) {
          if (yVal >= plat.height - 8) continue; // Cleared the top surface (jumping/standing on top)!
          if (plat.isCatwalk) {
            // Elevated catwalk archway is open in the middle; twin outer support pillars are solid!
            const leftPilX = plat.x - plat.w / 2 + 15;
            const rightPilX = plat.x + plat.w / 2 - 15;
            applyBox(leftPilX, plat.z, 12 + extraPadX, 14);
            applyBox(rightPilX, plat.z, 12 + extraPadX, 14);
          } else {
            // Solid ground-resting 3D block (wooden crate deck, stone ledge, tech pod, cargo pallet, ice block)!
            applyBox(plat.x, plat.z, plat.w / 2 + 10 + extraPadX, getPlatformSolidHalfZ(plat));
          }
        }
      }

      // 2. Breakable Street Crates & Barrels (Solid until smashed — or crushed by Panzer 87 Tank!)
      if (game.crates && game.crates.length > 0) {
        for (let ci = game.crates.length - 1; ci >= 0; ci--) {
          const cr = game.crates[ci];
          const cMinY = cr.y || 0;
          const cTopY = cMinY + 38;
          if (yVal >= cTopY - 4 || yVal + 42 <= cMinY) continue;
          const halfW = 24 + extraPadX;
          const halfZ = 16;
          if (crushCrates && Math.abs(rx - cr.x) < halfW && Math.abs(rz - cr.z) < halfZ) {
            if (damageBreakableCrate(cr, 999)) game.crates.splice(ci, 1);
            continue;
          }
          applyBox(cr.x, cr.z, halfW, halfZ);
        }
      }

      // 3. Grounded ? Mystery Boxes (Floating overhead & platform-top boxes never trap or snag ground/platform movement!)
      if (game.mysteryBoxes && game.mysteryBoxes.length > 0) {
        for (const mb of game.mysteryBoxes) {
          if (mb.floating || (mb.y || 0) >= 24) continue;
          const mbY = mb.y || 0;
          const mbTopY = mbY + 40;
          if (yVal >= mbTopY - 4 || yVal + 42 <= mbY) continue;
          applyBox(mb.x, mb.z, 24 + extraPadX, 16);
        }
      }

      // 4. Solid Ladder Rails (when not actively climbing)
      if (includeLadders && game.ladders && game.ladders.length > 0) {
        for (const lad of game.ladders) {
          const botY = lad.bottomY || 0;
          if (yVal >= lad.topY - 8 || yVal + 72 < botY) continue;
          applyBox(lad.x, lad.z, 24 + extraPadX, 15);
        }
      }
    }

    return { x: rx, z: rz, blockedX, blockedZ, hitBox };
  }

  function pushOutOfSolidObstacles(x, z, yVal = 0, opts = {}) {
    const res = resolveWorldObstacleCollision(x, z, x, z, yVal, opts);
    return { x: res.x, z: res.z };
  }

  function openTreasureChest(ch) {
    if (!ch || ch.opened) return false;
    ch.opened = true;
    game.openedChests.add(ch.id);
    const p = game.player;
    const cash = ch.rewardChf || 95 + p.level * 25;
    const hpGain = ch.rewardHp || 50;
    const mpGain = ch.rewardMp || 65;
    p.chf += cash;
    p.hp = Math.min(p.maxHp, p.hp + hpGain);
    p.mp = Math.min(p.maxMp, p.mp + mpGain);
    gainCombatXP(35 + p.level * 8);
    audio.sfxChestOpen();
    triggerImpact(3, 9, 4);
    addHitSparks(ch.x - game.camX, ch.z - ch.y - 18, "#fde047", 16);
    addFloatText(`★ ROOFTOP CHEST! +CHF ${cash} & +HP/MP!`, ch.x - game.camX, ch.z - ch.y - 46, "#fde047");
    return true;
  }

  // --- ? SERENDIPITY MYSTERY BOXES (Good Luck: Full HP/MP, CHF Jackpot, Fighting Animal Ally | Bad Luck: Dizzy or Poisoned!) ---
  function triggerMysteryBox(mb, forcedOutcome = null) {
    if (!mb || mb.opened) return null;
    mb.opened = true;
    mb.bonkOffset = 14;

    const p = game.player;
    const sx = mb.x - game.camX;
    const sy = mb.z - (mb.y || 0) - 22;

    let outcome = forcedOutcome;
    if (!outcome) {
      const roll = Math.random();
      if (roll < 0.20) outcome = "full_restore";
      else if (roll < 0.44) outcome = "jackpot_chf";
      else if (roll < 0.70) outcome = "animal_ally";
      else if (roll < 0.85) outcome = "dizzy";
      else outcome = "poison";
    }

    if (outcome === "full_restore") {
      p.hp = p.maxHp;
      p.mp = p.maxMp;
      p.dizzyTimer = 0;
      p.stunTimer = 0;
      p.poisonTimer = 0;
      p.slowTimer = 0;
      p.rootTimer = 0;
      audio.sfxMysteryGood();
      triggerImpact(2, 6, 3);
      addHitSparks(sx, sy, "#4ade80", 14);
      addHitSparks(sx, sy, "#38bdf8", 10);
      addFloatText(t("mysteryFullRestore"), sx, sy - 28, "#4ade80");
      addBubble("💖 100% HP & MP!", p, 70);
    } else if (outcome === "jackpot_chf") {
      const cash = 85 + p.level * 30;
      const instantPocket = 35;
      p.chf += instantPocket;
      dropCoins(mb.x, mb.z, cash - instantPocket, cash - instantPocket + 15, false);
      audio.sfxMysteryGood();
      triggerImpact(2, 7, 3.5);
      addHitSparks(sx, sy, "#fde047", 16);
      addFloatText(t("mysteryJackpot", { chf: cash }), sx, sy - 28, "#fde047");
    } else if (outcome === "animal_ally" || (typeof outcome === "string" && outcome.startsWith("ally:"))) {
      const allyPool = ["quillbeast", "war_hawk", "boar", "quillbeast", "war_hawk", "dog", "wolf", "bear", "robodog"];
      const forcedBeast = typeof outcome === "string" && outcome.startsWith("ally:") ? outcome.slice(5) : null;
      const beastKind = forcedBeast || allyPool[Math.floor(Math.random() * allyPool.length)];
      const isFlying = beastKind === "war_hawk";
      const zone = getActiveZone();
      const allyName = t(`ally_${beastKind}`);
      const newAlly = {
        id: uidCounter++,
        kind: "animal_ally",
        isAnimalAlly: true,
        isFlyingAlly: isFlying,
        beastKind,
        allyName,
        x: mb.x,
        z: mb.z,
        y: isFlying ? 90 : Math.max(0, mb.y || 0),
        vy: isFlying ? 0 : 5.5,
        orbitAngle: Math.random() * Math.PI * 2,
        diveTimer: 0,
        facing: p.facing,
        atkCd: 10,
        atkAnim: 0,
        timer: beastKind === "war_hawk" || beastKind === "quillbeast" ? 1560 : 1320
      };
      newAlly.z = clampSummonZToDryLand(newAlly, mb.z, zone);
      game.summons.push(newAlly);
      audio.sfxMysteryAlly();
      triggerImpact(3, 8, 4);
      addHitSparks(sx, sy, isFlying ? "#38bdf8" : "#86efac", 15);
      addFloatText(t("mysteryAlly", { ally: allyName }), sx, sy - 28, isFlying ? "#38bdf8" : "#4ade80");
      addBubble(`${isFlying ? "🦅" : beastKind === "quillbeast" ? "🦔" : beastKind === "boar" ? "🐗" : "🐾"} ${allyName}!`, p, 75);
      outcome = "animal_ally";
    } else if (outcome === "dizzy") {
      // Bad Luck 1: Brief Dizzy Stagger (0.85s — mash movement/attack/jump to shake free even faster!)
      p.dizzyTimer = 64;
      p.stunTimer = 52;
      p.ccImmuneTimer = 240;
      p.vx = 0;
      p.vz = 0;
      p.state = "idle";
      audio.sfxMysteryBad("dizzy");
      triggerImpact(2, 9, 5);
      addHitSparks(sx, sy, "#f472b6", 14);
      addFloatText(t("mysteryDizzy"), sx, sy - 28, "#f472b6");
      addBubble(`💫 ${t("hudDizzy")}`, p, 85);
    } else if (outcome === "poison") {
      // Bad Luck 2: Venomous Spores — Very Slow Movement (0.36x) + non-lethal poison ticks!
      p.poisonTimer = 390;
      p.slowTimer = 390;
      p.poisonDotTick = 55;
      audio.sfxMysteryBad("poison");
      triggerImpact(2, 7, 4);
      addHitSparks(sx, sy, "#4ade80", 14);
      addFloatText(t("mysteryPoison"), sx, sy - 28, "#a3e635");
      addBubble(`☠️ ${t("hudPoisoned")}`, p, 95);
    }

    return outcome;
  }

  function damageBreakableCrate(cr, dmg) {
    cr.hp -= dmg;
    cr.hitShake = 8;
    const sx = cr.x - game.camX;
    const sy = cr.z - (cr.y || 0) - 20;
    addHitSparks(sx, sy, "#fbbf24", 6);
    if (cr.hp <= 0) {
      audio.sfxCrateBreak();
      addHitSparks(sx, sy, "#92400e", 12);
      const p = game.player;
      const roll = Math.random();
      if (roll < 0.48) {
        const swissSnacks = [
          "🧀 WALLISER RACLETTE BITE",
          "🥔 CRISPY BERNER RÖSTI",
          "🥣 ZÜRCHER BIRCHERMÜESLI",
          "🥨 WARM BUTTERBREZEL",
          "🍲 ÄLPLERMAGRONEN CUP"
        ];
        const dishName = swissSnacks[Math.floor(Math.random() * swissSnacks.length)];
        p.hp = Math.min(p.maxHp, p.hp + 38);
        p.mp = Math.min(p.maxMp, p.mp + 44);
        addFloatText(`${dishName}! +38 HP / +44 MP`, sx, sy - 18, "#4ade80");
      } else if (roll < 0.78) {
        dropCoins(cr.x, cr.z, 22, 46, false);
      } else {
        const wPool = ["cowbell", "toblerone", "skipole"];
        game.groundWeapons.push({
          id: uidCounter++,
          type: wPool[Math.floor(Math.random() * wPool.length)],
          x: cr.x,
          z: cr.z
        });
        addFloatText("🔔 WEAPON FOUND!", sx, sy - 18, "#fde047");
      }
      return true;
    }
    audio.sfxPunch();
    return false;
  }

  function dropCoins(x, z, minVal, maxVal, inWater = false) {
    let total = minVal + Math.floor(Math.random() * (maxVal - minVal + 1));
    while (total > 0) {
      let val = 1;
      if (total >= 10000) val = 10000;
      else if (total >= 5000) val = 5000;
      else if (total >= 1000) val = 1000;
      else if (total >= 500) val = 500;
      else if (total >= 200) val = 200;
      else if (total >= 100) val = 100;
      else if (total >= 50) val = 50;
      else if (total >= 20) val = 20;
      else if (total >= 10) val = 10;
      else if (total >= 5) val = 5;
      else if (total >= 2) val = 2;
      total -= val;
      game.coins.push({
        id: uidCounter++,
        value: val,
        inWater,
        x: x + (Math.random() * 46 - 23),
        z: Math.max(Z_MIN + 10, Math.min(Z_MAX - 10, z + (Math.random() * 34 - 17))),
        y: 18,
        vy: 6.0 + Math.random() * 3.0,
        vx: (Math.random() - 0.5) * 4.6
      });
    }
  }

  function isHoveringOnStreet(p, zone) {
    if (!p || p.inWater || p.inFighterJet) return false;
    if (zone && zone.isParaglideZone && p.x >= (zone.cliffLaunchX || 740)) return false;
    return Boolean(p.isParagliding || p.isHydroflying);
  }

  function findNearbyDoor() {
    const p = game.player;
    const zone = getActiveZone();
    const streetHover = isHoveringOnStreet(p, zone);
    if (p.z > 605 || (p.y > 12 && !streetHover) || p.inWater || (p.isParagliding && !streetHover)) return null;
    for (const door of zone.doors) {
      if (Math.abs(p.x - door.x) <= 78) return door;
    }
    return null;
  }

  function findNearbyElevator() {
    const p = game.player;
    const zone = getActiveZone();
    const streetHover = isHoveringOnStreet(p, zone);
    if (!zone.elevators || p.z > 615 || (p.y > 12 && !streetHover)) return null;
    for (const elev of zone.elevators) {
      if (Math.abs(p.x - elev.x) <= 88) return elev;
    }
    return null;
  }

  function findNearbyStoryNPC() {
    if (game.verticalLevel && game.verticalLevel !== 0) return null;
    const p = game.player;
    const npc = getZoneStoryNPC(game.zoneIndex, game.story, game.bossDefeated);
    if (!npc || p.inWater) return null;
    if (Math.abs(p.x - npc.x) <= 92 && Math.abs(p.z - npc.z) <= 95) return npc;
    return null;
  }

  function findNearbyFoxtrailPost() {
    const p = game.player;
    const zone = getActiveZone();
    const streetHover = isHoveringOnStreet(p, zone);
    if (!zone.foxtrailPost || p.z > 615 || (p.y > 12 && !streetHover)) return null;
    if (Math.abs(p.x - zone.foxtrailPost.x) <= 88) return zone.foxtrailPost;
    return null;
  }

  function findNearbyTransitStop() {
    const p = game.player;
    const zone = getActiveZone();
    const streetHover = isHoveringOnStreet(p, zone);
    if (p.z > 608 || (p.y > 12 && !streetHover) || p.inWater || (p.isParagliding && !streetHover)) return null;
    for (const stop of zone.transitStops) {
      if (Math.abs(p.x - stop.x) <= 95) return stop;
    }
    return null;
  }

  function findNearbyMicroDock() {
    const p = game.player;
    const zone = getActiveZone();
    const streetHover = isHoveringOnStreet(p, zone);
    if (!zone || zone.isSubScene || !getZoneMicromobilityDockX || p.z > 608 || (p.y > 14 && !streetHover) || p.inWater || p.inFighterJet) {
      return null;
    }
    const dx = getZoneMicromobilityDockX(zone);
    if (dx !== null && Math.abs(p.x - dx) <= 84) {
      return { x: dx };
    }
    return null;
  }

  const PUBLIBIKE_MAX_HP = 65;
  const ESCOOTER_MAX_HP = 45;

  function toggleLeaveEnterMicroRide() {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder || p.inFighterJet || p.inWater) {
      return false;
    }

    // 1. Currently riding PubliBike or Swiss E-Scooter -> Hop off / Leave immediately ([G])!
    if (p.microRide) {
      const label = p.microRide === "publibike" ? "PUBLIBIKE" : "E-SCOOTER";
      const curHp = Math.max(1, p.microHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP));
      const maxHp = Math.max(curHp, p.microMaxHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP));
      p.parkedMicro = {
        kind: p.microRide,
        hp: curHp,
        maxHp,
        timer: Math.max(300, p.microTimer || 3600),
        zoneId: game.zoneIndex,
        x: p.x,
        z: p.z,
        facing: p.facing
      };
      p.microRide = null;
      p.microTimer = 0;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.vy = 4.6;
      p.y = Math.max(p.y, (p.supportY || 0) + 2);
      p.state = "jump";
      audio.sfxCursor();
      addFloatText(t("microLeaveToast", { kind: label, hp: curHp, max: maxHp }), p.x - game.camX, p.z - p.y - 98, "#fde047");
      return true;
    }

    // 2. On foot with a parked PubliBike / E-Scooter in this street -> Hop back on ([G])!
    if (p.parkedMicro && p.parkedMicro.zoneId === game.zoneIndex && (p.parkedMicro.hp || 0) > 0) {
      if (p.inRobot) {
        addBubble("PRESS [F] TO EXIT ROBOT BEFORE RIDING A BIKE!", p, 75);
        audio.sfxError();
        return false;
      }
      const pm = p.parkedMicro;
      if (Math.abs(p.x - pm.x) <= 160) {
        p.x = pm.x;
        p.z = pm.z;
      }
      p.microRide = pm.kind;
      p.microHp = pm.hp;
      p.microMaxHp = pm.maxHp;
      p.microTimer = pm.timer || 3600;
      p.parkedMicro = null;
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.waterGearMode = null;
      p.isHydroflying = false;
      p.onSkis = false;
      if (p.microRide === "publibike" && audio.sfxBikeBell) audio.sfxBikeBell();
      else if (audio.sfxScooterZip) audio.sfxScooterZip();
      else audio.sfxCursor();
      const label = p.microRide === "publibike" ? "PUBLIBIKE" : "E-SCOOTER";
      addFloatText(t("microRemountToast", { kind: label, hp: p.microHp, max: p.microMaxHp }), p.x - game.camX, p.z - 118, "#4ade80");
      return true;
    }

    // 3. Standing right at a dock with no parked bike -> Conveniently rent via [G] too!
    if (findNearbyMicroDock()) {
      return toggleStreetMicromobility();
    }

    audio.sfxError();
    addFloatText(t("microNoneParkedToast"), p.x - game.camX, p.z - 108, "#fca5a5");
    return false;
  }

  function toggleStreetMicromobility() {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder || p.inFighterJet) return false;
    const nearDock = findNearbyMicroDock();

    // If near a PubliBike & E-Scooter Dock: cycle None -> PubliBike -> E-Scooter -> Park!
    if (nearDock) {
      if (p.inRobot) {
        addBubble("PRESS [F] TO EXIT ROBOT BEFORE RENTING A BIKE!", p, 80);
        audio.sfxError();
        return false;
      }
      if (!p.microRide) {
        const bikeCost = p.hasGA ? 0 : p.hasHalbtax ? 2 : 4;
        if (p.chf < bikeCost) {
          addBubble(`NEED CHF ${bikeCost} FOR PUBLIBIKE!`, p, 75);
          audio.sfxError();
          return false;
        }
        p.chf -= bikeCost;
        p.microRide = "publibike";
        p.microMaxHp = PUBLIBIKE_MAX_HP;
        p.microHp = PUBLIBIKE_MAX_HP;
        p.microTimer = 5400; // 90s short-distance street rental!
        p.parkedMicro = null;
        p.paraglideMounted = false;
        p.isParagliding = false;
        p.waterGearMode = null;
        p.isHydroflying = false;
        if (audio.sfxBikeBell) audio.sfxBikeBell();
        else audio.sfxEasyRide();
        const costStr = bikeCost === 0 ? "GA FREE" : `CHF ${bikeCost}`;
        addFloatText(t("publibikeRentToast", { cost: costStr, hp: PUBLIBIKE_MAX_HP }), p.x - game.camX, p.z - 122, "#38bdf8");
        return true;
      }
      if (p.microRide === "publibike") {
        const scootCost = 3;
        if (p.chf < scootCost) {
          p.microRide = null;
          p.microTimer = 0;
          p.microHp = 0;
          p.microMaxHp = 0;
          p.parkedMicro = null;
          audio.sfxCursor();
          addFloatText(t("microParkToast", { kind: "PUBLIBIKE" }), p.x - game.camX, p.z - 110, "#fde047");
          return true;
        }
        p.chf -= scootCost;
        p.microRide = "escooter";
        p.microMaxHp = ESCOOTER_MAX_HP;
        p.microHp = ESCOOTER_MAX_HP;
        p.microTimer = 5400;
        p.parkedMicro = null;
        if (audio.sfxScooterZip) audio.sfxScooterZip();
        else audio.sfxEasyRide();
        addFloatText(t("escooterRentToast", { cost: `CHF ${scootCost}`, hp: ESCOOTER_MAX_HP }), p.x - game.camX, p.z - 122, "#2dd4bf");
        return true;
      }
      p.microRide = null;
      p.microTimer = 0;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.parkedMicro = null;
      audio.sfxCursor();
      addFloatText(t("microParkToast", { kind: "E-SCOOTER" }), p.x - game.camX, p.z - 110, "#fde047");
      return true;
    }

    // Away from a dock: [V] leaves/parks your currently ridden PubliBike or E-Scooter (or re-mounts a nearby parked bike)!
    if (p.microRide || (p.parkedMicro && p.parkedMicro.zoneId === game.zoneIndex && Math.abs(p.x - p.parkedMicro.x) <= 130)) {
      return toggleLeaveEnterMicroRide();
    }

    audio.sfxError();
    addFloatText(t("microNeedDockToast"), p.x - game.camX, p.z - 110, "#fca5a5");
    return false;
  }

  function findNearbyFountain() {
    const p = game.player;
    const zone = getActiveZone();
    if (p.z > 565 || p.y > 12 || p.inWater || p.isParagliding) return null;
    for (const prop of zone.props) {
      if (prop.type === "fountain" && Math.abs(p.x - prop.x) <= 66) return prop;
    }
    return null;
  }

  function findNearbyGroundWeapon() {
    const p = game.player;
    if (p.weapon || p.y > 12 || p.inWater || p.isParagliding) return null;
    let best = null;
    let bestDist = 66;
    for (const gw of game.groundWeapons) {
      const d = Math.hypot(p.x - gw.x, (p.z - gw.z) * 1.3);
      if (d < bestDist) {
        bestDist = d;
        best = gw;
      }
    }
    return best;
  }

  // --- DOOR OPEN + CHARACTER WALK-IN / WALK-OUT PORTAL ANIMATIONS (SHOPS, BUILDINGS, ELEVATORS & STATIONS!) ---
  function startPortalEnter(targetType, doorX, label, onComplete) {
    const p = game.player;
    game.skillTarget = null;
    if (!p) {
      if (onComplete) onComplete();
      return;
    }
    if (audio.sfxSlideDoor) audio.sfxSlideDoor(true);
    else audio.sfxDoor();
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.y = 0;
    p.supportY = 0;
    p.onLadder = false;
    p.activeLadder = null;
    game.mode = "portal_anim";
    syncHeaderButtonStates();
    game.portalAnim = {
      phase: "enter",
      targetType,
      doorX,
      label: label || "",
      startX: p.x,
      startZ: p.z,
      endZ: DOOR_THRESHOLD_Z,
      timer: 0,
      totalTicks: 40,
      onComplete: onComplete || null
    };
  }

  function startPortalExit(targetType, doorX, endZ = null, onComplete = null) {
    const p = game.player;
    game.skillTarget = null;
    if (!p) {
      game.mode = "street";
      syncHeaderButtonStates();
      if (onComplete) onComplete();
      return;
    }
    if (audio.sfxSlideDoor) audio.sfxSlideDoor(true);
    else audio.sfxDoor();
    const zone = getActiveZone();
    const safeEndZ =
      endZ !== null && endZ !== undefined
        ? zone && zone.hasSwimmableLake
          ? Math.min(endZ, (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 18)
          : endZ
        : zone && zone.isIndoorPool
        ? 454
        : zone && zone.hasSwimmableLake
        ? 474
        : 484;
    p.x = doorX;
    p.z = DOOR_THRESHOLD_Z;
    p.y = 0;
    p.supportY = 0;
    p.onLadder = false;
    p.activeLadder = null;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.facing = 1;
    p.state = "walk";
    p.scale = 0.78;
    p._portalAlpha = 0.15;
    p._forcePortalWalk = true;
    p._inDoorwayThreshold = true;
    if (zone) {
      game.camX = Math.max(0, Math.min(zone.width - VIEW_W, doorX - VIEW_W * 0.45));
    }
    game.mode = "portal_anim";
    syncHeaderButtonStates();
    game.portalAnim = {
      phase: "exit",
      targetType,
      doorX,
      label: "",
      startX: doorX,
      startZ: DOOR_THRESHOLD_Z,
      endZ: safeEndZ,
      timer: 0,
      totalTicks: 38,
      onComplete: onComplete || null
    };
  }

  function enterVerticalFloorNow(vp) {
    const p = game.player;
    if (!vp || !p) return;
    const targetLevel = vp.targetLevel || 0;
    const spawnX = typeof vp.pairX === "number" ? vp.pairX : p.x;
    loadZone(game.zoneIndex, spawnX, false, targetLevel);

    // Match the corresponding return portal in the destination scene so the hero emerges smoothly from it!
    const destZone = getActiveZone();
    const arrivalPortal =
      (game.verticalPortals || []).find((pt) => Math.abs(pt.x - spawnX) <= 120) ||
      (game.verticalPortals && game.verticalPortals[0]) ||
      null;
    const arriveX = arrivalPortal ? arrivalPortal.x : spawnX;
    const arriveZ = arrivalPortal ? arrivalPortal.z : 510;
    const maxDryZ =
      destZone && destZone.hasSwimmableLake
        ? (destZone.waterZStart || (destZone.isIndoorPool ? 492 : 536)) - 18
        : Z_MAX - 16;
    const endZ = Math.min(maxDryZ, arriveZ + 28);
    const cameFromBelow = vp.dir === "up";
    const isLadderArrive = arrivalPortal ? arrivalPortal.style === "ladder" || arrivalPortal.style === "manhole" : vp.style !== "stairs";

    p.x = arriveX;
    p.z = arriveZ;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.y = cameFromBelow ? -42 : isLadderArrive ? 118 : 88;
    p.supportY = 0;
    p.onLadder = isLadderArrive;
    p.activeLadder = null;
    p.facing = 1;
    p.state = "walk";
    p._portalAlpha = 0.2;
    p._forcePortalWalk = true;
    p.ladderPassThroughTimer = 18;
    if (destZone) {
      game.camX = Math.max(0, Math.min(destZone.width - VIEW_W, arriveX - VIEW_W * 0.45));
    }

    const arriveBanner =
      targetLevel > 0
        ? `🏢 ${destZone.shortName}`
        : targetLevel < 0
        ? `🚇 ${destZone.shortName}`
        : `🏙️ ${destZone.shortName} (1F STREET)`;
    addFloatText(arriveBanner, arriveX - game.camX, arriveZ - 115, targetLevel > 0 ? "#7dd3fc" : targetLevel < 0 ? "#fde047" : "#4ade80");

    game.mode = "portal_anim";
    syncHeaderButtonStates();
    game.portalAnim = {
      phase: "vertical_exit",
      verticalKind: cameFromBelow ? "emerge_from_below" : "emerge_from_above",
      isLadder: isLadderArrive,
      doorX: arriveX,
      startX: arriveX,
      endX: arriveX,
      startZ: arriveZ,
      endZ,
      startY: p.y,
      endY: 0,
      timer: 0,
      totalTicks: 24,
      onComplete: null
    };
  }

  function startVerticalPortalTransition(vp) {
    const p = game.player;
    if (!vp || !p) return;
    game.skillTarget = null;
    if (p.microRide && (p.microHp || 0) > 0) {
      p.parkedMicro = {
        kind: p.microRide,
        hp: p.microHp,
        maxHp: p.microMaxHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP),
        timer: Math.max(300, p.microTimer || 3600),
        zoneId: game.zoneIndex,
        x: p.x,
        z: p.z,
        facing: p.facing
      };
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
    }
    if (audio.sfxLadderStep) audio.sfxLadderStep();
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.supportY = 0;
    p.activeLadder = null;
    const isUp = vp.dir === "up";
    const isStairs = vp.style === "stairs";
    const vKind = isUp ? (isStairs ? "stairs_up" : "climb_up") : isStairs ? "stairs_down" : "climb_down";
    p.onLadder = !isStairs;
    p.x = isStairs && isUp ? vp.x - 42 : vp.x;
    p.z = vp.z;
    p.y = 0;
    p.facing = 1;
    p.state = "walk";

    game.mode = "portal_anim";
    syncHeaderButtonStates();
    game.portalAnim = {
      phase: "vertical_enter",
      verticalKind: vKind,
      isLadder: !isStairs,
      doorX: vp.x,
      startX: p.x,
      endX: isStairs && isUp ? vp.x + 28 : vp.x,
      startZ: vp.z,
      endZ: vp.z,
      startY: 0,
      endY: isUp ? (isStairs ? 118 : vp.topY || 168) : isStairs ? -46 : -58,
      timer: 0,
      totalTicks: 28,
      onComplete: () => enterVerticalFloorNow(vp)
    };
  }

  function completePortalAnim() {
    const pa = game.portalAnim;
    const p = game.player;
    game.portalAnim = null;
    if (p) {
      p.scale = 1;
      p._portalAlpha = 1;
      p._forcePortalWalk = false;
      p._inDoorwayThreshold = false;
      p.onLadder = false;
      p.activeLadder = null;
      p.state = "idle";
      if (pa && pa.phase === "exit") {
        p.x = pa.doorX;
        p.z = pa.endZ;
        if (p.isParagliding) p.y = 85;
        else if (p.isHydroflying) p.y = 44;
      } else if (pa && pa.phase === "vertical_exit") {
        p.x = pa.endX !== undefined ? pa.endX : pa.doorX;
        p.z = pa.endZ;
        p.y = 0;
        p.supportY = 0;
        p.ladderPassThroughTimer = 18;
        p.vPortalCooldown = 12;
        const az = getActiveZone();
        const safeP = pushOutOfSolidObstacles(p.x, p.z, 0, {
          includeLadders: false,
          maxZ: az && az.hasSwimmableLake ? (az.waterZStart || 536) - 10 : Z_MAX
        });
        p.x = safeP.x;
        p.z = safeP.z;
      }
    }
    if (pa && (pa.phase === "exit" || pa.phase === "vertical_exit")) {
      game.mode = "street";
      syncHeaderButtonStates();
    }
    if (pa && typeof pa.onComplete === "function") {
      pa.onComplete();
    }
  }

  function updatePortalAnim() {
    const pa = game.portalAnim;
    const p = game.player;
    if (!pa || !p) {
      game.mode = "street";
      return;
    }
    pa.timer++;
    if (pa.timer % 7 === 3 && audio.sfxLadderStep) {
      audio.sfxLadderStep();
    }
    if ((pa.phase === "enter" || pa.phase === "exit") && pa.timer === Math.round(pa.totalTicks * 0.80) && audio.sfxSlideDoor) {
      audio.sfxSlideDoor(false);
    }

    const u = Math.max(0, Math.min(1, pa.timer / pa.totalTicks));
    p._forcePortalWalk = true;
    p.state = "walk";

    if (pa.phase === "vertical_enter") {
      p._inDoorwayThreshold = false;
      p.onLadder = Boolean(pa.isLadder);
      p.x = pa.startX + (pa.endX - pa.startX) * u;
      p.z = pa.startZ;
      p.y = pa.startY + (pa.endY - pa.startY) * u;
      p.scale = pa.verticalKind === "stairs_down" || pa.verticalKind === "climb_down" ? 1 - u * 0.16 : 1;
      p._portalAlpha = u > 0.72 ? Math.max(0, 1 - (u - 0.72) / 0.28) : 1;
      game.transitionAlpha = Math.max(game.transitionAlpha || 0, u > 0.65 ? (u - 0.65) * 2.1 : 0);
    } else if (pa.phase === "vertical_exit") {
      p._inDoorwayThreshold = false;
      const moveU = Math.min(1, u / 0.78);
      const stepOutU = Math.max(0, (u - 0.72) / 0.28);
      p.onLadder = Boolean(pa.isLadder && u < 0.72);
      p.x = pa.endX;
      p.z = pa.startZ + (pa.endZ - pa.startZ) * stepOutU;
      p.y = pa.startY + (pa.endY - pa.startY) * moveU;
      p.scale = 0.86 + u * 0.14;
      p._portalAlpha = u < 0.24 ? Math.max(0.2, u / 0.24) : 1;
      if (game.transitionAlpha > 0) game.transitionAlpha = Math.max(0, game.transitionAlpha - 0.06);
    } else if (pa.phase === "enter") {
      p._inDoorwayThreshold = true;
      const walkU = Math.max(0, Math.min(1, (u - 0.12) / 0.68));
      const dx = pa.doorX - pa.startX;
      if (Math.abs(dx) > 3) p.facing = dx >= 0 ? 1 : -1;
      p.x = pa.startX + dx * walkU;
      p.z = pa.startZ + (pa.endZ - pa.startZ) * walkU;
      p.scale = 1 - walkU * 0.24;
      p._portalAlpha = walkU > 0.74 ? Math.max(0, 1 - (walkU - 0.74) / 0.26) : 1;
    } else {
      p._inDoorwayThreshold = true;
      const walkU = Math.max(0, Math.min(1, (u - 0.14) / 0.72));
      p.x = pa.doorX;
      p.z = pa.startZ + (pa.endZ - pa.startZ) * walkU;
      p.scale = 0.76 + walkU * 0.24;
      p._portalAlpha = walkU < 0.22 ? walkU / 0.22 : 1;
      if (walkU > 0.75) {
        p._inDoorwayThreshold = false;
      }
    }

    if (
      pa.timer >= pa.totalTicks ||
      (pa.timer >= 6 && (justPressed["Space"] || justPressed["Enter"] || justPressed["KeyJ"] || justPressed["Escape"]))
    ) {
      completePortalAnim();
    }
  }

  // --- PRIME TOWER ELEVATOR RIDE ---
  function startElevatorRide(elev) {
    const enemiesLeft = game.enemies.filter((e) => e.state !== "ko").length;
    if (elev.requireClear && enemiesLeft > 0) {
      audio.sfxError();
      addBubble(`DEFEAT ALL ${enemiesLeft} ENEMIES ON THIS FLOOR FIRST!`, game.player, 75);
      return;
    }

    const fromFl = ZONES[game.zoneIndex].towerFloor || 1;
    const toFl = ZONES[elev.targetZoneId].towerFloor || 1;
    audio.sfxElevatorDing();
    audio.playMusic("transit");
    game.mode = "elevator_ride";
    game.elevatorRide = {
      fromFloor: fromFl,
      toFloor: toFl,
      targetZoneId: elev.targetZoneId,
      timer: 105,
      totalTimer: 105
    };
  }

  function finishElevatorRide() {
    const er = game.elevatorRide;
    audio.sfxElevatorDing();
    const spawnX = er.toFloor > er.fromFloor ? 300 : 1480;
    loadZone(er.targetZoneId, spawnX);
    const destZone = ZONES[er.targetZoneId];
    const destElev = (destZone.elevators || []).find((el) => Math.abs(el.x - spawnX) <= 220) || (destZone.elevators || [])[0];
    if (destElev) {
      startPortalExit("elevator", destElev.x, 552, () => {
        addBubble(`ARRIVED ON FLOOR ${er.toFloor}!`, game.player, 65);
      });
    } else {
      game.mode = "street";
      addBubble(`ARRIVED ON FLOOR ${er.toFloor}!`, game.player, 65);
    }
  }

  function updateElevatorRide() {
    game.elevatorRide.timer--;
    if (
      game.elevatorRide.timer <= 0 ||
      justPressed["Space"] ||
      justPressed["Enter"] ||
      justPressed["KeyJ"] ||
      justPressed["KeyE"]
    ) {
      finishElevatorRide();
    }
  }

  // --- STATION-SPECIFIC, CONTEXT-AWARE TRANSPORT BOARD (ONLY REACHABLE DESTINATIONS!) ---
  function getZonesInSelectedGroup() {
    const reachableGroups = getReachableCityGroups(game.zoneIndex, game.transitState.stationMode);
    if (reachableGroups.length === 0) return [];
    const group = reachableGroups[Math.min(game.transitState.cityTab || 0, reachableGroups.length - 1)];
    return group ? group.zones : [];
  }

  function syncValidTransitMode() {
    const ts = game.transitState;
    const cityZones = getZonesInSelectedGroup();
    if (cityZones.length === 0) return;
    const targetZ = cityZones[Math.min(ts.zoneRow, cityZones.length - 1)];
    if (!targetZ) return;
    const vModes = getStationFilteredModes(game.zoneIndex, targetZ.id, ts.stationMode);
    if (vModes.length > 0 && !vModes.includes(ts.selectedMode)) {
      ts.selectedMode = vModes[0];
    }
  }

  function openTransitBoard(defaultMode = "sbb", targetZoneOverride = null, stationMode = null) {
    audio.sfxDoor();
    game.skillTarget = null;
    game.hitstopTimer = 0;
    syncHeaderButtonStates();

    const activeStationMode = stationMode || null;
    const reachableGroups = getReachableCityGroups(game.zoneIndex, activeStationMode);

    // Smart auto-focus on the current Tracked Mission (Special Ops OR Campaign Ch.1-7) IF reachable!
    let focusZoneId = targetZoneOverride;
    if (focusZoneId === null && getMissionTargetZoneForTransit) {
      focusZoneId = getMissionTargetZoneForTransit(game.story, game.player, game.zoneIndex, game.completedCantons);
    }

    let cityTab = 0;
    let zoneRow = 0;
    for (let gIdx = 0; gIdx < reachableGroups.length; gIdx++) {
      const rIdx = reachableGroups[gIdx].zones.findIndex((z) => z.id === focusZoneId);
      if (rIdx >= 0) {
        cityTab = gIdx;
        zoneRow = rIdx;
        break;
      }
    }

    game.mode = "transit_menu";
    game.transitState = {
      cityTab,
      zoneRow,
      selectedMode: defaultMode,
      stationMode: activeStationMode,
      message: ""
    };
    syncValidTransitMode();
  }

  function closeTransitBoard() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];
    const ts = game.transitState;
    if (ts && (ts.stationMode === "publibike" || ts.stationMode === "escooter")) {
      game.mode = "street";
      audio.sfxCursor();
      return;
    }
    let exitStop = null;
    if (zone && zone.transitStops && zone.transitStops.length > 0 && p) {
      exitStop = zone.transitStops.reduce((best, st) =>
        !best || Math.abs(st.x - p.x) < Math.abs(best.x - p.x) ? st : best
      , null);
      if (exitStop && Math.abs(exitStop.x - p.x) > 160) exitStop = null;
    }
    if (exitStop) {
      startPortalExit("station", exitStop.x, zone.hasSwimmableLake ? 545 : 554);
    } else {
      game.mode = "street";
      audio.sfxCursor();
    }
  }

  function rollSwisslosTicket(ticketType) {
    const r = Math.random();
    if (ticketType === "euromillions") {
      // Swisslos EuroMillions Super-Draw — Cost CHF 100, Win up to CHF 100,000 for Mega Robots!
      const balls = [7, 14, 23, 38, 44, 9];
      if (r < 0.06) {
        return { type: "lotto", prize: 100000, balls, detail: "💎 EUROMILLIONS CHF 100,000 SUPER-JACKPOT!! BUY COLOSSUS MECH!!" };
      }
      if (r < 0.18) {
        return { type: "lotto", prize: 15000, balls, detail: "💎 EUROMILLIONS 2ND PRIZE — +CHF 15,000!!" };
      }
      if (r < 0.38) {
        return { type: "lotto", prize: 5000, balls, detail: "💎 EUROMILLIONS 3RD PRIZE — +CHF 5,000 (ROBOT FUND)!" };
      }
      if (r < 0.65) {
        return { type: "lotto", prize: 1200, balls, detail: "💎 EUROMILLIONS WIN — +CHF 1,200 (DRONE FUND)!" };
      }
      return { type: "lotto", prize: 0, balls, detail: "No EuroMillions match this draw — try again!" };
    }
    if (ticketType === "lotto") {
      // Swiss Lotto 6/42 + Lucky Star (1..6) — Cost CHF 25, Jackpot CHF 3,500!
      const pool = [];
      while (pool.length < 5) {
        const n = 1 + Math.floor(Math.random() * 42);
        if (!pool.includes(n)) pool.push(n);
      }
      pool.sort((a, b) => a - b);
      const star = 1 + Math.floor(Math.random() * 6);
      const balls = [...pool, star];

      if (r < 0.05) {
        return { type: "lotto", prize: 3500, balls, detail: "SWISSLOS MEGA JACKPOT!! ALL NUMBERS + LUCKY STAR!!" };
      }
      if (r < 0.15) {
        return { type: "lotto", prize: 850, balls, detail: "5 NUMBERS MATCHED — HUGE SWISS LOTTO WIN!" };
      }
      if (r < 0.32) {
        return { type: "lotto", prize: 220, balls, detail: "4 NUMBERS + LUCKY STAR — FIRST CLASS WIN!" };
      }
      if (r < 0.58) {
        return { type: "lotto", prize: 60, balls, detail: "3 NUMBERS + LUCKY STAR — NICE PAYOUT!" };
      }
      return { type: "lotto", prize: 0, balls, detail: "Only 1–2 numbers matched. Try Swiss Lotto again!" };
    }

    // Swisslos "Subito!" Scratch Card — Cost CHF 10, Jackpot CHF 600!
    if (r < 0.05) {
      return { type: "subito", prize: 600, symbols: ["🍀 CHF 600", "🍀 CHF 600", "🍀 CHF 600"], detail: "3x EDELWEISS — SUBITO! JACKPOT!!" };
    }
    if (r < 0.15) {
      return { type: "subito", prize: 150, symbols: ["🏔️ ALPS", "🏔️ ALPS", "🏔️ ALPS"], detail: "3x MATTERHORN — WON CHF 150!" };
    }
    if (r < 0.33) {
      return { type: "subito", prize: 50, symbols: ["🧀 GOLD", "🧀 GOLD", "🧀 GOLD"], detail: "3x GRUYÈRE — WON CHF 50!" };
    }
    if (r < 0.64) {
      return { type: "subito", prize: 20, symbols: ["🔔 BELL", "🔔 BELL", "🔔 BELL"], detail: "3x SWISS COWBELL — DOUBLED YOUR MONEY!" };
    }
    const missPool = [
      ["🔔 BELL", "🧀 GOLD", "🍀 CLOVER"],
      ["🏔️ ALPS", "🔔 BELL", "🧀 GOLD"],
      ["🍀 CLOVER", "🏔️ ALPS", "🔔 BELL"]
    ];
    return {
      type: "subito",
      prize: 0,
      symbols: missPool[Math.floor(Math.random() * missPool.length)],
      detail: "No 3-of-a-kind match — scratch another Subito card!"
    };
  }

  function buyTransitSwisslos() {
    const p = game.player;
    const ts = game.transitState;
    if (p.chf < 10) {
      ts.message = "Need CHF 10 for a SWISSLOS Subito! scratch card!";
      return audio.sfxError();
    }
    p.chf -= 10;
    const res = rollSwisslosTicket("subito");
    p.chf += res.prize;
    if (res.prize >= 150) audio.sfxMissionComplete();
    else if (res.prize > 0) audio.sfxBuyEat();
    else audio.sfxCursor();

    ts.message =
      res.prize > 0
        ? `🍀 SWISSLOS SUBITO WIN! [${res.symbols.join(" | ")}] -> +CHF ${res.prize}!!`
        : `🍀 SWISSLOS SUBITO: [${res.symbols.join(" | ")}] — No win (Press [L] to scratch again!)`;
  }

  function buySwissPassCard(cardType) {
    const p = game.player;
    const ts = game.transitState;
    if (cardType === "halbtax") {
      if (p.hasHalbtax) {
        ts.message = "SwissPass Halbtax is already active!";
        return audio.sfxError();
      }
      if (p.chf < 95) {
        ts.message = "Need CHF 95 for SwissPass Halbtax!";
        return audio.sfxError();
      }
      p.chf -= 95;
      p.hasHalbtax = true;
      audio.sfxBuyEat();
      ts.message = "HALBTAX ACTIVATED! 50% off SBB, Gondolas & discounted TGV Lyria!";
    } else if (cardType === "ga") {
      if (p.hasGA) {
        ts.message = "SwissPass GA is already active!";
        return audio.sfxError();
      }
      if (p.chf < 350) {
        ts.message = "Need CHF 350 for SwissPass GA Travelcard!";
        return audio.sfxError();
      }
      p.chf -= 350;
      p.hasGA = true;
      p.hasHalbtax = true;
      audio.sfxBuyEat();
      ts.message = "GA ACTIVATED! Unlimited FREE Swiss Rail/Trams/Buses + discounted TGV!";
    }
  }

  function toggleEasyRide() {
    const p = game.player;
    p.easyRide = !p.easyRide;
    audio.sfxEasyRide();
    game.transitState.message = p.easyRide
      ? "EASYRIDE ON ✓ — Auto-bills Rail/Tram/Bus fares on arrival!"
      : "EasyRide switched OFF.";
  }

  function startTransitJourney(destZoneId, chosenMode, opts = {}) {
    const p = game.player;
    const isMysteryRandom = Boolean(opts && opts.isMysteryRandom);
    const rInfo = getRouteTransportInfo(game.zoneIndex, destZoneId);

    if (rInfo.validModes.length === 0 && !isMysteryRandom) {
      if (game.mode === "transit_menu") {
        game.transitState.message = rInfo.blockedReason || "Transfer required!";
      } else {
        addBubble(rInfo.blockedReason || "TRANSFER REQUIRED!", p, 85);
      }
      audio.sfxError();
      return;
    }

    const actualMode =
      rInfo.validModes.includes(chosenMode)
        ? chosenMode
        : isMysteryRandom && chosenMode && TRANSIT_MODES[chosenMode]
        ? chosenMode
        : rInfo.validModes[0] || "flight";
    const normalFare = computeSwissFare(game.zoneIndex, destZoneId, actualMode, p);
    const fare = isMysteryRandom
      ? p.hasGA
        ? 0
        : Math.min(normalFare, Math.min(18, Math.max(0, p.chf)))
      : normalFare;
    const isDirectPay = ["mobility", "taxi", "flight", "united", "rega", "escooter"].includes(actualMode);

    if (!isMysteryRandom && p.chf < fare) {
      if (game.mode === "transit_menu") {
        game.transitState.message = `Need CHF ${fare} for ${TRANSIT_MODES[actualMode].name}! Defeat enemies or complete missions for CHF.`;
      } else {
        addBubble(`NEED CHF ${fare}!`, p, 80);
      }
      audio.sfxError();
      return;
    }

    const useEasy = !isMysteryRandom && p.easyRide && !isDirectPay;
    if (!useEasy) p.chf = Math.max(0, p.chf - fare);

    const lineDetails = getLineRouteDetails(game.zoneIndex, destZoneId, actualMode);

    let receipt = "";
    if (isMysteryRandom) {
      receipt = fare === 0 ? "🎲 MYSTERY NEW DESTINATION: FREE" : `🎲 MYSTERY NEW PASS: CHF ${fare}`;
    } else if (actualMode === "rega") {
      receipt = `🚁 REGA 1414 AIRLIFT: CHF ${fare}`;
    } else if (actualMode === "united" || actualMode === "flight") {
      receipt = `${lineDetails.airlineName || "BOARDING PASS"}: CHF ${fare}`;
    } else if (actualMode === "tgv") {
      receipt = `${lineDetails.lineBadge || "HIGH-SPEED RAIL"}: CHF ${fare}`;
    } else if (actualMode === "publibike") {
      receipt = fare === 0 ? "🚲 PUBLIBIKE (GA PASS: FREE)" : `🚲 PUBLIBIKE SHORT RENTAL (${rInfo.roadKm} KM): CHF ${fare}`;
    } else if (actualMode === "escooter") {
      receipt = `🛴 SWISS E-SCOOTER (${rInfo.roadKm} KM): CHF ${fare}`;
    } else if (actualMode === "mobility") {
      receipt = `MOBILITY CAR (${rInfo.roadKm} KM): CHF ${fare}`;
    } else if (actualMode === "taxi") {
      receipt = `TAXI METER (${rInfo.roadKm} KM): CHF ${fare}`;
    } else if (useEasy) {
      receipt = fare === 0 ? "EASYRIDE + GA: FREE" : `EASYRIDE AUTO-BILL: CHF ${fare}`;
    } else {
      receipt = fare === 0 ? "GA TRAVELCARD: FREE" : `TICKET PAID: CHF ${fare}`;
    }

    // ~2.3 seconds (138 ticks @ 60fps) per station so every intermediate stop is easy to read!
    const rideDuration = Math.max(380, lineDetails.stops.length * 138);

    const hasBoardingAnim = ["sbb", "tgv", "via_rail", "bart", "caltrain", "euro_rail", "tram", "bus"].includes(actualMode);
    game.mode = "transit_ride";
    game.transitRide = {
      mode: actualMode,
      fromZoneId: game.zoneIndex,
      targetZoneId: destZoneId,
      airlineKey: lineDetails.airlineKey || null,
      lineBadge: lineDetails.lineBadge,
      badgeColor: lineDetails.badgeColor,
      isSZU: Boolean(lineDetails.isSZU),
      stops: lineDetails.stops,
      lastChimeIdx: 0,
      paused: false,
      fareToBill: useEasy ? fare : 0,
      usedEasyRide: useEasy,
      receiptText: receipt,
      phase: hasBoardingAnim ? "boarding" : "cruising",
      phaseTimer: hasBoardingAnim ? 52 : 0,
      phaseMaxTimer: 52,
      timer: rideDuration,
      totalTimer: rideDuration
    };
    if (useEasy) audio.sfxEasyRide();
    if (hasBoardingAnim && audio.sfxSlideDoor) {
      audio.sfxSlideDoor(true);
    }
    if (actualMode === "publibike" || actualMode === "escooter") {
      // Arriving via short-distance PubliBike / E-Scooter also lets you keep riding on the street (or press [G] to leave)!
      const mMax = actualMode === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP;
      p.microRide = actualMode;
      p.microMaxHp = mMax;
      p.microHp = mMax;
      p.microTimer = 3600;
      p.parkedMicro = null;
    } else if (["flight", "united", "tgv", "via_rail", "euro_rail", "rega", "gondola"].includes(actualMode) || rInfo.roadKm > 20) {
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
      p.parkedMicro = null;
    }
    advanceWorldMinutes(actualMode === "flight" || actualMode === "united" ? 195 : ["sbb", "via_rail", "euro_rail", "tgv"].includes(actualMode) ? 55 : 25, false);
    audio.sfxTransitDepart(actualMode);
    audio.playMusic("transit");
  }

  function travelToRandomUnvisitedDestination() {
    const ts = game.transitState;
    if (!game.visitedZones) game.visitedZones = new Set([game.zoneIndex]);
    game.visitedZones.add(game.zoneIndex);
    const pick = pickRandomUnvisitedDestination
      ? pickRandomUnvisitedDestination(game.zoneIndex, ts.stationMode, game.visitedZones)
      : null;
    if (!pick) {
      ts.message = "🏆 ALL 138 DESTINATIONS VISITED! Zero unvisited places remain!";
      audio.sfxMissionComplete();
      return null;
    }
    startTransitJourney(pick.zoneId, pick.mode, { isMysteryRandom: true });
    return pick;
  }

  function confirmTransitSelection() {
    const cityZones = getZonesInSelectedGroup();
    const targetZ = cityZones[Math.min(game.transitState.zoneRow, cityZones.length - 1)];
    if (!targetZ) return;
    if (targetZ.id === game.zoneIndex) {
      game.transitState.message = "You are already here!";
      return audio.sfxError();
    }
    startTransitJourney(targetZ.id, game.transitState.selectedMode);
  }

  function updateTransitMenu() {
    const ts = game.transitState;
    const reachableGroups = getReachableCityGroups(game.zoneIndex, ts.stationMode);
    const cityZones = getZonesInSelectedGroup();

    if (justPressed["KeyH"]) return buySwissPassCard("halbtax");
    if (justPressed["KeyG"]) return buySwissPassCard("ga");
    if (justPressed["KeyR"]) return toggleEasyRide();
    if (justPressed["KeyL"]) return buyTransitSwisslos();
    if (justPressed["KeyT"] || justPressed["KeyF"]) return travelToRandomUnvisitedDestination();

    if (justPressed["Escape"] || justPressed["KeyK"] || justPressed["KeyX"]) {
      closeTransitBoard();
      return;
    }

    if (reachableGroups.length === 0 || cityZones.length === 0) return;

    if (justPressed["ArrowLeft"] || justPressed["KeyA"]) {
      ts.cityTab = (ts.cityTab - 1 + reachableGroups.length) % reachableGroups.length;
      ts.zoneRow = 0;
      ts.message = "";
      syncValidTransitMode();
      audio.sfxCursor();
    }
    if (justPressed["ArrowRight"] || justPressed["KeyD"]) {
      ts.cityTab = (ts.cityTab + 1) % reachableGroups.length;
      ts.zoneRow = 0;
      ts.message = "";
      syncValidTransitMode();
      audio.sfxCursor();
    }
    if (justPressed["ArrowUp"] || justPressed["KeyW"]) {
      ts.zoneRow = (ts.zoneRow - 1 + cityZones.length) % cityZones.length;
      ts.message = "";
      syncValidTransitMode();
      audio.sfxCursor();
    }
    if (justPressed["ArrowDown"] || justPressed["KeyS"]) {
      ts.zoneRow = (ts.zoneRow + 1) % cityZones.length;
      ts.message = "";
      syncValidTransitMode();
      audio.sfxCursor();
    }

    if (justPressed["KeyQ"] || justPressed["BracketLeft"] || justPressed["BracketRight"]) {
      const targetZ = cityZones[Math.min(ts.zoneRow, cityZones.length - 1)];
      const vModes = getStationFilteredModes(game.zoneIndex, targetZ.id, ts.stationMode);
      if (vModes.length > 1) {
        const idx = (vModes.indexOf(ts.selectedMode) + 1) % vModes.length;
        ts.selectedMode = vModes[idx];
        ts.message = `Selected ${TRANSIT_MODES[ts.selectedMode].name}!`;
        audio.sfxCursor();
      }
    }

    if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"] || justPressed["KeyE"]) {
      confirmTransitSelection();
    }
  }

  function finishTransitRide() {
    const ride = game.transitRide;
    const p = game.player;
    const destZone = ZONES[ride.targetZoneId];

    if (ride.usedEasyRide && ride.fareToBill > 0) {
      p.chf = Math.max(0, p.chf - ride.fareToBill);
    }

    const stopMatch =
      destZone.transitStops.find((s) => s.mode === ride.mode) || destZone.transitStops[0];
    const spawnX = stopMatch ? stopMatch.x : 440;

    p.hp = Math.min(p.maxHp, p.hp + 12);
    p.mp = Math.min(p.maxMp, (p.mp || 0) + 18);
    loadZone(destZone.id, spawnX, true);
    const voiceProf = audio.getCityVoiceProfile(destZone.city, destZone);
    if (stopMatch && !["publibike", "escooter"].includes(ride.mode)) {
      startPortalExit("station", stopMatch.x, destZone.hasSwimmableLake ? 545 : 556, () => {
        addBubble(voiceProf.arrivalBubble, p, 85);
      });
    } else {
      game.mode = "street";
      addBubble(voiceProf.arrivalBubble, p, 85);
    }
  }

  function updateTransitRide() {
    const r = game.transitRide;
    const skipPressed =
      justPressed["Space"] || justPressed["Enter"] || justPressed["KeyJ"] || justPressed["KeyE"];

    if (justPressed["KeyP"]) {
      r.paused = !r.paused;
      audio.sfxCursor();
    }

    if (r.phase === "boarding") {
      if (!r.paused) {
        r.phaseTimer--;
        if (r.phaseTimer % 11 === 5 && audio.sfxLadderStep) audio.sfxLadderStep();
        if (r.phaseTimer === 11 && audio.sfxSlideDoor) audio.sfxSlideDoor(false);
      }
      if (r.phaseTimer <= 0 || skipPressed) {
        r.phase = "cruising";
        r.phaseTimer = 0;
      }
      return;
    }

    if (r.phase === "alighting") {
      if (!r.paused) {
        r.phaseTimer--;
        if (r.phaseTimer % 11 === 5 && audio.sfxLadderStep) audio.sfxLadderStep();
        if (r.phaseTimer === 10 && audio.sfxSlideDoor) audio.sfxSlideDoor(false);
      }
      if (r.phaseTimer <= 0 || skipPressed) {
        finishTransitRide();
      }
      return;
    }

    if (!r.paused) {
      r.timer--;
    }

    // Chime softly as each real-life intermediate station arrives!
    if (r.stops && r.stops.length >= 2 && r.totalTimer > 0) {
      const progress = Math.max(0, Math.min(0.9999, 1 - r.timer / r.totalTimer));
      const idx = Math.min(r.stops.length - 1, Math.floor(progress * r.stops.length));
      if (idx > (r.lastChimeIdx || 0)) {
        r.lastChimeIdx = idx;
        audio.sfxCursor();
      }
    }

    if (r.timer <= 0 || skipPressed) {
      if (["sbb", "tgv", "via_rail", "bart", "caltrain", "euro_rail", "tram", "bus"].includes(r.mode)) {
        r.phase = "alighting";
        r.phaseTimer = 52;
        r.phaseMaxTimer = 52;
        r.timer = 0;
        if (audio.sfxSlideDoor) audio.sfxSlideDoor(true);
      } else {
        finishTransitRide();
      }
    }
  }

  function checkAdvanceChapter6() {
    const st = game.story;
    if (st.chapter === 6 && st.seoulDone && st.singaporeDone && st.apacCleared.size >= 2) {
      advanceStoryChapter(7, 1650, 1);
      return true;
    }
    return false;
  }

  // --- SHOPS & STORY TRIGGERS ---
  function enterShop(shopId) {
    const shop = SHOPS[shopId];
    if (!shop) return;
    audio.sfxDoor();
    audio.playMusic("shop");
    audio.speakShopWelcome(shop, ZONES[game.zoneIndex]);
    game.skillTarget = null;
    game.hitstopTimer = 0;
    game.mode = "shop";
    syncHeaderButtonStates();
    game.shopState = {
      shopId,
      cursor: 0,
      message: shop.greeting,
      talkTimer: 90,
      eatingAnim: 0,
      swisslosResult: null
    };
  }

  function applyItemStats(item) {
    const p = game.player;
    const s = item.stats || {};
    const boosts = [];
    if (s.maxHp) {
      p.maxHp += s.maxHp;
      boosts.push(`MAX HP +${s.maxHp}`);
    }
    if (s.hp) {
      p.hp = Math.min(p.maxHp, p.hp + s.hp);
      boosts.push(s.hp >= 900 ? "FULL HP" : `HP +${s.hp}`);
    }
    if (s.maxMp) {
      p.maxMp += s.maxMp;
      boosts.push(`MAX MP +${s.maxMp}`);
    }
    if (s.mp) {
      p.mp = Math.min(p.maxMp, p.mp + s.mp);
      boosts.push(s.mp >= 900 ? "FULL MP" : `MP +${s.mp}`);
    }
    for (const key of ["punch", "kick", "weapon", "throw", "agility", "defense", "strength", "will"]) {
      if (s[key]) {
        p.stats[key] = Math.min(99, p.stats[key] + s[key]);
        boosts.push(`${key.toUpperCase().slice(0, 3)} +${s[key]}`);
      }
    }
    return boosts.join(", ");
  }

  function leaveShopToStreet() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];
    const shopId = game.shopState && game.shopState.shopId;
    const doorMatch = zone && zone.doors ? zone.doors.find((d) => d.shopId === shopId) : null;
    if (zone && zone.isSkiZone && p.skiGear && !p.inRobot && !p.isParagliding && !p.isHydroflying) {
      p.onSkis = true;
    }
    audio.playMusic(zone ? zone.music : "street");
    const showHintAfterExit = () => {
      if (p._pendingGearHint) {
        const hintMap = {
          paraglide: t("gearBuyHintPara"),
          hydrofly: t("gearBuyHintHydro"),
          swim: t("gearBuyHintSwim"),
          robot: t("gearBuyHintRobot")
        };
        const msg = hintMap[p._pendingGearHint];
        p._pendingGearHint = null;
        if (msg) {
          addBubble(msg, p, 155);
          addFloatText(msg, Math.max(260, Math.min(VIEW_W - 260, p.x - game.camX)), p.z - Math.max(0, p.y) - 134, "#fde047");
        }
      }
    };
    if (doorMatch) {
      startPortalExit("shop", doorMatch.x, zone.hasSwimmableLake ? 545 : 552, showHintAfterExit);
    } else {
      audio.sfxDoor();
      game.mode = "street";
      showHintAfterExit();
    }
  }

  function confirmShopSelection() {
    const ss = game.shopState;
    const shop = SHOPS[ss.shopId];
    const p = game.player;
    const choices = [...shop.items, { id: "_exit", isExit: true }];
    const choice = choices[ss.cursor];

    if (choice.isExit) {
      leaveShopToStreet();
      return;
    }

    const alreadyOwned =
      (choice.skill && p.skills[choice.skill]) ||
      (choice.grantPass === "halbtax" && p.hasHalbtax) ||
      (choice.grantPass === "ga" && p.hasGA) ||
      (choice.grantWatch && Array.isArray(p.ownedWatches) && p.ownedWatches.includes(choice.grantWatch)) ||
      (choice.grantGear && !choice.storyTrigger && p[choice.grantGear]) ||
      (choice.robotModel && p.robotModel === choice.robotModel && p.robotHp >= p.robotMaxHp) ||
      (choice.trainingId && p.completedTrainings.has(choice.trainingId));

    if (alreadyOwned) {
      ss.message = "Already completed / equipped!";
      ss.talkTimer = 65;
      return audio.sfxError();
    }

    if (choice.requireLearnedSwiss && !p.learnedSwiss) {
      ss.message = "Heiri only trusts true Schwiizerdütsch! Go to HALLENBAD OERLIKON first to Learn Swiss!";
      ss.talkTimer = 110;
      audio.speakText("Chum z'erst is Hallenbad Oerlikon go Schwiizerdütsch lerne!", "de-CH", "de-DE");
      return audio.sfxError();
    }

    if (choice.takeaway && p.bag) {
      ss.message = `Pocket holds ${p.bag.name}! Press [U] outside first.`;
      ss.talkTimer = 75;
      return audio.sfxError();
    }

    if (p.chf < choice.price) {
      ss.message = shop.poorQuote;
      ss.talkTimer = 85;
      return audio.sfxError();
    }

    p.chf -= choice.price;

    // --- 🤖 ZÜRICH ROBOTICS STARTUP: BOARD MULTI-SIZE EXO-MECH (CHF 5k – 100k)! ---
    if (choice.robotModel) {
      p.inRobot = true;
      p.robotModel = choice.robotModel;
      p.robotScale = choice.robotScale || 1.2;
      p.robotMaxHp = choice.robotHp || 450;
      p.robotHp = p.robotMaxHp;
      p.parkedRobot = null;
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.waterGearMode = null;
      p.isHydroflying = false;
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
      p._pendingGearHint = "robot";
      if (audio.sfxRobotBoard) audio.sfxRobotBoard();
      else audio.sfxLevelUp();
      ss.message = `${shop.buyQuote} [${p.robotHp}/${p.robotMaxHp} ROBOT HP • PRESS F OUTSIDE TO EXIT/ENTER!]`;
      ss.talkTimer = 135;
      addFloatText(t("robotBoardToast", { hp: p.robotMaxHp }), p.x - game.camX, p.z - 120, "#38bdf8");
      return;
    }

    // --- 🚁 ZÜRICH & SILICON VALLEY AUTONOMOUS DRONE SHOP: DEPLOY WEAK / MEDIUM / STRONG COMBAT DRONES! ---
    const droneTierReq = choice.droneTier || choice.grantDrone;
    if (droneTierReq) {
      const specs = {
        weak: { tier: "weak", label: "LIMMAT-BEE MK-I", fireEvery: 52, dmg: 16, flySpeed: 7.4, engageRange: 145, radarRange: 860, maxShots: 150, scale: 0.92, color: "#38bdf8" },
        medium: { tier: "medium", label: "GLATTAL-FALCON MK-II", fireEvery: 40, dmg: 30, flySpeed: 8.8, engageRange: 155, radarRange: 900, maxShots: 220, scale: 1.14, color: "#facc15" },
        strong: { tier: "strong", label: "ALPINE-VALKYRIE MK-III", fireEvery: 30, dmg: 54, flySpeed: 10.4, engageRange: 165, radarRange: 960, maxShots: 300, scale: 1.36, color: "#ef4444", isGunship: true }
      };
      const sp = specs[droneTierReq] || specs.weak;
      const newDrone = {
        id: uidCounter++,
        ...sp,
        shotsLeft: sp.maxShots,
        fireCd: 12,
        muzzleTimer: 0,
        mode: "escort",
        targetId: null,
        vx: 0,
        vz: 0,
        x: p.x,
        z: p.z,
        y: 102,
        facing: p.facing
      };
      p.drones = p.drones || [];
      if (p.drones.length >= 3) {
        // Replace lowest-battery / weakest drone when already at max 3-drone squadron
        let minIdx = 0;
        for (let i = 1; i < p.drones.length; i++) {
          if (p.drones[i].shotsLeft < p.drones[minIdx].shotsLeft) minIdx = i;
        }
        p.drones[minIdx] = newDrone;
      } else {
        p.drones.push(newDrone);
      }
      if (audio.sfxRobotBoard) audio.sfxRobotBoard();
      else audio.sfxBuyEat();
      ss.message = `${shop.buyQuote} [${sp.label} • ${p.drones.length}/3 ACTIVE DRONES!]`;
      ss.talkTimer = 135;
      addFloatText(t("droneDeployToast", { name: sp.label }), p.x - game.camX, p.z - 120, "#4ade80");
      return;
    }

    // --- 🍀 SWISSLOS SCRATCH CARD & SWISS LOTTO! ---
    if (choice.swisslosType) {
      const res = rollSwisslosTicket(choice.swisslosType);
      p.chf += res.prize;
      ss.swisslosResult = res;
      ss.talkTimer = 140;
      if (res.prize >= 150) {
        audio.sfxMissionComplete();
        ss.message = `🎉 JACKPOT!! +CHF ${res.prize}! (${res.detail})`;
      } else if (res.prize > 0) {
        audio.sfxBuyEat();
        ss.message = `🍀 SWISSLOS WINNER! +CHF ${res.prize}! (${res.detail})`;
      } else {
        audio.sfxCursor();
        ss.message = `🍀 ${res.detail}`;
      }
      return;
    }

    // --- STORY MISSION SHOP TRIGGERS! ---
    if (choice.storyTrigger === "federer_blessing") {
      applyItemStats(choice);
      const firstTime = triggerFedererMissionBlessing();
      ss.message = firstTime
        ? "🎾 ROGER FEDERER'S GRAND SLAM BLESSING (+CHF 520, +1 LV & FREE ⌚ CHAMPION WATCH +20% SPD)!"
        : "🎾 ALLEZ ROGER! Full HP & MP restored & Federer rally ally refreshed!";
      ss.talkTimer = 145;
      return;
    } else if (choice.storyTrigger === "heidi_blessing") {
      applyItemStats(choice);
      if (!game.story.heidiDone) {
        game.story.heidiDone = true;
        p.chf += 480;
        grantPlayerLevelUp(1);
        audio.sfxMissionComplete();
        audio.speakText("Grüezi! Ich bi d'Heidi vom Heididorf Maienfeld! Da isch eusi Edelwiiss-Charte vom Alpöhi!", "de-CH", "de-DE");
        ss.message = "🌼 HEIDI'S EDELWEISS BLESSING (+CHF 480 & +1 SKILL LV)! Alpine passes to Interlaken & Meiringen unlocked!";
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 140;
      return;
    } else if (choice.storyTrigger === "learned_swiss") {
      p.learnedSwiss = true;
      p.swimGear = true;
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      const boostText = applyItemStats(choice);
      grantPlayerLevelUp(choice.grantLevels || 1);
      audio.speakText("Chuchichäschtli! Sackstarch, jetzt redisch Schwiizerdütsch für Interlaken!", "de-CH", "de-DE");
      ss.message = `CHUCHICHÄSCHTLI!! Learned Swiss-German + Swim Gear + LV.${p.level}! (${boostText}) -> Now go to INTERLAKEN!`;
      ss.talkTimer = 140;
      return;
    } else if (choice.storyTrigger === "interlaken_intel") {
      applyItemStats(choice);
      audio.speakText("Chuchichäschtli! Bravo, da isch s Dossier für de Prime Tower!", "de-CH", "de-DE");
      if (game.story.chapter <= 2) {
        advanceStoryChapter(3, 420, 1);
        return;
      }
      ss.message = shop.buyQuote;
      return;
    } else if (choice.storyTrigger === "ate_prime_tower") {
      applyItemStats(choice);
      if (game.story.chapter <= 3) {
        advanceStoryChapter(4, 480, 1);
        return;
      }
    } else if (choice.storyTrigger === "munich_intel") {
      applyItemStats(choice);
      if (!game.story.munichDone) {
        game.story.munichDone = true;
        p.chf += 420;
        audio.sfxMissionComplete();
        audio.speakText("O'zapft is! Der Kurier ist unterwegs nach Paris und London!", "de-DE", "de");
        ss.message = "🥨 MUNICH CIPHER SOLVED (+CHF 420)! Now travel via Paris / Eurostar or Fly to LONDON MI6!";
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 130;
      return;
    } else if (choice.storyTrigger === "paris_intel") {
      applyItemStats(choice);
      if (!game.story.parisDone) {
        game.story.parisDone = true;
        p.chf += 220;
        audio.sfxMissionComplete();
        audio.speakText("Direction Londres par l'Eurostar sous la Manche!", "fr-FR", "fr");
        ss.message = "🗼 PARIS EUROSTAR PASS (+CHF 220)! Hop the Eurostar 9014 to LONDON St Pancras!";
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 130;
      return;
    } else if (choice.storyTrigger === "london_intel") {
      applyItemStats(choice);
      game.story.munichDone = true;
      audio.speakText("Red alert from Whitehall! Ambassador Keller has been kidnapped! Fly to Canada at once!", "en-GB", "en");
      if (game.story.chapter <= 4) {
        // MI6 WHITEHALL FLASH! Wire CHF 1,500 for Transatlantic Flight to Toronto / Vancouver!
        advanceStoryChapter(5, 1500, 1);
        return;
      }
      ss.message = shop.buyQuote;
      return;
    } else if (choice.storyTrigger === "canada_intel") {
      applyItemStats(choice);
      if (!game.story.canadaDone) {
        game.story.canadaDone = true;
        p.chf += 650;
        grantPlayerLevelUp(1);
        audio.sfxMissionComplete();
        audio.speakText("Pacific relay decoded in Vancouver! Fly United Airlines south to San Francisco, eh!", "en-CA", "en-US");
        ss.message = "🍁 CANADA RELAY DECODED (+CHF 650, +1 LV)! Now fly UNITED (CHF 290) to SFO -> Silicon Valley!";
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 135;
      return;
    } else if (choice.storyTrigger === "attended_ai_conf") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      applyItemStats(choice);
      grantPlayerLevelUp(choice.grantLevels || 2);
      game.story.canadaDone = true;
      audio.speakText("Keynote complete! Signal traced across the Pacific to Seoul and Singapore!", "en-US", "en");
      if (game.story.chapter <= 5) {
        // Pacific Taskforce Grant: CHF 2,850 for realistic long-haul Seoul & Singapore flights!
        advanceStoryChapter(6, 2850, 0);
        return;
      }
    } else if (choice.storyTrigger === "seoul_intel") {
      applyItemStats(choice);
      if (!game.story.seoulDone) {
        game.story.seoulDone = true;
        p.chf += 950;
        grantPlayerLevelUp(1);
        audio.sfxMissionComplete();
        audio.speakText("대박! 남산 사이버 칩 해독 완료! 이제 싱가포르로 출발하세요!", "ko-KR", "ko");
        if (checkAdvanceChapter6()) return;
        ss.message = "🇰🇷 SEOUL CYBER-CHIP DECODED (+CHF 950, +1 LV)! Next: Recover Singapore's Merlion Microfilm & defeat 2 APAC Chiefs!";
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 135;
      return;
    } else if (choice.storyTrigger === "singapore_intel") {
      applyItemStats(choice);
      if (!game.story.singaporeDone) {
        game.story.singaporeDone = true;
        p.chf += 950;
        audio.sfxMissionComplete();
        audio.speakText("Shiok lah! Merlion microfilm recovered! Go defeat the Syndicate Chiefs!", "en-SG", "en-GB");
        if (checkAdvanceChapter6()) return;
        ss.message = `🇸🇬 SINGAPORE MICROFILM RECOVERED (+CHF 950)! Defeat ${Math.max(0, 2 - game.story.apacCleared.size)} more APAC Chief(s) & Seoul story!`;
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 135;
      return;
    } else if (choice.storyTrigger === "sv_ai_lab") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      applyItemStats(choice);
      const svOp = game.story.specialOps && game.story.specialOps.siliconValley;
      if (svOp && !svOp.aiLabDone) {
        svOp.aiLabDone = true;
        p.chf += 350;
        grantPlayerLevelUp(choice.grantLevels || 1);
        audio.sfxMissionComplete();
        audio.speakText("Frontier AI weights locked in Cerebral Valley! Head to SoMa Startup Incubator for Demo Day!", "en-US", "en");
        ss.message = "🧠 STAGE 1/4 DONE (+CHF 350, +1 LV, +25 MAX MP)! Next: Walk ► or BART to SoMa Startup Demo Day (#134)!";
        addFloatText("🧠 FRONTIER AI WEIGHTS SECURED! +CHF 350", VIEW_W / 2, 180, "#38bdf8");
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 145;
      return;
    } else if (choice.storyTrigger === "sv_demo_day") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      applyItemStats(choice);
      const svOp = game.story.specialOps && game.story.specialOps.siliconValley;
      if (svOp && !svOp.demoDayDone) {
        svOp.demoDayDone = true;
        p.chf += 600;
        grantPlayerLevelUp(choice.grantLevels || 1);
        audio.sfxMissionComplete();
        audio.speakText("Standing ovation at Demo Day! Seed round oversubscribed! Take Caltrain south to a16z on Sand Hill Road!", "en-US", "en");
        ss.message = "🚀 STAGE 2/4 SEED ROUND CLOSED (+CHF 600, +1 LV)! Next: Caltrain to Sand Hill Road a16z (#135)!";
        addFloatText("🚀 DEMO DAY SEED ROUND! +CHF 600", VIEW_W / 2, 180, "#fb923c");
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 145;
      return;
    } else if (choice.storyTrigger === "sv_a16z_pitch") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      applyItemStats(choice);
      const svOp = game.story.specialOps && game.story.specialOps.siliconValley;
      if (svOp && !svOp.a16zDone) {
        svOp.a16zDone = true;
        p.chf += 1200;
        grantPlayerLevelUp(choice.grantLevels || 1);
        audio.sfxMissionComplete();
        audio.speakText("Term sheet signed at Andreessen Horowitz! Software is eating the world! Next stop: Santa Clara Exascale GPU Forge!", "en-US", "en");
        ss.message = "💎 STAGE 3/4 a16z SERIES A CLOSED (+CHF 1,200, +1 LV)! Also try Angel Investing or ride Caltrain to Santa Clara GPU Forge (#138)!";
        addFloatText("💎 a16z SERIES A TERM SHEET! +CHF 1,200", VIEW_W / 2, 180, "#fde047");
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 150;
      return;
    } else if (choice.storyTrigger === "sv_angel_invest") {
      applyItemStats(choice);
      const svOp = game.story.specialOps && game.story.specialOps.siliconValley;
      if (svOp) svOp.angelInvestments = (svOp.angelInvestments || 0) + 1;
      const roll = Math.random();
      if (roll < 0.20) {
        p.chf += 1400;
        audio.sfxMissionComplete();
        audio.speakText("Ten X AI Unicorn Exit! Legendary angel investment!", "en-US", "en");
        ss.message = `🦄 10X UNICORN EXIT!! Your Bay Area AI startup IPO'd (+CHF 1,400 payout! Deal #${svOp ? svOp.angelInvestments : 1})!`;
        addFloatText("🦄 10X UNICORN EXIT! +CHF 1,400!!", VIEW_W / 2, 175, "#fde047");
      } else if (roll < 0.54) {
        p.chf += 550;
        audio.sfxMissionComplete();
        audio.speakText("Series B markup! Great Silicon Valley angel return!", "en-US", "en");
        ss.message = `🚀 SERIES B MARKUP! Startup valued at $500M (+CHF 550 return! Deal #${svOp ? svOp.angelInvestments : 1})!`;
        addFloatText("🚀 SERIES B MARKUP! +CHF 550!", VIEW_W / 2, 175, "#4ade80");
      } else if (roll < 0.82) {
        p.chf += 280;
        audio.sfxBuyEat();
        ss.message = `🤝 BIG TECH ACQUI-HIRE! Mountain View acquired the team (+CHF 280 return! Deal #${svOp ? svOp.angelInvestments : 1})!`;
        addFloatText("🤝 ACQUI-HIRE! +CHF 280", VIEW_W / 2, 175, "#38bdf8");
      } else {
        p.will = (p.will || 0) + 3;
        p.xp = (p.xp || 0) + 180;
        audio.sfxBuyEat();
        ss.message = `🔄 STARTUP PIVOT! Founder lesson learned (+180 XP & +3 WILL! Try another deal at a16z!)`;
        addFloatText("🔄 FOUNDER PIVOT! +180 XP & +3 WILL", VIEW_W / 2, 175, "#c084fc");
      }
      ss.talkTimer = 150;
      return;
    } else if (choice.storyTrigger === "sv_bigtech_tpu") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      const boostText = applyItemStats(choice);
      grantPlayerLevelUp(choice.grantLevels || 1);
      audio.sfxMissionComplete();
      audio.speakText("Mountain View Cloud TPU training complete!", "en-US", "en");
      ss.message = `💻 BIG TECH CLOUD TPU SYNCED (+1 LV! ${boostText})`;
      ss.talkTimer = 135;
      return;
    } else if (choice.storyTrigger === "sv_gpu_vault") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      applyItemStats(choice);
      const svOp = game.story.specialOps && game.story.specialOps.siliconValley;
      if (svOp && !svOp.completed) {
        svOp.gpuVaultDone = true;
        svOp.completed = true;
        p.chf += 1500;
        grantPlayerLevelUp(choice.grantLevels || 2);
        // Deploy FREE Silicon Valley Exascale Combat Drone!
        const exaDrone = {
          id: uidCounter++,
          tier: "strong",
          label: "EXASCALE-GPU VALKYRIE",
          fireEvery: 28,
          dmg: 56,
          flySpeed: 10.6,
          engageRange: 170,
          radarRange: 980,
          maxShots: 320,
          shotsLeft: 320,
          scale: 1.36,
          color: "#22c55e",
          isGunship: true,
          fireCd: 10,
          muzzleTimer: 0,
          mode: "escort",
          targetId: null,
          vx: 0,
          vz: 0,
          x: p.x,
          z: p.z,
          y: 104,
          facing: p.facing
        };
        p.drones = p.drones || [];
        if (p.drones.length >= 3) p.drones[0] = exaDrone;
        else p.drones.push(exaDrone);
        audio.sfxMissionComplete();
        audio.speakText("Exascale GPU Foundry locked down! Operation Cerebral Valley complete! Enjoy your autonomous combat drone!", "en-US", "en");
        ss.message = "🏆 OP CEREBRAL VALLEY COMPLETE!! +CHF 1,500, +2 LV & FREE EXASCALE-GPU COMBAT DRONE DEPLOYED!";
        addFloatText("🏆 OP CEREBRAL VALLEY COMPLETE! +CHF 1,500 & GPU DRONE!", VIEW_W / 2, 175, "#4ade80");
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 155;
      return;
    }

    // Completing Canton Shop Dispatch or Swiss Story / Lab Milestones also liberates the current Swiss Canton!
    const shopZoneCanton = getZoneCantonCode ? getZoneCantonCode(ZONES[game.zoneIndex]) : null;
    if (choice.cantonMissionItem && shopZoneCanton) {
      const boostText = applyItemStats(choice);
      const newlyDone = completeCantonMission(shopZoneCanton);
      ss.message = newlyDone
        ? `🇨🇭 CANTON ${shopZoneCanton} MISSION COMPLETED! (+CHF 135 Bounty! ${game.completedCantons.size}/26 Cantons)`
        : `${shop.buyQuote} [${boostText} • ${game.completedCantons.size}/26 Cantons]`;
      ss.talkTimer = 120;
      return;
    }

    if (choice.grantLevels) {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      const boostText = applyItemStats(choice);
      grantPlayerLevelUp(choice.grantLevels);
      if (shopZoneCanton) completeCantonMission(shopZoneCanton);
      ss.message = `${shop.buyQuote} [NOW LV.${p.level}! ${boostText}]`;
      ss.talkTimer = 120;
      return;
    }

    audio.sfxBuyEat();

    if (choice.grantPass === "halbtax") {
      p.hasHalbtax = true;
      applyItemStats(choice);
      ss.message = "SwissPass Halbtax active! 50% off SBB, TGV to Paris & Gondolas!";
    } else if (choice.grantPass === "ga") {
      p.hasGA = true;
      p.hasHalbtax = true;
      applyItemStats(choice);
      ss.message = "SwissPass GA active!";
    } else if (choice.grantWatch) {
      const wSpec = grantAndEquipWatch(p, choice.grantWatch, false);
      const boostText = applyItemStats(choice);
      if (audio.sfxWatchTick) audio.sfxWatchTick();
      const pct = Math.round(((wSpec && wSpec.speedBonus) || 0.14) * 100);
      ss.message = `${wSpec ? wSpec.name : "⌚ SWISS WATCH"} EQUIPPED (+${pct}% MOVE SPEED! [Y] Switch/Off)${boostText ? " • " + boostText : ""}`;
      ss.talkTimer = 135;
      return;
    } else if (choice.grantGear) {
      p[choice.grantGear] = true;
      if (choice.grantGear === "hydroflyGear") {
        p.swimGear = true;
        p._pendingGearHint = "hydrofly";
      } else if (choice.grantGear === "swimGear") {
        p._pendingGearHint = "swim";
      } else if (choice.grantGear === "paraglideGear") {
        p._pendingGearHint = "paraglide";
      }
      if (choice.grantGear === "skiGear" && ZONES[game.zoneIndex].isSkiZone) p.onSkis = true;
      const boostText = applyItemStats(choice);
      const keyHint =
        choice.grantGear === "paraglideGear"
          ? " [PRESS P OUTSIDE TO MOUNT!]"
          : choice.grantGear === "hydroflyGear" || choice.grantGear === "swimGear"
          ? " [PRESS H OUTSIDE TO MOUNT!]"
          : "";
      ss.message = `${shop.buyQuote} (${boostText})${keyHint}`;
    } else if (choice.skill) {
      p.skills[choice.skill] = true;
      const boostText = applyItemStats(choice);
      ss.message = `${shop.buyQuote} (${choice.name} UNLOCKED! ${boostText})`;
    } else if (choice.takeaway) {
      p.bag = choice;
      ss.message = shop.buyQuote;
    } else {
      const boostText = applyItemStats(choice);
      ss.message = `${shop.buyQuote} [${boostText}]`;
      ss.eatingAnim = 80;
    }
    ss.talkTimer = 100;
  }

  function updateShop() {
    const ss = game.shopState;
    const shop = SHOPS[ss.shopId];
    const choicesCount = shop.items.length + 1;

    if (ss.talkTimer > 0) ss.talkTimer--;
    if (ss.eatingAnim > 0) ss.eatingAnim--;

    if (justPressed["ArrowUp"] || justPressed["KeyW"]) {
      ss.cursor = (ss.cursor - 1 + choicesCount) % choicesCount;
      audio.sfxCursor();
    }
    if (justPressed["ArrowDown"] || justPressed["KeyS"]) {
      ss.cursor = (ss.cursor + 1) % choicesCount;
      audio.sfxCursor();
    }
    if (justPressed["Escape"] || justPressed["KeyK"] || justPressed["KeyX"]) {
      leaveShopToStreet();
      return;
    }
    if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"] || justPressed["KeyE"]) {
      confirmShopSelection();
    }
  }

  function useTakeawayBag() {
    const p = game.player;
    if (!p.bag) {
      addFloatText("POCKET EMPTY!", p.x - game.camX, p.z - p.y - 110, "#fca5a5");
      return audio.sfxError();
    }
    const item = p.bag;
    p.bag = null;
    p.slowTimer = 0;
    p.stunTimer = 0;
    p.dizzyTimer = 0;
    p.rootTimer = 0;
    p.poisonTimer = 0;
    const summary = applyItemStats(item);
    audio.sfxBuyEat();
    addBubble("EN GUETE!", p, 55);
    addFloatText(summary, p.x - game.camX, p.z - p.y - 125, "#4ade80");
  }

  function spawnHeroSummon(kind, count = 1, duration = 560, customPos = null) {
    const p = game.player;
    const zone = getActiveZone();
    const zoneW = zone.width;
    const baseX = customPos && typeof customPos.x === "number" ? customPos.x : p.x;
    const baseZ = customPos && typeof customPos.z === "number" ? customPos.z : p.z;
    for (let i = 0; i < count; i++) {
      const offsetSide = customPos
        ? count === 1
          ? 0
          : i === 0
          ? -32
          : 32
        : count === 2
        ? i === 0
          ? -44
          : 44
        : (48 + i * 36) * p.facing;
      const smObj = {
        id: uidCounter++,
        kind,
        x: Math.max(60, Math.min(zoneW - 60, baseX + offsetSide)),
        z: baseZ + (count > 1 ? (i % 2 === 0 ? -14 : 14) : 0),
        y: kind === "phoenix" || kind === "owl_companion" || kind === "gold_drone" ? 96 : 0,
        facing: p.facing,
        atkCd: 8 + i * 6,
        atkAnim: 0,
        timer: duration
      };
      smObj.z = clampSummonZToDryLand(smObj, smObj.z, zone);
      game.summons.push(smObj);
    }
  }

  function hasUnlockedPassive(p, passiveKind) {
    if (!p) return false;
    const hSkills = p.heroSkills || HERO_SKILLS;
    const passSk = hSkills.find((s) => s.isPassive && s.passiveKind === passiveKind);
    if (passSk) {
      return p.level >= (passSk.unlockLv || 1);
    }
    return false;
  }

  // --- MOUSE TARGET RESOLUTION & LIVE RETICLE CONTROLLER FOR ALL 16 MYTHIC HEROES! ---
  function resolveMouseWorldTarget(screenX, screenY, forSkillTarget = null) {
    const p = game.player;
    const zone = getActiveZone();
    const st = forSkillTarget || game.skillTarget;
    if (!p || !zone) {
      return { worldX: 500, worldZ: 550, landingY: 0, onPlatform: false, lockedEnemy: null, selfTarget: false };
    }

    const rawWorldX = (typeof screenX === "number" ? screenX : 640) + game.camX;
    const rawScreenY = typeof screenY === "number" ? screenY : 540;
    const isBlink = st && st.mode === "blink";

    const maxAllowedX =
      isBlink && zone.isParaglideZone && !p.isParagliding
        ? (zone.cliffLaunchX || 740) - 12
        : zone.width - 52;
    const worldX = Math.max(52, Math.min(maxAllowedX, rawWorldX));

    // Check if mouse is pointing at an elevated 2.5D street platform / balcony!
    let landingY = 0;
    let onPlatform = false;
    let worldZ = Math.max(Z_MIN + 8, Math.min(Z_MAX - 8, rawScreenY));

    if (isBlink && Array.isArray(game.platforms)) {
      for (const plat of game.platforms) {
        const halfW = plat.w / 2 - 8;
        const topScreenY = plat.z - plat.height;
        if (Math.abs(worldX - plat.x) <= halfW && Math.abs(rawScreenY - topScreenY) <= 34) {
          landingY = plat.height;
          worldZ = plat.z;
          onPlatform = true;
          break;
        }
      }
    }

    if (
      isBlink &&
      !onPlatform &&
      zone.hasSwimmableLake &&
      !p.isParagliding &&
      !p.waterGearMode
    ) {
      worldZ = Math.min(worldZ, (zone.waterZStart || 590) - 10);
    }

    // Unit-target lock-on: snap onto closest living enemy near mouse cursor (or self if allowSelf & near hero!)
    let lockedEnemy = null;
    let selfTarget = false;
    if (st && st.mode === "unit") {
      const pScreenX = p.x - game.camX;
      const pScreenY = p.z - (p.y || 0) - 36;
      const distToSelf = Math.hypot(rawWorldX - game.camX - pScreenX, rawScreenY - pScreenY);

      let bestDist = 260;
      for (const e of game.enemies) {
        if (e.state === "ko" || e.hp <= 0) continue;
        const ex = e.x;
        const ey = e.z - (e.y || 0) - 34;
        const d = Math.hypot(rawWorldX - ex, rawScreenY - ey);
        if (d < bestDist) {
          bestDist = d;
          lockedEnemy = e;
        }
      }
      if (st.allowSelf && distToSelf <= 52 && (!lockedEnemy || distToSelf < bestDist)) {
        lockedEnemy = null;
        selfTarget = true;
      }
      if (lockedEnemy) {
        return {
          worldX: lockedEnemy.x,
          worldZ: lockedEnemy.z,
          landingY: lockedEnemy.y || 0,
          onPlatform: false,
          lockedEnemy,
          selfTarget: false
        };
      }
      if (selfTarget) {
        return {
          worldX: p.x,
          worldZ: p.z,
          landingY: p.y || 0,
          onPlatform: false,
          lockedEnemy: null,
          selfTarget: true
        };
      }
    }

    return { worldX, worldZ, landingY, onPlatform, lockedEnemy: null, selfTarget: false };
  }

  function cancelSkillTargeting(showToast = false) {
    if (!game.skillTarget) return;
    game.skillTarget = null;
    audio.sfxCursor();
    if (showToast && game.player) {
      addFloatText(t("aimCanceledToast"), game.player.x - game.camX, game.player.z - (game.player.y || 0) - 96, "#94a3b8");
    }
  }

  function confirmSkillTargetClick(screenX, screenY) {
    if (!game.skillTarget || game.mode !== "street") return false;
    const st = game.skillTarget;
    const resolved = resolveMouseWorldTarget(screenX, screenY, st);
    game.skillTarget = null;
    castHeroSkill(st.slotIdx, resolved);
    return true;
  }

  function triggerSkillSlot(slotIdx) {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0) return;
    game.skillTarget = null;
    castHeroSkill(slotIdx, null);
  }

  // --- ALL 26 SWISS CANTON HEROES × 4 ABILITIES = 104 SPELLS & LV.6 ULTIMATES (INSTANT NEARBY-ENEMY AUTO-TARGET)! ---
  function castHeroSkill(slotIdx, targetOpts = null) {
    const p = game.player;
    const hSkills = p.heroSkills || HERO_SKILLS;
    const sk = hSkills[slotIdx];
    if (!sk || game.mode !== "street" || (p.resurrectTimer || 0) > 0) return;

    const skKey = sk.kind || sk.id;
    const skName = locText(sk.name);

    if (p.level < sk.unlockLv) {
      audio.sfxError();
      addFloatText(`🔒 ${t("hudUnlockAt", { lv: sk.unlockLv })} (${skName})`, p.x - game.camX, p.z - p.y - 115, "#fca5a5");
      return;
    }

    // PASSIVE SKILLS TRIGGER AUTOMATICALLY — NO NEED TO CLICK OR SPEND MP!
    if (sk.isPassive) {
      audio.sfxCursor();
      addFloatText(t("hudPassiveToast", { skill: skName }), p.x - game.camX, p.z - p.y - 115, "#4ade80");
      return;
    }

    if ((p.skillCds[skKey] || 0) > 0) {
      audio.sfxError();
      const remCd = p.skillCds[skKey] || 0;
      const totalSec = Math.ceil(remCd / 60);
      const secs =
        remCd >= 3600
          ? `${Math.floor(totalSec / 60)}:${String(totalSec % 60).padStart(2, "0")}`
          : (remCd / 60).toFixed(1);
      addFloatText(`${skName} — ${t("hudSkillCd", { sec: secs })}`, p.x - game.camX, p.z - p.y - 115, "#fca5a5");
      return;
    }

    const reqMp = computeSkillMpCost ? computeSkillMpCost(sk, p.level) : sk.mpCost;
    const rawCdDuration = computeSkillCooldownTicks ? computeSkillCooldownTicks(sk, slotIdx) : sk.cdTicks;
    const cdDuration = hasUnlockedPassive(p, "precision_gear") ? Math.max(20, Math.round(rawCdDuration * 0.75)) : rawCdDuration;

    if (p.mp < reqMp) {
      audio.sfxError();
      addFloatText(t("hudNeedMp", { mp: reqMp }), p.x - game.camX, p.z - p.y - 115, "#7dd3fc");
      return;
    }

    p.mp -= reqMp;
    p.skillCds[skKey] = cdDuration;
    game.skillTarget = null;

    const zone = getActiveZone();
    const sx = p.x - game.camX;
    const sy = p.z - p.y - 54;
    const hydroCoreMult = hasUnlockedPassive(p, "hydro_core") ? 1.20 : 1.0;
    const jobSpellMult = p.jobSkillDmgMult || 1.0;
    const spellPower = Math.round((26 + p.level * 7 + Math.round((p.stats.punch + p.stats.kick) * 0.45)) * hydroCoreMult * jobSpellMult);

    // Smart fallback target when quick-cast or invoked directly without mouse coordinates
    const findClosestEnemyNear = (wx, wz, maxRange = 640) => {
      let best = null;
      let bestD = maxRange;
      for (const e of game.enemies) {
        if (e.state === "ko" || e.hp <= 0) continue;
        const d = Math.hypot(e.x - wx, (e.z - wz) * 1.25);
        if (d < bestD) {
          bestD = d;
          best = e;
        }
      }
      return best;
    };

    const maxBlinkX = zone.isParaglideZone && !p.isParagliding ? (zone.cliffLaunchX || 740) - 12 : zone.width - 52;
    const defaultTargetEnemy = findClosestEnemyNear(p.x + p.facing * 45, p.z, 620);
    const tX =
      targetOpts && typeof targetOpts.worldX === "number"
        ? Math.max(52, Math.min(maxBlinkX, targetOpts.worldX))
        : defaultTargetEnemy
        ? Math.max(52, Math.min(maxBlinkX, defaultTargetEnemy.x))
        : Math.max(52, Math.min(maxBlinkX, p.x + p.facing * 210));
    const tZ =
      targetOpts && typeof targetOpts.worldZ === "number"
        ? Math.max(Z_MIN + 8, Math.min(Z_MAX - 8, targetOpts.worldZ))
        : defaultTargetEnemy
        ? defaultTargetEnemy.z
        : p.z;
    const tLandingY = targetOpts && typeof targetOpts.landingY === "number" ? targetOpts.landingY : 0;
    const tSelf = Boolean(targetOpts && targetOpts.selfTarget);
    const tEnemy =
      tSelf
        ? null
        : (targetOpts && targetOpts.lockedEnemy && targetOpts.lockedEnemy.state !== "ko"
            ? targetOpts.lockedEnemy
            : findClosestEnemyNear(tX, tZ, 260) || defaultTargetEnemy);

    if (!tSelf && Math.abs(tX - p.x) > 8) {
      p.facing = tX >= p.x ? 1 : -1;
    }

    const hitEnemiesInRadius = (cx, cz, rad, dmg, knockDir, extraFn) => {
      let count = 0;
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        if (Math.hypot(e.x - cx, (e.z - cz) * 1.3) <= rad) {
          count++;
          if (extraFn) extraFn(e);
          if (dmg > 0) {
            const kSign = knockDir !== null ? knockDir : Math.sign(e.x - cx || p.facing) * 9;
            damageEnemy(e, computePlayerScaledDamage(dmg, e), kSign, dmg >= 28);
          }
        }
      }
      return count;
    };

    const hitEnemiesInBox = (minDx, maxDx, maxDz, dmg, knock, extraFn) => {
      let count = 0;
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        const dx = (e.x - p.x) * p.facing;
        const dz = Math.abs(e.z - p.z);
        if (dx >= minDx && dx <= maxDx && dz <= maxDz) {
          count++;
          if (extraFn) extraFn(e);
          if (dmg > 0) damageEnemy(e, computePlayerScaledDamage(dmg, e), knock, dmg >= 28);
        }
      }
      return count;
    };

    const computeAimVector = (speed) => {
      const dx = tX - p.x;
      const dz = tZ - p.z;
      const len = Math.hypot(dx, dz);
      if (len < 6) return { vx: p.facing * speed, vz: 0, dirX: p.facing, dirZ: 0 };
      return {
        vx: (dx / len) * speed,
        vz: (dz / len) * speed * 0.72,
        dirX: dx / len,
        dirZ: dz / len
      };
    };

    const executeTeleportTo = (destX, destZ, destSupportY, portalColor) => {
      addHitSparks(p.x - game.camX, p.z - (p.y || 0) - 42, portalColor, 18);
      game.groundWaves.push({ x: p.x, z: p.z, radius: 14, maxRadius: 95, life: 14, maxLife: 14, isPlayerWave: true });
      p.x = destX;
      p.z = destZ;
      p.onLadder = false;
      p.activeLadder = null;
      if (zone.hasSwimmableLake && !p.isParagliding) {
        const wl = zone.waterZStart || 590;
        if (!p.waterGearMode && p.z > wl - 8) p.z = wl - 10;
        p.inWater = Boolean(p.waterGearMode && p.z >= wl + 4);
      }
      if (!p.inFighterJet && !p.isParagliding && !p.isHydroflying) {
        p.supportY = destSupportY || 0;
        p.y = p.supportY;
        p.vy = 0;
        const safeTele = pushOutOfSolidObstacles(p.x, p.z, p.y, {
          extraPadX: p.inTank ? 26 : p.inRobot ? 12 : 0,
          maxZ: zone.hasSwimmableLake && !p.waterGearMode ? (zone.waterZStart || 590) - 6 : Z_MAX
        });
        p.x = safeTele.x;
        p.z = safeTele.z;
      }
      p.rootTimer = 0;
      p.slowTimer = 0;
      p.stunTimer = 0;
      p.invulnTimer = Math.max(p.invulnTimer, 32);
      addHitSparks(p.x - game.camX, p.z - (p.y || 0) - 42, "#fde047", 20);
      game.groundWaves.push({ x: p.x, z: p.z, radius: 16, maxRadius: 135, life: 16, maxLife: 16, isPlayerWave: true });
    };

    // ==================== 1. RADIANT ARCHONS ====================
    if (skKey === "holy_light") {
      audio.sfxBuyEat();
      if (tSelf || !tEnemy) {
        p.hp = Math.min(p.maxHp, p.hp + 62 + p.level * 5);
        addHitSparks(sx, sy, "#fde047", 18);
        game.spellZones.push({ id: uidCounter++, kind: "holy_pillar", x: p.x, z: p.z, radius: 70, damage: 0, timer: 24, tickCd: 999 });
        hitEnemiesInRadius(p.x, p.z, 155, spellPower * 0.85, null);
        addFloatText(`✨ ${skName} (+HP)!`, sx, sy - 58, "#fde047");
      } else {
        p.hp = Math.min(p.maxHp, p.hp + 38 + p.level * 3);
        game.spellZones.push({ id: uidCounter++, kind: "holy_pillar", x: tEnemy.x, z: tEnemy.z, radius: 75, damage: 0, timer: 26, tickCd: 999 });
        addHitSparks(tEnemy.x - game.camX, tEnemy.z - (tEnemy.y || 0) - 42, "#fde047", 18);
        damageEnemy(tEnemy, computePlayerScaledDamage(spellPower * 1.25, tEnemy), p.facing * 10, true);
        hitEnemiesInRadius(tEnemy.x, tEnemy.z, 95, spellPower * 0.55, null);
        addFloatText(`✨ ${skName}!`, tEnemy.x - game.camX, tEnemy.z - 86, "#fde047");
      }
    } else if (skKey === "divine_shield") {
      audio.sfxLevelUp();
      p.invulnShieldTimer = 270;
      p.invulnTimer = Math.max(p.invulnTimer, 270);
      addHitSparks(sx, sy, "#fde047", 16);
      addFloatText(`🛡️ ${skName}!`, sx, sy - 58, "#fde047");
    } else if (skKey === "thunder_clap") {
      audio.sfxGroundSlam();
      p.state = "punch";
      p.stateTimer = 15;
      triggerImpact(2, 8, 5);
      game.groundWaves.push({ x: p.x, z: p.z, radius: 18, maxRadius: 185, life: 20, maxLife: 20, isPlayerWave: true });
      addHitSparks(sx, p.z - 10, "#38bdf8", 16);
      hitEnemiesInRadius(p.x, p.z, 185, spellPower * 1.05, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 65);
      });
      addFloatText(`⚡ ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "ult_resurrection") {
      audio.sfxMetamorphosis();
      p.hp = p.maxHp;
      p.ultKind = "ult_resurrection";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      p.invulnShieldTimer = 240;
      game.spellZones.push({ id: uidCounter++, kind: "holy_pillar", x: p.x, z: p.z, radius: 95, damage: 0, timer: 32, tickCd: 999 });
      hitEnemiesInRadius(p.x, p.z, 360, spellPower * 1.4, null);
      addBubble(`✨ ${skName}!!`, p, 95);
    } else if (skKey === "blizzard" || skKey === "flame_strike") {
      audio.sfxChaosFireball();
      const isBlizz = skKey === "blizzard";
      const col = isBlizz ? "#38bdf8" : "#ef4444";
      // Immediate first-wave impact at mouse-clicked (tX, tZ) + persistent 3.8s AoE zone!
      hitEnemiesInRadius(tX, tZ, 125, spellPower * 0.55, 0, (e) => {
        if (isBlizz) e.stunTimer = Math.max(e.stunTimer || 0, 28);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: skKey,
        x: tX,
        z: tZ,
        radius: 125,
        damage: Math.round(spellPower * 0.52),
        timer: 228,
        tickCd: 28
      });
      addFloatText(`${isBlizz ? "❄️" : "🔥"} ${skName}!`, tX - game.camX, tZ - 88, col);
    } else if (skKey === "summon_water") {
      audio.sfxSplash();
      addHitSparks(tX - game.camX, tZ - 28, "#38bdf8", 16);
      hitEnemiesInRadius(tX, tZ, 85, spellPower * 0.55, null);
      spawnHeroSummon("water_elemental", 1, 660, { x: tX, z: tZ });
      addFloatText(`🌊 ${skName}!`, tX - game.camX, tZ - 76, "#38bdf8");
    } else if (skKey === "frost_nova") {
      // LICH FROST NOVA: Mouse-targeted icy detonation centered right on clicked enemy / spot!
      audio.sfxManaBurn();
      const novaX = tEnemy ? tEnemy.x : tX;
      const novaZ = tEnemy ? tEnemy.z : tZ;
      game.groundWaves.push({ x: novaX, z: novaZ, radius: 16, maxRadius: 165, life: 18, maxLife: 18, isPlayerWave: true });
      addHitSparks(novaX - game.camX, novaZ - 38, "#38bdf8", 20);
      if (tEnemy) {
        tEnemy.stunTimer = Math.max(tEnemy.stunTimer || 0, 95);
        damageEnemy(tEnemy, computePlayerScaledDamage(spellPower * 1.2, tEnemy), p.facing * 8, true);
      }
      hitEnemiesInRadius(novaX, novaZ, 150, spellPower * 0.8, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 80);
      });
      addFloatText(`❄️ ${skName}!`, novaX - game.camX, novaZ - 86, "#7dd3fc");
    } else if (skKey === "ult_archmage") {
      // ARCHMAGE MASS TELEPORT STORM: Teleports Archmage + ALL Allies/Summons/Drones to mouse-clicked (tX, tZ)!
      audio.sfxMetamorphosis();
      executeTeleportTo(tX, tZ, tLandingY, "#38bdf8");
      // Mass-teleport all active summons, ?-box animal companions & escort drones to destination!
      game.summons.forEach((sm, idx) => {
        if (sm.kind !== "serpent_ward") {
          sm.x = Math.max(58, Math.min(zone.width - 58, p.x + (idx % 2 === 0 ? -46 : 46)));
          sm.z = clampSummonZToDryLand(sm, p.z + (idx % 2 === 0 ? -14 : 14), zone);
        }
      });
      if (p.drones) {
        p.drones.forEach((dr, di) => {
          dr.x = p.x + (di === 0 ? -42 : 42);
          dr.z = p.z;
        });
      }
      hitEnemiesInRadius(p.x, p.z, 165, spellPower * 1.15, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 60);
      });
      p.ultKind = "ult_archmage";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      addBubble(`☄️ ${skName}!!`, p, 95);
    } else if (skKey === "storm_bolt") {
      audio.sfxHeavyHit();
      p.state = "punch";
      p.stateTimer = 14;
      const aim = computeAimVector(15.5);
      game.chaosOrbs.push({
        id: uidCounter++,
        visualKind: "storm_bolt",
        targetEnemy: tEnemy || null,
        x: p.x + p.facing * 34,
        z: p.z,
        y: (p.y || 0) + 46,
        vx: aim.vx,
        vz: aim.vz,
        color: "#60a5fa",
        stunTicks: 185,
        damage: Math.round(spellPower * 1.32),
        life: 48
      });
      addFloatText(`🔨 ${skName}!`, sx, sy - 58, "#93c5fd");
    } else if (skKey === "ult_avatar") {
      audio.sfxMetamorphosis();
      p.hp = Math.min(p.maxHp + 90, p.hp + 90);
      p.ultKind = "ult_avatar";
      p.ultTimer = 780;
      p.ultMaxTimer = 780;
      p.invulnTimer = 45;
      addBubble(`🗿 ${skName}!!`, p, 100);
    } else if (skKey === "banish") {
      audio.sfxEntangle();
      const bx = tEnemy ? tEnemy.x : tX;
      const bz = tEnemy ? tEnemy.z : tZ;
      addHitSparks(bx - game.camX, bz - 38, "#4ade80", 16);
      hitEnemiesInRadius(bx, bz, 95, spellPower * 0.6, 0, (e) => {
        e.rootTimer = Math.max(e.rootTimer || 0, 150);
        e.banishTimer = 300; // +50% amplified damage taken!
      });
      addFloatText(`🟢 ${skName} (+50% DMG)!`, bx - game.camX, bz - 84, "#4ade80");
    } else if (skKey === "siphon_mana" || skKey === "mana_burn") {
      audio.sfxManaBurn();
      p.state = "punch";
      p.stateTimer = 14;
      const beamEndX = tEnemy ? tEnemy.x : tX;
      const beamEndY = tEnemy ? tEnemy.z - (tEnemy.y || 0) - 42 : tZ - 42;
      game.spellBeams.push({
        x1: p.x + p.facing * 20,
        y1: p.z - p.y - 46,
        x2: beamEndX,
        y2: beamEndY,
        color: sk.color,
        timer: 22
      });
      const victims = tEnemy
        ? [tEnemy, ...game.enemies.filter((e) => e.id !== tEnemy.id && e.state !== "ko" && Math.hypot(e.x - tEnemy.x, e.z - tEnemy.z) <= 72)]
        : game.enemies.filter((e) => e.state !== "ko" && Math.hypot(e.x - tX, e.z - tZ) <= 95);
      let totalSiphoned = 0;
      for (const e of victims) {
        const manaBurned = Math.max(24 + p.level * 5, Math.min(e.mp || 0, 48 + p.level * 8));
        e.mp = Math.max(0, (e.mp || 0) - manaBurned);
        totalSiphoned += manaBurned;
        addHitSparks(e.x - game.camX, e.z - (e.y || 0) - 42, sk.color, 10);
        damageEnemy(e, computePlayerScaledDamage(spellPower * 0.95 + manaBurned * 0.55, e), p.facing * 10, true);
      }
      if (skKey === "siphon_mana") {
        const gainedMp = Math.max(28, Math.round(totalSiphoned * 0.85));
        p.mp = Math.min(p.maxMp, p.mp + gainedMp);
        addFloatText(`🔮 ${skName} (+${gainedMp} MP)!`, sx, sy - 58, "#38bdf8");
      } else {
        addFloatText(`🔥 ${skName}!`, beamEndX - game.camX, beamEndY - 36, sk.color);
      }
    } else if (skKey === "ult_phoenix") {
      audio.sfxMetamorphosis();
      addHitSparks(tX - game.camX, tZ - 36, "#f97316", 20);
      hitEnemiesInRadius(tX, tZ, 130, spellPower * 1.15, null);
      spawnHeroSummon("phoenix", 1, 720, { x: tX, z: tZ });
      p.ultKind = "ult_phoenix";
      p.ultTimer = 720;
      p.ultMaxTimer = 720;
      addBubble(`🔥 ${skName}!!`, p, 95);

    // ==================== 2. SAVAGE CLAN ====================
    } else if (skKey === "wind_walk") {
      // TRUE BLADEMASTER WIND WALK: NO sudden teleport — Stealth + +60% Move Speed for 6s + 2.5x Backstab on next attack!
      audio.sfxEvasion();
      p.windWalkTimer = 360;
      p.evasionBuffTimer = 90;
      p.stunTimer = 0;
      p.rootTimer = 0;
      p.slowTimer = 0;
      addHitSparks(sx, sy, "#e0f2fe", 14);
      addFloatText(`💨 ${skName} (+60% SPD)!`, sx, sy - 58, "#f87171");
    } else if (skKey === "blink") {
      // WARDEN MOUSE-TARGETED SHADOW BLINK: Teleport to exact clicked (tX, tZ) / platform!
      audio.sfxEvasion();
      executeTeleportTo(tX, tZ, tLandingY, "#a855f7");
      hitEnemiesInRadius(p.x, p.z, 95, spellPower * 0.65, null);
      addFloatText(`✨ ${skName}!`, p.x - game.camX, p.z - (p.y || 0) - 96, sk.color);
    } else if (skKey === "mirror_image") {
      audio.sfxEvasion();
      p.evasionBuffTimer = 60;
      p.invulnTimer = Math.max(p.invulnTimer, 24);
      p.rootTimer = 0;
      p.poisonTimer = 0;
      game.summons = game.summons.filter((s) => s.kind !== "blade_clone");
      spawnHeroSummon("blade_clone", 2, 540);
      addHitSparks(sx, sy, "#38bdf8", 16);
      addFloatText(`⚔️ ${skName} (×2)!`, sx, sy - 58, "#38bdf8");
    } else if (skKey === "ult_bladestorm") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_bladestorm";
      p.ultTimer = 480;
      p.ultMaxTimer = 480;
      p.invulnTimer = 60;
      addBubble(`🌪️ ${skName}!!`, p, 95);
    } else if (skKey === "chain_lightning") {
      audio.sfxManaBurn();
      const ordered = game.enemies
        .filter((e) => e.state !== "ko" && e.hp > 0)
        .sort((a, b) => {
          if (tEnemy && a.id === tEnemy.id) return -1;
          if (tEnemy && b.id === tEnemy.id) return 1;
          return Math.hypot(a.x - tX, a.z - tZ) - Math.hypot(b.x - tX, b.z - tZ);
        })
        .slice(0, 4);
      let prevX = p.x;
      let prevY = p.z - (p.y || 0) - 48;
      ordered.forEach((e, idx) => {
        game.spellBeams.push({ x1: prevX, y1: prevY, x2: e.x, y2: e.z - (e.y || 0) - 44, color: "#38bdf8", timer: 24 });
        prevX = e.x;
        prevY = e.z - (e.y || 0) - 44;
        const falloff = Math.max(0.65, 1 - idx * 0.1);
        damageEnemy(e, computePlayerScaledDamage(spellPower * 1.15 * falloff, e), p.facing * 9, idx === 0);
      });
      addFloatText(`⚡ ${skName}!`, (tEnemy ? tEnemy.x : tX) - game.camX, (tEnemy ? tEnemy.z : tZ) - 86, "#38bdf8");
    } else if (skKey === "far_sight") {
      audio.sfxManaBurn();
      p.searingTimer = 360;
      game.groundWaves.push({ x: tX, z: tZ, radius: 20, maxRadius: 155, life: 18, maxLife: 18, isPlayerWave: true });
      addHitSparks(tX - game.camX, tZ - 32, "#fde047", 16);
      hitEnemiesInRadius(tX, tZ, 160, spellPower * 0.85, 0, (e) => {
        e.banishTimer = Math.max(e.banishTimer || 0, 180);
      });
      addFloatText(`👁️ ${skName} (+35% CRIT)!`, tX - game.camX, tZ - 86, "#fde047");
    } else if (skKey === "feral_spirit") {
      audio.sfxLevelUp();
      game.summons = game.summons.filter((s) => s.kind !== "wolf");
      spawnHeroSummon("wolf", 2, 660);
      addFloatText(`🐺 ${skName} (×2)!`, sx, sy - 58, "#e2e8f0");
    } else if (skKey === "ult_earthquake") {
      audio.sfxMetamorphosis();
      triggerImpact(3, 24, 6);
      game.spellZones.push({
        id: uidCounter++,
        kind: "earthquake",
        x: tX,
        z: tZ,
        radius: 205,
        damage: Math.round(spellPower * 0.65),
        timer: 320,
        tickCd: 24
      });
      hitEnemiesInRadius(tX, tZ, 210, spellPower * 1.1, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 90);
      });
      p.ultKind = "ult_earthquake";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌋 ${skName}!!`, p, 95);
    } else if (skKey === "shockwave" || skKey === "carrion_swarm") {
      audio.sfxChaosFireball();
      p.state = "punch";
      p.stateTimer = 14;
      const isBats = skKey === "carrion_swarm";
      const aim = computeAimVector(15);
      const count = isBats ? 3 : 1;
      for (let w = 0; w < count; w++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: isBats ? "bats" : "shockwave",
          pierce: true,
          lifestealOnHit: isBats ? 8 : 0,
          hitSet: new Set(),
          x: p.x + p.facing * (30 + w * 18),
          z: Math.max(Z_MIN + 8, Math.min(Z_MAX - 8, p.z + (isBats ? (w - 1) * 18 : 0))),
          y: (p.y || 0) + (isBats ? 44 : 18),
          vx: aim.vx,
          vz: aim.vz,
          color: sk.color,
          damage: isBats ? Math.round(spellPower * 0.72) : Math.round(spellPower * 1.25),
          life: 48
        });
      }
      addFloatText(`${isBats ? "🦇" : "🌊"} ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "war_stomp") {
      audio.sfxGroundSlam();
      triggerImpact(3, 10, 6);
      game.groundWaves.push({ x: p.x, z: p.z, radius: 18, maxRadius: 190, life: 20, maxLife: 20, isPlayerWave: true });
      addHitSparks(sx, p.z - 8, "#fb923c", 18);
      hitEnemiesInRadius(p.x, p.z, 190, spellPower, null, (e) => {
        e.stunTimer = 210;
      });
      addFloatText(`🐂 ${skName}!`, sx, sy - 58, "#fb923c");
    } else if (skKey === "ult_reincarnation") {
      audio.sfxMetamorphosis();
      p.hp = p.maxHp;
      p.ultKind = "ult_avatar";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      p.reincarnationCd = 0;
      addBubble(`🐂 ${skName}!!`, p, 95);
    } else if (skKey === "healing_wave") {
      audio.sfxBuyEat();
      p.hp = Math.min(p.maxHp, p.hp + 52 + p.level * 5);
      const bounceTargets = game.enemies
        .filter((e) => e.state !== "ko" && e.hp > 0)
        .sort((a, b) => Math.hypot(a.x - tX, a.z - tZ) - Math.hypot(b.x - tX, b.z - tZ))
        .slice(0, 3);
      let bx = p.x;
      let by = p.z - (p.y || 0) - 46;
      for (const e of bounceTargets) {
        game.spellBeams.push({ x1: bx, y1: by, x2: e.x, y2: e.z - (e.y || 0) - 42, color: "#4ade80", timer: 22 });
        bx = e.x;
        by = e.z - (e.y || 0) - 42;
        damageEnemy(e, computePlayerScaledDamage(spellPower * 0.82, e), p.facing * 8, false);
      }
      addFloatText(`💚 ${skName} (+HP)!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "hex") {
      audio.sfxEntangle();
      const hx = tEnemy ? tEnemy.x : tX;
      const hz = tEnemy ? tEnemy.z : tZ;
      addHitSparks(hx - game.camX, hz - 34, "#a855f7", 16);
      hitEnemiesInRadius(hx, hz, 82, 12, 0, (e) => {
        if (e.type === "boss") e.stunTimer = Math.max(e.stunTimer || 0, 80);
        else e.hexTimer = 250;
      });
      addFloatText(`🐸 ${skName}!`, hx - game.camX, hz - 82, "#a855f7");
    } else if (skKey === "serpent_ward") {
      audio.sfxDoor();
      spawnHeroSummon("serpent_ward", 2, 620, { x: tX, z: tZ });
      addFloatText(`🐍 ${skName} (×2)!`, tX - game.camX, tZ - 76, "#eab308");
    } else if (skKey === "ult_voodoo") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_voodoo";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      p.invulnShieldTimer = 540;
      addBubble(`🎭 ${skName}!!`, p, 95);

    // ==================== 3. UNDYING LEGION ====================
    } else if (skKey === "death_coil") {
      audio.sfxChaosFireball();
      p.hp = Math.min(p.maxHp, p.hp + (tSelf ? 58 + p.level * 5 : 32 + p.level * 3));
      if (!tSelf) {
        const aim = computeAimVector(14.5);
        game.chaosOrbs.push({
          id: uidCounter++,
          targetEnemy: tEnemy || null,
          x: p.x + p.facing * 36,
          z: p.z,
          y: (p.y || 0) + 44,
          vx: aim.vx,
          vz: aim.vz,
          color: "#4ade80",
          damage: Math.round(spellPower * 1.25),
          life: 48
        });
      }
      addFloatText(`💀 ${skName} (+HP)!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "death_pact") {
      audio.sfxBuyEat();
      p.hp = Math.min(p.maxHp, p.hp + 58 + p.level * 5);
      p.roarTimer = 360;
      addHitSparks(sx, sy, "#a855f7", 14);
      addFloatText(`💜 ${skName} (+HP & +ATK)!`, sx, sy - 58, "#c084fc");
    } else if (skKey === "ult_animate_dead") {
      audio.sfxMetamorphosis();
      addHitSparks(tX - game.camX, tZ - 26, "#10b981", 18);
      hitEnemiesInRadius(tX, tZ, 120, spellPower * 0.9, null);
      spawnHeroSummon("undead_knight", 2, 680, { x: tX, z: tZ });
      p.ultKind = "ult_animate_dead";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      addBubble(`💀 ${skName}!!`, p, 95);
    } else if (skKey === "frost_armor") {
      audio.sfxLevelUp();
      p.frostArmorTimer = 480;
      addHitSparks(sx, sy, "#7dd3fc", 14);
      addFloatText(`🧊 ${skName}!`, sx, sy - 58, "#7dd3fc");
    } else if (skKey === "dark_ritual") {
      audio.sfxManaBurn();
      if (p.inRobot && (p.robotHp || 0) > 14) {
        p.robotHp = Math.max(1, p.robotHp - 14);
      } else {
        p.hp = Math.max(10, p.hp - 14);
      }
      p.mp = Math.min(p.maxMp, p.mp + 65);
      hitEnemiesInRadius(p.x, p.z, 155, spellPower * 0.75, null);
      addFloatText(`🔮 ${skName} (+65 MP)!`, sx, sy - 58, "#c084fc");
    } else if (skKey === "ult_death_decay") {
      audio.sfxMetamorphosis();
      game.spellZones.push({
        id: uidCounter++,
        kind: "death_decay",
        x: tX,
        z: tZ,
        radius: 190,
        damage: Math.round(spellPower * 0.55),
        timer: 340,
        tickCd: 24
      });
      p.ultKind = "ult_death_decay";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🩸 ${skName}!!`, p, 95);
    } else if (skKey === "sleep") {
      audio.sfxEntangle();
      const slX = tEnemy ? tEnemy.x : tX;
      const slZ = tEnemy ? tEnemy.z : tZ;
      addHitSparks(slX - game.camX, slZ - 42, "#c084fc", 14);
      hitEnemiesInRadius(slX, slZ, 92, 8, 0, (e) => {
        e.sleepTimer = 260;
      });
      addFloatText(`💤 ${skName}!`, slX - game.camX, slZ - 84, "#c084fc");
    } else if (skKey === "ult_inferno") {
      // DREADLORD MOUSE-TARGETED INFERNO METEOR CRATER + INFERNAL GOLEM!
      audio.sfxGroundSlam();
      triggerImpact(4, 14, 7);
      game.spellBeams.push({ x1: tX - 90, y1: 30, x2: tX, y2: tZ - 12, color: "#22c55e", timer: 24 });
      game.groundWaves.push({ x: tX, z: tZ, radius: 22, maxRadius: 210, life: 22, maxLife: 22, isPlayerWave: true });
      addHitSparks(tX - game.camX, tZ - 24, "#22c55e", 24);
      hitEnemiesInRadius(tX, tZ, 210, spellPower * 1.5, null, (e) => {
        e.stunTimer = 185;
        e.vy = 10;
        e.y = Math.max(e.y || 0, 5);
      });
      spawnHeroSummon("infernal", 1, 680, { x: tX, z: tZ });
      p.ultKind = "ult_inferno";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      addBubble(`☄️ ${skName}!!`, p, 95);
    } else if (skKey === "impale") {
      audio.sfxGroundSlam();
      triggerImpact(2, 8, 5);
      const aim = computeAimVector(48);
      game.spellZones.push({
        id: uidCounter++,
        kind: "impale",
        x: p.x + aim.dirX * 42,
        z: p.z + aim.dirZ * 26,
        dir: p.facing,
        stepX: aim.dirX * 48,
        stepZ: aim.dirZ * 30,
        radius: 150,
        damage: 0,
        timer: 26,
        tickCd: 999
      });
      // Strike & launch all enemies along the aimed 6-spike corridor!
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        for (let s = 0; s < 6; s++) {
          const sxPt = p.x + aim.dirX * (42 + s * 48);
          const szPt = p.z + aim.dirZ * (26 + s * 30);
          if (Math.hypot(e.x - sxPt, (e.z - szPt) * 1.25) <= 58) {
            e.vy = 13.5;
            e.y = Math.max(e.y || 0, 6);
            e.stunTimer = 165;
            damageEnemy(e, computePlayerScaledDamage(spellPower * 1.2, e), p.facing * 8, true);
            break;
          }
        }
      }
      addFloatText(`🦂 ${skName}!`, sx, sy - 58, "#a855f7");
    } else if (skKey === "carrion_beetles") {
      audio.sfxDoor();
      spawnHeroSummon("beetle", 2, 620);
      addFloatText(`🪲 ${skName} (×2)!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "ult_locust") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_locust";
      p.ultTimer = 660;
      p.ultMaxTimer = 660;
      addBubble(`🦗 ${skName}!!`, p, 95);

    // ==================== 4. MOONLIT WILDS ====================
    } else if (skKey === "immolation") {
      audio.sfxChaosFireball();
      p.immolationTimer = 360; // Independent 6s Fel Flame Ring (works even during Metamorphosis!)
      if (!p.ultTimer) {
        p.ultKind = "immolation_aura";
        p.ultTimer = 360;
        p.ultMaxTimer = 360;
      }
      addHitSparks(sx, sy, "#4ade80", 16);
      hitEnemiesInRadius(p.x, p.z, 165, spellPower * 0.9, null);
      addFloatText(`🔥 ${skName}!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "fan_of_knives") {
      // WARDEN FAN OF KNIVES: True 8-direction 360° radial burst of spinning silver daggers!
      audio.sfxSwing();
      for (let k = 0; k < 8; k++) {
        const ang = (k * Math.PI) / 4;
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "dagger",
          pierce: true,
          hitSet: new Set(),
          x: p.x + Math.cos(ang) * 24,
          z: Math.max(Z_MIN + 10, Math.min(Z_MAX - 10, p.z + Math.sin(ang) * 18)),
          y: (p.y || 0) + 42,
          vx: Math.cos(ang) * 15,
          vz: Math.sin(ang) * 9.5,
          color: "#cbd5e1",
          damage: Math.round(spellPower * 0.88),
          life: 26
        });
      }
      hitEnemiesInRadius(p.x, p.z, 185, spellPower * 0.55, null);
      addFloatText(`🗡️ ${skName}!`, sx, sy - 58, "#cbd5e1");
    } else if (skKey === "ult_metamorphosis") {
      audio.sfxMetamorphosis();
      p.demonTimer = p.demonMaxTimer;
      p.ultKind = "ult_metamorphosis";
      p.ultTimer = p.demonMaxTimer;
      p.ultMaxTimer = p.demonMaxTimer;
      p.hp = Math.min(p.maxHp, p.hp + 65);
      p.invulnTimer = 45;
      addHitSparks(sx, sy, "#a855f7", 18);
      addBubble(`😈 ${skName}!!`, p, 105);
    } else if (skKey === "entangle") {
      audio.sfxEntangle();
      const ex = tEnemy ? tEnemy.x : tX;
      const ez = tEnemy ? tEnemy.z : tZ;
      addHitSparks(ex - game.camX, ez - 24, "#22c55e", 16);
      hitEnemiesInRadius(ex, ez, 105, 14, 0, (e) => {
        e.rootTimer = 228;
        e.rootDotTick = 24;
      });
      addFloatText(`🌿 ${skName}!`, ex - game.camX, ez - 82, "#4ade80");
    } else if (skKey === "force_nature") {
      audio.sfxEntangle();
      addHitSparks(tX - game.camX, tZ - 26, "#16a34a", 16);
      hitEnemiesInRadius(tX, tZ, 95, spellPower * 0.5, null);
      spawnHeroSummon("treant", 2, 620, { x: tX, z: tZ });
      addFloatText(`🌳 ${skName} (×2)!`, tX - game.camX, tZ - 78, "#22c55e");
    } else if (skKey === "ult_tranquility") {
      audio.sfxMetamorphosis();
      p.hp = Math.min(p.maxHp, p.hp + 35);
      p.ultKind = "ult_tranquility";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌿 ${skName}!!`, p, 95);
    } else if (skKey === "searing_arrows" || skKey === "shadow_strike") {
      audio.sfxChaosFireball();
      const isShadow = skKey === "shadow_strike";
      const aim = computeAimVector(16.5);
      const count = isShadow ? 1 : 3;
      for (let a = 0; a < count; a++) {
        const spreadZ = isShadow ? 0 : (a - 1) * 1.6;
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: isShadow ? "glaive" : "arrow",
          targetEnemy: isShadow ? tEnemy || null : null,
          x: p.x + p.facing * (32 + a * 18),
          z: Math.max(Z_MIN + 8, Math.min(Z_MAX - 8, p.z + (isShadow ? 0 : (a - 1) * 12))),
          y: (p.y || 0) + 44,
          vx: aim.vx,
          vz: aim.vz + spreadZ,
          color: sk.color,
          damage: isShadow ? Math.round(spellPower * 1.38) : Math.round(spellPower * 0.85),
          poisonRoot: isShadow,
          venomTicks: isShadow ? 220 : 0,
          life: 48
        });
      }
      addFloatText(`${isShadow ? "🗡️" : "🏹"} ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "owl_scout") {
      audio.sfxEvasion();
      p.searingTimer = 360;
      hitEnemiesInRadius(tX, tZ, 115, spellPower * 0.55, 0, (e) => {
        e.banishTimer = Math.max(e.banishTimer || 0, 180);
      });
      spawnHeroSummon("owl_companion", 1, 520, { x: tX, z: tZ });
      addFloatText(`🦉 ${skName}!`, tX - game.camX, tZ - 88, "#7dd3fc");
    } else if (skKey === "ult_starfall") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_starfall";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌟 ${skName}!!`, p, 95);
    } else if (skKey === "ult_vengeance") {
      audio.sfxMetamorphosis();
      spawnHeroSummon("vengeance_clone", 1, 720);
      p.ultKind = "ult_vengeance";
      p.ultTimer = 780;
      p.ultMaxTimer = 780;
      p.hp = Math.min(p.maxHp, p.hp + 55);
      addBubble(`🗡️ ${skName}!!`, p, 95);

    // ==================== 5. 10 BRAND-NEW SWISS CANTON HERO SKILL KITS (OW, NW, ZG, BL, SH, AR, GR, AG, TG, NE) ====================
    // --- OBWALDEN (OW): VAULT KEYKEEPER ---
    } else if (skKey === "key_seal") {
      audio.sfxHeavyHit();
      p.state = "punch";
      p.stateTimer = 14;
      const aim = computeAimVector(15.5);
      game.chaosOrbs.push({
        id: uidCounter++,
        visualKind: "heraldic_key",
        targetEnemy: tEnemy || null,
        x: p.x + p.facing * 32,
        z: p.z,
        y: (p.y || 0) + 44,
        vx: aim.vx,
        vz: aim.vz,
        color: "#dc2626",
        stunTicks: 180,
        damage: Math.round(spellPower * 1.32),
        life: 48
      });
      addFloatText(`🗝️ ${skName}!`, sx, sy - 58, "#fca5a5");
    } else if (skKey === "sanctuary_ward") {
      audio.sfxBuyEat();
      const healAmt = Math.round((46 + p.level * 5) * (p.jobHealMult || 1));
      p.hp = Math.min(p.maxHp, p.hp + healAmt);
      const wardX = targetOpts && typeof targetOpts.worldX === "number" ? tX : p.x;
      const wardZ = targetOpts && typeof targetOpts.worldZ === "number" ? tZ : p.z;
      hitEnemiesInRadius(wardX, wardZ, 135, spellPower * 0.85, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 50);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "sanctuary_ward",
        x: wardX,
        z: wardZ,
        radius: 125,
        damage: Math.round(spellPower * 0.35),
        healPlayer: 8,
        timer: 240,
        tickCd: 34
      });
      addFloatText(`🔑 ${skName} (+${healAmt} HP)!`, wardX - game.camX, wardZ - 84, "#fde047");
    } else if (skKey === "ult_citadel_gate") {
      audio.sfxGroundSlam();
      triggerImpact(3, 12, 6);
      hitEnemiesInRadius(tX, tZ, 165, spellPower * 1.45, null, (e) => {
        e.stunTimer = 160;
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "citadel_gate",
        x: tX,
        z: tZ,
        radius: 155,
        damage: Math.round(spellPower * 0.5),
        timer: 240,
        tickCd: 36
      });
      spawnHeroSummon("key_sentinel", 2, 680, { x: tX, z: tZ });
      p.ultKind = "ult_citadel_gate";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🏰 ${skName}!!`, p, 95);

    // --- NIDWALDEN (NW): DOUBLE-KEY MARKSMAN ---
    } else if (skKey === "twin_bolt") {
      audio.sfxSwing();
      const aim = computeAimVector(17.5);
      for (let b = 0; b < 2; b++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "twin_bolt",
          pierce: true,
          hitSet: new Set(),
          x: p.x + p.facing * (28 + b * 22),
          z: Math.max(Z_MIN + 8, Math.min(Z_MAX - 8, p.z + (b === 0 ? -9 : 9))),
          y: (p.y || 0) + 44,
          vx: aim.vx,
          vz: aim.vz,
          color: "#f8fafc",
          damage: Math.round(spellPower * 0.85),
          life: 44
        });
      }
      addFloatText(`🏹 ${skName}!`, sx, sy - 58, "#f8fafc");
    } else if (skKey === "grappling_vault") {
      audio.sfxEvasion();
      const startX = p.x;
      const startZ = p.z;
      game.spellBeams.push({ x1: startX, y1: startZ - 42, x2: tX, y2: tZ - 42, color: "#e2e8f0", timer: 18 });
      executeTeleportTo(tX, tZ, tLandingY, "#dc2626");
      // Slash foes near midpoint and landing point!
      hitEnemiesInRadius((startX + tX) * 0.5, (startZ + tZ) * 0.5, 105, spellPower * 0.85, null);
      hitEnemiesInRadius(p.x, p.z, 115, spellPower * 0.95, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 55);
      });
      addFloatText(`🪝 ${skName}!`, p.x - game.camX, p.z - 88, "#fca5a5");
    } else if (skKey === "ult_alpine_barrage") {
      audio.sfxMetamorphosis();
      hitEnemiesInRadius(tX, tZ, 165, spellPower * 0.9, 0, (e) => {
        e.rootTimer = Math.max(e.rootTimer || 0, 120);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "alpine_barrage",
        x: tX,
        z: tZ,
        radius: 165,
        damage: Math.round(spellPower * 0.62),
        timer: 480,
        tickCd: 26
      });
      p.ultKind = "ult_alpine_barrage";
      p.ultTimer = 480;
      p.ultMaxTimer = 480;
      addBubble(`🏹 ${skName}!!`, p, 95);

    // --- ZUG (ZG): CRYPTO-GOLD SOVEREIGN ---
    } else if (skKey === "gold_barrage") {
      audio.sfxCoin();
      const aim = computeAimVector(16);
      for (let g = -1; g <= 1; g++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "gold_bullion",
          pierce: true,
          hitSet: new Set(),
          bonusChfOnHit: 8,
          x: p.x + p.facing * 30,
          z: Math.max(Z_MIN + 8, Math.min(Z_MAX - 8, p.z + g * 16)),
          y: (p.y || 0) + 42,
          vx: aim.vx,
          vz: aim.vz + g * 1.5,
          color: "#facc15",
          damage: Math.round(spellPower * 0.78),
          life: 44
        });
      }
      addFloatText(`🪙 ${skName}!`, sx, sy - 58, "#facc15");
    } else if (skKey === "market_freeze") {
      audio.sfxManaBurn();
      hitEnemiesInRadius(tX, tZ, 135, spellPower * 0.85, 0, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 140);
        e.banishTimer = Math.max(e.banishTimer || 0, 240);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "market_freeze",
        x: tX,
        z: tZ,
        radius: 135,
        damage: Math.round(spellPower * 0.42),
        timer: 240,
        tickCd: 34
      });
      addFloatText(`❄️ ${skName}!`, tX - game.camX, tZ - 84, "#38bdf8");
    } else if (skKey === "ult_sovereign_vault") {
      audio.sfxGroundSlam();
      audio.sfxCoin();
      triggerImpact(3, 12, 6);
      p.chf += 200;
      hitEnemiesInRadius(tX, tZ, 175, spellPower * 1.5, null, (e) => {
        e.stunTimer = 170;
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "sovereign_vault",
        x: tX,
        z: tZ,
        radius: 160,
        damage: Math.round(spellPower * 0.5),
        timer: 260,
        tickCd: 34
      });
      spawnHeroSummon("gold_drone", 1, 720, { x: tX, z: tZ });
      p.ultKind = "ult_sovereign_vault";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🪙 ${skName} (+CHF 200)!!`, p, 95);

    // --- BASEL-LANDSCHAFT (BL): ALCHEMICAL CHEMIST ---
    } else if (skKey === "acid_flask") {
      audio.sfxSplash();
      hitEnemiesInRadius(tX, tZ, 125, spellPower * 0.72, 0, (e) => {
        e.banishTimer = Math.max(e.banishTimer || 0, 200);
        e.quillPoisonTimer = Math.max(e.quillPoisonTimer || 0, 240);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "acid_flask",
        x: tX,
        z: tZ,
        radius: 125,
        damage: Math.round(spellPower * 0.5),
        timer: 240,
        tickCd: 30
      });
      addFloatText(`🧪 ${skName}!`, tX - game.camX, tZ - 84, "#4ade80");
    } else if (skKey === "remedy_mist") {
      audio.sfxBuyEat();
      const brewMult = (hasUnlockedPassive(p, "potent_brew") ? 1.5 : 1.0) * (p.jobHealMult || 1.0);
      const healAmt = Math.round((55 + p.level * 5) * brewMult);
      p.hp = Math.min(p.maxHp, p.hp + healAmt);
      p.poisonTimer = 0;
      p.dizzyTimer = 0;
      p.slowTimer = 0;
      p.rootTimer = 0;
      p.orchardHasteTimer = Math.max(p.orchardHasteTimer || 0, 240);
      const mistX = targetOpts && typeof targetOpts.worldX === "number" ? tX : p.x;
      const mistZ = targetOpts && typeof targetOpts.worldZ === "number" ? tZ : p.z;
      game.spellZones.push({
        id: uidCounter++,
        kind: "remedy_mist",
        x: mistX,
        z: mistZ,
        radius: 130,
        damage: 0,
        healPlayer: 10,
        timer: 180,
        tickCd: 40
      });
      addFloatText(`💊 ${skName} (+${healAmt} HP & CLEANSE)!`, mistX - game.camX, mistZ - 84, "#fca5a5");
    } else if (skKey === "ult_panacea_nova") {
      audio.sfxMetamorphosis();
      p.hp = p.maxHp;
      p.poisonTimer = 0;
      p.dizzyTimer = 0;
      p.slowTimer = 0;
      hitEnemiesInRadius(tX, tZ, 210, spellPower * 1.25, null, (e) => {
        e.quillPoisonTimer = 360;
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "panacea_nova",
        x: tX,
        z: tZ,
        radius: 185,
        damage: Math.round(spellPower * 0.58),
        healPlayer: 14,
        timer: 480,
        tickCd: 30
      });
      p.ultKind = "ult_panacea_nova";
      p.ultTimer = 480;
      p.ultMaxTimer = 480;
      addBubble(`✨ ${skName}!!`, p, 95);

    // --- SCHAFFHAUSEN (SH): RHEINFALL RAM VANGUARD ---
    } else if (skKey === "ram_charge") {
      audio.sfxGroundSlam();
      triggerImpact(2, 8, 5);
      const aim = computeAimVector(1);
      const destX = Math.max(54, Math.min(maxBlinkX, p.x + aim.dirX * 220));
      const destZ = Math.max(Z_MIN + 10, Math.min(Z_MAX - 10, p.z + aim.dirZ * 120));
      const midX = (p.x + destX) * 0.5;
      const midZ = (p.z + destZ) * 0.5;
      executeTeleportTo(destX, destZ, tLandingY, "#facc15");
      hitEnemiesInRadius(midX, midZ, 115, spellPower * 1.1, p.facing * 12, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 125);
      });
      hitEnemiesInRadius(p.x, p.z, 125, spellPower * 1.15, p.facing * 14, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 145);
      });
      addFloatText(`🐏 ${skName}!`, p.x - game.camX, p.z - 88, "#facc15");
    } else if (skKey === "rhine_torrent") {
      audio.sfxSplash();
      const aim = computeAimVector(15.5);
      game.chaosOrbs.push({
        id: uidCounter++,
        visualKind: "rhine_wave",
        pierce: true,
        hitSet: new Set(),
        x: p.x + p.facing * 32,
        z: p.z,
        y: (p.y || 0) + 22,
        vx: aim.vx,
        vz: aim.vz,
        color: "#38bdf8",
        stunTicks: 75,
        damage: Math.round(spellPower * 1.28),
        life: 46
      });
      addFloatText(`🌊 ${skName}!`, sx, sy - 58, "#38bdf8");
    } else if (skKey === "ult_rheinfall_deluge") {
      audio.sfxSplash();
      triggerImpact(3, 12, 6);
      hitEnemiesInRadius(tX, tZ, 195, spellPower * 1.2, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 110);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "rheinfall_deluge",
        x: tX,
        z: tZ,
        radius: 185,
        damage: Math.round(spellPower * 0.62),
        timer: 540,
        tickCd: 28
      });
      p.ultKind = "ult_rheinfall_deluge";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌊 ${skName}!!`, p, 95);

    // --- APPENZELL AUSSERRHODEN (AR): SÄNTIS YODEL RANGER ---
    } else if (skKey === "alpine_yodel") {
      audio.sfxLevelUp();
      game.groundWaves.push({ x: tX, z: tZ, radius: 20, maxRadius: 165, life: 20, maxLife: 20, isPlayerWave: true });
      hitEnemiesInRadius(tX, tZ, 160, spellPower * 1.0, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 155);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "alpine_yodel",
        x: tX,
        z: tZ,
        radius: 155,
        damage: Math.round(spellPower * 0.35),
        timer: 130,
        tickCd: 34
      });
      addFloatText(`📣 ${skName}!`, tX - game.camX, tZ - 84, "#38bdf8");
    } else if (skKey === "edelweiss_trap") {
      audio.sfxEntangle();
      hitEnemiesInRadius(tX, tZ, 125, spellPower * 0.72, 0, (e) => {
        e.rootTimer = Math.max(e.rootTimer || 0, 240);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "edelweiss_trap",
        x: tX,
        z: tZ,
        radius: 120,
        damage: Math.round(spellPower * 0.35),
        timer: 200,
        tickCd: 42
      });
      spawnHeroSummon("wolf", 1, 560, { x: tX, z: tZ });
      addFloatText(`🌼 ${skName}!`, tX - game.camX, tZ - 84, "#86efac");
    } else if (skKey === "ult_santis_avalanche") {
      audio.sfxGroundSlam();
      triggerImpact(3, 14, 7);
      hitEnemiesInRadius(tX, tZ, 210, spellPower * 1.35, null, (e) => {
        e.stunTimer = 180;
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "santis_avalanche",
        x: tX,
        z: tZ,
        radius: 190,
        damage: Math.round(spellPower * 0.62),
        timer: 480,
        tickCd: 28
      });
      p.ultKind = "ult_santis_avalanche";
      p.ultTimer = 480;
      p.ultMaxTimer = 480;
      addBubble(`🏔️ ${skName}!!`, p, 95);

    // --- GRAUBÜNDEN (GR): TRI-LEAGUE IBEX GUARDIAN ---
    } else if (skKey === "tri_canton_bolt") {
      audio.sfxChaosFireball();
      const aim = computeAimVector(15.5);
      const triCols = ["#111827", "#0284c7", "#facc15"];
      for (let i = 0; i < 3; i++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "tri_orb",
          pierce: true,
          hitSet: new Set(),
          x: p.x + p.facing * (28 + i * 10),
          z: Math.max(Z_MIN + 8, Math.min(Z_MAX - 8, p.z + (i - 1) * 18)),
          y: (p.y || 0) + 42,
          vx: aim.vx,
          vz: aim.vz + (i - 1) * 1.8,
          color: triCols[i],
          stunTicks: i === 1 ? 65 : 0,
          damage: Math.round(spellPower * 0.8),
          life: 46
        });
      }
      addFloatText(`🔱 ${skName}!`, sx, sy - 58, "#facc15");
    } else if (skKey === "ibex_leap") {
      audio.sfxGroundSlam();
      triggerImpact(3, 10, 6);
      executeTeleportTo(tX, tZ, tLandingY, "#0284c7");
      hitEnemiesInRadius(p.x, p.z, 145, spellPower * 1.2, null, (e) => {
        e.vy = 11;
        e.y = Math.max(e.y || 0, 5);
        e.stunTimer = 140;
      });
      addFloatText(`🐐 ${skName}!`, p.x - game.camX, p.z - 88, "#38bdf8");
    } else if (skKey === "ult_alpine_cataclysm") {
      audio.sfxMetamorphosis();
      triggerImpact(4, 16, 7);
      hitEnemiesInRadius(tX, tZ, 215, spellPower * 1.35, null, (e) => {
        e.stunTimer = 150;
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "alpine_cataclysm",
        x: tX,
        z: tZ,
        radius: 195,
        damage: Math.round(spellPower * 0.68),
        timer: 540,
        tickCd: 26
      });
      p.ultKind = "ult_alpine_cataclysm";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`⚡ ${skName}!!`, p, 95);

    // --- AARGAU (AG): THREE-RIVERS WAVECASTER ---
    } else if (skKey === "reuss_geyser") {
      audio.sfxSplash();
      hitEnemiesInRadius(tX, tZ, 135, spellPower * 1.08, null, (e) => {
        e.vy = 11.5;
        e.y = Math.max(e.y || 0, 6);
        e.stunTimer = Math.max(e.stunTimer || 0, 85);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "reuss_geyser",
        x: tX,
        z: tZ,
        radius: 130,
        damage: Math.round(spellPower * 0.45),
        timer: 180,
        tickCd: 34
      });
      addFloatText(`💦 ${skName}!`, tX - game.camX, tZ - 88, "#38bdf8");
    } else if (skKey === "starlight_shield") {
      audio.sfxLevelUp();
      p.starlightShieldTimer = 420;
      p.invulnTimer = Math.max(p.invulnTimer, 24);
      hitEnemiesInRadius(p.x, p.z, 130, spellPower * 0.65, null);
      addFloatText(`⭐ ${skName} (7s)!`, sx, sy - 58, "#e0f2fe");
    } else if (skKey === "ult_three_river_maelstrom") {
      audio.sfxSplash();
      triggerImpact(3, 12, 6);
      game.spellZones.push({
        id: uidCounter++,
        kind: "three_river_maelstrom",
        x: tX,
        z: tZ,
        radius: 180,
        damage: Math.round(spellPower * 0.65),
        pullCenter: true,
        timer: 540,
        tickCd: 26
      });
      p.ultKind = "ult_three_river_maelstrom";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌀 ${skName}!!`, p, 95);

    // --- THURGAU (TG): TWIN-LION BRAWLER ---
    } else if (skKey === "twin_lion_fang") {
      audio.sfxComboFinisher();
      const aim = computeAimVector(16.5);
      for (let i = 0; i < 2; i++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "lion_claw",
          pierce: true,
          hitSet: new Set(),
          x: p.x + p.facing * (28 + i * 24),
          z: Math.max(Z_MIN + 8, Math.min(Z_MAX - 8, p.z + (i === 0 ? -12 : 12))),
          y: (p.y || 0) + 36,
          vx: aim.vx,
          vz: aim.vz,
          color: "#facc15",
          damage: Math.round(spellPower * 1.02),
          life: 38
        });
      }
      addFloatText(`🦁 ${skName}!`, sx, sy - 58, "#facc15");
    } else if (skKey === "apple_orchard_feast") {
      audio.sfxBuyEat();
      const healAmt = Math.round((48 + p.level * 4) * (p.jobHealMult || 1));
      p.hp = Math.min(p.maxHp, p.hp + healAmt);
      p.slowTimer = 0;
      p.poisonTimer = 0;
      p.orchardHasteTimer = 360;
      p.roarTimer = Math.max(p.roarTimer || 0, 360);
      addFloatText(`🍎 ${skName} (+${healAmt} HP & +30% SPD)!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "ult_golden_lions") {
      audio.sfxMetamorphosis();
      hitEnemiesInRadius(tX, tZ, 150, spellPower * 1.0, null, (e) => {
        e.stunTimer = 110;
      });
      spawnHeroSummon("golden_lion", 2, 1080, { x: tX, z: tZ });
      p.ultKind = "ult_golden_lions";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      addBubble(`🦁 ${skName} (×2)!!`, p, 95);

    // --- NEUCHÂTEL (NE): HOROLOGY CHRONOMANCER ---
    } else if (skKey === "chrono_slow") {
      audio.sfxManaBurn();
      hitEnemiesInRadius(tX, tZ, 150, spellPower * 0.8, 0, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 120);
        e.quillPoisonTimer = Math.max(e.quillPoisonTimer || 0, 270);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "chrono_slow",
        x: tX,
        z: tZ,
        radius: 150,
        damage: Math.round(spellPower * 0.45),
        timer: 270,
        tickCd: 34
      });
      addFloatText(`⌚ ${skName}!`, tX - game.camX, tZ - 84, "#fde047");
    } else if (skKey === "clockwork_blink") {
      audio.sfxEvasion();
      const oldX = p.x;
      const oldZ = p.z;
      p.hp = Math.min(p.maxHp, p.hp + 22 + p.level * 2);
      // Leave behind a spinning golden gear explosion!
      hitEnemiesInRadius(oldX, oldZ, 125, spellPower * 0.95, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 70);
      });
      game.chaosOrbs.push({
        id: uidCounter++,
        visualKind: "chrono_gear",
        pierce: true,
        hitSet: new Set(),
        x: oldX,
        z: oldZ,
        y: 38,
        vx: (tX >= oldX ? -1 : 1) * 8,
        vz: 0,
        color: "#facc15",
        damage: Math.round(spellPower * 0.75),
        life: 32
      });
      executeTeleportTo(tX, tZ, tLandingY, "#facc15");
      addFloatText(`⏱️ ${skName} (+HP)!`, p.x - game.camX, p.z - 88, "#fde047");
    } else if (skKey === "ult_grand_tourbillon") {
      audio.sfxMetamorphosis();
      triggerImpact(3, 12, 6);
      // Freeze ALL enemies on screen in time for 5s!
      for (const e of game.enemies) {
        if (e.state !== "ko") {
          e.stunTimer = Math.max(e.stunTimer || 0, 300);
          damageEnemy(e, computePlayerScaledDamage(spellPower * 1.15, e), 0, true);
        }
      }
      game.spellZones.push({
        id: uidCounter++,
        kind: "grand_tourbillon",
        x: tX,
        z: tZ,
        radius: 210,
        damage: Math.round(spellPower * 0.65),
        timer: 320,
        tickCd: 26
      });
      p.ultKind = "ult_grand_tourbillon";
      p.ultTimer = 320;
      p.ultMaxTimer = 320;
      addBubble(`⚙️ ${skName} — TIME STOP!!`, p, 100);
    }
  }

  // --- COMBAT: 3-HIT COMBO CHAINS, MID-AIR PLUNGE SLAM & CRATE/CHEST SMASHING! ---
  function performPlayerAttack(type, aimScreenY = null) {
    const p = game.player;
    if (p.onLadder) return;
    p.hitTargets.clear();

    // 🛡️ SWISS ARMY PANZER 87 MAIN BATTLE TANK COMBAT ([J / CLICK] 120MM CANNON • [K] COAXIAL MG)!
    if (p.inTank && (p.tankHp || 0) > 0) {
      if (type === "kick") {
        if ((p.tankMgCd || 0) > 0) return;
        p.tankMgCd = 8;
        p.state = "kick";
        p.stateTimer = 9;
        p.attackMaxTimer = 9;
        if (audio.sfxTankMg) audio.sfxTankMg();
        else audio.sfxSwing();
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "tank_mg",
          isTankMg: true,
          pierce: true,
          hitSet: new Set(),
          x: p.x + p.facing * 62,
          z: p.z,
          y: 44,
          vx: p.facing * 24.5,
          color: "#fde047",
          damage: 34 + p.level * 5 + Math.round(p.stats.weapon * 0.4),
          life: 36
        });
      } else {
        if ((p.tankCannonCd || 0) > 0) return;
        p.tankCannonCd = 22;
        p.tankRecoil = 14;
        p.state = "punch";
        p.stateTimer = 14;
        p.attackMaxTimer = 14;
        if (audio.sfxTankCannon) audio.sfxTankCannon();
        else audio.sfxGroundSlam();
        triggerImpact(2, 9, 5.5);
        let shellVz = 0;
        if (typeof aimScreenY === "number") {
          const targetZ = Math.max(Z_MIN, Math.min(Z_MAX, aimScreenY));
          shellVz = Math.max(-2.6, Math.min(2.6, (targetZ - p.z) * 0.045));
        }
        addHitSparks(p.x + p.facing * 88 - game.camX, p.z - 54, "#f97316", 12);
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "tank_shell",
          isTankShell: true,
          x: p.x + p.facing * 86,
          z: p.z,
          y: 46,
          vx: p.facing * 19.5,
          vz: shellVz,
          color: "#f97316",
          damage: 108 + p.level * 12 + Math.round((p.stats.punch + p.stats.strength) * 0.6),
          life: 58
        });
      }
      return;
    }

    // LV.6 DEMON METAMORPHOSIS or WARDEN AVATAR OF VENGEANCE: Ranged Chaos / Shadow Projectiles on [J] / [K]!
    const isRangedUlt = p.demonTimer > 0 || (p.ultTimer > 0 && (p.ultKind === "ult_metamorphosis" || p.ultKind === "ult_vengeance"));
    if (isRangedUlt && !(type === "punch" && findNearbyGroundWeapon())) {
      p.state = type === "kick" ? "kick" : "punch";
      p.stateTimer = 14;
      p.attackMaxTimer = 14;
      p.comboStep = ((p.comboStep || 0) % 3) + 1;
      audio.sfxChaosFireball();
      game.chaosOrbs.push({
        id: uidCounter++,
        x: p.x + p.facing * 42,
        z: p.z,
        y: (p.y || 0) + 46,
        vx: p.facing * 14.5,
        color: p.ultKind === "ult_vengeance" ? "#a855f7" : "#4ade80",
        damage: 26 + p.level * 6 + Math.round((p.stats.punch + p.stats.kick) * 0.45),
        life: 44
      });
      return;
    }

    if (p.inFighterJet) {
      p.state = type === "kick" ? "kick" : "punch";
      p.stateTimer = 11;
      p.attackMaxTimer = 11;
      if (type === "kick") {
        // [K] SWISS AIR-TO-AIR GUIDED MISSILE (FREE, UNLIMITED AMMO, HIGH EXPLOSIVE AoE!)
        if (audio.sfxJetMissile) audio.sfxJetMissile();
        else audio.sfxChaosFireball();
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "jet_missile",
          isJetWeapon: true,
          homingJet: true,
          x: p.x + p.facing * 56,
          z: p.z,
          y: (p.y || 115) - 6,
          vx: p.facing * 17.5,
          color: "#f97316",
          damage: 38 + p.level * 8 + Math.round((p.stats.kick + p.stats.throw) * 0.5),
          life: 62
        });
      } else {
        // [J] TWIN 20MM VULCAN NOSE CANNON BURST!
        if (audio.sfxJetCannon) audio.sfxJetCannon();
        else audio.sfxSwing();
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "jet_bullet",
          isJetWeapon: true,
          pierce: true,
          hitSet: new Set(),
          x: p.x + p.facing * 64,
          z: p.z,
          y: (p.y || 115) + 4,
          vx: p.facing * 23.0,
          color: "#fde047",
          damage: 22 + p.level * 5 + Math.round((p.stats.punch + p.stats.weapon) * 0.45),
          life: 44
        });
      }
      return;
    }

    if (p.isParagliding || p.isHydroflying) {
      p.state = type === "kick" ? "kick" : "punch";
      p.dragonFeetFx = type === "kick" && p.skills.dragonFeet;
      p.stoneHandsFx = type === "punch" && p.skills.stoneHands;
      p.stateTimer = 15;
      p.attackMaxTimer = 15;
      if (p.isHydroflying && audio.sfxHydroJet) return audio.sfxHydroJet();
      return audio.sfxParaglideWind();
    }

    // AIRBORNE ATTACKS: Down + [J/K] -> Meteor Plunge Ground-Slam! Regular [J/K] -> Flying Jump-Kick!
    const airClearance = p.y - (p.supportY || 0);
    if (airClearance > 6) {
      if (airClearance > 16 && (keys["ArrowDown"] || keys["KeyS"])) {
        p.state = "plungeslam";
        p.stateTimer = 38;
        p.attackMaxTimer = 38;
        p.vy = -16.5;
        p.vx = p.facing * 3.5;
        audio.sfxSwing();
        return;
      }
      p.state = "jumpkick";
      p.acroSpin = p.skills.acroCircus || p.onSkis;
      p.stateTimer = 22;
      p.attackMaxTimer = 22;
      return audio.sfxSwing();
    }

    // Advance 3-Hit Combo Chain when chaining within comboWindowTimer!
    if ((p.comboWindowTimer || 0) > 0 && !p.weapon) {
      p.comboStep = ((p.comboStep || 1) % 3) + 1;
    } else {
      p.comboStep = 1;
    }
    p.comboWindowTimer = 38;

    if (type === "punch") {
      const gw = findNearbyGroundWeapon();
      if (gw && p.y <= 12) {
        p.weapon = gw.type;
        game.groundWeapons = game.groundWeapons.filter((w) => w.id !== gw.id);
        audio.sfxCursor();
        addFloatText(WEAPON_TYPES[gw.type].name, p.x - game.camX, p.z - p.y - 108, "#fde047");
        return;
      }
      p.state = "punch";
      p.stoneHandsFx = !p.weapon && p.skills.stoneHands;
      const dur = p.weapon && p.skills.grandSlam ? 11 : p.comboStep === 3 ? 18 : p.stoneHandsFx ? 16 : 14;
      p.stateTimer = dur;
      p.attackMaxTimer = dur;
      if (p.comboStep >= 2) p.vx = p.facing * (p.comboStep === 3 ? 4.5 : 2.5);
      if (p.inWater) audio.sfxSplash();
      else audio.sfxSwing();
    } else if (type === "kick") {
      if (p.weapon) {
        const wType = p.weapon;
        p.weapon = null;
        p.state = "punch";
        p.stateTimer = 13;
        p.attackMaxTimer = 13;
        audio.sfxSwing();
        game.thrownWeapons.push({
          id: uidCounter++,
          type: wType,
          x: p.x + p.facing * 36,
          z: p.z,
          y: (p.y || 0) + 44,
          vx: p.facing * (13.5 + p.stats.throw * 0.3),
          angle: 0,
          damage: WEAPON_TYPES[wType].throwDamage + p.level * 3,
          hitSet: new Set()
        });
        return;
      }
      p.state = "kick";
      p.dragonFeetFx = p.skills.dragonFeet;
      const dur = p.comboStep === 3 ? 19 : p.dragonFeetFx ? 18 : 15;
      p.stateTimer = dur;
      p.attackMaxTimer = dur;
      if (p.comboStep >= 2) p.vx = p.facing * (p.comboStep === 3 ? 5.2 : 3.0);
      if (p.inWater) audio.sfxSplash();
      else audio.sfxSwing();
    }
  }

  // --- [P] SHORTCUT: MOUNT / UNMOUNT SWISS PARAGLIDER WING ANYWHERE (PERSISTS ON STREETS!) ---
  function toggleParaglideMount() {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder) return false;
    const zone = getActiveZone();

    if (p.paraglideMounted || p.isParagliding) {
      if (zone && zone.isParaglideZone && p.x >= (zone.cliffLaunchX || 740)) {
        p.x = (zone.cliffLaunchX || 740) - 24;
      }
      if (zone && zone.hasSwimmableLake && p.z >= (zone.waterZStart || 590) - 4) {
        p.z = (zone.waterZStart || 590) - 10;
        p.inWater = false;
      }
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.vy = 0;
      audio.sfxCursor();
      addFloatText(t("paraUnmountToast"), p.x - game.camX, p.z - Math.max(0, p.y) - 96, "#fde047");
      return true;
    }

    if (!p.paraglideGear) {
      audio.sfxError();
      addFloatText(t("paraNeedShopToast"), p.x - game.camX, p.z - 108, "#fca5a5");
      return false;
    }
    if (p.inRobot) {
      audio.sfxError();
      addBubble("PRESS [F] TO EXIT ROBOT BEFORE MOUNTING PARAGLIDER!", p, 80);
      return false;
    }
    if (p.inFighterJet || (zone && zone.isIndoorPool)) {
      audio.sfxError();
      return false;
    }

    if (p.microRide && (p.microHp || 0) > 0) {
      p.parkedMicro = {
        kind: p.microRide,
        hp: p.microHp,
        maxHp: p.microMaxHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP),
        timer: Math.max(300, p.microTimer || 3600),
        zoneId: game.zoneIndex,
        x: p.x,
        z: p.z,
        facing: p.facing
      };
    }
    p.microRide = null;
    p.microHp = 0;
    p.microMaxHp = 0;
    p.microTimer = 0;
    p.waterGearMode = null;
    p.isHydroflying = false;
    p.inWater = false;
    p.onSkis = false;
    p.paraglideMounted = true;
    p.isParagliding = true;
    p.y = Math.max(p.y || 0, 85);
    p.vy = 0;
    audio.sfxParaglideWind();
    addFloatText(t("paraMountToast"), p.x - game.camX, p.z - p.y - 98, "#4ade80");
    return true;
  }

  // --- [H] (AND [O]) SHORTCUT: MOUNT / SWITCH / UNMOUNT HYDRO-FLYBOARD & SWISS SWIMSUIT! ---
  function toggleWaterGearMount(preferMode = null) {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder) return false;
    const zone = getActiveZone();

    if (!p.swimGear && !p.hydroflyGear) {
      audio.sfxError();
      addFloatText(t("waterNeedGearBubble"), p.x - game.camX, p.z - 108, "#fca5a5");
      return false;
    }
    if (p.inRobot) {
      audio.sfxError();
      addBubble(t("robotWaterWarnBubble"), p, 85);
      return false;
    }
    if (p.inFighterJet) {
      audio.sfxError();
      return false;
    }

    const canHydroHere = Boolean(p.hydroflyGear && !(zone && zone.isIndoorPool));
    let nextMode = null;
    if (preferMode === "swim") {
      nextMode = p.waterGearMode === "swim" ? null : "swim";
    } else if (canHydroHere) {
      if (!p.waterGearMode) nextMode = "hydrofly";
      else if (p.waterGearMode === "hydrofly") nextMode = p.swimGear ? "swim" : null;
      else nextMode = null;
    } else {
      nextMode = p.waterGearMode === "swim" ? null : "swim";
    }

    if (nextMode && p.microRide && (p.microHp || 0) > 0) {
      p.parkedMicro = {
        kind: p.microRide,
        hp: p.microHp,
        maxHp: p.microMaxHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP),
        timer: Math.max(300, p.microTimer || 3600),
        zoneId: game.zoneIndex,
        x: p.x,
        z: p.z,
        facing: p.facing
      };
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
    }

    if (nextMode === "hydrofly") {
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.onSkis = false;
      p.waterGearMode = "hydrofly";
      p.isHydroflying = true;
      p.y = Math.max(p.y || 0, p.inWater ? 68 : 44);
      p.vy = 0;
      if (audio.sfxHydroJet) audio.sfxHydroJet();
      else audio.sfxSplash();
      addFloatText(t("hydroMountToast"), p.x - game.camX, p.z - p.y - 98, "#38bdf8");
      return true;
    }

    if (nextMode === "swim") {
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.isHydroflying = false;
      p.onSkis = false;
      p.waterGearMode = "swim";
      p.y = 0;
      p.vy = 0;
      if (audio.sfxSplash) audio.sfxSplash();
      else audio.sfxCursor();
      addFloatText(t("swimMountToast"), p.x - game.camX, p.z - 104, "#7dd3fc");
      return true;
    }

    // Unmount to normal street mode (null): step onto dry shore if currently in water!
    if (zone && zone.hasSwimmableLake && (p.inWater || p.z >= (zone.waterZStart || 590) - 4)) {
      p.z = (zone.waterZStart || 590) - 10;
      p.inWater = false;
    }
    p.waterGearMode = null;
    p.isHydroflying = false;
    p.y = 0;
    p.vy = 0;
    audio.sfxCursor();
    addFloatText(t("waterUnmountToast"), p.x - game.camX, p.z - 98, "#fde047");
    return true;
  }

  // --- BOARD / LAND FREE SWISS AIR FORCE FIGHTER JET AT MEIRINGEN AIR BASE (CHF 0 — NO PURCHASE NEEDED!) ---
  function boardFreeFighterJet() {
    const p = game.player;
    if (!p || p.inFighterJet) return false;
    if (p.inRobot && (p.robotHp || 0) > 0) {
      p.inRobot = false;
      p.parkedRobot = { zoneId: game.zoneIndex, x: p.x, z: p.z, facing: p.facing };
    }
    p.inFighterJet = true;
    p.onSkis = false;
    p.inWater = false;
    p.paraglideMounted = false;
    p.waterGearMode = null;
    p.isHydroflying = false;
    p.isParagliding = false;
    p.y = Math.max(p.y || 0, 116);
    p.vy = 0;
    if (audio.sfxJetAfterburner) audio.sfxJetAfterburner();
    else audio.sfxLevelUp();
    addHitSparks(p.x - game.camX, p.z - p.y, "#fde047", 14);
    addFloatText(t("jetScrambleToast"), p.x - game.camX, p.z - p.y - 68, "#38bdf8");
    return true;
  }

  // --- 🛡️ SWISS ARMY PANZER 87 (LEOPARD 2A4) TANK BOARDING / DEPLOYMENT / EXIT AT KKW LEIBSTADT! ---
  function boardSwissTank(fromDepot = false) {
    const p = game.player;
    const zone = getActiveZone();
    if (!p || !zone || !zone.isNuclearPlantZone) return false;
    if (p.inTank && (p.tankHp || 0) > 0) return true;

    let deployedFresh = false;
    if ((p.tankHp || 0) <= 0) {
      if (!fromDepot && Math.abs(p.x - (zone.tankDepotX || 600)) > 170) {
        audio.sfxError();
        addFloatText(t("tankBreakToast"), p.x - game.camX, p.z - 96, "#fb923c");
        return false;
      }
      p.tankMaxHp = 650;
      p.tankHp = 650;
      deployedFresh = true;
    }

    if (p.parkedTank && p.parkedTank.zoneId === game.zoneIndex && !deployedFresh) {
      p.x = p.parkedTank.x;
      p.z = p.parkedTank.z;
      p.facing = p.parkedTank.facing || 1;
    } else if (Math.abs(p.x - (zone.tankDepotX || 600)) <= 180) {
      p.x = zone.tankDepotX || 600;
    }

    p.inTank = true;
    p.parkedTank = null;
    p.inRobot = false;
    p.microRide = null;
    p.microHp = 0;
    p.microMaxHp = 0;
    p.microTimer = 0;
    p.isParagliding = false;
    p.paraglideMounted = false;
    p.isHydroflying = false;
    p.waterGearMode = null;
    p.inWater = false;
    p.onSkis = false;
    p.y = 0;
    p.vy = 0;
    p.vx = 0;
    p.vz = 0;
    p.state = "idle";
    if (audio.sfxTankBoard) audio.sfxTankBoard();
    else audio.sfxRobotBoard();
    addHitSparks(p.x - game.camX, p.z - 40, "#4ade80", 16);
    addFloatText(deployedFresh ? t("tankDeployToast") : t("tankBoardToast"), p.x - game.camX, p.z - 118, "#4ade80");
    return true;
  }

  function exitSwissTank() {
    const p = game.player;
    if (!p || !p.inTank) return false;
    p.inTank = false;
    p.parkedTank = {
      zoneId: game.zoneIndex,
      x: p.x,
      z: p.z,
      facing: p.facing
    };
    p.vy = 5.6;
    p.y = 4;
    p.state = "jump";
    if (audio.sfxRobotExit) audio.sfxRobotExit();
    else audio.sfxCursor();
    addFloatText(t("tankExitToast"), p.x - game.camX, p.z - 96, "#fde047");
    return true;
  }

  function checkCompleteNuclearOp() {
    const op = game.story && game.story.specialOps ? game.story.specialOps.nuclear : null;
    if (!op || op.completed) return false;
    if (op.tanksDestroyed >= op.tanksRequired && op.bossDefeated && op.consolesSecured.size >= 3) {
      op.completed = true;
      const p = game.player;
      p.chf += 950;
      p.hp = p.maxHp;
      p.mp = p.maxMp;
      grantPlayerLevelUp(1);
      if (!game.completedCantons.has("AG")) {
        completeCantonMission("AG");
      }
      audio.sfxMissionComplete();
      audio.speakText("Nuclear plant secured! Swiss grid control restored at KKW Leibstadt!", "en-GB", "en");
      addBubble("☢️✅ KKW LEIBSTADT RECLAIMED! +CHF 950 & +1 LV!", p, 145);
      addFloatText("🏆 OP MELTDOWN COMPLETE! +CHF 950 • +1 LV • AG SECURED!", VIEW_W / 2, 180, "#4ade80");
      return true;
    }
    return false;
  }

  // --- [F] SHORTCUT: ENTER OR EXIT YOUR ZÜRICH EXO-MECH ROBOT (OR FREE AIR BASE FIGHTER JET / PANZER 87 TANK!) ---
  function toggleEnterExitRobot() {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder) return false;
    const zone = getActiveZone();

    if (zone && zone.isNuclearPlantZone) {
      if (p.inTank) {
        return exitSwissTank();
      }
      const tankX = p.parkedTank && p.parkedTank.zoneId === game.zoneIndex ? p.parkedTank.x : zone.tankDepotX || 600;
      if (Math.abs(p.x - tankX) <= 185 || Math.abs(p.x - (zone.tankDepotX || 600)) <= 185) {
        return boardSwissTank(Math.abs(p.x - (zone.tankDepotX || 600)) <= 185);
      }
    }

    if (zone && zone.isAirBaseZone) {
      if (!p.inFighterJet) {
        return boardFreeFighterJet();
      }
      if (p.x < (zone.jetLaunchX || 620) + 90) {
        p.inFighterJet = false;
        p.y = 0;
        p.vy = 0;
        p.state = "idle";
        audio.sfxCursor();
        addFloatText(t("jetLandToast"), p.x - game.camX, p.z - 88, "#fde047");
        return true;
      }
    }

    if (p.inRobot && (p.robotHp || 0) > 0) {
      p.inRobot = false;
      p.parkedRobot = {
        zoneId: game.zoneIndex,
        x: p.x,
        z: p.z,
        facing: p.facing
      };
      p.vy = 6.0;
      p.y = Math.max(p.y, (p.supportY || 0) + 3);
      p.state = "jump";
      if (audio.sfxRobotExit) audio.sfxRobotExit();
      else audio.sfxCursor();
      addFloatText(t("robotExitToast"), p.x - game.camX, p.z - p.y - 96, "#fde047");
      return true;
    }

    if (p.robotModel && (p.robotHp || 0) > 0) {
      if (p.parkedRobot && p.parkedRobot.zoneId === game.zoneIndex && Math.abs(p.x - p.parkedRobot.x) <= 180) {
        p.x = p.parkedRobot.x;
        p.z = p.parkedRobot.z;
      }
      p.inRobot = true;
      if (p.microRide && (p.microHp || 0) > 0) {
        p.parkedMicro = {
          kind: p.microRide,
          hp: p.microHp,
          maxHp: p.microMaxHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP),
          timer: Math.max(300, p.microTimer || 3600),
          zoneId: game.zoneIndex,
          x: p.x,
          z: p.z,
          facing: p.facing
        };
      }
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
      p.parkedRobot = null;
      p.onSkis = false;
      p.inWater = false;
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.waterGearMode = null;
      p.isHydroflying = false;
      if (audio.sfxRobotBoard) audio.sfxRobotBoard();
      else audio.sfxLevelUp();
      addHitSparks(p.x - game.camX, p.z - 54, "#38bdf8", 14);
      addFloatText(t("robotEnterToast", { hp: p.robotHp, max: p.robotMaxHp }), p.x - game.camX, p.z - p.y - 124, "#38bdf8");
      return true;
    }

    // Convenience: if riding a PubliBike / E-Scooter without owning a Robot, [F] also dismounts!
    if (p.microRide) {
      return toggleLeaveEnterMicroRide();
    }

    audio.sfxError();
    addFloatText(t("robotNoneToast"), p.x - game.camX, p.z - p.y - 96, "#fca5a5");
    return false;
  }

  function computePlayerScaledDamage(rawBase, enemy) {
    const p = game.player;
    const ultActive = p.demonTimer > 0 || (p.ultTimer > 0 && ["ult_avatar", "ult_metamorphosis", "ult_vengeance", "ult_resurrection"].includes(p.ultKind));
    const ultBoost = ultActive ? 1.65 : p.roarTimer > 0 ? 1.28 : 1.0;
    const robotTierMults = { mk1: 1.40, mk2: 1.65, mk3: 1.95, mk4: 2.40 };
    const robotBoost = p.inRobot && p.robotHp > 0 ? (robotTierMults[p.robotModel] || 1.40) : 1.0;
    const hornedBonus =
      hasUnlockedPassive(p, "horned_fury")
        ? 1 + Math.max(0, Math.min(0.4, (1 - (p.hp || 1) / Math.max(1, p.maxHp || 100)) * 0.55))
        : 1.0;
    const passiveBoost =
      (hasUnlockedPassive(p, "trueshot") ? 1.30 : 1.0) *
      (hasUnlockedPassive(p, "eagle_eye") ? 1.18 : 1.0) *
      hornedBonus;
    const banishMult = (enemy.banishTimer || 0) > 0 ? 1.50 : 1.0;
    const levelMult = (1 + (p.level - 1) * 0.21) * ultBoost * robotBoost * passiveBoost * banishMult;
    let dmg = rawBase * levelMult;
    const diff = (enemy.level || 1) - p.level;
    if (diff > 0 && !ultActive) dmg *= Math.max(0.32, 1 - diff * 0.2);
    else if (diff < 0) dmg *= 1 + Math.min(0.22, Math.abs(diff) * 0.06);

    // Nightfall Toughness: Enemies in the evening/night have nocturnal resilience & are much harder to beat!
    if (game.timePhase === "night") dmg *= 0.74;
    else if (game.timePhase === "dusk") dmg *= 0.88;

    return Math.max(2, Math.round(dmg));
  }

  function checkPlayerAttackHits() {
    const p = game.player;
    if (p.state !== "punch" && p.state !== "kick" && p.state !== "jumpkick") return;

    if ((p.stoneHandsFx || p.dragonFeetFx) && (p.stateTimer === 11 || p.stateTimer === 6)) {
      p.hitTargets.clear();
    }

    const combo = p.state === "jumpkick" ? 1 : p.comboStep || 1;
    const comboMult = combo === 3 ? 1.62 : combo === 2 ? 1.22 : 1.0;
    const robotReachMap = { mk1: 38, mk2: 50, mk3: 64, mk4: 80 };
    const robotReachBonus =
      (p.inRobot && p.robotHp > 0 ? (robotReachMap[p.robotModel] || 38) : 0) +
      (p.microRide ? 18 : 0);

    let reach = (p.isParagliding || p.isHydroflying ? 94 : p.onSkis ? 84 : p.inWater ? 76 : 70) + (combo - 1) * 9 + robotReachBonus;
    let rawDmg = 5;
    let knockback = 8.5;
    let knockdown = combo === 3;
    let launchVy = combo === 3 ? 11.2 : 0;

    if (p.state === "punch") {
      if (p.weapon) {
        const wt = WEAPON_TYPES[p.weapon];
        reach = wt.range;
        rawDmg = wt.damage + p.stats.weapon * 0.45;
        knockback = 13;
        knockdown = true;
      } else {
        rawDmg = (p.stats.punch * 0.65 + p.stats.strength * 0.3) * (p.stoneHandsFx ? 0.65 : 1) * comboMult;
        knockback = combo === 3 ? 14 : p.stoneHandsFx ? 5.5 : 8.5;
      }
    } else if (p.state === "kick") {
      reach = (p.isParagliding ? 96 : 82) + (combo - 1) * 9 + robotReachBonus;
      rawDmg = (p.stats.kick * 0.72 + p.stats.strength * 0.3) * (p.dragonFeetFx ? 0.65 : 1) * comboMult;
      knockback = combo === 3 ? 15.5 : p.dragonFeetFx ? 7 : 11;
    } else if (p.state === "jumpkick") {
      reach = 88 + robotReachBonus;
      rawDmg = p.stats.kick * 0.85 + p.stats.agility * 0.38 + (p.acroSpin ? 7 : 3);
      knockback = 15;
      knockdown = true;
    }

    // 1. Smash Breakable Crates & Open Rooftop Treasure Chests!
    for (let ci = game.crates.length - 1; ci >= 0; ci--) {
      const cr = game.crates[ci];
      const crTag = `crate_${cr.id}`;
      if (p.hitTargets.has(crTag)) continue;
      const dx = (cr.x - p.x) * p.facing;
      if (dx >= -20 && dx <= reach && Math.abs(cr.z - p.z) <= 44 && Math.abs((cr.y || 0) - p.y) <= 56) {
        p.hitTargets.add(crTag);
        if (damageBreakableCrate(cr, 10 + p.level * 2)) {
          game.crates.splice(ci, 1);
        }
      }
    }
    for (const ch of game.chests) {
      if (ch.opened) continue;
      const dx = (ch.x - p.x) * p.facing;
      if (dx >= -24 && dx <= reach && Math.abs(ch.z - p.z) <= 46 && Math.abs((ch.y || 0) - p.y) <= 48) {
        openTreasureChest(ch);
      }
    }
    for (const mb of game.mysteryBoxes) {
      if (mb.opened) continue;
      const dx = (mb.x - p.x) * p.facing;
      if (dx >= -24 && dx <= reach && Math.abs(mb.z - p.z) <= 46 && Math.abs((mb.y || 0) - (p.y + 24)) <= 54) {
        triggerMysteryBox(mb);
      }
    }

    // 2. Smash Rolling Hazards with Jump-Kick or Weapon!
    if (p.state === "jumpkick" || p.weapon || combo === 3) {
      for (let hi = game.hazards.length - 1; hi >= 0; hi--) {
        const hz = game.hazards[hi];
        if (Math.abs(hz.x - p.x) <= reach && Math.abs(hz.z - p.z) <= 44 && p.y <= 55) {
          audio.sfxCrateBreak();
          triggerImpact(3, 6, 4);
          p.chf += 25;
          gainCombatXP(14);
          addHitSparks(hz.x - game.camX, hz.z - 18, "#fde047", 12);
          addFloatText("💥 SMASHED! +CHF 25", hz.x - game.camX, hz.z - 46, "#4ade80");
          game.hazards.splice(hi, 1);
        }
      }
    }

    // 3. Hit Enemies & Beasts (Allowing Air-Juggles on Launched Enemies + Requiring Jump vs High-Flying Bats!)
    for (const e of game.enemies) {
      if (e.state === "ko" || (e.state === "down" && e.y <= (e.supportY || 0) + 4) || p.hitTargets.has(e.id)) continue;
      const dx = (e.x - p.x) * p.facing;
      const dz = Math.abs(e.z - p.z);
      const dy = Math.abs(e.y - p.y);
      // Aerial Bats / Soaring Hydroflyers (e.y >= 60) require jumping or Hydroflying (unless player is Hydroflying, which reaches both air & water)!
      const maxDy = p.isHydroflying ? 88 : (e.isAerial || e.isHydroflying) && p.state !== "jumpkick" ? 54 : 74;
      if (dx >= -18 && dx <= reach && dz <= 46 && dy <= maxDy) {
        p.hitTargets.add(e.id);
        let scaled = computePlayerScaledDamage(rawDmg, e);
        const hasCritPass = hasUnlockedPassive(p, "crit");
        const extraCritBonus =
          (hasUnlockedPassive(p, "eagle_eye") ? 0.24 : 0) +
          (hasUnlockedPassive(p, "twin_pride") ? 0.25 : 0);
        const hasHawkVision = game.summons.some((s) => s.isAnimalAlly && s.beastKind === "war_hawk" && s.timer > 0);
        const hawkCritBonus = hasHawkVision ? 0.18 : 0;
        const critChance =
          p.windWalkTimer > 0
            ? 1.0
            : hasCritPass
            ? Math.min(0.68, 0.30 + Math.max(0, p.level - 4) * 0.02 + hawkCritBonus + extraCritBonus)
            : p.searingTimer > 0
            ? Math.min(0.68, 0.35 + hawkCritBonus + extraCritBonus)
            : Math.min(0.65, hawkCritBonus + extraCritBonus);
        let isCrit = false;
        if (critChance > 0 && Math.random() < critChance) {
          const wasWindWalk = p.windWalkTimer > 0;
          scaled = Math.round(scaled * 2.5);
          p.windWalkTimer = 0;
          knockdown = true;
          isCrit = true;
          addFloatText(
            wasWindWalk ? `💨 WIND WALK ${scaled}!!` : `💥 ${t("hudCrit")} ${scaled}!`,
            e.x - game.camX,
            e.z - e.y - 95,
            "#ef4444"
          );
        }
        if (combo === 3) {
          audio.sfxComboFinisher();
          triggerImpact(4, 9, 6);
          addFloatText("★ 3-HIT LAUNCH!!", e.x - game.camX, e.z - e.y - 82, "#fde047");
        } else if (isCrit || knockdown) {
          triggerImpact(3, 6, 4);
        } else {
          triggerImpact(1, 3, 2);
        }
        if (hasUnlockedPassive(p, "bash") && Math.random() < 0.32) {
          scaled += 18;
          e.stunTimer = Math.max(e.stunTimer || 0, 100);
          addFloatText("🔨 BASH!", e.x - game.camX, e.z - e.y - 112, "#fbbf24");
        }
        if (hasUnlockedPassive(p, "vampiric")) {
          p.hp = Math.min(p.maxHp, p.hp + Math.max(3, Math.round(scaled * 0.35)));
        }
        if (hasUnlockedPassive(p, "potent_brew")) {
          e.quillPoisonTimer = Math.max(e.quillPoisonTimer || 0, 120);
        }
        if (combo === 3 && hasUnlockedPassive(p, "twin_pride")) {
          game.groundWaves.push({ x: e.x, z: e.z, radius: 14, maxRadius: 115, life: 16, maxLife: 16, isPlayerWave: true });
          scaled = Math.round(scaled * 1.25);
        }
        damageEnemy(e, scaled, p.facing * knockback, knockdown, launchVy);
      }
    }
  }

  function damageEnemy(e, dmg, knockVx, forceDown = false, launchVy = 0) {
    const p = game.player;
    if (e.sleepTimer > 0) e.sleepTimer = 0;

    // 26-CANTON CONFEDERATION SHIELD ON FINAL BOSS BIG UELI: All 26 Swiss Cantons must be completed to finish the game!
    if (e.type === "boss" && game.completedCantons.size < 26) {
      const minShieldHp = Math.ceil(e.maxHp * 0.15);
      if (e.hp - dmg < minShieldHp) {
        e.hp = minShieldHp;
        audio.sfxError();
        addHitSparks(e.x - game.camX, e.z - 64, "#fde047", 12);
        addFloatText(
          t("bossCantonShieldMsg", { done: game.completedCantons.size }),
          VIEW_W / 2,
          168,
          "#fde047"
        );
        return;
      }
    }

    e.hp -= dmg;
    e.vx = knockVx;
    if (knockVx !== 0) e.facing = knockVx > 0 ? -1 : 1;

    const sx = e.x - game.camX;
    const sy = e.z - e.y - (e.inWater ? 32 : 62);
    addHitSparks(sx, sy, e.inWater ? "#7dd3fc" : forceDown ? "#fb923c" : "#fef08a", forceDown ? 13 : 9);

    const armorNote = e.level >= p.level + 2 ? `-${dmg} (!)` : `-${dmg}`;
    addFloatText(armorNote, sx, sy - 20, e.level >= p.level + 2 ? "#fca5a5" : "#fef08a");

    if (e.hp <= 0) {
      e.hp = 0;
      e.state = "ko";
      e.stateTimer = 46;
      e.vy = e.inWater || e.isParagliding ? 1.5 : Math.max(6.5, launchVy);
      if (!e.isParagliding && !e.isAerial) e.y = Math.max(e.y, (e.supportY || 0) + 4);
      audio.sfxKO();
      triggerImpact(3, 7, 4.5);

      const zone = getActiveZone();
      if (e.isBeast) {
        const bQuote =
          e.isEnemyTank
            ? "💥 ARMOR BREACHED!! BAIL OUT!!"
            : e.isTurret
            ? "⚡ TURRET OFFLINE!!"
            : (BEAST_KO_QUOTES && BEAST_KO_QUOTES[e.beastKind]) || "GRRR!!";
        addBubble(bQuote, e, 70, true);
      } else {
        const localProf = audio.getCityVoiceProfile(zone.city, zone);
        let quotePool = KO_QUOTES;
        if (e.isMotoGang && MOTO_KO_QUOTES) quotePool = MOTO_KO_QUOTES;
        else if (e.isHydroflying && HYDRO_KO_QUOTES) quotePool = HYDRO_KO_QUOTES;
        else if (e.inWater) quotePool = WATER_KO_QUOTES;
        else if (e.onSkis) quotePool = SKI_KO_QUOTES;
        else if (e.isParagliding) quotePool = PARA_KO_QUOTES;

        const useLocalBubble = !e.isMotoGang && !e.inWater && !e.onSkis && !e.isParagliding && Math.random() < 0.65;
        const quote =
          e.type === "boss"
            ? "IMPOSSIBLE!! THE AMBASSADOR IS FREE!!"
            : e.isAirportCriminal
            ? localProf.koBubble
            : useLocalBubble
            ? localProf.koBubble
            : quotePool[Math.floor(Math.random() * quotePool.length)];
        addBubble(quote, e, 78, true);
        audio.speakEnemyKO(zone);
      }
    } else if ((forceDown || dmg >= 22) && !e.isParagliding && !e.isTurret && !e.isEnemyTank) {
      e.state = "down";
      e.stateTimer = launchVy > 8 ? 44 : 36;
      e.beastWindup = 0;
      e.bearSlamWindup = 0;
      e.beastChargeTimer = 0;
      e.motoWindup = 0;
      e.motoChargeTimer = 0;
      e.vy = e.inWater ? 2.0 : launchVy > 0 ? launchVy : 5.5;
      if (!e.isAerial) e.y = Math.max(e.y, (e.supportY || 0) + 4);
      audio.sfxHeavyHit();
    } else if (!e.superArmor) {
      e.state = "hurt";
      e.stateTimer = 14;
      e.beastWindup = 0;
      audio.sfxPunch();
    } else {
      // Heavy Super-Armor (Bear / Tank / Turret): takes full damage & sparks without flinching on light jabs!
      if (e.isTurret) e.vx = 0;
      else if (e.isEnemyTank) e.vx *= 0.25;
      audio.sfxPunch();
    }
  }

  function beginHeroResurrection(costPaid, isFreeReincarnation = false) {
    const p = game.player;
    const zone = getActiveZone();
    const sx = p.x - game.camX;
    const sy = p.z - p.y - 54;

    // 10.0-Second (600 ticks at 60fps) Dramatic Altar Resurrection Ceremony!
    game.skillTarget = null;
    p.resurrectTimer = 600;
    p.resurrectMaxTimer = 600;
    p.resurrectCost = costPaid;
    p.resurrectFree = Boolean(isFreeReincarnation);
    p.hp = 1;
    p.mp = Math.min(p.mp, Math.round(p.maxMp * 0.1));
    p.stunTimer = 0;
    p.dizzyTimer = 0;
    p.poisonTimer = 0;
    p.rootTimer = 0;
    p.slowTimer = 0;
    p.demonTimer = 0;
    p.ultTimer = 0;
    p.windWalkTimer = 0;
    p.onLadder = false;
    p.activeLadder = null;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.y = p.supportY || 0;
    p.state = "down";

    audio.sfxKO();
    if (audio.sfxResurrectStart) audio.sfxResurrectStart();
    triggerImpact(2, 10, 5);
    game.groundWaves.push({ x: p.x, z: p.z, radius: 20, maxRadius: 195, life: 24, maxLife: 24, isPlayerWave: true });
    addHitSparks(sx, sy, "#fde047", 20);

    // Push nearby enemies out of the sacred Altar sanctuary circle
    for (const e of game.enemies) {
      if (e.state === "ko") continue;
      const dx = e.x - p.x;
      if (Math.abs(dx) < 165) {
        const pushDir = dx >= 0 ? 1 : -1;
        e.x = Math.max(90, Math.min(zone.width - 90, p.x + pushDir * 175));
        e.vx = pushDir * 6;
        e.stunTimer = Math.max(e.stunTimer || 0, 45);
      }
    }

    if (isFreeReincarnation) {
      addFloatText("🐂 REINCARNATION (10s)!!", sx, sy - 64, "#fde047");
      addBubble("🐂 REINCARNATION!!", p, 120);
    } else {
      addFloatText(t("autoReviveToast", { cost: costPaid }), sx, sy - 64, "#fde047");
      addBubble(t("altarRevivedMsg", { cost: costPaid }), p, 120);
    }
  }

  function damagePlayer(rawDmg, dir, attackerEnemy = null) {
    const p = game.player;
    if ((p.resurrectTimer || 0) > 0 || p.invulnTimer > 0 || p.invulnShieldTimer > 0 || game.mode !== "street") return;

    // Demon Hunter / Passive EVASION & Appenzell Mountain Stride Dodge!
    const hasEvasionPassive = hasUnlockedPassive(p, "evasion");
    const hasStrideDodge = hasUnlockedPassive(p, "mountain_stride");
    const passiveDodgeChance = hasEvasionPassive
      ? Math.min(0.45, 0.35 + Math.max(0, p.level - 4) * 0.02)
      : hasStrideDodge
      ? 0.18
      : 0;
    if (p.evasionBuffTimer > 0 || (passiveDodgeChance > 0 && Math.random() < passiveDodgeChance)) {
      audio.sfxEvasion();
      p.invulnTimer = 16;
      addHitSparks(p.x - game.camX, p.z - p.y - 52, "#38bdf8", 7);
      addFloatText(`🌀 ${t("hudMiss")}`, p.x - game.camX, p.z - p.y - 84, "#38bdf8");
      return;
    }

    // Obwalden Vault Armor Passive: Restores +4 MP whenever taking a hit!
    if (hasUnlockedPassive(p, "vault_armor")) {
      p.mp = Math.min(p.maxMp, p.mp + 4);
    }

    // Crypt Lord Spiked Carapace / Keeper Thorns Aura / Graubünden Stone Hide / Lich Frost Armor Reflect!
    if (attackerEnemy && attackerEnemy.hp > 0) {
      if (hasUnlockedPassive(p, "thorns")) {
        damageEnemy(attackerEnemy, Math.max(5, Math.round(rawDmg * 0.40)), -dir * 6, false);
      } else if (hasUnlockedPassive(p, "stone_hide")) {
        damageEnemy(attackerEnemy, Math.max(4, Math.round(rawDmg * 0.25)), -dir * 5, false);
      }
      if (p.frostArmorTimer > 0) {
        attackerEnemy.stunTimer = Math.max(attackerEnemy.stunTimer || 0, 55);
      }
    }

    const armorMult =
      (p.demonTimer > 0 || (p.ultTimer > 0 && p.ultKind === "ult_avatar") ? 0.58 : 1.0) *
      (hasUnlockedPassive(p, "devotion") ? 0.62 : 1.0) *
      (hasUnlockedPassive(p, "vault_armor") ? 0.72 : 1.0) *
      (hasUnlockedPassive(p, "horned_fury") ? 0.80 : 1.0) *
      (hasUnlockedPassive(p, "stone_hide") ? 0.70 : 1.0) *
      ((p.starlightShieldTimer || 0) > 0 ? 0.65 : 1.0) *
      ((p.heroId === "ju" || p.heroId === "crypt_lord") && hasUnlockedPassive(p, "thorns") ? 0.78 : 1.0) *
      (p.frostArmorTimer > 0 ? 0.68 : 1.0);
    const nightEnemyMult = attackerEnemy ? getEnemyNightDamageMult() : 1.0;
    const reduced = Math.max(2, Math.round((rawDmg * nightEnemyMult - Math.floor(p.stats.defense * 0.35)) * armorMult));

    const sx = p.x - game.camX;
    const sy = p.z - p.y - 54;

    // 🛡️ PILOTED SWISS PANZER 87 TANK: Heavy composite armor absorbs shells & gunfire! Safe eject at 0 HP!
    if (p.inTank && (p.tankHp || 0) > 0) {
      const tankDmg = Math.max(4, Math.round(reduced * 0.75));
      p.tankHp = Math.max(0, p.tankHp - tankDmg);
      p.vx = dir * 1.8;
      if (p.tankHp <= 0) {
        p.inTank = false;
        p.tankHp = 0;
        p.parkedTank = null;
        p.invulnTimer = 85;
        p.vy = 7.2;
        p.y = 6;
        p.state = "jump";
        if (audio.sfxTankExplode) audio.sfxTankExplode();
        else audio.sfxCrateBreak();
        triggerImpact(4, 14, 7);
        game.groundWaves.push({ x: p.x, z: p.z, radius: 22, maxRadius: 195, life: 22, maxLife: 22, isPlayerWave: true });
        addHitSparks(sx, sy, "#f97316", 26);
        addHitSparks(sx, sy - 12, "#fde047", 18);
        addFloatText(t("tankBreakToast"), sx, sy - 86, "#fb923c");
      } else {
        p.invulnTimer = 20;
        if (audio.sfxRobotHit) audio.sfxRobotHit();
        else audio.sfxPunch();
        addHitSparks(sx, sy - 14, "#fde047", 10);
        addFloatText(`🛡️ -${tankDmg}`, sx, sy - 56, "#fde047");
      }
      return;
    }

    // 🤖 PILOTED ZÜRICH ROBOT: Enemy attacks ONLY hit the Robot's HP! At 0 Robot HP, Robot breaks & Hero returns to normal!
    if (p.inRobot && (p.robotHp || 0) > 0) {
      const robotDmg = Math.max(2, Math.round(reduced * 0.9));
      p.robotHp = Math.max(0, p.robotHp - robotDmg);
      p.vx = dir * 3.5;
      if (p.robotHp <= 0) {
        // Robot HP reached 0 -> Robotics breaks down & character returns to normal state with their own HP/MP!
        p.inRobot = false;
        p.robotHp = 0;
        p.robotModel = null;
        p.parkedRobot = null;
        p.robotBreakAnim = 45;
        p.invulnTimer = 70;
        p.vy = 6.5;
        p.y = Math.max(p.y, (p.supportY || 0) + 4);
        p.state = "jump";
        if (audio.sfxRobotBreak) audio.sfxRobotBreak();
        else audio.sfxCrateBreak();
        triggerImpact(3, 12, 6);
        game.groundWaves.push({ x: p.x, z: p.z, radius: 18, maxRadius: 180, life: 20, maxLife: 20, isPlayerWave: true });
        addHitSparks(sx, sy - 24, "#fde047", 22);
        addHitSparks(sx, sy - 10, "#38bdf8", 16);
        addFloatText(t("robotBreakToast"), sx, sy - 86, "#fb923c");
        addBubble(t("robotBreakBubble"), p, 105);
      } else {
        p.invulnTimer = 22;
        if (audio.sfxRobotHit) audio.sfxRobotHit();
        else audio.sfxPunch();
        addHitSparks(sx, sy - 26, "#38bdf8", 9);
        addFloatText(`🤖 -${robotDmg}`, sx, sy - 52, "#38bdf8");
      }
      return;
    }

    // 🚲🛴 MOUNTED PUBLIBIKE / SWISS E-SCOOTER: Low vehicle HP absorbs enemy hits; breaks down at 0 HP!
    if (p.microRide && (p.microHp || 0) > 0) {
      const isBike = p.microRide === "publibike";
      const microDmg = Math.max(4, reduced);
      p.microHp = Math.max(0, p.microHp - microDmg);
      p.vx = dir * 5.0;
      if (p.microHp <= 0) {
        // Bike / E-Scooter HP reached 0 -> Breaks down & character returns to normal state using own HP/MP!
        const kindLabel = isBike ? "PUBLIBIKE" : "E-SCOOTER";
        p.microRide = null;
        p.microHp = 0;
        p.microMaxHp = 0;
        p.microTimer = 0;
        p.parkedMicro = null;
        p.invulnTimer = 55;
        p.vy = 5.8;
        p.y = Math.max(p.y, (p.supportY || 0) + 3);
        p.state = "jump";
        audio.sfxCrateBreak();
        if (isBike && audio.sfxBikeBell) audio.sfxBikeBell();
        triggerImpact(2, 10, 5);
        addHitSparks(sx, sy + 18, "#fde047", 18);
        addHitSparks(sx, sy + 8, isBike ? "#38bdf8" : "#2dd4bf", 14);
        addFloatText(t("microBreakToast", { kind: kindLabel }), sx, sy - 76, "#fb923c");
        addBubble(t("microBreakBubble", { kind: kindLabel }), p, 95);
      } else {
        p.invulnTimer = 20;
        audio.sfxPunch();
        addHitSparks(sx, sy + 14, isBike ? "#fde047" : "#2dd4bf", 8);
        addFloatText(`${isBike ? "🚲" : "🛴"} -${microDmg}`, sx, sy - 44, isBike ? "#38bdf8" : "#2dd4bf");
      }
      return;
    }

    p.hp = Math.max(0, p.hp - reduced);
    p.vx = dir * 7.5;
    p.facing = -dir;
    p.stoneHandsFx = false;
    p.dragonFeetFx = false;
    p.acroSpin = false;

    addHitSparks(sx, sy, "#f87171", 8);
    addFloatText(`-${reduced}`, sx, sy - 18, "#f87171");

    if (p.hp <= 0) {
      // Branching RPG Consequence: Falling in battle during an active Story Mission / Work Shift FAILS it & branches the story!
      if (game.rpg && game.rpg.activeContract) {
        resolveActiveRpgMission(false, "ko");
      }
      // Bern Bear Titan / Tauren Lv.6 REINCARNATION Auto-Revive (3-minute = 10800-tick Cooldown, 10s Ceremony)!
      if ((p.heroId === "be" || p.heroId === "tauren_chieftain") && p.level >= 6 && (p.reincarnationCd || 0) <= 0) {
        p.reincarnationCd = 10800;
        p.skillCds["ult_reincarnation"] = 10800;
        beginHeroResurrection(0, true);
        return;
      }
      // Automatic Level-Scaled CHF Resurrection (10-Second Altar Ceremony) — Or Game Over When Insufficient CHF!
      const reviveCost = computeAltarReviveCost(p.level);
      if (p.chf >= reviveCost) {
        p.chf -= reviveCost;
        beginHeroResurrection(reviveCost, false);
        return;
      }

      // Not enough CHF left -> True GAME OVER!
      audio.sfxKO();
      p.hp = 0;
      p.state = "down";
      game.gameOverInfo = {
        neededCost: reviveCost,
        finalChf: p.chf,
        cantonsDone: game.completedCantons ? game.completedCantons.size : 0
      };
      game.skillTarget = null;
      game.mode = "game_over";
      syncHeaderButtonStates();
      return;
    }

    p.state = "hurt";
    p.stateTimer = 14;
    p.invulnTimer = 34;
    audio.sfxPunch();
  }

  // --- STREET UPDATE ---
  function updateStreet() {
    const p = game.player;
    const zone = getActiveZone();

    if (game.shakeTimer > 0) game.shakeTimer--;

    // Live Branching RPG Mission / Work Shift Countdown Timer (Timeout triggers FAILURE & Story Branch!)
    if (game.rpg && game.rpg.activeContract) {
      game.rpg.activeContract.timerTicks--;
      if (game.rpg.activeContract.timerTicks <= 0) {
        resolveActiveRpgMission(false, "timeout");
      }
    }

    if (game.bannerTimer > 0) game.bannerTimer--;
    if (game.fountainCooldown > 0) game.fountainCooldown--;
    if (game.warnCooldown > 0) game.warnCooldown--;
    if (game.transitionAlpha > 0) game.transitionAlpha = Math.max(0, game.transitionAlpha - 0.045);
    if (p.comboWindowTimer > 0) p.comboWindowTimer--;
    if (p.dropThroughTimer > 0) p.dropThroughTimer--;
    if ((p.vPortalCooldown || 0) > 0) p.vPortalCooldown--;
    if (p.tankRecoil > 0) p.tankRecoil--;
    if (p.tankCannonCd > 0) p.tankCannonCd--;
    if (p.tankMgCd > 0) p.tankMgCd--;

    // Smoothly animate opened Gotthard Bunker Hydraulic Blast Doors & Tank Turret Pitch!
    if (zone.isBunkerZone && game.story && game.story.specialOps && game.story.specialOps.bunker) {
      const bOp = game.story.specialOps.bunker;
      if (!game.bunkerGateAnims) game.bunkerGateAnims = { gate1: 0, gate2: 0 };
      if (bOp.gate1Open && game.bunkerGateAnims.gate1 < 1) {
        game.bunkerGateAnims.gate1 = Math.min(1, game.bunkerGateAnims.gate1 + 0.045);
      }
      if (bOp.gate2Open && game.bunkerGateAnims.gate2 < 1) {
        game.bunkerGateAnims.gate2 = Math.min(1, game.bunkerGateAnims.gate2 + 0.045);
      }
    }
    if (p.inTank && game.mouse && game.mouse.active) {
      const mWorldX = game.mouse.screenX + game.camX;
      const dxM = (mWorldX - p.x) * (p.facing || 1);
      const dyM = game.mouse.screenY - (p.z - 55);
      if (dxM > 15) {
        const tgtP = Math.max(-0.42, Math.min(0.18, Math.atan2(dyM, Math.max(50, dxM))));
        p.tankBarrelPitch = (p.tankBarrelPitch || 0) + (tgtP - (p.tankBarrelPitch || 0)) * 0.25;
      }
    }

    // Advance Dynamic Day/Evening/Night Clock (~1 in-game minute every 7 ticks) & Periodic Weather Shift!
    game.clockTick = (game.clockTick || 0) + 1;
    if (game.clockTick >= 7) {
      game.clockTick = 0;
      advanceWorldMinutes(1, true);
    }
    if (game.weatherTimer > 0) {
      game.weatherTimer--;
      if (game.weatherTimer === 0 && zone.theme !== "hallenbad" && zone.theme !== "prime_interior") {
        game.weather = rollZoneWeather ? rollZoneWeather(zone) : "sunny";
        game.weatherTimer = 2100 + Math.floor(Math.random() * 900);
      }
    }

    p._floorEnemiesLeft = game.enemies.filter((e) => e.state !== "ko" && !e.inWater).length;
    p._foxStep = game.story.foxStep;

    // Tick Hero MP/HP Regen, Passives, Skill Cooldowns & All 16 Lv.6 Ultimates!
    const hSkills = p.heroSkills || HERO_SKILLS;
    for (const sk of hSkills) {
      const k = sk.kind || sk.id;
      if ((p.skillCds[k] || 0) > 0) p.skillCds[k]--;
    }
    if (p.evasionBuffTimer > 0) p.evasionBuffTimer--;
    if (p.invulnShieldTimer > 0) p.invulnShieldTimer--;
    if (p.windWalkTimer > 0) p.windWalkTimer--;
    if (p.frostArmorTimer > 0) p.frostArmorTimer--;
    if (p.searingTimer > 0) p.searingTimer--;
    if (p.roarTimer > 0) p.roarTimer--;
    if (p.reincarnationCd > 0) p.reincarnationCd--;
    if (p.demonTimer > 0) p.demonTimer--;
    if (p.immolationTimer > 0) {
      p.immolationTimer--;
      if (p.immolationTimer % 28 === 0) {
        const immDmg = 16 + p.level * 4;
        for (const e of game.enemies) {
          if (e.state !== "ko" && Math.abs(e.x - p.x) <= 155 && Math.abs(e.z - p.z) <= 85) {
            damageEnemy(e, computePlayerScaledDamage(immDmg, e), Math.sign(e.x - p.x || 1) * 6, false);
          }
        }
      }
    }

    if (p.ultTimer > 0) {
      p.ultTimer--;
      // Periodic AoE / Heal pulses for Sustained Mythic Ultimates!
      if (p.ultTimer % 28 === 0) {
        const uk = p.ultKind;
        const pulseDmg = 18 + p.level * 5;
        if (uk === "ult_bladestorm") {
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - p.x) <= 155 && Math.abs(e.z - p.z) <= 85) {
              damageEnemy(e, computePlayerScaledDamage(pulseDmg, e), Math.sign(e.x - p.x || 1) * 7, false);
            }
          }
        } else if (uk === "ult_starfall" || uk === "ult_archmage" || uk === "ult_earthquake") {
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - p.x) <= 520) {
              if (uk === "ult_starfall" || uk === "ult_archmage") {
                game.spellBeams.push({
                  x1: e.x - 28,
                  y1: 42,
                  x2: e.x,
                  y2: e.z - (e.y || 0) - 34,
                  color: uk === "ult_starfall" ? "#e0f2fe" : "#38bdf8",
                  timer: 14
                });
              }
              addHitSparks(e.x - game.camX, e.z - 80, uk === "ult_starfall" ? "#e0f2fe" : "#38bdf8", 7);
              damageEnemy(e, computePlayerScaledDamage(pulseDmg, e), 0, uk === "ult_earthquake");
            }
          }
        } else if (uk === "ult_death_decay") {
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - p.x) <= 520) {
              const pctDmg = Math.max(12, Math.round(e.maxHp * 0.075));
              addHitSparks(e.x - game.camX, e.z - 40, "#dc2626", 6);
              damageEnemy(e, pctDmg, 0, false);
            }
          }
        } else if (uk === "ult_locust" || uk === "ult_voodoo") {
          let bites = 0;
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - p.x) <= 340) {
              bites++;
              if (uk === "ult_voodoo") {
                game.spellBeams.push({
                  x1: p.x,
                  y1: p.z - (p.y || 0) - 48,
                  x2: e.x,
                  y2: e.z - (e.y || 0) - 38,
                  color: "#a855f7",
                  timer: 12
                });
              }
              damageEnemy(e, computePlayerScaledDamage(pulseDmg * 0.85, e), 0, false);
            }
          }
          if (uk === "ult_locust") p.hp = Math.min(p.maxHp, p.hp + 6 + bites * 5);
        } else if (uk === "ult_tranquility" || uk === "ult_resurrection") {
          p.hp = Math.min(p.maxHp, p.hp + 14);
          addHitSparks(p.x - game.camX, p.z - 64, uk === "ult_resurrection" ? "#fde047" : "#4ade80", 6);
          if (uk === "ult_resurrection") {
            for (const e of game.enemies) {
              if (e.state !== "ko" && Math.abs(e.x - p.x) <= 380) {
                game.spellZones.push({ id: uidCounter++, kind: "holy_pillar", x: e.x, z: e.z, radius: 55, damage: 0, timer: 18, tickCd: 999 });
                damageEnemy(e, computePlayerScaledDamage(pulseDmg * 0.85, e), 0, false);
              }
            }
          }
        }
      }
      if (p.ultTimer === 0) p.ultKind = null;
    }

    // Brilliance Aura (3.2x), Aargau Hydro-Core (2.6x) & Unholy Aura (Automatic HP Regen)!
    const mpRegenRate = hasUnlockedPassive(p, "brilliance") ? 3.2 : hasUnlockedPassive(p, "hydro_core") ? 2.6 : 1;
    p.mpRegenTick = (p.mpRegenTick || 0) + mpRegenRate;
    if (p.mpRegenTick >= 70) {
      p.mpRegenTick = 0;
      p.mp = Math.min(p.maxMp, p.mp + 1);
    }
    if (hasUnlockedPassive(p, "unholy")) {
      p.hpRegenTick = (p.hpRegenTick || 0) + 1;
      if (p.hpRegenTick >= 80) {
        p.hpRegenTick = 0;
        p.hp = Math.min(p.maxHp, p.hp + 2);
      }
    }
    // Aargau Three-Star Orbiting Shield & Thurgau Orchard Haste Timers!
    if ((p.orchardHasteTimer || 0) > 0) p.orchardHasteTimer--;
    if ((p.starlightShieldTimer || 0) > 0) {
      p.starlightShieldTimer--;
      if (p.starlightShieldTimer % 28 === 0) {
        for (const e of game.enemies) {
          if (e.state !== "ko" && Math.hypot(e.x - p.x, (e.z - p.z) * 1.25) <= 125) {
            damageEnemy(e, computePlayerScaledDamage(14 + p.level * 3, e), Math.sign(e.x - p.x || 1) * 5, false);
          }
        }
      }
    }

    // Tick Player CC Timers (from Enemy Hero Skills & Bad-Luck Mystery Boxes!) & Cleanse on Shield/Blink/Ult
    if (p.ccImmuneTimer > 0) p.ccImmuneTimer--;
    if (p.invulnShieldTimer > 0 || p.evasionBuffTimer > 0 || p.ultTimer > 0 || p.demonTimer > 0 || (p.inTank && (p.tankHp || 0) > 0)) {
      p.stunTimer = 0;
      p.dizzyTimer = 0;
      p.poisonTimer = 0;
      p.rootTimer = 0;
      p.slowTimer = 0;
    } else {
      const mashBreak =
        (p.stunTimer > 0 || p.rootTimer > 0 || p.dizzyTimer > 0) &&
        (justPressed["Space"] ||
          justPressed["KeyJ"] ||
          justPressed["KeyK"] ||
          justPressed["KeyA"] ||
          justPressed["KeyD"] ||
          justPressed["ArrowLeft"] ||
          justPressed["ArrowRight"]);
      if (mashBreak) {
        const hadLock = p.stunTimer > 0 || p.rootTimer > 0;
        p.stunTimer = Math.max(0, (p.stunTimer || 0) - 14);
        p.rootTimer = Math.max(0, (p.rootTimer || 0) - 14);
        p.dizzyTimer = Math.max(0, (p.dizzyTimer || 0) - 14);
        if (hadLock && p.stunTimer === 0 && p.rootTimer === 0) {
          addHitSparks(p.x - game.camX, p.z - (p.y || 0) - 48, "#fde047", 8);
          addFloatText("⚡ SHAKE FREE!", p.x - game.camX, p.z - (p.y || 0) - 96, "#4ade80");
        }
      }
      if (p.stunTimer > 0) p.stunTimer--;
      if (p.dizzyTimer > 0) p.dizzyTimer--;
      if (p.rootTimer > 0) p.rootTimer--;
      if (p.slowTimer > 0) p.slowTimer--;
      if (p.poisonTimer > 0) {
        p.poisonTimer--;
        p.poisonDotTick = (p.poisonDotTick || 55) - 1;
        if (p.poisonDotTick <= 0) {
          p.poisonDotTick = 55;
          if (p.inRobot && (p.robotHp || 0) > 0) {
            // Sealed Swiss Robotics Cockpit protects pilot's biological HP from poison!
            p.poisonTimer = 0;
          } else if (p.hp > 1) {
            p.hp = Math.max(1, p.hp - 2);
            addFloatText("-2 ☠", p.x - game.camX, p.z - p.y - 78, "#4ade80");
          }
        }
      }
    }

    // 10-SECOND (600-TICK) HERO RESURRECTION CEREMONY PROGRESSION (Blocks skills, modals & movement until reborn)!
    if ((p.resurrectTimer || 0) > 0) {
      game.skillTarget = null;
      p.resurrectTimer--;
      const maxT = p.resurrectMaxTimer || 600;
      const progress = Math.max(0, Math.min(1, 1 - p.resurrectTimer / maxT));
      const baseFloor = p.supportY || 0;

      // Live HP & MP recharge across the 10-second Altar ritual
      p.hp = Math.max(1, Math.min(p.maxHp, Math.round(p.maxHp * progress)));
      p.mp = Math.min(p.maxMp, Math.round(p.maxMp * progress));
      p.vx = 0;
      p.vz = 0;
      p.vy = 0;

      // 3-Stage Choreography: Fallen (0-3s) -> Celestial Levitation (3-8.2s) -> Heroic Rebirth Landing (8.2-10s)
      if (progress < 0.30) {
        p.state = "down";
        p.y = baseFloor;
      } else if (progress < 0.82) {
        p.state = "idle";
        const lift = Math.sin(((progress - 0.30) / 0.52) * Math.PI);
        p.y = baseFloor + Math.round(lift * 46);
      } else {
        p.state = progress > 0.90 ? "punch" : "idle";
        p.y = baseFloor + Math.max(0, Math.round((1 - (progress - 0.82) / 0.18) * 14));
      }

      if (p.resurrectTimer > 0 && p.resurrectTimer % 90 === 0) {
        if (audio.sfxResurrectPulse) audio.sfxResurrectPulse(Math.floor(progress * 6));
        addHitSparks(p.x - game.camX, p.z - p.y - 36, "#fde047", 10);
      }

      // Keep enemies respectfully outside the Altar sanctuary while resurrecting
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        e.facing = p.x >= e.x ? 1 : -1;
        const dx = e.x - p.x;
        if (Math.abs(dx) < 165) {
          e.x = Math.max(85, Math.min(zone.width - 85, e.x + (dx >= 0 ? 1 : -1) * 2.5));
          e.state = "walk";
        } else {
          e.state = "idle";
        }
      }

      for (let wi = game.groundWaves.length - 1; wi >= 0; wi--) {
        const gw = game.groundWaves[wi];
        gw.life--;
        gw.radius += (gw.maxRadius - 18) / gw.maxLife;
        if (gw.life <= 0) game.groundWaves.splice(wi, 1);
      }
      for (let i = game.particles.length - 1; i >= 0; i--) {
        const pt = game.particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        if (--pt.timer <= 0) game.particles.splice(i, 1);
      }
      for (let i = game.bubbles.length - 1; i >= 0; i--) {
        if (--game.bubbles[i].timer <= 0) game.bubbles.splice(i, 1);
      }
      for (let i = game.floatTexts.length - 1; i >= 0; i--) {
        const ft = game.floatTexts[i];
        ft.y += ft.vy;
        if (--ft.timer <= 0) game.floatTexts.splice(i, 1);
      }

      // Ceremony Complete at 10.0s -> Full 100% HP/MP + Golden Rebirth Shockwave!
      if (p.resurrectTimer === 0) {
        p.hp = p.maxHp;
        p.mp = p.maxMp;
        p.y = baseFloor;
        p.state = "idle";
        p.invulnTimer = 150;
        p.invulnShieldTimer = Math.max(p.invulnShieldTimer || 0, 120);
        if (audio.sfxResurrectComplete) audio.sfxResurrectComplete();
        else audio.sfxMetamorphosis();
        triggerImpact(2, 10, 5);
        game.groundWaves.push({ x: p.x, z: p.z, radius: 22, maxRadius: 235, life: 24, maxLife: 24, isPlayerWave: true });
        addHitSparks(p.x - game.camX, p.z - p.y - 48, "#fde047", 24);
        addFloatText(t("resurrectCompleteToast"), p.x - game.camX, p.z - p.y - 84, "#4ade80");
        for (const e of game.enemies) {
          if (e.state !== "ko" && Math.abs(e.x - p.x) <= 235) {
            const kDir = e.x >= p.x ? 1 : -1;
            e.vx = kDir * 10;
            e.stunTimer = Math.max(e.stunTimer || 0, 75);
          }
        }
      }
      return;
    }

    // Cast / Aim Mythic Hero Abilities [1..4] (Left-Click on map confirms targeted skills; [ESC / RMB] cancels)!
    if (game.skillTarget && justPressed["Escape"]) {
      cancelSkillTargeting(true);
      return;
    }
    if (justPressed["Digit1"]) triggerSkillSlot(0);
    if (justPressed["Digit2"]) triggerSkillSlot(1);
    if (justPressed["Digit3"]) triggerSkillSlot(2);
    if (justPressed["Digit4"]) triggerSkillSlot(3);

    if (justPressed["KeyB"] || justPressed["KeyN"]) {
      toggleOverlayModal("dossier");
      return;
    }

    if (justPressed["KeyC"]) {
      toggleOverlayModal("cantons");
      return;
    }

    if (justPressed["Tab"] || justPressed["KeyI"]) {
      toggleOverlayModal("stats");
      return;
    }

    // Travel is ONLY possible by physically walking to a Station / Stop / Helipad and pressing [E]!
    if (justPressed["KeyT"]) {
      audio.sfxError();
      addBubble(t("needEnterStation"), p, 95);
      return;
    }

    // [F] Shortcut: Enter / Exit Piloted Zürich Robot!
    if (justPressed["KeyF"]) {
      toggleEnterExitRobot();
    }
    // [Y] Shortcut: Cycle / Wear / Take Off Swiss Watch (+14% to +38% Move Speed)!
    if (justPressed["KeyY"]) {
      toggleOrCycleSwissWatch();
    }
    // [V] Shortcut: Rent / Switch PubliBike or Swiss E-Scooter at Dock (or Leave away from Dock)!
    if (justPressed["KeyV"]) {
      toggleStreetMicromobility();
    }
    // [G] Shortcut: Immediately Leave / Re-Mount PubliBike or Swiss E-Scooter Anywhere!
    if (justPressed["KeyG"]) {
      toggleLeaveEnterMicroRide();
    }
    // [P] Shortcut: Mount / Unmount Swiss Paraglider Wing Anywhere (persists on streets)!
    if (justPressed["KeyP"]) {
      toggleParaglideMount();
    }
    // [H] / [O] Shortcut: Mount / Switch / Unmount Hydro-Flyboard & Swiss Swimsuit (persists on streets)!
    if (justPressed["KeyH"]) {
      toggleWaterGearMount(null);
    } else if (justPressed["KeyO"]) {
      toggleWaterGearMount("swim");
    }
    if (p.microRide && p.microTimer > 0) {
      p.microTimer--;
      if (p.microTimer <= 0 || p.inWater || p.inRobot || p.inFighterJet) {
        p.microRide = null;
        p.microTimer = 0;
        p.microHp = 0;
        p.microMaxHp = 0;
        addFloatText(t("microExpiredToast"), p.x - game.camX, p.z - 108, "#fde047");
      }
    }

    if (justPressed["KeyU"]) useTakeawayBag();

    const nearNPC = findNearbyStoryNPC();
    const nearFox = findNearbyFoxtrailPost();
    const nearElev = findNearbyElevator();
    const nearDoor = findNearbyDoor();
    const nearTransit = findNearbyTransitStop();
    const nearMicroDock = findNearbyMicroDock();
    const nearFountain = findNearbyFountain();
    const nearLadder = findNearbyLadder();
    const nearVPortal = findNearbyVerticalPortal();

    // Open Rooftop Treasure Chest or Ground/Platform ? Mystery Box via [E]!
    for (const ch of game.chests) {
      if (!ch.opened && Math.abs(p.x - ch.x) <= 58 && Math.abs(p.z - ch.z) <= 42 && Math.abs(p.y - (ch.y || 0)) <= 24) {
        if (justPressed["KeyE"] || justPressed["Enter"]) {
          openTreasureChest(ch);
          return;
        }
      }
    }
    for (const mb of game.mysteryBoxes) {
      if (!mb.opened && Math.abs(p.x - mb.x) <= 56 && Math.abs(p.z - mb.z) <= 42 && Math.abs(p.y - (mb.y || 0)) <= 36) {
        if (justPressed["KeyE"] || justPressed["Enter"]) {
          triggerMysteryBox(mb);
          return;
        }
      }
    }

    // Grab Ladder with pure [W / ↑] (never accidentally glues you while walking diagonally W+A/W+D!) or [S / ↓] at top of catwalk!
    const pressingHorizontal = Boolean(keys["ArrowLeft"] || keys["KeyA"] || keys["ArrowRight"] || keys["KeyD"]);
    if (!p.onLadder && nearLadder && (p.vPortalCooldown || 0) <= 0 && p.stunTimer <= 0 && p.rootTimer <= 0) {
      const alignedWithLadder = Math.abs(p.x - nearLadder.x) <= 28;
      const wantUp =
        (keys["ArrowUp"] || keys["KeyW"]) &&
        !pressingHorizontal &&
        alignedWithLadder &&
        p.y < nearLadder.topY - 6 &&
        !nearDoor &&
        !nearTransit &&
        !nearElev &&
        !nearFox;
      const wantDown =
        nearLadder.targetLevel === undefined &&
        (keys["ArrowDown"] || keys["KeyS"]) &&
        !pressingHorizontal &&
        alignedWithLadder &&
        Math.abs(p.y - nearLadder.topY) <= 12;
      if (wantUp || wantDown) {
        p.onLadder = true;
        p.activeLadder = nearLadder;
        p.x = nearLadder.x;
        p.z = nearLadder.z;
        if (wantDown) p.y = nearLadder.topY - 4;
        p.vx = 0;
        p.vz = 0;
        p.vy = 0;
        p.state = "walk";
        audio.sfxLadderStep();
      }
    }

    // Explicit [E] / [Enter] interaction — walking UP with [W / ↑] never accidentally sucks you into shops or stations!
    const interactPressed = !p.onLadder && (justPressed["KeyE"] || justPressed["Enter"]);

    // 0a. VERTICAL SCENE PORTALS (CLIMB UP LADDER/STAIRS TO UPPER FLOOR OR DESCEND STAIRS/MANHOLE TO UNDERGROUND)!
    if (!p.onLadder && nearVPortal && p.stunTimer <= 0 && p.rootTimer <= 0) {
      const canAutoDir = (p.vPortalCooldown || 0) <= 0;
      const centeredOnPortal = Math.abs(p.x - nearVPortal.x) <= 32 && Math.abs(p.z - nearVPortal.z) <= 22;
      const wantStairsUp =
        nearVPortal.dir === "up" &&
        nearVPortal.style === "stairs" &&
        !nearDoor &&
        !nearTransit &&
        !nearElev &&
        !nearFox &&
        (interactPressed || (canAutoDir && centeredOnPortal && (justPressed["ArrowUp"] || justPressed["KeyW"])));
      const wantLadderUpByE = nearVPortal.dir === "up" && nearVPortal.style === "ladder" && interactPressed;
      const wantGoDown =
        nearVPortal.dir === "down" &&
        (interactPressed || (canAutoDir && centeredOnPortal && (justPressed["ArrowDown"] || justPressed["KeyS"])));
      if (wantStairsUp || wantLadderUpByE || wantGoDown) {
        startVerticalPortalTransition(nearVPortal);
        return;
      }
    }

    // 0b. 26-CANTON SWISS CONFEDERATION MISSION POST ([E]) — Street level only!
    const currCantonCode = !zone.isSubScene && getZoneCantonCode ? getZoneCantonCode(zone) : null;
    const currCantonPostX = currCantonCode && getCantonPostX ? getCantonPostX(zone) : null;
    if (currCantonCode && currCantonPostX !== null && Math.abs(p.x - currCantonPostX) <= 78 && interactPressed) {
      if (game.completedCantons.has(currCantonCode)) {
        game.mode = "cantons";
        if (btnCantons) btnCantons.classList.add("active");
        audio.sfxCursor();
        return;
      }
      const guardsNearPost = game.enemies.some(
        (e) => e.state !== "ko" && !e.inWater && Math.abs(e.x - currCantonPostX) <= 250
      );
      if (guardsNearPost) {
        audio.sfxError();
        addBubble(t("cantonPostGuardWarn", { code: currCantonCode }), p, 85);
        return;
      }
      completeCantonMission(currCantonCode);
      return;
    }

    // 0c. FREE SWISS AIR FORCE FIGHTER JET HANGAR BOARDING ([E]) AT MEIRINGEN AIR BASE!
    if (zone.isAirBaseZone && !p.inFighterJet && !nearTransit && Math.abs(p.x - 515) <= 135 && interactPressed) {
      boardFreeFighterJet();
      return;
    }

    // 0d. 🛡️ SWISS PANZER 87 TANK BOARDING & REACTOR CONSOLE OVERRIDE ([E]) AT KKW LEIBSTADT NUCLEAR PLANT!
    if (zone.isNuclearPlantZone && interactPressed && !nearTransit) {
      const tankX = p.parkedTank && p.parkedTank.zoneId === game.zoneIndex ? p.parkedTank.x : zone.tankDepotX || 600;
      if (!p.inTank && (Math.abs(p.x - tankX) <= 155 || Math.abs(p.x - (zone.tankDepotX || 600)) <= 155)) {
        boardSwissTank(Math.abs(p.x - (zone.tankDepotX || 600)) <= 155);
        return;
      }
      const nucOp = game.story && game.story.specialOps ? game.story.specialOps.nuclear : null;
      const consoles = zone.nuclearConsoles || [];
      for (const con of consoles) {
        if (Math.abs(p.x - con.x) <= 118) {
          if (nucOp && (nucOp.completed || nucOp.consolesSecured.has(con.id))) {
            addBubble(`✅ ${con.label} ALREADY SECURED!`, p, 70);
            audio.sfxCursor();
            return;
          }
          const nearHostiles = game.enemies.some((e) => e.state !== "ko" && Math.abs(e.x - con.x) <= 230);
          if (nearHostiles) {
            audio.sfxError();
            addBubble("⚠️ CLEAR NEARBY TERRORISTS / TANKS BEFORE OVERRIDING CONSOLE!", p, 95);
            return;
          }
          if (nucOp) {
            nucOp.consolesSecured.add(con.id);
            p.chf += 100;
            if (audio.sfxConsoleHack) audio.sfxConsoleHack();
            else audio.sfxMissionComplete();
            addHitSparks(con.x - game.camX, 410, "#4ade80", 16);
            addFloatText(
              `☢️✅ ${con.label} SECURED (${nucOp.consolesSecured.size}/3)! +CHF 100!`,
              con.x - game.camX,
              340,
              "#4ade80"
            );
            if (!checkCompleteNuclearOp()) {
              if (nucOp.tanksDestroyed < nucOp.tanksRequired) {
                addBubble(`CONSOLE OK! DESTROY REMAINING TERRORIST TANKS (${nucOp.tanksDestroyed}/${nucOp.tanksRequired})!`, p, 95);
              } else if (!nucOp.bossDefeated) {
                addBubble("CONSOLE OK! DEFEAT COMMANDER KRYPTON!", p, 95);
              }
            }
          }
          return;
        }
      }
    }

    // 0e. 🏔️ GOTTHARD ALPINE BUNKER: BLAST DOOR OVERRIDE & REDOUBT COMMAND TERMINAL ([E])!
    if (zone.isBunkerZone && interactPressed && !nearTransit) {
      const bOp = game.story && game.story.specialOps ? game.story.specialOps.bunker : null;
      const gates = zone.bunkerGates || [];
      for (const gt of gates) {
        if (Math.abs(p.x - gt.consoleX) <= 105) {
          const isOpen = Boolean(bOp && (gt.id === "gate1" ? bOp.gate1Open : bOp.gate2Open));
          if (isOpen) {
            addBubble(`🔓 ${gt.label} ALREADY OPEN!`, p, 65);
            audio.sfxCursor();
            return;
          }
          const chamberEnemiesLeft = game.enemies.some(
            (e) => e.state !== "ko" && (e.bunkerChamber === gt.chamber || e.x < gt.x)
          );
          if (chamberEnemiesLeft) {
            audio.sfxError();
            addBubble(`⚠️ CLEAR ALL CHAMBER ${gt.chamber} TERRORISTS & TURRETS FIRST!`, p, 95);
            return;
          }
          if (bOp) {
            if (gt.id === "gate1") bOp.gate1Open = true;
            else bOp.gate2Open = true;
            if (audio.sfxBlastDoor) audio.sfxBlastDoor();
            else audio.sfxDoor();
            triggerImpact(2, 12, 5);
            addHitSparks(gt.x - game.camX, 380, "#fde047", 18);
            addFloatText(`🔓 ${gt.label} BREACHED! ADVANCE ►`, gt.x - game.camX, 300, "#4ade80");
            addBubble(`BLAST DOOR #${gt.chamber} OPEN! MOVING IN!`, p, 85);
          }
          return;
        }
      }
      const termX = zone.bunkerTerminalX || 2620;
      if (Math.abs(p.x - termX) <= 120) {
        if (bOp && bOp.completed) {
          addBubble("✅ GOTTHARD REDOUBT BUNKER SECURED!", p, 70);
          audio.sfxCursor();
          return;
        }
        const vaultEnemiesLeft = game.enemies.some((e) => e.state !== "ko" && e.x > 1980);
        if (vaultEnemiesLeft) {
          audio.sfxError();
          addBubble("⚠️ DEFEAT IRON KOMMANDANT & VAULT GUARDS FIRST!", p, 95);
          return;
        }
        if (bOp) {
          bOp.bossDefeated = true;
          bOp.terminalSecured = true;
          bOp.completed = true;
          p.chf += 900;
          p.stats.defense += 15;
          p.hp = p.maxHp;
          p.mp = p.maxMp;
          grantPlayerLevelUp(1);
          if (!game.completedCantons.has("UR")) {
            completeCantonMission("UR");
          }
          if (audio.sfxConsoleHack) audio.sfxConsoleHack();
          audio.sfxMissionComplete();
          audio.speakText("Gotthard Alpine Fortress Bunker reclaimed! Schweizer Réduit secure!", "de-CH", "de-DE");
          addHitSparks(termX - game.camX, 390, "#4ade80", 24);
          addBubble("🏔️✅ GOTTHARD BUNKER RECLAIMED! +CHF 900 • +1 LV • +15 DEF!", p, 145);
          addFloatText("🏆 OP REDUIT COMPLETE! +CHF 900 • +15 DEF • UR SECURED!", VIEW_W / 2, 180, "#4ade80");
        }
        return;
      }
    }

    // 0f. ⚛️ CERN OP ANTIMATTER: LHC CONTAINMENT CONSOLE ([E]) IN ZONE 14 (Street level)!
    if (!zone.isSubScene && zone.id === 14 && interactPressed && !nearTransit && Math.abs(p.x - 1580) <= 115) {
      const cOp = game.story && game.story.specialOps ? game.story.specialOps.cern : null;
      if (cOp && cOp.completed) {
        addBubble("✅ CERN LHC ANTIMATTER VAULT ALREADY LOCKED!", p, 70);
        audio.sfxCursor();
        return;
      }
      const nearRaiders = game.enemies.some((e) => e.state !== "ko" && Math.abs(e.x - 1580) <= 280);
      if (nearRaiders) {
        audio.sfxError();
        addBubble("⚠️ DEFEAT TERRORIST RAIDERS NEAR THE LHC CONSOLE FIRST!", p, 95);
        return;
      }
      if (cOp) {
        cOp.consoleSecured = true;
        cOp.completed = true;
        p.chf += 700;
        p.maxMp += 25;
        p.mp = p.maxMp;
        p.hp = p.maxHp;
        grantPlayerLevelUp(1);
        if (!game.completedCantons.has("GE")) {
          completeCantonMission("GE");
        }
        if (audio.sfxConsoleHack) audio.sfxConsoleHack();
        audio.sfxMissionComplete();
        addHitSparks(1580 - game.camX, 400, "#4ade80", 22);
        addBubble("⚛️✅ CERN LHC VAULT LOCKED! +CHF 700 • +1 LV • +25 MAX MP!", p, 145);
        addFloatText("🏆 OP ANTIMATTER COMPLETE! +CHF 700 • +25 MAX MP!", VIEW_W / 2, 180, "#4ade80");
      }
      return;
    }

    // 1. Story NPC Interaction (Roger Federer in Basel, Heidi in Maienfeld, Ambassador Keller at HB, or Agent Céline at ZRH!)
    if (nearNPC && (justPressed["KeyE"] || justPressed["Enter"])) {
      if (nearNPC.id === "roger_federer") {
        const firstTime = triggerFedererMissionBlessing();
        if (firstTime) {
          addBubble(t("federerMetBubble"), p, 130);
          addFloatText("🎾 FEDERER BLESSING: +CHF 520 • +1 LV • ⌚ +20% SPD!", p.x - game.camX, p.z - 125, "#fde047");
        } else {
          addBubble("🎾 ALLEZ ROGER! FULL HP & MP + RALLY ALLY READY!", p, 100);
        }
        return;
      }
      if (nearNPC.id === "heidi_alp") {
        if (!game.story.heidiDone) {
          game.story.heidiDone = true;
          p.chf += 480;
          p.hp = p.maxHp;
          p.mp = p.maxMp;
          grantPlayerLevelUp(1);
          audio.sfxMissionComplete();
          audio.speakText("Grüezi! Ich bi d'Heidi vom Heididorf Maienfeld! Da isch eusi Edelwiiss-Charte vom Alpöhi!", "de-CH", "de-DE");
          addBubble(t("heidiMetBubble"), p, 125);
        } else {
          p.hp = p.maxHp;
          p.mp = p.maxMp;
          audio.sfxBuyEat();
          audio.speakText("Hoi zäme! Schwänli und de Alpöhi wünsched dir vil Glück!", "de-CH", "de-DE");
          addBubble("🌼 HEIDI & SCHWÄNLI: FULL HP & MP RESTORED!", p, 95);
        }
        return;
      }
      if (nearNPC.id === "dr_maya_lin") {
        p.hp = p.maxHp;
        p.mp = p.maxMp;
        if (!p.mayaBriefed) {
          p.mayaBriefed = true;
          p.chf += 150;
          audio.sfxMissionComplete();
          audio.speakText("Welcome to Cerebral Valley! Enter our Frontier AI Lab HQ to secure the 100K-GPU weights!", "en-US", "en");
          addBubble("🧠 DR. MAYA LIN (+CHF 150 GRANT): ENTER FRONTIER AI LAB HQ [E]!", p, 125);
        } else {
          audio.sfxBuyEat();
          addBubble("🧠 DR. MAYA LIN: FULL HP/MP! SECURE AI LAB -> SOMA -> a16z -> GPU FORGE!", p, 110);
        }
        return;
      }
      if (nearNPC.id === "a16z_partners") {
        p.hp = p.maxHp;
        p.mp = p.maxMp;
        audio.sfxCursor();
        audio.speakText("Welcome to Sand Hill Road and Andreessen Horowitz! Enter our Venture Salon to pitch Series A or angel invest!", "en-US", "en");
        addBubble("💎 MARC & BEN (a16z): ENTER SAND HILL SALON [E] FOR SERIES A & ANGEL DEALS!", p, 125);
        return;
      }
      if (nearNPC.id === "agent_celine" && !p.zrhCourierMet) {
        p.zrhCourierMet = true;
        p.chf += 350;
        grantPlayerLevelUp(1);
        audio.sfxMissionComplete();
        audio.speakText("Merci Agent! Here is CHF 350 for your international operations!", "fr-CH", "fr-FR");
        addBubble("AGENT CÉLINE BONUS: +CHF 350 & +1 SKILL LV!", p, 115);
      } else {
        game.mode = "dossier";
        btnMission.classList.add("active");
        audio.sfxCursor();
      }
      return;
    }

    // 1b. 🦊 ZÜRICH FOXTRAIL CLUE POST INTERACTION!
    if (nearFox && interactPressed) {
      if (game.story.foxStep >= nearFox.id) {
        addBubble(`FOXTRAIL POST ${nearFox.id} ALREADY SOLVED!`, p, 65);
        audio.sfxCursor();
      } else if (nearFox.id > game.story.foxStep + 1) {
        addBubble(`SOLVE FOXTRAIL POST ${game.story.foxStep + 1} FIRST!`, p, 80);
        audio.sfxError();
      } else {
        game.story.foxStep = nearFox.id;
        audio.sfxMissionComplete();
        addFloatText(locText(FOXTRAIL_CLUES[nearFox.id]), p.x - game.camX, p.z - 135, "#fde047");
        if (nearFox.id === 1) {
          p.chf += 45;
          addBubble("CLUE 1 (+CHF 45): TAKE TRAM 6 TO ZOO ZÜRICH!", p, 110);
        } else if (nearFox.id === 2) {
          p.chf += 65;
          addBubble("CLUE 2 (+CHF 65): TAKE SZU S10 FROM HB TO UETLIBERG!", p, 110);
        } else if (nearFox.id === 3) {
          // Foxtrail Complete -> Liberates Canton ZH & Advances to Chapter 2 (+CHF 250 Stipend)!
          completeCantonMission("ZH");
          advanceStoryChapter(2, 250, 1);
        }
      }
      return;
    }

    // 2. Prime Tower Elevator Interaction (Sliding Doors Open -> Walk In)!
    if (nearElev && interactPressed) {
      const enemiesLeft = game.enemies.filter((e) => e.state !== "ko").length;
      if (nearElev.requireClear && enemiesLeft > 0) {
        startElevatorRide(nearElev);
      } else {
        startPortalEnter("elevator", nearElev.x, `FL. ${nearElev.floorLabel}`, () => startElevatorRide(nearElev));
      }
      return;
    }

    // 3. Shop / Building Doorway (Double Doors Open -> Walk In)!
    if (nearDoor && interactPressed) {
      startPortalEnter("shop", nearDoor.x, nearDoor.label, () => enterShop(nearDoor.shopId));
      return;
    }

    // 4. Physical Station / Tram Stop / Gondola / Airport Gate / Rega Helipad Entry [E] (Doors Open -> Walk In)!
    if (nearTransit && interactPressed) {
      const directTarget =
        nearTransit.directTargetZone !== undefined
          ? nearTransit.directTargetZone
          : nearTransit.directSBBZone !== undefined
          ? nearTransit.directSBBZone
          : nearTransit.directTaxiZone !== undefined
          ? nearTransit.directTaxiZone
          : null;
      startPortalEnter("station", nearTransit.x, nearTransit.label, () =>
        openTransitBoard(nearTransit.mode, directTarget, nearTransit.mode)
      );
      return;
    }

    // 4b. 🚲🛴 Swiss PubliBike & E-Scooter Short-Distance Station [E]!
    if (nearMicroDock && interactPressed) {
      openTransitBoard("publibike", null, "micromobility");
      return;
    }

    if (nearFountain && justPressed["KeyE"] && game.fountainCooldown <= 0) {
      game.fountainCooldown = 180;
      p.hp = Math.min(p.maxHp, p.hp + 18);
      p.mp = Math.min(p.maxMp, p.mp + 24);
      audio.sfxBuyEat();
      addBubble("FRESH SWISS FOUNTAIN WATER!", p, 55);
      addFloatText("+18 HP / +24 MP", p.x - game.camX, p.z - 115, "#7dd3fc");
    }

    if (p.invulnTimer > 0) {
      p.invulnTimer--;
      p.blinkHide = Math.floor(p.invulnTimer / 3) % 2 === 1;
    } else {
      p.blinkHide = false;
    }

    // Safety Guards: Never leave a living hero stuck in stale action/ladder/plungeslam states!
    if (p.onLadder && !p.activeLadder) {
      p.onLadder = false;
    }
    if ((p.resurrectTimer || 0) <= 0 && p.hp > 0 && p.state === "down") {
      p.state = "idle";
      p.stateTimer = 0;
    }
    if (
      p.state === "plungeslam" &&
      (p.isHydroflying || p.isParagliding || p.inFighterJet || p.inWater || (p.stateTimer || 0) <= 0 || (p.y <= (p.supportY || 0) + 1 && p.vy === 0))
    ) {
      p.state = "idle";
      p.stateTimer = 0;
    }

    if (p.stateTimer > 0) {
      p.stateTimer--;
      if (p.state === "punch" || p.state === "kick" || p.state === "jumpkick") checkPlayerAttackHits();
      if (p.stateTimer <= 0) {
        const keepAirJumpState =
          !p.isParagliding &&
          !p.isHydroflying &&
          !p.inFighterJet &&
          !p.inWater &&
          p.y > (p.supportY || 0) + 2 &&
          (p.state === "jump" || p.state === "jumpkick");
        if (!keepAirJumpState) {
          p.state = "idle";
          p.stoneHandsFx = false;
          p.dragonFeetFx = false;
          p.acroSpin = false;
        }
      }
    } else if (p.state === "hurt" || p.state === "punch" || p.state === "kick" || p.state === "down") {
      p.state = "idle";
      p.stoneHandsFx = false;
      p.dragonFeetFx = false;
      p.acroSpin = false;
    }

    let inputDx = 0;
    let inputDz = 0;
    if (p.rootTimer <= 0 && p.stunTimer <= 0) {
      if (keys["ArrowLeft"] || keys["KeyA"]) inputDx -= 1;
      if (keys["ArrowRight"] || keys["KeyD"]) inputDx += 1;
      if (keys["ArrowUp"] || keys["KeyW"]) inputDz -= 1;
      if (keys["ArrowDown"] || keys["KeyS"]) inputDz += 1;
    }

    // --- CLIMBING LADDER MOVEMENT (`W / ↑` & `S / ↓` + `Space` Jump-Off!) ---
    if (p.onLadder && p.activeLadder) {
      const lad = p.activeLadder;
      p.x = lad.x;
      p.z = lad.z;
      p.vx = 0;
      p.vz = 0;
      p.vy = 0;
      if (p.stunTimer > 0 || p.state === "hurt" || p.state === "down") {
        p.onLadder = false;
        p.activeLadder = null;
        p.ladderPassThroughTimer = 16;
      } else if (justPressed["Space"] || justPressed["KeyL"]) {
        p.onLadder = false;
        p.activeLadder = null;
        p.ladderPassThroughTimer = 14;
        p.vy = 11.5;
        p.vx = inputDx * 5.2;
        if (inputDx !== 0) p.facing = inputDx;
        p.state = "jump";
        audio.sfxJump();
      } else if (
        (inputDx !== 0 && inputDz === 0 && p.y <= (lad.bottomY || 0) + 36) ||
        justPressed["KeyJ"] ||
        justPressed["KeyK"] ||
        justPressed["KeyZ"] ||
        justPressed["KeyX"]
      ) {
        // Instantly step off the ladder if pressing Left/Right near the ground OR pressing Attack — NEVER feel glued/frozen!
        p.onLadder = false;
        p.activeLadder = null;
        p.ladderPassThroughTimer = 18;
        p.vPortalCooldown = 14;
        if (p.y <= (lad.bottomY || 0) + 36) {
          p.y = lad.bottomY || 0;
          p.supportY = 0;
          p.z = Math.min(Z_MAX, lad.z + 18);
        }
        if (inputDx !== 0) {
          p.facing = inputDx;
          p.vx = inputDx * 4.5;
          p.state = "walk";
        } else {
          p.state = "idle";
        }
      } else {
        if (inputDx !== 0) p.facing = inputDx;
        const climbDelta = -inputDz * 4.4;
        if (climbDelta !== 0) {
          p.y += climbDelta;
          p.state = "walk";
          p.ladderStepTick = (p.ladderStepTick || 0) + Math.abs(climbDelta);
          if (p.ladderStepTick >= 18) {
            p.ladderStepTick = 0;
            audio.sfxLadderStep();
          }
        } else {
          p.state = "idle";
        }
        if (p.y >= lad.topY) {
          if (lad.targetLevel !== undefined) {
            // Reached the top of a Vertical Scene Ladder -> Transition straight into the Upper Floor / Street!
            p.onLadder = false;
            p.activeLadder = null;
            enterVerticalFloorNow(lad);
            return;
          }
          p.y = lad.topY;
          p.supportY = lad.topY;
          p.onLadder = false;
          p.activeLadder = null;
          p.state = "idle";
        } else if (p.y <= (lad.bottomY || 0)) {
          p.y = lad.bottomY || 0;
          p.supportY = 0;
          // Step cleanly onto the ground right in front of the ladder so rails don't clip the hero!
          p.z = Math.min(Z_MAX, lad.z + 18);
          p.onLadder = false;
          p.activeLadder = null;
          p.state = "idle";
        }
      }
    } else {
      const groundedOnSurface = Math.abs(p.y - (p.supportY || 0)) <= 2 && p.vy <= 0;
      const canControl =
        p.stunTimer <= 0 &&
        p.state !== "hurt" &&
        p.state !== "down" &&
        p.state !== "plungeslam" &&
        (!groundedOnSurface || p.inFighterJet || p.inTank || p.isParagliding || p.isHydroflying || (p.state !== "punch" && p.state !== "kick"));

      if (canControl) {
        const isRunning = inputDx !== 0 && (keys["ShiftLeft"] || keys["ShiftRight"] || dashIntent === inputDx);
        const auraSpeedMult =
          getEquippedWatchSpeedMult(p) *
          (1 + (p.jobMoveSpeedBonus || 0)) *
          ((p.orchardHasteTimer || 0) > 0 ? 1.30 : 1) *
          (p.windWalkTimer > 0 ? 1.60 : 1) *
          (p.demonTimer > 0 || p.ultTimer > 0 ? 1.2 : 1) *
          (hasUnlockedPassive(p, "endurance")
            ? 1.24
            : hasUnlockedPassive(p, "unholy") || hasUnlockedPassive(p, "mountain_stride")
            ? 1.22
            : hasUnlockedPassive(p, "precision_gear")
            ? 1.16
            : 1) *
          (p.poisonTimer > 0 ? 0.36 : p.slowTimer > 0 && !hasUnlockedPassive(p, "mountain_stride") ? 0.58 : 1);
        let baseSpd = (4.5 + p.stats.agility * 0.14) * auraSpeedMult;
        if (p.inFighterJet) baseSpd *= 1.82;
        else if (p.inTank) baseSpd *= 1.18;
        else if (p.isParagliding) baseSpd *= 1.38;
        else if (p.isHydroflying) baseSpd *= 1.46;
        else if (p.microRide === "escooter") baseSpd *= 1.62;
        else if (p.microRide === "publibike") baseSpd *= 1.55;
        else if (zone.isSkiZone) baseSpd *= p.onSkis ? 1.65 : 0.46;
        else if (p.inWater) baseSpd *= 0.88;

        const canSprint = isRunning && !p.onSkis && !zone.isSkiZone && !p.inFighterJet && !p.isParagliding && !p.isHydroflying;
        const moveSpd = canSprint ? baseSpd * 1.52 : baseSpd;

        if (p.inFighterJet || p.isParagliding || p.isHydroflying) {
          p.vx += (inputDx * moveSpd - p.vx) * (p.inFighterJet ? 0.26 : 0.2);
          p.vz = inputDz * (baseSpd * (p.inFighterJet ? 0.85 : 0.78));
          if (inputDx !== 0) p.facing = inputDx;
          if (justPressed["Space"] || justPressed["KeyL"]) {
            p.y = Math.min(p.inFighterJet ? 182 : p.isHydroflying ? 128 : 135, p.y + (p.inFighterJet ? 32 : 26));
            if (p.inFighterJet) {
              if (audio.sfxJetAfterburner) audio.sfxJetAfterburner();
              addHitSparks(p.x - game.camX - p.facing * 42, p.z - p.y, "#f97316", 8);
            } else if (p.isHydroflying) {
              if (audio.sfxHydroJet) audio.sfxHydroJet();
              addHitSparks(p.x - game.camX, p.z - 6, "#bae6fd", 8);
            } else {
              audio.sfxParaglideWind();
            }
          }
        } else if (groundedOnSurface) {
          if (p.onSkis) {
            p.vx += (inputDx * moveSpd - p.vx) * 0.18;
            p.vz = inputDz * (baseSpd * 0.68);
            if (Math.abs(p.vx) > 3.5 && Math.random() < 0.35) {
              addHitSparks(p.x - game.camX - p.facing * 18, p.z, "#ffffff", 2);
            }
          } else {
            p.vx = inputDx * moveSpd;
            p.vz = inputDz * (baseSpd * 0.72);
          }
          if (inputDx !== 0) p.facing = inputDx;
          if (inputDx !== 0 || inputDz !== 0) p.state = isRunning ? "run" : "walk";
          else if (p.state === "walk" || p.state === "run") p.state = "idle";
        } else {
          if (inputDx !== 0) {
            p.vx = inputDx * moveSpd * 0.92;
            p.facing = inputDx;
          }
          p.vz = inputDz * (baseSpd * 0.55);
        }

        if (!p.inFighterJet && !p.inTank && !p.isParagliding && !p.isHydroflying && (justPressed["Space"] || justPressed["KeyL"]) && groundedOnSurface) {
          if (p.inWater && !zone.isIndoorPool && !p.hydroflyGear && game.warnCooldown <= 0) {
            game.warnCooldown = 110;
            addBubble(t("hydroNeedShopBubble"), p, 85);
          }
          // Hold Down + Space on an elevated platform/catwalk to drop down!
          if ((p.supportY || 0) > 0 && inputDz > 0) {
            const standingPlat = game.platforms.find(
              (pl) =>
                Math.abs(p.x - pl.x) <= pl.w / 2 + 6 &&
                Math.abs(p.z - pl.z) <= getPlatformSolidHalfZ(pl) + 2 &&
                Math.abs((p.supportY || 0) - pl.height) <= 6
            );
            if (standingPlat && !standingPlat.isCatwalk) {
              // Hop cleanly in front of (or behind, if near water) a solid ground block instead of dropping inside it!
              const solidHZ = getPlatformSolidHalfZ(standingPlat);
              const maxDryZ = zone.hasSwimmableLake && !p.waterGearMode ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 6 : Z_MAX;
              const frontZ = standingPlat.z + solidHZ + 4;
              const backZ = standingPlat.z - solidHZ - 4;
              p.z = frontZ <= maxDryZ ? frontZ : Math.max(Z_MIN, backZ);
              p.supportY = 0;
              p.vy = 3.8;
              p.state = "jump";
              audio.sfxSwing();
            } else {
              p.dropThroughTimer = 15;
              p.supportY = 0;
              p.vy = -2.5;
              p.state = "jump";
              audio.sfxSwing();
            }
          } else {
            const jumpBase = p.onSkis ? 16.0 : zone.isSkiZone ? 9.5 : p.inWater ? 11.5 : 13.8;
            p.vy = jumpBase + p.stats.agility * 0.15;
            p.y = (p.supportY || 0) + 2;
            p.state = "jump";
            if (p.inWater) audio.sfxSplash();
            else audio.sfxJump();
          }
        }

        if (justPressed["KeyJ"] || justPressed["KeyZ"]) performPlayerAttack("punch");
        else if (justPressed["KeyK"] || justPressed["KeyX"]) performPlayerAttack("kick");
      } else if (groundedOnSurface && !p.isParagliding) {
        p.vx *= p.onSkis ? 0.92 : 0.78;
        p.vz = 0;
        // Responsive combo-cancel window during attack follow-through!
        if (
          p.stunTimer <= 0 &&
          (p.state === "punch" || p.state === "kick") &&
          p.stateTimer <= 6 &&
          !p.weapon
        ) {
          if (justPressed["KeyJ"] || justPressed["KeyZ"]) performPlayerAttack("punch");
          else if (justPressed["KeyK"] || justPressed["KeyX"]) performPlayerAttack("kick");
        }
      } else {
        p.vx *= 0.82;
        p.vz *= 0.82;
      }
    }

    const prevPlayerY = p.y;
    let nextX = p.x + p.vx;
    let nextZ = Math.max(Z_MIN, Math.min(Z_MAX, p.z + p.vz));

    if (zone.isAirBaseZone) {
      const jetLine = zone.jetLaunchX || 620;
      if (nextX >= jetLine && !p.inFighterJet) {
        boardFreeFighterJet();
      }
      if (p.inFighterJet) {
        p.y += (118 - p.y) * 0.045;
      }
    } else if (p.inFighterJet) {
      p.inFighterJet = false;
      p.y = 0;
    }

    if (zone.isParaglideZone) {
      const cliffX = zone.cliffLaunchX || 740;
      if (nextX >= cliffX - 8 && !p.isParagliding) {
        nextX = cliffX - 10;
        p.vx = 0;
        if (game.warnCooldown <= 0 && inputDx > 0) {
          game.warnCooldown = 90;
          audio.sfxError();
          addBubble(
            p.paraglideGear
              ? t("paraPressKeyBubble")
              : "CLIFF DROP! BUY PARAGLIDER WING AT SHOP TO FLY!",
            p,
            90
          );
        }
      }
    }
    // 🏔️ GOTTHARD BUNKER: Closed Armored Steel Blast Doors Physically Block Passage Until Breached [E]!
    if (zone.isBunkerZone && zone.bunkerGates && game.story && game.story.specialOps && game.story.specialOps.bunker) {
      const bOp = game.story.specialOps.bunker;
      for (const gt of zone.bunkerGates) {
        const isOpen = gt.id === "gate1" ? bOp.gate1Open : bOp.gate2Open;
        if (!isOpen && nextX > gt.x - 44) {
          nextX = gt.x - 44;
          p.vx = 0;
          if (game.warnCooldown <= 0 && inputDx > 0) {
            game.warnCooldown = 75;
            audio.sfxError();
            addBubble(`🔒 BLAST DOOR #${gt.chamber} LOCKED! CLEAR CHAMBER & PRESS [E] AT CONSOLE!`, p, 85);
          }
          break;
        }
      }
    }
    // 🛡️ SWISS PANZER 87 TANK TREAD RAM: Driving Through Foot Terrorists Knocks Them Back!
    if (p.inTank && (Math.abs(p.vx) > 2.2 || Math.abs(p.vz) > 1.8)) {
      for (const e of game.enemies) {
        if (e.state === "ko" || e.isEnemyTank || e.isTurret || e.state === "hurt" || e.state === "down") continue;
        if (Math.abs(e.x - p.x) < 62 && Math.abs(e.z - p.z) < 36) {
          damageEnemy(e, computePlayerScaledDamage(18 + p.level * 3, e), (p.facing || 1) * 14, true);
          addHitSparks(e.x - game.camX, e.z - 28, "#fde047", 8);
        }
      }
    }
    // Keep Paraglider mounted across BOTH cliffs AND streets until the player presses [P] to unmount!
    if (p.paraglideMounted && p.paraglideGear && !p.inRobot && !p.inFighterJet && !zone.isIndoorPool) {
      p.isParagliding = true;
      p.y += (85 - p.y) * 0.05;
    } else {
      p.isParagliding = false;
    }

    if (zone.hasSwimmableLake) {
      const waterLine = zone.waterZStart || 590;
      if (nextZ > waterLine - 4 && p.inRobot) {
        nextZ = waterLine - 5;
        if (game.warnCooldown <= 0 && inputDz > 0) {
          game.warnCooldown = 95;
          audio.sfxError();
          addBubble(t("robotWaterWarnBubble"), p, 90);
        }
      } else if (nextZ > waterLine - 4 && !p.isParagliding && !p.waterGearMode) {
        // Player must press [H] (or [P]) to mount Hydrofly / Swimsuit before entering water!
        nextZ = waterLine - 5;
        if (game.warnCooldown <= 0 && inputDz > 0) {
          game.warnCooldown = 95;
          audio.sfxError();
          addBubble(p.swimGear || p.hydroflyGear ? t("waterPressKeyBubble") : t("waterNeedGearBubble"), p, 95);
        }
      } else if (!p.isParagliding) {
        const wasInWater = p.inWater;
        p.inWater = nextZ >= waterLine + 4;
        if (p.inWater !== wasInWater) {
          if (p.waterGearMode === "hydrofly" && p.inWater) {
            p.y = Math.max(p.y, 68);
            if (audio.sfxHydroJet) audio.sfxHydroJet();
          } else {
            audio.sfxSplash();
          }
        }
      } else {
        p.inWater = false;
      }
    } else {
      p.inWater = false;
    }

    // Keep Hydro-Flyboard mounted on BOTH rivers/lakes (y=68) AND streets (y=44) until the player presses [H]!
    if (p.waterGearMode === "hydrofly" && p.hydroflyGear && !p.inRobot && !p.inFighterJet && !zone.isIndoorPool) {
      p.isHydroflying = true;
      const targetHydroY = p.inWater ? 68 : 44;
      p.y += (targetHydroY - p.y) * 0.06;
    } else {
      p.isHydroflying = false;
    }

    if ((p.ladderPassThroughTimer || 0) > 0) p.ladderPassThroughTimer--;
    // Solid 3D Street Blockage Collision: Platforms, Catwalk Pillars, Breakable Crates, Mystery Boxes & Ladders!
    if (!p.onLadder && !p.inFighterJet && !p.isParagliding && !p.inWater) {
      const maxWalkZ = zone.hasSwimmableLake && !p.waterGearMode ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 5 : Z_MAX;
      const obsCol = resolveWorldObstacleCollision(p.x, p.z, nextX, nextZ, p.y, {
        extraPadX: p.inTank ? 26 : p.inRobot ? 12 : 0,
        includeLadders: (p.ladderPassThroughTimer || 0) <= 0,
        crushCrates: Boolean(p.inTank),
        maxZ: maxWalkZ
      });
      nextX = obsCol.x;
      nextZ = obsCol.z;
      if (obsCol.blockedX) p.vx = 0;
      if (obsCol.blockedZ) p.vz = 0;
    }

    p.x = nextX;
    p.z = nextZ;

    if (zone.isSkiZone && zone.skiRamps && p.y === 0 && Math.abs(p.vx) > 3.2) {
      for (const ramp of zone.skiRamps) {
        if (Math.abs(p.x - ramp.x) < 26 && Math.abs(p.z - ramp.z) < 24) {
          p.vy = 18.5;
          p.y = 4;
          p.state = "jumpkick";
          p.acroSpin = true;
          p.stateTimer = 28;
          audio.sfxJump();
          addFloatText("SKI RAMP LAUNCH!!", p.x - game.camX, p.z - 90, "#38bdf8");
        }
      }
    }

    if (!p.inFighterJet && !p.isParagliding && !p.isHydroflying && !p.onLadder) {
      const targetFloorY = p.inWater ? 0 : getSupportingPlatformY(p.x, p.z, p.y, prevPlayerY, p.dropThroughTimer > 0);
      p.supportY = targetFloorY;

      if (p.y > targetFloorY || p.vy !== 0) {
        const prevJumpY = p.y;
        p.y += p.vy;
        // Arcade Jump-Bonk from Underneath into a Floating ? Serendipity Mystery Box!
        if (p.vy > 0) {
          for (const mb of game.mysteryBoxes) {
            if (!mb.opened && (mb.y || 0) >= 44) {
              const headPrev = prevJumpY + 58;
              const headNow = p.y + 58;
              if (
                Math.abs(p.x - mb.x) <= 32 &&
                Math.abs(p.z - mb.z) <= 36 &&
                headPrev <= mb.y + 12 &&
                headNow >= mb.y - 10
              ) {
                p.vy = -1.8;
                triggerMysteryBox(mb);
                break;
              }
            }
          }
        }
        p.vy -= 0.82;
        if (p.vy <= 0 && p.y <= targetFloorY) {
          const wasSlamming = p.state === "plungeslam";
          p.y = targetFloorY;
          p.vy = 0;
          p.acroSpin = false;
          if (wasSlamming) {
            // Meteor Plunge Ground-Slam AoE Shockwave!
            audio.sfxGroundSlam();
            triggerImpact(4, 12, 7.5);
            game.groundWaves.push({
              x: p.x,
              z: p.z,
              radius: 18,
              maxRadius: 155,
              life: 20,
              maxLife: 20,
              isPlayerWave: true
            });
            addHitSparks(p.x - game.camX, p.z - p.y, "#fde047", 16);
            addFloatText("💥 METEOR SLAM!!", p.x - game.camX, p.z - p.y - 88, "#fde047");
            const slamBase = 16 + p.level * 5 + Math.round((p.stats.kick + p.stats.strength) * 0.4);
            for (const e of game.enemies) {
              if (e.state === "ko") continue;
              if (Math.hypot(e.x - p.x, e.z - p.z) <= 150 && Math.abs((e.y || 0) - p.y) <= 68) {
                damageEnemy(e, computePlayerScaledDamage(slamBase, e), Math.sign(e.x - p.x || 1) * 14, true, 9.5);
              }
            }
            for (let ci = game.crates.length - 1; ci >= 0; ci--) {
              const cr = game.crates[ci];
              if (Math.hypot(cr.x - p.x, cr.z - p.z) <= 145) {
                if (damageBreakableCrate(cr, 30)) game.crates.splice(ci, 1);
              }
            }
            for (const ch of game.chests) {
              if (!ch.opened && Math.hypot(ch.x - p.x, ch.z - p.z) <= 115 && Math.abs((ch.y || 0) - p.y) <= 36) {
                openTreasureChest(ch);
              }
            }
            for (const mb of game.mysteryBoxes) {
              if (!mb.opened && Math.hypot(mb.x - p.x, mb.z - p.z) <= 115 && Math.abs((mb.y || 0) - p.y) <= 78) {
                triggerMysteryBox(mb);
              }
            }
            p.state = "idle";
            p.stateTimer = 0;
          } else if (p.state === "jump" || p.state === "jumpkick") {
            p.state = "idle";
            p.stateTimer = 0;
          }
        }
      } else {
        p.y = targetFloorY;
      }
    }

    // Crosswalk / Skybridge / Underground Tunnel Horizontal Transitions (preserves current verticalLevel!)
    if (
      zone.walkRight !== null &&
      zone.walkRight !== undefined &&
      !p.inWater &&
      ((p.x >= zone.width - 75 && inputDx >= 0) ||
        (p.x >= zone.width - 155 && (justPressed["KeyE"] || justPressed["Enter"])))
    ) {
      audio.sfxDoor();
      loadZone(zone.walkRight, 145, false, game.verticalLevel || 0);
      return;
    }

    if (
      zone.walkLeft !== null &&
      zone.walkLeft !== undefined &&
      !p.inWater &&
      ((p.x <= 75 && inputDx <= 0) ||
        (p.x <= 155 && (justPressed["KeyE"] || justPressed["Enter"])))
    ) {
      audio.sfxDoor();
      const prevId = zone.walkLeft;
      const vLvl = game.verticalLevel || 0;
      const targetPrev = vLvl && buildSubLevelZone ? buildSubLevelZone(ZONES[prevId], vLvl) : ZONES[prevId];
      loadZone(prevId, targetPrev.width - 145, false, vLvl);
      return;
    }

    p.x = Math.max(42, Math.min(zone.width - 42, p.x));
    const maxCamX = Math.max(0, zone.width - VIEW_W);
    const targetCam = Math.max(0, Math.min(maxCamX, p.x - VIEW_W * 0.46));
    if (!Number.isFinite(game.camX)) game.camX = targetCam;
    game.camX += (targetCam - game.camX) * 0.24;
    // Hard safety envelope: guarantee the hero NEVER walks off-screen!
    if (p.x - game.camX < 180) game.camX = p.x - 180;
    else if (p.x - game.camX > VIEW_W - 180) game.camX = p.x - (VIEW_W - 180);
    game.camX = Math.max(0, Math.min(maxCamX, game.camX));

    if (zone.hasStreetTram) {
      const t = game.tram;
      if (t.waitTimer > 0) {
        t.waitTimer--;
        t.bellPlayed = false;
      } else {
        t.x += t.speed * t.dir;
        if (!t.bellPlayed && Math.abs(t.x + 250 - p.x) < 390) {
          t.bellPlayed = true;
          audio.sfxTramBell();
        }
        if (t.dir === 1 && t.x > zone.width + 440) {
          t.dir = -1;
          t.waitTimer = 160;
        } else if (t.dir === -1 && t.x < -680) {
          t.dir = 1;
          t.waitTimer = 160;
        }
      }
    }

    // Thrown Weapons
    for (let i = game.thrownWeapons.length - 1; i >= 0; i--) {
      const tw = game.thrownWeapons[i];
      tw.x += tw.vx;
      tw.angle += 0.35;
      for (const e of game.enemies) {
        if (e.state === "ko" || tw.hitSet.has(e.id)) continue;
        if (Math.abs(tw.x - e.x) < 46 && Math.abs(tw.z - e.z) < 42) {
          tw.hitSet.add(e.id);
          damageEnemy(e, computePlayerScaledDamage(tw.damage, e), Math.sign(tw.vx) * 13.5, true);
        }
      }
      for (const mb of game.mysteryBoxes) {
        if (!mb.opened && Math.abs(tw.x - mb.x) < 40 && Math.abs(tw.z - mb.z) < 38) {
          triggerMysteryBox(mb);
        }
      }
      if (tw.x < game.camX - 100 || tw.x > game.camX + VIEW_W + 100) game.thrownWeapons.splice(i, 1);
    }

    // Update Skill Projectiles (with 2.5D Vector Aiming & Homing Lock-On!) & Fighter Jet Missiles!
    for (let i = game.chaosOrbs.length - 1; i >= 0; i--) {
      const orb = game.chaosOrbs[i];
      if (orb.targetEnemy && orb.targetEnemy.state !== "ko" && orb.targetEnemy.hp > 0) {
        const tx = orb.targetEnemy.x;
        const tz = orb.targetEnemy.z;
        const ty = (orb.targetEnemy.y || 0) + (orb.targetEnemy.isAerial ? 14 : 38);
        const dx = tx - orb.x;
        const dz = tz - orb.z;
        const dy = ty - (orb.y || 44);
        const spd = Math.max(13.5, Math.hypot(orb.vx || 0, orb.vz || 0));
        const dist = Math.max(1, Math.hypot(dx, dz));
        orb.vx = (dx / dist) * spd;
        orb.vz = (dz / dist) * spd * 0.85;
        orb.y = (orb.y || 44) + dy * 0.24;
      }
      orb.x += orb.vx || 0;
      if (orb.vz) orb.z = Math.max(Z_MIN, Math.min(Z_MAX, orb.z + orb.vz));
      if (orb.vy) orb.y = Math.max(8, (orb.y || 44) + orb.vy);
      if (orb.homingJet) {
        let bestTarget = null;
        let bestDist = 720;
        for (const e of game.enemies) {
          if (e.state === "ko") continue;
          const dx = (e.x - orb.x) * Math.sign(orb.vx || 1);
          if (dx >= -40 && dx < bestDist) {
            bestDist = dx;
            bestTarget = e;
          }
        }
        if (bestTarget) {
          const targetY = (bestTarget.y || 0) + (bestTarget.isAerial ? 12 : 36);
          orb.y += (targetY - (orb.y || 44)) * 0.22;
          orb.z += (bestTarget.z - orb.z) * 0.2;
        }
      }
      orb.life--;
      if (orb.pierce) {
        for (const e of game.enemies) {
          if (e.state === "ko" || (orb.hitSet && orb.hitSet.has(e.id))) continue;
          const altOk = !orb.isJetWeapon || Math.abs((orb.y || 44) - ((e.y || 0) + (e.isAerial ? 12 : 38))) < 78;
          if (altOk && Math.abs(orb.x - e.x) < 54 && Math.abs(orb.z - e.z) < 52) {
            if (orb.hitSet) orb.hitSet.add(e.id);
            if (orb.lifestealOnHit) {
              p.hp = Math.min(p.maxHp, p.hp + orb.lifestealOnHit);
            }
            if (orb.bonusChfOnHit) {
              p.chf += orb.bonusChfOnHit;
              addFloatText(`+CHF ${orb.bonusChfOnHit}`, e.x - game.camX, e.z - 86, "#facc15");
            }
            if (orb.stunTicks) {
              e.stunTimer = Math.max(e.stunTimer || 0, orb.stunTicks);
            }
            damageEnemy(e, computePlayerScaledDamage(orb.damage, e), Math.sign(orb.vx || 1) * 9, orb.visualKind === "shockwave");
          }
        }
        if (orb.life <= 0 || orb.x < 30 || orb.x > zone.width - 30) game.chaosOrbs.splice(i, 1);
        continue;
      }
      let exploded = orb.life <= 0 || orb.x < 40 || orb.x > zone.width - 40;
      if (!exploded) {
        for (const e of game.enemies) {
          if (e.state === "ko") continue;
          const altOk = !orb.isJetWeapon || Math.abs((orb.y || 44) - ((e.y || 0) + (e.isAerial ? 12 : 38))) < 82;
          if (altOk && Math.abs(orb.x - e.x) < 54 && Math.abs(orb.z - e.z) < 56) {
            exploded = true;
            break;
          }
        }
      }
      if (exploded) {
        addHitSparks(orb.x - game.camX, orb.z - orb.y, orb.color || "#4ade80", orb.isTankShell ? 24 : orb.homingJet ? 18 : 12);
        const blastR = orb.isTankShell ? 138 : orb.homingJet ? 125 : orb.quillPoison ? 62 : 88;
        let hitArmor = false;
        for (const e of game.enemies) {
          if (e.state === "ko") continue;
          if (Math.hypot(orb.x - e.x, orb.z - e.z) <= blastR) {
            if (orb.stunTicks) e.stunTimer = Math.max(e.stunTimer || 0, orb.stunTicks);
            if (orb.poisonRoot) e.rootTimer = Math.max(e.rootTimer || 0, 150);
            if (orb.quillPoison) {
              // 🦔 Quillbeast Passive Venom: Slows Enemy Movement Speed & Attack Speed!
              e.quillPoisonTimer = Math.max(e.quillPoisonTimer || 0, 210);
              e.quillPoisonTick = 40;
              addHitSparks(e.x - game.camX, e.z - (e.y || 0) - 36, "#4ade80", 7);
              addFloatText("☠️ QUILL VENOM (SLOW)!", e.x - game.camX, e.z - (e.y || 0) - 82, "#4ade80");
            }
            if (orb.venomTicks) {
              e.rootTimer = Math.max(e.rootTimer || 0, 120);
              e.rootDotTick = 22;
            }
            const armorBonus = orb.isTankShell && (e.isEnemyTank || e.isTurret) ? 1.55 : 1.0;
            if (orb.isTankShell && (e.isEnemyTank || e.isTurret)) hitArmor = true;
            damageEnemy(
              e,
              Math.round(computePlayerScaledDamage(orb.damage, e) * armorBonus),
              e.isTurret ? 0 : Math.sign(orb.vx || 1) * (orb.quillPoison ? 4 : orb.isTankShell ? 16 : 14),
              !orb.quillPoison && !e.isTurret && !e.isEnemyTank
            );
          }
        }
        if (orb.isTankShell) {
          triggerImpact(2, 8, 5);
          if (hitArmor && audio.sfxTankExplode) audio.sfxTankExplode();
          game.groundWaves.push({ x: orb.x, z: orb.z, radius: 16, maxRadius: 115, life: 16, maxLife: 16, isPlayerWave: true });
        }
        game.chaosOrbs.splice(i, 1);
      }
    }

    // Update Persistent Ground / Sky Spell Zones (Classic + All New Swiss Canton Skill Zones!)
    for (let zi = game.spellZones.length - 1; zi >= 0; zi--) {
      const sz = game.spellZones[zi];
      sz.timer--;
      if (sz.damage > 0 || sz.healPlayer > 0) {
        sz.tickCd--;
        if (sz.tickCd <= 0) {
          sz.tickCd = 38;
          if (sz.healPlayer > 0 && Math.hypot(p.x - sz.x, (p.z - sz.z) * 1.35) <= sz.radius + 35) {
            p.hp = Math.min(p.maxHp, p.hp + sz.healPlayer);
          }
          if (sz.damage > 0) {
            for (const e of game.enemies) {
              if (e.state === "ko") continue;
              if (Math.hypot(e.x - sz.x, (e.z - sz.z) * 1.35) <= sz.radius) {
                if (sz.kind === "blizzard" || sz.kind === "market_freeze" || sz.kind === "santis_avalanche") {
                  e.stunTimer = Math.max(e.stunTimer || 0, 28);
                }
                if (sz.kind === "earthquake" || sz.kind === "alpine_cataclysm" || sz.kind === "grand_tourbillon") {
                  e.stunTimer = Math.max(e.stunTimer || 0, 36);
                }
                if (sz.kind === "acid_flask" || sz.kind === "chrono_slow") {
                  e.quillPoisonTimer = Math.max(e.quillPoisonTimer || 0, 90);
                }
                if (sz.pullCenter) {
                  e.x += Math.sign(sz.x - e.x) * 14;
                  e.z += Math.sign(sz.z - e.z) * 6;
                }
                const zDmg =
                  sz.kind === "death_decay"
                    ? Math.max(14, Math.round(e.maxHp * 0.08))
                    : computePlayerScaledDamage(sz.damage, e);
                damageEnemy(e, zDmg, 0, sz.kind === "earthquake" || sz.kind === "santis_avalanche");
              }
            }
          }
        }
      }
      if (sz.timer <= 0) game.spellZones.splice(zi, 1);
    }

    // Update Summoned Companions, Blademaster Illusions & ?-Box Friendly Animal Allies!
    for (let i = game.summons.length - 1; i >= 0; i--) {
      const sm = game.summons[i];
      sm.timer--;
      if (sm.timer <= 0) {
        game.summons.splice(i, 1);
        continue;
      }
      if (sm.atkCd > 0) sm.atkCd--;
      if (sm.atkAnim > 0) sm.atkAnim--;
      if ((sm.diveTimer || 0) > 0) sm.diveTimer--;

      const isWarHawk = Boolean(sm.isAnimalAlly && sm.beastKind === "war_hawk");
      const isQuillbeast = Boolean(sm.isAnimalAlly && sm.beastKind === "quillbeast");
      const isBoarAlly = Boolean(sm.isAnimalAlly && sm.beastKind === "boar");
      const isBladeIllusion = sm.kind === "blade_clone";

      // 🦅 1. THUNDER WAR HAWK (猛禽 / 战鹰): Orbits overhead, grants Aerial Vision, & Dive-Bombs with Lightning + Entangle!
      // Prioritizes Bosses / Chiefs / Elite Heroes & scales attack frequency directly with Player Attack Speed!
      if (isWarHawk) {
        sm.orbitAngle = (sm.orbitAngle || 0) + 0.044;
        const orbitX = Math.max(58, Math.min(zone.width - 58, p.x + Math.cos(sm.orbitAngle) * 82));
        const orbitZ = Math.max(Z_MIN + 10, Math.min(Z_MAX - 10, p.z + Math.sin(sm.orbitAngle) * 26));
        const hoverAlt = (sm.diveTimer || 0) > 0 ? 46 : 90 + Math.sin(performance.now() * 0.008 + sm.id) * 8;
        sm.y += (hoverAlt - (sm.y || 88)) * 0.22;

        // Prioritize Boss / Syndicate Chief / Elite Spellcaster Targets within Aerial Vision (560px)!
        let priorityFoe = null;
        let bestScore = -999999;
        for (const e of game.enemies) {
          if (e.state === "ko") continue;
          const d = Math.hypot(e.x - p.x, e.z - p.z);
          if (d > 560) continue;
          const heroPri =
            e.type === "boss"
              ? 3000
              : e.isAirportCriminal
              ? 2200
              : (e.enemySkills && e.enemySkills.length >= 3) || (e.level || 1) >= 4
              ? 1100
              : 0;
          const score = heroPri - d;
          if (score > bestScore) {
            bestScore = score;
            priorityFoe = e;
          }
        }

        if (priorityFoe && sm.atkCd <= 0) {
          // Attack-speed scaling: Faster player attack/haste -> Faster War Hawk dive-bomb bombardment!
          const hasteMult = getPlayerAttackHasteMult(p);
          sm.atkCd = Math.max(13, Math.round(54 / hasteMult));
          sm.atkAnim = 16;
          sm.diveTimer = 16;
          sm.facing = priorityFoe.x >= sm.x ? 1 : -1;
          sm.x += (priorityFoe.x - sm.x) * 0.52;
          sm.z += (priorityFoe.z - sm.z) * 0.52;

          // Crackling Sky-Lightning Strike + Entangle Effect (缠绕)!
          if (audio.sfxChainLightning) audio.sfxChainLightning();
          else audio.sfxManaBurn();
          game.spellBeams.push({
            x1: sm.x,
            y1: sm.z - (sm.y || 72),
            x2: priorityFoe.x,
            y2: priorityFoe.z - (priorityFoe.y || 0) - 36,
            color: "#38bdf8",
            timer: 14
          });
          game.spellBeams.push({
            x1: sm.x + 4,
            y1: sm.z - (sm.y || 72),
            x2: priorityFoe.x,
            y2: priorityFoe.z - (priorityFoe.y || 0) - 36,
            color: "#fde047",
            timer: 10
          });
          priorityFoe.rootTimer = Math.max(priorityFoe.rootTimer || 0, 96);
          priorityFoe.rootDotTick = 32;
          addHitSparks(priorityFoe.x - game.camX, priorityFoe.z - (priorityFoe.y || 0) - 38, "#38bdf8", 10);
          addFloatText("⚡🦅 HAWK LIGHTNING + ENTANGLE!", priorityFoe.x - game.camX, priorityFoe.z - (priorityFoe.y || 0) - 92, "#7dd3fc");
          const hawkDmg = computePlayerScaledDamage(18 + p.level * 4, priorityFoe);
          damageEnemy(priorityFoe, hawkDmg, sm.facing * 6, false);
        } else {
          const prevX = sm.x;
          const dxH = orbitX - sm.x;
          const dzH = orbitZ - sm.z;
          const distH = Math.hypot(dxH, dzH);
          // Fixed intrinsic War Hawk flight speed (NEVER sped up by the hero's Swiss Watch!)
          const hawkSpd = p.inFighterJet ? 11.5 : getSummonIntrinsicMoveSpeed(sm);
          if (distH > 0.5) {
            const stepH = Math.min(distH * 0.22, hawkSpd);
            sm.x += (dxH / distH) * stepH;
            sm.z += (dzH / distH) * stepH;
          }
          if (Math.abs(sm.x - prevX) > 0.25) sm.facing = sm.x >= prevX ? 1 : -1;
        }
        continue;
      }

      if (sm.isAnimalAlly && !isFlyingOrWaterSummon(sm) && (sm.y > 0 || (sm.vy || 0) !== 0)) {
        sm.y += sm.vy || 0;
        sm.vy = (sm.vy || 0) - 0.8;
        if (sm.y <= 0) {
          sm.y = 0;
          sm.vy = 0;
        }
      }

      const isTurret = sm.kind === "serpent_ward";
      const isFederer = sm.kind === "federer_ally";
      const isRangedSummon =
        isTurret ||
        isFederer ||
        isQuillbeast ||
        sm.kind === "water_elemental" ||
        sm.kind === "phoenix" ||
        sm.kind === "owl_companion" ||
        sm.kind === "gold_drone";
      const canCrossWater = isFlyingOrWaterSummon(sm);
      const waterLineZ = zone.hasSwimmableLake ? (zone.waterZStart || 590) : 9999;

      let nearest = null;
      let bestD = 580;
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        // Ground-bound melee allies & Blademaster illusions CANNOT wade into rivers/lakes after deep-water enemies!
        if (!canCrossWater && !isRangedSummon && e.inWater && e.z > waterLineZ + 12) continue;
        const d = Math.hypot(e.x - sm.x, e.z - sm.z);
        if (d < bestD) {
          bestD = d;
          nearest = e;
        }
      }

      if (nearest) {
        sm.facing = nearest.x >= sm.x ? 1 : -1;
        const moveSpd = getSummonIntrinsicMoveSpeed(sm);
        const desiredRange = isFederer ? 225 : isQuillbeast ? 210 : isRangedSummon ? 190 : 48;
        if (!isTurret && bestD > desiredRange) {
          const prevSX = sm.x;
          const prevSZ = sm.z;
          let nextSX = Math.max(54, Math.min(zone.width - 54, sm.x + Math.sign(nearest.x - sm.x) * moveSpd));
          let nextSZ = clampSummonZToDryLand(sm, sm.z + Math.sign(nearest.z - sm.z) * 2.5, zone);
          if (!canCrossWater) {
            const maxDryZ = zone.hasSwimmableLake ? Math.min(Z_MAX, (zone.waterZStart || 590) - 8) : Z_MAX;
            const sObs = resolveWorldObstacleCollision(prevSX, prevSZ, nextSX, nextSZ, sm.y || 0, { maxZ: maxDryZ });
            nextSX = sObs.x;
            nextSZ = sObs.z;
            if (sObs.blockedX && sObs.hitBox) {
              const detourDir = nearest.z >= sObs.hitBox.cz ? 1 : -1;
              nextSZ = clampSummonZToDryLand(sm, nextSZ + detourDir * 2.8, zone);
            }
          }
          sm.x = nextSX;
          sm.z = nextSZ;
        } else {
          sm.z = clampSummonZToDryLand(sm, sm.z, zone);
        }
        const maxAtkDist = isFederer ? 420 : isQuillbeast ? 310 : isRangedSummon ? 360 : 78;
        if (sm.atkCd <= 0 && bestD <= maxAtkDist) {
          sm.atkCd = isFederer
            ? 28
            : isQuillbeast
            ? 32
            : sm.kind === "phoenix"
            ? 26
            : isBladeIllusion
            ? 30
            : sm.isAnimalAlly
            ? 28
            : 38;
          sm.atkAnim = 15;
          if (isFederer) {
            const ang = Math.atan2(nearest.z - sm.z, nearest.x - sm.x);
            if (audio.sfxTennisAce) audio.sfxTennisAce();
            game.chaosOrbs.push({
              id: uidCounter++,
              x: sm.x + sm.facing * 24,
              z: sm.z,
              y: 38,
              vx: Math.cos(ang) * 13.5,
              vz: Math.sin(ang) * 13.5,
              vy: 0,
              damage: 20 + p.level * 4,
              visualKind: "tennis_ace",
              color: "#bef264",
              life: 36,
              targetEnemy: nearest
            });
            continue;
          }
          if (isQuillbeast) {
            // 🦔 QUILLBEAST / 刀背兽（豪猪）: Shoots Venom-Tipped Spine Quills that slow Move Speed & Attack Speed!
            const ang = Math.atan2(nearest.z - sm.z, nearest.x - sm.x);
            audio.sfxPunch();
            game.chaosOrbs.push({
              id: uidCounter++,
              x: sm.x + sm.facing * 20,
              z: sm.z,
              y: 26,
              vx: Math.cos(ang) * 12.2,
              vz: Math.sin(ang) * 12.2,
              vy: 0,
              damage: 14 + p.level * 3,
              quillPoison: true,
              visualKind: "quill_venom",
              color: "#4ade80",
              life: 34,
              targetEnemy: nearest
            });
            continue;
          }
          if (sm.isAnimalAlly && sm.beastKind !== "bear" && sm.y === 0) {
            sm.vy = isBoarAlly ? 3.2 : 4.2;
          }
          if (isBladeIllusion) {
            // 剑圣镜像分身 (Illusion Decoy): Deals ONLY tiny symbolic illusion chip damage (1–3 HP), NOT heavy real damage!
            const illusionDmg = Math.max(1, Math.min(3, 1 + Math.floor(p.level / 3)));
            addHitSparks(nearest.x - game.camX, nearest.z - (nearest.y || 0) - 36, "#7dd3fc", 5);
            damageEnemy(nearest, illusionDmg, sm.facing * 1.5, false);
            continue;
          }
          const isHeavyAlly = sm.isAnimalAlly && (sm.beastKind === "bear" || isBoarAlly);
          const smDmg =
            sm.isAnimalAlly && sm.beastKind === "bear"
              ? 22 + p.level * 5
              : isBoarAlly
              ? 19 + p.level * 4
              : sm.isAnimalAlly
              ? 17 + p.level * 4
              : 14 + p.level * 4;
          if (isRangedSummon) {
            game.spellBeams.push({
              x1: sm.x,
              y1: sm.z - sm.y - 28,
              x2: nearest.x,
              y2: nearest.z - 42,
              color: sm.kind === "phoenix" ? "#f97316" : sm.kind === "serpent_ward" ? "#eab308" : "#38bdf8",
              timer: 12
            });
          } else if (sm.isAnimalAlly) {
            addHitSparks(nearest.x - game.camX, nearest.z - (nearest.y || 0) - 36, "#4ade80", 7);
          }
          damageEnemy(nearest, computePlayerScaledDamage(smDmg, nearest), sm.facing * (isHeavyAlly ? 11 : 7), isHeavyAlly);
        }
      } else if (sm.kind !== "serpent_ward") {
        const followX = p.x - p.facing * 55;
        const dxFollow = followX - sm.x;
        const absDx = Math.abs(dxFollow);
        // Allies always walk at their own fixed intrinsic speed — wearing a Swiss Watch ONLY speeds up the hero!
        const allyWalkSpd = p.inFighterJet ? 11.0 : getSummonIntrinsicMoveSpeed(sm);
        const prevSX = sm.x;
        const prevSZ = sm.z;
        let nextSX = sm.x;
        let nextSZ = sm.z;
        if (absDx > 1350) {
          nextSX = Math.max(54, Math.min(zone.width - 54, p.x - p.facing * 64));
          nextSZ = clampSummonZToDryLand(sm, p.z, zone);
        } else if (absDx > 32) {
          sm.facing = dxFollow >= 0 ? 1 : -1;
          nextSX = Math.max(54, Math.min(zone.width - 54, sm.x + Math.sign(dxFollow) * Math.min(absDx, allyWalkSpd)));
        }
        const targetFollowZ = clampSummonZToDryLand(sm, p.z, zone);
        if (Math.abs(targetFollowZ - nextSZ) > 14) {
          nextSZ = clampSummonZToDryLand(sm, nextSZ + Math.sign(targetFollowZ - nextSZ) * 2.8, zone);
        } else {
          nextSZ = clampSummonZToDryLand(sm, nextSZ, zone);
        }
        if (!canCrossWater) {
          const maxDryZ = zone.hasSwimmableLake ? Math.min(Z_MAX, (zone.waterZStart || 590) - 8) : Z_MAX;
          const sObs = resolveWorldObstacleCollision(prevSX, prevSZ, nextSX, nextSZ, sm.y || 0, { maxZ: maxDryZ });
          nextSX = sObs.x;
          nextSZ = sObs.z;
          if (sObs.blockedX && sObs.hitBox) {
            const detourDir = p.z >= sObs.hitBox.cz ? 1 : -1;
            nextSZ = clampSummonZToDryLand(sm, nextSZ + detourDir * 2.8, zone);
          }
        }
        sm.x = nextSX;
        sm.z = nextSZ;
      }
    }

    // Update Autonomous Zürich Combat Drones: Follow near Hero -> Fly away to hunt & kill enemies -> Return to Hero!
    if (p.drones && p.drones.length > 0) {
      const nowMs = performance.now();
      for (let di = p.drones.length - 1; di >= 0; di--) {
        const dr = p.drones[di];
        const hoverBaseY = p.inRobot ? 156 + di * 15 : 96 + di * 13;
        const offsetX = di === 0 ? -p.facing * 42 : di === 1 ? p.facing * 44 : -p.facing * 76;
        const offsetZ = di === 0 ? -12 : di === 1 ? 12 : -4;
        const homeX = Math.max(48, Math.min(zone.width - 48, p.x + offsetX));
        const homeZ = Math.max(Z_MIN, Math.min(Z_MAX, p.z + offsetZ));
        const homeY = (p.y || 0) + hoverBaseY;

        if (typeof dr.x !== "number" || Math.abs(dr.x - p.x) > 1350) {
          dr.x = homeX;
          dr.z = homeZ;
          dr.y = homeY;
          dr.vx = 0;
          dr.vz = 0;
        }

        if (dr.muzzleTimer > 0) dr.muzzleTimer--;
        if (dr.fireCd > 0) dr.fireCd--;

        // 1. Radar Scan: Lock onto a living enemy within wide radar range (distributing multi-drone targets!)
        const radarMax = dr.radarRange || 880;
        const livingInRadar = game.enemies.filter(
          (e) => e.state !== "ko" && Math.abs(e.x - p.x) <= radarMax
        );

        let targetEnemy = null;
        if (dr.targetId) {
          targetEnemy = livingInRadar.find((e) => e.id === dr.targetId) || null;
        }
        if (!targetEnemy && livingInRadar.length > 0) {
          livingInRadar.sort((a, b) => Math.abs(a.x - dr.x) - Math.abs(b.x - dr.x));
          targetEnemy = livingInRadar[di % livingInRadar.length] || livingInRadar[0];
          dr.targetId = targetEnemy ? targetEnemy.id : null;
        }
        if (!targetEnemy) {
          dr.targetId = null;
        }

        const flySpd = dr.flySpeed || (dr.tier === "strong" ? 10.4 : dr.tier === "medium" ? 8.8 : 7.4);
        const prevDrX = dr.x;

        if (targetEnemy) {
          // --- MODE: HUNT (Fly away from character out to the enemy & circle/strafe at attack range!) ---
          dr.mode = "hunt";
          const approachSide = dr.x <= targetEnemy.x ? -1 : 1;
          const standoff = 54 + (di % 3) * 20;
          const orbitWobble = Math.sin(nowMs * 0.007 + di * 2.1) * 16;
          const goalX = Math.max(52, Math.min(zone.width - 52, targetEnemy.x + approachSide * standoff + orbitWobble));
          const goalZ = Math.max(Z_MIN, Math.min(Z_MAX, targetEnemy.z + (di === 1 ? 10 : -8)));
          const goalY = Math.max(66, (targetEnemy.y || 0) + 74 + (di % 2) * 12);

          const dxGoal = goalX - dr.x;
          const dzGoal = goalZ - dr.z;
          const distGoal = Math.hypot(dxGoal, dzGoal);
          if (distGoal > 4) {
            const step = Math.min(distGoal, flySpd);
            dr.x += (dxGoal / distGoal) * step;
            dr.z += (dzGoal / distGoal) * step * 0.85;
          }
          dr.y += (goalY - (dr.y || 96)) * 0.16;
          dr.vx = dr.x - prevDrX;
          dr.facing = Math.abs(dr.vx) > 2.2 && Math.abs(targetEnemy.x - dr.x) > 130 ? (dr.vx >= 0 ? 1 : -1) : targetEnemy.x >= dr.x ? 1 : -1;

          // Fire once the drone has flown close to the enemy!
          const distToEnemy = Math.hypot(targetEnemy.x - dr.x, (targetEnemy.z - dr.z) * 1.35);
          if (dr.fireCd <= 0 && distToEnemy <= (dr.engageRange || 155)) {
            dr.facing = targetEnemy.x >= dr.x ? 1 : -1;
            dr.muzzleTimer = 9;
            dr.fireCd = dr.fireEvery || 44;
            dr.shotsLeft = (dr.shotsLeft || 1) - 1;
            if (audio.sfxDroneShot) audio.sfxDroneShot(dr.tier);

            const beamCol = dr.color || "#38bdf8";
            game.spellBeams.push({
              x1: dr.x + dr.facing * 14,
              y1: dr.z - dr.y + 6,
              x2: targetEnemy.x,
              y2: targetEnemy.z - (targetEnemy.y || 0) - 38,
              color: beamCol,
              timer: 10
            });
            const hitDmg = Math.max(6, Math.round((dr.dmg || 16) * (1 + (p.level - 1) * 0.16)));
            addHitSparks(targetEnemy.x - game.camX, targetEnemy.z - (targetEnemy.y || 0) - 38, beamCol, dr.isGunship ? 11 : 6);
            damageEnemy(targetEnemy, hitDmg, dr.facing * (dr.isGunship ? 8 : 3.5), Boolean(dr.isGunship && Math.random() < 0.35));

            // Strong Gunship Drone (CHF 3,000) AoE Micro-Missile Splash!
            if (dr.isGunship) {
              for (const other of game.enemies) {
                if (other.id !== targetEnemy.id && other.state !== "ko" && Math.abs(other.x - targetEnemy.x) <= 78 && Math.abs(other.z - targetEnemy.z) <= 52) {
                  damageEnemy(other, Math.round(hitDmg * 0.55), dr.facing * 5, false);
                }
              }
            }

            if (dr.shotsLeft <= 0) {
              addFloatText(t("droneDepletedToast"), dr.x - game.camX, dr.z - dr.y - 18, "#94a3b8");
              p.drones.splice(di, 1);
            }
          }
        } else {
          // --- MODE: RETURN -> ESCORT (Fly swiftly back to close formation near the character!) ---
          const dxHome = homeX - dr.x;
          const dzHome = homeZ - dr.z;
          const distHome = Math.hypot(dxHome, dzHome);
          if (distHome > 26) {
            dr.mode = "return";
            const retSpd = flySpd * 1.08;
            const step = Math.min(distHome, retSpd);
            dr.x += (dxHome / distHome) * step;
            dr.z += (dzHome / distHome) * step * 0.88;
            dr.y += (homeY - (dr.y || 96)) * 0.16;
            dr.vx = dr.x - prevDrX;
            dr.facing = dxHome >= 0 ? 1 : -1;
          } else {
            dr.mode = "escort";
            const escStep = distHome > 0.5 ? Math.min(distHome * 0.24, flySpd) : 0;
            if (escStep > 0) {
              dr.x += (dxHome / distHome) * escStep;
              dr.z += (dzHome / distHome) * escStep;
            }
            dr.y += (homeY - (dr.y || 96)) * 0.2;
            dr.vx = dr.x - prevDrX;
            dr.facing = p.facing;
          }
        }
      }
    }

    // Helper: Broadcast Tactical Squad Follow-Up Rush when an Enemy Lands CC (Dizzy / Slow / Stun / Root)!
    const broadcastSquadComboRush = (casterEnemy, calloutText) => {
      let alerted = 0;
      for (const mate of game.enemies) {
        if (!mate || mate === casterEnemy || mate.state === "ko" || mate.hp <= 0) continue;
        if (Math.abs(mate.x - p.x) <= 460) {
          mate.collabRushTimer = Math.max(mate.collabRushTimer || 0, 150);
          mate.aiCooldown = Math.min(mate.aiCooldown || 0, 8);
          alerted++;
        }
      }
      if (alerted > 0 && casterEnemy && calloutText) {
        addBubble(calloutText, casterEnemy, 58, false);
      }
    };

    // Update Enemy Hero Skill Projectiles (Dizzy Star / Cripple Slow / Storm Bolt / Shockwave — 2.5D Aimed)!
    for (let i = game.enemyOrbs.length - 1; i >= 0; i--) {
      const eo = game.enemyOrbs[i];
      eo.x += eo.vx;
      eo.z = Math.max(Z_MIN, Math.min(Z_MAX, eo.z + (eo.vz || 0)));
      eo.life--;
      let hitP = false;
      if (Math.abs(eo.x - p.x) < (p.inTank ? 56 : 42) && Math.abs(eo.z - p.z) < (p.inTank ? 46 : 42) && Math.abs((eo.y || 42) - (p.y + 42)) < 46) {
        hitP = true;
      }
      if (hitP) {
        const canApplyCC = p.ccImmuneTimer <= 0 && p.invulnTimer <= 0 && p.invulnShieldTimer <= 0 && p.evasionBuffTimer <= 0;
        if (eo.dizzy && canApplyCC) {
          p.dizzyTimer = 96; // 1.6s Dizzy!
          p.ccImmuneTimer = 185;
          addHitSparks(p.x - game.camX, p.z - p.y - 64, "#f472b6", 10);
          addFloatText(`💫 ${t("statusDizzyTimer", { sec: "1.6" })}`, p.x - game.camX, p.z - p.y - 98, "#f472b6");
          broadcastSquadComboRush(eo.owner, "💫 DIZZIED! SURROUND NOW!");
        } else if (eo.slow && canApplyCC) {
          p.slowTimer = 135; // 2.25s Speed Slow!
          p.ccImmuneTimer = 175;
          addHitSparks(p.x - game.camX, p.z - p.y - 42, "#38bdf8", 10);
          addFloatText(`❄️ ${t("statusFrozenTimer", { sec: "2.3" })}`, p.x - game.camX, p.z - p.y - 98, "#38bdf8");
          broadcastSquadComboRush(eo.owner, "❄️ SPEED SLOWED! FLANK!");
        } else if (eo.stun && canApplyCC) {
          p.stunTimer = 46;
          p.ccImmuneTimer = 190;
          addFloatText(`★ ${t("hudStunned")}!`, p.x - game.camX, p.z - p.y - 98, "#fde047");
          broadcastSquadComboRush(eo.owner, "⚡ STUNNED! STRIKE TOGETHER!");
        }
        damagePlayer(eo.damage, Math.sign(eo.vx || 1), eo.owner || null);
        game.enemyOrbs.splice(i, 1);
      } else if (eo.life <= 0 || eo.x < 30 || eo.x > zone.width - 30) {
        game.enemyOrbs.splice(i, 1);
      }
    }

    for (let i = game.spellBeams.length - 1; i >= 0; i--) {
      if (--game.spellBeams[i].timer <= 0) game.spellBeams.splice(i, 1);
    }

    // TickCrate hit shakes, Mystery Box bonk bounce, Expanding Ground Shockwaves, & Periodic Jump-Over Street Hazards!
    for (const cr of game.crates) {
      if (cr.hitShake > 0) cr.hitShake--;
    }
    for (const mb of game.mysteryBoxes) {
      if ((mb.bonkOffset || 0) > 0) mb.bonkOffset = Math.max(0, mb.bonkOffset - 2);
    }

    for (let wi = game.groundWaves.length - 1; wi >= 0; wi--) {
      const gw = game.groundWaves[wi];
      gw.life--;
      gw.radius += (gw.maxRadius - 18) / gw.maxLife;
      if (!gw.isPlayerWave && !gw.hitPlayer) {
        const d = Math.hypot(p.x - gw.x, (p.z - gw.z) * 1.45);
        // Jump (p.y >= 18) or stand on a platform to clear the Bear Shockwave unscathed!
        if (Math.abs(d - gw.radius) <= 22 && p.y < 18) {
          gw.hitPlayer = true;
          damagePlayer(gw.damage || 14, Math.sign(p.x - gw.x || 1), gw.owner || null);
        }
      }
      if (gw.life <= 0) game.groundWaves.splice(wi, 1);
    }

    if (
      game.hazardKind &&
      !zone.isParaglideZone &&
      !zone.isPrimeTower &&
      game.enemies.some((e) => e.state !== "ko")
    ) {
      if (game.hazardSpawnCd > 0) {
        game.hazardSpawnCd--;
      } else if (game.hazards.length < 1) {
        game.hazardSpawnCd = 420 + Math.floor(Math.random() * 180);
        const fromRight = Math.random() < 0.55;
        const maxHZ = zone.hasSwimmableLake ? Math.min(516, (zone.waterZStart || 536) - 18) : Z_MAX - 24;
        const hzZ = Math.max(Z_MIN + 24, Math.min(maxHZ, p.z + (Math.random() * 44 - 22)));
        game.hazards.push({
          id: uidCounter++,
          kind: game.hazardKind,
          x: fromRight ? Math.min(zone.width - 30, game.camX + VIEW_W + 60) : Math.max(30, game.camX - 60),
          z: hzZ,
          vx: fromRight ? -6.4 : 6.4,
          angle: 0,
          jumpedBonus: false
        });
      }
    }

    for (let hi = game.hazards.length - 1; hi >= 0; hi--) {
      const hz = game.hazards[hi];
      hz.x += hz.vx;
      hz.angle += hz.vx * 0.05;
      const dx = Math.abs(p.x - hz.x);
      const dz = Math.abs(p.z - hz.z);
      if (dx < 28 && dz < 30) {
        if (p.y >= 24) {
          if (!hz.jumpedBonus) {
            hz.jumpedBonus = true;
            gainCombatXP(10);
            addFloatText("★ JUMP DODGE! +10 XP", p.x - game.camX, p.z - p.y - 84, "#4ade80");
          }
        } else if (!hz.hitPlayer) {
          hz.hitPlayer = true;
          damagePlayer(10 + Math.floor(p.level * 1.5), Math.sign(hz.vx), null);
        }
      }
      if (hz.x < game.camX - 180 || hz.x > game.camX + VIEW_W + 180 || hz.x < 20 || hz.x > zone.width - 20) {
        game.hazards.splice(hi, 1);
      }
    }

    // Helper: Enemy Casts Collaborative Tactical & Hero-Like Skills (Dizzy, Speed-Slow, Root, Ally Heal, Squad Roar)!
    const tryCastEnemySkill = (e) => {
      if (!e.enemySkills || e.enemySkills.length === 0) return false;
      if ((e.skillCd || 0) > 0 || (e.mp || 0) < 14 || game.mode !== "street") return false;
      const dist = Math.abs(p.x - e.x);
      const dz = Math.abs(p.z - e.z);
      if (dist > 360 || dz > 110) return false;

      // Smart Collaborative Skill Priority:
      // 1) If an ally (or self) is wounded (<72% HP) and we know squad_heal / healing_wave -> Heal wounded teammate!
      let woundedAlly = null;
      if (e.enemySkills.includes("squad_heal") || e.enemySkills.includes("healing_wave")) {
        for (const mate of game.enemies) {
          if (mate.state === "ko" || mate.hp <= 0 || Math.abs(mate.x - e.x) > 360) continue;
          if (mate.hp < mate.maxHp * 0.75 && (!woundedAlly || mate.hp / mate.maxHp < woundedAlly.hp / woundedAlly.maxHp)) {
            woundedAlly = mate;
          }
        }
      }

      // 2) If squadmates are nearby without buff -> Squad Roar!
      const nearbyUnbuffedMates = game.enemies.filter(
        (m) => m !== e && m.state !== "ko" && m.hp > 0 && (m.allyBuffTimer || 0) <= 0 && Math.abs(m.x - e.x) <= 320
      );

      // 3) If player is moving freely without CC -> Prioritize Dizzy Star or Cripple Speed-Slow!
      const playerUnimpaired = p.dizzyTimer <= 0 && p.slowTimer <= 0 && p.stunTimer <= 0 && p.rootTimer <= 0 && p.ccImmuneTimer <= 0;

      let chosen = null;
      if (woundedAlly) {
        chosen = e.enemySkills.includes("squad_heal") ? "squad_heal" : "healing_wave";
      } else if (e.isBoxer) {
        chosen = dist > 115 ? "boxer_dash_straight" : Math.random() < 0.56 ? "boxer_uppercut" : "boxer_flurry";
      } else if (e.isKarate) {
        if (dist > 145) {
          chosen = Math.random() < 0.74 ? "karate_hadou" : "karate_hurricane";
        } else {
          const rK = Math.random();
          chosen = rK < 0.48 ? "karate_dragon_uppercut" : rK < 0.84 ? "karate_hurricane" : "karate_hadou";
        }
      } else if (e.isSoldier) {
        if (dist <= 118) {
          chosen = Math.random() < 0.72 ? "flash_kick" : "sonic_blade";
        } else {
          chosen = playerUnimpaired && Math.random() < 0.34 ? "dizzy_star" : "sonic_blade";
        }
      } else if (e.isGymBro) {
        if (nearbyUnbuffedMates.length >= 1 && dist > 140 && Math.random() < 0.42) {
          chosen = "squad_roar";
        } else if (dist <= 135) {
          chosen = Math.random() < 0.64 ? "cyclone_lariat" : "gym_slam";
        } else {
          chosen = Math.random() < 0.55 ? "gym_slam" : "cyclone_lariat";
        }
      } else if (e.enemySkills.includes("squad_roar") && nearbyUnbuffedMates.length >= 1 && Math.random() < 0.55) {
        chosen = "squad_roar";
      } else if (playerUnimpaired && e.enemySkills.includes("dizzy_star") && Math.random() < 0.58) {
        chosen = "dizzy_star";
      } else if (playerUnimpaired && e.enemySkills.includes("cripple_slow") && Math.random() < 0.62) {
        chosen = "cripple_slow";
      } else {
        const usable = e.enemySkills.filter((sk) => sk !== "squad_heal" && sk !== "healing_wave");
        chosen = usable.length > 0 ? usable[Math.floor(Math.random() * usable.length)] : e.enemySkills[0];
      }

      const mpCost = chosen === "bladestorm" || chosen === "avatar" ? 28 : 14;
      if (e.mp < mpCost) return false;

      e.mp -= mpCost;
      e.skillCd = e.type === "boss" ? 120 : 165 + Math.floor(Math.random() * 55);
      e.facing = p.x >= e.x ? 1 : -1;
      const sx = e.x - game.camX;
      const sy = e.z - e.y - 68;
      const spellLabels = {
        dizzy_star: { en: "💫 DIZZY CONCUSSION!", zh: "💫 眩晕震荡星！", de: "💫 SCHWINDEL-STERN!" },
        cripple_slow: { en: "🐌 CRIPPLE SLOW!", zh: "🐌 残废减速咒！", de: "🐌 VERKRÜPPELN (LANGSAM)!" },
        squad_heal: { en: "💚 SQUAD HEAL!", zh: "💚 团队治疗波！", de: "💚 TRUPP-HEILUNG!" },
        squad_roar: { en: "🎺 PINCER WAR-CRY!", zh: "🎺 协同冲锋号角！", de: "🎺 TRUPP-SCHLACHTRUF!" },
        storm_bolt: { en: "⚡ STORM BOLT!", zh: "⚡ 风暴之锤！", de: "⚡ STURMHAMMER!" },
        mana_burn: { en: "🔥 MANA BURN!", zh: "🔥 法力燃烧！", de: "🔥 MANABRAND!" },
        frost_nova: { en: "❄️ FROST NOVA!", zh: "❄️ 霜冻新星！", de: "❄️ FROSTNOVA!" },
        entangle: { en: "🌿 ENTANGLE!", zh: "🌿 纠缠根须！", de: "🌿 WURZELN!" },
        healing_wave: { en: "💚 HEALING WAVE!", zh: "💚 医疗波！", de: "💚 HEILWELLE!" },
        chain_lightning: { en: "⚡ CHAIN LIGHTNING!", zh: "⚡ 闪电链！", de: "⚡ KETTENBLITZ!" },
        shockwave: { en: "🌊 SHOCKWAVE!", zh: "🌊 冲击波！", de: "🌊 SCHOCKWELLE!" },
        wind_walk: { en: "💨 WIND WALK!", zh: "💨 疾风步！", de: "💨 WINDLAUF!" },
        bladestorm: { en: "🌪️ BLADESTORM!", zh: "🌪️ 剑刃风暴！", de: "🌪️ KLINGENSTURM!" },
        avatar: { en: "🗿 AVATAR!", zh: "🗿 天神下凡！", de: "🗿 AVATAR!" },
        boxer_dash_straight: { en: "🥊 DASH STRAIGHT!", zh: "🥊 冲刺重直拳！", de: "🥊 RUSH-GERADE!" },
        boxer_uppercut: { en: "🥊 TURN UPPERCUT!", zh: "🥊 升龙重勾拳！", de: "🥊 K.O.-AUFWÄRTSHAKEN!" },
        boxer_flurry: { en: "🥊 CHAMPIONSHIP FLURRY!", zh: "🥊 冠军组合连击拳！", de: "🥊 KOMBO-SCHLAGHAGEL!" },
        karate_hadou: { en: "🔥 ENERGY FIREBALL!", zh: "🔥 波动气功弹！", de: "🔥 CHI-FEUERBALL!" },
        karate_dragon_uppercut: { en: "🐉 RISING DRAGON FIST!", zh: "🐉 烈焰升龙拳！", de: "🐉 DRACHEN-AUFWÄRTSHAKEN!" },
        karate_hurricane: { en: "🌪️ HURRICANE SPIN KICK!", zh: "🌪️ 龙卷旋风腿！", de: "🌪️ WIRBELSTURM-KICK!" },
        sonic_blade: { en: "⚡ SONIC BLADE!", zh: "⚡ 音速十字手刀！", de: "⚡ SCHALLKLINGE!" },
        flash_kick: { en: "🌟 SOMERSAULT FLASH KICK!", zh: "🌟 倒挂金钩脚刀！", de: "🌟 SALTO-BLITZKICK!" },
        cyclone_lariat: { en: "🌀 CYCLONE LARIAT!", zh: "🌀 旋风双臂大回环！", de: "🌀 ZYKLON-LARIAT!" },
        karate_kiai: { en: "🥋 KIAI! KARATE WAVE!", zh: "🥋 喝！空手道气功波！", de: "🥋 KIAI! KARATE-WELLE!" },
        karate_jumpkick: { en: "🥋 FLYING TOBI-GERI!", zh: "🥋 空手道飞踢！", de: "🥋 SPRUNG-KARATEKICK!" },
        rifle_burst: { en: "🎖️ TACTICAL RIFLE BURST!", zh: "🎖️ 战术步枪三连发！", de: "🎖️ TAKTISCHE SALVE!" },
        gym_slam: { en: "💪 PROTEIN POWER SLAM!", zh: "💪 猛男蛋白重锤震地！", de: "💪 MUSKEL-SCHOCKWELLE!" },
        matrix_dash: { en: "🕶️ BULLET-TIME DASH!", zh: "🕶️ 黑客帝国子弹时间闪现！", de: "🕶️ BULLET-TIME SPRINT!" },
        axe_throw: { en: "🪓 AXE GANG HATCHET!", zh: "🪓 斧头帮飞斧斩！", de: "🪓 AXTGANG-WURFAXT!" },
        mech_laser: { en: "🤖 MECH PLASMA BEAM!", zh: "🤖 机器人等离子射线！", de: "🤖 MECH-PLASMASTRAHL!" }
      };
      addFloatText(`${locText(spellLabels[chosen] || spellLabels.storm_bolt)}`, sx, sy - 38, "#fca5a5");

      const stepEnemyLungeX = (deltaX) => {
        const prevX = e.x;
        let nextX = Math.max(90, Math.min(zone.width - 90, e.x + deltaX));
        if (!e.isAerial && !e.isParagliding && !e.inWater) {
          const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
          const obs = resolveWorldObstacleCollision(prevX, e.z, nextX, e.z, e.y || 0, { maxZ: maxDryZ });
          nextX = obs.x;
        }
        e.x = nextX;
      };

      const aimAng = Math.atan2(p.z - e.z, p.x - (e.x + e.facing * 28));
      if (chosen === "dizzy_star") {
        audio.sfxChaosFireball();
        e.state = "punch";
        e.stateTimer = 14;
        const spd = 9.8;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          x: e.x + e.facing * 30,
          z: e.z,
          y: 42,
          vx: Math.cos(aimAng) * spd,
          vz: Math.sin(aimAng) * spd * 0.85,
          color: "#f472b6",
          dizzy: true,
          damage: Math.round(e.damage * 0.95),
          life: 44
        });
      } else if (chosen === "cripple_slow") {
        audio.sfxManaBurn();
        e.state = "punch";
        e.stateTimer = 14;
        const spd = 10.2;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          x: e.x + e.facing * 30,
          z: e.z,
          y: 42,
          vx: Math.cos(aimAng) * spd,
          vz: Math.sin(aimAng) * spd * 0.85,
          color: "#38bdf8",
          slow: true,
          damage: Math.round(e.damage * 0.95),
          life: 44
        });
      } else if (chosen === "squad_roar") {
        audio.sfxGroundSlam();
        e.allyBuffTimer = 220;
        for (const mate of nearbyUnbuffedMates) {
          mate.allyBuffTimer = 220;
          mate.collabRushTimer = Math.max(mate.collabRushTimer || 0, 150);
          addHitSparks(mate.x - game.camX, mate.z - (mate.y || 0) - 42, "#fb923c", 7);
        }
        addBubble("🎺 FLANK & SURROUND!", e, 60, false);
      } else if (chosen === "squad_heal" || chosen === "healing_wave") {
        audio.sfxBuyEat();
        const targetMate = woundedAlly || e;
        const healAmt = Math.round(26 + e.level * 9);
        targetMate.hp = Math.min(targetMate.maxHp, targetMate.hp + healAmt);
        if (targetMate !== e) {
          game.spellBeams.push({
            x1: e.x,
            y1: e.z - 46,
            x2: targetMate.x,
            y2: targetMate.z - 46,
            color: "#4ade80",
            timer: 18
          });
          addBubble("💚 COVERING YOU!", e, 54, false);
        }
        addHitSparks(targetMate.x - game.camX, targetMate.z - (targetMate.y || 0) - 48, "#4ade80", 10);
        addFloatText(`+${healAmt} HP`, targetMate.x - game.camX, targetMate.z - (targetMate.y || 0) - 82, "#4ade80");
      } else if (chosen === "storm_bolt" || chosen === "shockwave") {
        audio.sfxChaosFireball();
        e.state = "punch";
        e.stateTimer = 14;
        const spd = chosen === "shockwave" ? 11.2 : 10.2;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          x: e.x + e.facing * 32,
          z: e.z,
          y: 42,
          vx: Math.cos(aimAng) * spd,
          vz: Math.sin(aimAng) * spd * 0.85,
          color: chosen === "shockwave" ? "#facc15" : "#60a5fa",
          stun: chosen === "storm_bolt",
          damage: Math.round(e.damage * 1.2),
          life: 44
        });
      } else if (chosen === "mana_burn") {
        audio.sfxManaBurn();
        game.spellBeams.push({ x1: e.x, y1: e.z - 48, x2: p.x, y2: p.z - 48, color: "#a855f7", timer: 18 });
        if (p.invulnTimer <= 0 && p.invulnShieldTimer <= 0 && p.evasionBuffTimer <= 0) {
          const drain = Math.min(p.mp, 14 + e.level * 3);
          p.mp = Math.max(0, p.mp - drain);
          addFloatText(`🔥 -${drain} MP!`, p.x - game.camX, p.z - p.y - 98, "#c084fc");
          damagePlayer(Math.round(e.damage * 1.1), e.facing, e);
        }
      } else if (chosen === "frost_nova" || chosen === "chain_lightning") {
        audio.sfxManaBurn();
        game.spellBeams.push({ x1: e.x, y1: e.z - 48, x2: p.x, y2: p.z - 48, color: "#38bdf8", timer: 18 });
        addHitSparks(p.x - game.camX, p.z - 48, "#38bdf8", 10);
        if (
          chosen === "frost_nova" &&
          p.ccImmuneTimer <= 0 &&
          p.invulnTimer <= 0 &&
          p.invulnShieldTimer <= 0
        ) {
          p.slowTimer = 125; // Frost Chill slows speed + alerts squadmates!
          p.ccImmuneTimer = 180;
          addFloatText(`❄️ ${t("statusFrozenTimer", { sec: "2.1" })}`, p.x - game.camX, p.z - p.y - 98, "#38bdf8");
          broadcastSquadComboRush(e, "❄️ CHILLED! CLOSE IN!");
        }
        damagePlayer(Math.round(e.damage * 1.12), e.facing, e);
      } else if (chosen === "entangle") {
        audio.sfxEntangle();
        if (p.ccImmuneTimer <= 0 && p.invulnTimer <= 0 && p.invulnShieldTimer <= 0) {
          p.rootTimer = 64;
          p.ccImmuneTimer = 190;
          addHitSparks(p.x - game.camX, p.z - 12, "#22c55e", 10);
          addFloatText(`🌿 ${t("hudRooted")}!`, p.x - game.camX, p.z - p.y - 98, "#4ade80");
          broadcastSquadComboRush(e, "🌿 ROOTED! PINCER ATTACK!");
        }
      } else if (chosen === "wind_walk") {
        audio.sfxEvasion();
        e.windWalkTimer = 45;
        e.x = Math.max(90, Math.min(zone.width - 90, p.x - e.facing * 44));
        e.z = p.z;
        e.state = "punch";
        e.stateTimer = 12;
      } else if (chosen === "bladestorm") {
        audio.sfxMetamorphosis();
        e.enemyBladestormTimer = 150;
      } else if (chosen === "avatar") {
        audio.sfxMetamorphosis();
        e.enemyAvatarTimer = 240;
        e.hp = Math.min(e.maxHp, e.hp + 45);
      } else if (chosen === "boxer_dash_straight") {
        audio.sfxHeavyHit();
        e.boxerMove = "dash_straight";
        e.boxerMoveTimer = 22;
        e.state = "punch";
        e.stateTimer = 16;
        addHitSparks(sx, sy + 16, "#f97316", 10);
        stepEnemyLungeX(e.facing * 92);
        addHitSparks(e.x - game.camX + e.facing * 26, e.z - (e.y || 0) - 44, "#fde047", 10);
        if (Math.abs(p.x - e.x) <= 86 && Math.abs(p.z - e.z) <= 44 && Math.abs(p.y - e.y) <= 58) {
          damagePlayer(Math.round(e.damage * 1.24), e.facing, e);
        }
      } else if (chosen === "boxer_uppercut") {
        audio.sfxComboFinisher();
        e.boxerMove = "uppercut";
        e.boxerMoveTimer = 22;
        e.state = "punch";
        e.stateTimer = 18;
        e.vy = 7.4;
        e.y = (e.supportY || 0) + 4;
        stepEnemyLungeX(e.facing * 26);
        addHitSparks(e.x - game.camX + e.facing * 18, e.z - e.y - 62, "#facc15", 12);
        if (Math.abs(p.x - e.x) <= 78 && Math.abs(p.z - e.z) <= 44 && Math.abs(p.y - e.y) <= 88) {
          damagePlayer(Math.round(e.damage * 1.22), e.facing, e);
        }
      } else if (chosen === "boxer_flurry") {
        audio.sfxPunch();
        e.boxerMove = null;
        e.state = "punch";
        e.stateTimer = 16;
        addHitSparks(sx + e.facing * 26, sy + 14, "#fb923c", 8);
        addHitSparks(sx + e.facing * 36, sy + 24, "#fde047", 7);
        if (Math.abs(p.x - e.x) <= 76 && Math.abs(p.z - e.z) <= 42 && Math.abs(p.y - e.y) <= 56) {
          damagePlayer(Math.round(e.damage * 1.15), e.facing, e);
        }
      } else if (chosen === "karate_hadou") {
        audio.sfxChaosFireball();
        e.karateMove = "hadou";
        e.karateMoveTimer = 22;
        e.state = "punch";
        e.stateTimer = 16;
        addHitSparks(sx + e.facing * 24, sy + 18, "#38bdf8", 10);
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          isHadou: true,
          x: e.x + e.facing * 32,
          z: e.z,
          y: 42,
          vx: Math.cos(aimAng) * 11.2,
          vz: Math.sin(aimAng) * 8.6,
          color: "#38bdf8",
          damage: Math.round(e.damage * 1.16),
          life: 48
        });
      } else if (chosen === "karate_dragon_uppercut") {
        audio.sfxComboFinisher();
        e.karateMove = "uppercut";
        e.karateMoveTimer = 24;
        e.state = "punch";
        e.stateTimer = 18;
        e.vy = 8.4;
        e.y = (e.supportY || 0) + 4;
        stepEnemyLungeX(e.facing * 28);
        addHitSparks(e.x - game.camX + e.facing * 14, e.z - e.y - 68, "#f97316", 14);
        if (Math.abs(p.x - e.x) <= 78 && Math.abs(p.z - e.z) <= 46 && Math.abs(p.y - e.y) <= 95) {
          damagePlayer(Math.round(e.damage * 1.26), e.facing, e);
        }
      } else if (chosen === "karate_hurricane") {
        audio.sfxJump();
        e.karateMove = "hurricane";
        e.karateMoveTimer = 26;
        e.state = "jumpkick";
        e.stateTimer = 20;
        e.vy = 4.8;
        e.y = (e.supportY || 0) + 6;
        stepEnemyLungeX(e.facing * 78);
        addHitSparks(e.x - game.camX, e.z - e.y - 46, "#7dd3fc", 12);
        if (Math.abs(p.x - e.x) <= 84 && Math.abs(p.z - e.z) <= 48 && Math.abs(p.y - e.y) <= 68) {
          damagePlayer(Math.round(e.damage * 1.18), e.facing, e);
        }
      } else if (chosen === "sonic_blade") {
        audio.sfxSwing();
        e.soldierMove = "sonic_blade";
        e.soldierMoveTimer = 20;
        e.state = "punch";
        e.stateTimer = 15;
        addHitSparks(sx + e.facing * 24, sy + 18, "#fde047", 9);
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          isSonicBlade: true,
          x: e.x + e.facing * 32,
          z: e.z,
          y: 42,
          vx: Math.cos(aimAng) * 12.6,
          vz: Math.sin(aimAng) * 8.2,
          color: "#fde047",
          damage: Math.round(e.damage * 1.14),
          life: 46
        });
      } else if (chosen === "flash_kick") {
        audio.sfxComboFinisher();
        e.soldierMove = "flash_kick";
        e.soldierMoveTimer = 22;
        e.state = "jumpkick";
        e.stateTimer = 18;
        e.vy = 8.2;
        e.y = (e.supportY || 0) + 4;
        addHitSparks(e.x - game.camX + e.facing * 12, e.z - e.y - 68, "#fde047", 14);
        if (Math.abs(p.x - e.x) <= 86 && Math.abs(p.z - e.z) <= 46 && Math.abs(p.y - e.y) <= 98) {
          damagePlayer(Math.round(e.damage * 1.24), e.facing, e);
        }
      } else if (chosen === "cyclone_lariat") {
        audio.sfxMetamorphosis();
        e.lariatTimer = 58;
        addHitSparks(sx, sy + 14, "#fb923c", 12);
      } else if (chosen === "karate_kiai") {
        audio.sfxChaosFireball();
        e.state = "punch";
        e.stateTimer = 15;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          isKiai: true,
          x: e.x + e.facing * 28,
          z: e.z,
          y: 40,
          vx: Math.cos(aimAng) * 11.4,
          vz: Math.sin(aimAng) * 9.5,
          color: "#fde047",
          damage: Math.round(e.damage * 1.1),
          life: 40
        });
      } else if (chosen === "karate_jumpkick") {
        audio.sfxJump();
        e.state = "jumpkick";
        e.stateTimer = 18;
        e.vy = 7.4;
        e.y = (e.supportY || 0) + 4;
        e.x = Math.max(90, Math.min(zone.width - 90, e.x + e.facing * 56));
        if (Math.abs(p.x - e.x) <= 78 && Math.abs(p.z - e.z) <= 44) {
          damagePlayer(Math.round(e.damage * 1.15), e.facing, e);
        }
      } else if (chosen === "rifle_burst") {
        if (audio.sfxTurretFire) audio.sfxTurretFire();
        else audio.sfxChaosFireball();
        e.state = "punch";
        e.stateTimer = 16;
        for (let b = 0; b < 3; b++) {
          const spread = (b - 1) * 0.08;
          const spd = 13.8;
          game.enemyOrbs.push({
            id: uidCounter++,
            owner: e,
            isBullet: true,
            x: e.x + e.facing * (30 + b * 14),
            z: e.z,
            y: 40,
            vx: Math.cos(aimAng + spread) * spd,
            vz: Math.sin(aimAng + spread) * spd * 0.65,
            color: "#fde047",
            damage: Math.round(e.damage * 0.55),
            life: 40
          });
        }
      } else if (chosen === "gym_slam") {
        audio.sfxGroundSlam();
        e.state = "punch";
        e.stateTimer = 16;
        game.groundWaves.push({
          x: e.x + e.facing * 24,
          z: e.z,
          radius: 18,
          maxRadius: 175,
          life: 24,
          maxLife: 24,
          damage: Math.round(e.damage * 1.12),
          owner: e,
          isPlayerWave: false
        });
        addHitSparks(sx, e.z - 8, "#fb923c", 12);
      } else if (chosen === "matrix_dash") {
        audio.sfxEvasion();
        addHitSparks(sx, sy, e.shadeGlint || "#4ade80", 12);
        e.windWalkTimer = 32;
        e.x = Math.max(90, Math.min(zone.width - 90, p.x - e.facing * 48));
        e.z = p.z;
        e.facing = p.x >= e.x ? 1 : -1;
        e.state = "kick";
        e.stateTimer = 13;
        addHitSparks(e.x - game.camX, e.z - 46, e.shadeGlint || "#4ade80", 12);
        if (Math.abs(p.x - e.x) <= 72 && Math.abs(p.z - e.z) <= 36) {
          damagePlayer(Math.round(e.damage * 1.08), e.facing, e);
        }
      } else if (chosen === "axe_throw") {
        if (audio.sfxThrow) audio.sfxThrow();
        else audio.sfxSwing();
        e.state = "punch";
        e.stateTimer = 14;
        const spd = 11.8;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          isAxe: true,
          x: e.x + e.facing * 28,
          z: e.z,
          y: 44,
          vx: Math.cos(aimAng) * spd,
          vz: Math.sin(aimAng) * spd * 0.78,
          color: "#e2e8f0",
          damage: Math.round(e.damage * 1.15),
          life: 44
        });
      } else if (chosen === "mech_laser") {
        if (audio.sfxTurretFire) audio.sfxTurretFire();
        else audio.sfxManaBurn();
        e.state = "punch";
        e.stateTimer = 15;
        const spd = 13.6;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          isDroneLaser: true,
          x: e.x + e.facing * 32,
          z: e.z,
          y: 44,
          vx: Math.cos(aimAng) * spd,
          vz: Math.sin(aimAng) * spd * 0.72,
          color: e.visorColor || "#38bdf8",
          damage: Math.round(e.damage * 1.1),
          life: 44
        });
      }
      return true;
    };

    // Enemy AI (Extra Aggressive in Swiss Forests & Air Base + Faster Movement at Night!)
    const nightSpdMult = getEnemyNightSpeedMult();
    const forestAggroMult = zone.isForestZone ? 1.25 : 1.0;
    const playerCCActive = (p.dizzyTimer || 0) > 0 || (p.slowTimer || 0) > 0 || (p.stunTimer || 0) > 0 || (p.rootTimer || 0) > 0;
    const maxSimultaneousAttackers =
      (game.timePhase === "night" ? 4 : 3) +
      (zone.isForestZone || zone.isAirBaseZone ? 2 : 0) +
      (playerCCActive ? 1 : 0);

    // Assign Coordinated Tactical Pincer Formations (Left/Right Surround + Vanguard vs Caster Standoff)!
    const squadHumanEnemies = game.enemies
      .filter((foe) => foe.state !== "ko" && !foe.isBeast && !foe.isMotoGang && foe.inWater === p.inWater && Math.hypot(p.x - foe.x, p.z - foe.z) <= 860)
      .sort((a, b) => a.x - b.x || a.id - b.id);
    const squadPlan = new Map();
    if (squadHumanEnemies.length === 1) {
      // Single lone survivor engages directly on its natural side
      const solo = squadHumanEnemies[0];
      squadPlan.set(solo.id, { side: solo.x >= p.x ? 1 : -1, zOff: 0, mode: "melee" });
    } else if (squadHumanEnemies.length >= 2) {
      const halfIdx = Math.floor(squadHumanEnemies.length / 2);
      squadHumanEnemies.forEach((foe, sIdx) => {
        // Left-sorted half takes Left Pincer (-1), Right-sorted half takes Right Pincer (+1) — zero crossing or oscillation!
        const pSide = sIdx < halfIdx ? -1 : 1;
        const zBand = ((sIdx % 3) - 1) * 18;
        const isCasterBackline =
          squadHumanEnemies.length >= 3 &&
          (foe.squadRole === "caster" || foe.squadRole === "support") &&
          (foe.collabRushTimer || 0) <= 0 &&
          !playerCCActive &&
          sIdx !== 0 &&
          sIdx !== squadHumanEnemies.length - 1;
        squadPlan.set(foe.id, {
          side: pSide,
          zOff: zBand,
          mode: isCasterBackline ? "caster_flank" : sIdx < maxSimultaneousAttackers || (foe.collabRushTimer || 0) > 0 ? "melee" : "flank_wait"
        });
      });
    }

    let attackersCount = 0;
    for (let i = game.enemies.length - 1; i >= 0; i--) {
      const e = game.enemies[i];
      if ((e.allyBuffTimer || 0) > 0) e.allyBuffTimer--;
      if ((e.collabRushTimer || 0) > 0) e.collabRushTimer--;
      if ((e.banishTimer || 0) > 0) e.banishTimer--;
      if ((e.tankRecoil || 0) > 0) e.tankRecoil--;
      if ((e.boxerMoveTimer || 0) > 0) {
        e.boxerMoveTimer--;
        if (e.boxerMoveTimer <= 0) e.boxerMove = null;
      }
      if ((e.karateMoveTimer || 0) > 0) {
        e.karateMoveTimer--;
        if (e.karateMoveTimer <= 0) e.karateMove = null;
      }
      if ((e.soldierMoveTimer || 0) > 0) {
        e.soldierMoveTimer--;
        if (e.soldierMoveTimer <= 0) e.soldierMove = null;
      }
      // 🏔️ GOTTHARD BUNKER: Enemies sealed behind closed Armored Blast Doors wait inside their chamber until breached!
      if (zone.isBunkerZone && e.state !== "ko" && game.story && game.story.specialOps && game.story.specialOps.bunker) {
        const bOp = game.story.specialOps.bunker;
        if ((e.bunkerChamber === 2 && !bOp.gate1Open) || (e.bunkerChamber === 3 && !bOp.gate2Open)) {
          e.state = "idle";
          continue;
        }
      }
      const hasQuillVenom = (e.quillPoisonTimer || 0) > 0;
      if (hasQuillVenom && e.state !== "ko") {
        e.quillPoisonTimer--;
        e.quillPoisonTick = (e.quillPoisonTick || 40) - 1;
        if (e.quillPoisonTick <= 0) {
          e.quillPoisonTick = 45;
          damageEnemy(e, Math.max(3, Math.round(4 + p.level * 1.5)), 0, false);
        }
      }
      const venomMoveMult = hasQuillVenom ? 0.52 : 1.0;
      const venomAtkRateMult = hasQuillVenom ? 0.48 : 1.0;
      const squadBuffMult = (e.allyBuffTimer || 0) > 0 ? 1.26 : (e.collabRushTimer || 0) > 0 ? 1.18 : 1.0;
      const effSpeed = e.speed * nightSpdMult * forestAggroMult * squadBuffMult * venomMoveMult;

      if (e.windWalkTimer > 0) e.windWalkTimer--;
      if (e.enemyAvatarTimer > 0) e.enemyAvatarTimer--;
      if (e.skillCd > 0) e.skillCd -= (game.isNight ? 1.35 : 1) * venomAtkRateMult;
      e.mpRegenTick = (e.mpRegenTick || 0) + 1;
      if (e.mpRegenTick >= 85) {
        e.mpRegenTick = 0;
        e.mp = Math.min(e.maxMp || 40, (e.mp || 0) + 2);
      }

      const prevEY = e.y;
      if (!e.isParagliding && !e.isHydroflying && !e.isAerial) {
        const eFloorY = e.inWater ? 0 : getSupportingPlatformY(e.x, e.z, e.y, prevEY, false);
        e.supportY = eFloorY;
        if (e.y > eFloorY || e.vy !== 0) {
          e.y += e.vy;
          e.vy -= 0.78;
          if (e.vy <= 0 && e.y <= eFloorY) {
            e.y = eFloorY;
            e.vy = 0;
          }
        } else {
          e.y = eFloorY;
        }
      } else if ((e.isAerial || e.isHydroflying) && e.state === "ko") {
        e.y = Math.max(0, e.y - 3.2);
      } else if (e.isHydroflying) {
        e.y += (68 + Math.sin(performance.now() * 0.005 + e.id) * 12 - e.y) * 0.1;
      }

      if (e.state === "ko") {
        e.x += e.vx;
        e.vx *= 0.85;
        if (e.isParagliding) e.y = Math.max(0, e.y - 2.4);
        e.stateTimer--;
        e.blinkHide = e.stateTimer < 24 && Math.floor(e.stateTimer / 3) % 2 === 0;

        if (e.stateTimer <= 0) {
          const nightRewardMult = game.isNight ? 1.35 : 1.0;
          const lootMult =
            (p.jobChfLootMult || 1.0) * (hasUnlockedPassive(p, "dividend") ? 1.35 : 1.0);
          if (hasUnlockedPassive(p, "dividend")) {
            p.hp = Math.min(p.maxHp, p.hp + 8);
            p.mp = Math.min(p.maxMp, p.mp + 8);
          }
          if (e.isParagliding || e.isAerial || e.isHydroflying) {
            const paraCash = Math.round(52 * (1 + ((e.level || 1) - 1) * 0.65) * nightRewardMult * lootMult);
            p.chf += paraCash;
            audio.sfxCoin();
            addFloatText(`+CHF ${paraCash}`, e.x - game.camX, e.z - (e.y || 95), "#4ade80");
          } else {
            dropCoins(e.x, e.z, Math.round(e.coins[0] * nightRewardMult * lootMult), Math.round(e.coins[1] * nightRewardMult * lootMult), e.inWater);
          }

          gainCombatXP(Math.round((e.xp || 22) * nightRewardMult));

          // Track active Branching Story RPG Mission / Career Shift kill progress!
          if (game.rpg && game.rpg.activeContract) {
            game.rpg.activeContract.progress = (game.rpg.activeContract.progress || 0) + 1;
            if (game.rpg.activeContract.progress >= game.rpg.activeContract.goalKills) {
              resolveActiveRpgMission(true, "cleared");
            }
          }

          const bountyMult = 1 + Math.max(0, p.level - 3) * 0.15;
          if (e.isAirportCriminal && zone.airportCode && ["ZRH", "BSL", "GVA"].includes(zone.airportCode)) {
            game.caughtAirports.add(zone.airportCode);
            const bAmt = Math.round(450 * bountyMult);
            p.chf += bAmt;
            audio.sfxBountyArrest();
            addFloatText(`🚨 ${zone.airportCode} FUGITIVE BOUNTY! +CHF ${bAmt}!`, p.x - game.camX, p.z - 140, "#fde047");
          }

          // Asia-Pacific Station Chief Defeated (Mission 6: Seoul / Singapore / Shanghai / Tokyo / Sydney)!
          if (e.isAirportCriminal && zone.apacBossId) {
            game.story.apacCleared.add(zone.apacBossId);
            const cAmt = Math.round(1250 * bountyMult);
            p.chf += cAmt;
            audio.sfxBountyArrest();
            addFloatText(`★ ${zone.apacBossId} CHIEF DEFEATED! +CHF ${cAmt}! ★`, p.x - game.camX, p.z - 140, "#4ade80");
            if (game.story.chapter === 6 && game.story.seoulDone && game.story.singaporeDone && game.story.apacCleared.size >= 2) {
              const sid = game.sessionId;
              setTimeout(() => {
                if (game.sessionId === sid) checkAdvanceChapter6();
              }, 900);
            }
          }

          const wasBoss = e.type === "boss";

          // 🎯 SWISS SPECIAL OPS KILL & OBJECTIVE TRACKING (NUCLEAR TANKS / BUNKER BOSS / AIR BASE JETS)!
          if (game.story && game.story.specialOps) {
            const ops = game.story.specialOps;
            if (zone.isNuclearPlantZone && ops.nuclear && !ops.nuclear.completed) {
              if (e.isEnemyTank) {
                ops.nuclear.tanksDestroyed++;
                if (audio.sfxTankExplode) audio.sfxTankExplode();
                addHitSparks(e.x - game.camX, e.z - 28, "#f97316", 24);
                addFloatText(
                  `💥 TERRORIST TANK DESTROYED (${Math.min(ops.nuclear.tanksRequired, ops.nuclear.tanksDestroyed)}/${ops.nuclear.tanksRequired})!`,
                  e.x - game.camX,
                  e.z - 96,
                  "#fde047"
                );
                checkCompleteNuclearOp();
              } else if (e.isNuclearBoss) {
                ops.nuclear.bossDefeated = true;
                addFloatText("☢️ COMMANDER KRYPTON DEFEATED! SECURE 3 CONSOLES [E]!", e.x - game.camX, e.z - 105, "#4ade80");
                checkCompleteNuclearOp();
              }
            }
            if (zone.isBunkerZone && ops.bunker && !ops.bunker.completed && e.isBunkerBoss) {
              ops.bunker.bossDefeated = true;
              addFloatText("🏔️ IRON KOMMANDANT DEFEATED! PRESS [E] AT REDOUBT TERMINAL!", e.x - game.camX, e.z - 108, "#4ade80");
            }
            if (zone.isAirBaseZone && ops.airbase && !ops.airbase.completed && (e.beastKind === "enemy_jet" || e.beastKind === "sky_gunship")) {
              ops.airbase.jetsDowned++;
              if (ops.airbase.jetsDowned >= ops.airbase.jetsRequired) {
                ops.airbase.completed = true;
                p.chf += 750;
                p.hp = p.maxHp;
                p.mp = p.maxMp;
                grantPlayerLevelUp(1);
                if (!game.completedCantons.has("BE")) completeCantonMission("BE");
                audio.sfxMissionComplete();
                addBubble("✈️✅ SWISS AIRSPACE SECURED! +CHF 750 & +1 LV!", p, 140);
                addFloatText("🏆 OP SKYSHIELD COMPLETE! +CHF 750 • +1 LV • BE SECURED!", VIEW_W / 2, 180, "#4ade80");
              } else {
                addFloatText(
                  `✈️ HOSTILE AIRCRAFT DOWN (${ops.airbase.jetsDowned}/${ops.airbase.jetsRequired})!`,
                  e.x - game.camX,
                  e.z - (e.y || 95) - 36,
                  "#38bdf8"
                );
              }
            }
          }

          if (e.spawnSlotKey) {
            if (!game.zoneRespawnState) game.zoneRespawnState = {};
            const rKey = getRespawnKey(game.zoneIndex, game.verticalLevel || 0);
            if (!game.zoneRespawnState[rKey]) {
              game.zoneRespawnState[rKey] = {
                killedSlots: new Set(),
                lastKillEpoch: game.nocturnalEpochs || 0,
                playerHasLeftSinceKill: false
              };
            }
            const zr = game.zoneRespawnState[rKey];
            zr.killedSlots.add(e.spawnSlotKey);
            zr.lastKillEpoch = game.nocturnalEpochs || 0;
            zr.playerHasLeftSinceKill = false;
          }
          game.enemies.splice(i, 1);

          // Check if Prime Tower Floor was just cleared -> Unlock Elevator with a DING!
          if (zone.isPrimeTower && game.enemies.length === 0) {
            game.clearedPrimeFloors.add(game.zoneIndex);
            audio.sfxElevatorDing();
            addFloatText("🛗 DING! FLOOR CLEAR — ELEVATOR UNLOCKED!", p.x - game.camX, p.z - 145, "#4ade80");
          }

          if (wasBoss) {
            game.bossDefeated = true;
            game.story.chapter = 8;
            audio.sfxVictory();
            addBubble("AMBASSADOR KELLER IS RESCUED!!", p, 140);
            const sid = game.sessionId;
            setTimeout(() => {
              if (game.sessionId === sid && game.bossDefeated) {
                game.skillTarget = null;
                game.mode = "victory";
                syncHeaderButtonStates();
              }
            }, 2200);
          }
        }
        continue;
      }

      if (e.state === "down" || e.state === "hurt") {
        const minX = e.isParagliding ? 800 : 90;
        const prevEX = e.x;
        let nextEX = Math.max(minX, Math.min(zone.width - 90, e.x + e.vx));
        if (!e.isAerial && !e.isParagliding && !e.inWater) {
          const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
          const eObs = resolveWorldObstacleCollision(prevEX, e.z, nextEX, e.z, e.y || 0, {
            extraPadX: e.isEnemyTank ? 22 : 0,
            maxZ: maxDryZ
          });
          nextEX = eObs.x;
          if (eObs.blockedX) e.vx = 0;
        }
        e.x = nextEX;
        e.vx *= 0.82;
        e.stateTimer--;
        if (e.stateTimer <= 0) e.state = "idle";
        continue;
      }

      // Crowd Control States: Stun / Hex (Frog) / Sleep / Entangling Roots!
      if (e.stunTimer > 0) {
        e.stunTimer--;
        e.vx = 0;
        e.state = "idle";
        continue;
      }
      if (e.hexTimer > 0) {
        e.hexTimer--;
        e.vx = (Math.random() - 0.5) * 1.4;
        e.x = Math.max(90, Math.min(zone.width - 90, e.x + e.vx));
        e.state = "idle";
        continue;
      }
      if (e.sleepTimer > 0) {
        e.sleepTimer--;
        e.vx = 0;
        e.state = "idle";
        continue;
      }
      if (e.rootTimer > 0) {
        e.rootTimer--;
        e.vx = 0;
        e.state = "idle";
        e.rootDotTick = (e.rootDotTick || 0) - 1;
        if (e.rootDotTick <= 0) {
          e.rootDotTick = 45;
          const dotDmg = Math.round(8 + p.level * 2.5);
          damageEnemy(e, dotDmg, 0, false);
        }
        continue;
      }

      if (zone.hasSwimmableLake && e.inWater !== p.inWater) {
        e.state = "walk";
        e.x += e.facing * (e.speed * (e.isHydroflying ? 0.75 : 0.45));
        if (e.x < 220) e.facing = 1;
        if (e.x > zone.width - 220) e.facing = -1;
        // Enemy Hydroflyers over the river/lake can spray pressurized water-jet blasts at players near the quay!
        if (e.isHydroflying && e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 220 && Math.abs(p.z - e.z) <= 85) {
          e.aiCooldown = 85;
          e.facing = p.x >= e.x ? 1 : -1;
          game.enemyOrbs.push({
            id: uidCounter++,
            owner: e,
            x: e.x + e.facing * 24,
            z: p.z,
            y: 42,
            vx: e.facing * 10.5,
            color: "#38bdf8",
            stun: false,
            damage: e.damage,
            life: 32
          });
        }
        continue;
      }

      if (zone.isParaglideZone && e.isParagliding && !p.isParagliding) {
        e.state = "walk";
        e.x += e.facing * (e.speed * 0.65);
        e.y = 85 + Math.sin(performance.now() * 0.004 + e.id) * 14;
        if (e.x < 860) e.facing = 1;
        if (e.x > zone.width - 160) e.facing = -1;
        continue;
      }

      if (e.state === "punch" || e.state === "kick" || e.state === "jumpkick") {
        if (!hasQuillVenom || e.quillPoisonTimer % 2 === 0) {
          e.stateTimer--;
        }
        if (e.stateTimer === 7 && (!hasQuillVenom || e.quillPoisonTimer % 2 === 0)) {
          // Check if a Blademaster Mirror Image Decoy (剑圣分身) intercepts the enemy swing!
          const decoyClone = game.summons.find(
            (s) =>
              s.kind === "blade_clone" &&
              s.timer > 0 &&
              Math.abs(s.x - e.x) <= 68 &&
              Math.abs(s.z - e.z) <= 36 &&
              (p.windWalkTimer > 0 || Math.abs(s.x - e.x) < Math.abs(p.x - e.x))
          );
          if (decoyClone) {
            decoyClone.timer = Math.max(0, decoyClone.timer - 40);
            addHitSparks(decoyClone.x - game.camX, decoyClone.z - 42, "#38bdf8", 8);
            addFloatText("💨 ILLUSION DECOY!", decoyClone.x - game.camX, decoyClone.z - 86, "#7dd3fc");
          } else {
            const dx = (p.x - e.x) * e.facing;
            const dz = Math.abs(p.z - e.z);
            const dy = Math.abs(p.y - e.y);
            if (dx >= -10 && dx <= 68 && dz <= 38 && dy <= 55) {
              let hitDmg = e.damage;
              if ((e.mp || 0) >= 24) {
                e.mp -= 14;
                hitDmg = Math.round(hitDmg * 1.25);
              }
              damagePlayer(hitDmg, e.facing, e);
            }
          }
        }
        if (e.stateTimer <= 0) {
          e.state = "idle";
          const baseCd = Math.round((28 + Math.floor(Math.random() * 26)) * (hasQuillVenom ? 1.65 : 1));
          e.aiCooldown = game.isNight ? Math.max(12, Math.round(baseCd * 0.62)) : baseCd;
        }
        continue;
      }

      const distToPlayer = Math.hypot(p.x - e.x, p.z - e.z);
      if (distToPlayer > 860) {
        e.state = "idle";
        continue;
      }

      e.facing = p.x >= e.x ? 1 : -1;
      if (e.aiCooldown > 0) e.aiCooldown -= (game.isNight ? 1.35 : 1) * (zone.isForestZone ? 1.45 : 1) * venomAtkRateMult;

      // Enemy Bladestorm Cyclone Active!
      if (e.enemyBladestormTimer > 0) {
        e.enemyBladestormTimer--;
        e.x += Math.sign(p.x - e.x) * (effSpeed * 1.15);
        e.z += Math.sign(p.z - e.z) * (effSpeed * 0.7);
        if (e.enemyBladestormTimer % 24 === 0 && Math.abs(p.x - e.x) <= 92 && Math.abs(p.z - e.z) <= 52) {
          damagePlayer(Math.round(e.damage * 0.95), e.facing, e);
        }
        continue;
      }

      // Cyclone Wrestler Spinning Lariat Active!
      if ((e.lariatTimer || 0) > 0) {
        e.lariatTimer--;
        e.state = "idle";
        if (e.lariatTimer % 4 === 0) e.facing *= -1;
        const prevLX = e.x;
        const prevLZ = e.z;
        let nextLX = Math.max(85, Math.min(zone.width - 85, e.x + Math.sign(p.x - e.x) * (effSpeed * 0.95)));
        let nextLZ = Math.max(Z_MIN, Math.min(Z_MAX, e.z + Math.sign(p.z - e.z) * (effSpeed * 0.6)));
        if (!e.inWater) {
          const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
          const lObs = resolveWorldObstacleCollision(prevLX, prevLZ, nextLX, nextLZ, e.y || 0, { maxZ: maxDryZ });
          nextLX = lObs.x;
          nextLZ = lObs.z;
        }
        e.x = nextLX;
        e.z = nextLZ;
        if (e.lariatTimer % 18 === 0 && Math.abs(p.x - e.x) <= 94 && Math.abs(p.z - e.z) <= 50 && Math.abs(p.y - e.y) <= 60) {
          addHitSparks(p.x - game.camX, p.z - p.y - 46, "#fb923c", 8);
          damagePlayer(Math.round(e.damage * 0.88), p.x >= e.x ? 1 : -1, e);
        }
        continue;
      }

      // --- MOTORCYCLE GANG AI (Throttle Rev Telegraph -> Wheelie Nitro Charge & Heavy Chain Brawl)! ---
      if (e.isMotoGang && !e.inWater) {
        const isCaptain = e.type === "moto_captain";
        if ((e.motoWindup || 0) > 0) {
          e.motoWindup--;
          e.vx = 0;
          if (e.motoWindup === 0) {
            e.motoChargeTimer = isCaptain ? 30 : 26;
            e.vx = e.facing * (isCaptain ? 9.4 : 8.4) * nightSpdMult;
          }
          continue;
        }
        if ((e.motoChargeTimer || 0) > 0) {
          e.motoChargeTimer--;
          e.x = Math.max(95, Math.min(zone.width - 95, e.x + e.vx));
          e.z = Math.max(Z_MIN, Math.min(Z_MAX, e.z + Math.sign(p.z - e.z) * 1.35));
          if (e.motoChargeTimer % 4 === 0) {
            addHitSparks(e.x - game.camX - e.facing * 36, e.z - 12, "#f97316", 2);
          }
          if (Math.abs(p.x - e.x) <= 56 && Math.abs(p.z - e.z) <= 38 && Math.abs(p.y - e.y) <= 34) {
            damagePlayer(Math.round(e.damage * (isCaptain ? 1.25 : 1.15)), e.facing, e);
            e.motoChargeTimer = 0;
            e.aiCooldown = game.isNight ? 38 : 56;
          }
          continue;
        }
        if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) >= 105 && Math.abs(p.x - e.x) <= 360 && Math.abs(p.z - e.z) <= 46) {
          e.motoWindup = game.isNight ? 18 : 24;
          e.aiCooldown = game.isNight ? 68 : 96;
          if (audio.sfxMotoRoar) audio.sfxMotoRoar();
          addFloatText("🏍️ BIKER CHARGE! [SPACE JUMP!]", e.x - game.camX, e.z - e.y - 96, "#fb923c");
          continue;
        }
      }

      // --- SPECIALIZED BEAST & CREATURE AI (Swooping Bats, Pouncing Dogs/Wolves/Robo-Dogs, Charging Boars, Shockwave Bears)! ---
      if (e.isBeast && !e.inWater) {
        // 1. SWOOPING BAT (Hovers above normal punch height, screeches, then dive-bombs diagonally!)
        if (e.beastKind === "bat") {
          const targetHover = (e.hoverY || 74) + Math.sin(performance.now() * 0.006 + e.id) * 9;
          if ((e.beastWindup || 0) > 0) {
            e.beastWindup--;
            e.y += (targetHover + 14 - e.y) * 0.15;
            if (e.beastWindup === 0) {
              e.beastChargeTimer = 26;
              e.vx = e.facing * 8.2 * nightSpdMult;
            }
            continue;
          }
          if ((e.beastChargeTimer || 0) > 0) {
            e.beastChargeTimer--;
            e.x = Math.max(80, Math.min(zone.width - 80, e.x + e.vx));
            e.y += (Math.max(18, p.y + 18) - e.y) * 0.22;
            if (Math.abs(p.x - e.x) <= 44 && Math.abs(p.z - e.z) <= 38 && Math.abs(p.y - e.y) <= 42) {
              damagePlayer(e.damage, e.facing, e);
              e.beastChargeTimer = 0;
              e.aiCooldown = game.isNight ? 36 : 55;
            }
            continue;
          }
          e.y += (targetHover - e.y) * 0.1;
          const bDx = p.x - e.facing * 120 - e.x;
          const bDz = p.z - e.z;
          e.x += Math.sign(bDx) * Math.min(Math.abs(bDx), effSpeed);
          e.z = Math.max(Z_MIN, Math.min(Z_MAX, e.z + Math.sign(bDz) * Math.min(Math.abs(bDz), effSpeed * 0.8)));
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 210 && Math.abs(p.z - e.z) <= 48) {
            e.beastWindup = game.isNight ? 15 : 20;
            e.aiCooldown = game.isNight ? 68 : 95;
            audio.sfxBeastWarn("bat");
            addFloatText("🦇 DIVE!! [JUMP + J]", e.x - game.camX, e.z - e.y - 42, "#fca5a5");
          }
          continue;
        }

        // 2. BERNESE BEAR (Rears up on hind legs, then unleashes a Jump-Over Ground Shockwave Ring!)
        if (e.beastKind === "bear") {
          if ((e.bearSlamWindup || 0) > 0) {
            e.bearSlamWindup--;
            e.vx = 0;
            if (e.bearSlamWindup === 0) {
              audio.sfxGroundSlam();
              triggerImpact(3, 10, 6);
              game.groundWaves.push({
                x: e.x + e.facing * 22,
                z: e.z,
                radius: 20,
                maxRadius: 195,
                life: 26,
                maxLife: 26,
                damage: Math.round(e.damage * 1.15),
                owner: e,
                isPlayerWave: false
              });
              e.aiCooldown = game.isNight ? 68 : 95;
            }
            continue;
          }
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 175 && Math.abs(p.z - e.z) <= 58) {
            e.bearSlamWindup = game.isNight ? 26 : 34;
            audio.sfxBeastWarn("bear");
            addFloatText("🐻 BEAR SLAM! [SPACE JUMP!]", e.x - game.camX, e.z - e.y - 98, "#fde047");
            continue;
          }
        }

        // 3. GUARD DOGS, TIMBER WOLVES, SHADOW LYNX, ETH ROBO-HOUNDS & WILD BOARS (Telegraphed Pounce / Charge!)
        if (["dog", "wolf", "lynx", "robodog", "boar"].includes(e.beastKind)) {
          const isLynx = e.beastKind === "lynx";
          if ((e.beastWindup || 0) > 0) {
            e.beastWindup--;
            e.vx = 0;
            if (e.beastWindup === 0) {
              e.beastChargeTimer = e.beastKind === "boar" ? 26 : isLynx ? 22 : 20;
              e.vx = e.facing * (isLynx ? 11.2 : e.beastKind === "boar" ? 8.6 : 9.4) * nightSpdMult * forestAggroMult;
              if (e.beastKind !== "boar") {
                e.vy = isLynx ? 5.6 : 4.6;
                e.y = (e.supportY || 0) + 2;
              }
            }
            continue;
          }
          if ((e.beastChargeTimer || 0) > 0) {
            e.beastChargeTimer--;
            e.x = Math.max(85, Math.min(zone.width - 85, e.x + e.vx));
            if (e.beastKind === "boar" && e.beastChargeTimer % 4 === 0) {
              addHitSparks(e.x - game.camX - e.facing * 18, e.z, "#d6d3d1", 2);
            }
            if (Math.abs(p.x - e.x) <= 46 && Math.abs(p.z - e.z) <= 36 && Math.abs(p.y - e.y) <= 34) {
              damagePlayer(e.damage, e.facing, e);
              e.beastChargeTimer = 0;
              e.aiCooldown = isLynx ? 26 : game.isNight ? 36 : 55;
            }
            continue;
          }
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) >= 75 && Math.abs(p.x - e.x) <= 265 && Math.abs(p.z - e.z) <= 42) {
            e.beastWindup = isLynx ? 10 : game.isNight ? 14 : 20;
            e.aiCooldown = isLynx ? 44 : game.isNight ? 62 : 85;
            audio.sfxBeastWarn(isLynx ? "wolf" : e.beastKind);
            const tag = isLynx ? "🐈 LYNX SLASH-POUNCE!" : e.beastKind === "boar" ? "🐗 CHARGE!" : e.beastKind === "robodog" ? "🤖 ZAP-LEAP!" : "🐕 POUNCE!";
            addFloatText(tag, e.x - game.camX, e.z - e.y - 58, "#fca5a5");
            continue;
          }
        }

        // 4. ALPINE TATZELWURM (Swiss Folklore Dragon-Cat Wyrm: Ferocious Venom Spit + Scaled Lunge!)
        if (e.beastKind === "tatzelwurm") {
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) >= 95 && Math.abs(p.x - e.x) <= 310 && Math.abs(p.z - e.z) <= 48) {
            e.aiCooldown = 58;
            audio.sfxBeastWarn("wolf");
            addFloatText("🐉 TATZELWURM VENOM!!", e.x - game.camX, e.z - e.y - 58, "#a3e635");
            game.enemyOrbs.push({
              id: uidCounter++,
              owner: e,
              x: e.x + e.facing * 26,
              z: e.z,
              y: 26,
              vx: e.facing * 11.2,
              color: "#84cc16",
              stun: false,
              damage: e.damage,
              life: 36
            });
            continue;
          }
        }

        // 5. SENNENTUNTSCHI / BERGGEIST PHANTOM (Swiss Folklore Forest Ghost: Phases & Hurls Eerie Ghost Wisps!)
        if (e.beastKind === "berggeist") {
          const gHover = (e.hoverY || 44) + Math.sin(performance.now() * 0.006 + e.id) * 10;
          e.y += (gHover - e.y) * 0.12;
          const gDx = p.x - e.facing * 155 - e.x;
          const gDz = p.z - e.z;
          e.x += Math.sign(gDx) * Math.min(Math.abs(gDx), effSpeed);
          e.z = Math.max(Z_MIN, Math.min(Z_MAX, e.z + Math.sign(gDz) * Math.min(Math.abs(gDz), effSpeed * 0.85)));
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 340 && Math.abs(p.z - e.z) <= 58) {
            e.aiCooldown = 56;
            if (audio.sfxGhostWisp) audio.sfxGhostWisp();
            // Occasional eerie folklore phantom blink behind/beside player!
            if (Math.abs(p.x - e.x) > 210 && Math.random() < 0.45) {
              e.x = Math.max(95, Math.min(zone.width - 95, p.x + (Math.random() < 0.5 ? -135 : 135)));
              e.facing = p.x >= e.x ? 1 : -1;
              addHitSparks(e.x - game.camX, e.z - e.y - 24, "#c084fc", 9);
            }
            addFloatText("👻 FOLKLORE GHOST WISP!", e.x - game.camX, e.z - e.y - 54, "#7dd3fc");
            game.enemyOrbs.push({
              id: uidCounter++,
              owner: e,
              x: e.x + e.facing * 22,
              z: e.z,
              y: Math.max(28, (p.y || 0) + 38),
              vx: e.facing * 10.8,
              color: "#c084fc",
              stun: false,
              damage: e.damage,
              life: 40
            });
          }
          continue;
        }

        // 6. AIR BASE AERIAL SQUADRON: SYNDICATE VIPER FIGHTER JET & ROTOR GUNSHIP DOGFIGHT AI!
        if (e.beastKind === "enemy_jet" || e.beastKind === "sky_gunship") {
          const isJet = e.beastKind === "enemy_jet";
          const targetAlt = (p.inFighterJet ? p.y : e.hoverY || 112) + Math.sin(performance.now() * 0.005 + e.id) * 14;
          e.y += (Math.max(68, targetAlt) - e.y) * 0.11;
          const standoffX = p.x + (e.x >= p.x ? 220 : -220);
          const aDx = Math.max(660, Math.min(zone.width - 90, standoffX)) - e.x;
          const aDz = p.z - e.z;
          e.x += Math.sign(aDx) * Math.min(Math.abs(aDx), effSpeed);
          e.z = Math.max(Z_MIN, Math.min(Z_MAX, e.z + Math.sign(aDz) * Math.min(Math.abs(aDz), effSpeed * 0.8)));
          e.facing = p.x >= e.x ? 1 : -1;
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 440 && Math.abs(p.z - e.z) <= 64) {
            e.aiCooldown = isJet ? 58 : 66;
            if (audio.sfxJetCannon) audio.sfxJetCannon();
            addFloatText(isJet ? "✈️ BOGEY MISSILE!" : "🚁 GUNSHIP SALVO!", e.x - game.camX, e.z - e.y - 46, "#fb923c");
            game.enemyOrbs.push({
              id: uidCounter++,
              owner: e,
              x: e.x + e.facing * 32,
              z: e.z,
              y: e.y,
              vx: e.facing * (isJet ? 13.5 : 11.5),
              color: isJet ? "#ef4444" : "#f97316",
              stun: false,
              damage: e.damage,
              life: 44
            });
          }
          continue;
        }

        // 7. TERRORIST BATTLE TANK & IRON GOLIATH SIEGE TANK WARFARE AI (KKW LEIBSTADT NUCLEAR PLANT)!
        if (e.beastKind === "terrorist_tank" || e.beastKind === "heavy_tank") {
          const isHeavy = e.beastKind === "heavy_tank";
          e.facing = p.x >= e.x ? 1 : -1;
          const distX = Math.abs(p.x - e.x);
          const distZ = Math.abs(p.z - e.z);
          if ((e.tankTelegraph || 0) > 0) {
            e.tankTelegraph--;
            e.state = "idle";
            if (e.tankTelegraph === 0) {
              e.aiCooldown = isHeavy ? 82 : 92;
              e.tankRecoil = 12;
              if (audio.sfxTankCannon) audio.sfxTankCannon();
              else audio.sfxGroundSlam();
              addHitSparks(e.x + e.facing * 52 - game.camX, e.z - 42, "#f97316", 10);
              game.enemyOrbs.push({
                id: uidCounter++,
                owner: e,
                isTankShell: true,
                x: e.x + e.facing * 50,
                z: e.z,
                y: 42,
                vx: e.facing * (isHeavy ? 12.6 : 11.4),
                vz: Math.max(-1.6, Math.min(1.6, (p.z - e.z) * 0.03)),
                color: isHeavy ? "#ef4444" : "#f97316",
                stun: false,
                damage: e.damage,
                life: 58
              });
            }
            continue;
          }
          // Roll into tank artillery firing standoff range (290..460px) and align Z-lane!
          if (distX > 430) {
            e.x = Math.max(760, Math.min(zone.width - 110, e.x + e.facing * effSpeed));
            e.state = "walk";
          } else if (distX < 230) {
            e.x = Math.max(760, Math.min(zone.width - 110, e.x - e.facing * effSpeed * 0.72));
            e.state = "walk";
          } else {
            e.state = "idle";
          }
          if (distZ > 18) {
            e.z = Math.max(Z_MIN + 14, Math.min(Z_MAX - 14, e.z + Math.sign(p.z - e.z) * Math.min(distZ, effSpeed * 0.65)));
          }
          if (e.aiCooldown <= 0 && distX <= 540 && distZ <= 68) {
            e.tankTelegraph = 28;
            addFloatText(isHeavy ? "🔥 SIEGE SHELL INCOMING!" : "💥 TANK CANNON LOCK!", e.x - game.camX, e.z - 84, "#fb923c");
          }
          continue;
        }

        // 8b. HUNTER COMBAT DRONE AI (Hovering Aerial Strafe + Rapid Twin Plasma Laser Bolts!)
        if (e.beastKind === "enemy_drone") {
          const hoverT = (e.hoverY || 84) + Math.sin(performance.now() * 0.008 + e.id) * 12;
          e.y += (hoverT - e.y) * 0.14;
          e.facing = p.x >= e.x ? 1 : -1;
          const desiredX = Math.max(95, Math.min(zone.width - 95, p.x - e.facing * 185));
          const dDx = desiredX - e.x;
          const dDz = p.z - e.z;
          e.x += Math.sign(dDx) * Math.min(Math.abs(dDx), effSpeed);
          e.z = Math.max(Z_MIN, Math.min(Z_MAX, e.z + Math.sign(dDz) * Math.min(Math.abs(dDz), effSpeed * 0.8)));
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 440 && Math.abs(p.z - e.z) <= 68) {
            e.aiCooldown = 54;
            if (audio.sfxDroneShot) audio.sfxDroneShot("mid");
            const dAng = Math.atan2(p.z - e.z, p.x - e.x);
            addHitSparks(e.x + e.facing * 18 - game.camX, e.z - e.y, e.skin || "#ef4444", 5);
            game.enemyOrbs.push({
              id: uidCounter++,
              owner: e,
              isDroneLaser: true,
              x: e.x + e.facing * 20,
              z: e.z,
              y: e.y - 6,
              vx: Math.cos(dAng) * 13.2,
              vz: Math.sin(dAng) * 9.5,
              color: e.skin || "#ef4444",
              damage: e.damage,
              life: 44
            });
          }
          continue;
        }

        // 8. SWISS BUNKER AUTOMATED SENTRY TURRET AI (STATIONARY TWIN-LASER GUN POD)!
        if (e.beastKind === "bunker_turret") {
          e.vx = 0;
          e.vz = 0;
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = "idle";
          const distX = Math.abs(p.x - e.x);
          const distZ = Math.abs(p.z - e.z);
          if (e.aiCooldown <= 0 && distX <= 520 && distZ <= 78) {
            e.aiCooldown = 62;
            if (audio.sfxTurretFire) audio.sfxTurretFire();
            else audio.sfxDroneShot("mid");
            addHitSparks(e.x + e.facing * 32 - game.camX, e.z - 38, "#ef4444", 6);
            game.enemyOrbs.push({
              id: uidCounter++,
              owner: e,
              isTurretBolt: true,
              x: e.x + e.facing * 32,
              z: e.z,
              y: 38,
              vx: e.facing * 14.2,
              vz: Math.max(-1.8, Math.min(1.8, (p.z - e.z) * 0.035)),
              color: "#ef4444",
              stun: false,
              damage: e.damage,
              life: 44
            });
          }
          continue;
        }
      }

      // Cast Enemy Mythic Hero Skill when off cooldown!
      if (tryCastEnemySkill(e)) {
        continue;
      }

      const plan = squadPlan.get(e.id);
      const canEngageMelee =
        (plan && plan.mode === "melee") ||
        (!plan && attackersCount < maxSimultaneousAttackers) ||
        e.type === "boss" ||
        e.onSkis ||
        e.isParagliding ||
        e.isHydroflying ||
        e.isAirportCriminal;

      // Subtle Squad Anti-Clump Separation so collaborating enemies fan out cleanly!
      let sepX = 0;
      let sepZ = 0;
      if (squadHumanEnemies.length >= 2) {
        for (const other of game.enemies) {
          if (other === e || other.state === "ko" || other.inWater !== e.inWater) continue;
          const ox = e.x - other.x;
          const oz = e.z - other.z;
          if (Math.abs(ox) < 34 && Math.abs(oz) < 18) {
            sepX += (ox >= 0 ? 1 : -1) * 0.85;
            sepZ += (oz >= 0 ? 1 : -1) * 0.55;
          }
        }
      }

      if (canEngageMelee) {
        attackersCount++;
        if (e.isParagliding || e.isHydroflying) e.y += (Math.max(e.isHydroflying ? 48 : 0, p.y) - e.y) * 0.09;
        const desiredSide = plan ? plan.side : -e.facing;
        const rawTargetX = p.x + desiredSide * 52;
        const targetX = Math.max(95, Math.min(zone.width - 95, rawTargetX));
        const targetZ = p.z + (plan ? plan.zOff * 0.5 : 0);
        const dx = targetX - e.x;
        const dz = targetZ - e.z;
        e.facing = p.x >= e.x ? 1 : -1;

        if (Math.abs(dx) <= 22 && Math.abs(dz) <= 24) {
          e.state = "idle";
          if (e.aiCooldown <= 0) {
            if (e.isBoxer) {
              // Pure Heavyweight Championship Boxer: snappy jabs, crosses & hooks ONLY — never kicks!
              e.state = "punch";
            } else if (e.isKarate) {
              // Authentic Shotokan Karateka: crisp high kicks & flying jump-kicks mixed with reverse chops!
              const rK = Math.random();
              e.state = rK < 0.56 ? "kick" : rK < 0.72 ? "jumpkick" : "punch";
              if (e.state === "jumpkick" && e.y <= (e.supportY || 0) + 2) {
                e.vy = 6.2;
                e.y = (e.supportY || 0) + 2;
              }
            } else if (e.isMatrixAgent) {
              e.state = Math.random() < 0.52 ? "kick" : "punch";
            } else if (e.isAxeGang || e.isSoldier || e.isGymBro || e.isMechBot) {
              e.state = Math.random() < 0.22 ? "kick" : "punch";
            } else {
              e.state = Math.random() < 0.38 ? "kick" : "punch";
            }
            e.stateTimer = e.isBoxer ? 11 : e.onSkis || e.isParagliding || e.isKarate || e.isMatrixAgent ? 12 : (e.allyBuffTimer || 0) > 0 || game.isNight ? 11 : 14;
          }
        } else {
          e.state = "walk";
          const prevEX = e.x;
          const prevEZ = e.z;
          let nextEX = Math.max(85, Math.min(zone.width - 85, e.x + Math.sign(dx) * Math.min(Math.abs(dx), effSpeed) + sepX));
          if (e.isParagliding) nextEX = Math.max(820, nextEX);
          let nextEZ = e.z + Math.sign(dz) * Math.min(Math.abs(dz), effSpeed * 0.75) + sepZ;
          if (zone.hasSwimmableLake) {
            const wl = zone.waterZStart || (zone.isIndoorPool ? 492 : 536);
            nextEZ = e.inWater ? Math.max(wl + 8, Math.min(Z_MAX, nextEZ)) : Math.max(Z_MIN, Math.min(wl - 8, nextEZ));
          } else {
            nextEZ = Math.max(Z_MIN, Math.min(Z_MAX, nextEZ));
          }
          if (!e.isAerial && !e.isParagliding && !e.inWater) {
            const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
            const eObs = resolveWorldObstacleCollision(prevEX, prevEZ, nextEX, nextEZ, e.y || 0, {
              extraPadX: e.isEnemyTank ? 22 : 0,
              maxZ: maxDryZ
            });
            nextEX = eObs.x;
            nextEZ = eObs.z;
            if (eObs.blockedX && eObs.hitBox) {
              // Steer intelligently around the street blockage instead of stalling against it!
              const preferDown = p.z >= eObs.hitBox.cz;
              const canDown = eObs.hitBox.cz + eObs.hitBox.halfZ + 8 <= maxDryZ;
              const canUp = eObs.hitBox.cz - eObs.hitBox.halfZ - 8 >= Z_MIN;
              const detourDir = preferDown ? (canDown ? 1 : -1) : canUp ? -1 : 1;
              nextEZ = Math.max(Z_MIN, Math.min(maxDryZ, nextEZ + detourDir * Math.max(1.8, effSpeed * 0.85)));
            }
          }
          e.x = nextEX;
          e.z = nextEZ;
        }
      } else {
        // Tactical Caster / Flanker Standoff Position: Maintain clear spell sightlines & flank readiness!
        const flankSide = plan ? plan.side : e.x >= p.x ? 1 : -1;
        const standoffDist = plan && plan.mode === "caster_flank" ? 175 : 118;
        const desiredFlankX = Math.max(95, Math.min(zone.width - 95, p.x + flankSide * standoffDist));
        const desiredFlankZ = p.z + (plan ? plan.zOff : 0);
        const fDx = desiredFlankX - e.x;
        const fDz = desiredFlankZ - e.z;
        e.facing = p.x >= e.x ? 1 : -1;
        if (Math.abs(fDx) > 14 || Math.abs(fDz) > 12) {
          e.state = "walk";
          const prevEX = e.x;
          const prevEZ = e.z;
          let nextEX = Math.max(85, Math.min(zone.width - 85, e.x + Math.sign(fDx) * Math.min(Math.abs(fDx), effSpeed * 0.85) + sepX));
          let nextEZ = e.z + Math.sign(fDz) * Math.min(Math.abs(fDz), effSpeed * 0.68) + sepZ;
          if (zone.hasSwimmableLake) {
            const wl = zone.waterZStart || (zone.isIndoorPool ? 492 : 536);
            nextEZ = e.inWater ? Math.max(wl + 8, Math.min(Z_MAX, nextEZ)) : Math.max(Z_MIN, Math.min(wl - 8, nextEZ));
          } else {
            nextEZ = Math.max(Z_MIN, Math.min(Z_MAX, nextEZ));
          }
          if (!e.isAerial && !e.isParagliding && !e.inWater) {
            const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
            const eObs = resolveWorldObstacleCollision(prevEX, prevEZ, nextEX, nextEZ, e.y || 0, {
              extraPadX: e.isEnemyTank ? 22 : 0,
              maxZ: maxDryZ
            });
            nextEX = eObs.x;
            nextEZ = eObs.z;
            if (eObs.blockedX && eObs.hitBox) {
              // Steer intelligently around the street blockage instead of stalling against it!
              const preferDown = p.z >= eObs.hitBox.cz;
              const canDown = eObs.hitBox.cz + eObs.hitBox.halfZ + 8 <= maxDryZ;
              const canUp = eObs.hitBox.cz - eObs.hitBox.halfZ - 8 >= Z_MIN;
              const detourDir = preferDown ? (canDown ? 1 : -1) : canUp ? -1 : 1;
              nextEZ = Math.max(Z_MIN, Math.min(maxDryZ, nextEZ + detourDir * Math.max(1.8, effSpeed * 0.85)));
            }
          }
          e.x = nextEX;
          e.z = nextEZ;
        } else {
          e.state = "idle";
        }
      }
    }

    // NOTE: Random mid-scene enemy pop-ups removed!
    // Once killed, enemies stay dead until BOTH a nocturnal change occurs AND the character leaves & re-enters the scene!

    for (let i = game.coins.length - 1; i >= 0; i--) {
      const c = game.coins[i];
      if (c.y > 0 || c.vy !== 0) {
        c.x += c.vx;
        c.y += c.vy;
        c.vy -= 0.68;
        if (c.y <= 0) {
          c.y = 0;
          c.vy = 0;
          c.vx = 0;
        }
      }
      if (c.y < 26 && Math.abs(p.x - c.x) < 48 && Math.abs(p.z - c.z) < 40) {
        p.chf += c.value;
        audio.sfxCoin();
        addFloatText(`+CHF ${c.value}`, c.x - game.camX, c.z - 52, "#4ade80");
        game.coins.splice(i, 1);
      }
    }

    for (let i = game.particles.length - 1; i >= 0; i--) {
      const pt = game.particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (--pt.timer <= 0) game.particles.splice(i, 1);
    }
    for (let i = game.bubbles.length - 1; i >= 0; i--) {
      if (--game.bubbles[i].timer <= 0) game.bubbles.splice(i, 1);
    }
    for (let i = game.floatTexts.length - 1; i >= 0; i--) {
      const ft = game.floatTexts[i];
      ft.y += ft.vy;
      if (--ft.timer <= 0) game.floatTexts.splice(i, 1);
    }
  }

  // --- HUD WITH TRILINGUAL LABELS & ALL 16 MYTHIC HERO ABILITY BARS! ---
  function drawHUD() {
    const p = game.player;
    const zone = getActiveZone();
    const ultOn = p.demonTimer > 0 || p.ultTimer > 0;

    drawRect(ctx, 0, 0, VIEW_W, 64, "rgba(9, 13, 22, 0.93)");
    drawRect(ctx, 0, 64, VIEW_W, 2, "#334155");

    // 1. Hero Canton Flag + Skill Level Pill (Pulses Radiant Gold on Level Up!)
    const lvGlow = (p.levelUpTimer || 0) > 0;
    const lvBg = lvGlow ? "#ca8a04" : ultOn ? "#581c87" : "#1e3a8a";
    const lvBorder = lvGlow ? "#ffffff" : ultOn ? "#4ade80" : "#fde047";
    drawRoundedBox(ctx, 10, 10, 92, 44, 8, lvBg, lvBorder, lvGlow ? 3.2 : 2);
    if (p.cantonCode && drawCantonFlag) {
      drawCantonFlag(ctx, p.cantonCode, 15, 14, 24);
      drawCrispText(ctx, `LV.${p.level}`, 68, 31, { size: lvGlow ? 16.5 : 15.5, align: "center", color: lvGlow ? "#ffffff" : "#fde047" });
    } else {
      drawCrispText(ctx, `LV.${p.level}`, 56, 30, { size: lvGlow ? 18.5 : 17.5, align: "center", color: lvGlow ? "#ffffff" : "#fde047" });
    }
    drawRect(ctx, 18, 42, 76, 6, "#090d16");
    drawRect(ctx, 18, 42, Math.round(76 * Math.min(1, p.xp / p.xpNext)), 6, "#38bdf8");

    // 2. Dual Stacked HP (or Active Tank Armor / Robot Armor / Mounted Bike HP!) & Hero MP Bars (strictly clamped to 0..1)!
    if (p.inTank && (p.tankHp || 0) > 0) {
      drawRoundedBox(ctx, 108, 9, 158, 20, 5, "#0f172a", "#4ade80", 1.8);
      const tRatio = Math.min(1, Math.max(0, p.tankHp / Math.max(1, p.tankMaxHp || 650)));
      const tCol = tRatio > 0.5 ? "#22c55e" : tRatio > 0.25 ? "#eab308" : "#ef4444";
      if (tRatio > 0) drawRoundedBox(ctx, 110, 11, Math.max(6, Math.round(154 * tRatio)), 16, 4, tCol);
      drawCrispText(ctx, `🛡️${p.tankHp}/${p.tankMaxHp}`, 270, 24, { size: 12, color: "#4ade80", family: FONT_MONO });
    } else if (p.inRobot && (p.robotHp || 0) > 0) {
      drawRoundedBox(ctx, 108, 9, 158, 20, 5, "#0f172a", "#38bdf8", 1.8);
      const rRatio = Math.min(1, Math.max(0, p.robotHp / Math.max(1, p.robotMaxHp || 260)));
      const rCol = rRatio > 0.5 ? "#06b6d4" : rRatio > 0.25 ? "#eab308" : "#ef4444";
      if (rRatio > 0) drawRoundedBox(ctx, 110, 11, Math.max(6, Math.round(154 * rRatio)), 16, 4, rCol);
      drawCrispText(ctx, `🤖${p.robotHp}/${p.robotMaxHp}`, 270, 24, { size: 12, color: "#67e8f9", family: FONT_MONO });
    } else if (p.microRide && (p.microHp || 0) > 0) {
      const isBike = p.microRide === "publibike";
      const mMax = Math.max(1, p.microMaxHp || (isBike ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP));
      const mRatio = Math.min(1, Math.max(0, p.microHp / mMax));
      const mCol = mRatio > 0.5 ? (isBike ? "#0284c7" : "#14b8a6") : mRatio > 0.25 ? "#eab308" : "#ef4444";
      drawRoundedBox(ctx, 108, 9, 158, 20, 5, "#0f172a", "#fde047", 1.8);
      if (mRatio > 0) drawRoundedBox(ctx, 110, 11, Math.max(6, Math.round(154 * mRatio)), 16, 4, mCol);
      drawCrispText(ctx, `${isBike ? "🚲" : "🛴"}${p.microHp}/${mMax} [G]`, 270, 24, {
        size: 11.5,
        color: "#fde047",
        family: FONT_MONO
      });
    } else {
      drawRoundedBox(ctx, 108, 9, 158, 20, 5, "#1e293b", "#475569", 1.5);
      const hpRatio = Math.min(1, Math.max(0, p.hp / Math.max(1, p.maxHp)));
      const barCol = hpRatio > 0.5 ? "#22c55e" : hpRatio > 0.25 ? "#eab308" : "#ef4444";
      if (hpRatio > 0) drawRoundedBox(ctx, 110, 11, Math.max(6, Math.round(154 * hpRatio)), 16, 4, barCol);
      drawCrispText(
        ctx,
        p.robotModel && (p.robotHp || 0) > 0
          ? `${t("hudHp")} ${p.hp} • [F]🤖${p.robotHp}`
          : p.parkedMicro && p.parkedMicro.zoneId === game.zoneIndex && (p.parkedMicro.hp || 0) > 0
          ? `${t("hudHp")} ${p.hp} • [G]🚲${p.parkedMicro.hp}`
          : `${t("hudHp")} ${p.hp}/${p.maxHp}`,
        270,
        24,
        { size: 11.5, color: "#f8fafc", family: FONT_MONO }
      );
    }

    drawRoundedBox(ctx, 108, 34, 158, 20, 5, "#0f172a", "#0284c7", 1.5);
    const mpRatio = Math.min(1, Math.max(0, (p.mp || 0) / Math.max(1, p.maxMp || 65)));
    if (mpRatio > 0) drawRoundedBox(ctx, 110, 36, Math.max(6, Math.round(154 * mpRatio)), 16, 4, "#0284c7");
    drawCrispText(ctx, `${t("hudMp")} ${p.mp}/${p.maxMp}`, 272, 49, { size: 12.5, color: "#7dd3fc", family: FONT_MONO });

    // 3. CHF Wallet (+ Pocket [U] Badge)
    drawRoundedBox(ctx, 378, 10, 132, 44, 8, "#162033", "#22c55e", 1.5);
    drawCrispText(ctx, `CHF ${p.chf}`, 444, 32, { size: 17, align: "center", color: "#4ade80", family: FONT_MONO });
    drawCrispText(
      ctx,
      p.bag ? t("hudPocketReady") : p.heroNameObj ? locText(p.heroNameObj) : t("hudWallet"),
      444,
      49,
      { size: 10.5, align: "center", color: p.bag ? "#fde047" : "#93c5fd", outline: null }
    );

    // 4. MYTHIC 4-SLOT HERO ABILITY BAR (Localized in EN / 中文 / DE)!
    const hSkills = p.heroSkills || HERO_SKILLS;
    hSkills.forEach((sk, idx) => {
      const sx = 520 + idx * 114;
      const skKey = sk.kind || sk.id;
      const unlocked = p.level >= sk.unlockLv;
      const cd = p.skillCds[skKey] || 0;
      const reqMp = computeSkillMpCost ? computeSkillMpCost(sk, p.level) : sk.mpCost;
      const enoughMp = p.mp >= reqMp;
      const isUltSlotActive = idx === 3 && ultOn;

      const isPassive = Boolean(sk.isPassive);
      const bg = !unlocked
        ? "#0f172a"
        : isPassive
        ? "#064e3b"
        : isUltSlotActive
        ? "#581c87"
        : cd > 0 || !enoughMp
        ? "#1e293b"
        : "#172554";
      const border = !unlocked
        ? "#334155"
        : isPassive
        ? "#4ade80"
        : isUltSlotActive
        ? "#4ade80"
        : cd > 0
        ? "#64748b"
        : enoughMp
        ? sk.color
        : "#0284c7";

      drawRoundedBox(ctx, sx, 9, 108, 46, 8, bg, border, isUltSlotActive || (isPassive && unlocked) ? 2.5 : 2);
      const rawName = locText(sk.name);
      const cleanName = rawName.replace(/\(.*\)/, "").trim();
      const shortTitle = `${idx + 1}:${cleanName.length > 9 ? cleanName.slice(0, 8) + "…" : cleanName}`;
      drawCrispText(ctx, shortTitle, sx + 54, 27, {
        size: 12.5,
        align: "center",
        color: !unlocked ? "#64748b" : isPassive ? "#86efac" : isUltSlotActive ? "#4ade80" : "#ffffff",
        outline: null
      });

      let subLabel = isPassive ? t("hudPassiveAuto") : `${reqMp} MP`;
      let subCol = isPassive ? "#4ade80" : enoughMp ? "#7dd3fc" : "#f87171";
      if (!unlocked) {
        subLabel = `🔒 Lv.${sk.unlockLv}`;
        subCol = "#64748b";
      } else if (isUltSlotActive) {
        const rem = Math.max(p.demonTimer || 0, p.ultTimer || 0);
        subLabel = `★ ${Math.ceil(rem / 60)}s`;
        subCol = "#fde047";
      } else if (cd > 0) {
        const secRem = Math.ceil(cd / 60);
        subLabel =
          cd >= 3600
            ? `${t("hudCooldown")} ${Math.floor(secRem / 60)}:${String(secRem % 60).padStart(2, "0")}`
            : `${t("hudCooldown")} ${(cd / 60).toFixed(1)}s`;
        subCol = "#cbd5e1";
      }
      drawCrispText(ctx, subLabel, sx + 54, 46, {
        size: 11,
        align: "center",
        family: FONT_MONO,
        color: subCol,
        outline: null
      });
    });

    // 5. Location + Country / Canton Flag + Street Minimap + 26-Canton Counter
    const hudCanton = getZoneCantonCode ? getZoneCantonCode(zone) : null;
    if (hudCanton && drawCantonFlag) {
      drawCantonFlag(ctx, hudCanton, VIEW_W - 44, 7, 22);
    } else if (window.ZCR.drawCountryFlag && window.ZCR.getZoneCountryCode) {
      window.ZCR.drawCountryFlag(ctx, window.ZCR.getZoneCountryCode(zone), VIEW_W - 44, 7, 21);
    }
    drawCrispText(ctx, `${zone.shortName}`, VIEW_W - 52, 24, { size: 15, align: "right", color: "#fde047" });
    const mapX = VIEW_W - 284;
    const mapW = 266;
    drawRoundedBox(ctx, mapX, 34, mapW, 14, 7, "#1e293b", "#64748b", 1.5);
    for (const d of zone.doors) drawRect(ctx, mapX + (d.x / zone.width) * mapW - 2, 36, 4, 10, "#facc15");
    for (const s of zone.transitStops) drawRect(ctx, mapX + (s.x / zone.width) * mapW - 2, 36, 4, 10, "#38bdf8");
    const dotX = mapX + Math.max(6, Math.min(mapW - 6, (p.x / zone.width) * mapW));
    ctx.beginPath();
    ctx.arc(dotX, 41, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#ef4444";
    ctx.fill();

    // LIVE MISSION OBJECTIVE STRIP RIGHT UNDER HUD (Shows Active RPG Story/Shift Contract OR Classic Mission!)
    if (!game.bossDefeated) {
      const activeRpgC = game.rpg && game.rpg.activeContract ? game.rpg.activeContract : null;
      const hudInfo = getActiveMissionHudInfo
        ? getActiveMissionHudInfo(game.story, p, game.zoneIndex, game.completedCantons.size)
        : null;
      let hintStr = "";
      if (activeRpgC) {
        const secLeft = Math.max(0, Math.ceil((activeRpgC.timerTicks || 0) / 60));
        hintStr = `📜 ${locText(activeRpgC.title)} (${activeRpgC.progress}/${activeRpgC.goalKills}) • ⏱️ ${secLeft}s • 🌍 ${game.rpg.worldState.toUpperCase()}`;
      } else {
        hintStr = hudInfo
          ? hudInfo.hintText
          : getCurrentMission(game.story).hudHint({
              zoneIndex: game.zoneIndex,
              foxStep: game.story.foxStep,
              learnedSwiss: p.learnedSwiss,
              heidiDone: Boolean(game.story.heidiDone),
              federerDone: Boolean(game.story.federerDone),
              munichDone: game.story.munichDone,
              canadaDone: game.story.canadaDone,
              seoulDone: game.story.seoulDone,
              singaporeDone: game.story.singaporeDone,
              apacCleared: game.story.apacCleared,
              cantonsDone: game.completedCantons.size
            });
      }
      const isAlertState = Boolean(
        (game.rpg && (game.rpg.worldState === "lockdown" || game.rpg.worldState === "blackout")) ||
        (hudInfo && hudInfo.isSpecialOp)
      );
      drawRect(ctx, 0, 66, VIEW_W, 28, isAlertState ? "rgba(69, 10, 10, 0.9)" : "rgba(15, 23, 42, 0.88)");
      drawCrispText(ctx, `🎯 ${hintStr}`, (VIEW_W - 140) / 2, 85, {
        size: 13.5,
        align: "center",
        color: isAlertState ? "#fde047" : game.story.chapter >= 5 ? "#fca5a5" : "#fde047",
        outline: null
      });
      // Bright Clickable "📖 STORY [B]" Pill Right Inside the Objective Bar!
      drawRoundedBox(ctx, VIEW_W - 144, 69, 134, 22, 6, "#1d4ed8", "#fde047", 1.5);
      drawCrispText(ctx, "📖 STORY [B]", VIEW_W - 77, 84, {
        size: 11.5,
        align: "center",
        family: FONT_MONO,
        color: "#ffffff",
        outline: null
      });
    }

    // LIVE 26-CANTON PROGRESS PILL (TOP-LEFT UNDER MISSION BAR — CLICK OR PRESS [C]!)
    drawRoundedBox(
      ctx,
      12,
      98,
      234,
      30,
      8,
      game.completedCantons.size >= 26 ? "rgba(6, 78, 59, 0.92)" : "rgba(15, 23, 42, 0.9)",
      game.completedCantons.size >= 26 ? "#4ade80" : "#facc15",
      1.8
    );
    if (hudCanton && drawCantonFlag) {
      drawCantonFlag(ctx, hudCanton, 20, 103, 20);
    } else {
      drawSwissFlag(ctx, 20, 103, 20);
    }
    drawCrispText(
      ctx,
      `CANTONS: ${game.completedCantons.size}/26 [C]`,
      138,
      118,
      {
        size: 13,
        align: "center",
        family: FONT_MONO,
        color: game.completedCantons.size >= 26 ? "#4ade80" : "#fde047",
        outline: null
      }
    );

    // LIVE CLICKABLE MISSION GUIDE PILL RIGHT BESIDE CANTONS (x: 254..468, y: 98..128 — CLICK OR PRESS [B / N]!)
    drawRoundedBox(ctx, 254, 98, 214, 30, 8, "rgba(153, 27, 27, 0.92)", "#fde047", 1.8);
    drawCrispText(ctx, t("hudMissionGuidePill"), 361, 118, {
      size: 12.5,
      align: "center",
      family: FONT_MONO,
      color: "#fde047",
      outline: null
    });

    // LIVE OWNED GEAR & MOUNT SHORTCUT PILLS (TOP-RIGHT UNDER MISSION BAR — ALWAYS SHOWS EXACT KEYS!)
    const gearPills = [];
    if (zone.isNuclearPlantZone) {
      gearPills.push({
        label: p.inTank ? t("hudHintTankExit", { hp: p.tankHp || 0 }) : t("hudHintTankEnter"),
        active: Boolean(p.inTank),
        border: "#4ade80"
      });
    }
    if (p.robotModel && (p.robotHp || 0) > 0) {
      gearPills.push({
        label: p.inRobot ? t("hudHintRobotExit", { hp: p.robotHp }) : t("hudHintRobotEnter"),
        active: Boolean(p.inRobot),
        border: "#38bdf8"
      });
    }
    if (p.microRide && (p.microHp || 0) > 0) {
      gearPills.push({
        label: t("hudHintBikeLeave", { hp: p.microHp }),
        active: true,
        border: "#fde047"
      });
    } else if (p.parkedMicro && p.parkedMicro.zoneId === game.zoneIndex && (p.parkedMicro.hp || 0) > 0) {
      gearPills.push({
        label: t("hudHintBikeRemount"),
        active: false,
        border: "#fde047"
      });
    } else if (findNearbyMicroDock()) {
      gearPills.push({
        label: t("hudHintBikeDock"),
        active: false,
        border: "#38bdf8"
      });
    }
    if (p.paraglideGear || zone.isParaglideZone) {
      gearPills.push({
        label: p.isParagliding
          ? t("hudHintParaOn")
          : p.paraglideGear
          ? t("hudHintParaReady")
          : t("hudHintParaBuy"),
        active: Boolean(p.isParagliding),
        border: p.paraglideGear ? "#4ade80" : "#facc15"
      });
    }
    if (p.hydroflyGear || p.swimGear || zone.hasSwimmableLake) {
      gearPills.push({
        label:
          p.waterGearMode === "hydrofly"
            ? t("hudHintHydroOn")
            : p.waterGearMode === "swim"
            ? t("hudHintSwimOn")
            : p.hydroflyGear
            ? t("hudHintHydroReady")
            : p.swimGear
            ? t("hudHintSwimReady")
            : t("hudHintWaterBuy"),
        active: Boolean(p.waterGearMode),
        border: p.hydroflyGear || p.swimGear ? "#38bdf8" : "#facc15"
      });
    }

    if (Array.isArray(p.ownedWatches) && p.ownedWatches.length > 0) {
      const wSpec = getEquippedWatchSpec(p);
      const pct = Math.round(((wSpec && wSpec.speedBonus) || 0.14) * 100);
      gearPills.push({
        label: wSpec
          ? t("hudWatchActive", { name: wSpec.shortName, pct })
          : t("hudWatchOff"),
        active: Boolean(wSpec),
        border: "#facc15"
      });
    }

    if (gearPills.length > 0) {
      let curRightX = VIEW_W - 12;
      let rowY = 132;
      gearPills.forEach((gp) => {
        const pw = Math.max(154, Math.min(228, gp.label.length * 8.4 + 22));
        if (curRightX - pw < 262) {
          curRightX = VIEW_W - 12;
          rowY += 32;
        }
        const px = curRightX - pw;
        drawRoundedBox(
          ctx,
          px,
          rowY,
          pw,
          28,
          7,
          gp.active ? "rgba(6, 78, 59, 0.94)" : "rgba(15, 23, 42, 0.92)",
          gp.active ? "#4ade80" : gp.border,
          1.8
        );
        drawCrispText(ctx, gp.label, px + pw / 2, rowY + 19, {
          size: 11.5,
          align: "center",
          family: FONT_MONO,
          color: gp.active ? "#86efac" : "#f8fafc",
          outline: null
        });
        curRightX = px - 8;
      });
    }

    const boss = game.enemies.find((e) => e.type === "boss" && e.hp > 0);
    if (boss) {
      drawRoundedBox(ctx, 320, 100, 640, 38, 10, "#090d16", "#facc15", 2.5);
      drawRoundedBox(ctx, 326, 106, 628, 26, 6, "#450a0a");
      const bw = Math.max(6, Math.min(624, Math.round(624 * Math.max(0, boss.hp / Math.max(1, boss.maxHp)))));
      drawRoundedBox(ctx, 328, 108, bw, 22, 5, "#dc2626");
      drawCrispText(ctx, `LV.${boss.level} BOSS: BIG UELI — DEFEAT HIM TO RESCUE AMBASSADOR KELLER!`, 640, 125, {
        size: 15,
        align: "center",
        color: "#fef08a"
      });
    }

    // LIVE FREEZE / STUN / ROOT / DIZZY / POISON COUNTDOWN BANNER (Stacks cleanly below Boss bar when Boss is present!)
    if ((p.resurrectTimer || 0) <= 0) {
      let ccTicks = 0;
      let ccMax = 120;
      let ccTitle = "";
      let ccCol = "#38bdf8";
      if ((p.dizzyTimer || 0) > 0) {
        ccTicks = p.dizzyTimer;
        ccMax = 180;
        ccTitle = t("statusDizzyTimer", { sec: (ccTicks / 60).toFixed(1) });
        ccCol = "#f472b6";
      } else if ((p.stunTimer || 0) > 0) {
        ccTicks = p.stunTimer;
        ccMax = 60;
        ccTitle = t("statusStunTimer", { sec: (ccTicks / 60).toFixed(1) });
        ccCol = "#fde047";
      } else if ((p.rootTimer || 0) > 0) {
        ccTicks = p.rootTimer;
        ccMax = 70;
        ccTitle = t("statusRootTimer", { sec: (ccTicks / 60).toFixed(1) });
        ccCol = "#4ade80";
      } else if ((p.slowTimer || 0) > 0 && (p.poisonTimer || 0) <= 0) {
        ccTicks = p.slowTimer;
        ccMax = 120;
        ccTitle = t("statusFrozenTimer", { sec: (ccTicks / 60).toFixed(1) });
        ccCol = "#38bdf8";
      } else if ((p.poisonTimer || 0) > 0) {
        ccTicks = p.poisonTimer;
        ccMax = 390;
        ccTitle = t("statusPoisonTimer", { sec: (ccTicks / 60).toFixed(1) });
        ccCol = "#a3e635";
      }

      if (ccTicks > 0) {
        const secStr = (ccTicks / 60).toFixed(1);
        const boxW = 540;
        const boxX = Math.round((VIEW_W - boxW) / 2);
        const boxY = boss ? 144 : 98;
        drawRoundedBox(ctx, boxX, boxY, boxW, 48, 10, "rgba(15, 23, 42, 0.94)", ccCol, 2.5);
        drawCrispText(ctx, ccTitle, VIEW_W / 2, boxY + 19, {
          size: 14.5,
          align: "center",
          family: FONT_MONO,
          color: ccCol,
          outline: null
        });
        drawCrispText(ctx, t("statusCleanseHint", { sec: secStr }), VIEW_W / 2, boxY + 34, {
          size: 11,
          align: "center",
          color: "#e2e8f0",
          outline: null
        });
        const barW = boxW - 36;
        drawRect(ctx, boxX + 18, boxY + 40, barW, 5, "#090d16");
        drawRect(ctx, boxX + 18, boxY + 40, Math.max(6, Math.round(barW * Math.min(1, ccTicks / ccMax))), 5, ccCol);
      }
    }

    // LIVE TIME-OF-DAY (DAY / EVENING / NIGHT) & CITY WEATHER BADGE!
    const tdInfo = getTimeOfDayInfo ? getTimeOfDayInfo(game.worldMinutes) : { clockStr: "10:30", phase: "day" };
    const phaseIcon =
      tdInfo.phase === "night"
        ? "🌙"
        : tdInfo.phase === "dusk"
        ? "🌆"
        : tdInfo.phase === "dawn"
        ? "🌅"
        : "☀️";
    const phaseLabel =
      tdInfo.phase === "night"
        ? t("timeNight")
        : tdInfo.phase === "dusk"
        ? t("timeDusk")
        : tdInfo.phase === "dawn"
        ? t("timeDawn")
        : t("timeDay");
    const wKind = game.weather || "sunny";
    const wIcon = wKind === "rainy" ? "🌧️" : wKind === "snowy" ? "❄️" : wKind === "indoor" ? "🏛️" : "☀️";
    const wLabel =
      wKind === "rainy"
        ? t("weatherRainy")
        : wKind === "snowy"
        ? t("weatherSnowy")
        : wKind === "indoor"
        ? t("weatherIndoor")
        : t("weatherSunny");

    const envBg = tdInfo.phase === "night" ? "rgba(30, 27, 75, 0.92)" : tdInfo.phase === "dusk" ? "rgba(67, 20, 7, 0.9)" : "rgba(15, 23, 42, 0.88)";
    const envBorder = tdInfo.phase === "night" ? "#f87171" : tdInfo.phase === "dusk" ? "#fb923c" : "#38bdf8";
    drawRoundedBox(ctx, VIEW_W - 298, 98, 286, 30, 8, envBg, envBorder, 1.8);
    drawCrispText(
      ctx,
      `${phaseIcon} ${tdInfo.clockStr} ${phaseLabel}  •  ${wIcon} ${wLabel}`,
      VIEW_W - 155,
      118,
      {
        size: 12.5,
        align: "center",
        family: FONT_MONO,
        color: tdInfo.phase === "night" ? "#fca5a5" : "#fef08a",
        outline: null
      }
    );

    // LIVE VERTICAL FLOOR INDICATOR (2F UPPER ROOFTOP / 1F STREET / B1 UNDERGROUND)!
    const baseZ = ZONES[game.zoneIndex];
    const vSpec = zoneSupportsVerticalScenes ? zoneSupportsVerticalScenes(baseZ) : null;
    if (vSpec && (vSpec.hasUpper || vSpec.hasUnderground)) {
      const vLvl = game.verticalLevel || 0;
      const fBg =
        vLvl > 0
          ? "rgba(3, 105, 161, 0.90)"
          : vLvl < 0
          ? "rgba(120, 53, 15, 0.92)"
          : "rgba(15, 23, 42, 0.86)";
      const fBorder = vLvl > 0 ? "#38bdf8" : vLvl < 0 ? "#facc15" : "#64748b";
      const fText =
        vLvl > 0
          ? "🏢 2F UPPER FLOOR  •  ▼ 1F STREET"
          : vLvl < 0
          ? "🚇 B1 UNDERGROUND  •  ▲ 1F STREET"
          : vSpec.hasUpper && vSpec.hasUnderground
          ? "🏙️ 1F STREET  •  ▲ 2F LADDER/STAIRS  ▼ B1"
          : "🏙️ 1F STREET  •  ▼ B1 CAVERN";
      drawRoundedBox(ctx, VIEW_W - 298, 132, 286, 26, 7, fBg, fBorder, 1.8);
      drawCrispText(ctx, fText, VIEW_W - 155, 149, {
        size: 11.2,
        align: "center",
        family: FONT_MONO,
        color: vLvl > 0 ? "#e0f2fe" : vLvl < 0 ? "#fef08a" : "#cbd5e1",
        outline: null
      });
    }
  }

  function drawSpeechBubbles() {
    for (const b of game.bubbles) {
      const sx = b.x - game.camX;
      const sy = b.z - 122;
      if (sx < -150 || sx > VIEW_W + 150) continue;
      ctx.font = `700 16px ${window.ZCR.FONT_UI}`;
      const w = Math.max(90, ctx.measureText(b.text).width + 28);
      const bx = Math.max(12, Math.min(VIEW_W - w - 12, sx - w / 2));
      drawRoundedBox(ctx, bx, sy - 28, w, 34, 10, b.isKO ? "#fef08a" : "#ffffff", "#090d16", 2.5);
      drawCrispText(ctx, b.text, bx + w / 2, sy - 5, {
        size: 16,
        align: "center",
        color: b.isKO ? "#991b1b" : "#0f172a",
        outline: null
      });
    }
  }

  function drawStoryNPC(npc, time) {
    const sx = npc.x - game.camX;
    if (sx < -120 || sx > VIEW_W + 120) return;
    const p = game.player;
    const occludingPlayer = Boolean(
      p && p.z < npc.z && Math.abs(p.x - npc.x) <= 56 && (p.y || 0) < 88
    );
    ctx.save();
    if (occludingPlayer) ctx.globalAlpha = 0.45;
    drawFighter(
      ctx,
      {
        x: npc.x,
        z: npc.z,
        y: 0,
        facing: game.player.x < npc.x ? -1 : 1,
        state: "idle",
        isPlayer: false,
        shirt: npc.shirt,
        pants: npc.pants,
        skin: npc.skin,
        hair: npc.hair,
        style: npc.style,
        hp: 0
      },
      game.camX,
      time
    );

    const bob = Math.sin(time * 0.008) * 5;
    drawRoundedBox(ctx, sx - 110, npc.z - 148 + bob, 220, 42, 10, "#facc15", "#090d16", 3);
    drawCrispText(ctx, `! ${npc.name}`, sx, npc.z - 129 + bob, {
      size: 14,
      align: "center",
      color: "#090d16",
      outline: null
    });
    drawCrispText(ctx, npc.role, sx, npc.z - 112 + bob, {
      size: 12.5,
      align: "center",
      color: "#991b1b",
      outline: null
    });
    ctx.restore();
  }

  function drawStreetScene(time) {
    const zone = getActiveZone();
    const nearDoor = findNearbyDoor();
    const nearTransit = findNearbyTransitStop();
    const nearFountain = findNearbyFountain();
    const nearLadder = findNearbyLadder();
    const nearVPortal = findNearbyVerticalPortal();
    const storyNPC = game.verticalLevel ? null : getZoneStoryNPC(game.zoneIndex, game.story, game.bossDefeated);

    ctx.save();
    if (game.shakeTimer > 0) {
      const mag = (game.shakeMag || 4) * (game.shakeTimer / 10);
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 1.6);
    }

    drawZoneWorld(ctx, zone, ZONES, game.camX, time, game.tram, nearDoor, nearTransit, nearFountain, game.player);

    // Expanding Ground Shockwaves (on street pavement beneath fighters)
    for (const gw of game.groundWaves) {
      drawGroundShockwave(ctx, gw, game.camX);
    }

    const renderables = [];

    // 2.5D Jumpable Platforms, Climbable Ladders, Rooftop Chests, Breakable Crates & Street Hazards!
    // Automatically fade foreground 3D blocks/crates when the player walks directly behind them so the hero is NEVER hidden!
    const pRef = game.player;
    for (const plat of game.platforms) {
      renderables.push({
        z: plat.z - 1,
        draw: () => {
          const behindPlat = Boolean(
            pRef &&
              pRef.z < plat.z - 1 &&
              Math.abs(pRef.x - plat.x) <= plat.w / 2 + 28 &&
              (pRef.y || 0) < plat.height
          );
          if (behindPlat) {
            ctx.save();
            ctx.globalAlpha = 0.42;
            drawPlatformObject(ctx, plat, game.camX);
            ctx.restore();
          } else {
            drawPlatformObject(ctx, plat, game.camX);
          }
        }
      });
    }
    for (const lad of game.ladders) {
      renderables.push({
        z: lad.z + 0.5,
        draw: () => drawLadderObject(ctx, lad, game.camX, Boolean(nearLadder && nearLadder.id === lad.id && !game.player.onLadder), time)
      });
    }
    if (game.verticalPortals && game.verticalPortals.length > 0 && drawVerticalPortal) {
      for (const vp of game.verticalPortals) {
        renderables.push({
          z: vp.dir === "down" ? vp.z - 1.5 : vp.z - 0.5,
          draw: () =>
            drawVerticalPortal(
              ctx,
              vp,
              game.camX,
              Boolean(nearVPortal && nearVPortal.id === vp.id && !game.player.onLadder && game.mode === "street"),
              time
            )
        });
      }
    }
    for (const ch of game.chests) {
      renderables.push({
        z: ch.z + 0.6,
        draw: () => drawTreasureChest(ctx, ch, game.camX, time)
      });
    }
    for (const mb of game.mysteryBoxes) {
      renderables.push({
        z: mb.z + 0.7,
        draw: () => {
          const behindMb = Boolean(
            pRef &&
              pRef.z < mb.z &&
              Math.abs(pRef.x - mb.x) <= 34 &&
              Math.abs((pRef.y || 0) - (mb.y || 0)) < 48
          );
          if (behindMb) {
            ctx.save();
            ctx.globalAlpha = 0.45;
            drawMysteryBox(ctx, mb, game.camX, time);
            ctx.restore();
          } else {
            drawMysteryBox(ctx, mb, game.camX, time);
          }
        }
      });
    }
    for (const cr of game.crates) {
      renderables.push({
        z: cr.z,
        draw: () => {
          const behindCr = Boolean(
            pRef &&
              pRef.z < cr.z &&
              Math.abs(pRef.x - cr.x) <= 32 &&
              (pRef.y || 0) < (cr.y || 0) + 46
          );
          if (behindCr) {
            ctx.save();
            ctx.globalAlpha = 0.42;
            drawBreakableCrate(ctx, cr, game.camX);
            ctx.restore();
          } else {
            drawBreakableCrate(ctx, cr, game.camX);
          }
        }
      });
    }
    for (const hz of game.hazards) {
      renderables.push({
        z: hz.z,
        draw: () => drawStreetHazard(ctx, hz, game.camX, time)
      });
    }

    for (const gw of game.groundWeapons) {
      renderables.push({
        z: gw.z,
        draw: () => {
          const sx = gw.x - game.camX;
          ctx.fillStyle = "rgba(0,0,0,0.32)";
          ctx.beginPath();
          ctx.ellipse(sx, gw.z - 2, 24, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          drawWeaponSprite(ctx, gw.type, sx, gw.z - 10, 0);
        }
      });
    }

    for (const c of game.coins) {
      renderables.push({ z: c.z, draw: () => drawCoin(ctx, c, game.camX, time) });
    }

    if (storyNPC) {
      renderables.push({ z: storyNPC.z, draw: () => drawStoryNPC(storyNPC, time) });
    }

    if (zone.hasBoss) {
      renderables.push({
        z: 552,
        draw: () =>
          drawCaptiveRoli(ctx, 1980, 552, game.camX, game.bossDefeated, time, game.story.chapter >= 5)
      });
    }

    // Render Ground / Sky Spell Zones (Blizzard, Flame Strike & Impale)!
    for (const sz of game.spellZones) {
      renderables.push({
        z: sz.z - 0.5,
        draw: () => drawSpellZoneEffect(ctx, sz, game.camX, time)
      });
    }

    for (const e of game.enemies) {
      renderables.push({ z: e.z, draw: () => drawFighter(ctx, e, game.camX, time, game.player.level) });
    }

    // Render Mirror Image Hero Clones, Animated Hero Summons & Friendly ?-Box Animal Companions!
    for (const sm of game.summons) {
      renderables.push({
        z: sm.z,
        draw: () => {
          const sx = sm.x - game.camX;
          if (sm.isAnimalAlly && sm.beastKind) {
            const isHawk = sm.beastKind === "war_hawk";
            ctx.fillStyle = isHawk ? "rgba(56, 189, 248, 0.24)" : "rgba(34, 197, 94, 0.28)";
            ctx.strokeStyle = isHawk ? "#38bdf8" : "#4ade80";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(sx, sm.z - 2, sm.beastKind === "bear" ? 32 : 22, 6.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawFighter(
              ctx,
              {
                id: sm.id,
                isPlayer: false,
                isBeast: true,
                beastKind: sm.beastKind,
                diveTimer: sm.diveTimer || 0,
                x: sm.x,
                z: sm.z,
                y: sm.y || 0,
                facing: sm.facing,
                state: (sm.atkAnim || 0) > 0 ? "punch" : "walk",
                hp: 0,
                scale: sm.beastKind === "bear" ? 1.05 : isHawk ? 1.04 : 0.96
              },
              game.camX,
              time,
              game.player.level
            );

            const tagY = sm.z - (sm.y || 0) - (sm.beastKind === "bear" ? 72 : isHawk ? 62 : 56);
            drawRoundedBox(ctx, sx - 36, tagY - 16, 72, 20, 6, "#14532d", "#fde047", 1.8);
            drawCrispText(ctx, t("allyBadge"), sx, tagY - 2, {
              size: 11,
              align: "center",
              color: "#fde047",
              outline: null
            });
            return;
          }
          drawSummonedUnit(ctx, sm, game.player, game.camX, time);
        }
      });
    }

    // Render Parked Standby Robot on Street (when Player Exited via [F])!
    if (
      !game.player.inRobot &&
      game.player.parkedRobot &&
      game.player.parkedRobot.zoneId === game.zoneIndex &&
      (game.player.robotHp || 0) > 0 &&
      drawZurichRobotMech
    ) {
      const pr = game.player.parkedRobot;
      renderables.push({
        z: pr.z - 0.5,
        draw: () =>
          drawZurichRobotMech(
            ctx,
            {
              isParkedStandby: true,
              robotModel: game.player.robotModel,
              robotScale: game.player.robotScale,
              robotHp: game.player.robotHp,
              robotMaxHp: game.player.robotMaxHp,
              facing: pr.facing || 1,
              state: "idle",
              y: 0,
              supportY: 0
            },
            pr.x - game.camX,
            pr.z,
            pr.z,
            time
          )
      });
    }

    // Render Parked PubliBike / Swiss E-Scooter on Street (when Player Hopped Off via [G] / [V])!
    if (
      !game.player.microRide &&
      game.player.parkedMicro &&
      game.player.parkedMicro.zoneId === game.zoneIndex &&
      (game.player.parkedMicro.hp || 0) > 0 &&
      drawParkedMicromobility
    ) {
      const pm = game.player.parkedMicro;
      const nearPm = Math.abs(game.player.x - pm.x) <= 130;
      renderables.push({
        z: pm.z - 0.4,
        draw: () => drawParkedMicromobility(ctx, pm, pm.x - game.camX, pm.z, nearPm, time)
      });
    }

    renderables.push({
      z: game.player.z,
      draw: () => {
        if ((game.player.resurrectTimer || 0) > 0 && drawResurrectionCeremony) {
          drawResurrectionCeremony(ctx, game.player, game.camX, time);
        } else if ((game.player.levelUpTimer || 0) > 0 && drawLevelUpCeremony) {
          drawLevelUpCeremony(ctx, game.player, game.camX, time);
        }
        drawFighter(ctx, game.player, game.camX, time, game.player.level);
        if (drawPlayerStatusTimerBadge) {
          drawPlayerStatusTimerBadge(ctx, game.player, game.camX, time);
        }
      }
    });

    // Render Active Autonomous Zürich Combat Drones Hovering Overhead!
    if (game.player.drones && game.player.drones.length > 0 && drawPlayerDrone) {
      for (const dr of game.player.drones) {
        renderables.push({
          z: dr.z + 1.5,
          draw: () => drawPlayerDrone(ctx, dr, game.camX, time)
        });
      }
    }

    for (const tw of game.thrownWeapons) {
      renderables.push({ z: tw.z + 1, draw: () => drawWeaponSprite(ctx, tw.type, tw.x - game.camX, tw.z - tw.y, tw.angle) });
    }

    for (const orb of game.chaosOrbs) {
      renderables.push({
        z: orb.z + 2,
        draw: () => drawSkillProjectile(ctx, orb, game.camX, time)
      });
    }

    for (const eo of game.enemyOrbs) {
      renderables.push({
        z: eo.z + 2,
        draw: () => {
          const ox = eo.x - game.camX;
          const oy = eo.z - (eo.y || 42);
          ctx.save();
          ctx.translate(ox, oy);
          if (eo.dizzy) {
            // Spinning Pink-and-Gold 5-Point Concussion Dizzy Star!
            ctx.rotate(time * 0.025);
            ctx.fillStyle = "rgba(244, 114, 182, 0.45)";
            ctx.beginPath();
            ctx.arc(0, 0, 17, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fde047";
            ctx.strokeStyle = "#ec4899";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            for (let k = 0; k < 5; k++) {
              const aOuter = (k * Math.PI * 2) / 5 - Math.PI / 2;
              const aInner = aOuter + Math.PI / 5;
              if (k === 0) ctx.moveTo(Math.cos(aOuter) * 13, Math.sin(aOuter) * 13);
              else ctx.lineTo(Math.cos(aOuter) * 13, Math.sin(aOuter) * 13);
              ctx.lineTo(Math.cos(aInner) * 5.5, Math.sin(aInner) * 5.5);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else if (eo.slow) {
            // Spinning 6-Shard Crippling Frost Crystal!
            ctx.rotate(-time * 0.02);
            ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
            ctx.beginPath();
            ctx.arc(0, 0, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#e0f2fe";
            ctx.lineWidth = 2.6;
            for (let k = 0; k < 3; k++) {
              const a = (k * Math.PI) / 3;
              ctx.beginPath();
              ctx.moveTo(-Math.cos(a) * 12, -Math.sin(a) * 12);
              ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
              ctx.stroke();
            }
            drawRoundedBox(ctx, -5, -5, 10, 10, 3, "#38bdf8", "#ffffff", 1.2);
          } else if (eo.isTankShell) {
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            ctx.fillStyle = "rgba(239, 68, 68, 0.88)";
            ctx.beginPath();
            ctx.moveTo(-14, -6);
            ctx.lineTo(-34, 0);
            ctx.lineTo(-14, 6);
            ctx.closePath();
            ctx.fill();
            drawRoundedBox(ctx, -12, -5.5, 24, 11, 4, "#fb923c", "#090d16", 1.8);
            drawRect(ctx, 8, -4, 7, 8, "#fef08a");
          } else if (eo.isTurretBolt) {
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            drawRoundedBox(ctx, -16, -3, 32, 6, 2, "#ef4444", "#fef08a", 1.2);
          } else if (eo.isAxe) {
            // Spinning Axe Gang Silver Hatchet!
            ctx.rotate(time * 0.045 * Math.sign(eo.vx || 1));
            drawRoundedBox(ctx, -3, -15, 6, 28, 2, "#92400e", "#090d16", 1.6);
            ctx.fillStyle = "#e2e8f0";
            ctx.strokeStyle = "#090d16";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(2, -15);
            ctx.lineTo(16, -18);
            ctx.quadraticCurveTo(20, -9, 15, -1);
            ctx.lineTo(2, -4);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else if (eo.isBullet) {
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            drawRoundedBox(ctx, -14, -2.5, 24, 5, 2, "#fde047", "#f97316", 1.2);
            drawRect(ctx, 4, -1.5, 7, 3, "#ffffff");
          } else if (eo.isHadou) {
            // Iconic Two-Handed Blue-White Energy Fireball Wave!
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            const pulse = 1 + Math.sin(time * 0.03) * 0.12;
            ctx.fillStyle = "rgba(56, 189, 248, 0.32)";
            ctx.beginPath();
            ctx.moveTo(-36, -12);
            ctx.quadraticCurveTo(-18, 0, -36, 12);
            ctx.lineTo(6, 16 * pulse);
            ctx.arc(6, 0, 16 * pulse, Math.PI / 2, -Math.PI / 2, true);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = "rgba(14, 165, 233, 0.78)";
            ctx.beginPath();
            ctx.ellipse(2, 0, 16 * pulse, 13 * pulse, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#e0f2fe";
            ctx.beginPath();
            ctx.ellipse(6, 0, 10 * pulse, 8 * pulse, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(8, 0, 5.5 * pulse, 0, Math.PI * 2);
            ctx.fill();
          } else if (eo.isSonicBlade) {
            // Spinning Horizontal Golden Sonic Crescent Boomerang!
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            const wobble = Math.cos(time * 0.045) * 0.22;
            ctx.scale(1, 0.56 + Math.abs(wobble));
            ctx.fillStyle = "rgba(250, 204, 21, 0.45)";
            ctx.beginPath();
            ctx.arc(0, 0, 22, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fde047";
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(-4, 0, 20, -1.15, 1.15);
            ctx.quadraticCurveTo(6, 0, -4 + Math.cos(-1.15) * 20, Math.sin(-1.15) * 20);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else if (eo.isKiai) {
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            ctx.strokeStyle = "#fde047";
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(-4, 0, 18, -0.95, 0.95);
            ctx.stroke();
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(-2, 0, 14, -0.8, 0.8);
            ctx.stroke();
          } else if (eo.isDroneLaser) {
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            drawRoundedBox(ctx, -18, -3.5, 34, 7, 3, eo.color || "#38bdf8", "#ffffff", 1.4);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, 16, 0, Math.PI * 2);
            ctx.fillStyle = eo.stun ? "rgba(96, 165, 250, 0.72)" : "rgba(239, 68, 68, 0.8)";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(0, 0, 9, 0, Math.PI * 2);
            ctx.fillStyle = eo.color || "#facc15";
            ctx.fill();
          }
          ctx.restore();
        }
      });
    }

    renderables.sort((a, b) => a.z - b.z);
    for (const r of renderables) r.draw();

    // Foreground Day/Sunset/Night Lighting Cones & Dynamic Weather (Sunny Rays / Rain + Splashes / Snowflakes)!
    if (drawWorldAtmosphereAndWeather) {
      drawWorldAtmosphereAndWeather(ctx, zone, game.camX, game, time);
    }

    // Draw Spell Beams!
    for (const bm of game.spellBeams) {
      ctx.save();
      ctx.strokeStyle = bm.color;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(bm.x1 - game.camX, bm.y1);
      ctx.lineTo((bm.x1 + bm.x2) / 2 - game.camX, bm.y1 - 12);
      ctx.lineTo(bm.x2 - game.camX, bm.y2);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    for (const pt of game.particles) drawRoundedBox(ctx, pt.x - 3, pt.y - 3, 7, 7, 2, pt.color);
    drawSpeechBubbles();
    for (const ft of game.floatTexts) drawCrispText(ctx, ft.text, ft.x, ft.y, { size: 20, align: "center", color: ft.color });

    ctx.restore();
    if (game.mode === "street" && drawMissionWaypointArrow) {
      const wp = computeActiveMissionWaypoint();
      if (wp) drawMissionWaypointArrow(ctx, wp, game.camX, time);
    }
    drawHUD();
    if ((game.player.resurrectTimer || 0) > 0 && drawResurrectionOverlayBanner) {
      drawResurrectionOverlayBanner(ctx, game.player, time);
    }

    if (game.transitionAlpha > 0) {
      ctx.fillStyle = `rgba(5, 7, 12, ${game.transitionAlpha})`;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }
  }

  function drawStatsOverlay(time) {
    drawStreetScene(time);
    ctx.fillStyle = "rgba(9, 13, 22, 0.92)";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    drawRoundedBox(ctx, 64, 38, VIEW_W - 128, VIEW_H - 76, 16, "#0f172a", "#fde047", 3);
    drawSwissFlag(ctx, 96, 62, 42);
    drawCrispText(ctx, t("statsTitle"), 156, 92, {
      size: 24,
      color: "#fde047"
    });

    const p = game.player;
    const hSkills = p.heroSkills || HERO_SKILLS;
    const skillStr = hSkills.map((sk, idx) => `[${idx + 1}] ${locText(sk.name)}`).join(" • ");

    const statsList = [
      ["HERO", `${p.heroNameObj ? locText(p.heroNameObj) : p.name}`],
      ["CHAPTER", t("dossierChapter", { c: Math.min(7, game.story.chapter) })],
      ["LEVEL", `LV.${p.level} (${p.xp}/${p.xpNext} XP)`],
      [
        t("hudHp"),
        p.inRobot
          ? `${p.hp}/${p.maxHp} (🤖 ${p.robotHp}/${p.robotMaxHp})`
          : p.microRide && (p.microHp || 0) > 0
          ? `${p.hp}/${p.maxHp} (${p.microRide === "publibike" ? "🚲" : "🛴"} ${p.microHp}/${p.microMaxHp})`
          : `${p.hp} / ${p.maxHp}`
      ],
      [t("hudMp"), `${p.mp} / ${p.maxMp}`],
      [t("hudWallet"), `CHF ${p.chf}.00`],
      [
        "SWISS WATCH [Y]",
        getEquippedWatchSpec(p)
          ? `${getEquippedWatchSpec(p).shortName} (+${Math.round(getEquippedWatchSpec(p).speedBonus * 100)}% SPD)`
          : p.ownedWatches && p.ownedWatches.length > 0
          ? "OFF [PRESS Y]"
          : "-"
      ],
      ["SWISSPASS", p.hasGA ? "GA ✓" : p.hasHalbtax ? "HALBTAX ✓" : "-"],
      ["CANTONS [C]", `${game.completedCantons.size} / 26`],
      ["APAC", `${game.story.apacCleared.size} / 2`]
    ];

    statsList.forEach(([label, val], idx) => {
      const sy = 142 + idx * 39;
      drawCrispText(ctx, label, 102, sy, { size: 16.5, color: "#cbd5e1" });
      drawCrispText(ctx, String(val), 495, sy, { size: 16.5, align: "right", color: "#4ade80", family: FONT_MONO });
    });

    drawCrispText(ctx, skillStr, VIEW_W / 2, 526, { size: 14.5, align: "center", color: "#fde047" });

    drawRoundedBox(ctx, 96, 548, VIEW_W - 192, 42, 8, "#162033", "#38bdf8", 1.6);
    drawCrispText(ctx, t("statsShortcutsGuide"), VIEW_W / 2, 574, {
      size: 13.5,
      align: "center",
      color: "#7dd3fc",
      outline: null
    });

    window.ZCR.MISSIONS.forEach((m, i) => {
      const done = game.story.chapter > i + 1;
      const curr = game.story.chapter === i + 1;
      drawCrispText(ctx, (done ? "✓ " : curr ? "► " : "  ") + locText(m.title), 535, 160 + i * 44, {
        size: 14,
        weight: "600",
        color: done ? "#4ade80" : curr ? "#fde047" : "#94a3b8",
        outline: null
      });
    });

    drawCrispText(ctx, t("statsResume"), VIEW_W / 2, 648, {
      size: 17.5,
      align: "center",
      color: "#fde047"
    });
  }

  function drawTitleScreen(time) {
    const holOn = Boolean(isHolidayMode && isHolidayMode());
    const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    grad.addColorStop(0, holOn ? "#071024" : "#090d16");
    grad.addColorStop(0.55, holOn ? "#7f1d1d" : "#991b1b");
    grad.addColorStop(1, holOn ? "#064e3b" : "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    if (holOn) {
      // Sparkling New Year 2027 Fireworks, Winter Snowfall & Overhead Christmas Garland!
      if (drawHolidayFireworks) drawHolidayFireworks(ctx, VIEW_W, 250, time, 0.9);
      ctx.save();
      for (let i = 0; i < 48; i++) {
        const sx = ((i * 97 + Math.sin(time * 0.002 + i) * 26 + 5000) % (VIEW_W + 40)) - 20;
        const sy = ((i * 63 + Math.floor(time * (0.055 + (i % 3) * 0.025))) % (VIEW_H + 30)) - 15;
        ctx.fillStyle = i % 4 === 0 ? "rgba(254, 240, 138, 0.78)" : "rgba(255, 255, 255, 0.78)";
        ctx.beginPath();
        ctx.arc(sx, sy, i % 3 === 0 ? 3.2 : 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      if (drawHolidayGarland) drawHolidayGarland(ctx, VIEW_W, 4, time);
    }

    // Top-Right Clickable Language Selector Pills (ENGLISH | 中文 | DEUTSCH)
    const langs = [
      { id: "en", label: "ENGLISH" },
      { id: "zh", label: "中文" },
      { id: "de", label: "DEUTSCH" }
    ];
    langs.forEach((lg, idx) => {
      const lx = 936 + idx * 104;
      const active = getLang() === lg.id;
      drawRoundedBox(ctx, lx, 22, 96, 40, 8, active ? "#16a34a" : "#0f172a", active ? "#fde047" : "#64748b", 2);
      drawCrispText(ctx, lg.label, lx + 48, 48, {
        size: 14.5,
        align: "center",
        color: active ? "#ffffff" : "#cbd5e1",
        outline: null
      });
    });

    drawSwissFlag(ctx, 74, 42, 64);
    drawCrispText(ctx, t("gameTitle"), 156, 90, { size: 44, color: "#fde047", outlineWidth: 7 });
    drawRoundedBox(ctx, 796, 56, 122, 34, 8, "#14532d", "#4ade80", 2);
    drawCrispText(ctx, `v${window.ZCR.GAME_VERSION || "1.0.0"}`, 857, 79, {
      size: 15,
      align: "center",
      family: FONT_MONO,
      color: "#86efac",
      outline: null
    });
    drawCrispText(ctx, t("gameSub"), 156, 126, { size: 20, color: "#ffffff", outlineWidth: 4 });

    if (holOn) {
      drawRoundedBox(ctx, 315, 136, 650, 32, 10, "rgba(20, 83, 45, 0.92)", "#fde047", 2);
      drawCrispText(ctx, t("holidayGreeting"), 640, 158, {
        size: 15.5,
        align: "center",
        color: "#fde047",
        outline: null
      });
    }

    drawRoundedBox(ctx, 76, 178, 865, 312, 16, "rgba(15, 23, 42, 0.94)", "#facc15", 3);
    drawCrispText(ctx, t("titleBanner"), 508, 216, {
      size: 20.5,
      align: "center",
      color: "#fde047"
    });

    const lines = [t("titleLine1"), t("titleLine2"), t("titleLine3"), t("titleLine4"), t("titleLine5")];
    lines.forEach((line, idx) => {
      drawCrispText(ctx, line, 100, 256 + idx * 42, { size: 16.5, weight: "600", color: "#f1f5f9" });
    });

    if (holOn && drawHolidayTree) {
      drawHolidayTree(ctx, 1188, 508, 0.96, time);
    }

    // Live Showcase Cycling Through All 16 Mythic Heroes on Title Screen!
    const showcaseHero = MYTHIC_HEROES[Math.floor(time / 1800) % MYTHIC_HEROES.length];
    drawFighter(
      ctx,
      {
        x: 1085,
        z: 505,
        y: 0,
        facing: -1,
        state: Math.floor(time / 550) % 2 === 0 ? "punch" : "idle",
        isPlayer: true,
        heroStyle: showcaseHero.style,
        shirt: showcaseHero.shirt,
        pants: showcaseHero.pants,
        skin: showcaseHero.skin,
        hair: showcaseHero.hair,
        accent: showcaseHero.accent,
        scale: 1.55
      },
      0,
      time
    );
    drawCrispText(ctx, locText(showcaseHero.name), 1085, 542, {
      size: 20,
      align: "center",
      color: "#fde047"
    });

    // Always-visible Start Button with smooth golden glow pulse (never vanishes!)
    const startGlow = 0.5 + 0.5 * Math.sin(time * 0.007);
    drawRoundedBox(
      ctx,
      210,
      568,
      860,
      62,
      14,
      startGlow > 0.5 ? "#16a34a" : "#15803d",
      startGlow > 0.5 ? "#fde047" : "#ffffff",
      3 + startGlow * 1.5
    );
    drawCrispText(ctx, t("titleStartBtn"), 640, 607, {
      size: 21,
      align: "center",
      color: "#ffffff"
    });
  }

  function drawVictoryScreen(time) {
    drawStreetScene(time);
    ctx.fillStyle = "rgba(9, 13, 22, 0.9)";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    if (isHolidayMode && isHolidayMode() && drawHolidayFireworks) {
      drawHolidayFireworks(ctx, VIEW_W, 320, time, 1.0);
    }

    drawRoundedBox(ctx, 110, 66, VIEW_W - 220, 588, 18, "#0f172a", (game.rpg && game.rpg.ending && game.rpg.ending.color) || "#fde047", 4);
    const p = game.player;
    if (p && p.cantonCode && drawCantonFlag) {
      drawCantonFlag(ctx, p.cantonCode, 566, 96, 56);
      drawSwissFlag(ctx, 646, 96, 56);
    } else {
      drawSwissFlag(ctx, 608, 96, 60);
    }
    const endingObj =
      game.rpg && game.rpg.ending
        ? game.rpg.ending
        : game.rpg && window.ZCR && window.ZCR.computeBranchingEnding
        ? window.ZCR.computeBranchingEnding(game.rpg, p)
        : null;
    drawCrispText(ctx, endingObj ? `${endingObj.badge}: ${locText(endingObj.title)}` : t("victoryTitle"), 640, 198, {
      size: 27,
      align: "center",
      color: (endingObj && endingObj.color) || "#fde047"
    });
    if (isHolidayMode && isHolidayMode()) {
      drawCrispText(ctx, t("holidayGreeting"), 640, 236, {
        size: 16.5,
        align: "center",
        color: "#4ade80"
      });
    }

    if (endingObj) {
      const epi = locText(endingObj.epilogue);
      drawCrispText(ctx, epi.slice(0, 74), 640, 286, { size: 16.5, align: "center", color: "#f8fafc", outline: null });
      if (epi.length > 74) {
        drawCrispText(ctx, epi.slice(74, 154), 640, 314, { size: 16.5, align: "center", color: "#f8fafc", outline: null });
      }
      if (epi.length > 154) {
        drawCrispText(ctx, epi.slice(154), 640, 342, { size: 16.5, align: "center", color: "#f8fafc", outline: null });
      }
      drawRoundedBox(ctx, 180, 376, VIEW_W - 360, 132, 12, "#162033", "#38bdf8", 2);
      drawCrispText(
        ctx,
        `${p.heroNameObj ? locText(p.heroNameObj) : p.name} (${p.cantonCode || "ZH"}) • LV.${p.level} • 📍 ${game.rpg.homeStation || "Switzerland"}`,
        640,
        412,
        { size: 17, align: "center", color: "#fde047", outline: null }
      );
      drawCrispText(
        ctx,
        `🇨🇭 Trust: ${game.rpg.trust}  •  🤝 Civic Rep: ${game.rpg.civic}  •  🚨 Heat: ${game.rpg.heat}`,
        640,
        452,
        { size: 16, align: "center", family: FONT_MONO, color: "#93c5fd", outline: null }
      );
      drawCrispText(
        ctx,
        `Story Missions: ✓ ${game.rpg.succeededCount} Won • ✗ ${game.rpg.failedCount} Failed  •  Cantons: ${game.completedCantons.size}/26  •  Wallet: CHF ${p.chf}`,
        640,
        488,
        { size: 14.5, align: "center", family: FONT_MONO, color: "#86efac", outline: null }
      );
    } else {
      const lines = [
        `${p.heroNameObj ? locText(p.heroNameObj) : p.name}  •  LV.${p.level}`,
        `${Array.from(game.visitedCities).join(" • ")}`
      ];
      lines.forEach((l, i) => {
        drawCrispText(ctx, l, 640, 310 + i * 48, { size: 20, weight: "600", align: "center", color: "#f8fafc" });
      });
    }

    drawCrispText(ctx, "[J / ENTER] Continue Exploring   •   [R] New Canton Story", 640, 588, {
      size: 18,
      align: "center",
      color: "#4ade80"
    });
  }

  // --- MAIN LOOP ---
  let lastStep = performance.now();
  const STEP_MS = 1000 / 60;
  let accumulator = 0;

  function tick() {
    if (justPressed["KeyM"]) {
      const muted = audio.toggleMute();
      btnMute.textContent = muted ? t("btnSoundOff") : t("btnSoundOn");
      delete justPressed["KeyM"];
    }

    // Freeze-frame hitstop with arcade input buffering (preserves justPressed for the next active frame!)
    if (game.mode === "street" && game.hitstopTimer > 0) {
      if (game.shakeTimer > 0) game.shakeTimer--;

    // Live Branching RPG Mission / Work Shift Countdown Timer (Timeout triggers FAILURE & Story Branch!)
    if (game.rpg && game.rpg.activeContract) {
      game.rpg.activeContract.timerTicks--;
      if (game.rpg.activeContract.timerTicks <= 0) {
        resolveActiveRpgMission(false, "timeout");
      }
    }
      game.hitstopTimer--;
      return;
    }

    // Tick Hero Level-Up Celebration Timer Across Street / Shop / Dialogue + Trigger Pending Street Pillar on Return!
    if (game.player) {
      if (game.mode === "street" && game.player.levelUpPendingStreetBurst) {
        game.player.levelUpPendingStreetBurst = false;
        game.player.levelUpMaxTimer = Math.max(game.player.levelUpMaxTimer || 210, 150);
        game.player.levelUpTimer = Math.max(game.player.levelUpTimer || 0, 150);
        game.shakeTimer = Math.max(game.shakeTimer || 0, 10);
        game.shakeMag = Math.max(game.shakeMag || 0, 4.5);
        game.groundWaves.push({ x: game.player.x, z: game.player.z, radius: 18, maxRadius: 175, life: 22, maxLife: 22, isPlayerWave: true });
        addHitSparks(game.player.x - game.camX, game.player.z - game.player.y - 44, "#fde047", 18);
      }
      if ((game.player.levelUpTimer || 0) > 0 && ["street", "portal_anim", "shop", "dialogue", "dossier"].includes(game.mode)) {
        game.player.levelUpTimer--;
        if (game.mode === "street" && game.player.levelUpTimer > 45 && game.player.levelUpTimer % 12 === 0) {
          addHitSparks(game.player.x - game.camX, game.player.z - game.player.y - 52, "#fde047", 3);
        }
      }
    }

    if (game.mode === "title") {
      if (justPressed["KeyL"]) {
        cycleLang();
        audio.sfxCursor();
      } else if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
        openHeroSelectNewGame();
      }
    } else if (game.mode === "hero_select") {
      updateHeroSelect();
    } else if (game.mode === "dialogue") {
      updateDialogueMode();
    } else if (game.mode === "game_over") {
      if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyR"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
        openHeroSelectNewGame();
      }
    } else if (game.mode === "altar_revive") {
      updateAltarRevive();
    } else if (game.mode === "dossier") {
      if (game.rpg && window.ZCR && window.ZCR.drawStoryAndCareerBoard) {
        if (justPressed["Digit1"]) {
          game.rpg.boardTab = 0;
          audio.sfxCursor();
        } else if (justPressed["Digit2"]) {
          game.rpg.boardTab = 1;
          audio.sfxCursor();
        } else if (justPressed["KeyB"] || justPressed["KeyN"] || justPressed["Escape"]) {
          game.mode = "street";
          syncHeaderButtonStates();
          audio.sfxCursor();
        } else if (justPressed["Enter"] || justPressed["Space"]) {
          // Quick-accept first available story mission on Tab 0!
          if (game.rpg.boardTab === 0 && !game.rpg.activeContract && game.rpg.availableMissionIds.length > 0) {
            acceptRpgStoryMission(game.rpg.availableMissionIds[0]);
          }
          game.mode = "street";
          syncHeaderButtonStates();
          audio.sfxCursor();
        }
      } else {
        const entries = getGuideEntries ? getGuideEntries(game.story) : [];
        if (entries.length > 0 && (justPressed["ArrowUp"] || justPressed["KeyW"])) {
          game.story.guideSelectedIndex = ((game.story.guideSelectedIndex || 0) - 1 + entries.length) % entries.length;
          audio.sfxCursor();
        } else if (entries.length > 0 && (justPressed["ArrowDown"] || justPressed["KeyS"])) {
          game.story.guideSelectedIndex = ((game.story.guideSelectedIndex || 0) + 1) % entries.length;
          audio.sfxCursor();
        } else if (entries.length > 0 && justPressed["KeyT"]) {
          const sel = entries[Math.max(0, Math.min(entries.length - 1, game.story.guideSelectedIndex || 0))];
          game.story.trackedMissionId = sel.id;
          audio.sfxMissionComplete();
        } else if (
          justPressed["Enter"] ||
          justPressed["Space"] ||
          justPressed["KeyB"] ||
          justPressed["KeyN"] ||
          justPressed["KeyJ"] ||
          justPressed["KeyE"] ||
          justPressed["Escape"]
        ) {
          game.mode = "street";
          syncHeaderButtonStates();
          audio.sfxCursor();
        }
      }
    } else if (game.mode === "street") {
      updateStreet();
    } else if (game.mode === "portal_anim") {
      updatePortalAnim();
    } else if (game.mode === "shop") {
      updateShop();
    } else if (game.mode === "transit_menu") {
      updateTransitMenu();
    } else if (game.mode === "transit_ride") {
      updateTransitRide();
    } else if (game.mode === "elevator_ride") {
      updateElevatorRide();
    } else if (game.mode === "cantons") {
      if (
        justPressed["KeyC"] ||
        justPressed["Escape"] ||
        justPressed["Enter"] ||
        justPressed["Space"] ||
        justPressed["KeyK"] ||
        justPressed["KeyX"]
      ) {
        game.mode = "street";
        syncHeaderButtonStates();
        audio.sfxCursor();
      }
    } else if (game.mode === "stats") {
      if (justPressed["Tab"] || justPressed["KeyI"] || justPressed["Escape"] || justPressed["KeyK"] || justPressed["KeyX"]) {
        game.mode = "street";
        syncHeaderButtonStates();
        audio.sfxCursor();
      }
    } else if (game.mode === "victory") {
      if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"]) {
        game.mode = "street";
        audio.playMusic("street");
      } else if (justPressed["KeyR"]) {
        openHeroSelectNewGame();
      }
    }

    for (const k in justPressed) delete justPressed[k];
  }

  function render(now) {
    syncRetinaResolution();
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);

    if (game.mode === "title") drawTitleScreen(now);
    else if (game.mode === "hero_select") drawHeroSelectScreen(ctx, game.heroSelectIndex, now);
    else if (game.mode === "dialogue" && window.ZCR && window.ZCR.drawDialogueModal) {
      drawStreetScene(now);
      window.ZCR.drawDialogueModal(ctx, game.rpg, game.player, now);
    } else if (game.mode === "game_over") {
      drawStreetScene(now);
      drawGameOverScreen(ctx, game.player, game.gameOverInfo, now);
    } else if (game.mode === "altar_revive") {
      drawStreetScene(now);
      drawAltarReviveScreen(ctx, game.player, game.altarState, now);
    } else if (game.mode === "dossier") {
      drawStreetScene(now);
      if (game.rpg && window.ZCR && window.ZCR.drawStoryAndCareerBoard) {
        window.ZCR.drawStoryAndCareerBoard(ctx, game.rpg, game.player, game, now);
      } else {
        drawMissionDossierModal(ctx, game.story, game.player, game.caughtAirports, game.zoneIndex);
      }
    } else if (game.mode === "street" || game.mode === "portal_anim") drawStreetScene(now);
    else if (game.mode === "shop") drawShopInterior(ctx, SHOPS[game.shopState.shopId], game.shopState, game.player, now, ZONES[game.zoneIndex]);
    else if (game.mode === "transit_menu") {
      drawStreetScene(now);
      drawTransitMenu(ctx, game.transitState, game.zoneIndex, game.player, game.caughtAirports);
    } else if (game.mode === "transit_ride") {
      drawTransitRideScene(ctx, game.transitRide, now);
    } else if (game.mode === "elevator_ride") {
      drawElevatorRideScene(ctx, game.elevatorRide, now);
    } else if (game.mode === "cantons") {
      drawStreetScene(now);
      drawCantonsModal(ctx, game.completedCantons, ZONES[game.zoneIndex], now);
    } else if (game.mode === "stats") {
      drawStatsOverlay(now);
    } else if (game.mode === "victory") {
      drawVictoryScreen(now);
    }

    if (
      game.player &&
      (game.player.levelUpTimer || 0) > 0 &&
      (game.player.resurrectTimer || 0) <= 0 &&
      ["street", "portal_anim", "shop", "dialogue", "dossier"].includes(game.mode) &&
      drawLevelUpOverlayBanner
    ) {
      drawLevelUpOverlayBanner(ctx, game.player, now);
    }
  }

  function loop(now) {
    requestAnimationFrame(loop);
    try {
      const delta = Math.min(100, Math.max(0, now - lastStep));
      lastStep = now;
      accumulator += delta;
      let steps = 0;
      while (accumulator >= STEP_MS && steps < 5) {
        tick();
        accumulator -= STEP_MS;
        steps++;
      }
      if (steps >= 5) accumulator = 0;
      render(now);
    } catch (err) {
      console.error("[Limmat City Ransom] Loop recovered from frame error:", err);
      accumulator = 0;
      for (const k in justPressed) delete justPressed[k];
      if (game.mode === "portal_anim") {
        game.portalAnim = null;
        game.mode = "street";
        if (game.player) {
          game.player.onLadder = false;
          game.player.activeLadder = null;
          game.player._portalAlpha = 1;
          game.player._forcePortalWalk = false;
          game.player.scale = 1;
          game.player.state = "idle";
        }
      }
      try {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      } catch (_) {}
    }
  }

  function computeActiveMissionWaypoint() {
    const p = game.player;
    const zone = getActiveZone();
    if (!p || !zone || !game.story || !game.story.specialOps) return null;
    const ops = game.story.specialOps;
    let activeId = game.story.trackedMissionId || "main";
    if (game.zoneIndex === 71 && !ops.nuclear.completed) activeId = "op_nuclear";
    else if (game.zoneIndex === 72 && !ops.bunker.completed) activeId = "op_bunker";
    else if (game.zoneIndex === 69 && !ops.airbase.completed) activeId = "op_airbase";
    else if (game.zoneIndex === 14 && !ops.cern.completed) activeId = "op_cern";
    else if ([132, 133, 134, 135, 136, 137, 138, 139].includes(game.zoneIndex) && ops.siliconValley && !ops.siliconValley.completed) {
      activeId = "op_silicon_valley";
    }

    if (activeId === "op_nuclear" && !ops.nuclear.completed) {
      if (game.zoneIndex === 71) {
        const tankX = p.parkedTank && p.parkedTank.zoneId === 71 ? p.parkedTank.x : zone.tankDepotX || 600;
        if (!p.inTank && ops.nuclear.tanksDestroyed < ops.nuclear.tanksRequired) {
          return { worldX: tankX, label: "BOARD PANZER 87 TANK [E/F]" };
        }
        const nextTank = game.enemies.find((e) => e.state !== "ko" && e.isEnemyTank);
        if (nextTank) return { worldX: nextTank.x, label: `TERRORIST TANK (${ops.nuclear.tanksDestroyed}/${ops.nuclear.tanksRequired})` };
        const bossN = game.enemies.find((e) => e.state !== "ko" && e.isNuclearBoss);
        if (bossN) return { worldX: bossN.x, label: "COMMANDER KRYPTON" };
        const nextCon = (zone.nuclearConsoles || []).find((c) => !ops.nuclear.consolesSecured.has(c.id));
        if (nextCon) return { worldX: nextCon.x, label: `REACTOR CONSOLE [E] (${ops.nuclear.consolesSecured.size}/3)` };
        return null;
      }
      if (zone.isSBBHub && zone.transitStops && zone.transitStops.length > 0) {
        const sbb = zone.transitStops.find((s) => s.mode === "sbb") || zone.transitStops[0];
        return { worldX: sbb.x, label: "SBB [E] -> KKW LEIBSTADT" };
      }
      if (zone.walkLeft === 0) return { edge: "left", label: "WALK LEFT TO ZÜRICH HB (SBB)" };
      if (zone.transitStops && zone.transitStops.length > 0) return { worldX: zone.transitStops[0].x, label: "TRANSIT [E] -> ZÜRICH HB" };
      return null;
    }

    if (activeId === "op_bunker" && !ops.bunker.completed) {
      if (game.zoneIndex === 72) {
        if (!ops.bunker.gate1Open) return { worldX: 1215, label: "BLAST DOOR #1 OVERRIDE [E]" };
        if (!ops.bunker.gate2Open) return { worldX: 1965, label: "BLAST DOOR #2 OVERRIDE [E]" };
        const bossB = game.enemies.find((e) => e.state !== "ko" && e.isBunkerBoss);
        if (bossB) return { worldX: bossB.x, label: "IRON KOMMANDANT" };
        return { worldX: zone.bunkerTerminalX || 2620, label: "REDOUBT COMMAND TERMINAL [E]" };
      }
      if (zone.isSBBHub && zone.transitStops && zone.transitStops.length > 0) {
        const sbb = zone.transitStops.find((s) => s.mode === "sbb") || zone.transitStops[0];
        return { worldX: sbb.x, label: "SBB [E] -> GOTTHARD BUNKER" };
      }
      if (zone.walkLeft === 0) return { edge: "left", label: "WALK LEFT TO ZÜRICH HB (SBB)" };
      if (zone.transitStops && zone.transitStops.length > 0) return { worldX: zone.transitStops[0].x, label: "TRANSIT [E] -> ZÜRICH HB" };
      return null;
    }

    if (activeId === "op_airbase" && !ops.airbase.completed) {
      if (game.zoneIndex === 69) {
        if (!p.inFighterJet) return { worldX: 515, label: "BOARD FREE FIGHTER JET [E/F]" };
        const foeJet = game.enemies.find((e) => e.state !== "ko");
        if (foeJet) return { worldX: foeJet.x, label: `ENEMY AIRCRAFT (${ops.airbase.jetsDowned}/${ops.airbase.jetsRequired})` };
        return null;
      }
      if (zone.isSBBHub && zone.transitStops && zone.transitStops.length > 0) {
        const sbb = zone.transitStops.find((s) => s.mode === "sbb") || zone.transitStops[0];
        return { worldX: sbb.x, label: "SBB [E] -> MEIRINGEN AIR BASE" };
      }
      if (zone.walkLeft === 0) return { edge: "left", label: "WALK LEFT TO ZÜRICH HB (SBB)" };
      return null;
    }

    if (activeId === "op_silicon_valley" && ops.siliconValley && !ops.siliconValley.completed) {
      const sv = ops.siliconValley;
      const targetId = !sv.aiLabDone ? 133 : !sv.demoDayDone ? 134 : !sv.a16zDone ? 135 : 138;
      if (game.zoneIndex === targetId && zone.doors && zone.doors[0]) {
        const lbl =
          targetId === 133
            ? "🧠 FRONTIER AI LAB HQ [E]"
            : targetId === 134
            ? "🚀 SOMA DEMO DAY [E]"
            : targetId === 135
            ? "💎 a16z SAND HILL SALON [E]"
            : "⚡ EXASCALE GPU VAULT [E]";
        return { worldX: zone.doors[0].x, label: lbl };
      }
      if (zone.city === "USA" && zone.transitStops && zone.transitStops.length > 0) {
        const stop = zone.transitStops.find((s) => s.mode === "caltrain" || s.mode === "bart") || zone.transitStops[0];
        return { worldX: stop.x, label: `BART/CALTRAIN [E] -> ${ZONES[targetId].shortName}` };
      }
      if (zone.isIntlAirport && zone.transitStops && zone.transitStops.length > 0) {
        const air = zone.transitStops.find((s) => s.mode === "flight" || s.mode === "united") || zone.transitStops[0];
        return { worldX: air.x, label: "FLY UNITED [E] -> SFO SILICON VALLEY" };
      }
      if (zone.transitStops && zone.transitStops.length > 0) {
        return { worldX: zone.transitStops[0].x, label: "TRANSIT [E] -> FLUGHAFEN ZÜRICH (ZRH)" };
      }
      return null;
    }

    if (activeId === "op_cern" && !ops.cern.completed) {
      if (game.zoneIndex === 14) return { worldX: 1580, label: "LHC ANTIMATTER CONSOLE [E]" };
      if (game.zoneIndex === 13) return { edge: "right", label: "WALK RIGHT TO CERN" };
      if (zone.isSBBHub && zone.transitStops && zone.transitStops.length > 0) {
        const sbb = zone.transitStops.find((s) => s.mode === "sbb") || zone.transitStops[0];
        return { worldX: sbb.x, label: "SBB [E] -> GENÈVE -> CERN" };
      }
      if (zone.walkLeft === 0) return { edge: "left", label: "WALK LEFT TO ZÜRICH HB (SBB)" };
      return null;
    }

    return null;
  }

  window.ZCR.game = game;
  window.ZCR.boardSwissTank = boardSwissTank;
  window.ZCR.exitSwissTank = exitSwissTank;
  window.ZCR.computeActiveMissionWaypoint = computeActiveMissionWaypoint;
  window.ZCR.enterShop = enterShop;
  window.ZCR.openTransitBoard = openTransitBoard;
  window.ZCR.startTransitJourney = startTransitJourney;
  window.ZCR.startElevatorRide = startElevatorRide;
  window.ZCR.loadZone = loadZone;
  window.ZCR.resolveLadderCollision = resolveLadderCollision;
  window.ZCR.resolveWorldObstacleCollision = resolveWorldObstacleCollision;
  window.ZCR.pushOutOfSolidObstacles = pushOutOfSolidObstacles;
  window.ZCR.castHeroSkill = castHeroSkill;
  window.ZCR.triggerSkillSlot = triggerSkillSlot;
  window.ZCR.resolveMouseWorldTarget = resolveMouseWorldTarget;
  window.ZCR.confirmSkillTargetClick = confirmSkillTargetClick;
  window.ZCR.cancelSkillTargeting = cancelSkillTargeting;
  window.ZCR.applyHeroToPlayer = applyHeroToPlayer;
  window.ZCR.confirmHeroSelection = confirmHeroSelection;
  window.ZCR.selectDialogueChoice = selectDialogueChoice;
  window.ZCR.resolveActiveRpgMission = resolveActiveRpgMission;
  window.ZCR.acceptRpgStoryMission = acceptRpgStoryMission;
  window.ZCR.startNewGame = startNewGame;
  window.ZCR.payAltarRevive = payAltarRevive;
  window.ZCR.useAltarEmergencyBailout = useAltarEmergencyBailout;
  window.ZCR.damagePlayer = damagePlayer;
  window.ZCR.damageEnemy = damageEnemy;
  window.ZCR.performPlayerAttack = performPlayerAttack;
  window.ZCR.computePlayerScaledDamage = computePlayerScaledDamage;
  window.ZCR.spawnEnemy = spawnEnemy;
  window.ZCR.triggerMysteryBox = triggerMysteryBox;
  window.ZCR.setWorldTime = setWorldTime;
  window.ZCR.setWeather = setWeather;
  window.ZCR.advanceWorldMinutes = advanceWorldMinutes;
  window.ZCR.completeCantonMission = completeCantonMission;
  window.ZCR.hasUnlockedPassive = hasUnlockedPassive;
  function getEquippedWatchSpec(p) {
    if (!p || !p.equippedWatch) return null;
    return getWatchSpec ? getWatchSpec(p.equippedWatch) : (SWISS_WATCHES && SWISS_WATCHES[p.equippedWatch]) || null;
  }

  function getEquippedWatchSpeedMult(p) {
    const spec = getEquippedWatchSpec(p);
    return spec && spec.speedBonus ? 1 + spec.speedBonus : 1;
  }

  function grantAndEquipWatch(p, watchId, autoUpgradeOnly = false) {
    if (!p || !watchId) return null;
    if (!Array.isArray(p.ownedWatches)) p.ownedWatches = [];
    if (!p.ownedWatches.includes(watchId)) {
      p.ownedWatches.push(watchId);
    }
    const newSpec = getWatchSpec ? getWatchSpec(watchId) : (SWISS_WATCHES && SWISS_WATCHES[watchId]) || null;
    const curSpec = getEquippedWatchSpec(p);
    if (!autoUpgradeOnly || !curSpec || ((newSpec && newSpec.speedBonus) || 0) >= (curSpec.speedBonus || 0)) {
      p.equippedWatch = watchId;
    }
    return newSpec;
  }

  function toggleOrCycleSwissWatch() {
    const p = game.player;
    if (!p) return;
    if (!Array.isArray(p.ownedWatches) || p.ownedWatches.length === 0) {
      audio.sfxError();
      addBubble(t("watchNoneBubble"), p, 105);
      return;
    }
    const cycle = [...p.ownedWatches, null];
    const curIdx = cycle.indexOf(p.equippedWatch || null);
    const nextWatch = cycle[(curIdx + 1) % cycle.length];
    p.equippedWatch = nextWatch;
    if (nextWatch) {
      const spec = getEquippedWatchSpec(p);
      const pct = Math.round(((spec && spec.speedBonus) || 0.14) * 100);
      if (audio.sfxWatchTick) audio.sfxWatchTick();
      else audio.sfxCursor();
      addFloatText(`⌚ +${pct}% SPEED!`, p.x - game.camX, p.z - (p.y || 0) - 96, "#fde047");
      addBubble(t("watchEquipBubble", { name: spec ? spec.shortName : "WATCH", pct }), p, 95);
    } else {
      audio.sfxCursor();
      addBubble(t("watchOffBubble"), p, 90);
    }
  }

  function spawnFedererRallyAlly(p) {
    game.summons = game.summons.filter((s) => s.kind !== "federer_ally");
    const fedSummon = {
      id: uidCounter++,
      kind: "federer_ally",
      x: p.x + (p.facing >= 0 ? -56 : 56),
      z: p.z + 8,
      y: 0,
      facing: p.facing || 1,
      timer: 5400, // 90 seconds of cross-scene Grand Slam rally support!
      atkCd: 12,
      atkAnim: 0
    };
    fedSummon.z = clampSummonZToDryLand(fedSummon, fedSummon.z, getActiveZone());
    game.summons.push(fedSummon);
  }

  function triggerFedererMissionBlessing() {
    const p = game.player;
    const firstTime = !game.story.federerDone;
    p.hp = p.maxHp;
    p.mp = p.maxMp;
    grantAndEquipWatch(p, "federer_chrono", true);
    spawnFedererRallyAlly(p);
    completeCantonMission("BS");
    if (firstTime) {
      game.story.federerDone = true;
      p.chf += 520;
      grantPlayerLevelUp(1);
      audio.sfxMissionComplete();
      if (audio.sfxTennisAce) audio.sfxTennisAce();
      if (audio.sfxWatchTick) audio.sfxWatchTick();
      audio.speakText("Allez! Welcome to Basel! Take my Swiss Championship Chronometer Watch and let's serve an ace!", "en-GB", "de-CH");
    } else {
      audio.sfxBuyEat();
      if (audio.sfxTennisAce) audio.sfxTennisAce();
      audio.speakText("Hopp Schwiiz! Ready to rally together!", "de-CH", "en-GB");
    }
    return firstTime;
  }

  window.ZCR.toggleEnterExitRobot = toggleEnterExitRobot;
  window.ZCR.getEquippedWatchSpec = getEquippedWatchSpec;
  window.ZCR.getEquippedWatchSpeedMult = getEquippedWatchSpeedMult;
  window.ZCR.grantAndEquipWatch = grantAndEquipWatch;
  window.ZCR.toggleOrCycleSwissWatch = toggleOrCycleSwissWatch;
  function isFlyingOrWaterSummon(sm) {
    if (!sm) return false;
    return Boolean(
      sm.isFlyingAlly ||
        sm.beastKind === "war_hawk" ||
        sm.kind === "phoenix" ||
        sm.kind === "owl_companion" ||
        sm.kind === "gold_drone" ||
        sm.kind === "water_elemental"
    );
  }

  function clampSummonZToDryLand(sm, rawZ, zone) {
    const zVal = typeof rawZ === "number" ? rawZ : 560;
    const activeZone = zone || getActiveZone();
    if (activeZone && activeZone.hasSwimmableLake && !isFlyingOrWaterSummon(sm)) {
      const maxDryZ = (activeZone.waterZStart || 590) - 10;
      return Math.max(Z_MIN + 10, Math.min(maxDryZ, zVal));
    }
    return Math.max(Z_MIN + 10, Math.min(Z_MAX - 10, zVal));
  }

  function getSummonIntrinsicMoveSpeed(sm) {
    if (!sm) return 4.6;
    if (sm.kind === "federer_ally") return 5.2;
    if (sm.isAnimalAlly) {
      if (sm.beastKind === "war_hawk") return 5.6;
      if (sm.beastKind === "bear") return 3.8;
      if (sm.beastKind === "boar") return 5.8;
      if (sm.beastKind === "quillbeast") return 4.6;
      return 5.4;
    }
    if (sm.kind === "wolf" || sm.kind === "blade_clone" || sm.kind === "vengeance_clone" || sm.kind === "golden_lion") return 4.9;
    if (sm.kind === "phoenix" || sm.kind === "owl_companion" || sm.kind === "gold_drone") return 5.4;
    if (sm.kind === "key_sentinel") return 4.2;
    return 3.8;
  }

  function getPlayerAttackHasteMult(p) {
    if (!p) return 1;
    const agiFactor = 1 + Math.max(0, (p.stats && p.stats.agility) || 0) * 0.04;
    const passiveFactor = hasUnlockedPassive(p, "endurance") ? 1.24 : hasUnlockedPassive(p, "unholy") ? 1.20 : 1;
    const buffFactor = (p.windWalkTimer || 0) > 0 || (p.demonTimer || 0) > 0 || (p.ultTimer || 0) > 0 ? 1.25 : 1;
    return Math.max(0.75, agiFactor * passiveFactor * buffFactor);
  }

  window.ZCR.getActiveZone = getActiveZone;
  window.ZCR.startVerticalPortalTransition = startVerticalPortalTransition;
  window.ZCR.enterVerticalFloorNow = enterVerticalFloorNow;
  window.ZCR.triggerFedererMissionBlessing = triggerFedererMissionBlessing;
  window.ZCR.isFlyingOrWaterSummon = isFlyingOrWaterSummon;
  window.ZCR.clampSummonZToDryLand = clampSummonZToDryLand;
  window.ZCR.getSummonIntrinsicMoveSpeed = getSummonIntrinsicMoveSpeed;
  window.ZCR.getPlayerAttackHasteMult = getPlayerAttackHasteMult;

  requestAnimationFrame(loop);
})();
