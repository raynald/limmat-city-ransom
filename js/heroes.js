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
  const GAME_VERSION = "10.1.0";

  const I18N = {
    en: {
      langLabel: "LANG: EN",
      gameTitle: "GLOBAL CITY RANSOM",
      gameSub: "OPEN-WORLD 3D URBAN ACTION RPG • 27 COUNTRIES",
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
      ctrlMove: "Move / Drive",
      ctrlDodge: "Dodge / 🔥 Nitro Boost",
      ctrlCombat: "3-Hit Combo / Jump / 💨 Drift",
      ctrlSkills: "Hero Skills (4 = Lv.6 Ult)",
      ctrlRobot: "Robot [F] / Car·Bike [G] / View [V]",
      ctrlItem: "Use HP/MP Item",
      ctrlInteract: "Shop / Enter Station / Rega / Lift",
      ctrlMenus: "Mission / Stats",
      titleBanner: "=== GLOBAL OPEN-WORLD 3D ACTION RPG — CHOOSE YOUR START CITY! ===",
      titleLine1: "1. PICK ANY START CITY WORLDWIDE (Shanghai, Zürich, SF Silicon Valley, Tokyo, London, Paris & more)!",
      titleLine2: "2. PLAY AS MODERN HUMAN STREET FIGHTERS — Martial Arts Combos, Parkour & Tactical Skills!",
      titleLine3: "3. EXPLORE REAL 3D STREETS — Elevated Rings, Maglev 431, Full Metro & HSR Networks, SBB & BART!",
      titleLine4: "4. COMPLETE MISSIONS & SPECIAL OPS — Success OR Failure dynamically branches the story!",
      titleLine5: "5. SWITCH UI LANGUAGE ANYTIME: English • 中文 • Deutsch!",
      titleStartBtn: "CLICK OR PRESS [ENTER / SPACE] TO CHOOSE YOUR START CITY!",
      citySelectTitle: "CHOOSE YOUR START CITY (27 COUNTRIES & REGIONS • OPEN-WORLD 3D)",
      citySelectHint: "[◄/►/▲/▼ or CLICK] Pick Start City   •   [R] Random City   •   [ENTER] Launch City!",
      cityRandomBtn: "🎲 RANDOM CITY [R]",
      cityRandomHeroLabel: "🥋 URBAN FIGHTER ROSTER",
      cityRandomHeroSub: "6 Modern Human Street Fighters (24 Skills)!",
      heroSelectTitle: "CHOOSE YOUR FIGHTER (6 MODERN STREET FIGHTERS)",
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
      altarTitle: "🏥 EMERGENCY HOSPITAL — KNOCKED OUT!",
      altarSub: "Pay the local emergency medical fee to recover at full HP & Energy!",
      altarHeroLine: "{hero}  •  LEVEL {lv}",
      altarCostLine: "HOSPITAL MEDICAL FEE:  {cost}",
      altarWalletLine: "YOUR WEALTH:  {chf}",
      altarReviveBtn: "[ENTER / SPACE / J]  PAY {cost} FOR FULL MEDICAL DISCHARGE!",
      altarBrokeWarn: "⚠️ INSUFFICIENT FUNDS! You need {cost} (short by {short})!",
      altarSwisslosBtn: "[L] TRY EMERGENCY LUCKY SCRATCH ({ticket} — WIN UP TO {jackpot})",
      altarBailoutBtn: "[B] EMERGENCY AMBULANCE TRANSFER (COSTS REMAINING CASH & 50% XP)",
      altarRestartBtn: "[R] START A NEW CAMPAIGN",
      altarRevivedMsg: "🏥 HOSPITAL RECOVERY (-{cost})...",
      altarBailoutMsg: "🚑 AMBULANCE TRANSFER TO CITY CENTER!",
      autoReviveToast: "🏥 HOSPITAL RECOVERY (-{cost}) — 10s!",
      resurrectBannerTitle: "🏥 KNOCKED OUT — HOSPITAL RECOVERY IN PROGRESS ({sec}s)",
      resurrectBannerSubPaid: "Paid {cost}  •  Remaining Wealth: {chf}  •  Recharging 100% HP & Energy",
      resurrectBannerSubFree: "⚡ ADRENALINE SECOND WIND (FREE)  •  Recharging 100% HP & MP",
      resurrectCompleteToast: "🏥 DISCHARGED! FULL HP & ENERGY RESTORED!",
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
      gameOverSub: "Not enough funds left to pay the Level {lv} Hospital Medical Fee!",
      gameOverCantonsLine: "WORLD MISSIONS COMPLETED:  {done} / {total}",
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
      gameSub: "全球 27 国实景 3D 开放世界都市动作 RPG",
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
      ctrlMove: "移动 / 驾驶",
      ctrlDodge: "闪避 / 🔥 氮气加速",
      ctrlCombat: "三连击 / 跳跃 / 💨 漂移",
      ctrlSkills: "英雄技能 (4键=6级大招)",
      ctrlRobot: "机甲[F] / 租车单车[G] / 视角[V]",
      ctrlItem: "使用红蓝补给",
      ctrlInteract: "进店 / 进车站 / Rega停机坪 / 电梯",
      ctrlMenus: "任务 / 状态",
      titleBanner: "=== 全球与瑞士实景开放世界 RPG —— 自由选择出发城市！ ===",
      titleLine1: "1. 自由选择全球 28 座出发城市（上海、苏黎世、旧金山硅谷、北京、香港、东京、伦敦、巴黎等）！",
      titleLine2: "2. 化身现代都市街头格斗家（6位现代人类主角 · 24种街头格斗与战术技能）！",
      titleLine3: "3. 畅游真实 3D 城市街景 —— 全球完整地铁与高铁网、上海磁浮431、瑞士SBB/VBZ、硅谷湾区！",
      titleLine4: "4. 自由接取剧情任务与特别行动 —— 任务【成功】或【失败】都会真正改变剧情走向！",
      titleLine5: "5. 随时切换纯正界面语言：English • 中文 • Deutsch！",
      titleStartBtn: "点击画面或按 [ENTER / 空格] 选择出发城市！",
      citySelectTitle: "选择你的出发城市（全球 27 国与地区 · 3D 开放世界都市）",
      citySelectHint: "[方向键 / 点击] 选择出发城市   •   [R] 随机城市   •   [ENTER] 随机世界英雄立即启程！",
      cityRandomBtn: "🎲 随机城市 [R]",
      cityRandomHeroLabel: "🥋 现代都市主角阵容",
      cityRandomHeroSub: "6 位现代人类街头格斗家 (24 项技能)！",
      heroSelectTitle: "选择你的现代格斗家（6 位都市主角）",
      heroSelectHint: "[方向键 / 点击] 选择主角   •   [R] 随机主角   •   [ENTER] 开启全球剧情！",
      heroRandomBtn: "🎲 随机主角 [R]",
      primaryAttr: "定位",
      passiveTag: "被动",
      ultTag: "6级大招",
      hudHp: "生命",
      hudMp: "能量",
      hudWallet: "资金",
      hudPocketReady: "[U] 使用补给",
      hudLockedLv: "{lv}级解锁",
      hudCooldown: "冷却",
      hudPassiveAuto: "被动常驻✓",
      hudPassiveToast: "✓ {skill} —— 被动技能（自动生效，无需按键！）",
      hudNeedMp: "需要 {mp} 点能量！请去商店购买能量饮品！",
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
      mysteryFullRestore: "❓ 奇遇问号箱：生命&能量全满！！",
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
      altarTitle: "🏥 城市急救医院 — 已被击倒！",
      altarSub: "支付当地急救医院治疗费即可满状态出院继续探索！",
      altarHeroLine: "{hero}  •  当前等级 LV.{lv}",
      altarCostLine: "急救医院费用:  {cost}",
      altarWalletLine: "当前总财富:  {chf}",
      altarReviveBtn: "[ENTER / 空格 / J]  支付 {cost} 立即满血满蓝出院！",
      altarBrokeWarn: "⚠️ 余额不足以支付医疗费！需要 {cost}（还差 {short}）！",
      altarSwisslosBtn: "[L] 孤注一掷刮一张幸运彩票 ({ticket} — 最高赢 {jackpot})",
      altarBailoutBtn: "[B] 救护车紧急转运（扣除剩余现金并损失50%经验）",
      altarRestartBtn: "[R] 重新开始新游戏",
      altarRevivedMsg: "🏥 急救医院恢复中 (-{cost})…",
      altarBailoutMsg: "🚑 救护车转运回市中心！",
      autoReviveToast: "🏥 急救医院治疗中 (-{cost}) — 10秒！",
      resurrectBannerTitle: "🏥 已被击倒 —— 急救医院治疗恢复中 ({sec}秒)",
      resurrectBannerSubPaid: "已自动扣除 {cost}  •  剩余总财富: {chf}  •  正在恢复100%生命与体力",
      resurrectBannerSubFree: "⚡ 肾上腺素绝地反击（免费）  •  正在恢复100%生命与体力",
      resurrectCompleteToast: "🏥 康复出院！生命与体力已完全恢复！",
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
      gameOverTitle: "💀 游戏结束 (GAME OVER) —— 资金不足无法支付急救医疗费！",
      gameOverSub: "当前资金不足以支付 {lv} 级角色的急救医院治疗费用！",
      gameOverCantonsLine: "本局已完成全球国家任务:  {done} / {total}",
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
      gameSub: "3D OPEN-WORLD URBAN ACTION RPG • 27 LÄNDER",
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
      ctrlMove: "Bewegen / Fahren",
      ctrlDodge: "Ausweichen / 🔥 Turbo",
      ctrlCombat: "3er-Kombo / Sprung / 💨 Drift",
      ctrlSkills: "Helden-Skills (4 = Lv.6 Ult)",
      ctrlRobot: "Roboter [F] / Auto·Velo [G] / Sicht [V]",
      ctrlItem: "HP/MP-Item nutzen",
      ctrlInteract: "Laden / Station / Rega / Lift",
      ctrlMenus: "Mission / Werte",
      titleBanner: "=== WELT- & SCHWEIZ OPEN-WORLD RPG — STARTSTADT WÄHLEN! ===",
      titleLine1: "1. WÄHLE DEINE STARTSTADT WELTWEIT (Shanghai, Zürich, SF Silicon Valley, Tokio, London, Paris u.v.m.)!",
      titleLine2: "2. SPIELE ALS MODERNE STRASSENKÄMPFER (6 moderne Charaktere • 24 Kampf- & Taktik-Skills)!",
      titleLine3: "3. ERLEBE ECHTE 3D-STÄDTE — Komplette Metro- & HSR-Netze, Maglev 431, SBB, VBZ & BART!",
      titleLine4: "4. WÄHLE MISSIONEN & DIALOGE — Erfolg ODER Scheitern verändert den Story-Verlauf!",
      titleLine5: "5. SPRACHE JEDERZEIT WECHSELN: English • 中文 • Deutsch!",
      titleStartBtn: "KLICKEN ODER [ENTER / LEERTASTE] ZUR STARTSTADT-AUSWAHL!",
      citySelectTitle: "WÄHLE DEINE STARTSTADT (27 LÄNDER & REGIONEN • 3D OPEN-WORLD)",
      citySelectHint: "[PFEILTASTEN / KLICK] Stadt wählen   •   [R] Zufall   •   [ENTER] Mit Zufallsheld starten!",
      cityRandomBtn: "🎲 ZUFALLSSTADT [R]",
      cityRandomHeroLabel: "🥋 URBAN FIGHTER ROSTER",
      cityRandomHeroSub: "6 Moderne Straßenkämpfer (24 Skills)!",
      heroSelectTitle: "WÄHLE DEINEN KÄMPFER (6 MODERNE STRASSENKÄMPFER)",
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
      hudNeedMp: "{mp} ENERGIE NÖTIG! KAUFE ENERGY-DRINKS IM LADEN!",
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
      altarTitle: "🏥 NOTFALL-SPITAL — K.O. GESCHLAGEN!",
      altarSub: "Zahle die Notfall-Spitalkosten für volle Genesung!",
      altarHeroLine: "{hero}  •  STUFE {lv}",
      altarCostLine: "SPITALKOSTEN:  {cost}",
      altarWalletLine: "DEIN VERMÖGEN:  {chf}",
      altarReviveBtn: "[ENTER / LEERTASTE / J]  {cost} ZAHLEN & VOLL FIT ENTLASSEN!",
      altarBrokeWarn: "⚠️ NICHT GENUG GELD! Du brauchst {cost} (es fehlen {short})!",
      altarSwisslosBtn: "[L] NOTFALL-GLÜCKSLOS RUBBELN ({ticket} — BIS {jackpot} GEWINNEN)",
      altarBailoutBtn: "[B] NOTFALL-AMBULANZ (KOSTET RESTGELD & 50% EP)",
      altarRestartBtn: "[R] NEUE KAMPAGNE STARTEN",
      altarRevivedMsg: "🏥 SPITAL-ERHOLUNG (-{cost})…",
      altarBailoutMsg: "🚑 AMBULANZ-TRANSFER INS ZENTRUM!",
      autoReviveToast: "🏥 SPITAL-ERHOLUNG (-{cost}) — 10s!",
      resurrectBannerTitle: "🏥 K.O. — SPITAL-ERHOLUNG LÄUFT ({sec}s)",
      resurrectBannerSubPaid: "{cost} abgezogen  •  Restvermögen: {chf}  •  100% LP & Energie laden",
      resurrectBannerSubFree: "⚡ ADRENALIN-SCHUB (GRATIS)  •  100% LP & Energie laden",
      resurrectCompleteToast: "🏥 ENTLASSEN! VOLLE LP & ENERGIE WIEDERHERGESTELLT!",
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
      gameOverTitle: "💀 GAME OVER — NICHT GENUG GUTHABEN ZUR WIEDERBELEBUNG!",
      gameOverSub: "Dein Guthaben reicht nicht für die Stufe-{lv}-Wiederbelebung!",
      gameOverCantonsLine: "ABGESCHLOSSENE WELT-MISSIONEN:  {done} / {total}",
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
  // --- 6 MODERN HUMAN URBAN PROTAGONISTS (REPLACES LEGACY 26 FANTASY CANTON HEROES!) ---
  const MYTHIC_HEROES = [
    {
      id: "alex", canton: null, race: "east", homeZoneId: 0, homeStation: "Zürich HB",
      attr: { en: "BRAWLER • Street Striker", zh: "格斗 • 都市街头拳手", de: "BRAWLER • Straßenkämpfer" },
      name: { en: "Alex Chen", zh: "陈亚历 (Alex Chen)", de: "Alex Chen" },
      skin: "#f1c29b", hair: "#18181b", shirt: "#1e3a8a", pants: "#1e293b", accent: "#38bdf8", style: "urban_brawler",
      baseHp: 104, baseMp: 72, passive: "endurance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#38bdf8", kind: "shockwave",
          name: { en: "Hurricane Kick Wave", zh: "旋风腿冲击波", de: "Hurrikan-Kickwelle" },
          desc: { en: "Sends a high-impact shockwave knocking back street rivals ahead!", zh: "凌空旋风踢释放强劲气浪震飞前方敌人！", de: "Kraftvolle Druckwelle schleudert Gegner zurück!" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 280, color: "#facc15", kind: "divine_shield",
          name: { en: "Iron Guard Stance", zh: "铁壁防反架势", de: "Eisen-Deckung" },
          desc: { en: "4.5s Unbreakable Martial Guard absorbing all incoming hits!", zh: "4.5秒铁壁防反架势，免疫一切伤害！", de: "4,5 Sek. undurchdringliche Deckung!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "endurance", color: "#4ade80", kind: "passive_endurance",
          name: { en: "Street Conditioning", zh: "街头体能强化(被动)", de: "Straßen-Kondition" },
          desc: { en: "[PASSIVE] +24% Sprint Speed & Faster Combo Strikes!", zh: "【被动常驻】自动提升24%移动速度与连击攻速！", de: "[PASSIV] +24% Sprint- & Kombo-Tempo!" } },
        { slot: 4, unlockLv: 6, mpCost: 55, cdTicks: 10800, color: "#38bdf8", kind: "ult_bladestorm",
          name: { en: "Street Overdrive", zh: "极限过载旋风", de: "Street-Overdrive" },
          desc: { en: "Unleashes an unstoppable 7s spinning martial arts flurry!", zh: "爆发极限肾上腺素，连续7秒高速旋风连击横扫全场！", de: "Unaufhaltsame 7s Wirbel-Kombo!" } }
      ]
    },
    {
      id: "maya", canton: null, race: "east", homeZoneId: 26, homeStation: "Tokyo Shibuya",
      attr: { en: "STRIKER • Drift Runner", zh: "突袭 • 东京漂移快拳", de: "STRIKER • Drift-Kämpferin" },
      name: { en: "Maya Sato", zh: "佐藤麻衣 (Maya Sato)", de: "Maya Sato" },
      skin: "#f3c7a6", hair: "#111827", shirt: "#b91c1c", pants: "#111827", accent: "#f8fafc", style: "urban_striker",
      baseHp: 96, baseMp: 78, passive: "evasion",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 15, cdTicks: 135, color: "#ef4444", kind: "blink",
          name: { en: "Flash Dash Strike", zh: "瞬步突袭踢", de: "Blitz-Vorstoß" },
          desc: { en: "Dashes instantaneously across the street to flank rivals!", zh: "瞬间突进绕后，精准打击街头敌人！", de: "Blitzschneller Vorstoß hinter Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 185, color: "#f97316", kind: "fan_of_knives",
          name: { en: "360° Cyclone Sweep", zh: "360度回旋扫堂腿", de: "360°-Wirbelfeger" },
          desc: { en: "Sweeps every surrounding enemy off their feet in one spin!", zh: "一记高速回旋扫堂腿击退四周所有围攻敌人！", de: "Fegt alle umstehenden Gegner von den Beinen!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "evasion", color: "#38bdf8", kind: "passive_evasion",
          name: { en: "Street Reflexes", zh: "极速反应闪避(被动)", de: "Straßen-Reflexe" },
          desc: { en: "[PASSIVE] Automatically dodges 28% of incoming attacks!", zh: "【被动常驻】自动闪避28%敌方攻击！", de: "[PASSIV] Weicht 28% aller Treffer automatisch aus!" } },
        { slot: 4, unlockLv: 6, mpCost: 55, cdTicks: 10800, color: "#ef4444", kind: "ult_avatar",
          name: { en: "Hyperdrive Rush", zh: "超频狂飙状态", de: "Hyperdrive-Rausch" },
          desc: { en: "15s Adrenaline Hyperdrive: +60% Attack Power & Unstoppable Poise!", zh: "开启15秒肾上腺素超频：攻击力+60%且霸体无双！", de: "15s Hyperdrive: +60% Kraft & volle Standfestigkeit!" } }
      ]
    },
    {
      id: "liam", canton: null, race: "west", homeZoneId: 36, homeStation: "London",
      attr: { en: "PARKOUR • Urban Sprinter", zh: "跑酷 • 都市疾行者", de: "PARKOUR • Urban-Sprinter" },
      name: { en: "Liam Vance", zh: "利亚姆 (Liam Vance)", de: "Liam Vance" },
      skin: "#f4c8a4", hair: "#78350f", shirt: "#0f766e", pants: "#1e293b", accent: "#22d3ee", style: "urban_parkour",
      baseHp: 100, baseMp: 76, passive: "endurance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 17, cdTicks: 155, color: "#22d3ee", kind: "storm_bolt",
          name: { en: "Tactical Flashbang", zh: "战术震撼弹", de: "Blendgranate" },
          desc: { en: "Hurls a concussion flashbang stunning target enemy for 3s!", zh: "投掷战术震撼弹精准击晕目标敌人3秒！", de: "Wirft Blendgranate — betäubt Ziel für 3s!" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 210, color: "#38bdf8", kind: "war_stomp",
          name: { en: "Parkour Vault Slam", zh: "跑酷腾空重砸", de: "Parkour-Sprungschlag" },
          desc: { en: "Vaults and slams the pavement, stunning all nearby rivals!", zh: "借力腾空重砸地面，震晕周围所有敌人！", de: "Schmettert auf den Asphalt und betäubt Gegner!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "endurance", color: "#4ade80", kind: "passive_endurance",
          name: { en: "Freerunner Cardio", zh: "自由跑酷耐力(被动)", de: "Freerunner-Ausdauer" },
          desc: { en: "[PASSIVE] +24% Movement & Strike Speed across every city!", zh: "【被动常驻】永久提升24%跑酷移速与出招速度！", de: "[PASSIV] +24% Bewegungs- & Schlagtempo!" } },
        { slot: 4, unlockLv: 6, mpCost: 55, cdTicks: 10800, color: "#4ade80", kind: "ult_reincarnation",
          name: { en: "Adrenaline Second Wind", zh: "肾上腺素绝地反击", de: "Adrenalin-Schub" },
          desc: { en: "Auto-recovers free on KO (3m CD) or surges back to full combat vigor!", zh: "被击倒时自动免费满状态起身，或主动激发巅峰战力！", de: "Gratis-Erholung bei K.O. + Adrenalin-Boost!" } }
      ]
    },
    {
      id: "elena", canton: null, race: "central", homeZoneId: 112, homeStation: "Milan",
      attr: { en: "KICKBOXER • Counter Pro", zh: "散打 • 冠军反击手", de: "KICKBOXERIN • Konter-Profi" },
      name: { en: "Elena Rossi", zh: "艾琳娜 (Elena Rossi)", de: "Elena Rossi" },
      skin: "#efc09a", hair: "#451a03", shirt: "#166534", pants: "#1e293b", accent: "#facc15", style: "urban_kickboxer",
      baseHp: 106, baseMp: 74, passive: "devotion",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 155, color: "#facc15", kind: "impale",
          name: { en: "Rising Uppercut Line", zh: "升龙连环勾拳", de: "Aufwärtshaken-Serie" },
          desc: { en: "Launches enemies in front upward with an explosive uppercut combo!", zh: "爆发升龙勾拳冲击波将前方敌人震飞眩晕！", de: "Schleudert Gegner vor dir mit explosivem Haken hoch!" } },
        { slot: 2, unlockLv: 2, mpCost: 18, cdTicks: 165, color: "#4ade80", kind: "holy_light",
          name: { en: "Med-Kit Second Wind", zh: "战地急救回气", de: "Erste-Hilfe-Schub" },
          desc: { en: "Restores +45 HP immediately & knocks back close attackers!", zh: "立刻恢复+45生命值并击退贴身敌人！", de: "Heilt sofort +45 LP & stößt Angreifer zurück!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "devotion", color: "#facc15", kind: "passive_devotion",
          name: { en: "Championship Chin", zh: "冠军铁骨防御(被动)", de: "Champion-Abhärtung" },
          desc: { en: "[PASSIVE] Automatically reduces all incoming damage by 38%!", zh: "【被动常驻】永久降低38%所受伤害！", de: "[PASSIV] Reduziert erlittenen Schaden um 38%!" } },
        { slot: 4, unlockLv: 6, mpCost: 55, cdTicks: 10800, color: "#facc15", kind: "ult_bladestorm",
          name: { en: "Champion Fury", zh: "冠军狂风暴雨", de: "Champion-Furie" },
          desc: { en: "Unleashes a 7s tornado of championship kickboxing combos!", zh: "连续7秒冠军级高强度组合拳腿狂轰全场！", de: "7s Wirbelsturm aus Champion-Kombos!" } }
      ]
    },
    {
      id: "marcus", canton: null, race: "mittelland", homeZoneId: 131, homeStation: "New York",
      attr: { en: "ENFORCER • Heavy Bruiser", zh: "重装 • 街头重拳手", de: "ENFORCER • Schwergewicht" },
      name: { en: "Marcus Reed", zh: "马库斯 (Marcus Reed)", de: "Marcus Reed" },
      skin: "#8d5524", hair: "#111827", shirt: "#334155", pants: "#0f172a", accent: "#f59e0b", style: "urban_enforcer",
      baseHp: 118, baseMp: 64, passive: "devotion",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 165, color: "#f59e0b", kind: "war_stomp",
          name: { en: "Concrete Smash", zh: "碎石重拳砸地", de: "Asphalt-Schlag" },
          desc: { en: "Smashes the asphalt with heavy force, stunning every nearby rival!", zh: "重拳猛砸地面掀起震荡，击晕周围全部敌人！", de: "Schmettert auf den Boden & betäubt alle Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 18, cdTicks: 160, color: "#fb923c", kind: "shockwave",
          name: { en: "Haymaker Shockwave", zh: "重炮直拳波", de: "Schwerer Schwinger" },
          desc: { en: "Drives a heavy haymaker shockwave straight through a crowd!", zh: "一记重炮摆拳气浪贯穿前方整排对手！", de: "Durchbricht gegnerische Reihen mit Wucht!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "devotion", color: "#f59e0b", kind: "passive_devotion",
          name: { en: "Kevlar Street Jacket", zh: "凯夫拉防弹夹克(被动)", de: "Kevlar-Jacke" },
          desc: { en: "[PASSIVE] Reinforced street armor cuts damage taken by 38%!", zh: "【被动常驻】凯夫拉护甲常驻减伤38%！", de: "[PASSIV] Kevlar-Schutz reduziert Schaden um 38%!" } },
        { slot: 4, unlockLv: 6, mpCost: 55, cdTicks: 10800, color: "#f59e0b", kind: "ult_avatar",
          name: { en: "Unstoppable Juggernaut", zh: "无敌重装战神", de: "Unaufhaltsamer Koloss" },
          desc: { en: "15s Heavy Enforcer Surge: massive HP/Power boost & stun immunity!", zh: "15秒重装战神爆发：超高血量攻防且免疫控制！", de: "15s Koloss-Modus: massive Kraft & Stun-Immunität!" } }
      ]
    },
    {
      id: "sora", canton: null, race: "west", homeZoneId: 24, homeStation: "Shanghai",
      attr: { en: "TACTICAL • Cyber Specialist", zh: "战术 • 赛博黑客专家", de: "TAKTIK • Cyber-Spezialist" },
      name: { en: "Sora Lin", zh: "林空 (Sora Lin)", de: "Sora Lin" },
      skin: "#f3c7a6", hair: "#0f172a", shirt: "#1e293b", pants: "#0f172a", accent: "#38bdf8", style: "urban_tactician",
      baseHp: 90, baseMp: 96, passive: "brilliance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 17, cdTicks: 150, color: "#38bdf8", kind: "chain_lightning",
          name: { en: "EMP Arc Pulse", zh: "电磁脉冲电弧", de: "EMP-Impuls" },
          desc: { en: "Fires a leaping EMP arc zapping up to 4 enemies across the street!", zh: "发射连锁电磁脉冲，同时电击最多4名街头敌人！", de: "EMP-Lichtbogen trifft bis zu 4 Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 185, color: "#7dd3fc", kind: "frost_nova",
          name: { en: "Cryo Foam Burst", zh: "液氮冷冻冲击", de: "Kryo-Impuls" },
          desc: { en: "Blasts cryo foam around target slowing & damaging nearby foes!", zh: "释放高压液氮冲击波减速并重创范围敌人！", de: "Kryo-Welle verlangsamt & schädigt Gegner!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "brilliance", color: "#38bdf8", kind: "passive_brilliance",
          name: { en: "High-Output Battery", zh: "高能战术电池(被动)", de: "Taktik-Akku" },
          desc: { en: "[PASSIVE] Rapidly recharges tactical Energy (MP) automatically!", zh: "【被动常驻】自动高速恢复战术能量(MP)！", de: "[PASSIV] Lädt Taktik-Energie automatisch schnell auf!" } },
        { slot: 4, unlockLv: 6, mpCost: 58, cdTicks: 10800, color: "#38bdf8", kind: "ult_archmage",
          name: { en: "Tactical Drone Strike", zh: "轨道无人机打击", de: "Drohnen-Schlag" },
          desc: { en: "Calls in a precision high-tech blast anywhere on the street!", zh: "呼叫高精度无人机火力覆盖指定街区！", de: "Präziser High-Tech-Luftschlag!" } }
      ]
    }
  ];

  // Complete Audit of ALL 26 Swiss Canton Heroes: Authentic Ranged (远程 — Archers, Mages, Druids, Shamans, Alchemists, Chronomancers) vs Melee (近战 — Knights, Titans, Blademasters, Duelists, Sentinels, Colossi)!
  const HERO_COMBAT_PROFILES = {
    sora: { combatRange: "ranged", projKind: "hero_lightning_bolt", projColor: "#38bdf8", projTrail: "#7dd3fc", projSpeed: 17.5 },
    alex: { combatRange: "melee" }, maya: { combatRange: "melee" }, liam: { combatRange: "melee" }, elena: { combatRange: "melee" }, marcus: { combatRange: "melee" },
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
    zh: "alex", be: "marcus", lu: "sora", ur: "marcus", sz: "maya", ow: "alex", nw: "liam", gl: "sora", zg: "alex", fr: "elena", so: "sora", bs: "marcus", bl: "sora", sh: "alex", ar: "liam", ai: "sora", sg: "elena", gr: "marcus", ag: "sora", tg: "elena", ti: "maya", vd: "liam", vs: "sora", ne: "sora", ge: "maya", ju: "marcus",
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
    let mapped = LEGACY_HERO_ID_MAP[key] || key;
    if (LEGACY_HERO_ID_MAP[mapped]) mapped = LEGACY_HERO_ID_MAP[mapped];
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

  // Exact tile geometry for the sleek 2-col × 3-row Modern Human Fighters Grid (shared by renderer & mouse hit-test!)
  function getHeroSelectTileRect(index) {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const w = 424;
    const h = 146;
    const x = 20 + col * (w + 16);
    const y = 76 + row * (h + 12);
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
    const dnBtn = document.getElementById("btn-daynight");
    if (dnBtn) {
      const isN = Boolean(window.ZCR && window.ZCR.game && window.ZCR.game.isNight);
      dnBtn.textContent = isN
        ? locText({ en: "🌙 NIGHT", zh: "🌙 夜晚", de: "🌙 NACHT" })
        : locText({ en: "☀️ DAY", zh: "☀️ 白天", de: "☀️ TAG" });
      if (dnBtn.classList) dnBtn.classList.toggle("active", isN);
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
        `<div class="ctrl-group"><kbd>LMB</kbd>/<kbd>J</kbd> ${locText({ en: "Fire/Atk", de: "Feuer/Schlag", zh: "射击/出拳" })} &bull; <kbd>RMB</kbd>/<kbd>K</kbd> ${locText({ en: "Scope/Kick", de: "Zielen/Tritt", zh: "瞄准/踢腿" })} &bull; <kbd>R</kbd> ${locText({ en: "Reload", de: "Nachladen", zh: "换弹" })}</div>` +
        `<div class="ctrl-group"><kbd>1</kbd>-<kbd>4</kbd> ${t("ctrlSkills")} &bull; <kbd>5</kbd>-<kbd>0</kbd>/<kbd>Q</kbd> ${locText({ en: "Gear", de: "Ausrüstung", zh: "装备栏" })}</div>` +
        `<div class="ctrl-group"><kbd>F</kbd>/<kbd>G</kbd>/<kbd>V</kbd> ${t("ctrlRobot")}</div>` +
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

  // --- MODERN URBAN HUMAN FIGHTER SELECTION SCREEN (2 COLS × 3 ROWS PROTAGONIST CARDS + SHOWCASE) ---
  function drawHeroSelectScreen(ctx, selIndex, time) {
    const W = 1280;
    const H = 720;
    const { drawRoundedBox, drawCrispText, drawFighter, FONT_MONO } = window.ZCR;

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
    drawCrispText(ctx, holOn ? `🎄 ${t("heroSelectTitle")}` : `🌍 ${t("heroSelectTitle")}`, 40, 46, { size: 20, color: "#fde047" });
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

    // Helper: Clean Modern Circular Human Portrait Avatar
    const drawHumanPortrait = (cx, cy, r, h, borderCol) => {
      ctx.save();
      ctx.fillStyle = "#162033";
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, r - 2, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = h.shirt || "#1d4ed8";
      ctx.beginPath();
      ctx.ellipse(cx, cy + r * 0.78, r * 0.74, r * 0.54, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = h.skin || "#f3c7a6";
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.08, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = h.hair || "#1e293b";
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.22, r * 0.38, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(cx - r * 0.14, cy - r * 0.12, 2.8, 2.8);
      ctx.fillRect(cx + r * 0.08, cy - r * 0.12, 2.8, 2.8);
      ctx.restore();
    };

    // 6 Modern Human Protagonist Cards (2 cols × 3 rows, x: 20..884, y: 76..538)
    MYTHIC_HEROES.forEach((hero, idx) => {
      const rect = getHeroSelectTileRect(idx);
      const selected = idx === selIndex;
      const accentBorder = selected ? "#fde047" : (hero.accent || "#38bdf8");
      drawRoundedBox(
        ctx,
        rect.x,
        rect.y,
        rect.w,
        rect.h,
        12,
        selected ? "#1e3a8a" : "#0f172a",
        accentBorder,
        selected ? 3.2 : 1.6
      );

      // Modern Human Street Fighter Circular Portrait Avatar (NO Canton Flag!)
      drawHumanPortrait(rect.x + 56, rect.y + 72, 38, hero, accentBorder);

      // Fighter Name + Role + Home City + Combat Stats
      const heroNameStr = locText(hero.name);
      drawCrispText(ctx, heroNameStr, rect.x + 108, rect.y + 38, {
        size: 18,
        color: selected ? "#fde047" : "#f8fafc",
        outline: null
      });
      drawCrispText(ctx, `📍 ${hero.homeStation}`, rect.x + 108, rect.y + 62, {
        size: 12.5,
        color: "#93c5fd",
        outline: null
      });
      drawCrispText(ctx, `${locText(hero.attr)}`, rect.x + 108, rect.y + 84, {
        size: 11.5,
        color: "#cbd5e1",
        outline: null
      });
      const isRangedTile = hero.combatRange === "ranged";
      const rngTag = isRangedTile
        ? (currentLang === "zh" ? "⚡ 战术远程" : currentLang === "de" ? "⚡ TAKTIK-FERN" : "⚡ TACTICAL RANGED")
        : (currentLang === "zh" ? "🥊 街头格斗" : currentLang === "de" ? "🥊 NAHKAMPF" : "🥊 STREET MELEE");
      drawCrispText(ctx, `HP ${hero.baseHp}  •  ENERGY ${hero.baseMp}`, rect.x + 108, rect.y + 114, {
        size: 11.5,
        family: FONT_MONO,
        color: "#86efac",
        outline: null
      });
      drawRoundedBox(ctx, rect.x + rect.w - 134, rect.y + 100, 122, 24, 6, isRangedTile ? "#0c4a6e" : "#7f1d1d", isRangedTile ? "#38bdf8" : "#f97316", 1.2);
      drawCrispText(ctx, rngTag, rect.x + rect.w - 73, rect.y + 116, {
        size: 10.2,
        align: "center",
        family: FONT_MONO,
        color: isRangedTile ? "#7dd3fc" : "#fed7aa",
        outline: null
      });
    });

    // Bottom Global Action RPG Feature Strip (x: 20..884, y: 544..588)
    drawRoundedBox(ctx, 20, 544, 864, 44, 10, "#14263d", "#38bdf8", 1.8);
    const rpgCardSub =
      currentLang === "zh"
        ? "🌍 6 位现代都市街头主角 × 24 专属连招技能  •  全球 36 城真实地标、火车站、地铁与 3D 商店"
        : currentLang === "de"
        ? "🌍 6 Moderne Street-Fighter × 24 Skills  •  36 Weltstädte, echte Bahnhöfe, Metro & 3D-Läden"
        : "🌍 6 Modern Urban Street Fighters × 24 Skills  •  36 Global Cities, Real Train Stations, Landmarks & 3D Shops";
    drawCrispText(ctx, rpgCardSub, 452, 571, { size: 12.8, align: "center", color: "#bae6fd", outline: null });

    // Right Detail Panel for Selected Modern Human Fighter (x: 896..1260, y: 76..588)
    const selHero = MYTHIC_HEROES[selIndex] || MYTHIC_HEROES[0];
    const selBorder = selHero.accent || "#38bdf8";
    drawRoundedBox(ctx, 896, 76, 364, 512, 14, "#0f172a", selBorder, 2.5);

    // Modern Human Avatar + Name + City Header (NO Canton Shield!)
    drawHumanPortrait(934, 114, 24, selHero, selBorder);
    drawCrispText(ctx, locText(selHero.name), 968, 108, { size: 19.5, color: "#fde047" });
    drawCrispText(
      ctx,
      `📍 ${selHero.homeStation}`,
      968,
      128,
      { size: 11.5, color: "#93c5fd", outline: null }
    );
    const selIsRanged = selHero.combatRange === "ranged";
    const selRangeLabel = selIsRanged
      ? (currentLang === "zh" ? "⚡ 战术远程" : currentLang === "de" ? "⚡ FERNKAMPF" : "⚡ TACTICAL RANGED")
      : (currentLang === "zh" ? "🥊 街头格斗" : currentLang === "de" ? "🥊 NAHKAMPF" : "🥊 STREET MELEE");
    drawCrispText(ctx, `${locText(selHero.attr)}  •  ${selRangeLabel}`, 968, 144, {
      size: 10.8,
      color: selIsRanged ? "#7dd3fc" : "#86efac",
      outline: null
    });

    // Spotlight Pedestal & Animated Showcase Fighter (strictly clipped below header!)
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
    ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
    ctx.strokeStyle = selBorder;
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
      sub: { en: "Zürich HB • SBB", zh: "苏黎世总站 • 利马特河", de: "Zürich HB • SBB" },
      desc: { en: "91-Hub Unified Switzerland Map — SBB Rail, VBZ Trams, Limmat & Alps!", zh: "91枢纽全瑞士大地图 —— SBB国铁、VBZ电车、苏黎世湖与雪山！", de: "Gesamte Schweiz-Karte — SBB, VBZ Tram, Limmat & Alpen!" } },
    { id: "shanghai", zoneId: 24, shDistrictId: "lujiazui", country: "CN", isSwiss: false, regionTag: "CHINA • 35 DISTRICTS", accent: "#0284c7",
      name: { en: "Shanghai", zh: "上海", de: "Shanghai" },
      sub: { en: "Lujiazui • Maglev", zh: "陆家嘴 • 地铁 • 磁浮", de: "Lujiazui • Maglev" },
      desc: { en: "35 Real Districts • Shanghai, Hangzhou & Ningbo • Metro, HSR & Maglev 431!", zh: "35大实景城区 • 上海/杭州/宁波都市圈 • 全网地铁、高铁与磁浮431！", de: "35 Bezirke • Shanghai, Hangzhou & Ningbo • Metro, HSR & Maglev!" } },
    { id: "hongkong", zoneId: 125, country: "HK", isSwiss: false, regionTag: "HONG KONG • MTR", accent: "#de2910",
      name: { en: "Hong Kong", zh: "香港", de: "Hongkong" },
      sub: { en: "Victoria • MTR", zh: "维多利亚港 • 港铁全线", de: "Victoria • MTR" },
      desc: { en: "Central, Tsim Sha Tsui, Mong Kok, Victoria Peak & ALL 10 MTR Rail Lines + Ding Ding Tram!", zh: "中环、尖沙咀、旺角、太平山与维港 —— 港铁10大线路、机场快线与叮叮车！", de: "Central, Kowloon, Victoria Peak & alle 10 MTR-Linien + Ding-Ding-Tram!" } },
    { id: "sf_bay", zoneId: 132, country: "US", isSwiss: false, regionTag: "USA • BAY AREA", accent: "#ea580c",
      name: { en: "San Francisco", zh: "旧金山", de: "San Francisco" },
      sub: { en: "Golden Gate • SV", zh: "金门大桥 • 硅谷湾区", de: "Golden Gate • SV" },
      desc: { en: "Unified SF Bay Area & Silicon Valley — Golden Gate, SFO, US-101, Caltrain & Waymo!", zh: "旧金山湾区与硅谷全图 —— 金门大桥、SFO、101高速、Caltrain与Waymo！", de: "SF Bay Area & Silicon Valley — Golden Gate, SFO, US-101 & Waymo!" } },

    // Row 2: North America & Asia-Pacific
    { id: "toronto", zoneId: 37, country: "CA", isSwiss: false, regionTag: "CANADA", accent: "#dc2626",
      name: { en: "Toronto", zh: "多伦多", de: "Toronto" },
      sub: { en: "CN Tower • TTC", zh: "CN塔 • TTC地铁街车", de: "CN Tower • TTC" },
      desc: { en: "CN Tower, Gardiner Expressway, TTC Subway Lines 1–6, Streetcars & VIA Rail!", zh: "加拿大国家电视塔、加德纳高架、TTC地铁全线、街车与VIA铁路！", de: "CN Tower, Gardiner Expressway, TTC Linien 1–6 & VIA Rail!" } },
    { id: "tokyo", zoneId: 26, country: "JP", isSwiss: false, regionTag: "JAPAN", accent: "#ec4899",
      name: { en: "Tokyo", zh: "东京", de: "Tokio" },
      sub: { en: "Shibuya • JR", zh: "东京塔 • 涩谷 • 山手线", de: "Shibuya • JR" },
      desc: { en: "Tokyo Tower, Marunouchi JR Station, Shuto Expressway & Neon Shibuya Streets!", zh: "东京塔、东京站丸之内红砖站房、首都高速与涩谷霓虹街景！", de: "Tokyo Tower, JR Bahnhof, Shuto-Autobahn & Shibuya!" } },
    { id: "seoul", zoneId: 39, country: "KR", isSwiss: false, regionTag: "SOUTH KOREA", accent: "#0ea5e9",
      name: { en: "Seoul", zh: "首尔", de: "Seoul" },
      sub: { en: "N Tower • Gangnam", zh: "南山塔 • 江南地铁", de: "N Tower • Gangnam" },
      desc: { en: "Namsan N Seoul Tower, Han River Bridges, Gangnam Glass Towers & Seoul Metro!", zh: "N首尔塔、汉江大桥、江南摩天楼与首尔地铁！", de: "N Seoul Tower, Han-Fluss, Gangnam & Seoul Metro!" } },
    { id: "singapore", zoneId: 25, country: "SG", isSwiss: false, regionTag: "SINGAPORE", accent: "#15803d",
      name: { en: "Singapore", zh: "新加坡", de: "Singapur" },
      sub: { en: "Marina Bay • MRT", zh: "滨海湾金沙 • 地铁", de: "Marina Bay • MRT" },
      desc: { en: "Marina Bay Sands SkyPark, Tropical Palms, MRT Express & Hawker Centre!", zh: "滨海湾金沙空中花园、热带棕榈、新加坡MRT与美食中心！", de: "Marina Bay Sands, Palmen, MRT & Hawker Centre!" } },
    { id: "sydney", zoneId: 27, country: "AU", isSwiss: false, regionTag: "AUSTRALIA", accent: "#0284c7",
      name: { en: "Sydney", zh: "悉尼", de: "Sydney" },
      sub: { en: "Opera • Harbour", zh: "悉尼歌剧院 • 港湾", de: "Oper • Hafen" },
      desc: { en: "Sydney Opera House Sails on Sydney Harbour, Harbour Bridge & Light Rail!", zh: "悉尼歌剧院白帆、悉尼港湾与轻轨电车！", de: "Sydney Opera House, Hafenbrücke & Stadtbahn!" } },

    // Row 3: New Zealand, Middle East & Western Europe
    { id: "auckland", zoneId: 126, country: "NZ", isSwiss: false, regionTag: "NEW ZEALAND", accent: "#0369a1",
      name: { en: "Auckland", zh: "奥克兰", de: "Auckland" },
      sub: { en: "Sky Tower • Bay", zh: "天空塔 • 帆船之都", de: "Sky Tower • Hafen" },
      desc: { en: "328m Sky Tower, Waitematā Harbour Ferries & Auckland Waterfront!", zh: "328米奥克兰天空塔、怀特玛塔海港渡轮与帆船之都！", de: "328m Sky Tower, Waitematā-Fähren & Hafenfront!" } },
    { id: "dubai", zoneId: 130, country: "AE", isSwiss: false, regionTag: "UAE", accent: "#d97706",
      name: { en: "Dubai", zh: "迪拜", de: "Dubai" },
      sub: { en: "Burj • Metro", zh: "哈利法塔 • 迪拜地铁", de: "Burj • Metro" },
      desc: { en: "828m Burj Khalifa Spire, Sheikh Zayed Elevated Highway & Driverless Dubai Metro!", zh: "828米哈利法塔、谢赫扎耶德高架高速与迪拜无人地铁！", de: "828m Burj Khalifa, Sheikh Zayed Highway & Dubai Metro!" } },
    { id: "london", zoneId: 36, country: "GB", isSwiss: false, regionTag: "UNITED KINGDOM", accent: "#b91c1c",
      name: { en: "London", zh: "伦敦", de: "London" },
      sub: { en: "Big Ben • Tube", zh: "大本钟 • 伦敦地铁", de: "Big Ben • Tube" },
      desc: { en: "Big Ben Clock Tower, St Pancras Tube Roundel, Thames & Double-Decker Buses!", zh: "大本钟、圣潘克拉斯红砖站、泰晤士河与红色双层巴士！", de: "Big Ben, St Pancras Underground, Themse & Doppeldecker!" } },
    { id: "paris", zoneId: 21, country: "FR", isSwiss: false, regionTag: "FRANCE", accent: "#1d4ed8",
      name: { en: "Paris", zh: "巴黎", de: "Paris" },
      sub: { en: "Eiffel • Métro", zh: "埃菲尔铁塔 • 地铁", de: "Eiffel • Métro" },
      desc: { en: "Eiffel Tower, Haussmann Boulevards, River Seine, Art-Nouveau Métro & TGV!", zh: "埃菲尔铁塔、奥斯曼林荫大道、塞纳河、巴黎地铁与TGV！", de: "Eiffelturm, Seine, Haussmann-Boulevards, Métro & TGV!" } },

    // Row 4: Central & Southern Europe
    { id: "munich", zoneId: 35, country: "DE", isSwiss: false, regionTag: "GERMANY", accent: "#0284c7",
      name: { en: "Munich", zh: "慕尼黑", de: "München" },
      sub: { en: "MVG • DB ICE", zh: "圣母教堂 • 巴伐利亚", de: "MVG • DB ICE" },
      desc: { en: "Twin-Domed Frauenkirche, Bavarian Beer Hall, MVG Tram & DB ICE Express!", zh: "慕尼黑圣母教堂双圆顶、巴伐利亚电车与德国ICE高铁！", de: "Frauenkirche, Marienplatz, MVG-Tram & DB ICE!" } },
    { id: "vienna", zoneId: 123, country: "AT", isSwiss: false, regionTag: "AUSTRIA", accent: "#b91c1c",
      name: { en: "Vienna", zh: "维也纳", de: "Wien" },
      sub: { en: "Stephans • ÖBB", zh: "圣斯蒂芬 • 红电车", de: "Stephans • ÖBB" },
      desc: { en: "Gothic Stephansdom Spire, Ringstraße Trams & ÖBB Railjet Express!", zh: "哥特式圣斯蒂芬大教堂尖塔、环城电车与奥地利Railjet高铁！", de: "Stephansdom, Wiener Ringstraßen-Tram & ÖBB Railjet!" } },
    { id: "rome", zoneId: 111, country: "IT", isSwiss: false, regionTag: "ITALY", accent: "#c2410c",
      name: { en: "Rome", zh: "罗马", de: "Rom" },
      sub: { en: "Colosseum • HSR", zh: "斗兽场 • 提伯河", de: "Kolosseum • HSR" },
      desc: { en: "Ancient Roman Colosseum, Ochre Palazzos, Frecciarossa HSR & Tiber River!", zh: "古罗马斗兽场、暖黄古典宫殿与意大利红箭高铁！", de: "Kolosseum, Palazzi, Tiber & Frecciarossa-Hochgeschwindigkeitszug!" } },
    { id: "barcelona", zoneId: 115, country: "ES", isSwiss: false, regionTag: "SPAIN", accent: "#ea580c",
      name: { en: "Barcelona", zh: "巴塞罗那", de: "Barcelona" },
      sub: { en: "Sagrada • TMB", zh: "圣家堂 • 地中海", de: "Sagrada • TMB" },
      desc: { en: "Gaudí's Sagrada Família Spires, Mediterranean Palms & Barcelona Metro!", zh: "高迪圣家堂尖塔、地中海棕榈大道与巴塞罗那地铁！", de: "Gaudís Sagrada Família, Palmen & Barcelona Metro!" } },

    // Row 5: Iberia, Benelux & Ireland
    { id: "lisbon", zoneId: 116, country: "PT", isSwiss: false, regionTag: "PORTUGAL", accent: "#15803d",
      name: { en: "Lisbon", zh: "里斯本", de: "Lissabon" },
      sub: { en: "Belém • Tram 28", zh: "贝伦塔 • 28路电车", de: "Belém • Tram 28" },
      desc: { en: "Torre de Belém on the Tagus River, Terracotta Hills & Yellow Tram 28!", zh: "特茹河畔贝伦塔、红瓦山城与经典28路复古黄电车！", de: "Torre de Belém am Tejo & legendäre gelbe Tram 28!" } },
    { id: "amsterdam", zoneId: 127, country: "NL", isSwiss: false, regionTag: "NETHERLANDS", accent: "#ea580c",
      name: { en: "Amsterdam", zh: "阿姆斯特丹", de: "Amsterdam" },
      sub: { en: "Canals • GVB", zh: "运河山形墙 • 电车", de: "Grachten • GVB" },
      desc: { en: "Herengracht Canal Houses, Brick-Red Dutch Fietspad Bike Lanes & GVB Trams!", zh: "绅士运河山形墙建筑、经典砖红自行车道与GVB电车！", de: "Grachtenhäuser, rote Radwege (Fietspad) & GVB-Tram!" } },
    { id: "brussels", zoneId: 129, country: "BE", isSwiss: false, regionTag: "BELGIUM", accent: "#ca8a04",
      name: { en: "Brussels", zh: "布鲁塞尔", de: "Brüssel" },
      sub: { en: "Atomium • STIB", zh: "原子球塔 • 电车", de: "Atomium • STIB" },
      desc: { en: "Chrome Atomium Spheres, Grand-Place Guildhalls & Eurostar/Thalys Hub!", zh: "银色原子球塔、大广场行会建筑与欧洲之星枢纽！", de: "Atomium, Grand-Place & Eurostar/Thalys-Knotenpunkt!" } },
    { id: "luxembourg", zoneId: 128, country: "LU", isSwiss: false, regionTag: "LUXEMBOURG", accent: "#0ea5e9",
      name: { en: "Luxembourg", zh: "卢森堡", de: "Luxemburg" },
      sub: { en: "Adolphe • Tram", zh: "阿道夫桥 • 免费电车", de: "Adolphe • Tram" },
      desc: { en: "Pont Adolphe Stone Arches, Fortress Gorge & Nationwide Free Public Transit!", zh: "阿道夫石拱大桥、古堡峡谷与全国免费电车！", de: "Adolphe-Brücke, Bock-Kasematten & kostenloser ÖPNV!" } },

    // Row 6: Ireland & Nordic Capitals
    { id: "dublin", zoneId: 121, country: "IE", isSwiss: false, regionTag: "IRELAND", accent: "#16a34a",
      name: { en: "Dublin", zh: "都柏林", de: "Dublin" },
      sub: { en: "The Spire • Luas", zh: "都柏林尖塔 • 轻轨", de: "The Spire • Luas" },
      desc: { en: "O'Connell Street Spire, Georgian Brick Streets & Emerald Luas Light Rail!", zh: "奥康奈尔街银色尖塔、乔治亚红砖街区与Luas轻轨！", de: "The Spire, Georgianische Straßen & Luas-Stadtbahn!" } },
    { id: "oslo", zoneId: 117, country: "NO", isSwiss: false, regionTag: "NORWAY", accent: "#b91c1c",
      name: { en: "Oslo", zh: "奥斯陆", de: "Oslo" },
      sub: { en: "Opera • Fjord", zh: "歌剧院 • 奥斯陆峡湾", de: "Oper • Fjord" },
      desc: { en: "White Marble Oslo Opera House on the Fjord & Blue Trikk Trams!", zh: "峡湾白色大理石奥斯陆歌剧院与北欧蓝电车！", de: "Weißes Opernhaus am Oslofjord & blaue Trikk-Tram!" } },
    { id: "stockholm", zoneId: 118, country: "SE", isSwiss: false, regionTag: "SWEDEN", accent: "#0284c7",
      name: { en: "Stockholm", zh: "斯德哥尔摩", de: "Stockholm" },
      sub: { en: "City Hall • Metro", zh: "市政厅 • 群岛水城", de: "Stadshuset • T" },
      desc: { en: "Golden Three-Crowns City Hall, Gamla Stan Islands & Tunnelbana Metro!", zh: "三王冠市政厅、老城群岛运河与斯德哥尔摩地铁！", de: "Stadshuset, Gamla Stan Inseln & Tunnelbana U-Bahn!" } },
    { id: "copenhagen", zoneId: 119, country: "DK", isSwiss: false, regionTag: "DENMARK", accent: "#dc2626",
      name: { en: "Copenhagen", zh: "哥本哈根", de: "Kopenhagen" },
      sub: { en: "Nyhavn • Metro", zh: "新港彩色屋 • 地铁", de: "Nyhavn • Metro" },
      desc: { en: "Colorful Nyhavn Harbour Gables, Nordic Bike Superhighways & Driverless Metro!", zh: "新港彩色山形墙港口、北欧自行车高速道与无人地铁！", de: "Bunte Nyhavn-Giebel, Radschnellwege & Metro!" } },

    // Row 7: Finland & Iceland (26 Countries Total — Strictly 1 City Per Country!)
    { id: "helsinki", zoneId: 122, country: "FI", isSwiss: false, regionTag: "FINLAND", accent: "#1d4ed8",
      name: { en: "Helsinki", zh: "赫尔辛基", de: "Helsinki" },
      sub: { en: "Cathedral • HSL", zh: "白色大教堂 • 电车", de: "Dom • HSL" },
      desc: { en: "Neoclassical White Cathedral, Baltic Harbour Ferries & Green HSL Trams!", zh: "新古典主义白色大教堂、波罗的海渡轮与HSL绿电车！", de: "Weißer Dom, Ostsee-Fähren & grüne HSL-Tram!" } },
    { id: "reykjavik", zoneId: 120, country: "IS", isSwiss: false, regionTag: "ICELAND", accent: "#0ea5e9",
      name: { en: "Reykjavík", zh: "雷克雅未克", de: "Reykjavík" },
      sub: { en: "Hallgrím • North", zh: "大教堂 • 北大西洋", de: "Hallgrím • Nord" },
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
      drawCrispText(ctx, cName.length > 15 ? cName.slice(0, 14) + "…" : cName, rect.x + 58, rect.y + 22, {
        size: cName.length > 11 ? 11.8 : 13.4, color: selected ? "#fde047" : "#f8fafc", outline: null, maxWidth: 146
      });
      const cSub = locText(city.sub);
      drawCrispText(ctx, cSub.length > 19 ? cSub.slice(0, 18) + "…" : cSub, rect.x + 58, rect.y + 39, {
        size: 9.4, color: "#93c5fd", outline: null, maxWidth: 146
      });
      const rTag = String(city.regionTag || "");
      drawCrispText(ctx, rTag.length > 20 ? rTag.slice(0, 19) + "…" : rTag, rect.x + 58, rect.y + 56, {
        size: 8.4, family: FONT_MONO, color: "#86efac", outline: null, maxWidth: 146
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
          z: 468,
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
          scale: 1.24
        },
        0,
        time || 0
      );
      drawCrispText(ctx, `🎲 ${locText(rollingHero.name)}`, 1078, 498, {
        size: 14.5, align: "center", color: "#fde047", outline: null
      });
      drawCrispText(ctx, `HP ${rollingHero.baseHp} • MP ${rollingHero.baseMp} • ${rollingHero.combatRange === "ranged" ? "RANGED" : "MELEE"}`, 1078, 517, {
        size: 10.2, align: "center", family: FONT_MONO, color: "#86efac", outline: null
      });
    }
    // Clickable Fighter Select Pill right at bottom of Roster Card!
    drawRoundedBox(ctx, 944, 530, 268, 32, 8, "#1e3a8a", "#38bdf8", 1.8);
    drawCrispText(
      ctx,
      currentLang === "zh" ? "🥋 [H] 点击自选 6 位现代主角" : currentLang === "de" ? "🥋 [H] FIGHTER WÄHLEN (6)" : "🥋 [H] PICK YOUR FIGHTER (6)",
      1078,
      551,
      { size: 12.2, align: "center", color: "#fde047", outline: null }
    );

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
    const raw = Math.min(300, 40 + (lv - 1) * 18);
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
    const totalMissions = (window.ZCR && window.ZCR.COUNTRY_MISSIONS && window.ZCR.COUNTRY_MISSIONS.length) || 27;
    drawCrispText(ctx, t("gameOverCantonsLine", { done: cantonsDone, total: totalMissions }), 640, 468, {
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

    // Modern Emergency Hospital Medical Pod & Recovery Badge (NO Golden Medieval Altar!)
    const glow = 0.22 + Math.abs(Math.sin(time * 0.004)) * 0.20;
    ctx.fillStyle = `rgba(16, 185, 129, ${glow})`;
    ctx.beginPath();
    ctx.ellipse(640, 276, 92, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    drawRoundedBox(ctx, 558, 268, 164, 22, 6, "#1e293b", "#38bdf8", 2);
    // Clean Hospital Red-White Medical Cross Crest
    drawRoundedBox(ctx, 622, 156, 36, 36, 8, "#dc2626", "#ffffff", 2);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(637, 163, 6, 22);
    ctx.fillRect(629, 171, 22, 6);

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
