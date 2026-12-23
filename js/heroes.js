// Multilingual UI (English / 中文 / Deutsch) + All 26 Swiss Canton Heroes (Flag-Dressed) & Story RPG!
(function () {
  "use strict";

  let currentLang = "en";
  let holidayModeEnabled = true;
  try {
    if (typeof localStorage !== "undefined") {
      const savedHol = localStorage.getItem("zcr_holiday_theme");
      if (savedHol === "0" || savedHol === "false") holidayModeEnabled = false;
    }
  } catch (e) {}

  function isHolidayMode() {
    return Boolean(holidayModeEnabled);
  }

  function setHolidayMode(val) {
    holidayModeEnabled = Boolean(val);
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("zcr_holiday_theme", holidayModeEnabled ? "1" : "0");
      }
    } catch (e) {}
    syncDOMLanguage();
    return holidayModeEnabled;
  }

  function toggleHolidayMode() {
    return setHolidayMode(!holidayModeEnabled);
  } // "en" | "zh" | "de"
  const GAME_VERSION = "3.2.2";

  const I18N = {
    en: {
      langLabel: "LANG: EN",
      gameTitle: "GLOBAL CITY RANSOM",
      gameSub: "26 WORLD HEROES • 27-COUNTRY OPEN-WORLD RPG",
      headerSubtitle: "",
      holidayGreeting: "🎄 MERRY CHRISTMAS & HAPPY NEW YEAR 2027 🎆",
      btnHolidayOn: "🎄 HOLIDAY: ON",
      btnHolidayOff: "🎄 HOLIDAY: OFF",
      holidayGiftToast: "🎁 MERRY CHRISTMAS & HAPPY NEW YEAR! +CHF 50 HOLIDAY GIFT!",
      btnMission: "MISSION GUIDE [B]",
      btnCantons: "WORLD MISSIONS [C]",
      btnStats: "STATS [TAB]",
      btnCrtOff: "CRT: OFF",
      btnCrtOn: "CRT: ON",
      btnSoundOn: "SOUND: ON [M]",
      btnSoundOff: "SOUND: OFF [M]",
      ctrlMove: "Move / Climb",
      ctrlDodge: "Dash-Dodge / Parry",
      ctrlCombat: "3-Hit Combo / Jump / ↓+J Slam",
      ctrlSkills: "Hero Skills (4 = Lv.6 Ult)",
      ctrlRobot: "Robot [F] / Bike [V]",
      ctrlItem: "Use HP/MP Item",
      ctrlInteract: "Shop / Enter Station / Rega / Lift",
      ctrlMenus: "Mission / Stats",
      titleBanner: "=== WORLD & SWISS OPEN-WORLD RPG — CHOOSE YOUR START CITY! ===",
      titleLine1: "1. PICK ANY START CITY WORLDWIDE (Shanghai, Zürich, SF Silicon Valley, Tokyo, London, Paris & more)!",
      titleLine2: "2. A RANDOM CHAMPION (from 26 Heroes & 104 Skills) is automatically assigned at start!",
      titleLine3: "3. EXPLORE REAL 3D STREETS — Elevated Rings, Maglev 431, Metro Lines 1–18, SBB, BART & Landmarks!",
      titleLine4: "4. COMPLETE MISSIONS & SPECIAL OPS — Success OR Failure dynamically branches the story!",
      titleLine5: "5. SWITCH UI LANGUAGE ANYTIME: English • 中文 • Deutsch!",
      titleStartBtn: "CLICK OR PRESS [ENTER / SPACE] TO CHOOSE YOUR START CITY (RANDOM HERO)!",
      citySelectTitle: "CHOOSE YOUR START CITY (27 COUNTRIES & REGIONS • WORLD HEROES!)",
      citySelectHint: "[◄/►/▲/▼ or CLICK] Pick Start City   •   [R] Random City   •   [ENTER] Launch with Random World Hero!",
      cityRandomBtn: "🎲 RANDOM CITY [R]",
      cityRandomHeroLabel: "🎲 RANDOM WORLD HERO",
      cityRandomHeroSub: "Auto-assigned from 26 World Heroes (104 Skills)!",
      heroSelectTitle: "CHOOSE YOUR WORLD HERO (26 MYTHIC HEROES • 104 SKILLS!)",
      heroSelectHint: "[◄/►/▲/▼ or CLICK] Pick World Hero   •   [R] Random   •   [ENTER] Launch World Campaign!",
      heroRandomBtn: "🎲 RANDOM HERO [R]",
      primaryAttr: "CLASS",
      passiveTag: "PASSIVE",
      ultTag: "LV.6 ULT",
      hudHp: "HP",
      hudMp: "MP",
      hudWallet: "WALLET",
      hudPocketReady: "[U] USE ITEM",
      hudLockedLv: "LV.",
      hudCooldown: "CD",
      hudPassiveAuto: "PASSIVE ✓",
      hudPassiveToast: "✓ {skill} — PASSIVE (ACTIVE AUTOMATICALLY!)",
      hudNeedMp: "NEED {mp} MP! BUY POTIONS AT SHOP!",
      hudUnlockAt: "UNLOCKS AT LV.{lv}!",
      hudSkillCd: "COOLDOWN: {sec}s",
      hudMiss: "EVADED!",
      hudCrit: "CRITICAL!",
      hudRooted: "ROOTED",
      hudStunned: "STUNNED",
      hudDizzy: "DIZZY!",
      hudPoisoned: "POISONED! (VERY SLOW)",
      hudHexed: "HEXED",
      hudSlept: "ASLEEP",
      mysteryFullRestore: "❓ SERENDIPITY: FULL HP & MP!!",
      mysteryJackpot: "❓ SERENDIPITY: +{chf} JACKPOT!!",
      mysteryAlly: "❓ SERENDIPITY: {ally} JOINS YOUR FIGHT!!",
      mysteryDizzy: "❓ BAD LUCK: DIZZY TRAP! (3s)",
      mysteryPoison: "❓ BAD LUCK: POISONED! (VERY SLOW)",
      allyBadge: "★ ALLY",
      ally_dog: "ST. BERNARD HOUND",
      ally_wolf: "ALPINE WOLF",
      ally_bear: "BERNESE BEAR",
      ally_robodog: "ETH ROBO-HOUND",
      ally_boar: "TUSKED WAR-BOAR",
      ally_quillbeast: "RAZORBACK QUILLBEAST",
      ally_war_hawk: "THUNDER WAR HAWK",
      timeDawn: "DAWN",
      timeDay: "DAY",
      timeDusk: "EVENING",
      timeNight: "NIGHT ⚡",
      weatherSunny: "SUNNY",
      weatherRainy: "RAINY",
      weatherSnowy: "SNOWY",
      weatherIndoor: "INDOOR",
      nightfallWarn: "🌙 NIGHTFALL! ENEMIES ARE FASTER & MUCH HARDER TO BEAT!",
      daybreakMsg: "☀️ DAYBREAK! NOCTURNAL ENEMY FRENZY SUBSIDES!",
      cantonsModalTitle: "🌍 WORLD MISSIONS PASSPORT — ALL 27 COUNTRIES & REGIONS",
      cantonsModalSub: "Every country has its own local story mission! Defeat local squads, Scene Leaders & explore each city!",
      cantonsResume: "[C / ESC] RESUME   •   FLY OR RIDE RAIL [E] TO COMPLETE MISSIONS WORLDWIDE",
      cantonDoneTag: "✓ DONE",
      cantonTodoTag: "○ TODO",
      cantonHereTag: "★ HERE",
      cantonPostGuardWarn: "⚔️ DEFEAT NEARBY GUARDS TO SECURE CANTON {code}!",
      cantonPostReady: "🛡️ [E] COMPLETE {name} ({code}) MISSION!",
      cantonPostDone: "✓ CANTON {code} MISSION DONE ({done}/26)",
      cantonSecuredToast: "🇨🇭 {name} ({code}) MISSION COMPLETE! +CHF 135 ({done}/26)",
      allCantonsDoneBanner: "🏆 ALL 26 SWISS CANTONS COMPLETED (26/26)! FINAL SHIELD BROKEN!",
      bossCantonShieldMsg: "🛡️ 26-CANTON SHIELD! COMPLETE ALL 26 CANTONS FIRST ({done}/26) — PRESS [C]!",
      needEnterStation: "🚉 WALK TO A STATION, STOP, OR REGA HELIPAD & PRESS [E] TO TRAVEL!",
      enterStationPrompt: "▲ ENTER STATION / HELIPAD [E]",
      shopLeave: "LEAVE (BACK OUTSIDE)",
      shopCompleted: "OWNED ✓",
      shopExitDesc: "Return outside.   [J / Enter] Confirm   •   [K / Esc] Leave",
      shopHeroLv: "HERO LV.{lv} (XP {xp}/{next})",
      shopGear: "GEAR",
      shopGearNone: "NONE",
      shopPocket: "POCKET",
      shopPocketEmpty: "EMPTY",
      dossierHeader: "TOP SECRET MISSION DOSSIER",
      dossierChapter: "CHAPTER {c} / 7",
      dossierFrom: "FROM",
      dossierAccept: "ACCEPT & CONTINUE [ENTER / SPACE / B]",
      transitHeader: "✈ STATION DEPARTURES FROM: {from}",
      transitDirectTab: "DIRECT ROUTES",
      transitNoRoutes: "No departures from here — walk to a Station, Airport Gate, or Rega Helipad!",
      transitHere: "HERE",
      transitTransfer: "TRANSFER",
      transitFree: "FREE",
      transitClose: "LEAVE STATION [ESC]",
      rideDeparting: "DEPARTING ({idx}/{total}): {stop}",
      rideAtStation: "AT STATION ({idx}/{total}): {stop}",
      rideArriving: "ARRIVING ({idx}/{total}): {stop}",
      rideNext: "NEXT STOP  ►  {stop}",
      rideFinal: "FINAL DESTINATION — DOORS OPENING",
      ridePaused: "⏸ PAUSED — READ STATIONS AT YOUR PACE ([P] RESUME)",
      rideControls: "[P] PAUSE RIDE   •   [SPACE / ENTER] SKIP TO DESTINATION",
      statsTitle: "HERO DOSSIER: ATTRIBUTES, SKILLS & CAMPAIGN",
      statsResume: "PRESS [TAB / ESC] TO RESUME   •   [B] MISSION BRIEFING",
      victoryTitle: "MISSION ACCOMPLISHED! AMBASSADOR RESCUED!",
      altarTitle: "⚱️ ALTAR OF HEROES — YOUR HERO HAS FALLEN!",
      altarSub: "Higher Hero Levels require more local funds to resurrect!",
      altarHeroLine: "{hero}  •  LEVEL {lv}",
      altarCostLine: "RESURRECTION COST:  {cost}",
      altarWalletLine: "YOUR WEALTH:  {chf}",
      altarReviveBtn: "[ENTER / SPACE / J]  PAY {cost} TO RESURRECT AT FULL HP & MP!",
      altarBrokeWarn: "⚠️ INSUFFICIENT FUNDS! You need {cost} (short by {short})!",
      altarSwisslosBtn: "[L] TRY EMERGENCY LUCKY SCRATCH ({ticket} — WIN UP TO {jackpot})",
      altarBailoutBtn: "[B] CONSULATE EMERGENCY BAILOUT (COSTS ALL FUNDS & 50% XP)",
      altarRestartBtn: "[R] START A NEW CAMPAIGN",
      altarRevivedMsg: "⚱️ RESURRECTING (-{cost})...",
      altarBailoutMsg: "🏥 EMERGENCY BAILOUT TO BAHNHOFSTRASSE!",
      autoReviveToast: "⚱️ ALTAR RESURRECTION (-{cost}) — 10s!",
      resurrectBannerTitle: "⚱️ HERO FALLEN — ALTAR RESURRECTION IN PROGRESS ({sec}s)",
      resurrectBannerSubPaid: "Paid {cost}  •  Remaining Wealth: {chf}  •  Recharging 100% HP & MP",
      resurrectBannerSubFree: "🐂 ANCESTRAL REINCARNATION (FREE)  •  Recharging 100% HP & MP",
      resurrectCompleteToast: "✨ HERO RESURRECTED! FULL HP & MP RESTORED!",
      hudRobotHp: "BOT",
      robotBoardToast: "🤖 PILOTING ZÜRICH EXO-MECH ({hp} ROBOT HP — [F] EXIT)!",
      robotExitToast: "🤖 EXITED ROBOT — PRESS [F] ANYTIME TO RE-ENTER!",
      robotEnterToast: "🤖 ENTERED ROBOT ({hp}/{max} HP)!",
      robotNoneToast: "🤖 NO ROBOT OWNED! VISIT TECHNOPARK OR OERLIKON (CHF 5k–100k)!",
      robotStandbyPrompt: "[F] ENTER ROBOT ({hp} HP)",
      robotBreakToast: "💥 ROBOT BROKEN DOWN! HERO EJECTED (OWN HP/MP)!",
      robotBreakBubble: "🤖💥 ROBOT DOWN! BACK TO NORMAL FIGHTING!",
      droneDeployToast: "🚁 {name} DEPLOYED! AUTO-ATTACKING ENEMIES!",
      droneDepletedToast: "🚁 DRONE BATTERY EXPENDED!",
      hydroLaunchToast: "🌊 HYDRO-FLYBOARD JETS ACTIVE! [SPACE] SURGE • [H] SWITCH/OFF!",
      hydroMountToast: "🌊 HYDRO-FLYBOARD MOUNTED! [SPACE] SURGE • [H] SWIMSUIT / OFF!",
      swimMountToast: "🏊 SWIMSUIT & GOGGLES MOUNTED! ENTER WATER OR [H] UNMOUNT!",
      waterUnmountToast: "👟 UNMOUNTED WATER GEAR — NORMAL STREET MODE!",
      waterPressKeyBubble: "🌊 PRESS [H] TO MOUNT HYDRO-FLYBOARD / SWIMSUIT FIRST!",
      paraMountToast: "🪂 PARAGLIDER WING MOUNTED! SOARING • PRESS [P] TO UNMOUNT!",
      paraUnmountToast: "🪂 FOLDED PARAGLIDER — BACK ON FOOT!",
      paraNeedShopToast: "🪂 BUY PARAGLIDER WING AT ALPINE / INTERLAKEN SHOP FIRST!",
      paraPressKeyBubble: "🪂 PRESS [P] TO MOUNT YOUR PARAGLIDER WING BEFORE LAUNCH!",
      gearBuyHintPara: "💡 NEW PARAGLIDER! PRESS [P] ANYTIME TO MOUNT / UNMOUNT (WORKS ON STREETS TOO)!",
      gearBuyHintHydro: "💡 NEW HYDRO-FLYBOARD! PRESS [H] TO MOUNT (PRESS [H] AGAIN FOR SWIMSUIT OR OFF)!",
      gearBuyHintSwim: "💡 NEW SWIMSUIT! PRESS [H] (OR [O]) TO PUT ON / TAKE OFF SWIMSUIT!",
      gearBuyHintRobot: "💡 ZÜRICH ROBOT ACTIVE! PRESS [F] ANYTIME TO EXIT / RE-ENTER COCKPIT!",
      hudHintParaOn: "🪂 [P] PARAGLIDE: ON",
      hudHintParaReady: "🪂 [P] MOUNT PARAGLIDE",
      hudHintParaBuy: "🪂 BUY WING IN SHOP [E]",
      hudHintHydroOn: "🌊 [H] HYDROFLY: ON",
      hudHintSwimOn: "🏊 [H] SWIMSUIT: ON",
      hudHintHydroReady: "🌊 [H] MOUNT HYDRO/SWIM",
      hudHintSwimReady: "🏊 [H] PUT ON SWIMSUIT",
      hudHintWaterBuy: "🌊 BUY SWIM/HYDRO [E]",
      hudHintBikeLeave: "🚲 [G] LEAVE ({hp} HP)",
      hudHintBikeRemount: "🚲 [G] RIDE PARKED BIKE",
      hudHintBikeDock: "🚲 [V] RENT • [E] MAP",
      hudHintRobotExit: "🤖 [F] EXIT ({hp} HP)",
      hudHintRobotEnter: "🤖 [F] ENTER ROBOT",
      statsShortcutsGuide: "SHORTCUTS: [F] Robot • [V] Rent Bike • [G] Leave/Ride Bike • [P] Paraglider • [H] Hydrofly/Swimsuit ([O] Swim)",
      portalEntering: "🚪 DOOR OPEN — WALKING IN: {label}",
      portalExiting: "🚪 DOOR OPEN — WALKING OUT",
      rideBoarding: "🚪 DOORS OPEN AT {stop} — BOARDING...",
      rideAlighting: "🟢 ARRIVED AT {stop} — DOORS OPEN, WALKING OUT!",
      aimTeleportPrompt: "🎯 {skill}: LEFT-CLICK DESTINATION TO TELEPORT  •  [{key}] QUICK-CAST  •  [RMB / ESC] CANCEL",
      aimAoePrompt: "🎯 {skill}: LEFT-CLICK TARGET AREA  •  [{key}] QUICK-CAST  •  [RMB / ESC] CANCEL",
      aimUnitPrompt: "🎯 {skill}: LEFT-CLICK TARGET ENEMY  •  [{key}] QUICK-CAST  •  [RMB / ESC] CANCEL",
      aimLinePrompt: "🎯 {skill}: LEFT-CLICK DIRECTION TO FIRE  •  [{key}] QUICK-CAST  •  [RMB / ESC] CANCEL",
      aimCanceledToast: "✖ SKILL AIM CANCELED",
      hudClickAim: "🖱️ CLICK",
      hydroNeedShopBubble: "🌊 BUY HYDRO-FLYBOARD AT WATERSPORTS SHOP TO HYDROFLY!",
      waterNeedGearBubble: "🌊 BUY SWIM OR HYDROFLY GEAR AT WATERSPORTS SHOP!",
      robotWaterWarnBubble: "🤖 PRESS [F] TO PARK ROBOT ON QUAY BEFORE ENTERING WATER!",
      jetScrambleToast: "✈️ SWISS FIGHTER JET SCRAMBLED (FREE)! [J] CANNON • [K] MISSILE!",
      jetLandToast: "✈️ LANDED ON AIR BASE TARMAC!",
      heidiMetBubble: "🌼 GRÜEZI! HEIDI'S ALPINE EDELWEISS BLESSING (+CHF 480 & +1 LV)!",
      federerMetBubble: "🎾 ALLEZ ROGER! +CHF 520, +1 LV & ⌚ CHAMPION SWISS WATCH (+20% SPD)!",
      hudWatchActive: "⌚ {name} +{pct}% SPD [Y]",
      hudWatchOff: "⌚ WATCH OFF [Y]",
      watchEquipBubble: "⌚ WEARING {name} (+{pct}% MOVE SPEED)! [Y] SWITCH/OFF",
      watchOffBubble: "⌚ TOOK WATCH OFF — PRESS [Y] TO WEAR SWISS WATCH AGAIN!",
      watchNoneBubble: "⌚ BUY A SWISS WATCH ON BAHNHOFSTRASSE / GENÈVE OR MEET FEDERER IN BASEL!",
      allyFollowedToast: "🐾 ALLIES FOLLOWED YOU TO THIS SCENE!",
      publibikeRentToast: "🚲 PUBLIBIKE ({cost} • {hp} HP)! [G] LEAVE BIKE • [V] SWITCH/PARK!",
      escooterRentToast: "🛴 E-SCOOTER ({cost} • {hp} HP)! [G] LEAVE SCOOTER • [V] PARK!",
      microParkToast: "🅿️ RETURNED {kind} TO STREET RACK!",
      microLeaveToast: "🚲 LEFT {kind} ({hp}/{max} HP)! PRESS [G] TO RIDE AGAIN!",
      microRemountToast: "🚲 HOPPED BACK ON {kind} ({hp}/{max} HP)!",
      microNoneParkedToast: "🚲 NO PARKED BIKE HERE — WALK TO DOCK & PRESS [V]!",
      microBreakToast: "💥 {kind} BROKEN DOWN (0 HP)! BACK ON FOOT (OWN HP/MP)!",
      microBreakBubble: "🚲💥 {kind} WRECKED! FIGHTING ON FOOT!",
      microExpiredToast: "⏱️ SHORT-DISTANCE RENTAL ENDED — RETURNED TO DOCK!",
      microNeedDockToast: "🚲 WALK TO A SWISS PUBLIBIKE / E-SCOOTER DOCK TO RENT ([V] RIDE • [E] SHORT TRIP)!",
      microDockPrompt: "🚲 [E] SHORT-TRIP MAP  •  [V] RENT / SWITCH  •  [G] LEAVE BIKE",
      statusFrozenTimer: "❄️ FROZEN / FROST-CHILLED: {sec}s",
      statusStunTimer: "⚡ FROZEN / STUNNED: {sec}s",
      statusRootTimer: "🌿 ENTANGLED (IMMOBILE): {sec}s",
      statusDizzyTimer: "💫 DIZZY (IMMOBILE): {sec}s",
      statusPoisonTimer: "☠️ POISONED (SLOW): {sec}s",
      statusCleanseHint: "Wait {sec}s or press [U] Food / Potion or [1-4] Shield-Ult to recover!",
      gameOverTitle: "💀 GAME OVER — HERO FALLEN!",
      gameOverSub: "Not enough Swiss Francs (CHF) left to pay the Level {lv} Resurrection Fee!",
      gameOverCantonsLine: "SWISS CANTONS COMPLETED:  {done} / 26",
      gameOverRestartBtn: "CLICK OR PRESS [ENTER / SPACE / R] TO START A NEW GAME",
      mapLegendDone: "Mission Completed",
      mapLegendTodo: "Mission Open",
      mapLegendHere: "Current Location",
      hudMissionGuidePill: "📋 MISSION GUIDE [B]",
      tankBoardToast: "🛡️ SWISS PANZER 87 TANK BOARDED! [J / CLICK] 120MM CANNON • [K] COAX MG • [F] EXIT!",
      tankExitToast: "🛡️ EXITED PANZER 87 TANK — PRESS [E / F] NEAR TANK TO RE-BOARD!",
      tankBreakToast: "💥 PANZER 87 DAMAGED! RETURN TO TANK DEPOT [E] FOR RESERVE TANK!",
      tankDeployToast: "🔧 RESERVE SWISS PANZER 87 DEPLOYED! FULL 650 ARMOR HP!",
      hudHintTankExit: "🛡️ TANK {hp}HP [F] EXIT",
      hudHintTankEnter: "🛡️ PANZER 87 [E/F] DRIVE",
      btnStoryBoard: "STORY & MISSIONS [B]",
      rpgTabStory: "📜 STORY ARCS & FATE",
      rpgTabOps: "⚔️ SPECIAL OPS & CAMPAIGN",
      rpgWorldState: "WORLD STATE",
      rpgTrust: "CONFEDERATION TRUST",
      rpgCivic: "CIVIC REPUTATION",
      rpgHeat: "SYNDICATE HEAT",
      rpgMissionAccept: "ACCEPT MISSION",
      rpgMissionActive: "ACTIVE CONTRACT",
      rpgMissionDone: "✓ SUCCEEDED",
      rpgMissionFailed: "✗ FAILED (STORY BRANCHED)",
      rpgRetreatFail: "RETREAT / ABANDON (COUNTS AS FAILURE)",
      rpgSwitchJob: "SWITCH CAREER",
      rpgDialogueHint: "[1 / 2 / 3] OR CLICK CHOICE TO DECIDE YOUR FATE"
    },
    zh: {
      langLabel: "语言: 中文",
      gameTitle: "全球城市物语：Global City Ransom",
      gameSub: "26位世界英雄 • 27国专属剧情与实景城市RPG",
      headerSubtitle: "",
      holidayGreeting: "🎄 圣诞快乐 · 2027 新年大吉 🎆",
      btnHolidayOn: "🎄 节日主题: 开",
      btnHolidayOff: "🎄 节日主题: 关",
      holidayGiftToast: "🎁 圣诞快乐 · 新年大吉！获赠节日红包 +CHF 50！",
      btnMission: "任务指南 [B]",
      btnCantons: "全球任务 [C]",
      btnStats: "状态 [TAB]",
      btnCrtOff: "扫描线: 关",
      btnCrtOn: "扫描线: 开",
      btnSoundOn: "音效: 开 [M]",
      btnSoundOff: "音效: 关 [M]",
      ctrlMove: "移动 / 爬梯",
      ctrlDodge: "闪避 / 弹反",
      ctrlCombat: "三连击 / 跳跃 / ↓+J空砸",
      ctrlSkills: "英雄技能 (4键=6级大招)",
      ctrlRobot: "机甲[F] / 单车滑板[V]",
      ctrlItem: "使用红蓝补给",
      ctrlInteract: "进店 / 进车站 / Rega停机坪 / 电梯",
      ctrlMenus: "任务 / 状态",
      titleBanner: "=== 全球与瑞士实景开放世界 RPG —— 自由选择出发城市！ ===",
      titleLine1: "1. 自由选择全球 28 座出发城市（上海、苏黎世、旧金山硅谷、北京、香港、东京、伦敦、巴黎等）！",
      titleLine2: "2. 开局自动随机分配 1 名英雄（26位特色英雄 · 104个技能），无需繁琐选人直接开玩！",
      titleLine3: "3. 畅游真实 3D 城市街景 —— 上海磁浮431/1-18号线/外中内环、瑞士SBB/VBZ、硅谷湾区！",
      titleLine4: "4. 自由接取剧情任务与特别行动 —— 任务【成功】或【失败】都会真正改变剧情走向！",
      titleLine5: "5. 随时切换纯正界面语言：English • 中文 • Deutsch！",
      titleStartBtn: "点击画面或按 [ENTER / 空格] 选择出发城市（开局随机英雄）！",
      citySelectTitle: "选择你的出发城市（全球 27 国与地区 · 专属国家剧情 · 随机世界英雄！）",
      citySelectHint: "[方向键 / 点击] 选择出发城市   •   [R] 随机城市   •   [ENTER] 随机世界英雄立即启程！",
      cityRandomBtn: "🎲 随机城市 [R]",
      cityRandomHeroLabel: "🎲 开局随机世界英雄",
      cityRandomHeroSub: "从 26 位世界英雄 (104 技能) 中随机出战！",
      heroSelectTitle: "选择你的世界英雄（26位神话英雄 · 104技能！）",
      heroSelectHint: "[方向键 / 点击] 选择世界英雄   •   [R] 随机英雄   •   [ENTER] 开启全球剧情！",
      heroRandomBtn: "🎲 随机英雄 [R]",
      primaryAttr: "定位",
      passiveTag: "被动",
      ultTag: "6级大招",
      hudHp: "生命",
      hudMp: "魔法",
      hudWallet: "瑞士法郎",
      hudPocketReady: "[U] 使用补给",
      hudLockedLv: "{lv}级解锁",
      hudCooldown: "冷却",
      hudPassiveAuto: "被动常驻✓",
      hudPassiveToast: "✓ {skill} —— 被动技能（自动生效，无需按键！）",
      hudNeedMp: "需要 {mp} 点魔法！请去商店购买补蓝药水！",
      hudUnlockAt: "需达到 {lv} 级解锁！",
      hudSkillCd: "技能冷却中: {sec}秒",
      hudMiss: "闪避！",
      hudCrit: "致命暴击！",
      hudRooted: "缠绕",
      hudStunned: "眩晕",
      hudDizzy: "眼冒金星！",
      hudPoisoned: "中毒迟缓！",
      hudHexed: "妖术变蛙",
      hudSlept: "催眠",
      mysteryFullRestore: "❓ 奇遇问号箱：生命&魔法全满！！",
      mysteryJackpot: "❓ 奇遇问号箱：暴富 +{chf}！！",
      mysteryAlly: "❓ 奇遇问号箱：{ally}出来帮你助战！！",
      mysteryDizzy: "❓ 霉运问号箱：眩晕眼花！(3秒)",
      mysteryPoison: "❓ 霉运问号箱：中毒减速！(步履维艰)",
      allyBadge: "★ 助战动物",
      ally_dog: "圣伯纳救援犬",
      ally_wolf: "阿尔卑斯银狼",
      ally_bear: "伯尔尼巨熊",
      ally_robodog: "ETH机器猎犬",
      ally_boar: "狂暴野猪",
      ally_quillbeast: "刀背兽（豪猪）",
      ally_war_hawk: "猛禽（战鹰）",
      timeDawn: "清晨",
      timeDay: "白天",
      timeDusk: "傍晚",
      timeNight: "夜晚狂暴⚡",
      weatherSunny: "晴朗",
      weatherRainy: "降雨",
      weatherSnowy: "飘雪",
      weatherIndoor: "室内",
      nightfallWarn: "🌙 夜幕降临！敌人移速暴增、更加凶猛难缠！",
      daybreakMsg: "☀️ 黎明破晓！夜晚敌人狂暴消退！",
      cantonsModalTitle: "🌍 全球 27 国任务护照 —— 各国专属剧情与通关进度",
      cantonsModalSub: "全球每个国家与地区均拥有专属任务！击败当地敌人、场景首领并探索地标即可通关！",
      cantonsResume: "按 [C / ESC] 返回街道   •   乘航班或跨国高铁 [E] 环游全球完成 27 国任务",
      cantonDoneTag: "✓ 已完成",
      cantonTodoTag: "○ 待完成",
      cantonHereTag: "★ 当前",
      cantonPostGuardWarn: "⚔️ 请先击败附近守卫以解放 {code} 州！",
      cantonPostReady: "🛡️ [E] 完成【{name} ({code})】州任务！",
      cantonPostDone: "✓ {code} 州任务已完成 ({done}/26)",
      cantonSecuredToast: "🇨🇭 {name} ({code}) 任务完成！+CHF 135 (进度 {done}/26 州)",
      allCantonsDoneBanner: "🏆 瑞士全境 26 州全部完成 (26/26)！最终头目护盾已破除！",
      bossCantonShieldMsg: "🛡️ 26州联邦护盾！请先完成全部 26 个州任务 ({done}/26) —— 按 [C] 查看州旗进度！",
      needEnterStation: "🚉 请先走到车站 / 电车站 / Rega停机坪旁按 [E] 进站乘车！",
      enterStationPrompt: "▲ 进站乘车 / 登机 [E]",
      shopLeave: "离开商店（返回街道）",
      shopCompleted: "已拥有 ✓",
      shopExitDesc: "返回街道。  [J / Enter] 确认购买   •   [K / Esc] 离开",
      shopHeroLv: "英雄等级 LV.{lv} (经验 {xp}/{next})",
      shopGear: "装备",
      shopGearNone: "无",
      shopPocket: "背包",
      shopPocketEmpty: "空",
      dossierHeader: "绝密特工任务简报",
      dossierChapter: "第 {c} / 7 章",
      dossierFrom: "发布人",
      dossierAccept: "接受任务并继续 [ENTER / 空格 / B]",
      transitHeader: "✈ 车站发车与航班大厅  •  当前站: {from}",
      transitDirectTab: "直达目的地",
      transitNoRoutes: "当前位置无发车点，请走到车站、机场登机口或 Rega 停机坪！",
      transitHere: "当前位置",
      transitTransfer: "需换乘",
      transitFree: "免费",
      transitClose: "离开车站 [ESC]",
      rideDeparting: "始发站 ({idx}/{total}): {stop}",
      rideAtStation: "途经站 ({idx}/{total}): {stop}",
      rideArriving: "即将到达终点 ({idx}/{total}): {stop}",
      rideNext: "下一站  ►  {stop}",
      rideFinal: "终点站到了 — 车门即将开启",
      ridePaused: "⏸ 行程已暂停 — 可慢慢查看站名（按 [P] 继续）",
      rideControls: "[P] 暂停查看站名   •   [空格 / ENTER] 直接到达终点",
      statsTitle: "英雄档案：属性、专属技能与全球任务进度",
      statsResume: "按 [TAB / ESC] 返回游戏   •   [B] 任务简报",
      victoryTitle: "任务圆满完成！成功解救瑞士大使！",
      altarTitle: "⚱️ 英雄祭坛 — 你的英雄已阵亡！",
      altarSub: "英雄等级越高，在祭坛买活复活所需的当地货币越昂贵！",
      altarHeroLine: "{hero}  •  当前等级 LV.{lv}",
      altarCostLine: "祭坛买活费用:  {cost}",
      altarWalletLine: "当前总财富:  {chf}",
      altarReviveBtn: "[ENTER / 空格 / J]  支付 {cost} 立即满血满蓝复活！",
      altarBrokeWarn: "⚠️ 余额不足以买活！需要 {cost}（还差 {short}）！",
      altarSwisslosBtn: "[L] 孤注一掷刮一张幸运彩票 ({ticket} — 最高赢 {jackpot})",
      altarBailoutBtn: "[B] 领事馆紧急救援（清空全部现金并损失50%经验）",
      altarRestartBtn: "[R] 重新开始新游戏",
      altarRevivedMsg: "⚱️ 圣光祭坛复活中 (-{cost})…",
      altarBailoutMsg: "🏥 领事馆紧急救援回班霍夫大街！",
      autoReviveToast: "⚱️ 自动扣除 {cost} 开启10秒复活仪式！",
      resurrectBannerTitle: "⚱️ 英雄阵亡 —— 圣光祭坛正在复活英雄 ({sec}秒)",
      resurrectBannerSubPaid: "已自动扣除 {cost}  •  剩余总财富: {chf}  •  正在充满100%生命与魔法",
      resurrectBannerSubFree: "🐂 牛头人先祖重生（免费）  •  正在充满100%生命与魔法",
      resurrectCompleteToast: "✨ 英雄满血满蓝复活归来！！",
      hudRobotHp: "机甲",
      robotBoardToast: "🤖 已驾驶苏黎世重型机甲 ({hp} 机甲生命 — 按 [F] 进出)！",
      robotExitToast: "🤖 已离开机甲 —— 随时按 [F] 重新进入驾驶！",
      robotEnterToast: "🤖 已进入机甲 ({hp}/{max} 耐久)！",
      robotNoneToast: "🤖 尚未购买机甲！请去 Technopark 或 Oerlikon 选购 (CHF 5k–100k)！",
      robotStandbyPrompt: "[F] 进入机甲 ({hp} 生命)",
      robotBreakToast: "💥 机甲损毁解体！恢复英雄本体生命战斗！",
      robotBreakBubble: "🤖💥 机甲耐久耗尽！切换回英雄本体！",
      droneDeployToast: "🚁 {name} 已升空护航！自动攻击敌人！",
      droneDepletedToast: "🚁 战斗无人机电量耗尽！",
      hydroLaunchToast: "🌊 水上飞行器喷射升空！[空格] 拔高 • [H] 切换/卸下！",
      hydroMountToast: "🌊 已装备水上飞行器！[空格] 冲刺拔高 • [H] 切换泳装/卸下！",
      swimMountToast: "🏊 已穿上瑞士泳装与护目镜！可下水畅游或按 [H] 脱下！",
      waterUnmountToast: "👟 已卸下水上装备 —— 恢复街头常服模式！",
      waterPressKeyBubble: "🌊 请先按 [H] 穿戴水上飞行器或泳装再下水！",
      paraMountToast: "🪂 已展开滑翔伞！街头与高空自由滑翔 • 按 [P] 收起！",
      paraUnmountToast: "🪂 已收起滑翔伞 —— 恢复步行战斗！",
      paraNeedShopToast: "🪂 请先在高山或因特拉肯商店购买滑翔伞装备！",
      paraPressKeyBubble: "🪂 请先按 [P] 挂载展开滑翔伞再飞越悬崖！",
      gearBuyHintPara: "💡 新装备提示：随时按 [P] 展开/收起滑翔伞（在街头也能滑翔）！",
      gearBuyHintHydro: "💡 新装备提示：按 [H] 挂载水上飞行器（再按 [H] 切换泳装或卸下）！",
      gearBuyHintSwim: "💡 新装备提示：按 [H]（或 [O]）穿戴/脱下瑞士泳装！",
      gearBuyHintRobot: "💡 机甲提示：随时按 [F] 离开或重新进入苏黎世机甲！",
      hudHintParaOn: "🪂 [P] 滑翔伞: 开启",
      hudHintParaReady: "🪂 [P] 展开滑翔伞",
      hudHintParaBuy: "🪂 进店 [E] 购买滑翔伞",
      hudHintHydroOn: "🌊 [H] 水上飞行: 开启",
      hudHintSwimOn: "🏊 [H] 泳装: 已穿戴",
      hudHintHydroReady: "🌊 [H] 穿戴飞行器/泳装",
      hudHintSwimReady: "🏊 [H] 穿上泳装",
      hudHintWaterBuy: "🌊 进店 [E] 购泳装/飞行器",
      hudHintBikeLeave: "🚲 [G] 下车 ({hp} HP)",
      hudHintBikeRemount: "🚲 [G] 骑上停放单车",
      hudHintBikeDock: "🚲 [V] 租车 • [E] 地图",
      hudHintRobotExit: "🤖 [F] 下机甲 ({hp} HP)",
      hudHintRobotEnter: "🤖 [F] 驾驶机甲",
      statsShortcutsGuide: "装备快捷键: [F] 机甲 • [V] 租单车 • [G] 下车/骑车 • [P] 滑翔伞 • [H] 水上飞行/泳装 ([O] 泳装)",
      portalEntering: "🚪 大门已开 —— 正在步入: {label}",
      portalExiting: "🚪 大门已开 —— 正在走出",
      rideBoarding: "🚪 {stop} 车门已开 —— 正在上车...",
      rideAlighting: "🟢 已抵达 {stop} —— 车门打开，正在走出车厢！",
      aimTeleportPrompt: "🎯 {skill}：鼠标左键点击目的地瞬移  •  再按 [{key}] 快施  •  [右键 / ESC] 取消",
      aimAoePrompt: "🎯 {skill}：鼠标左键点击施法区域  •  再按 [{key}] 快施  •  [右键 / ESC] 取消",
      aimUnitPrompt: "🎯 {skill}：鼠标左键点击目标敌人  •  再按 [{key}] 快施  •  [右键 / ESC] 取消",
      aimLinePrompt: "🎯 {skill}：鼠标左键点击发射方向  •  再按 [{key}] 快施  •  [右键 / ESC] 取消",
      aimCanceledToast: "✖ 已取消技能瞄准",
      hudClickAim: "🖱️ 点地图",
      hydroNeedShopBubble: "🌊 去岸边水上运动店购买水上飞行器即可腾空飞驰！",
      waterNeedGearBubble: "🌊 请先去岸边商店购买泳装或水上飞行器装备！",
      robotWaterWarnBubble: "🤖 请先按 [F] 将重型机甲停在岸边再下水飞行！",
      jetScrambleToast: "✈️ 免费驾驶瑞士空军战斗机升空！[J] 机炮 • [K] 空对空导弹！",
      jetLandToast: "✈️ 战斗机已安全降落空军基地停机坪！",
      heidiMetBubble: "🌼 海蒂与阿尔卑斯爷爷的雪绒花祝福 (+CHF 480 & +1 等级)！",
      federerMetBubble: "🎾 费德勒大满贯祝福 (+CHF 520、+1级 & 赠 ⌚ 冠军瑞士名表 +20%移速)！",
      hudWatchActive: "⌚ {name} +{pct}%移速 [Y]",
      hudWatchOff: "⌚ 手表已摘下 [Y]",
      watchEquipBubble: "⌚ 已佩戴 {name}（移动速度 +{pct}%）！按 [Y] 切换/摘下",
      watchOffBubble: "⌚ 已摘下瑞士名表 —— 按 [Y] 重新佩戴提速！",
      watchNoneBubble: "⌚ 可在班霍夫大街/日内瓦名表店购买瑞士表，或去巴塞尔找费德勒获赠！",
      allyFollowedToast: "🐾 助战伙伴已跟随你进入新场景！",
      publibikeRentToast: "🚲 已租借 PubliBike ({cost} • {hp} HP)！按 [G] 下车 • [V] 换车/还车！",
      escooterRentToast: "🛴 已租借电动滑板车 ({cost} • {hp} HP)！按 [G] 下车 • [V] 还车！",
      microParkToast: "🅿️ 已归还 {kind}！",
      microLeaveToast: "🚲 已离开 {kind} ({hp}/{max} HP)！按 [G] 可重新骑上！",
      microRemountToast: "🚲 重新骑上 {kind} ({hp}/{max} HP)！",
      microNoneParkedToast: "🚲 附近没有停放的单车 —— 请到站点按 [V] 租借！",
      microBreakToast: "💥 {kind} 被打坏报废 (0 HP)！恢复步行战斗（使用自身 HP/MP）！",
      microBreakBubble: "🚲💥 车被打坏了！下车用自身状态战斗！",
      microExpiredToast: "⏱️ 短途租借时间结束 —— 已自动归还站点！",
      microNeedDockToast: "🚲 请走到瑞士街头的 PubliBike / 电动滑板车站点按 [V] 骑行或 [E] 短途出行！",
      microDockPrompt: "🚲 [E] 短途跨区骑行  •  [V] 租借/切换  •  [G] 下车离开",
      statusFrozenTimer: "❄️ 冰霜减速 / 冰冻剩余: {sec}秒",
      statusStunTimer: "⚡ 冰冻眩晕无法移动: {sec}秒",
      statusRootTimer: "🌿 荆棘定身剩余: {sec}秒",
      statusDizzyTimer: "💫 眩晕眼花剩余: {sec}秒",
      statusPoisonTimer: "☠️ 中毒减速剩余: {sec}秒",
      statusCleanseHint: "倒计时 {sec}秒后自动恢复（可按 [U] 食用补给品或开护盾/大招立即解除）！",
      gameOverTitle: "💀 游戏结束 (GAME OVER) —— 资金不足无法复活！",
      gameOverSub: "当前剩余瑞士法郎不足以支付 {lv} 级英雄的复活费用！",
      gameOverCantonsLine: "本局已完成瑞士州任务:  {done} / 26 州",
      gameOverRestartBtn: "点击画面或按 [ENTER / 空格 / R] 重新开始新游戏",
      mapLegendDone: "已完成国家任务",
      mapLegendTodo: "待完成国家任务",
      mapLegendHere: "当前所在地",
      hudMissionGuidePill: "📋 任务指南 [B]",
      tankBoardToast: "🛡️ 已驾驶瑞士豹2主战坦克！[J / 点击] 120mm主炮 • [K] 同轴机枪 • [F] 下车！",
      tankExitToast: "🛡️ 已离开瑞士主战坦克 —— 靠近坦克按 [E / F] 重新驾驶！",
      tankBreakToast: "💥 坦克装甲损毁！返回左侧坦克补给坪按 [E] 呼叫备用坦克！",
      tankDeployToast: "🔧 备用瑞士87式豹2坦克已空投部署！满编 650 装甲！",
      hudHintTankExit: "🛡️ 坦克 {hp}HP [F] 下车",
      hudHintTankEnter: "🛡️ 87式坦克 [E/F] 驾驶",
      btnStoryBoard: "剧情与任务 [B]",
      rpgTabStory: "📜 剧情分支与命运",
      rpgTabOps: "⚔️ 战术特种行动",
      rpgWorldState: "当前世界局势",
      rpgTrust: "联邦信任度",
      rpgCivic: "市民声望",
      rpgHeat: "黑帮警戒度",
      rpgMissionAccept: "接取任务",
      rpgMissionActive: "当前进行中",
      rpgMissionDone: "✓ 任务成功",
      rpgMissionFailed: "✗ 任务失败（剧情已分叉）",
      rpgRetreatFail: "撤退 / 放弃（记为失败并触发分支）",
      rpgSwitchJob: "转行换工作",
      rpgDialogueHint: "按 [1 / 2 / 3] 或鼠标点击选项，决定你的瑞士命运"
    },
    de: {
      langLabel: "SPRACHE: DE",
      gameTitle: "GLOBAL CITY RANSOM",
      gameSub: "26 WELTHELDEN • 27-LÄNDER OPEN-WORLD RPG",
      headerSubtitle: "",
      holidayGreeting: "🎄 FROHE WEIHNACHTEN & EIN GUTES NEUES JAHR 2027 🎆",
      btnHolidayOn: "🎄 FESTTAG: EIN",
      btnHolidayOff: "🎄 FESTTAG: AUS",
      holidayGiftToast: "🎁 FROHE FESTTAGE & GUTES NEUES JAHR! +CHF 50 GESCHENK!",
      btnMission: "MISSIONS-GUIDE [B]",
      btnCantons: "WELTMISSIONEN [C]",
      btnStats: "WERTE [TAB]",
      btnCrtOff: "CRT: AUS",
      btnCrtOn: "CRT: EIN",
      btnSoundOn: "TON: EIN [M]",
      btnSoundOff: "TON: AUS [M]",
      ctrlMove: "Bewegen / Leiter",
      ctrlDodge: "Ausweichen / Parade",
      ctrlCombat: "3er-Kombo / Sprung / ↓+J Slam",
      ctrlSkills: "Helden-Skills (4 = Lv.6 Ult)",
      ctrlRobot: "Roboter [F] / Velo [V]",
      ctrlItem: "HP/MP-Item nutzen",
      ctrlInteract: "Laden / Station / Rega / Lift",
      ctrlMenus: "Mission / Werte",
      titleBanner: "=== WELT- & SCHWEIZ OPEN-WORLD RPG — STARTSTADT WÄHLEN! ===",
      titleLine1: "1. WÄHLE DEINE STARTSTADT WELTWEIT (Shanghai, Zürich, SF Silicon Valley, Tokio, London, Paris u.v.m.)!",
      titleLine2: "2. EIN ZUFÄLLIGER HELD (aus 26 Helden & 104 Skills) wird beim Start automatisch zugewiesen!",
      titleLine3: "3. ERLEBE ECHTE 3D-STÄDTE — Maglev 431, Metro 1–18, SBB, VBZ, BART & ikonische Wahrzeichen!",
      titleLine4: "4. WÄHLE MISSIONEN & DIALOGE — Erfolg ODER Scheitern verändert den Story-Verlauf!",
      titleLine5: "5. SPRACHE JEDERZEIT WECHSELN: English • 中文 • Deutsch!",
      titleStartBtn: "KLICKEN ODER [ENTER / LEERTASTE] ZUR STARTSTADT-AUSWAHL (ZUFALLSHELD)!",
      citySelectTitle: "WÄHLE DEINE STARTSTADT (27 LÄNDER & REGIONEN • WELTHELDEN!)",
      citySelectHint: "[PFEILTASTEN / KLICK] Stadt wählen   •   [R] Zufall   •   [ENTER] Mit Zufallsheld starten!",
      cityRandomBtn: "🎲 ZUFALLSSTADT [R]",
      cityRandomHeroLabel: "🎲 ZUFÄLLIGER WELTHELD",
      cityRandomHeroSub: "Automatisch aus 26 Welthelden (104 Skills)!",
      heroSelectTitle: "WÄHLE DEINEN WELTHELDEN (26 MYTHISCHE HELDEN • 104 SKILLS!)",
      heroSelectHint: "[PFEILTASTEN / KLICK] Weltheld wählen   •   [R] Zufall   •   [ENTER] Welt-Kampagne starten!",
      heroRandomBtn: "🎲 ZUFALLSHELD [R]",
      primaryAttr: "KLASSE",
      passiveTag: "PASSIV",
      ultTag: "ST.6 ULT",
      hudHp: "LP",
      hudMp: "MP",
      hudWallet: "GUTHABEN",
      hudPocketReady: "[U] ITEM BEREIT",
      hudLockedLv: "ST.",
      hudCooldown: "CD",
      hudPassiveAuto: "PASSIV ✓",
      hudPassiveToast: "✓ {skill} — PASSIV (WIRKT AUTOMATISCH!)",
      hudNeedMp: "{mp} MP NÖTIG! KAUFE MANATRÄNKE IM LADEN!",
      hudUnlockAt: "FREIGESCHALTET AB STUFE {lv}!",
      hudSkillCd: "ABKLINGZEIT: {sec}s",
      hudMiss: "AUSGEWICHEN!",
      hudCrit: "KRITISCH!",
      hudRooted: "GEWURZELT",
      hudStunned: "BETÄUBT",
      hudDizzy: "SCHWINDLIG!",
      hudPoisoned: "VERGIFTET! (SEHR LANGSAM)",
      hudHexed: "VERHEXT",
      hudSlept: "SCHLAF",
      mysteryFullRestore: "❓ GLÜCKSBOX: VOLLE LP & MP!!",
      mysteryJackpot: "❓ GLÜCKSBOX: +{chf} JACKPOT!!",
      mysteryAlly: "❓ GLÜCKSBOX: {ally} KÄMPFT FÜR DICH!!",
      mysteryDizzy: "❓ PECHBOX: SCHWINDEL-FALLE! (3s)",
      mysteryPoison: "❓ PECHBOX: VERGIFTET! (SEHR LANGSAM)",
      allyBadge: "★ BEGLEITER",
      ally_dog: "BERNHARDINER",
      ally_wolf: "ALPENWOLF",
      ally_bear: "BERNER BÄR",
      ally_robodog: "ETH ROBO-HUND",
      ally_boar: "KRIEGSKEILER",
      ally_quillbeast: "STACHELEBER",
      ally_war_hawk: "DONNER-KRIEGSFALKE",
      timeDawn: "MORGEN",
      timeDay: "TAG",
      timeDusk: "ABEND",
      timeNight: "NACHT ⚡",
      weatherSunny: "SONNIG",
      weatherRainy: "REGEN",
      weatherSnowy: "SCHNEE",
      weatherIndoor: "INNEN",
      nightfallWarn: "🌙 NACHTEINBRUCH! GEGNER SIND VIEL SCHNELLER & HÄRTER!",
      daybreakMsg: "☀️ TAGESANBRUCH! DIE NACHTGEFAHR LÄSST NACH!",
      cantonsModalTitle: "🌍 WELTMISSIONS-PASS — ALLE 27 LÄNDER & REGIONEN",
      cantonsModalSub: "Jedes Land hat eine eigene lokale Story-Mission! Besiege Gegner, Anführer & erkunde die Stadt!",
      cantonsResume: "[C / ESC] WEITER   •   PER FLUG ODER ZUG [E] MISSIONEN WELTWEIT ABSCHLIESSEN",
      cantonDoneTag: "✓ ERLEDIGT",
      cantonTodoTag: "○ OFFEN",
      cantonHereTag: "★ HIER",
      cantonPostGuardWarn: "⚔️ BESIEGE NAHE WACHEN FÜR KANTON {code}!",
      cantonPostReady: "🛡️ [E] MISSION {name} ({code}) ABSCHLIESSEN!",
      cantonPostDone: "✓ KANTON {code} ERLEDIGT ({done}/26)",
      cantonSecuredToast: "🇨🇭 {name} ({code}) BEFREIT! +CHF 135 ({done}/26 KANTONE)",
      allCantonsDoneBanner: "🏆 ALLE 26 KANTONE ABGESCHLOSSEN (26/26)! FINALSCHILD GEBROCHEN!",
      bossCantonShieldMsg: "🛡️ 26-KANTONE-SCHILD! ERST ALLE 26 KANTONE LÖSEN ({done}/26) — [C] DRÜCKEN!",
      needEnterStation: "🚉 GEHE ZUERST ZUR STATION / HALTESTELLE / REGA-HELIPAD & DRÜCKE [E]!",
      enterStationPrompt: "▲ STATION / HELIPAD BETRETEN [E]",
      shopLeave: "VERLASSEN (ZURÜCK AUF DIE STRASSE)",
      shopCompleted: "AKTIV ✓",
      shopExitDesc: "Zurück nach draußen.  [J / Enter] Kaufen   •   [K / Esc] Verlassen",
      shopHeroLv: "HELD ST.{lv} (EP {xp}/{next})",
      shopGear: "AUSRÜSTUNG",
      shopGearNone: "KEINE",
      shopPocket: "TASCHE",
      shopPocketEmpty: "LEER",
      dossierHeader: "STRENG GEHEIMES MISSIONSDOSSIER",
      dossierChapter: "KAPITEL {c} / 7",
      dossierFrom: "VON",
      dossierAccept: "MISSION ANNEHMEN [ENTER / LEERTASTE / B]",
      transitHeader: "✈ ABFAHRTEN AB STATION: {from}",
      transitDirectTab: "DIREKTZIELE",
      transitNoRoutes: "Keine Abfahrt hier — gehe zur Station, zum Gate oder zum Rega-Helipad!",
      transitHere: "HIER",
      transitTransfer: "UMSTEIGEN",
      transitFree: "GRATIS",
      transitClose: "STATION VERLASSEN [ESC]",
      rideDeparting: "ABFAHRT ({idx}/{total}): {stop}",
      rideAtStation: "HALT ({idx}/{total}): {stop}",
      rideArriving: "ANKUNFT ({idx}/{total}): {stop}",
      rideNext: "NÄCHSTER HALT  ►  {stop}",
      rideFinal: "ENDSTATION — TÜREN ÖFFNEN",
      ridePaused: "⏸ PAUSIERT — STATIONEN IN RUHE LESEN ([P] WEITER)",
      rideControls: "[P] PAUSE   •   [LEERTASTE / ENTER] DIREKT ZUM ZIEL",
      statsTitle: "HELDENDOSSIER: WERTE, FÄHIGKEITEN & KAMPAGNE",
      statsResume: "[TAB / ESC] WEITER   •   [B] MISSIONS-BRIEFING",
      victoryTitle: "MISSION ERFÜLLT! BOTSCHAFTER GERETTET!",
      altarTitle: "⚱️ ALTAR DER HELDEN — DEIN HELD IST GEFALLEN!",
      altarSub: "Je höher die Heldenstufe, desto teurer ist die Wiederbelebung!",
      altarHeroLine: "{hero}  •  STUFE {lv}",
      altarCostLine: "WIEDERBELEBUNGSKOSTEN:  {cost}",
      altarWalletLine: "DEIN VERMÖGEN:  {chf}",
      altarReviveBtn: "[ENTER / LEERTASTE / J]  {cost} ZAHLEN & VOLL WIEDERBELEBEN!",
      altarBrokeWarn: "⚠️ NICHT GENUG GELD! Du brauchst {cost} (es fehlen {short})!",
      altarSwisslosBtn: "[L] NOTFALL-GLÜCKSLOS RUBBELN ({ticket} — BIS {jackpot} GEWINNEN)",
      altarBailoutBtn: "[B] NOTFALL-RÜCKTRANSPORT (KOSTET ALLES GELD & 50% EP)",
      altarRestartBtn: "[R] NEUE KAMPAGNE STARTEN",
      altarRevivedMsg: "⚱️ WIEDERBELEBUNG LÄUFT (-{cost})…",
      altarBailoutMsg: "🏥 NOTFALL-RETTUNG ZUR BAHNHOFSTRASSE!",
      autoReviveToast: "⚱️ ALTAR-WIEDERBELEBUNG (-{cost}) — 10s!",
      resurrectBannerTitle: "⚱️ HELD GEFALLEN — AUFERSTEHUNG AM ALTAR ({sec}s)",
      resurrectBannerSubPaid: "{cost} abgezogen  •  Restvermögen: {chf}  •  100% LP & MP laden",
      resurrectBannerSubFree: "🐂 AHNEN-REINKARNATION (GRATIS)  •  100% LP & MP laden",
      resurrectCompleteToast: "✨ HELD WIEDERAUFERSTANDEN! VOLLE LP & MP!",
      hudRobotHp: "MECH",
      robotBoardToast: "🤖 ZÜRICH EXO-ROBOTER AKTIV ({hp} MECH-LP — [F] AUSSTEIGEN)!",
      robotExitToast: "🤖 ROBOTER VERLASSEN — DRÜCKE [F] ZUM EINSTEIGEN!",
      robotEnterToast: "🤖 ROBOTER BETRETEN ({hp}/{max} LP)!",
      robotNoneToast: "🤖 KEIN ROBOTER! KAUFE EINEN IM TECHNOPARK / OERLIKON (CHF 5k–100k)!",
      robotStandbyPrompt: "[F] ROBOTER BETRETEN ({hp} LP)",
      robotBreakToast: "💥 ROBOTER ZERSTÖRT! ZURÜCK IM NORMALMODUS!",
      robotBreakBubble: "🤖💥 ROBOTER DEFEKT! KÄMPFE NORMAL WEITER!",
      droneDeployToast: "🚁 {name} AKTIV! GREIFT GEGNER AUTOMATISCH AN!",
      droneDepletedToast: "🚁 DROHNEN-AKKU LEER!",
      hydroLaunchToast: "🌊 HYDRO-FLYBOARD AKTIV! [LEERTASTE] STEIGEN • [H] WECHSELN!",
      hydroMountToast: "🌊 HYDRO-FLYBOARD MONTIERT! [LEERTASTE] STEIGEN • [H] BADEANZUG/AUS!",
      swimMountToast: "🏊 SCHWEIZER BADEANZUG MONTIERT! INS WASSER ODER [H] ABLEGEN!",
      waterUnmountToast: "👟 WASSERAUSRÜSTUNG ABGELEGT — NORMALER STRASSENMODUS!",
      waterPressKeyBubble: "🌊 DRÜCKE ZUERST [H], UM HYDROFLY / BADEANZUG ANZULEGEN!",
      paraMountToast: "🪂 GLEITSCHIRM MONTIERT! FREI SCHWEBEN • [P] ABLEGEN!",
      paraUnmountToast: "🪂 GLEITSCHIRM EINGEPACKT — ZURÜCK ZU FUSS!",
      paraNeedShopToast: "🪂 KAUFE ZUERST DEN GLEITSCHIRM IM ALPEN-/INTERLAKEN-SHOP!",
      paraPressKeyBubble: "🪂 DRÜCKE [P], UM DEINEN GLEITSCHIRM VOR DEM START ZU MONTIEREN!",
      gearBuyHintPara: "💡 TIPP: DRÜCKE JEDERZEIT [P], UM DEN GLEITSCHIRM AN-/ABZULEGEN (AUCH IN DER STADT)!",
      gearBuyHintHydro: "💡 TIPP: DRÜCKE [H] FÜR HYDRO-FLYBOARD (NOCHMAL [H] FÜR BADEANZUG / AUS)!",
      gearBuyHintSwim: "💡 TIPP: DRÜCKE [H] (ODER [O]) FÜR DEINEN SCHWEIZER BADEANZUG!",
      gearBuyHintRobot: "💡 TIPP: DRÜCKE JEDERZEIT [F], UM DEN ROBOTER ZU VERLASSEN / BETRETEN!",
      hudHintParaOn: "🪂 [P] SCHIRM: AN",
      hudHintParaReady: "🪂 [P] SCHIRM MONTIEREN",
      hudHintParaBuy: "🪂 SCHIRM IM SHOP [E]",
      hudHintHydroOn: "🌊 [H] HYDROFLY: AN",
      hudHintSwimOn: "🏊 [H] BADEANZUG: AN",
      hudHintHydroReady: "🌊 [H] HYDROFLY/BAD",
      hudHintSwimReady: "🏊 [H] BADEANZUG AN",
      hudHintWaterBuy: "🌊 BAD/HYDRO IM SHOP [E]",
      hudHintBikeLeave: "🚲 [G] ABSTEIGEN ({hp} HP)",
      hudHintBikeRemount: "🚲 [G] AUFSTEIGEN",
      hudHintBikeDock: "🚲 [V] MIETE • [E] KARTE",
      hudHintRobotExit: "🤖 [F] AUSSTEIGEN ({hp} HP)",
      hudHintRobotEnter: "🤖 [F] ROBOTER START",
      statsShortcutsGuide: "TASTEN: [F] Roboter • [V] Velo mieten • [G] Ab-/Aufsteigen • [P] Gleitschirm • [H] Hydrofly/Bad ([O] Bad)",
      portalEntering: "🚪 TÜR OFFEN — EINTRETEN: {label}",
      portalExiting: "🚪 TÜR OFFEN — HINAUSGEHEN",
      rideBoarding: "🚪 TÜREN OFFEN IN {stop} — EINSTEIGEN...",
      rideAlighting: "🟢 ANKUNFT IN {stop} — TÜREN OFFEN, AUSSTEIGEN!",
      aimTeleportPrompt: "🎯 {skill}: LINKSKLICK AUF ZIELORT ZUM TELEPORT  •  [{key}] SCHNELL  •  [RECHTSKLICK / ESC] ABBRUCH",
      aimAoePrompt: "🎯 {skill}: LINKSKLICK AUF ZIELBEREICH  •  [{key}] SCHNELL  •  [RECHTSKLICK / ESC] ABBRUCH",
      aimUnitPrompt: "🎯 {skill}: LINKSKLICK AUF ZIELGEGNER  •  [{key}] SCHNELL  •  [RECHTSKLICK / ESC] ABBRUCH",
      aimLinePrompt: "🎯 {skill}: LINKSKLICK FÜR SCHUSSRICHTUNG  •  [{key}] SCHNELL  •  [RECHTSKLICK / ESC] ABBRUCH",
      aimCanceledToast: "✖ ZIELEN ABGEBROCHEN",
      hudClickAim: "🖱️ KLICK",
      hydroNeedShopBubble: "🌊 KAUFE DAS HYDRO-FLYBOARD IM WASSERSPORT-SHOP!",
      waterNeedGearBubble: "🌊 KAUFE SCHWIMM- ODER HYDROFLY-AUSRÜSTUNG IM SHOP!",
      robotWaterWarnBubble: "🤖 DRÜCKE [F], UM DEN ROBOTER AM UFER ZU PARKEN!",
      jetScrambleToast: "✈️ SCHWEIZER KAMPFJET GESTARTET (GRATIS)! [J] KANONE • [K] RAKETE!",
      jetLandToast: "✈️ AUF DEM FLIEGERHORST GELANDET!",
      heidiMetBubble: "🌼 GRÜEZI! HEIDIS EDELWEISS-SEGEN (+CHF 480 & +1 STUFE)!",
      federerMetBubble: "🎾 ALLEZ ROGER! +CHF 520, +1 STUFE & ⌚ CHAMPION-UHR (+20% TEMPO)!",
      hudWatchActive: "⌚ {name} +{pct}% TEMPO [Y]",
      hudWatchOff: "⌚ UHR ABGELEGT [Y]",
      watchEquipBubble: "⌚ TRÄGT {name} (+{pct}% TEMPO)! [Y] WECHSELN/ABLEGEN",
      watchOffBubble: "⌚ SCHWEIZER UHR ABGELEGT — [Y] ZUM ANLEGEN!",
      watchNoneBubble: "⌚ KAUFE EINE SCHWEIZER UHR AN DER BAHNHOFSTRASSE ODER TRIFF FEDERER IN BASEL!",
      allyFollowedToast: "🐾 VERBÜNDETE FOLGEN DIR IN DIE NÄCHSTE SZENE!",
      publibikeRentToast: "🚲 PUBLIBIKE ({cost} • {hp} HP)! [G] ABSTEIGEN • [V] WECHSELN!",
      escooterRentToast: "🛴 E-TROTTI ({cost} • {hp} HP)! [G] ABSTEIGEN • [V] PARKEN!",
      microParkToast: "🅿️ {kind} ABGESTELLT!",
      microLeaveToast: "🚲 {kind} GEPARKT ({hp}/{max} HP)! [G] WIEDER AUFSTEIGEN!",
      microRemountToast: "🚲 WIEDER AUF {kind} ({hp}/{max} HP)!",
      microNoneParkedToast: "🚲 KEIN VELO HIER — AN DER STATION [V] MIETEN!",
      microBreakToast: "💥 {kind} ZERSTÖRT (0 HP)! WEITER ZU FUSS (EIGENE HP/MP)!",
      microBreakBubble: "🚲💥 {kind} KAPUTT! KAMPF ZU FUSS!",
      microExpiredToast: "⏱️ KURZSTRECKEN-MIETE BEENDET — ZURÜCK AN DER STATION!",
      microNeedDockToast: "🚲 GEHE ZU EINER PUBLIBIKE / E-SCOOTER STATION ([V] FAHREN • [E] KURZSTRECKE)!",
      microDockPrompt: "🚲 [E] KURZSTRECKEN-KARTE  •  [V] MIETEN / WECHSELN  •  [G] ABSTEIGEN",
      statusFrozenTimer: "❄️ EINGEFROREN / FROST: {sec}s",
      statusStunTimer: "⚡ BETÄUBT / EINGEFROREN: {sec}s",
      statusRootTimer: "🌿 FESTGEWURZELT: {sec}s",
      statusDizzyTimer: "💫 SCHWINDELIG: {sec}s",
      statusPoisonTimer: "☠️ VERGIFTET (LANGSAM): {sec}s",
      statusCleanseHint: "Endet in {sec}s — oder [U] Proviant / [1-4] Schild nutzen!",
      gameOverTitle: "💀 GAME OVER — NICHT GENUG CHF ZUR WIEDERBELEBUNG!",
      gameOverSub: "Dein Guthaben reicht nicht für die Stufe-{lv}-Wiederbelebung!",
      gameOverCantonsLine: "ABGESCHLOSSENE SCHWEIZER KANTONE:  {done} / 26",
      gameOverRestartBtn: "KLICKEN ODER [ENTER / LEERTASTE / R] FÜR NEUES SPIEL",
      mapLegendDone: "Mission erledigt",
      mapLegendTodo: "Mission offen",
      mapLegendHere: "Aktueller Ort",
      hudMissionGuidePill: "📋 MISSIONS-GUIDE [B]",
      tankBoardToast: "🛡️ SCHWEIZER PANZER 87 ÜBERNOMMEN! [J / KLICK] 120MM KANONE • [K] MG • [F] AUSSTEIGEN!",
      tankExitToast: "🛡️ PANZER 87 VERLASSEN — [E / F] BEIM PANZER ZUM EINSTEIGEN!",
      tankBreakToast: "💥 PANZER 87 BESCHÄDIGT! AM DEPOT [E] RESERVEPANZER ANFORDERN!",
      tankDeployToast: "🔧 RESERVE-PANZER 87 EINGESETZT! VOLLE 650 PANZERUNG!",
      hudHintTankExit: "🛡️ PANZER {hp}HP [F] RAUS",
      hudHintTankEnter: "🛡️ PANZER 87 [E/F] FAHREN",
      btnStoryBoard: "STORY & MISSIONEN [B]",
      rpgTabStory: "📜 STORY & SCHICKSAL",
      rpgTabOps: "⚔️ SPEZIAL-OPS & KAMPAGNE",
      rpgWorldState: "WELTLAGE",
      rpgTrust: "BUNDESVERTRAUEN",
      rpgCivic: "BÜRGERRUF",
      rpgHeat: "SYNDIKATS-ALARM",
      rpgMissionAccept: "MISSION ANNEHMEN",
      rpgMissionActive: "AKTIVER AUFTRAG",
      rpgMissionDone: "✓ ERFOLGREICH",
      rpgMissionFailed: "✗ GESCHEITERT (STORY VERZWEIGT)",
      rpgRetreatFail: "ABBRECHEN / SCHEITERN (STORY-FOLGE)",
      rpgSwitchJob: "BERUF WECHSELN",
      rpgDialogueHint: "[1 / 2 / 3] ODER KLICKEN UM DEIN SCHICKSAL ZU WÄHLEN"
    }
  };

  function getLang() {
    return currentLang;
  }

  function t(key, vars) {
    const dict = I18N[currentLang] || I18N.en;
    let str = dict[key] !== undefined ? dict[key] : I18N.en[key] || key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(`{${k}}`, String(v));
      }
    }
    return str;
  }

  function locText(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] || obj.en || "";
  }

  // --- 4 SWISS CONFEDERATION REGIONS (GROUPING ALL 26 CANTONS) ---
  const HERO_FACTIONS = [
    { id: "east", color: "#005bbb", border: "#93c5fd", name: { en: "ZÜRICH & EAST", zh: "苏黎世与瑞东", de: "ZÜRICH & OST" } },
    { id: "central", color: "#dc2626", border: "#fca5a5", name: { en: "CENTRAL ALPS", zh: "瑞士中部高地", de: "ZENTRALSCHWEIZ" } },
    { id: "mittelland", color: "#ca8a04", border: "#fde047", name: { en: "BERN & NORTH", zh: "伯尔尼与瑞北", de: "BERN & NORD" } },
    { id: "west", color: "#15803d", border: "#86efac", name: { en: "ROMANDIE & TICINO", zh: "法语区与提契诺", de: "WEST & TESSIN" } }
  ];

  // --- ALL 26 SWISS CANTON HEROES (CANTON FLAG COSTUMES + 104 SKILLS — 16 CLASSIC + 10 BRAND-NEW CANTON KITS!) ---
  const MYTHIC_HEROES = [
    // 1. ZH — ZÜRICH
    {
      id: "zh", canton: "ZH", race: "east", homeZoneId: 0, homeStation: "Zürich HB",
      cantonName: { en: "Zürich", zh: "苏黎世州", de: "Zürich" },
      flagDress: { pattern: "diag_tl_br", c1: "#ffffff", c2: "#005bbb", trim: "#facc15", emblem: "zh_diag" },
      attr: { en: "STR • Limmat Bastion", zh: "力量 • 利马特蓝白圣卫", de: "STR • Limmat-Bastion" },
      name: { en: "Limmat Banneret", zh: "利马特蓝白骑士", de: "Limmat-Bannerherr" },
      skin: "#f4c29f", hair: "#eab308", shirt: "#ffffff", pants: "#005bbb", accent: "#005bbb", style: "paladin",
      baseHp: 98, baseMp: 68, passive: "devotion",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#38bdf8", kind: "holy_light",
          name: { en: "Grossmünster Light", zh: "大教堂圣光", de: "Grossmünster-Licht" },
          desc: { en: "Heals +45 HP & blasts nearby foes with Zürich blue-gold light", zh: "恢复自身生命并用苏黎世圣光灼烧前方敌人", de: "Heilt +45 LP & trifft Gegner mit blau-goldenem Licht" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 300, color: "#fef08a", kind: "divine_shield",
          name: { en: "Limmat Aegis", zh: "利马特神盾", de: "Limmat-Ägis" },
          desc: { en: "4.5s Golden-Blue Invulnerability Shield!", zh: "4.5秒无敌蓝白圣盾，免疫一切伤害！", de: "4,5 Sek. unverwundbarer Zürcher Schild!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "devotion", color: "#38bdf8", kind: "passive_devotion",
          name: { en: "Zürich Guild Armor", zh: "苏黎世行会护甲(被动)", de: "Zürcher Zunft-Rüstung" },
          desc: { en: "[PASSIVE] Automatically grants +38% Armored Defense at all times!", zh: "【被动常驻】自动提升38%神圣护甲减伤，无需按键！", de: "[PASSIV] Gewährt dauerhaft +38% Rüstung!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#eab308", kind: "ult_resurrection",
          name: { en: "Sechseläuten Ascension", zh: "六鸣节天罚复苏", de: "Sechseläuten-Erhebung" },
          desc: { en: "Full HP heal + Zürich Flag Banneret form & sky light pillars!", zh: "生命回满，化身苏黎世旗手降下天罚光柱！", de: "Volle LP + Bannerherr-Form & Himmelslicht!" } }
      ]
    },
    // 2. BE — BERN
    {
      id: "be", canton: "BE", race: "mittelland", homeZoneId: 45, homeStation: "Bern HB",
      cantonName: { en: "Bern", zh: "伯尔尼州", de: "Bern" },
      flagDress: { pattern: "bern_diag", c1: "#dc2626", c2: "#facc15", c3: "#090d16", trim: "#facc15", emblem: "bear" },
      attr: { en: "STR • Federal Bear Titan", zh: "力量 • 联邦巨熊战尊", de: "STR • Bundes-Bärentitan" },
      name: { en: "Aare Bear Titan", zh: "伯尔尼巨熊战尊", de: "Berner Bären-Titan" },
      skin: "#b45309", hair: "#090d16", shirt: "#dc2626", pants: "#090d16", accent: "#facc15", style: "tauren",
      baseHp: 112, baseMp: 62, passive: "endurance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 160, color: "#facc15", kind: "shockwave",
          name: { en: "Zytglogge Shockwave", zh: "钟楼大地冲击波", de: "Zytglogge-Schockwelle" },
          desc: { en: "Fires a red-gold Bernese shockwave piercing all foes ahead!", zh: "释放红金伯尔尼大地冲击波贯穿前方所有敌人！", de: "Rot-goldene Erdwelle durchschlägt alle Feinde!" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 210, color: "#fb923c", kind: "war_stomp",
          name: { en: "Bärengraben Stomp", zh: "熊苑震岳践踏", de: "Bärengraben-Stampfer" },
          desc: { en: "Mighty bear stomp stunning all nearby foes for 3.5s!", zh: "巨熊猛踏地面，将周围所有敌人震晕3.5秒！", de: "Mächtiger Bärenstampfer betäubt Gegner für 3,5s!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "endurance", color: "#4ade80", kind: "passive_endurance",
          name: { en: "Bundeshaus Endurance", zh: "联邦宫耐久光环(被动)", de: "Bundeshaus-Ausdauer" },
          desc: { en: "[PASSIVE] Automatically boosts Move Speed (+24%) & Attack Speed!", zh: "【被动常驻】自动提升24%移速与攻速，无需按键！", de: "[PASSIV] Automatisch +24% Lauf- & Angriffstempo!" } },
        { slot: 4, unlockLv: 6, mpCost: 55, cdTicks: 10800, color: "#fde047", kind: "ult_reincarnation",
          name: { en: "Bernese Bear Rebirth", zh: "伯尔尼熊魂重生", de: "Berner Bären-Wiedergeburt" },
          desc: { en: "Free auto-revive on KO (3m CD) + Ancient Bear empowerment!", zh: "阵亡免费满血重生(3分钟冷却)，或主动唤醒熊魂！", de: "Gratis-Wiedergeburt bei KO + Bärenkraft!" } }
      ]
    },
    // 3. LU — LUCERNE
    {
      id: "lu", canton: "LU", race: "central", homeZoneId: 6, homeStation: "Luzern HB",
      cantonName: { en: "Lucerne", zh: "卢塞恩州", de: "Luzern" },
      flagDress: { pattern: "vert_split", c1: "#0284c7", c2: "#ffffff", trim: "#38bdf8", emblem: "lu_split" },
      attr: { en: "INT • Lake Glacial Mage", zh: "智力 • 四森林湖冰贤", de: "INT • Pilatus-Eismagier" },
      name: { en: "Pilatus Frost Magus", zh: "皮拉图斯冰贤", de: "Pilatus-Eismagus" },
      skin: "#f4c29f", hair: "#f8fafc", shirt: "#0284c7", pants: "#ffffff", accent: "#38bdf8", style: "archmage",
      baseHp: 82, baseMp: 96, passive: "brilliance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 160, color: "#38bdf8", kind: "blizzard",
          name: { en: "Pilatus Blizzard", zh: "皮拉图斯暴风雪", de: "Pilatus-Blizzard" },
          desc: { en: "Rains Alpine snow & ice shards ahead for 3.5s, chilling foes!", zh: "在目标区持续降下阿尔卑斯冰锥暴风雪并冰缓敌人！", de: "Lässt 3,5s lang Eis-Salven vom Pilatus regnen!" } },
        { slot: 2, unlockLv: 2, mpCost: 24, cdTicks: 280, color: "#0284c7", kind: "summon_water",
          name: { en: "Vierwaldstätter Spirit", zh: "卢塞恩湖水元素", de: "Vierwaldstätter Geist" },
          desc: { en: "Summons a cresting Lake Lucerne Water Spirit firing hydro-bolts!", zh: "召唤卢塞恩湖蓝白水元素持续发射水箭攻击！", de: "Beschwört einen Wassergeist vom Vierwaldstättersee!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "brilliance", color: "#7dd3fc", kind: "passive_brilliance",
          name: { en: "Kapellbrücke Brilliance", zh: "卡佩尔桥辉煌(被动)", de: "Kapellbrücken-Brillanz" },
          desc: { en: "[PASSIVE] Automatically boosts Mana Regeneration by 3.2x!", zh: "【被动常驻】自动提供3.2倍高速魔法回复！", de: "[PASSIV] Automatisch 3,2x schnellere MP-Regeneration!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#60a5fa", kind: "ult_archmage",
          name: { en: "Lion Gate Teleport", zh: "垂死狮子星陨瞬移", de: "Löwendenkmal-Teleport" },
          desc: { en: "Teleports you & allies onto nearby foes + triggers a 10s Comet Storm!", zh: "携全体队友瞬移突袭附近敌群，并降下10秒奥术彗星雨！", de: "Teleportiert dich & Verbündete zu nahen Gegnern + 10s Kometensturm!" } }
      ]
    },
    // 4. UR — URI
    {
      id: "ur", canton: "UR", race: "central", homeZoneId: 56, homeStation: "Altdorf SBB",
      cantonName: { en: "Uri", zh: "乌里州", de: "Uri" },
      flagDress: { pattern: "solid_emblem", c1: "#facc15", c2: "#090d16", c3: "#dc2626", trim: "#090d16", emblem: "bull" },
      attr: { en: "STR • Gotthard Bull Thane", zh: "力量 • 圣哥达金牛锤王", de: "STR • Gotthard-Stierkrieger" },
      name: { en: "Gotthard Bull Thane", zh: "乌里金牛锤王", de: "Uristier-Than" },
      skin: "#eab696", hair: "#090d16", shirt: "#facc15", pants: "#090d16", accent: "#dc2626", style: "mk",
      baseHp: 106, baseMp: 60, passive: "bash",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 165, color: "#facc15", kind: "storm_bolt",
          name: { en: "Altdorf Storm Bolt", zh: "阿尔特多夫雷锤", de: "Altdorf-Sturmhammer" },
          desc: { en: "Hurls a golden Uri lightning hammer dealing heavy dmg + 3s Stun!", zh: "投掷乌里黄金雷锤造成高额伤害并眩晕3秒！", de: "Wirft goldenen Uri-Hammer für Schaden & 3s Betäubung!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 195, color: "#fbbf24", kind: "thunder_clap",
          name: { en: "Gotthard Thunder Clap", zh: "圣哥达雷霆震击", de: "Gotthard-Donnerschlag" },
          desc: { en: "Slams the pass with a thunder ring blasting & slowing foes!", zh: "猛击地面释放圣哥达雷霆震波重创并减速敌人！", de: "Donnerwelle erschüttert & verlangsamt nahe Feinde!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "bash", color: "#facc15", kind: "passive_bash",
          name: { en: "Uristier Bash", zh: "乌里公牛重击(被动)", de: "Uristier-Hieb" },
          desc: { en: "[PASSIVE] Attacks automatically have 32% chance for +18 dmg & Stun!", zh: "【被动常驻】普攻自动32%概率触发公牛重击并眩晕！", de: "[PASSIV] Angriffe haben automatisch 32% Betäubungschance!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#eab308", kind: "ult_avatar",
          name: { en: "Gotthard Granite Avatar", zh: "圣哥达花岗岩化身", de: "Gotthard-Granit-Avatar" },
          desc: { en: "Grows into a Giant Granite Colossus (+90 HP, Armor & Power)!", zh: "化身圣哥达巨型岩像战神（+90生命、超高护甲与战力）！", de: "Wird zum riesigen Gotthard-Koloss (+90 LP & Kraft)!" } }
      ]
    },
    // 5. SZ — SCHWYZ
    {
      id: "sz", canton: "SZ", race: "central", homeZoneId: 55, homeStation: "Schwyz SBB",
      cantonName: { en: "Schwyz", zh: "施维茨州", de: "Schwyz" },
      flagDress: { pattern: "solid_corner_cross", c1: "#dc2626", c2: "#ffffff", trim: "#ffffff", emblem: "sz_cross" },
      attr: { en: "AGI • Founding Cross Blade", zh: "敏捷 • 建国红十字剑豪", de: "AGI • Rütli-Klingenmeister" },
      name: { en: "Rütli Crimson Blade", zh: "施维茨绯红剑豪", de: "Rütli-Klingenmeister" },
      skin: "#fce0c8", hair: "#0f172a", shirt: "#dc2626", pants: "#991b1b", accent: "#ffffff", style: "blademaster",
      baseHp: 90, baseMp: 66, passive: "crit",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 240, color: "#ef4444", kind: "wind_walk",
          name: { en: "Mythen Wind Walk", zh: "米腾疾风步", de: "Mythen-Windlauf" },
          desc: { en: "Stealth +60% Move Speed for 6s; next slash deals 2.5x Backstab!", zh: "进入半透明隐身并加速60%（6秒），破隐首刀2.5倍暴击！", de: "Tarnung & +60% Tempo für 6s + 2,5x Schattenschlag!" } },
        { slot: 2, unlockLv: 2, mpCost: 18, cdTicks: 260, color: "#fca5a5", kind: "mirror_image",
          name: { en: "Oath Mirror Image", zh: "吕特利剑影分身", de: "Schwur-Spiegelbild" },
          desc: { en: "Creates 2 Schwyz Blade illusion decoys that distract foes & cleanse debuffs!", zh: "分出2名施维茨红衣剑影迷惑敌人并解除负面状态！", de: "Erzeugt 2 Schwyzer Klingen-Illusionen als Köder!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "crit", color: "#fde047", kind: "passive_crit",
          name: { en: "Swiss Cross Crit", zh: "十字致命一击(被动)", de: "Schweizer-Kreuz-Krit" },
          desc: { en: "[PASSIVE] Attacks automatically have 30%+ chance for 2.5x Red Crit!", zh: "【被动常驻】普攻自动30%+概率触发2.5倍红字暴击！", de: "[PASSIV] Automatisch 30%+ Chance auf 2,5x Krit-Treffer!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#dc2626", kind: "ult_bladestorm",
          name: { en: "Morgarten Bladestorm", zh: "莫加滕剑刃风暴", de: "Morgarten-Klingensturm" },
          desc: { en: "Spins into a crimson steel cyclone shredding all nearby foes (8s)!", zh: "化作猩红剑刃风暴持续8秒撕裂周围所有敌人！", de: "Tödlicher Klingenwirbel zerfetzt nahe Gegner (8s)!" } }
      ]
    },
    // 6. OW — OBWALDEN [NEW KIT #1: VAULT KEYKEEPER]
    {
      id: "ow", canton: "OW", race: "central", homeZoneId: 58, homeStation: "Sarnen SBB",
      cantonName: { en: "Obwalden", zh: "上瓦尔登州", de: "Obwalden" },
      flagDress: { pattern: "horiz_split_key", c1: "#dc2626", c2: "#ffffff", trim: "#facc15", emblem: "ow_key" },
      attr: { en: "STR • Cathedral Keykeeper", zh: "力量 • 红白圣钥守卫", de: "STR • Schlüssel-Wächter" },
      name: { en: "Sarnen Key Warden", zh: "上瓦尔登圣钥守卫", de: "Sarner Schlüsselwächter" },
      skin: "#f4c29f", hair: "#78350f", shirt: "#dc2626", pants: "#ffffff", accent: "#facc15", style: "paladin",
      baseHp: 102, baseMp: 74, passive: "vault_armor",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#ef4444", kind: "key_seal",
          name: { en: "Heraldic Key Seal", zh: "上瓦尔登圣钥封印", de: "Wappenschlüssel-Siegel" },
          desc: { en: "Fires Obwalden's red-white Key at nearby foes, stunning 3s + burst dmg!", zh: "向附近敌人发射红白双色圣钥贯穿并封印眩晕3秒！", de: "Feuert den rot-weissen Schlüssel auf nahe Feinde (3s Betäubung)!" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 225, color: "#fca5a5", kind: "sanctuary_ward",
          name: { en: "Brünig Sanctuary Ward", zh: "布吕尼希圣域结界", de: "Brünig-Schutzkreis" },
          desc: { en: "Drops a sacred key-circle around you healing you/allies & blasting foes!", zh: "在脚下展开圣钥法阵，治疗己方并击退周围敌人！", de: "Erschafft heilenden Schutzkreis, der nahe Gegner abstösst!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "vault_armor", color: "#facc15", kind: "passive_vault_armor",
          name: { en: "Sarnen Vault Plate", zh: "萨尔嫩秘库重甲(被动)", de: "Sarner Tresorpanzer" },
          desc: { en: "[PASSIVE] +28% Armor Defense & restores +4 MP whenever hit!", zh: "【被动常驻】提升28%重甲减伤，每次受击自动回复4点魔法！", de: "[PASSIV] +28% Rüstung & +4 MP bei jedem Treffer!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#dc2626", kind: "ult_citadel_gate",
          name: { en: "Obwalden Citadel Gate", zh: "上瓦尔登圣城之门", de: "Obwaldner Burgtor" },
          desc: { en: "Slams a giant red-white Key Gate onto nearby foes + 2 Key Sentinels!", zh: "在敌群处降下巨型红白圣城之门镇压敌人，并召唤2名圣钥守卫！", de: "Riesiges Schlüssel-Tor zermalmt nahe Feinde + 2 Wächter!" } }
      ]
    },
    // 7. NW — NIDWALDEN [NEW KIT #2: DOUBLE-KEY MARKSMAN]
    {
      id: "nw", canton: "NW", race: "central", homeZoneId: 57, homeStation: "Stans Bhf",
      cantonName: { en: "Nidwalden", zh: "下瓦尔登州", de: "Nidwalden" },
      flagDress: { pattern: "solid_double_key", c1: "#dc2626", c2: "#ffffff", trim: "#e2e8f0", emblem: "nw_key" },
      attr: { en: "AGI • Doublekey Marksman", zh: "敏捷 • 双钥弩箭游侠", de: "AGI • Doppelschlüssel-Schütze" },
      name: { en: "Stans Doublekey Ranger", zh: "下瓦尔登双钥游侠", de: "Stanser Doppelschlüssel" },
      skin: "#f4c29f", hair: "#1e293b", shirt: "#dc2626", pants: "#7f1d1d", accent: "#ffffff", style: "potm",
      baseHp: 88, baseMp: 80, passive: "eagle_eye",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 135, color: "#e2e8f0", kind: "twin_bolt",
          name: { en: "Twin Key-Bolt", zh: "双齿圣钥连弩", de: "Doppelschlüssel-Bolzen" },
          desc: { en: "Fires 2 piercing silver Nidwalden bolts at nearby foes shredding armor!", zh: "朝附近敌人连发两支银白双钥弩箭穿透破甲！", de: "Feuert 2 durchschlagende Silberbolzen auf nahe Feinde ab!" } },
        { slot: 2, unlockLv: 2, mpCost: 14, cdTicks: 125, color: "#f87171", kind: "grappling_vault",
          name: { en: "Stanserhorn Grapple", zh: "斯坦斯峰钩索突袭", de: "Stanserhorn-Seilzug" },
          desc: { en: "Grapples swiftly to nearby foes & slashes every enemy in your path!", zh: "发射高山钩索瞬移突袭附近敌人，并斩伤沿途所有目标！", de: "Zieht dich per Enterhaken zu nahen Gegnern & schlägt durch sie hindurch!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "eagle_eye", color: "#fde047", kind: "passive_eagle_eye",
          name: { en: "Bürgenstock Eagle Eye", zh: "布尔根施托克鹰眼(被动)", de: "Bürgenstock-Adlerauge" },
          desc: { en: "[PASSIVE] Automatically grants +24% Crit Chance & +18% Attack Power!", zh: "【被动常驻】自动提升24%暴击率与18%攻击威力！", de: "[PASSIV] Automatisch +24% Krit-Chance & +18% Angriff!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#f8fafc", kind: "ult_alpine_barrage",
          name: { en: "Alpine Crossbow Storm", zh: "下瓦尔登银弩风暴", de: "Alpen-Armbruststurm" },
          desc: { en: "Rains relentless silver Nidwalden bolts over nearby foes pinning them 8s!", zh: "在附近敌群上空持续8秒倾泻银白双钥箭雨定身绞杀！", de: "8s lang pausenloser Pfeilhagel über nahen Feinden!" } }
      ]
    },
    // 8. GL — GLARUS
    {
      id: "gl", canton: "GL", race: "east", homeZoneId: 64, homeStation: "Glarus SBB",
      cantonName: { en: "Glarus", zh: "格拉鲁斯州", de: "Glarus" },
      flagDress: { pattern: "glarus_pilgrim", c1: "#dc2626", c2: "#090d16", c3: "#facc15", trim: "#facc15", emblem: "gl_halo" },
      attr: { en: "AGI • Pilgrim Spirit Sage", zh: "敏捷 • 圣弗里多林行者", de: "AGI • Pilger-Schamane" },
      name: { en: "Fridolin Pilgrim Sage", zh: "格拉鲁斯行者萨满", de: "Fridolin-Pilger" },
      skin: "#eab696", hair: "#facc15", shirt: "#dc2626", pants: "#090d16", accent: "#facc15", style: "shadowhunter",
      baseHp: 88, baseMp: 86, passive: null,
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 155, color: "#4ade80", kind: "healing_wave",
          name: { en: "Klöntal Healing Wave", zh: "克伦塔尔治愈波", de: "Klöntal-Heilwelle" },
          desc: { en: "Restorative wave heals +48 HP & bounces across nearby foes!", zh: "格拉鲁斯治愈波恢复48点生命并弹射伤敌！", de: "Heilwelle stellt +48 LP her & trifft Feinde!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 215, color: "#a855f7", kind: "hex",
          name: { en: "Tödi Spirit Hex", zh: "托迪山灵妖术", de: "Tödi-Verhexung" },
          desc: { en: "Hexes enemies into helpless hopping frogs for 4 seconds!", zh: "将敌人变成毫无还手之力的小青蛙4秒！", de: "Verwandelt Gegner 4 Sek. in hilflose Frösche!" } },
        { slot: 3, unlockLv: 4, mpCost: 22, cdTicks: 260, color: "#facc15", kind: "serpent_ward",
          name: { en: "Pilgrim Staff Wards", zh: "行者金杖图腾", de: "Pilgerstab-Totems" },
          desc: { en: "Summons 2 Glarus Golden Staff Wards spitting arcane firebolts!", zh: "插下2根格拉鲁斯黄金行者法杖自动发射法弹攻击！", de: "Platziert 2 feuernde goldene Pilger-Totems!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#facc15", kind: "ult_voodoo",
          name: { en: "Landsgemeinde Sanctuary", zh: "州民大会圣佑屏障", de: "Landsgemeinde-Barriere" },
          desc: { en: "Invulnerable golden pilgrim barrier pulsing spirit bolts (9s)!", zh: "开启9秒无敌黄金圣佑屏障并持续发射灵弹！", de: "Unverwundbare goldene Barriere mit Lichtblitzen (9s)!" } }
      ]
    },
    // 9. ZG — ZUG [NEW KIT #3: CRYPTO-GOLD SOVEREIGN]
    {
      id: "zg", canton: "ZG", race: "central", homeZoneId: 54, homeStation: "Zug Bhf",
      cantonName: { en: "Zug", zh: "楚格州", de: "Zug" },
      flagDress: { pattern: "triband_h", c1: "#ffffff", c2: "#0284c7", c3: "#ffffff", trim: "#facc15", emblem: "zg_band" },
      attr: { en: "INT • Crypto-Gold Broker", zh: "智力 • 加密谷金策师", de: "INT • Gold-Souverän" },
      name: { en: "Zugersee Gold Broker", zh: "楚格银蓝金策师", de: "Zuger Gold-Souverän" },
      skin: "#f4c29f", hair: "#0284c7", shirt: "#ffffff", pants: "#0284c7", accent: "#facc15", style: "bloodmage",
      baseHp: 86, baseMp: 94, passive: "dividend",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 145, color: "#facc15", kind: "gold_barrage",
          name: { en: "Swiss Bullion Barrage", zh: "瑞士金条齐射", de: "Goldbarren-Salve" },
          desc: { en: "Fires 3 spinning Swiss Gold Bars piercing nearby foes & earning +CHF!", zh: "朝附近敌人发射3道旋转瑞士金条穿透目标并爆出瑞郎！", de: "Feuert 3 wirbelnde Goldbarren auf nahe Feinde ab & bringt Bonus-CHF!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 200, color: "#38bdf8", kind: "market_freeze",
          name: { en: "Crypto Market Freeze", zh: "楚格资产冻结领域", de: "Markt-Einfrierung" },
          desc: { en: "Freezes nearby enemies in a Zug-blue ledger zone for 4s + armor break!", zh: "在附近敌群展开楚格蓝冰封账本，冻结并破甲敌人4秒！", de: "Friert nahe Gegner 4s lang in einer Zuger-Blau-Zone ein!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "dividend", color: "#fde047", kind: "passive_dividend",
          name: { en: "Zug Tax Dividend", zh: "楚格红利复利(被动)", de: "Zuger Dividende" },
          desc: { en: "[PASSIVE] +35% CHF loot & restores +8 HP and +8 MP on every enemy KO!", zh: "【被动常驻】击倒敌人额外+35%瑞郎收益，并立即回复8血8蓝！", de: "[PASSIV] +35% CHF-Beute & +8 LP/+8 MP bei jedem KO!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#eab308", kind: "ult_sovereign_vault",
          name: { en: "Sovereign Gold Vault", zh: "主权黄金金库天降", de: "Goldtresor-Schlag" },
          desc: { en: "Drops a giant Swiss Gold Vault crushing nearby foes, +CHF 200 & Gold Drone!", zh: "天降巨型瑞士黄金金库碾压附近群敌，奖CHF 200并召金盾无人机！", de: "Riesiger Goldtresor zermalmt nahe Feinde, +CHF 200 & Drohne!" } }
      ]
    },
    // 10. FR — FRIBOURG
    {
      id: "fr", canton: "FR", race: "mittelland", homeZoneId: 48, homeStation: "Fribourg CFF",
      cantonName: { en: "Fribourg", zh: "弗里堡州", de: "Freiburg" },
      flagDress: { pattern: "horiz_split", c1: "#111827", c2: "#ffffff", trim: "#94a3b8", emblem: "fr_split" },
      attr: { en: "AGI • Black-White Assassin", zh: "敏捷 • 黑白影刃哨卫", de: "AGI • Schwarz-Weiss-Wache" },
      name: { en: "Sarine Dusk Sentinel", zh: "弗里堡黑白影卫", de: "Saane-Nachtwächter" },
      skin: "#f4c29f", hair: "#090d16", shirt: "#111827", pants: "#ffffff", accent: "#e2e8f0", style: "warden",
      baseHp: 88, baseMp: 82, passive: null,
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 150, color: "#cbd5e1", kind: "fan_of_knives",
          name: { en: "Gruyère Blade Fan", zh: "格吕耶尔银刀扇", de: "Greyerzer Dolchfächer" },
          desc: { en: "Hurls a 360° burst of spinning black-white Fribourg daggers!", zh: "向四周360°旋射弗里堡黑白飞刀重创群敌！", de: "Schleudert 360° schwarz-weisse Wurfdolche!" } },
        { slot: 2, unlockLv: 2, mpCost: 12, cdTicks: 120, color: "#94a3b8", kind: "blink",
          name: { en: "Sarine Shadow Blink", zh: "萨林河暗影闪烁", de: "Saane-Teleport" },
          desc: { en: "Shadow-teleports swiftly onto nearby foes (or forward) & breaks roots!", zh: "瞬间闪烁突袭附近敌人（或向前闪现）并解除束缚！", de: "Teleportiert blitzschnell zu nahen Feinden (oder vorwärts)!" } },
        { slot: 3, unlockLv: 4, mpCost: 22, cdTicks: 195, color: "#22c55e", kind: "shadow_strike",
          name: { en: "Bridge Venom Strike", zh: "古桥剧毒突袭", de: "Brücken-Schattenschlag" },
          desc: { en: "Hurls a poisoned crescent glaive dealing burst + venom slow!", zh: "投掷剧毒飞镖造成爆发伤害并持续中毒减速！", de: "Giftgleve für hohen Sofort- & Giftschaden!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#e2e8f0", kind: "ult_vengeance",
          name: { en: "Noir-Blanc Revenant", zh: "黑白夜影化身", de: "Schwarz-Weiss-Avatar" },
          desc: { en: "Transforms into Fribourg Revenant + Shadow Clone!", zh: "化身弗里堡黑白影尊并召唤暗影分身协同作战！", de: "Wird zum Freiburger Nachtavatar samt Schattenklon!" } }
      ]
    },
    // 11. SO — SOLOTHURN
    {
      id: "so", canton: "SO", race: "mittelland", homeZoneId: 47, homeStation: "Solothurn HB",
      cantonName: { en: "Solothurn", zh: "索洛图恩州", de: "Solothurn" },
      flagDress: { pattern: "horiz_split", c1: "#dc2626", c2: "#ffffff", trim: "#facc15", emblem: "so_split" },
      attr: { en: "INT • Baroque Flame Magus", zh: "智力 • 巴洛克赤白炎尊", de: "INT • Barock-Feuermagier" },
      name: { en: "Baroque Flame Magus", zh: "索洛图恩赤白炎尊", de: "Solothurner Feuermagus" },
      skin: "#fde68a", hair: "#facc15", shirt: "#dc2626", pants: "#ffffff", accent: "#facc15", style: "bloodmage",
      baseHp: 84, baseMp: 94, passive: "siphon",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 20, cdTicks: 175, color: "#ef4444", kind: "flame_strike",
          name: { en: "Eleven-Bell Flame", zh: "十一圣钟烈焰柱", de: "Elfer-Flammenstoss" },
          desc: { en: "Erupts a roaring crimson Baroque pillar burning foes for 3.5s!", zh: "燃起索洛图恩赤白冲天火柱持续焚烧敌人3.5秒！", de: "Entfesselt eine brennende Feuersäule für 3,5s!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 185, color: "#4ade80", kind: "banish",
          name: { en: "Aare Astral Banish", zh: "阿勒河放逐术", de: "Aare-Verbannung" },
          desc: { en: "Turns foes ethereal, slowing them & amplifying spell dmg +50%!", zh: "使敌人虚无减速并承受+50%额外魔法伤害！", de: "Verlangsamt Gegner & verstärkt Magieschaden!" } },
        { slot: 3, unlockLv: 4, mpCost: 10, cdTicks: 200, color: "#38bdf8", kind: "siphon_mana",
          name: { en: "Ambassadoren Siphon", zh: "大使馆法力虹吸", de: "Ambassadoren-Manasog" },
          desc: { en: "Drains enemy MP via arcane tether directly into your Mana bar!", zh: "用奥术光束抽取敌人的魔法值补充自身MP！", de: "Entzieht Feinden MP und füllt eigenes Mana!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#f97316", kind: "ult_phoenix",
          name: { en: "Solothurn Sun Phoenix", zh: "索洛图恩圣阳凤凰", de: "Solothurner Sonnenphönix" },
          desc: { en: "Summons a blazing crimson-white Phoenix firing flame bolts!", zh: "召唤展翼红白圣阳凤凰盘旋高空轰炸敌人！", de: "Ruft einen fliegenden Sonnen-Phönix herbei!" } }
      ]
    },
    // 12. BS — BASEL-STADT
    {
      id: "bs", canton: "BS", race: "mittelland", homeZoneId: 10, homeStation: "Basel SBB",
      cantonName: { en: "Basel-Stadt", zh: "巴塞尔城市州", de: "Basel-Stadt" },
      flagDress: { pattern: "baselstab", c1: "#ffffff", c2: "#090d16", trim: "#94a3b8", emblem: "bs_stab" },
      attr: { en: "STR • Black Crozier Knight", zh: "力量 • 黑杖铁骑", de: "STR • Baselstab-Ritter" },
      name: { en: "Baselstab Black Knight", zh: "巴塞尔黑杖铁骑", de: "Baselstab-Ritter" },
      skin: "#e2e8f0", hair: "#090d16", shirt: "#ffffff", pants: "#090d16", accent: "#090d16", style: "dk",
      baseHp: 98, baseMp: 74, passive: "unholy",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#4ade80", kind: "death_coil",
          name: { en: "Rhine Crozier Coil", zh: "莱茵黑杖缠绕", de: "Rhein-Stabschlag" },
          desc: { en: "Fires a runic Baselstab bolt damaging foes & healing +30 HP!", zh: "发射巴塞尔黑杖符文弹重创敌人并恢复30生命！", de: "Runengeschoss schadet Gegnern & heilt +30 LP!" } },
        { slot: 2, unlockLv: 2, mpCost: 14, cdTicks: 190, color: "#a855f7", kind: "death_pact",
          name: { en: "Fasnacht Dark Pact", zh: "狂欢节暗影契约", de: "Fasnacht-Pakt" },
          desc: { en: "Restores +55 HP & empowers your Baselstab strikes!", zh: "汲取符文之力瞬间回复55生命并强化近战攻击！", de: "Stellt +55 LP wieder her & stärkt Angriffe!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "unholy", color: "#22c55e", kind: "passive_unholy",
          name: { en: "Dreiländereck Aura", zh: "三国交界疾行(被动)", de: "Dreiländereck-Aura" },
          desc: { en: "[PASSIVE] Automatically grants +22% Move Speed & constant HP Regen!", zh: "【被动常驻】自动提升22%移速并持续回复生命！", de: "[PASSIV] Automatisch +22% Tempo & ständige LP-Heilung!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#10b981", kind: "ult_animate_dead",
          name: { en: "Münster Knights Guard", zh: "巴塞尔大教堂骑士团", de: "Münster-Rittergarde" },
          desc: { en: "Raises 2 Armored Black-White Knights to slash your foes!", zh: "召唤2名巴塞尔黑白重甲骑士挥剑横扫强敌！", de: "Ruft 2 gepanzerte Baselstab-Ritter zum Kampf!" } }
      ]
    },
    // 13. BL — BASEL-LANDSCHAFT [NEW KIT #4: ALCHEMICAL CHEMIST]
    {
      id: "bl", canton: "BL", race: "mittelland", homeZoneId: 49, homeStation: "Liestal SBB",
      cantonName: { en: "Basel-Landschaft", zh: "巴塞尔乡村州", de: "Basel-Landschaft" },
      flagDress: { pattern: "baselstab", c1: "#ffffff", c2: "#dc2626", trim: "#ef4444", emblem: "bl_stab" },
      attr: { en: "INT • Red-Stab Alchemist", zh: "智力 • 红杖炼金药师", de: "INT • Rotstab-Alchemist" },
      name: { en: "Liestal Red-Stab Alchemist", zh: "巴塞尔红杖炼金师", de: "Liestaler Rotstab-Alchemist" },
      skin: "#f4c29f", hair: "#dc2626", shirt: "#ffffff", pants: "#991b1b", accent: "#dc2626", style: "lich",
      baseHp: 88, baseMp: 94, passive: "potent_brew",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 155, color: "#4ade80", kind: "acid_flask",
          name: { en: "Baselstab Acid Flask", zh: "红杖炼金酸液瓶", de: "Rotstab-Säureflasche" },
          desc: { en: "Shatters an alchemical pool beneath nearby foes + poison slow (4s)!", zh: "向附近敌人投掷炼金酸液瓶，持续腐蚀并毒缓敌人4秒！", de: "Säurelache verätzt & vergiftet nahe Gegner für 4s!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 195, color: "#f87171", kind: "remedy_mist",
          name: { en: "Swiss Pharma Remedy", zh: "瑞士制药治愈雾", de: "Schweizer Heilnebel" },
          desc: { en: "Releases crimson-white mist around you healing +55 HP & cleansing debuffs!", zh: "在周围释放制药治愈雾，回复55生命并清除眩晕/中毒/减速！", de: "Heilt +55 LP & entfernt alle negativen Effekte!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "potent_brew", color: "#22c55e", kind: "passive_potent_brew",
          name: { en: "Potent Formula", zh: "高浓炼金配方(被动)", de: "Hochpotente Formel" },
          desc: { en: "[PASSIVE] +50% Healing from items/skills & normal hits inflict venom slow!", zh: "【被动常驻】所有食物药水治疗+50%，且普通攻击附带毒素减速！", de: "[PASSIV] +50% Heilung durch Items & Gift-Verlangsamung!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#ef4444", kind: "ult_panacea_nova",
          name: { en: "Panacea Supernova", zh: "万灵红杖超新星", de: "Panacea-Supernova" },
          desc: { en: "Full HP heal for hero/allies + alchemical storm melting nearby foes (8s)!", zh: "全员满血恢复，并在附近敌群爆发持续8秒的炼金酸雾风暴！", de: "Volle Heilung + 8s Alchemie-Sturm gegen alle nahen Feinde!" } }
      ]
    },
    // 14. SH — SCHAFFHAUSEN [NEW KIT #5: RHEINFALL RAM VANGUARD]
    {
      id: "sh", canton: "SH", race: "east", homeZoneId: 59, homeStation: "Schaffhausen SBB",
      cantonName: { en: "Schaffhausen", zh: "沙夫豪森州", de: "Schaffhausen" },
      flagDress: { pattern: "solid_emblem", c1: "#facc15", c2: "#090d16", c3: "#d97706", trim: "#d97706", emblem: "ram" },
      attr: { en: "STR • Rheinfall Ram Vanguard", zh: "力量 • 莱茵瀑布金羊战将", de: "STR • Rheinfall-Widder" },
      name: { en: "Rheinfall Ram Champion", zh: "沙夫豪森金羊战将", de: "Schaffhauser Widder-Held" },
      skin: "#eab696", hair: "#090d16", shirt: "#facc15", pants: "#090d16", accent: "#eab308", style: "mk",
      baseHp: 108, baseMp: 64, passive: "horned_fury",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#facc15", kind: "ram_charge",
          name: { en: "Crowned Ram Charge", zh: "王冠黑羊冲撞", de: "Widder-Sturmangriff" },
          desc: { en: "Charges fiercely into nearby foes, smashing & stunning everyone in path!", zh: "如沙夫豪森黑羊般猛冲撞飞并眩晕附近与沿途所有敌人！", de: "Stürmt auf nahe Gegner zu & betäubt alle im Weg!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 180, color: "#38bdf8", kind: "rhine_torrent",
          name: { en: "Rheinfall Waterfall Wave", zh: "莱茵瀑布怒涛", de: "Rheinfall-Flutwelle" },
          desc: { en: "Unleashes Europe's largest waterfall wave sweeping & chilling nearby foes!", zh: "卷起莱茵大瀑布巨浪击退、重创并冰缓附近敌群！", de: "Entfesselt eine gewaltige Rheinfall-Wasserwelle gegen nahe Feinde!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "horned_fury", color: "#fbbf24", kind: "passive_horned_fury",
          name: { en: "Munot Horned Fury", zh: "穆诺特角怒(被动)", de: "Munot-Widderzorn" },
          desc: { en: "[PASSIVE] +20% Armor & up to +40% bonus Attack Damage as HP drops!", zh: "【被动常驻】+20%护甲，血量越低攻击力最高自动提升+40%！", de: "[PASSIV] +20% Rüstung & bis zu +40% Schaden bei wenig LP!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#0284c7", kind: "ult_rheinfall_deluge",
          name: { en: "Rheinfall Cataclysm", zh: "莱茵大瀑布洪流", de: "Rheinfall-Sintflut" },
          desc: { en: "Summons roaring Rheinfall cascades crashing across nearby foes (9s)!", zh: "召唤惊涛骇浪的莱茵大瀑布洪流持续9秒横扫敌群！", de: "Gewaltige Rheinfall-Kaskaden fegen 9s über nahe Feinde!" } }
      ]
    },
    // 15. AR — APPENZELL AUSSERRHODEN [NEW KIT #6: SÄNTIS YODEL RANGER]
    {
      id: "ar", canton: "AR", race: "east", homeZoneId: 62, homeStation: "Herisau Bhf",
      cantonName: { en: "Appenzell A.Rh.", zh: "外阿彭策尔州", de: "Appenzell A.Rh." },
      flagDress: { pattern: "appenzell_vr", c1: "#ffffff", c2: "#090d16", c3: "#dc2626", trim: "#090d16", emblem: "ar_bear" },
      attr: { en: "AGI • Säntis Yodel Ranger", zh: "敏捷 • 森蒂斯黑熊游侠", de: "AGI • Säntis-Jodeljäger" },
      name: { en: "Säntis V-R Ranger", zh: "外阿彭策尔黑熊游侠", de: "Säntis V-R Jäger" },
      skin: "#f4c29f", hair: "#78350f", shirt: "#ffffff", pants: "#090d16", accent: "#dc2626", style: "keeper",
      baseHp: 92, baseMp: 84, passive: "mountain_stride",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#38bdf8", kind: "alpine_yodel",
          name: { en: "Alpine Yodel Shock", zh: "阿彭策尔约德尔震波", de: "Alpen-Jodelwelle" },
          desc: { en: "Echoes a resonant mountain yodel dazing (dizzy 3s) & blasting nearby foes!", zh: "发出响彻山谷的约德尔音波震晕（3秒眼花）并重创附近敌群！", de: "Schallwelle betäubt (3s schwindlig) & trifft nahe Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 18, cdTicks: 185, color: "#4ade80", kind: "edelweiss_trap",
          name: { en: "Edelweiss Bear-Snare", zh: "雪绒花猎熊陷阱", de: "Edelweiss-Falle" },
          desc: { en: "Roots nearby foes for 4s & summons an Alpine Wolf to fight beside you!", zh: "在附近敌人脚下布下雪绒花藤蔓定身4秒，并召唤阿尔卑斯银狼助战！", de: "Wurzelt nahe Gegner 4s fest & ruft einen Alpenwolf!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "mountain_stride", color: "#86efac", kind: "passive_mountain_stride",
          name: { en: "Alpstein Stride", zh: "阿彭策尔山地疾行(被动)", de: "Alpstein-Schritt" },
          desc: { en: "[PASSIVE] +22% Move Speed, +18% Evasion & chill resistance!", zh: "【被动常驻】自动+22%移速、+18%闪避并抵抗冰霜减速！", de: "[PASSIV] +22% Lauftempo, +18% Ausweichen & Kälteschutz!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#e0f2fe", kind: "ult_santis_avalanche",
          name: { en: "Säntis Avalanche", zh: "森蒂斯峰大雪崩", de: "Säntis-Lawine" },
          desc: { en: "Unleashes a crashing Alpine avalanche burying & freezing nearby foes!", zh: "从森蒂斯峰倾泻巨型大雪崩掩埋并冰冻附近敌群！", de: "Gewaltige Schneelawine begräbt & friert nahe Feinde ein!" } }
      ]
    },
    // 16. AI — APPENZELL INNERRHODEN
    {
      id: "ai", canton: "AI", race: "east", homeZoneId: 63, homeStation: "Appenzell Bhf",
      cantonName: { en: "Appenzell I.Rh.", zh: "内阿彭策尔州", de: "Appenzell I.Rh." },
      flagDress: { pattern: "appenzell_ai", c1: "#ffffff", c2: "#090d16", c3: "#dc2626", trim: "#dc2626", emblem: "ai_bear" },
      attr: { en: "AGI • Alpstein Archer", zh: "敏捷 • 白熊高地游弓", de: "AGI • Alpstein-Schützin" },
      name: { en: "Alpstein Bear Huntress", zh: "内阿彭策尔白熊游弓", de: "Alpstein-Bärenjägerin" },
      skin: "#fce0c8", hair: "#090d16", shirt: "#ffffff", pants: "#090d16", accent: "#dc2626", style: "potm",
      baseHp: 86, baseMp: 86, passive: "trueshot",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 145, color: "#f97316", kind: "searing_arrows",
          name: { en: "Seealpsee Fire Arrows", zh: "湖光烈焰箭", de: "Seealpsee-Feuerpfeile" },
          desc: { en: "Shoots blazing feathered arrows piercing across the street!", zh: "连射燃烧的烈焰羽箭贯穿远方敌人！", de: "Feuert brennende Pfeile über die ganze Strasse!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 185, color: "#7dd3fc", kind: "owl_scout",
          name: { en: "Ebenalp Alpine Owl", zh: "艾本阿尔卑猎鹰", de: "Ebenalp-Eule" },
          desc: { en: "Summons a silver Alpine Owl swooping overhead & boosting Crit!", zh: "召唤银月猫头鹰盘旋俯冲敌群，并大幅提升暴击率！", de: "Alpeneule kreist über Feinden & erhöht Krit-Chance!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "trueshot", color: "#fde047", kind: "passive_trueshot",
          name: { en: "Appenzell Trueshot", zh: "阿彭策尔神射(被动)", de: "Appenzeller Volltreffer" },
          desc: { en: "[PASSIVE] Automatically boosts all Attack & Arrow Damage by +30%!", zh: "【被动常驻】自动提升30%所有攻击与箭矢伤害！", de: "[PASSIV] Erhöht automatisch allen Schaden um +30%!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#e0f2fe", kind: "ult_starfall",
          name: { en: "Alpstein Starfall", zh: "阿尔卑斯群星坠落", de: "Alpstein-Sternenregen" },
          desc: { en: "Calls down shooting stars onto ALL enemies across the street (9s)!", zh: "召唤璀璨流星雨连续9秒轰炸全屏敌人！", de: "Ruft 9s lang Sternschnuppen auf alle Feinde herab!" } }
      ]
    },
    // 17. SG — ST. GALLEN
    {
      id: "sg", canton: "SG", race: "east", homeZoneId: 61, homeStation: "St. Gallen HB",
      cantonName: { en: "St. Gallen", zh: "圣加仑州", de: "St. Gallen" },
      flagDress: { pattern: "sg_fasces", c1: "#16a34a", c2: "#ffffff", trim: "#86efac", emblem: "fasces" },
      attr: { en: "INT • Abbey Green Druid", zh: "智力 • 修道院翠绿林尊", de: "INT • Abtei-Hüter" },
      name: { en: "Abbey Fasces Druid", zh: "圣加仑翠绿林尊", de: "St. Galler Abtei-Hüter" },
      skin: "#f4c29f", hair: "#15803d", shirt: "#16a34a", pants: "#ffffff", accent: "#86efac", style: "keeper",
      baseHp: 88, baseMp: 92, passive: "thorns",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 20, cdTicks: 185, color: "#22c55e", kind: "entangle",
          name: { en: "Abbey Vines", zh: "修道院缠绕古藤", de: "Abtei-Wucherwurzeln" },
          desc: { en: "Roots nearby enemies in place for 3.8s + Nature DoT!", zh: "召唤圣加仑翠绿古藤将敌人定身3.8秒并持续扣血！", de: "Wurzelt Feinde 3,8s fest + Naturschaden!" } },
        { slot: 2, unlockLv: 2, mpCost: 24, cdTicks: 270, color: "#16a34a", kind: "force_nature",
          name: { en: "Awaken Forest Treants", zh: "唤醒森林树人", de: "Wald-Treants wecken" },
          desc: { en: "Summons 2 walking Forest Treants with bark fists to pummel foes!", zh: "召唤2名圣加仑森林树人迈步挥拳痛击敌人！", de: "Beschwört 2 kämpfende Wald-Treants!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "thorns", color: "#84cc16", kind: "passive_thorns",
          name: { en: "Fasces Thorns Aura", zh: "束棒荆棘光环(被动)", de: "Rutenbündel-Dornen" },
          desc: { en: "[PASSIVE] Automatically reflects 42% of melee damage onto attackers!", zh: "【被动常驻】自动将敌人42%的近战伤害反弹回去！", de: "[PASSIV] Reflektiert automatisch 42% Nahkampfschaden!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#38bdf8", kind: "ult_tranquility",
          name: { en: "Stiftsbibliothek Calm", zh: "修道院甘霖宁静", de: "Stifts-Gelassenheit" },
          desc: { en: "Rains healing emerald droplets restoring HP rapidly across 9s!", zh: "降下翡翠生命甘霖持续9秒大量回复生命！", de: "Heilender Smaragdregen füllt LP 9s lang rasch auf!" } }
      ]
    },
    // 18. GR — GRAUBÜNDEN [NEW KIT #7: TRI-LEAGUE IBEX GUARDIAN]
    {
      id: "gr", canton: "GR", race: "east", homeZoneId: 65, homeStation: "Chur HB",
      cantonName: { en: "Graubünden", zh: "格劳宾登州", de: "Graubünden" },
      flagDress: { pattern: "gr_tripart", c1: "#090d16", c2: "#0284c7", c3: "#ffffff", trim: "#facc15", emblem: "ibex" },
      attr: { en: "STR • Tri-League Ibex Lord", zh: "力量 • 三盟羱羊山王", de: "STR • Steinbock-Fürst" },
      name: { en: "Chur Ibex Sovereign", zh: "格劳宾登三盟羚王", de: "Bündner Steinbock-Fürst" },
      skin: "#eab696", hair: "#090d16", shirt: "#0284c7", pants: "#ffffff", accent: "#facc15", style: "tauren",
      baseHp: 106, baseMp: 76, passive: "stone_hide",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 150, color: "#facc15", kind: "tri_canton_bolt",
          name: { en: "Three-League Volley", zh: "三盟元素魔弹", de: "Drei-Bünde-Salve" },
          desc: { en: "Fires 3 orbs (Grey Rock, Blue Frost, Gold Fire) at nearby foes!", zh: "朝附近敌人齐射格劳宾登三盟魔球（黑岩、蓝冰、金焰）！", de: "Feuert 3 Kugeln (Fels, Eis, Goldfeuer) auf nahe Feinde ab!" } },
        { slot: 2, unlockLv: 2, mpCost: 18, cdTicks: 175, color: "#38bdf8", kind: "ibex_leap",
          name: { en: "Bernina Ibex Leap", zh: "伯尔尼纳羱羊重跃", de: "Bernina-Steinbocksprung" },
          desc: { en: "Leaps onto nearby foes & horn-slams everyone around + Stun!", zh: "飞跃突袭附近敌人并用羱羊巨角震飞眩晕周围目标！", de: "Springt auf nahe Gegner & betäubt alle im Umkreis!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "stone_hide", color: "#94a3b8", kind: "passive_stone_hide",
          name: { en: "Engadin Stone Hide", zh: "恩加丁磐石护体(被动)", de: "Engadiner Steinhaut" },
          desc: { en: "[PASSIVE] +30% Armor Defense & reflects 25% of incoming melee hits!", zh: "【被动常驻】自动+30%高额护甲并反弹25%近战伤害！", de: "[PASSIV] +30% Rüstung & reflektiert 25% Nahkampfschaden!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#0284c7", kind: "ult_alpine_cataclysm",
          name: { en: "Tri-League Cataclysm", zh: "格劳宾登三盟天灾", de: "Drei-Bünde-Kataklysmus" },
          desc: { en: "Unleashes storm, frost & rock eruptions across nearby enemies (9s)!", zh: "在敌群处召唤雷电、暴雪与山岩喷发席卷9秒！", de: "Blitz, Eis & Fels-Eruptionen über nahen Gegnern (9s)!" } }
      ]
    },
    // 19. AG — AARGAU [NEW KIT #8: THREE-RIVERS WAVECASTER]
    {
      id: "ag", canton: "AG", race: "mittelland", homeZoneId: 46, homeStation: "Aarau SBB",
      cantonName: { en: "Aargau", zh: "阿尔高州", de: "Aargau" },
      flagDress: { pattern: "ag_rivers_stars", c1: "#090d16", c2: "#0284c7", c3: "#ffffff", trim: "#38bdf8", emblem: "ag_stars" },
      attr: { en: "INT • Three-Rivers Mage", zh: "智力 • 三河三星法尊", de: "INT • Wasserschloss-Magier" },
      name: { en: "Aarau Three-River Mage", zh: "阿尔高三星浪法", de: "Aargauer Fluss-Magier" },
      skin: "#f4c29f", hair: "#f8fafc", shirt: "#090d16", pants: "#0284c7", accent: "#ffffff", style: "archmage",
      baseHp: 84, baseMp: 96, passive: "hydro_core",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 150, color: "#38bdf8", kind: "reuss_geyser",
          name: { en: "Aare-Reuss Geyser", zh: "阿勒罗伊斯涌泉", de: "Aare-Reuss-Geysir" },
          desc: { en: "Erupts 3 pressurized river geysers under nearby foes launching & chilling!", zh: "在附近敌人脚下引爆3道三河高压涌泉击飞并冰缓目标！", de: "3 Fluss-Geysire schleudern nahe Gegner hoch & kühlen sie!" } },
        { slot: 2, unlockLv: 2, mpCost: 18, cdTicks: 190, color: "#e0f2fe", kind: "starlight_shield",
          name: { en: "Three-Star Shield", zh: "阿尔高三星护盾", de: "Drei-Sterne-Schild" },
          desc: { en: "Orbits 3 white Aargau Stars around you (7s), shielding & slicing foes!", zh: "召唤阿尔高州旗3颗白星环绕护体7秒，减伤并自动斩击近敌！", de: "3 weisse Aargauer Sterne kreisen 7s um dich & schneiden Feinde!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "hydro_core", color: "#38bdf8", kind: "passive_hydro_core",
          name: { en: "Wasserschloss Core", zh: "水堡魔力核心(被动)", de: "Wasserschloss-Kern" },
          desc: { en: "[PASSIVE] Automatically grants 2.6x Mana Regen & +20% Skill Damage!", zh: "【被动常驻】自动提升2.6倍回蓝速度与+20%技能伤害！", de: "[PASSIV] Automatisch 2,6x MP-Regeneration & +20% Skill-Schaden!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#0284c7", kind: "ult_three_river_maelstrom",
          name: { en: "Three-River Maelstrom", zh: "三河汇流大漩涡", de: "Dreifluss-Mahlstrom" },
          desc: { en: "Pulls & crushes nearby enemies inside a giant hydro-star vortex (9s)!", zh: "在敌群处召唤三河巨型水星漩涡持续9秒牵引绞杀！", de: "Riesiger Fluss-Strudel zieht & zermalmt nahe Feinde (9s)!" } }
      ]
    },
    // 20. TG — THURGAU [NEW KIT #9: TWIN-LION BRAWLER]
    {
      id: "tg", canton: "TG", race: "east", homeZoneId: 60, homeStation: "Frauenfeld SBB",
      cantonName: { en: "Thurgau", zh: "图尔高州", de: "Thurgau" },
      flagDress: { pattern: "diag_lions", c1: "#ffffff", c2: "#16a34a", c3: "#facc15", trim: "#facc15", emblem: "tg_lions" },
      attr: { en: "AGI • Twin-Lion Brawler", zh: "敏捷 • 绿白双狮拳圣", de: "AGI • Doppellöwen-Kämpfer" },
      name: { en: "Bodensee Twin-Lion", zh: "图尔高双狮拳圣", de: "Thurgauer Doppellöwe" },
      skin: "#fce0c8", hair: "#eab308", shirt: "#ffffff", pants: "#16a34a", accent: "#facc15", style: "blademaster",
      baseHp: 96, baseMp: 72, passive: "twin_pride",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 140, color: "#facc15", kind: "twin_lion_fang",
          name: { en: "Twin Lion Fang", zh: "图尔高双狮裂空爪", de: "Doppellöwen-Pranke" },
          desc: { en: "Unleashes dual golden lion claw waves tearing through nearby enemies!", zh: "朝附近敌人斩出双道金色狮魂爪波，必定暴击贯穿！", de: "Entfesselt doppelte goldene Löwenklauen-Wellen gegen nahe Feinde!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 195, color: "#4ade80", kind: "apple_orchard_feast",
          name: { en: "Mostindien Orchard Vigor", zh: "苹果之乡元气盛宴", de: "Mostindien-Apfelkraft" },
          desc: { en: "Heals +45 HP, cleanses slow & grants +30% Move/Attack Speed (6s)!", zh: "享用图尔高金苹果回复45生命，解除减速并加速30%持续6秒！", de: "Heilt +45 LP & gewährt 6s lang +30% Lauf-/Angriffstempo!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "twin_pride", color: "#fde047", kind: "passive_twin_pride",
          name: { en: "Twin Golden Pride", zh: "双狮荣光(被动)", de: "Doppellöwen-Stolz" },
          desc: { en: "[PASSIVE] +25% Crit Chance & every 3rd hit triggers a Lion shockwave!", zh: "【被动常驻】+25%暴击率，每第3次连击自动引爆金狮震波！", de: "[PASSIV] +25% Krit-Chance & Schockwelle bei jedem 3. Treffer!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#eab308", kind: "ult_golden_lions",
          name: { en: "Summon Golden Lions", zh: "召唤双金狮守卫", de: "Goldene Löwen rufen" },
          desc: { en: "Summons 2 fierce Golden Thurgau Lions mauling nearby foes for 18s!", zh: "召唤2只图尔高黄金雄狮扑咬并咆哮震晕附近敌人18秒！", de: "Ruft 2 goldene Thurgauer Löwen für 18s zum Kampf!" } }
      ]
    },
    // 21. TI — TICINO
    {
      id: "ti", canton: "TI", race: "west", homeZoneId: 16, homeStation: "Lugano SBB",
      cantonName: { en: "Ticino", zh: "提契诺州", de: "Tessin" },
      flagDress: { pattern: "vert_split", c1: "#dc2626", c2: "#0284c7", trim: "#facc15", emblem: "ti_split" },
      attr: { en: "AGI • Rossoblù Duelist", zh: "敏捷 • 红蓝双刃游侠", de: "AGI • Rossoblù-Duellant" },
      name: { en: "Lugano Rossoblù Duelist", zh: "提契诺红蓝双刃", de: "Tessiner Rossoblù-Klinge" },
      skin: "#f4c29f", hair: "#090d16", shirt: "#dc2626", pants: "#0284c7", accent: "#38bdf8", style: "demonhunter",
      baseHp: 90, baseMp: 72, passive: "evasion",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 165, color: "#ef4444", kind: "mana_burn",
          name: { en: "Bellinzona Mana Burn", zh: "贝林佐纳魔力焚毁", de: "Bellinzona-Manabrand" },
          desc: { en: "Crimson-blue beam drains enemy MP & deals bonus burn damage!", zh: "红蓝炽光抽干敌人MP并造成高额燃烧伤害！", de: "Entzieht Gegnern MP & fügt Brandschaden zu!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 220, color: "#38bdf8", kind: "immolation",
          name: { en: "Ceresio Solar Aura", zh: "卢加诺炽焰环", de: "Ceresio-Flammenring" },
          desc: { en: "Engulfs you in blazing Ticino flames burning nearby foes (6s)!", zh: "周身燃起提契诺炽热火焰环持续灼烧近敌6秒！", de: "Umhüllt dich 6s mit brennenden Tessiner Flammen!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "evasion", color: "#38bdf8", kind: "passive_evasion",
          name: { en: "Palm Breeze Evasion", zh: "棕榈疾风闪避(被动)", de: "Südwind-Ausweichen" },
          desc: { en: "[PASSIVE] Automatically dodges 35%+ of incoming enemy attacks!", zh: "【被动常驻】自动拥有35%+概率完全闪避敌人攻击！", de: "[PASSIV] Weicht automatisch 35%+ aller Angriffe aus!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#dc2626", kind: "ult_metamorphosis",
          name: { en: "Monte Brè Ascension", zh: "布雷山恶魔觉醒", de: "Monte-Brè-Aufstieg" },
          desc: { en: "Winged Rossoblù form (+65 HP) hurling ranged chaos fireballs!", zh: "化身双翼红蓝觉醒形态（+65生命），普攻发射远程火球！", de: "Geflügelte Form (+65 LP) mit Fernkampf-Feuerbällen!" } }
      ]
    },
    // 22. VD — VAUD
    {
      id: "vd", canton: "VD", race: "west", homeZoneId: 52, homeStation: "Lausanne CFF",
      cantonName: { en: "Vaud", zh: "沃州", de: "Waadt" },
      flagDress: { pattern: "vaud_liberte", c1: "#ffffff", c2: "#16a34a", c3: "#ca8a04", trim: "#ca8a04", emblem: "vd_gold" },
      attr: { en: "INT • Léman Storm Oracle", zh: "智力 • 莱芒自由雷狼", de: "INT • Léman-Sturmseher" },
      name: { en: "Léman Liberté Oracle", zh: "沃州自由雷狼祭司", de: "Waadtländer Freiheits-Seher" },
      skin: "#f4c29f", hair: "#f8fafc", shirt: "#ffffff", pants: "#16a34a", accent: "#ca8a04", style: "farseer",
      baseHp: 86, baseMp: 92, passive: null,
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 155, color: "#38bdf8", kind: "chain_lightning",
          name: { en: "Lavaux Chain Lightning", zh: "拉沃梯田闪电链", de: "Lavaux-Kettenblitz" },
          desc: { en: "Hurls arcing lightning jumping across 4 enemies!", zh: "释放跳跃4名敌人的高能连环闪电链！", de: "Schleudert Kettenblitz über bis zu 4 Feinde!" } },
        { slot: 2, unlockLv: 2, mpCost: 14, cdTicks: 180, color: "#fde047", kind: "far_sight",
          name: { en: "Olympic Vision", zh: "洛桑奥林匹克洞察", de: "Olympia-Fernsicht" },
          desc: { en: "Reveals enemy weakpoints (+35% Crit for 6s) & zaps nearby foes!", zh: "洞察敌人弱点（6秒暴击+35%）并电击周围敌人！", de: "Deckt Schwachstellen auf (+35% Krit für 6s)!" } },
        { slot: 3, unlockLv: 4, mpCost: 24, cdTicks: 290, color: "#4ade80", kind: "feral_spirit",
          name: { en: "Jura Spirit Wolves", zh: "莱芒灵狼召唤", de: "Léman-Geisterwölfe" },
          desc: { en: "Summons 2 Spirit Timber Wolves that pounce & maul enemies!", zh: "召唤2只幽灵座狼扑咬街道上的敌人！", de: "Beschwört 2 Geisterwölfe zum Angriff!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#16a34a", kind: "ult_earthquake",
          name: { en: "Chillon Earthquake", zh: "西庸古堡大地震", de: "Chillon-Erdbeben" },
          desc: { en: "Violently shakes the whole street, slowing & toppling foes!", zh: "引发全屏大地震持续震倒并重创所有敌人！", de: "Erschüttert die ganze Strasse & wirft Feinde um!" } }
      ]
    },
    // 23. VS — VALAIS
    {
      id: "vs", canton: "VS", race: "west", homeZoneId: 53, homeStation: "Sion / Brig CFF",
      cantonName: { en: "Valais", zh: "瓦莱州", de: "Wallis" },
      flagDress: { pattern: "valais_stars", c1: "#ffffff", c2: "#dc2626", trim: "#ef4444", emblem: "vs_stars" },
      attr: { en: "INT • 13-Star Glacier Mage", zh: "智力 • 十三星马特洪冰尊", de: "INT • 13-Sterne-Eismagier" },
      name: { en: "Matterhorn 13-Star Wraith", zh: "瓦莱十三星冰尊", de: "Walliser 13-Sterne-Magier" },
      skin: "#e0f2fe", hair: "#ffffff", shirt: "#ffffff", pants: "#dc2626", accent: "#ef4444", style: "lich",
      baseHp: 82, baseMp: 98, passive: null,
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 150, color: "#38bdf8", kind: "frost_nova",
          name: { en: "Matterhorn Frost Nova", zh: "马特洪霜冻新星", de: "Matterhorn-Frostnova" },
          desc: { en: "Detonates a freezing glacier ring damaging & chilling nearby foes!", zh: "引爆马特洪冰川新星重创并冰缓范围内所有敌人！", de: "Gletscher-Explosion schadet & unterkühlt alle Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 210, color: "#7dd3fc", kind: "frost_armor",
          name: { en: "Aletsch Glacier Armor", zh: "阿莱奇冰川护甲", de: "Aletsch-Eisrüstung" },
          desc: { en: "Encases hero in glacier crystal reducing dmg & freezing attackers!", zh: "凝聚阿莱奇寒冰护甲减伤并冻结近身攻击者！", de: "Eisrüstung senkt Schaden & friert Angreifer ein!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 220, color: "#ef4444", kind: "dark_ritual",
          name: { en: "Thirteen-Star Surge", zh: "十三星魔力灌注", de: "13-Sterne-Ritual" },
          desc: { en: "Trades 14 HP to instantly restore +65 MP & blast nearby foes!", zh: "消耗14点生命瞬间回复65点魔法并震退周围敌人！", de: "Opfert 14 LP für sofortige +65 MP!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#dc2626", kind: "ult_death_decay",
          name: { en: "Rhone Glacier Collapse", zh: "罗纳冰川绝域", de: "Rhonegletscher-Bann" },
          desc: { en: "Crimson-frost vortex drains % Max HP from ALL enemies on screen!", zh: "召唤红白十三星漩涡按百分比抽干全屏敌人生命！", de: "Gletscherwirbel entzieht allen Gegnern % Max-LP!" } }
      ]
    },
    // 24. NE — NEUCHÂTEL [NEW KIT #10: HOROLOGY CHRONOMANCER]
    {
      id: "ne", canton: "NE", race: "west", homeZoneId: 51, homeStation: "Neuchâtel CFF",
      cantonName: { en: "Neuchâtel", zh: "纳沙泰尔州", de: "Neuenburg" },
      flagDress: { pattern: "ne_tricolor", c1: "#15803d", c2: "#ffffff", c3: "#dc2626", trim: "#facc15", emblem: "ne_watch" },
      attr: { en: "INT • Horology Chronomancer", zh: "智力 • 制表谷时空法师", de: "INT • Uhren-Chronomant" },
      name: { en: "La Chaux Chronomancer", zh: "纳沙泰尔钟表时法", de: "Neuenburger Uhren-Chronomant" },
      skin: "#f4c29f", hair: "#facc15", shirt: "#15803d", pants: "#dc2626", accent: "#facc15", style: "warden",
      baseHp: 86, baseMp: 94, passive: "precision_gear",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 160, color: "#facc15", kind: "chrono_slow",
          name: { en: "Chronometer Slow Field", zh: "精密表盘时停领域", de: "Chronometer-Zeitfeld" },
          desc: { en: "Projects a golden watch-dial over nearby foes slowing 70% + time pulse!", zh: "在附近敌群展开黄金表盘领域减速70%并持续时间震荡！", de: "Goldenes Zifferblatt verlangsamt nahe Feinde um 70%!" } },
        { slot: 2, unlockLv: 2, mpCost: 14, cdTicks: 115, color: "#38bdf8", kind: "clockwork_blink",
          name: { en: "Clockwork Rewind Blink", zh: "发条回溯瞬移", de: "Uhrwerk-Zeitsprung" },
          desc: { en: "Rewinds onto nearby foes (or ahead), heals +22 HP & leaves a gear bomb!", zh: "瞬移突袭附近敌人并回血22点，在原地留下定时齿轮爆弹！", de: "Teleportiert zu nahen Feinden, +22 LP & Zahnrad-Bombe!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "precision_gear", color: "#fde047", kind: "passive_precision_gear",
          name: { en: "Swiss Escapement", zh: "瑞士精密擒纵(被动)", de: "Schweizer Hemmung" },
          desc: { en: "[PASSIVE] Automatically cuts ALL Skill Cooldowns by 25% & +16% Move Speed!", zh: "【被动常驻】所有技能冷却缩减25%，并自动提升16%移速！", de: "[PASSIV] Senkt alle Abklingzeiten um 25% & +16% Tempo!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#eab308", kind: "ult_grand_tourbillon",
          name: { en: "Grand Tourbillon Time-Stop", zh: "陀飞轮绝对时停", de: "Grand Tourbillon Zeitstopp" },
          desc: { en: "Freezes ALL enemies in time (5s) while golden gears slice everyone!", zh: "发动陀飞轮让全屏敌人时间静止5秒，金轮飞刃绞杀一切！", de: "Stoppt alle Feinde 5s lang in der Zeit + Goldzahnräder!" } }
      ]
    },
    // 25. GE — GENEVA
    {
      id: "ge", canton: "GE", race: "west", homeZoneId: 13, homeStation: "Genève CFF",
      cantonName: { en: "Geneva", zh: "日内瓦州", de: "Genf" },
      flagDress: { pattern: "ge_eagle_key", c1: "#facc15", c2: "#dc2626", c3: "#090d16", trim: "#facc15", emblem: "ge_crest" },
      attr: { en: "STR • Eagle-Key Sovereign", zh: "力量 • 鹰钥外交公爵", de: "STR • Adler-Schlüssel-Fürst" },
      name: { en: "Jet d'Eau Sovereign", zh: "日内瓦鹰钥公爵", de: "Genfer Adler-Souverän" },
      skin: "#e2e8f0", hair: "#090d16", shirt: "#facc15", pants: "#dc2626", accent: "#facc15", style: "dreadlord",
      baseHp: 96, baseMp: 76, passive: "vampiric",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 155, color: "#ef4444", kind: "carrion_swarm",
          name: { en: "Imperial Eagle Swarm", zh: "日内瓦黑鹰狂潮", de: "Adler-Schwarm" },
          desc: { en: "Launches a soaring wave of Geneva crest eagles tearing through foes!", zh: "释放日内瓦金红黑鹰风暴穿透前方所有敌人！", de: "Adlerschwarm durchdringt alle Gegner vor dir!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 205, color: "#facc15", kind: "sleep",
          name: { en: "Diplomatic Truce", zh: "日内瓦外交休眠", de: "Diplomaten-Waffenruhe" },
          desc: { en: "Puts nearby enemies into deep 4s Diplomatic Slumber!", zh: "使周围敌人陷入4秒深度沉睡无法行动！", de: "Versetzt nahe Gegner 4 Sek. in Tiefschlaf!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "vampiric", color: "#ef4444", kind: "passive_vampiric",
          name: { en: "Key of Geneva Drain", zh: "圣钥生命汲取(被动)", de: "Genfer Schlüssel-Sog" },
          desc: { en: "[PASSIVE] Melee attacks automatically heal 35% of damage dealt!", zh: "【被动常驻】近战攻击自动吸取35%伤害转化为生命！", de: "[PASSIV] Nahkampf heilt automatisch 35% des Schadens!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#22c55e", kind: "ult_inferno",
          name: { en: "CERN Particle Meteor", zh: "CERN 粒子陨石降临", de: "CERN-Teilchenmeteor" },
          desc: { en: "Crashes an energy meteor stunning all foes & summoning a Golem!", zh: "天降高能粒子陨石震晕全屏，并召唤巨型能量魔像作战！", de: "Energiemeteor betäubt alle & beschwört Golem!" } }
      ]
    },
    // 26. JU — JURA
    {
      id: "ju", canton: "JU", race: "west", homeZoneId: 50, homeStation: "Delémont CFF",
      cantonName: { en: "Jura", zh: "汝拉州", de: "Jura" },
      flagDress: { pattern: "ju_stripes", c1: "#ffffff", c2: "#dc2626", trim: "#ef4444", emblem: "ju_crosier" },
      attr: { en: "STR • 7-Stripe Bastion", zh: "力量 • 七纹重甲巨擘", de: "STR • 7-Streifen-Koloss" },
      name: { en: "Delémont 7-Stripe Colossus", zh: "汝拉七纹重甲巨擘", de: "Jura 7-Streifen-Koloss" },
      skin: "#cbd5e1", hair: "#dc2626", shirt: "#ffffff", pants: "#dc2626", accent: "#dc2626", style: "cryptlord",
      baseHp: 114, baseMp: 66, passive: "thorns",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 165, color: "#ef4444", kind: "impale",
          name: { en: "Limestone Ridge Impale", zh: "汝拉石灰岩地刺", de: "Jura-Kalkstein-Pfahl" },
          desc: { en: "Jagged Jura spikes erupt underground, launching & stunning foes!", zh: "一排巨型地刺破土而出将敌人高高击飞并眩晕！", de: "Felsstacheln brechen hervor, schleudern hoch & betäuben!" } },
        { slot: 2, unlockLv: 2, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "thorns", color: "#fbbf24", kind: "passive_carapace",
          name: { en: "Seven-Stripe Carapace", zh: "七纹红白重甲(被动)", de: "7-Streifen-Panzer" },
          desc: { en: "[PASSIVE] +22% Armor & automatically reflects 40% melee damage!", zh: "【被动常驻】自动+22%重甲并反弹40%近战伤害！", de: "[PASSIV] +22% Rüstung & reflektiert 40% Nahkampfschaden!" } },
        { slot: 3, unlockLv: 4, mpCost: 22, cdTicks: 260, color: "#4ade80", kind: "carrion_beetles",
          name: { en: "Franches-Montagnes Guard", zh: "汝拉重甲甲虫卫队", de: "Freiberge-Käfergarde" },
          desc: { en: "Summons 2 horned armored Jura Beetles to maul enemies!", zh: "召唤2只重甲圣甲虫持续追击撕咬敌人！", de: "Ruft 2 gepanzerte Jura-Käfer zum Kampf!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#ef4444", kind: "ult_locust",
          name: { en: "Doubs Crimson Swarm", zh: "杜河赤红虫群", de: "Doubs-Schwarm" },
          desc: { en: "Orbiting crimson swarm devours enemies & heals you for 11s!", zh: "释放环绕周身的赤红飞虫群撕咬强敌并持续为您回血！", de: "Schwarm verschlingt Feinde & heilt dich 11s lang!" } }
      ]
    }
  ];

  // Complete Audit of ALL 26 Swiss Canton Heroes: Authentic Ranged (远程 — Archers, Mages, Druids, Shamans, Alchemists, Chronomancers) vs Melee (近战 — Knights, Titans, Blademasters, Duelists, Sentinels, Colossi)!
  const HERO_COMBAT_PROFILES = {
    // 13 RANGED HEROES (远程): fire visible arrows, elemental bolts, alchemical flasks, spirit darts & chrono-gears on [J] & [K]!
    ai: { combatRange: "ranged", projKind: "hero_arrow",          projColor: "#f8fafc", projTrail: "#dc2626", projSpeed: 18.0 }, // Alpstein Bear Huntress (弓箭!)
    nw: { combatRange: "ranged", projKind: "hero_arrow",          projColor: "#fde047", projTrail: "#dc2626", projSpeed: 18.0 }, // Stans Doublekey Ranger (弓箭!)
    ar: { combatRange: "ranged", projKind: "hero_arrow",          projColor: "#f8fafc", projTrail: "#38bdf8", projSpeed: 17.8 }, // Säntis V-R Ranger (弓箭!)
    lu: { combatRange: "ranged", projKind: "hero_frost_bolt",     projColor: "#38bdf8", projTrail: "#e0f2fe", projSpeed: 16.0 }, // Pilatus Frost Magus (冰霜法弹)
    ag: { combatRange: "ranged", projKind: "hero_arcane_bolt",    projColor: "#38bdf8", projTrail: "#fde047", projSpeed: 16.2 }, // Aarau Three-River Mage (奥术法弹)
    so: { combatRange: "ranged", projKind: "hero_fire_bolt",      projColor: "#f97316", projTrail: "#fde047", projSpeed: 16.0 }, // Baroque Flame Magus (烈焰火球)
    zg: { combatRange: "ranged", projKind: "hero_gold_bolt",      projColor: "#facc15", projTrail: "#38bdf8", projSpeed: 16.4 }, // Zugersee Gold Broker (金策法弹)
    bl: { combatRange: "ranged", projKind: "hero_alch_bolt",      projColor: "#ef4444", projTrail: "#4ade80", projSpeed: 15.6 }, // Liestal Red-Stab Alchemist (炼金魔药弹)
    vs: { combatRange: "ranged", projKind: "hero_frost_bolt",     projColor: "#7dd3fc", projTrail: "#dc2626", projSpeed: 16.2 }, // Matterhorn 13-Star Wraith (寒冰星弹)
    gl: { combatRange: "ranged", projKind: "hero_spirit_bolt",    projColor: "#fbbf24", projTrail: "#ef4444", projSpeed: 16.4 }, // Fridolin Pilgrim Sage (萨满灵弹)
    vd: { combatRange: "ranged", projKind: "hero_lightning_bolt", projColor: "#4ade80", projTrail: "#fde047", projSpeed: 17.2 }, // Léman Liberté Oracle (雷霆法球)
    sg: { combatRange: "ranged", projKind: "hero_nature_bolt",    projColor: "#22c55e", projTrail: "#bbf7d0", projSpeed: 16.0 }, // Abbey Fasces Druid (自然林弹)
    ne: { combatRange: "ranged", projKind: "hero_chrono_disc",    projColor: "#facc15", projTrail: "#16a34a", projSpeed: 17.4 }, // La Chaux Chronomancer (时光齿轮飞刃)
    // 13 MELEE HEROES (近战): close-quarters swords, hammers, axes, halberds, warglaives & crescent blades!
    zh: { combatRange: "melee" },
    be: { combatRange: "melee" },
    ur: { combatRange: "melee" },
    sz: { combatRange: "melee" },
    ow: { combatRange: "melee" },
    fr: { combatRange: "melee" },
    bs: { combatRange: "melee" },
    sh: { combatRange: "melee" },
    gr: { combatRange: "melee" },
    tg: { combatRange: "melee" },
    ti: { combatRange: "melee" },
    ge: { combatRange: "melee" },
    ju: { combatRange: "melee" }
  };
  for (const h of MYTHIC_HEROES) {
    const prof = HERO_COMBAT_PROFILES[h.id] || { combatRange: "melee" };
    h.combatRange = prof.combatRange;
    h.projKind = prof.projKind || null;
    h.projColor = prof.projColor || h.accent || "#fde047";
    h.projTrail = prof.projTrail || "#fde047";
    h.projSpeed = prof.projSpeed || 16.5;
  }

  // Legacy hero ID mapping (so old save/test calls like startNewGame("paladin") still map to their Canton Hero!)
  const LEGACY_HERO_ID_MAP = {
    paladin: "zh",
    tauren_chieftain: "be",
    archmage: "lu",
    mountain_king: "ur",
    blademaster: "sz",
    shadow_hunter: "gl",
    warden: "fr",
    blood_mage: "so",
    death_knight: "bs",
    priestess: "ai",
    keeper: "sg",
    demon_hunter: "ti",
    far_seer: "vd",
    lich: "vs",
    dreadlord: "ge",
    crypt_lord: "ju"
  };

  const SKILL_TARGET_SPECS = {
    // 1. Exact Destination Teleports / Leaps (Click any spot / platform on screen!)
    ult_archmage: { mode: "blink", radius: 115, icon: "☄️" },
    blink: { mode: "blink", radius: 72, icon: "✨" },
    grappling_vault: { mode: "blink", radius: 76, icon: "🪝" },
    ibex_leap: { mode: "blink", radius: 115, icon: "🐐" },
    clockwork_blink: { mode: "blink", radius: 82, icon: "⏱️" },

    // 2. Ground Area-of-Effect & Tactical Summon Placement Circles!
    blizzard: { mode: "aoe", radius: 125, icon: "❄️" },
    summon_water: { mode: "aoe", radius: 78, icon: "🌊" },
    flame_strike: { mode: "aoe", radius: 125, icon: "🔥" },
    ult_phoenix: { mode: "aoe", radius: 105, icon: "🔥" },
    far_sight: { mode: "aoe", radius: 155, icon: "👁️" },
    ult_earthquake: { mode: "aoe", radius: 205, icon: "🌋" },
    serpent_ward: { mode: "aoe", radius: 82, icon: "🐍" },
    ult_animate_dead: { mode: "aoe", radius: 105, icon: "💀" },
    ult_death_decay: { mode: "aoe", radius: 190, icon: "🩸" },
    ult_inferno: { mode: "aoe", radius: 175, icon: "☄️" },
    force_nature: { mode: "aoe", radius: 95, icon: "🌳" },
    owl_scout: { mode: "aoe", radius: 110, icon: "🦉" },
    // New 10-Canton AoE / Summon circles
    sanctuary_ward: { mode: "aoe", radius: 125, icon: "🔑" },
    ult_citadel_gate: { mode: "aoe", radius: 155, icon: "🏰" },
    ult_alpine_barrage: { mode: "aoe", radius: 165, icon: "🏹" },
    market_freeze: { mode: "aoe", radius: 135, icon: "❄️" },
    ult_sovereign_vault: { mode: "aoe", radius: 160, icon: "🪙" },
    acid_flask: { mode: "aoe", radius: 125, icon: "🧪" },
    remedy_mist: { mode: "aoe", radius: 130, icon: "💊" },
    ult_panacea_nova: { mode: "aoe", radius: 185, icon: "✨" },
    ult_rheinfall_deluge: { mode: "aoe", radius: 185, icon: "🌊" },
    alpine_yodel: { mode: "aoe", radius: 155, icon: "📣" },
    edelweiss_trap: { mode: "aoe", radius: 120, icon: "🌼" },
    ult_santis_avalanche: { mode: "aoe", radius: 190, icon: "🏔️" },
    ult_alpine_cataclysm: { mode: "aoe", radius: 195, icon: "⚡" },
    reuss_geyser: { mode: "aoe", radius: 130, icon: "💦" },
    ult_three_river_maelstrom: { mode: "aoe", radius: 180, icon: "🌀" },
    ult_golden_lions: { mode: "aoe", radius: 115, icon: "🦁" },
    chrono_slow: { mode: "aoe", radius: 150, icon: "⌚" },
    ult_grand_tourbillon: { mode: "aoe", radius: 210, icon: "⚙️" },

    // 3. Unit / Enemy Lock-On Skills (Snaps onto closest enemy to mouse cursor, or self if allowSelf)!
    holy_light: { mode: "unit", radius: 85, allowSelf: true, icon: "✨" },
    storm_bolt: { mode: "unit", radius: 70, icon: "🔨" },
    banish: { mode: "unit", radius: 90, icon: "🟢" },
    siphon_mana: { mode: "unit", radius: 70, icon: "🔮" },
    chain_lightning: { mode: "unit", radius: 75, icon: "⚡" },
    healing_wave: { mode: "unit", radius: 80, allowSelf: true, icon: "💚" },
    hex: { mode: "unit", radius: 75, icon: "🐸" },
    death_coil: { mode: "unit", radius: 70, allowSelf: true, icon: "💀" },
    frost_nova: { mode: "unit", radius: 145, icon: "❄️" },
    sleep: { mode: "unit", radius: 85, icon: "💤" },
    mana_burn: { mode: "unit", radius: 70, icon: "🔥" },
    entangle: { mode: "unit", radius: 95, icon: "🌿" },
    shadow_strike: { mode: "unit", radius: 70, icon: "🗡️" },
    key_seal: { mode: "unit", radius: 80, icon: "🗝️" },

    // 4. 2.5D Directional Skillshot Lines / Cones!
    shockwave: { mode: "line", radius: 340, icon: "🌊" },
    carrion_swarm: { mode: "line", radius: 340, icon: "🦅" },
    impale: { mode: "line", radius: 310, icon: "🪨" },
    searing_arrows: { mode: "line", radius: 360, icon: "🏹" },
    twin_bolt: { mode: "line", radius: 360, icon: "🏹" },
    gold_barrage: { mode: "line", radius: 340, icon: "🪙" },
    ram_charge: { mode: "line", radius: 290, icon: "🐏" },
    rhine_torrent: { mode: "line", radius: 350, icon: "🌊" },
    tri_canton_bolt: { mode: "line", radius: 360, icon: "🔱" },
    twin_lion_fang: { mode: "line", radius: 320, icon: "🦁" }
  };

  function getSkillTargetSpec(skKey) {
    return SKILL_TARGET_SPECS[skKey] || { mode: "none", radius: 0, icon: "★" };
  }

  function getHeroById(heroId) {
    if (!heroId) return MYTHIC_HEROES[0];
    const key = String(heroId).toLowerCase();
    const mapped = LEGACY_HERO_ID_MAP[key] || key;
    return (
      MYTHIC_HEROES.find((h) => h.id === mapped || (h.canton && h.canton.toLowerCase() === mapped)) ||
      MYTHIC_HEROES[0]
    );
  }

  function getHeroByCanton(cantonCode) {
    if (!cantonCode) return MYTHIC_HEROES[0];
    const up = String(cantonCode).toUpperCase();
    return MYTHIC_HEROES.find((h) => h.canton === up) || MYTHIC_HEROES[0];
  }

  // Exact tile geometry for the 4-col × 7-row 26-Canton Select Grid (shared by renderer & mouse hit-test!)
  function getHeroSelectTileRect(index) {
    const col = index % 4;
    const row = Math.floor(index / 4);
    const w = 210;
    const h = 68;
    const x = 20 + col * (w + 8);
    const y = 76 + row * (h + 6);
    return { x, y, w, h, col, row };
  }

  function syncDOMLanguage() {
    if (typeof document === "undefined") return;
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setTxt("marquee-h1", t("gameTitle"));
    if (document.title !== undefined) {
      document.title = `${t("gameTitle")}: ${t("gameSub")}`;
    }
    setTxt("btn-lang", t("langLabel"));
    setTxt("btn-mission", t("btnMission"));
    setTxt("btn-cantons", t("btnCantons"));
    setTxt("btn-stats", t("btnStats"));

    const cabEl = document.getElementById("cabinet");
    if (cabEl && cabEl.classList) {
      cabEl.classList.toggle("holiday-mode", isHolidayMode());
    }
    const holBtn = document.getElementById("btn-holiday");
    if (holBtn) {
      holBtn.textContent = isHolidayMode() ? t("btnHolidayOn") : t("btnHolidayOff");
      if (holBtn.classList) holBtn.classList.toggle("active", isHolidayMode());
    }

    const crtBtn = document.getElementById("btn-crt");
    if (crtBtn) {
      crtBtn.textContent = crtBtn.classList.contains("active") ? t("btnCrtOn") : t("btnCrtOff");
    }
    const muteBtn = document.getElementById("btn-mute");
    if (muteBtn) {
      const muted = Boolean(window.ZCR && window.ZCR.audio && window.ZCR.audio.muted);
      muteBtn.textContent = muted ? t("btnSoundOff") : t("btnSoundOn");
    }

    const bar = document.getElementById("controls-bar");
    if (bar) {
      bar.innerHTML =
        `<div class="ctrl-group"><kbd>WASD</kbd> ${t("ctrlMove")} &bull; <kbd>Shift</kbd> ${t("ctrlDodge")}</div>` +
        `<div class="ctrl-group"><kbd>J</kbd>/<kbd>K</kbd>/<kbd>Space</kbd> ${t("ctrlCombat")}</div>` +
        `<div class="ctrl-group"><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd><kbd>4</kbd> ${t("ctrlSkills")}</div>` +
        `<div class="ctrl-group"><kbd>F</kbd>/<kbd>V</kbd> ${t("ctrlRobot")}</div>` +
        `<div class="ctrl-group"><kbd>U</kbd> ${t("ctrlItem")}</div>` +
        `<div class="ctrl-group"><kbd>E</kbd> ${t("ctrlInteract")}</div>` +
        `<div class="ctrl-group"><kbd>B</kbd>/<kbd>C</kbd>/<kbd>Tab</kbd> ${t("ctrlMenus")}</div>`;
    }
  }

  function setLang(lang) {
    if (I18N[lang]) {
      currentLang = lang;
      if (window.ZCR && window.ZCR.game && window.ZCR.game.player && window.ZCR.game.player.heroNameObj) {
        window.ZCR.game.player.name = locText(window.ZCR.game.player.heroNameObj);
      }
      syncDOMLanguage();
    }
    return currentLang;
  }

  function cycleLang() {
    const order = ["en", "zh", "de"];
    const next = order[(order.indexOf(currentLang) + 1) % order.length];
    return setLang(next);
  }

  // --- FULL 26-SWISS-CANTON HERO SELECTION SCREEN (4 COLS × 7 ROWS CANTON FLAG GRID + SHOWCASE) ---
  function drawHeroSelectScreen(ctx, selIndex, time) {
    const W = 1280;
    const H = 720;
    const { drawRoundedBox, drawCrispText, drawFighter, drawCantonFlag, FONT_MONO } = window.ZCR;

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#050811");
    grad.addColorStop(0.5, "#111827");
    grad.addColorStop(1, "#090d16");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Header + Language Switcher Pills (EN / 中文 / DE)
    const holOn = isHolidayMode();
    if (holOn) {
      ctx.save();
      for (let i = 0; i < 34; i++) {
        const sx = ((i * 97 + Math.sin(time * 0.002 + i) * 24 + 5000) % (W + 40)) - 20;
        const sy = ((i * 59 + Math.floor(time * (0.045 + (i % 3) * 0.02))) % (H + 20)) - 10;
        ctx.fillStyle = i % 3 === 0 ? "rgba(254, 240, 138, 0.55)" : "rgba(255, 255, 255, 0.55)";
        ctx.beginPath();
        ctx.arc(sx, sy, i % 3 === 0 ? 2.6 : 2.0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    drawRoundedBox(ctx, 20, 12, W - 40, 54, 12, holOn ? "#14532d" : "#1e293b", "#facc15", 2.5);
    drawCrispText(ctx, holOn ? `🎄 ${t("heroSelectTitle")}` : `🇨🇭 ${t("heroSelectTitle")}`, 40, 46, { size: 20, color: "#fde047" });
    if (holOn) {
      const bulbCols = ["#ef4444", "#fde047", "#4ade80", "#38bdf8"];
      for (let bx = 48; bx < 920; bx += 44) {
        const idxB = Math.floor(bx / 44);
        const lit = Math.floor(time / 320 + idxB) % 2 === 0;
        ctx.fillStyle = bulbCols[idxB % bulbCols.length];
        ctx.globalAlpha = lit ? 0.95 : 0.4;
        ctx.beginPath();
        ctx.arc(bx, 14, lit ? 3.8 : 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    const langs = [
      { id: "en", label: "ENGLISH" },
      { id: "zh", label: "中文" },
      { id: "de", label: "DEUTSCH" }
    ];
    langs.forEach((lg, idx) => {
      const lx = 936 + idx * 104;
      const active = currentLang === lg.id;
      drawRoundedBox(ctx, lx, 19, 96, 40, 8, active ? "#16a34a" : "#0f172a", active ? "#fde047" : "#475569", 2);
      drawCrispText(ctx, lg.label, lx + 48, 44, {
        size: 14,
        align: "center",
        color: active ? "#ffffff" : "#cbd5e1",
        outline: null
      });
    });

    // 26 Swiss Canton Hero Tiles (4 cols × 7 rows, x: 20..884, y: 76..588)
    MYTHIC_HEROES.forEach((hero, idx) => {
      const rect = getHeroSelectTileRect(idx);
      const selected = idx === selIndex;
      const accentBorder = selected ? "#fde047" : (hero.flagDress && hero.flagDress.trim) || "#334155";
      drawRoundedBox(
        ctx,
        rect.x,
        rect.y,
        rect.w,
        rect.h,
        9,
        selected ? "#1e3a8a" : "#0f172a",
        accentBorder,
        selected ? 3 : 1.4
      );

      // Official Canton Coat-of-Arms Flag on Left of Tile!
      if (drawCantonFlag) {
        drawCantonFlag(ctx, hero.canton, rect.x + 8, rect.y + 8, 38);
      }
      // Canton 2-Letter Pill under Flag
      drawRoundedBox(ctx, rect.x + 10, rect.y + 49, 34, 15, 4, selected ? "#facc15" : "#1e293b", "#475569", 1);
      drawCrispText(ctx, hero.canton, rect.x + 27, rect.y + 60, {
        size: 10.5,
        align: "center",
        family: FONT_MONO,
        color: selected ? "#090d16" : "#e2e8f0",
        outline: null
      });

      // Hero Name + Canton Name + HP/MP
      const heroNameStr = locText(hero.name);
      const shortName = heroNameStr.length > 17 ? heroNameStr.slice(0, 16) + "…" : heroNameStr;
      drawCrispText(ctx, shortName, rect.x + 54, rect.y + 23, {
        size: shortName.length > 13 ? 12 : 13.5,
        color: selected ? "#fde047" : "#f8fafc",
        outline: null
      });
      const cantonLabel = locText(hero.cantonName);
      drawCrispText(ctx, `${cantonLabel}`, rect.x + 54, rect.y + 42, {
        size: 11,
        color: "#93c5fd",
        outline: null
      });
      const isRangedTile = hero.combatRange === "ranged";
      const rngTag = isRangedTile
        ? (currentLang === "zh" ? "远程" : currentLang === "de" ? "FERN" : "RNG")
        : (currentLang === "zh" ? "近战" : currentLang === "de" ? "NAH" : "MEL");
      drawCrispText(ctx, `HP ${hero.baseHp} • MP ${hero.baseMp}`, rect.x + 54, rect.y + 59, {
        size: 9.8,
        family: FONT_MONO,
        color: "#86efac",
        outline: null
      });
      drawRoundedBox(ctx, rect.x + rect.w - 44, rect.y + 48, 38, 15, 4, isRangedTile ? "#0c4a6e" : "#7f1d1d", isRangedTile ? "#38bdf8" : "#f97316", 1);
      drawCrispText(ctx, rngTag, rect.x + rect.w - 25, rect.y + 59, {
        size: 9.2,
        align: "center",
        family: FONT_MONO,
        color: isRangedTile ? "#7dd3fc" : "#fed7aa",
        outline: null
      });
    });

    // Bottom-Right 2-Tile Story RPG Preview Card (Slots 26-27: x: 456..884, y: 520..588)
    drawRoundedBox(ctx, 456, 520, 428, 68, 10, "#14263d", "#38bdf8", 1.8);
    const rpgCardTitle =
      currentLang === "zh"
        ? "🎭 全球城市开放世界 RPG：27 国专属剧情 • 任务成败改写命运！"
        : currentLang === "de"
        ? "🎭 GLOBALES OPEN-WORLD RPG: 27 LÄNDER-MISSIONEN • VERZWEIGTE STORY!"
        : "🎭 GLOBAL OPEN-WORLD RPG: 27 COUNTRY MISSIONS • SHAPE YOUR FATE!";
    const rpgCardSub =
      currentLang === "zh"
        ? "26 位世界英雄 × 104 技能 • 真实城市建筑高度与全网地铁/高铁 • 4 种结局"
        : currentLang === "de"
        ? "26 Welthelden × 104 Skills • Echte Stadtskylines & Metro-Netze • 4 Enden"
        : "26 World Heroes × 104 Skills • Real City Skylines & Metro Networks • 4 Endings";
    drawCrispText(ctx, rpgCardTitle, 670, 545, { size: 12.5, align: "center", color: "#fde047", outline: null });
    drawCrispText(ctx, rpgCardSub, 670, 570, { size: 11.5, align: "center", color: "#bae6fd", outline: null });

    // Right Detail Panel for Selected Canton Hero (x: 896..1260, y: 76..588)
    const selHero = MYTHIC_HEROES[selIndex] || MYTHIC_HEROES[0];
    const selRegion = HERO_FACTIONS.find((r) => r.id === selHero.race) || HERO_FACTIONS[0];
    drawRoundedBox(ctx, 896, 76, 364, 512, 14, "#0f172a", selRegion.border, 2.5);

    // Canton Flag + Name + Hometown Header
    if (drawCantonFlag) {
      drawCantonFlag(ctx, selHero.canton, 912, 88, 42);
    }
    drawCrispText(ctx, locText(selHero.name), 964, 108, { size: 19.5, color: "#fde047" });
    drawCrispText(
      ctx,
      `${locText(selHero.cantonName)} (${selHero.canton})  •  ${selHero.homeStation}`,
      964,
      128,
      { size: 11.5, color: "#93c5fd", outline: null }
    );
    const selIsRanged = selHero.combatRange === "ranged";
    const selRangeLabel = selIsRanged
      ? (currentLang === "zh"
          ? (selHero.projKind === "hero_arrow" ? "🏹 远程弓箭" : "✨ 远程法术")
          : currentLang === "de"
          ? (selHero.projKind === "hero_arrow" ? "🏹 FERNKAMPF (BOGEN)" : "✨ FERNKAMPF (MAGIE)")
          : (selHero.projKind === "hero_arrow" ? "🏹 RANGED (BOW)" : "✨ RANGED (MAGIC)"))
      : (currentLang === "zh" ? "⚔️ 近战" : currentLang === "de" ? "⚔️ NAHKAMPF" : "⚔️ MELEE");
    drawCrispText(ctx, `${locText(selHero.attr)}  •  ${selRangeLabel}`, 964, 144, {
      size: 10.8,
      color: selIsRanged ? "#7dd3fc" : "#86efac",
      outline: null
    });

    // Spotlight Pedestal & Animated Large Canton-Flag-Dressed Showcase Hero (strictly clipped below header!)
    const stagePhase = Math.floor(time / 900) % 3;
    const previewState = stagePhase === 0 ? "walk" : stagePhase === 1 ? "punch" : "idle";
    ctx.save();
    ctx.beginPath();
    ctx.rect(908, 152, 340, 122);
    ctx.clip();
    const spotGrad = ctx.createRadialGradient(1078, 228, 10, 1078, 228, 86);
    spotGrad.addColorStop(0, "rgba(56, 189, 248, 0.28)");
    spotGrad.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = spotGrad;
    ctx.fillRect(912, 152, 332, 122);
    ctx.fillStyle = "rgba(250, 204, 21, 0.22)";
    ctx.strokeStyle = selRegion.border || "#fde047";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(1078, 263, 56, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    drawFighter(
      ctx,
      {
        x: 1078,
        z: 263,
        y: 0,
        facing: -1,
        state: previewState,
        stateTimer: previewState === "punch" ? 8 : 0,
        attackMaxTimer: 15,
        comboStep: (Math.floor(time / 900) % 3) + 1,
        isPlayer: true,
        heroStyle: selHero.style,
        cantonCode: selHero.canton,
        flagDress: selHero.flagDress,
        shirt: selHero.shirt,
        pants: selHero.pants,
        skin: selHero.skin,
        hair: selHero.hair,
        accent: selHero.accent,
        scale: ["archmage", "farseer", "dk", "potm", "keeper", "cryptlord", "tauren"].includes(selHero.style) ? 0.96 : 1.06
      },
      0,
      time
    );
    ctx.restore();

    // List all 4 Canton Hero Skills in Current Language (zero title/badge overlap!)
    const fitText = (str, maxW, fontPx) => {
      ctx.font = `700 ${fontPx}px system-ui, -apple-system, sans-serif`;
      if (!ctx.measureText || ctx.measureText(str).width <= maxW) return str;
      let out = str;
      while (out.length > 4 && ctx.measureText(out + "…").width > maxW) {
        out = out.slice(0, -1);
      }
      return out + "…";
    };
    selHero.skills.forEach((sk, idx) => {
      const sy = 278 + idx * 74;
      drawRoundedBox(ctx, 912, sy, 332, 66, 8, "#162033", sk.color, 2);
      const lvTag = sk.slot === 4 ? "[4•ULT]" : `[${sk.slot}•L${sk.unlockLv}]`;
      const fullTitle = `${lvTag} ${locText(sk.name)}`;
      const cdTicksVal = computeSkillCooldownTicks(sk, idx);
      const cdDisplay =
        cdTicksVal >= 3600 && cdTicksVal % 3600 === 0
          ? `${cdTicksVal / 3600}m`
          : `${Math.round(cdTicksVal / 60)}s`;
      const rightBadge = sk.isPassive
        ? t("hudPassiveAuto")
        : `${computeSkillMpCost(sk, Math.max(1, sk.unlockLv || 1))}MP•${cdDisplay}`;
      drawCrispText(ctx, fitText(fullTitle, 212, 12.5), 922, sy + 24, {
        size: 12.5,
        color: "#fde047",
        outline: null
      });
      drawCrispText(ctx, rightBadge, 1234, sy + 24, {
        size: 10.5,
        align: "right",
        family: FONT_MONO,
        color: sk.isPassive ? "#4ade80" : "#38bdf8",
        outline: null
      });
      const rawDesc = locText(sk.desc);
      drawCrispText(ctx, fitText(rawDesc, 310, 10.5), 922, sy + 48, {
        size: 10.5,
        color: "#e2e8f0",
        outline: null
      });
    });

    // Bottom Random Canton Button + Confirm Next Step Bar
    drawRoundedBox(ctx, 20, 600, 236, 52, 12, "#1d4ed8", "#fde047", 2.5);
    drawCrispText(ctx, t("heroRandomBtn"), 138, 632, {
      size: 15.5,
      align: "center",
      color: "#fde047"
    });
    drawRoundedBox(ctx, 268, 600, W - 288, 52, 12, "#16a34a", "#ffffff", 2.5);
    drawCrispText(ctx, t("heroSelectHint"), 268 + (W - 288) / 2, 632, {
      size: 15.5,
      align: "center",
      color: "#ffffff"
    });
  }

  // --- 27 PLAYABLE START CITIES WORLDWIDE (26 COUNTRIES + HONG KONG SAR • RANDOM HERO AT LAUNCH!) ---
  const START_CITIES = [
    // Row 1: Flagship Multi-District Open Worlds & Asia Hubs
    { id: "zurich", zoneId: 0, country: "CH", isSwiss: true, regionTag: "SWITZERLAND", accent: "#dc2626",
      name: { en: "Zürich", zh: "苏黎世", de: "Zürich" },
      sub: { en: "Zürich HB • VBZ • SBB", zh: "苏黎世总站 • 利马特河", de: "Zürich HB • VBZ • SBB" },
      desc: { en: "91-Hub Unified Switzerland Map — SBB Rail, VBZ Trams, Limmat & Alps!", zh: "91枢纽全瑞士大地图 —— SBB国铁、VBZ电车、苏黎世湖与雪山！", de: "Gesamte Schweiz-Karte — SBB, VBZ Tram, Limmat & Alpen!" } },
    { id: "shanghai", zoneId: 24, shDistrictId: "lujiazui", country: "CN", isSwiss: false, regionTag: "CHINA • 11 DISTRICTS", accent: "#0284c7",
      name: { en: "Shanghai", zh: "上海", de: "Shanghai" },
      sub: { en: "632m Tower • Metro 1-18 • Maglev", zh: "632m上海中心 • 地铁1-18 • 磁浮", de: "632m Tower • Metro 1-18 • Maglev" },
      desc: { en: "11 Real Districts • Outer/Middle/Inner Rings (外/中/内环) • Maglev 431 & Metro 1–18!", zh: "11大实景城区 • 外环/中环/内环高架 • 磁浮431与地铁1-18号线全网！", de: "11 Bezirke • Außen-/Mittel-/Innenring • Maglev 431 & Metro 1–18!" } },
    { id: "hongkong", zoneId: 125, country: "HK", isSwiss: false, regionTag: "HONG KONG • MTR", accent: "#de2910",
      name: { en: "Hong Kong", zh: "香港", de: "Hongkong" },
      sub: { en: "Victoria Harbour • MTR 10 Lines", zh: "维多利亚港 • 港铁全线 • 叮叮车", de: "Victoria Harbour • MTR 10 Linien" },
      desc: { en: "Central, Tsim Sha Tsui, Mong Kok, Victoria Peak & ALL 10 MTR Rail Lines + Ding Ding Tram!", zh: "中环、尖沙咀、旺角、太平山与维港 —— 港铁10大线路、机场快线与叮叮车！", de: "Central, Kowloon, Victoria Peak & alle 10 MTR-Linien + Ding-Ding-Tram!" } },
    { id: "sf_bay", zoneId: 132, country: "US", isSwiss: false, regionTag: "USA • BAY AREA", accent: "#ea580c",
      name: { en: "San Francisco", zh: "旧金山", de: "San Francisco" },
      sub: { en: "Golden Gate • Silicon Valley", zh: "金门大桥 • 硅谷湾区", de: "Golden Gate • Silicon Valley" },
      desc: { en: "Unified SF Bay Area & Silicon Valley — Golden Gate, SFO, US-101, Caltrain & Waymo!", zh: "旧金山湾区与硅谷全图 —— 金门大桥、SFO、101高速、Caltrain与Waymo！", de: "SF Bay Area & Silicon Valley — Golden Gate, SFO, US-101 & Waymo!" } },

    // Row 2: North America & Asia-Pacific
    { id: "toronto", zoneId: 37, country: "CA", isSwiss: false, regionTag: "CANADA", accent: "#dc2626",
      name: { en: "Toronto", zh: "多伦多", de: "Toronto" },
      sub: { en: "CN Tower • TTC Subway & Streetcar", zh: "CN塔 • TTC地铁与街车", de: "CN Tower • TTC U-Bahn & Tram" },
      desc: { en: "CN Tower, Gardiner Expressway, TTC Subway Lines 1–6, Streetcars & VIA Rail!", zh: "加拿大国家电视塔、加德纳高架、TTC地铁全线、街车与VIA铁路！", de: "CN Tower, Gardiner Expressway, TTC Linien 1–6 & VIA Rail!" } },
    { id: "tokyo", zoneId: 26, country: "JP", isSwiss: false, regionTag: "JAPAN", accent: "#ec4899",
      name: { en: "Tokyo", zh: "东京", de: "Tokio" },
      sub: { en: "Tokyo Tower • Shibuya • JR", zh: "东京塔 • 涩谷 • 山手线", de: "Tokyo Tower • Shibuya • JR" },
      desc: { en: "Tokyo Tower, Marunouchi JR Station, Shuto Expressway & Neon Shibuya Streets!", zh: "东京塔、东京站丸之内红砖站房、首都高速与涩谷霓虹街景！", de: "Tokyo Tower, JR Bahnhof, Shuto-Autobahn & Shibuya!" } },
    { id: "seoul", zoneId: 39, country: "KR", isSwiss: false, regionTag: "SOUTH KOREA", accent: "#0ea5e9",
      name: { en: "Seoul", zh: "首尔", de: "Seoul" },
      sub: { en: "N Seoul Tower • Gangnam", zh: "南山塔 • 江南地铁", de: "N Seoul Tower • Gangnam" },
      desc: { en: "Namsan N Seoul Tower, Han River Bridges, Gangnam Glass Towers & Seoul Metro!", zh: "N首尔塔、汉江大桥、江南摩天楼与首尔地铁！", de: "N Seoul Tower, Han-Fluss, Gangnam & Seoul Metro!" } },
    { id: "singapore", zoneId: 25, country: "SG", isSwiss: false, regionTag: "SINGAPORE", accent: "#15803d",
      name: { en: "Singapore", zh: "新加坡", de: "Singapur" },
      sub: { en: "Marina Bay Sands • MRT", zh: "滨海湾金沙 • 新加坡地铁", de: "Marina Bay Sands • MRT" },
      desc: { en: "Marina Bay Sands SkyPark, Tropical Palms, MRT Express & Hawker Centre!", zh: "滨海湾金沙空中花园、热带棕榈、新加坡MRT与美食中心！", de: "Marina Bay Sands, Palmen, MRT & Hawker Centre!" } },
    { id: "sydney", zoneId: 27, country: "AU", isSwiss: false, regionTag: "AUSTRALIA", accent: "#0284c7",
      name: { en: "Sydney", zh: "悉尼", de: "Sydney" },
      sub: { en: "Opera House • Harbour", zh: "悉尼歌剧院 • 港湾", de: "Opernhaus • Hafen" },
      desc: { en: "Sydney Opera House Sails on Sydney Harbour, Harbour Bridge & Light Rail!", zh: "悉尼歌剧院白帆、悉尼港湾与轻轨电车！", de: "Sydney Opera House, Hafenbrücke & Stadtbahn!" } },

    // Row 3: New Zealand, Middle East & Western Europe
    { id: "auckland", zoneId: 126, country: "NZ", isSwiss: false, regionTag: "NEW ZEALAND", accent: "#0369a1",
      name: { en: "Auckland", zh: "奥克兰", de: "Auckland" },
      sub: { en: "Sky Tower • Waitematā", zh: "天空塔 • 帆船之都", de: "Sky Tower • Hafen" },
      desc: { en: "328m Sky Tower, Waitematā Harbour Ferries & Auckland Waterfront!", zh: "328米奥克兰天空塔、怀特玛塔海港渡轮与帆船之都！", de: "328m Sky Tower, Waitematā-Fähren & Hafenfront!" } },
    { id: "dubai", zoneId: 130, country: "AE", isSwiss: false, regionTag: "UAE", accent: "#d97706",
      name: { en: "Dubai", zh: "迪拜", de: "Dubai" },
      sub: { en: "Burj Khalifa • Dubai Metro", zh: "哈利法塔 • 迪拜地铁", de: "Burj Khalifa • Metro" },
      desc: { en: "828m Burj Khalifa Spire, Sheikh Zayed Elevated Highway & Driverless Dubai Metro!", zh: "828米哈利法塔、谢赫扎耶德高架高速与迪拜无人地铁！", de: "828m Burj Khalifa, Sheikh Zayed Highway & Dubai Metro!" } },
    { id: "london", zoneId: 36, country: "GB", isSwiss: false, regionTag: "UNITED KINGDOM", accent: "#b91c1c",
      name: { en: "London", zh: "伦敦", de: "London" },
      sub: { en: "Big Ben • Tube • Red Bus", zh: "大本钟 • 伦敦地铁 • 红巴士", de: "Big Ben • Tube • Bus" },
      desc: { en: "Big Ben Clock Tower, St Pancras Tube Roundel, Thames & Double-Decker Buses!", zh: "大本钟、圣潘克拉斯红砖站、泰晤士河与红色双层巴士！", de: "Big Ben, St Pancras Underground, Themse & Doppeldecker!" } },
    { id: "paris", zoneId: 21, country: "FR", isSwiss: false, regionTag: "FRANCE", accent: "#1d4ed8",
      name: { en: "Paris", zh: "巴黎", de: "Paris" },
      sub: { en: "Tour Eiffel • Métro • TGV", zh: "埃菲尔铁塔 • 巴黎地铁", de: "Eiffelturm • Métro • TGV" },
      desc: { en: "Eiffel Tower, Haussmann Boulevards, River Seine, Art-Nouveau Métro & TGV!", zh: "埃菲尔铁塔、奥斯曼林荫大道、塞纳河、巴黎地铁与TGV！", de: "Eiffelturm, Seine, Haussmann-Boulevards, Métro & TGV!" } },

    // Row 4: Central & Southern Europe
    { id: "munich", zoneId: 35, country: "DE", isSwiss: false, regionTag: "GERMANY", accent: "#0284c7",
      name: { en: "Munich", zh: "慕尼黑", de: "München" },
      sub: { en: "Frauenkirche • MVG • ICE", zh: "圣母教堂 • 巴伐利亚", de: "Frauenkirche • MVG • ICE" },
      desc: { en: "Twin-Domed Frauenkirche, Bavarian Beer Hall, MVG Tram & DB ICE Express!", zh: "慕尼黑圣母教堂双圆顶、巴伐利亚电车与德国ICE高铁！", de: "Frauenkirche, Marienplatz, MVG-Tram & DB ICE!" } },
    { id: "vienna", zoneId: 123, country: "AT", isSwiss: false, regionTag: "AUSTRIA", accent: "#b91c1c",
      name: { en: "Vienna", zh: "维也纳", de: "Wien" },
      sub: { en: "Stephansdom • ÖBB Railjet", zh: "圣斯蒂芬大教堂 • 红电车", de: "Stephansdom • Railjet" },
      desc: { en: "Gothic Stephansdom Spire, Ringstraße Trams & ÖBB Railjet Express!", zh: "哥特式圣斯蒂芬大教堂尖塔、环城电车与奥地利Railjet高铁！", de: "Stephansdom, Wiener Ringstraßen-Tram & ÖBB Railjet!" } },
    { id: "rome", zoneId: 111, country: "IT", isSwiss: false, regionTag: "ITALY", accent: "#c2410c",
      name: { en: "Rome", zh: "罗马", de: "Rom" },
      sub: { en: "Colosseum • Tiber • Termini", zh: "罗马斗兽场 • 提伯河", de: "Kolosseum • Rom Termini" },
      desc: { en: "Ancient Roman Colosseum, Ochre Palazzos, Frecciarossa HSR & Tiber River!", zh: "古罗马斗兽场、暖黄古典宫殿与意大利红箭高铁！", de: "Kolosseum, Palazzi, Tiber & Frecciarossa-Hochgeschwindigkeitszug!" } },
    { id: "barcelona", zoneId: 115, country: "ES", isSwiss: false, regionTag: "SPAIN", accent: "#ea580c",
      name: { en: "Barcelona", zh: "巴塞罗那", de: "Barcelona" },
      sub: { en: "Sagrada Família • TMB", zh: "圣家堂 • 地中海风情", de: "Sagrada Família • TMB" },
      desc: { en: "Gaudí's Sagrada Família Spires, Mediterranean Palms & Barcelona Metro!", zh: "高迪圣家堂尖塔、地中海棕榈大道与巴塞罗那地铁！", de: "Gaudís Sagrada Família, Palmen & Barcelona Metro!" } },

    // Row 5: Iberia, Benelux & Ireland
    { id: "lisbon", zoneId: 116, country: "PT", isSwiss: false, regionTag: "PORTUGAL", accent: "#15803d",
      name: { en: "Lisbon", zh: "里斯本", de: "Lissabon" },
      sub: { en: "Belém Tower • Tram 28", zh: "贝伦塔 • 28路黄电车", de: "Torre de Belém • Tram 28" },
      desc: { en: "Torre de Belém on the Tagus River, Terracotta Hills & Yellow Tram 28!", zh: "特茹河畔贝伦塔、红瓦山城与经典28路复古黄电车！", de: "Torre de Belém am Tejo & legendäre gelbe Tram 28!" } },
    { id: "amsterdam", zoneId: 127, country: "NL", isSwiss: false, regionTag: "NETHERLANDS", accent: "#ea580c",
      name: { en: "Amsterdam", zh: "阿姆斯特丹", de: "Amsterdam" },
      sub: { en: "Canals • Fietspad • GVB", zh: "运河山形墙 • 自行车道", de: "Grachten • Fietspad • GVB" },
      desc: { en: "Herengracht Canal Houses, Brick-Red Dutch Fietspad Bike Lanes & GVB Trams!", zh: "绅士运河山形墙建筑、经典砖红自行车道与GVB电车！", de: "Grachtenhäuser, rote Radwege (Fietspad) & GVB-Tram!" } },
    { id: "brussels", zoneId: 129, country: "BE", isSwiss: false, regionTag: "BELGIUM", accent: "#ca8a04",
      name: { en: "Brussels", zh: "布鲁塞尔", de: "Brüssel" },
      sub: { en: "Atomium • STIB Tram", zh: "原子球塔 • STIB电车", de: "Atomium • STIB Tram" },
      desc: { en: "Chrome Atomium Spheres, Grand-Place Guildhalls & Eurostar/Thalys Hub!", zh: "银色原子球塔、大广场行会建筑与欧洲之星枢纽！", de: "Atomium, Grand-Place & Eurostar/Thalys-Knotenpunkt!" } },
    { id: "luxembourg", zoneId: 128, country: "LU", isSwiss: false, regionTag: "LUXEMBOURG", accent: "#0ea5e9",
      name: { en: "Luxembourg", zh: "卢森堡", de: "Luxemburg" },
      sub: { en: "Adolphe Bridge • Free Tram", zh: "阿道夫桥 • 免费电车", de: "Adolphe-Brücke • Gratis-Tram" },
      desc: { en: "Pont Adolphe Stone Arches, Fortress Gorge & Nationwide Free Public Transit!", zh: "阿道夫石拱大桥、古堡峡谷与全国免费电车！", de: "Adolphe-Brücke, Bock-Kasematten & kostenloser ÖPNV!" } },

    // Row 6: Ireland & Nordic Capitals
    { id: "dublin", zoneId: 121, country: "IE", isSwiss: false, regionTag: "IRELAND", accent: "#16a34a",
      name: { en: "Dublin", zh: "都柏林", de: "Dublin" },
      sub: { en: "The Spire • Luas Tram", zh: "都柏林尖塔 • Luas轻轨", de: "The Spire • Luas Tram" },
      desc: { en: "O'Connell Street Spire, Georgian Brick Streets & Emerald Luas Light Rail!", zh: "奥康奈尔街银色尖塔、乔治亚红砖街区与Luas轻轨！", de: "The Spire, Georgianische Straßen & Luas-Stadtbahn!" } },
    { id: "oslo", zoneId: 117, country: "NO", isSwiss: false, regionTag: "NORWAY", accent: "#b91c1c",
      name: { en: "Oslo", zh: "奥斯陆", de: "Oslo" },
      sub: { en: "Opera House • Oslofjord", zh: "歌剧院 • 奥斯陆峡湾", de: "Opernhaus • Oslofjord" },
      desc: { en: "White Marble Oslo Opera House on the Fjord & Blue Trikk Trams!", zh: "峡湾白色大理石奥斯陆歌剧院与北欧蓝电车！", de: "Weißes Opernhaus am Oslofjord & blaue Trikk-Tram!" } },
    { id: "stockholm", zoneId: 118, country: "SE", isSwiss: false, regionTag: "SWEDEN", accent: "#0284c7",
      name: { en: "Stockholm", zh: "斯德哥尔摩", de: "Stockholm" },
      sub: { en: "City Hall • Archipelago", zh: "市政厅 • 北欧群岛水城", de: "Stadshuset • Schären" },
      desc: { en: "Golden Three-Crowns City Hall, Gamla Stan Islands & Tunnelbana Metro!", zh: "三王冠市政厅、老城群岛运河与斯德哥尔摩地铁！", de: "Stadshuset, Gamla Stan Inseln & Tunnelbana U-Bahn!" } },
    { id: "copenhagen", zoneId: 119, country: "DK", isSwiss: false, regionTag: "DENMARK", accent: "#dc2626",
      name: { en: "Copenhagen", zh: "哥本哈根", de: "Kopenhagen" },
      sub: { en: "Nyhavn • Cycle Superhwy", zh: "新港彩色屋 • 自行车之都", de: "Nyhavn • Radwege" },
      desc: { en: "Colorful Nyhavn Harbour Gables, Nordic Bike Superhighways & Driverless Metro!", zh: "新港彩色山形墙港口、北欧自行车高速道与无人地铁！", de: "Bunte Nyhavn-Giebel, Radschnellwege & Metro!" } },

    // Row 7: Finland & Iceland (26 Countries Total — Strictly 1 City Per Country!)
    { id: "helsinki", zoneId: 122, country: "FI", isSwiss: false, regionTag: "FINLAND", accent: "#1d4ed8",
      name: { en: "Helsinki", zh: "赫尔辛基", de: "Helsinki" },
      sub: { en: "White Cathedral • HSL", zh: "白色大教堂 • 绿黄电车", de: "Dom von Helsinki • HSL" },
      desc: { en: "Neoclassical White Cathedral, Baltic Harbour Ferries & Green HSL Trams!", zh: "新古典主义白色大教堂、波罗的海渡轮与HSL绿电车！", de: "Weißer Dom, Ostsee-Fähren & grüne HSL-Tram!" } },
    { id: "reykjavik", zoneId: 120, country: "IS", isSwiss: false, regionTag: "ICELAND", accent: "#0ea5e9",
      name: { en: "Reykjavík", zh: "雷克雅未克", de: "Reykjavík" },
      sub: { en: "Hallgrímskirkja • Atlantic", zh: "哈尔格林姆教堂 • 北大西洋", de: "Hallgrímskirkja • Atlantik" },
      desc: { en: "Basalt-Column Hallgrímskirkja Spire, North Atlantic Coast & Arctic Skies!", zh: "玄武岩管风琴大教堂、北大西洋海岸与极光天际！", de: "Hallgrímskirkja, Nordatlantik-Küste & Nordlichter!" } }
  ];

  function getCitySelectTileRect(idx) {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    return {
      x: 20 + col * 218,
      y: 76 + row * 74,
      w: 210,
      h: 68
    };
  }

  // --- START CITY SELECTION SCREEN (28 WORLD & SWISS CITIES • RANDOM HERO AUTO-ASSIGNED AT LAUNCH!) ---
  function drawCitySelectScreen(ctx, selIndex, time) {
    const W = 1280;
    const H = 720;
    const { drawRoundedBox, drawCrispText, drawFighter, drawCantonFlag, drawCountryFlag, FONT_MONO } = window.ZCR;

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#050811");
    grad.addColorStop(0.5, "#0f172a");
    grad.addColorStop(1, "#090d16");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const holOn = isHolidayMode();
    if (holOn) {
      ctx.save();
      for (let i = 0; i < 34; i++) {
        const sx = ((i * 97 + Math.sin(time * 0.002 + i) * 24 + 5000) % (W + 40)) - 20;
        const sy = ((i * 59 + Math.floor(time * (0.045 + (i % 3) * 0.02))) % (H + 20)) - 10;
        ctx.fillStyle = i % 3 === 0 ? "rgba(254, 240, 138, 0.55)" : "rgba(255, 255, 255, 0.55)";
        ctx.beginPath();
        ctx.arc(sx, sy, i % 3 === 0 ? 2.6 : 2.0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Header + Global City Ransom Emblem + Language Switcher Pills (EN / 中文 / DE)
    drawRoundedBox(ctx, 20, 12, W - 40, 54, 12, holOn ? "#14532d" : "#1e293b", "#facc15", 2.5);
    if (window.ZCR && window.ZCR.drawGlobalCityLogo) {
      window.ZCR.drawGlobalCityLogo(ctx, 32, 19, 40, time);
      drawCrispText(ctx, t("citySelectTitle"), 84, 46, { size: 19.5, color: "#fde047" });
    } else {
      drawCrispText(ctx, `🌍 ${t("citySelectTitle")}`, 40, 46, { size: 19.5, color: "#fde047" });
    }
    const langs = [
      { id: "en", label: "ENGLISH" },
      { id: "zh", label: "中文" },
      { id: "de", label: "DEUTSCH" }
    ];
    langs.forEach((lg, idx) => {
      const lx = 936 + idx * 104;
      const active = currentLang === lg.id;
      drawRoundedBox(ctx, lx, 19, 96, 40, 8, active ? "#16a34a" : "#0f172a", active ? "#fde047" : "#475569", 2);
      drawCrispText(ctx, lg.label, lx + 48, 44, {
        size: 14, align: "center", color: active ? "#ffffff" : "#cbd5e1", outline: null
      });
    });

    // 28 Start City Tiles (4 cols × 7 rows, x: 20..884, y: 76..588)
    const clampedSel = Math.max(0, Math.min(START_CITIES.length - 1, selIndex || 0));
    START_CITIES.forEach((city, idx) => {
      const rect = getCitySelectTileRect(idx);
      const selected = idx === clampedSel;
      drawRoundedBox(
        ctx,
        rect.x,
        rect.y,
        rect.w,
        rect.h,
        9,
        selected ? "#1e3a8a" : "#0f172a",
        selected ? "#fde047" : city.accent || "#334155",
        selected ? 3 : 1.4
      );
      if (city.canton && drawCantonFlag) {
        drawCantonFlag(ctx, city.canton, rect.x + 8, rect.y + 8, 30);
      } else if (drawCountryFlag) {
        drawCountryFlag(ctx, city.country || "CH", rect.x + 8, rect.y + 9, 30);
      }
      const cCode = city.canton || city.country || "CH";
      drawRoundedBox(ctx, rect.x + 8, rect.y + 47, 30, 14, 4, selected ? "#facc15" : "#1e293b", "#475569", 1);
      drawCrispText(ctx, cCode, rect.x + 23, rect.y + 57.5, {
        size: 9.5, align: "center", family: FONT_MONO, color: selected ? "#090d16" : "#e2e8f0", outline: null
      });
      const cName = locText(city.name);
      drawCrispText(ctx, cName.length > 16 ? cName.slice(0, 15) + "…" : cName, rect.x + 48, rect.y + 24, {
        size: cName.length > 12 ? 12.2 : 13.8, color: selected ? "#fde047" : "#f8fafc", outline: null
      });
      const cSub = locText(city.sub);
      drawCrispText(ctx, cSub.length > 18 ? cSub.slice(0, 17) + "…" : cSub, rect.x + 48, rect.y + 42, {
        size: 9.8, color: "#93c5fd", outline: null
      });
      const rTag = String(city.regionTag || "");
      drawCrispText(ctx, rTag.length > 21 ? rTag.slice(0, 20) + "…" : rTag, rect.x + 48, rect.y + 58, {
        size: 8.6, family: FONT_MONO, color: "#86efac", outline: null
      });
    });

    // Right Showcase Panel (x: 896..1260, y: 76..588) — Selected Start City + Animated Random Hero Card!
    const selCity = START_CITIES[clampedSel] || START_CITIES[0];
    drawRoundedBox(ctx, 896, 76, 364, 512, 12, "#0b1220", "#facc15", 2.5);
    if (selCity.canton && drawCantonFlag) {
      drawCantonFlag(ctx, selCity.canton, 914, 94, 48);
    } else if (drawCountryFlag) {
      drawCountryFlag(ctx, selCity.country || "CH", 914, 96, 48);
    }
    drawCrispText(ctx, locText(selCity.name), 974, 122, { size: 22, color: "#fde047" });
    drawCrispText(ctx, selCity.regionTag, 974, 144, { size: 11.5, family: FONT_MONO, color: "#38bdf8", outline: null });

    drawRoundedBox(ctx, 912, 160, 332, 92, 9, "#111b2e", selCity.accent || "#38bdf8", 1.8);
    drawCrispText(ctx, locText(selCity.sub), 926, 184, { size: 13.5, color: "#fef08a", outline: null });
    const descStr = locText(selCity.desc);
    const wrapMid = Math.ceil(descStr.length / 2);
    const splitAt = descStr.indexOf(" ", Math.max(12, wrapMid - 6));
    if (descStr.length > 32 && splitAt > 0 && splitAt < descStr.length - 4) {
      drawCrispText(ctx, descStr.slice(0, splitAt), 926, 208, { size: 11.2, color: "#e2e8f0", outline: null });
      drawCrispText(ctx, descStr.slice(splitAt + 1), 926, 228, { size: 11.2, color: "#e2e8f0", outline: null });
    } else if (descStr.length > 22) {
      drawCrispText(ctx, descStr.slice(0, 22), 926, 208, { size: 11.2, color: "#e2e8f0", outline: null });
      drawCrispText(ctx, descStr.slice(22, 46), 926, 228, { size: 11.2, color: "#e2e8f0", outline: null });
    } else {
      drawCrispText(ctx, descStr, 926, 212, { size: 11.5, color: "#e2e8f0", outline: null });
    }

    // Animated Random Hero Assignment Preview Card!
    drawRoundedBox(ctx, 912, 266, 332, 306, 10, "#101a2d", "#4ade80", 2.0);
    drawCrispText(ctx, t("cityRandomHeroLabel"), 1078, 294, { size: 14.5, align: "center", color: "#4ade80", outline: null });
    drawCrispText(ctx, t("cityRandomHeroSub"), 1078, 314, { size: 11.2, align: "center", color: "#cbd5e1", outline: null });

    const rollingHero = MYTHIC_HEROES[Math.floor((time || 0) / 700) % MYTHIC_HEROES.length];
    if (drawFighter && rollingHero) {
      drawFighter(
        ctx,
        {
          x: 1078,
          z: 506,
          y: 0,
          facing: 1,
          state: Math.floor((time || 0) / 480) % 2 === 0 ? "punch" : "walk",
          isPlayer: true,
          heroStyle: rollingHero.style,
          shirt: rollingHero.shirt,
          pants: rollingHero.pants,
          skin: rollingHero.skin,
          hair: rollingHero.hair,
          accent: rollingHero.accent,
          scale: 1.28
        },
        0,
        time || 0
      );
      drawCrispText(ctx, `🎲 ${locText(rollingHero.name)}`, 1078, 542, {
        size: 14.5, align: "center", color: "#fde047", outline: null
      });
      drawCrispText(ctx, `HP ${rollingHero.baseHp} • MP ${rollingHero.baseMp} • ${rollingHero.combatRange === "ranged" ? "RANGED" : "MELEE"}`, 1078, 563, {
        size: 10.5, align: "center", family: FONT_MONO, color: "#86efac", outline: null
      });
    }

    // Bottom Random City Button + Launch Start City Bar
    drawRoundedBox(ctx, 20, 600, 236, 52, 12, "#1d4ed8", "#fde047", 2.5);
    drawCrispText(ctx, t("cityRandomBtn"), 138, 632, {
      size: 15.5, align: "center", color: "#fde047"
    });
    drawRoundedBox(ctx, 268, 600, W - 288, 52, 12, "#16a34a", "#ffffff", 2.5);
    drawCrispText(ctx, t("citySelectHint"), 268 + (W - 288) / 2, 632, {
      size: 15.0, align: "center", color: "#ffffff"
    });
  }

  // --- LEVEL-SCALED SKILL MP COST & LONG SKILL-4 ULTIMATE COOLDOWN + AUTO-REVIVE / GAME OVER ---
  function computeSkillMpCost(sk, playerLevel = 1) {
    if (!sk || sk.isPassive || sk.mpCost === 0) return 0;
    const lvAbove = Math.max(0, (playerLevel || 1) - 1);
    return Math.round(sk.mpCost * (1 + lvAbove * 0.18));
  }

  function computeSkillCooldownTicks(sk, slotIdx = 0) {
    if (!sk || sk.isPassive) return 0;
    // Skill 4 (Lv.6 Major Ultimate) has an exact 3-minute (180s = 10800 ticks) cooldown!
    if (sk.slot === 4 || slotIdx === 3) {
      return 10800;
    }
    return sk.cdTicks || 180;
  }

  function computeAltarReviveCost(level) {
    const lv = Math.max(1, level || 1);
    const raw = 50 + (lv - 1) * 65 + Math.pow(lv - 1, 2) * 18;
    return Math.round(raw / 5) * 5;
  }

  function drawGameOverScreen(ctx, player, gameOverInfo, time) {
    const W = 1280;
    const H = 720;
    const { drawRoundedBox, drawCrispText, drawFighter, FONT_MONO } = window.ZCR;
    const lv = (player && player.level) || 1;
    const cost = (gameOverInfo && gameOverInfo.neededCost) || computeAltarReviveCost(lv);
    const chf = player ? player.chf : 0;
    const cantonsDone = (gameOverInfo && gameOverInfo.cantonsDone) || 0;
    const heroName = player && player.heroNameObj ? locText(player.heroNameObj) : (player && player.name) || "Hero";

    ctx.fillStyle = "rgba(6, 4, 10, 0.94)";
    ctx.fillRect(0, 0, W, H);

    drawRoundedBox(ctx, 150, 62, W - 300, H - 124, 18, "#0f172a", "#ef4444", 3.5);
    drawRoundedBox(ctx, 154, 66, W - 308, 82, 14, "#7f1d1d");

    drawCrispText(ctx, t("gameOverTitle"), W / 2, 104, { size: 26, align: "center", color: "#fde047" });
    drawCrispText(ctx, t("gameOverSub", { lv }), W / 2, 134, { size: 14.5, align: "center", color: "#fecaca", outline: null });

    // Fallen Hero Pedestal
    ctx.fillStyle = "rgba(239, 68, 68, 0.22)";
    ctx.beginPath();
    ctx.ellipse(640, 276, 92, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    drawRoundedBox(ctx, 555, 268, 170, 20, 6, "#334155", "#ef4444", 2);

    if (player && drawFighter) {
      drawFighter(
        ctx,
        {
          x: 640,
          z: 270,
          y: 0,
          facing: 1,
          state: "down",
          isPlayer: true,
          heroStyle: player.heroStyle,
          cantonCode: player.cantonCode,
          flagDress: player.flagDress,
          shirt: player.shirt,
          pants: player.pants,
          skin: player.skin,
          hair: player.hair,
          accent: player.accent,
          scale: 1.25
        },
        0,
        time
      );
    }

    drawCrispText(ctx, t("altarHeroLine", { hero: heroName, lv }), 640, 326, {
      size: 21,
      align: "center",
      color: "#fca5a5"
    });

    const activeZ = window.ZCR && window.ZCR.getActiveZone ? window.ZCR.getActiveZone() : null;
    const fmtM = (v) => (window.ZCR && window.ZCR.formatLocalMoney ? window.ZCR.formatLocalMoney(v, activeZ) : `CHF ${v}`);
    drawRoundedBox(ctx, 240, 352, W - 480, 142, 12, "#162033", "#ef4444", 2.5);
    drawCrispText(ctx, t("altarCostLine", { cost: fmtM(cost) }), 640, 392, {
      size: 22,
      align: "center",
      family: FONT_MONO,
      color: "#fde047"
    });
    drawCrispText(ctx, t("altarWalletLine", { chf: fmtM(chf) }), 640, 428, {
      size: 19,
      align: "center",
      family: FONT_MONO,
      color: "#f87171"
    });
    drawCrispText(ctx, t("gameOverCantonsLine", { done: cantonsDone }), 640, 468, {
      size: 17,
      align: "center",
      family: FONT_MONO,
      color: "#93c5fd"
    });

    drawRoundedBox(ctx, 230, 534, W - 460, 64, 12, "#dc2626", "#ffffff", 2.5);
    drawCrispText(ctx, t("gameOverRestartBtn"), 640, 573, {
      size: 18.5,
      align: "center",
      color: "#ffffff"
    });
  }

  function drawAltarReviveScreen(ctx, player, altarState, time) {
    const W = 1280;
    const H = 720;
    const { drawRoundedBox, drawCrispText, drawFighter, FONT_MONO } = window.ZCR;
    const cost = computeAltarReviveCost(player.level);
    const canAfford = player.chf >= cost;
    const heroName = player.heroNameObj ? locText(player.heroNameObj) : player.name;

    ctx.fillStyle = "rgba(5, 8, 16, 0.92)";
    ctx.fillRect(0, 0, W, H);

    drawRoundedBox(ctx, 150, 58, W - 300, H - 116, 18, "#0f172a", "#facc15", 3.5);
    drawRoundedBox(ctx, 154, 62, W - 308, 78, 14, "#7f1d1d");

    drawCrispText(ctx, t("altarTitle"), W / 2, 98, { size: 25, align: "center", color: "#fde047" });
    drawCrispText(ctx, t("altarSub"), W / 2, 126, { size: 14, align: "center", color: "#fecaca", outline: null });

    // Golden Altar Pedestal + Fallen / Ghostly Hero Preview
    const glow = 0.25 + Math.abs(Math.sin(time * 0.004)) * 0.22;
    ctx.fillStyle = `rgba(250, 204, 21, ${glow})`;
    ctx.beginPath();
    ctx.ellipse(640, 276, 86, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    drawRoundedBox(ctx, 560, 268, 160, 22, 6, "#475569", "#fde047", 2);

    ctx.save();
    ctx.globalAlpha = 0.72;
    drawFighter(
      ctx,
      {
        x: 640,
        z: 270,
        y: 0,
        facing: 1,
        state: "idle",
        isPlayer: true,
        heroStyle: player.heroStyle,
        cantonCode: player.cantonCode,
        flagDress: player.flagDress,
        shirt: player.shirt,
        pants: player.pants,
        skin: player.skin,
        hair: player.hair,
        accent: player.accent,
        scale: 1.25
      },
      0,
      time
    );
    ctx.restore();

    drawCrispText(ctx, t("altarHeroLine", { hero: heroName, lv: player.level }), 640, 322, {
      size: 21,
      align: "center",
      color: "#38bdf8"
    });

    // Level-Scaled Fee Table Preview (in Active Local Currency!)
    const activeZ = window.ZCR && window.ZCR.getActiveZone ? window.ZCR.getActiveZone() : null;
    const fmtM = (v) => (window.ZCR && window.ZCR.formatLocalMoney ? window.ZCR.formatLocalMoney(v, activeZ, { compact: true }) : `CHF ${v}`);
    drawCrispText(
      ctx,
      `Lv.1: ${fmtM(50)}  •  Lv.2: ${fmtM(135)}  •  Lv.3: ${fmtM(250)}  •  Lv.4: ${fmtM(405)}  •  Lv.5: ${fmtM(600)}  •  Lv.6: ${fmtM(825)}+`,
      640,
      350,
      { size: 12.2, align: "center", family: FONT_MONO, color: "#94a3b8", outline: null }
    );

    // Cost vs Wallet Box
    drawRoundedBox(ctx, 250, 368, W - 500, 88, 12, "#162033", canAfford ? "#4ade80" : "#ef4444", 2.5);
    drawCrispText(ctx, t("altarCostLine", { cost: fmtM(cost) }), 640, 404, {
      size: 23,
      align: "center",
      family: FONT_MONO,
      color: "#fde047"
    });
    drawCrispText(ctx, t("altarWalletLine", { chf: fmtM(player.chf) }), 640, 438, {
      size: 19,
      align: "center",
      family: FONT_MONO,
      color: canAfford ? "#4ade80" : "#f87171"
    });

    if (altarState && altarState.message) {
      drawCrispText(ctx, altarState.message, 640, 478, {
        size: 15.5,
        align: "center",
        color: "#fde047",
        outline: null
      });
    }

    if (canAfford) {
      drawRoundedBox(ctx, 230, 496, W - 460, 58, 12, "#16a34a", "#ffffff", 2.5);
      drawCrispText(ctx, t("altarReviveBtn", { cost: fmtM(cost) }), 640, 532, {
        size: 19,
        align: "center",
        color: "#ffffff"
      });
    } else {
      drawCrispText(ctx, t("altarBrokeWarn", { cost: fmtM(cost), short: fmtM(cost - player.chf) }), 640, 504, {
        size: 16.5,
        align: "center",
        color: "#fca5a5"
      });
      if (player.chf >= 10) {
        drawRoundedBox(ctx, 230, 518, W - 460, 40, 9, "#15803d", "#fde047", 2);
        drawCrispText(ctx, t("altarSwisslosBtn", { ticket: fmtM(10), jackpot: fmtM(600) }), 640, 544, {
          size: 14.5,
          align: "center",
          color: "#fde047",
          outline: null
        });
      }
      drawRoundedBox(ctx, 230, 566, W - 460, 42, 9, "#1e3a8a", "#93c5fd", 2);
      drawCrispText(ctx, t("altarBailoutBtn"), 640, 593, {
        size: 14,
        align: "center",
        color: "#ffffff",
        outline: null
      });
    }

    drawCrispText(ctx, t("altarRestartBtn"), 640, 642, {
      size: 14.5,
      align: "center",
      color: "#cbd5e1",
      outline: null
    });
  }

  window.ZCR = window.ZCR || {};
  Object.assign(window.ZCR, {
    GAME_VERSION,
    I18N,
    HERO_FACTIONS,
    MYTHIC_HEROES,
    getLang,
    setLang,
    cycleLang,
    isHolidayMode,
    setHolidayMode,
    toggleHolidayMode,
    t,
    locText,
    getHeroById,
    getHeroByCanton,
    START_CITIES,
    getHeroSelectTileRect,
    getCitySelectTileRect,
    LEGACY_HERO_ID_MAP,
    getSkillTargetSpec,
    syncDOMLanguage,
    drawHeroSelectScreen,
    drawCitySelectScreen,
    computeSkillMpCost,
    computeSkillCooldownTicks,
    computeAltarReviveCost,
    drawAltarReviveScreen,
    drawGameOverScreen
  });
})();
