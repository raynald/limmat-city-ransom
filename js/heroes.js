// Multilingual UI (English / 中文 / Deutsch) + All 16 Mythic Heroes across 4 Factions!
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
  const GAME_VERSION = "1.2.2";

  const I18N = {
    en: {
      langLabel: "LANG: EN",
      gameTitle: "LIMMAT CITY RANSOM v1.2.2",
      gameSub: "OPERATION EDELWEISS • 16 MYTHIC HEROES",
      headerSubtitle: "",
      holidayGreeting: "🎄 MERRY CHRISTMAS & HAPPY NEW YEAR 2027 🎆",
      btnHolidayOn: "🎄 HOLIDAY: ON",
      btnHolidayOff: "🎄 HOLIDAY: OFF",
      holidayGiftToast: "🎁 MERRY CHRISTMAS & HAPPY NEW YEAR! +CHF 50 HOLIDAY GIFT!",
      btnMission: "MISSION GUIDE [B]",
      btnCantons: "26 CANTONS [C]",
      btnStats: "STATS [TAB]",
      btnCrtOff: "CRT: OFF",
      btnCrtOn: "CRT: ON",
      btnSoundOn: "SOUND: ON [M]",
      btnSoundOff: "SOUND: OFF [M]",
      ctrlMove: "Move / Climb",
      ctrlCombat: "3-Hit Combo / Jump / ↓+J Slam",
      ctrlSkills: "Hero Skills (4 = Lv.6 Ult)",
      ctrlRobot: "Robot [F] / Bike [V]",
      ctrlItem: "Use HP/MP Item",
      ctrlInteract: "Shop / Enter Station / Rega / Lift",
      ctrlMenus: "Mission / Stats",
      titleBanner: "=== SELECT LANGUAGE & EMBARK ON YOUR GLOBAL MISSION ===",
      titleLine1: "1. CHOOSE FROM 16 MYTHIC HEROES at the start & begin on BAHNHOFSTRASSE!",
      titleLine2: "2. SOLVE ZÜRICH FOXTRAIL, learn Swiss at Hallenbad Oerlikon & visit Interlaken!",
      titleLine3: "3. ENTER STATIONS [E] for SBB, Airlines & 🚁 REGA Helicopter from Alpine peaks!",
      titleLine4: "4. BATTLE ENEMIES WITH HERO SKILLS & pay CHF at the Altar to revive if fallen!",
      titleLine5: "5. SWITCH UI LANGUAGE ANYTIME: English • 中文 • Deutsch!",
      titleStartBtn: "CLICK OR PRESS [ENTER / SPACE] TO CHOOSE YOUR HERO!",
      heroSelectTitle: "CHOOSE YOUR STARTING MYTHIC HERO (LOCKED FOR THIS CAMPAIGN!)",
      heroSelectHint: "[◄/►/▲/▼ or CLICK] Select Hero   •   [R] Random   •   [L] Language   •   [ENTER / SPACE] Start!",
      heroRandomBtn: "🎲 RANDOM [R]",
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
      mysteryJackpot: "❓ SERENDIPITY: +CHF {chf} JACKPOT!!",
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
      cantonsModalTitle: "🇨🇭 SWISS CONFEDERATION PASSPORT — ALL 26 CANTONS",
      cantonsModalSub: "Complete the mission in ALL 26 Swiss Cantons via SBB to break Big Ueli's Final Shield!",
      cantonsResume: "[C / ESC] RESUME   •   ENTER ANY SBB BAHNHOF [E] TO TRAVEL ACROSS ALL 26 CANTONS",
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
      altarSub: "Higher Hero Levels require more Swiss Francs (CHF) to resurrect!",
      altarHeroLine: "{hero}  •  LEVEL {lv}",
      altarCostLine: "RESURRECTION COST:  CHF {cost}",
      altarWalletLine: "YOUR WALLET:  CHF {chf}",
      altarReviveBtn: "[ENTER / SPACE / J]  PAY CHF {cost} TO RESURRECT AT FULL HP & MP!",
      altarBrokeWarn: "⚠️ INSUFFICIENT FUNDS! You need CHF {cost} (short by CHF {short})!",
      altarSwisslosBtn: "[L] TRY EMERGENCY SWISSLOS SCRATCH (CHF 10 — WIN UP TO CHF 600)",
      altarBailoutBtn: "[B] CONSULATE EMERGENCY BAILOUT TO BAHNHOFSTRASSE (COSTS ALL CHF & 50% XP)",
      altarRestartBtn: "[R] START A NEW CAMPAIGN",
      altarRevivedMsg: "⚱️ RESURRECTING (-CHF {cost})...",
      altarBailoutMsg: "🏥 EMERGENCY BAILOUT TO BAHNHOFSTRASSE!",
      autoReviveToast: "⚱️ ALTAR RESURRECTION (-CHF {cost}) — 10s!",
      resurrectBannerTitle: "⚱️ HERO FALLEN — ALTAR RESURRECTION IN PROGRESS ({sec}s)",
      resurrectBannerSubPaid: "Paid CHF {cost}  •  Remaining Wallet: CHF {chf}  •  Recharging 100% HP & MP",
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
      statusCleanseHint: "Wait {sec}s or press [U] Swiss Food / [1-4] Shield-Ult to recover!",
      gameOverTitle: "💀 GAME OVER — HERO FALLEN!",
      gameOverSub: "Not enough Swiss Francs (CHF) left to pay the Level {lv} Resurrection Fee!",
      gameOverCantonsLine: "SWISS CANTONS COMPLETED:  {done} / 26",
      gameOverRestartBtn: "CLICK OR PRESS [ENTER / SPACE / R] TO START A NEW GAME",
      mapLegendDone: "Completed Canton",
      mapLegendTodo: "Uncompleted Canton",
      mapLegendHere: "Current Location",
      hudMissionGuidePill: "📋 MISSION GUIDE [B]",
      tankBoardToast: "🛡️ SWISS PANZER 87 TANK BOARDED! [J / CLICK] 120MM CANNON • [K] COAX MG • [F] EXIT!",
      tankExitToast: "🛡️ EXITED PANZER 87 TANK — PRESS [E / F] NEAR TANK TO RE-BOARD!",
      tankBreakToast: "💥 PANZER 87 DAMAGED! RETURN TO TANK DEPOT [E] FOR RESERVE TANK!",
      tankDeployToast: "🔧 RESERVE SWISS PANZER 87 DEPLOYED! FULL 650 ARMOR HP!",
      hudHintTankExit: "🛡️ TANK {hp}HP [F] EXIT",
      hudHintTankEnter: "🛡️ PANZER 87 [E/F] DRIVE"
    },
    zh: {
      langLabel: "语言: 中文",
      gameTitle: "利马特河物语 v1.2.2：雪绒花行动",
      gameSub: "四大奇幻阵营 • 16位神话英雄",
      headerSubtitle: "",
      holidayGreeting: "🎄 圣诞快乐 · 2027 新年大吉 🎆",
      btnHolidayOn: "🎄 节日主题: 开",
      btnHolidayOff: "🎄 节日主题: 关",
      holidayGiftToast: "🎁 圣诞快乐 · 新年大吉！获赠节日红包 +CHF 50！",
      btnMission: "任务指南 [B]",
      btnCantons: "瑞士26州 [C]",
      btnStats: "状态 [TAB]",
      btnCrtOff: "扫描线: 关",
      btnCrtOn: "扫描线: 开",
      btnSoundOn: "音效: 开 [M]",
      btnSoundOff: "音效: 关 [M]",
      ctrlMove: "移动 / 爬梯",
      ctrlCombat: "三连击 / 跳跃 / ↓+J空砸",
      ctrlSkills: "英雄技能 (4键=6级大招)",
      ctrlRobot: "机甲[F] / 单车滑板[V]",
      ctrlItem: "使用红蓝补给",
      ctrlInteract: "进店 / 进车站 / Rega停机坪 / 电梯",
      ctrlMenus: "任务 / 状态",
      titleBanner: "=== 选择界面语言，从班霍夫大街开启传奇特工之旅 ===",
      titleLine1: "1. 开局从四大奇幻阵营16位非人神话英雄中选定本局英雄，从班霍夫大街出发！",
      titleLine2: "2. 破解苏黎世狐狸踪迹，在奥尔利孔泳池学瑞士德语，前往因特拉肯！",
      titleLine3: "3. 走到车站/机场按 [E] 进站乘车，高山更可搭乘瑞士 🚁 REGA 直升机直飞各大城市！",
      titleLine4: "4. 敌人同样拥有强力英雄技能！阵亡需在英雄祭坛花钱买活（等级越高越贵）！",
      titleLine5: "5. 随时切换纯正界面语言：English • 中文 • Deutsch！",
      titleStartBtn: "点击画面或按 [ENTER / 空格] 选择你的初始神话英雄！",
      heroSelectTitle: "选择本局初始神话英雄（开局锁定，不可中途更换！）",
      heroSelectHint: "[方向键 / 点击] 选择英雄   •   [R] 随机英雄   •   [L] 语言   •   [ENTER / 空格] 出发！",
      heroRandomBtn: "🎲 随机 [R]",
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
      mysteryJackpot: "❓ 奇遇问号箱：暴富 +CHF {chf}！！",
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
      cantonsModalTitle: "🇨🇭 瑞士联邦通行证 —— 全境 26 州任务与州旗总览",
      cantonsModalSub: "乘 SBB 列车完成瑞士全部 26 个州的任务，方可击破最终头目联邦护盾通关！",
      cantonsResume: "按 [C / ESC] 返回街道   •   在任意 SBB 火车站按 [E] 乘车前往各州完成任务",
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
      altarSub: "英雄等级越高，在祭坛买活复活所需的瑞士法郎 (CHF) 越昂贵！",
      altarHeroLine: "{hero}  •  当前等级 LV.{lv}",
      altarCostLine: "祭坛买活费用:  CHF {cost}",
      altarWalletLine: "当前钱包余额:  CHF {chf}",
      altarReviveBtn: "[ENTER / 空格 / J]  支付 CHF {cost} 立即满血满蓝复活！",
      altarBrokeWarn: "⚠️ 余额不足以买活！需要 CHF {cost}（还差 CHF {short}）！",
      altarSwisslosBtn: "[L] 孤注一掷刮一张瑞士彩票 (CHF 10 — 最高赢 CHF 600)",
      altarBailoutBtn: "[B] 领事馆紧急救援回班霍夫大街（清空全部现金并损失50%经验）",
      altarRestartBtn: "[R] 重新开始新游戏",
      altarRevivedMsg: "⚱️ 圣光祭坛复活中 (-CHF {cost})…",
      altarBailoutMsg: "🏥 领事馆紧急救援回班霍夫大街！",
      autoReviveToast: "⚱️ 自动扣除 CHF {cost} 开启10秒复活仪式！",
      resurrectBannerTitle: "⚱️ 英雄阵亡 —— 圣光祭坛正在复活英雄 ({sec}秒)",
      resurrectBannerSubPaid: "已自动扣除 CHF {cost}  •  剩余余额: CHF {chf}  •  正在充满100%生命与魔法",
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
      statusCleanseHint: "倒计时 {sec}秒后自动恢复（可按 [U] 吃瑞士美食或开护盾/大招立即解除）！",
      gameOverTitle: "💀 游戏结束 (GAME OVER) —— 资金不足无法复活！",
      gameOverSub: "当前剩余瑞士法郎不足以支付 {lv} 级英雄的复活费用！",
      gameOverCantonsLine: "本局已完成瑞士州任务:  {done} / 26 州",
      gameOverRestartBtn: "点击画面或按 [ENTER / 空格 / R] 重新开始新游戏",
      mapLegendDone: "已完成该州任务",
      mapLegendTodo: "未完成该州任务",
      mapLegendHere: "当前所在州",
      hudMissionGuidePill: "📋 任务指南 [B]",
      tankBoardToast: "🛡️ 已驾驶瑞士豹2主战坦克！[J / 点击] 120mm主炮 • [K] 同轴机枪 • [F] 下车！",
      tankExitToast: "🛡️ 已离开瑞士主战坦克 —— 靠近坦克按 [E / F] 重新驾驶！",
      tankBreakToast: "💥 坦克装甲损毁！返回左侧坦克补给坪按 [E] 呼叫备用坦克！",
      tankDeployToast: "🔧 备用瑞士87式豹2坦克已空投部署！满编 650 装甲！",
      hudHintTankExit: "🛡️ 坦克 {hp}HP [F] 下车",
      hudHintTankEnter: "🛡️ 87式坦克 [E/F] 驾驶"
    },
    de: {
      langLabel: "SPRACHE: DE",
      gameTitle: "LIMMAT CITY RANSOM v1.2.2",
      gameSub: "OPERATION EDELWEISS • 16 MYTHISCHE HELDEN",
      headerSubtitle: "",
      holidayGreeting: "🎄 FROHE WEIHNACHTEN & EIN GUTES NEUES JAHR 2027 🎆",
      btnHolidayOn: "🎄 FESTTAG: EIN",
      btnHolidayOff: "🎄 FESTTAG: AUS",
      holidayGiftToast: "🎁 FROHE FESTTAGE & GUTES NEUES JAHR! +CHF 50 GESCHENK!",
      btnMission: "MISSIONS-GUIDE [B]",
      btnCantons: "26 KANTONE [C]",
      btnStats: "WERTE [TAB]",
      btnCrtOff: "CRT: AUS",
      btnCrtOn: "CRT: EIN",
      btnSoundOn: "TON: EIN [M]",
      btnSoundOff: "TON: AUS [M]",
      ctrlMove: "Bewegen / Leiter",
      ctrlCombat: "3er-Kombo / Sprung / ↓+J Slam",
      ctrlSkills: "Helden-Skills (4 = Lv.6 Ult)",
      ctrlRobot: "Roboter Ein/Aus",
      ctrlItem: "HP/MP-Item nutzen",
      ctrlInteract: "Laden / Station / Rega / Lift",
      ctrlMenus: "Mission / Werte",
      titleBanner: "=== SPRACHE WÄHLEN & AN DER BAHNHOFSTRASSE STARTEN ===",
      titleLine1: "1. WÄHLE ZU BEGINN EINEN DER 16 MYTHISCHEN HELDEN & starte an der Bahnhofstrasse!",
      titleLine2: "2. ZÜRICH FOXTRAIL lösen, im Hallenbad Oerlikon Schwiizerdütsch lernen & nach Interlaken!",
      titleLine3: "3. STATIONEN BETRETEN [E] für SBB, Airlines & 🚁 REGA-Helikopter von den Bergen!",
      titleLine4: "4. GEGNER NUTZEN HELDEN-SKILLS! Wiederbelebung am Heldenaltar kostet je nach Stufe CHF!",
      titleLine5: "5. SPRACHE JEDERZEIT WECHSELN: English • 中文 • Deutsch!",
      titleStartBtn: "KLICKEN ODER [ENTER / LEERTASTE] ZUR HELDENAUSWAHL!",
      heroSelectTitle: "WÄHLE DEINEN START-HELDEN (FÜR DIESE KAMPAGNE FESTGELEGT!)",
      heroSelectHint: "[PFEILTASTEN / KLICK] Held wählen   •   [R] Zufall   •   [L] Sprache   •   [ENTER] Start!",
      heroRandomBtn: "🎲 ZUFALL [R]",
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
      mysteryJackpot: "❓ GLÜCKSBOX: +CHF {chf} JACKPOT!!",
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
      cantonsModalTitle: "🇨🇭 EIDGENOSSENSCHAFTS-PASS — ALLE 26 SCHWEIZER KANTONE",
      cantonsModalSub: "Schliesse in ALLEN 26 Schweizer Kantonen per SBB die Mission ab, um Big Uelis Schild zu brechen!",
      cantonsResume: "[C / ESC] WEITER   •   AM SBB-BAHNHOF [E] IN ALLE 26 KANTONE REISEN",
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
      altarSub: "Je höher die Heldenstufe, desto teurer ist die Wiederbelebung in CHF!",
      altarHeroLine: "{hero}  •  STUFE {lv}",
      altarCostLine: "WIEDERBELEBUNGSKOSTEN:  CHF {cost}",
      altarWalletLine: "DEIN GUTHABEN:  CHF {chf}",
      altarReviveBtn: "[ENTER / LEERTASTE / J]  CHF {cost} ZAHLEN & VOLL WIEDERBELEBEN!",
      altarBrokeWarn: "⚠️ NICHT GENUG CHF! Du brauchst CHF {cost} (es fehlen CHF {short})!",
      altarSwisslosBtn: "[L] NOTFALL-SWISSLOS RUBBELN (CHF 10 — BIS CHF 600 GEWINNEN)",
      altarBailoutBtn: "[B] NOTFALL-RÜCKTRANSPORT ZUR BAHNHOFSTRASSE (KOSTET ALLE CHF & 50% EP)",
      altarRestartBtn: "[R] NEUE KAMPAGNE STARTEN",
      altarRevivedMsg: "⚱️ WIEDERBELEBUNG LÄUFT (-CHF {cost})…",
      altarBailoutMsg: "🏥 NOTFALL-RETTUNG ZUR BAHNHOFSTRASSE!",
      autoReviveToast: "⚱️ ALTAR-WIEDERBELEBUNG (-CHF {cost}) — 10s!",
      resurrectBannerTitle: "⚱️ HELD GEFALLEN — AUFERSTEHUNG AM ALTAR ({sec}s)",
      resurrectBannerSubPaid: "CHF {cost} abgezogen  •  Restguthaben: CHF {chf}  •  100% LP & MP laden",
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
      statusCleanseHint: "Endet in {sec}s — oder [U] Schweizer Spezialität / [1-4] Schild nutzen!",
      gameOverTitle: "💀 GAME OVER — NICHT GENUG CHF ZUR WIEDERBELEBUNG!",
      gameOverSub: "Dein Guthaben reicht nicht für die Stufe-{lv}-Wiederbelebung!",
      gameOverCantonsLine: "ABGESCHLOSSENE SCHWEIZER KANTONE:  {done} / 26",
      gameOverRestartBtn: "KLICKEN ODER [ENTER / LEERTASTE / R] FÜR NEUES SPIEL",
      mapLegendDone: "Kanton erledigt",
      mapLegendTodo: "Kanton offen",
      mapLegendHere: "Aktueller Ort",
      hudMissionGuidePill: "📋 MISSIONS-GUIDE [B]",
      tankBoardToast: "🛡️ SCHWEIZER PANZER 87 ÜBERNOMMEN! [J / KLICK] 120MM KANONE • [K] MG • [F] AUSSTEIGEN!",
      tankExitToast: "🛡️ PANZER 87 VERLASSEN — [E / F] BEIM PANZER ZUM EINSTEIGEN!",
      tankBreakToast: "💥 PANZER 87 BESCHÄDIGT! AM DEPOT [E] RESERVEPANZER ANFORDERN!",
      tankDeployToast: "🔧 RESERVE-PANZER 87 EINGESETZT! VOLLE 650 PANZERUNG!",
      hudHintTankExit: "🛡️ PANZER {hp}HP [F] RAUS",
      hudHintTankEnter: "🛡️ PANZER 87 [E/F] FAHREN"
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

  // --- 4 MYTHIC REALM FACTIONS ---
  const HERO_FACTIONS = [
    { id: "human", color: "#2563eb", border: "#93c5fd", name: { en: "RADIANT ARCHONS", zh: "圣光神裔", de: "LICHT-ARCHONTEN" } },
    { id: "orc", color: "#dc2626", border: "#fca5a5", name: { en: "SAVAGE CLAN", zh: "狂野兽裔", de: "WILDE HORDE" } },
    { id: "undead", color: "#7e22ce", border: "#d8b4fe", name: { en: "UNDYING LEGION", zh: "永夜军团", de: "UNTOTE LEGION" } },
    { id: "nightelf", color: "#15803d", border: "#86efac", name: { en: "MOONLIT WILDS", zh: "月影森灵", de: "MONDWALD-WESEN" } }
  ];

  // --- ALL 16 MYTHIC HEROES (4 FACTIONS × 4 HEROES — TRUE PASSIVES & AUTHENTIC ACTIVE KITS!) ---
  const MYTHIC_HEROES = [
    // ==================== 1. RADIANT ARCHONS (4) ====================
    {
      id: "paladin",
      race: "human",
      attr: { en: "STR • Radiant Bastion", zh: "力量 • 圣光壁垒", de: "STR • Licht-Bastion" },
      name: { en: "Dawn Knight", zh: "黎明圣卫", de: "Morgenritter" },
      skin: "#f4c29f", hair: "#eab308", shirt: "#e2e8f0", pants: "#1d4ed8", accent: "#facc15", style: "paladin",
      baseHp: 98, baseMp: 65, passive: "devotion",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#facc15", kind: "holy_light",
          name: { en: "Holy Light", zh: "圣光术", de: "Heiliges Licht" },
          desc: { en: "Heals +45 HP & blasts nearby enemies with golden light", zh: "恢复自身生命并用圣光灼烧前方敌人", de: "Heilt LP & trifft Feinde mit heiligem Licht" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 300, color: "#fef08a", kind: "divine_shield",
          name: { en: "Divine Shield", zh: "神圣护盾", de: "Gottesschild" },
          desc: { en: "4.5s Golden Invulnerability Shield!", zh: "4.5秒无敌圣盾，免疫一切伤害！", de: "4,5 Sek. unverwundbarer goldener Schild!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "devotion", color: "#38bdf8", kind: "passive_devotion",
          name: { en: "Devotion Aura", zh: "专注光环(被动)", de: "Hingabe-Aura" },
          desc: { en: "[PASSIVE] Automatically grants +38% Holy Armor at all times!", zh: "【被动常驻】自动提升38%神圣护甲减伤，无需按键！", de: "[PASSIV] Gewährt dauerhaft automatisch +38% Rüstung!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#eab308", kind: "ult_resurrection",
          name: { en: "Avenging Resurrection", zh: "圣光天罚·复苏", de: "Auferstehung" },
          desc: { en: "Full HP heal + Golden Crusader form & sky light pillars!", zh: "生命回满，化身圣光十字军降下天罚光柱！", de: "Volle LP + Kreuzfahrer-Form & Himmelslicht!" } }
      ]
    },
    {
      id: "archmage",
      race: "human",
      attr: { en: "INT • Glacial Conjurer", zh: "智力 • 极寒秘术", de: "INT • Eismagier" },
      name: { en: "Frost Magus", zh: "冰霜大贤", de: "Frostmagus" },
      skin: "#f4c29f", hair: "#f8fafc", shirt: "#1d4ed8", pants: "#1e3a8a", accent: "#38bdf8", style: "archmage",
      baseHp: 80, baseMp: 95, passive: "brilliance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 160, color: "#38bdf8", kind: "blizzard",
          name: { en: "Blizzard", zh: "暴风雪", de: "Blizzard" },
          desc: { en: "Rains waves of falling ice shards ahead for 3.5s, chilling foes!", zh: "在前方持续降下多波暴风雪冰锥并冰缓敌人！", de: "Lässt 3,5s lang Eissplitter-Wellen herabregnen!" } },
        { slot: 2, unlockLv: 2, mpCost: 24, cdTicks: 280, color: "#0284c7", kind: "summon_water",
          name: { en: "Water Elemental", zh: "召唤水元素", de: "Wasserelementar" },
          desc: { en: "Summons a cresting Water Elemental shooting hydro-bolts!", zh: "召唤巨浪水元素持续发射水箭攻击敌人！", de: "Beschwört ein kämpfendes Wasserelementar!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "brilliance", color: "#7dd3fc", kind: "passive_brilliance",
          name: { en: "Brilliance Aura", zh: "辉煌光环(被动)", de: "Brillanz-Aura" },
          desc: { en: "[PASSIVE] Automatically boosts Mana Regeneration by 3.2x!", zh: "【被动常驻】自动提供3.2倍高速魔法回复，无需按键！", de: "[PASSIV] Automatisch 3,2x schnellere MP-Regeneration!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#60a5fa", kind: "ult_archmage",
          name: { en: "Mass Teleport Storm", zh: "群体传送·奥术风暴", de: "Massenteleport-Sturm" },
          desc: { en: "[MOUSE TARGET] Click destination to teleport you & allies + 10s Comet Storm!", zh: "【鼠标点选】点击任意位置群体瞬移并降下10秒奥术彗星雨！", de: "[MAUSZIEL] Klicke Zielort für Massenteleport & 10s Kometensturm!" } }
      ]
    },
    {
      id: "mountain_king",
      race: "human",
      attr: { en: "STR • Thunder Brawler", zh: "力量 • 震岳战神", de: "STR • Donnerkrieger" },
      name: { en: "Alpine Thane", zh: "雷锤岩王", de: "Alpen-Than" },
      skin: "#eab696", hair: "#b45309", shirt: "#475569", pants: "#1e293b", accent: "#93c5fd", style: "mk",
      baseHp: 104, baseMp: 60, passive: "bash",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 165, color: "#60a5fa", kind: "storm_bolt",
          name: { en: "Storm Bolt", zh: "风暴之锤", de: "Sturmhammer" },
          desc: { en: "Hurls a spinning lightning hammer dealing heavy dmg + 3s Stun!", zh: "投掷旋转雷神战锤造成高额伤害并眩晕3秒！", de: "Wirft Donnerhammer für Schaden & 3s Betäubung!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 195, color: "#38bdf8", kind: "thunder_clap",
          name: { en: "Thunder Clap", zh: "雷霆一击", de: "Donnerschlag" },
          desc: { en: "Slams the ground with a shockwave ring, blasting & slowing foes!", zh: "猛击地面释放雷霆震波，重创并大幅减速周围敌人！", de: "Donnerwelle erschüttert & verlangsamt nahe Feinde!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "bash", color: "#fbbf24", kind: "passive_bash",
          name: { en: "Bash", zh: "重击(被动)", de: "Zwergenhieb" },
          desc: { en: "[PASSIVE] Attacks automatically have 32% chance for +18 dmg & Stun!", zh: "【被动常驻】普通攻击自动有32%概率附加额外伤害并眩晕！", de: "[PASSIV] Angriffe haben automatisch 32% Betäubungschance!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#cbd5e1", kind: "ult_avatar",
          name: { en: "Avatar", zh: "天神下凡", de: "Avatar" },
          desc: { en: "Grows into a Giant Stone Colossus (+90 HP, Armor & Power)!", zh: "变身巨型石像战神（+90生命、超高护甲与攻击）！", de: "Wird zum riesigen Steinkoloss (+90 LP & Kraft)!" } }
      ]
    },
    {
      id: "blood_mage",
      race: "human",
      attr: { en: "INT • Flame & Arcana", zh: "智力 • 炽焰秘法", de: "INT • Feuermagier" },
      name: { en: "Solar Mage", zh: "烈阳炎尊", de: "Sonnenmagier" },
      skin: "#fde68a", hair: "#facc15", shirt: "#b91c1c", pants: "#450a0a", accent: "#4ade80", style: "bloodmage",
      baseHp: 82, baseMp: 92, passive: "siphon",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 20, cdTicks: 175, color: "#ef4444", kind: "flame_strike",
          name: { en: "Flame Strike", zh: "烈焰风暴", de: "Flammenstoß" },
          desc: { en: "Erupts a roaring pillar of fire burning foes ahead for 3.5s!", zh: "在地面燃起冲天烈焰火柱，持续焚烧区域内敌人！", de: "Entfesselt eine brennende Feuersäule für 3,5s!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 185, color: "#4ade80", kind: "banish",
          name: { en: "Banish", zh: "放逐", de: "Verbannen" },
          desc: { en: "Turns foes emerald-ethereal, slowing them & amplifying spell dmg!", zh: "使敌人虚无减速并承受+50%额外魔法伤害！", de: "Verlangsamt Gegner & verstärkt Magieschaden!" } },
        { slot: 3, unlockLv: 4, mpCost: 10, cdTicks: 200, color: "#38bdf8", kind: "siphon_mana",
          name: { en: "Siphon Mana", zh: "法力虹吸", de: "Manasauger" },
          desc: { en: "Drains enemy MP via arcane tether directly into your Mana bar!", zh: "用奥术光束抽取敌人的魔法值补充自身MP！", de: "Entzieht Feinden MP und füllt eigenes Mana!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#f97316", kind: "ult_phoenix",
          name: { en: "Phoenix", zh: "召唤凤凰", de: "Phönix" },
          desc: { en: "Summons a blazing winged Phoenix soaring overhead & firing bolts!", zh: "召唤展翼浴火凤凰盘旋高空，持续投射烈焰弹！", de: "Ruft einen fliegenden Feuer-Phönix herbei!" } }
      ]
    },

    // ==================== 2. SAVAGE CLAN (4) ====================
    {
      id: "blademaster",
      race: "orc",
      attr: { en: "AGI • Steel Swordmaster", zh: "敏捷 • 疾风剑侠", de: "AGI • Sturm-Fechter" },
      name: { en: "Crimson Ronin", zh: "绯刃剑豪", de: "Stahl-Ronin" },
      skin: "#fce0c8", hair: "#0f172a", shirt: "#b91c1c", pants: "#1e293b", accent: "#facc15", style: "blademaster",
      baseHp: 88, baseMp: 65, passive: "crit",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 240, color: "#f87171", kind: "wind_walk",
          name: { en: "Wind Walk", zh: "疾风步", de: "Windlauf" },
          desc: { en: "Stealth +60% Move Speed for 6s; next attack deals 2.5x Backstab!", zh: "进入半透明隐身并提升60%移动速度6秒，破隐首刀2.5倍暴击！", de: "Tarnung & +60% Lauftempo für 6s + 2,5x Schattenschlag!" } },
        { slot: 2, unlockLv: 2, mpCost: 18, cdTicks: 260, color: "#38bdf8", kind: "mirror_image",
          name: { en: "Mirror Image", zh: "镜像分身", de: "Spiegelbild" },
          desc: { en: "Creates 2 Crimson Ronin illusion decoys that distract foes & deal light chip dmg!", zh: "分出2个绯刃剑豪幻象迷惑吸引敌人（幻象仅造成微量伤害）并解除负面状态！", de: "Erzeugt 2 täuschende Stahl-Ronin-Illusionen als Köder!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "crit", color: "#fde047", kind: "passive_crit",
          name: { en: "Critical Strike", zh: "致命一击(被动)", de: "Kritischer Schlag" },
          desc: { en: "[PASSIVE] Attacks automatically have 30%+ chance for 2.5x Red Crit!", zh: "【被动常驻】普通攻击自动有30%+概率打出2.5倍红字暴击！", de: "[PASSIV] Automatisch 30%+ Chance auf 2,5x Krit-Treffer!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#dc2626", kind: "ult_bladestorm",
          name: { en: "Bladestorm", zh: "剑刃风暴", de: "Klingensturm" },
          desc: { en: "Spins into a deadly steel cyclone shredding all nearby foes (8s)!", zh: "化身为高速旋转的剑刃风暴，持续撕裂周围强敌！", de: "Tödlicher Klingenwirbel zerfetzt nahe Gegner (8s)!" } }
      ]
    },
    {
      id: "far_seer",
      race: "orc",
      attr: { en: "INT • Wolf-Rider Mystic", zh: "智力 • 风暴狼魂", de: "INT • Wolfs-Seher" },
      name: { en: "Storm Oracle", zh: "雷狼祭司", de: "Sturm-Orakel" },
      skin: "#22c55e", hair: "#f8fafc", shirt: "#7c2d12", pants: "#1e293b", accent: "#38bdf8", style: "farseer",
      baseHp: 84, baseMp: 90, passive: null,
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 155, color: "#38bdf8", kind: "chain_lightning",
          name: { en: "Chain Lightning", zh: "闪电链", de: "Kettenblitz" },
          desc: { en: "Hurls arcing blue lightning jumping across 4 enemies!", zh: "释放跳跃4名敌人的高能连环闪电链！", de: "Schleudert Kettenblitz über bis zu 4 Feinde!" } },
        { slot: 2, unlockLv: 2, mpCost: 14, cdTicks: 180, color: "#fde047", kind: "far_sight",
          name: { en: "Far Sight", zh: "透视/风暴之眼", de: "Fernsicht" },
          desc: { en: "Reveals enemy weakpoints (+35% Crit for 6s) & zaps nearby foes!", zh: "洞察敌人弱点（6秒内暴击率+35%）并电击周围敌人！", de: "Deckt Schwachstellen auf (+35% Krit für 6s)!" } },
        { slot: 3, unlockLv: 4, mpCost: 24, cdTicks: 290, color: "#a8a29e", kind: "feral_spirit",
          name: { en: "Feral Spirit", zh: "野性狼魂", de: "Wolfsgeist" },
          desc: { en: "Summons 2 Spirit Timber Wolves that pounce & maul enemies!", zh: "召唤2只真实的幽灵座狼扑咬街道上的敌人！", de: "Beschwört 2 echte Geisterwölfe zum Angriff!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#d97706", kind: "ult_earthquake",
          name: { en: "Earthquake", zh: "地震术", de: "Erdbeben" },
          desc: { en: "Violently shakes the whole street, slowing & toppling foes!", zh: "引发全屏大地震，持续震倒并重创所有敌人！", de: "Erschüttert die ganze Straße & wirft Feinde um!" } }
      ]
    },
    {
      id: "tauren_chieftain",
      race: "orc",
      attr: { en: "STR • Earthshaker Titan", zh: "力量 • 巨斧图腾", de: "STR • Erdbeben-Titan" },
      name: { en: "Earth Titan", zh: "撼地蛮尊", de: "Erd-Titan" },
      skin: "#78350f", hair: "#451a03", shirt: "#b91c1c", pants: "#292524", accent: "#facc15", style: "tauren",
      baseHp: 112, baseMp: 60, passive: "endurance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 160, color: "#facc15", kind: "shockwave",
          name: { en: "Shockwave", zh: "冲击波", de: "Schockwelle" },
          desc: { en: "Fires a golden earth wave piercing ALL enemies in front!", zh: "挥动图腾发出贯穿前方的黄金大地冲击波！", de: "Goldene Erdwelle durchschlägt alle Feinde!" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 210, color: "#fb923c", kind: "war_stomp",
          name: { en: "War Stomp", zh: "战争践踏", de: "Kriegsdonner" },
          desc: { en: "Mighty hoof stomp shockwave stunning nearby foes for 3.5s!", zh: "猛踏地面释放震波，将周围所有敌人震晕3.5秒！", de: "Donnernder Huftritt betäubt Feinde für 3,5s!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "endurance", color: "#4ade80", kind: "passive_endurance",
          name: { en: "Endurance Aura", zh: "耐久光环(被动)", de: "Ausdauer-Aura" },
          desc: { en: "[PASSIVE] Automatically boosts Move Speed (+24%) & Attack Speed!", zh: "【被动常驻】自动提升24%移动速度与出招速度，无需按键！", de: "[PASSIV] Automatisch +24% Lauf- & Angriffstempo!" } },
        { slot: 4, unlockLv: 6, mpCost: 55, cdTicks: 10800, color: "#fde047", kind: "ult_reincarnation",
          name: { en: "Reincarnation", zh: "重生·先祖之魂", de: "Reinkarnation" },
          desc: { en: "Free auto-revive on death (3m CD) + Ancestral Titan empowerment!", zh: "阵亡免费满血重生(3分钟冷却)，亦可主动唤醒先祖战魂！", de: "Gratis-Wiedergeburt bei Tod (3m CD) + Ahnen-Titanenkraft!" } }
      ]
    },
    {
      id: "shadow_hunter",
      race: "orc",
      attr: { en: "AGI • Spirit Witchdoctor", zh: "敏捷 • 灵蛇秘术", de: "AGI • Geister-Schamane" },
      name: { en: "Hex Stalker", zh: "咒灵萨满", de: "Fluch-Pirscher" },
      skin: "#0d9488", hair: "#ef4444", shirt: "#7e22ce", pants: "#1e1b4b", accent: "#4ade80", style: "shadowhunter",
      baseHp: 86, baseMp: 85, passive: null,
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 155, color: "#4ade80", kind: "healing_wave",
          name: { en: "Healing Wave", zh: "医疗波", de: "Heilwelle" },
          desc: { en: "Emerald voodoo wave heals +48 HP & bounces across foes!", zh: "翠绿治疗波恢复自身48点生命并弹射伤敌！", de: "Smaragdwelle heilt +48 LP & schockt Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 215, color: "#a855f7", kind: "hex",
          name: { en: "Hex", zh: "妖术", de: "Verhexung" },
          desc: { en: "Hexes enemies into helpless hopping frogs for 4 seconds!", zh: "将敌人变成毫无还手之力的小青蛙4秒！", de: "Verwandelt Gegner 4 Sek. in hilflose Frösche!" } },
        { slot: 3, unlockLv: 4, mpCost: 22, cdTicks: 260, color: "#eab308", kind: "serpent_ward",
          name: { en: "Serpent Ward", zh: "毒蛇守卫(蛇棒)", de: "Schlangenzauber" },
          desc: { en: "Summons 2 Cobra Totem Wards spitting venom firebolts!", zh: "在地面插下2根眼镜蛇图腾守卫，自动喷射毒火攻击！", de: "Platziert 2 feuerspeiende Kobra-Totems!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#facc15", kind: "ult_voodoo",
          name: { en: "Spirit Totem Barrier", zh: "灵界巫盾", de: "Geister-Barriere" },
          desc: { en: "Invulnerable spirit barrier pulsing hex bolts (9s)!", zh: "开启无敌灵界屏障并持续发射暗影灵弹（9秒）！", de: "Unverwundbare Geister-Barriere mit Schattenblitzen!" } }
      ]
    },

    // ==================== 3. UNDYING LEGION (4) ====================
    {
      id: "death_knight",
      race: "undead",
      attr: { en: "STR • Dread Rider", zh: "力量 • 暗影铁骑", de: "STR • Schattenreiter" },
      name: { en: "Runic Knight", zh: "符文黑骑", de: "Runenritter" },
      skin: "#cbd5e1", hair: "#f8fafc", shirt: "#1e1b4b", pants: "#090d16", accent: "#4ade80", style: "dk",
      baseHp: 98, baseMp: 72, passive: "unholy",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#4ade80", kind: "death_coil",
          name: { en: "Death Coil", zh: "死亡缠绕", de: "Todesmantel" },
          desc: { en: "Fires an unholy skull projectile that damages foes & heals +30 HP!", zh: "发射邪恶骷髅飞弹重创敌人并恢复自身生命！", de: "Unheiliges Schädelgeschoss schadet & heilt +30 LP!" } },
        { slot: 2, unlockLv: 2, mpCost: 14, cdTicks: 190, color: "#a855f7", kind: "death_pact",
          name: { en: "Death Pact", zh: "死亡契约", de: "Todespakt" },
          desc: { en: "Dark runeblade pact restoring +55 HP & empowering strikes!", zh: "汲取暗影符文之力，瞬间恢复55生命并强化攻击！", de: "Runenpakt stellt +55 LP wieder her!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "unholy", color: "#22c55e", kind: "passive_unholy",
          name: { en: "Unholy Aura", zh: "邪恶光环(被动)", de: "Unheilige Aura" },
          desc: { en: "[PASSIVE] Automatically grants +22% Move Speed & constant HP Regen!", zh: "【被动常驻】自动提升22%移速并持续恢复生命，无需按键！", de: "[PASSIV] Automatisch +22% Tempo & ständige LP-Heilung!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#10b981", kind: "ult_animate_dead",
          name: { en: "Animate Dead", zh: "操纵死尸", de: "Totenerweckung" },
          desc: { en: "Raises 2 Armored Skeletal Death-Knights to slash your foes!", zh: "召唤2名全副武装的不死骷髅骑士挥剑横扫强敌！", de: "Erweckt 2 gepanzerte Skelett-Ritter zum Kampf!" } }
      ]
    },
    {
      id: "lich",
      race: "undead",
      attr: { en: "INT • Cryo Necromancer", zh: "智力 • 永冻冥法", de: "INT • Eis-Phantom" },
      name: { en: "Glacier Wraith", zh: "霜骨冰灵", de: "Frostphantom" },
      skin: "#bae6fd", hair: "#38bdf8", shirt: "#3b0764", pants: "#0f172a", accent: "#38bdf8", style: "lich",
      baseHp: 80, baseMp: 98, passive: null,
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 150, color: "#38bdf8", kind: "frost_nova",
          name: { en: "Frost Nova", zh: "霜冻新星", de: "Frostnova" },
          desc: { en: "Detonates a freezing ice ring damaging & chilling nearby foes!", zh: "引爆刺骨冰霜新星，重创并冰缓范围内所有敌人！", de: "Eisexplosion schadet & unterkühlt alle Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 210, color: "#7dd3fc", kind: "frost_armor",
          name: { en: "Frost Armor", zh: "霜甲术", de: "Frostrüstung" },
          desc: { en: "Encases hero in icy crystal plates reducing dmg & freezing attackers!", zh: "凝聚寒冰护甲大幅减伤并冻结近身攻击者！", de: "Eisrüstung senkt Schaden & friert Angreifer ein!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 220, color: "#a855f7", kind: "dark_ritual",
          name: { en: "Dark Ritual", zh: "黑暗仪式", de: "Dunkles Ritual" },
          desc: { en: "Sacrifices 14 HP to instantly restore +65 MP & blast nearby foes!", zh: "献祭14点生命，瞬间恢复65点魔法并震退周围敌人！", de: "Opfert 14 LP für sofortige +65 MP!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#dc2626", kind: "ult_death_decay",
          name: { en: "Abyssal Decay", zh: "深渊凋零", de: "Abgrund-Verfall" },
          desc: { en: "Crimson vortex drains % Max HP from ALL enemies on screen!", zh: "召唤深渊凋零漩涡，按百分比抽干全屏敌人生命！", de: "Todeswirbel entzieht allen Gegnern % Max-LP!" } }
      ]
    },
    {
      id: "dreadlord",
      race: "undead",
      attr: { en: "STR • Vampire Sovereign", zh: "力量 • 暗夜蝠王", de: "STR • Nacht-Souverän" },
      name: { en: "Blood Baron", zh: "猩红血爵", de: "Blutbaron" },
      skin: "#94a3b8", hair: "#090d16", shirt: "#4c1d95", pants: "#111827", accent: "#ef4444", style: "dreadlord",
      baseHp: 96, baseMp: 74, passive: "vampiric",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 155, color: "#a855f7", kind: "carrion_swarm",
          name: { en: "Crimson Bats", zh: "血蝠狂潮", de: "Blutfledermäuse" },
          desc: { en: "Launches a flying swarm of vampire bats tearing through foes!", zh: "释放成群振翅吸血蝙蝠穿透前方所有敌人！", de: "Fliegender Fledermausschwarm durchdringt Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 205, color: "#818cf8", kind: "sleep",
          name: { en: "Sleep", zh: "催眠术", de: "Schlaf" },
          desc: { en: "Puts nearby foes into deep Zzz slumber for 4s!", zh: "使周围敌人陷入4秒深度沉睡无法行动！", de: "Versetzt nahe Gegner 4 Sek. in Tiefschlaf!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "vampiric", color: "#ef4444", kind: "passive_vampiric",
          name: { en: "Vampiric Aura", zh: "吸血光环(被动)", de: "Vampir-Aura" },
          desc: { en: "[PASSIVE] Melee attacks automatically heal 35% of damage dealt!", zh: "【被动常驻】近战攻击自动吸取35%伤害转化为自身生命！", de: "[PASSIV] Nahkampf heilt automatisch 35% des Schadens!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#22c55e", kind: "ult_inferno",
          name: { en: "Inferno", zh: "地狱火", de: "Inferno" },
          desc: { en: "Crashes a blazing Infernal Meteor stunning foes & summoning Golem!", zh: "天降绿色地狱火陨石震晕全屏，并召唤巨型地狱火石魔作战！", de: "Höllenmeteor betäubt alle & beschwört Höllenbestie!" } }
      ]
    },
    {
      id: "crypt_lord",
      race: "undead",
      attr: { en: "STR • Chitin Colossus", zh: "力量 • 铁壳战虫", de: "STR • Panzer-Titan" },
      name: { en: "Scarab Titan", zh: "圣甲巨擘", de: "Skarabäus-Lord" },
      skin: "#4338ca", hair: "#1e1b4b", shirt: "#312e81", pants: "#090d16", accent: "#fbbf24", style: "cryptlord",
      baseHp: 114, baseMp: 64, passive: "thorns",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 165, color: "#a855f7", kind: "impale",
          name: { en: "Impale", zh: "穿刺", de: "Aufspießen" },
          desc: { en: "Jagged stone spikes erupt underground, launching & stunning foes!", zh: "一排巨型地刺破土而出，将敌人高高击飞并眩晕！", de: "Erdstacheln brechen hervor, schleudern hoch & betäuben!" } },
        { slot: 2, unlockLv: 2, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "thorns", color: "#fbbf24", kind: "passive_carapace",
          name: { en: "Spiked Carapace", zh: "尖刺外壳(被动)", de: "Stachelpanzer" },
          desc: { en: "[PASSIVE] Automatically grants +22% Armor & reflects 40% melee dmg!", zh: "【被动常驻】自动增加22%甲壳护甲并反弹40%近战伤害！", de: "[PASSIV] Automatisch +22% Rüstung & 40% Schadensreflexion!" } },
        { slot: 3, unlockLv: 4, mpCost: 22, cdTicks: 260, color: "#4ade80", kind: "carrion_beetles",
          name: { en: "Carrion Beetles", zh: "腐尸甲虫", de: "Aaskäfer" },
          desc: { en: "Summons 2 horned armored Scarab Beetles to maul enemies!", zh: "召唤2只长角重甲圣甲虫持续追击撕咬敌人！", de: "Ruft 2 gehörnte Skarabäus-Käfer zum Kampf!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#84cc16", kind: "ult_locust",
          name: { en: "Locust Swarm", zh: "蝗虫群", de: "Heuschreckenschwarm" },
          desc: { en: "Orbiting locust cloud devours enemies & heals you for 11s!", zh: "释放环绕周身的食人蝗虫群撕咬强敌并持续为您回血！", de: "Heuschreckenschwarm frisst Feinde & heilt dich!" } }
      ]
    },

    // ==================== 4. MOONLIT WILDS (4) ====================
    {
      id: "demon_hunter",
      race: "nightelf",
      attr: { en: "AGI • Emerald Duelist", zh: "敏捷 • 幽焰游侠", de: "AGI • Smaragd-Duellant" },
      name: { en: "Veiled Glaive", zh: "盲眼双刃", de: "Schleier-Klinge" },
      skin: "#c4b5fd", hair: "#090d16", shirt: "#3b0764", pants: "#1e1b4b", accent: "#4ade80", style: "demonhunter",
      baseHp: 90, baseMp: 70, passive: "evasion",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 165, color: "#a855f7", kind: "mana_burn",
          name: { en: "Mana Burn", zh: "法力燃烧(抽魔法)", de: "Manabrand" },
          desc: { en: "Fel beam drains enemy MP & deals bonus burn damage!", zh: "邪能射线抽干敌人MP并造成高额燃烧伤害！", de: "Entzieht Gegnern MP & fügt Brandschaden zu!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 220, color: "#4ade80", kind: "immolation",
          name: { en: "Immolation", zh: "献祭", de: "Feuerbrand" },
          desc: { en: "Engulfs you in swirling green fel-flames burning nearby foes (6s)!", zh: "周身燃起翠绿献祭邪焰环，持续灼烧周围所有敌人(6秒)！", de: "Umhüllt dich 6s mit brennenden grünen Teufelsflammen!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "evasion", color: "#38bdf8", kind: "passive_evasion",
          name: { en: "Evasion", zh: "闪避(被动)", de: "Ausweichen" },
          desc: { en: "[PASSIVE] Automatically dodges 35%+ of enemy attacks!", zh: "【被动常驻】自动拥有35%+概率完全闪避敌人攻击，无需按键！", de: "[PASSIV] Weicht automatisch 35%+ aller Angriffe aus!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#22c55e", kind: "ult_metamorphosis",
          name: { en: "Metamorphosis", zh: "恶魔变身", de: "Metamorphose" },
          desc: { en: "Winged Shadow Demon (+65 HP) hurling Ranged Chaos Fireballs!", zh: "变身双翼恶魔形态（+65生命），普攻发射远程混沌火球！", de: "Geflügelter Dämon (+65 LP) mit Chaos-Feuerbällen!" } }
      ]
    },
    {
      id: "keeper",
      race: "nightelf",
      attr: { en: "INT • Ancient Forest Druid", zh: "智力 • 古林德鲁伊", de: "INT • Urwald-Hüter" },
      name: { en: "Stag Druid", zh: "森冠鹿灵", de: "Hirschdruide" },
      skin: "#a78bfa", hair: "#15803d", shirt: "#166534", pants: "#78350f", accent: "#4ade80", style: "keeper",
      baseHp: 86, baseMp: 92, passive: "thorns",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 20, cdTicks: 185, color: "#22c55e", kind: "entangle",
          name: { en: "Entangling Roots", zh: "纠缠根须(缠绕)", de: "Wucherwurzeln" },
          desc: { en: "Roots nearby enemies in place for 3.8s + Nature DoT!", zh: "召唤荆棘根须将敌人死死缠绕定身3.8秒并持续扣血！", de: "Wurzelt Feinde für 3,8s fest + Naturschaden!" } },
        { slot: 2, unlockLv: 2, mpCost: 24, cdTicks: 270, color: "#16a34a", kind: "force_nature",
          name: { en: "Awaken Treants", zh: "古树唤醒", de: "Baumwächter" },
          desc: { en: "Summons 2 walking Forest Treants with bark fists to pummel foes!", zh: "召唤2棵真实的森林树人守卫迈步挥拳痛击敌人！", de: "Beschwört 2 echte Baumriesen-Treants zum Kampf!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "thorns", color: "#84cc16", kind: "passive_thorns",
          name: { en: "Thorns Aura", zh: "荆棘光环(被动)", de: "Dornen-Aura" },
          desc: { en: "[PASSIVE] Automatically reflects 42% of melee damage onto attackers!", zh: "【被动常驻】自动将敌人42%的近战伤害反弹回去，无需按键！", de: "[PASSIV] Reflektiert automatisch 42% Nahkampfschaden!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#38bdf8", kind: "ult_tranquility",
          name: { en: "Tranquility", zh: "宁静", de: "Gelassenheit" },
          desc: { en: "Rains healing emerald droplets restoring HP rapidly across 9s!", zh: "降下翡翠生命甘霖，持续大量回复生命！", de: "Heilender Naturregen füllt LP rasch wieder auf!" } }
      ]
    },
    {
      id: "priestess",
      race: "nightelf",
      attr: { en: "AGI • Starlight Archer", zh: "敏捷 • 星辉射手", de: "AGI • Sternenschützin" },
      name: { en: "Lunar Huntress", zh: "银月游弓", de: "Mond-Jägerin" },
      skin: "#e9d5ff", hair: "#38bdf8", shirt: "#1e3a8a", pants: "#312e81", accent: "#e0f2fe", style: "potm",
      baseHp: 84, baseMp: 86, passive: "trueshot",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 145, color: "#f97316", kind: "searing_arrows",
          name: { en: "Searing Arrows", zh: "灼热之箭", de: "Sengende Pfeile" },
          desc: { en: "Shoots blazing feathered fire-arrows across the street!", zh: "连射燃烧的烈焰羽箭贯穿远方敌人！", de: "Feuert brennende Feuerpfeile über die Straße!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 185, color: "#7dd3fc", kind: "owl_scout",
          name: { en: "Scout Owl", zh: "猫头鹰侦察", de: "Eulen-Späher" },
          desc: { en: "Summons a silver Moon Owl swooping overhead & boosting Crit!", zh: "召唤银月猫头鹰盘旋俯冲敌群，并大幅提升暴击率！", de: "Silbereule kreist über Feinden & erhöht Krit-Chance!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 0, isPassive: true, passiveKind: "trueshot", color: "#fde047", kind: "passive_trueshot",
          name: { en: "Trueshot Aura", zh: "强击光环(被动)", de: "Volltreffer-Aura" },
          desc: { en: "[PASSIVE] Automatically boosts all Attack & Arrow Damage by +30%!", zh: "【被动常驻】自动提升30%所有攻击与箭矢伤害，无需按键！", de: "[PASSIV] Erhöht automatisch allen Schaden um +30%!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 10800, color: "#e0f2fe", kind: "ult_starfall",
          name: { en: "Starfall", zh: "群星坠落(流星雨)", de: "Sternenregen" },
          desc: { en: "Calls down visible shooting stars onto ALL enemies (9s)!", zh: "召唤璀璨流星雨连续9秒从天而降轰炸全屏敌人！", de: "Ruft 9s lang leuchtende Sternschnuppen auf alle Feinde!" } }
      ]
    },
    {
      id: "warden",
      race: "nightelf",
      attr: { en: "AGI • Dusk Assassin", zh: "敏捷 • 影刃刺客", de: "AGI • Nacht-Assassine" },
      name: { en: "Umbra Sentinel", zh: "暮影哨卫", de: "Schatten-Wache" },
      skin: "#d8b4fe", hair: "#1e1b4b", shirt: "#14532d", pants: "#090d16", accent: "#a855f7", style: "warden",
      baseHp: 88, baseMp: 80, passive: null,
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 150, color: "#cbd5e1", kind: "fan_of_knives",
          name: { en: "Fan of Knives", zh: "刀扇", de: "Dolchfächer" },
          desc: { en: "Hurls a radial 360° burst of spinning silver daggers!", zh: "向四周360°极速旋射一圈银色飞刀重创群敌！", de: "Schleudert ringsum 360° silberne Wurfdolche!" } },
        { slot: 2, unlockLv: 2, mpCost: 12, cdTicks: 120, color: "#a855f7", kind: "blink",
          name: { en: "Blink", zh: "闪烁", de: "Teleport" },
          desc: { en: "[MOUSE TARGET] Click any spot on street/platform to shadow-teleport!", zh: "【鼠标点选】点击任意位置瞬间暗影闪烁并解除束缚！", de: "[MAUSZIEL] Klicke Zielpunkt für sofortigen Schatten-Teleport!" } },
        { slot: 3, unlockLv: 4, mpCost: 22, cdTicks: 195, color: "#22c55e", kind: "shadow_strike",
          name: { en: "Shadow Strike", zh: "暗影突袭(毒镖)", de: "Schattenschlag" },
          desc: { en: "Hurls a poisoned crescent glaive dealing burst + venom slow!", zh: "投掷剧毒新月飞镖，造成高额爆发与持续毒伤减速！", de: "Giftgleve verursacht hohen Sofort- & Giftschaden!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 10800, color: "#9333ea", kind: "ult_vengeance",
          name: { en: "Dusk Revenant", zh: "暮影化身", de: "Nacht-Avatar" },
          desc: { en: "Transforms into Obsidian Dusk Revenant + Shadow Clone!", zh: "化身黑曜暮影神灵并召唤暗影分身协同作战！", de: "Wird zum Obsidian-Nachtavatar samt Schattenklon!" } }
      ]
    }
  ];

  const SKILL_TARGET_SPECS = {
    // 1. Exact Destination Teleports (Click any spot / platform on screen!)
    ult_archmage: { mode: "blink", radius: 115, icon: "☄️" },
    blink: { mode: "blink", radius: 72, icon: "✨" },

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

    // 4. 2.5D Directional Skillshot Lines / Cones!
    shockwave: { mode: "line", radius: 340, icon: "🌊" },
    carrion_swarm: { mode: "line", radius: 340, icon: "🦇" },
    impale: { mode: "line", radius: 310, icon: "🦂" },
    searing_arrows: { mode: "line", radius: 360, icon: "🏹" }
  };

  function getSkillTargetSpec(skKey) {
    return SKILL_TARGET_SPECS[skKey] || { mode: "none", radius: 0, icon: "★" };
  }

  function getHeroById(heroId) {
    return MYTHIC_HEROES.find((h) => h.id === heroId) || MYTHIC_HEROES[0];
  }

  function syncDOMLanguage() {
    if (typeof document === "undefined") return;
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setTxt("marquee-h1", t("gameTitle"));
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
        `<div class="ctrl-group"><kbd>WASD</kbd> ${t("ctrlMove")}</div>` +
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

  // --- FULL 16-HERO SELECTION SCREEN (4 RACE COLUMNS × 4 HEROES) ---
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
      // Gentle Festive Winter Snowfall on Hero Select!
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
    drawRoundedBox(ctx, 24, 14, W - 48, 56, 12, holOn ? "#14532d" : "#1e293b", "#facc15", 2.5);
    drawCrispText(ctx, holOn ? `🎄 ${t("heroSelectTitle")}` : t("heroSelectTitle"), 46, 49, { size: 22, color: "#fde047" });
    if (holOn) {
      // Twinkling Christmas Fairy-Light String along top edge of Hero Select header!
      const bulbCols = ["#ef4444", "#fde047", "#4ade80", "#38bdf8"];
      for (let bx = 48; bx < 920; bx += 44) {
        const idxB = Math.floor(bx / 44);
        const lit = Math.floor(time / 320 + idxB) % 2 === 0;
        ctx.fillStyle = bulbCols[idxB % bulbCols.length];
        ctx.globalAlpha = lit ? 0.95 : 0.4;
        ctx.beginPath();
        ctx.arc(bx, 16, lit ? 4 : 2.8, 0, Math.PI * 2);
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
      drawRoundedBox(ctx, lx, 22, 96, 40, 8, active ? "#16a34a" : "#0f172a", active ? "#fde047" : "#475569", 2);
      drawCrispText(ctx, lg.label, lx + 48, 48, {
        size: 14.5,
        align: "center",
        color: active ? "#ffffff" : "#cbd5e1",
        outline: null
      });
    });

    // 4 Faction Columns × 4 Heroes Grid (x: 24..884)
    HERO_FACTIONS.forEach((race, col) => {
      const cx = 24 + col * 216;
      drawRoundedBox(ctx, cx, 82, 206, 38, 8, race.color, race.border, 2);
      drawCrispText(ctx, locText(race.name), cx + 103, 107, {
        size: 14,
        align: "center",
        color: "#ffffff",
        outline: null
      });

      const raceHeroes = MYTHIC_HEROES.filter((h) => h.race === race.id);
      raceHeroes.forEach((hero, row) => {
        const globalIdx = MYTHIC_HEROES.indexOf(hero);
        const hy = 130 + row * 116;
        const selected = globalIdx === selIndex;

        drawRoundedBox(
          ctx,
          cx,
          hy,
          206,
          106,
          10,
          selected ? "#1e3a8a" : "#0f172a",
          selected ? "#fde047" : "#334155",
          selected ? 3 : 1.5
        );

        // Illuminated Faction Pedestal + Mini Hero Portrait
        ctx.save();
        ctx.beginPath();
        ctx.rect(cx + 3, hy + 3, 72, 100);
        ctx.clip();
        ctx.fillStyle = selected ? "rgba(250, 204, 21, 0.22)" : "rgba(56, 189, 248, 0.12)";
        ctx.beginPath();
        ctx.ellipse(cx + 40, hy + 90, 28, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        drawFighter(
          ctx,
          {
            x: cx + 40,
            z: hy + 90,
            y: 0,
            facing: 1,
            state: selected ? "walk" : "idle",
            isPlayer: true,
            heroStyle: hero.style,
            shirt: hero.shirt,
            pants: hero.pants,
            skin: hero.skin,
            hair: hero.hair,
            accent: hero.accent,
            scale: ["archmage", "farseer", "dk", "potm", "keeper", "cryptlord", "tauren"].includes(hero.style) ? 0.62 : 0.68
          },
          0,
          time
        );
        ctx.restore();

        const heroCardName = locText(hero.name);
        drawCrispText(ctx, heroCardName, cx + 76, hy + 34, {
          size: heroCardName.length >= 14 ? 13.5 : 15,
          color: selected ? "#fde047" : "#f8fafc",
          outline: null
        });
        drawCrispText(ctx, locText(hero.attr), cx + 76, hy + 56, {
          size: 11.5,
          color: "#7dd3fc",
          outline: null
        });
        drawCrispText(ctx, `HP ${hero.baseHp} • MP ${hero.baseMp}`, cx + 76, hy + 78, {
          size: 11,
          family: FONT_MONO,
          color: "#86efac",
          outline: null
        });
      });
    });

    // Right Detail Panel for Selected Hero (x: 896..1256)
    const selHero = MYTHIC_HEROES[selIndex] || MYTHIC_HEROES[0];
    const selRace = HERO_FACTIONS.find((r) => r.id === selHero.race) || HERO_FACTIONS[0];
    drawRoundedBox(ctx, 896, 82, 360, 506, 14, "#0f172a", selRace.border, 2.5);

    drawCrispText(ctx, locText(selHero.name), 1076, 118, { size: 24, align: "center", color: "#fde047" });
    drawCrispText(ctx, `${locText(selRace.name)}  •  ${locText(selHero.attr)}`, 1076, 142, {
      size: 12.5,
      align: "center",
      color: "#93c5fd",
      outline: null
    });

    // Spotlight Pedestal & Animated Large Showcase Hero Preview
    const stagePhase = Math.floor(time / 900) % 3;
    const previewState = stagePhase === 0 ? "walk" : stagePhase === 1 ? "punch" : "idle";
    ctx.save();
    const spotGrad = ctx.createRadialGradient(1076, 232, 10, 1076, 232, 86);
    spotGrad.addColorStop(0, "rgba(56, 189, 248, 0.28)");
    spotGrad.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = spotGrad;
    ctx.fillRect(916, 150, 320, 125);
    ctx.fillStyle = "rgba(250, 204, 21, 0.22)";
    ctx.strokeStyle = selRace.border || "#fde047";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(1076, 260, 58, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawFighter(
      ctx,
      {
        x: 1076,
        z: 260,
        y: 0,
        facing: -1,
        state: previewState,
        stateTimer: previewState === "punch" ? 8 : 0,
        attackMaxTimer: 15,
        comboStep: (Math.floor(time / 900) % 3) + 1,
        isPlayer: true,
        heroStyle: selHero.style,
        shirt: selHero.shirt,
        pants: selHero.pants,
        skin: selHero.skin,
        hair: selHero.hair,
        accent: selHero.accent,
        scale: ["archmage", "farseer", "dk", "potm", "keeper", "cryptlord", "tauren"].includes(selHero.style) ? 1.16 : 1.28
      },
      0,
      time
    );

    // List all 4 Mythic Skills of the Selected Hero in Current Language!
    selHero.skills.forEach((sk, idx) => {
      const sy = 278 + idx * 74;
      drawRoundedBox(ctx, 912, sy, 328, 66, 8, "#162033", sk.color, 2);
      const lvTag = sk.slot === 4 ? `[4 • ${t("ultTag")}]` : `[${sk.slot} • Lv.${sk.unlockLv}]`;
      drawCrispText(ctx, `${lvTag} ${locText(sk.name)}`, 924, sy + 24, {
        size: 14.5,
        color: "#fde047",
        outline: null
      });
      const cdTicksVal = computeSkillCooldownTicks(sk, idx);
      const cdDisplay =
        cdTicksVal >= 3600 && cdTicksVal % 3600 === 0
          ? `${cdTicksVal / 3600}m`
          : `${Math.round(cdTicksVal / 60)}s`;
      const rightBadge = sk.isPassive
        ? t("hudPassiveAuto")
        : `${computeSkillMpCost(sk, Math.max(1, sk.unlockLv || 1))}+ MP • ${cdDisplay}`;
      drawCrispText(ctx, rightBadge, 1228, sy + 24, {
        size: 11.5,
        align: "right",
        family: FONT_MONO,
        color: sk.isPassive ? "#4ade80" : "#38bdf8",
        outline: null
      });
      const rawDesc = locText(sk.desc);
      const shortDesc = rawDesc.length > 42 ? rawDesc.slice(0, 41) + "…" : rawDesc;
      drawCrispText(ctx, shortDesc, 924, sy + 48, {
        size: 11.5,
        color: "#e2e8f0",
        outline: null
      });
    });

    // Bottom Random Hero Button + Confirm Start Bar
    drawRoundedBox(ctx, 24, 604, 232, 52, 12, "#1d4ed8", "#fde047", 2.5);
    drawCrispText(ctx, t("heroRandomBtn"), 140, 636, {
      size: 16.5,
      align: "center",
      color: "#fde047"
    });
    drawRoundedBox(ctx, 268, 604, W - 292, 52, 12, "#16a34a", "#ffffff", 2.5);
    drawCrispText(ctx, t("heroSelectHint"), 268 + (W - 292) / 2, 636, {
      size: 16,
      align: "center",
      color: "#ffffff"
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

    drawRoundedBox(ctx, 240, 352, W - 480, 142, 12, "#162033", "#ef4444", 2.5);
    drawCrispText(ctx, t("altarCostLine", { cost }), 640, 392, {
      size: 22,
      align: "center",
      family: FONT_MONO,
      color: "#fde047"
    });
    drawCrispText(ctx, t("altarWalletLine", { chf }), 640, 428, {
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

    // Level-Scaled Fee Table Preview
    drawCrispText(
      ctx,
      "Lv.1: CHF 50  •  Lv.2: CHF 135  •  Lv.3: CHF 250  •  Lv.4: CHF 405  •  Lv.5: CHF 600  •  Lv.6: CHF 825+",
      640,
      350,
      { size: 12.5, align: "center", family: FONT_MONO, color: "#94a3b8", outline: null }
    );

    // Cost vs Wallet Box
    drawRoundedBox(ctx, 250, 368, W - 500, 88, 12, "#162033", canAfford ? "#4ade80" : "#ef4444", 2.5);
    drawCrispText(ctx, t("altarCostLine", { cost }), 640, 404, {
      size: 23,
      align: "center",
      family: FONT_MONO,
      color: "#fde047"
    });
    drawCrispText(ctx, t("altarWalletLine", { chf: player.chf }), 640, 438, {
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
      drawCrispText(ctx, t("altarReviveBtn", { cost }), 640, 532, {
        size: 19,
        align: "center",
        color: "#ffffff"
      });
    } else {
      drawCrispText(ctx, t("altarBrokeWarn", { cost, short: cost - player.chf }), 640, 504, {
        size: 16.5,
        align: "center",
        color: "#fca5a5"
      });
      if (player.chf >= 10) {
        drawRoundedBox(ctx, 230, 518, W - 460, 40, 9, "#15803d", "#fde047", 2);
        drawCrispText(ctx, t("altarSwisslosBtn"), 640, 544, {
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
    getSkillTargetSpec,
    syncDOMLanguage,
    drawHeroSelectScreen,
    computeSkillMpCost,
    computeSkillCooldownTicks,
    computeAltarReviveCost,
    drawAltarReviveScreen,
    drawGameOverScreen
  });
})();
