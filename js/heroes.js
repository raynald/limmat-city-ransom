// Multilingual UI (English / 中文 / Deutsch) + All 16 Mythic Heroes across 4 Factions!
(function () {
  "use strict";

  let currentLang = "en"; // "en" | "zh" | "de"

  const I18N = {
    en: {
      langLabel: "LANG: EN",
      gameTitle: "LIMMAT CITY RANSOM",
      gameSub: "OPERATION EDELWEISS • 16 MYTHIC HEROES",
      headerSubtitle: "ZÜRICH • REGA ALPS • INTERLAKEN • MUNICH • LONDON • TORONTO / VANCOUVER • SEOUL • SINGAPORE",
      btnMission: "MISSION [B]",
      btnStats: "STATS [TAB]",
      btnCrtOff: "CRT: OFF",
      btnCrtOn: "CRT: ON",
      btnSoundOn: "SOUND: ON [M]",
      btnSoundOff: "SOUND: OFF [M]",
      ctrlMove: "Move",
      ctrlCombat: "Punch / Kick / Jump",
      ctrlSkills: "Hero Skills (4 = Lv.6 Ult)",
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
      heroSelectHint: "[◄/►/▲/▼ or CLICK] Select Hero   •   [L] Switch Language   •   [ENTER / SPACE / J] Start at Bahnhofstrasse!",
      primaryAttr: "CLASS",
      passiveTag: "PASSIVE",
      ultTag: "LV.6 ULT",
      hudHp: "HP",
      hudMp: "MP",
      hudWallet: "WALLET",
      hudPocketReady: "[U] USE ITEM",
      hudLockedLv: "LV.",
      hudCooldown: "CD",
      hudNeedMp: "NEED {mp} MP! BUY POTIONS AT SHOP!",
      hudUnlockAt: "UNLOCKS AT LV.{lv}!",
      hudSkillCd: "COOLDOWN: {sec}s",
      hudMiss: "EVADED!",
      hudCrit: "CRITICAL!",
      hudRooted: "ROOTED",
      hudStunned: "STUNNED",
      hudHexed: "HEXED",
      hudSlept: "ASLEEP",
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
      altarRevivedMsg: "⚱️ RESURRECTED AT ALTAR (-CHF {cost})!",
      altarBailoutMsg: "🏥 EMERGENCY BAILOUT TO BAHNHOFSTRASSE!"
    },
    zh: {
      langLabel: "语言: 中文",
      gameTitle: "利马特河物语：雪绒花行动",
      gameSub: "四大奇幻阵营 • 16位神话英雄",
      headerSubtitle: "苏黎世班霍夫大街 • REGA高山救援 • 因特拉肯 • 慕尼黑 • 伦敦 • 加拿大 • 首尔 • 新加坡",
      btnMission: "任务 [B]",
      btnStats: "状态 [TAB]",
      btnCrtOff: "扫描线: 关",
      btnCrtOn: "扫描线: 开",
      btnSoundOn: "音效: 开 [M]",
      btnSoundOff: "音效: 关 [M]",
      ctrlMove: "移动/游泳/滑雪",
      ctrlCombat: "拳击 / 脚踢 / 跳跃",
      ctrlSkills: "英雄技能 (4键=6级大招)",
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
      heroSelectHint: "[方向键 / 鼠标点击] 选择英雄   •   [L] 切换语言   •   [ENTER / 空格 / J] 从班霍夫大街出发！",
      primaryAttr: "定位",
      passiveTag: "被动",
      ultTag: "6级大招",
      hudHp: "生命",
      hudMp: "魔法",
      hudWallet: "瑞士法郎",
      hudPocketReady: "[U] 使用补给",
      hudLockedLv: "{lv}级解锁",
      hudCooldown: "冷却",
      hudNeedMp: "需要 {mp} 点魔法！请去商店购买补蓝药水！",
      hudUnlockAt: "需达到 {lv} 级解锁！",
      hudSkillCd: "技能冷却中: {sec}秒",
      hudMiss: "闪避！",
      hudCrit: "致命暴击！",
      hudRooted: "缠绕",
      hudStunned: "眩晕",
      hudHexed: "妖术变蛙",
      hudSlept: "催眠",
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
      altarRevivedMsg: "⚱️ 英雄祭坛买活成功 (-CHF {cost})！",
      altarBailoutMsg: "🏥 领事馆紧急救援回班霍夫大街！"
    },
    de: {
      langLabel: "SPRACHE: DE",
      gameTitle: "LIMMAT CITY RANSOM",
      gameSub: "OPERATION EDELWEISS • 16 MYTHISCHE HELDEN",
      headerSubtitle: "BAHNHOFSTRASSE • REGA ALPEN • INTERLAKEN • MÜNCHEN • LONDON • KANADA • SEOUL • SINGAPUR",
      btnMission: "MISSION [B]",
      btnStats: "WERTE [TAB]",
      btnCrtOff: "CRT: AUS",
      btnCrtOn: "CRT: EIN",
      btnSoundOn: "TON: EIN [M]",
      btnSoundOff: "TON: AUS [M]",
      ctrlMove: "Bewegen",
      ctrlCombat: "Schlag / Tritt / Sprung",
      ctrlSkills: "Helden-Skills (4 = Lv.6 Ult)",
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
      heroSelectHint: "[PFEILTASTEN / KLICK] Held wählen   •   [L] Sprache   •   [ENTER / LEERTASTE] Start Bahnhofstrasse!",
      primaryAttr: "KLASSE",
      passiveTag: "PASSIV",
      ultTag: "ST.6 ULT",
      hudHp: "LP",
      hudMp: "MP",
      hudWallet: "GUTHABEN",
      hudPocketReady: "[U] ITEM BEREIT",
      hudLockedLv: "ST.",
      hudCooldown: "CD",
      hudNeedMp: "{mp} MP NÖTIG! KAUFE MANATRÄNKE IM LADEN!",
      hudUnlockAt: "FREIGESCHALTET AB STUFE {lv}!",
      hudSkillCd: "ABKLINGZEIT: {sec}s",
      hudMiss: "AUSGEWICHEN!",
      hudCrit: "KRITISCH!",
      hudRooted: "GEWURZELT",
      hudStunned: "BETÄUBT",
      hudHexed: "VERHEXT",
      hudSlept: "SCHLAF",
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
      altarRevivedMsg: "⚱️ AM ALTAR WIEDERBELEBT (-CHF {cost})!",
      altarBailoutMsg: "🏥 NOTFALL-RETTUNG ZUR BAHNHOFSTRASSE!"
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
    { id: "undead", color: "#7e22ce", border: "#d8b4fe", name: { en: "UNDYING LEGION", zh: "亡灵天灾", de: "UNTOTE LEGION" } },
    { id: "nightelf", color: "#15803d", border: "#86efac", name: { en: "MOONLIT WILDS", zh: "月影森灵", de: "MONDWALD-WESEN" } }
  ];

  // --- ALL 16 MYTHIC HEROES (4 FACTIONS × 4 HEROES) ---
  const MYTHIC_HEROES = [
    // ==================== 1. RADIANT ARCHONS (4) ====================
    {
      id: "paladin",
      race: "human",
      attr: { en: "STR • Holy Tank", zh: "力量 • 圣光肉盾", de: "STR • Heiliger Tank" },
      name: { en: "Paladin", zh: "圣骑士", de: "Paladin" },
      skin: "#f4c29f", hair: "#eab308", shirt: "#e2e8f0", pants: "#1d4ed8", accent: "#facc15", style: "paladin",
      baseHp: 98, baseMp: 65, passive: "devotion",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#facc15", kind: "holy_light",
          name: { en: "Holy Light", zh: "圣光术", de: "Heiliges Licht" },
          desc: { en: "Heals +45 HP & blasts nearby enemies with golden light", zh: "恢复自身生命并用圣光灼烧前方敌人", de: "Heilt LP & trifft Feinde mit heiligem Licht" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 300, color: "#fef08a", kind: "divine_shield",
          name: { en: "Divine Shield", zh: "神圣护盾", de: "Gottesschild" },
          desc: { en: "4.5s Golden Invulnerability Shield!", zh: "4.5秒无敌圣盾，免疫一切伤害！", de: "4,5 Sek. unverwundbarer goldener Schild!" } },
        { slot: 3, unlockLv: 4, mpCost: 20, cdTicks: 210, color: "#38bdf8", kind: "holy_slam",
          name: { en: "Devotion Smite", zh: "专注圣锤", de: "Hingabe-Schmettern" },
          desc: { en: "Passive +35% Armor & active holy warhammer shock!", zh: "被动提升35%护甲，主动挥锤震退周围敌人", de: "Passiv +35% Rüstung & heiliger Hammerschlag" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1200, color: "#eab308", kind: "ult_resurrection",
          name: { en: "Avenging Resurrection", zh: "圣光天罚·复苏", de: "Auferstehung" },
          desc: { en: "Full HP heal + Golden Crusader form & sky light pillars!", zh: "生命回满，化身圣光十字军降下天罚光柱！", de: "Volle LP + Kreuzfahrer-Form & Himmelslicht!" } }
      ]
    },
    {
      id: "archmage",
      race: "human",
      attr: { en: "INT • Frost Mage", zh: "智力 • 暴雪法师", de: "INT • Erzmagier" },
      name: { en: "Archmage", zh: "大法师", de: "Erzmagier" },
      skin: "#f4c29f", hair: "#f8fafc", shirt: "#1d4ed8", pants: "#1e3a8a", accent: "#38bdf8", style: "archmage",
      baseHp: 80, baseMp: 95, passive: "brilliance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 160, color: "#38bdf8", kind: "blizzard",
          name: { en: "Blizzard", zh: "暴风雪", de: "Blizzard" },
          desc: { en: "Rains shards of ice onto enemies ahead & slows them", zh: "在前方降下暴风雪冰锥并减速敌人", de: "Eissplitter-Regen verlangsamt und trifft Gegner" } },
        { slot: 2, unlockLv: 2, mpCost: 24, cdTicks: 280, color: "#0284c7", kind: "summon_water",
          name: { en: "Water Elemental", zh: "召唤水元素", de: "Wasserelementar" },
          desc: { en: "Summons a Water Elemental shooting hydro-bolts!", zh: "召唤水元素持续发射水箭攻击敌人！", de: "Beschwört ein kämpfendes Wasserelementar!" } },
        { slot: 3, unlockLv: 4, mpCost: 14, cdTicks: 190, color: "#7dd3fc", kind: "brilliance_nova",
          name: { en: "Brilliance Aura", zh: "辉煌光环", de: "Brillanz-Aura" },
          desc: { en: "Passive 2.5x MP Regen + active Arcane Frost Surge!", zh: "被动2.5倍回蓝速度，主动释放奥术冰环！", de: "Passiv 2,5x MP-Regeneration + Arkanwelle!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1150, color: "#60a5fa", kind: "ult_archmage",
          name: { en: "Mass Teleport Storm", zh: "群体传送·奥术风暴", de: "Massenteleport-Sturm" },
          desc: { en: "Blinks across battlefield & rains Arcane Comets for 10s!", zh: "瞬移闪现并召唤持续10秒的全屏奥术彗星雨！", de: "Teleportiert & ruft 10s Arkan-Kometen herab!" } }
      ]
    },
    {
      id: "mountain_king",
      race: "human",
      attr: { en: "STR • Stun Brawler", zh: "力量 • 眩晕战神", de: "STR • Zwergenkönig" },
      name: { en: "Mountain King", zh: "山丘之王", de: "Bergkönig" },
      skin: "#eab696", hair: "#b45309", shirt: "#475569", pants: "#1e293b", accent: "#93c5fd", style: "mk",
      baseHp: 104, baseMp: 60, passive: "bash",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 165, color: "#60a5fa", kind: "storm_bolt",
          name: { en: "Storm Bolt", zh: "风暴之锤", de: "Sturmhammer" },
          desc: { en: "Throws a lightning hammer dealing heavy damage + 3s Stun!", zh: "投掷雷神战锤造成高额伤害并眩晕3秒！", de: "Wirft Donnerhammer für Schaden & 3s Betäubung!" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 200, color: "#38bdf8", kind: "thunder_clap",
          name: { en: "Thunder Clap", zh: "雷霆一击", de: "Donnerschlag" },
          desc: { en: "Slams the earth, blasting & slowing all nearby foes!", zh: "猛击地面震伤并大幅减速周围所有敌人！", de: "Erschüttert den Boden & verlangsamt Feinde!" } },
        { slot: 3, unlockLv: 4, mpCost: 16, cdTicks: 180, color: "#fbbf24", kind: "bash_strike",
          name: { en: "Dwarven Bash", zh: "重击", de: "Zwergenhieb" },
          desc: { en: "Passive 25% stun on punches + active crushing blow!", zh: "被动普攻25%概率眩晕，主动打出碎甲重锤！", de: "Passiv 25% Betäubungschance + Wuchtschlag!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1300, color: "#cbd5e1", kind: "ult_avatar",
          name: { en: "Avatar", zh: "天神下凡", de: "Avatar" },
          desc: { en: "Grows into a Giant Stone Colossus (+90 HP, Armor & Power)!", zh: "变身巨型石像战神（+90生命、超高护甲与攻击）！", de: "Wird zum riesigen Steinkoloss (+90 LP & Kraft)!" } }
      ]
    },
    {
      id: "blood_mage",
      race: "human",
      attr: { en: "INT • Fire & Mana", zh: "智力 • 烈焰抽蓝", de: "INT • Feuermagier" },
      name: { en: "Blood Mage", zh: "血法师", de: "Blutmagier" },
      skin: "#fde68a", hair: "#facc15", shirt: "#b91c1c", pants: "#450a0a", accent: "#4ade80", style: "bloodmage",
      baseHp: 82, baseMp: 92, passive: "siphon",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 20, cdTicks: 175, color: "#ef4444", kind: "flame_strike",
          name: { en: "Flame Strike", zh: "烈焰风暴", de: "Flammenstoß" },
          desc: { en: "Erupts a towering pillar of fel-crimson fire ahead!", zh: "召唤冲天烈焰火柱持续焚烧前方敌人！", de: "Entfesselt eine gewaltige Feuersäule!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 185, color: "#4ade80", kind: "banish",
          name: { en: "Banish", zh: "放逐", de: "Verbannen" },
          desc: { en: "Turns foes ethereal, slowing them & amplifying spell dmg!", zh: "使敌人虚无减速并承受额外魔法爆发！", de: "Verlangsamt Gegner & verstärkt Magieschaden!" } },
        { slot: 3, unlockLv: 4, mpCost: 10, cdTicks: 200, color: "#38bdf8", kind: "siphon_mana",
          name: { en: "Siphon Mana", zh: "法力虹吸", de: "Manasauger" },
          desc: { en: "Drains enemy MP directly into your own Mana bar!", zh: "抽取敌人的魔法值直接补充自身MP！", de: "Entzieht Feinden MP und füllt eigenes Mana!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 1280, color: "#f97316", kind: "ult_phoenix",
          name: { en: "Phoenix", zh: "召唤凤凰", de: "Phönix" },
          desc: { en: "Summons an immortal blazing Phoenix bombarding enemies!", zh: "召唤浴火凤凰盘旋高空，疯狂投射烈焰弹！", de: "Ruft einen brennenden Phönix herbei!" } }
      ]
    },

    // ==================== 2. ORC HORDE (4) ====================
    {
      id: "blademaster",
      race: "orc",
      attr: { en: "AGI • Crit Assassin", zh: "敏捷 • 剑圣暴击", de: "AGI • Schwertmeister" },
      name: { en: "Blademaster", zh: "剑圣", de: "Klingenmeister" },
      skin: "#4ade80", hair: "#111827", shirt: "#991b1b", pants: "#1e293b", accent: "#ef4444", style: "blademaster",
      baseHp: 88, baseMp: 65, passive: "crit",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#f87171", kind: "wind_walk",
          name: { en: "Wind Walk", zh: "疾风步", de: "Windlauf" },
          desc: { en: "Shadow-sprint through foes with a massive backstab slash!", zh: "疾风隐身突袭穿过敌人并打出破隐暴击斩！", de: "Schattensprint mit kritischem Rückenschlag!" } },
        { slot: 2, unlockLv: 2, mpCost: 18, cdTicks: 210, color: "#38bdf8", kind: "mirror_image",
          name: { en: "Mirror Image", zh: "镜像分身", de: "Spiegelbild" },
          desc: { en: "Spawns blade-illusion strikes & grants dodge window!", zh: "召唤剑圣幻象连斩并进入高闪避状态！", de: "Erzeugt Klingen-Abbilder & Ausweichschutz!" } },
        { slot: 3, unlockLv: 4, mpCost: 20, cdTicks: 190, color: "#fde047", kind: "crit_slash",
          name: { en: "Critical Strike", zh: "致命一击", de: "Kritischer Schlag" },
          desc: { en: "Passive 28% 2.4x Red Crit + active crimson katana cleave!", zh: "被动28%概率2.4倍红字暴击，主动拔刀斩！", de: "Passiv 28% 2,4x Kritisch + Katana-Spalter!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1250, color: "#dc2626", kind: "ult_bladestorm",
          name: { en: "Bladestorm", zh: "剑刃风暴", de: "Klingensturm" },
          desc: { en: "Spins into a deadly steel cyclone shredding all foes (8s)!", zh: "化身为毁灭性的剑刃旋风，持续撕裂周围强敌！", de: "Tödlicher Klingenwirbel zerfetzt alle Gegner (8s)!" } }
      ]
    },
    {
      id: "far_seer",
      race: "orc",
      attr: { en: "INT • Storm Shaman", zh: "智力 • 闪电狼魂", de: "INT • Schamane" },
      name: { en: "Far Seer", zh: "先知", de: "Scharfseher" },
      skin: "#22c55e", hair: "#f8fafc", shirt: "#7c2d12", pants: "#1e293b", accent: "#38bdf8", style: "farseer",
      baseHp: 84, baseMp: 90, passive: "brilliance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 155, color: "#38bdf8", kind: "chain_lightning",
          name: { en: "Chain Lightning", zh: "闪电链", de: "Kettenblitz" },
          desc: { en: "Hurls arcing blue lightning jumping across 4 enemies!", zh: "释放跳跃4名敌人的高能连环闪电链！", de: "Schleudert Kettenblitz über bis zu 4 Feinde!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 180, color: "#fde047", kind: "far_sight",
          name: { en: "Storm Shield", zh: "风暴视界", de: "Sturmschild" },
          desc: { en: "Static lightning orb zaps nearby attackers & restores MP", zh: "雷电护体电击靠近的敌人并回复少量魔法", de: "Blitzschild schockt nahe Angreifer" } },
        { slot: 3, unlockLv: 4, mpCost: 26, cdTicks: 290, color: "#a8a29e", kind: "feral_spirit",
          name: { en: "Feral Spirit", zh: "野性狼魂", de: "Wolfsgeist" },
          desc: { en: "Summons twin Dire Wolves that maul enemies!", zh: "召唤两只幽灵座狼扑咬街道上的敌人！", de: "Beschwört zwei Geisterwölfe zum Angriff!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1260, color: "#d97706", kind: "ult_earthquake",
          name: { en: "Earthquake", zh: "地震术", de: "Erdbeben" },
          desc: { en: "Violently shakes the whole street, toppling & crushing foes!", zh: "引发全屏大地震，持续震倒并重创所有敌人！", de: "Erschüttert die ganze Straße & wirft Feinde um!" } }
      ]
    },
    {
      id: "tauren_chieftain",
      race: "orc",
      attr: { en: "STR • Earth Titan", zh: "力量 • 撼地牛头", de: "STR • Tauren-Titan" },
      name: { en: "Tauren Chieftain", zh: "牛头人酋长", de: "Tauren-Häuptling" },
      skin: "#78350f", hair: "#451a03", shirt: "#b91c1c", pants: "#292524", accent: "#facc15", style: "tauren",
      baseHp: 112, baseMp: 60, passive: "endurance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 160, color: "#facc15", kind: "shockwave",
          name: { en: "Shockwave", zh: "冲击波", de: "Schockwelle" },
          desc: { en: "Fires a golden earth wave piercing ALL enemies in front!", zh: "挥动图腾发出贯穿前方的黄金大地冲击波！", de: "Goldene Erdwelle durchschlägt alle Feinde!" } },
        { slot: 2, unlockLv: 2, mpCost: 22, cdTicks: 210, color: "#fb923c", kind: "war_stomp",
          name: { en: "War Stomp", zh: "战争践踏", de: "Kriegsdonner" },
          desc: { en: "Mighty hoof stomp stunning all nearby foes for 3.5s!", zh: "猛踏地面，将周围所有敌人震晕3.5秒！", de: "Donnernder Huftritt betäubt Feinde für 3,5s!" } },
        { slot: 3, unlockLv: 4, mpCost: 16, cdTicks: 190, color: "#4ade80", kind: "endurance_roar",
          name: { en: "Endurance Aura", zh: "耐久光环", de: "Ausdauer-Aura" },
          desc: { en: "Passive +20% Move Speed + active Totem Smash!", zh: "被动提升20%移速，主动挥舞巨型图腾猛砸！", de: "Passiv +20% Tempo + aktiver Totem-Kracher!" } },
        { slot: 4, unlockLv: 6, mpCost: 55, cdTicks: 1280, color: "#fde047", kind: "ult_reincarnation",
          name: { en: "Reincarnation Rage", zh: "重生·先祖狂怒", de: "Reinkarnation" },
          desc: { en: "Auto-revives on death + activates giant Ancestral Titan!", zh: "濒死自动满血重生，主动开启先祖狂暴战神！", de: "Automatische Wiedergeburt + Ahnen-Titanenwut!" } }
      ]
    },
    {
      id: "shadow_hunter",
      race: "orc",
      attr: { en: "AGI • Voodoo Hexer", zh: "敏捷 • 妖术巫医", de: "AGI • Voodoo-Jäger" },
      name: { en: "Shadow Hunter", zh: "暗影猎手", de: "Schattenjäger" },
      skin: "#0d9488", hair: "#ef4444", shirt: "#7e22ce", pants: "#1e1b4b", accent: "#4ade80", style: "shadowhunter",
      baseHp: 86, baseMp: 85, passive: "brilliance",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 155, color: "#4ade80", kind: "healing_wave",
          name: { en: "Healing Wave", zh: "医疗波", de: "Heilwelle" },
          desc: { en: "Emerald voodoo wave heals +48 HP & zaps nearby foes!", zh: "翠绿治疗波恢复自身48点生命并弹射伤敌！", de: "Smaragdwelle heilt +48 LP & schockt Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 20, cdTicks: 215, color: "#a855f7", kind: "hex",
          name: { en: "Hex", zh: "妖术", de: "Verhexung" },
          desc: { en: "Hexes enemies into helpless critters for 4 seconds!", zh: "将敌人变成毫无还手之力的小青蛙4秒！", de: "Verwandelt Gegner 4 Sek. in hilflose Frösche!" } },
        { slot: 3, unlockLv: 4, mpCost: 22, cdTicks: 260, color: "#eab308", kind: "serpent_ward",
          name: { en: "Serpent Ward", zh: "毒蛇守卫(蛇棒)", de: "Schlangenzauber" },
          desc: { en: "Plants a spitting Cobra Ward turret on the street!", zh: "在地面插下自动喷吐毒液火球的蛇棒守卫！", de: "Platziert einen feuerspeienden Schlangenschutz!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1250, color: "#facc15", kind: "ult_voodoo",
          name: { en: "Big Bad Voodoo", zh: "大巫毒术", de: "Großer Böser Voodoo" },
          desc: { en: "Invulnerable Voodoo Mask dance pulsing shadow bolts (9s)!", zh: "开启无敌巫毒狂舞并持续发射暗影飞弹（9秒）！", de: "Unverwundbarer Voodoo-Tanz mit Schattenblitzen!" } }
      ]
    },

    // ==================== 3. UNDEAD SCOURGE (4) ====================
    {
      id: "death_knight",
      race: "undead",
      attr: { en: "STR • Unholy Rider", zh: "力量 • 邪恶死骑", de: "STR • Todesritter" },
      name: { en: "Death Knight", zh: "死亡骑士", de: "Todesritter" },
      skin: "#cbd5e1", hair: "#f8fafc", shirt: "#1e1b4b", pants: "#090d16", accent: "#4ade80", style: "dk",
      baseHp: 98, baseMp: 72, passive: "unholy",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 150, color: "#4ade80", kind: "death_coil",
          name: { en: "Death Coil", zh: "死亡缠绕", de: "Todesmantel" },
          desc: { en: "Fires an unholy skull projectile that damages & heals +30 HP!", zh: "发射邪恶骷髅飞弹重创敌人并恢复30生命！", de: "Unheiliges Geschoss schadet & heilt +30 LP!" } },
        { slot: 2, unlockLv: 2, mpCost: 14, cdTicks: 190, color: "#a855f7", kind: "death_pact",
          name: { en: "Death Pact", zh: "死亡契约", de: "Todespakt" },
          desc: { en: "Dark runeblade pact restoring +55 HP & boosting attack!", zh: "汲取暗影符文之力，恢复55生命并强化攻击！", de: "Runenpakt stellt +55 LP wieder her!" } },
        { slot: 3, unlockLv: 4, mpCost: 18, cdTicks: 180, color: "#22c55e", kind: "unholy_lance",
          name: { en: "Unholy Aura", zh: "邪恶光环", de: "Unheilige Aura" },
          desc: { en: "Passive HP Regen & Speed + active Runeblade Charge!", zh: "被动持续回血与加速，主动发起霜之哀伤冲锋！", de: "Passiv LP-Regen & Tempo + Runenklingen-Sturm!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1260, color: "#10b981", kind: "ult_animate_dead",
          name: { en: "Animate Dead", zh: "操纵死尸", de: "Totenerweckung" },
          desc: { en: "Summons Undead Runeblade Warriors & Wraith Form!", zh: "召唤不死符文军团横扫街道并进入亡灵形态！", de: "Ruft untote Krieger herbei & Geisterform!" } }
      ]
    },
    {
      id: "lich",
      race: "undead",
      attr: { en: "INT • Frost Scourge", zh: "智力 • 冰霜巫妖", de: "INT • Frost-Lich" },
      name: { en: "Lich", zh: "巫妖", de: "Lich" },
      skin: "#bae6fd", hair: "#38bdf8", shirt: "#3b0764", pants: "#0f172a", accent: "#38bdf8", style: "lich",
      baseHp: 80, baseMp: 98, passive: "frost_chill",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 150, color: "#38bdf8", kind: "frost_nova",
          name: { en: "Frost Nova", zh: "霜冻新星", de: "Frostnova" },
          desc: { en: "Detonates a freezing ice explosion damaging & chilling foes!", zh: "引爆刺骨冰霜新星，重创并冰缓范围内所有敌人！", de: "Eisexplosion schadet & unterkühlt alle Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 210, color: "#7dd3fc", kind: "frost_armor",
          name: { en: "Frost Armor", zh: "霜甲术", de: "Frostrüstung" },
          desc: { en: "Encases hero in icy armor reducing dmg & freezing attackers!", zh: "凝聚寒冰护甲大幅减伤并冻结近身攻击者！", de: "Eisrüstung senkt Schaden & friert Angreifer ein!" } },
        { slot: 3, unlockLv: 4, mpCost: 0, cdTicks: 220, color: "#a855f7", kind: "dark_ritual",
          name: { en: "Dark Ritual", zh: "黑暗仪式", de: "Dunkles Ritual" },
          desc: { en: "Sacrifices 14 HP to instantly restore +65 MP & blast foes!", zh: "献祭少量生命，瞬间恢复65点魔法并震退敌人！", de: "Opfert 14 LP für sofortige +65 MP!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 1280, color: "#dc2626", kind: "ult_death_decay",
          name: { en: "Death and Decay", zh: "死亡凋零", de: "Tod und Verfall" },
          desc: { en: "Crimson vortex drains % Max HP from ALL enemies on screen!", zh: "召唤死亡凋零漩涡，按百分比疯狂抽干全屏敌人生命！", de: "Todeswirbel entzieht allen Gegnern % Max-LP!" } }
      ]
    },
    {
      id: "dreadlord",
      race: "undead",
      attr: { en: "STR • Vampire Lord", zh: "力量 • 吸血魔王", de: "STR • Vampirfürst" },
      name: { en: "Dreadlord", zh: "恐惧魔王", de: "Schreckenslord" },
      skin: "#94a3b8", hair: "#090d16", shirt: "#4c1d95", pants: "#111827", accent: "#ef4444", style: "dreadlord",
      baseHp: 96, baseMp: 74, passive: "vampiric",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 155, color: "#a855f7", kind: "carrion_swarm",
          name: { en: "Carrion Swarm", zh: "腐臭蜂群", de: "Aasschwarm" },
          desc: { en: "Sends a swarm of vampire bats tearing through enemies!", zh: "释放大群吸血蝙蝠冲击波穿透前方所有敌人！", de: "Fledermausschwarm durchdringt alle Gegner!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 205, color: "#818cf8", kind: "sleep",
          name: { en: "Sleep", zh: "催眠术", de: "Schlaf" },
          desc: { en: "Puts nearby foes into deep Zzz slumber for 4s!", zh: "使周围敌人陷入4秒深度沉睡无法行动！", de: "Versetzt nahe Gegner 4 Sek. in Tiefschlaf!" } },
        { slot: 3, unlockLv: 4, mpCost: 18, cdTicks: 185, color: "#ef4444", kind: "vampiric_claw",
          name: { en: "Vampiric Aura", zh: "吸血光环", de: "Vampir-Aura" },
          desc: { en: "Passive 25% melee lifesteal + active Blood Drain Claw!", zh: "被动普攻25%吸血，主动施展鲜血利爪回血！", de: "Passiv 25% Lebensraub + aktiver Blutklauenhieb!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 1300, color: "#22c55e", kind: "ult_inferno",
          name: { en: "Inferno", zh: "地狱火", de: "Inferno" },
          desc: { en: "Crashes a giant green Infernal Meteor stunning & burning all!", zh: "从天而降巨型绿色地狱火陨石，震晕全屏并召唤地狱火！", de: "Grüner Höllenmeteor betäubt & verbrennt alles!" } }
      ]
    },
    {
      id: "crypt_lord",
      race: "undead",
      attr: { en: "STR • Scarab Tank", zh: "力量 • 甲虫领主", de: "STR • Gruftpanzer" },
      name: { en: "Crypt Lord", zh: "地穴领主", de: "Gruftlord" },
      skin: "#4338ca", hair: "#1e1b4b", shirt: "#312e81", pants: "#090d16", accent: "#fbbf24", style: "cryptlord",
      baseHp: 114, baseMp: 64, passive: "thorns",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 165, color: "#a855f7", kind: "impale",
          name: { en: "Impale", zh: "穿刺", de: "Aufspießen" },
          desc: { en: "Spikes erupt underground, hurling enemies into the air + stun!", zh: "地刺破土而出，将一排敌人高高击飞并眩晕！", de: "Erdstacheln schleudern Gegner hoch & betäuben!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 195, color: "#fbbf24", kind: "spiked_shell",
          name: { en: "Spiked Carapace", zh: "尖刺外壳", de: "Stachelpanzer" },
          desc: { en: "Passive 30% damage reflect + active chitinous ram!", zh: "被动反弹30%近战伤害，主动发起甲壳冲撞！", de: "Passiv 30% Schadensreflexion + Panzer-Rammstoß!" } },
        { slot: 3, unlockLv: 4, mpCost: 22, cdTicks: 260, color: "#4ade80", kind: "carrion_beetles",
          name: { en: "Carrion Beetles", zh: "腐尸甲虫", de: "Aaskäfer" },
          desc: { en: "Summons armored scarab beetles that swarm enemies!", zh: "召唤钻地腐尸圣甲虫持续围攻撕咬敌人！", de: "Ruft gepanzerte Skarabäus-Käfer herbei!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1260, color: "#84cc16", kind: "ult_locust",
          name: { en: "Locust Swarm", zh: "蝗虫群", de: "Heuschreckenschwarm" },
          desc: { en: "Swirling locust cloud devours enemies & heals you for 11s!", zh: "释放漫天食人蝗虫群撕咬周围敌人并源源不断为您回血！", de: "Heuschreckenschwarm frisst Feinde & heilt dich!" } }
      ]
    },

    // ==================== 4. NIGHT ELF SENTINELS (4) ====================
    {
      id: "demon_hunter",
      race: "nightelf",
      attr: { en: "AGI • Fel Slayer", zh: "敏捷 • 恶魔猎手", de: "AGI • Dämonenjäger" },
      name: { en: "Demon Hunter", zh: "恶魔猎手", de: "Dämonenjäger" },
      skin: "#c4b5fd", hair: "#090d16", shirt: "#3b0764", pants: "#1e1b4b", accent: "#4ade80", style: "demonhunter",
      baseHp: 90, baseMp: 70, passive: "evasion",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 165, color: "#a855f7", kind: "mana_burn",
          name: { en: "Mana Burn", zh: "法力燃烧(抽魔法)", de: "Manabrand" },
          desc: { en: "Fel beam drains enemy MP & deals bonus burn damage!", zh: "邪能射线抽干敌人MP并造成高额燃烧伤害！", de: "Entzieht Gegnern MP & fügt Brandschaden zu!" } },
        { slot: 2, unlockLv: 2, mpCost: 14, cdTicks: 150, color: "#38bdf8", kind: "evasion_dash",
          name: { en: "Evasion", zh: "闪避", de: "Ausweichen" },
          desc: { en: "Passive 32% Dodge + active 100%-evasion shadow dash!", zh: "被动32%概率闪避攻击，主动施展无敌幻影冲刺！", de: "Passiv 32% Ausweichen + Schatten-Sprint!" } },
        { slot: 3, unlockLv: 4, mpCost: 22, cdTicks: 210, color: "#4ade80", kind: "immolation",
          name: { en: "Immolation", zh: "献祭", de: "Feuerbrand" },
          desc: { en: "Wreathes your blades in fel green flames scorching nearby foes!", zh: "燃起翠绿献祭邪焰，灼烧身旁所有敌人！", de: "Hüllt dich in grüne Teufelsflammen!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1300, color: "#22c55e", kind: "ult_metamorphosis",
          name: { en: "Metamorphosis", zh: "恶魔变身", de: "Metamorphose" },
          desc: { en: "Winged Shadow Demon (+65 HP) hurling Ranged Chaos Fireballs!", zh: "变身双翼恶魔形态（+65生命），普攻发射远程混沌火球！", de: "Geflügelter Dämon (+65 LP) mit Chaos-Feuerbällen!" } }
      ]
    },
    {
      id: "keeper",
      race: "nightelf",
      attr: { en: "INT • Nature Druid", zh: "智力 • 丛林缠绕", de: "INT • Naturdruide" },
      name: { en: "Keeper of the Grove", zh: "丛林守护者", de: "Hüter des Hains" },
      skin: "#a78bfa", hair: "#15803d", shirt: "#166534", pants: "#78350f", accent: "#4ade80", style: "keeper",
      baseHp: 86, baseMp: 92, passive: "thorns",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 20, cdTicks: 185, color: "#22c55e", kind: "entangle",
          name: { en: "Entangling Roots", zh: "纠缠根须(缠绕)", de: "Wucherwurzeln" },
          desc: { en: "Roots nearby enemies in place for 3.8s + Nature DoT!", zh: "召唤荆棘根须将敌人死死缠绕定身3.8秒并持续扣血！", de: "Wurzelt Feinde für 3,8s fest + Naturschaden!" } },
        { slot: 2, unlockLv: 2, mpCost: 24, cdTicks: 270, color: "#16a34a", kind: "force_nature",
          name: { en: "Force of Nature", zh: "自然之力(树人)", de: "Naturgewalt" },
          desc: { en: "Summons Ancient Treant protectors to pummel foes!", zh: "召唤强壮的森林树人守卫冲撞痛击敌人！", de: "Beschwört Treant-Wächter zum Kampf!" } },
        { slot: 3, unlockLv: 4, mpCost: 16, cdTicks: 190, color: "#84cc16", kind: "thorns_burst",
          name: { en: "Thorns Aura", zh: "荆棘光环", de: "Dornen-Aura" },
          desc: { en: "Passive 30% melee damage reflect + active bramble burst!", zh: "被动反弹30%伤害，主动爆发尖刺荆棘环！", de: "Passiv 30% Schadensreflexion + Dornenring!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1250, color: "#38bdf8", kind: "ult_tranquility",
          name: { en: "Tranquility", zh: "宁静", de: "Gelassenheit" },
          desc: { en: "Rains healing emerald starlight restoring HP & purifying foes!", zh: "降下翡翠生命甘霖，持续大量回复生命并净化敌人！", de: "Heilender Sternenregen füllt LP rasch wieder auf!" } }
      ]
    },
    {
      id: "priestess",
      race: "nightelf",
      attr: { en: "AGI • Lunar Archer", zh: "敏捷 • 月神射手", de: "AGI • Mondschützin" },
      name: { en: "Priestess of the Moon", zh: "月之女祭司", de: "Mondpriesterin" },
      skin: "#e9d5ff", hair: "#38bdf8", shirt: "#1e3a8a", pants: "#312e81", accent: "#e0f2fe", style: "potm",
      baseHp: 84, baseMp: 86, passive: "trueshot",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 16, cdTicks: 145, color: "#f97316", kind: "searing_arrows",
          name: { en: "Searing Arrows", zh: "灼热之箭", de: "Sengende Pfeile" },
          desc: { en: "Shoots a blazing volley of lunar fire arrows across street!", zh: "连射三支烈焰月神箭贯穿远方敌人！", de: "Feuert eine Salve brennender Mondpfeile!" } },
        { slot: 2, unlockLv: 2, mpCost: 16, cdTicks: 185, color: "#7dd3fc", kind: "owl_scout",
          name: { en: "Owl Strike", zh: "月神猫头鹰", de: "Eulen-Späher" },
          desc: { en: "Spectral Moon Owl swoops across enemies & boosts crit!", zh: "召唤月神猫头鹰俯冲敌群并提升暴击！", de: "Geistereule stürzt auf Feinde herab!" } },
        { slot: 3, unlockLv: 4, mpCost: 18, cdTicks: 180, color: "#fde047", kind: "trueshot_volley",
          name: { en: "Trueshot Aura", zh: "强击光环", de: "Volltreffer-Aura" },
          desc: { en: "Passive +25% Attack Power + active Silver Moon Volley!", zh: "被动提升25%攻击伤害，主动齐射银月箭雨！", de: "Passiv +25% Angriffskraft + Silberpfeil-Salve!" } },
        { slot: 4, unlockLv: 6, mpCost: 65, cdTicks: 1280, color: "#e0f2fe", kind: "ult_starfall",
          name: { en: "Starfall", zh: "群星坠落(流星雨)", de: "Sternenregen" },
          desc: { en: "Calls waves of radiant falling stars onto ALL enemies (9s)!", zh: "召唤璀璨流星雨连续9秒轰炸全屏所有敌人！", de: "Ruft 9s lang leuchtende Sternschnuppen auf alle Feinde!" } }
      ]
    },
    {
      id: "warden",
      race: "nightelf",
      attr: { en: "AGI • Shadow Blade", zh: "敏捷 • 暗影守望", de: "AGI • Schattenklinge" },
      name: { en: "Warden", zh: "守望者", de: "Wächterin" },
      skin: "#d8b4fe", hair: "#1e1b4b", shirt: "#14532d", pants: "#090d16", accent: "#a855f7", style: "warden",
      baseHp: 88, baseMp: 80, passive: "evasion",
      skills: [
        { slot: 1, unlockLv: 1, mpCost: 18, cdTicks: 150, color: "#cbd5e1", kind: "fan_of_knives",
          name: { en: "Fan of Knives", zh: "刀扇", de: "Dolchfächer" },
          desc: { en: "Hurls a 360° storm of silver daggers shredding nearby foes!", zh: "向四周极速旋射一圈锋利暗影飞刀重创群敌！", de: "Schleudert ringsum rasiermesserscharfe Dolche!" } },
        { slot: 2, unlockLv: 2, mpCost: 10, cdTicks: 115, color: "#a855f7", kind: "blink",
          name: { en: "Blink", zh: "闪烁", de: "Teleport" },
          desc: { en: "Instant low-cost 230px teleport with brief invulnerability!", zh: "超低蓝耗瞬间闪烁位移230距离并附带短暂无敌！", de: "Sofortiger Teleport nach vorn mit Kurzschutz!" } },
        { slot: 3, unlockLv: 4, mpCost: 22, cdTicks: 195, color: "#22c55e", kind: "shadow_strike",
          name: { en: "Shadow Strike", zh: "暗影突袭(毒镖)", de: "Schattenschlag" },
          desc: { en: "Poisoned glaive deals heavy burst + venomous DoT & slow!", zh: "投掷剧毒暗影飞镖，造成高额爆发与持续毒伤减速！", de: "Giftdolch verursacht hohen Sofort- & Giftschaden!" } },
        { slot: 4, unlockLv: 6, mpCost: 60, cdTicks: 1280, color: "#9333ea", kind: "ult_vengeance",
          name: { en: "Avatar of Vengeance", zh: "复仇天神", de: "Rachegeist" },
          desc: { en: "Transforms into Obsidian Vengeance Spirit firing shadow blades!", zh: "化身黑曜复仇天神，普攻激射穿透暗影月轮！", de: "Wird zum Obsidian-Rachegeist mit Schattenklingen!" } }
      ]
    }
  ];

  function getHeroById(heroId) {
    return MYTHIC_HEROES.find((h) => h.id === heroId) || MYTHIC_HEROES[12]; // default Demon Hunter
  }

  function syncDOMLanguage() {
    if (typeof document === "undefined") return;
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setTxt("marquee-h1", t("gameTitle"));
    setTxt("marquee-sub", t("headerSubtitle"));
    setTxt("btn-lang", t("langLabel"));
    setTxt("btn-mission", t("btnMission"));
    setTxt("btn-stats", t("btnStats"));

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
        `<div class="ctrl-group"><kbd>U</kbd> ${t("ctrlItem")}</div>` +
        `<div class="ctrl-group"><kbd>E</kbd> ${t("ctrlInteract")}</div>` +
        `<div class="ctrl-group"><kbd>B</kbd>/<kbd>Tab</kbd> ${t("ctrlMenus")}</div>`;
    }
  }

  function setLang(lang) {
    if (I18N[lang]) {
      currentLang = lang;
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
    drawRoundedBox(ctx, 24, 14, W - 48, 56, 12, "#1e293b", "#facc15", 2.5);
    drawCrispText(ctx, t("heroSelectTitle"), 46, 49, { size: 22, color: "#fde047" });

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

        // Mini Hero Portrait
        drawFighter(
          ctx,
          {
            x: cx + 40,
            z: hy + 88,
            y: 0,
            facing: 1,
            state: selected ? "punch" : "idle",
            isPlayer: true,
            heroStyle: hero.style,
            shirt: hero.shirt,
            pants: hero.pants,
            skin: hero.skin,
            hair: hero.hair,
            accent: hero.accent,
            scale: 0.72
          },
          0,
          time
        );

        drawCrispText(ctx, locText(hero.name), cx + 76, hy + 34, {
          size: 15.5,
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

    // Animated Large Preview Fighter
    drawFighter(
      ctx,
      {
        x: 1076,
        z: 256,
        y: 0,
        facing: -1,
        state: Math.floor(time / 550) % 2 === 0 ? "punch" : "idle",
        isPlayer: true,
        heroStyle: selHero.style,
        shirt: selHero.shirt,
        pants: selHero.pants,
        skin: selHero.skin,
        hair: selHero.hair,
        accent: selHero.accent,
        scale: 1.25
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
      drawCrispText(ctx, `${sk.mpCost} MP`, 1228, sy + 24, {
        size: 12.5,
        align: "right",
        family: FONT_MONO,
        color: "#38bdf8",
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

    // Bottom Confirm Bar
    drawRoundedBox(ctx, 24, 604, W - 48, 52, 12, "#16a34a", "#ffffff", 2.5);
    drawCrispText(ctx, t("heroSelectHint"), W / 2, 636, {
      size: 17,
      align: "center",
      color: "#ffffff"
    });
  }

  // --- ALTAR OF HEROES LEVEL-SCALED RESURRECTION ---
  function computeAltarReviveCost(level) {
    const lv = Math.max(1, level || 1);
    const raw = 50 + (lv - 1) * 65 + Math.pow(lv - 1, 2) * 18;
    return Math.round(raw / 5) * 5;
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
    I18N,
    HERO_FACTIONS,
    MYTHIC_HEROES,
    getLang,
    setLang,
    cycleLang,
    t,
    locText,
    getHeroById,
    syncDOMLanguage,
    drawHeroSelectScreen,
    computeAltarReviveCost,
    drawAltarReviveScreen
  });
})();
