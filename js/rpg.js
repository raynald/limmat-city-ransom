// Swiss Career System + Branching 剧情向 RPG Engine (Jobs, Work Shifts, Interactive Dialogues, Success/Failure Story Branches & 4 Endings!)
(function () {
  "use strict";

  function L(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    if (window.ZCR && window.ZCR.locText) return window.ZCR.locText(obj);
    return obj.en || "";
  }

  function T(key, vars) {
    if (window.ZCR && window.ZCR.t) return window.ZCR.t(key, vars);
    return key;
  }

  // ==================== 1. SIX AUTHENTIC SWISS CAREERS / JOBS ====================
  const SWISS_JOBS = [
    {
      id: "google_engineer",
      icon: "💻",
      color: "#2563eb",
      border: "#60a5fa",
      workplaceZoneId: 2,
      workplaceName: { en: "Google Zürich (Europaallee)", zh: "谷歌苏黎世（欧罗巴大道）", de: "Google Zürich (Europaallee)" },
      name: { en: "Google Zürich Engineer", zh: "谷歌苏黎世工程师", de: "Google Zürich Ingenieur" },
      shortName: { en: "Google SWE", zh: "谷歌工程师", de: "Google SWE" },
      ranks: [
        { en: "L3 SWE Intern", zh: "L3 实习工程师", de: "L3 SWE Praktikant" },
        { en: "L4 Software Engineer", zh: "L4 软件工程师", de: "L4 Software-Ingenieur" },
        { en: "L5 Senior Engineer", zh: "L5 高级工程师", de: "L5 Senior-Ingenieur" },
        { en: "L6 Staff AI Architect", zh: "L6 首席 AI 架构师", de: "L6 Staff AI-Architekt" }
      ],
      baseSalary: 240,
      startChfBonus: 120,
      maxHpBonus: 0,
      maxMpBonus: 25,
      skillDmgMult: 1.2,
      moveSpeedBonus: 0,
      chfLootMult: 1.0,
      xpGainMult: 1.05,
      healMult: 1.0,
      shopDiscount: 0,
      halfFare: false,
      gaPass: false,
      freeDrone: true,
      perkSummary: {
        en: "+25 Max MP • +20% Skill DMG • Free Recon Drone • [💻 GOOGLE HACK] Story Choices",
        zh: "+25魔法上限 • +20%技能伤害 • 赠侦察无人机 • 解锁【💻 谷歌黑客破译】专属剧情选项",
        de: "+25 Max-MP • +20% Skill-Schaden • Gratis-Drohne • [💻 GOOGLE HACK] Story-Optionen"
      },
      shiftTitle: {
        en: "Deploy Anti-Syndicate Cloud Firewall",
        zh: "谷歌值班：部署反黑帮云端防火墙",
        de: "Google-Schicht: Anti-Syndikat-Firewall"
      },
      shiftDesc: {
        en: "Travel to Europaallee (Zone 2) or defeat 3 Cyber-Thugs anywhere to secure Google's Zürich servers!",
        zh: "在欧罗巴大道(区域2)或任意街道击败 3 名黑帮分子，守护谷歌苏黎世服务器！",
        de: "Besiege 3 Gegner an der Europaallee (Zone 2) oder unterwegs für den Google-Server-Schutz!"
      },
      shiftTargetZone: 2,
      shiftGoalKills: 3,
      shiftTimerSec: 95
    },
    {
      id: "swiss_post",
      icon: "📮",
      color: "#eab308",
      border: "#fef08a",
      workplaceZoneId: 0,
      workplaceName: { en: "Die Post / Zürich HB Hub", zh: "瑞士邮政 / 苏黎世 HB 枢纽", de: "Die Post / Zürich HB" },
      name: { en: "Swiss Post Courier", zh: "瑞士邮政特派员", de: "Die Post Kurier" },
      shortName: { en: "Swiss Post", zh: "瑞士邮政", de: "Die Post" },
      ranks: [
        { en: "Post Apprentice", zh: "邮政见习信使", de: "Post-Lehrling" },
        { en: "PostAuto Express Driver", zh: "邮政巴士快运员", de: "PostAuto-Express" },
        { en: "Cantonal Hub Chief", zh: "州级枢纽主管", de: "Kantons-Hub-Chef" },
        { en: "Federal Postmaster", zh: "联邦邮政总监", de: "Bundes-Postmeister" }
      ],
      baseSalary: 195,
      startChfBonus: 100,
      maxHpBonus: 10,
      maxMpBonus: 10,
      skillDmgMult: 1.0,
      moveSpeedBonus: 0.12,
      chfLootMult: 1.05,
      xpGainMult: 1.0,
      healMult: 1.0,
      shopDiscount: 0.05,
      halfFare: true,
      gaPass: false,
      perkSummary: {
        en: "+12% Move Speed • Express Courier Bonus • [📮 DIPLOMATIC POUCH] Story Choices",
        zh: "+12%移速 • 邮政特快加成 • 解锁【📮 外交邮袋密道】专属剧情选项",
        de: "+12% Tempo • Express-Kurier Bonus • [📮 DIPLOMATENPOST] Story-Optionen"
      },
      shiftTitle: {
        en: "Express Federal Mail Escort",
        zh: "邮政班次：联邦加急机密邮袋护送",
        de: "Post-Schicht: Bundes-Expresskurier"
      },
      shiftDesc: {
        en: "Clear 3 street interceptors before the Express Mail timer runs out to earn Die Post salary!",
        zh: "在限时内击退 3 名劫镖恶徒，将瑞士邮政机密包裹准时送达！",
        de: "Schalte 3 Strassenräuber rechtzeitig aus, um die Expresspost sicher auszuliefern!"
      },
      shiftTargetZone: 0,
      shiftGoalKills: 3,
      shiftTimerSec: 85
    },
    {
      id: "swiss_banker",
      icon: "🏦",
      color: "#0f766e",
      border: "#5eead4",
      workplaceZoneId: 1,
      workplaceName: { en: "Paradeplatz Private Bank", zh: "阅兵广场私人银行", de: "Paradeplatz Privatbank" },
      name: { en: "Paradeplatz Private Banker", zh: "阅兵广场私人银行家", de: "Paradeplatz Privatbankier" },
      shortName: { en: "Banker", zh: "私行银行家", de: "Bankier" },
      ranks: [
        { en: "Junior Analyst", zh: "初级金融分析师", de: "Junior Analyst" },
        { en: "Private Wealth Advisor", zh: "私人财富顾问", de: "Vermögensberater" },
        { en: "VP Paradeplatz Desk", zh: "阅兵广场副总裁", de: "VP Paradeplatz" },
        { en: "Managing Director", zh: "银行执行董事", de: "Managing Director" }
      ],
      baseSalary: 290,
      startChfBonus: 220,
      maxHpBonus: 0,
      maxMpBonus: 10,
      skillDmgMult: 1.0,
      moveSpeedBonus: 0,
      chfLootMult: 1.24,
      xpGainMult: 1.0,
      healMult: 1.0,
      shopDiscount: 0.10,
      halfFare: false,
      gaPass: false,
      perkSummary: {
        en: "+CHF 220 Capital • +24% CHF Loot & Bounties • [🏦 ASSET FREEZE] Story Choices",
        zh: "开局+CHF 220 • +24%瑞郎战利品 • 解锁【🏦 冻结账户/资本收购】专属剧情选项",
        de: "+CHF 220 Startkapital • +24% CHF-Beute • [🏦 KONTO-SPERRE] Story-Optionen"
      },
      shiftTitle: {
        en: "Paradeplatz Gold Audit Security",
        zh: "银行值班：阅兵广场金库审计护卫",
        de: "Bank-Schicht: Paradeplatz-Tresorprüfung"
      },
      shiftDesc: {
        en: "Defeat 3 Syndicate heist operatives on Bahnhofstrasse (Zone 1) or nearby to close the audit!",
        zh: "在班霍夫大街(区域1)或街头击溃 3 名黑帮劫匪，完成季度金库审计！",
        de: "Besiege 3 Syndikats-Räuber an der Bahnhofstrasse (Zone 1) für den Tresorabschluss!"
      },
      shiftTargetZone: 1,
      shiftGoalKills: 3,
      shiftTimerSec: 95
    },
    {
      id: "pharmacist",
      icon: "💊",
      color: "#dc2626",
      border: "#fca5a5",
      workplaceZoneId: 11,
      workplaceName: { en: "Swiss Apotheke & Pharma Lab", zh: "瑞士连锁药房与制药实验室", de: "Schweizer Apotheke & Labor" },
      name: { en: "Swiss Pharmacist", zh: "瑞士药剂师（药房）", de: "Schweizer Apotheker" },
      shortName: { en: "Pharmacist", zh: "药剂师", de: "Apotheker" },
      ranks: [
        { en: "Apotheke Assistant", zh: "药房实习药师", de: "Apotheken-Assistent" },
        { en: "Licensed Pharmacist", zh: "执业瑞士药剂师", de: "Dipl. Apotheker" },
        { en: "Clinical Lab Lead", zh: "临床研发主管", de: "Klinischer Leiter" },
        { en: "Chief Pharma Director", zh: "首席制药总监", de: "Chef-Pharmadirektor" }
      ],
      baseSalary: 225,
      startChfBonus: 90,
      maxHpBonus: 30,
      maxMpBonus: 10,
      skillDmgMult: 1.0,
      moveSpeedBonus: 0,
      chfLootMult: 1.0,
      xpGainMult: 1.0,
      healMult: 1.4,
      poisonResist: 0.5,
      shopDiscount: 0.1,
      halfFare: false,
      gaPass: false,
      perkSummary: {
        en: "+30 Max HP • +40% Heal Potency • 50% Poison Resist • [💊 ANTIDOTE] Story Choices",
        zh: "+30生命上限 • +40%治疗效果 • 50%毒伤减免 • 解锁【💊 合成解毒剂】专属剧情选项",
        de: "+30 Max-LP • +40% Heilwirkung • 50% Giftresistenz • [💊 GEGENGIFT] Story-Optionen"
      },
      shiftTitle: {
        en: "Emergency Cold-Chain Vaccine Run",
        zh: "药房班次：冷链急救疫苗护送",
        de: "Apotheken-Schicht: Impfstoff-Eiltransport"
      },
      shiftDesc: {
        en: "Neutralize 3 street threats to deliver temperature-critical Swiss medicine safely!",
        zh: "肃清沿途 3 名拦路恶徒，将冷链急救药品安全送达医院与药房！",
        de: "Schalte 3 Störer aus, um kritische Schweizer Medikamente sicher auszuliefern!"
      },
      shiftTargetZone: 11,
      shiftGoalKills: 3,
      shiftTimerSec: 95
    },
    {
      id: "school_teacher",
      icon: "📚",
      color: "#16a34a",
      border: "#86efac",
      workplaceZoneId: 5,
      workplaceName: { en: "Kantonsschule & ETH Polyterrasse", zh: "州立中学与 ETH 理工露台", de: "Kantonsschule & ETH Polyterrasse" },
      name: { en: "Cantonal School Teacher", zh: "瑞士州立学校教师", de: "Kantonsschul-Lehrer" },
      shortName: { en: "Teacher", zh: "学校教师", de: "Lehrer" },
      ranks: [
        { en: "Substitute Teacher", zh: "代课教师", de: "Vikariatslehrer" },
        { en: "Kantonsschule Teacher", zh: "州立中学教师", de: "Kantonsschullehrer" },
        { en: "Faculty Chair", zh: "学科教研主任", de: "Fachschaftsleiter" },
        { en: "Cantonal Rector", zh: "州立学院校长", de: "Kantonaler Rektor" }
      ],
      baseSalary: 205,
      startChfBonus: 80,
      startCivicBonus: 18,
      maxHpBonus: 12,
      maxMpBonus: 15,
      skillDmgMult: 1.05,
      moveSpeedBonus: 0,
      chfLootMult: 1.0,
      xpGainMult: 1.3,
      healMult: 1.1,
      shopDiscount: 0.2,
      halfFare: false,
      gaPass: false,
      perkSummary: {
        en: "+30% XP Gain • +18 Civic Rep • 20% Shop Discount • [📚 RALLY CITIZENS] Choices",
        zh: "+30%经验获取 • 开局+18市民声望 • 商店8折 • 解锁【📚 动员市民】专属剧情选项",
        de: "+30% EP • +18 Bürgerruf • 20% Ladenrabatt • [📚 BÜRGER MOBILISIEREN] Optionen"
      },
      shiftTitle: {
        en: "Protect School Excursion at ETH",
        zh: "教师班次：守护 ETH 校外研学队伍",
        de: "Lehrer-Schicht: Schulausflug an der ETH sichern"
      },
      shiftDesc: {
        en: "Defeat 3 bullies threatening students around ETH Polyterrasse (Zone 5) or nearby!",
        zh: "在 ETH 露台(区域5)或街头击退 3 名骚扰学生的暴徒，赢得全城赞誉！",
        de: "Besiege 3 Randalierer bei der ETH Polyterrasse (Zone 5) zum Schutz der Klasse!"
      },
      shiftTargetZone: 5,
      shiftGoalKills: 3,
      shiftTimerSec: 95
    },
    {
      id: "alpine_guide",
      icon: "🏔️",
      color: "#7c3aed",
      border: "#c4b5fd",
      workplaceZoneId: 6,
      workplaceName: { en: "SBB & Swiss Alpine Club (SAC)", zh: "SBB 铁路与瑞士阿尔卑斯俱乐部", de: "SBB & Schweizer Alpen-Club" },
      name: { en: "SBB & Alpine Mountain Guide", zh: "SBB 列车长兼高山向导", de: "SBB-Zugchef & Bergführer" },
      shortName: { en: "Alpine Guide", zh: "高山向导", de: "Bergführer" },
      ranks: [
        { en: "Trail Apprentice", zh: "山地实习向导", de: "Berg-Lehrling" },
        { en: "SBB Chief Conductor", zh: "SBB 首席列车长", de: "SBB-Zugchef" },
        { en: "Matterhorn Guide", zh: "马特洪峰金牌向导", de: "Matterhorn-Führer" },
        { en: "Alpine Command Master", zh: "阿尔卑斯总指挥", de: "Alpen-Kommandant" }
      ],
      baseSalary: 215,
      startChfBonus: 90,
      maxHpBonus: 18,
      maxMpBonus: 10,
      skillDmgMult: 1.0,
      moveSpeedBonus: 0.06,
      chfLootMult: 1.0,
      xpGainMult: 1.05,
      healMult: 1.0,
      shopDiscount: 0.05,
      halfFare: false,
      gaPass: true,
      perkSummary: {
        en: "FREE GA Travel Pass (All Swiss Transit!) • +16% Alpine/Bunker DEF • [🏔️ SECRET PASS] Choices",
        zh: "免费赠瑞士全境 GA 通票 • 高山/地堡+16%防御 • 解锁【🏔️ 秘道奇袭】专属剧情选项",
        de: "GRATIS GA-Pass (ganze Schweiz!) • +16% Alpen-DEF • [🏔️ GEHEIMPASS] Optionen"
      },
      shiftTitle: {
        en: "Clear Alpine Rail & Bunker Patrol",
        zh: "向导班次：清理高山铁路与地堡巡逻",
        de: "Bergführer-Schicht: Alpenbahn-Patrouille"
      },
      shiftDesc: {
        en: "Defeat 3 Syndicate scouts interfering with Swiss rail lines to earn your SAC bonus!",
        zh: "清除 3 名破坏瑞士铁路与山道的黑帮斥候，保障联邦交通畅通！",
        de: "Besiege 3 Syndikats-Späher entlang der Schweizer Bahnlinien!"
      },
      shiftTargetZone: 6,
      shiftGoalKills: 3,
      shiftTimerSec: 95
    }
  ];

  function getJobById(jobId) {
    return SWISS_JOBS.find((j) => j.id === jobId) || SWISS_JOBS[0];
  }

  function getJobSelectCardRect(index) {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const w = 398;
    const h = 216;
    const x = 32 + col * (w + 11);
    const y = 148 + row * (h + 14);
    return { x, y, w, h, col, row };
  }

  // ==================== 2. BRANCHING 4-ACT STORY MISSIONS (SUCCESS & FAILURE BOTH BRANCH!) ====================
  const RPG_STORY_MISSIONS = {
    act1_foxtrail_heist: {
      id: "act1_foxtrail_heist",
      act: 1,
      branchTag: "main",
      targetZoneId: 1,
      goalKills: 4,
      timerSec: 95,
      rewardChf: 260,
      rewardXp: 120,
      title: {
        en: "ACT 1A: The Paradeplatz Cipher Heist",
        zh: "第一幕 A：阅兵广场密钥劫案",
        de: "AKT 1A: Der Paradeplatz-Chiffre-Raub"
      },
      summary: {
        en: "Syndicate hackers are breaching Paradeplatz vaults! Defeat 4 foes before the 95s upload finishes.",
        zh: "黑帮黑客正在入侵阅兵广场金库！95秒内击败 4 名敌人阻止上传（成功→峰会线 / 失败→戒严线）！",
        de: "Syndikats-Hacker greifen den Paradeplatz an! Besiege 4 Gegner in 95s (Erfolg/Scheitern verzweigt!)."
      },
      onSuccess: {
        trust: 16, civic: 10, heat: -6,
        worldState: "peaceful",
        unlockMissions: ["act2a_diplomatic_summit"],
        nextAct: 2,
        dialogueId: "dlg_act1_success",
        outcomeNote: {
          en: "Vault Cipher saved! Switzerland calls the Diplomatic Alliance Summit (Act 2A).",
          zh: "成功保住密钥！瑞士联邦召开 26 州外交峰会（开启第二幕 A：外交联盟线）！",
          de: "Chiffre gerettet! Der Bund ruft den Kantonsgipfel aus (Akt 2A)."
        }
      },
      onFailure: {
        trust: -16, civic: -6, heat: 24,
        worldState: "lockdown",
        unlockMissions: ["act2b_underground_resistance"],
        nextAct: 2,
        dialogueId: "dlg_act1_fail",
        outcomeNote: {
          en: "Cipher stolen! Zürich enters Syndicate LOCKDOWN — Underground Resistance begins (Act 2B)!",
          zh: "密钥失守！苏黎世陷入黑帮【戒严封锁】—— 转入第二幕 B：地下抵抗组织线！",
          de: "Chiffre gestohlen! LOCKDOWN in Zürich — Untergrund-Widerstand beginnt (Akt 2B)!"
        }
      }
    },
    act1_commuter_escort: {
      id: "act1_commuter_escort",
      act: 1,
      branchTag: "main",
      targetZoneId: 0,
      goalKills: 4,
      timerSec: 95,
      rewardChf: 230,
      rewardXp: 130,
      title: {
        en: "ACT 1B: Zürich HB Commuter Rescue",
        zh: "第一幕 B：苏黎世中央车站市民救援",
        de: "AKT 1B: Rettung am Zürich HB"
      },
      summary: {
        en: "Biker gangs are trapping commuters at Zürich HB! Defeat 4 enforcers within 95s.",
        zh: "飞车党在苏黎世 HB 围困通勤市民！95秒内击退 4 名暴徒（成功→峰会线 / 失败→戒严线）！",
        de: "Rocker blockieren Pendler am Zürich HB! Besiege 4 Gegner in 95s!"
      },
      onSuccess: {
        trust: 10, civic: 18, heat: -5,
        worldState: "peaceful",
        unlockMissions: ["act2a_diplomatic_summit"],
        nextAct: 2,
        dialogueId: "dlg_act1_success",
        outcomeNote: {
          en: "Commuters rescued! Your Canton earns nationwide acclaim -> Diplomatic Summit (Act 2A)!",
          zh: "成功解救市民！市民声望大涨，开启第二幕 A：联邦外交峰会线！",
          de: "Pendler gerettet! Grosser Bürgerruf -> Diplomatengipfel (Akt 2A)!"
        }
      },
      onFailure: {
        trust: -10, civic: -16, heat: 22,
        worldState: "lockdown",
        unlockMissions: ["act2b_underground_resistance"],
        nextAct: 2,
        dialogueId: "dlg_act1_fail",
        outcomeNote: {
          en: "Zürich HB fell into chaos! Martial LOCKDOWN forces you into Underground Resistance (Act 2B)!",
          zh: "中央车站沦陷戒严！你被迫转入地下通道，开启第二幕 B：地下抵抗组织线！",
          de: "Zürich HB im Lockdown! Du wechselst in den Untergrund-Widerstand (Akt 2B)!"
        }
      }
    },
    act2a_diplomatic_summit: {
      id: "act2a_diplomatic_summit",
      act: 2,
      branchTag: "alliance",
      targetZoneId: 45,
      goalKills: 4,
      timerSec: 110,
      rewardChf: 360,
      rewardXp: 180,
      title: {
        en: "ACT 2A [ALLIANCE]: Defend the Cantonal Summit",
        zh: "第二幕 A【联盟线】：保卫联邦 26 州峰会",
        de: "AKT 2A [ALLIANZ]: Kantonsgipfel verteidigen"
      },
      summary: {
        en: "Defeat 4 Syndicate Assassins trying to wreck the Federal Summit (Bern HB or active street) in 110s!",
        zh: "110秒内清除 4 名企图刺杀州代表的黑帮刺客（成功→先发制人地堡突袭 / 失败→全国大停电危机）！",
        de: "Besiege 4 Syndikats-Attentäter beim Gipfel in 110s (Erfolg -> Bunker / Scheitern -> Blackout)!"
      },
      onSuccess: {
        trust: 18, civic: 12, heat: -8,
        worldState: "peaceful",
        unlockMissions: ["act3a_bunker_strike"],
        nextAct: 3,
        dialogueId: "dlg_act2a_success",
        outcomeNote: {
          en: "26 Cantons sign the Defence Pact! Preemptive Gotthard Bunker Strike unlocked (Act 3A)!",
          zh: "26 州联合签署防务协定！解锁第三幕 A：圣哥达地堡先发突袭！",
          de: "26 Kantone vereint! Präventivschlag am Gotthard-Bunker freigeschaltet (Akt 3A)!"
        }
      },
      onFailure: {
        trust: -18, civic: -10, heat: 26,
        worldState: "blackout",
        unlockMissions: ["act3b_blackout_defense"],
        nextAct: 3,
        dialogueId: "dlg_act2a_fail",
        outcomeNote: {
          en: "Summit sabotaged! Syndicate triggers nationwide BLACKOUT -> Emergency Grid Defense (Act 3B)!",
          zh: "峰会遭破坏！黑帮切断全国电网陷入【大停电】—— 紧急进入第三幕 B：核电网保卫战！",
          de: "Gipfel sabotiert! Landesweiter BLACKOUT -> Notfall-Netzverteidigung (Akt 3B)!"
        }
      }
    },
    act2b_underground_resistance: {
      id: "act2b_underground_resistance",
      act: 2,
      branchTag: "resistance",
      targetZoneId: 5,
      goalKills: 5,
      timerSec: 110,
      rewardChf: 340,
      rewardXp: 195,
      title: {
        en: "ACT 2B [LOCKDOWN]: Limmat Underground Resistance",
        zh: "第二幕 B【戒严线】：利马特地下抵抗反击",
        de: "AKT 2B [LOCKDOWN]: Limmat-Untergrundwiderstand"
      },
      summary: {
        en: "Zürich is locked down! Rally citizens & break 5 Syndicate Patrols within 110s to reclaim the streets!",
        zh: "苏黎世已遭戒严！110秒内摧毁 5 名黑帮巡逻队重夺街道（成功→反攻地堡 / 失败→全国大停电）！",
        de: "Zürich ist abgeriegelt! Besiege 5 Patrouillen in 110s, um den Widerstand zu stärken!"
      },
      onSuccess: {
        trust: 14, civic: 18, heat: -6,
        worldState: "resistance",
        unlockMissions: ["act3a_bunker_strike", "act3b_blackout_defense"],
        nextAct: 3,
        dialogueId: "dlg_act2b_success",
        outcomeNote: {
          en: "Lockdown broken! Citizens join the Resistance -> Choose Bunker Strike (3A) or Grid Defense (3B)!",
          zh: "成功突破封锁！市民纷纷响应起义，可自由选择第三幕 A 或 B！",
          de: "Lockdown durchbrochen! Wähle Bunker-Schlag (3A) oder Netzverteidigung (3B)!"
        }
      },
      onFailure: {
        trust: -14, civic: -12, heat: 25,
        worldState: "blackout",
        unlockMissions: ["act3b_blackout_defense"],
        nextAct: 3,
        dialogueId: "dlg_act2b_fail",
        outcomeNote: {
          en: "Resistance pushed back! Syndicate cuts Swiss power -> Emergency Blackout Defense (Act 3B)!",
          zh: "地下反击受挫！全境陷入【大停电】危机 —— 被迫转入第三幕 B：核电网保卫战！",
          de: "Widerstand zurückgedrängt! BLACKOUT -> Notfall-Verteidigung (Akt 3B)!"
        }
      }
    },
    act3a_bunker_strike: {
      id: "act3a_bunker_strike",
      act: 3,
      branchTag: "strike",
      targetZoneId: 72,
      goalKills: 5,
      timerSec: 125,
      rewardChf: 520,
      rewardXp: 260,
      title: {
        en: "ACT 3A [OFFENSIVE]: Gotthard Reduit Bunker Strike",
        zh: "第三幕 A【主动出击】：突袭圣哥达阿尔卑斯地堡",
        de: "AKT 3A [ANGRIFF]: Gotthard-Réduit-Bunkerschlag"
      },
      summary: {
        en: "Destroy 5 Syndicate Heavy Troopers (Gotthard Bunker Zone 72 or active frontline) within 125s!",
        zh: "125秒内歼灭 5 名黑帮重装守卫（成功→正面决战摩天楼 / 失败→黑帮最后通牒）！",
        de: "Besiege 5 schwere Syndikats-Soldaten in 125s (Erfolg -> Prime Tower / Scheitern -> Ultimatum)!"
      },
      onSuccess: {
        trust: 20, civic: 12, heat: -14,
        worldState: "resistance",
        unlockMissions: ["act4a_prime_siege"],
        nextAct: 4,
        dialogueId: "dlg_act3a_success",
        outcomeNote: {
          en: "Gotthard command shattered! Big Ueli is cornered -> Siege of Prime Tower (Act 4A)!",
          zh: "圣哥达地堡指挥部被端！大头目退守摩天楼 —— 开启最终幕 A：强攻 Prime Tower！",
          de: "Gotthard-Kommando zerschlagen! Big Ueli sitzt in der Falle -> Prime Tower (Akt 4A)!"
        }
      },
      onFailure: {
        trust: -16, civic: -8, heat: 20,
        worldState: "blackout",
        unlockMissions: ["act4b_shadow_ultimatum"],
        nextAct: 4,
        dialogueId: "dlg_act3a_fail",
        outcomeNote: {
          en: "Bunker ambush! Big Ueli seizes leverage -> Shadow Ultimatum at Paradeplatz (Act 4B)!",
          zh: "地堡遭遇伏击失利！Big Ueli 发出【暗影最后通牒】—— 进入最终幕 B！",
          de: "Hinterhalt im Bunker! Big Ueli stellt das Schatten-Ultimatum (Akt 4B)!"
        }
      }
    },
    act3b_blackout_defense: {
      id: "act3b_blackout_defense",
      act: 3,
      branchTag: "blackout",
      targetZoneId: 71,
      goalKills: 5,
      timerSec: 125,
      rewardChf: 500,
      rewardXp: 270,
      title: {
        en: "ACT 3B [BLACKOUT]: Beznau Nuclear Grid Defense",
        zh: "第三幕 B【大停电线】：保卫贝兹瑙核电站电网",
        de: "AKT 3B [BLACKOUT]: Beznau-AKW Netzverteidigung"
      },
      summary: {
        en: "Switzerland is in Blackout! Defeat 5 Saboteurs/Tanks (Beznau Zone 71 or active street) in 125s!",
        zh: "瑞士陷入大停电！125秒内击溃 5 名核电破坏者恢复全国电力（成功→反攻摩天楼 / 失败→最后通牒）！",
        de: "BLACKOUT! Besiege 5 Saboteure in 125s, um das Schweizer Stromnetz zu retten!"
      },
      onSuccess: {
        trust: 16, civic: 22, heat: -10,
        worldState: "resistance",
        unlockMissions: ["act4a_prime_siege"],
        nextAct: 4,
        dialogueId: "dlg_act3b_success",
        outcomeNote: {
          en: "Power restored across all 26 Cantons! Advance to Siege of Prime Tower (Act 4A)!",
          zh: "全瑞士 26 州重见光明！市民欢呼中开启最终幕 A：强攻 Prime Tower！",
          de: "Strom in allen 26 Kantonen wiederhergestellt -> Sturm auf den Prime Tower (Akt 4A)!"
        }
      },
      onFailure: {
        trust: -18, civic: -12, heat: 22,
        worldState: "blackout",
        unlockMissions: ["act4b_shadow_ultimatum"],
        nextAct: 4,
        dialogueId: "dlg_act3b_fail",
        outcomeNote: {
          en: "Grid destabilized! Big Ueli issues the Shadow Ultimatum at Paradeplatz (Act 4B)!",
          zh: "电网修复失败！全城断电中迎来最终幕 B：阅兵广场暗影最后通牒！",
          de: "Netz instabil! Big Ueli stellt das Schatten-Ultimatum (Akt 4B)!"
        }
      }
    },
    act4a_prime_siege: {
      id: "act4a_prime_siege",
      act: 4,
      branchTag: "finale_heroic",
      targetZoneId: 18,
      goalKills: 6,
      timerSec: 150,
      rewardChf: 900,
      rewardXp: 400,
      title: {
        en: "ACT 4A [FINALE]: Siege of Prime Tower",
        zh: "最终幕 A【正义决战】：总攻苏黎世 Prime Tower",
        de: "AKT 4A [FINALE]: Sturm auf den Prime Tower"
      },
      summary: {
        en: "Defeat 6 Elite Syndicate Guards (Prime Tower or active zone) to confront Big Ueli & choose Switzerland's Ending!",
        zh: "击败 6 名黑帮精锐守卫直面大头目 Big Ueli，在最终抉择中决定瑞士 26 州的结局！",
        de: "Besiege 6 Elite-Wachen für den finalen Showdown mit Big Ueli & dein Story-Ende!"
      },
      onSuccess: {
        trust: 22, civic: 18, heat: -25,
        worldState: "victory",
        unlockMissions: [],
        nextAct: 5,
        dialogueId: "dlg_act4_finale",
        outcomeNote: {
          en: "Prime Tower liberated! Decide Switzerland's destiny in the Final Council!",
          zh: "Prime Tower 解放！进入最终命运抉择，见证你的专属结局！",
          de: "Prime Tower befreit! Entscheide nun das Schicksal der Schweiz!"
        }
      },
      onFailure: {
        trust: -15, civic: -10, heat: 20,
        worldState: "blackout",
        unlockMissions: ["act4b_shadow_ultimatum"],
        nextAct: 4,
        dialogueId: "dlg_act4a_fail_fallback",
        outcomeNote: {
          en: "Assault repelled! One last desperate chance: Shadow Ultimatum (Act 4B)!",
          zh: "正面强攻受挫！进入最后背水一战：最终幕 B【暗影最后通牒】！",
          de: "Angriff abgewehrt! Letzte Chance im Schatten-Ultimatum (Akt 4B)!"
        }
      }
    },
    act4b_shadow_ultimatum: {
      id: "act4b_shadow_ultimatum",
      act: 4,
      branchTag: "finale_dark",
      targetZoneId: 1,
      goalKills: 6,
      timerSec: 150,
      rewardChf: 850,
      rewardXp: 400,
      title: {
        en: "ACT 4B [DARK FINALE]: The Shadow Ultimatum",
        zh: "最终幕 B【暗影决战】：阅兵广场最后通牒",
        de: "AKT 4B [DUNKLES FINALE]: Das Schatten-Ultimatum"
      },
      summary: {
        en: "Big Ueli offers a dark pact amid the crisis! Defeat 6 Enforcers to seize control & unlock your Ending!",
        zh: "危机四伏中，Big Ueli 提出黑暗交易！击败 6 名精锐强敌掌控局势，决定最终结局！",
        de: "Big Ueli bietet einen finsteren Pakt! Besiege 6 Elite-Gegner & wähle dein Ende!"
      },
      onSuccess: {
        trust: 10, civic: 12, heat: -10,
        worldState: "victory",
        unlockMissions: [],
        nextAct: 5,
        dialogueId: "dlg_act4_finale",
        outcomeNote: {
          en: "You broke the Ultimatum! Choose Redemption or Shadow Rule in the Finale!",
          zh: "打破最后通牒！在终幕对话中抉择：重建联邦或执掌暗影帝国！",
          de: "Ultimatum gebrochen! Wähle nun Erlösung oder Schattenherrschaft!"
        }
      },
      onFailure: {
        trust: -20, civic: -15, heat: 25,
        worldState: "blackout",
        unlockMissions: [],
        nextAct: 5,
        dialogueId: "dlg_act4_finale",
        outcomeNote: {
          en: "Even in defeat, your final choice amid the ashes determines Switzerland's tomorrow!",
          zh: "虽败犹战！在废墟与灰烬之中做出你的最终抉择，迎来命运终章！",
          de: "Selbst in der Niederlage bestimmt deine letzte Wahl das Schicksal der Schweiz!"
        }
      }
    }
  };

  // Dynamically adapts Act 1-4 Campaign Missions to the player's ACTUAL active City & Country worldwide (never hardcoded to Switzerland when abroad!)
  function getMissionForRpg(missionId, rpg) {
    const base = RPG_STORY_MISSIONS[missionId];
    if (!base) return null;
    const Z = window.ZCR || {};
    const curZ = Z.ZONES && Z.game ? Z.ZONES[Z.game.zoneIndex || 0] : null;
    const liveCity = (curZ && (curZ.shortName || curZ.city)) || (rpg && rpg.homeStation) || "Zürich";
    const liveCm = curZ && Z.getCountryMissionForZone ? Z.getCountryMissionForZone(curZ) : null;
    const cnEn = (liveCm && liveCm.countryName && liveCm.countryName.en) || (rpg && rpg.homeCantonName && rpg.homeCantonName.en) || "Zürich";
    const cnZh = (liveCm && liveCm.countryName && liveCm.countryName.zh) || (rpg && rpg.homeCantonName && rpg.homeCantonName.zh) || "苏黎世";
    const cnDe = (liveCm && liveCm.countryName && liveCm.countryName.de) || (rpg && rpg.homeCantonName && rpg.homeCantonName.de) || "Zürich";
    const st = liveCity;
    const hz = (curZ && typeof curZ.id === "number") ? curZ.id : (rpg && typeof rpg.homeZoneId === "number" ? rpg.homeZoneId : base.targetZoneId);

    if (missionId === "act1_foxtrail_heist") {
      return Object.assign({}, base, {
        targetZoneId: hz,
        title: {
          en: `ACT 1A: ${st} Syndicate Takedown`,
          zh: `第一幕 A：肃清【${st}】街头黑帮`,
          de: `AKT 1A: ${st} Syndikats-Einsatz`
        },
        summary: {
          en: `Syndicate hackers are breaching ${st} (${cnEn})! Defeat 4 street foes (fists, skills, or guns) within 95s.`,
          zh: `黑帮分子正在突袭【${st}】(${cnZh})！95秒内击败 4 名街头强敌（成功→联盟线 / 失败→戒严线）！`,
          de: `Syndikats-Hacker greifen ${st} (${cnDe}) an! Besiege 4 Gegner in 95s (Erfolg/Scheitern verzweigt!).`
        },
        onSuccess: Object.assign({}, base.onSuccess, {
          outcomeNote: {
            en: `${st} secured! Global Alliance calls the Emergency Summit (Act 2A).`,
            zh: `成功保卫【${st}】！国际联盟召开紧急峰会（开启第二幕 A：联盟线）！`,
            de: `${st} gesichert! Allianz ruft den Gipfel aus (Akt 2A).`
          }
        }),
        onFailure: Object.assign({}, base.onFailure, {
          outcomeNote: {
            en: `${st} fell into Syndicate LOCKDOWN! Underground Resistance begins (Act 2B)!`,
            zh: `【${st}】失守陷入黑帮戒严！转入第二幕 B：地下抵抗组织线！`,
            de: `${st} im LOCKDOWN! Untergrund-Widerstand beginnt (Akt 2B)!`
          }
        })
      });
    }

    if (missionId === "act1_commuter_escort") {
      return Object.assign({}, base, {
        targetZoneId: hz,
        title: {
          en: `ACT 1B: ${st} Transit & Boulevard Rescue`,
          zh: `第一幕 B：${st} 交通枢纽与商业街救援`,
          de: `AKT 1B: Pendler-Rettung in ${st}`
        },
        summary: {
          en: `Syndicate crews are disrupting ${st} commuters! Defeat 4 enforcers (or win a Sports Match!) within 95s.`,
          zh: `黑帮暴徒正在骚扰【${st}】市民与车站！95秒内击退 4 名暴徒（或赢得体育赛事）！`,
          de: `Gangs stören Pendler in ${st}! Besiege 4 Gegner in 95s!`
        },
        onSuccess: Object.assign({}, base.onSuccess, {
          outcomeNote: {
            en: `${st} commuters rescued! ${cnEn} earns global acclaim -> Alliance Summit (Act 2A)!`,
            zh: `成功解救 ${st} 市民！【${cnZh}】赢得赞誉，开启第二幕 A：联盟峰会线！`,
            de: `Pendler in ${st} gerettet! ${cnDe} glänzt -> Allianz-Gipfel (Akt 2A)!`
          }
        }),
        onFailure: Object.assign({}, base.onFailure, {
          outcomeNote: {
            en: `${st} fell into chaos! LOCKDOWN forces you into Underground Resistance (Act 2B)!`,
            zh: `${st} 陷入戒严！你被迫转入地下通道，开启第二幕 B 抵抗线！`,
            de: `${st} im Lockdown! Du wechselst in den Untergrund-Widerstand (Akt 2B)!`
          }
        })
      });
    }

    if (missionId === "act2b_underground_resistance") {
      return Object.assign({}, base, {
        title: {
          en: `ACT 2B [LOCKDOWN]: ${cnEn} Underground Resistance`,
          zh: `第二幕 B【戒严线】：${cnZh} 地下抵抗反击`,
          de: `AKT 2B [LOCKDOWN]: ${cnDe} Untergrund-Widerstand`
        },
        summary: {
          en: `${cnEn} is locked down! Rally citizens & break 5 Syndicate Patrols within 110s to reclaim the streets!`,
          zh: `【${cnZh}】已遭戒严！110秒内摧毁 5 名黑帮巡逻队重夺街道（成功→反攻地堡 / 失败→全国大停电）！`,
          de: `${cnDe} ist abgeriegelt! Besiege 5 Patrouillen in 110s, um den Widerstand zu stärken!`
        }
      });
    }

    return base;
  }

  // ==================== 3. INTERACTIVE VISUAL-NOVEL DIALOGUES (WITH CANTON-HERO GOLDEN CHOICES!) ====================
  function buildDialogue(dialogueId, rpg, player) {
    const heroName = (player && player.name) || "Canton Champion";
    const canton = (player && player.cantonCode) || (rpg && rpg.homeCanton) || "ZH";
    const cnEn = (rpg && rpg.homeCantonName && rpg.homeCantonName.en) || "Zürich";
    const cnZh = (rpg && rpg.homeCantonName && rpg.homeCantonName.zh) || "苏黎世州";
    const cnDe = (rpg && rpg.homeCantonName && rpg.homeCantonName.de) || "Zürich";
    const homeSt = (rpg && rpg.homeStation) || "Bahnhofstrasse / Zürich HB";

    const cantonOpt = {
      label: {
        en: `[🇨🇭 ${canton} CANTON GUARD] Rally ${cnEn}'s local militia at ${homeSt} (+CHF 160, +12 Trust, +8 Civic, -8 Heat)`,
        zh: `【🇨🇭 ${cnZh}州旗号召】在 ${homeSt} 集结家乡民防队联手反击 (+CHF 160 · 信任+12 · 声望+8 · 警戒-8)`,
        de: `[🇨🇭 KANTON ${canton} GARDE] Lokale Bürgerwehr in ${cnDe} mobilisieren (+CHF 160, +12 Vertrauen, +8 Ruf)`
      },
      effect: { chf: 160, trust: 12, civic: 8, heat: -8 },
      isCantonExclusive: true,
      isJobExclusive: true
    };

    if (dialogueId === "dlg_prologue") {
      return {
        id: dialogueId,
        speaker: { en: `AMBASSADOR ANNA KELLER — ${cnEn.toUpperCase()}`, zh: `联邦特使 凯勒大使（${cnZh}）`, de: `BOTSCHAFTERIN KELLER — ${cnDe.toUpperCase()}` },
        speakerColor: "#38bdf8",
        speakerIcon: "🇨🇭",
        lines: {
          en: [
            `Welcome home to ${cnEn} (${canton}), ${heroName}! Wearing your proud Canton Flag,`,
            `you are our frontline defender as Big Ueli's Syndicate strikes ${homeSt} tonight!`,
            `Press [B] anytime to pick Story Missions & Special Ops — Success OR Failure branches Switzerland's fate!`
          ],
          zh: [
            `欢迎回到家乡【${cnZh} (${canton})】，身披州旗的英雄 ${heroName}！`,
            `今夜 Big Ueli 的黑帮正率先袭击你的家乡 ${homeSt}，并企图席卷全瑞士 26 州！`,
            `随时按 [B] 自由挑选【剧情分支任务】与【特种行动】—— 每次成功或失败，都会真正改写后续剧情走向！`
          ],
          de: [
            `Willkommen daheim in ${cnDe} (${canton}), ${heroName}! Mit deiner stolzen Kantonsflagge`,
            `bist du unsere erste Verteidigungslinie gegen Big Uelis Angriff auf ${homeSt} heute Nacht!`,
            `Drücke [B] für Story-Missionen & Spezial-Ops — Erfolg & Scheitern verändern die ganze Story!`
          ]
        },
        choices: [
          {
            label: {
              en: `1. Defend ${cnEn} & start Act 1A (${homeSt} Vault Defense) immediately!`,
              zh: `1. 保卫家乡【${cnZh}】—— 立即接取第一幕 A（${homeSt} 金库保卫战）！`,
              de: `1. ${cnDe} verteidigen & Akt 1A (${homeSt}) sofort starten!`
            },
            effect: { trust: 8, civic: 5, acceptMissionId: "act1_foxtrail_heist" }
          },
          {
            label: {
              en: `2. Protect ${homeSt} commuters — accept Act 1B Commuter Rescue now!`,
              zh: `2. 市民安全第一 —— 立即接取第一幕 B（${homeSt} 车站市民救援）！`,
              de: `2. Pendler am ${homeSt} schützen — Akt 1B sofort annehmen!`
            },
            effect: { civic: 10, trust: 4, acceptMissionId: "act1_commuter_escort" }
          },
          Object.assign({}, cantonOpt, {
            effect: Object.assign({}, cantonOpt.effect, { acceptMissionId: "act1_foxtrail_heist" })
          })
        ]
      };
    }

    if (dialogueId === "dlg_act1_success") {
      return {
        id: dialogueId,
        speaker: { en: "FEDERAL COUNCIL — BERN", zh: "伯尔尼联邦委员会急电", de: "BUNDESRAT — BERN" },
        speakerColor: "#4ade80",
        speakerIcon: "🏛️",
        lines: {
          en: [
            `EXCELLENT WORK, ${heroName}! Your Act 1 victory kept ${cnEn} safe & exposed Big Ueli's nationwide plot.`,
            `STORY BRANCH UNLOCKED -> ACT 2A: DIPLOMATIC ALLIANCE SUMMIT IN BERN!`,
            `How will you prepare for the 26-Canton Summit?`
          ],
          zh: [
            `干得漂亮，${heroName}！第一幕大获全胜，成功守住了家乡【${cnZh}】并挫败了黑帮阴谋！`,
            `【剧情分支已开启】→ 第二幕 A：瑞士 26 州联邦外交联盟峰会！`,
            `你将如何代表【${cnZh}】筹备这场决定联邦命运的峰会？`
          ],
          de: [
            `HERVORRAGEND, ${heroName}! Dein Sieg in Akt 1 hält ${cnDe} sicher.`,
            `STORY-ZWEIG FREIGESCHALTET -> AKT 2A: KANTONSGIPFEL IN BERN!`,
            `Wie bereitest du den Gipfel der 26 Kantone vor?`
          ]
        },
        choices: [
          {
            label: {
              en: "1. Accept Act 2A Summit Defense now & stand guard for all 26 Cantons! (+8 Trust)",
              zh: "1. 立即接取第二幕 A【保卫联邦 26 州峰会】！(联邦信任+8)",
              de: "1. Akt 2A (Gipfel-Verteidigung) sofort annehmen! (+8 Vertrauen)"
            },
            effect: { trust: 8, acceptMissionId: "act2a_diplomatic_summit" }
          },
          {
            label: {
              en: "2. Explore Swiss cantons & upgrade gear first (Open [B] whenever ready)",
              zh: "2. 先自由探索瑞士各州与商店强化装备（随时按 [B] 接取第二幕 A）",
              de: "2. Zuerst Kantone erkunden & ausrüsten ([B] für Missionen)"
            },
            effect: { chf: 80, civic: 4 }
          },
          Object.assign({}, cantonOpt, {
            effect: Object.assign({}, cantonOpt.effect, { acceptMissionId: "act2a_diplomatic_summit" })
          })
        ]
      };
    }

    if (dialogueId === "dlg_act1_fail") {
      return {
        id: dialogueId,
        speaker: { en: `UNDERGROUND RESISTANCE — ${cnEn.toUpperCase()}`, zh: `${cnZh} 地下抵抗频道（紧急加密）`, de: `UNTERGRUND — ${cnDe.toUpperCase()}` },
        speakerColor: "#ef4444",
        speakerIcon: "🚨",
        lines: {
          en: [
            `MISSION FAILED — AND THE STORY HAS CHANGED! Big Ueli seized ${homeSt} & ${cnEn}'s transit gates!`,
            `WORLD STATE -> LOCKDOWN! Syndicate checkpoints now patrol ${cnEn}'s streets.`,
            `STORY BRANCH UNLOCKED -> ACT 2B: ${cnEn.toUpperCase()} UNDERGROUND RESISTANCE! How do you respond?`
          ],
          zh: [
            `任务失败 —— 瑞士剧情发生重大转折！Big Ueli 趁机控制了【${cnZh}】${homeSt} 交通枢纽！`,
            `【世界局势恶化】→ 【${cnZh}】进入【戒严封锁 LOCKDOWN】，黑帮警戒飙升！`,
            `【失败专属分支开启】→ 第二幕 B：${cnZh} 地下抵抗反击战！你的下一步决定是？`
          ],
          de: [
            `MISSION GESCHEITERT — DIE STORY VERZWEIGT SICH! Big Ueli hat ${homeSt} abgeriegelt!`,
            `WELTLAGE -> LOCKDOWN in ${cnDe}! Neue Patrouillen beherrschen die Strassen.`,
            `NEUER ZWEIG -> AKT 2B: UNTERGRUND-WIDERSTAND! Wie reagierst du?`
          ]
        },
        choices: [
          {
            label: {
              en: "1. Fight back from the shadows — start Act 2B Underground Resistance now! (+8 Civic)",
              zh: "1. 绝不屈服！立即接取第二幕 B【地下抵抗反击】夺回街道！(市民声望+8)",
              de: "1. Aus dem Untergrund zurückschlagen — Akt 2B sofort starten! (+8 Ruf)"
            },
            effect: { civic: 8, acceptMissionId: "act2b_underground_resistance" }
          },
          {
            label: {
              en: "2. Cut a quiet grey-market deal to buy supplies (+CHF 220, +12 Heat, -8 Trust)",
              zh: "2. 暗中与黑市掮客交易筹措装备 (+CHF 220 · 黑帮警戒+12 · 联邦信任-8)",
              de: "2. Graumarkt-Deal für Ausrüstung abschliessen (+CHF 220, +12 Alarm, -8 Vertrauen)"
            },
            effect: { chf: 220, heat: 12, trust: -8, acceptMissionId: "act2b_underground_resistance" }
          },
          Object.assign({}, cantonOpt, {
            effect: Object.assign({}, cantonOpt.effect, { acceptMissionId: "act2b_underground_resistance" })
          })
        ]
      };
    }

    if (dialogueId === "dlg_act2a_success" || dialogueId === "dlg_act2b_success") {
      return {
        id: dialogueId,
        speaker: { en: "SWISS ALPINE COMMAND", zh: "瑞士阿尔卑斯联合指挥部", de: "SCHWEIZER ALPEN-KOMMANDO" },
        speakerColor: "#38bdf8",
        speakerIcon: "🛡️",
        lines: {
          en: [
            `Outstanding tactical victory, ${heroName}! Intelligence pinpointed Big Ueli's Gotthard Bunker.`,
            `STORY BRANCH UNLOCKED -> ACT 3A: PREEMPTIVE GOTTHARD BUNKER STRIKE!`,
            `Strike their mountain stronghold before they can launch the blackout weapon!`
          ],
          zh: [
            `漂亮的战略胜利，${heroName}！情报部已锁定 Big Ueli 藏匿在圣哥达山体地堡的指挥中心。`,
            `【剧情分支推进】→ 第三幕 A：突袭圣哥达阿尔卑斯地堡！`,
            `趁黑帮尚未启动电网破坏武器，是否立即发动总攻？`
          ],
          de: [
            `Glänzender Sieg, ${heroName}! Wir kennen nun Big Uelis Gotthard-Bunker.`,
            `STORY-ZWEIG -> AKT 3A: GOTTHARD-BUNKERSCHLAG!`,
            `Schlage zu, bevor das Syndikat das Stromnetz angreift!`
          ]
        },
        choices: [
          {
            label: {
              en: "1. Launch Act 3A: Gotthard Reduit Bunker Strike immediately! (+10 Trust)",
              zh: "1. 立即出击！接取第三幕 A【突袭圣哥达地堡】！(联邦信任+10)",
              de: "1. Akt 3A (Gotthard-Bunkerschlag) sofort starten! (+10 Vertrauen)"
            },
            effect: { trust: 10, acceptMissionId: "act3a_bunker_strike" }
          },
          {
            label: {
              en: "2. Regroup & stock up at Swiss shops first (Press [B] to deploy anytime)",
              zh: "2. 先休整强化装备与补给（随时按 [B] 出发）",
              de: "2. Zuerst ausrüsten & Vorräte kaufen ([B] zum Starten)"
            },
            effect: { chf: 120 }
          },
          Object.assign({}, cantonOpt, {
            effect: Object.assign({}, cantonOpt.effect, { acceptMissionId: "act3a_bunker_strike" })
          })
        ]
      };
    }

    if (dialogueId === "dlg_act2a_fail" || dialogueId === "dlg_act2b_fail") {
      return {
        id: dialogueId,
        speaker: { en: "EMERGENCY SWISSGRID ALERT", zh: "瑞士国家电网紧急警报", de: "SWISSGRID NOTFALL-ALARM" },
        speakerColor: "#f97316",
        speakerIcon: "⚡",
        lines: {
          en: [
            `FAILURE CONSEQUENCE: Syndicate saboteurs hit the Swiss power grid! WORLD STATE -> BLACKOUT!`,
            `Hospitals and trains across all 26 Cantons rely on Beznau Nuclear Plant's backup turbines.`,
            `STORY BRANCH -> ACT 3B: EMERGENCY BEZNAU BLACKOUT DEFENSE!`
          ],
          zh: [
            `任务失利引发连锁危机：黑帮炸毁了输电枢纽！世界局势陷入【全国大停电 BLACKOUT】！`,
            `全瑞士 26 州的医院与铁路全靠贝兹瑙核电站备用机组苦苦支撑。`,
            `【大停电危机分支】→ 第三幕 B：紧急保卫贝兹瑙核电网！`
          ],
          de: [
            `FOLGE DES SCHEITERNS: Das Schweizer Stromnetz fällt aus! WELTLAGE -> BLACKOUT!`,
            `Alle 26 Kantone hängen nun am Notstrom von AKW Beznau.`,
            `NEUER ZWEIG -> AKT 3B: BEZNAU-NETZVERTEIDIGUNG!`
          ]
        },
        choices: [
          {
            label: {
              en: "1. Rush to Act 3B: Beznau Nuclear Grid Defense immediately! (+10 Civic)",
              zh: "1. 火速驰援！立即接取第三幕 B【保卫贝兹瑙核电网】！(市民声望+10)",
              de: "1. Sofort zu Akt 3B (Beznau-Verteidigung) aufbrechen! (+10 Ruf)"
            },
            effect: { civic: 10, acceptMissionId: "act3b_blackout_defense" }
          },
          {
            label: {
              en: "2. Evacuate civilians first (+14 Civic, +CHF 100) then start Act 3B",
              zh: "2. 优先疏散停电区市民 (声望+14 · +CHF 100)，随后接取第三幕 B",
              de: "2. Zivilisten evakuieren (+14 Ruf, +CHF 100) & Akt 3B starten"
            },
            effect: { civic: 14, chf: 100, acceptMissionId: "act3b_blackout_defense" }
          },
          Object.assign({}, cantonOpt, {
            effect: Object.assign({}, cantonOpt.effect, { acceptMissionId: "act3b_blackout_defense" })
          })
        ]
      };
    }

    if (dialogueId === "dlg_act3a_success" || dialogueId === "dlg_act3b_success") {
      return {
        id: dialogueId,
        speaker: { en: "AMBASSADOR KELLER", zh: "凯勒大使 — 总攻前夕", de: "BOTSCHAFTERIN KELLER" },
        speakerColor: "#facc15",
        speakerIcon: "🏰",
        lines: {
          en: [
            `Victory in Act 3! Big Ueli has retreated to Zürich's iconic PRIME TOWER for a final stand.`,
            `FINALE UNLOCKED -> ACT 4A: SIEGE OF PRIME TOWER!`,
            `Everything you fought for as ${heroName} of ${cnEn} (${canton}) leads to this climax!`
          ],
          zh: [
            `第三幕大胜！Big Ueli 已退守苏黎世最高楼 PRIME TOWER 负隅顽抗！`,
            `【终章开启】→ 最终幕 A：总攻 Prime Tower！`,
            `你作为【${cnZh} (${canton})】英雄 ${heroName} 的一切抉择，都将迎来终极一战！`
          ],
          de: [
            `Sieg in Akt 3! Big Ueli verschanzt sich im Zürcher PRIME TOWER.`,
            `FINALE FREIGESCHALTET -> AKT 4A: STURM AUF DEN PRIME TOWER!`,
            `All deine Taten als ${heroName} aus ${cnDe} (${canton}) führen hierher!`
          ]
        },
        choices: [
          {
            label: {
              en: "1. Begin Act 4A: Siege of Prime Tower! (+10 Trust)",
              zh: "1. 发起总攻！立即接取最终幕 A【总攻 Prime Tower】！(联邦信任+10)",
              de: "1. Akt 4A (Sturm auf den Prime Tower) starten! (+10 Vertrauen)"
            },
            effect: { trust: 10, acceptMissionId: "act4a_prime_siege" }
          },
          {
            label: {
              en: "2. Prepare Swiss gear & potions before the Finale (Open [B] anytime)",
              zh: "2. 先去采购神装与补给准备决战（随时按 [B] 开启终章）",
              de: "2. Vor dem Finale noch ausrüsten & vorbereiten ([B])"
            },
            effect: { chf: 150 }
          },
          Object.assign({}, cantonOpt, {
            effect: Object.assign({}, cantonOpt.effect, { acceptMissionId: "act4a_prime_siege" })
          })
        ]
      };
    }

    if (dialogueId === "dlg_act3a_fail" || dialogueId === "dlg_act3b_fail" || dialogueId === "dlg_act4a_fail_fallback") {
      const isSiegeFail = dialogueId === "dlg_act4a_fail_fallback";
      return {
        id: dialogueId,
        speaker: { en: "BIG UELI — ENCRYPTED CALL", zh: "头目 BIG UELI — 暗影最后通牒", de: "BIG UELI — ULTIMATUM" },
        speakerColor: "#dc2626",
        speakerIcon: "🕶️",
        lines: {
          en: [
            isSiegeFail
              ? `"Your Prime Tower siege collapsed, ${heroName}! My Syndicate still owns the night — meet me at Paradeplatz!"`
              : `"Your Act 3 failure left Switzerland in darkness, ${heroName}! Meet me at Paradeplatz!"`,
            `DARK FINALE BRANCH -> ACT 4B: THE SHADOW ULTIMATUM!`,
            `Will you fight through the ashes to redeem Switzerland — or seize Big Ueli's empire yourself?`
          ],
          zh: [
            isSiegeFail
              ? `“哈哈，${heroName}，你的 Prime Tower 总攻失败了！黑夜仍属于我的辛迪加——来阅兵广场见我！”`
              : `“哈哈，${heroName}，你的失利让全瑞士陷入黑暗！来阅兵广场见我吧！”`,
            `【黑暗终章分支】→ 最终幕 B：阅兵广场暗影最后通牒！`,
            `是在废墟中绝地反击重塑联邦，还是反客为主吞并黑帮帝国？由你决定！`
          ],
          de: [
            isSiegeFail
              ? `„Dein Sturm auf den Prime Tower ist gescheitert, ${heroName}! Wir sehen uns am Paradeplatz!“`
              : `„Dein Scheitern hat die Schweiz verdunkelt, ${heroName}! Wir sehen uns am Paradeplatz!“`,
            `DUNKLES FINALE -> AKT 4B: DAS SCHATTEN-ULTIMATUM!`,
            `Kämpfst du für Erlösung — oder übernimmst du selbst das Imperium?`
          ]
        },
        choices: [
          {
            label: {
              en: "1. Refuse his threats! Start Act 4B: Shadow Ultimatum to crush Big Ueli!",
              zh: "1. 绝不妥协！立即接取最终幕 B【暗影最后通牒】粉碎 Big Ueli！",
              de: "1. Drohung ablehnen! Akt 4B starten & Big Ueli besiegen!"
            },
            effect: { civic: 10, acceptMissionId: "act4b_shadow_ultimatum" }
          },
          {
            label: {
              en: "2. Pretend to negotiate for Syndicate intel (+CHF 300, +15 Heat) & start Act 4B",
              zh: "2. 假意谈判套取黑帮机密资金 (+CHF 300 · 警戒+15) 并开启最终幕 B",
              de: "2. Zum Schein verhandeln (+CHF 300, +15 Alarm) & Akt 4B starten"
            },
            effect: { chf: 300, heat: 15, trust: -10, acceptMissionId: "act4b_shadow_ultimatum" }
          },
          Object.assign({}, cantonOpt, {
            effect: Object.assign({}, cantonOpt.effect, { acceptMissionId: "act4b_shadow_ultimatum" })
          })
        ]
      };
    }

    // FINAL ENDING DECISION DIALOGUE (Act 4 Complete!)
    return {
      id: "dlg_act4_finale",
      speaker: { en: "SWISS CONFEDERATION — FINAL FATE", zh: "瑞士联邦命运终极抉择", de: "SCHICKSAL DER SCHWEIZ" },
      speakerColor: "#fde047",
      speakerIcon: "👑",
      lines: {
        en: [
          `Big Ueli's command lies shattered before ${heroName} of ${cnEn} (${canton})!`,
          `Trust: ${rpg.trust} • Civic Rep: ${rpg.civic} • Heat: ${rpg.heat} • Home: ${homeSt}`,
          `Make your FINAL CHOICE to seal Switzerland's Ending!`
        ],
        zh: [
          `Big Ueli 的野心已在【${cnZh} (${canton})】英雄 ${heroName} 面前彻底粉碎！`,
          `联邦信任: ${rpg.trust} • 市民声望: ${rpg.civic} • 黑帮警戒: ${rpg.heat} • 故乡: ${homeSt}`,
          `请做出你的【最终命运抉择】，见证专属多分支结局！`
        ],
        de: [
          `Big Uelis Imperium liegt vor ${heroName} aus ${cnDe} (${canton}) am Boden!`,
          `Vertrauen: ${rpg.trust} • Ruf: ${rpg.civic} • Alarm: ${rpg.heat} • Heimat: ${homeSt}`,
          `Triff deine LETZTE WAHL für dein persönliches Schweizer Story-Ende!`
        ]
      },
      choices: [
        {
          label: {
            en: "1. 🇨🇭 Restore the 26-Canton Confederation in Honour (Federal Champion / Redemption Ending)",
            zh: "1. 🇨🇭 荣耀重建瑞士 26 州联邦秩序（解锁【联邦守护神 / 灰烬重生】结局）",
            de: "1. 🇨🇭 Die 26 Kantone in Ehre wiederherstellen (Bundes-Champion / Erlösung)"
          },
          effect: { trust: 15, civic: 15, triggerEndingChoice: "federal" }
        },
        {
          label: {
            en: `2. 🏛️ Champion 26-Canton Direct Democracy & Civic Reform (Canton Statesman Ending!)`,
            zh: `2. 🏛️ 以【${cnZh}】民意推动全瑞直接民主改革（解锁【瑞士联邦改革家】结局！）`,
            de: `2. 🏛️ Direkte Demokratie & Reformen für alle 26 Kantone (Kantons-Staatsmann Ende!)`
          },
          effect: { civic: 18, trust: 8, triggerEndingChoice: "statesman" },
          isCantonExclusive: true,
          isJobExclusive: true
        },
        {
          label: {
            en: "3. 🕶️ Seize Big Ueli's Paradeplatz Syndicate Empire for yourself (Shadow Broker Ending!)",
            zh: "3. 🕶️ 接管 Big Ueli 的阅兵广场暗影帝国（解锁【暗影大亨】隐藏结局！）",
            de: "3. 🕶️ Big Uelis Paradeplatz-Syndikat selbst übernehmen (Schatten-Broker Ende!)"
          },
          effect: { heat: 25, trust: -20, chf: 1000, triggerEndingChoice: "shadow" }
        }
      ]
    };
  }

  // ==================== 4. RPG STATE, OUTCOME BRANCHING & 4 DISTINCT ENDINGS ====================
  function createRpgState(cantonCode, jobId, homeInfo = null) {
    const cCode = (homeInfo && homeInfo.canton) || cantonCode || "ZH";
    const heroLookup = window.ZCR && window.ZCR.getHeroByCanton ? window.ZCR.getHeroByCanton(cCode) : null;
    const homeCantonName =
      (homeInfo && homeInfo.cantonName) ||
      (heroLookup && heroLookup.cantonName) ||
      { en: "Zürich", zh: "苏黎世州", de: "Zürich" };
    const homeStation =
      (homeInfo && homeInfo.homeStation) ||
      (cCode === "ZH" ? "Bahnhofstrasse / Zürich HB" : (heroLookup && heroLookup.homeStation) || "Zürich HB");
    const homeZoneId =
      homeInfo && typeof homeInfo.homeZoneId === "number"
        ? homeInfo.homeZoneId
        : cCode === "ZH"
        ? 1
        : heroLookup && typeof heroLookup.homeZoneId === "number"
        ? heroLookup.homeZoneId
        : 1;
    return {
      cantonCode: cCode,
      homeCanton: cCode,
      homeCantonName,
      homeStation,
      homeZoneId,
      jobId: jobId || null,
      jobRank: 1,
      jobXp: 0,
      shiftsCompleted: 0,
      shiftsFailed: 0,
      trust: 50,
      civic: 50,
      heat: 15,
      worldState: "peaceful", // "peaceful" | "lockdown" | "blackout" | "resistance" | "victory"
      currentAct: 1,
      availableMissionIds: ["act1_foxtrail_heist", "act1_commuter_escort"],
      activeContract: null, // { kind: "story", id, title, desc, targetZoneId, goalKills, progress, timerTicks, maxTimerTicks }
      completedMissions: [], // [{ id, title, succeeded, worldState, note }]
      failedCount: 0,
      succeededCount: 0,
      activeDialogue: null,
      dialogueCursor: 0,
      boardTab: 0, // 0 = Story & Fate, 1 = Special Ops & Campaign
      endingChoice: null,
      ending: null,
      _uiRects: {}
    };
  }

  function clampMeter(v) {
    return Math.max(0, Math.min(100, Math.round(v)));
  }

  function applyJobToPlayer(player, rpg, isSwitch) {
    if (!player || !rpg) return;
    const job = getJobById(rpg.jobId);
    // Remove previous job bonus cleanly if switching mid-game
    if (player._appliedJobHp) player.maxHp = Math.max(60, player.maxHp - player._appliedJobHp);
    if (player._appliedJobMp) player.maxMp = Math.max(50, player.maxMp - player._appliedJobMp);

    player._appliedJobHp = job.maxHpBonus || 0;
    player._appliedJobMp = job.maxMpBonus || 0;
    player.maxHp += player._appliedJobHp;
    player.maxMp += player._appliedJobMp;
    player.hp = Math.min(player.maxHp, player.hp + (isSwitch ? 0 : player._appliedJobHp));
    player.mp = Math.min(player.maxMp, player.mp + (isSwitch ? 0 : player._appliedJobMp));

    player.jobId = job.id;
    player.jobSkillDmgMult = job.skillDmgMult || 1.0;
    player.jobMoveSpeedBonus = job.moveSpeedBonus || 0;
    player.jobChfLootMult = job.chfLootMult || 1.0;
    player.jobXpGainMult = job.xpGainMult || 1.0;
    player.jobHealMult = job.healMult || 1.0;
    player.jobShopDiscount = job.shopDiscount || 0;
    player.jobPoisonResist = job.poisonResist || 0;

    if (!isSwitch) {
      player.chf = (player.chf || 0) + (job.startChfBonus || 0);
      if (job.halfFare) player.halfFare = true;
      if (job.gaPass) {
        player.gaPass = true;
        player.hasSkis = true;
      }
      if (job.freeDrone) {
        player.hasDrone = true;
        player.droneTier = Math.max(player.droneTier || 0, 1);
      }
    } else {
      if (job.halfFare) player.halfFare = true;
      if (job.gaPass) player.gaPass = true;
    }
  }

  function startStoryMission(rpg, missionId) {
    const m = getMissionForRpg(missionId, rpg);
    if (!rpg || !m) return false;
    const ticks = (m.timerSec || 100) * 60;
    rpg.activeContract = {
      kind: "story",
      id: m.id,
      act: m.act,
      title: m.title,
      desc: m.summary,
      targetZoneId: m.targetZoneId,
      goalKills: m.goalKills,
      progress: 0,
      timerTicks: ticks,
      maxTimerTicks: ticks
    };
    return true;
  }

  function startCareerShift(rpg) {
    if (!rpg) return false;
    const job = getJobById(rpg.jobId);
    const ticks = (job.shiftTimerSec || 90) * 60;
    rpg.activeContract = {
      kind: "shift",
      id: `shift_${job.id}`,
      jobId: job.id,
      title: job.shiftTitle,
      desc: job.shiftDesc,
      targetZoneId: job.shiftTargetZone,
      goalKills: job.shiftGoalKills || 3,
      progress: 0,
      timerTicks: ticks,
      maxTimerTicks: ticks
    };
    return true;
  }

  function grantJobXp(rpg, amount) {
    if (!rpg) return false;
    rpg.jobXp = (rpg.jobXp || 0) + (amount || 0);
    let promoted = false;
    const thresholds = [0, 100, 240, 420];
    while (rpg.jobRank < 4 && rpg.jobXp >= thresholds[rpg.jobRank]) {
      rpg.jobRank += 1;
      promoted = true;
    }
    return promoted;
  }

  function computeBranchingEnding(rpg, player) {
    const heroName = (player && player.name) || "Canton Champion";
    const canton = (player && player.cantonCode) || (rpg && rpg.homeCanton) || "ZH";
    const cnEn = (rpg && rpg.homeCantonName && rpg.homeCantonName.en) || "Zürich";
    const cnZh = (rpg && rpg.homeCantonName && rpg.homeCantonName.zh) || "苏黎世州";
    const cnDe = (rpg && rpg.homeCantonName && rpg.homeCantonName.de) || "Zürich";

    if (rpg.endingChoice === "shadow" || (rpg.heat >= 70 && rpg.trust <= 35)) {
      return {
        id: "shadow_broker",
        color: "#a855f7",
        badge: "🕶️ ENDING 3 / 4",
        title: {
          en: "SHADOW BROKER OF PARADEPLATZ",
          zh: "结局 3/4：阅兵广场暗影大亨",
          de: "ENDE 3/4: SCHATTEN-BROKER VOM PARADEPLATZ"
        },
        epilogue: {
          en: `${heroName} (${canton}) outmaneuvered Big Ueli and quietly seized control of Zürich's underground vaults. Switzerland stays calm on the surface — while you pull every string from Paradeplatz.`,
          zh: `代表 ${canton} 州的 ${heroName} 反客为主吞并了 Big Ueli 的地下帝国。瑞士表面风平浪静，而阅兵广场与苏黎世真正的幕后掌权者正是你！`,
          de: `${heroName} (${canton}) überlistete Big Ueli und übernahm heimlich das Imperium am Paradeplatz. Die Schweiz bleibt ruhig — unter deiner stillen Kontrolle.`
        }
      };
    }

    if (
      rpg.endingChoice === "statesman" ||
      rpg.endingChoice === "career" ||
      (rpg.civic >= 75 && rpg.endingChoice !== "federal")
    ) {
      return {
        id: "canton_statesman",
        color: "#38bdf8",
        badge: "🏛️ ENDING 2 / 4",
        title: {
          en: `CANTON STATESMAN & CIVIC REFORMER (${canton})`,
          zh: `结局 2/4：瑞士联邦改革家（${cnZh}）`,
          de: `ENDE 2/4: KANTONS-STAATSMANN & REFORMER (${canton})`
        },
        epilogue: {
          en: `Elected by citizens from ${cnEn} to Bern, ${heroName} (${canton}) strengthened Switzerland's 26-Canton Direct Democracy and ended Syndicate corruption with enduring civic pride!`,
          zh: `在从【${cnZh}】到伯尔尼全民的拥护下，世界英雄 ${heroName} 推动了瑞士 26 州直接民主改革，以卓越民意彻底根除了黑帮腐败！`,
          de: `Gewählt von den Bürgern von ${cnDe} bis Bern stärkte ${heroName} (${canton}) die direkte Demokratie aller 26 Kantone und beendete die Krise mit bürgerlichem Stolz!`
        }
      };
    }

    if (rpg.failedCount >= 2 || rpg.worldState === "blackout") {
      return {
        id: "ashes_redemption",
        color: "#f97316",
        badge: "🔥 ENDING 4 / 4",
        title: {
          en: "ASHES & REDEMPTION OF THE ALPS",
          zh: "结局 4/4：阿尔卑斯灰烬与救赎",
          de: "ENDE 4/4: ASCHE & ERLÖSUNG DER ALPEN"
        },
        epilogue: {
          en: `Despite setbacks, lockdown & blackout, ${heroName} (${canton}) refused to surrender. Leading the citizens out of the rubble, you forged a tougher, more resilient 26-Canton Confederation!`,
          zh: `纵然历经任务失利、全城戒严与全国大停电，世界英雄 ${heroName} 始终没有放弃。你带领瑞士市民从废墟中浴火重生，铸就了更加坚韧的联邦！`,
          de: `Trotz Lockdown und Blackout gab ${heroName} (${canton}) niemals auf und führte alle 26 Kantone aus der Asche in eine stärkere Zukunft!`
        }
      };
    }

    return {
      id: "federal_champion",
      color: "#fde047",
      badge: "🇨🇭 ENDING 1 / 4",
      title: {
        en: "FEDERAL CHAMPION OF ALL 26 CANTONS",
        zh: "结局 1/4：瑞士 26 州联邦守护神",
        de: "ENDE 1/4: BUNDES-CHAMPION ALLER 26 KANTONE"
      },
      epilogue: {
        en: `With overwhelming Confederation Trust (${rpg.trust}) & Civic Reputation (${rpg.civic}), ${heroName} raised Canton ${canton}'s Flag over Bern's Bundeshaus as the undisputed Hero of Switzerland!`,
        zh: `凭借极高的联邦信任度 (${rpg.trust}) 与市民声望 (${rpg.civic})，${heroName} 将 ${canton} 州旗高高插在伯尔尼联邦宫之巅，成为全瑞士 26 州传颂的守护神！`,
        de: `Mit höchstem Bundesvertrauen (${rpg.trust}) & Bürgerruf (${rpg.civic}) hisst ${heroName} die Flagge von ${canton} über dem Bundeshaus in Bern!`
      }
    };
  }

  function resolveContractOutcome(rpg, player, succeeded, reason) {
    if (!rpg || !rpg.activeContract) return null;
    const contract = rpg.activeContract;
    rpg.activeContract = null;

    if (contract.kind === "shift") {
      const job = getJobById(contract.jobId || rpg.jobId);
      if (succeeded) {
        const pay = Math.round(job.baseSalary * (1 + (rpg.jobRank - 1) * 0.35));
        if (player) player.chf = (player.chf || 0) + pay;
        rpg.shiftsCompleted += 1;
        rpg.civic = clampMeter(rpg.civic + 8);
        rpg.trust = clampMeter(rpg.trust + 4);
        const promoted = grantJobXp(rpg, 55);
        rpg.completedMissions.unshift({
          id: contract.id,
          title: contract.title,
          succeeded: true,
          worldState: rpg.worldState,
          note: {
            en: `Shift completed! +CHF ${pay}${promoted ? ` • PROMOTED to ${L(job.ranks[rpg.jobRank - 1])}!` : ""}`,
            zh: `班次完成！获薪水 +CHF ${pay}${promoted ? ` • 晋升为【${L(job.ranks[rpg.jobRank - 1])}】！` : ""}`,
            de: `Schicht erledigt! +CHF ${pay}${promoted ? ` • BEFÖRDERT zu ${L(job.ranks[rpg.jobRank - 1])}!` : ""}`
          }
        });
        return { kind: "shift", succeeded: true, pay, promoted, dialogue: null };
      } else {
        rpg.shiftsFailed += 1;
        rpg.civic = clampMeter(rpg.civic - 6);
        rpg.completedMissions.unshift({
          id: contract.id,
          title: contract.title,
          succeeded: false,
          worldState: rpg.worldState,
          note: {
            en: `Shift failed (${reason || "timeout"}) — Employer docked -6 Civic Rep.`,
            zh: `班次失败（${reason || "超时/战败"}）—— 雇主扣除 6 点市民声望。`,
            de: `Schicht gescheitert (${reason || "Zeit"}) — -6 Bürgerruf.`
          }
        });
        return { kind: "shift", succeeded: false, pay: 0, promoted: false, dialogue: null };
      }
    }

    // Story Mission Resolution — genuinely branches the world state, meters & next unlocked Act!
    const m = getMissionForRpg(contract.id, rpg);
    if (!m) return null;
    const branch = succeeded ? m.onSuccess : m.onFailure;

    rpg.trust = clampMeter(rpg.trust + (branch.trust || 0));
    rpg.civic = clampMeter(rpg.civic + (branch.civic || 0));
    rpg.heat = clampMeter(rpg.heat + (branch.heat || 0));
    if (branch.worldState) rpg.worldState = branch.worldState;
    if (succeeded) {
      rpg.succeededCount += 1;
      if (player) {
        player.chf = (player.chf || 0) + Math.round((m.rewardChf || 200) * (player.jobChfLootMult || 1));
      }
      grantJobXp(rpg, 40);
    } else {
      rpg.failedCount += 1;
    }

    // Remove finished mission & sibling missions from same act, then unlock the branched next missions!
    rpg.availableMissionIds = rpg.availableMissionIds.filter((id) => {
      const other = RPG_STORY_MISSIONS[id];
      return other && other.act > m.act;
    });
    if (Array.isArray(branch.unlockMissions)) {
      branch.unlockMissions.forEach((uid) => {
        if (!rpg.availableMissionIds.includes(uid)) rpg.availableMissionIds.push(uid);
      });
    }
    rpg.currentAct = Math.max(rpg.currentAct, branch.nextAct || m.act + 1);

    rpg.completedMissions.unshift({
      id: m.id,
      act: m.act,
      title: m.title,
      succeeded: Boolean(succeeded),
      worldState: rpg.worldState,
      note: branch.outcomeNote
    });

    const dlg = branch.dialogueId ? buildDialogue(branch.dialogueId, rpg, player) : null;
    if (dlg) {
      rpg.activeDialogue = dlg;
      rpg.dialogueCursor = 0;
    }
    return { kind: "story", succeeded: Boolean(succeeded), branch, dialogue: dlg, rewardXp: succeeded ? m.rewardXp : 45 };
  }

  function applyDialogueChoice(rpg, player, choiceIdx) {
    if (!rpg || !rpg.activeDialogue) return { triggerVictory: false };
    const ch = rpg.activeDialogue.choices[choiceIdx] || rpg.activeDialogue.choices[0];
    const eff = (ch && ch.effect) || {};
    rpg.activeDialogue = null;
    rpg.dialogueCursor = 0;

    if (eff.trust) rpg.trust = clampMeter(rpg.trust + eff.trust);
    if (eff.civic) rpg.civic = clampMeter(rpg.civic + eff.civic);
    if (eff.heat) rpg.heat = clampMeter(rpg.heat + eff.heat);
    if (eff.chf && player) player.chf = (player.chf || 0) + eff.chf;
    if (eff.healFull && player) {
      player.hp = player.maxHp;
      player.mp = player.maxMp;
    }
    if (eff.jobXp) grantJobXp(rpg, eff.jobXp);
    if (eff.acceptMissionId) {
      startStoryMission(rpg, eff.acceptMissionId);
    }

    let triggerVictory = false;
    if (eff.triggerEndingChoice) {
      rpg.endingChoice = eff.triggerEndingChoice;
      rpg.worldState = "victory";
      rpg.ending = computeBranchingEnding(rpg, player);
      triggerVictory = true;
    }
    return { triggerVictory, eff, choice: ch };
  }

  // ==================== 5. UI RENDERERS: JOB SELECT, VISUAL-NOVEL DIALOGUE, 3-TAB STORY BOARD ====================
  function wrapCanvasText(ctx, text, maxW, fontPx, maxLines = 3) {
    const str = String(text || "");
    if (!str) return [""];
    ctx.save();
    ctx.font = `700 ${fontPx}px system-ui, -apple-system, sans-serif`;
    const measure = (s) => (ctx.measureText ? ctx.measureText(s).width : s.length * fontPx * 0.56);
    if (measure(str) <= maxW) {
      ctx.restore();
      return [str];
    }
    const lines = [];
    const hasSpaces = str.includes(" ");
    const tokens = hasSpaces ? str.split(" ") : Array.from(str);
    let cur = "";
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const next = cur ? (hasSpaces ? `${cur} ${tok}` : `${cur}${tok}`) : tok;
      if (measure(next) <= maxW) {
        cur = next;
      } else {
        if (cur) lines.push(cur);
        cur = tok;
        if (lines.length >= maxLines - 1) {
          // Put remaining tokens into last line and fit cleanly with ellipsis
          let rem = cur + (i + 1 < tokens.length ? (hasSpaces ? " " + tokens.slice(i + 1).join(" ") : tokens.slice(i + 1).join("")) : "");
          while (rem.length > 3 && measure(rem + "…") > maxW) rem = rem.slice(0, -1);
          lines.push(measure(rem) > maxW ? rem + "…" : rem);
          ctx.restore();
          return lines;
        }
      }
    }
    if (cur) lines.push(cur);
    ctx.restore();
    return lines.slice(0, maxLines);
  }

  function fitSingleLine(ctx, text, maxW, fontPx) {
    const lines = wrapCanvasText(ctx, text, maxW, fontPx, 1);
    return lines[0] || "";
  }

  function drawJobSelectScreen(ctx, selHero, selJobIdx, time) {
    const W = 1280;
    const H = 720;
    const { drawRoundedBox, drawCrispText, drawCantonFlag, drawFighter, FONT_MONO } = window.ZCR;

    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#050a14");
    grad.addColorStop(0.5, "#0f172a");
    grad.addColorStop(1, "#090d16");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Top Header Banner + Selected Canton Hero Badge
    drawRoundedBox(ctx, 24, 14, W - 48, 118, 14, "#132238", "#facc15", 2.5);
    if (selHero && drawCantonFlag) {
      drawCantonFlag(ctx, selHero.canton, 42, 30, 56);
    }
    if (selHero && drawFighter) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(108, 22, 86, 102);
      ctx.clip();
      drawFighter(
        ctx,
        {
          x: 150,
          z: 112,
          y: 0,
          facing: 1,
          state: "walk",
          isPlayer: true,
          heroStyle: selHero.style,
          cantonCode: selHero.canton,
          flagDress: selHero.flagDress,
          shirt: selHero.shirt,
          pants: selHero.pants,
          skin: selHero.skin,
          hair: selHero.hair,
          accent: selHero.accent,
          scale: 0.72
        },
        0,
        time
      );
      ctx.restore();
    }

    drawCrispText(ctx, `💼 ${T("jobSelectTitle")}`, 208, 52, { size: 23, color: "#fde047" });
    const heroLine = selHero
      ? `${L(selHero.name)}  •  ${L(selHero.cantonName)} (${selHero.canton})  •  ${selHero.homeStation}`
      : "";
    drawCrispText(ctx, heroLine, 208, 82, { size: 15, color: "#93c5fd", outline: null });
    drawCrispText(ctx, T("jobSelectSub"), 208, 110, { size: 13.5, color: "#e2e8f0", outline: null });

    // 6 Swiss Career Cards (3 cols × 2 rows)
    SWISS_JOBS.forEach((job, idx) => {
      const r = getJobSelectCardRect(idx);
      const selected = idx === selJobIdx;
      drawRoundedBox(
        ctx,
        r.x,
        r.y,
        r.w,
        r.h,
        14,
        selected ? "#1e3a8a" : "#0f172a",
        selected ? "#fde047" : job.border,
        selected ? 3.5 : 2
      );

      // Colored Header Strip inside Card
      drawRoundedBox(ctx, r.x + 8, r.y + 8, r.w - 16, 46, 9, job.color, selected ? "#fde047" : null, 1.5);
      drawCrispText(ctx, `${job.icon} ${L(job.name)}`, r.x + 22, r.y + 38, {
        size: 18,
        color: "#ffffff"
      });

      drawCrispText(ctx, `📍 ${L(job.workplaceName)}`, r.x + 18, r.y + 78, {
        size: 13,
        color: "#93c5fd",
        outline: null
      });
      drawCrispText(ctx, `💰 Base Shift Pay: CHF ${job.baseSalary}   •   Start +CHF ${job.startChfBonus}`, r.x + 18, r.y + 102, {
        size: 12.5,
        family: FONT_MONO,
        color: "#86efac",
        outline: null
      });

      // Word-wrap perk summary cleanly inside card box (zero clipping!)
      const perkLines = wrapCanvasText(ctx, L(job.perkSummary), r.w - 48, 11.5, 3);
      drawRoundedBox(ctx, r.x + 14, r.y + 114, r.w - 28, 66, 8, "#090d16", "#334155", 1.2);
      perkLines.forEach((pl, pi) => {
        drawCrispText(ctx, pl, r.x + 24, r.y + 134 + pi * 19, {
          size: 11.5,
          color: pi === 0 ? "#fde047" : "#e2e8f0",
          outline: null
        });
      });

      drawCrispText(ctx, fitSingleLine(ctx, `▶ ${L(job.ranks[0])} → ${L(job.ranks[3])}`, r.w - 36, 11.5), r.x + 18, r.y + 200, {
        size: 11.5,
        color: "#cbd5e1",
        outline: null
      });
    });

    // Bottom Navigation Bar
    drawRoundedBox(ctx, 32, 608, 224, 54, 12, "#334155", "#94a3b8", 2);
    drawCrispText(ctx, "◄ BACK [ESC]", 144, 642, { size: 16, align: "center", color: "#f8fafc" });

    drawRoundedBox(ctx, 268, 608, W - 300, 54, 12, "#16a34a", "#ffffff", 2.5);
    drawCrispText(ctx, T("jobSelectHint"), 268 + (W - 300) / 2, 642, {
      size: 16.5,
      align: "center",
      color: "#ffffff"
    });
  }

  function drawDialogueModal(ctx, rpg, player, time) {
    if (!rpg || !rpg.activeDialogue) return;
    const W = 1280;
    const H = 720;
    const { drawRoundedBox, drawCrispText, drawCantonFlag, drawFighter, FONT_MONO } = window.ZCR;
    const dlg = rpg.activeDialogue;

    ctx.fillStyle = "rgba(4, 8, 18, 0.84)";
    ctx.fillRect(0, 0, W, H);

    // Main Visual-Novel Frame
    drawRoundedBox(ctx, 84, 72, W - 168, H - 144, 18, "#0f172a", dlg.speakerColor || "#facc15", 3);

    // Top Story Header Bar with Live Faction Meters (strict non-overlapping left speaker & right meter strip!)
    drawRoundedBox(ctx, 90, 78, W - 180, 56, 12, "#1e293b", "#334155", 1.5);
    drawCrispText(ctx, fitSingleLine(ctx, `${dlg.speakerIcon || "📜"} ${L(dlg.speaker)}`, 430, 17.5), 112, 112, {
      size: 17.5,
      color: dlg.speakerColor || "#fde047"
    });
    drawCrispText(
      ctx,
      `🇨🇭 Trust ${rpg.trust}  •  🤝 Civic ${rpg.civic}  •  🚨 Heat ${rpg.heat}  •  🌍 ${rpg.worldState.toUpperCase()}`,
      W - 110,
      111,
      { size: 12, align: "right", family: FONT_MONO, color: "#93c5fd", outline: null }
    );

    // Left Portrait: Player's Animated Flag-Dressed Canton Hero + Home Canton Badge
    drawRoundedBox(ctx, 112, 152, 236, 224, 14, "#111c33", "#38bdf8", 2);
    if (player && drawCantonFlag) {
      drawCantonFlag(ctx, player.cantonCode || "ZH", 126, 166, 38);
    }
    if (player && drawFighter) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(116, 156, 228, 168);
      ctx.clip();
      drawFighter(
        ctx,
        {
          x: 232,
          z: 306,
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
          scale: 1.15
        },
        0,
        time
      );
      ctx.restore();
    }
    drawCrispText(ctx, fitSingleLine(ctx, (player && player.name) || "Hero", 216, 14), 230, 344, {
      size: 14,
      align: "center",
      color: "#fde047",
      outline: null
    });
    drawCrispText(
      ctx,
      fitSingleLine(ctx, `🇨🇭 ${L(rpg.homeCantonName)} (${rpg.homeCanton || (player && player.cantonCode) || "ZH"})`, 216, 12),
      230,
      366,
      {
        size: 12,
        align: "center",
        color: "#86efac",
        outline: null
      }
    );

    // Right Narrative Story Box (word-wrapped cleanly inside box width — zero overflow!)
    const boxW = W - 478;
    drawRoundedBox(ctx, 366, 152, boxW, 224, 14, "#162033", "#475569", 2);
    const lines = L(dlg.lines);
    const lineList = Array.isArray(lines) ? lines : [String(lines || "")];
    let textY = 186;
    lineList.forEach((ln, i) => {
      const wrapped = wrapCanvasText(ctx, ln, boxW - 44, 14.5, 2);
      wrapped.forEach((wl) => {
        if (textY <= 362) {
          drawCrispText(ctx, wl, 388, textY, {
            size: 14.5,
            color: i === 1 ? "#fde047" : "#f8fafc",
            outline: null
          });
          textY += 27;
        }
      });
      textY += 8;
    });

    // Interactive Choice Buttons (2-3 Choices, Golden Border for Job-Exclusive Choice!)
    rpg._uiRects.dialogueChoices = [];
    (dlg.choices || []).forEach((ch, idx) => {
      const cy = 398 + idx * 72;
      const rect = { x: 112, y: cy, w: W - 224, h: 60, idx };
      rpg._uiRects.dialogueChoices.push(rect);
      const selected = idx === (rpg.dialogueCursor || 0);
      const isGold = Boolean(ch.isJobExclusive);
      const bg = selected ? (isGold ? "#713f12" : "#1e3a8a") : isGold ? "#3b2206" : "#131f33";
      const border = isGold ? "#facc15" : selected ? "#38bdf8" : "#475569";
      drawRoundedBox(ctx, rect.x, rect.y, rect.w, rect.h, 11, bg, border, selected || isGold ? 3 : 1.8);
      drawCrispText(ctx, fitSingleLine(ctx, `${selected ? "▶ " : ""}${L(ch.label)}`, rect.w - 40, 14.5), rect.x + 20, rect.y + 36, {
        size: 14.5,
        color: isGold ? "#fef08a" : "#ffffff",
        outline: null
      });
    });

    drawCrispText(ctx, T("rpgDialogueHint"), W / 2, H - 86, {
      size: 13.5,
      align: "center",
      color: "#94a3b8",
      outline: null
    });
  }

  function drawMeterBar(ctx, x, y, w, h, label, val, color) {
    const { drawRoundedBox, drawCrispText, FONT_MONO } = window.ZCR;
    drawRoundedBox(ctx, x, y, w, h, 6, "#090d16", "#334155", 1.2);
    const fillW = Math.max(0, Math.round(((w - 4) * Math.max(0, Math.min(100, val))) / 100));
    if (fillW > 0) drawRoundedBox(ctx, x + 2, y + 2, fillW, h - 4, 4, color);
    drawCrispText(ctx, `${label}: ${val}`, x + 8, y + h - 5, {
      size: 11,
      family: FONT_MONO,
      color: "#ffffff",
      outline: "#090d16"
    });
  }

  function drawStoryAndCareerBoard(ctx, rpg, player, game, time) {
    const W = 1280;
    const H = 720;
    const { drawRoundedBox, drawCrispText, drawCantonFlag, drawCountryFlag, FONT_MONO } = window.ZCR;
    if (!rpg) return;
    rpg._uiRects = {};

    ctx.fillStyle = "rgba(4, 8, 16, 0.90)";
    ctx.fillRect(0, 0, W, H);
    drawRoundedBox(ctx, 42, 24, W - 84, H - 48, 16, "#0f172a", "#facc15", 3);

    // Top Identity + Live Global Country Flag & Active City (ZERO hardcoded Switzerland when playing abroad!)
    const curZoneObjTop = game && window.ZCR && window.ZCR.ZONES ? window.ZCR.ZONES[game.zoneIndex || 0] : null;
    const topCm = curZoneObjTop && window.ZCR && window.ZCR.getCountryMissionForZone ? window.ZCR.getCountryMissionForZone(curZoneObjTop) : null;
    const topCode = (topCm && topCm.country) || (curZoneObjTop && curZoneObjTop.country) || "CH";
    const topCity = (curZoneObjTop && (curZoneObjTop.shortName || curZoneObjTop.city)) || "ZÜRICH";
    if (drawCountryFlag) {
      drawCountryFlag(ctx, topCode, 62, 42, 34);
    } else if (player && drawCantonFlag) {
      drawCantonFlag(ctx, player.cantonCode || "ZH", 62, 38, 46);
    }
    const idHeader = `${(player && player.name) || "Hero"} • LV.${(player && player.level) || 1} • 📍 ${topCity} (${topCode})`;
    drawCrispText(ctx, fitSingleLine(ctx, idHeader, 405, 15.5), 118, 57, { size: 15.5, color: "#fde047" });
    const wsColors = {
      peaceful: "#16a34a",
      lockdown: "#dc2626",
      blackout: "#ea580c",
      resistance: "#2563eb",
      victory: "#ca8a04"
    };
    drawRoundedBox(ctx, 118, 65, 224, 24, 6, wsColors[rpg.worldState] || "#334155", "#ffffff", 1.2);
    drawCrispText(ctx, `🌍 ${T("rpgWorldState")}: ${rpg.worldState.toUpperCase()}`, 230, 81, {
      size: 11,
      align: "center",
      family: FONT_MONO,
      color: "#ffffff",
      outline: null
    });

    drawMeterBar(ctx, 536, 44, 218, 22, L({ en: "TRUST", zh: "联邦信任", de: "VERTRAUEN" }), rpg.trust, "#2563eb");
    drawMeterBar(ctx, 764, 44, 218, 22, L({ en: "CIVIC REP", zh: "市民声望", de: "BÜRGER-RUF" }), rpg.civic, "#16a34a");
    drawMeterBar(ctx, 992, 44, 218, 22, L({ en: "HEAT", zh: "通缉热度", de: "FAHNDUNG" }), rpg.heat, "#dc2626");

    // 3 Clean Unified AAA Tabs: [1] Campaign & Country | [2] Special Ops (10 Arenas) | [3] Lifestyle & Sports (8)
    const activeTab = rpg.boardTab === 2 ? 2 : rpg.boardTab === 1 ? 1 : 0;
    const tabs = [
      L({ en: "[1] 📜 CAMPAIGN & COUNTRY", zh: "[1] 📜 剧情与国家任务", de: "[1] 📜 STORY & LAND" }),
      L({ en: "[2] ⚔️ SPECIAL OPS (10 ARENAS)", zh: "[2] ⚔️ 特战与3D副本 (10)", de: "[2] ⚔️ SPEZIAL-OPS (10)" }),
      L({ en: "[3] 🌟 LIFESTYLE & SPORTS (8)", zh: "[3] 🌟 潜水/漂流/球赛/时尚 (8)", de: "[3] 🌟 LIFESTYLE & SPORT (8)" })
    ];
    rpg._uiRects.tabs = [];
    tabs.forEach((lbl, i) => {
      const tw = 376;
      const tx = 62 + i * (tw + 14);
      const rect = { x: tx, y: 102, w: tw, h: 40, idx: i };
      rpg._uiRects.tabs.push(rect);
      const active = activeTab === i;
      drawRoundedBox(ctx, rect.x, rect.y, rect.w, rect.h, 9, active ? "#1d4ed8" : "#162033", active ? "#fde047" : "#475569", active ? 2.5 : 1.5);
      drawCrispText(ctx, lbl, rect.x + rect.w / 2, rect.y + 25.5, {
        size: 13.8,
        align: "center",
        color: active ? "#fde047" : "#cbd5e1",
        outline: null
      });
    });

    // Active Contract Banner (visible on Tab 0)
    if (rpg.activeContract && activeTab === 0) {
      const c = rpg.activeContract;
      const secLeft = Math.max(0, Math.ceil((c.timerTicks || 0) / 60));
      drawRoundedBox(ctx, 62, 156, W - 124, 72, 10, "#172554", "#38bdf8", 2.2);
      drawCrispText(ctx, `🎯 ${T("rpgMissionActive")}: ${L(c.title)}`, 82, 184, { size: 16, color: "#fde047" });
      drawCrispText(ctx, `${L(c.desc)}`, 82, 210, { size: 12.5, color: "#e2e8f0", outline: null });
      drawCrispText(ctx, `PROGRESS: ${c.progress}/${c.goalKills}  •  ⏱️ ${secLeft}s`, W - 320, 186, {
        size: 14,
        align: "right",
        family: FONT_MONO,
        color: secLeft <= 20 ? "#f87171" : "#86efac",
        outline: null
      });
      // Retreat / Abandon (Counts as Failure & triggers Story Branch!)
      const failBtn = { x: W - 304, y: 168, w: 224, h: 46 };
      rpg._uiRects.failActiveBtn = failBtn;
      drawRoundedBox(ctx, failBtn.x, failBtn.y, failBtn.w, failBtn.h, 8, "#7f1d1d", "#fca5a5", 1.8);
      drawCrispText(ctx, "🏳️ RETREAT / FAIL", failBtn.x + failBtn.w / 2, failBtn.y + 29, {
        size: 13,
        align: "center",
        color: "#fecaca",
        outline: null
      });
    }

    // ==================== TAB 0: STORY ARCS & FATE ====================
    if (activeTab === 0) {
      const topY = rpg.activeContract ? 242 : 160;
      // Left Column: Available Story Missions for Current Act & Branch
      drawRoundedBox(ctx, 62, topY, 646, H - topY - 82, 12, "#111b2e", "#38bdf8", 1.8);
      drawCrispText(ctx, `📜 ${L({ en: "AVAILABLE STORY MISSIONS", zh: "可接剧情任务", de: "VERFÜGBARE STORY-MISSIONEN" })} (ACT ${Math.min(4, rpg.currentAct)} / 4)`, 82, topY + 28, {
        size: 15.5,
        color: "#7dd3fc"
      });

      rpg._uiRects.storyButtons = [];
      if (rpg.ending) {
        drawRoundedBox(ctx, 82, topY + 46, 606, 170, 10, "#1e293b", rpg.ending.color, 2.5);
        drawCrispText(ctx, `${rpg.ending.badge}: ${L(rpg.ending.title)}`, 102, topY + 84, { size: 18, color: rpg.ending.color });
        drawCrispText(ctx, L(rpg.ending.epilogue).slice(0, 74), 102, topY + 120, { size: 13, color: "#f8fafc", outline: null });
        drawCrispText(ctx, L(rpg.ending.epilogue).slice(74, 152), 102, topY + 144, { size: 13, color: "#f8fafc", outline: null });
      } else {
        rpg.availableMissionIds.forEach((mid, idx) => {
          const m = getMissionForRpg(mid, rpg);
          if (!m) return;
          const my = topY + 44 + idx * 144;
          const isActive = rpg.activeContract && rpg.activeContract.id === m.id;
          drawRoundedBox(ctx, 82, my, 606, 134, 10, isActive ? "#1e3a8a" : "#162033", isActive ? "#fde047" : "#475569", 2);
          drawCrispText(ctx, fitSingleLine(ctx, L(m.title), 572, 15), 98, my + 25, { size: 15, color: "#fde047", outline: null });
          const sumLines = wrapCanvasText(ctx, L(m.summary), 572, 11.5, 2);
          sumLines.forEach((sl, si) => {
            drawCrispText(ctx, sl, 98, my + 46 + si * 16, { size: 11.5, color: "#e2e8f0", outline: null });
          });
          const curRpgZone = game && window.ZCR && window.ZCR.ZONES ? window.ZCR.ZONES[game.zoneIndex || 0] : null;
          const mRewTxt =
            window.ZCR && window.ZCR.formatLocalMoney
              ? window.ZCR.formatLocalMoney(m.rewardChf, curRpgZone, { signed: true, prettyPrice: true })
              : `+CHF ${m.rewardChf}`;
          drawCrispText(
            ctx,
            L({ en: `🎯 Defeat ${m.goalKills} foes • ⏱️ ${m.timerSec}s • Reward: ${mRewTxt} & +${m.rewardXp} XP`, zh: `🎯 击败 ${m.goalKills} 名敌人 • ⏱️ ${m.timerSec}秒 • 奖励：${mRewTxt} 与 +${m.rewardXp} XP`, de: `🎯 ${m.goalKills} Gegner besiegen • ⏱️ ${m.timerSec}s • Belohnung: ${mRewTxt} & +${m.rewardXp} XP` }),
            98,
            my + 86,
            { size: 11.5, family: FONT_MONO, color: "#86efac", outline: null }
          );
          const btn = { x: 98, y: my + 96, w: 220, h: 30, missionId: m.id };
          rpg._uiRects.storyButtons.push(btn);
          drawRoundedBox(ctx, btn.x, btn.y, btn.w, btn.h, 6, isActive ? "#15803d" : "#2563eb", "#ffffff", 1.5);
          drawCrispText(ctx, isActive ? `✓ ${T("rpgMissionActive")}` : `▶ ${T("rpgMissionAccept")}`, btn.x + btn.w / 2, btn.y + 20, {
            size: 12.5,
            align: "center",
            color: "#ffffff",
            outline: null
          });
        });
      }

      // Right Column: Active Local Country Mission Card + Branching Fate Log
      const curZoneObj = game && window.ZCR && window.ZCR.ZONES ? window.ZCR.ZONES[game.zoneIndex || 0] : null;
      const localCm =
        curZoneObj && window.ZCR && window.ZCR.getCountryMissionForZone
          ? window.ZCR.getCountryMissionForZone(curZoneObj)
          : null;
      const localCmSt =
        localCm && game && game.story && window.ZCR && window.ZCR.getCountryMissionState
          ? window.ZCR.getCountryMissionState(game.story, localCm.country)
          : null;
      const doneCountries =
        game && game.story && window.ZCR && window.ZCR.getCompletedCountryMissionsCount
          ? window.ZCR.getCompletedCountryMissionsCount(game.story)
          : 0;
      const totalCountries = window.ZCR && window.ZCR.COUNTRY_MISSIONS ? window.ZCR.COUNTRY_MISSIONS.length : 27;

      const cardH = localCm ? 156 : 0;
      if (localCm && localCmSt) {
        drawRoundedBox(
          ctx,
          724,
          topY,
          494,
          cardH - 8,
          12,
          localCmSt.completed ? "#052e16" : "#111b2e",
          localCmSt.completed ? "#4ade80" : "#38bdf8",
          2
        );
        if (window.ZCR && window.ZCR.drawCountryFlag) {
          window.ZCR.drawCountryFlag(ctx, localCm.country, 742, topY + 12, 22);
        }
        drawCrispText(
          ctx,
          fitSingleLine(
            ctx,
            `${localCm.flag} ${L(localCm.countryName).toUpperCase()} • ${L(localCm.title)}`,
            426,
            13.5
          ),
          782,
          topY + 28,
          { size: 13.5, color: localCmSt.completed ? "#86efac" : "#fde047" }
        );
        const activeLangRpg = (window.ZCR && window.ZCR.getLang && window.ZCR.getLang()) || "en";
        const rawCmBrief =
          localCm.briefing && typeof localCm.briefing === "object" && !Array.isArray(localCm.briefing)
            ? localCm.briefing[activeLangRpg] || localCm.briefing.en || localCm.briefing
            : localCm.briefing;
        const briefTextStr = Array.isArray(rawCmBrief) ? rawCmBrief.join(" ") : String(L(localCm.briefing));
        const cmLines = wrapCanvasText(ctx, briefTextStr, 444, 10.8, 3);
        cmLines.forEach((bl, bi) => {
          drawCrispText(ctx, bl, 742, topY + 48 + bi * 14.5, { size: 10.8, color: "#cbd5e1", outline: null });
        });
        const kNow = Math.min(localCm.killTarget || 4, localCmSt.kills || 0);
        const kReq = localCm.killTarget || 4;
        const stepStr =
          `${kNow >= kReq ? "✅" : "⚔️"} ${kNow}/${kReq}  •  ` +
          `${localCmSt.leaderDefeated ? "✅" : "👑"} ${L({ en: "Leader", zh: "头目", de: "Anführer" })}  •  ` +
          `${localCmSt.exploredLocal ? "✅" : "🚇"} ${L({ en: "Metro/Venue", zh: "地铁/地标", de: "Bahn/Ort" })}`;
        drawCrispText(ctx, stepStr, 742, topY + 104, {
          size: 12,
          family: FONT_MONO,
          color: localCmSt.completed ? "#4ade80" : "#7dd3fc",
          outline: null
        });
        const localRewStr =
          window.ZCR && window.ZCR.formatLocalMoney
            ? window.ZCR.formatLocalMoney(localCm.rewardChf, localCm.country, { signed: true, prettyPrice: true })
            : `+CHF ${localCm.rewardChf}`;
        drawCrispText(
          ctx,
          `🌍 ${doneCountries}/${totalCountries} [C] • ${localRewStr} & +1 LV`,
          742,
          topY + 128,
          { size: 11.2, family: FONT_MONO, color: "#fde047", outline: null, maxWidth: 334 }
        );
        const passBtn = { x: 1086, y: topY + 106, w: 120, h: 30 };
        rpg._uiRects.passportBtn = passBtn;
        drawRoundedBox(ctx, passBtn.x, passBtn.y, passBtn.w, passBtn.h, 6, "#0369a1", "#38bdf8", 1.5);
        drawCrispText(ctx, L({ en: "✈ PASSPORT [C]", zh: "✈ 世界护照 [C]", de: "✈ REISEPASS [C]" }), passBtn.x + passBtn.w / 2, passBtn.y + 19.5, {
          size: 10.5, align: "center", family: FONT_MONO, color: "#ffffff", outline: null
        });
      }

      const logY = topY + cardH;
      drawRoundedBox(ctx, 724, logY, 494, H - logY - 82, 12, "#111b2e", "#facc15", 1.8);
      drawCrispText(ctx, L({ en: `📖 STORY FATE LOG (✓ ${rpg.succeededCount} Won • ✗ ${rpg.failedCount} Failed)`, zh: `📖 命运日志 (✓ ${rpg.succeededCount} 胜 • ✗ ${rpg.failedCount} 败)`, de: `📖 SCHICKSALS-LOG (✓ ${rpg.succeededCount} Siege • ✗ ${rpg.failedCount} Niederlagen)` }), 744, logY + 28, {
        size: 15,
        color: "#fde047"
      });
      if (rpg.completedMissions.length === 0) {
        drawCrispText(ctx, "No story outcomes logged yet.", 744, logY + 62, { size: 13.5, color: "#94a3b8", outline: null });
        drawCrispText(ctx, "Accept an Act 1 mission on the left or fight locally!", 744, logY + 88, { size: 13, color: "#cbd5e1", outline: null });
        drawCrispText(ctx, "Every country has its own local mission — press [C] for Passport.", 744, logY + 114, { size: 12, color: "#7dd3fc", outline: null });
      } else {
        const maxRows = localCm ? 3 : 5;
        rpg.completedMissions.slice(0, maxRows).forEach((entry, i) => {
          const ey = logY + 44 + i * 64;
          drawRoundedBox(ctx, 740, ey, 462, 56, 8, entry.succeeded ? "#052e16" : "#450a0a", entry.succeeded ? "#4ade80" : "#f87171", 1.5);
          drawCrispText(ctx, `${entry.succeeded ? "✓" : "✗"} ${L(entry.title)}`, 754, ey + 22, {
            size: 12.5,
            color: entry.succeeded ? "#86efac" : "#fca5a5",
            outline: null
          });
          drawCrispText(ctx, L(entry.note).slice(0, 56), 754, ey + 42, {
            size: 11,
            color: "#e2e8f0",
            outline: null
          });
        });
      }
    }

    // ==================== TAB 1: ALL 10 TACTICAL SPECIAL OPS & 3D ARENAS ====================
    if (activeTab === 1) {
      rpg._uiRects.specialOpButtons = [];
      drawRoundedBox(ctx, 62, 152, W - 124, H - 228, 12, "#111b2e", "#ef4444", 2);
      drawCrispText(
        ctx,
        L({
          en: "⚔️ GLOBAL SPECIAL OPS & 3D SET-PIECE ARENAS (CLICK ▶ DEPLOY TO PLAY INSTANTLY)",
          de: "⚔️ GLOBALE SPEZIAL-OPS & 3D-ARENEN (KLICKEN ZUM SOFORTIGEN START)",
          zh: "⚔️ 全球 10 大特战任务与 3D 史诗副本（点击右侧 ▶ 前往 立即空降体验）"
        }),
        84,
        180,
        { size: 15.2, color: "#fde047" }
      );
      const ops = (window.ZCR && window.ZCR.SPECIAL_MISSIONS) || [];
      const spState = (game && game.story && game.story.specialOps) || {};
      const colW = 548;
      const rowH = 74;
      const rowGap = 80;
      ops.slice(0, 10).forEach((op, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const ox = 82 + col * (colW + 20);
        const oy = 192 + row * rowGap;
        const opObj = op.opKey && spState[op.opKey] ? spState[op.opKey] : null;
        const done = Boolean(opObj && opObj.completed);
        const isTracked = Boolean(game && game.story && game.story.trackedMissionId === op.id);
        drawRoundedBox(
          ctx,
          ox,
          oy,
          colW,
          rowH,
          8,
          done ? "#052e16" : isTracked ? "#1e3a5f" : "#162033",
          done ? "#4ade80" : isTracked ? "#fde047" : "#475569",
          isTracked ? 2.2 : 1.5
        );
        drawCrispText(ctx, fitSingleLine(ctx, `${done ? "✅" : op.icon || "🎯"} ${L(op.shortTitle || op.codeName)}`, colW - 152, 13.5), ox + 14, oy + 22, {
          size: 13.5,
          color: done ? "#86efac" : "#fde047",
          outline: null
        });
        drawCrispText(ctx, fitSingleLine(ctx, L(op.subTag || op.rewardLabel), colW - 152, 11), ox + 14, oy + 42, {
          size: 11,
          color: "#cbd5e1",
          outline: null
        });
        drawCrispText(ctx, fitSingleLine(ctx, L(op.rewardLabel), colW - 152, 10.5), ox + 14, oy + 61, {
          size: 10.5,
          family: FONT_MONO,
          color: "#4ade80",
          outline: null
        });

        const btn = { x: ox + colW - 128, y: oy + 17, w: 116, h: 40, opId: op.id, targetZoneId: op.targetZoneId };
        rpg._uiRects.specialOpButtons.push(btn);
        drawRoundedBox(ctx, btn.x, btn.y, btn.w, btn.h, 8, done ? "#14532d" : "#dc2626", "#fde047", 1.8);
        drawCrispText(
          ctx,
          L(done ? { en: "▶ REPLAY", de: "▶ ERNEUT", zh: "▶ 重玩" } : { en: "▶ DEPLOY", de: "▶ START", zh: "▶ 前往" }),
          btn.x + btn.w / 2,
          btn.y + 24.5,
          { size: 12, align: "center", color: "#ffffff", outline: null }
        );
      });

      const doneCountries =
        game && game.story && window.ZCR && window.ZCR.getCompletedCountryMissionsCount
          ? window.ZCR.getCompletedCountryMissionsCount(game.story)
          : 0;
      const totalCountries = window.ZCR && window.ZCR.COUNTRY_MISSIONS ? window.ZCR.COUNTRY_MISSIONS.length : 27;
      const doneOps = window.ZCR && window.ZCR.getCompletedSpecialOpsCount && game && game.story
        ? window.ZCR.getCompletedSpecialOpsCount(game.story)
        : 0;
      drawCrispText(
        ctx,
        L({
          en: `🌍 World Missions: ${doneCountries}/${totalCountries} [C]  •  Special Ops Cleared: ${doneOps}/${ops.length}  •  Every Arena includes a 3D [E] Exit Portal!`,
          de: `🌍 Weltmissionen: ${doneCountries}/${totalCountries} [C]  •  Spezial-Ops: ${doneOps}/${ops.length}  •  Jede Arena hat ein [E] Ausgangsportal!`,
          zh: `🌍 全球国家任务: ${doneCountries}/${totalCountries} [C]  •  特战副本通关: ${doneOps}/${ops.length}  •  每个副本均配备 3D [E] 返回城市出口！`
        }),
        84,
        H - 88,
        { size: 11.8, family: FONT_MONO, color: "#86efac", outline: null }
      );
    }

    // ==================== TAB 2: LIFESTYLE, SPORTS & ADVENTURE CHALLENGES (8 INTERCONNECTED!) ====================
    if (activeTab === 2) {
      rpg._uiRects.challengeButtons = [];
      drawRoundedBox(ctx, 62, 152, W - 124, H - 228, 12, "#111b2e", "#22d3ee", 2);
      drawCrispText(
        ctx,
        L({
          en: "🌟 GLOBAL LIFESTYLE, SPORTS & ADVENTURE CHALLENGES (CLICK ▶ TO JUMP RIGHT IN!)",
          de: "🌟 LIFESTYLE, SPORT & ABENTEUER-HERAUSFORDERUNGEN (KLICKEN ZUM STARTEN!)",
          zh: "🌟 环球生活方式、体育竞技与极限探索挑战（点击右侧按钮一键畅玩并联动主线奖励！）"
        }),
        84,
        180,
        { size: 15.2, color: "#67e8f9" }
      );
      const chList = (window.ZCR && window.ZCR.LIFESTYLE_CHALLENGES) || [];
      const chMap = (game && game.story && game.story.challenges) || {};
      const colW = 548;
      const rowH = 92;
      const rowGap = 99;
      let doneChCount = 0;
      chList.slice(0, 8).forEach((ch, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const ox = 82 + col * (colW + 20);
        const oy = 194 + row * rowGap;
        const curVal = ch.statKey === "foxStep" ? ((game && game.story && game.story.foxStep) || 0) : Math.floor(chMap[ch.statKey] || 0);
        const done = Boolean((chMap.completed && chMap.completed[ch.id]) || curVal >= ch.target);
        if (done) doneChCount++;
        const pct = Math.max(0, Math.min(1, curVal / Math.max(1, ch.target)));
        drawRoundedBox(ctx, ox, oy, colW, rowH, 9, done ? "#052e16" : "#162033", done ? "#4ade80" : "#38bdf8", done ? 2.2 : 1.5);
        drawCrispText(ctx, fitSingleLine(ctx, `${done ? "✅" : ch.icon} ${L(ch.title)}`, colW - 152, 13.8), ox + 14, oy + 23, {
          size: 13.8, color: done ? "#86efac" : "#fde047", outline: null
        });
        drawCrispText(ctx, fitSingleLine(ctx, L(ch.desc), colW - 152, 10.8), ox + 14, oy + 44, {
          size: 10.8, color: "#cbd5e1", outline: null
        });
        // Progress Bar + Reward Label
        drawRoundedBox(ctx, ox + 14, oy + 55, 165, 12, 5, "#090d16", "#334155", 1);
        if (pct > 0) drawRoundedBox(ctx, ox + 15, oy + 56, Math.max(8, Math.round(163 * pct)), 10, 4, done ? "#22c55e" : "#38bdf8");
        drawCrispText(ctx, `${Math.min(ch.target, curVal)}/${ch.target}  •  ${ch.rewardLabel}`, ox + 188, oy + 65, {
          size: 10.2, family: FONT_MONO, color: "#4ade80", outline: null, maxWidth: colW - 332
        });

        const btn = { x: ox + colW - 130, y: oy + 24, w: 118, h: 44, challengeId: ch.id, launchKind: ch.launchKind };
        rpg._uiRects.challengeButtons.push(btn);
        drawRoundedBox(ctx, btn.x, btn.y, btn.w, btn.h, 8, done ? "#0f766e" : "#0284c7", "#fde047", 1.8);
        drawCrispText(ctx, L(ch.actionLabel), btn.x + btn.w / 2, btn.y + 26.5, {
          size: 11.8, align: "center", color: "#ffffff", outline: null
        });
      });

      drawCrispText(
        ctx,
        L({
          en: `🏆 Challenges Cleared: ${doneChCount}/${chList.length}  •  Dining, Outfits, Scuba, Rafting & Sports also credit your Local Country Mission & RPG Campaign!`,
          de: `🏆 Herausforderungen: ${doneChCount}/${chList.length}  •  Alle Aktivitäten zählen auch für Landesmissionen & Kampagne!`,
          zh: `🏆 已完成挑战: ${doneChCount}/${chList.length}  •  美食、换装、潜水、漂流与球赛胜利均同步推进当地国家任务与主线！`
        }),
        84,
        H - 88,
        { size: 11.5, family: FONT_MONO, color: "#bae6fd", outline: null }
      );
    }

    // Bottom Resume Bar
    const closeBtn = { x: 62, y: H - 68, w: W - 124, h: 36 };
    rpg._uiRects.closeBtn = closeBtn;
    drawRoundedBox(ctx, closeBtn.x, closeBtn.y, closeBtn.w, closeBtn.h, 8, "#1e293b", "#64748b", 1.5);
    drawCrispText(ctx, L({ en: "[1 / 2 / 3] or Click Tabs   •   [Enter] Accept   •   [C] 27-Country Passport   •   [B / ESC] Resume", zh: "[1 / 2 / 3] 或点击切换标签   •   [Enter] 接取   •   [C] 27国护照   •   [B / ESC] 返回游戏", de: "[1 / 2 / 3] oder Klick: Tabs   •   [Enter] Annehmen   •   [C] Reisepass   •   [B / ESC] Weiter" }), W / 2, H - 45, {
      size: 13.5,
      align: "center",
      color: "#cbd5e1",
      outline: null
    });
  }

  window.ZCR = window.ZCR || {};
  Object.assign(window.ZCR, {
    SWISS_JOBS,
    RPG_STORY_MISSIONS,
    getMissionForRpg,
    getJobById,
    getJobSelectCardRect,
    createRpgState,
    applyJobToPlayer,
    startStoryMission,
    startCareerShift,
    grantJobXp,
    resolveContractOutcome,
    buildDialogue,
    applyDialogueChoice,
    computeBranchingEnding,
    drawJobSelectScreen,
    drawDialogueModal,
    drawStoryAndCareerBoard
  });
})();
