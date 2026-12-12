// Swiss & Global City Ransom HD — 33 Real-Life Zones (incl. Zoo Zürich, Uetliberg, Stadelhofen, Oerlikon, Altstetten) & Live Intermediate Stops!
(function () {
  "use strict";

  window.ZCR = window.ZCR || {};

  const KO_QUOTES = [
    "BARF!",
    "GOPFERTAMMI!",
    "UF WIEDERLUEGE!",
    "SACRÉ BLEU! BARF!",
    "CHUCHICHÄSCHTLI!",
    "MY SWISSPASS!!",
    "CALL REGA...",
    "HUERE SIECH!"
  ];

  const WATER_KO_QUOTES = ["BLUB BLUB! BARF!", "MY SNORKEL!!", "SINKING...", "CALL LIFEGUARD!"];
  const HYDRO_KO_QUOTES = ["MY FLYBOARD HOSE!!", "WATER PRESSURE LOST!!", "SPLASH WIPEOUT!!", "JET NOZZLE CLOGGED!!"];
  const SKI_KO_QUOTES = ["YARD SALE! BARF!", "MY SKIS!!", "WIPEOUT!!", "APRÈS-SKI TIME..."];
  const PARA_KO_QUOTES = ["MAYDAY! BARF!", "MY CANOPY!!", "PULL RESERVE CHUTE!", "THERMAL LOST!!"];
  const MOTO_KO_QUOTES = ["MY CHOPPER!! BARF!", "CLUTCH BURNED OUT!!", "WIPEOUT ON THE ASPHALT!!", "REV LIMITER BLOWN!!"];

  const SWISS_WATCHES = {
    sbb_mondaine: {
      id: "sbb_mondaine",
      name: "⌚ SBB RAILWAY CHRONOGRAPH",
      shortName: "SBB CHRONO",
      speedBonus: 0.14,
      caseColor: "#e2e8f0",
      dialColor: "#ffffff",
      accentColor: "#dc2626",
      strapColor: "#090d16"
    },
    federer_chrono: {
      id: "federer_chrono",
      name: "⌚ BASEL CHAMPION PERPETUAL",
      shortName: "CHAMPION CHRONO",
      speedBonus: 0.20,
      caseColor: "#facc15",
      dialColor: "#065f46",
      accentColor: "#fef08a",
      strapColor: "#ca8a04"
    },
    pilot_schaffhausen: {
      id: "pilot_schaffhausen",
      name: "⌚ SCHAFFHAUSEN AVIATOR CHRONO",
      shortName: "AVIATOR CHRONO",
      speedBonus: 0.28,
      caseColor: "#94a3b8",
      dialColor: "#1e3a8a",
      accentColor: "#38bdf8",
      strapColor: "#451a03"
    },
    geneva_tourbillon: {
      id: "geneva_tourbillon",
      name: "⌚ GENEVA ROYAL TOURBILLON",
      shortName: "TOURBILLON",
      speedBonus: 0.38,
      caseColor: "#fbbf24",
      dialColor: "#311042",
      accentColor: "#f472b6",
      strapColor: "#92400e"
    }
  };

  function getWatchSpec(watchId) {
    return watchId && SWISS_WATCHES[watchId] ? SWISS_WATCHES[watchId] : null;
  }
  const BEAST_KO_QUOTES = {
    bat: "SCREEEECH!!",
    dog: "YELP!! AWOOO!",
    wolf: "AWOOOOO!!",
    bear: "GRROOOAAR!!",
    robodog: "BZZZT! SERVO FAULT!!",
    boar: "SQUEEEAL!!",
    swan: "HONK!! FLAP!!",
    shark: "CHOMP... SPLASH!!",
    lynx: "HISSSS!! MROOOWR!!",
    tatzelwurm: "SKREEE-HISSS!!",
    berggeist: "WOOOOO... VANISHING INTO MIST...",
    enemy_jet: "MAYDAY! EJECTING!!",
    sky_gunship: "ROTOR HIT! GOING DOWN!!"
  };

  const TAUNT_QUOTES = [
    "YOU'LL NEVER SOLVE THE FOXTRAIL!",
    "THE AMBASSADOR IS OURS!",
    "YOU'LL NEVER REACH FLOOR 35!",
    "BIG UELI RULES THE GLOBE!",
    "SHOW YOUR ZVV ZONE 110 TICKET!"
  ];

  // Clean Region Tabs (Covering all 66 playable Zürich, 26-Canton Swiss SBB & Global zones!)
  const SWISS_CANTONS = [
    { code: "ZH", primaryZoneId: 0, station: "Zürich HB", name: { en: "Zürich", zh: "苏黎世州", de: "Zürich" } },
    { code: "BE", primaryZoneId: 45, station: "Bern HB", name: { en: "Bern", zh: "伯尔尼州", de: "Bern" } },
    { code: "LU", primaryZoneId: 6, station: "Luzern HB", name: { en: "Lucerne", zh: "卢塞恩州", de: "Luzern" } },
    { code: "UR", primaryZoneId: 56, station: "Altdorf SBB", name: { en: "Uri", zh: "乌里州", de: "Uri" } },
    { code: "SZ", primaryZoneId: 55, station: "Schwyz SBB", name: { en: "Schwyz", zh: "施维茨州", de: "Schwyz" } },
    { code: "OW", primaryZoneId: 58, station: "Sarnen SBB", name: { en: "Obwalden", zh: "上瓦尔登州", de: "Obwalden" } },
    { code: "NW", primaryZoneId: 57, station: "Stans Bhf", name: { en: "Nidwalden", zh: "下瓦尔登州", de: "Nidwalden" } },
    { code: "GL", primaryZoneId: 64, station: "Glarus SBB", name: { en: "Glarus", zh: "格拉鲁斯州", de: "Glarus" } },
    { code: "ZG", primaryZoneId: 54, station: "Zug Bhf", name: { en: "Zug", zh: "楚格州", de: "Zug" } },
    { code: "FR", primaryZoneId: 48, station: "Fribourg CFF", name: { en: "Fribourg", zh: "弗里堡州", de: "Freiburg" } },
    { code: "SO", primaryZoneId: 47, station: "Solothurn HB", name: { en: "Solothurn", zh: "索洛图恩州", de: "Solothurn" } },
    { code: "BS", primaryZoneId: 10, station: "Basel SBB", name: { en: "Basel-Stadt", zh: "巴塞尔城市州", de: "Basel-Stadt" } },
    { code: "BL", primaryZoneId: 49, station: "Liestal SBB", name: { en: "Basel-Landschaft", zh: "巴塞尔乡村州", de: "Basel-Landschaft" } },
    { code: "SH", primaryZoneId: 59, station: "Schaffhausen SBB", name: { en: "Schaffhausen", zh: "沙夫豪森州", de: "Schaffhausen" } },
    { code: "AR", primaryZoneId: 62, station: "Herisau Bhf", name: { en: "Appenzell A.Rh.", zh: "外阿彭策尔州", de: "Appenzell A.Rh." } },
    { code: "AI", primaryZoneId: 63, station: "Appenzell Bhf", name: { en: "Appenzell I.Rh.", zh: "内阿彭策尔州", de: "Appenzell I.Rh." } },
    { code: "SG", primaryZoneId: 61, station: "St. Gallen HB", name: { en: "St. Gallen", zh: "圣加仑州", de: "St. Gallen" } },
    { code: "GR", primaryZoneId: 65, station: "Chur HB", name: { en: "Graubünden", zh: "格劳宾登州", de: "Graubünden" } },
    { code: "AG", primaryZoneId: 46, station: "Aarau SBB", name: { en: "Aargau", zh: "阿尔高州", de: "Aargau" } },
    { code: "TG", primaryZoneId: 60, station: "Frauenfeld SBB", name: { en: "Thurgau", zh: "图尔高州", de: "Thurgau" } },
    { code: "TI", primaryZoneId: 16, station: "Lugano SBB", name: { en: "Ticino", zh: "提契诺州", de: "Tessin" } },
    { code: "VD", primaryZoneId: 52, station: "Lausanne CFF", name: { en: "Vaud", zh: "沃州", de: "Waadt" } },
    { code: "VS", primaryZoneId: 53, station: "Sion / Brig CFF", name: { en: "Valais", zh: "瓦莱州", de: "Wallis" } },
    { code: "NE", primaryZoneId: 51, station: "Neuchâtel CFF", name: { en: "Neuchâtel", zh: "纳沙泰尔州", de: "Neuenburg" } },
    { code: "GE", primaryZoneId: 13, station: "Genève CFF", name: { en: "Geneva", zh: "日内瓦州", de: "Genf" } },
    { code: "JU", primaryZoneId: 50, station: "Delémont CFF", name: { en: "Jura", zh: "汝拉州", de: "Jura" } }
  ];

  const CITY_GROUPS = [
    {
      id: "ZH_CENTER",
      label: "ZÜRICH ALTSTADT (ZH)",
      tramColor: "#005bbb",
      tramAgency: "VBZ / LIMMATSCHIFF",
      filterFn: (z) => [0, 42, 1, 40, 41, 3].includes(z.id)
    },
    {
      id: "ZH_CAMPUS",
      label: "ETH / IRCHEL / ZOO (ZH)",
      tramColor: "#1d4ed8",
      tramAgency: "ETH LINK / VBZ",
      filterFn: (z) => [5, 43, 44, 28, 29, 2].includes(z.id)
    },
    {
      id: "ZH_OUTER",
      label: "OERLIKON / ZRH (ZH)",
      tramColor: "#ea580c",
      tramAgency: "S-BAHN / SZU",
      filterFn: (z) => [31, 33, 30, 4, 32, 18].includes(z.id)
    },
    {
      id: "CH_MITTELLAND",
      label: "BERN / AG / SO / FR",
      tramColor: "#dc2626",
      tramAgency: "SBB IC1 / IC5 / IC61 / TPF",
      filterFn: (z) => [45, 76, 77, 34, 46, 47, 48, 84].includes(z.id)
    },
    {
      id: "CH_NORTHWEST",
      label: "BS / BL / JU / NE",
      tramColor: "#16a34a",
      tramAgency: "SBB IC3 / IC51 / BVB",
      filterFn: (z) => [10, 11, 12, 49, 50, 51].includes(z.id)
    },
    {
      id: "CH_ROMANDIE",
      label: "GE / VD / VS (WEST)",
      tramColor: "#0284c7",
      tramAgency: "SBB IC1 / IR90 / MGB / CGN",
      filterFn: (z) => [13, 14, 15, 52, 79, 53, 78].includes(z.id)
    },
    {
      id: "CH_CENTRAL",
      label: "LU / ZG / SZ / ALPS",
      tramColor: "#2563eb",
      tramAgency: "SBB / SOB / RIGI / STOOS",
      filterFn: (z) => [6, 7, 8, 9, 54, 86, 55, 73, 74, 75].includes(z.id)
    },
    {
      id: "CH_GOTTHARD",
      label: "UR / NW / OW / GL / TI",
      tramColor: "#0d9488",
      tramAgency: "SBB IC2 / MGB / TILO / ZB",
      filterFn: (z) => [56, 85, 57, 58, 64, 81, 16, 17].includes(z.id)
    },
    {
      id: "CH_EAST",
      label: "SH / TG / SG / AR / AI / GR",
      tramColor: "#15803d",
      tramAgency: "SBB / SOB / RHB / AB",
      filterFn: (z) => [59, 82, 60, 61, 83, 62, 63, 65, 80].includes(z.id)
    },
    {
      id: "CH_LEGENDS",
      label: "★ SPECIAL OPS & LEGENDS",
      tramColor: "#b91c1c",
      tramAgency: "SBB CRISIS / ARMY / LUFTWAFFE",
      filterFn: (z) => [71, 72, 69, 70, 66, 67, 68].includes(z.id)
    },
    {
      id: "EUROPE",
      label: "MUNICH / PARIS / UK",
      tramColor: "#7e22ce",
      tramAgency: "EC / TGV / EUROSTAR",
      filterFn: (z) => ["MUNICH", "PARIS", "LONDON"].includes(z.city)
    },
    {
      id: "CANADA",
      label: "TORONTO & VANCOUVER",
      tramColor: "#dc2626",
      tramAgency: "VIA RAIL / AIR",
      filterFn: (z) => z.city === "CANADA"
    },
    {
      id: "USA",
      label: "SFO & SILICON VALLEY",
      tramColor: "#1d4ed8",
      tramAgency: "UNITED / CAB",
      filterFn: (z) => z.city === "USA"
    },
    {
      id: "ASIA_PAC",
      label: "SEOUL / SG / APAC (5)",
      tramColor: "#e11d48",
      tramAgency: "INTL AIRLINES",
      filterFn: (z) => z.region === "APAC"
    }
  ];

  const TRANSIT_MODES = {
    sbb: { id: "sbb", name: "SBB / SZU S-BAHN & IC", short: "S-BAHN / SBB", badgeColor: "#dc2626", baseFare: 5 },
    tgv: { id: "tgv", name: "TGV LYRIA HIGH-SPEED", short: "TGV LYRIA", badgeColor: "#7e22ce", baseFare: 88 },
    tram: { id: "tram", name: "CITY TRAM", short: "TRAM", badgeColor: "#005bbb", baseFare: 5 },
    bus: { id: "bus", name: "CITY TROLLEYBUS", short: "BUS", badgeColor: "#0284c7", baseFare: 5 },
    ship: { id: "ship", name: "ZSG LAKE SHIP", short: "SHIP", badgeColor: "#0d9488", baseFare: 9 },
    gondola: { id: "gondola", name: "ALPINE BERGBAHN GONDOLA", short: "GONDOLA", badgeColor: "#b91c1c", baseFare: 36, isMountain: true },
    rega: { id: "rega", name: "REGA SWISS AIR-RESCUE (1414)", short: "🚁 REGA", badgeColor: "#dc2626", baseFare: 165, isAir: true },
    publibike: { id: "publibike", name: "PUBLIBIKE SWISS E-BIKE (SHORT HOP)", short: "🚲 PUBLIBIKE", badgeColor: "#005bbb", baseFare: 4, isMicromobility: true },
    escooter: { id: "escooter", name: "SWISS E-SCOOTER / E-TROTTI (SHORT HOP)", short: "🛴 E-SCOOTER", badgeColor: "#0d9488", baseFare: 3, isMicromobility: true },
    mobility: { id: "mobility", name: "MOBILITY CARSHARING", short: "MOBILITY", badgeColor: "#e11d48", baseFare: 10, isRoad: true },
    taxi: { id: "taxi", name: "METERED TAXI CAB", short: "TAXI", badgeColor: "#ca8a04", baseFare: 15, isRoad: true },
    flight: { id: "flight", name: "SWISS / INT'L JET FLIGHT", short: "PLANE", badgeColor: "#b91c1c", baseFare: 240, isAir: true },
    united: { id: "united", name: "UNITED AIRLINES BOEING 777", short: "UNITED AIR", badgeColor: "#1d4ed8", baseFare: 980, isAir: true }
  };

  const WEAPON_TYPES = {
    cowbell: { id: "cowbell", name: "SWISS COWBELL", damage: 8, throwDamage: 12, range: 72 },
    toblerone: { id: "toblerone", name: "JUMBO TOBLERONE", damage: 10, throwDamage: 14, range: 84 },
    skipole: { id: "skipole", name: "CARBON SKI POLE", damage: 10, throwDamage: 13, range: 96 },
    crate: { id: "crate", name: "CARGO CRATE", damage: 13, throwDamage: 17, range: 68 }
  };

  // --- DEFAULT MYTHIC HERO ABILITIES (FEL STALKER) ---
  const HERO_SKILLS = [
    {
      slot: 1,
      key: "Digit1",
      id: "mana_burn",
      name: { en: "Mana Burn", zh: "法力燃烧", de: "Manabrand" },
      short: "1:MANA",
      unlockLv: 1,
      mpCost: 18,
      cdTicks: 180,
      color: "#a855f7",
      desc: { en: "Drains enemy MP & deals fel-burn damage!", zh: "抽取敌人魔法并造成邪能灼烧伤害！", de: "Verbrennt Gegner-MP & verursacht Schaden!" }
    },
    {
      slot: 2,
      key: "Digit2",
      id: "immolation",
      name: { en: "Immolation", zh: "献祭", de: "Feuerbrand" },
      short: "2:FEL",
      unlockLv: 2,
      mpCost: 20,
      cdTicks: 220,
      color: "#22c55e",
      desc: { en: "Engulfs nearby enemies in emerald fel flames!", zh: "翠绿邪能烈焰灼烧周围所有敌人！", de: "Umhüllt nahe Gegner mit Teufelsflammen!" }
    },
    {
      slot: 3,
      key: "Digit3",
      id: "passive_evasion",
      isPassive: true,
      passiveKind: "evasion",
      name: { en: "Evasion", zh: "闪避(被动)", de: "Ausweichen" },
      short: "3:PASSIVE",
      unlockLv: 4,
      mpCost: 0,
      cdTicks: 0,
      color: "#38bdf8",
      desc: { en: "[PASSIVE] Automatically dodges 35%+ of enemy attacks!", zh: "【被动常驻】自动闪避35%+攻击，无需按键！", de: "[PASSIV] Weicht automatisch 35%+ Angriffen aus!" }
    },
    {
      slot: 4,
      key: "Digit4",
      id: "ult_metamorphosis",
      name: { en: "Metamorphosis", zh: "恶魔变身", de: "Metamorphose" },
      short: "4:ULT",
      unlockLv: 6,
      mpCost: 60,
      cdTicks: 10800,
      color: "#ef4444",
      desc: { en: "Winged Demon Form + Ranged Chaos Fireballs!", zh: "化身为展翼恶魔形态，发射混乱火球！", de: "Geflügelte Dämonenform + Chaos-Feuerbälle!" }
    }
  ];

  const SHOPS = {
    sbb_center: {
      id: "sbb_center",
      name: "SBB REISEZENTRUM & k kiosk SWISSLOS",
      theme: "kiosk",
      wallColor: "#2d2a42",
      floorColor: "#64748b",
      accentColor: "#ef4444",
      keeperName: "SBB AGENT LUKAS",
      keeperHair: "#1e1b2e",
      keeperApron: "#dc2626",
      keeperShirt: "#f8fafc",
      greeting: "Grüezi! Buy Halbtax/GA, or try your luck on SWISSLOS Subito & Swiss Lotto (up to CHF 3,500)!",
      buyQuote: "Loaded onto your SwissPass!",
      poorQuote: "Not enough CHF! Complete missions, catch airport fugitives, or defeat street gangs!",
      dineIn: false,
      items: [
        { id: "swisslos_subito", name: "🍀 SWISSLOS 'SUBITO!' SCRATCH CARD (WIN UP TO CHF 600)", price: 10, swisslosType: "subito", desc: "[REPEATABLE] Scratch 3 symbols! Win CHF 20, 50, 150, or CHF 600 JACKPOT!" },
        { id: "swisslos_lotto", name: "🎰 SWISSLOS 'SWISS LOTTO 6/42' (WIN UP TO CHF 3,500!)", price: 25, swisslosType: "lotto", desc: "[REPEATABLE] Official Swiss Lotto draw! Win CHF 60, 220, 850, or CHF 3,500 JACKPOT!" },
        { id: "swisslos_euro", name: "💎 SWISSLOS 'EUROMILLIONS' SUPER-DRAW (WIN UP TO CHF 100,000!!)", price: 100, swisslosType: "euromillions", desc: "[HIGH-ROLLER] Win CHF 1,200, CHF 5,000, CHF 15,000, or CHF 100,000 ROBOT JACKPOT!" },
        { id: "halbtax", name: "SWISSPASS HALBTAX (-50% SBB/TGV/GONDOLA)", price: 95, grantPass: "halbtax", desc: "50% off SBB, SZU Uetlibergbahn, Trams, Gondolas & discounted TGV to Paris!", stats: { will: 2 } },
        { id: "ga_card", name: "SWISSPASS GA TRAVELCARD (FREE SWISS TRANSIT)", price: 350, grantPass: "ga", desc: "CHF 0 FREE SBB, SZU S10, PubliBike, Trams, Buses & Ships nationwide!", stats: { will: 4, agility: 2 } },
        { id: "watch_sbb_hb", name: "⌚ SBB RAILWAY CHRONOGRAPH (+14% MOVE SPEED!)", price: 65, grantWatch: "sbb_mondaine", desc: "[SWISS WATCH] Official SBB red-hand wristwatch! Wear to move +14% faster ([Y] toggle)!", stats: { agility: 2 } },
        { id: "hb_birchermuesli", name: "🥣 ZÜRCHER BIRCHERMÜESLI & BUTTERBREZEL (+65 HP / +75 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY SWISS DISH] Invented in Zürich! Press [U] for +65 HP & +75 MP!", stats: { hp: 65, mp: 75, vitality: 2, defense: 1 } },
        { id: "ovomaltine", name: "🍫 HOT SWISS OVOMALTINE & NUSSGIPFEL (+55 HP / +65 MP)", price: 8, desc: "Classic Swiss malt cocoa & hazelnut croissant (+55 HP & +65 MP)!", stats: { hp: 55, mp: 65, defense: 1 } }
      ]
    },

    sprungli: {
      id: "sprungli",
      name: "CONFISERIE SPRÜNGLI & ZÜRCHER STUBE",
      theme: "pastry",
      wallColor: "#4f2d27",
      floorColor: "#d6bfa1",
      accentColor: "#facc15",
      keeperName: "FRAU MEIER",
      keeperHair: "#d8b26e",
      keeperApron: "#fffbeb",
      keeperShirt: "#69352c",
      greeting: "Grüezi wohl! Enjoy Swiss Fondue Moitié-Moitié, Zürcher Birchermüesli & Luxemburgerli (HP & MP)!",
      buyQuote: "Wunderbar! En Guete!",
      poorQuote: "Need a few more CHF!",
      dineIn: true,
      items: [
        { id: "fondue_chuchi", name: "🫕 SWISS FONDUE MOITIÉ-MOITIÉ (GRUYÈRE & VACHERIN • FULL HP & MP!)", price: 15, desc: "[SWISS CLASSIC] Melted Gruyère & Vacherin Fribourgeois! FULL HP & FULL MP, +8 MAX HP/MP!", stats: { hp: 999, mp: 999, maxHp: 8, maxMp: 8, defense: 2 } },
        { id: "luxemburgerli", name: "🥣 ZÜRCHER BIRCHERMÜESLI & LUXEMBURGERLI (+65 HP / +75 MP)", price: 8, desc: "+65 HP, +75 MP, +2 AGILITY", stats: { hp: 65, mp: 75, agility: 2 } },
        { id: "truffles", name: "🍫 SPRÜNGLI CHOGGI & CHAMPAGNE TRUFFLES (TAKEAWAY +65 HP / +80 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY] Press [U] anytime (+65 HP & +80 MP)", stats: { hp: 65, mp: 80, agility: 2 } }
      ]
    },

    orell: {
      id: "orell",
      name: "ORELL FÜSSLI BOOKSTORE & ARCANE TOME SHOP",
      theme: "books",
      wallColor: "#1e3a5f",
      floorColor: "#785338",
      accentColor: "#34d399",
      keeperName: "HERR TOBLER",
      keeperHair: "#cbd5e1",
      keeperApron: "#1e293b",
      keeperShirt: "#f1f5f9",
      greeting: "Master Kunio-kun manuals or drink an Arcane Clarity Mana Elixir!",
      buyQuote: "Technique / Mana unlocked!",
      poorQuote: "Earn a few more Francs outside!",
      dineIn: false,
      items: [
        { id: "book_stone_hands", name: "SECRET BOOK: STONE HANDS", price: 14, skill: "stoneHands", desc: "Rapid triple flurry punches [J]!", stats: { punch: 3 } },
        { id: "book_dragon_feet", name: "SECRET BOOK: DRAGON FEET", price: 15, skill: "dragonFeet", desc: "Blazing multi-kick combos [K]!", stats: { kick: 3 } },
        { id: "book_acro_circus", name: "SECRET BOOK: ACRO CIRCUS", price: 14, skill: "acroCircus", desc: "Spinning somersault flip-kicks in mid-air!", stats: { agility: 3 } },
        { id: "book_grand_slam", name: "SECRET BOOK: GRAND SLAM", price: 12, skill: "grandSlam", desc: "Swing weapons at 2x speed!", stats: { weapon: 4 } },
        { id: "mana_tome_potion", name: "💙 GREATER MANA POTION (FULL MP & +14 MAX MP!)", price: 14, desc: "FULL MP RESTORE +14 MAX MP for Hero Skills [1-4]!", stats: { mp: 999, maxMp: 14 } }
      ]
    },

    sternen_stadelhofen: {
      id: "sternen_stadelhofen",
      name: "STERNEN GRILL BELLEVUE / STADELHOFEN",
      theme: "grill",
      wallColor: "#5c1c1c",
      floorColor: "#64748b",
      accentColor: "#facc15",
      keeperName: "CHEF KÖBI",
      keeperHair: "#4a3324",
      keeperApron: "#f8fafc",
      keeperShirt: "#dc2626",
      greeting: "Right across from Stadelhofen! St. Galler Bratwurst with Bürli & sharp Senf — NEVER ketchup!",
      buyQuote: "Hot off the grill! Check out the Foxtrail post by Calatrava's arches!",
      poorQuote: "Need a few more CHF!",
      dineIn: false,
      items: [
        { id: "bratwurst", name: "🌭 ST. GALLER OLMA-BRATWURST MIT BÜRLI & SENF (+75 HP / +65 MP)", price: 9, desc: "[SWISS CLASSIC] Grilled veal sausage with crusty Bürli roll (+75 HP, +65 MP, +3 PUNCH)!", stats: { hp: 75, mp: 65, punch: 3, strength: 2 } },
        { id: "sternen_raclette", name: "🧀 WALLISER RACLETTE MIT GSCHWELLTI & GURKLI (FULL HP & MP!)", price: 14, desc: "[SWISS CLASSIC] Melted Alpine Raclette cheese, potatoes & pickles (FULL HP & MP)!", stats: { hp: 999, mp: 999, maxHp: 6, maxMp: 6, defense: 2 } },
        { id: "rivella", name: "🥤 ICE-COLD RIVELLA ROT & NUSSGIPFEL (TAKEAWAY +55 HP / +70 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] Iconic Swiss milk-serum soda & pastry (+55 HP & +70 MP) [U]", stats: { hp: 55, mp: 70, agility: 2 } },
        { id: "stadel_subito", name: "🍀 SWISSLOS 'SUBITO!' SCRATCH CARD", price: 10, swisslosType: "subito", desc: "[REPEATABLE] Instant scratch card at Bellevue Kiosk — win up to CHF 600!" }
      ]
    },

    zoo_masoala: {
      id: "zoo_masoala",
      name: "ZOO ZÜRICH — ALPENBLICK & MASOALA LODGE",
      theme: "pastry",
      wallColor: "#14532d",
      floorColor: "#785338",
      accentColor: "#4ade80",
      keeperName: "ZOOKEEPER URS",
      keeperHair: "#78350f",
      keeperApron: "#16a34a",
      keeperShirt: "#fef08a",
      greeting: "Willkommen im Zoo Zürich! Feast on crispy Berner Rösti for full HP & MP, and check the Foxtrail Periscope!",
      buyQuote: "En Guete! Ready for Uetliberg!",
      poorQuote: "Need a few more CHF!",
      dineIn: true,
      items: [
        { id: "masoala_bowl", name: "🥔 BERNER RÖSTI MIT SPIEGELEI & ALPKÄSE (FULL HP & MP!)", price: 13, desc: "[SWISS CLASSIC] Golden pan-fried Rösti with Alpine cheese & egg (FULL HP & MP)!", stats: { hp: 999, mp: 999, agility: 4, will: 3 } },
        { id: "penguin_pop", name: "🍦 SWISS RAHMGLACE & APFELSCHORLE (TAKEAWAY +60 HP / +65 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] Swiss cream gelato & apple spritzer (+60 HP & +65 MP) [U]", stats: { hp: 60, mp: 65, agility: 2 } }
      ]
    },

    uto_kulm: {
      id: "uto_kulm",
      name: "HOTEL UTO KULM — TOP OF ZÜRICH (871M)",
      theme: "fondue",
      wallColor: "#4a3525",
      floorColor: "#8a5a36",
      accentColor: "#fbbf24",
      keeperName: "WIRTIN SANDRA",
      keeperHair: "#d97706",
      keeperApron: "#ffffff",
      keeperShirt: "#991b1b",
      greeting: "871m above Zürich! Enjoy panoramic Zürcher Geschnetzeltes & Rösti (Full HP & MP)!",
      buyQuote: "Best view in Canton Zürich! En Guete!",
      poorQuote: "Need a few more CHF!",
      dineIn: true,
      items: [
        { id: "uto_rosti", name: "🍖 ZÜRCHER GESCHNETZELTES MIT GOLD-RÖSTI (FULL HP & MP!)", price: 15, desc: "[ZÜRICH SIGNATURE DISH] Creamy mushroom veal & crispy Rösti! FULL HP & MP, +10 MAX HP!", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 8, strength: 4 } },
        { id: "punsch", name: "🍎 HOT UETLIBERG APFEL-PUNSCH & BIBERLI (TAKEAWAY +60 HP / +85 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] Spiced Swiss apple punch & ginger-almond Biberli [U]!", stats: { hp: 60, mp: 85, maxMp: 6 } }
      ]
    },

    oerlikon_kitchen: {
      id: "oerlikon_kitchen",
      name: "OERLIKON MFO SWISS STUBE & BOXING DOJO",
      theme: "grill",
      wallColor: "#1e293b",
      floorColor: "#64748b",
      accentColor: "#f43f5e",
      keeperName: "COACH SAMIR",
      keeperHair: "#0f172a",
      keeperApron: "#e11d48",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to Zürich Oerlikon! Train Hallenstadion Boxing or refuel on Berner Platte & Chäschüechli!",
      buyQuote: "Boom! Oerlikon knockout power & Swiss soul food!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "oerlikon_box", name: "HALLENSTADION BOXING (+1 SKILL LEVEL!)", price: 24, trainingId: "oerlikon_box", grantLevels: 1, desc: "+1 SKILL LEVEL! +5 PUNCH, +4 DEFENSE!", stats: { hp: 999, mp: 999, punch: 5, defense: 4 } },
        { id: "berner_platte_oerl", name: "🥘 TRADITIONAL BERNER PLATTE & RÖSTI (FULL HP & MP!)", price: 14, desc: "[SWISS CLASSIC] Smoked meats, sauerkraut & potatoes! FULL HP & FULL MP, +4 STR!", stats: { hp: 999, mp: 999, strength: 4 } },
        { id: "momos", name: "🧀 SWISS CHÄSCHÜECHLI & SCHINKENGIPFELI (TAKEAWAY +70 HP / +75 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY SWISS DISH] Warm Swiss cheese tartlet & ham croissant [U]!", stats: { hp: 70, mp: 75, strength: 2 } },
        { id: "oerl_subito", name: "🍀 SWISSLOS 'SUBITO!' SCRATCH CARD", price: 10, swisslosType: "subito", desc: "[REPEATABLE] Oerlikon Bahnhof Kiosk scratch card — win up to CHF 600!" }
      ]
    },

    altstetten_arena: {
      id: "altstetten_arena",
      name: "ALTSTETTEN LIONS HOCKEY PRO-SHOP & BEIZ",
      theme: "kiosk",
      wallColor: "#172554",
      floorColor: "#475569",
      accentColor: "#38bdf8",
      keeperName: "CAPTAIN RETO",
      keeperHair: "#eab308",
      keeperApron: "#1d4ed8",
      keeperShirt: "#ffffff",
      greeting: "Hopp ZSC in Zürich Altstetten! Feast on Ghackets mit Hörnli & Grilled Cervelat before Prime Tower!",
      buyQuote: "ZSC Lions power check! En Guete!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "zsc_check", name: "🍲 GHACKETS MIT HÖRNLI & APFELMUS (FULL HP & MP!)", price: 14, desc: "[SWISS CLASSIC] Swiss macaroni, savory minced beef, Alpine cheese & apple purée! FULL HP & MP!", stats: { hp: 999, mp: 999, strength: 4, defense: 4 } },
        { id: "arena_fries", name: "🌭 GRILLED SWISS CERVELAT & BÜRLI (TAKEAWAY +65 HP / +75 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] Switzerland's national sausage scored & grilled (+65 HP & +75 MP) [U]!", stats: { hp: 65, mp: 75, agility: 2 } },
        { id: "alt_lotto", name: "🎰 SWISSLOS 'SWISS LOTTO 6/42'", price: 25, swisslosType: "lotto", desc: "[REPEATABLE] Official Swiss Lotto draw — win up to CHF 3,500 JACKPOT!" }
      ]
    },

    google_zh: {
      id: "google_zh",
      name: "GOOGLE ZÜRICH ENGINEERING CAMPUS",
      theme: "lab",
      wallColor: "#1e293b",
      floorColor: "#334155",
      accentColor: "#4ade80",
      keeperName: "TECH LEAD NINA",
      keeperHair: "#f43f5e",
      keeperApron: "#3b82f6",
      keeperShirt: "#eab308",
      greeting: "Welcome to Google Zürich! Train your AI reflexes for +1 Skill Level!",
      buyQuote: "LEVEL UP! Neural reflexes upgraded!",
      poorQuote: "Need more CHF!",
      dineIn: false,
      items: [
        { id: "train_google_1", name: "ALGORITHMIC REFLEX TRAINING (+1 SKILL LEVEL!)", price: 18, trainingId: "google_ai", grantLevels: 1, desc: "+1 SKILL LEVEL! +4 AGI, +4 PUNCH!", stats: { hp: 999, agility: 4, punch: 4 } },
        { id: "microkitchen", name: "💙 BARISTA MANA FLAT WHITE (+45 HP / +85 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +45 HP & +85 MP [U]", stats: { hp: 45, mp: 85, will: 2 } }
      ]
    },

    zh_badi: {
      id: "zh_badi",
      name: "SEEBAD ENGE — LAKE SWIM & HYDROFLIGHT DOCK",
      theme: "spa",
      wallColor: "#1f4e5f",
      floorColor: "#64a6bd",
      accentColor: "#67e8f9",
      keeperName: "BADEMEISTER RETO",
      keeperHair: "#1e293b",
      keeperApron: "#ecfeff",
      keeperShirt: "#0284c7",
      greeting: "By Lake Zurich! Buy a Turbo Hydro-Flyboard to soar above rivers & lakes on water jets, or Swim Gear!",
      buyQuote: "Hydro-jets pressurized! Step into the lake or river to fly!",
      poorQuote: "Need a few more CHF!",
      dineIn: true,
      items: [
        { id: "gear_hydro_zh", name: "🌊 SWISS TURBO HYDRO-FLYBOARD & WATER-JETPACK", price: 320, grantGear: "hydroflyGear", desc: "SOAR OVER RIVERS & LAKES ON DUAL WATER JETS! Fight Enemy Hydroflyers!", stats: { agility: 6, kick: 5, defense: 3 } },
        { id: "gear_swim_zh", name: "SWISS BADI SWIMSUIT & GOGGLES", price: 14, grantGear: "swimGear", desc: "UNLOCKS LAKE/RIVER SWIMMING & WATER COMBAT!", stats: { agility: 3, defense: 2 } },
        { id: "thermal_soak", name: "🐟 ZÜRICHSEE EGLI-KNUSPERLI MIT TARTARSAUCE (FULL HP & MP!)", price: 14, desc: "[LAKE ZURICH CLASSIC] Crispy Lake Zurich perch fillets! FULL HP & FULL MP, +10 MAX HP/MP!", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 10, will: 3 } },
        { id: "badi_cervelat", name: "🌭 SWISS BADI CERVELAT-SALAT & RIVELLA (TAKEAWAY +70 HP / +80 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY SWISS DISH] Tangy Cervelat & Gruyère salad [U] (+70 HP & +80 MP)!", stats: { hp: 70, mp: 80 } }
      ]
    },

    clouds_cafe: {
      id: "clouds_cafe",
      name: "CLOUDS CAFÉ & BISTRO — PRIME TOWER 35TH FLOOR",
      theme: "fondue",
      wallColor: "#0f172a",
      floorColor: "#334155",
      accentColor: "#38bdf8",
      keeperName: "MAÎTRE D' MARC",
      keeperHair: "#e2e8f0",
      keeperApron: "#0f172a",
      keeperShirt: "#ffffff",
      greeting: "Bravo clearing all 35 floors of Prime Tower! Order our Zürcher Sky Lunch (Full HP & MP) for the Paris Cipher!",
      buyQuote: "Magnifique! Under your espresso cup: THE SECRET PARIS CIPHER!",
      poorQuote: "35th-floor dining costs CHF 12!",
      dineIn: true,
      items: [
        { id: "clouds_menu", name: "★ CLOUDS ZÜRCHER KALBSGESCHNETZELTES & RÖSTI (FULL HP & MP!)", price: 12, storyTrigger: "ate_prime_tower", desc: "[MISSION OBJECTIVE] Recovers PARIS CIPHER + FULL HP & FULL MP + 4 PUNCH!", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 10, punch: 4, agility: 3 } },
        { id: "sky_truffle", name: "🍒 ZUGER KIRSCHTORTE & ESPRESSO (TAKEAWAY +65 HP / +80 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY SWISS PASTRY] Famous Zug cherry torte [U] (+65 HP & +80 MP)!", stats: { hp: 65, mp: 80, will: 3 } }
      ]
    },

    duty_free: {
      id: "duty_free",
      name: "AIRPORT DUTY FREE & SWISSLOS TERMINAL KIOSK",
      theme: "kiosk",
      wallColor: "#1e293b",
      floorColor: "#94a3b8",
      accentColor: "#f87171",
      keeperName: "AGENT TANJA",
      keeperHair: "#fde047",
      keeperApron: "#dc2626",
      keeperShirt: "#ffffff",
      greeting: "Need airfare cash before takeoff? Try SWISSLOS Subito or Swiss Lotto right here at the terminal!",
      buyQuote: "Bon voyage!",
      poorQuote: "Short on CHF! Catch wanted airport fugitives or complete Ambassador missions!",
      dineIn: false,
      items: [
        { id: "air_subito", name: "🍀 SWISSLOS 'SUBITO!' SCRATCH CARD (WIN UP TO CHF 600)", price: 10, swisslosType: "subito", desc: "[REPEATABLE] Instant 3-symbol scratch card — win up to CHF 600!" },
        { id: "air_lotto", name: "🎰 SWISSLOS 'SWISS LOTTO 6/42' (WIN UP TO CHF 3,500!)", price: 25, swisslosType: "lotto", desc: "[REPEATABLE] Win CHF 60, 220, 850, or CHF 3,500 JACKPOT for global flights!" },
        { id: "air_euro", name: "💎 SWISSLOS 'EUROMILLIONS' SUPER-DRAW (WIN UP TO CHF 100,000!!)", price: 100, swisslosType: "euromillions", desc: "[HIGH-ROLLER] Win CHF 1,200, 5,000, 15,000, or CHF 100,000 MECH JACKPOT!" },
        { id: "duty_watch_pilot", name: "⌚ SCHAFFHAUSEN AVIATOR CHRONO (+28% MOVE SPEED!)", price: 290, grantWatch: "pilot_schaffhausen", desc: "[TAX-FREE SWISS WATCH] Titanium pilot chronograph! Wear to move +28% faster ([Y] switch)!", stats: { agility: 6, defense: 3 } },
        { id: "duty_toblerone", name: "❤️💙 TAX-FREE GOLD REJUVENATION (+70 HP / +70 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY] Press [U] (+70 HP & +70 MP!)", stats: { hp: 70, mp: 70, strength: 2 } },
        { id: "jet_espresso", name: "💙 LOUNGE CLARITY MANA POTION (FULL MP!)", price: 10, desc: "INSTANT FULL MP RESTORE + 45 HP!", stats: { hp: 45, mp: 999, agility: 2 } }
      ]
    },

    luzern_ski_shop: {
      id: "luzern_ski_shop",
      name: "KRIENS VALLEY SKI SPORT",
      theme: "fondue",
      wallColor: "#3f2e21",
      floorColor: "#7c583b",
      accentColor: "#fde047",
      keeperName: "SEPP VOM PILATUS",
      keeperHair: "#78350f",
      keeperApron: "#1d4ed8",
      keeperShirt: "#f8fafc",
      greeting: "Buy Stöckli Skis here before riding the Gondola to 3,020m!",
      buyQuote: "Skis waxed!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "gear_ski_lu", name: "STÖCKLI ALPINE SKIS & POLES", price: 18, grantGear: "skiGear", desc: "Carve fast & match Lv.3 Ski Enforcers!", stats: { agility: 4, weapon: 3 } },
        { id: "chugelipastete", name: "🥧 LOZÄRNER CHÜGELIPASTETE & KAFI LUTZ (FULL HP & MP!)", price: 14, desc: "[LUCERNE CLASSIC] Puff-pastry veal & mushroom pie! FULL HP & FULL MP, +8 MAX HP!", stats: { hp: 999, mp: 999, maxHp: 8, maxMp: 8, strength: 3 } },
        { id: "lu_birnenweggen", name: "🍐 LUZERNER BIRNENWEGGEN (TAKEAWAY +65 HP / +75 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY SWISS PASTRY] Spiced pear pastry roll [U] (+65 HP & +75 MP)!", stats: { hp: 65, mp: 75 } }
      ]
    },

    summit_hutte: {
      id: "summit_hutte",
      name: "TITLIS GIPFEL-HÜTTE (3,020M)",
      theme: "fondue",
      wallColor: "#4a3525",
      floorColor: "#785338",
      accentColor: "#f87171",
      keeperName: "BERG-VRENI",
      keeperHair: "#fde047",
      keeperApron: "#dc2626",
      keeperShirt: "#ffffff",
      greeting: "3,020m Summit! Rent Skis or warm up with hot Älplermagronen & Apfelmus (Full HP & MP)!",
      buyQuote: "Hot and hearty Alpine power!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "gear_ski_top", name: "PRO DOWNHILL SKIS & GOGGLES", price: 18, grantGear: "skiGear", desc: "Equip Alpine Skis right now!", stats: { agility: 4, weapon: 3 } },
        { id: "alplermagronen", name: "🍲 ÄLPLERMAGRONEN MIT APFELMUS & RÖSTZWIEBELN (FULL HP & MP!)", price: 15, desc: "[ALPINE CLASSIC] Herdsman's cheesy macaroni, potatoes, crispy onions & apple purée! FULL HP & MP!", stats: { hp: 999, mp: 999, strength: 4, defense: 4 } },
        { id: "titlis_nuss", name: "🥜 BÜNDNER NÜSSLITÖRTLI & HÜTTENKAFFEE (TAKEAWAY +70 HP / +85 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY] Caramelized walnut tart & Alpine coffee [U] (+70 HP & +85 MP)!", stats: { hp: 70, mp: 85 } }
      ]
    },

    para_shop: {
      id: "para_shop",
      name: "ALPINE PARAGLIDING LAUNCH SHOP & CHÄSSTUBE (2,450M)",
      theme: "kiosk",
      wallColor: "#172554",
      floorColor: "#64748b",
      accentColor: "#38bdf8",
      keeperName: "PILOT RETO",
      keeperHair: "#fbbf24",
      keeperApron: "#dc2626",
      keeperShirt: "#0284c7",
      greeting: "Buy a Paraglider Wing here or refuel with Berner Alpkäse-Schnitte (Full HP & MP)!",
      buyQuote: "Canopy & stamina ready!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "gear_para", name: "SWISS PARAGLIDER WING & HARNESS", price: 22, grantGear: "paraglideGear", desc: "UNLOCKS SKY FLIGHT & AERIAL COMBAT!", stats: { agility: 5, kick: 3 } },
        { id: "thermal_tea", name: "🧀 BERNER ALPKÄSE-SCHNITTE & ALPENKRÄUTERTEE (FULL HP & MP!)", price: 13, desc: "[ALPINE CLASSIC] Baked white-wine mountain cheese toast! FULL HP & FULL MP!", stats: { hp: 999, mp: 999, will: 3 } },
        { id: "para_ovo", name: "🍫 SWISS OVOMALTINE & TOBLERONE BAR (TAKEAWAY +65 HP / +75 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] High-altitude Swiss chocolate energy [U] (+65 HP & +75 MP)!", stats: { hp: 65, mp: 75 } }
      ]
    },

    roche_basel: {
      id: "roche_basel",
      name: "ROCHE BIOTECH LAB & BASLER STUBE (BASEL)",
      theme: "lab",
      wallColor: "#0f172a",
      floorColor: "#cbd5e1",
      accentColor: "#38bdf8",
      keeperName: "DR. BURCKHARDT",
      keeperHair: "#cbd5e1",
      keeperApron: "#ffffff",
      keeperShirt: "#0284c7",
      greeting: "Welcome to Roche Basel! Upgrade your Biotech Skill Level or taste Basler Mehlsuppe & Läckerli!",
      buyQuote: "LEVEL UP & Basler Kraft!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "train_roche", name: "BIOTECH LAB TRAINING (+1 SKILL LEVEL!)", price: 20, trainingId: "roche_bio", grantLevels: 1, desc: "+1 SKILL LEVEL! +20 MAX HP, +5 STR!", stats: { hp: 999, mp: 999, maxHp: 20, strength: 5, defense: 4 } },
        { id: "basler_mehlsuppe", name: "🍲 BASLER MEHLSUPPE & ZIWWELWÄIE (FULL HP & MP!)", price: 14, desc: "[BASEL CLASSIC] Traditional Fasnacht flour soup & onion tart! FULL HP & FULL MP!", stats: { hp: 999, mp: 999, defense: 3 } },
        { id: "laeckerli", name: "🍪 ORIGINAL BASLER LÄCKERLI TIN (TAKEAWAY +65 HP / +75 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY SWISS BISCUIT] Spiced Basel honey-almond biscuits [U] (+65 HP & +75 MP)!", stats: { hp: 65, mp: 75, punch: 3 } }
      ]
    },

    geneva_shop: {
      id: "geneva_shop",
      name: "BAINS DES PÂQUIS BUVETTE & HYDROFLY (GENÈVE)",
      theme: "spa",
      wallColor: "#1e293b",
      floorColor: "#94a3b8",
      accentColor: "#38bdf8",
      keeperName: "MADAME CLAIRE",
      keeperHair: "#3f2e21",
      keeperApron: "#f8fafc",
      keeperShirt: "#1d4ed8",
      greeting: "Bonjour! Hydrofly/Swim Gear for Lake Geneva or hot Fondue des Pâquis (Full HP & MP)!",
      buyQuote: "Magnifique! Bon appétit!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "gear_hydro_ge", name: "🌊 JET D'EAU TURBO HYDRO-FLYBOARD", price: 320, grantGear: "hydroflyGear", desc: "SOAR OVER LAKE GENEVA & RIVERS ON DUAL WATER JETS!", stats: { agility: 6, kick: 5, defense: 3 } },
        { id: "leman_swim", name: "LAC LÉMAN PRO SWIM GEAR", price: 14, grantGear: "swimGear", desc: "Swim & fight scuba divers in lakes!", stats: { agility: 3, defense: 2 } },
        { id: "fondue_paquis", name: "🫕 FONDUE MOITIÉ-MOITIÉ DES PÂQUIS (FULL HP & MP!)", price: 15, desc: "[GENEVA CLASSIC] Lakeside Gruyère & Vacherin pot! FULL HP & FULL MP, +8 MAX HP/MP!", stats: { hp: 999, mp: 999, maxHp: 8, maxMp: 8, kick: 4 } },
        { id: "perche_leman", name: "🐟 FILETS DE PERCHE DU LÉMAN (TAKEAWAY +75 HP / +80 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY ROMANDIE DISH] Lemon-butter Lake Geneva perch [U] (+75 HP & +80 MP)!", stats: { hp: 75, mp: 80 } }
      ]
    },

    cern_lab: {
      id: "cern_lab",
      name: "CERN — LARGE HADRON COLLIDER LAB & MENSA",
      theme: "lab",
      wallColor: "#0f172a",
      floorColor: "#1e3a8a",
      accentColor: "#facc15",
      keeperName: "PROF. DUBOIS",
      keeperHair: "#f8fafc",
      keeperApron: "#e2e8f0",
      keeperShirt: "#1d4ed8",
      greeting: "Bienvenue au CERN! Unlock +2 Skill Levels or dine on Papet Vaudois & Longeole!",
      buyQuote: "QUANTUM LEVEL UP!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "train_cern_lhc", name: "HADRON TRAINING (+2 SKILL LEVELS!!)", price: 34, trainingId: "cern_lhc", grantLevels: 2, desc: "+2 SKILL LEVELS! +6 KICK, +6 THROW!", stats: { hp: 999, mp: 999, maxHp: 16, kick: 6, throw: 6 } },
        { id: "cern_papet", name: "🥔 PAPET VAUDOIS & LONGEOLE GENEVOISE (FULL HP & MP!)", price: 14, desc: "[ROMANDIE CLASSIC] Braised leeks, potatoes & fennel sausage! FULL HP & FULL MP!", stats: { hp: 999, mp: 999, will: 4 } }
      ]
    },

    cscs_lugano: {
      id: "cscs_lugano",
      name: "CSCS SUPERCOMPUTER LAB & GROTTO (LUGANO)",
      theme: "lab",
      wallColor: "#134e4a",
      floorColor: "#475569",
      accentColor: "#2dd4bf",
      keeperName: "ING. BERNASCONI",
      keeperHair: "#1e293b",
      keeperApron: "#ccfbf1",
      keeperShirt: "#0f766e",
      greeting: "Ciao a Lugano! Train on our Alps Supercomputer or enjoy Risotto alla Ticinese (Full HP & MP)!",
      buyQuote: "LEVEL UP & Buon appetito!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "train_cscs", name: "EXASCALE TRAINING (+1 SKILL LEVEL!)", price: 20, trainingId: "cscs_sim", grantLevels: 1, desc: "+1 SKILL LEVEL! +5 WEAPON, +5 WILL!", stats: { hp: 999, mp: 999, weapon: 5, will: 5 } },
        { id: "risotto_ticino", name: "🍛 RISOTTO ALLA TICINESE CON LUGANIGHE (FULL HP & MP!)", price: 14, desc: "[TICINO CLASSIC] Merlot saffron risotto & Ticino sausage! FULL HP & FULL MP!", stats: { hp: 999, mp: 999, maxMp: 8 } }
      ]
    },

    lugano_lido: {
      id: "lugano_lido",
      name: "GROTTO & LIDO DI LUGANO",
      theme: "spa",
      wallColor: "#5c2b22",
      floorColor: "#a89f91",
      accentColor: "#4ade80",
      keeperName: "NONNO MATTEO",
      keeperHair: "#e2e8f0",
      keeperApron: "#15803d",
      keeperShirt: "#ffffff",
      greeting: "Swim/Hydrofly Gear for Lake Lugano or Ticino Polenta e Brasato & Vermicelli (HP & MP)!",
      buyQuote: "Buonissimo!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "gear_hydro_ti", name: "🌊 LAGO DI LUGANO HYDRO-FLYBOARD", price: 320, grantGear: "hydroflyGear", desc: "SOAR OVER LAKE LUGANO & RIVERS ON DUAL WATER JETS!", stats: { agility: 6, kick: 5, defense: 3 } },
        { id: "lido_swim", name: "LIDO SWIM GEAR", price: 14, grantGear: "swimGear", desc: "Swim & fight in lakes!", stats: { agility: 3, defense: 2 } },
        { id: "polenta", name: "🍲 TICINO POLENTA E BRASATO DEL GROTTO (FULL HP & MP!)", price: 15, desc: "[TICINO CLASSIC] Copper-kettle cornmeal polenta & braised beef! FULL HP & FULL MP, +5 STR!", stats: { hp: 999, mp: 999, strength: 5, punch: 4 } },
        { id: "vermicelli_ti", name: "🌰 TICINO VERMICELLI CHESTNUT CREAM (TAKEAWAY +70 HP / +80 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY SWISS DESSERT] Sweet chestnut purée & whipped cream [U] (+70 HP & +80 MP)!", stats: { hp: 70, mp: 80 } }
      ]
    },

    paris_bistro: {
      id: "paris_bistro",
      country: "FR",
      voiceLang: "fr-FR",
      voiceGreeting: "Bonjour et bienvenue au Café de l'Étoile à Paris!",
      name: "CAFÉ DE L'ÉTOILE — PARIS",
      theme: "pastry",
      wallColor: "#3b1d2e",
      floorColor: "#d6ccc2",
      accentColor: "#facc15",
      keeperName: "AGENT LAURENT",
      keeperHair: "#1e293b",
      keeperApron: "#ffffff",
      keeperShirt: "#1d4ed8",
      greeting: "Bienvenue à Paris! Order the Croissant Secret Drop — or hop the Eurostar to London!",
      buyQuote: "Voilà! Hidden inside: THE EUROSTAR LONDON MI6 PASS!",
      poorQuote: "Need CHF 10!",
      dineIn: true,
      items: [
        { id: "paris_drop", name: "★ CAFÉ CRÈME & CROISSANT (EUROSTAR LEAD)", price: 10, storyTrigger: "paris_intel", desc: "[STORY INTEL] Unlocks London MI6 Safe-House bonus + FULL HEAL!", stats: { hp: 999, agility: 4, kick: 3 } },
        { id: "steak_frites", name: "BISTRO STEAK-FRITES", price: 16, desc: "FULL HEAL, +5 STRENGTH", stats: { hp: 999, strength: 5, punch: 4 } }
      ]
    },

    sv_ai_conf: {
      id: "sv_ai_conf",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to the Global AI Conference in Silicon Valley!",
      name: "SILICON VALLEY GLOBAL AI CONFERENCE HALL",
      theme: "lab",
      wallColor: "#090d16",
      floorColor: "#1e293b",
      accentColor: "#38bdf8",
      keeperName: "DR. CHEN",
      keeperHair: "#0f172a",
      keeperApron: "#38bdf8",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to the AI Summit! Attend the Keynote to trace the kidnappers to Seoul & Singapore!",
      buyQuote: "AI KEYNOTE COMPLETE! +2 SKILL LEVELS & Seoul/Singapore leads unlocked!",
      poorQuote: "Badge is CHF 15!",
      dineIn: false,
      items: [
        { id: "ai_keynote", name: "★ ATTEND FRONTIER AI CONFERENCE KEYNOTE (+2 LV!!)", price: 15, trainingId: "sv_keynote", grantLevels: 2, storyTrigger: "attended_ai_conf", desc: "[MISSION OBJECTIVE] +2 SKILL LEVELS! Traces Syndicate to Seoul & Singapore!", stats: { hp: 999, maxHp: 18, punch: 5, agility: 5 } },
        { id: "boba_sv", name: "💙 CUPERTINO MANA BOBA (+60 HP / +85 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] +60 HP & +85 MP [U]", stats: { hp: 60, mp: 85, will: 3 } }
      ]
    },

    shanghai_shop: {
      id: "shanghai_shop",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临上海外滩小笼包武馆！",
      name: "THE BUND XIAOLONGBAO & WUSHU (SHANGHAI)",
      theme: "grill",
      wallColor: "#5c1616",
      floorColor: "#78716c",
      accentColor: "#facc15",
      keeperName: "MASTER WEI",
      keeperHair: "#111827",
      keeperApron: "#dc2626",
      keeperShirt: "#fde047",
      greeting: "欢迎光临! Welcome to Shanghai! Steamed Xiaolongbao & Bund Wushu (+1 Lv)!",
      buyQuote: "好极了! Hao! Bund Kung Fu power!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "xiaolongbao", name: "❤️💙 BUND XIAOLONGBAO & JASMINE TEA (FULL HP & MP!)", price: 15, desc: "FULL HP & FULL MP, +4 PUNCH, +8 MAX MP", stats: { hp: 999, mp: 999, maxHp: 8, maxMp: 8, punch: 4 } },
        { id: "sh_wushu", name: "BUND WUSHU TRAINING (+1 SKILL LEVEL!)", price: 24, trainingId: "sh_wushu", grantLevels: 1, desc: "+1 SKILL LEVEL! +5 PUNCH, +5 KICK", stats: { hp: 999, punch: 5, kick: 5 } }
      ]
    },

    singapore_shop: {
      id: "singapore_shop",
      country: "SG",
      voiceLang: "en-SG",
      voiceGreeting: "Welcome to Marina Bay Hawker Centre lah! Try our Chilli Crab!",
      name: "MARINA BAY HAWKER CENTRE (SINGAPORE)",
      theme: "grill",
      wallColor: "#14532d",
      floorColor: "#78716c",
      accentColor: "#4ade80",
      keeperName: "UNCLE TAN",
      keeperHair: "#334155",
      keeperApron: "#facc15",
      keeperShirt: "#ffffff",
      greeting: "Welcome to Singapore lah! Order ★ Merlion Chilli Crab to recover the hidden Hawker Microfilm!",
      buyQuote: "Shiok lah!! Under the crab shell: BIG UELI'S ZÜRICH VAULT MICROFILM!",
      poorQuote: "Need CHF 15 lah!",
      dineIn: true,
      items: [
        { id: "chilli_crab", name: "★ MERLION CHILLI CRAB (SINGAPORE MICROFILM!)", price: 15, storyTrigger: "singapore_intel", desc: "[SINGAPORE STORY] Recovers Merlion Vault Microfilm + FULL HEAL + 6 STR/DEF!", stats: { hp: 999, strength: 6, defense: 6 } },
        { id: "kopi_kaya", name: "💙 KAYA TOAST & KOPI-O MANA (+55 HP / +75 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +55 HP & +75 MP [U]", stats: { hp: 55, mp: 75, agility: 2 } }
      ]
    },

    tokyo_shop: {
      id: "tokyo_shop",
      country: "JP",
      voiceLang: "ja-JP",
      voiceGreeting: "いらっしゃいませ！渋谷ラーメン熱血道場へようこそ！",
      name: "SHIBUYA RAMEN & KUNIO DOJO (TOKYO)",
      theme: "lab",
      wallColor: "#311042",
      floorColor: "#785338",
      accentColor: "#f472b6",
      keeperName: "SENSEI RIKEL",
      keeperHair: "#f8fafc",
      keeperApron: "#0f172a",
      keeperShirt: "#dc2626",
      greeting: "いらっしゃいませ! Irasshaimase in Tokyo! Train at Nekketsu Dojo!",
      buyQuote: "押忍! OSU!!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "tokyo_dojo", name: "NEKKETSU DOJO (+1 SKILL LEVEL!)", price: 24, trainingId: "tokyo_dojo", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 KICK, +6 AGI!", stats: { hp: 999, kick: 6, agility: 6 } },
        { id: "tonkotsu", name: "❤️💙 SHIBUYA RAMEN & MATCHA ELIXIR (FULL HP & MP!)", price: 15, desc: "FULL HP & FULL MP, +10 MAX HP, +10 MAX MP", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 10 } }
      ]
    },

    sydney_shop: {
      id: "sydney_shop",
      country: "AU",
      voiceLang: "en-AU",
      voiceGreeting: "G'day mate! Welcome to Circular Quay Surf and Cafe in Sydney!",
      name: "CIRCULAR QUAY SURF & CAFE (SYDNEY)",
      theme: "spa",
      wallColor: "#0369a1",
      floorColor: "#d6ccc2",
      accentColor: "#fde047",
      keeperName: "MICK FROM BONDI",
      keeperHair: "#facc15",
      keeperApron: "#16a34a",
      keeperShirt: "#fde047",
      greeting: "G'day mate! Harbour Swim Gear or Aussie Pie!",
      buyQuote: "Ripper mate!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "gear_hydro_syd", name: "🌊 SYDNEY HARBOUR HYDRO-FLYBOARD", price: 320, grantGear: "hydroflyGear", desc: "SOAR OVER SYDNEY HARBOUR & RIVERS ON WATER JETS!", stats: { agility: 6, kick: 5, defense: 3 } },
        { id: "syd_swim", name: "BONDI PRO SWIM GEAR", price: 14, grantGear: "swimGear", desc: "Swim in Sydney Harbour!", stats: { agility: 4, defense: 2 } },
        { id: "meat_pie", name: "❤️💙 AUSSIE PIE & MANA FLAT WHITE (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +4 STR", stats: { hp: 999, mp: 999, strength: 4 } }
      ]
    },

    // --- NEW STORY SHOPS: HALLENBAD OERLIKON, INTERLAKEN, MUNICH, LONDON, TORONTO, VANCOUVER & SEOUL! ---
    hallenbad_oerlikon: {
      id: "hallenbad_oerlikon",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi im Hallenbad Oerlikon! Mir lerned hüt Schwiizerdütsch und föifzg Meter Kraul!",
      name: "HALLENBAD OERLIKON — 50M SWIM & LEARN SWISS!",
      theme: "spa",
      wallColor: "#0c4a6e",
      floorColor: "#38bdf8",
      accentColor: "#fde047",
      keeperName: "BADEMEISTER BEAT",
      keeperHair: "#facc15",
      keeperApron: "#ffffff",
      keeperShirt: "#0284c7",
      greeting: "Grüezi im Hallenbad Oerlikon! Learn Schwiizerdütsch ('Chuchichäschtli!') & 50m Olympic Swim for Interlaken!",
      buyQuote: "Sackstarch!! Now you speak Schwiizerdütsch & have Olympic Swim Gear for Interlaken!",
      poorQuote: "Course fee is CHF 14!",
      dineIn: false,
      items: [
        { id: "learn_swiss_course", name: "★ LEARN SWISS ('SCHWIIZERDÜTSCH') & 50M SWIM (+1 LV!)", price: 14, trainingId: "hallenbad_swiss", grantLevels: 1, grantGear: "swimGear", storyTrigger: "learned_swiss", desc: "[STORY OBJECTIVE] Unlocks Schwiizerdütsch for Interlaken + SWIM GEAR + 1 SKILL LEVEL!", stats: { hp: 999, agility: 5, will: 5 } },
        { id: "badi_pommes", name: "💙 BADI-POMMES & RIVELLA BLAU (+55 HP / +70 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] +55 HP & +70 MP [U]", stats: { hp: 55, mp: 70, strength: 2 } },
        { id: "oerl_bad_subito", name: "🍀 SWISSLOS 'SUBITO!' SCRATCH CARD", price: 10, swisslosType: "subito", desc: "[REPEATABLE] Instant scratch card at Badi Kiosk — win up to CHF 600!" }
      ]
    },

    interlaken_chalet: {
      id: "interlaken_chalet",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi wohl z'Interlaken! Redisch du scho Schwiizerdütsch?",
      name: "CHALET JUNGFRAU & PARAGLIDE BASE (INTERLAKEN)",
      theme: "fondue",
      wallColor: "#451a03",
      floorColor: "#78350f",
      accentColor: "#fde047",
      keeperName: "ALPINE GUIDE HEIRI",
      keeperHair: "#d97706",
      keeperApron: "#dc2626",
      keeperShirt: "#fef08a",
      greeting: "Willkomme z'Interlaken! Whisper the Schwiizerdütsch password from Hallenbad Oerlikon for our Alpine Dossier!",
      buyQuote: "Chuchichäschtli!! Echte Schwiizer! Here is the Prime Tower & Munich Syndicate Ledger!",
      poorQuote: "Need CHF 14!",
      dineIn: true,
      items: [
        { id: "interlaken_pass", name: "★ JUNGFRAU RÖSTI & SWISS PASSWORT 'CHUCHICHÄSCHTLI' (FULL HP & MP!)", price: 14, storyTrigger: "interlaken_intel", requireLearnedSwiss: true, desc: "[STORY OBJECTIVE] Requires Hallenbad Oerlikon 'Learn Swiss' -> Unlocks Prime Tower + FULL HP & MP!", stats: { hp: 999, mp: 999, maxHp: 12, maxMp: 10, strength: 5, defense: 4 } },
        { id: "interlaken_para", name: "HÖHEMATTE TANDEM PARAGLIDER WING", price: 22, grantGear: "paraglideGear", desc: "Soar over Interlaken between Lake Thun & Lake Brienz!", stats: { agility: 5, kick: 3 } },
        { id: "meiringen_meringue", name: "🧁 MEIRINGEN MERINGUE MIT DOPPELRAHM (TAKEAWAY +75 HP / +85 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY BERNER OBERLAND DESSERT] Crisp meringue & double cream [U]!", stats: { hp: 75, mp: 85 } },
        { id: "interlaken_lotto", name: "🎰 SWISSLOS 'SWISS LOTTO 6/42'", price: 25, swisslosType: "lotto", desc: "[REPEATABLE] Official Swiss Lotto draw — win up to CHF 3,500!" }
      ]
    },

    munich_brauhaus: {
      id: "munich_brauhaus",
      country: "DE",
      voiceLang: "de-DE",
      voiceGreeting: "Servus und herzlich willkommen im Münchner Hofbräuhaus am Marienplatz!",
      name: "MARIENPLATZ BRAUHAUS & BREZN HALL (MUNICH)",
      theme: "fondue",
      wallColor: "#1e3a8a",
      floorColor: "#785338",
      accentColor: "#38bdf8",
      keeperName: "WIRT SEPP",
      keeperHair: "#92400e",
      keeperApron: "#ffffff",
      keeperShirt: "#2563eb",
      greeting: "Servus in München! Order the ★ Bavarian Cipher Brezn & Weisswurst to intercept the courier to London!",
      buyQuote: "O'zapft is!! Baked inside the Brezn: Big Ueli's London Whitehall Coordinates!",
      poorQuote: "Need CHF 14!",
      dineIn: true,
      items: [
        { id: "munich_brezn", name: "★ WEISSWURST, RIESENBREZN & BAVARIAN CIPHER", price: 14, storyTrigger: "munich_intel", desc: "[MUNICH STORY] Unlocks London MI6 & Paris Eurostar lead + FULL HEAL + 6 STR!", stats: { hp: 999, maxHp: 10, strength: 6, punch: 4 } },
        { id: "apfelschorle", name: "💙 MÜNCHNER SPEZI & MANA BREZN (+55 HP / +75 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] +55 HP & +75 MP [U]", stats: { hp: 55, mp: 75, defense: 2 } }
      ]
    },

    london_pub: {
      id: "london_pub",
      country: "GB",
      voiceLang: "en-GB",
      voiceGreeting: "Good evening, Double-Oh Agent! Welcome to the Westminster MI6 Safe-House in London!",
      name: "THE CROWN & MI6 SAFE-HOUSE PUB (LONDON)",
      theme: "books",
      wallColor: "#450a0a",
      floorColor: "#573b26",
      accentColor: "#fde047",
      keeperName: "MI6 AGENT ARTHUR",
      keeperHair: "#cbd5e1",
      keeperApron: "#1e293b",
      keeperShirt: "#f8fafc",
      greeting: "Jolly good seeing you in London! Order the ★ MI6 Earl Grey & Fish 'n' Chips for an urgent Whitehall flash!",
      buyQuote: "BLIMEY!! Ambassador Keller was just kidnapped — trace the signal to TORONTO & VANCOUVER!",
      poorQuote: "Need CHF 14!",
      dineIn: true,
      items: [
        { id: "london_mi6", name: "★ MI6 EARL GREY, FISH 'N' CHIPS & WHITEHALL FLASH", price: 14, storyTrigger: "london_intel", desc: "[LONDON STORY] Urgent MI6 Kidnapping Dossier + CHF 1,500 Transatlantic Wire!", stats: { hp: 999, maxHp: 10, weapon: 5, defense: 4 } },
        { id: "savile_suit", name: "SAVILE ROW ARMORED BESPOKE TRAINING (+1 LV!)", price: 25, trainingId: "london_mi6_train", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 DEFENSE, +5 PUNCH!", stats: { hp: 999, defense: 6, punch: 5 } }
      ]
    },

    toronto_lab: {
      id: "toronto_lab",
      country: "CA",
      voiceLang: "en-CA",
      voiceGreeting: "Welcome to the CN Tower Quantum Lab in Toronto, Canada, eh!",
      name: "CN TOWER POUTINE & QUANTUM LAB (TORONTO)",
      theme: "lab",
      wallColor: "#450a0a",
      floorColor: "#334155",
      accentColor: "#f87171",
      keeperName: "DR. CHLOE (TORONTO)",
      keeperHair: "#b45309",
      keeperApron: "#dc2626",
      keeperShirt: "#ffffff",
      greeting: "Welcome to Toronto, eh! Fuel up on Poutine, train Quantum AI, & head west to Vancouver Harbour!",
      buyQuote: "Beauty, eh! Now ride VIA Rail 'The Canadian' or walk right to Vancouver!",
      poorQuote: "Need more CHF, buddy!",
      dineIn: true,
      items: [
        { id: "toronto_quantum", name: "TORONTO VECTOR AI TRAINING (+1 SKILL LEVEL!)", price: 24, trainingId: "toronto_ai", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 WILL, +5 KICK!", stats: { hp: 999, will: 6, kick: 5 } },
        { id: "poutine", name: "❤️💙 MAPLE POUTINE & MANA SYRUP (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +8 MAX HP, +8 MAX MP", stats: { hp: 999, mp: 999, maxHp: 8, maxMp: 8 } }
      ]
    },

    vancouver_shop: {
      id: "vancouver_shop",
      country: "CA",
      voiceLang: "en-CA",
      voiceGreeting: "Welcome to Canada Place in Vancouver! Let's decode that Pacific signal, eh!",
      name: "GASTOWN MAPLE & PACIFIC RELAY (VANCOUVER)",
      theme: "spa",
      wallColor: "#14532d",
      floorColor: "#57534e",
      accentColor: "#4ade80",
      keeperName: "INSPECTOR LIAM (RCMP)",
      keeperHair: "#78350f",
      keeperApron: "#dc2626",
      keeperShirt: "#fef08a",
      greeting: "Welcome to Vancouver! Order ★ Cedar-Plank Salmon to decrypt the West Coast uplink to SFO / Silicon Valley!",
      buyQuote: "Signal locked to Silicon Valley! Fly United Airlines south from YVR to SFO!",
      poorQuote: "Need CHF 14!",
      dineIn: true,
      items: [
        { id: "van_salmon", name: "★ VANCOUVER CEDAR SALMON & PACIFIC RELAY DECRYPT", price: 14, storyTrigger: "canada_intel", desc: "[CANADA STORY] Unlocks Silicon Valley AI Summit + CHF 650 Flight Grant!", stats: { hp: 999, maxHp: 10, agility: 5, throw: 5 } },
        { id: "gear_hydro_van", name: "🌊 PACIFIC INLET HYDRO-FLYBOARD", price: 320, grantGear: "hydroflyGear", desc: "SOAR OVER BURRARD INLET & RIVERS ON WATER JETS!", stats: { agility: 6, kick: 5, defense: 3 } },
        { id: "van_swim", name: "ENGLISH BAY COLD-PLUNGE SWIM GEAR", price: 14, grantGear: "swimGear", desc: "Swim in Vancouver's Burrard Inlet!", stats: { agility: 4, defense: 3 } }
      ]
    },

    seoul_shop: {
      id: "seoul_shop",
      country: "KR",
      voiceLang: "ko-KR",
      voiceGreeting: "어서 오세요! 서울 명동 한우 불고기와 사이버 태권도 도장입니다!",
      name: "MYEONGDONG K-BBQ & CYBER TAEKWONDO (SEOUL)",
      theme: "grill",
      wallColor: "#1e1b4b",
      floorColor: "#475569",
      accentColor: "#fb7185",
      keeperName: "AGENT JI-HOON",
      keeperHair: "#090d16",
      keeperApron: "#1d4ed8",
      keeperShirt: "#f8fafc",
      greeting: "안녕하세요! Welcome to Seoul! Order ★ Namsan Hanwoo K-BBQ to decode Big Ueli's semiconductor chip!",
      buyQuote: "대박!! Daebak! Chip traced straight to Singapore's Marina Bay & Zürich ETH!",
      poorQuote: "Need CHF 15!",
      dineIn: true,
      items: [
        { id: "seoul_kbbq", name: "★ NAMSAN HANWOO K-BBQ & CYBER-CHIP (FULL HP & MP!)", price: 15, storyTrigger: "seoul_intel", desc: "[SEOUL STORY] Decodes Namsan Chip + FULL HP & FULL MP + 5 KICK!", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 10, kick: 5 } },
        { id: "seoul_tkd", name: "KUKKIWON MASTER TAEKWONDO (+1 SKILL LEVEL!)", price: 25, trainingId: "seoul_tkd", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 KICK, +12 MAX MP!", stats: { hp: 999, mp: 999, maxMp: 12, kick: 6, agility: 4 } },
        { id: "seoul_ginseng", name: "💙 KOREAN RED GINSENG MANA ELIXIR (FULL MP!)", price: 10, takeaway: true, desc: "[TAKEAWAY] Instant FULL MP & +60 HP [U]!", stats: { hp: 60, mp: 999 } }
      ]
    },

    poly_bar: {
      id: "poly_bar",
      name: "ETH POLYTERRASSE MENSABAR",
      theme: "kiosk",
      wallColor: "#283044",
      floorColor: "#5c677d",
      accentColor: "#fde047",
      keeperName: "PROF. STUDER",
      keeperHair: "#e2e8f0",
      keeperApron: "#1d4ed8",
      keeperShirt: "#f8fafc",
      greeting: "Final stop before Big Ueli!",
      buyQuote: "Go rescue Ambassador Keller!",
      poorQuote: "Short on CHF!",
      dineIn: false,
      items: [
        { id: "eth_train", name: "ETH ROBOTICS COURSE (+1 SKILL LEVEL!)", price: 24, trainingId: "eth_robo", grantLevels: 1, desc: "+1 SKILL LEVEL! +4 PUNCH/KICK/DEF", stats: { hp: 999, mp: 999, punch: 4, kick: 4, defense: 4 } },
        { id: "power_rosti", name: "❤️💙 CHAMPION RÖSTI & MANA POTION (FULL HP & MP!)", price: 15, desc: "FULL HP & FULL MP before fighting Big Ueli!", stats: { hp: 999, mp: 999, strength: 3 } },
        { id: "eth_mana_flask", name: "💙 ARCANE CLARITY FLASK (TAKEAWAY FULL MP!)", price: 12, takeaway: true, desc: "[TAKEAWAY] Press [U] during Big Ueli boss fight for FULL MP + 60 HP!", stats: { hp: 60, mp: 999 } }
      ]
    },

    grossmunster_guild: {
      id: "grossmunster_guild",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi am Grossmünster! Stiig uf de Karlsturm oder gnüss es Zürcher Gschnätzlets!",
      name: "GROSSMÜNSTER KARLSTURM & ZUNFTHAUS (LIMMATQUAI)",
      theme: "grill",
      wallColor: "#4a2c20",
      floorColor: "#78716c",
      accentColor: "#dc2626",
      keeperName: "ZUNFTMEISTER HEINRICH",
      keeperHair: "#d6d3d1",
      keeperApron: "#f8fafc",
      keeperShirt: "#991b1b",
      greeting: "Welcome beneath Grossmünster's twin towers! Climb the 187 Karlsturm steps or feast on Zürcher Geschnetzeltes!",
      buyQuote: "Sackstarch! What a view over the Limmat & Old Town!",
      poorQuote: "Need a few more Francs!",
      dineIn: true,
      items: [
        { id: "karlsturm_climb", name: "KARLSTURM 187-STEP TOWER CLIMB (+1 SKILL LEVEL!)", price: 20, trainingId: "grossmunster_tower", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 AGILITY, +5 KICK!", stats: { hp: 999, agility: 6, kick: 5 } },
        { id: "zuri_geschnetzeltes", name: "❤️💙 ZÜRCHER GESCHNETZELTES & RÖSTI (FULL HP & MP!)", price: 16, desc: "Authentic guildhall veal & Rösti! FULL HP & MP, +8 MAX HP", stats: { hp: 999, mp: 999, maxHp: 8, strength: 3 } },
        { id: "zuri_tirggel", name: "💙 ZÜRI TIRGGEL HONEY BISCUITS (+55 HP / +75 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY] Traditional Zürich honey biscuits [U]!", stats: { hp: 55, mp: 75 } }
      ]
    },

    opernhaus_foyer: {
      id: "opernhaus_foyer",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Willkomme im Opernhuus Züri am Sechselüüteplatz!",
      name: "ZÜRICH OPERNHAUS GALA FOYER & BERNHARD CAFÉ",
      theme: "pastry",
      wallColor: "#450a0a",
      floorColor: "#d6bfa1",
      accentColor: "#facc15",
      keeperName: "MAESTRO LORENZO",
      keeperHair: "#e2e8f0",
      keeperApron: "#fde047",
      keeperShirt: "#1e1b4b",
      greeting: "Bravo! Welcome to Opernhaus Zürich on Sechseläutenplatz! Train stage fencing & high-note mana resonance!",
      buyQuote: "Bravissimo! Standing ovation at Sechseläutenplatz!",
      poorQuote: "Need more CHF for Orchestra tickets!",
      dineIn: true,
      items: [
        { id: "opera_fencing", name: "OPERNHAUS STAGE FENCING & ARIA (+1 SKILL LEVEL!)", price: 22, trainingId: "opernhaus_aria", grantLevels: 1, desc: "+1 SKILL LEVEL! +16 MAX MP, +6 WILL, +4 WEAPON!", stats: { hp: 999, mp: 999, maxMp: 16, will: 6, weapon: 4 } },
        { id: "boogg_champagne", name: "❤️💙 SECHSELÄUTEN BÖÖGG GALA SUPPER (FULL HP & MP!)", price: 17, desc: "FULL HP & FULL MP, +10 MAX MP, +3 AGILITY", stats: { hp: 999, mp: 999, maxMp: 10, agility: 3 } },
        { id: "encore_mana", name: "💙 ENCORE ARIA CHAMPAGNE (TAKEAWAY FULL MP!)", price: 12, takeaway: true, desc: "[TAKEAWAY] Instant FULL MP & +65 HP [U]!", stats: { hp: 65, mp: 999 } }
      ]
    },

    landesmuseum_hall: {
      id: "landesmuseum_hall",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi im Schweizerische Landesmuseum am Platzspitz!",
      name: "LANDESMUSEUM ZÜRICH — SWISS ARMORY & BISTRO",
      theme: "books",
      wallColor: "#334155",
      floorColor: "#785338",
      accentColor: "#38bdf8",
      keeperName: "CURATOR DR. VOGEL",
      keeperHair: "#94a3b8",
      keeperApron: "#dc2626",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to the Swiss National Museum (1898)! Study medieval Swiss halberd mastery or dine in the courtyard!",
      buyQuote: "Eidgenössisch stark! History mastered!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "halberd_tactics", name: "OLD SWISS HALBERD &PIKE TACTICS (+1 SKILL LEVEL!)", price: 21, trainingId: "landesmuseum_armory", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 WEAPON, +5 DEFENSE, +4 STR!", stats: { hp: 999, weapon: 6, defense: 5, strength: 4 } },
        { id: "platzspitz_flamm", name: "❤️💙 PLATZSPITZ FLAMMKUCHEN & CIDER (FULL HP & MP!)", price: 15, desc: "FULL HP & FULL MP, +8 MAX HP, +3 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 8, defense: 3 } },
        { id: "tell_manual", name: "WILLIAM TELL PRECISION MANUAL (+5 THROW, +4 WEAPON)", price: 13, desc: "Permanent +5 THROW & +4 WEAPON mastery!", stats: { throw: 5, weapon: 4 } }
      ]
    },

    eth_honggerberg_lab: {
      id: "eth_honggerberg_lab",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Willkomme uf em ETH Campus Hönggerberg! Bereit für Quante-Forschig?",
      name: "ETH HÖNGGERBERG — QUANTUM LAB & FUSION COFFEE",
      theme: "lab",
      wallColor: "#0f172a",
      floorColor: "#334155",
      accentColor: "#38bdf8",
      keeperName: "PROF. DR. MEIER (HCI)",
      keeperHair: "#cbd5e1",
      keeperApron: "#0284c7",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to ETH Science City Hönggerberg! Calibrate your Quantum Exo-Core or refuel at FUSION Coffee!",
      buyQuote: "Quantum coherence at 100%! Ride the ETH Link shuttle anytime!",
      poorQuote: "Research grant short on CHF!",
      dineIn: false,
      items: [
        { id: "honggerberg_quantum", name: "ETH HÖNGGERBERG QUANTUM EXO-LAB (+1 SKILL LEVEL!)", price: 24, trainingId: "eth_honggerberg", grantLevels: 1, desc: "+1 SKILL LEVEL! +18 MAX MP, +5 PUNCH, +5 STR!", stats: { hp: 999, mp: 999, maxMp: 18, punch: 5, strength: 5 } },
        { id: "fusion_meal", name: "❤️💙 FUSION MENSA & ESPRESSO LAB (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +10 MAX MP, +4 WILL", stats: { hp: 999, mp: 999, maxMp: 10, will: 4 } },
        { id: "elink_espresso", name: "💙 ETH eLINK DOUBLE ESPRESSO (+60 HP / +85 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY] Press [U] for +60 HP & +85 MP!", stats: { hp: 60, mp: 85, agility: 2 } }
      ]
    },

    usz_irchel_clinic: {
      id: "usz_irchel_clinic",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi am USZ und Uni Campus Irchel! Mir stärched dini Regeneration!",
      name: "USZ / UZH IRCHEL — BIOMEDICAL LAB & IRCHELPARK",
      theme: "lab",
      wallColor: "#0c4a6e",
      floorColor: "#475569",
      accentColor: "#2dd4bf",
      keeperName: "DR. MED. WEBER (USZ IRCHEL)",
      keeperHair: "#facc15",
      keeperApron: "#0d9488",
      keeperShirt: "#ffffff",
      greeting: "Welcome to USZ & UZH Campus Irchel! Boost max stamina in our Biomedical Lab or grab a USZ Trauma Medkit!",
      buyQuote: "Vital signs supercharged! Enjoy Irchelpark!",
      poorQuote: "Need more CHF!",
      dineIn: false,
      items: [
        { id: "usz_biomed", name: "USZ IRCHEL BIOMEDICAL CONDITIONING (+1 SKILL LV!)", price: 23, trainingId: "usz_irchel", grantLevels: 1, desc: "+1 SKILL LEVEL! +18 MAX HP, +5 DEFENSE, +5 AGILITY!", stats: { hp: 999, mp: 999, maxHp: 18, defense: 5, agility: 5 } },
        { id: "irchel_bowl", name: "❤️💙 MENSA IRCHEL VITALITY BOWL (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +10 MAX HP, +8 MAX MP", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 8 } },
        { id: "usz_medkit", name: "❤️💙 USZ TRAUMA MEDKIT & SERUM (+95 HP / +95 MP!)", price: 13, takeaway: true, desc: "[TAKEAWAY] Medical-grade +95 HP & +95 MP field kit [U]!", stats: { hp: 95, mp: 95 } }
      ]
    },

    zurich_robotics: {
      id: "zurich_robotics",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi im Zürcher Robotics Startup! Wähl dini Kampf-Roboter-Grössi vo föif tuusig bis hunderttuusig Franke!",
      name: "ZÜRICH ROBOTICS STARTUP — TECHNOPARK & OERLIKON MECH HANGAR",
      theme: "robotics",
      wallColor: "#0b1329",
      floorColor: "#334155",
      accentColor: "#38bdf8",
      keeperName: "FOUNDER DR. LUKAS (ZÜRICH ROBOTICS)",
      keeperHair: "#38bdf8",
      keeperApron: "#dc2626",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to Zürich Robotics! Choose from 4 Robot sizes (CHF 5k–100k)! Press [F] outside anytime to Enter/Exit — enemies hit ONLY Robot HP while you cast skills with your MP!",
      buyQuote: "🤖 SWISS EXO-MECH DEPLOYED! Press [F] outside anytime to Exit or Re-Enter your Robot!",
      poorQuote: "Swiss Combat Robotics cost CHF 5,000 to CHF 100,000! Complete missions, cantons, or try EuroMillions!",
      dineIn: false,
      items: [
        { id: "mech_mk1", robotModel: "mk1", robotScale: 1.20, robotHp: 450, name: "🤖 'LIMMAT-SCOUT S1' ROBOT (SIZE M • 450 HP)", price: 5000, desc: "[SIZE M • CHF 5k] 1.20x tall bipedal Swiss mech (450 Robot HP, +40% dmg)! Press [F] to Enter/Exit!", stats: {} },
        { id: "mech_mk2", robotModel: "mk2", robotScale: 1.38, robotHp: 1000, name: "🤖 'OERLIKON-VANGUARD M2' ROBOT (SIZE L • 1,000 HP)", price: 10000, desc: "[SIZE L • CHF 10k] 1.38x tall heavy assault mech (1,000 Robot HP, +65% smash & twin pods)!", stats: {} },
        { id: "mech_mk3", robotModel: "mk3", robotScale: 1.56, robotHp: 2600, name: "🤖 'TECHNOPARK-GOLIATH H3' TITAN (SIZE XL • 2,600 HP)", price: 35000, desc: "[SIZE XL • CHF 35k] 1.56x towering siege mech (2,600 Robot HP, +95% dmg & reactor wings)!", stats: {} },
        { id: "mech_mk4", robotModel: "mk4", robotScale: 1.76, robotHp: 6500, name: "🤖 'HELVETIA-COLOSSUS X100' MEGA MECH (SIZE XXL • 6,500 HP!)", price: 100000, desc: "[SIZE XXL • CHF 100k] 1.76x colossal Swiss sovereign titan (6,500 Robot HP, +140% smash & quad cannons)!", stats: {} },
        { id: "mech_mana_cell", name: "💙 SWISS SOLID-STATE MANA CELL (TAKEAWAY FULL MP!)", price: 15, takeaway: true, desc: "[TAKEAWAY] Press [U] inside or outside the robot for instant FULL MP!", stats: { mp: 999 } }
      ]
    },

    zurich_drones: {
      id: "zurich_drones",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Willkomme im Zürcher Drohne-Labor! Eusi autonome Kampf-Drohne hälfed dir d'Gegner z'besiege!",
      name: "ZÜRICH AUTONOMOUS DRONE SHOP — ETH SPIN-OFF AERIAL SYSTEMS",
      theme: "drones",
      wallColor: "#0c192c",
      floorColor: "#334155",
      accentColor: "#4ade80",
      keeperName: "CEO DR. ELENA (ZÜRICH DRONES)",
      keeperHair: "#facc15",
      keeperApron: "#0284c7",
      keeperShirt: "#f8fafc",
      greeting: "Cheaper than giant Robots (CHF 1k–3k)! Buy up to 3 autonomous Zürich Combat Drones that hover beside you & automatically shoot enemies!",
      buyQuote: "🚁 AUTONOMOUS COMBAT DRONE LAUNCHED! Hovering overhead to help eliminate enemies!",
      poorQuote: "Combat Drones cost CHF 1,000 (Weak) to CHF 3,000 (Strong)!",
      dineIn: false,
      items: [
        { id: "drone_weak", droneTier: "weak", name: "🚁 'LIMMAT-BEE MK-I' LIGHT SCOUT DRONE (WEAK)", price: 1000, desc: "[WEAK • CHF 1,000] Compact 4-rotor quadcopter firing light pulse darts (150 shots) at nearby enemies!", stats: {} },
        { id: "drone_med", droneTier: "medium", name: "🚁 'GLATTAL-FALCON MK-II' TACTICAL HEX-DRONE (MEDIUM)", price: 2000, desc: "[MEDIUM • CHF 2,000] Fast 6-rotor hexacopter firing twin plasma bolts (220 volleys) with high power!", stats: {} },
        { id: "drone_strong", droneTier: "strong", name: "🚁 'ALPINE-VALKYRIE MK-III' HEAVY GUNSHIP DRONE (STRONG!)", price: 3000, desc: "[STRONG • CHF 3,000] Armored 8-rotor gunship firing twin lasers & AoE micro-missiles (300 volleys)!", stats: {} },
        { id: "drone_ai_train", name: "AUTONOMOUS SWARM TARGETING LAB (+1 SKILL LEVEL!)", price: 24, trainingId: "zh_drone_ai", grantLevels: 1, desc: "+1 SKILL LEVEL! +16 MAX MP, +5 AGILITY, +5 THROW!", stats: { mp: 999, maxMp: 16, agility: 5, throw: 5 } }
      ]
    },

    limmat_hydro_shop: {
      id: "limmat_hydro_shop",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi am Fluss! Schnall dir s'Hydro-Flyboard a und flüüg über d'Limmat und de Rhy!",
      name: "RIVER HYDROFLIGHT & JETBOARD WATERSPORTS DOCK",
      theme: "spa",
      wallColor: "#0c4a6e",
      floorColor: "#38bdf8",
      accentColor: "#fde047",
      keeperName: "HYDRO-PRO JANICK",
      keeperHair: "#fde047",
      keeperApron: "#06b6d4",
      keeperShirt: "#ffffff",
      greeting: "Watch those Enemy Hydroflyers soaring over the river! Buy a Turbo Hydro-Flyboard here to fly over rivers & lakes on twin water jets!",
      buyQuote: "🌊 HYDRO-FLYBOARD EQUIPPED! Step into any River or Lake to soar on twin water jets ([Space] to surge higher)!",
      poorQuote: "Hydro-Flyboard Jetpack is CHF 320 (or Basic Swimsuit CHF 14)!",
      dineIn: false,
      items: [
        { id: "gear_hydro_river", name: "🌊 SWISS TURBO HYDRO-FLYBOARD & WATER-JETPACK", price: 320, grantGear: "hydroflyGear", desc: "[HYDROFLYING] Soar above Rivers & Lakes on roaring twin water jets! Includes Swim access!", stats: { agility: 6, kick: 5, defense: 3 } },
        { id: "gear_swim_river", name: "FLUSSBAD NEOPRENE SWIMSUIT & GOGGLES", price: 14, grantGear: "swimGear", desc: "Basic river & lake swimming gear!", stats: { agility: 3, defense: 2 } },
        { id: "limmat_egli", name: "🐟 LIMMATQUAI EGLI-KNUSPERLI & RÖSTI (FULL HP & MP!)", price: 14, desc: "[SWISS RIVER CLASSIC] Crispy perch fillets & golden Rösti! FULL HP & FULL MP!", stats: { hp: 999, mp: 999, maxHp: 8, maxMp: 8 } },
        { id: "river_spray_mana", name: "🌭 FLUSSBAD CERVELAT & RIVELLA (TAKEAWAY +70 HP / +85 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY SWISS SNACK] Press [U] for +70 HP & +85 MP!", stats: { hp: 70, mp: 85 } }
      ]
    },

    canton_hall: {
      id: "canton_hall",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi mitenand! Willkomme i eusem Eidgenössische Kantons-Rathuus!",
      name: "KANTONS-RATHAUS & EIDGENÖSSISCHE STUBE",
      theme: "pastry",
      wallColor: "#3b1d1d",
      floorColor: "#8b5a2b",
      accentColor: "#facc15",
      keeperName: "CANTONAL ENVOY",
      keeperHair: "#e2e8f0",
      keeperApron: "#dc2626",
      keeperShirt: "#1e293b",
      greeting: "Welcome to our Cantonal Guildhall! Stamp your 26-Canton Seal or feast on Swiss Fondue, Raclette, Rösti & Capuns (HP & MP)!",
      buyQuote: "Für d'Eidgenosseschaft! En Guete & Canton Seal verified!",
      poorQuote: "Need a few more CHF!",
      dineIn: true,
      items: [
        { id: "canton_seal_dispatch", cantonMissionItem: true, name: "★ SECURE CANTON CONFEDERATION DISPATCH (CANTON MISSION!)", price: 10, desc: "Completes this Swiss Canton's Mission (+CHF 135 Bounty if new!) + FULL HP & MP!", stats: { hp: 999, mp: 999, strength: 2, defense: 2 } },
        { id: "canton_fondue", name: "🫕 SWISS CANTONAL FONDUE & GOLD-RÖSTI (FULL HP & MP!)", price: 14, desc: "[SWISS CLASSIC] FULL HP & FULL MP, +10 MAX HP, +8 MAX MP!", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 8 } },
        { id: "canton_raclette", name: "🧀 WALLISER RACLETTE & BÜNDNERFLEISCH PLATTER (FULL HP & MP!)", price: 15, desc: "[SWISS CLASSIC] Melted Raclette & air-dried Alpine beef! FULL HP & MP, +4 STR/DEF!", stats: { hp: 999, mp: 999, strength: 4, defense: 4 } },
        { id: "canton_watch_pilot", name: "⌚ SWISS HOROLOGY AVIATOR CHRONO (+28% MOVE SPEED!)", price: 290, grantWatch: "pilot_schaffhausen", desc: "[SWISS WATCH] Precision Watch-Valley chronometer! Wear to move +28% faster ([Y] switch)!", stats: { agility: 6, defense: 3 } },
        { id: "canton_biberli", name: "🍲 BÜNDNER CAPUNS & APPENZELLER BIBERLI (TAKEAWAY +85 HP / +85 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY SWISS DISH] Swiss chard rolls & spiced Biberli [U] (+85 HP & +85 MP)!", stats: { hp: 85, mp: 85 } }
      ]
    },

    swiss_watch_boutique: {
      id: "swiss_watch_boutique",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi und Bienvenue! Willkomme i eusere Schweizer Uhren-Manufaktur! Jede Uhr macht dich schneller!",
      name: "CHRONOMETRIE HELVETIA — SWISS WATCHES & CHAMPIONS SALON",
      theme: "lab",
      wallColor: "#271b12",
      floorColor: "#785338",
      accentColor: "#facc15",
      keeperName: "MAÎTRE HORLOGER BREGUET",
      keeperHair: "#e2e8f0",
      keeperApron: "#78350f",
      keeperShirt: "#fefce8",
      greeting: "Welcome to Swiss Haute Horlogerie! Wear a Swiss Watch on your wrist to move up to +38% faster ([Y] to switch/toggle)!",
      buyQuote: "Strapped onto your wrist! Feel Swiss chronometer speed!",
      poorQuote: "Earn more CHF or meet Roger Federer in Basel for a FREE Champion Watch!",
      dineIn: true,
      items: [
        { id: "boutique_sbb", name: "⌚ SBB RAILWAY CHRONOGRAPH (+14% MOVE SPEED!)", price: 65, grantWatch: "sbb_mondaine", desc: "[SWISS WATCH] Iconic white dial & red seconds paddle! +14% Move Speed & +2 AGI!", stats: { agility: 2 } },
        { id: "boutique_federer", name: "⌚ BASEL CHAMPION PERPETUAL (+20% MOVE SPEED!)", price: 160, grantWatch: "federer_chrono", desc: "[SWISS WATCH] 18k gold & emerald championship chronometer! +20% Move Speed & +4 AGI!", stats: { agility: 4, punch: 2 } },
        { id: "boutique_pilot", name: "⌚ SCHAFFHAUSEN AVIATOR CHRONO (+28% MOVE SPEED!)", price: 290, grantWatch: "pilot_schaffhausen", desc: "[SWISS WATCH] Midnight-blue titanium pilot's chronograph! +28% Move Speed & +6 AGI!", stats: { agility: 6, defense: 3 } },
        { id: "boutique_tourbillon", name: "⌚ GENEVA ROYAL TOURBILLON (+38% MOVE SPEED!!)", price: 580, grantWatch: "geneva_tourbillon", desc: "[ULTIMATE SWISS WATCH] Rose-gold flying tourbillon! +38% Move Speed, +9 AGI & +5 WILL!", stats: { agility: 9, will: 5 } },
        { id: "federer_salon_briefing", name: "🎾 ★ ROGER FEDERER'S CHAMPIONSHIP ESPRESSO & GRAND SLAM BRIEFING", price: 12, storyTrigger: "federer_blessing", desc: "[FEDERER MISSION] Unlocks Federer's Blessing (+CHF 520, +1 LV & FREE Champion Watch!) + FULL HP & MP!", stats: { hp: 999, mp: 999, agility: 4, punch: 3 } },
        { id: "horology_pralines", name: "🍫 SWISS HAUTE HORLOGERIE PRALINÉS & RIVELLA (TAKEAWAY +70 HP / +85 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY SWISS TREAT] Press [U] anytime (+70 HP & +85 MP)!", stats: { hp: 70, mp: 85, will: 2 } }
      ]
    },

    swiss_forest_lodge: {
      id: "swiss_forest_lodge",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi im Schweizer Wald! Pass uf vor em Tatzelwurm, de Luchs und de Berggeister!",
      name: "SWISS FORSTHAUS — WOODLAND HERBALIST & FOLKLORE WARD",
      theme: "fondue",
      wallColor: "#14532d",
      floorColor: "#573b26",
      accentColor: "#4ade80",
      keeperName: "FÖRSTER KASPAR",
      keeperHair: "#cbd5e1",
      keeperApron: "#166534",
      keeperShirt: "#fef08a",
      greeting: "Beware the aggressive Lynx, Tatzelwurm wyrms & Sennentuntschi forest ghosts! Stock up on Alpine Pine Elixirs!",
      buyQuote: "Waidmannsheil! Your spirit & blades burn bright against forest beasts & ghosts!",
      poorQuote: "Need a few more CHF!",
      dineIn: true,
      items: [
        { id: "forest_ranger_train", name: "SWISS SAGENPFAD & BEAST-SLAYER LORE (+1 SKILL LV!)", price: 22, trainingId: "swiss_forest_lore", grantLevels: 1, desc: "+1 SKILL LEVEL! +14 MAX HP, +14 MAX MP, +5 AGILITY, +5 WILL!", stats: { hp: 999, mp: 999, maxHp: 14, maxMp: 14, agility: 5, will: 5 } },
        { id: "forest_chanterelle", name: "❤️💙 WILD CHANTERELLE RÖSTI & PINE TEA (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +4 DEFENSE, +4 STRENGTH", stats: { hp: 999, mp: 999, defense: 4, strength: 4 } },
        { id: "forest_tonic", name: "💚 ARVEN-PINE GHOST-WARD ELIXIR (TAKEAWAY FULL MP + 80 HP!)", price: 12, takeaway: true, desc: "[TAKEAWAY] Press [U] in deep forests for FULL MP & +80 HP!", stats: { hp: 80, mp: 999 } }
      ]
    },

    heididorf_hut: {
      id: "heididorf_hut",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi mitenand! Willkomme bim Alpöhi und bi de Heidi im Heididorf Maienfeld!",
      name: "ALM-ÖHI'S ALPINE HUT & HEIDI'S DAIRY (MAIENFELD GR)",
      theme: "fondue",
      wallColor: "#5c3a21",
      floorColor: "#785338",
      accentColor: "#fde047",
      keeperName: "ALM-ÖHI & PETER",
      keeperHair: "#f8fafc",
      keeperApron: "#dc2626",
      keeperShirt: "#d6d3d1",
      greeting: "Willkomme on Heidi's Alp above Maienfeld! Taste Alm-Öhi's fire-toasted Alpine cheese & receive Heidi's Edelweiss Map!",
      buyQuote: "Vergelt's Gott! Heidi & Alm-Öhi blessed your mission with +CHF 480 & Alpine strength!",
      poorQuote: "Only CHF 12 for fresh Alpine goat milk & cheese!",
      dineIn: true,
      items: [
        { id: "heidi_edelweiss_meal", name: "★ HEIDI & ALM-ÖHI'S TOASTED ALPINE CHEESE & EDELWEISS MAP", price: 12, storyTrigger: "heidi_blessing", desc: "[HEIDI MISSION] Unlocks Heidi's Edelweiss Blessing (+CHF 480 & +1 LV if first time!) + FULL HP & MP!", stats: { hp: 999, mp: 999, maxHp: 14, maxMp: 14, will: 5, agility: 4 } },
        { id: "schwanli_milk", name: "🐐 SCHWÄNLI'S FRESH GOAT MILK & HONEY (TAKEAWAY +90 HP / +90 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY] Heidi's fresh Alpine goat milk flask [U]!", stats: { hp: 90, mp: 90 } }
      ]
    }
  };

  // --- 33 ZONES (IDs 0..32) ---
  const ZONES = [
    // 0..5: CORE ZÜRICH
    {
      id: 0, city: "ZÜRICH", name: "ZÜRICH HB (HAUPTBAHNHOF & DRONE HUB)", shortName: "ZÜRICH HB",
      subtitle: "🚁 Zürich Drone Shop! • SBB, SZU S10 (Uetliberg), Tram 4/6/10/11 • Walk Left to Landesmuseum!",
      width: 2650, theme: "hb", kmPos: [0, 0], isSBBHub: true, isZHMainStation: true, hasTGV: true, walkLeft: 42, walkRight: 1,
      localTram: true, localBus: true, skyTop: "#1e3a8a", skyBottom: "#60a5fa", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [
        { x: 900, shopId: "sbb_center", label: "SBB & FOXTRAIL START DESK", awning: "#dc2626" },
        { x: 1390, shopId: "zurich_drones", label: "🚁 ZÜRICH DRONE SHOP", awning: "#0284c7" }
      ],
      transitStops: [{ x: 460, mode: "sbb", label: "SBB / SZU S10 / TGV" }, { x: 1850, mode: "tram", label: "BAHNHOFPLATZ TRAM 4/6/10/11 & ETH LINK" }],
      props: [{ type: "sbb_clock", x: 670 }, { type: "flag", x: 1640 }],
      initialWeapons: [{ type: "toblerone", x: 740, z: 560 }], gangTypes: ["rowdy", "rowdy"]
    },
    {
      id: 1, city: "ZÜRICH", name: "ZÜRICH — BAHNHOFSTRASSE & PARADEPLATZ", shortName: "BAHNHOFSTRASSE",
      subtitle: "⌚ Swiss Watch Boutique (+Speed!) • Sprüngli & Orell Füssli • Walk Right to Grossmünster!",
      width: 2700, theme: "bahnhof", kmPos: [0.2, 1.4], walkLeft: 0, walkRight: 40, hasStreetTram: true, tramColor: "#005bbb", tramLabel: "11 OERLIKON", localTram: true,
      skyTop: "#2563eb", skyBottom: "#93c5fd", groundTop: "#9ca3af", groundBottom: "#6b7280", music: "street",
      doors: [
        { x: 620, shopId: "sprungli", label: "CONFISERIE SPRÜNGLI", awning: "#881337" },
        { x: 1415, shopId: "swiss_watch_boutique", label: "⌚ SWISS WATCH BOUTIQUE", awning: "#b45309" },
        { x: 1740, shopId: "orell", label: "ORELL FÜSSLI BOOKS", awning: "#0f766e" }
      ],
      transitStops: [{ x: 1120, mode: "tram", label: "PARADEPLATZ TRAM 6/11" }],
      props: [{ type: "tree", x: 340 }, { type: "clock", x: 900 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "suit", "biker"]
    },
    {
      id: 2, city: "ZÜRICH", name: "ZÜRICH — GOOGLE CAMPUS & DRONE LAB (EUROPAALLEE)", shortName: "GOOGLE ZÜRICH",
      subtitle: "🚁 Autonomous Drone Shop & Google Training! • Walk Left to Technopark, Right to Landesmuseum",
      width: 2250, theme: "google", kmPos: [-1.2, 0.4], walkLeft: 18, walkRight: 42, localBus: true,
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [
        { x: 830, shopId: "google_zh", label: "GOOGLE ZÜRICH TRAINING", awning: "#16a34a" },
        { x: 1330, shopId: "zurich_drones", label: "🚁 EUROPAALLEE DRONE SHOP", awning: "#0284c7" }
      ],
      transitStops: [{ x: 1800, mode: "bus", label: "KANONENGASSE BUS 31" }],
      props: [{ type: "tree", x: 480 }, { type: "fountain", x: 1580 }],
      initialWeapons: [{ type: "crate", x: 640, z: 590 }], gangTypes: ["biker", "suit"]
    },
    {
      id: 3, city: "ZÜRICH", name: "ZÜRICH — BÜRKLIPLATZ & LAKE ZURICH", shortName: "LAKE ZURICH",
      subtitle: "🌊 Hydroflying & Swimmable Lake! • Walk Left to Opernhaus • ZSG Ship & Tram 11",
      width: 2700, theme: "lake", kmPos: [0.5, 2.5], walkLeft: 41, walkRight: 5, localTram: true, localShip: true, hasSwimmableLake: true, waterZStart: 536,
      skyTop: "#0369a1", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1320, shopId: "zh_badi", label: "🌊 SEEBAD & HYDROFLY SHOP", awning: "#0284c7" }],
      transitStops: [{ x: 660, mode: "ship", label: "ZÜRICHSEE SHIP PIER" }, { x: 1800, mode: "tram", label: "BÜRKLIPLATZ TRAM 11" }],
      props: [{ type: "flag", x: 400 }, { type: "tree", x: 980 }],
      initialWeapons: [{ type: "cowbell", x: 920, z: 545 }], gangTypes: ["suit", "punk"], waterEnemyCount: 3
    },
    {
      id: 4, city: "ZÜRICH", name: "ZÜRICH AIRPORT (FLUGHAFEN ZRH)", shortName: "ZÜRICH AIRPORT",
      subtitle: "SBB S2/S16 & Glattalbahn Tram 10 via Oerlikon • Int'l Flights!",
      width: 2300, theme: "airport", airportCode: "ZRH", isIntlAirport: true, kmPos: [2.0, -11.0], isSBBHub: true, isZHSBahn: true, localTram: true, localBus: true,
      skyTop: "#0f172a", skyBottom: "#7dd3fc", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [{ x: 920, shopId: "duty_free", label: "ZRH DUTY FREE & GATES", awning: "#dc2626" }],
      transitStops: [{ x: 420, mode: "flight", label: "INT'L FLIGHTS (UNITED / SWISS)" }, { x: 1540, mode: "sbb", label: "ZRH SBB S16 & TRAM 10" }],
      props: [{ type: "sbb_clock", x: 660 }, { type: "flag", x: 1240 }],
      initialWeapons: [{ type: "crate", x: 1160, z: 590 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 5, city: "ZÜRICH", name: "ZÜRICH — ETH POLYTERRASSE (FINALE)", shortName: "ETH POLYTERRASSE",
      subtitle: "Tram 6 to HB & Zoo • Showdown vs. Lv.6 BIG UELI!",
      width: 2200, theme: "poly", kmPos: [1.2, 0.8], walkLeft: 3, walkRight: 29, localTram: true, localBus: true,
      skyTop: "#311042", skyBottom: "#f97316", groundTop: "#a8a29e", groundBottom: "#78716c", music: "boss",
      doors: [{ x: 520, shopId: "poly_bar", label: "ETH ROBOTICS & MENSABAR", awning: "#1d4ed8" }],
      transitStops: [{ x: 900, mode: "tram", label: "ETH / UNISPITAL TRAM 6" }],
      props: [{ type: "lantern", x: 720 }, { type: "flag", x: 1180 }],
      initialWeapons: [{ type: "cowbell", x: 1120, z: 600 }, { type: "crate", x: 1650, z: 635 }],
      gangTypes: ["punk", "suit"], hasBoss: true
    },

    // 6..17: LUZERN, ALPS, BASEL, GENÈVE, LUGANO
    {
      id: 6, city: "LUZERN", name: "LUZERN — BAHNHOF & KAPELLBRÜCKE", shortName: "LUZERN HB",
      subtitle: "SBB IR70 (via Thalwil & Zug) • VBL Bus 1 to Kriens",
      width: 2150, theme: "luzern", kmPos: [-8, 48], isSBBHub: true, localBus: true, walkLeft: null, walkRight: 7,
      skyTop: "#1e40af", skyBottom: "#93c5fd", groundTop: "#a89f91", groundBottom: "#78716c", music: "street",
      doors: [{ x: 960, shopId: "sprungli", label: "CONFISERIE LUZERN", awning: "#991b1b" }],
      transitStops: [{ x: 430, mode: "sbb", label: "LUZERN SBB BAHNHOF" }, { x: 1520, mode: "bus", label: "VBL BUS 1 TO KRIENS" }],
      props: [{ type: "flag", x: 700 }], initialWeapons: [{ type: "cowbell", x: 820, z: 580 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 7, city: "LUZERN", name: "LUZERN — KRIENS GONDOLA BASE", shortName: "KRIENS BASE",
      subtitle: "Buy Skis • Board Gondola to Ski Peak OR Paraglide Cliff!",
      width: 2200, theme: "luzern", kmPos: [-11, 51], localBus: true, walkLeft: 6, walkRight: null,
      skyTop: "#1d4ed8", skyBottom: "#bae6fd", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [{ x: 820, shopId: "luzern_ski_shop", label: "ALPEN-SPORT SKI SHOP", awning: "#1d4ed8" }],
      transitStops: [
        { x: 360, mode: "bus", label: "VBL BUS 1" },
        { x: 1380, mode: "gondola", label: "GONDOLA TO 3,020M SKI PEAK", directTargetZone: 8 },
        { x: 1820, mode: "gondola", label: "GONDOLA TO PARAGLIDE CLIFF", directTargetZone: 9 }
      ],
      props: [{ type: "pine", x: 1120 }], initialWeapons: [{ type: "skipole", x: 1020, z: 585 }], gangTypes: ["rowdy", "punk"]
    },
    {
      id: 8, city: "SWISS ALPS", name: "MOUNT TITLIS SKI PEAK (3,020M)", shortName: "3,020M SKI PEAK",
      subtitle: "Car-Free Snow Peak! Ski Enforcers (Lv.3) • Gondola or 🚁 Rega 1414 to Cities!",
      width: 2450, theme: "alps", isSkiZone: true, isMountainZone: true, carFree: true, kmPos: [-12, 68],
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#f8fafc", groundBottom: "#dbeafe", music: "alps",
      doors: [{ x: 640, shopId: "summit_hutte", label: "GIPFEL-HÜTTE SKI RENTAL", awning: "#b91c1c" }],
      transitStops: [
        { x: 300, mode: "gondola", label: "GONDOLA TO LUZERN", directTargetZone: 7 },
        { x: 1420, mode: "rega", label: "🚁 REGA HELIPAD 1414 (TO CITIES)" },
        { x: 2140, mode: "gondola", label: "LIFT TO PARAGLIDE CLIFF", directTargetZone: 9 }
      ],
      skiRamps: [{ x: 1060, z: 585 }, { x: 1740, z: 610 }],
      props: [{ type: "pine", x: 470 }], initialWeapons: [{ type: "skipole", x: 860, z: 575 }], gangTypes: ["skier", "skier"]
    },
    {
      id: 9, city: "SWISS ALPS", name: "FIRST CLIFF PARAGLIDING ARENA (2,450M)", shortName: "PARAGLIDE CLIFF",
      subtitle: "Buy Paraglider Wing to Soar • Gondola or 🚁 Rega 1414 to Cities!",
      width: 2450, theme: "paraglide", isParaglideZone: true, isMountainZone: true, cliffLaunchX: 740, carFree: true, kmPos: [-25, 78],
      skyTop: "#0c4a6e", skyBottom: "#7dd3fc", groundTop: "#15803d", groundBottom: "#166534", music: "alps",
      doors: [{ x: 490, shopId: "para_shop", label: "PARAGLIDER WING SHOP", awning: "#0284c7" }],
      transitStops: [
        { x: 210, mode: "gondola", label: "GONDOLA TO LUZERN", directTargetZone: 7 },
        { x: 645, mode: "rega", label: "🚁 REGA HELIPAD 1414 (TO CITIES)" }
      ],
      props: [{ type: "flag", x: 680 }], initialWeapons: [], gangTypes: ["paraglider", "paraglider"]
    },
    {
      id: 10, city: "BASEL", name: "BASEL SBB, ROGER FEDERER COURT & RHINE RIVER", shortName: "BASEL (FEDERER)",
      subtitle: "🎾 Meet ROGER FEDERER [E]! • ⌚ Swiss Watch Salon • 🌊 Rhine Hydroflying • SBB IC3",
      width: 2700, theme: "basel", kmPos: [-74, -44], isSBBHub: true, hasTGV: true, hasStreetTram: true, tramColor: "#16a34a", tramLabel: "8 ROCHE", localTram: true, localBus: true, hasSwimmableLake: true, isRiver: true, waterZStart: 536, walkLeft: null, walkRight: 11,
      skyTop: "#312e81", skyBottom: "#fda4af", groundTop: "#9ca3af", groundBottom: "#6b7280", music: "street",
      doors: [
        { x: 820, shopId: "sbb_center", label: "BASEL SBB KIOSK", awning: "#16a34a" },
        { x: 1390, shopId: "limmat_hydro_shop", label: "🌊 RHINE HYDROFLY DOCK", awning: "#0284c7" },
        { x: 1630, shopId: "swiss_watch_boutique", label: "⌚ BASEL WATCH & FEDERER SALON", awning: "#b45309" }
      ],
      transitStops: [{ x: 410, mode: "sbb", label: "BASEL SBB / TGV" }, { x: 1920, mode: "tram", label: "BVB GREEN TRAM 8" }],
      props: [{ type: "fountain", x: 620 }], initialWeapons: [{ type: "crate", x: 720, z: 560 }], gangTypes: ["biker", "punk", "moto_captain"], waterEnemyCount: 3
    },
    {
      id: 11, city: "BASEL", name: "BASEL — ROCHE INNOVATION TOWERS", shortName: "ROCHE BASEL",
      subtitle: "Train +1 Skill Level at Roche Biotech Lab!",
      width: 2150, theme: "roche", kmPos: [-72, -46], localTram: true, walkLeft: 10, walkRight: null,
      skyTop: "#0f172a", skyBottom: "#93c5fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "roche_basel", label: "ROCHE BIOTECH TRAINING", awning: "#0284c7" }],
      transitStops: [{ x: 460, mode: "tram", label: "ROCHE BVB TRAM 8" }],
      props: [{ type: "flag", x: 740 }], initialWeapons: [{ type: "cowbell", x: 1320, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 12, city: "BASEL", name: "EUROAIRPORT BASEL (BSL)", shortName: "BASEL AIRPORT",
      subtitle: "BVB Bus 50 from Basel SBB • International Flights!",
      width: 2200, theme: "airport", airportCode: "BSL", isIntlAirport: true, kmPos: [-80, -50], localBus: true,
      skyTop: "#1e1b4b", skyBottom: "#93c5fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [{ x: 880, shopId: "duty_free", label: "BSL DUTY FREE", awning: "#16a34a" }],
      transitStops: [{ x: 420, mode: "flight", label: "BSL FLIGHTS & BUS 50" }, { x: 1480, mode: "taxi", label: "BSL TAXI & MOBILITY" }],
      props: [{ type: "sbb_clock", x: 640 }], initialWeapons: [{ type: "crate", x: 1120, z: 590 }], gangTypes: ["punk", "suit"]
    },
    {
      id: 13, city: "GENÈVE", name: "GENÈVE CORNAVIN, HAUTE HORLOGERIE & JET D'EAU", shortName: "GENÈVE JET D'EAU",
      subtitle: "⌚ Geneva Luxury Tourbillon Watches! • SBB IC1 • TPG Tram 18 to CERN",
      width: 2700, theme: "geneva", kmPos: [-224, 152], isSBBHub: true, hasTGV: true, hasStreetTram: true, tramColor: "#ea580c", tramLabel: "18 CERN", localTram: true, localBus: true, hasSwimmableLake: true, waterZStart: 536, walkLeft: null, walkRight: 14,
      skyTop: "#0284c7", skyBottom: "#e0f2fe", groundTop: "#e2e8f0", groundBottom: "#cbd5e1", music: "street",
      doors: [
        { x: 860, shopId: "swiss_watch_boutique", label: "⌚ GENÈVE HAUTE HORLOGERIE", awning: "#b45309" },
        { x: 1210, shopId: "geneva_shop", label: "BAINS DES PÂQUIS SWIM", awning: "#1d4ed8" }
      ],
      transitStops: [{ x: 430, mode: "sbb", label: "GENÈVE CORNAVIN SBB" }, { x: 1660, mode: "tram", label: "TPG TRAM 18 TO CERN" }],
      props: [{ type: "flag", x: 680 }], initialWeapons: [{ type: "toblerone", x: 1020, z: 545 }], gangTypes: ["biker", "suit", "moto_captain"], waterEnemyCount: 2
    },
    {
      id: 14, city: "GENÈVE", name: "GENÈVE — CERN (LARGE HADRON COLLIDER)", shortName: "CERN MEYRIN",
      subtitle: "Train +2 Skill Levels at CERN Collider!",
      width: 2150, theme: "cern", kmPos: [-232, 149], localTram: true, walkLeft: 13, walkRight: null,
      skyTop: "#090d16", skyBottom: "#1d4ed8", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [{ x: 1020, shopId: "cern_lab", label: "CERN LHC TRAINING LAB", awning: "#eab308" }],
      transitStops: [{ x: 460, mode: "tram", label: "CERN TPG TRAM 18" }],
      props: [{ type: "flag", x: 740 }], initialWeapons: [{ type: "skipole", x: 1320, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 15, city: "GENÈVE", name: "GENÈVE AÉROPORT (GVA)", shortName: "GENEVA AIRPORT",
      subtitle: "International Flights & SBB / TPG Bus 5!",
      width: 2200, theme: "airport", airportCode: "GVA", isIntlAirport: true, kmPos: [-228, 147], isSBBHub: true, localBus: true,
      skyTop: "#0f172a", skyBottom: "#60a5fa", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [{ x: 880, shopId: "duty_free", label: "GVA DUTY FREE", awning: "#ea580c" }],
      transitStops: [{ x: 420, mode: "flight", label: "GVA INT'L FLIGHTS & SBB" }, { x: 1480, mode: "taxi", label: "GVA TAXI & MOBILITY" }],
      props: [{ type: "sbb_clock", x: 640 }], initialWeapons: [{ type: "crate", x: 1120, z: 590 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 16, city: "LUGANO", name: "LUGANO STAZIONE & CSCS LAB", shortName: "LUGANO STAZIONE",
      subtitle: "SBB IC2 Gotthard Tunnel • Train +1 Lv at CSCS!",
      width: 2150, theme: "lugano_staz", kmPos: [28, 198], isSBBHub: true, localBus: true, walkLeft: null, walkRight: 17,
      skyTop: "#0f766e", skyBottom: "#67e8f9", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "cscs_lugano", label: "CSCS SUPERCOMPUTER LAB", awning: "#0d9488" }],
      transitStops: [{ x: 430, mode: "sbb", label: "LUGANO SBB GIRUNO" }, { x: 1580, mode: "bus", label: "TPL BUS 2" }],
      props: [{ type: "palm", x: 740 }], initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 17, city: "LUGANO", name: "LUGANO — PARCO CIANI & LAGO", shortName: "LAKE LUGANO",
      subtitle: "Palm Promenade & Swimmable Lake Lugano!",
      width: 2650, theme: "lugano", kmPos: [29, 200.5], localBus: true, hasSwimmableLake: true, waterZStart: 536, walkLeft: 16, walkRight: null,
      skyTop: "#0d9488", skyBottom: "#fde68a", groundTop: "#d6ccc2", groundBottom: "#a89f91", music: "street",
      doors: [{ x: 1140, shopId: "lugano_lido", label: "GROTTO & LIDO SWIM", awning: "#15803d" }],
      transitStops: [{ x: 460, mode: "bus", label: "TPL BUS 2" }],
      props: [{ type: "palm", x: 760 }, { type: "palm", x: 1520 }],
      initialWeapons: [{ type: "cowbell", x: 880, z: 545 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },

    // 18..20: PRIME TOWER ZÜRICH (HARDBRÜCKE)
    {
      id: 18, city: "ZÜRICH", isPrimeTower: true, towerFloor: 1, isZHSBahn: true,
      name: "PRIME TOWER & TECHNOPARK (HARDBRÜCKE) — FL.1", shortName: "TECHNOPARK / PRIME",
      subtitle: "🤖 Technopark Robotics Startup Lab! • S-Bahn / Tram 4 • Clear Guards for Elevator!",
      width: 1950, theme: "prime_lobby", kmPos: [-2.8, -0.8], walkLeft: 32, walkRight: 2, localTram: true, localBus: true,
      skyTop: "#0f172a", skyBottom: "#14b8a6", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [{ x: 960, shopId: "zurich_robotics", label: "🤖 TECHNOPARK ROBOTICS LAB", awning: "#0284c7" }],
      elevators: [{ x: 1520, targetZoneId: 19, floorLabel: "01", buttonText: "ELEVATOR TO FLOOR 18 ▲", requireClear: true }],
      transitStops: [{ x: 360, mode: "sbb", label: "BHF. HARDBRÜCKE S-BAHN / TRAM 4" }],
      props: [{ type: "sbb_clock", x: 640 }], initialWeapons: [{ type: "skipole", x: 640, z: 585 }], gangTypes: ["suit", "suit", "punk"]
    },
    {
      id: 19, city: "ZÜRICH", isPrimeTower: true, towerFloor: 18, carFree: true,
      name: "PRIME TOWER — FLOOR 18 CYBER DECK", shortName: "PRIME TOWER (FL.18)",
      subtitle: "Clear ALL Floor 18 Enforcers to Unlock the Elevator to Floor 35 Café!",
      width: 1850, theme: "prime_interior", kmPos: [-2.8, -0.8],
      skyTop: "#090d16", skyBottom: "#0d9488", groundTop: "#475569", groundBottom: "#1e293b", music: "boss",
      doors: [],
      elevators: [
        { x: 260, targetZoneId: 18, floorLabel: "18", buttonText: "ELEVATOR TO LOBBY ▼", requireClear: false },
        { x: 1560, targetZoneId: 20, floorLabel: "18", buttonText: "ELEVATOR TO FL.35 CAFÉ ▲", requireClear: true }
      ],
      transitStops: [], props: [], initialWeapons: [{ type: "crate", x: 620, z: 590 }], gangTypes: ["punk", "suit", "punk"]
    },
    {
      id: 20, city: "ZÜRICH", isPrimeTower: true, towerFloor: 35, carFree: true,
      name: "PRIME TOWER — FLOOR 35 CLOUDS TOP CAFÉ", shortName: "PRIME TOWER (FL.35)",
      subtitle: "Eat at CLOUDS 35TH FLOOR CAFÉ!",
      width: 1850, theme: "prime_top", kmPos: [-2.8, -0.8],
      skyTop: "#1e1b4b", skyBottom: "#38bdf8", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "shop",
      doors: [{ x: 1180, shopId: "clouds_cafe", label: "CLOUDS 35TH FLOOR CAFÉ", awning: "#0d9488" }],
      elevators: [{ x: 280, targetZoneId: 18, floorLabel: "35", buttonText: "EXPRESS ELEVATOR TO LOBBY ▼", requireClear: false }],
      transitStops: [], props: [], initialWeapons: [{ type: "toblerone", x: 640, z: 585 }], gangTypes: ["suit", "punk"]
    },

    // 21..27: PARIS, SFO/SILICON VALLEY & ASIA-PACIFIC
    {
      id: 21, city: "PARIS", country: "FR", name: "PARIS — CHAMPS-ÉLYSÉES & EIFFEL TOWER", shortName: "PARIS",
      subtitle: "TGV Lyria (via Basel/Dijon) & Eurostar 9014 to London!",
      width: 2300, theme: "paris", isIntlAirport: true, hasTGV: true, hasEurostar: true, kmPos: [-490, -80],
      skyTop: "#1e3a8a", skyBottom: "#fbcfe8", groundTop: "#d6ccc2", groundBottom: "#a89f91", music: "street",
      doors: [{ x: 1180, shopId: "paris_bistro", label: "CAFÉ DE L'ÉTOILE (PARIS)", awning: "#1d4ed8" }],
      transitStops: [{ x: 430, mode: "tgv", label: "GARE DE LYON / NORD (TGV & EUROSTAR)" }, { x: 1780, mode: "flight", label: "PARIS CDG AIRPORT" }],
      props: [{ type: "lantern", x: 820 }, { type: "flag", x: 1480 }], initialWeapons: [{ type: "crate", x: 920, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 22, city: "USA", country: "US", name: "SAN FRANCISCO INT'L AIRPORT (SFO)", shortName: "SFO AIRPORT",
      subtitle: "United Airlines Hub! • Hail a Taxi (42 km) to Silicon Valley!",
      width: 2150, theme: "airport", airportCode: "SFO", isIntlAirport: true, isUnitedHub: true, kmPos: [-9200, 300],
      skyTop: "#0284c7", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 880, shopId: "duty_free", label: "SFO TERMINAL MARKET", awning: "#1d4ed8" }],
      transitStops: [{ x: 420, mode: "united", label: "UNITED INT'L GATES (SFO)" }, { x: 1540, mode: "taxi", label: "YELLOW CAB TO SILICON VALLEY", directTaxiZone: 23 }],
      props: [{ type: "palm", x: 1220 }, { type: "flag", x: 640 }], initialWeapons: [{ type: "crate", x: 1080, z: 590 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 23, city: "USA", country: "US", name: "SILICON VALLEY — GLOBAL AI CONFERENCE", shortName: "SILICON VALLEY",
      subtitle: "Attend the Frontier AI Conference Keynote Inside!",
      width: 2250, theme: "silicon_valley", kmPos: [-9200, 342],
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [{ x: 1180, shopId: "sv_ai_conf", label: "GLOBAL AI CONFERENCE HALL", awning: "#0284c7" }],
      transitStops: [{ x: 420, mode: "taxi", label: "TAXI TO SFO AIRPORT (42 KM)" }],
      props: [{ type: "palm", x: 760 }, { type: "flag", x: 1560 }], initialWeapons: [{ type: "skipole", x: 880, z: 585 }], gangTypes: ["suit", "punk", "punk"]
    },
    {
      id: 24, city: "SHANGHAI", country: "CN", region: "APAC", apacBossId: "SHANGHAI",
      name: "SHANGHAI — THE BUND & ORIENTAL PEARL", shortName: "SHANGHAI",
      subtitle: "Defeat the Shanghai Syndicate Chief • Bund Wushu!",
      width: 2250, theme: "shanghai", isIntlAirport: true, kmPos: [9100, 200],
      skyTop: "#1e1b4b", skyBottom: "#f472b6", groundTop: "#94a3b8", groundBottom: "#64748b", music: "boss",
      doors: [{ x: 960, shopId: "shanghai_shop", label: "BUND XIAOLONGBAO & WUSHU", awning: "#dc2626" }],
      transitStops: [{ x: 420, mode: "flight", label: "PUDONG INT'L AIRPORT (PVG)" }],
      props: [{ type: "lantern", x: 700 }, { type: "flag", x: 1380 }], initialWeapons: [{ type: "crate", x: 1160, z: 590 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 25, city: "SINGAPORE", country: "SG", region: "APAC", apacBossId: "SINGAPORE",
      name: "SINGAPORE — MARINA BAY & MERLION", shortName: "SINGAPORE",
      subtitle: "★ Merlion Hawker Microfilm Story + Marina Bay Chief!",
      width: 2250, theme: "singapore", isIntlAirport: true, kmPos: [10300, 900],
      skyTop: "#0f172a", skyBottom: "#2dd4bf", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [{ x: 980, shopId: "singapore_shop", label: "MARINA BAY HAWKER CENTRE", awning: "#15803d" }],
      transitStops: [{ x: 420, mode: "flight", label: "CHANGI INT'L AIRPORT (SIN)" }],
      props: [{ type: "palm", x: 720 }, { type: "flag", x: 1420 }], initialWeapons: [{ type: "cowbell", x: 1180, z: 590 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 26, city: "TOKYO", country: "JP", region: "APAC", apacBossId: "TOKYO",
      name: "TOKYO — SHIBUYA & TOKYO TOWER", shortName: "TOKYO",
      subtitle: "Defeat the Shibuya Syndicate Chief • Nekketsu Dojo!",
      width: 2250, theme: "tokyo", isIntlAirport: true, kmPos: [9600, -100],
      skyTop: "#1e1b4b", skyBottom: "#fb7185", groundTop: "#64748b", groundBottom: "#334155", music: "boss",
      doors: [{ x: 980, shopId: "tokyo_shop", label: "SHIBUYA RAMEN & DOJO", awning: "#e11d48" }],
      transitStops: [{ x: 420, mode: "flight", label: "HANEDA / NARITA INT'L (HND)" }],
      props: [{ type: "lantern", x: 720 }, { type: "flag", x: 1420 }], initialWeapons: [{ type: "skipole", x: 1180, z: 590 }], gangTypes: ["punk", "punk"]
    },
    {
      id: 27, city: "SYDNEY", country: "AU", region: "APAC", apacBossId: "SYDNEY",
      name: "SYDNEY — OPERA HOUSE & HARBOUR", shortName: "SYDNEY",
      subtitle: "Defeat the Sydney Syndicate Chief • Swimmable Harbour!",
      width: 2650, theme: "sydney", isIntlAirport: true, hasSwimmableLake: true, waterZStart: 536, kmPos: [16500, 4200],
      skyTop: "#0284c7", skyBottom: "#fde047", groundTop: "#e2e8f0", groundBottom: "#cbd5e1", music: "boss",
      doors: [{ x: 1020, shopId: "sydney_shop", label: "CIRCULAR QUAY SURF & PIE", awning: "#0369a1" }],
      transitStops: [{ x: 420, mode: "flight", label: "SYDNEY KINGSFORD INT'L (SYD)" }],
      props: [{ type: "palm", x: 740 }, { type: "flag", x: 1440 }], initialWeapons: [{ type: "toblerone", x: 860, z: 545 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },

    // ==================== 28..32: NEW AUTHENTIC ZÜRICH STATIONS & LANDMARKS! ====================
    {
      id: 28, city: "ZÜRICH", isZHSBahn: true,
      name: "ZÜRICH STADELHOFEN (CALATRAVA STATION)", shortName: "STADELHOFEN",
      subtitle: "🦊 FOXTRAIL POST 1! • Walk Left to Grossmünster, Right to Opernhaus!",
      width: 2200, theme: "stadelhofen", kmPos: [1.1, 2.0], walkLeft: 40, walkRight: 41,
      hasStreetTram: true, tramColor: "#005bbb", tramLabel: "11 REHALP", localTram: true,
      foxtrailPost: { id: 1, x: 1420, title: "FOXTRAIL POST 1: BRONZE FOUNTAIN DIAL" },
      skyTop: "#1d4ed8", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 860, shopId: "sternen_stadelhofen", label: "STERNEN GRILL BELLEVUE", awning: "#b91c1c" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "BHF. STADELHOFEN S-BAHN" },
        { x: 1780, mode: "tram", label: "STADELHOFEN TRAM 4 / 6 / 11" }
      ],
      props: [{ type: "sbb_clock", x: 640 }, { type: "fountain", x: 1180 }],
      initialWeapons: [{ type: "cowbell", x: 1020, z: 585 }],
      gangTypes: ["rowdy", "suit"]
    },

    {
      id: 29, city: "ZÜRICH",
      name: "ZOO ZÜRICH & MASOALA RAINFOREST HALL", shortName: "ZOO ZÜRICH",
      subtitle: "🦊 FOXTRAIL POST 2! • Real VBZ Tram 6 up Zürichberg!",
      width: 2250, theme: "zoo", kmPos: [3.6, -0.4], walkLeft: 5, walkRight: null,
      hasStreetTram: true, tramColor: "#005bbb", tramLabel: "6 ZOO", localTram: true, localBus: true,
      foxtrailPost: { id: 2, x: 1560, title: "FOXTRAIL POST 2: PENGUIN PERISCOPE" },
      skyTop: "#0369a1", skyBottom: "#86efac", groundTop: "#a8a29e", groundBottom: "#78716c", music: "street",
      doors: [{ x: 960, shopId: "zoo_masoala", label: "MASOALA RAINFOREST LODGE", awning: "#15803d" }],
      transitStops: [{ x: 400, mode: "tram", label: "ZOO ENDSTATION TRAM 6" }],
      props: [{ type: "tree", x: 680 }, { type: "tree", x: 1320 }, { type: "flag", x: 1820 }],
      initialWeapons: [{ type: "crate", x: 1160, z: 590 }],
      gangTypes: ["rowdy", "suit"]
    },

    {
      id: 30, city: "ZÜRICH", carFree: true, isUetliberg: true, isMountainZone: true,
      name: "UETLIBERG — TOP OF ZÜRICH (871M)", shortName: "UETLIBERG (871M)",
      subtitle: "🦊 FOXTRAIL POST 3! • Walk Right into Sihlwald Forest • SZU S10 or 🚁 Rega 1414!",
      width: 2250, theme: "uetliberg", kmPos: [-5.2, 4.4], walkRight: 66,
      foxtrailPost: { id: 3, x: 1620, title: "FOXTRAIL POST 3: SUMMIT TELESCOPE" },
      skyTop: "#0f172a", skyBottom: "#fb923c", groundTop: "#a89f91", groundBottom: "#78716c", music: "alps",
      doors: [{ x: 980, shopId: "uto_kulm", label: "HOTEL UTO KULM TERRACE", awning: "#991b1b" }],
      transitStops: [
        { x: 360, mode: "sbb", label: "SZU S10 TO ZÜRICH HB", directSBBZone: 0 },
        { x: 1920, mode: "rega", label: "🚁 REGA HELIPAD 1414 (TO CITIES)" }
      ],
      props: [{ type: "pine", x: 640 }, { type: "flag", x: 1320 }],
      initialWeapons: [{ type: "skipole", x: 820, z: 585 }],
      gangTypes: ["suit", "punk"]
    },

    {
      id: 31, city: "ZÜRICH", isZHSBahn: true, isSBBHub: true,
      name: "ZÜRICH OERLIKON (ROBOTICS HUB, MFO-PARK & BHF)", shortName: "BHF. OERLIKON",
      subtitle: "🤖 Oerlikon Robotics Startup Hangar! • Walk Left to Irchel, Right to Hallenbad • S8/S16 & Tram 10/11",
      width: 2350, theme: "oerlikon", kmPos: [1.2, -5.5], walkLeft: 44, walkRight: 33, localTram: true, localBus: true,
      hasStreetTram: true, tramColor: "#005bbb", tramLabel: "10 FLUGHAFEN",
      skyTop: "#1e3a8a", skyBottom: "#93c5fd", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [
        { x: 860, shopId: "oerlikon_kitchen", label: "OERLIKON KITCHEN & BOXING", awning: "#e11d48" },
        { x: 1380, shopId: "zurich_robotics", label: "🤖 OERLIKON ROBOTICS STARTUP", awning: "#0284c7" }
      ],
      transitStops: [
        { x: 390, mode: "sbb", label: "BHF. OERLIKON S2/S8/S16" },
        { x: 1860, mode: "tram", label: "OERLIKON TRAM 10 / 11" }
      ],
      props: [{ type: "sbb_clock", x: 610 }, { type: "tree", x: 1640 }],
      initialWeapons: [{ type: "crate", x: 700, z: 590 }],
      gangTypes: ["biker", "punk", "moto_captain"]
    },

    {
      id: 32, city: "ZÜRICH", isZHSBahn: true, isSBBHub: true,
      name: "ZÜRICH ALTSTETTEN (SWISS LIFE ARENA)", shortName: "BHF. ALTSTETTEN",
      subtitle: "West Hub! S-Bahn S5/S11, Tram 4 & Bus 31 • Walk Right to Prime Tower!",
      width: 2200, theme: "altstetten", kmPos: [-5.4, -1.6], walkLeft: null, walkRight: 18, localTram: true, localBus: true,
      skyTop: "#0f172a", skyBottom: "#60a5fa", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [{ x: 960, shopId: "altstetten_arena", label: "ZSC LIONS PRO-SHOP & SNACK", awning: "#1d4ed8" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "BHF. ALTSTETTEN S5/S11/S12" },
        { x: 1580, mode: "bus", label: "ALTSTETTEN TRAM 4 & BUS 31" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1320 }],
      initialWeapons: [{ type: "skipole", x: 820, z: 585 }],
      gangTypes: ["biker", "rowdy", "moto_captain"]
    },

    // ==================== 33..39: HALLENBAD OERLIKON, INTERLAKEN, MUNICH, LONDON, CANADA & SEOUL! ====================
    {
      id: 33, city: "ZÜRICH", country: "CH",
      name: "HALLENBAD OERLIKON — 50M POOL & LEARN SWISS!", shortName: "HALLENBAD OERLIKON",
      subtitle: "★ Learn 'Schwiizerdütsch' & 50m Olympic Swim! • Tram 11 / Walk Left to Bhf. Oerlikon",
      width: 2850, theme: "hallenbad", kmPos: [2.1, -5.3], walkLeft: 31, walkRight: null, localTram: true, localBus: true,
      hasSwimmableLake: true, isIndoorPool: true, waterZStart: 492,
      skyTop: "#0c4a6e", skyBottom: "#7dd3fc", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "hallenbad_oerlikon", label: "SWISS-GERMAN & SWIM DESK", awning: "#0284c7" }],
      transitStops: [{ x: 400, mode: "tram", label: "MESSE / HALLENBAD TRAM 11" }],
      props: [{ type: "sbb_clock", x: 660 }, { type: "flag", x: 1460 }],
      initialWeapons: [{ type: "cowbell", x: 820, z: 545 }],
      gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },

    {
      id: 34, city: "INTERLAKEN", country: "CH", isSBBHub: true, isMountainZone: true, localBus: true,
      name: "INTERLAKEN OST — EIGER, MÖNCH & JUNGFRAU", shortName: "INTERLAKEN OST",
      subtitle: "★ Speak Schwiizerdütsch at Chalet Jungfrau! • SBB IC61, 🚁 Rega 1414 & Paragliding!",
      width: 2400, theme: "interlaken", kmPos: [-42, 92], isParaglideZone: true, cliffLaunchX: 1480,
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#16a34a", groundBottom: "#15803d", music: "alps",
      doors: [{ x: 860, shopId: "interlaken_chalet", label: "CHALET JUNGFRAU & PARAGLIDE", awning: "#b91c1c" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "INTERLAKEN OST SBB IC61" },
        { x: 1260, mode: "rega", label: "🚁 REGA HELIPAD 1414 (TO CITIES)" }
      ],
      props: [{ type: "pine", x: 620 }, { type: "flag", x: 1220 }],
      initialWeapons: [{ type: "skipole", x: 1080, z: 580 }],
      gangTypes: ["suit", "paraglider"]
    },

    {
      id: 35, city: "MUNICH", country: "DE", isIntlAirport: true, hasEuroCity: true, hasTGV: true,
      name: "MUNICH — MARIENPLATZ & HOFBRÄUHAUS", shortName: "MUNICH",
      subtitle: "★ Bavarian Cipher Story! • SBB EuroCity EC 196 from Zürich HB or Flight!",
      width: 2250, theme: "munich", kmPos: [240, -140],
      skyTop: "#1d4ed8", skyBottom: "#e0f2fe", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "munich_brauhaus", label: "MARIENPLATZ BRAUHAUS", awning: "#2563eb" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "MÜNCHEN HBF (EUROCITY / ICE)" },
        { x: 1740, mode: "flight", label: "MUNICH AIRPORT (MUC)" }
      ],
      props: [{ type: "clock", x: 740 }, { type: "flag", x: 1420 }],
      initialWeapons: [{ type: "crate", x: 880, z: 585 }],
      gangTypes: ["rowdy", "suit"]
    },

    {
      id: 36, city: "LONDON", country: "GB", isIntlAirport: true, hasEurostar: true,
      name: "LONDON — WESTMINSTER, BIG BEN & MI6", shortName: "LONDON",
      subtitle: "★ Urgent MI6 Kidnapping Briefing! • Eurostar 9014 from Paris or Flight!",
      width: 2300, theme: "london", kmPos: [-780, -320],
      skyTop: "#1e293b", skyBottom: "#94a3b8", groundTop: "#9ca3af", groundBottom: "#6b7280", music: "boss",
      doors: [{ x: 1080, shopId: "london_pub", label: "THE CROWN & MI6 PUB", awning: "#991b1b" }],
      transitStops: [
        { x: 420, mode: "tgv", label: "ST PANCRAS INT'L (EUROSTAR)" },
        { x: 1760, mode: "flight", label: "LONDON HEATHROW (LHR)" }
      ],
      props: [{ type: "lantern", x: 760 }, { type: "flag", x: 1440 }],
      initialWeapons: [{ type: "skipole", x: 900, z: 585 }],
      gangTypes: ["suit", "punk"]
    },

    {
      id: 37, city: "CANADA", country: "CA", isIntlAirport: true,
      name: "TORONTO — CN TOWER & UNION STATION", shortName: "TORONTO",
      subtitle: "★ Canada Ops! Train Quantum AI • Ride VIA Rail or Walk Right to Vancouver!",
      width: 2250, theme: "toronto", kmPos: [-6400, -220], walkLeft: null, walkRight: 38,
      skyTop: "#1e3a8a", skyBottom: "#93c5fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1040, shopId: "toronto_lab", label: "CN TOWER POUTINE & AI LAB", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "flight", label: "TORONTO PEARSON INT'L (YYZ)" },
        { x: 1680, mode: "sbb", label: "UNION STATION (VIA RAIL WEST)" }
      ],
      props: [{ type: "pine", x: 740 }, { type: "flag", x: 1380 }],
      initialWeapons: [{ type: "skipole", x: 860, z: 585 }],
      gangTypes: ["suit", "punk"]
    },

    {
      id: 38, city: "CANADA", country: "CA", isIntlAirport: true, isUnitedHub: true,
      name: "VANCOUVER — CANADA PLACE & STANLEY PARK", shortName: "VANCOUVER",
      subtitle: "★ Decrypt Pacific Relay -> Fly United to SFO! • Swimmable Inlet!",
      width: 2650, theme: "vancouver", kmPos: [-8500, -450], walkLeft: 37, walkRight: null, hasSwimmableLake: true, waterZStart: 536,
      skyTop: "#0369a1", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1040, shopId: "vancouver_shop", label: "GASTOWN MAPLE & RELAY", awning: "#15803d" }],
      transitStops: [
        { x: 420, mode: "united", label: "VANCOUVER INT'L (YVR -> UNITED SFO)" },
        { x: 1680, mode: "sbb", label: "PACIFIC CENTRAL (VIA RAIL EAST)" }
      ],
      props: [{ type: "pine", x: 740 }, { type: "flag", x: 1420 }],
      initialWeapons: [{ type: "crate", x: 860, z: 545 }],
      gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },

    {
      id: 39, city: "SEOUL", country: "KR", region: "APAC", apacBossId: "SEOUL", isIntlAirport: true,
      name: "SEOUL — MYEONGDONG, GANGNAM & NAMSAN TOWER", shortName: "SEOUL",
      subtitle: "★ Seoul Cyber-Chip Story + Kukkiwon Taekwondo + Seoul Chief!",
      width: 2300, theme: "seoul", kmPos: [8800, -250],
      skyTop: "#1e1b4b", skyBottom: "#c084fc", groundTop: "#64748b", groundBottom: "#334155", music: "boss",
      doors: [{ x: 1020, shopId: "seoul_shop", label: "MYEONGDONG K-BBQ & TKD", awning: "#db2777" }],
      transitStops: [{ x: 420, mode: "flight", label: "INCHEON INT'L AIRPORT (ICN)" }],
      props: [{ type: "lantern", x: 720 }, { type: "flag", x: 1440 }],
      initialWeapons: [{ type: "skipole", x: 880, z: 585 }],
      gangTypes: ["suit", "punk"]
    },

    // ==================== 40..44: FIVE ICONIC ZÜRICH LANDMARKS & UNIVERSITY CAMPUSES! ====================
    {
      id: 40, city: "ZÜRICH", country: "CH",
      name: "ZÜRICH — GROSSMÜNSTER & LIMMAT RIVER", shortName: "GROSSMÜNSTER",
      subtitle: "🌊 Limmat River Hydroflying! • Twin-Tower Cathedral • Tram 4 / 15 & Limmatschiff!",
      width: 2700, theme: "grossmunster", kmPos: [0.6, 1.6], walkLeft: 1, walkRight: 28,
      hasStreetTram: true, tramColor: "#005bbb", tramLabel: "4 ALTSTETTEN", localTram: true, localShip: true,
      hasSwimmableLake: true, isRiver: true, waterZStart: 536,
      skyTop: "#1e3a8a", skyBottom: "#93c5fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [
        { x: 880, shopId: "grossmunster_guild", label: "KARLSTURM & ZUNFTHAUS", awning: "#b91c1c" },
        { x: 1380, shopId: "limmat_hydro_shop", label: "🌊 LIMMAT HYDROFLY DOCK", awning: "#0284c7" }
      ],
      transitStops: [
        { x: 400, mode: "tram", label: "HELMHAUS / GROSSMÜNSTER TRAM 4 / 15" },
        { x: 1880, mode: "ship", label: "LIMMATQUAI BOAT PIER" }
      ],
      props: [{ type: "fountain", x: 640 }, { type: "flag", x: 1650 }],
      initialWeapons: [{ type: "cowbell", x: 740, z: 555 }],
      gangTypes: ["rowdy", "suit"], waterEnemyCount: 3
    },

    {
      id: 41, city: "ZÜRICH", country: "CH",
      name: "ZÜRICH OPERNHAUS & SECHSELÄUTENPLATZ", shortName: "ZÜRICH OPERNHAUS",
      subtitle: "1891 Neo-Baroque Opera House at Bellevue! • Tram 2 / 4 / 11 • Stage Fencing!",
      width: 2600, theme: "opernhaus", kmPos: [0.9, 2.3], walkLeft: 28, walkRight: 3,
      hasStreetTram: true, tramColor: "#005bbb", tramLabel: "11 REHALP", localTram: true,
      skyTop: "#1e1b4b", skyBottom: "#fda4af", groundTop: "#e5e5e5", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1060, shopId: "opernhaus_foyer", label: "OPERNHAUS GALA FOYER", awning: "#991b1b" }],
      transitStops: [{ x: 420, mode: "tram", label: "OPERNHAUS / BELLEVUE TRAM 2 / 4 / 11" }],
      props: [{ type: "fountain", x: 740 }, { type: "lantern", x: 1440 }, { type: "flag", x: 1760 }],
      initialWeapons: [{ type: "toblerone", x: 860, z: 585 }],
      gangTypes: ["suit", "punk"]
    },

    {
      id: 42, city: "ZÜRICH", country: "CH",
      name: "LANDESMUSEUM ZÜRICH (PLATZSPITZ & LIMMAT)", shortName: "LANDESMUSEUM",
      subtitle: "🌊 Limmat & Sihl River Hydroflying! • Walk Right to Zürich HB • Tram 4/11/14 & Ship!",
      width: 2700, theme: "landesmuseum", kmPos: [-0.2, -0.5], walkLeft: 2, walkRight: 0,
      localTram: true, localBus: true, localShip: true,
      hasSwimmableLake: true, isRiver: true, waterZStart: 536,
      skyTop: "#0f172a", skyBottom: "#7dd3fc", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "street",
      doors: [
        { x: 880, shopId: "landesmuseum_hall", label: "LANDESMUSEUM ARMORY & BISTRO", awning: "#0369a1" },
        { x: 1380, shopId: "limmat_hydro_shop", label: "🌊 PLATZSPITZ HYDROFLY DOCK", awning: "#06b6d4" }
      ],
      transitStops: [
        { x: 400, mode: "tram", label: "BAHNHOFQUAI / LANDESMUSEUM TRAM 4 / 11 / 14" },
        { x: 1880, mode: "ship", label: "LANDESMUSEUM LIMMATSCHIFF PIER" }
      ],
      props: [{ type: "tree", x: 640 }, { type: "flag", x: 1640 }],
      initialWeapons: [{ type: "skipole", x: 740, z: 555 }],
      gangTypes: ["rowdy", "suit"], waterEnemyCount: 3
    },

    {
      id: 43, city: "ZÜRICH", country: "CH",
      name: "ETH HÖNGGERBERG (SCIENCE CITY & DRONE ARENA)", shortName: "ETH HÖNGGERBERG",
      subtitle: "★ ETH Quantum Lab & 🚁 Spin-Off Drone Shop! • ETH Link Shuttle (to Irchel/Poly/HB) & Bus 69/80!",
      width: 2300, theme: "honggerberg", kmPos: [-3.2, -4.4], walkLeft: null, walkRight: 44,
      localBus: true,
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [
        { x: 940, shopId: "eth_honggerberg_lab", label: "ETH QUANTUM LAB & FUSION", awning: "#0284c7" },
        { x: 1460, shopId: "zurich_drones", label: "🚁 ETH SPIN-OFF DRONE LAB", awning: "#15803d" }
      ],
      transitStops: [{ x: 420, mode: "bus", label: "ETH HÖNGGERBERG (ETH LINK & BUS 69 / 80)" }],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1840 }],
      initialWeapons: [{ type: "crate", x: 760, z: 585 }],
      gangTypes: ["suit", "punk"]
    },

    {
      id: 44, city: "ZÜRICH", country: "CH",
      name: "USZ / UZH IRCHEL (CAMPUS & IRCHELPARK)", shortName: "USZ / UZH IRCHEL",
      subtitle: "★ USZ Biomedical Lab & Irchelpark! • VBZ Tram 9 / 10, ETH Link & Bus 69 / 72!",
      width: 2250, theme: "irchel", kmPos: [0.9, -2.8], walkLeft: 43, walkRight: 31,
      hasStreetTram: true, tramColor: "#db2777", tramLabel: "10 FLUGHAFEN", localTram: true, localBus: true,
      skyTop: "#0c4a6e", skyBottom: "#86efac", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1040, shopId: "usz_irchel_clinic", label: "USZ IRCHEL BIOMED LAB & MENSA", awning: "#0d9488" }],
      transitStops: [
        { x: 420, mode: "tram", label: "UNIVERSITÄT IRCHEL TRAM 9 / 10" },
        { x: 1720, mode: "bus", label: "IRCHEL / MILCHBUCK ETH LINK & BUS 69" }
      ],
      props: [{ type: "tree", x: 720 }, { type: "fountain", x: 1400 }],
      initialWeapons: [{ type: "cowbell", x: 880, z: 585 }],
      gangTypes: ["rowdy", "suit"]
    },

    // ==================== 45..65: ALL REMAINING SWISS CANTONS & MULTI-MODAL LOCAL HUBS! ====================
    {
      id: 45, city: "BERN", canton: "BE", country: "CH", isSBBHub: true, hasTGV: true, walkRight: 76,
      name: "BERN HB — BUNDESHAUS & ZYTGLOGGE (CANTON BE)", shortName: "BERN HB (BE)",
      subtitle: "🇨🇭 Canton Bern [BE] • Walk Right to Bärenpark • Bernmobil Tram 9 & SBB IC1 / IC6 / IC61!",
      width: 2350, theme: "canton_sbb", cantonLandmark: "bundeshaus", kmPos: [-95, 28],
      hasStreetTram: true, tramColor: "#dc2626", tramLabel: "9 WABERN", localTram: true, localBus: true,
      skyTop: "#1e3a8a", skyBottom: "#93c5fd", groundTop: "#b8b2a6", groundBottom: "#78716c", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "BUNDESPLATZ RATHAUS (BE)", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "BERN HB (SBB IC1 / IC6 / IC61)" },
        { x: 1620, mode: "tram", label: "BUNDESPLATZ BERNMOBIL TRAM 9 / BUS 12" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "fountain", x: 1360 }, { type: "flag", x: 1880 }],
      initialWeapons: [{ type: "cowbell", x: 860, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 46, city: "AARAU", canton: "AG", country: "CH", isSBBHub: true,
      name: "AARAU SBB & SCHLOSS HABSBURG (CANTON AG)", shortName: "AARAU SBB (AG)",
      subtitle: "🇨🇭 Canton Aargau [AG] • Walk Right to ☢️ KKW Leibstadt • SBB IC1 & BBA / WSB Local Hub!",
      width: 2250, theme: "canton_sbb", kmPos: [-38, -6], localBus: true, walkRight: 71,
      skyTop: "#1d4ed8", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "AARGAUER RATHAUS & RÜEBLI", awning: "#1d4ed8" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "AARAU SBB BAHNHOF (IC1 / IR36)" },
        { x: 1620, mode: "bus", label: "AARAU WSB & BBA POSTAUTO HUB" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 47, city: "SOLOTHURN", canton: "SO", country: "CH", isSBBHub: true,
      name: "SOLOTHURN HB — ST. URSEN & AARE (CANTON SO)", shortName: "SOLOTHURN HB (SO)",
      subtitle: "🇨🇭 Canton Solothurn [SO] • SBB IC5, RBS Bern-Solothurn & BSU Bus / Aare Pier!",
      width: 2250, theme: "canton_sbb", kmPos: [-86, -4], localBus: true,
      skyTop: "#7f1d1d", skyBottom: "#fecaca", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "BASLER TOR GUILDHALL (SO)", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "SOLOTHURN HB (SBB IC5 & RBS)" },
        { x: 1620, mode: "bus", label: "ST. URSEN BSU BUS & AARE PIER" }
      ],
      props: [{ type: "clock", x: 700 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 48, city: "FRIBOURG", canton: "FR", country: "CH", isSBBHub: true, walkRight: 84,
      name: "FRIBOURG / FREIBURG CFF & SARINE (CANTON FR)", shortName: "FRIBOURG CFF (FR)",
      subtitle: "🇨🇭 Canton Fribourg [FR] • Walk Right or Ride TPF Bus to Gruyères Castle!",
      width: 2250, theme: "canton_sbb", kmPos: [-124, 52], localBus: true,
      skyTop: "#111827", skyBottom: "#94a3b8", groundTop: "#cbd5e1", groundBottom: "#64748b", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "MAISON DU GRUYÈRE (FR)", awning: "#1e293b" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "FRIBOURG / FREIBURG CFF (IC1)" },
        { x: 1620, mode: "bus", label: "TPF FUNICULAIRE & BUS TO GRUYÈRES" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 49, city: "LIESTAL", canton: "BL", country: "CH", isSBBHub: true,
      name: "LIESTAL SBB & AUGUSTA RAURICA (CANTON BL)", shortName: "LIESTAL SBB (BL)",
      subtitle: "🇨🇭 Canton Basel-Landschaft [BL] • SBB IC3, BLT Waldenburgerbahn & Augusta Raurica Bus!",
      width: 2250, theme: "canton_sbb", kmPos: [-64, -36], localBus: true,
      skyTop: "#1e3a8a", skyBottom: "#fda4af", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "TÖRLI RATHAUS LIESTAL (BL)", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "LIESTAL SBB BAHNHOF (IC3 / IR27)" },
        { x: 1620, mode: "bus", label: "BLT WALDENBURGERBAHN & AUGUSTA BUS" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "crate", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 50, city: "DELÉMONT", canton: "JU", country: "CH", isSBBHub: true,
      name: "DELÉMONT CFF & ST-URSANNE (CANTON JU)", shortName: "DELÉMONT CFF (JU)",
      subtitle: "🇨🇭 Canton Jura [JU] • Walk Right to Jura Forest • SBB IC51 & PostAuto St-Ursanne!",
      width: 2250, theme: "canton_sbb", kmPos: [-102, -26], localBus: true, walkRight: 67,
      skyTop: "#7f1d1d", skyBottom: "#93c5fd", groundTop: "#d6ccc2", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "HÔTEL DE VILLE JURA (JU)", awning: "#b91c1c" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "DELÉMONT CFF GARE (IC51)" },
        { x: 1620, mode: "bus", label: "POSTAUTO JURA (ST-URSANNE / PORRENTRUY)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 51, city: "NEUCHÂTEL", canton: "NE", country: "CH", isSBBHub: true, localShip: true,
      name: "NEUCHÂTEL CFF — WATCH VALLEY & LAC (CANTON NE)", shortName: "NEUCHÂTEL CFF (NE)",
      subtitle: "🇨🇭 Canton Neuchâtel [NE] • SBB IC5, TransN Trolleybus & Lac de Neuchâtel Pier!",
      width: 2250, theme: "canton_sbb", cantonLake: true, kmPos: [-138, 24], localBus: true,
      skyTop: "#065f46", skyBottom: "#bae6fd", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "CHÂTEAU & HORLOGERIE (NE)", awning: "#15803d" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "NEUCHÂTEL CFF GARE (IC5)" },
        { x: 1620, mode: "bus", label: "TRANSN FUNICULAIRE & PORT DU LAC" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 52, city: "LAUSANNE", canton: "VD", country: "CH", isSBBHub: true, hasTGV: true, localShip: true, walkRight: 79,
      name: "LAUSANNE CFF — OLYMPIC QUAY & EPFL (CANTON VD)", shortName: "LAUSANNE CFF (VD)",
      subtitle: "🇨🇭 Canton Vaud [VD] • Walk Right or Sail CGN Ship from Ouchy Pier to Montreux & Chillon!",
      width: 2350, theme: "canton_sbb", cantonLake: true, kmPos: [-176, 108], localBus: true,
      skyTop: "#0284c7", skyBottom: "#bbf7d0", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1000, shopId: "canton_hall", label: "PALAIS DE RUMINE & EPFL (VD)", awning: "#16a34a" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "LAUSANNE CFF / TGV LYRIA / MÉTRO M2" },
        { x: 1640, mode: "ship", label: "OUCHY CGN LAKE GENEVA PIER (TO MONTREUX)" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1900 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 53, city: "SION", canton: "VS", country: "CH", isSBBHub: true, isMountainZone: true,
      name: "SION / BRIG CFF & MATTERHORN GATE (CANTON VS)", shortName: "SION / BRIG (VS)",
      subtitle: "🇨🇭 Canton Valais [VS] • Board MGB Railway to ZERMATT & MATTERHORN • Walk Right to Pfynwald!",
      width: 2350, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "matterhorn", kmPos: [-112, 148], localBus: true, walkRight: 68,
      skyTop: "#0f172a", skyBottom: "#7dd3fc", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 1000, shopId: "canton_hall", label: "VALAIS RACLETTE & ALPINE POST (VS)", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "SION / BRIG CFF (SIMPLON & MGB TO ZERMATT)" },
        { x: 1640, mode: "bus", label: "POSTAUTO VALAIS (VAL D'ANNIVIERS / VERBIER)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1900 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 54, city: "ZUG", canton: "ZG", country: "CH", isSBBHub: true, localShip: true, walkRight: 86,
      name: "ZUG BAHNHOF — CRYPTO VALLEY & ZUGERSEE (CANTON ZG)", shortName: "ZUG BAHNHOF (ZG)",
      subtitle: "🇨🇭 Canton Zug [ZG] • Walk Right to Baar / Zugersee Promenade • SBB IR70 & ZVB Bus!",
      width: 2250, theme: "canton_sbb", cantonLake: true, kmPos: [2, 26], localBus: true,
      skyTop: "#0369a1", skyBottom: "#e0f2fe", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "ZUGER KIRSCHTORTE & VAULT (ZG)", awning: "#0284c7" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "ZUG SBB BAHNHOF (IR70 / STADTBAHN S1)" },
        { x: 1620, mode: "bus", label: "ZUG METALLI ZVB BUS & ZUGERSEE PIER" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 55, city: "SCHWYZ", canton: "SZ", country: "CH", isSBBHub: true, isMountainZone: true, walkLeft: 73, walkRight: 74,
      name: "SCHWYZ SBB & 1291 BUNDESBRIEF ARCHIVE (CANTON SZ)", shortName: "SCHWYZ SBB (SZ)",
      subtitle: "🇨🇭 Canton Schwyz [SZ] • Walk Left -> Arth-Goldau / Rigi • Walk Right -> Einsiedeln & Brunnen/Stoos!",
      width: 2350, theme: "canton_sbb", cantonAlps: true, kmPos: [14, 44], localBus: true,
      skyTop: "#7f1d1d", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 1000, shopId: "canton_hall", label: "BUNDESBRIEF MUSEUM (SZ)", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "SCHWYZ SBB / GOTTHARD LINE (TO ARTH-GOLDAU)" },
        { x: 1640, mode: "bus", label: "AUTO AG SCHWYZ BUS 1/2 (BRUNNEN / STOOS / EINSIEDELN)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1900 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "punk"]
    },
    {
      id: 56, city: "ALTDORF", canton: "UR", country: "CH", isSBBHub: true, isMountainZone: true,
      name: "ALTDORF SBB & WILHELM TELL MONUMENT (CANTON UR)", shortName: "ALTDORF SBB (UR)",
      subtitle: "🇨🇭 Canton Uri [UR] • Walk Right -> 🏔️ Gotthard Bunker • Bus/Rail -> Andermatt & Flüelen Pier!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, kmPos: [18, 68], localBus: true, walkRight: 72,
      skyTop: "#1e293b", skyBottom: "#fde047", groundTop: "#cbd5e1", groundBottom: "#78716c", music: "alps",
      doors: [{ x: 980, shopId: "canton_hall", label: "TELL-DENKMAL RATHAUS (UR)", awning: "#eab308" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "ALTDORF CANTONAL BAHNHOF (IC2 GOTTHARD)" },
        { x: 1620, mode: "bus", label: "AUTO AG URI & FLÜELEN PIER (TO ANDERMATT)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["rowdy", "punk"]
    },
    {
      id: 57, city: "STANS", canton: "NW", country: "CH", isSBBHub: true, isMountainZone: true,
      name: "STANS BAHNHOF & STANSERHORN CABRIO (CANTON NW)", shortName: "STANS BHF (NW)",
      subtitle: "🇨🇭 Canton Nidwalden [NW] • Zentralbahn S4, Stanserhorn CabriO Bergbahn & PostAuto!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, kmPos: [-2, 58], localBus: true,
      skyTop: "#1e3a8a", skyBottom: "#93c5fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 980, shopId: "canton_hall", label: "NIDWALDNER RATHAUS STANS (NW)", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "STANS ZENTRALBAHN (LUZERN–ENGELBERG)" },
        { x: 1620, mode: "bus", label: "STANSERHORN CABRIO & POSTAUTO NW" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 58, city: "SARNEN", canton: "OW", country: "CH", isSBBHub: true, isMountainZone: true,
      name: "SARNEN BAHNHOF & BRÜNIG LINE (CANTON OW)", shortName: "SARNEN SBB (OW)",
      subtitle: "🇨🇭 Canton Obwalden [OW] • Walk Right -> Meiringen Air Base • Zentralbahn & PostAuto Melchsee!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, cantonLake: true, kmPos: [-12, 64], localBus: true, walkRight: 69,
      skyTop: "#991b1b", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 980, shopId: "canton_hall", label: "HEXENTURM & LANDENBERG (OW)", awning: "#b91c1c" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "SARNEN ZENTRALBAHN (BRÜNIG EXPRESS)" },
        { x: 1620, mode: "bus", label: "POSTAUTO OBWALDEN (MELCHSEE / SARNERSEE)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 59, city: "SCHAFFHAUSEN", canton: "SH", country: "CH", isSBBHub: true, walkRight: 82,
      name: "SCHAFFHAUSEN SBB — MUNOT & IWC (CANTON SH)", shortName: "SCHAFFHAUSEN (SH)",
      subtitle: "🇨🇭 Canton Schaffhausen [SH] • Walk Right or Ride VBSH Bus 1 to NEUHAUSEN RHEINFALL!",
      width: 2250, theme: "canton_sbb", cantonLake: true, kmPos: [6, -38], localBus: true,
      skyTop: "#1e293b", skyBottom: "#fde047", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "MUNOT FORTRESS & IWC WATCH (SH)", awning: "#eab308" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "SCHAFFHAUSEN SBB (IC4 / S9)" },
        { x: 1620, mode: "bus", label: "VBSH TROLLEYBUS 1 (TO RHEINFALL)" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "crate", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 60, city: "FRAUENFELD", canton: "TG", country: "CH", isSBBHub: true,
      name: "FRAUENFELD SBB & BODENSEE ORCHARDS (CANTON TG)", shortName: "FRAUENFELD (TG)",
      subtitle: "🇨🇭 Canton Thurgau [TG] • SBB IC8, Frauenfeld-Wil-Bahn & PostAuto Bodensee!",
      width: 2250, theme: "canton_sbb", kmPos: [34, -22], localBus: true,
      skyTop: "#15803d", skyBottom: "#fef08a", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "SCHLOSS FRAUENFELD CIDER (TG)", awning: "#16a34a" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "FRAUENFELD SBB (IC8 / IR75)" },
        { x: 1620, mode: "bus", label: "FWB BAHN & POSTAUTO KREUZLINGEN / BODENSEE" }
      ],
      props: [{ type: "tree", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 61, city: "ST. GALLEN", canton: "SG", country: "CH", isSBBHub: true,
      name: "ST. GALLEN HB & UNESCO ABBEY LIBRARY (CANTON SG)", shortName: "ST. GALLEN HB (SG)",
      subtitle: "🇨🇭 Canton St. Gallen [SG] • SBB IC1 / SOB Voralpen-Express to Rapperswil & Appenzeller Bahnen!",
      width: 2250, theme: "canton_sbb", kmPos: [64, -14], localBus: true,
      skyTop: "#14532d", skyBottom: "#bbf7d0", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "STIFTSBIBLIOTHEK & OLMA (SG)", awning: "#15803d" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "ST. GALLEN HB (IC1 / SOB VORALPEN-EXPRESS)" },
        { x: 1620, mode: "bus", label: "VBSG TROLLEYBUS & APPENZELLER BAHNEN" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 62, city: "HERISAU", canton: "AR", country: "CH", isSBBHub: true, isMountainZone: true,
      name: "HERISAU BAHNHOF & SÄNTIS VIEW (CANTON AR)", shortName: "HERISAU BHF (AR)",
      subtitle: "🇨🇭 Appenzell Ausserrhoden [AR] • SOB Voralpen-Express & PostAuto Säntis / Schwägalp!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, kmPos: [58, -8], localBus: true,
      skyTop: "#1e293b", skyBottom: "#e2e8f0", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 980, shopId: "canton_hall", label: "OBSTDORF & ALPSTEIN HALL (AR)", awning: "#334155" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "HERISAU SOB / VORALPEN-EXPRESS" },
        { x: 1620, mode: "bus", label: "POSTAUTO SÄNTIS / SCHWÄGALP & AB" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 63, city: "APPENZELL", canton: "AI", country: "CH", isSBBHub: true, isMountainZone: true,
      name: "APPENZELL BAHNHOF & EBENALP (CANTON AI)", shortName: "APPENZELL BHF (AI)",
      subtitle: "🇨🇭 Appenzell Innerrhoden [AI] • Appenzeller Bahnen S23 & Wasserauen–Ebenalp Bergbahn!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, kmPos: [68, -4], localBus: true,
      skyTop: "#0f172a", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#78716c", music: "alps",
      doors: [{ x: 980, shopId: "canton_hall", label: "LANDSGEMEINDE & KÄSEREI (AI)", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "APPENZELL BAHNHOF (AB S23)" },
        { x: 1620, mode: "bus", label: "WASSERAUEN-EBENALP & POSTAUTO AI" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "punk"]
    },
    {
      id: 64, city: "GLARUS", canton: "GL", country: "CH", isSBBHub: true, isMountainZone: true,
      name: "GLARUS SBB & TÖDI ALPINE RING (CANTON GL)", shortName: "GLARUS SBB (GL)",
      subtitle: "🇨🇭 Canton Glarus [GL] • Direct SBB S25 from Zürich HB & Glarnerbus Klöntalersee / Braunwald!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, kmPos: [44, 38], localBus: true,
      skyTop: "#7f1d1d", skyBottom: "#fde047", groundTop: "#cbd5e1", groundBottom: "#78716c", music: "alps",
      doors: [{ x: 980, shopId: "canton_hall", label: "GLARNER SCHABZIGER HALL (GL)", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "GLARUS SBB BAHNHOF (S25)" },
        { x: 1620, mode: "bus", label: "GLARNERBUS (KLÖNTALERSEE / BRAUNWALD)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["rowdy", "punk"]
    },
    {
      id: 65, city: "CHUR", canton: "GR", country: "CH", isSBBHub: true, isMountainZone: true,
      name: "CHUR HB — GRAUBÜNDEN & RHB HUB (CANTON GR)", shortName: "CHUR HB (GR)",
      subtitle: "🇨🇭 Canton Graubünden [GR] • Walk Right -> Heididorf • Board RhB Bernina Express -> ST. MORITZ!",
      width: 2350, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "viaduct", kmPos: [88, 66], localBus: true, walkRight: 70,
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#cbd5e1", groundBottom: "#78716c", music: "alps",
      doors: [{ x: 1000, shopId: "canton_hall", label: "BÜNDNER NÜSSLI & RHB HALL (GR)", awning: "#0284c7" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "CHUR HB (SBB IC3 & RHB TO ST. MORITZ)" },
        { x: 1640, mode: "bus", label: "POSTAUTO GRAUBÜNDEN (AROSA / LENZERHEIDE)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1900 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },

    // ==================== 66..70: SWISS PRIMEVAL FORESTS (FOLKLORE GHOSTS & BEASTS), AIR BASE JET & HEIDIDORF! ====================
    {
      id: 66, city: "ZÜRICH", canton: "ZH", country: "CH", isZHSBahn: true, isSBBHub: true, isForestZone: true, noCantonPost: true,
      name: "SIHLWALD PRIMEVAL WILDERNESS FOREST (ZÜRICH)", shortName: "SIHLWALD FOREST",
      subtitle: "🌲 Aggressive Lynx, Tatzelwurm & Swiss Folklore Ghosts! • SZU S4 to Zürich HB / Walk Left to Uetliberg!",
      width: 2350, theme: "swiss_forest", forestRegion: "SIHLWALD • ZÜRICH WILDNISPARK", kmPos: [-3.8, 9.5], walkLeft: 30, localBus: true,
      skyTop: "#052e16", skyBottom: "#14532d", groundTop: "#3f6212", groundBottom: "#365314", music: "boss",
      doors: [{ x: 1020, shopId: "swiss_forest_lodge", label: "FORSTHAUS SIHLWALD & HERBS", awning: "#15803d" }],
      transitStops: [{ x: 380, mode: "sbb", label: "SIHLWALD BAHNHOF (SZU S4)" }],
      props: [{ type: "pine", x: 660 }, { type: "pine", x: 1460 }, { type: "pine", x: 1880 }],
      initialWeapons: [{ type: "skipole", x: 780, z: 585 }],
      gangTypes: ["lynx", "berggeist", "tatzelwurm", "wolf"]
    },
    {
      id: 67, city: "JURA FOREST", canton: "JU", country: "CH", isSBBHub: true, isForestZone: true, noCantonPost: true,
      name: "JURA SCHWARZWALD & CREUX DU VAN HAUNTED WOODS (JU)", shortName: "JURA MIST FOREST",
      subtitle: "👻 Swiss Folklore Spirits (Türst & Berggeist) & Wild Lynx! • Walk Left to Delémont CFF!",
      width: 2350, theme: "swiss_forest", forestRegion: "JURA & CREUX DU VAN SAGENWALD", kmPos: [-116, -12], walkLeft: 50, localBus: true,
      skyTop: "#0f172a", skyBottom: "#064e3b", groundTop: "#365314", groundBottom: "#1e293b", music: "boss",
      doors: [{ x: 1040, shopId: "swiss_forest_lodge", label: "CABANE DU JURA & FOLKLORE WARD", awning: "#047857" }],
      transitStops: [{ x: 390, mode: "sbb", label: "NOIRAIGUE / JURA FOREST CFF" }],
      props: [{ type: "pine", x: 680 }, { type: "pine", x: 1480 }, { type: "pine", x: 1920 }],
      initialWeapons: [{ type: "cowbell", x: 820, z: 585 }],
      gangTypes: ["berggeist", "lynx", "boar", "tatzelwurm"]
    },
    {
      id: 68, city: "PFYNWALD", canton: "VS", country: "CH", isSBBHub: true, isMountainZone: true, cantonAlps: true, isForestZone: true, noCantonPost: true,
      name: "PFYNWALD & ALETSCH ANCIENT ALPINE FOREST (VS)", shortName: "PFYNWALD FOREST",
      subtitle: "🐉 Legendary Alpine Tatzelwurm, Sennentuntschi Ghosts & Grizzlies! • Walk Left to Sion/Brig!",
      width: 2400, theme: "swiss_forest", forestRegion: "PFYNWALD & ALETSCH-ARVENWALD", kmPos: [-98, 142], walkLeft: 53, localBus: true,
      skyTop: "#1e1b4b", skyBottom: "#065f46", groundTop: "#3f6212", groundBottom: "#292524", music: "boss",
      doors: [{ x: 1060, shopId: "swiss_forest_lodge", label: "ALETSCH ARVENHÜTTE & HERBS", awning: "#b91c1c" }],
      transitStops: [{ x: 400, mode: "sbb", label: "SALGESCH / PFYNWALD SBB" }],
      props: [{ type: "pine", x: 700 }, { type: "pine", x: 1520 }, { type: "pine", x: 1960 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }],
      gangTypes: ["tatzelwurm", "berggeist", "bear", "lynx"]
    },
    {
      id: 69, city: "MEIRINGEN", canton: "BE", country: "CH", isSBBHub: true, isMountainZone: true, cantonAlps: true, isAirBaseZone: true, jetLaunchX: 620, noCantonPost: true,
      name: "MEIRINGEN SWISS AIR FORCE BASE — FREE FIGHTER JET DOGFIGHT!", shortName: "MEIRINGEN AIR BASE",
      subtitle: "✈️ Ride the Swiss Air Force Fighter Jet for FREE (CHF 0)! • [J] Nose Cannon • [K] Guided Missile!",
      width: 2550, theme: "air_base", kmPos: [-26, 82], walkLeft: 58, localBus: true,
      skyTop: "#090d16", skyBottom: "#0284c7", groundTop: "#475569", groundBottom: "#334155", music: "boss",
      doors: [],
      transitStops: [
        { x: 250, mode: "sbb", label: "MEIRINGEN ZENTRALBAHN / SBB" },
        { x: 430, mode: "rega", label: "🚁 REGA / AIR BASE HELIPAD" }
      ],
      props: [{ type: "flag", x: 540 }],
      initialWeapons: [],
      gangTypes: ["enemy_jet", "sky_gunship"]
    },
    {
      id: 70, city: "MAIENFELD", canton: "GR", country: "CH", isSBBHub: true, isMountainZone: true, cantonAlps: true, noCantonPost: true,
      name: "HEIDIDORF MAIENFELD — HEIDI'S ALP & ALM-ÖHI HUT (GR)", shortName: "HEIDIDORF (HEIDI)",
      subtitle: "🌼 Meet HEIDI & Goat Schwänli [E]! • Alm-Öhi's Alpine Hut • Walk Left to Chur HB / SBB IC3!",
      width: 2300, theme: "heididorf", kmPos: [80, 52], walkLeft: 65, localBus: true,
      skyTop: "#0284c7", skyBottom: "#bae6fd", groundTop: "#22c55e", groundBottom: "#15803d", music: "alps",
      doors: [{ x: 1120, shopId: "heididorf_hut", label: "ALM-ÖHI'S ALPINE HUT & DAIRY", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "MAIENFELD SBB / HEIDIDORF" },
        { x: 1860, mode: "rega", label: "🚁 REGA HELIPAD 1414 (TO CITIES)" }
      ],
      props: [{ type: "pine", x: 620 }, { type: "pine", x: 1460 }, { type: "flag", x: 1640 }],
      initialWeapons: [{ type: "cowbell", x: 940, z: 585 }],
      gangTypes: ["rowdy", "wolf"]
    },
    {
      id: 71, city: "LEIBSTADT", canton: "AG", country: "CH", isSBBHub: true, isNuclearPlantZone: true, tankDepotX: 600, noCantonPost: true,
      name: "KKW LEIBSTADT NUCLEAR POWER PLANT — TANK WARFARE & REACTOR TAKEOVER (AG)", shortName: "☢️ KKW LEIBSTADT NUCLEAR",
      subtitle: "🛡️ Board Swiss Panzer 87 Tank [E/F] & Smash Terrorist Tanks! • Secure 3 Reactor Consoles [E]!",
      width: 2860, theme: "nuclear_plant", kmPos: [-28, -32], walkLeft: 46, localBus: true,
      skyTop: "#1c1917", skyBottom: "#7f1d1d", groundTop: "#475569", groundBottom: "#334155", music: "boss",
      doors: [],
      transitStops: [
        { x: 240, mode: "sbb", label: "LEIBSTADT SBB / PLANT RAIL SPUR" },
        { x: 415, mode: "rega", label: "🚁 REGA NUCLEAR RESPONSE PAD" }
      ],
      props: [{ type: "flag", x: 515 }],
      nuclearConsoles: [
        { id: "cooling", x: 1620, label: "COOLING TOWER VALVE CONSOLE" },
        { id: "turbine", x: 2100, label: "TURBINE HALL CONTROL DESK" },
        { id: "reactor", x: 2560, label: "MAIN REACTOR CORE OVERRIDE" }
      ],
      initialWeapons: [],
      gangTypes: ["terrorist_commando", "terrorist_tank", "heavy_tank"]
    },
    {
      id: 72, city: "GOTTHARD", canton: "UR", country: "CH", isSBBHub: true, isBunkerZone: true, isMountainZone: true, noCantonPost: true,
      name: "GOTTHARD ALPINE FORTRESS BUNKER — SCHWEIZER RÉDUIT SIEGE (UR)", shortName: "🏔️ GOTTHARD BUNKER",
      subtitle: "🔒 Breach 2 Steel Blast Doors [E] • Clear Terrorists & Sentry Turrets • Reclaim Redoubt Vault!",
      width: 2880, theme: "swiss_bunker", kmPos: [14, 102], walkLeft: 56, localBus: true,
      skyTop: "#090d16", skyBottom: "#1e293b", groundTop: "#3f3f46", groundBottom: "#27272a", music: "boss",
      doors: [],
      transitStops: [
        { x: 225, mode: "sbb", label: "GÖSCHENEN / GOTTHARD SBB PORTAL" },
        { x: 390, mode: "rega", label: "🚁 REGA ALPINE BUNKER PAD" }
      ],
      props: [{ type: "flag", x: 500 }],
      bunkerGates: [
        { id: "gate1", x: 1290, consoleX: 1215, chamber: 1, label: "BLAST BULKHEAD #1 — ARMORY" },
        { id: "gate2", x: 2040, consoleX: 1965, chamber: 2, label: "BLAST BULKHEAD #2 — COMMAND VAULT" }
      ],
      bunkerTerminalX: 2620,
      initialWeapons: [{ type: "crate", x: 760, z: 585 }],
      gangTypes: ["terrorist_commando", "terrorist_heavy", "bunker_turret"]
    },

    // ==================== 73..86: 14 NEW LOCAL CANTONAL TRANSPORT HUBS & ICONIC SWISS LANDMARKS! ====================
    {
      id: 73, city: "SCHWYZ", canton: "SZ", country: "CH", isSBBHub: true, isMountainZone: true, noCantonPost: true,
      name: "ARTH-GOLDAU SBB & RIGI BAHNEN HUB (CANTON SZ)", shortName: "ARTH-GOLDAU (SZ)",
      subtitle: "🇨🇭 Major Gotthard Rail Junction & Arth-Rigi-Bahn! • Walk Right -> Schwyz SBB • SOB Voralpen-Express!",
      width: 2350, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "funicular", kmPos: [8, 36], localBus: true, walkRight: 55,
      skyTop: "#7f1d1d", skyBottom: "#93c5fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "RIGI BAHNEN & TIERPARK HALL (SZ)", awning: "#b91c1c" }],
      transitStops: [
        { x: 400, mode: "sbb", label: "ARTH-GOLDAU SBB / SOB GOTTHARD JUNCTION" },
        { x: 1640, mode: "bus", label: "ARTH-RIGI-BAHN & AUTO AG SCHWYZ" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "pine", x: 1380 }, { type: "flag", x: 1920 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 74, city: "SCHWYZ", canton: "SZ", country: "CH", isSBBHub: true, isMountainZone: true, noCantonPost: true,
      name: "EINSIEDELN BAROQUE ABBEY & SOB BAHNHOF (CANTON SZ)", shortName: "EINSIEDELN ABBEY (SZ)",
      subtitle: "🇨🇭 Iconic Kloster Einsiedeln & SOB S13! • Walk Left -> Schwyz SBB • Walk Right -> Brunnen & Stoos!",
      width: 2350, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "abbey", kmPos: [26, 28], localBus: true, walkLeft: 55, walkRight: 75,
      skyTop: "#1e3a8a", skyBottom: "#fef08a", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 1040, shopId: "canton_hall", label: "KLOSTER EINSIEDELN & GINGERBREAD (SZ)", awning: "#dc2626" }],
      transitStops: [
        { x: 400, mode: "sbb", label: "EINSIEDELN SOB BAHNHOF (S13 / S40)" },
        { x: 1640, mode: "bus", label: "KLOSTERPLATZ POSTAUTO (TO SATELL / PFÄFFIKON)" }
      ],
      props: [{ type: "fountain", x: 740 }, { type: "flag", x: 1920 }],
      initialWeapons: [{ type: "toblerone", x: 860, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 75, city: "SCHWYZ", canton: "SZ", country: "CH", isSBBHub: true, isMountainZone: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "BRUNNEN LAKE LUCERNE PIER & STOOSBAHN (CANTON SZ)", shortName: "BRUNNEN / STOOS (SZ)",
      subtitle: "🇨🇭 SGV Lake Lucerne Ship Pier + World's Steepest Stoosbahn Funicular! • Walk Left -> Einsiedeln!",
      width: 2650, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "funicular", kmPos: [12, 52], localBus: true, walkLeft: 74,
      skyTop: "#0369a1", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "alps",
      doors: [
        { x: 960, shopId: "canton_hall", label: "VICTORINOX SWISS KNIFE & STOOS HALL (SZ)", awning: "#dc2626" },
        { x: 1400, shopId: "limmat_hydro_shop", label: "🌊 VIERWALDSTÄTTERSEE BOAT & HYDRO DOCK", awning: "#0284c7" }
      ],
      transitStops: [
        { x: 380, mode: "sbb", label: "BRUNNEN SBB / STOOSBAHN VALLEY HUB" },
        { x: 1860, mode: "ship", label: "BRUNNEN SGV LAKE LUCERNE PIER & BUS 2" }
      ],
      props: [{ type: "pine", x: 660 }, { type: "flag", x: 2140 }],
      initialWeapons: [{ type: "skipole", x: 780, z: 520 }], gangTypes: ["rowdy", "punk"], waterEnemyCount: 2
    },
    {
      id: 76, city: "BERN", canton: "BE", country: "CH", localTram: true, localBus: true, hasSwimmableLake: true, isRiver: true, waterZStart: 540, noCantonPost: true,
      name: "BERN BÄRENPARK, ZYTGLOGGE & AARE RIVER (CANTON BE)", shortName: "BERN BÄRENPARK (BE)",
      subtitle: "🐻 Iconic Bernese Bear Park & Swimmable Aare! • Walk Left -> Bern HB • Bernmobil Tram 9 & Bus 12!",
      width: 2600, theme: "canton_sbb", cantonLandmark: "bundeshaus", kmPos: [-92, 29], walkLeft: 45,
      hasStreetTram: true, tramColor: "#dc2626", tramLabel: "9 BÄRENPARK",
      skyTop: "#1e3a8a", skyBottom: "#fde68a", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "BÄRENGRABEN & ZYTGLOGGE PAVILION (BE)", awning: "#b91c1c" }],
      transitStops: [
        { x: 400, mode: "tram", label: "ZYTGLOGGE / NYDEGG BERNMOBIL TRAM 9" },
        { x: 1760, mode: "bus", label: "BÄRENPARK BUS 12 & AARE SWIM QUAY" }
      ],
      props: [{ type: "clock", x: 700 }, { type: "fountain", x: 1420 }, { type: "flag", x: 2080 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 520 }], gangTypes: ["rowdy", "suit", "bear"], waterEnemyCount: 2
    },
    {
      id: 77, city: "THUN", canton: "BE", country: "CH", isSBBHub: true, localShip: true, localBus: true, noCantonPost: true,
      name: "THUN BAHNHOF, SCHLOSS & THUNERSEE PIER (CANTON BE)", shortName: "THUN / SCHLOSS (BE)",
      subtitle: "🇨🇭 Gateway to Berner Oberland! • SBB IC6/IC61/IC8, BLS Lake Thun Ship Pier & Schloss Thun!",
      width: 2300, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "castle", kmPos: [-74, 54],
      skyTop: "#0369a1", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1000, shopId: "canton_hall", label: "SCHLOSS THUN & OBERE HAUPTGASSE (BE)", awning: "#dc2626" }],
      transitStops: [
        { x: 400, mode: "sbb", label: "THUN SBB / BLS BAHNHOF (IC6 / IC61)" },
        { x: 1640, mode: "ship", label: "THUN BLS LAKE THUN SHIP PIER (TO INTERLAKEN)" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1920 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 78, city: "ZERMATT", canton: "VS", country: "CH", isSBBHub: true, isMountainZone: true, noCantonPost: true,
      name: "ZERMATT BAHNHOF & MATTERHORN GORNERGRAT (CANTON VS)", shortName: "ZERMATT MATTERHORN (VS)",
      subtitle: "🏔️ Car-Free Alpine Icon! • Matterhorn Gotthard Bahn (MGB), Gornergrat Bahn & 🚁 Rega Pad!",
      width: 2450, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "matterhorn", kmPos: [-86, 178], localBus: true,
      skyTop: "#0f172a", skyBottom: "#7dd3fc", groundTop: "#f1f5f9", groundBottom: "#cbd5e1", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "MATTERHORN MUSEUM & RACLETTE CHALET (VS)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "ZERMATT MGB BAHNHOF (GLACIER EXPRESS)" },
        { x: 1620, mode: "rega", label: "🚁 AIR ZERMATT / REGA 1414 HELIPAD" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "pine", x: 1340 }, { type: "flag", x: 1980 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["skier", "punk", "wolf"]
    },
    {
      id: 79, city: "MONTREUX", canton: "VD", country: "CH", isSBBHub: true, localShip: true, localBus: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "MONTREUX CFF, CHÂTEAU DE CHILLON & LAC LÉMAN (CANTON VD)", shortName: "MONTREUX / CHILLON (VD)",
      subtitle: "🏰 Lakeside Fortress & Riviera! • Walk Left -> Lausanne • GoldenPass Express & CGN Ship Pier!",
      width: 2600, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "castle", kmPos: [-152, 122], walkLeft: 52,
      skyTop: "#0284c7", skyBottom: "#fde68a", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "CHÂTEAU DE CHILLON & JAZZ HALL (VD)", awning: "#16a34a" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "MONTREUX CFF / GOLDENPASS EXPRESS" },
        { x: 1760, mode: "ship", label: "MONTREUX CGN LAKE PIER & VMCV BUS 201" }
      ],
      props: [{ type: "fountain", x: 700 }, { type: "flag", x: 2100 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },
    {
      id: 80, city: "ST. MORITZ", canton: "GR", country: "CH", isSBBHub: true, isMountainZone: true, noCantonPost: true,
      name: "ST. MORITZ RHB & BERNINA EXPRESS (CANTON GR)", shortName: "ST. MORITZ RHB (GR)",
      subtitle: "🏔️ Top of the World Engadin! • Rhätische Bahn Bernina & Glacier Express + 🚁 Rega Helipad!",
      width: 2450, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "viaduct", kmPos: [112, 118], localBus: true,
      skyTop: "#0c4a6e", skyBottom: "#bae6fd", groundTop: "#f1f5f9", groundBottom: "#cbd5e1", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "ENGADINER NUSTORTE & CORVIGLIA LODGE (GR)", awning: "#0284c7" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "ST. MORITZ RHB (BERNINA / GLACIER EXPRESS)" },
        { x: 1640, mode: "rega", label: "🚁 REGA ENGADIN / SAMEDAN HELIPAD" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "sbb_clock", x: 1320 }, { type: "flag", x: 1980 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["skier", "suit", "wolf"]
    },
    {
      id: 81, city: "BELLINZONA", canton: "TI", country: "CH", isSBBHub: true, localBus: true, noCantonPost: true,
      name: "BELLINZONA SBB & THREE UNESCO CASTLES (CANTON TI)", shortName: "BELLINZONA CASTLES (TI)",
      subtitle: "🏰 Capital of Ticino & Gotthard Rail Hub! • SBB IC2 / TILO to Lugano & Locarno + Castelgrande!",
      width: 2350, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "castle", kmPos: [42, 134],
      skyTop: "#1d4ed8", skyBottom: "#fca5a5", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "CASTELGRANDE & MERLOT GROTTO (TI)", awning: "#dc2626" }],
      transitStops: [
        { x: 400, mode: "sbb", label: "BELLINZONA SBB / TILO GOTTHARD HUB" },
        { x: 1640, mode: "bus", label: "AUTOPOSTALE TICINO (TO LOCARNO / LUGANO)" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1920 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 82, city: "SCHAFFHAUSEN", canton: "SH", country: "CH", isSBBHub: true, localBus: true, localShip: true, hasSwimmableLake: true, isRiver: true, waterZStart: 540, noCantonPost: true,
      name: "NEUHAUSEN RHEINFALL — EUROPE'S LARGEST WATERFALL (SH)", shortName: "RHEINFALL FALLS (SH)",
      subtitle: "🌊 Roaring Rhine Falls & Schloss Laufen! • Walk Left -> Schaffhausen SBB • SBB S9 & Boat Pier!",
      width: 2600, theme: "canton_sbb", cantonLake: true, cantonLandmark: "waterfall", kmPos: [5, -34], walkLeft: 59,
      skyTop: "#0369a1", skyBottom: "#fde047", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "SCHLOSS LAUFEN & RHEINFALL DECK (SH)", awning: "#eab308" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "NEUHAUSEN RHEINFALL SBB (S9 / S16)" },
        { x: 1760, mode: "ship", label: "RHEINFALL BOAT PIER & VBSH BUS 1" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 2080 }],
      initialWeapons: [{ type: "crate", x: 840, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 83, city: "RAPPERSWIL", canton: "SG", country: "CH", isSBBHub: true, localShip: true, localBus: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "RAPPERSWIL-JONA SBB, ROSE CASTLE & ZÜRICHSEE (CANTON SG)", shortName: "RAPPERSWIL CASTLE (SG)",
      subtitle: "🌹 Rose City Rail & Ship Hub! • SBB S5/S7/SOB Voralpen-Express & ZSG Lake Zürich Steamers!",
      width: 2600, theme: "canton_sbb", cantonLake: true, cantonLandmark: "castle", kmPos: [28, 18],
      skyTop: "#14532d", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "SCHLOSS RAPPERSWIL & KNIES KINDERZOO (SG)", awning: "#16a34a" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "RAPPERSWIL SBB / SOB VORALPEN-EXPRESS" },
        { x: 1760, mode: "ship", label: "RAPPERSWIL ZSG ZÜRICHSEE STEAMER PIER" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 2080 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 84, city: "GRUYÈRES", canton: "FR", country: "CH", isSBBHub: true, isMountainZone: true, localBus: true, noCantonPost: true,
      name: "GRUYÈRES CASTLE & TPF VILLAGE STATION (CANTON FR)", shortName: "GRUYÈRES CASTLE (FR)",
      subtitle: "🧀 Iconic Medieval Cheese Castle! • Walk Left -> Fribourg CFF • TPF Train & PostAuto!",
      width: 2300, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "castle", kmPos: [-134, 78], walkLeft: 48,
      skyTop: "#111827", skyBottom: "#e2e8f0", groundTop: "#d6ccc2", groundBottom: "#78716c", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "CHÂTEAU DE GRUYÈRES & FONDUE DAIRY (FR)", awning: "#1e293b" }],
      transitStops: [
        { x: 400, mode: "sbb", label: "GRUYÈRES TPF GARE (BULLE / FRIBOURG)" },
        { x: 1640, mode: "bus", label: "TPF POSTAUTO MOLÉSON & BROC CHOCOLAT" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1920 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "punk"]
    },
    {
      id: 85, city: "ANDERMATT", canton: "UR", country: "CH", isSBBHub: true, isMountainZone: true, localBus: true, noCantonPost: true,
      name: "ANDERMATT MGB, TEUFELSBRÜCKE & OBERALP (CANTON UR)", shortName: "ANDERMATT MGB (UR)",
      subtitle: "🏔️ Alpine Rail Crossroads! • Matterhorn Gotthard Bahn (Glacier Express), Teufelsbrücke & 🚁 Rega!",
      width: 2400, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "viaduct", kmPos: [14, 96],
      skyTop: "#0f172a", skyBottom: "#fde047", groundTop: "#f1f5f9", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "TEUFELSBRÜCKE & GOTTHARD PASS LODGE (UR)", awning: "#eab308" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "ANDERMATT MGB (GLACIER EXPRESS / OBERALP)" },
        { x: 1640, mode: "rega", label: "🚁 REGA GOTTHARD-ANDERMATT HELIPAD" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1940 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["skier", "punk", "wolf"]
    },
    {
      id: 86, city: "ZUG", canton: "ZG", country: "CH", isSBBHub: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "BAAR / ZUGERSEE PROMENADE & CRYPTO VALLEY (CANTON ZG)", shortName: "ZUGERSEE / BAAR (ZG)",
      subtitle: "🌊 Sunset Lake Zug Pier & Crypto Valley! • Walk Left -> Zug Bahnhof • Stadtbahn S1 & SGZ Ship!",
      width: 2550, theme: "canton_sbb", cantonLake: true, kmPos: [4, 23], walkLeft: 54,
      skyTop: "#0284c7", skyBottom: "#fde68a", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1000, shopId: "canton_hall", label: "CRYPTO VALLEY HUB & ZUGERSEE BISTRO (ZG)", awning: "#0284c7" }],
      transitStops: [
        { x: 380, mode: "bus", label: "BAAR / ZUG STADTBAHN S1 & ZVB BUS 3" },
        { x: 1740, mode: "ship", label: "ZUGERSEE SGZ SHIP PIER (TO ARTH / WALCHWIL)" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 2040 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    }
  ];

  const ENEMY_TEMPLATES = {
    rowdy: { type: "rowdy", name: "STREET ROWDY", level: 1, hp: 34, speed: 2.1, damage: 7, xp: 20, coins: [15, 28], shirt: "#2563eb", pants: "#1e293b", hair: "#854d0e", skin: "#f4c29f", style: "cap" },
    suit: { type: "suit", name: "SYNDICATE AGENT", level: 2, hp: 56, speed: 2.4, damage: 10, xp: 30, coins: [26, 45], shirt: "#334155", pants: "#0f172a", hair: "#eab308", skin: "#f6ccb0", style: "tie" },
    punk: { type: "punk", name: "ELITE ENFORCER", level: 3, hp: 80, speed: 2.65, damage: 13, xp: 42, coins: [38, 62], shirt: "#9333ea", pants: "#181827", hair: "#ef4444", skin: "#eab696", style: "mohawk" },
    biker: { type: "biker", isMotoGang: true, name: "IRON CHOPPER BIKER", level: 3, hp: 86, speed: 4.35, damage: 14, xp: 52, coins: [42, 72], shirt: "#18181b", pants: "#090d16", hair: "#ef4444", skin: "#eab696", style: "biker" },
    moto_captain: { type: "moto_captain", isMotoGang: true, superArmor: true, name: "HELLFIRE ROAD CAPTAIN", level: 4, hp: 118, speed: 4.75, damage: 17, xp: 68, coins: [56, 94], shirt: "#7f1d1d", pants: "#090d16", hair: "#facc15", skin: "#f4c29f", style: "moto_captain", scale: 1.08 },
    skier: { type: "skier", name: "ALPS SKI ACE", level: 3, hp: 76, speed: 6.9, damage: 12, xp: 45, coins: [42, 68], shirt: "#e11d48", pants: "#0f172a", hair: "#38bdf8", skin: "#f4c29f", style: "skier", onSkis: true },
    paraglider: { type: "paraglider", name: "SKY PARAGLIDER ACE", level: 4, hp: 92, speed: 4.8, damage: 14, xp: 58, coins: [50, 80], shirt: "#f97316", pants: "#0f172a", hair: "#fde047", skin: "#f4c29f", style: "skier", isParagliding: true },
    diver: { type: "diver", name: "HARBOUR SCUBA GOON", level: 2, hp: 54, speed: 2.3, damage: 10, xp: 34, coins: [28, 48], shirt: "#0d9488", pants: "#115e59", hair: "#facc15", skin: "#f4c29f", style: "diver", inWaterOnly: true },
    hydroflyer: { type: "hydroflyer", name: "HYDROFLYER JET-ACE", level: 3, hp: 78, speed: 3.85, damage: 13, xp: 48, coins: [44, 74], shirt: "#06b6d4", pants: "#0f172a", hair: "#fde047", skin: "#f4c29f", style: "hydroflyer", inWaterOnly: true, isHydroflying: true },
    // --- ANIMAL, BEAST & ROBO-CREATURE ENEMIES! ---
    bat: { type: "bat", isBeast: true, beastKind: "bat", isAerial: true, hoverY: 74, name: "SWOOPING NIGHT BAT", level: 2, hp: 40, speed: 3.3, damage: 9, xp: 28, coins: [22, 38], shirt: "#4c1d95", pants: "#1e1b4b", hair: "#ef4444", skin: "#6d28d9", style: "bat" },
    dog: { type: "dog", isBeast: true, beastKind: "dog", lowProfile: true, name: "GUARD ROTTWEILER", level: 2, hp: 46, speed: 3.45, damage: 10, xp: 28, coins: [20, 38], shirt: "#291d18", pants: "#090d16", hair: "#b45309", skin: "#78350f", style: "dog" },
    wolf: { type: "wolf", isBeast: true, beastKind: "wolf", lowProfile: true, name: "ALPINE TIMBER WOLF", level: 3, hp: 64, speed: 3.75, damage: 12, xp: 38, coins: [30, 52], shirt: "#64748b", pants: "#334155", hair: "#f8fafc", skin: "#94a3b8", style: "wolf" },
    bear: { type: "bear", isBeast: true, beastKind: "bear", superArmor: true, name: "BERNESE GRIZZLY BEAR", level: 4, hp: 124, speed: 2.0, damage: 16, xp: 64, coins: [54, 90], shirt: "#78350f", pants: "#451a03", hair: "#92400e", skin: "#b45309", style: "bear", scale: 1.18 },
    robodog: { type: "robodog", isBeast: true, beastKind: "robodog", lowProfile: true, name: "ETH QUAD ROBO-HOUND", level: 3, hp: 72, speed: 3.6, damage: 12, xp: 44, coins: [36, 62], shirt: "#eab308", pants: "#1e293b", hair: "#38bdf8", skin: "#facc15", style: "robodog" },
    boar: { type: "boar", isBeast: true, beastKind: "boar", lowProfile: true, name: "KÄFERBERG WILD BOAR", level: 3, hp: 68, speed: 3.25, damage: 13, xp: 38, coins: [28, 50], shirt: "#57534e", pants: "#292524", hair: "#f8fafc", skin: "#78716c", style: "boar" },
    swan: { type: "swan", isBeast: true, beastKind: "swan", inWaterOnly: true, name: "ANGRY LIMMAT SWAN", level: 2, hp: 50, speed: 2.85, damage: 11, xp: 34, coins: [26, 46], shirt: "#f8fafc", pants: "#e2e8f0", hair: "#f97316", skin: "#ffffff", style: "swan" },
    shark: { type: "shark", isBeast: true, beastKind: "shark", inWaterOnly: true, name: "HARBOUR REEF SHARK", level: 4, hp: 88, speed: 3.45, damage: 15, xp: 54, coins: [44, 74], shirt: "#475569", pants: "#1e293b", hair: "#cbd5e1", skin: "#94a3b8", style: "shark" },
    // --- SWISS FOREST WILD PREDATORS, SWISS FOLKLORE SPIRITS & AIR BASE AERIAL SQUADRONS! ---
    lynx: { type: "lynx", isBeast: true, beastKind: "lynx", lowProfile: true, name: "EURASIAN SHADOW LYNX", level: 3, hp: 78, speed: 4.45, damage: 14, xp: 48, coins: [36, 64], shirt: "#d97706", pants: "#78350f", hair: "#090d16", skin: "#fbbf24", style: "lynx" },
    tatzelwurm: { type: "tatzelwurm", isBeast: true, beastKind: "tatzelwurm", lowProfile: true, superArmor: true, name: "ALPINE TATZELWURM WYRM", level: 4, hp: 108, speed: 3.9, damage: 16, xp: 64, coins: [48, 84], shirt: "#15803d", pants: "#14532d", hair: "#a3e635", skin: "#4ade80", style: "tatzelwurm", scale: 1.12 },
    berggeist: { type: "berggeist", isBeast: true, beastKind: "berggeist", isAerial: true, hoverY: 44, isFolkloreGhost: true, name: "SENNENTUNTSCHI FOREST GHOST", level: 4, hp: 96, speed: 3.85, damage: 15, xp: 62, coins: [46, 82], shirt: "#38bdf8", pants: "#312e81", hair: "#e0f2fe", skin: "#bae6fd", style: "berggeist", scale: 1.08 },
    enemy_jet: { type: "enemy_jet", isBeast: true, beastKind: "enemy_jet", isAerial: true, hoverY: 118, isAirEnemy: true, name: "SYNDICATE VIPER JET", level: 4, hp: 112, speed: 5.25, damage: 15, xp: 68, coins: [58, 96], shirt: "#1e293b", pants: "#090d16", hair: "#ef4444", skin: "#475569", style: "enemy_jet", scale: 1.15 },
    sky_gunship: { type: "sky_gunship", isBeast: true, beastKind: "sky_gunship", isAerial: true, hoverY: 98, isAirEnemy: true, superArmor: true, name: "SYNDICATE ROTOR GUNSHIP", level: 4, hp: 136, speed: 3.65, damage: 17, xp: 76, coins: [64, 108], shirt: "#334155", pants: "#0f172a", hair: "#f97316", skin: "#64748b", style: "sky_gunship", scale: 1.18 },
    // --- TERRORIST SPECIAL OPS FORCES: NUCLEAR PLANT ARMORED TANKS, COMMANDOS, BUNKER TURRETS & COMMANDERS! ---
    terrorist_commando: { type: "terrorist_commando", isTerrorist: true, name: "TERRORIST COMMANDO", level: 3, hp: 82, speed: 2.95, damage: 13, xp: 48, coins: [38, 64], shirt: "#18181b", pants: "#27272a", hair: "#090d16", skin: "#eab696", style: "terrorist_commando" },
    terrorist_heavy: { type: "terrorist_heavy", isTerrorist: true, superArmor: true, name: "BUNKER HEAVY BREACHER", level: 4, hp: 126, speed: 2.35, damage: 16, xp: 66, coins: [52, 86], shirt: "#450a0a", pants: "#18181b", hair: "#dc2626", skin: "#eab696", style: "terrorist_heavy", scale: 1.12 },
    bunker_turret: { type: "bunker_turret", isBeast: true, beastKind: "bunker_turret", isTurret: true, isTerrorist: true, superArmor: true, name: "BUNKER SENTRY TURRET", level: 4, hp: 118, speed: 0, damage: 14, xp: 60, coins: [46, 76], shirt: "#3f3f46", pants: "#18181b", hair: "#ef4444", skin: "#71717a", style: "bunker_turret", scale: 1.1 },
    terrorist_tank: { type: "terrorist_tank", isBeast: true, beastKind: "terrorist_tank", isEnemyTank: true, isTerrorist: true, superArmor: true, name: "TERRORIST BATTLE TANK", level: 4, hp: 195, speed: 2.15, damage: 22, xp: 98, coins: [86, 134], shirt: "#27272a", pants: "#090d16", hair: "#ef4444", skin: "#3f3f46", style: "terrorist_tank", scale: 1.25 },
    heavy_tank: { type: "heavy_tank", isBeast: true, beastKind: "heavy_tank", isEnemyTank: true, isTerrorist: true, superArmor: true, name: "IRON GOLIATH SIEGE TANK", level: 5, hp: 255, speed: 1.8, damage: 26, xp: 135, coins: [112, 168], shirt: "#450a0a", pants: "#090d16", hair: "#f97316", skin: "#18181b", style: "heavy_tank", scale: 1.32 },
    nuclear_commander: { type: "nuclear_commander", isTerrorist: true, isNuclearBoss: true, superArmor: true, name: "COMMANDER KRYPTON (REACTOR)", level: 5, hp: 270, speed: 3.1, damage: 20, xp: 185, coins: [165, 225], shirt: "#7f1d1d", pants: "#090d16", hair: "#facc15", skin: "#f4c29f", style: "nuclear_commander", scale: 1.22 },
    bunker_commander: { type: "bunker_commander", isTerrorist: true, isBunkerBoss: true, superArmor: true, name: "IRON KOMMANDANT (REDOUBT)", level: 5, hp: 285, speed: 3.0, damage: 21, xp: 195, coins: [175, 235], shirt: "#1e293b", pants: "#090d16", hair: "#ef4444", skin: "#f4c29f", style: "bunker_commander", scale: 1.24 },
    fugitive: { type: "fugitive", name: "SYNDICATE STATION CHIEF", level: 4, hp: 130, speed: 3.0, damage: 15, xp: 90, coins: [95, 145], shirt: "#dc2626", pants: "#090d16", hair: "#f8fafc", skin: "#f2b895", style: "boss", scale: 1.15, isAirportCriminal: true },
    boss: { type: "boss", name: "BIG UELI", level: 6, hp: 350, speed: 2.75, damage: 20, xp: 250, coins: [120, 120], shirt: "#b91c1c", pants: "#111827", hair: "#facc15", skin: "#f2b895", style: "boss", scale: 1.3 }
  };

  // --- REGIONAL BEAST ENEMY ROSTER & 2.5D PLATFORMS / LADDERS / CHESTS / CRATES PER ZONE! ---
  function getZoneCantonCode(zone) {
    if (!zone) return null;
    if (zone.canton) return zone.canton;
    if (zone.city === "ZÜRICH") return "ZH";
    if (zone.city === "LUZERN") return "LU";
    if (zone.id === 8) return "OW"; // Mount Titlis (Engelberg, Canton Obwalden!)
    if (zone.id === 9 || zone.city === "INTERLAKEN") return "BE"; // Grindelwald First & Interlaken (Canton Bern!)
    if (zone.city === "BASEL") return "BS";
    if (zone.city === "GENÈVE") return "GE";
    if (zone.city === "LUGANO") return "TI";
    return null;
  }

  function getCantonInfo(code) {
    return SWISS_CANTONS.find((c) => c.code === code) || null;
  }

  function getCantonPostX(zone) {
    if (!zone || zone.noCantonPost) return null;
    const cCode = getZoneCantonCode(zone);
    if (!cCode || zone.towerFloor === 18) return null;
    const avoidXs = [
      ...(zone.doors || []).map((d) => d.x),
      ...(zone.transitStops || []).map((s) => s.x),
      ...(zone.elevators || []).map((e) => e.x),
      zone.foxtrailPost ? zone.foxtrailPost.x : -999
    ];
    if (zone.isParaglideZone) {
      const maxParaLand = (zone.cliffLaunchX || 740) - 95;
      for (const cand of [360, 560, 290, 620]) {
        if (cand <= maxParaLand && avoidXs.every((bx) => Math.abs(cand - bx) >= 110)) return cand;
      }
      return Math.min(maxParaLand, 350);
    }
    const preferred = Math.round(zone.width * 0.64);
    for (const off of [0, 150, -150, 290, -290, 420, -420]) {
      const cand = Math.max(260, Math.min(zone.width - 260, preferred + off));
      if (avoidXs.every((bx) => Math.abs(cand - bx) >= 135)) return cand;
    }
    return preferred;
  }

  // --- 🚲🛴 SWISS PUBLIBIKE & E-SCOOTER DOCKING STATIONS ACROSS SWITZERLAND (SHORT-DISTANCE RENTALS)! ---
  function hasMicromobilityStation(zone) {
    if (!zone || !isSwissZone(zone)) return false;
    if (
      zone.towerFloor > 1 ||
      zone.isSkiZone ||
      zone.isParaglideZone ||
      zone.isAirBaseZone ||
      zone.isNuclearPlantZone ||
      zone.isBunkerZone ||
      zone.isForestZone ||
      zone.isUetliberg ||
      zone.id === 8 ||
      zone.id === 9
    ) {
      return false;
    }
    return true;
  }

  function getZoneMicromobilityDockX(zone) {
    if (!hasMicromobilityStation(zone)) return null;
    const cPostX = getCantonPostX(zone);
    const avoidXs = [
      ...(zone.doors || []).map((d) => d.x),
      ...(zone.transitStops || []).map((s) => s.x),
      ...(zone.elevators || []).map((e) => e.x),
      zone.foxtrailPost ? zone.foxtrailPost.x : -999,
      cPostX !== null ? cPostX : -999
    ];
    const preferred = Math.round(zone.width * 0.34);
    for (const off of [0, -145, 145, 285, -260, 420, 560]) {
      const cand = Math.max(230, Math.min(zone.width - 240, preferred + off));
      if (avoidXs.every((bx) => Math.abs(cand - bx) >= 135)) return cand;
    }
    return Math.max(240, Math.min(zone.width - 240, preferred));
  }

  function getZoneBeastPool(zone) {
    if (!zone) return ["dog", "bat"];
    if (zone.isAirBaseZone) return ["enemy_jet", "sky_gunship"];
    if (zone.isNuclearPlantZone) return ["terrorist_commando", "terrorist_tank", "heavy_tank"];
    if (zone.isBunkerZone) return ["terrorist_commando", "terrorist_heavy", "bunker_turret"];
    if (zone.isForestZone) return ["lynx", "berggeist", "tatzelwurm", "wolf", "bear", "boar"];
    if (zone.theme === "heididorf") return ["wolf", "bear", "lynx"];
    if (zone.isParaglideZone) return ["bat"];
    if (zone.isSkiZone) return ["wolf", "bear"];
    if (zone.cantonAlps) return ["wolf", "bear", "boar"];
    const th = zone.theme || "";
    if (["poly", "honggerberg", "google", "cern", "roche", "silicon_valley", "toronto", "prime_interior"].includes(th)) {
      return th === "honggerberg" ? ["robodog", "boar", "bat"] : ["robodog", "bat"];
    }
    if (["zoo", "uetliberg", "interlaken", "luzern", "vancouver"].includes(th)) {
      return ["bear", "wolf", "bat"];
    }
    if (["irchel"].includes(th)) {
      return ["boar", "dog", "robodog"];
    }
    if (["grossmunster", "landesmuseum", "opernhaus", "munich", "london", "paris", "shanghai", "tokyo", "seoul"].includes(th)) {
      return ["bat", "dog", "boar"];
    }
    if (th === "airport") {
      return ["dog", "robodog"];
    }
    return ["dog", "bat", "boar"];
  }

  function getZoneWaterBeastPool(zone) {
    if (!zone) return ["diver", "swan"];
    if (["sydney", "vancouver", "singapore"].includes(zone.theme)) {
      return ["shark", "diver"];
    }
    return ["swan", "diver", "shark"];
  }

  function getZoneVerticalLayout(zone) {
    if (!zone || zone.isParaglideZone || zone.isAirBaseZone) {
      const airBoxes = zone && zone.isAirBaseZone
        ? [
            { id: `mbox_jet_1_${zone.id}`, x: 1180, z: 565, y: 112, floating: true },
            { id: `mbox_jet_2_${zone.id}`, x: 1840, z: 575, y: 118, floating: true }
          ]
        : [];
      return { platforms: [], ladders: [], chests: [], crates: [], mysteryBoxes: airBoxes, hazardKind: null };
    }
    if (zone.isNuclearPlantZone) {
      return {
        platforms: [],
        ladders: [],
        chests: [{ id: `chest_nuc_${zone.id}`, x: 2680, z: 536, y: 0, rewardChf: 180, rewardHp: 60, rewardMp: 50 }],
        crates: [
          { id: `crate_nuc_1_${zone.id}`, x: 960, z: 545, hp: 30, maxHp: 30, style: "ammo" },
          { id: `crate_nuc_2_${zone.id}`, x: 2290, z: 545, hp: 30, maxHp: 30, style: "ammo" }
        ],
        mysteryBoxes: [
          { id: `mbox_nuc_1_${zone.id}`, x: 1140, z: 585, y: 0, floating: false },
          { id: `mbox_nuc_2_${zone.id}`, x: 1920, z: 580, y: 0, floating: false }
        ],
        hazardKind: null
      };
    }
    if (zone.isBunkerZone) {
      return {
        platforms: [
          { id: `plat_bunk_armory_${zone.id}`, x: 1620, z: 518, w: 230, zHalf: 28, height: 112, style: "lab_catwalk", isCatwalk: true }
        ],
        ladders: [
          { id: `ladder_bunk_${zone.id}`, x: 1690, z: 518, bottomY: 0, topY: 112 }
        ],
        chests: [
          { id: `chest_bunk_1_${zone.id}`, x: 1580, z: 518, y: 112, rewardChf: 160, rewardHp: 75, rewardMp: 60 },
          { id: `chest_bunk_2_${zone.id}`, x: 2740, z: 540, y: 0, rewardChf: 200, rewardHp: 80, rewardMp: 60 }
        ],
        crates: [
          { id: `crate_bunk_1_${zone.id}`, x: 890, z: 545, hp: 28, maxHp: 28, style: "ammo" },
          { id: `crate_bunk_2_${zone.id}`, x: 1510, z: 585, hp: 28, maxHp: 28, style: "ammo" },
          { id: `crate_bunk_3_${zone.id}`, x: 2320, z: 545, hp: 28, maxHp: 28, style: "ammo" }
        ],
        mysteryBoxes: [
          { id: `mbox_bunk_1_${zone.id}`, x: 1020, z: 580, y: 0, floating: false },
          { id: `mbox_bunk_2_${zone.id}`, x: 1780, z: 585, y: 0, floating: false }
        ],
        hazardKind: null
      };
    }

    const cPostX = getCantonPostX(zone);
    const microDockX = getZoneMicromobilityDockX(zone);
    const blockedXs = [
      ...(zone.doors || []).map((d) => d.x),
      ...(zone.transitStops || []).map((s) => s.x),
      ...(zone.elevators || []).map((e) => e.x),
      zone.foxtrailPost ? zone.foxtrailPost.x : -999,
      cPostX !== null ? cPostX : -999,
      microDockX !== null ? microDockX : -999
    ];
    const findClearX = (preferred, minGap = 135) => {
      for (const offset of [0, 120, -120, 230, -230, 340, -340]) {
        const cand = Math.max(240, Math.min(zone.width - 260, preferred + offset));
        if (blockedXs.every((bx) => Math.abs(cand - bx) >= minGap)) {
          return cand;
        }
      }
      return Math.max(260, Math.min(zone.width - 260, preferred));
    };

    const th = zone.theme || "street";
    const isLab = ["poly", "honggerberg", "irchel", "google", "cern", "roche", "silicon_valley", "prime_lobby", "prime_interior", "prime_top"].includes(th);
    const isHistoric = ["grossmunster", "opernhaus", "landesmuseum", "munich", "london", "paris", "luzern", "basel"].includes(th);
    const lowStyle = zone.isSkiZone
      ? "ice_ledge"
      : isLab
      ? "tech_pod"
      : isHistoric
      ? "stone_ledge"
      : th === "airport"
      ? "cargo_pallet"
      : "street_awning";
    const highStyle = isLab ? "lab_catwalk" : isHistoric ? "stone_balcony" : "scaffold_deck";

    const maxLandZ = zone.hasSwimmableLake ? Math.min(514, (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 22) : 642;
    const catwalkZ = zone.hasSwimmableLake ? Math.min(maxLandZ - 14, zone.isIndoorPool ? 444 : 454) : 464;
    const midZ = Math.min(maxLandZ, zone.hasSwimmableLake ? (zone.isIndoorPool ? 464 : 492) : 548);

    const p1X = findClearX(Math.round(zone.width * 0.28), 115);
    const highX = findClearX(Math.round(zone.width * 0.56), 135);
    const p2X = findClearX(Math.round(zone.width * 0.78), 115);

    const platforms = [
      { id: `plat_low_1_${zone.id}`, x: p1X, z: midZ, w: 138, zHalf: 28, height: 52, style: lowStyle },
      { id: `plat_low_2_${zone.id}`, x: p2X, z: Math.min(maxLandZ, zone.hasSwimmableLake ? 506 : 604), w: 142, zHalf: 28, height: 54, style: lowStyle }
    ];
    const ladders = [];
    const chests = [];

    if (!zone.isSkiZone) {
      // High Upper Balcony / Scaffolding / Lab Catwalk + Climbable Ladder!
      const deckW = 248;
      const deckH = 128;
      platforms.push({
        id: `plat_high_${zone.id}`,
        x: highX,
        z: catwalkZ,
        w: deckW,
        zHalf: 30,
        height: deckH,
        style: highStyle,
        isCatwalk: true
      });

      // Stepping-stone mid platform nearby so player can EITHER climb the ladder OR parkour-jump up!
      const stepX = Math.max(210, Math.min(zone.width - 210, highX - 185));
      platforms.push({
        id: `plat_step_${zone.id}`,
        x: stepX,
        z: catwalkZ + 12,
        w: 112,
        zHalf: 26,
        height: 64,
        style: lowStyle
      });

      const ladX = highX + Math.round(deckW * 0.32);
      ladders.push({
        id: `ladder_${zone.id}`,
        x: ladX,
        z: catwalkZ,
        bottomY: 0,
        topY: deckH
      });

      chests.push({
        id: `chest_${zone.id}`,
        x: highX - 58,
        z: catwalkZ,
        y: deckH,
        opened: false
      });
    }

    const crates = [
      { x: Math.max(200, p1X + 95), z: Math.min(maxLandZ, zone.hasSwimmableLake ? 500 : 592), y: 0, kind: isHistoric ? "barrel" : "crate" },
      { x: p2X, z: platforms[1].z, y: 54, kind: isLab ? "tech_crate" : "crate" }
    ];

    // ? SERENDIPITY MYSTERY BOXES (Floating overhead to jump-bonk + on street/platforms — strictly spaced away from platforms!)
    const mbBlocked = [...blockedXs, p1X, p2X, highX];
    const mbOwnXs = [p1X, p2X, highX];
    const findClearMbX = (preferred, minGap = 130) => {
      const candidates = [];
      for (let x = 220; x <= zone.width - 220; x += 55) candidates.push(x);
      candidates.sort((a, b) => Math.abs(a - preferred) - Math.abs(b - preferred));
      for (const cand of candidates) {
        if (mbBlocked.every((bx) => Math.abs(cand - bx) >= minGap)) {
          mbBlocked.push(cand);
          mbOwnXs.push(cand);
          return cand;
        }
      }
      for (const cand of candidates) {
        if (mbOwnXs.every((bx) => Math.abs(cand - bx) >= 120)) {
          mbOwnXs.push(cand);
          return cand;
        }
      }
      return Math.max(220, Math.min(zone.width - 220, preferred));
    };
    const mb1X = findClearMbX(Math.round(zone.width * 0.42), 125);
    const mb2X = findClearMbX(Math.round(zone.width * 0.68), 125);
    const mysteryBoxes = [
      {
        id: `mbox_air_${zone.id}`,
        x: mb1X,
        z: Math.min(maxLandZ, 566),
        y: 72,
        floating: true
      },
      {
        id: `mbox_plat_${zone.id}`,
        x: p1X,
        z: midZ,
        y: 52,
        floating: false
      },
      {
        id: `mbox_late_${zone.id}`,
        x: mb2X,
        z: Math.min(maxLandZ, 584),
        y: zone.isSkiZone ? 0 : 68,
        floating: !zone.isSkiZone
      }
    ];

    const hazardKind = zone.isSkiZone
      ? "snowball"
      : th === "airport" || th === "hb"
      ? "luggage_cart"
      : isLab
      ? "laser_drone"
      : "barrel";

    return { platforms, ladders, chests, crates, mysteryBoxes, hazardKind };
  }

  // --- DAY / EVENING / NIGHT CLOCK & CITY-AUTHENTIC WEATHER PROFILES (SUNNY / RAINY / SNOWY)! ---
  function getTimeOfDayInfo(worldMinutes = 630) {
    const mins = ((Math.floor(worldMinutes) % 1440) + 1440) % 1440;
    const hh = String(Math.floor(mins / 60)).padStart(2, "0");
    const mm = String(mins % 60).padStart(2, "0");
    const clockStr = `${hh}:${mm}`;

    // Dawn: 05:30 (330) - 07:59 (479)
    // Day:  08:00 (480) - 17:29 (1049)
    // Dusk / Early Evening: 17:30 (1050) - 19:59 (1199)
    // Night: 20:00 (1200) - 05:29 (329)
    let phase = "day";
    let darkness = 0;
    if (mins >= 1200 || mins < 330) {
      phase = "night";
      darkness = 0.62;
    } else if (mins >= 1050) {
      phase = "dusk";
      darkness = 0.22 + ((mins - 1050) / 150) * 0.32;
    } else if (mins < 480) {
      phase = "dawn";
      darkness = 0.35 - ((mins - 330) / 150) * 0.3;
    }

    return {
      minutes: mins,
      clockStr,
      phase,
      isNight: phase === "night",
      isEveningOrNight: phase === "dusk" || phase === "night",
      darkness
    };
  }

  function getCityWeatherWeights(zone) {
    if (!zone) return { sunny: 0.6, rainy: 0.25, snowy: 0.15, indoor: false };
    if (zone.theme === "hallenbad" || zone.theme === "prime_interior" || zone.theme === "swiss_bunker") {
      return { sunny: 1, rainy: 0, snowy: 0, indoor: true };
    }
    if (zone.isSkiZone || zone.theme === "alps" || zone.theme === "cliff") {
      // High Alps (Titlis 3,020m / First 2,450m): Heavy Alpine Snow or Crisp Sun!
      return { sunny: 0.22, rainy: 0.0, snowy: 0.78, indoor: false };
    }
    if (zone.cantonAlps) {
      // Alpine Cantons (VS, GR, UR, SZ, OW, NW, GL, AR, AI): Frequent Alpine Snow & Crisp Sun!
      return { sunny: 0.38, rainy: 0.12, snowy: 0.50, indoor: false };
    }
    const city = zone.city || "ZÜRICH";
    if (city === "LONDON" || city === "VANCOUVER") {
      // Famous rainy maritime cities!
      return { sunny: 0.25, rainy: 0.62, snowy: 0.13, indoor: false };
    }
    if (city === "TORONTO" || city === "MUNICH" || city === "SEOUL" || zone.theme === "uetliberg") {
      // Crisp continental cities with frequent winter snow, sun & rain!
      return { sunny: 0.36, rainy: 0.24, snowy: 0.40, indoor: false };
    }
    if (city === "SINGAPORE") {
      // Equatorial tropics: Tropical Sun or Monsoon Rain (never snow!)
      return { sunny: 0.54, rainy: 0.46, snowy: 0.0, indoor: false };
    }
    if (city === "SYDNEY" || city === "USA" || city === "LUGANO") {
      // Sunny Mediterranean / Californian / Australian coast!
      return { sunny: 0.74, rainy: 0.26, snowy: 0.0, indoor: false };
    }
    if (city === "PARIS" || city === "SHANGHAI" || city === "TOKYO" || city === "BASEL" || city === "GENÈVE") {
      return { sunny: 0.46, rainy: 0.42, snowy: 0.12, indoor: false };
    }
    // Zürich, Luzern, Interlaken & Swiss Plateau: Balanced Sunny, Rainy & Snowy!
    return { sunny: 0.46, rainy: 0.30, snowy: 0.24, indoor: false };
  }

  function rollZoneWeather(zone, randVal = Math.random()) {
    const w = getCityWeatherWeights(zone);
    if (w.indoor) return "indoor";
    if (randVal < w.sunny) return "sunny";
    if (randVal < w.sunny + w.rainy) return "rainy";
    return "snowy";
  }

  function computeRoadDistanceKm(fromZoneId, toZoneId) {
    if (fromZoneId === toZoneId) return 0;
    if ((fromZoneId === 22 && toZoneId === 23) || (fromZoneId === 23 && toZoneId === 22)) return 42;
    const a = ZONES[fromZoneId].kmPos || [0, 0];
    const b = ZONES[toZoneId].kmPos || [0, 0];
    return Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.15));
  }

  function isSwissZone(z) {
    return Boolean(z && (getZoneCantonCode(z) || z.country === "CH"));
  }

  const MOUNTAIN_REGA_ZONES = new Set([8, 9, 30, 34, 69, 70, 71, 72, 78, 80, 85]);
  const SWISS_CITY_REGA_TARGETS = new Set([0, 1, 4, 5, 6, 10, 13, 16, 18, 33, 34, 44, 45, 52, 53, 55, 61, 65, 69, 70, 71, 72, 73, 75, 78, 80, 81, 83, 85]);

  // --- REAL-LIFE ZÜRICH, SWISS, REGA HELICOPTER, EUROPEAN & GLOBAL ROUTING RULES ---
  function getRouteTransportInfo(fromZoneId, toZoneId) {
    if (fromZoneId === toZoneId) {
      return { validModes: [], roadKm: 0, blockedReason: "You are already here!" };
    }

    const fromZ = ZONES[fromZoneId];
    const toZ = ZONES[toZoneId];
    const roadKm = computeRoadDistanceKm(fromZoneId, toZoneId);
    const canFlyRega = MOUNTAIN_REGA_ZONES.has(fromZoneId) && SWISS_CITY_REGA_TARGETS.has(toZoneId);

    // 1. Prime Tower Upper Floors (18 & 35) are Elevator-Only!
    if (fromZ.towerFloor > 1 || toZ.towerFloor > 1) {
      return { validModes: [], roadKm: 0, blockedReason: "Use the Prime Tower Glass Elevator inside!" };
    }

    // 2. Uetliberg (Zone 30, 871m): CAR-FREE MOUNTAIN! SZU S10 via Zürich HB (0) + Rega 1414 FROM mountain to cities!
    if (toZ.isUetliberg || fromZ.isUetliberg) {
      if (fromZoneId === 0 && toZoneId === 30) {
        return { validModes: ["sbb"], roadKm, blockedReason: null };
      }
      if (fromZoneId === 30 && toZoneId === 0) {
        return { validModes: ["sbb", "rega"], roadKm, blockedReason: null };
      }
      if (fromZoneId === 30 && canFlyRega) {
        return { validModes: ["rega"], roadKm, blockedReason: null };
      }
      return {
        validModes: [],
        roadKm,
        blockedReason: fromZ.isUetliberg
          ? "Board SZU S10 to ZÜRICH HB or fly 🚁 REGA 1414 to Swiss cities!"
          : "Uetliberg is car-free! Go to ZÜRICH HB first to board the SZU S10 Uetlibergbahn!"
      };
    }

    // 3. USA: SFO <-> Silicon Valley
    if (fromZ.city === "USA" && toZ.city === "USA") {
      return { validModes: ["taxi", "mobility"], roadKm: 42, blockedReason: null };
    }

    // 3b. CANADA: Toronto (37) <-> Vancouver (38) via VIA Rail "The Canadian" or Flight!
    if (fromZ.city === "CANADA" && toZ.city === "CANADA") {
      return { validModes: ["sbb", "flight"], roadKm, blockedReason: null };
    }

    // 4. International (Munich, Paris, London, Canada, USA, Seoul, Singapore, APAC)
    if (!isSwissZone(fromZ) || !isSwissZone(toZ)) {
      // 4a. Swiss <-> MUNICH: SBB EuroCity EC 196 (from Swiss SBB Hubs) OR Flight (from Swiss Intl Airports)!
      if ((isSwissZone(fromZ) && toZ.city === "MUNICH") || (fromZ.city === "MUNICH" && isSwissZone(toZ))) {
        const mModes = [];
        const swZ = isSwissZone(fromZ) ? fromZ : toZ;
        if (swZ.isSBBHub) mModes.push("sbb");
        if (swZ.isIntlAirport) mModes.push("flight");
        if (mModes.length > 0) return { validModes: mModes, roadKm, blockedReason: null };
        return {
          validModes: [],
          roadKm,
          blockedReason: "Board SBB EuroCity EC 196 at Zürich HB / Basel / ZRH, or fly from an Airport!"
        };
      }

      // 4b. MUNICH <-> PARIS: High-speed ICE / TGV OR Flight!
      if ((fromZ.city === "MUNICH" && toZ.city === "PARIS") || (fromZ.city === "PARIS" && toZ.city === "MUNICH")) {
        return { validModes: ["tgv", "flight"], roadKm, blockedReason: null };
      }

      // 4c. PARIS <-> LONDON: Real EUROSTAR 9014 under the Channel Tunnel OR Flight!
      if ((fromZ.city === "PARIS" && toZ.city === "LONDON") || (fromZ.city === "LONDON" && toZ.city === "PARIS")) {
        return { validModes: ["tgv", "flight"], roadKm, blockedReason: null };
      }

      // 4d. Swiss <-> PARIS: TGV Lyria OR Flight!
      if ((isSwissZone(fromZ) && toZ.city === "PARIS") || (fromZ.city === "PARIS" && isSwissZone(toZ))) {
        const pModes = [];
        if (fromZ.hasTGV && toZ.hasTGV) pModes.push("tgv");
        if (fromZ.isIntlAirport && toZ.isIntlAirport) pModes.push("flight");
        if (pModes.length > 0) return { validModes: pModes, roadKm, blockedReason: null };
        return {
          validModes: [],
          roadKm,
          blockedReason: "To reach PARIS: Board TGV Lyria at Zürich HB / Basel / Genève, OR fly from ZRH/GVA/BSL Airport!"
        };
      }

      // 4e. International Flights between Airports (including United to/from SFO & Vancouver!)
      if (fromZ.isIntlAirport && toZ.isIntlAirport) {
        const useUnited = fromZ.id === 22 || toZ.id === 22; // SFO United Hub!
        return { validModes: [useUnited ? "united" : "flight"], roadKm, blockedReason: null };
      }

      if (toZ.city === "LONDON") {
        return {
          validModes: [],
          roadKm,
          blockedReason: "To reach LONDON: Ride Eurostar from PARIS, OR fly from ZRH / BSL / GVA / Munich Airport!"
        };
      }
      if (toZ.id === 23) return { validModes: [], roadKm, blockedReason: "Fly UNITED to SFO AIRPORT first, then take a Taxi (42 km) to Silicon Valley!" };
      if (fromZ.id === 23) return { validModes: [], roadKm, blockedReason: "Take a Taxi back to SFO AIRPORT first!" };
      return { validModes: [], roadKm, blockedReason: "Go to an International Airport (ZRH, GVA, BSL, Munich, Paris, London, Toronto, Vancouver or SFO) to fly!" };
    }

    // 5. Car-Free Swiss Alpine Peaks (Ski Peak 8 & Paraglide Cliff 9): Gondola + Rega 1414 FROM Mountains to Cities!
    if (toZ.carFree || fromZ.carFree) {
      const gondolaPairs = new Set(["7-8", "8-7", "7-9", "9-7", "8-9", "9-8"]);
      const peakModes = [];
      if (gondolaPairs.has(`${fromZoneId}-${toZoneId}`)) peakModes.push("gondola");
      if (canFlyRega) peakModes.push("rega");
      if (peakModes.length > 0) {
        return { validModes: peakModes, roadKm, blockedReason: null };
      }
      return { validModes: [], roadKm, blockedReason: "Travel to LUZERN -> KRIENS BASE first for the Gondola!" };
    }

    // 6. Swiss Intercity & Short-Distance PubliBike / E-Scooter Travel!
    const modes = [];
    const microModes = [];
    if (hasMicromobilityStation(fromZ) && hasMicromobilityStation(toZ)) {
      if (roadKm <= 18) microModes.push("publibike");
      if (roadKm <= 12) microModes.push("escooter");
    }

    // Inter-cantonal Lake Steamers (Luzern <-> Brunnen, Lausanne <-> Montreux, Thun <-> Interlaken, Rapperswil <-> Lake Zürich)!
    const shipPairs = new Set([
      "6-75", "75-6",
      "52-79", "79-52",
      "77-34", "34-77",
      "83-3", "3-83",
      "54-86", "86-54",
      "59-82", "82-59"
    ]);
    const sameCanton = getZoneCantonCode(fromZ) && getZoneCantonCode(fromZ) === getZoneCantonCode(toZ);

    if (fromZ.city !== toZ.city && !sameCanton) {
      if (fromZ.isSBBHub && toZ.isSBBHub) {
        modes.push("sbb");
        if (shipPairs.has(`${fromZoneId}-${toZoneId}`)) modes.push("ship");
        modes.push(...microModes, "mobility", "taxi");
        if (canFlyRega) modes.push("rega");
        return { validModes: modes, roadKm, blockedReason: null };
      }
      if (shipPairs.has(`${fromZoneId}-${toZoneId}`)) {
        modes.push("ship", ...microModes, "mobility", "taxi");
        if (canFlyRega) modes.push("rega");
        return { validModes: modes, roadKm, blockedReason: null };
      }
      if (roadKm <= 38) {
        modes.push(...microModes, "mobility", "taxi");
        if (canFlyRega) modes.push("rega");
        return { validModes: modes, roadKm, blockedReason: null };
      }
      if (canFlyRega) {
        return { validModes: ["rega"], roadKm, blockedReason: null };
      }
      return {
        validModes: [],
        roadKm,
        blockedReason: "Go to your city's main SBB Bahnhof first for InterCity travel (PubliBike/E-Scooter is for short distance <= 18 km)!"
      };
    }

    // Intra-Canton Local Swiss Transport (SBB / SOB / MGB / RhB / TPF / Bernmobil / Auto AG Schwyz / Lake Ship)!
    if (sameCanton && fromZ.city !== "ZÜRICH") {
      if (fromZ.isSBBHub && toZ.isSBBHub) modes.push("sbb");
      if (fromZ.localTram && toZ.localTram) modes.push("tram");
      if (fromZ.localBus && toZ.localBus) modes.push("bus");
      if (shipPairs.has(`${fromZoneId}-${toZoneId}`) || (fromZ.localShip && toZ.localShip)) modes.push("ship");
      if (modes.length === 0) modes.push("bus");
      modes.push(...microModes, "mobility", "taxi");
      if (canFlyRega) modes.push("rega");
      return { validModes: modes, roadKm, blockedReason: null };
    }

    // 7. Real-Life Zürich S-Bahn + VBZ Tram / Bus / ZSG Ship + Short-Distance PubliBike & E-Scooter!
    if (fromZ.city === "ZÜRICH") {
      const sBahnSet = new Set([0, 28, 31, 4, 32, 18, 3, 66]); // HB, Stadelhofen, Oerlikon, ZRH Airport, Altstetten, Hardbrücke/Prime, Enge/Lake, Sihlwald SZU S4!
      if (sBahnSet.has(fromZoneId) && sBahnSet.has(toZoneId)) {
        modes.push("sbb");
      }
      // Real VBZ Tram network (Tram 6 to Zoo/ETH, Tram 11 to Stadelhofen/Oerlikon, Tram 10 Oerlikon-ZRH, Tram 4 HB-Stadelhofen-Hardbrücke-Altstetten)
      if (fromZ.localTram && toZ.localTram) {
        // Tram 10 only runs to ZRH Airport via Oerlikon/HB/Bahnhofstr, not direct from Altstetten/Zoo without transfer, or keep realistic connections:
        modes.push("tram");
      }
      if (fromZ.localBus && toZ.localBus) {
        modes.push("bus");
      }
      const limmatShipSet = new Set([42, 40, 28, 3]); // Landesmuseum, Grossmünster/Limmatquai, Stadelhofen/Bellevue, Bürkliplatz/Lake
      if (limmatShipSet.has(fromZoneId) && limmatShipSet.has(toZoneId)) {
        modes.push("ship");
      }
      if (modes.length === 0) modes.push("bus");
      modes.push(...microModes, "mobility", "taxi");
      return { validModes: modes, roadKm, blockedReason: null };
    }

    // Other Swiss Cities (Luzern VBL, Basel BVB, Genève TPG, Lugano TPL + PubliBike / E-Scooter)
    if (fromZ.isSBBHub && toZ.isSBBHub) modes.push("sbb");
    if (fromZ.localTram && toZ.localTram) modes.push("tram");
    if (fromZ.localBus && toZ.localBus) modes.push("bus");
    if (modes.length === 0) modes.push("bus");
    modes.push(...microModes, "mobility", "taxi");

    return { validModes: modes, roadKm, blockedReason: null };
  }

  // --- REAL-WORLD AIRLINES & AIRCRAFT LIVERIES BY ROUTE! ---
  function getRealAirlineInfo(fromId, toId, mode) {
    const fZ = ZONES[fromId];
    const tZ = ZONES[toId];
    const fCity = fZ.city;
    const tCity = tZ.city;
    const pair = `${fCity}->${tCity}`;

    // 1. US / SFO Hub -> UNITED AIRLINES
    if (mode === "united" || fCity === "USA" || tCity === "USA") {
      const fNo = fCity === "CANADA" || tCity === "CANADA" ? "UA-1482" : fZ.region === "APAC" || tZ.region === "APAC" ? "UA-893" : "UA-45";
      const stops =
        fCity === "CANADA" || tCity === "CANADA"
          ? [fZ.shortName, "Cascade Range", "Oregon Coast", tZ.shortName]
          : fZ.region === "APAC" || tZ.region === "APAC"
          ? [fZ.shortName, "Pacific Jetstream", "International Date Line", tZ.shortName]
          : [fZ.shortName, "North Atlantic Airspace", "Rocky Mountains", tZ.shortName];
      return {
        airlineKey: "united",
        airlineName: "UNITED AIRLINES",
        lineBadge: `UNITED AIRLINES ${fNo}`,
        badgeColor: "#1d4ed8",
        stops
      };
    }

    // 2. Domestic Canada & Transatlantic Canada -> AIR CANADA
    if (fCity === "CANADA" && tCity === "CANADA") {
      return {
        airlineKey: "air_canada",
        airlineName: "AIR CANADA",
        lineBadge: "AIR CANADA AC-103",
        badgeColor: "#dc2626",
        stops: fromId === 38
          ? ["Vancouver Int'l (YVR)", "Canadian Rockies", "Great Lakes", "Toronto Pearson (YYZ)"]
          : ["Toronto Pearson (YYZ)", "Great Lakes", "Canadian Rockies", "Vancouver Int'l (YVR)"]
      };
    }

    // 3. Match Flagship Carrier of Departure Airport (or Arrival Hub)!
    const hubOrder = [fCity, tCity];
    for (const hub of hubOrder) {
      if (hub === "SEOUL") {
        const fNo = tCity === "SHANGHAI" || fCity === "SHANGHAI" ? "KE-893" : "KE-645";
        const mid = tCity === "SHANGHAI" || fCity === "SHANGHAI" ? "Yellow Sea Airspace" : "East Asia Airway";
        return {
          airlineKey: "korean",
          airlineName: "KOREAN AIR 대한항공",
          lineBadge: `KOREAN AIR ${fNo}`,
          badgeColor: "#0284c7",
          stops: [fZ.shortName, mid, tZ.shortName]
        };
      }
      if (hub === "SHANGHAI") {
        const fNo = tCity === "SEOUL" || fCity === "SEOUL" ? "MU-5042" : "MU-219";
        return {
          airlineKey: "china_eastern",
          airlineName: "CHINA EASTERN 東方航空",
          lineBadge: `CHINA EASTERN ${fNo}`,
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "East China Sea", tZ.shortName]
        };
      }
      if (hub === "SINGAPORE") {
        return {
          airlineKey: "singapore",
          airlineName: "SINGAPORE AIRLINES",
          lineBadge: "SINGAPORE AIRLINES SQ-608",
          badgeColor: "#d97706",
          stops: [fZ.shortName, "South China Sea", tZ.shortName]
        };
      }
      if (hub === "TOKYO") {
        return {
          airlineKey: "ana",
          airlineName: "ANA • ALL NIPPON AIRWAYS",
          lineBadge: "ANA ALL NIPPON NH-862",
          badgeColor: "#1d4ed8",
          stops: [fZ.shortName, "Pacific / Sea of Japan", tZ.shortName]
        };
      }
      if (hub === "SYDNEY") {
        return {
          airlineKey: "qantas",
          airlineName: "QANTAS AIRWAYS",
          lineBadge: "QANTAS QF-81",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Coral Sea / Equator", tZ.shortName]
        };
      }
      if (hub === "CANADA") {
        return {
          airlineKey: "air_canada",
          airlineName: "AIR CANADA",
          lineBadge: "AIR CANADA AC-879",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "North Atlantic Track", tZ.shortName]
        };
      }
      if (hub === "LONDON") {
        return {
          airlineKey: "ba",
          airlineName: "BRITISH AIRWAYS",
          lineBadge: "BRITISH AIRWAYS BA-712",
          badgeColor: "#1e3a8a",
          stops: [fZ.shortName, pair.includes("CANADA") ? "North Atlantic" : "English Channel", tZ.shortName]
        };
      }
      if (hub === "MUNICH") {
        return {
          airlineKey: "lufthansa",
          airlineName: "LUFTHANSA",
          lineBadge: "LUFTHANSA LH-1188",
          badgeColor: "#1e3a8a",
          stops: [fZ.shortName, "Bavaria / Rhine Airspace", tZ.shortName]
        };
      }
      if (hub === "PARIS") {
        return {
          airlineKey: "air_france",
          airlineName: "AIR FRANCE",
          lineBadge: "AIR FRANCE AF-1115",
          badgeColor: "#1d4ed8",
          stops: [fZ.shortName, "Western Europe FL360", tZ.shortName]
        };
      }
      if (isSwissZone(hub === fCity ? fZ : tZ)) {
        return {
          airlineKey: "swiss",
          airlineName: "SWISS INTERNATIONAL AIR LINES",
          lineBadge: "SWISS LX-138",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Swiss Alps / FL380", tZ.shortName]
        };
      }
    }

    // 11. SWISS HUB ROUTES (ZRH / BSL / GVA <-> World) -> SWISS INTERNATIONAL AIR LINES (LX)
    return {
      airlineKey: "swiss",
      airlineName: "SWISS INTERNATIONAL AIR LINES",
      lineBadge: "SWISS LX-138",
      badgeColor: "#dc2626",
      stops: [fZ.shortName, "Swiss Alps / FL380", tZ.shortName]
    };
  }
  function getLineRouteDetails(fromId, toId, mode) {
    const fZ = ZONES[fromId];
    const tZ = ZONES[toId];
    const pair = `${fromId}->${toId}`;
    const revPair = `${toId}->${fromId}`;

    function orient(arr, reversed) {
      return reversed ? [...arr].reverse() : arr;
    }

    // 1. SZU S10 UETLIBERGBAHN & SZU S4 SIHLTALBAHN (Real intermediate stations!)
    if (pair === "0->30" || revPair === "0->30") {
      return {
        lineBadge: "SZU S10 • UETLIBERGBAHN",
        badgeColor: "#ea580c",
        isSZU: true,
        stops: orient(
          ["Zürich HB (Gleis 22)", "Zürich Selnau", "Zürich Binz", "Zürich Friesenberg", "Zürich Triemli", "Uitikon Waldegg", "Uetliberg"],
          fromId === 30
        )
      };
    }
    if (mode === "sbb" && (fromId === 66 || toId === 66) && fZ.city === "ZÜRICH" && tZ.city === "ZÜRICH") {
      return {
        lineBadge: "SZU S4 • SIHLTALBAHN",
        badgeColor: "#15803d",
        isSZU: true,
        stops: orient(
          [toId === 66 ? fZ.shortName : tZ.shortName, "Zürich Selnau", "Zürich Saalsporthalle", "Adliswil", "Langnau-Gattikon", "Sihlwald"],
          fromId === 66
        )
      };
    }

    // 2. ZOO ZÜRICH REAL VBZ TRAM 6 / TRAM 5!
    if (mode === "tram" && (fromId === 29 || toId === 29)) {
      const toZoo = toId === 29;
      const other = toZoo ? fromId : toId;
      let chain = ["Zürich HB / Bahnhofquai", "Central", "ETH / Universitätsspital", "Platte", "Kirche Fluntern", "Zoo"];
      let lineName = "VBZ TRAM 6";
      if (other === 1) {
        chain = ["Paradeplatz / Bahnhofstr.", "Rennweg", "Central", "ETH / Universitätsspital", "Kirche Fluntern", "Zoo"];
      } else if (other === 28 || other === 3) {
        lineName = "VBZ TRAM 5 / 6";
        chain = [other === 3 ? "Bürkliplatz" : "Bhf. Stadelhofen", "Bellevue", "Kunsthaus", "Platte", "Kirche Fluntern", "Zoo"];
      } else if (other === 5) {
        chain = ["ETH / Universitätsspital", "Platte", "Voltastrasse", "Kirche Fluntern", "Zoo"];
      }
      return { lineBadge: lineName, badgeColor: "#b45309", stops: orient(chain, !toZoo) };
    }

    // 3. REAL ZÜRICH VBZ TRAM LINES (Tram 4, Tram 9, Tram 10, Tram 11, Tram 15)!
    if (mode === "tram" && fZ.city === "ZÜRICH" && tZ.city === "ZÜRICH") {
      // Tram 10 Glattalbahn: HB <-> ETH/Unispital <-> USZ/UZH Irchel (44) <-> Oerlikon (31) <-> ZRH Airport (4)
      if (fromId === 4 || toId === 4) {
        const toAir = toId === 4;
        const other = toAir ? fromId : toId;
        const startStops =
          other === 31
            ? ["Bhf. Oerlikon Ost", "Leutschenbach", "Glattpark", "Lindberghplatz", "Glattbrugg", "Zürich Flughafen"]
            : other === 44
            ? ["Universität Irchel", "Milchbuck", "Sternen Oerlikon", "Bhf. Oerlikon Ost", "Glattpark", "Zürich Flughafen"]
            : ["Bahnhofplatz / HB", "ETH / Unispital", "Universität Irchel", "Milchbuck", "Bhf. Oerlikon Ost", "Zürich Flughafen"];
        return { lineBadge: "VBZ TRAM 10 (GLATTALBAHN)", badgeColor: "#db2777", stops: orient(startStops, !toAir) };
      }
      // Tram 9 / Tram 10 serving USZ / UZH Irchel (44)!
      if (fromId === 44 || toId === 44) {
        const toIrchel = toId === 44;
        const other = toIrchel ? fromId : toId;
        if ([31, 33].includes(other)) {
          return {
            lineBadge: "VBZ TRAM 10 / 14",
            badgeColor: "#db2777",
            stops: orient(["Universität Irchel", "Milchbuck", "Sternen Oerlikon", other === 33 ? "Hallenbad Oerlikon" : "Bhf. Oerlikon"], toIrchel)
          };
        }
        if ([28, 41, 40, 3].includes(other)) {
          return {
            lineBadge: "VBZ TRAM 9",
            badgeColor: "#4f46e5",
            stops: orient([toIrchel ? fZ.shortName : tZ.shortName, "Bellevue", "Kunsthaus", "ETH / Universitätsspital", "Haldenbach", "Universität Irchel"], !toIrchel)
          };
        }
        return {
          lineBadge: "VBZ TRAM 10",
          badgeColor: "#db2777",
          stops: orient([toIrchel ? fZ.shortName : tZ.shortName, "Central", "ETH / Universitätsspital", "Haldenbach", "Universität Irchel"], !toIrchel)
        };
      }
      // Tram 11: Lake/Opernhaus/Stadelhofen/Bahnhofstr/Landesmuseum <-> HB <-> Oerlikon <-> Hallenbad Oerlikon (33)
      if ([31, 33].includes(fromId) || [31, 33].includes(toId)) {
        if ((fromId === 31 && toId === 33) || (fromId === 33 && toId === 31)) {
          return {
            lineBadge: "VBZ TRAM 11 / BUS 63",
            badgeColor: "#15803d",
            stops: orient(["Bhf. Oerlikon", "Sternen Oerlikon", "Messe / Hallenstadion", "Hallenbad Oerlikon"], fromId === 33)
          };
        }
        const toNorth = [31, 33].includes(toId);
        const endStop = (toNorth ? toId : fromId) === 33 ? "Hallenbad Oerlikon" : "Bhf. Oerlikon";
        return {
          lineBadge: "VBZ TRAM 11",
          badgeColor: "#15803d",
          stops: orient(
            [toNorth ? fZ.shortName : tZ.shortName, "Zürich HB / Bahnhofquai", "Schaffhauserplatz", "Bucheggplatz", "Sternen Oerlikon", endStop],
            !toNorth
          )
        };
      }
      // Real VBZ Tram 4 Spine: Stadelhofen (28) <-> Opernhaus/Bellevue (41) <-> Helmhaus/Grossmünster (40) <-> Landesmuseum/Bahnhofquai (42) <-> HB (0) <-> Hardbrücke/Prime (18) <-> Altstetten (32)!
      const tram4Ordered = [
        { id: 28, name: "Bhf. Stadelhofen" },
        { id: 41, name: "Opernhaus / Bellevue" },
        { id: 3, name: "Bellevue / Bürkliplatz" },
        { id: 40, name: "Helmhaus / Grossmünster" },
        { id: 1, name: "Rathaus / Rennweg" },
        { id: 42, name: "Bahnhofquai / Landesmuseum" },
        { id: 0, name: "Zürich HB" },
        { id: 18, name: "Schiffbau / Bhf. Hardbrücke" },
        { id: 32, name: "Bhf. Altstetten Nord" }
      ];
      if ([18, 32, 40, 41, 42].includes(fromId) || [18, 32, 40, 41, 42].includes(toId)) {
        const iA = tram4Ordered.findIndex((x) => x.id === fromId);
        const iB = tram4Ordered.findIndex((x) => x.id === toId);
        if (iA !== -1 && iB !== -1) {
          const rawSlice = iA < iB ? tram4Ordered.slice(iA, iB + 1) : tram4Ordered.slice(iB, iA + 1).reverse();
          // Keep start/end + true Tram 4 intermediate stops
          const cleanSlice = rawSlice.filter((s, idx) => idx === 0 || idx === rawSlice.length - 1 || ![1, 3].includes(s.id));
          if (cleanSlice.length === 2) {
            cleanSlice.splice(1, 0, { name: "Rudolf-Brun-Brücke / Limmatquai" });
          }
          return { lineBadge: "VBZ TRAM 4", badgeColor: "#1d4ed8", stops: cleanSlice.map((s) => s.name) };
        }
      }
      // Tram 11 Central Zürich (HB <-> Bahnhofstr <-> Bürkliplatz <-> Opernhaus/Bellevue <-> Stadelhofen)
      return {
        lineBadge: "VBZ TRAM 11",
        badgeColor: "#15803d",
        stops: [fZ.shortName, "Rennweg / Paradeplatz", "Bellevue / Opernhaus", tZ.shortName]
      };
    }

    // 4. REAL ETH LINK SCIENCE CITY SHUTTLE, BUS 80, BUS 69 & TROLLEYBUS 31!
    if (mode === "bus" && fZ.city === "ZÜRICH" && tZ.city === "ZÜRICH") {
      if (fromId === 43 || toId === 43) {
        const toHongg = toId === 43;
        const other = toHongg ? fromId : toId;
        if ([0, 5, 44, 42].includes(other)) {
          const eStops =
            other === 44
              ? ["USZ / UZH Irchel", "Bucheggplatz", "ETH Hönggerberg"]
              : ["ETH Zentrum / Polyterrasse", "Haldenegg (Zürich HB)", "USZ / UZH Irchel", "ETH Hönggerberg"];
          return { lineBadge: "ETH LINK • CAMPUS SHUTTLE", badgeColor: "#1d4ed8", stops: orient(eStops, !toHongg) };
        }
        if ([31, 33, 4].includes(other)) {
          return {
            lineBadge: "VBZ BUS 80",
            badgeColor: "#0284c7",
            stops: orient(["ETH Hönggerberg", "Glaubtenstrasse", "Birchdörfli", other === 33 ? "Hallenbad Oerlikon" : "Bhf. Oerlikon Nord"], toHongg)
          };
        }
        if ([32, 18].includes(other)) {
          return {
            lineBadge: "VBZ BUS 80",
            badgeColor: "#0284c7",
            stops: orient(["ETH Hönggerberg", "Meierhofplatz", "Lindenplatz", other === 18 ? "Bhf. Hardbrücke" : "Bhf. Altstetten"], toHongg)
          };
        }
        return {
          lineBadge: "VBZ BUS 69 / ETH LINK",
          badgeColor: "#1d4ed8",
          stops: orient([toHongg ? fZ.shortName : tZ.shortName, "Milchbuck", "Bucheggplatz", "ETH Hönggerberg"], !toHongg)
        };
      }
      if (fromId === 44 || toId === 44) {
        return {
          lineBadge: "VBZ BUS 69 / 72",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Milchbuck", "Bucheggplatz", tZ.shortName]
        };
      }
      return {
        lineBadge: "VBZ TROLLEYBUS 31",
        badgeColor: "#0284c7",
        stops: [fZ.shortName, "Militär-/Langstrasse", "Limmatplatz", "Hardplatz", tZ.shortName]
      };
    }

    // 4b. ZSG LIMMATSCHIFF RIVER BOAT (Landesmuseum <-> Grossmünster/Limmatquai <-> Stadelhofen/Bellevue <-> Bürkliplatz)!
    if (mode === "ship" && fZ.city === "ZÜRICH" && tZ.city === "ZÜRICH") {
      const riverOrder = [
        { id: 42, name: "Landesmuseum" },
        { id: 40, name: "Limmatquai / Grossmünster" },
        { id: 28, name: "Bellevue / Stadelhofen" },
        { id: 3, name: "Bürkliplatz (Zürichsee)" }
      ];
      const rA = riverOrder.findIndex((x) => x.id === fromId);
      const rB = riverOrder.findIndex((x) => x.id === toId);
      if (rA !== -1 && rB !== -1) {
        const rSlice = rA < rB ? riverOrder.slice(rA, rB + 1) : riverOrder.slice(rB, rA + 1).reverse();
        if (rSlice.length === 2) rSlice.splice(1, 0, { name: "Storchen / Rathaus" });
        return { lineBadge: "ZSG LIMMATSCHIFF", badgeColor: "#0d9488", stops: rSlice.map((s) => s.name) };
      }
    }

    // 5. REAL ZÜRICH SBB S-BAHN (S8 / S16 / S5 / S12)!
    if (mode === "sbb" && fZ.city === "ZÜRICH" && tZ.city === "ZÜRICH") {
      if ((fromId === 0 && toId === 28) || (fromId === 28 && toId === 0)) {
        return {
          lineBadge: "SBB S16 (HIRSCHENGRABENTUNNEL)",
          badgeColor: "#dc2626",
          stops: orient(["Zürich HB (Gleis 43)", "Hirschengrabentunnel", "Zürich Stadelhofen"], fromId === 28)
        };
      }
      if ([31, 4].includes(fromId) || [31, 4].includes(toId)) {
        const line = [4].includes(fromId) || [4].includes(toId) ? "SBB S16 • AIRPORT LINE" : "SBB S8";
        const stops = [];
        if (fromId === 28 || toId === 28) stops.push("Zürich Stadelhofen");
        if (![31, 4].every((x) => x === fromId || x === toId)) stops.push("Zürich HB (Weinbergtunnel)");
        stops.push("Zürich Oerlikon");
        if (fromId === 4 || toId === 4) {
          stops.push("Opfikon");
          stops.push("Zürich Flughafen (ZRH)");
        }
        if (fromId === 4 || (fromId === 31 && toId !== 4)) stops.reverse();
        return { lineBadge: line, badgeColor: "#dc2626", stops };
      }
      if ([18, 32].includes(fromId) || [18, 32].includes(toId)) {
        const stops = ["Zürich HB", "Zürich Hardbrücke (Prime Tower)", "Zürich Altstetten"];
        if (fromId === 32 || (fromId === 18 && toId === 0)) stops.reverse();
        const filtered =
          (fromId === 0 && toId === 18) || (fromId === 18 && toId === 0)
            ? stops.slice(0, 2)
            : (fromId === 18 && toId === 32) || (fromId === 32 && toId === 18)
            ? stops.slice(1)
            : stops;
        return { lineBadge: "SBB S5 / S11", badgeColor: "#dc2626", stops: filtered };
      }
    }

    // 6. REAL SWISS INTERCITY, INTERLAKEN, MUNICH EUROCITY & CANADA VIA RAIL!
    if (mode === "sbb" && fZ.city !== tZ.city) {
      const cities = `${fZ.city}->${tZ.city}`;
      if (cities.includes("MUNICH")) {
        const toMun = tZ.city === "MUNICH";
        return {
          lineBadge: "SBB EUROCITY EC 196",
          badgeColor: "#dc2626",
          stops: orient(
            ["Zürich HB", "Winterthur", "St. Gallen", "Bregenz", "Lindau-Reutin", "Memmingen", "München Hbf"],
            !toMun
          )
        };
      }
      if (cities.includes("INTERLAKEN")) {
        const toInt = tZ.city === "INTERLAKEN";
        if (cities.includes("LUZERN")) {
          return {
            lineBadge: "LUZERN–INTERLAKEN EXPRESS",
            badgeColor: "#dc2626",
            stops: orient(["Luzern", "Sarnen", "Lungern", "Meiringen", "Brienz", "Interlaken Ost"], !toInt)
          };
        }
        return {
          lineBadge: "SBB IC61 • BERNER OBERLAND",
          badgeColor: "#dc2626",
          stops: orient([toInt ? fZ.shortName : tZ.shortName, "Bern", "Thun", "Spiez", "Interlaken West", "Interlaken Ost"], !toInt)
        };
      }
      if (cities.includes("LUZERN") && cities.includes("ZÜRICH")) {
        return {
          lineBadge: "SBB IR70",
          badgeColor: "#dc2626",
          stops: orient(["Zürich HB", "Thalwil", "Zug", "Rotkreuz", "Luzern"], fZ.city === "LUZERN")
        };
      }
      if (cities.includes("BASEL") && cities.includes("ZÜRICH")) {
        return {
          lineBadge: "SBB IC3",
          badgeColor: "#dc2626",
          stops: orient(["Zürich HB", "Baden", "Brugg AG", "Frick", "Rheinfelden", "Liestal", "Basel SBB"], fZ.city === "BASEL")
        };
      }
      if (cities.includes("GENÈVE") && cities.includes("ZÜRICH")) {
        return {
          lineBadge: "SBB IC1",
          badgeColor: "#dc2626",
          stops: orient(["Zürich HB", "Aarau", "Olten", "Bern", "Fribourg", "Lausanne", "Genève Cornavin"], fZ.city === "GENÈVE")
        };
      }
      if (cities.includes("LUGANO") && cities.includes("ZÜRICH")) {
        return {
          lineBadge: "SBB IC2 (GOTTHARD EXPRESS)",
          badgeColor: "#dc2626",
          stops: orient(["Zürich HB", "Zug", "Arth-Goldau", "Altdorf", "Gotthard-Basistunnel", "Bellinzona", "Lugano"], fZ.city === "LUGANO")
        };
      }
      // 26-Canton SBB National Corridors (IC1 / IC2 / IC3 / IC4 / IC5 / IC51 / IR90 / S25 / Zentralbahn / AB)!
      const cA = getZoneCantonCode(fZ);
      const cB = getZoneCantonCode(tZ);
      if (cA === "GR" || cB === "GR") {
        if (fZ.id === 80 || tZ.id === 80) {
          const toStM = tZ.id === 80;
          return {
            lineBadge: "RHB • BERNINA & GLACIER EXPRESS",
            badgeColor: "#dc2626",
            stops: orient([toStM ? fZ.shortName : tZ.shortName, "Chur HB", "Thusis", "Landwasser Viaduct", "Samedan", "St. Moritz"], !toStM)
          };
        }
        const toGR = cB === "GR";
        const destGR = (toGR ? tZ : fZ).id === 70 ? "Maienfeld (Heididorf)" : "Chur HB";
        return {
          lineBadge: "SBB IC3 / IR13 • HEIDILAND & GRAUBÜNDEN",
          badgeColor: "#dc2626",
          stops: orient([toGR ? fZ.shortName : tZ.shortName, "Zürich HB", "Pfäffikon SZ", "Sargans", "Bad Ragaz", destGR], !toGR)
        };
      }
      if (fZ.id === 78 || tZ.id === 78 || fZ.id === 85 || tZ.id === 85) {
        const destName = tZ.shortName;
        return {
          lineBadge: "MGB • MATTERHORN GOTTHARD / GLACIER EXPRESS",
          badgeColor: "#b91c1c",
          stops: [fZ.shortName, "Visp / Brig", "Andermatt / Täsch", destName]
        };
      }
      if (cA === "SZ" && cB === "SZ") {
        return {
          lineBadge: "SOB VORALPEN-EXPRESS / S13 • CANTON SCHWYZ",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Arth-Goldau / Rothenthurm", "Schwyz / Biberbrugg", tZ.shortName]
        };
      }
      if (fZ.id === 83 || tZ.id === 83) {
        return {
          lineBadge: "SOB VORALPEN-EXPRESS / SBB S5 • RAPPERSWIL",
          badgeColor: "#15803d",
          stops: [fZ.shortName, "Pfäffikon SZ", "Seedamm", tZ.shortName]
        };
      }
      if (fZ.id === 81 || tZ.id === 81) {
        return {
          lineBadge: "SBB IC2 / TILO • TICINO GOTTHARD LINE",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Bellinzona Castles", "Giubiasco", tZ.shortName]
        };
      }
      if (fZ.id === 84 || tZ.id === 84) {
        return {
          lineBadge: "TPF • GRUYÈRE CHEESE & CASTLE LINE",
          badgeColor: "#1e293b",
          stops: [fZ.shortName, "Bulle", "Broc-Fabrique", tZ.shortName]
        };
      }
      if (fZ.id === 71 || tZ.id === 71) {
        const toNuc = tZ.id === 71;
        return {
          lineBadge: "SBB IR36 / S27 • NUCLEAR CRISIS LINE",
          badgeColor: "#dc2626",
          stops: orient([toNuc ? fZ.shortName : tZ.shortName, "Baden", "Turgi", "Koblenz (AG)", "KKW Leibstadt Nuclear Plant"], !toNuc)
        };
      }
      if (fZ.id === 72 || tZ.id === 72) {
        const toBunk = tZ.id === 72;
        return {
          lineBadge: "SBB IC2 • GOTTHARD REDOUBT EXPRESS",
          badgeColor: "#b91c1c",
          stops: orient([toBunk ? fZ.shortName : tZ.shortName, "Zug", "Arth-Goldau", "Altdorf (UR)", "Göschenen / Gotthard Bunker"], !toBunk)
        };
      }
      if (fZ.id === 69 || tZ.id === 69) {
        const toAirBase = tZ.id === 69;
        return {
          lineBadge: "ZENTRALBAHN • BRÜNIG AIR BASE LINE",
          badgeColor: "#dc2626",
          stops: orient([toAirBase ? fZ.shortName : tZ.shortName, "Luzern / Bern", "Sarnen", "Brünig-Hasliberg", "Meiringen Air Base"], !toAirBase)
        };
      }
      if (cA === "GL" || cB === "GL") {
        const toGL = cB === "GL";
        return {
          lineBadge: "SBB S25 • GLARNERLAND EXPRESS",
          badgeColor: "#dc2626",
          stops: orient([toGL ? fZ.shortName : tZ.shortName, "Wädenswil", "Ziegelbrücke", "Näfels-Mollis", "Glarus"], !toGL)
        };
      }
      if (["SG", "TG", "AR", "AI"].includes(cA) || ["SG", "TG", "AR", "AI"].includes(cB)) {
        const toEast = ["SG", "TG", "AR", "AI"].includes(cB);
        const destC = toEast ? cB : cA;
        const badge = ["AR", "AI"].includes(destC) ? "SBB IC1 + APPENZELLER BAHNEN" : "SBB IC1 / IC8 OSTSCHWEIZ";
        const midStops =
          destC === "TG"
            ? ["Winterthur", "Frauenfeld"]
            : destC === "AR"
            ? ["Winterthur", "Wil SG", "Gossau SG", "Herisau"]
            : destC === "AI"
            ? ["St. Gallen", "Herisau", "Urnäsch", "Appenzell"]
            : ["Winterthur", "Wil SG", "Gossau SG", "St. Gallen HB"];
        return {
          lineBadge: badge,
          badgeColor: "#dc2626",
          stops: orient([toEast ? fZ.shortName : tZ.shortName, ...midStops.slice(0, -1), toEast ? tZ.shortName : fZ.shortName], !toEast)
        };
      }
      if (cA === "SH" || cB === "SH") {
        const toSH = cB === "SH";
        return {
          lineBadge: "SBB IC4 • RHEINFALL EXPRESS",
          badgeColor: "#dc2626",
          stops: orient([toSH ? fZ.shortName : tZ.shortName, "Zürich Oerlikon", "Bülach", "Neuhausen Rheinfall", "Schaffhausen"], !toSH)
        };
      }
      if (["ZG", "SZ", "UR"].includes(cA) || ["ZG", "SZ", "UR"].includes(cB)) {
        return {
          lineBadge: "SBB IC2 / IR46 • GOTTHARD LINE",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Zug", "Arth-Goldau", "Schwyz / Brunnen", tZ.shortName]
        };
      }
      if (["NW", "OW"].includes(cA) || ["NW", "OW"].includes(cB)) {
        return {
          lineBadge: "ZENTRALBAHN / SBB IR",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Luzern", "Hergiswil", tZ.shortName]
        };
      }
      if (["VS", "VD"].includes(cA) || ["VS", "VD"].includes(cB)) {
        return {
          lineBadge: cA === "VS" || cB === "VS" ? "SBB IR90 / IC8 • SIMPLON LINE" : "SBB IC1 • LÉMAN EXPRESS",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Bern", "Lausanne", "Montreux / Visp", tZ.shortName]
        };
      }
      if (["JU", "BL", "NE", "SO"].includes(cA) || ["JU", "BL", "NE", "SO"].includes(cB)) {
        return {
          lineBadge: cA === "JU" || cB === "JU" ? "SBB IC51 • JURA LINE" : "SBB IC5 • JURA-SÜDFUSS",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Olten / Liestal", "Biel/Bienne", tZ.shortName]
        };
      }
      return {
        lineBadge: "SBB INTERCITY IC1",
        badgeColor: "#dc2626",
        stops: [fZ.shortName, "Aarau / Olten", "Bern", tZ.shortName]
      };
    }

    // 6b. CANADA VIA RAIL "THE CANADIAN" (Toronto <-> Vancouver)!
    if (mode === "sbb" && fZ.city === "CANADA" && tZ.city === "CANADA") {
      return {
        lineBadge: "VIA RAIL 'THE CANADIAN'",
        badgeColor: "#dc2626",
        stops: orient(
          ["Toronto Union", "Winnipeg", "Saskatoon", "Edmonton", "Jasper Rockies", "Kamloops", "Vancouver Pacific Central"],
          fromId === 38
        )
      };
    }

    // 7. BASEL BVB, GENÈVE TPG, LUZERN VBL, BERNMOBIL, AUTO AG SCHWYZ & SWISS LAKE SHIPS!
    if (mode === "ship" && (fZ.id === 75 || tZ.id === 75)) {
      return {
        lineBadge: "SGV • VIERWALDSTÄTTERSEE PADDLE STEAMER",
        badgeColor: "#0284c7",
        stops: [fZ.shortName, "Weggis", "Vitznau (Rigi)", "Treib / Rütli", tZ.shortName]
      };
    }
    if (mode === "ship" && (fZ.id === 79 || tZ.id === 79)) {
      return {
        lineBadge: "CGN • LAC LÉMAN BELLE ÉPOQUE STEAMER",
        badgeColor: "#0284c7",
        stops: [fZ.shortName, "Vevey-Marché", "Clarens", "Château de Chillon", tZ.shortName]
      };
    }
    if (mode === "ship" && (fZ.id === 77 || tZ.id === 77)) {
      return {
        lineBadge: "BLS • THUNERSEE ALPINE STEAMER",
        badgeColor: "#0284c7",
        stops: [fZ.shortName, "Oberhofen Castle", "Spiez Bay", "Beatenbucht", tZ.shortName]
      };
    }
    if (mode === "bus" && getZoneCantonCode(fZ) === "SZ" && getZoneCantonCode(tZ) === "SZ") {
      return {
        lineBadge: "AUTO AG SCHWYZ • BUS 1 / 2 (STOOS & EINSIEDELN)",
        badgeColor: "#dc2626",
        stops: [fZ.shortName, "Schwyz Post", "Seewen / Ibach", tZ.shortName]
      };
    }
    if ((fZ.id === 45 && tZ.id === 76) || (fZ.id === 76 && tZ.id === 45)) {
      return {
        lineBadge: mode === "tram" ? "BERNMOBIL TRAM 9 • ZYTGLOGGE" : "BERNMOBIL BUS 12 • BÄRENPARK",
        badgeColor: "#dc2626",
        stops: orient(["Bern HB", "Bärenplatz", "Zytglogge", "Nydegg", "Bärenpark"], fZ.id === 76)
      };
    }
    if (fZ.city === "BASEL" && tZ.city === "BASEL") {
      if (mode === "tram") {
        return {
          lineBadge: "BVB TRAM 8 / 2",
          badgeColor: "#16a34a",
          stops: orient(["Basel SBB", "Aeschenplatz", "Bankverein", "Kunstmuseum", "Wettsteinplatz", "Roche"], fromId === 11)
        };
      }
      return {
        lineBadge: "BVB AIRPORT BUS 50",
        badgeColor: "#16a34a",
        stops: orient(["Basel SBB", "Brausebad", "Kannenfeldplatz", "Friedrich-Miescher-Str.", "EuroAirport (BSL)"], fromId === 12)
      };
    }

    if (fZ.city === "GENÈVE" && tZ.city === "GENÈVE" && mode === "tram") {
      return {
        lineBadge: "TPG TRAM 18",
        badgeColor: "#ea580c",
        stops: orient(["Genève Cornavin", "Servette", "Balexert", "Blandonnet", "Meyrin-Gravière", "CERN"], fromId === 14)
      };
    }

    // 8. TGV LYRIA, DB ICE MUNICH-PARIS & EUROSTAR PARIS-LONDON!
    if (mode === "tgv") {
      if (fZ.city === "LONDON" || tZ.city === "LONDON") {
        const toLon = tZ.city === "LONDON";
        return {
          lineBadge: "EUROSTAR 9014 (CHANNEL TUNNEL)",
          badgeColor: "#1d4ed8",
          stops: orient(
            ["Paris Gare du Nord", "Lille-Europe", "Channel Tunnel (Undersea)", "Ashford Int'l", "London St Pancras Int'l"],
            !toLon
          )
        };
      }
      if (fZ.city === "MUNICH" || tZ.city === "MUNICH") {
        const toPar = tZ.city === "PARIS";
        return {
          lineBadge: "TGV / DB ICE 9576",
          badgeColor: "#7e22ce",
          stops: orient(
            ["München Hbf", "Augsburg", "Stuttgart Hbf", "Karlsruhe", "Strasbourg", "Paris Est"],
            !toPar
          )
        };
      }
      const toParis = tZ.city === "PARIS";
      const chain =
        fZ.city === "GENÈVE" || tZ.city === "GENÈVE"
          ? ["Genève Cornavin", "Bellegarde", "Bourg-en-Bresse", "Paris Gare de Lyon"]
          : fZ.city === "BASEL" || tZ.city === "BASEL"
          ? ["Basel SBB", "Mulhouse-Ville", "Belfort-Montbéliard TGV", "Dijon-Ville", "Paris Gare de Lyon"]
          : ["Zürich HB", "Basel SBB", "Mulhouse-Ville", "Dijon-Ville", "Paris Gare de Lyon"];
      return { lineBadge: "TGV LYRIA 9218", badgeColor: "#7e22ce", stops: orient(chain, !toParis) };
    }

    // 9. REGA HELICOPTER, FLIGHTS (REAL-WORLD AIRLINES BY ROUTE!), ROAD & GONDOLA
    if (mode === "rega") {
      const midHospital =
        tZ.city === "ZÜRICH"
          ? "USZ Unispital Roof Helipad"
          : `${tZ.city} Rega Base / Kantonsspital`;
      return {
        lineBadge: "🚁 REGA 1414 • SWISS AIR-RESCUE",
        badgeColor: "#dc2626",
        stops: [`${fZ.shortName} Helipad`, "Swiss Alpine Airspace", midHospital, tZ.shortName]
      };
    }
    if (mode === "united" || mode === "flight") {
      return getRealAirlineInfo(fromId, toId, mode);
    }
    if (mode === "publibike" || mode === "escooter") {
      const cycleVia =
        fZ.city === "ZÜRICH"
          ? "Züri Veloweg / Limmatufer"
          : fZ.city === "BASEL"
          ? "Rhein-Veloweg Basel"
          : fZ.city === "GENÈVE"
          ? "Voie Verte Genève"
          : "SchweizMobil Veloland";
      return {
        lineBadge: mode === "publibike" ? "🚲 PUBLIBIKE E-BIKE (SHORT DISTANCE)" : "🛴 SWISS E-SCOOTER (SHORT DISTANCE)",
        badgeColor: TRANSIT_MODES[mode].badgeColor,
        stops: [fZ.shortName, cycleVia, tZ.shortName]
      };
    }
    if (mode === "taxi" || mode === "mobility") {
      const via = fZ.city === "USA" ? "US-101 Bayshore Fwy" : computeRoadDistanceKm(fromId, toId) > 25 ? "Swiss Autobahn A1" : "City Ring";
      return {
        lineBadge: mode === "taxi" ? "METERED TAXI" : "MOBILITY CAR",
        badgeColor: TRANSIT_MODES[mode].badgeColor,
        stops: [fZ.shortName, via, tZ.shortName]
      };
    }

    return {
      lineBadge: TRANSIT_MODES[mode].name,
      badgeColor: TRANSIT_MODES[mode].badgeColor,
      stops: [fZ.shortName, tZ.shortName]
    };
  }

  function computeSwissFare(fromZoneId, toZoneId, mode, player) {
    if (fromZoneId === toZoneId) return 0;
    const km = computeRoadDistanceKm(fromZoneId, toZoneId);
    const toZ = ZONES[toZoneId];
    const fromZ = ZONES[fromZoneId];

    // Rega Swiss Air-Rescue (1414) Helicopter Airlift from Mountains to Cities!
    if (mode === "rega") {
      return player.hasGA ? 45 : player.hasHalbtax ? 95 : 165;
    }

    // Realistic TGV / Eurostar / VIA Rail / EuroCity & Airline Ticket Prices!
    if (mode === "tgv") {
      if (toZ.city === "LONDON" || fromZ.city === "LONDON") {
        return player.hasHalbtax || player.hasGA ? 78 : 115; // Eurostar Channel Tunnel
      }
      if (toZ.city === "MUNICH" || fromZ.city === "MUNICH") {
        return player.hasHalbtax || player.hasGA ? 64 : 96; // DB ICE / TGV Munich <-> Paris
      }
      return player.hasHalbtax || player.hasGA ? 54 : 88; // TGV Lyria
    }
    if (mode === "united") {
      if (fromZ.city === "CANADA" || toZ.city === "CANADA") return 290; // Vancouver / Toronto <-> SFO
      return 980; // Transatlantic / Transpacific United Airlines (UA-45)
    }
    if (mode === "flight") {
      if (fromZ.city === "CANADA" && toZ.city === "CANADA") return 260; // Toronto <-> Vancouver Air Canada
      const euroSet = new Set(["MUNICH", "PARIS", "LONDON"]);
      const fromEuro = isSwissZone(fromZ) || euroSet.has(fromZ.city);
      const toEuro = isSwissZone(toZ) || euroSet.has(toZ.city);
      if (fromEuro && toEuro) {
        if (toZ.city === "MUNICH" || fromZ.city === "MUNICH") return 210;
        if (toZ.city === "LONDON" || fromZ.city === "LONDON") return 230;
        return 240; // Short-haul Europe (ZRH/BSL/GVA <-> Paris CDG)
      }
      if ((fromEuro && toZ.city === "CANADA") || (fromZ.city === "CANADA" && toEuro)) {
        return 890; // Transatlantic Europe <-> Toronto / Vancouver
      }
      const asianHubs = new Set(["SEOUL", "SHANGHAI", "SINGAPORE", "TOKYO"]);
      if (asianHubs.has(fromZ.city) && asianHubs.has(toZ.city)) return 420;
      if ((asianHubs.has(fromZ.city) && toZ.city === "SYDNEY") || (fromZ.city === "SYDNEY" && asianHubs.has(toZ.city))) {
        return 680;
      }
      if (toZ.city === "SYDNEY" || fromZ.city === "SYDNEY") return 1680;
      return 1180; // Intercontinental Europe / North America <-> Seoul / Shanghai / Singapore / Tokyo
    }
    if (mode === "publibike") {
      if (player.hasGA) return 0; // GA / Velo-Pass bonus!
      const rawBike = Math.min(7, 3 + Math.ceil(km * 0.2));
      return player.hasHalbtax ? Math.ceil(rawBike * 0.5) : rawBike;
    }
    if (mode === "escooter") {
      return Math.min(7, 2 + Math.ceil(km * 0.35)); // CHF 3..7 short-distance e-scooter hop!
    }
    if (mode === "mobility") {
      const raw = 6 + km * 0.55;
      return Math.max(10, Math.round(player.hasHalbtax || player.hasGA ? raw * 0.8 : raw));
    }
    if (mode === "taxi") return Math.max(15, Math.round(8 + km * 1.6)); // e.g. SFO -> Silicon Valley (42 km) = CHF 75
    if (mode === "gondola") return player.hasGA || player.hasHalbtax ? 18 : 36;

    // Rail inside Canada (VIA Rail "The Canadian") & SBB EuroCity to Munich
    if (mode === "sbb" && fromZ.city === "CANADA" && toZ.city === "CANADA") {
      return 145;
    }
    if (mode === "sbb" && (toZ.city === "MUNICH" || fromZ.city === "MUNICH")) {
      return player.hasHalbtax || player.hasGA ? 44 : 68; // SBB EuroCity EC 196
    }

    if (player.hasGA) return 0;
    let full = TRANSIT_MODES[mode].baseFare;
    if (toZ.isUetliberg || fromZ.isUetliberg) full = 9; // ZVV 3-Zone Uetliberg ticket
    else if (mode === "sbb" && km > 15) full = Math.max(22, Math.round(8 + km * 0.28)); // Realistic SBB InterCity fare
    return player.hasHalbtax ? Math.ceil(full * 0.5) : full;
  }

  function getStationFilteredModes(fromZoneId, toZoneId, stationMode = null) {
    const raw = getRouteTransportInfo(fromZoneId, toZoneId).validModes;
    if (!stationMode || raw.length === 0) return raw;

    const fromZ = ZONES[fromZoneId];
    const stopModes = new Set((fromZ.transitStops || []).map((s) => s.mode));

    if (stationMode === "micromobility") {
      return raw.filter((m) => m === "publibike" || m === "escooter");
    }
    if (stationMode === "rega") {
      return raw.filter((m) => m === "rega");
    }
    if (stationMode === "gondola") {
      return raw.filter((m) => m === "gondola");
    }

    // If the zone has a dedicated Rega helipad, Gondola terminal, or PubliBike/E-Scooter Dock, other boards stay focused!
    const hasMicroDock = hasMicromobilityStation(fromZ);
    let filtered = raw.filter((m) => {
      if ((m === "publibike" || m === "escooter") && hasMicroDock) return false;
      if (m === "rega" && stopModes.has("rega")) return false;
      if (m === "gondola" && stopModes.has("gondola")) return false;
      return true;
    });

    const hasDedicatedRailOrBus = ["sbb", "tgv", "tram", "bus", "ship"].some((m) => stopModes.has(m));
    const hasDedicatedAirGate = stopModes.has("flight") || stopModes.has("united");

    if ((stationMode === "flight" || stationMode === "united") && hasDedicatedRailOrBus) {
      return filtered.filter((m) => m === "flight" || m === "united");
    }
    if (stationMode !== "flight" && stationMode !== "united" && hasDedicatedAirGate) {
      filtered = filtered.filter((m) => m !== "flight" && m !== "united");
    }
    return filtered;
  }

  function getReachableCityGroups(fromZoneId, stationMode = null) {
    const groups = [];
    for (const cg of CITY_GROUPS) {
      const reachableZones = ZONES.filter(
        (z) => cg.filterFn(z) && z.id !== fromZoneId && getStationFilteredModes(fromZoneId, z.id, stationMode).length > 0
      );
      if (reachableZones.length > 0) {
        groups.push({
          ...cg,
          zones: reachableZones
        });
      }
    }
    return groups;
  }

  Object.assign(window.ZCR, {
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
    CITY_GROUPS,
    TRANSIT_MODES,
    WEAPON_TYPES,
    HERO_SKILLS,
    SHOPS,
    ZONES,
    ENEMY_TEMPLATES,
    getZoneCantonCode,
    getCantonInfo,
    getCantonPostX,
    hasMicromobilityStation,
    getZoneMicromobilityDockX,
    getZoneBeastPool,
    getZoneWaterBeastPool,
    getZoneVerticalLayout,
    getTimeOfDayInfo,
    getCityWeatherWeights,
    rollZoneWeather,
    computeRoadDistanceKm,
    isSwissZone,
    getRouteTransportInfo,
    getStationFilteredModes,
    getReachableCityGroups,
    getRealAirlineInfo,
    getLineRouteDetails,
    computeSwissFare
  });
})();
