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
  const SKI_KO_QUOTES = ["YARD SALE! BARF!", "MY SKIS!!", "WIPEOUT!!", "APRÈS-SKI TIME..."];
  const PARA_KO_QUOTES = ["MAYDAY! BARF!", "MY CANOPY!!", "PULL RESERVE CHUTE!", "THERMAL LOST!!"];

  const TAUNT_QUOTES = [
    "YOU'LL NEVER SOLVE THE FOXTRAIL!",
    "THE AMBASSADOR IS OURS!",
    "YOU'LL NEVER REACH FLOOR 35!",
    "BIG UELI RULES THE GLOBE!",
    "SHOW YOUR ZVV ZONE 110 TICKET!"
  ];

  // 8 Clean Region Tabs for [T] (Covering all 40 playable Swiss & Global zones!)
  const CITY_GROUPS = [
    {
      id: "ZH_CENTER",
      label: "ZÜRICH CENTER & ZOO",
      tramColor: "#005bbb",
      tramAgency: "VBZ / S-BAHN",
      filterFn: (z) => [0, 1, 28, 3, 29, 5].includes(z.id)
    },
    {
      id: "ZH_OUTER",
      label: "OERLIKON / BAD / UETLI",
      tramColor: "#ea580c",
      tramAgency: "S-BAHN / SZU",
      filterFn: (z) => [31, 33, 30, 4, 32, 18, 2].includes(z.id)
    },
    {
      id: "INTERLAKEN_ALPS",
      label: "INTERLAKEN & ALPS (5)",
      tramColor: "#0284c7",
      tramAgency: "SBB / BERGBAHN",
      filterFn: (z) => z.city === "INTERLAKEN" || z.city === "LUZERN" || z.city === "SWISS ALPS"
    },
    {
      id: "SWISS_WEST_SOUTH",
      label: "BASEL / GENÈVE / LUG",
      tramColor: "#16a34a",
      tramAgency: "BVB / TPG / TPL",
      filterFn: (z) => z.city === "BASEL" || z.city === "GENÈVE" || z.city === "LUGANO"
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
      id: "evasion_dash",
      name: { en: "Blur Dash", zh: "疾影闪避", de: "Schattensprint" },
      short: "2:BLUR",
      unlockLv: 2,
      mpCost: 14,
      cdTicks: 150,
      color: "#38bdf8",
      desc: { en: "100%-evasion blink dash slicing through foes!", zh: "100%闪避瞬移冲刺并斩击沿途敌人！", de: "100%-Ausweich-Sprint durch Gegner!" }
    },
    {
      slot: 3,
      key: "Digit3",
      id: "immolation",
      name: { en: "Immolation", zh: "献祭烈焰", de: "Feuerbrand" },
      short: "3:FEL",
      unlockLv: 4,
      mpCost: 26,
      cdTicks: 280,
      color: "#22c55e",
      desc: { en: "Engulfs nearby enemies in emerald fel flames!", zh: "翠绿邪能烈焰灼烧周围所有敌人！", de: "Umhüllt nahe Gegner mit Teufelsflammen!" }
    },
    {
      slot: 4,
      key: "Digit4",
      id: "ult_metamorphosis",
      name: { en: "Metamorphosis", zh: "恶魔变身", de: "Metamorphose" },
      short: "4:ULT",
      unlockLv: 6,
      mpCost: 60,
      cdTicks: 1320,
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
        { id: "halbtax", name: "SWISSPASS HALBTAX (-50% SBB/TGV/GONDOLA)", price: 95, grantPass: "halbtax", desc: "50% off SBB, SZU Uetlibergbahn, Trams, Gondolas & discounted TGV to Paris!", stats: { will: 2 } },
        { id: "ga_card", name: "SWISSPASS GA TRAVELCARD (FREE SWISS TRANSIT)", price: 350, grantPass: "ga", desc: "CHF 0 FREE SBB, SZU S10, Trams, Buses & Ships nationwide!", stats: { will: 4, agility: 2 } },
        { id: "ovomaltine", name: "💙 OVOMALTINE & MANA POTION (+50 HP / +60 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] Press [U] anytime to restore +50 HP & +60 MP!", stats: { hp: 50, mp: 60, defense: 1 } }
      ]
    },

    sprungli: {
      id: "sprungli",
      name: "CONFISERIE SPRÜNGLI",
      theme: "pastry",
      wallColor: "#4f2d27",
      floorColor: "#d6bfa1",
      accentColor: "#facc15",
      keeperName: "FRAU MEIER",
      keeperHair: "#d8b26e",
      keeperApron: "#fffbeb",
      keeperShirt: "#69352c",
      greeting: "Grüezi wohl! Fresh Luxemburgerli, Hot Chocolate (+MP) & Fondue!",
      buyQuote: "Wunderbar! En Guete!",
      poorQuote: "Need a few more CHF!",
      dineIn: false,
      items: [
        { id: "luxemburgerli", name: "💙 LUXEMBURGERLI & ESPRESSO (+35 HP / +50 MP)", price: 7, desc: "+35 HP, +50 MP, +2 AGILITY", stats: { hp: 35, mp: 50, agility: 2 } },
        { id: "truffles", name: "💙 CHAMPAGNE MANA TRUFFLES (+55 HP / +65 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY] Press [U] (+55 HP, +65 MP)", stats: { hp: 55, mp: 65, agility: 2 } },
        { id: "fondue_chuchi", name: "❤️💙 MOITIÉ-MOITIÉ FONDUE (FULL HP & MP!)", price: 16, desc: "FULL HP & FULL MP, +8 MAX HP, +8 MAX MP", stats: { hp: 999, mp: 999, maxHp: 8, maxMp: 8, defense: 2 } }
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
        { id: "bratwurst", name: "ST. GALLER BRATWURST & BÜRLI", price: 9, desc: "+45 STAMINA, +3 PUNCH, +2 STR", stats: { hp: 45, punch: 3, strength: 2 } },
        { id: "rivella", name: "💙 ICE-COLD RIVELLA ROT (+42 HP / +60 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] Swiss soda (+42 HP & +60 MP) [U]", stats: { hp: 42, mp: 60, agility: 2 } },
        { id: "stadel_subito", name: "🍀 SWISSLOS 'SUBITO!' SCRATCH CARD", price: 10, swisslosType: "subito", desc: "[REPEATABLE] Instant scratch card at Bellevue Kiosk — win up to CHF 600!" }
      ]
    },

    zoo_masoala: {
      id: "zoo_masoala",
      name: "ZOO ZÜRICH — MASOALA LODGE & GIFT SHOP",
      theme: "pastry",
      wallColor: "#14532d",
      floorColor: "#785338",
      accentColor: "#4ade80",
      keeperName: "ZOOKEEPER URS",
      keeperHair: "#78350f",
      keeperApron: "#16a34a",
      keeperShirt: "#fef08a",
      greeting: "Willkommen im Zoo Zürich! Did you spot the Foxtrail Periscope near the King Penguins?",
      buyQuote: "Wild jungle stamina! Ready for Uetliberg!",
      poorQuote: "Need a few more CHF!",
      dineIn: true,
      items: [
        { id: "masoala_bowl", name: "MASOALA TROPICAL FEAST", price: 12, desc: "FULL STAMINA, +4 AGILITY, +3 WILL", stats: { hp: 999, agility: 4, will: 3 } },
        { id: "penguin_pop", name: "PENGUIN GELATO ROCKET", price: 6, takeaway: true, desc: "[TAKEAWAY] Pocket treat (+48 STAMINA)", stats: { hp: 48, agility: 2 } }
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
      greeting: "871m above Zürich! Enjoy panoramic Zürcher Geschnetzeltes & inspect the Foxtrail Telescope outside!",
      buyQuote: "Best view in Canton Zürich! En Guete!",
      poorQuote: "Need a few more CHF!",
      dineIn: true,
      items: [
        { id: "uto_rosti", name: "UTO KULM GESCHNETZELTES & RÖSTI", price: 15, desc: "FULL HEAL, +10 MAX HP, +4 STRENGTH", stats: { hp: 999, maxHp: 10, strength: 4 } },
        { id: "punsch", name: "💙 PANORAMA APPLE MANA PUNSCH (+45 HP / +75 MP)", price: 7, desc: "+45 HP, +75 MP, +6 MAX MP", stats: { hp: 45, mp: 75, maxMp: 6 } }
      ]
    },

    oerlikon_kitchen: {
      id: "oerlikon_kitchen",
      name: "OERLIKON MFO STREET KITCHEN & DOJO",
      theme: "grill",
      wallColor: "#1e293b",
      floorColor: "#64748b",
      accentColor: "#f43f5e",
      keeperName: "COACH SAMIR",
      keeperHair: "#0f172a",
      keeperApron: "#e11d48",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to Zürich Oerlikon! Hop on Tram 10 or S16 to the Airport, or train Hallenstadion Boxing!",
      buyQuote: "Boom! Oerlikon knockout power!",
      poorQuote: "Need more CHF!",
      dineIn: false,
      items: [
        { id: "oerlikon_box", name: "HALLENSTADION BOXING (+1 SKILL LEVEL!)", price: 24, trainingId: "oerlikon_box", grantLevels: 1, desc: "+1 SKILL LEVEL! +5 PUNCH, +4 DEFENSE!", stats: { hp: 999, punch: 5, defense: 4 } },
        { id: "momos", name: "TIBETAN STEAMED MOMOS", price: 9, desc: "+50 STAMINA, +3 STRENGTH", stats: { hp: 50, strength: 3 } },
        { id: "oerl_subito", name: "🍀 SWISSLOS 'SUBITO!' SCRATCH CARD", price: 10, swisslosType: "subito", desc: "[REPEATABLE] Oerlikon Bahnhof Kiosk scratch card — win up to CHF 600!" }
      ]
    },

    altstetten_arena: {
      id: "altstetten_arena",
      name: "ALTSTETTEN LIONS HOCKEY PRO-SHOP & SNACK",
      theme: "kiosk",
      wallColor: "#172554",
      floorColor: "#475569",
      accentColor: "#38bdf8",
      keeperName: "CAPTAIN RETO",
      keeperHair: "#eab308",
      keeperApron: "#1d4ed8",
      keeperShirt: "#ffffff",
      greeting: "Hopp ZSC in Zürich Altstetten! Body-check training before heading one stop to Prime Tower!",
      buyQuote: "ZSC Lions power check!",
      poorQuote: "Need more CHF!",
      dineIn: false,
      items: [
        { id: "zsc_check", name: "PRO HOCKEY BODY-CHECK (+4 STR, +4 DEF)", price: 14, desc: "FULL STAMINA, +4 STRENGTH, +4 DEFENSE!", stats: { hp: 999, strength: 4, defense: 4 } },
        { id: "arena_fries", name: "SWISS LIFE ARENA POMMES", price: 6, desc: "+40 STAMINA, +2 AGILITY", stats: { hp: 40, agility: 2 } },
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
      name: "SEEBAD ENGE & LAKE SWIM SHOP",
      theme: "spa",
      wallColor: "#1f4e5f",
      floorColor: "#64a6bd",
      accentColor: "#67e8f9",
      keeperName: "BADEMEISTER RETO",
      keeperHair: "#1e293b",
      keeperApron: "#ecfeff",
      keeperShirt: "#0284c7",
      greeting: "By Lake Zurich! Buy Swim Gear here to swim & fight scuba divers!",
      buyQuote: "Swim Gear equipped!",
      poorQuote: "Need a few more CHF!",
      dineIn: true,
      items: [
        { id: "gear_swim_zh", name: "SWISS BADI SWIMSUIT & GOGGLES", price: 14, grantGear: "swimGear", desc: "UNLOCKS LAKE SWIMMING & WATER COMBAT!", stats: { agility: 3, defense: 2 } },
        { id: "thermal_soak", name: "LAKESIDE SAUNA & THERMAL SOAK", price: 12, desc: "FULL STAMINA, +10 MAX HP", stats: { hp: 999, maxHp: 10, will: 3 } }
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
      greeting: "Bravo clearing all 35 floors of Prime Tower! Order our Sky Lunch to recover the Paris Cipher!",
      buyQuote: "Magnifique! Under your espresso cup: THE SECRET PARIS CIPHER!",
      poorQuote: "35th-floor dining costs CHF 12!",
      dineIn: true,
      items: [
        { id: "clouds_menu", name: "★ CLOUDS 35TH-FLOOR SKY LUNCH & ESPRESSO", price: 12, storyTrigger: "ate_prime_tower", desc: "[MISSION OBJECTIVE] Recovers PARIS CIPHER + FULL HEAL + 4 PUNCH!", stats: { hp: 999, maxHp: 10, punch: 4, agility: 3 } },
        { id: "sky_truffle", name: "ZÜRI-WEST SKYLINE MOCKTAIL", price: 7, desc: "+45 STAMINA, +3 WILL", stats: { hp: 45, will: 3 } }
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
        { id: "chugelipastete", name: "LOZÄRNER CHÜGELIPASTETE", price: 14, desc: "FULL HEAL, +8 MAX HP", stats: { hp: 999, maxHp: 8, strength: 3 } }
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
      greeting: "3,020m Summit! Rent Skis or warm up!",
      buyQuote: "Hot and hearty!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "gear_ski_top", name: "PRO DOWNHILL SKIS & GOGGLES", price: 18, grantGear: "skiGear", desc: "Equip Alpine Skis right now!", stats: { agility: 4, weapon: 3 } },
        { id: "alplermagronen", name: "ÄLPLERMAGRONEN", price: 15, desc: "FULL HEAL, +4 STR, +4 DEF", stats: { hp: 999, strength: 4, defense: 4 } }
      ]
    },

    para_shop: {
      id: "para_shop",
      name: "ALPINE PARAGLIDING LAUNCH SHOP (2,450M)",
      theme: "kiosk",
      wallColor: "#172554",
      floorColor: "#64748b",
      accentColor: "#38bdf8",
      keeperName: "PILOT RETO",
      keeperHair: "#fbbf24",
      keeperApron: "#dc2626",
      keeperShirt: "#0284c7",
      greeting: "Buy a Paraglider Wing here to soar & fight Sky Aces!",
      buyQuote: "Canopy ready!",
      poorQuote: "Need CHF 22!",
      dineIn: false,
      items: [
        { id: "gear_para", name: "SWISS PARAGLIDER WING & HARNESS", price: 22, grantGear: "paraglideGear", desc: "UNLOCKS SKY FLIGHT & AERIAL COMBAT!", stats: { agility: 5, kick: 3 } },
        { id: "thermal_tea", name: "MOUNTAIN HERBAL THERMOS", price: 7, desc: "+50 STAMINA", stats: { hp: 50, will: 3 } }
      ]
    },

    roche_basel: {
      id: "roche_basel",
      name: "ROCHE BIOTECH LAB (BASEL)",
      theme: "lab",
      wallColor: "#0f172a",
      floorColor: "#cbd5e1",
      accentColor: "#38bdf8",
      keeperName: "DR. BURCKHARDT",
      keeperHair: "#cbd5e1",
      keeperApron: "#ffffff",
      keeperShirt: "#0284c7",
      greeting: "Welcome to Roche Basel! Upgrade your Biotech Skill Level!",
      buyQuote: "LEVEL UP!",
      poorQuote: "Need more CHF!",
      dineIn: false,
      items: [
        { id: "train_roche", name: "BIOTECH LAB TRAINING (+1 SKILL LEVEL!)", price: 20, trainingId: "roche_bio", grantLevels: 1, desc: "+1 SKILL LEVEL! +20 MAX HP, +5 STR!", stats: { hp: 999, maxHp: 20, strength: 5, defense: 4 } },
        { id: "laeckerli", name: "BASLER LÄCKERLI TIN", price: 10, desc: "+50 STAMINA, +3 PUNCH", stats: { hp: 50, punch: 3 } }
      ]
    },

    geneva_shop: {
      id: "geneva_shop",
      name: "BAINS DES PÂQUIS SWIM SHOP (GENÈVE)",
      theme: "spa",
      wallColor: "#1e293b",
      floorColor: "#94a3b8",
      accentColor: "#38bdf8",
      keeperName: "MADAME CLAIRE",
      keeperHair: "#3f2e21",
      keeperApron: "#f8fafc",
      keeperShirt: "#1d4ed8",
      greeting: "Bonjour! Swim Gear for Lake Geneva or hot Fondue!",
      buyQuote: "Magnifique!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "leman_swim", name: "LAC LÉMAN PRO SWIM GEAR", price: 14, grantGear: "swimGear", desc: "Swim & fight scuba divers in lakes!", stats: { agility: 3, defense: 2 } },
        { id: "fondue_paquis", name: "FONDUE DES PÂQUIS", price: 15, desc: "FULL HEAL, +8 MAX HP", stats: { hp: 999, maxHp: 8, kick: 4 } }
      ]
    },

    cern_lab: {
      id: "cern_lab",
      name: "CERN — LARGE HADRON COLLIDER LAB",
      theme: "lab",
      wallColor: "#0f172a",
      floorColor: "#1e3a8a",
      accentColor: "#facc15",
      keeperName: "PROF. DUBOIS",
      keeperHair: "#f8fafc",
      keeperApron: "#e2e8f0",
      keeperShirt: "#1d4ed8",
      greeting: "Bienvenue au CERN! Unlock +2 Skill Levels with Collider Physics!",
      buyQuote: "QUANTUM LEVEL UP (+2 LEVELS)!",
      poorQuote: "Need CHF 34!",
      dineIn: false,
      items: [
        { id: "train_cern_lhc", name: "HADRON TRAINING (+2 SKILL LEVELS!!)", price: 34, trainingId: "cern_lhc", grantLevels: 2, desc: "+2 SKILL LEVELS! +6 KICK, +6 THROW!", stats: { hp: 999, maxHp: 16, kick: 6, throw: 6 } }
      ]
    },

    cscs_lugano: {
      id: "cscs_lugano",
      name: "CSCS SUPERCOMPUTER LAB (LUGANO)",
      theme: "lab",
      wallColor: "#134e4a",
      floorColor: "#475569",
      accentColor: "#2dd4bf",
      keeperName: "ING. BERNASCONI",
      keeperHair: "#1e293b",
      keeperApron: "#ccfbf1",
      keeperShirt: "#0f766e",
      greeting: "Ciao a Lugano! Train on our Alps Supercomputer for +1 Skill Level!",
      buyQuote: "LEVEL UP!",
      poorQuote: "Need more CHF!",
      dineIn: false,
      items: [
        { id: "train_cscs", name: "EXASCALE TRAINING (+1 SKILL LEVEL!)", price: 20, trainingId: "cscs_sim", grantLevels: 1, desc: "+1 SKILL LEVEL! +5 WEAPON, +5 WILL!", stats: { hp: 999, weapon: 5, will: 5 } }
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
      greeting: "Swim Gear for Lake Lugano or Polenta!",
      buyQuote: "Buonissimo!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "lido_swim", name: "LIDO SWIM GEAR", price: 14, grantGear: "swimGear", desc: "Swim & fight in lakes!", stats: { agility: 3, defense: 2 } },
        { id: "polenta", name: "POLENTA E BRASATO", price: 15, desc: "FULL HEAL, +5 STR", stats: { hp: 999, strength: 5, punch: 4 } }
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
        { id: "interlaken_pass", name: "★ JUNGFRAU RÖSTI & SWISS PASSWORT 'CHUCHICHÄSCHTLI'", price: 14, storyTrigger: "interlaken_intel", requireLearnedSwiss: true, desc: "[STORY OBJECTIVE] Requires Hallenbad Oerlikon 'Learn Swiss' -> Unlocks Prime Tower!", stats: { hp: 999, maxHp: 12, strength: 5, defense: 4 } },
        { id: "interlaken_para", name: "HÖHEMATTE TANDEM PARAGLIDER WING", price: 22, grantGear: "paraglideGear", desc: "Soar over Interlaken between Lake Thun & Lake Brienz!", stats: { agility: 5, kick: 3 } },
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
    }
  };

  // --- 33 ZONES (IDs 0..32) ---
  const ZONES = [
    // 0..5: CORE ZÜRICH
    {
      id: 0, city: "ZÜRICH", name: "ZÜRICH HB (HAUPTBAHNHOF)", shortName: "ZÜRICH HB",
      subtitle: "SBB, SZU S10 (Uetliberg), Tram 4/6/11, Bus 31 & TGV Lyria!",
      width: 2150, theme: "hb", kmPos: [0, 0], isSBBHub: true, isZHMainStation: true, hasTGV: true, walkLeft: 2, walkRight: 1,
      localTram: true, localBus: true, skyTop: "#1e3a8a", skyBottom: "#60a5fa", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [{ x: 1020, shopId: "sbb_center", label: "SBB & FOXTRAIL START DESK", awning: "#dc2626" }],
      transitStops: [{ x: 540, mode: "sbb", label: "SBB / SZU S10 / TGV" }, { x: 1620, mode: "tram", label: "BAHNHOFPLATZ TRAM 4/6/11 & BUS 31" }],
      props: [{ type: "sbb_clock", x: 760 }, { type: "flag", x: 1340 }],
      initialWeapons: [{ type: "toblerone", x: 820, z: 560 }], gangTypes: ["rowdy", "rowdy"]
    },
    {
      id: 1, city: "ZÜRICH", name: "ZÜRICH — BAHNHOFSTRASSE & PARADEPLATZ", shortName: "BAHNHOFSTRASSE",
      subtitle: "VBZ Tram 6/11 • Sprüngli & Orell Füssli • Walk Right to Stadelhofen",
      width: 2300, theme: "bahnhof", kmPos: [0.2, 1.4], walkLeft: 0, walkRight: 28, hasStreetTram: true, tramColor: "#005bbb", tramLabel: "11 OERLIKON", localTram: true,
      skyTop: "#2563eb", skyBottom: "#93c5fd", groundTop: "#9ca3af", groundBottom: "#6b7280", music: "street",
      doors: [{ x: 620, shopId: "sprungli", label: "CONFISERIE SPRÜNGLI", awning: "#881337" }, { x: 1680, shopId: "orell", label: "ORELL FÜSSLI BOOKS", awning: "#0f766e" }],
      transitStops: [{ x: 1150, mode: "tram", label: "PARADEPLATZ TRAM 6/11" }],
      props: [{ type: "tree", x: 340 }, { type: "clock", x: 900 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 2, city: "ZÜRICH", name: "ZÜRICH — GOOGLE CAMPUS (EUROPAALLEE)", shortName: "GOOGLE ZÜRICH",
      subtitle: "Train Skill Level at Google! • Bus 31 to HB & Altstetten",
      width: 2100, theme: "google", kmPos: [-1.2, 0.4], walkLeft: 18, walkRight: 0, localBus: true,
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [{ x: 980, shopId: "google_zh", label: "GOOGLE ZÜRICH TRAINING", awning: "#16a34a" }],
      transitStops: [{ x: 1580, mode: "bus", label: "KANONENGASSE BUS 31" }],
      props: [{ type: "tree", x: 520 }, { type: "fountain", x: 1320 }],
      initialWeapons: [{ type: "crate", x: 740, z: 590 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 3, city: "ZÜRICH", name: "ZÜRICH — BÜRKLIPLATZ & LAKE ZURICH", shortName: "LAKE ZURICH",
      subtitle: "Swimmable Lake • ZSG Ship & Tram 11",
      width: 2250, theme: "lake", kmPos: [0.5, 2.5], walkLeft: 28, walkRight: 5, localTram: true, localShip: true, hasSwimmableLake: true, waterZStart: 590,
      skyTop: "#0369a1", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1320, shopId: "zh_badi", label: "SEEBAD & SWIM SHOP", awning: "#0284c7" }],
      transitStops: [{ x: 660, mode: "ship", label: "ZÜRICHSEE SHIP PIER" }, { x: 1800, mode: "tram", label: "BÜRKLIPLATZ TRAM 11" }],
      props: [{ type: "flag", x: 400 }, { type: "tree", x: 980 }],
      initialWeapons: [{ type: "cowbell", x: 920, z: 545 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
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
      id: 10, city: "BASEL", name: "BASEL SBB & MÜNSTERPLATZ", shortName: "BASEL SBB",
      subtitle: "SBB IC3 (via Baden & Liestal) • BVB Tram 8 to Roche • TGV to Paris",
      width: 2200, theme: "basel", kmPos: [-74, -44], isSBBHub: true, hasTGV: true, hasStreetTram: true, tramColor: "#16a34a", tramLabel: "8 ROCHE", localTram: true, localBus: true, walkLeft: null, walkRight: 11,
      skyTop: "#312e81", skyBottom: "#fda4af", groundTop: "#9ca3af", groundBottom: "#6b7280", music: "street",
      doors: [{ x: 960, shopId: "sbb_center", label: "BASEL SBB KIOSK", awning: "#16a34a" }],
      transitStops: [{ x: 430, mode: "sbb", label: "BASEL SBB / TGV" }, { x: 1520, mode: "tram", label: "BVB GREEN TRAM 8" }],
      props: [{ type: "fountain", x: 720 }], initialWeapons: [{ type: "crate", x: 840, z: 590 }], gangTypes: ["punk", "suit"]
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
      id: 13, city: "GENÈVE", name: "GENÈVE CORNAVIN & JET D'EAU", shortName: "GENÈVE JET D'EAU",
      subtitle: "SBB IC1 (via Bern & Lausanne) • TPG Tram 18 to CERN",
      width: 2300, theme: "geneva", kmPos: [-224, 152], isSBBHub: true, hasTGV: true, hasStreetTram: true, tramColor: "#ea580c", tramLabel: "18 CERN", localTram: true, localBus: true, hasSwimmableLake: true, waterZStart: 590, walkLeft: null, walkRight: 14,
      skyTop: "#0284c7", skyBottom: "#e0f2fe", groundTop: "#e2e8f0", groundBottom: "#cbd5e1", music: "street",
      doors: [{ x: 1160, shopId: "geneva_shop", label: "BAINS DES PÂQUIS SWIM", awning: "#1d4ed8" }],
      transitStops: [{ x: 430, mode: "sbb", label: "GENÈVE CORNAVIN SBB" }, { x: 1620, mode: "tram", label: "TPG TRAM 18 TO CERN" }],
      props: [{ type: "flag", x: 780 }], initialWeapons: [{ type: "toblerone", x: 860, z: 545 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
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
      width: 2250, theme: "lugano", kmPos: [29, 200.5], localBus: true, hasSwimmableLake: true, waterZStart: 590, walkLeft: 16, walkRight: null,
      skyTop: "#0d9488", skyBottom: "#fde68a", groundTop: "#d6ccc2", groundBottom: "#a89f91", music: "street",
      doors: [{ x: 1140, shopId: "lugano_lido", label: "GROTTO & LIDO SWIM", awning: "#15803d" }],
      transitStops: [{ x: 460, mode: "bus", label: "TPL BUS 2" }],
      props: [{ type: "palm", x: 760 }, { type: "palm", x: 1520 }],
      initialWeapons: [{ type: "cowbell", x: 880, z: 545 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },

    // 18..20: PRIME TOWER ZÜRICH (HARDBRÜCKE)
    {
      id: 18, city: "ZÜRICH", isPrimeTower: true, towerFloor: 1, isZHSBahn: true,
      name: "PRIME TOWER (BHF. HARDBRÜCKE) — FL.1 LOBBY", shortName: "PRIME TOWER (FL.1)",
      subtitle: "S-Bahn / Tram 4 via Altstetten & HB • Clear Guards for Elevator!",
      width: 1950, theme: "prime_lobby", kmPos: [-2.8, -0.8], walkLeft: 32, walkRight: 2, localTram: true, localBus: true,
      skyTop: "#0f172a", skyBottom: "#14b8a6", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [],
      elevators: [{ x: 1520, targetZoneId: 19, floorLabel: "01", buttonText: "ELEVATOR TO FLOOR 18 ▲", requireClear: true }],
      transitStops: [{ x: 360, mode: "sbb", label: "BHF. HARDBRÜCKE S-BAHN / TRAM 4" }],
      props: [{ type: "sbb_clock", x: 760 }], initialWeapons: [{ type: "skipole", x: 640, z: 585 }], gangTypes: ["suit", "suit", "punk"]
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
      width: 2300, theme: "sydney", isIntlAirport: true, hasSwimmableLake: true, waterZStart: 590, kmPos: [16500, 4200],
      skyTop: "#0284c7", skyBottom: "#fde047", groundTop: "#e2e8f0", groundBottom: "#cbd5e1", music: "boss",
      doors: [{ x: 1020, shopId: "sydney_shop", label: "CIRCULAR QUAY SURF & PIE", awning: "#0369a1" }],
      transitStops: [{ x: 420, mode: "flight", label: "SYDNEY KINGSFORD INT'L (SYD)" }],
      props: [{ type: "palm", x: 740 }, { type: "flag", x: 1440 }], initialWeapons: [{ type: "toblerone", x: 860, z: 545 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },

    // ==================== 28..32: NEW AUTHENTIC ZÜRICH STATIONS & LANDMARKS! ====================
    {
      id: 28, city: "ZÜRICH", isZHSBahn: true,
      name: "ZÜRICH STADELHOFEN (CALATRAVA STATION)", shortName: "STADELHOFEN",
      subtitle: "🦊 FOXTRAIL POST 1! • S-Bahn S16 (via HB) & Tram 4 / 11",
      width: 2200, theme: "stadelhofen", kmPos: [1.1, 2.0], walkLeft: 1, walkRight: 3,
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
      subtitle: "🦊 FOXTRAIL POST 3! • SZU S10 to HB or 🚁 Rega 1414 to Swiss Cities!",
      width: 2250, theme: "uetliberg", kmPos: [-5.2, 4.4],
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
      name: "ZÜRICH OERLIKON (MFO-PARK & BAHNHOF)", shortName: "BHF. OERLIKON",
      subtitle: "Walk Right to Hallenbad Oerlikon! • S8/S16 & Tram 10/11",
      width: 2250, theme: "oerlikon", kmPos: [1.2, -5.5], walkLeft: null, walkRight: 33, localTram: true, localBus: true,
      hasStreetTram: true, tramColor: "#005bbb", tramLabel: "10 FLUGHAFEN",
      skyTop: "#1e3a8a", skyBottom: "#93c5fd", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [{ x: 980, shopId: "oerlikon_kitchen", label: "OERLIKON KITCHEN & BOXING", awning: "#e11d48" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "BHF. OERLIKON S2/S8/S16" },
        { x: 1620, mode: "tram", label: "OERLIKON TRAM 10 / 11" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "tree", x: 1340 }],
      initialWeapons: [{ type: "crate", x: 840, z: 590 }],
      gangTypes: ["rowdy", "punk"]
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
      gangTypes: ["rowdy", "suit"]
    },

    // ==================== 33..39: HALLENBAD OERLIKON, INTERLAKEN, MUNICH, LONDON, CANADA & SEOUL! ====================
    {
      id: 33, city: "ZÜRICH", country: "CH",
      name: "HALLENBAD OERLIKON — 50M POOL & LEARN SWISS!", shortName: "HALLENBAD OERLIKON",
      subtitle: "★ Learn 'Schwiizerdütsch' & 50m Olympic Swim! • Tram 11 / Walk Left to Bhf. Oerlikon",
      width: 2200, theme: "hallenbad", kmPos: [2.1, -5.3], walkLeft: 31, walkRight: null, localTram: true, localBus: true,
      hasSwimmableLake: true, isIndoorPool: true, waterZStart: 588,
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
      width: 2300, theme: "vancouver", kmPos: [-8500, -450], walkLeft: 37, walkRight: null, hasSwimmableLake: true, waterZStart: 590,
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
    }
  ];

  const ENEMY_TEMPLATES = {
    rowdy: { type: "rowdy", name: "STREET ROWDY", level: 1, hp: 34, speed: 2.1, damage: 7, xp: 20, coins: [15, 28], shirt: "#2563eb", pants: "#1e293b", hair: "#854d0e", skin: "#f4c29f", style: "cap" },
    suit: { type: "suit", name: "SYNDICATE AGENT", level: 2, hp: 56, speed: 2.4, damage: 10, xp: 30, coins: [26, 45], shirt: "#334155", pants: "#0f172a", hair: "#eab308", skin: "#f6ccb0", style: "tie" },
    punk: { type: "punk", name: "ELITE ENFORCER", level: 3, hp: 80, speed: 2.65, damage: 13, xp: 42, coins: [38, 62], shirt: "#9333ea", pants: "#18181b", hair: "#ef4444", skin: "#eab696", style: "mohawk" },
    skier: { type: "skier", name: "ALPS SKI ACE", level: 3, hp: 76, speed: 6.9, damage: 12, xp: 45, coins: [42, 68], shirt: "#e11d48", pants: "#0f172a", hair: "#38bdf8", skin: "#f4c29f", style: "skier", onSkis: true },
    paraglider: { type: "paraglider", name: "SKY PARAGLIDER ACE", level: 4, hp: 92, speed: 4.8, damage: 14, xp: 58, coins: [50, 80], shirt: "#f97316", pants: "#0f172a", hair: "#fde047", skin: "#f4c29f", style: "skier", isParagliding: true },
    diver: { type: "diver", name: "HARBOUR SCUBA GOON", level: 2, hp: 54, speed: 2.3, damage: 10, xp: 34, coins: [28, 48], shirt: "#0d9488", pants: "#115e59", hair: "#facc15", skin: "#f4c29f", style: "diver", inWaterOnly: true },
    fugitive: { type: "fugitive", name: "SYNDICATE STATION CHIEF", level: 4, hp: 130, speed: 3.0, damage: 15, xp: 90, coins: [95, 145], shirt: "#dc2626", pants: "#090d16", hair: "#f8fafc", skin: "#f2b895", style: "boss", scale: 1.15, isAirportCriminal: true },
    boss: { type: "boss", name: "BIG UELI", level: 6, hp: 350, speed: 2.75, damage: 20, xp: 250, coins: [120, 120], shirt: "#b91c1c", pants: "#111827", hair: "#facc15", skin: "#f2b895", style: "boss", scale: 1.3 }
  };

  function computeRoadDistanceKm(fromZoneId, toZoneId) {
    if (fromZoneId === toZoneId) return 0;
    if ((fromZoneId === 22 && toZoneId === 23) || (fromZoneId === 23 && toZoneId === 22)) return 42;
    const a = ZONES[fromZoneId].kmPos || [0, 0];
    const b = ZONES[toZoneId].kmPos || [0, 0];
    return Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.15));
  }

  function isSwissZone(z) {
    return ["ZÜRICH", "INTERLAKEN", "LUZERN", "SWISS ALPS", "BASEL", "GENÈVE", "LUGANO"].includes(z.city);
  }

  const MOUNTAIN_REGA_ZONES = new Set([8, 9, 30, 34]);
  const SWISS_CITY_REGA_TARGETS = new Set([0, 1, 4, 5, 6, 10, 13, 16, 18, 33, 34]);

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

    // 6. Swiss Intercity Travel (Between Different Swiss Cities + Rega from Interlaken Mountain Helipad!)
    const modes = [];
    if (fromZ.city !== toZ.city) {
      if (fromZ.isSBBHub && toZ.isSBBHub) {
        modes.push("sbb", "mobility", "taxi");
        if (canFlyRega) modes.push("rega");
        return { validModes: modes, roadKm, blockedReason: null };
      }
      if (roadKm <= 38) {
        modes.push("mobility", "taxi");
        if (canFlyRega) modes.push("rega");
        return { validModes: modes, roadKm, blockedReason: null };
      }
      if (canFlyRega) {
        return { validModes: ["rega"], roadKm, blockedReason: null };
      }
      return {
        validModes: [],
        roadKm,
        blockedReason: "Go to your city's main SBB Bahnhof first for InterCity travel!"
      };
    }

    // 7. Real-Life Zürich S-Bahn + VBZ Tram / Bus / ZSG Ship Setup!
    if (fromZ.city === "ZÜRICH") {
      const sBahnSet = new Set([0, 28, 31, 4, 32, 18, 3]); // HB, Stadelhofen, Oerlikon, ZRH Airport, Altstetten, Hardbrücke/Prime, Enge/Lake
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
      if ((fromZoneId === 28 && toZoneId === 3) || (fromZoneId === 3 && toZoneId === 28)) {
        modes.push("ship");
      }
      if (modes.length === 0) modes.push("bus");
      modes.push("mobility", "taxi");
      return { validModes: modes, roadKm, blockedReason: null };
    }

    // Other Swiss Cities (Luzern VBL, Basel BVB, Genève TPG, Lugano TPL)
    if (fromZ.isSBBHub && toZ.isSBBHub) modes.push("sbb");
    if (fromZ.localTram && toZ.localTram) modes.push("tram");
    if (fromZ.localBus && toZ.localBus) modes.push("bus");
    if (modes.length === 0) modes.push("bus");
    modes.push("mobility", "taxi");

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

    // 1. SZU S10 UETLIBERGBAHN (Real intermediate stations!)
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

    // 3. REAL ZÜRICH VBZ TRAM LINES (Tram 4, Tram 10, Tram 11)!
    if (mode === "tram" && fZ.city === "ZÜRICH" && tZ.city === "ZÜRICH") {
      // Tram 10 Glattalbahn: Oerlikon <-> ZRH Airport (or HB -> Oerlikon -> ZRH)
      if (fromId === 4 || toId === 4) {
        const toAir = toId === 4;
        const startStops = (toAir ? fromId : toId) === 31
          ? ["Bhf. Oerlikon Ost", "Leutschenbach", "Glattpark", "Lindberghplatz", "Glattbrugg", "Zürich Flughafen"]
          : ["Bahnhofplatz / HB", "ETH / Unispital", "Milchbuck", "Bhf. Oerlikon Ost", "Glattpark", "Zürich Flughafen"];
        return { lineBadge: "VBZ TRAM 10 (GLATTALBAHN)", badgeColor: "#db2777", stops: orient(startStops, !toAir) };
      }
      // Tram 11: Lake/Stadelhofen/Bahnhofstr <-> HB <-> Oerlikon <-> Hallenbad Oerlikon (33)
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
            [toNorth ? fZ.shortName : tZ.shortName, "Zürich HB", "Stampfenbachplatz", "Schaffhauserplatz", "Bucheggplatz", "Sternen Oerlikon", endStop],
            !toNorth
          )
        };
      }
      // Tram 4: Stadelhofen <-> HB <-> Hardbrücke (Prime Tower) <-> Altstetten
      if ([18, 32].includes(fromId) || [18, 32].includes(toId)) {
        const ordered = [
          { id: 28, name: "Bhf. Stadelhofen" },
          { id: 3, name: "Bellevue" },
          { id: 1, name: "Rathaus / Limmatquai" },
          { id: 0, name: "Zürich HB" },
          { id: 18, name: "Schiffbau / Bhf. Hardbrücke" },
          { id: 32, name: "Bhf. Altstetten Nord" }
        ];
        const iA = ordered.findIndex((x) => x.id === fromId);
        const iB = ordered.findIndex((x) => x.id === toId);
        if (iA !== -1 && iB !== -1) {
          const slice = iA < iB ? ordered.slice(iA, iB + 1) : ordered.slice(iB, iA + 1).reverse();
          if (slice.length === 2 && Math.abs(iA - iB) === 1) {
            slice.splice(1, 0, { name: iA < iB ? "Escher-Wyss-Platz" : "Toni-Areal" });
          }
          return { lineBadge: "VBZ TRAM 4", badgeColor: "#1d4ed8", stops: slice.map((s) => s.name) };
        }
      }
      // Tram 11 Central Zürich (HB <-> Bahnhofstr <-> Bürkliplatz <-> Bellevue <-> Stadelhofen)
      return {
        lineBadge: "VBZ TRAM 11",
        badgeColor: "#15803d",
        stops: [fZ.shortName, "Rennweg / Paradeplatz", "Bellevue", tZ.shortName]
      };
    }

    // 4. REAL VBZ TROLLEYBUS 31 (Altstetten <-> Hardplatz <-> Europaallee/Google <-> HB)!
    if (mode === "bus" && fZ.city === "ZÜRICH" && tZ.city === "ZÜRICH") {
      return {
        lineBadge: "VBZ TROLLEYBUS 31",
        badgeColor: "#0284c7",
        stops: [fZ.shortName, "Militär-/Langstrasse", "Limmatplatz", "Hardplatz", tZ.shortName]
      };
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
      return {
        lineBadge: "SBB INTERCITY",
        badgeColor: "#dc2626",
        stops: [fZ.shortName, "Olten", "Bern / Arth-Goldau", tZ.shortName]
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

    // 7. BASEL BVB, GENÈVE TPG, LUZERN VBL & LUGANO TPL!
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

    if (stationMode === "rega") {
      return raw.filter((m) => m === "rega");
    }
    if (stationMode === "gondola") {
      return raw.filter((m) => m === "gondola");
    }

    // If the zone has a dedicated Rega helipad or Gondola terminal, ground/air stops don't list those
    let filtered = raw.filter((m) => {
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
    SKI_KO_QUOTES,
    PARA_KO_QUOTES,
    TAUNT_QUOTES,
    CITY_GROUPS,
    TRANSIT_MODES,
    WEAPON_TYPES,
    HERO_SKILLS,
    SHOPS,
    ZONES,
    ENEMY_TEMPLATES,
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
