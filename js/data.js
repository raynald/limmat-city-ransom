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
      label: "ZÜRICH ALTSTADT / ENGE (ZH)",
      tramColor: "#005bbb",
      tramAgency: "VBZ / S-BAHN / LIMMATSCHIFF",
      filterFn: (z) => [0, 42, 1, 40, 41, 3, 147].includes(z.id)
    },
    {
      id: "ZH_CAMPUS",
      label: "ETH / GOOGLE / ZOO (ZH)",
      tramColor: "#1d4ed8",
      tramAgency: "ETH LINK / VBZ",
      filterFn: (z) => [5, 43, 44, 28, 29, 2, 148].includes(z.id)
    },
    {
      id: "ZH_OUTER",
      label: "KLOTEN (ZRH) / OERLIKON",
      tramColor: "#ea580c",
      tramAgency: "S-BAHN / VBG / SZU",
      filterFn: (z) => [31, 33, 30, 4, 32, 18].includes(z.id)
    },
    {
      id: "CH_MITTELLAND",
      label: "BERN / AG / SO / FR",
      tramColor: "#dc2626",
      tramAgency: "SBB IC1 / IC5 / TPF / FERRY",
      filterFn: (z) => [45, 76, 77, 34, 46, 104, 47, 97, 48, 84, 96].includes(z.id)
    },
    {
      id: "CH_NORTHWEST",
      label: "BS / BL / JU / NE",
      tramColor: "#16a34a",
      tramAgency: "BVB / BLT / LNM / TRANSN",
      filterFn: (z) => [10, 98, 11, 12, 49, 99, 50, 108, 51, 89, 90].includes(z.id)
    },
    {
      id: "CH_ROMANDIE",
      label: "GE / VD / VS (WEST)",
      tramColor: "#0284c7",
      tramAgency: "TPG / M2 / CGN FERRY / MGB",
      filterFn: (z) => [13, 107, 14, 15, 52, 106, 79, 53, 110, 78].includes(z.id)
    },
    {
      id: "CH_CENTRAL",
      label: "⛷️ SKI RESORT / LU / ZG / SZ",
      tramColor: "#2563eb",
      tramAgency: "TITLIS GONDOLA / SGV / VBL / RIGI",
      filterFn: (z) => [8, 9, 6, 91, 7, 54, 86, 55, 73, 74, 75].includes(z.id)
    },
    {
      id: "CH_GOTTHARD",
      label: "UR / NW / OW / GL / TI",
      tramColor: "#0d9488",
      tramAgency: "SGV / TILO / NLM FERRY / ZB",
      filterFn: (z) => [56, 92, 85, 57, 94, 58, 93, 64, 95, 81, 105, 16, 17].includes(z.id)
    },
    {
      id: "CH_EAST",
      label: "SG / SH / TG / AR / AI / GR",
      tramColor: "#15803d",
      tramAgency: "VBSG / SBS FERRY / URH / RHB",
      filterFn: (z) => [61, 87, 88, 83, 59, 82, 100, 60, 103, 62, 101, 63, 102, 65, 109, 80].includes(z.id)
    },
    {
      id: "CH_LEGENDS",
      label: "★ SPECIAL OPS & ARCADE",
      labelI18n: { en: "★ SPECIAL OPS & ARCADE", de: "★ SPEZIAL-OPS & ARCADE", zh: "★ 特战任务与街机副本" },
      tramColor: "#b91c1c",
      tramAgency: "JET / TANK BATTLE / LAWN DEFENSE",
      tramAgencyI18n: {
        en: "JET / TANK BATTLE / LAWN DEFENSE",
        de: "JET / PANZERSCHLACHT / GARTEN-DEFENSE",
        zh: "战斗机 / 坦克大战 / 植物大战僵尸"
      },
      filterFn: (z) => [69, 140, 141, 71, 72, 70, 66, 67, 68].includes(z.id)
    },
    {
      id: "EUROPE_WEST",
      label: "WEST EU (DE/FR/UK/NL/BE/LU/IE)",
      tramColor: "#7e22ce",
      tramAgency: "EURO RAIL / DB ICE / TGV / AIR",
      filterFn: (z) => [35, 113, 154, 21, 36, 127, 129, 128, 121].includes(z.id)
    },
    {
      id: "EUROPE_SOUTH",
      label: "SOUTH EU (IT/ES/PT/AT)",
      tramColor: "#ea580c",
      tramAgency: "EURO RAIL / ITA / IBERIA",
      filterFn: (z) => [111, 112, 114, 115, 116, 123].includes(z.id)
    },
    {
      id: "EUROPE_NORDIC",
      label: "NORDICS (NO/SE/DK/FI/IS)",
      tramColor: "#0284c7",
      tramAgency: "SAS / FINNAIR / ICELANDAIR",
      filterFn: (z) => [117, 118, 119, 122, 120].includes(z.id)
    },
    {
      id: "USA_BAY",
      label: "🇺🇸 SF BAY, MARIN, EAST BAY, SILICON VALLEY & TAHOE",
      tramColor: "#1d4ed8",
      tramAgency: "BART / CALTRAIN / FERRY / TECH SHUTTLE / TAHOE",
      filterFn: (z) => [22, 132, 149, 150, 151, 152, 133, 134, 136, 135, 145, 137, 23, 138, 146, 139, 142, 143, 144].includes(z.id)
    },
    {
      id: "NORTH_AMERICA",
      label: "NYC, HAWAII & CANADA (JFK/HNL/YYZ/YVR)",
      tramColor: "#dc2626",
      tramAgency: "HAWAIIAN / VIA RAIL / AIR CANADA / UA",
      filterFn: (z) => [131, 158, 37, 38].includes(z.id)
    },
    {
      id: "ASIA_UAE",
      label: "ASIA / PACIFIC / UAE (CN/HK/JP/KR/AE)",
      tramColor: "#e11d48",
      tramAgency: "SHINKANSEN / KTX / ANA / KOREAN / EMIRATES",
      filterFn: (z) => [130, 24, 124, 153, 125, 26, 155, 156, 39, 157, 25, 27, 126].includes(z.id)
    }
  ];

  // STRICT AIRPORT-ONLY FLIGHT GROUPS (NEVER mixes Swiss S-Bahn/Tram/Canton rail stations or Shanghai Metro stations!)
  const AIRPORT_FLIGHT_GROUPS = [
    {
      id: "AIR_APAC",
      label: "✈ ASIA-PACIFIC & UAE",
      labelI18n: { en: "✈ ASIA-PACIFIC & UAE", de: "✈ ASIEN-PAZIFIK & VAE", zh: "✈ 亚太与中东国际机场" },
      tramColor: "#e11d48",
      tramAgency: "INT'L AIRPORTS • FLIGHTS ONLY",
      tramAgencyI18n: { en: "INT'L AIRPORTS • FLIGHTS ONLY", de: "INT. FLUGHÄFEN • NUR FLÜGE", zh: "国际机场 • 仅限国际航班" },
      isAirportFlightGroup: true,
      filterFn: (z) => Boolean(z.isIntlAirport) && [24, 124, 125, 26, 155, 39, 157, 25, 27, 126, 130].includes(z.id)
    },
    {
      id: "AIR_EUROPE_HUB",
      label: "✈ EUROPE INT'L AIRPORTS",
      labelI18n: { en: "✈ EUROPE INT'L AIRPORTS", de: "✈ EUROPA FLUGHÄFEN", zh: "✈ 欧洲国际机场" },
      tramColor: "#1d4ed8",
      tramAgency: "INT'L AIRPORTS • FLIGHTS ONLY",
      tramAgencyI18n: { en: "INT'L AIRPORTS • FLIGHTS ONLY", de: "INT. FLUGHÄFEN • NUR FLÜGE", zh: "国际机场 • 仅限国际航班" },
      isAirportFlightGroup: true,
      filterFn: (z) => Boolean(z.isIntlAirport) && [36, 21, 35, 113, 154, 127, 129, 128, 121, 123, 4, 15, 12].includes(z.id)
    },
    {
      id: "AIR_EUROPE_SN",
      label: "✈ SOUTH & NORDIC AIRPORTS",
      labelI18n: { en: "✈ SOUTH & NORDIC AIRPORTS", de: "✈ SÜD- & NORD-FLUGHÄFEN", zh: "✈ 南欧与北欧国际机场" },
      tramColor: "#0284c7",
      tramAgency: "INT'L AIRPORTS • FLIGHTS ONLY",
      tramAgencyI18n: { en: "INT'L AIRPORTS • FLIGHTS ONLY", de: "INT. FLUGHÄFEN • NUR FLÜGE", zh: "国际机场 • 仅限国际航班" },
      isAirportFlightGroup: true,
      filterFn: (z) => Boolean(z.isIntlAirport) && [111, 112, 114, 115, 116, 117, 118, 119, 122, 120].includes(z.id)
    },
    {
      id: "AIR_AMERICAS",
      label: "✈ AMERICAS & PACIFIC AIRPORTS",
      labelI18n: { en: "✈ AMERICAS & PACIFIC AIRPORTS", de: "✈ AMERIKA & PAZIFIK FLUGHÄFEN", zh: "✈ 美洲与太平洋国际机场" },
      tramColor: "#b91c1c",
      tramAgency: "UNITED / HAWAIIAN / AIR CANADA • AIRPORTS",
      tramAgencyI18n: { en: "UNITED / HAWAIIAN / AIR CANADA • AIRPORTS", de: "UNITED / HAWAIIAN / AIR CANADA • FLUGHÄFEN", zh: "国际机场 • 美联航 / 夏威夷航空 / 加航" },
      isAirportFlightGroup: true,
      filterFn: (z) => Boolean(z.isIntlAirport) && [22, 152, 139, 131, 158, 37, 38].includes(z.id)
    }
  ];

  // Clean IATA Airport Display Names & Flight-Only Subtitles (so Airport Flight Boards NEVER show SBB / Tram / BART / Caltrain station labels!)
  const AIRPORT_DISPLAY_INFO = {
    4:   { code: "ZRH", name: "✈ ZÜRICH INT'L AIRPORT (ZRH)",          subtitle: "SWISS Int'l Direct Flight • Terminal E / Gates A–E" },
    12:  { code: "BSL", name: "✈ EUROAIRPORT BASEL-MULHOUSE (BSL)",    subtitle: "Int'l Flight • Basel-Mulhouse-Freiburg Terminal" },
    15:  { code: "GVA", name: "✈ GENÈVE AÉROPORT (GVA)",               subtitle: "Int'l Flight • Geneva International Terminal" },
    21:  { code: "CDG", name: "✈ PARIS CHARLES DE GAULLE (CDG)",       subtitle: "Air France / Int'l Flight • Terminal 2E" },
    22:  { code: "SFO", name: "✈ SAN FRANCISCO INT'L AIRPORT (SFO)",   subtitle: "United Airlines Int'l Hub • International Terminal G" },
    24:  { code: "PVG", name: "✈ SHANGHAI PUDONG INT'L (PVG)",         subtitle: "China Eastern / Int'l Flight • Terminal 1 & 2" },
    25:  { code: "SIN", name: "✈ SINGAPORE CHANGI INT'L (SIN)",        subtitle: "Singapore Airlines • Jewel Terminal 3" },
    26:  { code: "HND", name: "✈ TOKYO HANEDA INT'L (HND)",            subtitle: "ANA / JAL Int'l Flight • Terminal 3" },
    27:  { code: "SYD", name: "✈ SYDNEY KINGSFORD SMITH (SYD)",        subtitle: "Qantas Int'l Flight • Terminal 1" },
    35:  { code: "MUC", name: "✈ MUNICH INT'L AIRPORT (MUC)",          subtitle: "Lufthansa Hub • Terminal 2" },
    36:  { code: "LHR", name: "✈ LONDON HEATHROW (LHR)",               subtitle: "British Airways • Terminal 5" },
    37:  { code: "YYZ", name: "✈ TORONTO PEARSON INT'L (YYZ)",         subtitle: "Air Canada Hub • Terminal 1" },
    38:  { code: "YVR", name: "✈ VANCOUVER INT'L AIRPORT (YVR)",       subtitle: "Air Canada / United • Int'l Terminal" },
    39:  { code: "ICN", name: "✈ SEOUL INCHEON INT'L (ICN)",           subtitle: "Korean Air / Asiana • Terminal 2" },
    111: { code: "FCO", name: "✈ ROME FIUMICINO INT'L (FCO)",          subtitle: "ITA Airways • Terminal 3" },
    112: { code: "MXP", name: "✈ MILAN MALPENSA INT'L (MXP)",          subtitle: "ITA Airways / Int'l Flight • Terminal 1" },
    113: { code: "BER", name: "✈ BERLIN BRANDENBURG (BER)",            subtitle: "Lufthansa / Int'l Flight • Terminal 1" },
    114: { code: "MAD", name: "✈ MADRID BARAJAS INT'L (MAD)",          subtitle: "Iberia Hub • Terminal 4S" },
    115: { code: "BCN", name: "✈ BARCELONA EL PRAT (BCN)",             subtitle: "Iberia / Vueling • Terminal 1" },
    116: { code: "LIS", name: "✈ LISBON HUMBERTO DELGADO (LIS)",       subtitle: "TAP Air Portugal • Terminal 1" },
    117: { code: "OSL", name: "✈ OSLO GARDERMOEN (OSL)",               subtitle: "SAS Scandinavian • Int'l Terminal" },
    118: { code: "ARN", name: "✈ STOCKHOLM ARLANDA (ARN)",             subtitle: "SAS Scandinavian • Terminal 5" },
    119: { code: "CPH", name: "✈ COPENHAGEN KASTRUP (CPH)",            subtitle: "SAS Hub • Terminal 3" },
    120: { code: "KEF", name: "✈ REYKJAVÍK KEFLAVÍK (KEF)",            subtitle: "Icelandair Transatlantic Hub" },
    121: { code: "DUB", name: "✈ DUBLIN INT'L AIRPORT (DUB)",          subtitle: "Aer Lingus • Terminal 2" },
    122: { code: "HEL", name: "✈ HELSINKI VANTAA INT'L (HEL)",         subtitle: "Finnair Polar Hub • Terminal 2" },
    123: { code: "VIE", name: "✈ VIENNA INT'L AIRPORT (VIE)",          subtitle: "Austrian Airlines • Terminal 3" },
    124: { code: "PEK", name: "✈ BEIJING CAPITAL INT'L (PEK)",         subtitle: "Air China Hub • Terminal 3" },
    125: { code: "HKG", name: "✈ HONG KONG INT'L (HKG)",               subtitle: "Cathay Pacific Hub • Terminal 1" },
    126: { code: "AKL", name: "✈ AUCKLAND INT'L AIRPORT (AKL)",        subtitle: "Air New Zealand • Int'l Terminal" },
    127: { code: "AMS", name: "✈ AMSTERDAM SCHIPHOL (AMS)",            subtitle: "KLM Royal Dutch Hub • Lounge 2" },
    128: { code: "LUX", name: "✈ LUXEMBOURG FINDEL (LUX)",             subtitle: "Luxair • Int'l Terminal A" },
    129: { code: "BRU", name: "✈ BRUSSELS INT'L AIRPORT (BRU)",        subtitle: "Brussels Airlines • Pier B" },
    130: { code: "DXB", name: "✈ DUBAI INT'L AIRPORT (DXB)",           subtitle: "Emirates A380 Hub • Terminal 3" },
    131: { code: "JFK", name: "✈ NEW YORK INT'L (JFK / EWR / LGA)",    subtitle: "United EWR / Swiss JFK • Manhattan, Queens & Newark NJ" },
    139: { code: "SJC", name: "✈ SAN JOSE MINETA INT'L (SJC)",         subtitle: "Silicon Valley Int'l Airport • Terminal A & B" },
    152: { code: "OAK", name: "✈ OAKLAND INT'L AIRPORT (OAK)",         subtitle: "East Bay Int'l Airport • Terminal 1 & 2 • BART" },
    154: { code: "FRA", name: "✈ FRANKFURT AM MAIN INT'L (FRA)",       subtitle: "Lufthansa Super-Hub • Terminal 1, 2 & 3 • ICE" },
    155: { code: "KIX", name: "✈ OSAKA KANSAI INT'L (KIX)",            subtitle: "ANA / JAL Kansai Island Hub • Terminal 1" },
    157: { code: "PUS", name: "✈ BUSAN GIMHAE INT'L (PUS)",            subtitle: "Korean Air / Air Busan • Int'l Terminal" },
    158: { code: "HNL", name: "✈ HONOLULU INT'L • HAWAIʻI (HNL)",      subtitle: "Hawaiian / United Pacific Hub • Daniel K. Inouye" }
  };

  function getAirportFlightDisplay(z) {
    if (!z) return null;
    return AIRPORT_DISPLAY_INFO[z.id] || null;
  }

  const TRANSIT_MODES = {
    sbb: { id: "sbb", name: "SBB / SZU S-BAHN & IC", short: "S-BAHN / SBB", badgeColor: "#dc2626", baseFare: 5 },
    via_rail: { id: "via_rail", name: "VIA RAIL CANADA 'THE CANADIAN'", short: "VIA RAIL", badgeColor: "#1e3a8a", baseFare: 145 },
    bart: { id: "bart", name: "BART • BAY AREA RAPID TRANSIT", short: "BART", badgeColor: "#0284c7", baseFare: 6 },
    caltrain: { id: "caltrain", name: "CALTRAIN ELECTRIC (STADLER KISS)", short: "CALTRAIN", badgeColor: "#dc2626", baseFare: 7 },
    euro_rail: { id: "euro_rail", name: "EUROPEAN HIGH-SPEED RAIL (ICE/AVE/FRECCIAROSSA)", short: "EURO RAIL", badgeColor: "#7e22ce", baseFare: 68 },
    tgv: { id: "tgv", name: "TGV LYRIA / EUROSTAR HIGH-SPEED", short: "TGV / EUROSTAR", badgeColor: "#7e22ce", baseFare: 88 },
    tram: { id: "tram", name: "CITY TRAM / CABLE CAR / LIGHT RAIL", short: "TRAM", badgeColor: "#005bbb", baseFare: 5 },
    bus: { id: "bus", name: "LOCAL BUS / POSTAUTO", short: "BUS", badgeColor: "#0284c7", baseFare: 5 },
    ship: { id: "ship", name: "LAKE, BAY & HARBOR FERRY", short: "⛴️ FERRY", badgeColor: "#0d9488", baseFare: 9 },
    gondola: { id: "gondola", name: "ALPINE BERGBAHN GONDOLA", short: "GONDOLA", badgeColor: "#b91c1c", baseFare: 36, isMountain: true },
    rega: { id: "rega", name: "REGA SWISS AIR-RESCUE (1414)", short: "🚁 REGA", badgeColor: "#dc2626", baseFare: 165, isAir: true },
    publibike: { id: "publibike", name: "PUBLIBIKE / BAY WHEELS E-BIKE", short: "🚲 E-BIKE", badgeColor: "#005bbb", baseFare: 4, isMicromobility: true },
    escooter: { id: "escooter", name: "CITY E-SCOOTER (SHORT HOP)", short: "🛴 E-SCOOTER", badgeColor: "#0d9488", baseFare: 3, isMicromobility: true },
    mobility: { id: "mobility", name: "MOBILITY / CARSHARING", short: "CARSHARE", badgeColor: "#e11d48", baseFare: 10, isRoad: true },
    taxi: { id: "taxi", name: "TAXI / WAYMO ROBOTAXI", short: "TAXI / WAYMO", badgeColor: "#ca8a04", baseFare: 15, isRoad: true },
    flight: { id: "flight", name: "INT'L AIRLINES JET FLIGHT", short: "PLANE", badgeColor: "#b91c1c", baseFare: 240, isAir: true },
    united: { id: "united", name: "UNITED AIRLINES BOEING 777", short: "UNITED AIR", badgeColor: "#1d4ed8", baseFare: 980, isAir: true }
  };

  const WEAPON_TYPES = {
    cowbell: { id: "cowbell", name: "SWISS COWBELL", icon: "🔔", damage: 10, throwDamage: 14, range: 72 },
    toblerone: { id: "toblerone", name: "JUMBO TOBLERONE", icon: "🍫", damage: 12, throwDamage: 16, range: 84 },
    skipole: { id: "skipole", name: "CARBON SKI POLE", icon: "⛷️", damage: 12, throwDamage: 15, range: 96 },
    crate: { id: "crate", name: "CARGO CRATE", icon: "📦", damage: 15, throwDamage: 20, range: 68 },
    baseball_bat: { id: "baseball_bat", name: "PRO BASEBALL BAT", icon: "🏏", damage: 18, throwDamage: 22, range: 88 },
    steel_pipe: { id: "steel_pipe", name: "HEAVY STEEL PIPE", icon: "🔧", damage: 20, throwDamage: 24, range: 86 },
    crowbar: { id: "crowbar", name: "TACTICAL CROWBAR", icon: "🪛", damage: 22, throwDamage: 26, range: 84 },
    katana_tool: { id: "katana_tool", name: "CARBON KATANA", icon: "⚔️", damage: 28, throwDamage: 32, range: 98 }
  };

  // Real-World Firearm Legality Registry (Licensed civilian firearm & sporting armory shops ONLY appear in countries where civilian gun retail is legal!)
  // Strictly excluded in strict-ban nations (CN, JP, KR, SG, HK, GB, FR, DE, IT, ES, PT, NL, BE, DK, IE, IS, AU, NZ, AE).
  const GUN_LEGAL_COUNTRIES = new Set(["US", "CH", "CA", "AT", "FI", "NO", "SE"]);
  function isGunShopLegalCountry(countryCode) {
    if (!countryCode) return false;
    return GUN_LEGAL_COUNTRIES.has(String(countryCode).toUpperCase());
  }

  // Authentic Counter-Strike 2 / CS:GO Inspired Tactical Firearm & Equipment Catalog!
  const CS_WEAPONS = {
    knife: {
      id: "knife", slot: 2, category: "melee", icon: "🔪",
      name: "KARAMBIT KNIFE", shortName: "KNIFE",
      price: 0, damage: 28, hsMult: 1.6, fireCd: 16, range: 86,
      auto: false, magSize: 0, maxReserve: 0, reloadTicks: 0,
      recoil: 0, spread: 0, moveSpeedMult: 1.09, color: "#94a3b8"
    },
    glock18: {
      id: "glock18", slot: 1, category: "pistol", icon: "🔫",
      name: "GLOCK-18 9MM", shortName: "GLOCK-18",
      price: 90, damage: 26, hsMult: 2.2, fireCd: 10, range: 760,
      auto: false, magSize: 20, maxReserve: 120, reloadTicks: 76,
      recoil: 1.25, spread: 0.016, moveSpeedMult: 1.02, color: "#475569", tracerColor: "#fde047"
    },
    deagle: {
      id: "deagle", slot: 1, category: "pistol", icon: "🔫",
      name: "DESERT EAGLE .50 AE", shortName: "DEAGLE",
      price: 180, damage: 68, hsMult: 2.4, fireCd: 22, range: 880,
      auto: false, magSize: 7, maxReserve: 42, reloadTicks: 92,
      recoil: 3.4, spread: 0.011, moveSpeedMult: 0.99, color: "#cbd5e1", tracerColor: "#fb923c"
    },
    mp5: {
      id: "mp5", slot: 0, category: "smg", icon: "🔫",
      name: "MP5-SD TACTICAL SMG", shortName: "MP5-SD",
      price: 240, damage: 24, hsMult: 2.0, fireCd: 5, range: 740,
      auto: true, suppressed: true, magSize: 30, maxReserve: 150, reloadTicks: 100,
      recoil: 1.05, spread: 0.025, moveSpeedMult: 1.01, color: "#334155", tracerColor: "#93c5fd"
    },
    m4a1s: {
      id: "m4a1s", slot: 0, category: "rifle", icon: "🔫",
      name: "M4A1-S CARBINE", shortName: "M4A1-S",
      price: 360, damage: 38, hsMult: 2.2, fireCd: 6, range: 960,
      auto: true, suppressed: true, magSize: 25, maxReserve: 125, reloadTicks: 108,
      recoil: 1.5, spread: 0.014, moveSpeedMult: 0.97, color: "#1e293b", tracerColor: "#bae6fd"
    },
    ak47: {
      id: "ak47", slot: 0, category: "rifle", icon: "🔫",
      name: "AK-47 KALASHNIKOV", shortName: "AK-47",
      price: 390, damage: 48, hsMult: 2.5, fireCd: 7, range: 980,
      auto: true, magSize: 30, maxReserve: 120, reloadTicks: 114,
      recoil: 2.15, spread: 0.018, moveSpeedMult: 0.95, color: "#b45309", tracerColor: "#facc15"
    },
    awp: {
      id: "awp", slot: 0, category: "sniper", icon: "🎯",
      name: "AWP MAGNUM SNIPER", shortName: "AWP",
      price: 580, damage: 148, hsMult: 2.6, fireCd: 56, range: 1500,
      auto: false, hasScope: true, pierce: true, magSize: 5, maxReserve: 25, reloadTicks: 136,
      recoil: 4.8, spread: 0.003, moveSpeedMult: 0.91, color: "#3f6212", tracerColor: "#fef08a"
    },
    he_grenade: {
      id: "he_grenade", slot: 3, category: "throwable", icon: "💣",
      name: "HE FRAG GRENADE", shortName: "HE GRENADE",
      price: 60, damage: 125, radius: 170, fireCd: 34, color: "#4d7c0f"
    },
    medkit: {
      id: "medkit", slot: 4, category: "utility", icon: "🩹",
      name: "TACTICAL MEDKIT", shortName: "MEDKIT",
      price: 45, healHp: 95, healMp: 55, color: "#dc2626"
    }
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

  const ARMORY_COMMON_ITEMS = [
    { id: "gun_glock18", name: "🔫 GLOCK-18 9MM PISTOL (20/120 • SEMI)", price: 90, grantCsWeapon: "glock18", desc: "[SIDEARM • SLOT 6] Reliable 9mm tactical sidearm (26 dmg • 2.2x HEADSHOT)!" },
    { id: "gun_deagle", name: "🔫 DESERT EAGLE .50 AE (7/42 • ONE-TAP)", price: 180, grantCsWeapon: "deagle", desc: "[SIDEARM • SLOT 6] Iconic CS hand-cannon (68 dmg • 2.4x ONE-TAP HEADSHOT)!" },
    { id: "gun_mp5", name: "🔫 MP5-SD TACTICAL SMG (30/150 • FULL AUTO)", price: 240, grantCsWeapon: "mp5", desc: "[PRIMARY • SLOT 5] High-RPM silenced SMG — hold LMB/[J] for rapid full-auto spray!" },
    { id: "gun_m4a1s", name: "🔫 M4A1-S SILENCED CARBINE (25/125 • LASER)", price: 360, grantCsWeapon: "m4a1s", desc: "[PRIMARY • SLOT 5] Laser-accurate silenced rifle (38 dmg • tight recoil • RMB ADS)!" },
    { id: "gun_ak47", name: "🔫 AK-47 KALASHNIKOV (30/120 • 1-TAP RIFLE)", price: 390, grantCsWeapon: "ak47", desc: "[PRIMARY • SLOT 5] Legendary Counter-Strike rifle (48 dmg • 2.5x HEADSHOT • full-auto)!" },
    { id: "gun_awp", name: "🎯 AWP MAGNUM SNIPER (5/25 • RMB SCOPE!)", price: 580, grantCsWeapon: "awp", desc: "[PRIMARY • SLOT 5] Piercing 148 dmg bolt-action sniper! Right-Click toggles 2.5x/4.5x Scope!" },
    { id: "tool_he_grenade", name: "💣 HE FRAG GRENADE (+2 TO GEAR SLOT 8)", price: 60, grantCsTool: "he_grenade", qty: 2, desc: "[THROWABLE • SLOT 8] Throw 3D explosive frag grenades (125 AoE dmg)!" },
    { id: "tool_medkit", name: "🩹 TACTICAL MEDKIT (+2 TO GEAR SLOT 9)", price: 45, grantCsTool: "medkit", qty: 2, desc: "[UTILITY • SLOT 9] Instant +95 HP & +55 MP field medkit from your Equipment Bar!" },
    { id: "gear_kevlar", name: "🦺 KEVLAR VEST + HELMET (100 ARMOR AP)", price: 110, grantKevlar: 100, desc: "[ARMOR] Absorbs 55% of all incoming melee & bullet damage (100 AP)!" },
    { id: "ammo_refill", name: "📦 FULL TACTICAL AMMO REFILL (ALL GUNS)", price: 35, refillCsAmmo: true, desc: "[AMMO] Refills magazines & reserve ammo to 100% for every firearm you own!" }
  ];

  const SHOPS = {
    us_gun_shop: {
      id: "us_gun_shop",
      name: "🇺🇸 LIBERTY ARMS & TACTICAL GUN SHOP",
      country: "US",
      theme: "armory",
      wallColor: "#181c24",
      floorColor: "#262b36",
      accentColor: "#f59e0b",
      keeperName: "SGT. MILLER (FFL DEALER)",
      keeperHair: "#334155",
      keeperApron: "#1e293b",
      keeperShirt: "#475569",
      greeting: "Welcome to Liberty Arms! ID & 2A check cleared — gear up with Glock, Deagle, MP5, M4A1-S, AK-47, AWP & Kevlar!",
      buyQuote: "Locked and loaded! Equip from your Gear Bar [5-9] & press [V] for CS 1st-Person!",
      poorQuote: "Not enough USD! Defeat street gangs or finish missions to earn cash!",
      dineIn: false,
      items: ARMORY_COMMON_ITEMS
    },

    ch_gun_shop: {
      id: "ch_gun_shop",
      name: "🇨🇭 SCHWEIZER WAFFENGESCHÄFT • SIG / B&T ARMORY",
      country: "CH",
      theme: "armory",
      wallColor: "#1a1f28",
      floorColor: "#272d38",
      accentColor: "#dc2626",
      keeperName: "BÜCHSENMACHER MEIER",
      keeperHair: "#475569",
      keeperApron: "#7f1d1d",
      keeperShirt: "#e2e8f0",
      greeting: "Grüezi! Waffenerwerbsschein verified — Swiss precision SIG, B&T MP9/MP5, M4A1-S, AK-47, AWP & Kevlar ready!",
      buyQuote: "Präzision! Equip in Gear Bar [5-9], aim with Mouse & press [V] for CS 1st-Person!",
      poorQuote: "Not enough CHF! Complete missions or defeat gangs outside!",
      dineIn: false,
      items: ARMORY_COMMON_ITEMS
    },

    ca_gun_shop: {
      id: "ca_gun_shop",
      name: "🇨🇦 NORTHWOODS SPORTING ARMS & TACTICAL",
      country: "CA",
      theme: "armory",
      wallColor: "#181d26",
      floorColor: "#252c36",
      accentColor: "#ef4444",
      keeperName: "RANGER BROOKS (PAL ARMORY)",
      keeperHair: "#3f2e21",
      keeperApron: "#14532d",
      keeperShirt: "#cbd5e1",
      greeting: "Welcome! PAL sporting license verified — grab pistols, tactical rifles, AWP sniper, grenades & Kevlar!",
      buyQuote: "All set! Switch gear in Gear Bar [5-9] & press [V] for FPS sights!",
      poorQuote: "Need more CAD! Earn cash on the street!",
      dineIn: false,
      items: ARMORY_COMMON_ITEMS
    },

    eu_gun_shop: {
      id: "eu_gun_shop",
      name: "🎯 LICENSED EUROPEAN SPORTING & TACTICAL ARMORY",
      dynamicLocal: true,
      theme: "armory",
      wallColor: "#191e27",
      floorColor: "#262b35",
      accentColor: "#f59e0b",
      keeperName: "ARMORER LINDQVIST",
      keeperHair: "#cbd5e1",
      keeperApron: "#1e293b",
      keeperShirt: "#334155",
      greeting: "Welcome! European sporting arms permit checked — select sidearms, carbines, AWP, grenades & Kevlar!",
      buyQuote: "Ready for action! Use Gear Bar [5-9] & [V] for Counter-Strike 1st-Person!",
      poorQuote: "Need more local funds!",
      dineIn: false,
      items: ARMORY_COMMON_ITEMS
    },

    // --- 🍽️ PROPER WALK-IN RESTAURANTS WITH AUTHENTIC MULTI-COURSE MENUS (RECOVER HP & MP!) ---
    ch_restaurant_kronenhalle: {
      id: "ch_restaurant_kronenhalle",
      country: "CH",
      theme: "restaurant",
      voiceLang: "de-CH",
      name: "🍽️ KRONENHALLE & ZEUGHAUSKELLER • ZÜRICH FINE DINING",
      wallColor: "#3b2318",
      floorColor: "#5c4033",
      accentColor: "#f59e0b",
      keeperName: "MAÎTRE D' BEAT",
      keeperHair: "#e2e8f0",
      keeperApron: "#ffffff",
      keeperShirt: "#111827",
      greeting: "Grüezi! Welcome to Zürich's iconic dining room — browse our multi-course Swiss menu to restore HP & MP!",
      buyQuote: "En Guete! Freshly plated from our kitchen — HP & MP restored!",
      poorQuote: "Not enough CHF for this dish!",
      dineIn: true,
      items: [
        { id: "rest_ch_soup", course: "STARTER", name: "🥗 [STARTER] BÜNDNER GERSTENSUPPE & GARLIC BREAD (+45 HP / +35 MP)", price: 12, desc: "Warm Graubünden barley soup with mountain herbs (+45 HP, +35 MP)!", stats: { hp: 45, mp: 35 } },
        { id: "rest_ch_geschnetz", course: "MAIN", name: "🍲 [MAIN] ZÜRCHER GESCHNETZELTES MIT GOLD-RÖSTI (FULL HP / +75 MP)", price: 28, desc: "Zürich's signature veal in white-wine cream sauce & crispy Rösti (FULL HP, +75 MP, +2 STR)!", stats: { hp: 999, mp: 75, strength: 2 } },
        { id: "rest_ch_fondue", course: "MAIN", name: "🧀 [MAIN] MOITIÉ-MOITIÉ ALPINE CHEESE FONDUE (FULL HP & FULL MP!)", price: 32, desc: "Aged Gruyère & Vacherin pot for two — restores 100% HP & 100% MP +3 DEF!", stats: { hp: 999, mp: 999, defense: 3 } },
        { id: "rest_ch_cordon", course: "MAIN", name: "🥩 [MAIN] APPENZELLER CORDON BLEU & POMMES (+120 HP / +60 MP)", price: 26, desc: "Crispy golden veal cutlet stuffed with melted Appenzeller (+120 HP, +60 MP, +2 PUNCH)!", stats: { hp: 120, mp: 60, punch: 2 } },
        { id: "rest_ch_mousse", course: "DESSERT", name: "🍰 [DESSERT] KRONENHALLE DARK CHOCOLATE MOUSSE (+55 HP / +95 MP)", price: 14, desc: "Legendary Swiss dark-chocolate mousse with whipped cream (+55 HP, +95 MP)!", stats: { hp: 55, mp: 95, will: 2 } },
        { id: "rest_ch_drink", course: "DRINK", name: "🍷 [DRINK] RIVELLA ROT & ALPINE ESPRESSO (+30 HP / FULL MP!)", price: 9, desc: "Chilled Swiss Rivella & double espresso shot (+30 HP, FULL MP)!", stats: { hp: 30, mp: 999, agility: 1 } }
      ]
    },

    us_restaurant_bistro: {
      id: "us_restaurant_bistro",
      country: "US",
      theme: "restaurant",
      name: "🍽️ EMBARCADERO PRIME STEAKHOUSE & BISTRO",
      wallColor: "#2e1a16",
      floorColor: "#4a3728",
      accentColor: "#f59e0b",
      keeperName: "CHEF MARCUS (EXECUTIVE CHEF)",
      keeperHair: "#1e293b",
      keeperApron: "#f8fafc",
      keeperShirt: "#111827",
      greeting: "Welcome in! Grab a booth and order from our chef's grill, seafood & dessert menu to recover HP & MP!",
      buyQuote: "Order up! Sizzling straight from the kitchen — enjoy your meal!",
      poorQuote: "Not enough USD for that plate!",
      dineIn: true,
      items: [
        { id: "rest_us_chowder", course: "STARTER", name: "🥗 [STARTER] SF SOURDOUGH CLAM CHOWDER BOWL (+55 HP / +40 MP)", price: 14, desc: "Creamy Pacific clam chowder in fresh sourdough bread (+55 HP, +40 MP)!", stats: { hp: 55, mp: 40 } },
        { id: "rest_us_ribeye", course: "MAIN", name: "🥩 [MAIN] DRY-AGED PRIME RIBEYE & TRUFFLE FRIES (FULL HP / +80 MP)", price: 34, desc: "Char-grilled 14oz prime ribeye steak & truffle fries (FULL HP, +80 MP, +3 STR)!", stats: { hp: 999, mp: 80, strength: 3 } },
        { id: "rest_us_lobster", course: "MAIN", name: "🦞 [MAIN] BUTTER-POACHED MAINE LOBSTER PASTA (FULL HP & FULL MP!)", price: 38, desc: "Rich lobster linguine with garlic herb butter (FULL HP & FULL MP, +2 WILL)!", stats: { hp: 999, mp: 999, will: 2 } },
        { id: "rest_us_burger", course: "MAIN", name: "🍔 [MAIN] WAGYU SMASH BURGER & SHAKES (+110 HP / +65 MP)", price: 22, desc: "Double seared Wagyu burger with caramelized onions (+110 HP, +65 MP, +2 PUNCH)!", stats: { hp: 110, mp: 65, punch: 2 } },
        { id: "rest_us_cake", course: "DESSERT", name: "🍰 [DESSERT] NEW YORK CHEESECAKE & BERRY COULIS (+50 HP / +95 MP)", price: 13, desc: "Velvety baked cheesecake with fresh berries (+50 HP, +95 MP)!", stats: { hp: 50, mp: 95 } },
        { id: "rest_us_brew", course: "DRINK", name: "☕ [DRINK] ARTISAN COLD BREW & CRAFT SODA (+30 HP / FULL MP!)", price: 8, desc: "Double-shot specialty cold brew (+30 HP, FULL MP, +1 AGI)!", stats: { hp: 30, mp: 999, agility: 1 } }
      ]
    },

    cn_restaurant_benbang: {
      id: "cn_restaurant_benbang",
      country: "CN",
      theme: "restaurant",
      voiceLang: "zh-CN",
      name: "🍽️ 老正兴本帮菜馆 • GRAND CHINESE RESTAURANT",
      wallColor: "#450a0a",
      floorColor: "#57534e",
      accentColor: "#facc15",
      keeperName: "主厨张师傅 (CHEF ZHANG)",
      keeperHair: "#111827",
      keeperApron: "#ffffff",
      keeperShirt: "#991b1b",
      greeting: "欢迎光临! Welcome! Order authentic dim sum, Peking duck, braised pork & oolong tea to restore HP & MP!",
      buyQuote: "上菜啦! Fresh from the wok — HP & MP fully replenished!",
      poorQuote: "余额不足! Need more CNY!",
      dineIn: true,
      items: [
        { id: "rest_cn_xlb", course: "STARTER", name: "🥟 [STARTER] 蟹粉小笼包 CRAB-ROE XIAOLONGBAO (+55 HP / +45 MP)", price: 11, desc: "Steaming soup dumplings with ginger vinegar (+55 HP, +45 MP)!", stats: { hp: 55, mp: 45 } },
        { id: "rest_cn_duck", course: "MAIN", name: "🦆 [MAIN] 北京烤鸭 ROAST PEKING DUCK PLATTER (FULL HP & FULL MP!)", price: 30, desc: "Crispy lacquered roast duck with pancakes & plum sauce (FULL HP & FULL MP, +3 STR)!", stats: { hp: 999, mp: 999, strength: 3 } },
        { id: "rest_cn_hongshao", course: "MAIN", name: "🍲 [MAIN] 本帮红烧肉 SHANGHAI BRAISED PORK BELLY (FULL HP / +75 MP)", price: 22, desc: "Caramelized melt-in-mouth braised pork & jasmine rice (FULL HP, +75 MP, +2 DEF)!", stats: { hp: 999, mp: 75, defense: 2 } },
        { id: "rest_cn_hotpot", course: "MAIN", name: "🌶️ [MAIN] 川味九宫格火锅 SICHUAN SPICY HOTPOT (+130 HP / +85 MP)", price: 25, desc: "Fiery aromatic beef & lotus hotpot (+130 HP, +85 MP, +3 PUNCH)!", stats: { hp: 130, mp: 85, punch: 3 } },
        { id: "rest_cn_mango", course: "DESSERT", name: "🍮 [DESSERT] 杨枝甘露 MANGO POMELO SAGO (+50 HP / +95 MP)", price: 9, desc: "Chilled sweet mango cream with pomelo pearls (+50 HP, +95 MP)!", stats: { hp: 50, mp: 95 } },
        { id: "rest_cn_tea", course: "DRINK", name: "🍵 [DRINK] 西湖龙井茶 WEST LAKE LONGJING TEA (+30 HP / FULL MP!)", price: 7, desc: "Fragrant imperial green tea (+30 HP, FULL MP, +2 WILL)!", stats: { hp: 30, mp: 999, will: 2 } }
      ]
    },

    jp_restaurant_izakaya: {
      id: "jp_restaurant_izakaya",
      country: "JP",
      theme: "restaurant",
      voiceLang: "ja-JP",
      name: "🍽️ 銀座寿司・ラーメン GINZA OMAKASE & RAMEN HOUSE",
      wallColor: "#292524",
      floorColor: "#785338",
      accentColor: "#ef4444",
      keeperName: "板前 健太 (CHEF KENTA)",
      keeperHair: "#111827",
      keeperApron: "#1e3a8a",
      keeperShirt: "#f8fafc",
      greeting: "いらっしゃいませ! Take a counter seat for Omakase Bluefin Sushi, Wagyu, Tonkotsu Ramen & Uji Matcha!",
      buyQuote: "お待たせしました! Crafted fresh at the counter — HP & MP restored!",
      poorQuote: "Not enough JPY!",
      dineIn: true,
      items: [
        { id: "rest_jp_gyoza", course: "STARTER", name: "🥟 [STARTER] CRISPY YAKI-GYOZA & EDAMAME (+50 HP / +40 MP)", price: 10, desc: "Pan-seared pork dumplings & sea-salt edamame (+50 HP, +40 MP)!", stats: { hp: 50, mp: 40 } },
        { id: "rest_jp_ramen", course: "MAIN", name: "🍜 [MAIN] ICHIRAN TONKOTSU CHASHU RAMEN (FULL HP / +80 MP)", price: 18, desc: "24-hour bone broth ramen with soft ajitama egg (FULL HP, +80 MP, +2 AGI)!", stats: { hp: 999, mp: 80, agility: 2 } },
        { id: "rest_jp_omakase", course: "MAIN", name: "🍣 [MAIN] GINZA OMAKASE OTORO & A5 WAGYU (FULL HP & FULL MP!)", price: 36, desc: "Chef's 10-piece Bluefin Otoro & Kobe A5 Wagyu course (FULL HP & FULL MP, +3 WILL)!", stats: { hp: 999, mp: 999, will: 3 } },
        { id: "rest_jp_katsu", course: "MAIN", name: "🍛 [MAIN] KUROBUTA TONKATSU CURRY (+120 HP / +65 MP)", price: 19, desc: "Crispy panko pork cutlet with rich Japanese curry (+120 HP, +65 MP, +2 STR)!", stats: { hp: 120, mp: 65, strength: 2 } },
        { id: "rest_jp_mochi", course: "DESSERT", name: "🍡 [DESSERT] UJI MATCHA PARFAIT & ICHIGO DAIFUKU (+45 HP / +100 MP)", price: 11, desc: "Kyoto matcha parfait & strawberry mochi (+45 HP, +100 MP)!", stats: { hp: 45, mp: 100 } },
        { id: "rest_jp_tea", course: "DRINK", name: "🍵 [DRINK] CEREMONIAL UJI MATCHA & YUZU SODA (+30 HP / FULL MP!)", price: 8, desc: "Whisked ceremonial matcha (+30 HP, FULL MP)!", stats: { hp: 30, mp: 999 } }
      ]
    },

    eu_restaurant_brasserie: {
      id: "eu_restaurant_brasserie",
      dynamicLocal: true,
      theme: "restaurant",
      name: "🍽️ GRAND BRASSERIE & TRATTORIA • FINE DINING",
      wallColor: "#36201a",
      floorColor: "#6b5442",
      accentColor: "#f59e0b",
      keeperName: "CHEF LAURENT / MARCO",
      keeperHair: "#3f2e21",
      keeperApron: "#ffffff",
      keeperShirt: "#1e293b",
      greeting: "Bienvenue / Benvenuti! Sit down and order from our European bistro menu to recover HP & MP!",
      buyQuote: "Bon appétit! Plated fresh from our kitchen — HP & MP restored!",
      poorQuote: "Not enough local currency!",
      dineIn: true,
      items: [
        { id: "rest_eu_onion", course: "STARTER", name: "🥗 [STARTER] FRENCH ONION SOUP & BRUSCHETTA (+55 HP / +40 MP)", price: 13, desc: "Caramelized onion soup with melted Gruyère crouton (+55 HP, +40 MP)!", stats: { hp: 55, mp: 40 } },
        { id: "rest_eu_steak", course: "MAIN", name: "🥩 [MAIN] STEAK FRITES & TRUFFLE TAGLIATELLE (FULL HP / +80 MP)", price: 29, desc: "Seared entrecôte with béarnaise & truffle pasta (FULL HP, +80 MP, +2 STR)!", stats: { hp: 999, mp: 80, strength: 2 } },
        { id: "rest_eu_paella", course: "MAIN", name: "🥘 [MAIN] MEDITERRANEAN SEAFOOD RISOTTO & PAELLA (FULL HP & FULL MP!)", price: 34, desc: "Saffron king prawns, mussels & aged Parmesan (FULL HP & FULL MP, +2 DEF)!", stats: { hp: 999, mp: 999, defense: 2 } },
        { id: "rest_eu_pizza", course: "MAIN", name: "🍕 [MAIN] WOOD-FIRED BURRATA MARGHERITA (+115 HP / +65 MP)", price: 20, desc: "Neapolitan wood-fired crust with fresh buffalo burrata (+115 HP, +65 MP)!", stats: { hp: 115, mp: 65, agility: 2 } },
        { id: "rest_eu_tiramisu", course: "DESSERT", name: "🍰 [DESSERT] CRÈME BRÛLÉE & ARTISAN TIRAMISU (+50 HP / +95 MP)", price: 12, desc: "Torched vanilla custard & espresso mascarpone (+50 HP, +95 MP)!", stats: { hp: 50, mp: 95 } },
        { id: "rest_eu_espresso", course: "DRINK", name: "☕ [DRINK] DOPPIO ESPRESSO & SPARKLING SAN PELLEGRINO (+30 HP / FULL MP!)", price: 8, desc: "Italian double espresso & citrus spritz (+30 HP, FULL MP)!", stats: { hp: 30, mp: 999 } }
      ]
    },

    // --- 👔 GLOBAL LUXURY & STREETWEAR FASHION BOUTIQUE (LIVE 3D OUTFIT TRY-ON & WARDROBE!) ---
    global_fashion_boutique: {
      id: "global_fashion_boutique",
      dynamicLocal: true,
      theme: "boutique",
      luxuryKind: "couture",
      wallColor: "#1c1917",
      floorColor: "#e7ddd0",
      accentColor: "#f5d08a",
      keeperName: "STYLE DIRECTOR MILA",
      keeperHair: "#1e293b",
      keeperApron: "#0f172a",
      keeperShirt: "#fef3c7",
      greeting: "Welcome to our Luxury & Streetwear Flagship! Highlight any outfit for LIVE 3D TRY-ON — owned outfits switch for FREE!",
      buyQuote: "Stunning look! Your new 3D outfit is now tailored and saved to your Wardrobe!",
      poorQuote: "Luxury fashion requires a bit more cash!",
      dineIn: false,
      items: [
        { id: "out_lv_monogram", name: "🧥 LOUIS VUITTON MONOGRAM CASHMERE TRENCH (+6 DEF)", price: 220, grantOutfit: "lv_monogram_coat", desc: "[LUXURY] Espresso cashmere trench, gold lapel hardware & luxury scarf (+6 DEF, +10 MAX HP)!", stats: { defense: 6, maxHp: 10 } },
        { id: "out_gucci_emerald", name: "🤵 GUCCI MILANO EMERALD VELVET SUIT (+5 AGI / +5 PUNCH)", price: 240, grantOutfit: "gucci_emerald_suit", desc: "[LUXURY] Emerald tailored suit with red-gold web trim & designer sunglasses!", stats: { agility: 5, punch: 5 } },
        { id: "out_chanel_tweed", name: "🤍 CHANEL PARIS IVORY BOUCLÉ JACKET (+6 WILL / +12 MAX MP)", price: 250, grantOutfit: "chanel_tweed", desc: "[LUXURY] Iconic ivory tweed jacket with onyx trim & pearl gold crest!", stats: { will: 6, maxMp: 12 } },
        { id: "out_prada_rossa", name: "🕶️ PRADA LINEA ROSSA TECH JACKET (+6 AGI / +4 DEF)", price: 210, grantOutfit: "prada_nylon_tech", desc: "[LUXURY] Matte obsidian technical nylon shell with crimson stripe & sport visor!", stats: { agility: 6, defense: 4 } },
        { id: "out_moncler_alpine", name: "🏔️ MONCLER SWISS ALPINE DOWN PUFFER (+7 DEF / +12 MAX HP)", price: 230, grantOutfit: "moncler_alpine", desc: "[LUXURY ALPINE] Glossy crimson-navy insulated puffer jacket for city & ski slopes!", stats: { defense: 7, maxHp: 12 } },
        { id: "out_hermes_camel", name: "🧣 HERMÈS CAMEL COAT & SIGNATURE ORANGE SCARF (+5 WILL / +5 DEF)", price: 260, grantOutfit: "hermes_equestrian", desc: "[LUXURY] Warm camel cashmere overcoat with signature Hermès orange silk scarf!", stats: { will: 5, defense: 5 } },
        { id: "out_tokyo_tech", name: "⚡ SHIBUYA CYBER STREETWEAR HOODIE (+5 AGI / +4 KICK)", price: 95, grantOutfit: "street_tokyo_tech", desc: "[STREETWEAR] Matte-black urban cargo techwear with neon cyan accent piping!", stats: { agility: 5, kick: 4 } },
        { id: "out_nba_jersey", name: "🏀 CITY ALL-STAR #23 BASKETBALL JERSEY (+4 AGI / +4 KICK)", price: 75, grantOutfit: "street_nba_jersey", desc: "[SPORTS] Gold & royal-blue pro basketball court jersey & high-top sneakers!", stats: { agility: 4, kick: 4 } },
        { id: "out_fc_kit", name: "⚽ EURO CHAMPIONS #10 FOOTBALL KIT (+4 AGI / +4 STR)", price: 75, grantOutfit: "street_fc_kit", desc: "[SPORTS] Breathable white-and-royal stadium match jersey & cleats!", stats: { agility: 4, strength: 4 } },
        { id: "out_default_reset", name: "🔄 DEFAULT HERO OUTFIT (FREE WARDROBE RESET)", price: 0, grantOutfit: "__default__", desc: "Switch back to your character's original signature hero attire anytime for free!" }
      ]
    },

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
      greeting: "Grüezi! Try your luck on SWISSLOS Subito & Swiss Lotto (up to CHF 100,000), or grab Swiss snacks!",
      buyQuote: "Merci vielmal! Good luck!",
      poorQuote: "Not enough CHF! Complete missions, catch airport fugitives, or defeat street gangs!",
      dineIn: false,
      items: [
        { id: "swisslos_subito", name: "🍀 SWISSLOS 'SUBITO!' SCRATCH CARD (WIN UP TO CHF 600)", price: 10, swisslosType: "subito", desc: "[REPEATABLE] Scratch 3 symbols! Win CHF 20, 50, 150, or CHF 600 JACKPOT!" },
        { id: "swisslos_lotto", name: "🎰 SWISSLOS 'SWISS LOTTO 6/42' (WIN UP TO CHF 3,500!)", price: 25, swisslosType: "lotto", desc: "[REPEATABLE] Official Swiss Lotto draw! Win CHF 60, 220, 850, or CHF 3,500 JACKPOT!" },
        { id: "swisslos_euro", name: "💎 SWISSLOS 'EUROMILLIONS' SUPER-DRAW (WIN UP TO CHF 100,000!!)", price: 100, swisslosType: "euromillions", desc: "[HIGH-ROLLER] Win CHF 1,200, CHF 5,000, CHF 15,000, or CHF 100,000 ROBOT JACKPOT!" },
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
      poorQuote: "Need a few more dollars!",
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
      poorQuote: "Need a few more dollars!",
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
      poorQuote: "Need a few more dollars!",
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
      poorQuote: "Need a few more dollars!",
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
      name: "GOOGLE EUROPAALLEE — EUR-F (EUROPAALLEE 36) ENGINEERING LAB",
      theme: "lab",
      wallColor: "#292524",
      floorColor: "#44403c",
      accentColor: "#f59e0b",
      keeperName: "TECH LEAD NINA",
      keeperHair: "#f43f5e",
      keeperApron: "#3b82f6",
      keeperShirt: "#eab308",
      greeting: "Welcome to Google Europaallee (EUR-A1, B, D, E, F, G, H right alongside the Zürich HB SBB tracks)! Train your AI reflexes for +1 Skill Level!",
      buyQuote: "LEVEL UP! Europaallee neural reflexes upgraded!",
      poorQuote: "Need more CHF!",
      dineIn: false,
      items: [
        { id: "train_google_1", name: "ALGORITHMIC REFLEX TRAINING (+1 SKILL LEVEL!)", price: 18, trainingId: "google_ai", grantLevels: 1, desc: "+1 SKILL LEVEL! +4 AGI, +4 PUNCH!", stats: { hp: 999, agility: 4, punch: 4 } },
        { id: "microkitchen", name: "💙 EUROPAALLEE BARISTA FLAT WHITE (+45 HP / +85 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +45 HP & +85 MP [U]", stats: { hp: 45, mp: 85, will: 2 } }
      ]
    },

    enge_tessiner_cafe: {
      id: "enge_tessiner_cafe",
      name: "CAFÉ TESSINERPLATZ — BAHNHOF ENGE",
      theme: "bakery",
      wallColor: "#334155",
      floorColor: "#78716c",
      accentColor: "#f59e0b",
      keeperName: "BARISTA CLAUDIA",
      keeperHair: "#78350f",
      keeperApron: "#0369a1",
      keeperShirt: "#f8fafc",
      greeting: "Grüezi am Tessinerplatz bim Bahnhof Enge! Grab a warm Buttergipfeli before walking up Brandschenkestrasse to Hürlimann-Areal!",
      buyQuote: "En Guete im Kreis 2!",
      poorQuote: "Need a few more dollars!",
      dineIn: true,
      items: [
        { id: "enge_geschnetzeltes", name: "🍲 ZÜRCHER GESCHNETZELTES & RÖSTI (FULL HP & MP!)", price: 28, desc: "[ZÜRICH ENGE CLASSIC] Creamy veal ragout & crispy golden Rösti! FULL HP & MP +4 STR!", stats: { hp: 999, mp: 999, strength: 4, defense: 3 } },
        { id: "enge_gipfeli", name: "🥐 TESSINERPLATZ BUTTERGIPFELI & ESPRESSO (+60 HP / +80 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] Fresh flaky Swiss croissant & espresso [U]!", stats: { hp: 60, mp: 80, agility: 2 } },
        { id: "enge_lotto", name: "🎰 SWISSLOS 'SWISS LOTTO 6/42'", price: 25, swisslosType: "lotto", desc: "[REPEATABLE] Official Swiss Lotto draw — win up to CHF 3,500 JACKPOT!" }
      ]
    },

    google_hurlimann: {
      id: "google_hurlimann",
      name: "GOOGLE HÜRLIMANN-AREAL — BRANDSCHENKESTRASSE 110",
      theme: "lab",
      wallColor: "#451a03",
      floorColor: "#334155",
      accentColor: "#38bdf8",
      keeperName: "STAFF SWE LUKAS",
      keeperHair: "#334155",
      keeperApron: "#16a34a",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to Google's original 2008 Zürich HQ in the historic Hürlimann Brewery (Brandschenkestrasse 110 near Enge)!",
      buyQuote: "Zoogler power-up compiled with zero warnings!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "hurlimann_zoogler", name: "🧠 ZOOGLER SYSTEMS TRAINING (+1 SKILL LEVEL!)", price: 22, trainingId: "google_hurlimann_ai", grantLevels: 1, desc: "[BRANDSCHENKE 110] +1 SKILL LEVEL! +4 WILL, +4 DEF, FULL HP/MP!", stats: { hp: 999, mp: 999, will: 4, defense: 4 } },
        { id: "hurlimann_lunch", name: "🍽️ HÜRLIMANN MICROKITCHEN & SLIDE BREAK (FULL HP & MP!)", price: 14, desc: "[HÜRLIMANN CAMPUS] Chef's Alpine bowl + espresso bar! FULL HP & FULL MP!", stats: { hp: 999, mp: 999, maxHp: 8, maxMp: 8 } },
        { id: "hurlimann_mate", name: "⚡ CLUB-MATE & SWISS CHOCOLATE BAR (+55 HP / +95 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] Classic Zürich engineer fuel [U]!", stats: { hp: 55, mp: 95, agility: 2 } }
      ]
    },

    b2_thermalbad: {
      id: "b2_thermalbad",
      name: "THERMALBAD & SPA ZÜRICH — B2 BREWERY VAULTS",
      theme: "spa",
      wallColor: "#292524",
      floorColor: "#155e75",
      accentColor: "#22d3ee",
      keeperName: "SPA HOST ELENA",
      keeperHair: "#ca8a04",
      keeperApron: "#0f766e",
      keeperShirt: "#f8fafc",
      greeting: "Relax in the 1867 Hürlimann stone beer-vault baths and our steaming rooftop infinity pool overlooking Zürich & Uetliberg!",
      buyQuote: "Here's your warm mineral water pass — total restoration!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "thermal_rooftop", name: "♨️ ROOFTOP INFINITY POOL & EMERALD VAULT SOAK (FULL HP/MP +12 MAX!)", price: 38, desc: "[HÜRLIMANN THERMALBAD] Warm Aquila mineral waters under the brick chimney! FULL HP/MP +12 MAX HP/MP!", stats: { hp: 999, mp: 999, maxHp: 12, maxMp: 12, defense: 3 } },
        { id: "b2_library_tea", name: "📚 B2 WINE-LIBRARY HERBAL TEA & PRETZEL (+65 HP / +85 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY] From B2 Boutique Hotel's 33,000-book library [U]!", stats: { hp: 65, mp: 85, will: 2 } }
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
      poorQuote: "Need a few more dollars!",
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
      name: "AIRPORT DUTY FREE & TRAVEL LOTTERY KIOSK",
      theme: "kiosk",
      wallColor: "#1e293b",
      floorColor: "#94a3b8",
      accentColor: "#f87171",
      keeperName: "AGENT TANJA",
      keeperHair: "#fde047",
      keeperApron: "#dc2626",
      keeperShirt: "#ffffff",
      greeting: "Need airfare cash before takeoff? Try a scratch card or the Lotto draw right here at the terminal!",
      buyQuote: "Bon voyage!",
      poorQuote: "Short on cash! Catch wanted airport fugitives or complete local missions!",
      dineIn: false,
      items: [
        { id: "air_subito", name: "🍀 'SUBITO!' SCRATCH CARD (WIN UP TO 60× TICKET)", price: 10, swisslosType: "subito", desc: "[REPEATABLE] Instant 3-symbol scratch card — win up to 60× your ticket!" },
        { id: "air_lotto", name: "🎰 'LOTTO 6/42' DRAW (WIN UP TO 140× TICKET!)", price: 25, swisslosType: "lotto", desc: "[REPEATABLE] Win 2×, 9×, 34× or the 140× JACKPOT for global flights!" },
        { id: "air_euro", name: "💎 'MILLIONS' SUPER-DRAW (WIN UP TO 1,000× TICKET!!)", price: 100, swisslosType: "euromillions", desc: "[HIGH-ROLLER] Win 12×, 50×, 150× or the 1,000× MECH JACKPOT!" },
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

    hmb_surf_shack: {
      id: "hmb_surf_shack",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Half Moon Bay and Pillar Point Harbor! Grab fresh clam chowder or Mavericks surf gear!",
      name: "MAVERICKS SURF & CLAM CHOWDER SHACK (HMB)",
      theme: "coffee",
      wallColor: "#0c4a6e",
      floorColor: "#78350f",
      accentColor: "#38bdf8",
      keeperName: "CAPTAIN KAI",
      keeperHair: "#facc15",
      keeperApron: "#0284c7",
      keeperShirt: "#f8fafc",
      greeting: "Aloha from Half Moon Bay! Try our sourdough clam chowder, pumpkin pie, or gear up for Mavericks surf!",
      buyQuote: "Stoked! Enjoy the Pacific Coast Highway!",
      poorQuote: "Check your wallet, surfer!",
      dineIn: true,
      items: [
        { id: "hmb_chowder", name: "🥣 SOURDOUGH CLAM CHOWDER BOWL (FULL HP & MP!)", price: 18, desc: "Half Moon Bay harbor classic! FULL HP & MP +8 MAX HP!", stats: { hp: 999, mp: 999, maxHp: 8, defense: 3 } },
        { id: "hmb_crab_roll", name: "🦀 PILLAR POINT DUNGENESS CRAB ROLL (TAKEAWAY +80 HP / +75 MP)", price: 22, takeaway: true, desc: "[TAKEAWAY] Fresh Pacific crab roll [U] (+80 HP & +75 MP)!", stats: { hp: 80, mp: 75, strength: 3 } },
        { id: "hmb_pumpkin_pie", name: "🎃 COASTSIDE PUMPKIN PIE & ARTICHOKE SOUP (+65 HP / +90 MP)", price: 14, takeaway: true, desc: "[TAKEAWAY] Half Moon Bay harvest classic [U] (+65 HP & +90 MP)!", stats: { hp: 65, mp: 90, will: 3 } },
        { id: "hmb_swim_gear", name: "🏄 MAVERICKS WETSUIT & SWIM GEAR", price: 26, grantGear: "swimGear", desc: "Swim & surf Pacific waves cleanly!", stats: { agility: 4, defense: 3 } }
      ]
    },

    mission_peak_cafe: {
      id: "mission_peak_cafe",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Mission Peak Trailhead in Fremont! Fuel up before hiking to the 2,517 foot summit pole!",
      name: "FREMONT TRAILHEAD BOBA & TACO TRUCK",
      theme: "coffee",
      wallColor: "#78350f",
      floorColor: "#57534e",
      accentColor: "#f59e0b",
      keeperName: "MARIA (FREMONT)",
      keeperHair: "#111827",
      keeperApron: "#dc2626",
      keeperShirt: "#fef08a",
      greeting: "Ready for the 3-mile climb up Mission Peak? Grab tacos, brown sugar boba, and take a photo at the Summit Pole!",
      buyQuote: "Happy trails! Watch out for the hillside cows!",
      poorQuote: "Not enough cash for trail fuel!",
      dineIn: true,
      items: [
        { id: "mp_tacos", name: "🌮 FREMONT CARNE ASADA TACOS (FULL HP & MP!)", price: 15, desc: "Post-hike legend! FULL HP & MP +6 MAX HP & +4 STR!", stats: { hp: 999, mp: 999, maxHp: 6, strength: 4 } },
        { id: "mp_boba", name: "🧋 BROWN SUGAR BOBA MILK TEA (TAKEAWAY +65 HP / +95 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] Bay Area trailhead fuel [U] (+65 HP & +95 MP)!", stats: { hp: 65, mp: 95, agility: 3 } },
        { id: "mp_hike_train", name: "🥾 MISSION PEAK SUMMIT ENDURANCE (+1 LV!)", price: 28, trainingId: "mission_peak_hike", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 AGI, +5 DEF, +14 MAX HP!", stats: { hp: 999, mp: 999, maxHp: 14, agility: 6, defense: 5 } }
      ]
    },

    tahoe_lodge: {
      id: "tahoe_lodge",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Palisades and Heavenly Lake Tahoe! Wax your skis and ride the Gondola up the Sierra Nevada!",
      name: "PALISADES & HEAVENLY TAHOE SKI LODGE (2,700M)",
      theme: "fondue",
      wallColor: "#4a3525",
      floorColor: "#785338",
      accentColor: "#38bdf8",
      keeperName: "SIERRA JAKE",
      keeperHair: "#b45309",
      keeperApron: "#1d4ed8",
      keeperShirt: "#f8fafc",
      greeting: "Fresh Sierra powder today! Rent Pro Rossignol Skis, ride the Heavenly Gondola & KT-22 Lift, or warm up with hot cocoa!",
      buyQuote: "See you on the Sierra slopes!",
      poorQuote: "Need a few more bucks for Tahoe lodge gear!",
      dineIn: true,
      items: [
        { id: "gear_ski_tahoe", name: "⛷️ PRO SIERRA POWDER SKIS & GOGGLES", price: 24, grantGear: "skiGear", desc: "Equip Pro Alpine Skis for blazing Lake Tahoe carving!", stats: { agility: 5, weapon: 4 } },
        { id: "tahoe_tritip", name: "🥩 TAHOE TRI-TIP & APRÈS-SKI CHILI (FULL HP & MP!)", price: 22, desc: "Sierra lodge feast! FULL HP & MP +10 MAX HP!", stats: { hp: 999, mp: 999, maxHp: 10, strength: 4 } },
        { id: "tahoe_cocoa", name: "☕ SIERRA HOT COCOA & S'MORES (TAKEAWAY +75 HP / +90 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY] Warm mountain fuel [U] (+75 HP & +90 MP)!", stats: { hp: 75, mp: 90, will: 3 } }
      ]
    },

    shanghai_shop: {
      id: "shanghai_shop",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临上海外滩和平饭店爵士廊与南京路老字号！",
      name: "PEACE HOTEL JAZZ LOUNGE & NANJING RD (THE BUND)",
      theme: "luxury",
      wallColor: "#1f2937",
      floorColor: "#78716c",
      accentColor: "#facc15",
      keeperName: "CONCIERGE WEI (和平饭店)",
      keeperHair: "#111827",
      keeperApron: "#064e3b",
      keeperShirt: "#f8fafc",
      greeting: "欢迎光临外滩! Welcome to Fairmont Peace Hotel & Nanjing Rd! Art Deco Jasmine Tea, Bund Wushu & Old-City bites!",
      buyQuote: "好极了! Enjoy The Bund — classic Shanghai Art Deco elegance!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "peace_jazz_tea", name: "🎷 PEACE HOTEL JAZZ TEA & CONCESSION PASTRY (FULL HP & MP!)", price: 15, desc: "FULL HP & FULL MP, +4 PUNCH, +8 MAX MP", stats: { hp: 999, mp: 999, maxHp: 8, maxMp: 8, punch: 4 } },
        { id: "sh_wushu", name: "🥋 BUND JINGWU WUSHU TRAINING (+1 SKILL LEVEL!)", price: 24, trainingId: "sh_wushu", grantLevels: 1, desc: "+1 SKILL LEVEL! +5 PUNCH, +5 KICK", stats: { hp: 999, punch: 5, kick: 5 } },
        { id: "xiaolongbao", name: "🥟 YU GARDEN NANXIANG DIM SUM BOX (+65 HP / +75 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY OLD-CITY CLASSIC] +65 HP & +75 MP [U]", stats: { hp: 65, mp: 75, will: 2 } }
      ]
    },

    sh_ifc_mall: {
      id: "sh_ifc_mall",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临中国第一高楼上海中心大厦632米朵云书院与国金中心！",
      name: "SHANGHAI TOWER 632M • DUOYUN BOOKS 52F & IFC (上海中心大厦)",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#cbd5e1",
      accentColor: "#38bdf8",
      keeperName: "CONCIERGE LIN (上海中心 632m)",
      keeperHair: "#1e293b",
      keeperApron: "#0f172a",
      keeperShirt: "#ffffff",
      greeting: "欢迎登顶上海中心 632m! Ride the 18m/s super-elevator to 52F Duoyun Books, 118F Top of Shanghai & IFC % Arabica!",
      buyQuote: "陆家嘴之巅能量拉满! Charged up 632 meters above Pudong!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "ifc_arabica", name: "☕ 52F DUOYUN BOOKS & % ARABICA CLOUD LATTE (FULL HP & MP!)", price: 16, desc: "FULL HP & FULL MP, +6 MAX MP, +4 AGILITY", stats: { hp: 999, mp: 999, maxMp: 6, agility: 4 } },
        { id: "ifc_watch_training", name: "🏙️ 118F TOP OF SHANGHAI SKY-DECK FOCUS (+1 SKILL LEVEL!)", price: 68, trainingId: "sh_ifc_focus", grantLevels: 1, desc: "+1 SKILL LEVEL! +5 WILL, +5 DEFENSE", stats: { hp: 999, will: 5, defense: 5 } },
        { id: "ifc_manner", name: "💙 MANNER OAT FLAT WHITE (+55 HP / +85 MP)", price: 5, takeaway: true, desc: "[TAKEAWAY SHANGHAI COFFEE] +55 HP & +85 MP [U]", stats: { hp: 55, mp: 85, agility: 2 } }
      ]
    },

    sh_swfc_skywalk: {
      id: "sh_swfc_skywalk",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到上海环球金融中心492米100层玻璃观光天桥！",
      name: "SWFC 492M • 100F SKY WALK & PARK HYATT (上海环球金融中心)",
      theme: "luxury",
      wallColor: "#0c4a6e",
      floorColor: "#e0f2fe",
      accentColor: "#38bdf8",
      keeperName: "SKY HOST MEI (环球金融中心 492m)",
      keeperHair: "#0f172a",
      keeperApron: "#0369a1",
      keeperShirt: "#ffffff",
      greeting: "欢迎步入环球金融中心 492m 100F 透明悬空天桥! Walk straight across the iconic trapezoid sky-bridge over Lujiazui!",
      buyQuote: "492米云端视野! Sky-walk reflexes unlocked!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "swfc_hyatt_tea", name: "🍰 91F PARK HYATT CENTURY 100 AFTERNOON TEA (FULL HP & MP!)", price: 32, desc: "FULL HP & FULL MP, +9 MAX HP, +6 AGILITY", stats: { hp: 999, mp: 999, maxHp: 9, agility: 6 } },
        { id: "swfc_glass_walk", name: "🌉 100F GLASS APERTURE SKY-WALK MASTERY (+1 SKILL LEVEL!)", price: 72, trainingId: "sh_swfc_walk", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 AGILITY, +6 WILL", stats: { hp: 999, agility: 7, will: 6 } },
        { id: "swfc_cloud_soda", name: "🧊 474M CLOUD SPARKLING YUZU (+65 HP / +90 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    sh_jinmao_pearl: {
      id: "sh_jinmao_pearl",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临金茂大厦88层观光厅与东方明珠468米空中旋转餐厅！",
      name: "JIN MAO 420M 88F & ORIENTAL PEARL 468M (金茂大厦 & 东方明珠)",
      theme: "luxury",
      wallColor: "#1e1b4b",
      floorColor: "#f8fafc",
      accentColor: "#ec4899",
      keeperName: "CAPTAIN ZHOU (金茂 & 东方明珠)",
      keeperHair: "#111827",
      keeperApron: "#be185d",
      keeperShirt: "#ffffff",
      greeting: "金茂大厦88层云中漫步 + 东方明珠267米旋转餐厅! Gaze directly West across the Huangpu River to The Bund!",
      buyQuote: "浦东双塔加持! Iconic Pudong skyline power!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "pearl_revolving_feast", name: "🍽️ ORIENTAL PEARL 267M REVOLVING SKY BUFFET (FULL HP & MP!)", price: 36, desc: "FULL HP & FULL MP, +10 MAX HP, +6 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 10, strength: 6 } },
        { id: "jinmao_skywalk", name: "🗼 JIN MAO 88F OUTDOOR SKY-WALK PASS (+1 SKILL LEVEL!)", price: 70, trainingId: "sh_jinmao_walk", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 PUNCH, +6 DEFENSE", stats: { hp: 999, punch: 7, defense: 6 } },
        { id: "pearl_rose_tea", name: "🌸 ORIENTAL PEARL ROSE OOLONG (+65 HP / +95 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    sh_jingan_kerry: {
      id: "sh_jingan_kerry",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临南京西路恒隆广场与静安嘉里中心！",
      name: "PLAZA 66 & JING'AN KERRY CENTRE (NANJING W. RD)",
      theme: "luxury",
      wallColor: "#292524",
      floorColor: "#d6d3d1",
      accentColor: "#eab308",
      keeperName: "STYLIST CHLOE (恒隆广场)",
      keeperHair: "#1c1917",
      keeperApron: "#78350f",
      keeperShirt: "#fef3c7",
      greeting: "欢迎来到南京西路! Plaza 66 Luxury Flagships, Reserve Roastery Cold Brew & Jing'an Temple Zen!",
      buyQuote: "时尚静安! Looking sharp on West Nanjing Road!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "roastery_flight", name: "☕ RESERVE ROASTERY BARREL-AGED BREW (FULL HP & MP!)", price: 15, desc: "FULL HP & FULL MP, +8 MAX HP, +5 WILL", stats: { hp: 999, mp: 999, maxHp: 8, will: 5 } },
        { id: "plaza66_couture", name: "💎 PLAZA 66 ARMORED COUTURE (+1 SKILL LEVEL!)", price: 24, trainingId: "sh_jingan_style", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 DEFENSE, +4 AGILITY", stats: { hp: 999, defense: 6, agility: 4 } },
        { id: "seesaw_dirty", name: "💙 SEESAW DIRTY COFFEE (+60 HP / +80 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY SHANGHAI SPECIALTY] +60 HP & +80 MP [U]", stats: { hp: 60, mp: 80, will: 2 } }
      ]
    },

    sh_xuhui_wukang: {
      id: "sh_xuhui_wukang",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临武康路梧桐咖啡馆与徐家汇书院！",
      name: "WUKANG RD CAFÉ & ZIKAWEI LIBRARY (XUHUI)",
      theme: "books",
      wallColor: "#451a03",
      floorColor: "#78350f",
      accentColor: "#fb923c",
      keeperName: "CURATOR MEI (武康路书院)",
      keeperHair: "#292524",
      keeperApron: "#b45309",
      keeperShirt: "#fef9c3",
      greeting: "梧桐树下的徐汇! French Concession plane-tree pour-over coffee, Anfu Rd bakery & Zikawei Library manuscripts!",
      buyQuote: "满满的书香与咖啡香! Ready for Xuhui & Metro City!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "anfu_croissant", name: "🥐 ANFU RD ARTISAN CROISSANT & POUR-OVER (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +6 MAX MP, +4 WILL", stats: { hp: 999, mp: 999, maxMp: 6, will: 4 } },
        { id: "zikawei_manual", name: "📚 ZIKAWEI LIBRARY STRATEGY CODEX (+1 SKILL LEVEL!)", price: 24, trainingId: "sh_xuhui_books", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 WILL, +4 WEAPON", stats: { hp: 999, will: 6, weapon: 4 } },
        { id: "wukang_gelato", name: "🍦 WUKANG MANSION SEA-SALT GELATO (+55 HP / +75 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +55 HP & +75 MP [U]", stats: { hp: 55, mp: 75, agility: 3 } }
      ]
    },

    sh_north_bund: {
      id: "sh_north_bund",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临北外滩来福士与白玉兰广场！",
      name: "RAFFLES CITY NORTH BUND & MAGNOLIA PLAZA (HONGKOU)",
      theme: "luxury",
      wallColor: "#0c4a6e",
      floorColor: "#64748b",
      accentColor: "#38bdf8",
      keeperName: "CAPTAIN ZHOU (北外滩)",
      keeperHair: "#1e293b",
      keeperApron: "#0369a1",
      keeperShirt: "#e0f2fe",
      greeting: "北外滩江景! Welcome to Raffles City North Bund & International Cruise Terminal — waterfront dining & river gear!",
      buyQuote: "乘风破浪! Smooth sailing along Suzhou Creek & Huangpu River!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "northbund_bistro", name: "🍽️ MAGNOLIA SKYLINE BISTRO & OOLONG (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +6 MAX HP, +4 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 6, strength: 4 } },
        { id: "huangpu_swim", name: "🏊 HUANGPU HARBOUR SWIM & RESCUE GEAR", price: 14, grantGear: "swimGear", desc: "Swim across Suzhou Creek & Huangpu waterfronts!", stats: { agility: 4, defense: 3 } },
        { id: "heytea_grape", name: "🧋 HEYTEA SUCCULENT GRAPE CHEESE TEA (+60 HP / +80 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] +60 HP & +80 MP [U]", stats: { hp: 60, mp: 80 } }
      ]
    },

    sh_yangpu_fudan: {
      id: "sh_yangpu_fudan",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到杨浦五角场大学路与复旦书局！",
      name: "DAXUE RD KIC PLAZA & FUDAN BOOKSTORE (YANGPU)",
      theme: "books",
      wallColor: "#1e3a8a",
      floorColor: "#94a3b8",
      accentColor: "#60a5fa",
      keeperName: "PROF. CHEN (复旦大学路)",
      keeperHair: "#334155",
      keeperApron: "#1d4ed8",
      keeperShirt: "#ffffff",
      greeting: "博学而笃志! Welcome to Daxue Rd (大学路) beside Fudan & Tongji Universities — KIC indie cafés & academic workshops!",
      buyQuote: "学霸加成! Knowledge + Energy maxed out!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "fudan_seminar", name: "🎓 FUDAN & KIC INNOVATION SEMINAR (+1 SKILL LEVEL!)", price: 22, trainingId: "sh_yangpu_fudan", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 WILL, +5 AGILITY", stats: { hp: 999, will: 6, agility: 5 } },
        { id: "daxue_brunch", name: "🍳 DAXUE RD INDIE CAFÉ BRUNCH & MATCHA (FULL HP & MP!)", price: 13, desc: "FULL HP & FULL MP, +8 MAX MP, +4 KICK", stats: { hp: 999, mp: 999, maxMp: 8, kick: 4 } },
        { id: "chagee_tea", name: "🧋 CHAGEE BOYA JASMINE MILK TEA (+55 HP / +85 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +55 HP & +85 MP [U]", stats: { hp: 55, mp: 85, will: 2 } }
      ]
    },

    sh_zhangjiang_lab: {
      id: "sh_zhangjiang_lab",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎进入张江科学城人工智能岛与芯片实验室！",
      name: "ZHANGJIANG AI ISLAND & SEMICONDUCTOR LAB (PUDONG)",
      theme: "lab",
      wallColor: "#0f172a",
      floorColor: "#334155",
      accentColor: "#22d3ee",
      keeperName: "DR. ZHANG (张江科学城)",
      keeperHair: "#0f172a",
      keeperApron: "#0891b2",
      keeperShirt: "#f0f9ff",
      greeting: "张江科学城欢迎您! China's Silicon Valley — Frontier AI Island, 3nm Semiconductor Fab & Autonomous Drone Lab!",
      buyQuote: "算力全开! Zhangjiang Science City neural overclock complete!",
      poorQuote: "Need more CHF!",
      dineIn: false,
      items: [
        { id: "zj_ai_overclock", name: "🔬 ZHANGJIANG AI & CHIP NEURAL CALIBRATION (+1 LV!)", price: 24, trainingId: "sh_zj_ai", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 WEAPON, +6 WILL!", stats: { hp: 999, weapon: 6, will: 6 } },
        { id: "zj_espresso", name: "⚡ AI ISLAND NITRO COLD BREW (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +10 MAX MP, +4 AGILITY", stats: { hp: 999, mp: 999, maxMp: 10, agility: 4 } },
        { id: "zj_electrolyte", name: "💙 FAB-LAB BIO-ELECTROLYTE PACK (+60 HP / +90 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] +60 HP & +90 MP [U]", stats: { hp: 60, mp: 90 } }
      ]
    },

    sh_longyang_plaza: {
      id: "sh_longyang_plaza",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到浦东嘉里城与世纪公园运动中心！",
      name: "KERRY PARKSIDE & CENTURY PARK SPORTS (LONGYANG)",
      theme: "spa",
      wallColor: "#14532d",
      floorColor: "#cbd5e1",
      accentColor: "#4ade80",
      keeperName: "COACH YANG (世纪公园)",
      keeperHair: "#1e293b",
      keeperApron: "#16a34a",
      keeperShirt: "#ffffff",
      greeting: "龙阳路与世纪公园! Right beside Maglev 431 & SNIEC Expo — Kerry Parkside Brewery, Marathon Gear & Sports Recovery!",
      buyQuote: "活力满满! Ready to outrun the 431 km/h Maglev!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "kerry_craft", name: "🥗 KERRY PARKSIDE ATHLETE BOWL & CRAFT SODA (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +8 MAX HP, +5 AGILITY", stats: { hp: 999, mp: 999, maxHp: 8, agility: 5 } },
        { id: "century_sprint", name: "🏃 CENTURY PARK 5KM SPRINT TRAINING (+1 SKILL LEVEL!)", price: 23, trainingId: "sh_longyang_run", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 AGILITY, +5 KICK", stats: { hp: 999, agility: 6, kick: 5 } },
        { id: "maglev_energy", name: "⚡ MAGLEV 431 ELECTRO-TONIC (+60 HP / +80 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] +60 HP & +80 MP [U]", stats: { hp: 60, mp: 80 } }
      ]
    },

    sh_qiantan_taikooli: {
      id: "sh_qiantan_taikooli",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临前滩太古里与茑屋书店！",
      name: "QIANTAN TAIKOO LI & TSUTAYA BOOKS (EXPO)",
      theme: "luxury",
      wallColor: "#1c1917",
      floorColor: "#e7e5e4",
      accentColor: "#f59e0b",
      keeperName: "CURATOR YUKI (前滩太古里)",
      keeperHair: "#18181b",
      keeperApron: "#92400e",
      keeperShirt: "#fafaf9",
      greeting: "前滩太古里! Open-air wellness architecture beside China Art Museum & Mercedes-Benz Arena — Tsutaya Books & Sky Loop!",
      buyQuote: "品质生活! Wellness & focus restored in Qiantan!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "tsutaya_matcha", name: "🍵 TSUTAYA ART LOUNGE MATCHA & WAGASHI (FULL HP & MP!)", price: 15, desc: "FULL HP & FULL MP, +8 MAX MP, +4 DEFENSE", stats: { hp: 999, mp: 999, maxMp: 8, defense: 4 } },
        { id: "qiantan_skytrack", name: "🌟 TAIKOO LI SKY-LOOP WELLNESS (+1 SKILL LEVEL!)", price: 24, trainingId: "sh_qiantan_sky", grantLevels: 1, desc: "+1 SKILL LEVEL! +5 DEFENSE, +5 WILL", stats: { hp: 999, defense: 5, will: 5 } },
        { id: "expo_oolong", name: "💙 PEACH OOLONG COLD BREW (+55 HP / +80 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +55 HP & +80 MP [U]", stats: { hp: 55, mp: 80 } }
      ]
    },

    sh_hongqiao_hub: {
      id: "sh_hongqiao_hub",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到虹桥天地与虹桥综合交通枢纽！",
      name: "HONGQIAO THE HUB & HSR EXPRESS LOUNGE (SHA)",
      theme: "luxury",
      wallColor: "#1e293b",
      floorColor: "#cbd5e1",
      accentColor: "#0ea5e9",
      keeperName: "MANAGER SUN (虹桥天地)",
      keeperHair: "#1e293b",
      keeperApron: "#0369a1",
      keeperShirt: "#f8fafc",
      greeting: "虹桥国际枢纽! Connected directly to Hongqiao HSR, SHA Airport & NECC Four-Leaf Clover — Express Lounge & Travel Gear!",
      buyQuote: "一路顺风! Express service at Hongqiao Hub!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "hsr_lounge_meal", name: "🚄 FUXING HSR FIRST-CLASS BENTO & TEA (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +6 MAX HP, +4 PUNCH", stats: { hp: 999, mp: 999, maxHp: 6, punch: 4 } },
        { id: "luckin_coconut", name: "🥥 LUCKIN RAW COCONUT LATTE (+60 HP / +85 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY SHANGHAI FAVORITE] +60 HP & +85 MP [U]", stats: { hp: 60, mp: 85, agility: 2 } }
      ]
    },

    sh_pvg_dutyfree: {
      id: "sh_pvg_dutyfree",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临浦东国际机场日上免税行与东航贵宾室！",
      name: "SUNRISE DUTY FREE & CHINA EASTERN LOUNGE (PVG)",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#e2e8f0",
      accentColor: "#f43f5e",
      keeperName: "AGENT LIU (日上免税行)",
      keeperHair: "#111827",
      keeperApron: "#be123c",
      keeperShirt: "#ffffff",
      greeting: "欢迎抵达上海浦东国际机场 PVG! Sunrise Duty Free (日上免税行) & China Eastern VIP Lounge — recharge before riding Maglev 431!",
      buyQuote: "旅途愉快! Ready for Shanghai Maglev & downtown!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "mu_vip_noodle", name: "✈️ CHINA EASTERN VIP LOUNGE BUFFET (FULL HP & MP!)", price: 15, desc: "FULL HP & FULL MP, +8 MAX HP, +8 MAX MP", stats: { hp: 999, mp: 999, maxHp: 8, maxMp: 8 } },
        { id: "sunrise_tea_gift", name: "🎁 SUNRISE DUTY-FREE LONGJING TEA SET (+65 HP / +90 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY DUTY FREE] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90, will: 3 } }
      ]
    },

    sh_zhongshan_mall: {
      id: "sh_zhongshan_mall",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到中山公园龙之梦购物中心！",
      name: "CLOUD NINE MALL • ZHONGSHAN PARK (龙之梦)",
      theme: "luxury",
      wallColor: "#1e1b4b",
      floorColor: "#cbd5e1",
      accentColor: "#eab308",
      keeperName: "HOSTESS QIAN (中山公园龙之梦)",
      keeperHair: "#1e293b",
      keeperApron: "#a16207",
      keeperShirt: "#fef9c3",
      greeting: "欢迎来到长宁中山公园龙之梦! Connected straight to Elevated Lines 3/4 & Underground Line 2 — Lifestyle Plaza & Tea House!",
      buyQuote: "逛龙之梦真开心! Charged up for Changning!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "cloud9_teaset", name: "🍵 CHANGNING MATCHA & SOUFFLÉ SET (FULL HP & MP!)", price: 13, desc: "FULL HP & FULL MP, +6 MAX HP, +5 AGILITY", stats: { hp: 999, mp: 999, maxHp: 6, agility: 5 } },
        { id: "zhongshan_running", name: "👟 ZHONGSHAN PARK MORNING SPRINT PASS (+1 SKILL LEVEL!)", price: 22, trainingId: "sh_zhongshan_run", grantLevels: 1, desc: "+1 SKILL LEVEL! +5 AGILITY, +5 KICK", stats: { hp: 999, agility: 5, kick: 5 } },
        { id: "changning_tea", name: "🧋 AH MA HANDMADE TARO MILK TEA (+55 HP / +80 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +55 HP & +80 MP [U]", stats: { hp: 55, mp: 80 } }
      ]
    },

    sh_century_link: {
      id: "sh_century_link",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临浦东世纪大道世纪汇广场！",
      name: "CENTURY LINK MALL • 4-LINE MEGA HUB (世纪汇)",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#e2e8f0",
      accentColor: "#db2777",
      keeperName: "CONCIERGE XU (世纪汇广场)",
      keeperHair: "#111827",
      keeperApron: "#9d174d",
      keeperShirt: "#ffffff",
      greeting: "浦东世纪大道四线换乘枢纽 (M2/M4/M6/M9)! Century Link Mall & 1192 Old Shanghai Street Atrium right overhead!",
      buyQuote: "四线畅行浦东! All 4 Metro lines energized!",
      poorQuote: "Need more CHF!",
      dineIn: true,
      items: [
        { id: "century_atrium_meal", name: "🍱 1192 ATRIUM SHANGHAI BISTRO FEAST (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +7 MAX MP, +5 STRENGTH", stats: { hp: 999, mp: 999, maxMp: 7, strength: 5 } },
        { id: "century_transit_guide", name: "🚇 PUDONG 4-LINE COMMUTER MASTERY (+1 SKILL LEVEL!)", price: 22, trainingId: "sh_century_hub", grantLevels: 1, desc: "+1 SKILL LEVEL! +5 WILL, +5 DEFENSE", stats: { hp: 999, will: 5, defense: 5 } },
        { id: "century_coffee", name: "☕ M STAND OAT ESPRESSO (+60 HP / +85 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +60 HP & +85 MP [U]", stats: { hp: 60, mp: 85 } }
      ]
    },

    sh_fudan_campus: {
      id: "sh_fudan_campus",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到复旦大学邯郸校区光华楼与旦苑餐厅！",
      name: "FUDAN UNIV • DANYUAN CAFÉ & GUANGHUA BOOKS (复旦大学)",
      theme: "cafe",
      wallColor: "#1e3a8a",
      floorColor: "#f8fafc",
      accentColor: "#2563eb",
      keeperName: "PROF. QIAN (复旦光华书院)",
      keeperHair: "#1f2937",
      keeperApron: "#1e3a8a",
      keeperShirt: "#ffffff",
      greeting: "博学而笃志，切问而近思! Welcome to Fudan University Handan Campus — Guanghua Twin Towers & Xianghui Hall!",
      buyQuote: "复旦光华赋能! Academic mastery unlocked!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "fudan_danyuan_set", name: "🍲 FUDAN DANYUAN CAMPUS FEAST (FULL HP & MP!)", price: 12, desc: "FULL HP & FULL MP, +8 MAX MP, +5 WILL", stats: { hp: 999, mp: 999, maxMp: 8, will: 5 } },
        { id: "fudan_guanghua_lec", name: "🎓 GUANGHUA TWIN TOWERS MASTERCLASS (+1 SKILL LEVEL!)", price: 48, trainingId: "sh_fudan_lec", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 WILL, +5 AGILITY", stats: { hp: 999, will: 7, agility: 5 } },
        { id: "fudan_latte", name: "☕ GUOQUAN RD GINKGO LATTE (+60 HP / +85 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +60 HP & +85 MP [U]", stats: { hp: 60, mp: 85 } }
      ]
    },

    sh_sjtu_campus: {
      id: "sh_sjtu_campus",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "饮水思源，爱国荣校！欢迎来到上海交通大学！",
      name: "SHANGHAI JIAO TONG UNIV • SIYUAN CAFÉ & LAB (上海交大)",
      theme: "cafe",
      wallColor: "#7f1d1d",
      floorColor: "#fef3c7",
      accentColor: "#b91c1c",
      keeperName: "DEAN TANG (交大思源书屋)",
      keeperHair: "#111827",
      keeperApron: "#991b1b",
      keeperShirt: "#ffffff",
      greeting: "饮水思源! Welcome to Shanghai Jiao Tong University — Siyuan Gate (思源门), 1896 Nanyang Red Gate & Dongchuan Rd!",
      buyQuote: "交大工科战力拉满! Engineering precision unlocked!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "sjtu_canteen_feast", name: "🍜 SJTU SECOND CANTEEN ROAST DUCK BOWL (FULL HP & MP!)", price: 12, desc: "FULL HP & FULL MP, +8 MAX HP, +5 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 8, strength: 5 } },
        { id: "sjtu_robotics_lab", name: "🤖 SJTU AI & ROBOTICS FELLOWSHIP (+1 SKILL LEVEL!)", price: 50, trainingId: "sh_sjtu_lab", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 PUNCH, +6 DEFENSE", stats: { hp: 999, punch: 6, defense: 6 } },
        { id: "sjtu_milk_tea", name: "🧋 DONGCHUAN RD SIYUAN MILK TEA (+60 HP / +85 MP)", price: 5, takeaway: true, desc: "[TAKEAWAY] +60 HP & +85 MP [U]", stats: { hp: 60, mp: 85 } }
      ]
    },

    sh_disneyland_town: {
      id: "sh_disneyland_town",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到上海迪士尼度假区！点亮心中奇梦！",
      name: "SHANGHAI DISNEYTOWN • WORLD OF DISNEY (迪士尼小镇)",
      theme: "luxury",
      wallColor: "#1e1b4b",
      floorColor: "#fce7f3",
      accentColor: "#ec4899",
      keeperName: "CAST MEMBER LIN (迪士尼小镇)",
      keeperHair: "#1e293b",
      keeperApron: "#db2777",
      keeperShirt: "#ffffff",
      greeting: "点亮心中奇梦! Welcome to Shanghai Disneyland — Enchanted Storybook Castle, Zootopia & TRON Lightcycle Power Run!",
      buyQuote: "魔法生效! Fairy-tale castle power activated!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "disney_turkey_leg", name: "🍗 DISNEY CASTLE GIANT SMOKED TURKEY LEG (FULL HP & MP!)", price: 24, desc: "FULL HP & FULL MP, +10 MAX HP, +6 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 10, strength: 6 } },
        { id: "disney_tron_pass", name: "🏍️ TRON LIGHTCYCLE PREMIER PASS (+1 SKILL LEVEL!)", price: 68, trainingId: "sh_disney_tron", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 AGILITY, +5 KICK", stats: { hp: 999, agility: 7, kick: 5 } },
        { id: "disney_pawpsicle", name: "🐾 ZOOTOPIA PAWPSICLE ICE BAR (+65 HP / +90 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    sh_legoland_shop: {
      id: "sh_legoland_shop",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临上海乐高乐园大商店！一起拼搭奇迹！",
      name: "SHANGHAI LEGOLAND • THE BIG SHOP (上海乐高乐园)",
      theme: "luxury",
      wallColor: "#b91c1c",
      floorColor: "#fef08a",
      accentColor: "#eab308",
      keeperName: "MASTER BUILDER CHEN (乐高大师)",
      keeperHair: "#111827",
      keeperApron: "#dc2626",
      keeperShirt: "#facc15",
      greeting: "欢迎来到金山枫泾上海乐高乐园! Monkie Kid World, Bricktopia & Giant LEGO Castle right outside!",
      buyQuote: "拼搭完成! Master Builder brick armor snapped in!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "lego_brick_burger", name: "🧱 LEGOLAND BRICK-SHAPED BURGER COMBO (FULL HP & MP!)", price: 20, desc: "FULL HP & FULL MP, +8 MAX HP, +6 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 8, defense: 6 } },
        { id: "lego_monkie_mech", name: "🐵 MONKIE KID GOLDEN MECH KIT (+1 SKILL LEVEL!)", price: 62, trainingId: "sh_lego_mech", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 PUNCH, +6 DEFENSE", stats: { hp: 999, punch: 7, defense: 6 } },
        { id: "lego_brick_soda", name: "🥤 BRICKTOPIA RAINBOW FIZZ (+60 HP / +85 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +60 HP & +85 MP [U]", stats: { hp: 60, mp: 85 } }
      ]
    },

    sh_yuyuan_teahouse: {
      id: "sh_yuyuan_teahouse",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临豫园城隍庙湖心亭茶楼与南翔馒头店！",
      name: "YUYUAN GARDEN • HUXINTING TEAHOUSE & NANXIANG (豫园城隍庙)",
      theme: "cafe",
      wallColor: "#7f1d1d",
      floorColor: "#fef3c7",
      accentColor: "#eab308",
      keeperName: "TEA MASTER GU (豫园湖心亭)",
      keeperHair: "#111827",
      keeperApron: "#991b1b",
      keeperShirt: "#fef9c3",
      greeting: "九曲桥畔品茗赏景! Classic Ming Dynasty Yu Garden pavilions, City God Temple lanterns & steaming Nanxiang crab buns!",
      buyQuote: "老城厢好味道! Classic Old Shanghai flavor restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "yuyuan_crab_bun", name: "🥟 NANXIANG CRAB-ROE SOUP DUMPLINGS (南翔蟹粉小笼 • FULL HP/MP!)", price: 18, desc: "FULL HP & FULL MP, +9 MAX HP, +5 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 9, strength: 5 } },
        { id: "yuyuan_nine_bridge", name: "🍵 HUXINTING NINE-TURN BRIDGE TEA CEREMONY (+1 SKILL LEVEL!)", price: 54, trainingId: "sh_yuyuan_tea", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 WILL, +6 DEFENSE", stats: { hp: 999, will: 6, defense: 6 } },
        { id: "yuyuan_pear_syrup", name: "🍐 CITY GOD TEMPLE PEAR SYRUP CANDY (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    sh_xintiandi_bistro: {
      id: "sh_xintiandi_bistro",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到上海新天地石库门海派咖啡街区！",
      name: "XINTIANDI • SHIKUMEN COURTYARD BISTRO (新天地石库门)",
      theme: "cafe",
      wallColor: "#451a03",
      floorColor: "#f5f5f4",
      accentColor: "#d97706",
      keeperName: "SOMMELIER CHLOE (新天地石库门)",
      keeperHair: "#1f2937",
      keeperApron: "#78350f",
      keeperShirt: "#ffffff",
      greeting: "百年石库门海派风情! 1920s Shikumen red-and-grey brick lanes, Site of the 1st CPC Congress & outdoor bistro terraces!",
      buyQuote: "海派格调拉满! Shikumen elegance unlocked!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "xtd_brunch_set", name: "🥂 SHIKUMEN COURTYARD BISTRO FEAST (FULL HP & MP!)", price: 28, desc: "FULL HP & FULL MP, +8 MAX MP, +6 AGILITY", stats: { hp: 999, mp: 999, maxMp: 8, agility: 6 } },
        { id: "xtd_fashion_pass", name: "✨ XINTIANDI SHIKUMEN HERITAGE STYLING (+1 SKILL LEVEL!)", price: 66, trainingId: "sh_xtd_style", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 AGILITY, +6 DEFENSE", stats: { hp: 999, agility: 6, defense: 6 } },
        { id: "xtd_espresso_tonic", name: "☕ SHIKUMEN LANE COLD BREW TONIC (+60 HP / +90 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +60 HP & +90 MP [U]", stats: { hp: 60, mp: 90 } }
      ]
    },

    sh_nanjing_foodhall: {
      id: "sh_nanjing_foodhall",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临中华商业第一街南京路步行街与第一食品商店！",
      name: "NANJING RD PEDESTRIAN ST • FIRST FOOD HALL & WING ON (南京路步行街)",
      theme: "luxury",
      wallColor: "#7f1d1d",
      floorColor: "#fefce8",
      accentColor: "#dc2626",
      keeperName: "MANAGER WANG (第一食品商店)",
      keeperHair: "#111827",
      keeperApron: "#b91c1c",
      keeperShirt: "#ffffff",
      greeting: "十里南京路步行街! Historic 1918 Wing On Department Store, glowing neon signs, Dangdang mini-trams & Shendacheng pastries!",
      buyQuote: "百年南京路名品! Classic Shanghai shopping energy!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "nj_shendacheng", name: "🍡 SHENDACHENG QINGTUAN & BUTTERFLY PASTRY BOX (FULL HP/MP!)", price: 16, desc: "FULL HP & FULL MP, +9 MAX HP, +5 PUNCH", stats: { hp: 999, mp: 999, maxHp: 9, punch: 5 } },
        { id: "nj_wingon_vip", name: "🏬 1918 WING ON HERITAGE DEPARTMENT PASS (+1 SKILL LEVEL!)", price: 58, trainingId: "sh_nj_wingon", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 PUNCH, +6 WILL", stats: { hp: 999, punch: 6, will: 6 } },
        { id: "nj_white_rabbit", name: "🍬 WHITE RABBIT CREAMY MILK SHAKE (大白兔奶糖饮 +60 HP/+85 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +60 HP & +85 MP [U]", stats: { hp: 60, mp: 85 } }
      ]
    },

    sh_zhujiajiao_teahouse: {
      id: "sh_zhujiajiao_teahouse",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到江南水乡朱家角古镇放生桥畔阿婆茶楼！",
      name: "ZHUJIAJIAO ANCIENT TOWN • GRANDMA'S CANAL TEAHOUSE (朱家角阿婆茶楼)",
      theme: "cafe",
      wallColor: "#1c1917",
      floorColor: "#f5f5f4",
      accentColor: "#0f766e",
      keeperName: "GRANDMA SHEN (阿婆茶楼)",
      keeperHair: "#e2e8f0",
      keeperApron: "#0f766e",
      keeperShirt: "#f8fafc",
      greeting: "粉墙黛瓦小桥流水人家! Sit beside 1571 Fangsheng Bridge & Wupeng canal boats for Grandma's pork zongzi & smoked bean tea!",
      buyQuote: "江南古镇慢时光! Ancient water-town serenity restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "zjj_grandma_zongzi", name: "🍙 GRANDMA'S CANAL PORK ZONGZI & BRAISED PORK (朱家角肉粽扎肉 • FULL!)", price: 15, desc: "FULL HP & FULL MP, +10 MAX HP, +6 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 10, strength: 6 } },
        { id: "zjj_watertown_scroll", name: "📜 FANGSHENG BRIDGE ANCIENT WATER-TOWN SCROLL (+1 SKILL LEVEL!)", price: 52, trainingId: "sh_zjj_scroll", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 WILL, +6 DEFENSE", stats: { hp: 999, will: 7, defense: 6 } },
        { id: "zjj_smoked_bean_tea", name: "🍵 ANCIENT TOWN SMOKED GREEN-BEAN TEA (熏青豆茶 +65 HP/+95 MP)", price: 5, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    sh_station_plaza: {
      id: "sh_station_plaza",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到上海火车站南广场嘉里不夜城与复兴号高铁贵宾厅！",
      name: "SHANGHAI RAILWAY STATION • KERRY EVERBRIGHT PLAZA (上海站 • 嘉里不夜城)",
      theme: "luxury",
      wallColor: "#1e293b",
      floorColor: "#e2e8f0",
      accentColor: "#dc2626",
      keeperName: "DISPATCHER ZHOU (上海站)",
      keeperHair: "#111827",
      keeperApron: "#b91c1c",
      keeperShirt: "#ffffff",
      greeting: "上海站 (新客站) • 京沪沪宁高铁枢纽! Connected to Metro Lines 1, 3 & 4 — Kerry Everbright Plaza & Fuxing HSR Lounge!",
      buyQuote: "复兴号全速发车! Shanghai Station power loaded!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "shsta_fuxing_feast", name: "🚄 FUXING CR400BF BUSINESS-CLASS MEAL (复兴号商务餐 • FULL HP/MP!)", price: 16, desc: "FULL HP & FULL MP, +9 MAX HP, +5 PUNCH", stats: { hp: 999, mp: 999, maxHp: 9, punch: 5 } },
        { id: "shsta_rail_manual", name: "🛤️ JING-HU HIGH-SPEED RAIL MASTERPASS (+1 SKILL LEVEL!)", price: 54, trainingId: "sh_station_hsr", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 AGILITY, +6 STRENGTH", stats: { hp: 999, agility: 6, strength: 6 } },
        { id: "shsta_roast_coffee", name: "☕ EVERBRIGHT PLAZA HAND-DRIP COFFEE (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    sh_south_hsr_plaza: {
      id: "sh_south_hsr_plaza",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临上海南站透明大穹顶与金山铁路候车商廊！",
      name: "SHANGHAI SOUTH HSR • CIRCULAR DOME GALLERY (上海南站 • 圆形穹顶商廊)",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#f1f5f9",
      accentColor: "#0284c7",
      keeperName: "STATIONMASTER HE (上海南站)",
      keeperHair: "#1f2937",
      keeperApron: "#0369a1",
      keeperShirt: "#ffffff",
      greeting: "世界首座圆形透明大穹顶高铁站 — 上海南站! Hub for Metro Lines 1, 3, 15, Airport Link & Jinshan Railway (金山铁路)!",
      buyQuote: "沪杭高铁直通! South Dome energy energized!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "shsouth_noodle", name: "🍜 SHANGHAI SCALLION OIL NOODLE & RIB SET (葱油拌面大排 • FULL!)", price: 14, desc: "FULL HP & FULL MP, +8 MAX HP, +5 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 8, strength: 5 } },
        { id: "shsouth_dome_pass", name: "🌐 SOUTH STATION CIRCULAR DOME RAIL PASS (+1 SKILL LEVEL!)", price: 54, trainingId: "sh_south_hsr", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 DEFENSE, +6 WILL", stats: { hp: 999, defense: 6, will: 6 } },
        { id: "shsouth_oolong", name: "🧋 JINSHAN EXPRESS ROASTED OOLONG (+60 HP / +85 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +60 HP & +85 MP [U]", stats: { hp: 60, mp: 85 } }
      ]
    },

    sh_west_hsr_plaza: {
      id: "sh_west_hsr_plaza",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到上海西站真如环宇城MAX！",
      name: "SHANGHAI WEST HSR • ZHENRU UNI-ELITE MAX (上海西站 • 真如环宇城MAX)",
      theme: "luxury",
      wallColor: "#1e293b",
      floorColor: "#e2e8f0",
      accentColor: "#881337",
      keeperName: "HOSTESS WU (真如环宇城)",
      keeperHair: "#111827",
      keeperApron: "#881337",
      keeperShirt: "#ffffff",
      greeting: "普陀上海西站沪宁城际枢纽! Direct M11 & M15 interchange right beside Zhenru Uni-Elite MAX & Historic Zhenru Lamb Hall!",
      buyQuote: "真如城际极速补给! Shanghai West energized!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "shwest_zhenru_lamb", name: "🍲 HISTORIC ZHENRU BRAISED LAMB & NOODLES (真如红烧羊肉面 • FULL!)", price: 16, desc: "FULL HP & FULL MP, +10 MAX HP, +6 PUNCH", stats: { hp: 999, mp: 999, maxHp: 10, punch: 6 } },
        { id: "shwest_huning_pass", name: "🚄 HU-NING INTERCITY EXPRESS TRAINING (+1 SKILL LEVEL!)", price: 56, trainingId: "sh_west_hsr", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 KICK, +6 AGILITY", stats: { hp: 999, kick: 6, agility: 6 } },
        { id: "shwest_osmanthus", name: "🍵 ZHENRU OSMANTHUS BLACK TEA (+60 HP / +85 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +60 HP & +85 MP [U]", stats: { hp: 60, mp: 85 } }
      ]
    },

    sh_songjiang_plaza: {
      id: "sh_songjiang_plaza",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到上海松江高铁枢纽与广富林云间茶坊！",
      name: "SHANGHAI SONGJIANG HSR HUB • GUANGFULIN GALLERY (上海松江站 • 云间商廊)",
      theme: "cafe",
      wallColor: "#0f172a",
      floorColor: "#f8fafc",
      accentColor: "#38bdf8",
      keeperName: "CURATOR LU (松江枢纽)",
      keeperHair: "#1e293b",
      keeperApron: "#0284c7",
      keeperShirt: "#ffffff",
      greeting: "上海之根松江新城 • 沪苏湖高铁松江大枢纽! Cloud-Wave HSR terminal connecting Metro Line 9, Jinshan Rail & Guangfulin Heritage Park!",
      buyQuote: "云间松江动力满格! Songjiang Hub boost active!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "songjiang_perch", name: "🐟 SONGJIANG FOUR-GILL PERCH BROTH SET (松江四鳃鲈鱼膳 • FULL!)", price: 18, desc: "FULL HP & FULL MP, +9 MAX MP, +6 WILL", stats: { hp: 999, mp: 999, maxMp: 9, will: 6 } },
        { id: "songjiang_root_scroll", name: "🏛️ GUANGFULIN 4000-YEAR HERITAGE SCROLL (+1 SKILL LEVEL!)", price: 56, trainingId: "sh_songjiang_hsr", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 WILL, +5 DEFENSE", stats: { hp: 999, will: 7, defense: 5 } },
        { id: "songjiang_bamboo_tea", name: "🍵 SHE SHAN BAMBOO-LEAF GREEN TEA (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    sh_east_hub_plaza: {
      id: "sh_east_hub_plaza",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎抵达东方枢纽上海东站！空铁联运畅行全球！",
      name: "SHANGHAI EAST HSR • EASTERN HUB AIR-RAIL GALLERY (东方枢纽 • 上海东站)",
      theme: "luxury",
      wallColor: "#0c4a6e",
      floorColor: "#e0f2fe",
      accentColor: "#06b6d4",
      keeperName: "DIRECTOR FAN (东方枢纽)",
      keeperHair: "#111827",
      keeperApron: "#0369a1",
      keeperShirt: "#ffffff",
      greeting: "浦东东方枢纽·上海东站! Adjacent to PVG Airport with seamless Airport Link, Line 2, Line 16 & Coastal High-Speed Rail!",
      buyQuote: "空铁联运极速启程! Eastern Hub turbo ready!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "sheast_seafood_bento", name: "🦐 EAST CHINA SEA PUDONG HARBOR BENTO (东海海鲜礼盒 • FULL!)", price: 18, desc: "FULL HP & FULL MP, +10 MAX HP, +6 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 10, defense: 6 } },
        { id: "sheast_airrail_pass", name: "✈️🚄 EASTERN HUB AIR-RAIL SUPER PASS (+1 SKILL LEVEL!)", price: 60, trainingId: "sh_east_hsr", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 AGILITY, +6 PUNCH", stats: { hp: 999, agility: 7, punch: 6 } },
        { id: "sheast_sea_salt_latte", name: "☕ PUDONG SEA-SALT CARAMEL COLD BREW (+65 HP / +95 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    sh_baoshan_cruise: {
      id: "sh_baoshan_cruise",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到上海宝山高铁站与吴淞口国际邮轮港海上世界！",
      name: "BAOSHAN HSR & WUSONGKOU CRUISE PORT • SEA WORLD (宝山站 • 吴淞口海上世界)",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#f1f5f9",
      accentColor: "#0ea5e9",
      keeperName: "CAPTAIN XU (吴淞口邮轮港)",
      keeperHair: "#1f2937",
      keeperApron: "#0284c7",
      keeperShirt: "#ffffff",
      greeting: "长江入海口吴淞口国际邮轮港 & 北沿江高铁宝山站! Connected to M1, M3, M7 & M15 right where Huangpu meets the Yangtze!",
      buyQuote: "扬帆吴淞口! Yangtze Estuary maritime strength unlocked!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "baoshan_river_feast", name: "🦀 YANGTZE ESTUARY CRAB & SEAFOOD PLATTER (长江口江鲜宴 • FULL!)", price: 19, desc: "FULL HP & FULL MP, +10 MAX HP, +6 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 10, strength: 6 } },
        { id: "baoshan_voyage_pass", name: "🛳️ WUSONGKOU CRUISE PORT CAPTAIN'S LOG (+1 SKILL LEVEL!)", price: 58, trainingId: "sh_baoshan_hsr", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 STRENGTH, +6 DEFENSE", stats: { hp: 999, strength: 6, defense: 6 } },
        { id: "baoshan_mint_spark", name: "🥤 ESTUARY BREEZE SPARKLING YUZU (+60 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +60 HP & +90 MP [U]", stats: { hp: 60, mp: 90 } }
      ]
    },

    sh_jiading_f1_shop: {
      id: "sh_jiading_f1_shop",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到上海国际赛车场F1极速馆与嘉定新城！",
      name: "SHANGHAI INT'L CIRCUIT F1 PADDOCK • JIADING (上赛道 F1 极速馆)",
      theme: "tech",
      wallColor: "#18181b",
      floorColor: "#f4f4f5",
      accentColor: "#dc2626",
      keeperName: "RACE ENGINEER ZHOU (上赛道)",
      keeperHair: "#111827",
      keeperApron: "#dc2626",
      keeperShirt: "#ffffff",
      greeting: "上赛道 F1 中国大奖赛主场 & 嘉定保利大剧院! Connected directly to Metro Line 11, 13 & 14 — Pit-Lane Fuel & Telemetry!",
      buyQuote: "刷新最快单圈! Formula 1 agility boost engaged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "jiading_paddock_meal", name: "🏎️ F1 PADDOCK CLUB CHAMPION'S STEAK SET (FULL HP & MP!)", price: 22, desc: "FULL HP & FULL MP, +8 MAX HP, +7 AGILITY", stats: { hp: 999, mp: 999, maxHp: 8, agility: 7 } },
        { id: "jiading_apex_drill", name: "🏁 SHANGHAI CIRCUIT TURN-1 APEX TELEMETRY (+1 SKILL LEVEL!)", price: 62, trainingId: "sh_jiading_f1", grantLevels: 1, desc: "+1 SKILL LEVEL! +8 AGILITY, +5 KICK", stats: { hp: 999, agility: 8, kick: 5 } },
        { id: "jiading_pit_espresso", name: "⚡ PIT-LANE TURBO NITRO COLD BREW (+65 HP / +90 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    sh_oriental_sports_shop: {
      id: "sh_oriental_sports_shop",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到东方体育中心海上王冠与前滩31商廊！",
      name: "ORIENTAL SPORTS CENTER • SEA CROWN & QIANTAN 31 (东方体育中心)",
      theme: "luxury",
      wallColor: "#0c4a6e",
      floorColor: "#f8fafc",
      accentColor: "#0ea5e9",
      keeperName: "COACH ZHANG (东方体育中心)",
      keeperHair: "#1e293b",
      keeperApron: "#0284c7",
      keeperShirt: "#ffffff",
      greeting: "海上王冠东方体育中心 — 4-Line Hub for M6, M8, M11 & Pujiang Line (浦江线)! Olympic Aquatics & Qiantan 31 Arts Plaza!",
      buyQuote: "冠军体能激活! Sea Crown athletic aura charged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "osc_athlete_bowl", name: "🏊 OLYMPIC AQUATICS PROTEIN & SALMON BOWL (FULL HP & MP!)", price: 17, desc: "FULL HP & FULL MP, +10 MAX HP, +6 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 10, defense: 6 } },
        { id: "osc_crown_training", name: "👑 SEA CROWN ARENA CHAMPION'S DRILL (+1 SKILL LEVEL!)", price: 58, trainingId: "sh_osc_crown", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 PUNCH, +6 DEFENSE", stats: { hp: 999, punch: 7, defense: 6 } },
        { id: "osc_electrolyte", name: "💧 QIANTAN CITRUS ELECTROLYTE TONIC (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    sh_lingang_astro_shop: {
      id: "sh_lingang_astro_shop",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到临港滴水湖与上海天文馆星际探索坊！",
      name: "LINGANG DISHUI LAKE • SHANGHAI ASTRONOMY MUSEUM (上海天文馆 • 滴水湖)",
      theme: "tech",
      wallColor: "#0f172a",
      floorColor: "#e2e8f0",
      accentColor: "#14b8a6",
      keeperName: "ASTRONOMER LIN (上海天文馆)",
      keeperHair: "#111827",
      keeperApron: "#0f766e",
      keeperShirt: "#ffffff",
      greeting: "临港滴水湖畔 • 全球最大天文馆上海天文馆 (M16 终点站)! Sweeping orbital architecture, solar oculus & Duoyun Lakeview Books!",
      buyQuote: "星辰大海启航! Cosmic starlight MP amplified!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "lingang_nebula_feast", name: "🌌 DISHUI LAKE STARLIGHT CAFE SET (滴水湖星空餐 • FULL HP/MP!)", price: 18, desc: "FULL HP & FULL MP, +10 MAX MP, +7 WILL", stats: { hp: 999, mp: 999, maxMp: 10, will: 7 } },
        { id: "lingang_orbital_codex", name: "🔭 SHANGHAI ASTRONOMY MUSEUM ORBITAL CODEX (+1 SKILL LEVEL!)", price: 62, trainingId: "sh_lingang_astro", grantLevels: 1, desc: "+1 SKILL LEVEL! +8 WILL, +5 MAX MP", stats: { hp: 999, will: 8, maxMp: 5 } },
        { id: "lingang_comet_soda", name: "☄️ METEORITE BLUE-CURACAO SPARKLER (+65 HP / +95 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    // === AUTHENTIC BEIJING METROPOLITAN SHOPS (PEK/PKX AIRPORTS, 7 HSR HUBS, FORBIDDEN CITY, CBD, ZGC, GREAT WALL & UNIVERSAL!) ===
    bj_wangfujing_duck: {
      id: "bj_wangfujing_duck",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临王府井烤鸭老字号与长安街国宾茶坊！",
      name: "WANGFUJING • IMPERIAL PEKING ROAST DUCK HALL (王府井烤鸭店)",
      theme: "luxury",
      wallColor: "#7f1d1d",
      floorColor: "#fef3c7",
      accentColor: "#eab308",
      keeperName: "CHEF ZHAO (王府井烤鸭)",
      keeperHair: "#111827",
      keeperApron: "#991b1b",
      keeperShirt: "#fef9c3",
      greeting: "紫禁城畔百年老字号! Crisp fruitwood-roasted Peking Duck, Tiananmen Imperial Jasmine Tea & Qianmen snacks!",
      buyQuote: "地道北京烤鸭! Imperial Forbidden City vigor restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "bj_peking_duck", name: "🦆 IMPERIAL FRUITWOOD PEKING ROAST DUCK SET (北京烤鸭全席 • FULL!)", price: 24, desc: "FULL HP & FULL MP, +10 MAX HP, +6 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 10, strength: 6 } },
        { id: "bj_wushu_manual", name: "🏯 FORBIDDEN CITY IMPERIAL WUSHU SCROLL (+1 SKILL LEVEL!)", price: 58, trainingId: "bj_imperial_wushu", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 PUNCH, +6 DEFENSE", stats: { hp: 999, punch: 7, defense: 6 } },
        { id: "bj_jasmine_tea", name: "🍵 WU YU TAI JASMINE ICE-TEA (吴裕泰茉莉花茶 +65 HP/+90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    bj_guomao_cbd: {
      id: "bj_guomao_cbd",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到北京国贸商城与中信大厦中国尊云端廊！",
      name: "CHINA WORLD MALL • GUOMAO CBD & CHINA ZUN 528M (国贸商城)",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#e2e8f0",
      accentColor: "#d97706",
      keeperName: "CONCIERGE LI (国贸CBD)",
      keeperHair: "#1e293b",
      keeperApron: "#0f172a",
      keeperShirt: "#ffffff",
      greeting: "东三环国贸 CBD 核心! Steps from CCTV HQ & 528m China Zun Tower — Skyline Lounge & Executive Dining!",
      buyQuote: "国贸云端补给! Beijing CBD energy maximized!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "bj_zun_dining", name: "🏙️ CHINA ZUN 528M SKYLINE BISTRO FEAST (FULL HP & MP!)", price: 28, desc: "FULL HP & FULL MP, +10 MAX MP, +6 WILL", stats: { hp: 999, mp: 999, maxMp: 10, will: 6 } },
        { id: "bj_cbd_summit", name: "💼 GUOMAO EXECUTIVE STRATEGY MASTERCLASS (+1 SKILL LEVEL!)", price: 66, trainingId: "bj_guomao_exec", grantLevels: 1, desc: "+1 SKILL LEVEL! +6 WILL, +6 AGILITY", stats: { hp: 999, will: 6, agility: 6 } },
        { id: "bj_cbd_coldbrew", name: "☕ GUOMAO ARABICA ROAST LATTE (+65 HP / +90 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    bj_pek_dutyfree: {
      id: "bj_pek_dutyfree",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到北京首都国际机场T3航站楼国航贵宾室与免税店！",
      name: "CAPITAL INT'L AIRPORT PEK T3 • AIR CHINA PAVILION (首都机场 T3)",
      theme: "luxury",
      wallColor: "#7f1d1d",
      floorColor: "#fef9c3",
      accentColor: "#eab308",
      keeperName: "AGENT WANG (首都机场 T3)",
      keeperHair: "#111827",
      keeperApron: "#991b1b",
      keeperShirt: "#ffffff",
      greeting: "北京首都国际机场 PEK T3 巨龙航站楼! Connected to Capital Airport Express (首都机场线) & S12 Airport Expy!",
      buyQuote: "国航一路顺风! Ready for Capital Airport Express!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "pek_ca_buffet", name: "✈️ AIR CHINA FIRST-CLASS PAVILION FEAST (FULL HP & MP!)", price: 20, desc: "FULL HP & FULL MP, +9 MAX HP, +9 MAX MP", stats: { hp: 999, mp: 999, maxHp: 9, maxMp: 9 } },
        { id: "pek_dragon_tea", name: "🎁 T3 DRAGON DUTY-FREE IMPERIAL TEA GIFT (+65 HP / +95 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    bj_pkx_phoenix: {
      id: "bj_pkx_phoenix",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎抵达北京大兴国际机场金色凤凰航站楼！",
      name: "DAXING INT'L AIRPORT PKX • GOLDEN PHOENIX LOUNGE (大兴机场)",
      theme: "luxury",
      wallColor: "#1e293b",
      floorColor: "#fef3c7",
      accentColor: "#f59e0b",
      keeperName: "DIRECTOR SUN (大兴机场 PKX)",
      keeperHair: "#111827",
      keeperApron: "#b45309",
      keeperShirt: "#ffffff",
      greeting: "凤凰展翅北京大兴国际机场 PKX! Zaha Hadid's 6-wing golden starfish mega-hub with 160 km/h Daxing Airport Express & Jing-Xiong HSR!",
      buyQuote: "大兴凤凰腾飞! Starfish mega-hub boost charged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "pkx_phoenix_feast", name: "🦅 DAXING PHOENIX ATRIUM FINE DINING (大兴凤凰轩 • FULL!)", price: 22, desc: "FULL HP & FULL MP, +10 MAX HP, +10 MAX MP", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 10 } },
        { id: "pkx_starfish_pass", name: "✈️🚄 DAXING AIR-RAIL 160 KM/H EXPRESS PASS (+1 SKILL LEVEL!)", price: 62, trainingId: "bj_pkx_phoenix", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 AGILITY, +6 WILL", stats: { hp: 999, agility: 7, will: 6 } },
        { id: "pkx_golden_latte", name: "☕ PHOENIX GOLDEN OSMANTHUS LATTE (+70 HP / +95 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +70 HP & +95 MP [U]", stats: { hp: 70, mp: 95 } }
      ]
    },

    bj_hsr_south_lounge: {
      id: "bj_hsr_south_lounge",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到北京南站京沪高铁复兴号候车商廊！",
      name: "BEIJING SOUTH HSR • FUXING 350 KM/H LOUNGE (北京南站高铁廊)",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#e2e8f0",
      accentColor: "#0284c7",
      keeperName: "DISPATCHER MA (北京南站)",
      keeperHair: "#1f2937",
      keeperApron: "#0369a1",
      keeperShirt: "#ffffff",
      greeting: "亚洲第一高铁站北京南站! 350 km/h Beijing–Shanghai Fuxing Bullet Trains, Jing-Jin Intercity & Subway Lines 4 & 14!",
      buyQuote: "京沪复兴号全速发车! 350 km/h speed boost active!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "bjsouth_zhajiang", name: "🍜 OLD BEIJING ZHAJIANG NOODLE FEAST (老北京炸酱面 • FULL!)", price: 14, desc: "FULL HP & FULL MP, +9 MAX HP, +5 PUNCH", stats: { hp: 999, mp: 999, maxHp: 9, punch: 5 } },
        { id: "bjsouth_hsr_pass", name: "🚄 JING-HU 350 KM/H FUXING RAIL MASTERPASS (+1 SKILL LEVEL!)", price: 56, trainingId: "bj_south_hsr", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 AGILITY, +5 STRENGTH", stats: { hp: 999, agility: 7, strength: 5 } },
        { id: "bjsouth_plum_drink", name: "🥤 IMPERIAL SOUR PLUM DRINK (老北京酸梅汤 +65 HP/+90 MP)", price: 5, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    bj_hsr_west_hall: {
      id: "bj_hsr_west_hall",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临北京西站与丰台高铁枢纽铜锅涮肉馆！",
      name: "BEIJING WEST & FENGTAI HSR • COPPER HOTPOT HALL (北京西站涮肉坊)",
      theme: "cafe",
      wallColor: "#78350f",
      floorColor: "#fef3c7",
      accentColor: "#dc2626",
      keeperName: "MASTER HAO (北京西站)",
      keeperHair: "#111827",
      keeperApron: "#b91c1c",
      keeperShirt: "#fef9c3",
      greeting: "北京西站京广高铁门户! Steaming charcoal copper-pot lamb shabu-shabu & sesame shaobing right by Lines 7 & 9!",
      buyQuote: "热乎铜锅涮肉! Jing-Guang HSR stamina maxed!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "bjwest_hotpot", name: "🍲 OLD BEIJING COPPER-POT LAMB HOTPOT (老北京铜锅涮肉 • FULL!)", price: 20, desc: "FULL HP & FULL MP, +11 MAX HP, +6 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 11, defense: 6 } },
        { id: "bjwest_shaobing", name: "🥯 SESAME SHAOBING & SPICED BEEF (+65 HP / +85 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +85 MP [U]", stats: { hp: 65, mp: 85 } }
      ]
    },

    bj_zgc_campus: {
      id: "bj_zgc_campus",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到中关村海淀科创中心与北大清华书香茶社！",
      name: "ZHONGGUANCUN • PKU & TSINGHUA BOOK CAFÉ (中关村 • 未名水木书屋)",
      theme: "cafe",
      wallColor: "#1e3a8a",
      floorColor: "#f8fafc",
      accentColor: "#7c3aed",
      keeperName: "PROF. CHEN (中关村书社)",
      keeperHair: "#1f2937",
      keeperApron: "#5b21b6",
      keeperShirt: "#ffffff",
      greeting: "中国硅谷中关村 & 北大清华学府区! Adjacent to 4th Ring Rd, Line 4/10/13 & Qinghe Jing-Zhang HSR!",
      buyQuote: "水木未名加持! Genius AI & martial intellect unlocked!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "bj_zgc_feast", name: "🎓 TSINGHUA & PKU CAMPUS CANTEEN SET (FULL HP & MP!)", price: 13, desc: "FULL HP & FULL MP, +9 MAX MP, +6 WILL", stats: { hp: 999, mp: 999, maxMp: 9, will: 6 } },
        { id: "bj_zgc_ai_lab", name: "💻 ZHONGGUANCUN QUANTUM AI FELLOWSHIP (+1 SKILL LEVEL!)", price: 54, trainingId: "bj_zgc_ai", grantLevels: 1, desc: "+1 SKILL LEVEL! +8 WILL, +5 MAX MP", stats: { hp: 999, will: 8, maxMp: 5 } },
        { id: "bj_zgc_espresso", name: "☕ WEIMING LAKE MATCHA ESPRESSO (+60 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +60 HP & +90 MP [U]", stats: { hp: 60, mp: 90 } }
      ]
    },

    bj_great_wall_post: {
      id: "bj_great_wall_post",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "不到长城非好汉！欢迎来到八达岭长城烽火驿站！",
      name: "BADALING GREAT WALL • BEACON WATCHTOWER INN (八达岭长城好汉驿)",
      theme: "cafe",
      wallColor: "#44403c",
      floorColor: "#e7e5e4",
      accentColor: "#d97706",
      keeperName: "GUARDIAN QI (八达岭好汉坡)",
      keeperHair: "#1c1917",
      keeperApron: "#92400e",
      keeperShirt: "#fef3c7",
      greeting: "不到长城非好汉! Climb the Ming Dynasty battlements above G6 Badaling Expressway & Jing-Zhang High-Speed Rail!",
      buyQuote: "好汉真气贯通! Great Wall fortress defense forged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "bj_wall_banquet", name: "🏯 GREAT WALL GENERAL'S IRON-POT STEW (长城将军宴 • FULL!)", price: 20, desc: "FULL HP & FULL MP, +12 MAX HP, +7 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 12, defense: 7 } },
        { id: "bj_wall_medal", name: "🏅 BADALING GREAT WALL HERO MEDAL (+1 SKILL LEVEL!)", price: 60, trainingId: "bj_great_wall", grantLevels: 1, desc: "+1 SKILL LEVEL! +8 DEFENSE, +6 STRENGTH", stats: { hp: 999, defense: 8, strength: 6 } },
        { id: "bj_wall_hawthorn", name: "🍡 TANGHULU GLAZED HAWTHORN SKEWER (老北京冰糖葫芦 +65 HP/+85 MP)", price: 5, takeaway: true, desc: "[TAKEAWAY] +65 HP & +85 MP [U]", stats: { hp: 65, mp: 85 } }
      ]
    },

    bj_shougang_olympic: {
      id: "bj_shougang_olympic",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到首钢园冬奥大跳台与鸟巢奥林匹克咖啡馆！",
      name: "SHOUGANG BIG AIR & OLYMPIC PARK • BLAST FURNACE CAFÉ (首钢冬奥馆)",
      theme: "tech",
      wallColor: "#18181b",
      floorColor: "#e4e4e7",
      accentColor: "#0ea5e9",
      keeperName: "COACH GU (首钢大跳台)",
      keeperHair: "#111827",
      keeperApron: "#0284c7",
      keeperShirt: "#ffffff",
      greeting: "双奥之城北京! Right beneath the 2022 Winter Olympic Big Air Jump ('雪飞天'), S1 Maglev & Bird's Nest!",
      buyQuote: "冬奥金牌体能! Dual-Olympic agility activated!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "bj_olympic_steak", name: "🏅 DUAL-OLYMPIC ATHLETE RECOVERY PLATTER (FULL HP & MP!)", price: 19, desc: "FULL HP & FULL MP, +10 MAX HP, +6 AGILITY", stats: { hp: 999, mp: 999, maxHp: 10, agility: 6 } },
        { id: "bj_bigair_drill", name: "⛷️ SHOUGANG BIG AIR GRAVITY TRAINING (+1 SKILL LEVEL!)", price: 58, trainingId: "bj_shougang_air", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 AGILITY, +6 KICK", stats: { hp: 999, agility: 7, kick: 6 } },
        { id: "bj_steel_brew", name: "⚡ BLAST-FURNACE NITRO COLD BREW (+65 HP / +90 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    bj_universal_citywalk: {
      id: "bj_universal_citywalk",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到北京环球度假区城市大道与通州大运河！",
      name: "UNIVERSAL BEIJING CITYWALK • GRAND CANAL PLAZA (北京环球影城)",
      theme: "luxury",
      wallColor: "#1e1b4b",
      floorColor: "#f8fafc",
      accentColor: "#f59e0b",
      keeperName: "DIRECTOR YANG (环球城市大道)",
      keeperHair: "#1e293b",
      keeperApron: "#d97706",
      keeperShirt: "#ffffff",
      greeting: "北京环球度假区 & 通州城市副中心 (L1八通线 / L7终点)! Giant Universal Globe, Wizarding World & Grand Canal Forest Library!",
      buyQuote: "魔法大秀开演! Cinematic blockbuster power unlocked!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "bj_univ_butterbrew", name: "🧙 THREE BROOMSTICKS FEAST & GOLDEN BREW (FULL HP & MP!)", price: 24, desc: "FULL HP & FULL MP, +10 MAX MP, +6 PUNCH", stats: { hp: 999, mp: 999, maxMp: 10, punch: 6 } },
        { id: "bj_univ_express", name: "🎬 UNIVERSAL EXPRESS VIP STUNT PASS (+1 SKILL LEVEL!)", price: 64, trainingId: "bj_universal_vip", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 PUNCH, +6 AGILITY", stats: { hp: 999, punch: 7, agility: 6 } },
        { id: "bj_univ_soda", name: "🥤 MINION BANANA CREAM FIZZ (+65 HP / +90 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    bj_sanlitun_taikooli: {
      id: "bj_sanlitun_taikooli",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到三里屯太古里与望京SOHO潮流街区！",
      name: "SANLITUN TAIKOO LI • EMBASSY & WANGJING BISTRO (三里屯太古里)",
      theme: "luxury",
      wallColor: "#18181b",
      floorColor: "#f4f4f5",
      accentColor: "#ec4899",
      keeperName: "BARISTA ZOE (三里屯太古里)",
      keeperHair: "#111827",
      keeperApron: "#be185d",
      keeperShirt: "#ffffff",
      greeting: "北京时尚地标三里屯太古里 & 东直门/望京SOHO! Craft roasters, flagship boutiques & late-night embassy bistros!",
      buyQuote: "太古里潮酷满格! Sanlitun style boost active!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "bj_slt_brunch", name: "🥂 SANLITUN COURTYARD ROOFTOP BRUNCH (FULL HP & MP!)", price: 24, desc: "FULL HP & FULL MP, +9 MAX MP, +6 AGILITY", stats: { hp: 999, mp: 999, maxMp: 9, agility: 6 } },
        { id: "bj_slt_drip", name: "☕ TAIKOO LI HAND-POUR GEISHA COFFEE (+65 HP / +95 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    bj_imperial_gardens: {
      id: "bj_imperial_gardens",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到颐和园昆明湖、香山红叶与天坛皇家茶轩！",
      name: "IMPERIAL GARDENS • SUMMER PALACE & FRAGRANT HILLS TEA (颐和园香山茶轩)",
      theme: "cafe",
      wallColor: "#14532d",
      floorColor: "#fef3c7",
      accentColor: "#15803d",
      keeperName: "TEA MASTER QIN (昆明湖茶轩)",
      keeperHair: "#1f2937",
      keeperApron: "#166534",
      keeperShirt: "#fef9c3",
      greeting: "三山五园皇家园林! Sip imperial osmanthus tea overlooking Kunming Lake 17-Arch Bridge & Fragrant Hills red maples!",
      buyQuote: "皇家园林宁静致远! Full zen HP & MP restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "bj_garden_pastry", name: "🥮 IMPERIAL PALACE LOTUS & PEA-FLOUR PASTRIES (宫廷豌豆黄 • FULL!)", price: 16, desc: "FULL HP & FULL MP, +9 MAX MP, +6 DEFENSE", stats: { hp: 999, mp: 999, maxMp: 9, defense: 6 } },
        { id: "bj_garden_tea", name: "🍁 FRAGRANT HILLS AUTUMN MAPLE OOLONG (+65 HP / +95 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    meta_mpk_cafe: {
      id: "meta_mpk_cafe",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Meta Hacker Square & MPK 20 Rooftop Park in Menlo Park!",
      name: "META HQ • HACKER SQUARE & MPK 20 CAFÉ (MENLO PARK)",
      theme: "cafe",
      wallColor: "#0f172a",
      floorColor: "#e0f2fe",
      accentColor: "#0284c7",
      keeperName: "CHEF ALEX (1 HACKER WAY)",
      keeperHair: "#1e293b",
      keeperApron: "#0369a1",
      keeperShirt: "#ffffff",
      greeting: "Move fast at 1 Hacker Way! Fresh Epic Café bowls, MPK 20 Gehry rooftop park walks & Quest Spatial Labs!",
      buyQuote: "Shipped to production! Enjoy Menlo Park!",
      poorQuote: "Need more USD!",
      dineIn: true,
      items: [
        { id: "meta_epic_bowl", name: "🥗 EPIC CAFÉ & SWEET STOP GELATO (FULL HP & MP!)", price: 18, desc: "FULL HP & FULL MP, +8 MAX HP, +5 AGILITY", stats: { hp: 999, mp: 999, maxHp: 8, agility: 5 } },
        { id: "meta_llama_sprint", name: "🦙 OPEN-WEIGHT AI & QUEST LAB SPRINT (+1 SKILL LEVEL!)", price: 85, trainingId: "sv_meta_llama", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 WILL, +6 AGILITY", stats: { hp: 999, will: 7, agility: 6 } },
        { id: "meta_philz_mint", name: "☕ HACKER SQUARE MINT MOJITO COFFEE (+65 HP / +95 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    tesla_super_diner: {
      id: "tesla_super_diner",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Tesla Global Engineering HQ & Fremont Supercharger V4 Diner!",
      name: "TESLA HQ • SUPERCHARGER V4 DINER & OPTIMUS LAB",
      theme: "cafe",
      wallColor: "#18181b",
      floorColor: "#f1f5f9",
      accentColor: "#dc2626",
      keeperName: "LEAD ENG. MAYA (TESLA HQ)",
      keeperHair: "#0f172a",
      keeperApron: "#b91c1c",
      keeperShirt: "#ffffff",
      greeting: "Charged to 100%! Welcome to Tesla Global Engineering HQ, Fremont Gigafactory & V4 Supercharger Plaza!",
      buyQuote: "Ludicrous Mode engaged! Full battery & HP!",
      poorQuote: "Need more USD!",
      dineIn: true,
      items: [
        { id: "tesla_cyber_burger", name: "⚡ SUPERCHARGER V4 CYBER BURGER & SHAKE (FULL HP & MP!)", price: 22, desc: "FULL HP & FULL MP, +9 MAX HP, +6 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 9, strength: 6 } },
        { id: "tesla_fsd_tune", name: "🤖 OPTIMUS & FSD NEURAL OVERCLOCK (+1 SKILL LEVEL!)", price: 92, trainingId: "sv_tesla_fsd", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 PUNCH, +6 DEFENSE", stats: { hp: 999, punch: 7, defense: 6 } },
        { id: "tesla_megapack_brew", name: "🔋 MEGAPACK NITRO COLD BREW (+70 HP / +100 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY] +70 HP & +100 MP [U]", stats: { hp: 70, mp: 100 } }
      ]
    },

    sv_google_visitor: {
      id: "sv_google_visitor",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to the Google Visitor Experience inside Gradient Canopy in Mountain View!",
      name: "GOOGLE VISITOR EXPERIENCE • GRADIENT CANOPY (MTN VIEW)",
      theme: "cafe",
      wallColor: "#0f172a",
      floorColor: "#f8fafc",
      accentColor: "#38bdf8",
      keeperName: "GUIDE MAYA (GRADIENT CANOPY)",
      keeperHair: "#1e293b",
      keeperApron: "#2563eb",
      keeperShirt: "#ffffff",
      greeting: "Welcome under the Dragonscale Solar Canopy! Grab coffee at Café @ Mountain View, browse the Google Store, or snap a photo by The Orb!",
      buyQuote: "Enjoy Gradient Canopy & Amphitheatre Pkwy!",
      poorQuote: "Need more USD!",
      dineIn: true,
      items: [
        { id: "gc_cafe_brunch", name: "🥐 CAFÉ @ MOUNTAIN VIEW ARTISAN BRUNCH (FULL HP & MP!)", price: 22, desc: "FULL HP & FULL MP, +9 MAX HP, +6 AGILITY", stats: { hp: 999, mp: 999, maxHp: 9, agility: 6 } },
        { id: "gc_orb_tour", name: "⚪ GRADIENT CANOPY & THE ORB DESIGN PASS (+1 SKILL LEVEL!)", price: 88, trainingId: "sv_gc_design", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 WILL, +6 AGILITY", stats: { hp: 999, will: 7, agility: 6 } },
        { id: "gc_matcha_tonic", name: "🍵 GOOGLE STORE DRAGONSCALE MATCHA (+65 HP / +95 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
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
      poorQuote: "Need a few more dollars!",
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
      name: "BUCHERER & CHRONOMÉTRIE HELVETIA — HAUTE HORLOGERIE",
      theme: "luxury",
      luxuryKind: "watches",
      wallColor: "#14261f",
      floorColor: "#d6c8b4",
      accentColor: "#facc15",
      keeperName: "MAÎTRE HORLOGER BREGUET",
      keeperHair: "#e2e8f0",
      keeperApron: "#064e3b",
      keeperShirt: "#fefce8",
      greeting: "Welcome to Bahnhofstrasse Haute Horlogerie! Wear a Swiss Watch on your wrist to move up to +38% faster ([Y] to switch/toggle)!",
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

    bahnhof_couture: {
      id: "bahnhof_couture",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi und Bonjour! Willkommen an der Bahnhofstrasse Zürich Luxury Fashion Flagship!",
      name: "👔 BAHNHOFSTRASSE 32 • LUXURY FASHION MAISON (LV / GUCCI / PRADA / MONCLER)",
      theme: "boutique",
      luxuryKind: "couture",
      wallColor: "#1c1917",
      floorColor: "#e7ddd0",
      accentColor: "#f5d08a",
      keeperName: "MADAME CÉLINE VALOIS",
      keeperHair: "#451a03",
      keeperApron: "#0f172a",
      keeperShirt: "#fef3c7",
      greeting: "Bienvenue to Bahnhofstrasse 32! Highlight any Haute Couture outfit for LIVE 3D TRY-ON — owned outfits equip FREE!",
      buyQuote: "Magnifique! Tailored to perfection for Zürich Bahnhofstrasse & saved in your Wardrobe!",
      poorQuote: "Bahnhofstrasse Haute Couture demands a few more Swiss Francs, cherie!",
      dineIn: false,
      items: [
        { id: "out_lv_monogram", name: "🧥 LOUIS VUITTON MONOGRAM CASHMERE TRENCH (+6 DEF)", price: 220, grantOutfit: "lv_monogram_coat", desc: "[BAHNHOFSTRASSE LUXURY] Espresso cashmere trench, gold hardware & scarf (+6 DEF, +10 MAX HP)!", stats: { defense: 6, maxHp: 10 } },
        { id: "out_gucci_emerald", name: "🤵 GUCCI MILANO EMERALD VELVET SUIT (+5 AGI / +5 PUNCH)", price: 240, grantOutfit: "gucci_emerald_suit", desc: "[BAHNHOFSTRASSE LUXURY] Emerald tailored suit, red-gold web trim & designer shades!", stats: { agility: 5, punch: 5 } },
        { id: "out_chanel_tweed", name: "🤍 CHANEL PARIS IVORY BOUCLÉ JACKET (+6 WILL / +12 MAX MP)", price: 250, grantOutfit: "chanel_tweed", desc: "[BAHNHOFSTRASSE LUXURY] Ivory bouclé jacket with onyx trim & gold buttons!", stats: { will: 6, maxMp: 12 } },
        { id: "out_prada_rossa", name: "🕶️ PRADA LINEA ROSSA TECH JACKET (+6 AGI / +4 DEF)", price: 210, grantOutfit: "prada_nylon_tech", desc: "[BAHNHOFSTRASSE LUXURY] Matte obsidian technical jacket with crimson chest stripe & visor!", stats: { agility: 6, defense: 4 } },
        { id: "out_moncler_alpine", name: "🏔️ MONCLER SWISS ALPINE DOWN PUFFER (+7 DEF / +12 MAX HP)", price: 230, grantOutfit: "moncler_alpine", desc: "[ALPINE LUXURY] Glossy crimson-navy down puffer built for Bahnhofstrasse & Zermatt!", stats: { defense: 7, maxHp: 12 } },
        { id: "out_hermes_camel", name: "🧣 HERMÈS CAMEL COAT & ORANGE SILK SCARF (+5 WILL / +5 DEF)", price: 260, grantOutfit: "hermes_equestrian", desc: "[BAHNHOFSTRASSE LUXURY] Warm camel cashmere coat with signature Hermès orange scarf!", stats: { will: 5, defense: 5 } },
        { id: "out_zegna_tux", name: "🎩 ERMENEGILDO ZEGNA PARADEPLATZ TUXEDO (+6 PUNCH / +6 KICK)", price: 280, grantOutfit: "zegna_bespoke", desc: "[BESPOKE] Savile/Zürich charcoal evening tuxedo with crisp white collar & gold lapel!", stats: { punch: 6, kick: 6, defense: 4 } },
        { id: "out_burberry_check", name: "🧥 BURBERRY HERITAGE HONEY TRENCH (+5 DEF / +5 AGI)", price: 215, grantOutfit: "burberry_trench", desc: "[HERITAGE] Warm honey gabardine trench coat with iconic tartan scarf collar!", stats: { defense: 5, agility: 5 } },
        { id: "out_aloha_resort", name: "🌺 WAIKIKI ALOHA SILK RESORT SHIRT (+5 AGI / +5 WILL)", price: 85, grantOutfit: "street_aloha_resort", desc: "[RESORT] Coral-turquoise silk vacation shirt & gold aviators for beach & diving!", stats: { agility: 5, will: 5 } },
        { id: "out_default_reset", name: "🔄 DEFAULT HERO OUTFIT (FREE WARDROBE RESET)", price: 0, grantOutfit: "__default__", desc: "Switch back to your character's original signature attire anytime for free!" }
      ]
    },

    bahnhof_joaillerie: {
      id: "bahnhof_joaillerie",
      country: "CH",
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi wohl! Willkommen bei Maison Aurum Haute Joaillerie am Paradeplatz!",
      name: "MAISON AURUM & BEYER • HAUTE JOAILLERIE (BAHNHOFSTRASSE 18)",
      theme: "luxury",
      luxuryKind: "jewelry",
      wallColor: "#131c31",
      floorColor: "#dcd3c4",
      accentColor: "#fde047",
      keeperName: "HERR DIREKTOR BEYER",
      keeperHair: "#cbd5e1",
      keeperApron: "#1e293b",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to Maison Aurum Haute Joaillerie! Rare Zürich diamonds, sapphires & heirloom gold empower your Hero Skills!",
      buyQuote: "Exquisite choice — wrapped in velvet with a Swiss vault certificate!",
      poorQuote: "Fine diamonds require more CHF from the streets of Zürich!",
      dineIn: true,
      items: [
        { id: "jewel_sapphire_ring", name: "💍 ZÜRICHSEE SAPPHIRE SIGNET RING (FULL MP, +18 MAX MP, +6 WILL!)", price: 190, desc: "[HAUTE JOAILLERIE] Deep alpine sapphire! FULL MP, +18 MAX MP & +6 WILLPOWER!", stats: { mp: 999, maxMp: 18, will: 6 } },
        { id: "jewel_edelweiss_brooch", name: "💎 EDELWEISS DIAMOND BROOCH (+8 PUNCH, +6 WEAPON, +4 WILL!)", price: 260, desc: "[HAUTE JOAILLERIE] Platinum & VVS diamond star! +8 PUNCH, +6 WEAPON & +4 WILL!", stats: { punch: 8, weapon: 6, will: 4 } },
        { id: "jewel_gold_cufflinks", name: "✨ 18K PARADEPLATZ BULLION CUFFLINKS (+6 DEF, +6 AGI, +12 MAX HP!)", price: 220, desc: "[HAUTE JOAILLERIE] Minted Swiss 999.9 gold! +6 DEF, +6 AGI & +12 MAX HP!", stats: { maxHp: 12, hp: 120, defense: 6, agility: 6 } },
        { id: "jewel_velvet_truffles", name: "🎁 GOLD-LEAF PRALINÉ VELVET COFFRET (TAKEAWAY +90 HP / +100 MP)", price: 18, takeaway: true, desc: "[TAKEAWAY LUXURY] Press [U] anytime (+90 HP & +100 MP)!", stats: { hp: 90, mp: 100, will: 3 } }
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
      poorQuote: "Need a few more dollars!",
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
    },

    // ==================== SF BAY AREA & SILICON VALLEY SHOPS, AI LABS, BIG TECH & a16z VENTURE SALON! ====================
    sv_sf_ferry_bldg: {
      id: "sv_sf_ferry_bldg",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to the San Francisco Presidio & Ferry Building! Grab fresh sourdough chowder before crossing the Golden Gate Bridge!",
      name: "SF PRESIDIO & GOLDEN GATE MARKET",
      theme: "pastry",
      wallColor: "#1e3a8a",
      floorColor: "#78716c",
      accentColor: "#f97316",
      keeperName: "BARISTA CLAIRE",
      keeperHair: "#b45309",
      keeperApron: "#0284c7",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to SF Presidio & Fort Point! Walk or drive NORTH across the Golden Gate Bridge to Marin & Sausalito!",
      buyQuote: "Fresh off the Golden Gate waterfront! Enjoy San Francisco!",
      poorQuote: "Need a few more USD!",
      dineIn: true,
      items: [
        { id: "sf_chowder", name: "❤️💙 BOUDIN SOURDOUGH CLAM CHOWDER & ESPRESSO (FULL HP & MP!)", price: 14, desc: "FULL HP & FULL MP, +10 MAX HP, +4 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 10, strength: 4 } },
        { id: "sf_pour_over", name: "☕ BLUE BOTTLE POUR-OVER & CRUFFIN (TAKEAWAY +85 HP / +95 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY] Press [U] anytime (+85 HP & +95 MP)!", stats: { hp: 85, mp: 95, agility: 2 } },
        { id: "sf_bay_hydro", name: "🌊 GOLDEN GATE HYDROFLY JET-BOARD (+SWIM & FLY BAY!)", price: 95, grantHydrofly: true, desc: "Fly & swim across San Francisco Bay, Lake Zürich & harbors [H]!", stats: { agility: 5, defense: 3 } }
      ]
    },

    marin_sausalito_cafe: {
      id: "marin_sausalito_cafe",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Sausalito and the Marin Headlands! Enjoy views across the Golden Gate Strait to San Francisco!",
      name: "SAUSALITO WATERFRONT CAFÉ & MUIR WOODS OUTFITTER",
      theme: "pastry",
      wallColor: "#134e4a",
      floorColor: "#785338",
      accentColor: "#f97316",
      keeperName: "SKIPPER NATHAN",
      keeperHair: "#451a03",
      keeperApron: "#0f766e",
      keeperShirt: "#fef08a",
      greeting: "Welcome to Marin County! Drive SOUTH across the Golden Gate Bridge to SF, or EAST over the Richmond-San Rafael Bridge to Berkeley!",
      buyQuote: "Smooth sailing across Richardson Bay!",
      poorQuote: "Need a few more USD!",
      dineIn: true,
      items: [
        { id: "marin_crab_roll", name: "❤️💙 DUNGENESS CRAB ROLL & BAY CHOWDER (FULL HP & MP!)", price: 18, desc: "FULL HP & FULL MP, +12 MAX HP, +4 AGILITY", stats: { hp: 999, mp: 999, maxHp: 12, agility: 4 } },
        { id: "marin_redwood_flask", name: "🌲 MUIR WOODS COLD BREW & TRAIL MIX (TAKEAWAY +95 HP / +95 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY] Press [U] anytime (+95 HP & +95 MP)!", stats: { hp: 95, mp: 95 } }
      ]
    },

    berkeley_telegraph_books: {
      id: "berkeley_telegraph_books",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Go Bears! Welcome to UC Berkeley and Telegraph Avenue!",
      name: "UC BERKELEY • TELEGRAPH AVE BOOKS & CHEZ PANISSE CAFÉ",
      theme: "books",
      wallColor: "#1e3a8a",
      floorColor: "#785338",
      accentColor: "#facc15",
      keeperName: "PROF. GOLDEN BEAR",
      keeperHair: "#78350f",
      keeperApron: "#1d4ed8",
      keeperShirt: "#fef08a",
      greeting: "Welcome to UC Berkeley under the 307-foot Sather Tower Campanile! Study quantum computing or grab Berkeley Bowl fuel!",
      buyQuote: "Fiat Lux! Go Bears!",
      poorQuote: "Need a few more USD!",
      dineIn: true,
      items: [
        { id: "berkeley_algo_train", name: "🎓 UC BERKELEY EECS & NOBEL SEMINAR (+1 SKILL LV!)", price: 28, trainingId: "berkeley_eecs_seminar", grantLevels: 1, desc: "+1 SKILL LEVEL! +14 MAX HP, +16 MAX MP, +5 WILL, +4 STRENGTH!", stats: { hp: 999, mp: 999, maxHp: 14, maxMp: 16, will: 5, strength: 4 } },
        { id: "berkeley_bowl_feast", name: "❤️💙 BERKELEY BOWL ORGANIC FEAST & MATCHA (FULL HP & MP!)", price: 15, desc: "FULL HP & FULL MP, +10 MAX MP, +4 WILL", stats: { hp: 999, mp: 999, maxMp: 10, will: 4 } },
        { id: "berkeley_boba", name: "🧋 TELEGRAPH AVE BOBA TEA (TAKEAWAY +90 HP / +100 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY] Press [U] anytime (+90 HP & +100 MP)!", stats: { hp: 90, mp: 100 } }
      ]
    },

    oakland_fox_plaza: {
      id: "oakland_fox_plaza",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Downtown Oakland and Lake Merritt! Cross the I-80 Bay Bridge straight into San Francisco!",
      name: "OAKLAND FOX THEATER & LAKE MERRITT ROASTERY",
      theme: "cafe",
      wallColor: "#1e293b",
      floorColor: "#57534e",
      accentColor: "#f59e0b",
      keeperName: "CHEF MARCUS",
      keeperHair: "#0f172a",
      keeperApron: "#b45309",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to The Town! Drive WEST over the I-80 Bay Bridge & Treasure Island to SF, or ride BART across the Transbay Tube!",
      buyQuote: "Oakland strong! Enjoy Lake Merritt!",
      poorQuote: "Need a few more USD!",
      dineIn: true,
      items: [
        { id: "oakland_bbq_plate", name: "❤️💙 OAKLAND SMOKED BRISKET & CORNBREAD (FULL HP & MP!)", price: 16, desc: "FULL HP & FULL MP, +12 MAX HP, +5 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 12, strength: 5 } },
        { id: "oakland_roast", name: "☕ RED BAY COFFEE FLASK (TAKEAWAY +90 HP / +95 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY] Press [U] anytime (+90 HP & +95 MP)!", stats: { hp: 90, mp: 95 } }
      ]
    },

    oak_terminal_lounge: {
      id: "oak_terminal_lounge",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Oakland International Airport! Direct BART connector to Downtown Oakland and San Francisco!",
      name: "OAKLAND INT'L AIRPORT (OAK) • TERMINAL 2 LOUNGE",
      theme: "cafe",
      wallColor: "#0c4a6e",
      floorColor: "#94a3b8",
      accentColor: "#38bdf8",
      keeperName: "CAPTAIN MAYA",
      keeperHair: "#1c1917",
      keeperApron: "#0369a1",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to OAK Airport! Board flights or hop on the BART Oakland Airport Connector & I-880 East Bay corridor!",
      buyQuote: "Cleared for takeoff on Runway 12/30!",
      poorQuote: "Need a few more USD!",
      dineIn: true,
      items: [
        { id: "oak_pilot_meal", name: "❤️💙 EAST BAY AVIATOR CLUB PLATE (FULL HP & MP!)", price: 16, desc: "FULL HP & FULL MP, +10 MAX HP, +4 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 10, defense: 4 } },
        { id: "oak_flight_coffee", name: "☕ GATE 24 ESPRESSO PACK (TAKEAWAY +85 HP / +90 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] Press [U] anytime (+85 HP & +90 MP)!", stats: { hp: 85, mp: 90 } }
      ]
    },

    // === THE GREAT WALL OF CHINA (万里长城 八达岭/慕田峪) & YANGTZE RIVER DELTA (杭州/宁波/沪杭甬高铁) SHOPS ===
    great_wall_pavilion: {
      id: "great_wall_pavilion",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "不到长城非好汉！欢迎来到八达岭与慕田峪长城烽火茶楼！",
      name: "GREAT WALL HEROES' PEAK TEA & JADE PAVILION (万里长城好汉茶坊)",
      theme: "luxury",
      wallColor: "#57534e",
      floorColor: "#e7e5e4",
      accentColor: "#dc2626",
      keeperName: "MASTER QI (戚家军茶阁)",
      keeperHair: "#111827",
      keeperApron: "#b91c1c",
      keeperShirt: "#fef3c7",
      greeting: "不到长城非好汉! Rest between Ming watchtower battles along Badaling & Mutianyu battlements — Iron Wushu Scrolls & Yanshan Tea!",
      buyQuote: "长城好汉威震燕山! Ming battlement power surged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "gw_heroes_feast", name: "🏯 BADALING HEROES' PEAK IMPERIAL ROAST SET (好汉坡御膳 • FULL!)", price: 24, desc: "FULL HP & FULL MP, +12 MAX HP, +7 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 12, strength: 7 } },
        { id: "gw_ming_scroll", name: "⚔️ MING WATCHTOWER IRON FIST CODEX (+1 SKILL LEVEL!)", price: 64, trainingId: "cn_great_wall_hero", grantLevels: 1, desc: "+1 SKILL LEVEL! +8 PUNCH, +6 DEFENSE", stats: { hp: 999, punch: 8, defense: 6 } },
        { id: "gw_yanshan_tea", name: "🍵 YANSHAN BEACON HOT GINGER TEA (+80 HP / +95 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] Press [U] anytime (+80 HP & +95 MP)!", stats: { hp: 80, mp: 95 } }
      ]
    },

    hz_alibaba_campus: {
      id: "hz_alibaba_campus",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到杭州未来科技城阿里巴巴全球总部西溪园区与亲橙里！",
      name: "ALIBABA XIXI CAMPUS • QINCHENGLI & ANT SPACE (阿里巴巴淘宝城 • 亲橙里)",
      theme: "tech",
      wallColor: "#7c2d12",
      floorColor: "#fff7ed",
      accentColor: "#f97316",
      keeperName: "ENGINEER MA (阿里西溪园区)",
      keeperHair: "#111827",
      keeperApron: "#ea580c",
      keeperShirt: "#ffffff",
      greeting: "文一西路969号阿里巴巴全球总部 & 蚂蚁集团! Grab Qwen AI Espresso, Taobao Orange Bento & Cloud-Scale Combat Boosts!",
      buyQuote: "让天下没有难打的架! Alibaba Cloud + Qwen turbo online!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hz_ali_bento", name: "🧡 ALIBABA XIXI CANTEEN DOUBLE-11 FEAST (西溪食堂全席 • FULL!)", price: 20, desc: "FULL HP & FULL MP, +10 MAX HP, +6 AGILITY", stats: { hp: 999, mp: 999, maxHp: 10, agility: 6 } },
        { id: "hz_qwen_codex", name: "🤖 QWEN CLOUD & ANT MATRIX ARCHITECTURE (+1 SKILL LEVEL!)", price: 62, trainingId: "hz_alibaba_qwen", grantLevels: 1, desc: "+1 SKILL LEVEL! +8 WILL, +6 MAX MP", stats: { hp: 999, will: 8, maxMp: 6 } },
        { id: "hz_orange_brew", name: "🍊 TAOBAO CITY ORANGE COLD BREW (+70 HP / +95 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +70 HP & +95 MP [U]", stats: { hp: 70, mp: 95 } }
      ]
    },

    hz_deepseek_wulin: {
      id: "hz_deepseek_wulin",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到杭州武林商圈、深度求索DeepSeek汇金国际总部与杭州大厦！",
      name: "DEEPSEEK HQ (汇金国际) & WULIN HANGZHOU TOWER (深度求索 • 武林商圈)",
      theme: "tech",
      wallColor: "#0f172a",
      floorColor: "#eff6ff",
      accentColor: "#2563eb",
      keeperName: "RESEARCHER LIANG (深度求索)",
      keeperHair: "#111827",
      keeperApron: "#1d4ed8",
      keeperShirt: "#ffffff",
      greeting: "环城北路169号汇金国际 DeepSeek 总部 & 武林杭州大厦/杭州中心/银泰! Ultra-efficient MoE Reasoning Boosts at 1/10th compute cost!",
      buyQuote: "DeepSeek-R1 深度思考激活! Chain-of-thought precision maxed!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hz_ds_reasoning_set", name: "🐋 DEEPSEEK-R1 WULIN EXECUTIVE DINNER (武林汇金特餐 • FULL!)", price: 22, desc: "FULL HP & FULL MP, +12 MAX MP, +7 WILL", stats: { hp: 999, mp: 999, maxMp: 12, will: 7 } },
        { id: "hz_ds_moe_scroll", name: "🧠 DEEPSEEK MOE + RL REASONING WEIGHTS (+1 SKILL LEVEL!)", price: 64, trainingId: "hz_deepseek_r1", grantLevels: 1, desc: "+1 SKILL LEVEL! +9 WILL, +6 AGILITY", stats: { hp: 999, will: 9, agility: 6 } },
        { id: "hz_ds_whale_latte", name: "☕ DEEPSEEK BLUE-WHALE DOUBLE ESPRESSO (+70 HP / +100 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +70 HP & +100 MP [U]", stats: { hp: 70, mp: 100 } }
      ]
    },

    hz_netease_binjiang: {
      id: "hz_netease_binjiang",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到杭州滨江网易总部、宇树科技与大莲花奥体中心！",
      name: "NETEASE BINJIANG HQ (网易) • UNITREE & BIG LOTUS (滨江高新)",
      theme: "tech",
      wallColor: "#7f1d1d",
      floorColor: "#fef2f2",
      accentColor: "#dc2626",
      keeperName: "PRODUCER DING (网易滨江)",
      keeperHair: "#111827",
      keeperApron: "#b91c1c",
      keeperShirt: "#ffffff",
      greeting: "网商路网易滨江园区、宇树科技人形机器人 & 杭州大莲花奥体! Famous NetEase Gourmet Canteen + Yanxuan & Robotics Gear!",
      buyQuote: "网易猪场食堂顶级补给! Binjiang tech-park vigor full!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hz_netease_canteen", name: "🎮 NETEASE HQ BLACK-PORK GOURMET CANTEEN FEAST (网易食堂 • FULL!)", price: 21, desc: "FULL HP & FULL MP, +11 MAX HP, +6 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 11, strength: 6 } },
        { id: "hz_unitree_servo", name: "🤖 UNITREE HUMANOID ROBOTICS KICK SERVO (+1 SKILL LEVEL!)", price: 62, trainingId: "hz_netease_unitree", grantLevels: 1, desc: "+1 SKILL LEVEL! +8 KICK, +6 AGILITY", stats: { hp: 999, kick: 8, agility: 6 } },
        { id: "hz_netease_music_tea", name: "🎵 CLOUD MUSIC OSMANTHUS MILK TEA (+65 HP / +95 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    hz_westlake_in77: {
      id: "hz_westlake_in77",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欲把西湖比西子！欢迎光临西湖湖滨银泰in77、楼外楼与浙江大学！",
      name: "WEST LAKE LOUWAILOU & HUBIN YINTAI IN77 (西湖 • 湖滨银泰in77)",
      theme: "luxury",
      wallColor: "#065f46",
      floorColor: "#ecfdf5",
      accentColor: "#10b981",
      keeperName: "TEA MASTER SU (西湖龙井)",
      keeperHair: "#1c1917",
      keeperApron: "#047857",
      keeperShirt: "#fef9c3",
      greeting: "西湖十景雷峰塔、断桥残雪、湖滨银泰 in77 & 浙江大学 / 游戏科学! Pre-Qingming West Lake Longjing Tea & Dongpo Pork!",
      buyQuote: "明前西湖龙井清气贯顶! West Lake serenity restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hz_dongpo_feast", name: "🏮 WEST LAKE DONGPO PORK & VINEGAR FISH BANQUET (西湖楼外楼 • FULL!)", price: 24, desc: "FULL HP & FULL MP, +11 MAX HP, +6 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 11, defense: 6 } },
        { id: "hz_wukong_staff", name: "🐒 GAME SCIENCE BLACK-MYTH WUKONG SCROLL (+1 SKILL LEVEL!)", price: 64, trainingId: "hz_westlake_wukong", grantLevels: 1, desc: "+1 SKILL LEVEL! +8 PUNCH, +6 KICK", stats: { hp: 999, punch: 8, kick: 6 } },
        { id: "hz_longjing_tea", name: "🍵 PRE-QINGMING WEST LAKE LONGJING TEA (明前龙井 +70 HP/+100 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +70 HP & +100 MP [U]", stats: { hp: 70, mp: 100 } }
      ]
    },

    hz_qianjiang_mixc: {
      id: "hz_qianjiang_mixc",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到钱江新城CBD杭州万象城与来福士双子塔！",
      name: "HANGZHOU MIXC & RAFFLES CITY CBD (杭州万象城 • 来福士 • 日月同辉)",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#fefce8",
      accentColor: "#eab308",
      keeperName: "CONCIERGE CHEN (钱江新城)",
      keeperHair: "#111827",
      keeperApron: "#ca8a04",
      keeperShirt: "#ffffff",
      greeting: "钱塘江畔日月同辉 • 杭州万象城 MixC & 来福士双子塔! Luxury flagship dining & panoramic Qiantang River skyline lounge!",
      buyQuote: "钱江潮涌动能满载! Qianjiang CBD boost active!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hz_mixc_tasting", name: "🏙️ MIXC & RAFFLES TWIN-TOWER CHEF'S TASTING (万象城江景宴 • FULL!)", price: 26, desc: "FULL HP & FULL MP, +10 MAX HP, +10 MAX MP", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 10 } },
        { id: "hz_tidal_manual", name: "🌊 QIANTANG RIVER TIDAL WAVE PALM ART (+1 SKILL LEVEL!)", price: 62, trainingId: "hz_qianjiang_tide", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 STRENGTH, +7 WILL", stats: { hp: 999, strength: 7, will: 7 } },
        { id: "hz_mixc_osmanthus", name: "🌼 HANGZHOU GOLDEN OSMANTHUS OOLONG (+65 HP / +95 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    hz_hsr_east_plaza: {
      id: "hz_hsr_east_plaza",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎抵达沪杭高铁枢纽杭州东站、嘉兴南与桐乡乌镇廊！",
      name: "SHANGHAI–HANGZHOU HSR GALLERY • HANGZHOU EAST (沪杭高铁 • 杭州东站)",
      theme: "luxury",
      wallColor: "#1e293b",
      floorColor: "#f1f5f9",
      accentColor: "#0284c7",
      keeperName: "STATIONMASTER ZHOU (沪杭高铁)",
      keeperHair: "#111827",
      keeperApron: "#0369a1",
      keeperShirt: "#ffffff",
      greeting: "沪杭高铁 350 km/h 黄金走廊 (上海虹桥↔松江↔金山北↔嘉善南↔嘉兴南↔桐乡↔海宁西↔临平南↔杭州东)! Authentic Jiaxing Zongzi & Pianist Tea!",
      buyQuote: "复兴号全速前进! 350 km/h HSR momentum engaged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hz_jiaxing_zongzi", name: "🍙 WUFANGZHAI JIAXING PORK ZONGZI & PIAN'ER CHUAN (五芳斋 • FULL!)", price: 18, desc: "FULL HP & FULL MP, +9 MAX HP, +6 AGILITY", stats: { hp: 999, mp: 999, maxHp: 9, agility: 6 } },
        { id: "hz_hsr_pass", name: "🚄 HU-HANG 350 KM/H FUXING SPEED DRILL (+1 SKILL LEVEL!)", price: 58, trainingId: "hz_huhang_hsr", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 AGILITY, +6 PUNCH", stats: { hp: 999, agility: 7, punch: 6 } },
        { id: "hz_wuzhen_tea", name: "🍵 WUZHEN CHRYSANTHEMUM HONEY TEA (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    hz_hgh_dutyfree: {
      id: "hz_hgh_dutyfree",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到杭州萧山国际机场T4荷花航站楼免税大厅！",
      name: "HANGZHOU XIAOSHAN INT'L AIRPORT (HGH • T4 LOTUS DUTY FREE)",
      theme: "luxury",
      wallColor: "#0c4a6e",
      floorColor: "#f0f9ff",
      accentColor: "#0ea5e9",
      keeperName: "CAPTAIN LIN (杭州萧山 HGH)",
      keeperHair: "#111827",
      keeperApron: "#0284c7",
      keeperShirt: "#ffffff",
      greeting: "杭州萧山国际机场 HGH T4 荷花绽放航站楼! Connected to Hangzhou Airport Express Line 19, Line 1, Line 7 & Line 8!",
      buyQuote: "萧山启航一路顺风! HGH T4 VIP boost ready!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hgh_vip_buffet", name: "✈️ HGH T4 LOTUS SKY LOUNGE BUFFET (FULL HP & MP!)", price: 20, desc: "FULL HP & FULL MP, +10 MAX HP, +10 MAX MP", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 10 } },
        { id: "hgh_silk_tea", name: "🎁 WEST LAKE SILK & LONGJING GIFT FLASK (+70 HP / +95 MP)", price: 8, takeaway: true, desc: "[TAKEAWAY] +70 HP & +95 MP [U]", stats: { hp: 70, mp: 95 } }
      ]
    },

    nb_tianyi_oldbund: {
      id: "nb_tianyi_oldbund",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "书藏古今，港通天下！欢迎光临宁波天一广场、老外滩与天一阁！",
      name: "NINGBO TIANYI SQUARE • OLD BUND 1844 & TIANYI PAVILION (天一广场 • 老外滩)",
      theme: "luxury",
      wallColor: "#78350f",
      floorColor: "#fffbeb",
      accentColor: "#d97706",
      keeperName: "CHEF WANG (缸鸭狗汤圆)",
      keeperHair: "#1c1917",
      keeperApron: "#92400e",
      keeperShirt: "#fef9c3",
      greeting: "三江口宁波老外滩 (1844年开埠)、天一广场和义大道 & 亚洲最古藏书楼天一阁! Famous Ningbo Black-Sesame Tangyuan & Yellow Croaker!",
      buyQuote: "地道宁波味! Sanjiangkou heritage vigor restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "nb_tangyuan_feast", name: "🥣 GANGYAGOU BLACK-SESAME TANGYUAN & YELLOW CROAKER (宁波汤圆大黄鱼 • FULL!)", price: 20, desc: "FULL HP & FULL MP, +11 MAX HP, +6 WILL", stats: { hp: 999, mp: 999, maxHp: 11, will: 6 } },
        { id: "nb_tianyi_scroll", name: "📚 TIANYI PAVILION 1561 ANCIENT MARTIAL CODEX (+1 SKILL LEVEL!)", price: 62, trainingId: "nb_tianyi_pavilion", grantLevels: 1, desc: "+1 SKILL LEVEL! +8 WILL, +6 DEFENSE", stats: { hp: 999, will: 8, defense: 6 } },
        { id: "nb_osmanthus_tangyuan", name: "🍡 SWEET OSMANTHUS TANGYUAN CUP (+70 HP / +95 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +70 HP & +95 MP [U]", stats: { hp: 70, mp: 95 } }
      ]
    },

    nb_east_hankyu: {
      id: "nb_east_hankyu",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到宁波东部新城CBD、宁波阪急百货与409米宁波中心大厦！",
      name: "NINGBO HANKYU & EAST NEW TOWN 409M CBD (宁波阪急百货 • 东部新城)",
      theme: "luxury",
      wallColor: "#1e1b4b",
      floorColor: "#f8fafc",
      accentColor: "#7c3aed",
      keeperName: "CONCIERGE XU (宁波阪急)",
      keeperHair: "#111827",
      keeperApron: "#4c1d95",
      keeperShirt: "#ffffff",
      greeting: "东部新城409米浙江第一高楼宁波中心、全国唯一宁波阪急百货 HANKYU & 宁波万象城! Connected to Metro Lines 1, 5, 6 & 7!",
      buyQuote: "东部新城摩天能量满格! Ningbo CBD luxury boost active!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "nb_hankyu_feast", name: "🏬 NINGBO HANKYU CELEBRATION HARBOR COURSE (阪急奢享餐 • FULL!)", price: 24, desc: "FULL HP & FULL MP, +10 MAX HP, +10 MAX MP", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 10 } },
        { id: "nb_409_tower_drill", name: "🏙️ NINGBO CENTER 409M SKY-PEAK TRAINING (+1 SKILL LEVEL!)", price: 62, trainingId: "nb_east_cbd_409", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 PUNCH, +7 AGILITY", stats: { hp: 999, punch: 7, agility: 7 } },
        { id: "nb_hankyu_matcha", name: "🍵 HANKYU ARTISAN UJI & SIMING TEA LATTE (+65 HP / +95 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    nb_yinzhou_lake: {
      id: "nb_yinzhou_lake",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到鄞州南部商务区、印象城与东钱湖风景名胜区！",
      name: "YINZHOU INCITY • WANG SHU MUSEUM & DONGQIAN LAKE (鄞州印象城 • 东钱湖)",
      theme: "cafe",
      wallColor: "#14532d",
      floorColor: "#f0fdf4",
      accentColor: "#16a34a",
      keeperName: "CURATOR SHEN (东钱湖)",
      keeperHair: "#1c1917",
      keeperApron: "#15803d",
      keeperShirt: "#ffffff",
      greeting: "鄞州南部商务区、普利兹克奖王澍宁波博物馆 & 浙江第一大天然淡水湖东钱湖! Metro Lines 3, 4, 5, 7, 8 & 12 Xiangshan Cross-Sea Line!",
      buyQuote: "东钱湖清风助力! Dongqian Lake stamina restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "nb_lake_fish", name: "🐟 DONGQIAN LAKE CARP & LAKE-SHRIMP FEAST (东钱湖四宝 • FULL!)", price: 19, desc: "FULL HP & FULL MP, +10 MAX HP, +6 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 10, defense: 6 } },
        { id: "nb_xiangshan_tea", name: "🧋 XIANGSHAN SEA-BREEZE CITRUS TEA (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },
    sh_gubei_takashimaya: {
      id: "sh_gubei_takashimaya",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到古北黄金城道与高岛屋精品百货！",
      name: "GUBEI TAKASHIMAYA & GOLDEN ST PAVILION (古北高岛屋 • 黄金城道)",
      theme: "luxury",
      wallColor: "#292524",
      floorColor: "#fef3c7",
      accentColor: "#ca8a04",
      keeperName: "MANAGER TAKAHASHI (古北)",
      keeperHair: "#1c1917",
      keeperApron: "#b45309",
      keeperShirt: "#ffffff",
      greeting: "古北国际社区、高岛屋百货 & 黄金城道银杏步行街! Artisanal bakery & Kyoto matcha lounge!",
      buyQuote: "品质之选! Refined stamina boost!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "sh_gubei_wagyu", name: "🥩 GUBEI WAGYU BENTO & MATCHA SET (古北和牛便当 • FULL!)", price: 24, desc: "FULL HP & FULL MP, +7 POWER, +6 MAX HP", stats: { hp: 999, mp: 999, power: 7, maxHp: 6 } },
        { id: "sh_gubei_latte", name: "🍵 GOLDEN ST GINKGO MATCHA LATTE (+75 HP / +90 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +75 HP & +90 MP [U]", stats: { hp: 75, mp: 90 } }
      ]
    },
    sh_qibao_tangyuan: {
      id: "sh_qibao_tangyuan",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临七宝老街千年古镇汤圆坊！",
      name: "QIBAO ANCIENT STREET TANGYUAN HALL (七宝老街汤圆 • 白切羊肉)",
      theme: "cafe",
      wallColor: "#1c1917",
      floorColor: "#fef3c7",
      accentColor: "#0f766e",
      keeperName: "AUNTIE ZHOU (七宝老街)",
      keeperHair: "#374151",
      keeperApron: "#0f766e",
      keeperShirt: "#ffffff",
      greeting: "蒲汇塘古桥畔百年七宝老街! Hand-rolled sesame tangyuan & braised Chongming lamb!",
      buyQuote: "热腾腾的七宝汤圆来啦! Warm Jiangnan vigor!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "sh_qibao_lamb", name: "🍲 QIBAO BRAISED LAMB & TANGYUAN FEAST (七宝白切羊肉 • FULL!)", price: 16, desc: "FULL HP & FULL MP, +8 MAX HP, +5 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 8, defense: 5 } },
        { id: "sh_qibao_cake", name: "🥮 BEGONIA CARAMEL CAKE (七宝海棠糕 +65 HP / +80 MP)", price: 5, takeaway: true, desc: "[TAKEAWAY] +65 HP & +80 MP [U]", stats: { hp: 65, mp: 80 } }
      ]
    },
    sh_century_park_cafe: {
      id: "sh_century_park_cafe",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到浦东世纪公园镜天湖与碧云联洋社区！",
      name: "CENTURY PARK & BIYUN LAKESIDE PAVILION (世纪公园 • 联洋碧云)",
      theme: "cafe",
      wallColor: "#14532d",
      floorColor: "#f0fdf4",
      accentColor: "#15803d",
      keeperName: "BARISTA LIN (世纪公园)",
      keeperHair: "#1e293b",
      keeperApron: "#15803d",
      keeperShirt: "#ffffff",
      greeting: "上海图书馆东馆、浦东碧云国际社区与世纪公园绿肺! Fresh cold-brew & runner's recovery bowls!",
      buyQuote: "活力满满! Parkside energy restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "sh_cp_brunch", name: "🥗 BIYUN GARDEN BRUNCH & ESPRESSO (碧云花园早午餐 • FULL!)", price: 20, desc: "FULL HP & FULL MP, +6 SPEED, +6 DEFENSE", stats: { hp: 999, mp: 999, speed: 6, defense: 6 } },
        { id: "sh_cp_coldbrew", name: "☕ PUDONG LIBRARY COLD BREW (+70 HP / +95 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +70 HP & +95 MP [U]", stats: { hp: 70, mp: 95 } }
      ]
    },
    sh_chuansha_plaza: {
      id: "sh_chuansha_plaza",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到浦东川沙古城墙与唐镇科创广场！",
      name: "CHUANSHA HISTORIC TOWN & TANGZHEN HUB (川沙古城 • 百联广场)",
      theme: "cafe",
      wallColor: "#1e293b",
      floorColor: "#f8fafc",
      accentColor: "#0f766e",
      keeperName: "MASTER WU (川沙古城)",
      keeperHair: "#1c1917",
      keeperApron: "#0f766e",
      keeperShirt: "#ffffff",
      greeting: "明代川沙古城墙、浦东三黄鸡名菜与唐镇芯片港! Authentic Pudong heritage flavors!",
      buyQuote: "地道浦东本帮好味道! Strength boosted!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "sh_cs_chicken", name: "🍗 PUDONG SANHUANG CHICKEN BANQUET (浦东三黄鸡宴 • FULL!)", price: 17, desc: "FULL HP & FULL MP, +7 POWER, +6 MAX HP", stats: { hp: 999, mp: 999, power: 7, maxHp: 6 } },
        { id: "sh_cs_tabing", name: "🫓 CHUANSHA GOLDEN RICE CAKE (川沙老街塌饼 +60 HP / +85 MP)", price: 5, takeaway: true, desc: "[TAKEAWAY] +60 HP & +85 MP [U]", stats: { hp: 60, mp: 85 } }
      ]
    },
    sh_qiantan_skybridge: {
      id: "sh_qiantan_skybridge",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临前滩太古里悦目桥与茑屋书店！",
      name: "QIANTAN TAIKOO LI SKYBRIDGE GALLERY (前滩太古里 • 悦目桥)",
      theme: "luxury",
      wallColor: "#1c1917",
      floorColor: "#fafaf9",
      accentColor: "#b45309",
      keeperName: "CONCIERGE CHEN (前滩太古里)",
      keeperHair: "#0f172a",
      keeperApron: "#78350f",
      keeperShirt: "#ffffff",
      greeting: "前滩第二个陆家嘴! Rooftop Sky Loop running track, Tsutaya Books & Waldorf Astoria lounge!",
      buyQuote: "前滩格调拉满! Luxury stats upgraded!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "sh_qt_tasting", name: "🍽️ QIANTAN WALDORF CHEF'S TABLE (前滩华尔道夫臻宴 • FULL!)", price: 28, desc: "FULL HP & FULL MP, +8 POWER, +8 DEFENSE", stats: { hp: 999, mp: 999, power: 8, defense: 8 } },
        { id: "sh_qt_tea", name: "🫖 TSUTAYA ARTISAN OOLONG (+80 HP / +100 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +80 HP & +100 MP [U]", stats: { hp: 80, mp: 100 } }
      ]
    },
    hz_hubin_hefang_tea: {
      id: "hz_hubin_hefang_tea",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到杭州湖滨银泰与南宋御街河坊街！",
      name: "HUBIN IN77 & HEFANG IMPERIAL STREET (湖滨银泰 • 河坊街知味观)",
      theme: "cafe",
      wallColor: "#7f1d1d",
      floorColor: "#fef3c7",
      accentColor: "#dc2626",
      keeperName: "SHOPKEEPER SONG (河坊街)",
      keeperHair: "#1c1917",
      keeperApron: "#b91c1c",
      keeperShirt: "#ffffff",
      greeting: "南宋御街河坊街、胡庆余堂国药号与西湖东岸湖滨银泰 in77! Classic Hangzhou delicacies!",
      buyQuote: "西湖风雅，精神焕发! Song Dynasty vitality restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hz_hf_pork", name: "🍖 DONGPO BRAISED PORK & LOTUS ROOT (知味观东坡肉宴 • FULL!)", price: 18, desc: "FULL HP & FULL MP, +9 MAX HP, +6 POWER", stats: { hp: 999, mp: 999, maxHp: 9, power: 6 } },
        { id: "hz_hf_cake", name: "🍡 DINGSHENG OSMANTHUS RICE CAKE (定胜糕桂花茶 +70 HP / +85 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +70 HP & +85 MP [U]", stats: { hp: 70, mp: 85 } }
      ]
    },
    hz_olympic_lotus_mall: {
      id: "hz_olympic_lotus_mall",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到杭州奥体中心大莲花与钱江世纪城！",
      name: "HANGZHOU OLYMPIC 'BIG LOTUS' & H-GATE (杭州奥体大莲花 • 杭州之门)",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#f0f9ff",
      accentColor: "#0284c7",
      keeperName: "HOST ZHANG (奥体大莲花)",
      keeperHair: "#1e293b",
      keeperApron: "#0284c7",
      keeperShirt: "#ffffff",
      greeting: "杭州亚运会大莲花体育场、310m 杭州之门双子塔 & 杭州 SKP! Athlete recovery fuel!",
      buyQuote: "亚运级体能补给! Champion stamina maxed!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hz_ol_feast", name: "🏆 ASIAN GAMES CHAMPION STEAK SET (大莲花冠军能量餐 • FULL!)", price: 24, desc: "FULL HP & FULL MP, +9 POWER, +6 SPEED", stats: { hp: 999, mp: 999, power: 9, speed: 6 } },
        { id: "hz_ol_drink", name: "⚡ QIANJIANG ELECTROLYTE TONIC (+80 HP / +95 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +80 HP & +95 MP [U]", stats: { hp: 80, mp: 95 } }
      ]
    },
    nb_south_cbd_museum: {
      id: "nb_south_cbd_museum",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到宁波南部商务区与普利兹克奖宁波博物馆！",
      name: "NINGBO SOUTHERN CBD & WANG SHU MUSEUM (南部商务区 • 宁波博物馆)",
      theme: "cafe",
      wallColor: "#1e293b",
      floorColor: "#fefce8",
      accentColor: "#ca8a04",
      keeperName: "DOCENT ZHOU (宁波博物馆)",
      keeperHair: "#1c1917",
      keeperApron: "#ca8a04",
      keeperShirt: "#ffffff",
      greeting: "王澍瓦爿墙宁波博物馆、南部商务区水街与缸鸭狗百年汤圆! Authentic Ningbo craft & cuisine!",
      buyQuote: "百年宁波汤圆，元气满满! Ningbo stamina restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "nb_cbd_crab", name: "🦀 NINGBO RED-ROE CRAB & TANGYUAN (红膏炝蟹汤圆宴 • FULL!)", price: 21, desc: "FULL HP & FULL MP, +8 POWER, +7 DEFENSE", stats: { hp: 999, mp: 999, power: 8, defense: 7 } },
        { id: "nb_cbd_sesame", name: "🥣 GANGYAGOU BLACK SESAME TANGYUAN (+70 HP / +90 MP)", price: 5, takeaway: true, desc: "[TAKEAWAY] +70 HP & +90 MP [U]", stats: { hp: 70, mp: 90 } }
      ]
    },

    nb_beilun_port: {
      id: "nb_beilun_port",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "港通天下！欢迎来到世界第一大港宁波舟山港北仑港区！",
      name: "NINGBO-ZHOUSHAN PORT • BEILUN MARITIME HALL (宁波舟山港 • 世界第一大港)",
      theme: "luxury",
      wallColor: "#0c4a6e",
      floorColor: "#f1f5f9",
      accentColor: "#0284c7",
      keeperName: "HARBORMASTER YU (宁波舟山港)",
      keeperHair: "#111827",
      keeperApron: "#0369a1",
      keeperShirt: "#ffffff",
      greeting: "全球货物吞吐量第一大港 — 宁波舟山港北仑集装箱码头! Direct Metro Lines 1, 2 & 6 — Fresh East China Sea Crab & Deep-Water Stamina!",
      buyQuote: "港通天下巨轮启航! World #1 Port strength surged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "nb_red_crab", name: "🦀 EAST CHINA SEA RED-PASTE SWIMMING CRAB (红膏炝蟹宴 • FULL!)", price: 22, desc: "FULL HP & FULL MP, +12 MAX HP, +7 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 12, strength: 7 } },
        { id: "nb_port_anchor", name: "⚓ MARITIME SILK ROAD TITAN STRENGTH (+1 SKILL LEVEL!)", price: 60, trainingId: "nb_port_titan", grantLevels: 1, desc: "+1 SKILL LEVEL! +8 STRENGTH, +6 DEFENSE", stats: { hp: 999, strength: 8, defense: 6 } },
        { id: "nb_port_coffee", name: "☕ BEILUN HARBOR SALT-CARAMEL BREW (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    nb_ngb_dutyfree: {
      id: "nb_ngb_dutyfree",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到宁波栎社国际机场T2海贝航站楼！",
      name: "NINGBO LISHE INT'L AIRPORT (NGB • T2 SHELL TERMINAL LOUNGE)",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#e0f2fe",
      accentColor: "#38bdf8",
      keeperName: "CAPTAIN DONG (宁波栎社 NGB)",
      keeperHair: "#111827",
      keeperApron: "#0284c7",
      keeperShirt: "#ffffff",
      greeting: "宁波栎社国际机场 NGB T2 海贝航站楼! Connected directly to Ningbo Metro Lines 2, 5 & 8!",
      buyQuote: "宁波栎社顺利起飞! NGB Airport boost charged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "ngb_lounge_plate", name: "✈️ NGB T2 SEA-SHELL VIP LOUNGE FEAST (FULL HP & MP!)", price: 19, desc: "FULL HP & FULL MP, +10 MAX HP, +9 MAX MP", stats: { hp: 999, mp: 999, maxHp: 10, maxMp: 9 } },
        { id: "ngb_waxberry_drink", name: "🫐 CIXI & YUYAO YANGMEI WAXBERRY ELIXIR (+70 HP / +90 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +70 HP & +90 MP [U]", stats: { hp: 70, mp: 90 } }
      ]
    },

    nb_qianwan_fantawild: {
      id: "nb_qianwan_fantawild",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到宁波前湾新区与方特东方神画！跨越杭州湾大桥，畅游华夏五千年神话乐园！",
      name: "NINGBO FANTAWILD ORIENTAL HERITAGE • QIANWAN NEW AREA (前湾新区 • 宁波方特东方神画)",
      theme: "luxury",
      wallColor: "#7f1d1d",
      floorColor: "#fffbeb",
      accentColor: "#f59e0b",
      keeperName: "HOST LIN (方特东方神画)",
      keeperHair: "#1c1917",
      keeperApron: "#b91c1c",
      keeperShirt: "#fef08a",
      greeting: "宁波前湾新区天宝路188号 — 方特东方神画(神州塔/女娲补天/伴你飞翔)、杭州湾跨海大桥南桥头 & 吉利极氪汽车智造城!",
      buyQuote: "东方神画神话加持! Fantawild Oriental Heritage vigor max!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "qw_fantawild_feast", name: "🏮 ORIENTAL HERITAGE IMPERIAL PALACE FEAST (东方神画御膳 • FULL!)", price: 22, desc: "FULL HP & FULL MP, +12 MAX HP, +7 WILL", stats: { hp: 999, mp: 999, maxHp: 12, will: 7 } },
        { id: "qw_shenzhou_scroll", name: "🏯 SHENZHOU PAGODA MYTHIC HERO SCROLL (+1 SKILL LEVEL!)", price: 62, trainingId: "nb_qianwan_fantawild", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 STRENGTH, +7 WILL", stats: { hp: 999, strength: 7, will: 7 } },
        { id: "qw_bay_osmanthus_tea", name: "🧋 QIANWAN BAY OSMANTHUS SEA-SALT TEA (+70 HP / +95 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +70 HP & +95 MP [U]", stats: { hp: 70, mp: 95 } }
      ]
    },

    nb_hzw_wetland: {
      id: "nb_hzw_wetland",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎光临杭州湾国家湿地公园！漫步芦苇木栈道，登观鸟塔赏候鸟齐飞！",
      name: "HANGZHOU BAY NATIONAL WETLAND PARK • ECO PAVILION (杭州湾国家湿地公园 • 麋鹿岛茶轩)",
      theme: "cafe",
      wallColor: "#0f766e",
      floorColor: "#ecfdf5",
      accentColor: "#14b8a6",
      keeperName: "RANGER ZHOU (杭州湾湿地)",
      keeperHair: "#1e293b",
      keeperApron: "#0d9488",
      keeperShirt: "#f0fdfa",
      greeting: "杭州湾国家湿地公园 — 中国滨海湿地生态秘境! Wooden boardwalks over golden reed marshes, Migratory Bird Tower & Milu Deer Island!",
      buyQuote: "滨海湿地清风满怀! Wetland eco-serenity restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hzw_wetland_banquet", name: "🌿 WETLAND LOTUS & BAY-REED SEAFOOD BANQUET (湿地荷香宴 • FULL!)", price: 19, desc: "FULL HP & FULL MP, +11 MAX HP, +7 AGILITY", stats: { hp: 999, mp: 999, maxHp: 11, agility: 7 } },
        { id: "hzw_egret_tea", name: "🍵 MIGRATORY EGRET LOTUS-LEAF BREW (+70 HP / +95 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +70 HP & +95 MP [U]", stats: { hp: 70, mp: 95 } }
      ]
    },

    nb_cixi_waxberry: {
      id: "nb_cixi_waxberry",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到秘色青瓷与杨梅之乡——慈溪！胜陆高架贯通南北，尝一口鲜甜慈溪荸荠杨梅！",
      name: "CIXI AEGEAN PLAZA • YANGMEI & CELADON HALL (慈溪城区 • 胜陆高架 • 杨梅青瓷坊)",
      theme: "luxury",
      wallColor: "#1e3a8a",
      floorColor: "#f8fafc",
      accentColor: "#7c3aed",
      keeperName: "MASTER CHEN (慈溪青瓷杨梅)",
      keeperHair: "#111827",
      keeperApron: "#6d28d9",
      keeperShirt: "#ffffff",
      greeting: "慈溪主城区 — 胜陆高架快速路南北大动脉、宁慈线10号线、爱琴海购物公园、方太/公牛总部、上林湖越窑青瓷 & 慈溪仙果杨梅!",
      buyQuote: "慈溪青瓷杨梅助力! Cixi vitality & precision boosted!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "cixi_yangmei_feast", name: "🫐 CIXI BIQI WAXBERRY & NIANGAO-JIAO FEAST (慈溪杨梅年糕饺宴 • FULL!)", price: 20, desc: "FULL HP & FULL MP, +11 MAX HP, +7 PUNCH", stats: { hp: 999, mp: 999, maxHp: 11, punch: 7 } },
        { id: "cixi_celadon_manual", name: "🏺 SHANGLINHU YUE-KILN CELADON QI MANUAL (+1 SKILL LEVEL!)", price: 60, trainingId: "nb_cixi_celadon", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 DEFENSE, +7 WILL", stats: { hp: 999, defense: 7, will: 7 } },
        { id: "cixi_iced_waxberry", name: "🧋 ICED CIXI YANGMEI SPARKLING TEA (+75 HP / +95 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +75 HP & +95 MP [U]", stats: { hp: 75, mp: 95 } }
      ]
    },

    nb_hsr_shaoxing: {
      id: "nb_hsr_shaoxing",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎乘搭杭甬高铁抵达绍兴北站！来一壶咸亨酒店绍兴陈年黄酒！",
      name: "SHAOXING NORTH HSR • XIANHENG YELLOW WINE HALL (绍兴北站 • 咸亨酒店)",
      theme: "cafe",
      wallColor: "#451a03",
      floorColor: "#fef3c7",
      accentColor: "#b45309",
      keeperName: "INNKEEPER KONG (绍兴咸亨)",
      keeperHair: "#1c1917",
      keeperApron: "#78350f",
      keeperShirt: "#fef9c3",
      greeting: "杭甬高铁绍兴北站 & 鲁迅故里! Shaoxing Aged Yellow Wine, Drunken Chicken & Fennel Beans!",
      buyQuote: "温两碗黄酒，要一碟茴香豆! Shaoxing literary vigor charged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "nb_shaoxing_feast", name: "🏺 SHAOXING DRUNKEN CHICKEN & YELLOW WINE FEAST (绍兴醉鸡宴 • FULL!)", price: 18, desc: "FULL HP & FULL MP, +9 MAX HP, +6 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 9, strength: 6 } },
        { id: "nb_hangyong_pass", name: "🚄 HANG-YONG 350 KM/H EXPRESS TRAINING (+1 SKILL LEVEL!)", price: 58, trainingId: "nb_hangyong_hsr", grantLevels: 1, desc: "+1 SKILL LEVEL! +7 AGILITY, +6 KICK", stats: { hp: 999, agility: 7, kick: 6 } },
        { id: "nb_yellow_tea", name: "🍵 SHAOXING OSMANTHUS TEA & FENNEL BEANS (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    yrd_jinshan_fengjing: {
      id: "yrd_jinshan_fengjing",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎抵达沪杭高铁金山北站与千年枫泾古镇！",
      name: "JINSHAN NORTH HSR • FENGJING ANCIENT TOWN PAVILION (金山北 • 枫泾古镇)",
      theme: "cafe",
      wallColor: "#7f1d1d",
      floorColor: "#fef3c7",
      accentColor: "#dc2626",
      keeperName: "MASTER DING (枫泾古镇)",
      keeperHair: "#1c1917",
      keeperApron: "#991b1b",
      keeperShirt: "#fef9c3",
      greeting: "沪杭高铁上海西南门户金山北站! Famous Fengjing Dingti Braised Pork & Zhuangyuan Scholar Cake!",
      buyQuote: "枫泾状元糕步步高升! Jinshan vigor restored!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "js_fengjing_pork", name: "🍖 FENGJING DINGTI BRAISED PORK SET (枫泾丁蹄全席 • FULL!)", price: 18, desc: "FULL HP & FULL MP, +9 MAX HP, +6 STRENGTH", stats: { hp: 999, mp: 999, maxHp: 9, strength: 6 } },
        { id: "js_zhuangyuan_cake", name: "🥮 FENGJING SCHOLAR CAKE & TEA (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    yrd_jiashan_xitang: {
      id: "yrd_jiashan_xitang",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到沪杭高铁嘉善南站与西塘烟雨长廊！",
      name: "JIASHAN SOUTH HSR • XITANG MISTY CORRIDOR TEAHOUSE (嘉善南 • 西塘古镇)",
      theme: "cafe",
      wallColor: "#134e4a",
      floorColor: "#f0fdfa",
      accentColor: "#0f766e",
      keeperName: "LADY LIN (西塘烟雨)",
      keeperHair: "#1c1917",
      keeperApron: "#0f766e",
      keeperShirt: "#ffffff",
      greeting: "沪杭高铁入浙第一站嘉善南 & 西塘千年烟雨长廊! Canal-side Bamboo Rice & Warm Gorgon Fruit Cakes!",
      buyQuote: "烟雨西塘元气满格! Jiashan canal serenity boosted!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "xitang_canal_set", name: "🏮 XITANG BAMBOO-TUBE STEAMED FEAST (西塘荷叶粉蒸肉 • FULL!)", price: 18, desc: "FULL HP & FULL MP, +9 MAX HP, +6 WILL", stats: { hp: 999, mp: 999, maxHp: 9, will: 6 } },
        { id: "xitang_gorgon_tea", name: "🍵 XITANG GORGON CAKE & OSMANTHUS TEA (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    yrd_jiaxing_wufangzhai: {
      id: "yrd_jiaxing_wufangzhai",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到嘉兴南站五芳斋百年肉粽总店与南湖景区！",
      name: "JIAXING SOUTH HSR • WUFANGZHAI ZONGZI FLAGSHIP (嘉兴南 • 五芳斋肉粽)",
      theme: "cafe",
      wallColor: "#7f1d1d",
      floorColor: "#fef2f2",
      accentColor: "#b91c1c",
      keeperName: "CHEF ZHANG (五芳斋总店)",
      keeperHair: "#111827",
      keeperApron: "#b91c1c",
      keeperShirt: "#ffffff",
      greeting: "沪杭高铁嘉兴南站 & G15 杭州湾跨海大桥北端! Hand-wrapped Century-Old Wufangzhai Salted Egg & Pork Zongzi!",
      buyQuote: "嘉兴五芳斋蛋黄鲜肉粽! Ready to cross Hangzhou Bay!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "jx_wufang_feast", name: "🍙 WUFANGZHAI CENTURY EGG-YOLK PORK ZONGZI PLATTER (FULL!)", price: 18, desc: "FULL HP & FULL MP, +10 MAX HP, +6 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 10, defense: 6 } },
        { id: "jx_nanhu_tea", name: "🍵 NANHU LAKE WATER-CHESTNUT TEA (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    yrd_tongxiang_wuzhen: {
      id: "yrd_tongxiang_wuzhen",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎抵达桐乡高铁站与乌镇世界互联网大会水乡茶坊！",
      name: "TONGXIANG HSR • WUZHEN INTERNET SUMMIT TEAHOUSE (桐乡站 • 乌镇西栅)",
      theme: "cafe",
      wallColor: "#0f766e",
      floorColor: "#f0fdfa",
      accentColor: "#14b8a6",
      keeperName: "HOST SHEN (乌镇西栅)",
      keeperHair: "#1c1917",
      keeperApron: "#0f766e",
      keeperShirt: "#fef9c3",
      greeting: "沪杭高铁桐乡站 & 乌镇西栅世界互联网大会! Braised Wuzhen Lamb & Famous Tongxiang Hangbaiju Chrysanthemum Tea!",
      buyQuote: "乌镇互联网之光点亮! Tongxiang tech-heritage vigor full!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "wz_lamb_banquet", name: "🍲 WUZHEN BRAISED LAMB & DINGSHENG CAKE (乌镇湖羊宴 • FULL!)", price: 19, desc: "FULL HP & FULL MP, +10 MAX HP, +6 WILL", stats: { hp: 999, mp: 999, maxHp: 10, will: 6 } },
        { id: "wz_chrys_tea", name: "🌼 TONGXIANG HANGBAIJU CHRYSANTHEMUM TEA (+65 HP / +95 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    yrd_haining_tide: {
      id: "yrd_haining_tide",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到海宁西高铁站、杭海城际与钱塘观潮廊！",
      name: "HAINING WEST HSR • QIANTANG TIDAL BORE & LEATHER GALLERY (海宁西站)",
      theme: "luxury",
      wallColor: "#881337",
      floorColor: "#fff1f2",
      accentColor: "#f43f5e",
      keeperName: "MERCHANT QIAN (海宁观潮)",
      keeperHair: "#111827",
      keeperApron: "#be123c",
      keeperShirt: "#ffffff",
      greeting: "沪杭高铁海宁西站 × 杭海城际换乘枢纽! Watch the world-famous Qiantang Tidal Bore & browse Haining Leather City!",
      buyQuote: "钱江大潮势不可挡! Tidal defense & speed surged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hn_tide_dinner", name: "🌊 YANGUAN TIDAL BORE RIVER-BANQUET SET (海宁宴球 • FULL!)", price: 19, desc: "FULL HP & FULL MP, +9 MAX HP, +7 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 9, defense: 7 } },
        { id: "hn_silk_brew", name: "☕ HANG-HAI INTERCITY EXPRESS BREW (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    hz_linping_yintai: {
      id: "hz_linping_yintai",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到杭州临平南高铁站、艺尚小镇与临平银泰城！",
      name: "LINPING SOUTH HSR • FASHION TOWN & YINTAI MALL (临平南站 • 艺尚小镇)",
      theme: "luxury",
      wallColor: "#78350f",
      floorColor: "#fefce8",
      accentColor: "#b45309",
      keeperName: "STYLIST ZHU (临平艺尚)",
      keeperHair: "#111827",
      keeperApron: "#b45309",
      keeperShirt: "#ffffff",
      greeting: "杭州临平南站 (沪杭高铁 × 杭州地铁9号线 × 杭海城际)! Tangqi Loquat Delicacies & Fashion Town Boutique Café!",
      buyQuote: "临平艺尚活力满格! Hangzhou North Gateway boost ready!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "lp_loquat_feast", name: "🍑 TANGQI GOLDEN LOQUAT & DUCK SET (塘栖枇杷鸭宴 • FULL!)", price: 19, desc: "FULL HP & FULL MP, +10 MAX HP, +6 AGILITY", stats: { hp: 999, mp: 999, maxHp: 10, agility: 6 } },
        { id: "lp_loquat_nectar", name: "🥤 TANGQI HONEY LOQUAT TONIC (+65 HP / +95 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    hz_west_cloudgate: {
      id: "hz_west_cloudgate",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎抵达杭州西站云门超级高铁枢纽！机场快线19号线直达萧山机场！",
      name: "HANGZHOU WEST HSR • CLOUD GATE MEGA-COMPLEX (杭州西站 • 云门)",
      theme: "tech",
      wallColor: "#0c4a6e",
      floorColor: "#f0f9ff",
      accentColor: "#0ea5e9",
      keeperName: "DIRECTOR WU (杭州西站云门)",
      keeperHair: "#111827",
      keeperApron: "#0284c7",
      keeperShirt: "#ffffff",
      greeting: "杭州城西科创大走廊新地标 — 杭州西站云门 (HZ3/HZ16/HZ19机场快线起点)! Next stop: Alibaba Xixi & DeepSeek Wulin!",
      buyQuote: "云门腾飞! Hangzhou West Cloud Gate turbo engaged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hzw_cloud_feast", name: "☁️ CLOUD GATE SKYLINE EXECUTIVE PLATE (云门科创餐 • FULL!)", price: 20, desc: "FULL HP & FULL MP, +10 MAX MP, +7 AGILITY", stats: { hp: 999, mp: 999, maxMp: 10, agility: 7 } },
        { id: "hzw_express_latte", name: "☕ LINE 19 AIRPORT-EXPRESS COLD BREW (+70 HP / +95 MP)", price: 7, takeaway: true, desc: "[TAKEAWAY] +70 HP & +95 MP [U]", stats: { hp: 70, mp: 95 } }
      ]
    },

    hz_xiasha_jinsha: {
      id: "hz_xiasha_jinsha",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到杭州下沙大学城、金沙湖大剧院与龙湖金沙天街！",
      name: "XIASHA QIANTANG • LONGFOR JINSHA PARADISE WALK (龙湖金沙天街 • 下沙)",
      theme: "luxury",
      wallColor: "#831843",
      floorColor: "#fdf2f8",
      accentColor: "#ec4899",
      keeperName: "HOSTESS YE (金沙天街)",
      keeperHair: "#111827",
      keeperApron: "#db2777",
      keeperShirt: "#ffffff",
      greeting: "下沙钱塘大学城 & 龙湖金沙天街 (地铁1号线/8号线跨江直达萧山机场)! Campus Gourmet Street & Jinsha Lake Views!",
      buyQuote: "下沙青春活力全开! Qiantang energy maxed!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "xs_campus_feast", name: "🎓 JINSHA LAKE CAMPUS HOTPOT & BISTRO SET (金沙天街餐 • FULL!)", price: 18, desc: "FULL HP & FULL MP, +10 MAX HP, +6 WILL", stats: { hp: 999, mp: 999, maxHp: 10, will: 6 } },
        { id: "xs_boba_cup", name: "🧋 XIASHA CAMPUS BROWN-SUGAR BOBA (+65 HP / +95 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +95 MP [U]", stats: { hp: 65, mp: 95 } }
      ]
    },

    hz_south_xiaoshan: {
      id: "hz_south_xiaoshan",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎抵达杭州南站与萧山万象汇！杭甬高铁直达绍兴与宁波！",
      name: "HANGZHOU SOUTH HSR • XIAOSHAN MIXC GALLERY (杭州南站 • 萧山万象汇)",
      theme: "luxury",
      wallColor: "#155e75",
      floorColor: "#ecfeff",
      accentColor: "#00a0b0",
      keeperName: "MANAGER HU (萧山万象汇)",
      keeperHair: "#111827",
      keeperApron: "#0e7490",
      keeperShirt: "#ffffff",
      greeting: "钱塘江南岸交通枢纽杭州南站 (杭甬高铁 × HZ5 × HZ2) & 萧山万象汇! Famous Xiaoshan Crispy Radish & Qiantang Noodles!",
      buyQuote: "杭州南站一路向东直达宁波! Hang-Yong HSR ready!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "hzs_xiaoshan_set", name: "🍜 XIAOSHAN MIXC QIANTANG NOODLE & DUCK SET (FULL!)", price: 19, desc: "FULL HP & FULL MP, +10 MAX HP, +6 PUNCH", stats: { hp: 999, mp: 999, maxHp: 10, punch: 6 } },
        { id: "hzs_line5_brew", name: "☕ LINE 5 TRANSFER-KING ROAST LATTE (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    yrd_shaoxing_celadon: {
      id: "yrd_shaoxing_celadon",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎抵达杭甬高铁绍兴东站上虞越窑青瓷茶坊！",
      name: "SHAOXING EAST HSR • SHANGYU YUE CELADON TEAHOUSE (绍兴东 • 越窑青瓷)",
      theme: "cafe",
      wallColor: "#064e3b",
      floorColor: "#ecfdf5",
      accentColor: "#0f766e",
      keeperName: "POTTER CHEN (越窑青瓷)",
      keeperHair: "#1c1917",
      keeperApron: "#0f766e",
      keeperShirt: "#ffffff",
      greeting: "杭甬高铁绍兴东站 & 曹娥江越窑青瓷发源地! Served in authentic celadon porcelain with Shangyu Seasonal Fruit Tea!",
      buyQuote: "越窑青瓷韵味悠长! Shangyu defense & calm boosted!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "sxe_celadon_meal", name: "🏺 SHANGYU CAO'E RIVER CELADON BANQUET (曹娥江宴 • FULL!)", price: 18, desc: "FULL HP & FULL MP, +9 MAX HP, +7 DEFENSE", stats: { hp: 999, mp: 999, maxHp: 9, defense: 7 } },
        { id: "sxe_celadon_tea", name: "🍵 YUE CELADON SPRING GREEN TEA (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    yrd_yuyao_hemudu: {
      id: "yrd_yuyao_hemudu",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎来到杭甬高铁余姚北站、河姆渡七千年文明与阳明书院！",
      name: "YUYAO NORTH HSR • HEMUDU & WANG YANGMING ACADEMY (余姚北 • 杨梅茶坊)",
      theme: "cafe",
      wallColor: "#581c87",
      floorColor: "#faf5ff",
      accentColor: "#9333ea",
      keeperName: "SCHOLAR WANG (阳明书院)",
      keeperHair: "#1c1917",
      keeperApron: "#7e22ce",
      keeperShirt: "#ffffff",
      greeting: "河姆渡7000年稻作文明 & 王阳明心学故里余姚北站! Famous Yuyao Biqi Waxberries (杨梅) & Scholarly Mind-Action Boosts!",
      buyQuote: "知行合一! Wang Yangming willpower & kick power surged!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "yy_yangming_feast", name: "🫐 YUYAO WAXBERRY & SIMING MOUNTAIN FEAST (余姚杨梅膳 • FULL!)", price: 19, desc: "FULL HP & FULL MP, +10 MAX MP, +7 WILL", stats: { hp: 999, mp: 999, maxMp: 10, will: 7 } },
        { id: "yy_waxberry_juice", name: "🥤 FRESH YUYAO BIQI WAXBERRY COOLER (+70 HP / +95 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +70 HP & +95 MP [U]", stats: { hp: 70, mp: 95 } }
      ]
    },

    nb_zhuangqiao_wanda: {
      id: "nb_zhuangqiao_wanda",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎抵达宁波庄桥高铁站与杭州湾跨海大桥南端！",
      name: "ZHUANGQIAO HSR • HANGZHOU BAY BRIDGE SOUTH & WANDA (庄桥站 • 江北万达)",
      theme: "luxury",
      wallColor: "#365314",
      floorColor: "#f7fee7",
      accentColor: "#8bb845",
      keeperName: "MANAGER FANG (宁波江北)",
      keeperHair: "#111827",
      keeperApron: "#65a30d",
      keeperShirt: "#ffffff",
      greeting: "杭甬高铁庄桥站 × G15 杭州湾跨海大桥南端 × 宁波地铁4/7号线! Gateway to Ningbo Jiangbei Wanda & Cicheng Ancient County!",
      buyQuote: "跨海入甬元气满格! Ningbo North Gateway boost active!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "zq_cicheng_feast", name: "🍚 CICHENG HAND-POUNDED RICE-CAKE & CRAB SET (慈城年糕蟹 • FULL!)", price: 19, desc: "FULL HP & FULL MP, +10 MAX HP, +6 AGILITY", stats: { hp: 999, mp: 999, maxHp: 10, agility: 6 } },
        { id: "zq_bridge_coffee", name: "☕ CROSS-SEA BRIDGE 36KM NITRO BREW (+65 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +65 HP & +90 MP [U]", stats: { hp: 65, mp: 90 } }
      ]
    },

    nb_station_nantang: {
      id: "nb_station_nantang",
      country: "CN",
      voiceLang: "zh-CN",
      voiceGreeting: "欢迎抵达宁波火车站高铁枢纽与百年南塘老街！",
      name: "NINGBO RAILWAY STATION HSR • NANTANG OLD STREET (宁波站 • 南塘老街)",
      theme: "cafe",
      wallColor: "#7f1d1d",
      floorColor: "#fef2f2",
      accentColor: "#c52e25",
      keeperName: "MASTER ZHAO (南塘老街)",
      keeperHair: "#1c1917",
      keeperApron: "#b91c1c",
      keeperShirt: "#fef9c3",
      greeting: "杭甬高铁终点宁波站 (甬2/甬4/甬8三线枢纽) 步行直达南塘老街! Crisp Seaweed Youzanzi Twists & Ningbo Braised Eel!",
      buyQuote: "南塘十六格油赞子香脆出炉! Ningbo HSR vitality full!",
      poorQuote: "Need more cash!",
      dineIn: true,
      items: [
        { id: "nbs_nantang_feast", name: "🏮 NANTANG OLD STREET SEAFOOD & EEL BANQUET (南塘老街宴 • FULL!)", price: 20, desc: "FULL HP & FULL MP, +11 MAX HP, +6 PUNCH", stats: { hp: 999, mp: 999, maxHp: 11, punch: 6 } },
        { id: "nbs_youzanzi", name: "🥨 SEAWEED YOUZANZI TWISTS & TEA (+70 HP / +90 MP)", price: 6, takeaway: true, desc: "[TAKEAWAY] +70 HP & +90 MP [U]", stats: { hp: 70, mp: 90 } }
      ]
    },

    sv_frontier_ai: {
      id: "sv_frontier_ai",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Cerebral Valley Frontier AI Lab! Help Dr. Maya Lin secure the 100K-GPU frontier weights!",
      name: "CEREBRAL VALLEY — FRONTIER AI RESEARCH LAB HQ",
      theme: "lab",
      wallColor: "#0f172a",
      floorColor: "#334155",
      accentColor: "#38bdf8",
      keeperName: "DR. MAYA LIN (CHIEF SCIENTIST)",
      keeperHair: "#111827",
      keeperApron: "#0284c7",
      keeperShirt: "#e0f2fe",
      greeting: "Big Ueli's corporate spies are trying to exfiltrate our Frontier AI model weights! Complete the Safety Audit to lock the vault!",
      buyQuote: "FRONTIER WEIGHTS SECURED! +1 LV, +25 MAX MP & Mission Stage 1 Complete!",
      poorQuote: "Need $18 for Lab Clearance!",
      dineIn: false,
      items: [
        { id: "sv_ai_audit", name: "★ FRONTIER AI WEIGHTS SECURITY AUDIT (STAGE 1/4 +1 LV!!)", price: 18, trainingId: "sv_ai_lab_train", grantLevels: 1, storyTrigger: "sv_ai_lab", desc: "[SILICON VALLEY STORY 1/4] Locks Frontier AI Weights! +1 LV, +25 MAX MP, +$350 Grant!", stats: { hp: 999, mp: 999, maxMp: 25, will: 6 } },
        { id: "sv_ai_drone", name: "🤖 FRONTIER AUTONOMOUS AI RECON DRONE (FOLLOWS & SHOOTS!)", price: 320, grantDrone: "medium", desc: "Bay Area neural-guided quadcopter drone that hunts nearby enemies!", stats: { will: 4, agility: 3 } },
        { id: "sv_matcha", name: "🍵 CEREBRAL VALLEY CEREMONIAL MATCHA (TAKEAWAY +75 HP / +110 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY] Pure neural focus [U] (+75 HP & +110 MP)!", stats: { hp: 75, mp: 110 } }
      ]
    },

    sv_yc_incubator: {
      id: "sv_yc_incubator",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to South Park Startup Incubator! Step on stage for Demo Day and win your Seed Round!",
      name: "SOMA & SOUTH PARK — STARTUP INCUBATOR & DEMO DAY",
      theme: "lab",
      wallColor: "#431407",
      floorColor: "#57534e",
      accentColor: "#f97316",
      keeperName: "FOUNDER PARTNER SAM",
      keeperHair: "#78350f",
      keeperApron: "#ea580c",
      keeperShirt: "#ffedd5",
      greeting: "Make something people want! Pitch your Swiss-Bay Area Robotics & AI startup at Demo Day to raise Seed Capital & get an intro to a16z!",
      buyQuote: "DEMO DAY STANDING OVATION!! Seed Round closed (+$600 & +1 LV)! Head to Sand Hill Road (a16z)!",
      poorQuote: "Demo Day Badge is $15!",
      dineIn: false,
      items: [
        { id: "sv_demo_pitch", name: "★ DELIVER DEMO DAY STARTUP PITCH (STAGE 2/4: +$600 & +1 LV!)", price: 15, trainingId: "sv_demo_day_train", grantLevels: 1, storyTrigger: "sv_demo_day", desc: "[SILICON VALLEY STORY 2/4] Wins Seed Round (+$600), +1 LV & unlocks a16z Sand Hill Rd intro!", stats: { hp: 999, mp: 999, agility: 5, will: 5 } },
        { id: "sv_founder_hoodie", name: "🧥 SILICON VALLEY FOUNDER HOODIE & PATAGONIA VEST (+8 DEF / +6 AGI)", price: 140, desc: "Legendary Bay Area founder armor! +18 MAX HP, +8 DEF, +6 AGI!", stats: { maxHp: 18, defense: 8, agility: 6 } },
        { id: "sv_cold_brew", name: "⚡ HACKATHON NITRO COLD BREW (TAKEAWAY +90 HP / +95 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] Ship at 3 AM [U] (+90 HP & +95 MP)!", stats: { hp: 90, mp: 95 } }
      ]
    },

    sv_a16z_vc: {
      id: "sv_a16z_vc",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Sand Hill Road and Andreessen Horowitz! Software is eating the world — ready to close your Series A or angel invest?",
      name: "SAND HILL ROAD — a16z VENTURE CAPITAL & ANGEL ROW",
      theme: "lab",
      wallColor: "#1e1b4b",
      floorColor: "#785338",
      accentColor: "#facc15",
      keeperName: "MARC & BEN (a16z PARTNERS)",
      keeperHair: "#e2e8f0",
      keeperApron: "#1e3a8a",
      keeperShirt: "#fef08a",
      greeting: "Welcome to 2865 Sand Hill Road! Close your a16z Series A Term Sheet OR write $200 Angel Checks into Bay Area AI/Robotics startups!",
      buyQuote: "TERM SHEET SIGNED! Welcome to the a16z portfolio!",
      poorQuote: "You need more capital to invest on Sand Hill Road!",
      dineIn: false,
      items: [
        { id: "sv_a16z_series_a", name: "★ CLOSE a16z SERIES A TERM SHEET (STAGE 3/4: +$1,200 & +1 LV!)", price: 20, trainingId: "sv_a16z_train", grantLevels: 1, storyTrigger: "sv_a16z_pitch", desc: "[SILICON VALLEY STORY 3/4] Closes a16z Series A (+$1,200), +1 LV & unlocks Santa Clara GPU Forge!", stats: { hp: 999, mp: 999, maxHp: 16, maxMp: 16, punch: 6, will: 6 } },
        { id: "sv_angel_ticket", name: "💎 ANGEL INVEST CHECK ($200 -> ROLL UP TO 10X UNICORN +$1,400!)", price: 200, storyTrigger: "sv_angel_invest", desc: "[REPEATABLE ANGEL INVESTING] Back a stealth AI/Bio/Space startup: 10x Unicorn (+$1,400), Series B (+$550), Acqui-Hire (+$280), or Pivot (+XP)!", stats: { will: 2 } },
        { id: "sv_philz_coffee", name: "☕ MENLO PARK MINT MOJITO ICED COFFEE (TAKEAWAY +95 HP / +95 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY] Sand Hill Road's favorite fuel [U]!", stats: { hp: 95, mp: 95 } }
      ]
    },

    sv_bigtech_campus: {
      id: "sv_bigtech_campus",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to the Mountain View Big Tech Campus! Enjoy the free micro-kitchen and defend our Cloud TPU cluster!",
      name: "MOUNTAIN VIEW — BIG TECH CAMPUS & CLOUD TPU LAB",
      theme: "lab",
      wallColor: "#064e3b",
      floorColor: "#475569",
      accentColor: "#4ade80",
      keeperName: "STAFF ARCHITECT PRIYA",
      keeperHair: "#111827",
      keeperApron: "#16a34a",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to Shoreline & Big Tech Row! Fuel up at the Micro-Kitchen Chef Bar or train inside the Cloud TPU Supercluster!",
      buyQuote: "TPU Cluster synced! Enjoy the Mountain View campus!",
      poorQuote: "Need a few more dollars!",
      dineIn: true,
      items: [
        { id: "sv_microkitchen", name: "❤️💙 BIG TECH MICRO-KITCHEN CHEF BUFFET (FULL HP & MP!)", price: 8, desc: "Gourmet California bowls, sushi & espresso! FULL HP & FULL MP, +4 STR/AGI!", stats: { hp: 999, mp: 999, strength: 4, agility: 4 } },
        { id: "sv_tpu_training", name: "⚡ CLOUD TPU DISTRIBUTED TRAINING (+1 SKILL LEVEL!)", price: 26, trainingId: "sv_bigtech_tpu_train", grantLevels: 1, storyTrigger: "sv_bigtech_tpu", desc: "+1 SKILL LEVEL! +18 MAX MP, +6 WILL, +5 KICK!", stats: { hp: 999, mp: 999, maxMp: 18, will: 6, kick: 5 } },
        { id: "sv_campus_boba", name: "🧋 MOUNTAIN VIEW CASTRO ST. BOBA (TAKEAWAY +85 HP / +85 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY] Press [U] anytime!", stats: { hp: 85, mp: 85 } }
      ]
    },

    sv_gpu_forge: {
      id: "sv_gpu_forge",
      country: "US",
      voiceLang: "en-US",
      voiceGreeting: "Welcome to Santa Clara GPU Supercomputer Forge! Stop the corporate heist and lock down the exascale cluster!",
      name: "SANTA CLARA — EXASCALE GPU FORGE & CHIP FOUNDRY",
      theme: "lab",
      wallColor: "#052e16",
      floorColor: "#18181b",
      accentColor: "#22c55e",
      keeperName: "LEATHER-JACKET CEO JENSEN",
      keeperHair: "#cbd5e1",
      keeperApron: "#16a34a",
      keeperShirt: "#090d16",
      greeting: "The more you buy, the more you save! Clear the Silicon Baron's raiders outside, then seal the Exascale GPU Vault!",
      buyQuote: "EXASCALE CLUSTER SECURED! The future of AI is safe!",
      poorQuote: "Need more USD for GPU foundry hardware!",
      dineIn: false,
      items: [
        { id: "sv_gpu_lockdown", name: "★ LOCK DOWN EXASCALE GPU VAULT (FINALE 4/4: +$1,500 & +2 LV!)", price: 20, trainingId: "sv_gpu_vault_train", grantLevels: 2, storyTrigger: "sv_gpu_vault", desc: "[SILICON VALLEY FINALE 4/4] Completes Op Cerebral Valley! +$1,500, +2 LV & FREE Strong Combat Drone!", stats: { hp: 999, mp: 999, maxHp: 22, maxMp: 22, strength: 6, defense: 6 } },
        { id: "sv_leather_jacket", name: "🧥 FOUNDRY KEYNOTE LEATHER JACKET (+12 DEF / +8 STR / +20 MAX HP)", price: 360, desc: "Signature Silicon Valley armored keynote jacket!", stats: { maxHp: 20, defense: 12, strength: 8 } },
        { id: "sv_wafer_cell", name: "💚 LIQUID-COOLED TENSOR CELL (TAKEAWAY FULL MP + 95 HP!)", price: 14, takeaway: true, desc: "[TAKEAWAY] Press [U] for FULL MP & +95 HP!", stats: { hp: 95, mp: 999 } }
      ]
    },

    world_metro_bistro: {
      id: "world_metro_bistro",
      country: null,
      dynamicLocal: true,
      voiceLang: "en-GB",
      voiceGreeting: "Welcome traveler! Enjoy local specialties and martial training!",
      name: "GRAND INTERNATIONAL TRAVELER'S HALL & BISTRO",
      theme: "pastry",
      wallColor: "#1e293b",
      floorColor: "#78716c",
      accentColor: "#facc15",
      keeperName: "CONCIERGE ELENA",
      keeperHair: "#fde047",
      keeperApron: "#dc2626",
      keeperShirt: "#f8fafc",
      greeting: "Welcome to our Global Landmark Hall! Refuel with regional specialties, train local martial arts, or grab takeaway supplies!",
      buyQuote: "Bon voyage, Champion! Safe travels around the world!",
      poorQuote: "Not enough local currency!",
      dineIn: true,
      items: [
        { id: "world_feast", name: "❤️💙 SIGNATURE REGIONAL CHEF FEAST (FULL HP & MP!)", price: 32, desc: "Authentic local cuisine! FULL HP & FULL MP, +8 MAX HP, +4 STR/DEF!", stats: { hp: 999, mp: 999, maxHp: 8, strength: 4, defense: 4 } },
        { id: "world_dojo", name: "🥋 GLOBAL MARTIAL ARTS & ENDURANCE CLINIC (+1 SKILL LEVEL!)", price: 78, trainingId: "global_dojo_train", grantLevels: 1, desc: "+1 SKILL LEVEL! +12 MAX HP, +12 MAX MP, +5 PUNCH/KICK!", stats: { hp: 999, mp: 999, maxHp: 12, maxMp: 12, punch: 5, kick: 5 } },
        { id: "world_espresso", name: "☕ ARTISANAL TRAVELER'S ESPRESSO PACK (TAKEAWAY +85 HP / +90 MP)", price: 12, takeaway: true, desc: "[TAKEAWAY] Press [U] anytime (+85 HP & +90 MP)!", stats: { hp: 85, mp: 90, agility: 2 } }
      ]
    },
    rooftop_sky_bar: {
      id: "rooftop_sky_bar",
      country: null,
      dynamicLocal: true,
      voiceLang: "en-GB",
      voiceGreeting: "Welcome up to the Rooftop Sky Bar! Enjoy panoramic city views and signature craft drinks!",
      name: "PANORAMIC ROOFTOP SKY BAR & COCKTAIL LOUNGE",
      theme: "luxury",
      wallColor: "#0f172a",
      floorColor: "#3f2e21",
      accentColor: "#f59e0b",
      keeperName: "MIXOLOGIST MARCO",
      keeperHair: "#1e293b",
      keeperApron: "#0f172a",
      keeperShirt: "#fef3c7",
      greeting: "Welcome to the 2F Rooftop Cocktail Bar! Take in the skyline panorama with signature craft cocktails, mocktails & tapas!",
      buyQuote: "Cheers! Nothing beats a drink above the city lights!",
      poorQuote: "Not enough local currency for the rooftop tab!",
      dineIn: true,
      items: [
        { id: "roof_signature_spritz", name: "🍸 SKYLINE CRAFT COCKTAIL & TAPAS BOARD (FULL HP & MP!)", price: 28, desc: "Signature rooftop cocktail & chef tapas! FULL HP & MP, +4 WILL, +4 AGILITY!", stats: { hp: 999, mp: 999, maxMp: 6, will: 4, agility: 4 } },
        { id: "roof_yuzu_highball", name: "🥃 BARREL-AGED HIGHBALL & TRUFFLE FRIES (+80 HP / +110 MP)", price: 22, desc: "Crisp sparkling highball + warm truffle frites! +80 HP, +110 MP, +3 PUNCH!", stats: { hp: 80, mp: 110, punch: 3, will: 2 } },
        { id: "roof_espresso_tonic", name: "☕ ROOFTOP ESPRESSO TONIC BOTTLE (TAKEAWAY +75 HP / +90 MP)", price: 14, takeaway: true, desc: "[TAKEAWAY BAR BOTTLE] Press [U] anytime (+75 HP & +90 MP, +2 AGI)!", stats: { hp: 75, mp: 90, agility: 2 } }
      ]
    },
    rooftop_terrace_dining: {
      id: "rooftop_terrace_dining",
      country: null,
      dynamicLocal: true,
      voiceLang: "en-GB",
      voiceGreeting: "Good evening! Your candlelit table on the rooftop terrace is ready!",
      name: "ROOFTOP TERRACE RESTAURANT & SKYLINE GRILL",
      theme: "fondue",
      wallColor: "#1c1917",
      floorColor: "#57534e",
      accentColor: "#fde047",
      keeperName: "CHEF SOPHIE",
      keeperHair: "#78350f",
      keeperApron: "#7f1d1d",
      keeperShirt: "#ffffff",
      greeting: "Welcome to our open-air Rooftop Terrace Restaurant! Wood-fired specialties, panoramic sunset dining & artisanal desserts!",
      buyQuote: "Bon appétit! Enjoy the open-air terrace vista!",
      poorQuote: "Not enough local currency for terrace dining!",
      dineIn: true,
      items: [
        { id: "roof_tasting_menu", name: "🍽️ CHEF'S SKYLINE TASTING COURSE (FULL HP & MP + MAX HP!)", price: 46, desc: "3-course wood-fired rooftop dinner! FULL HP & MP, +10 MAX HP, +4 STR/DEF!", stats: { hp: 999, mp: 999, maxHp: 10, strength: 4, defense: 4 } },
        { id: "roof_charcuterie", name: "🧀 ARTISAN TERRACE CHEESE & GRILL PLATTER (+95 HP / +75 MP)", price: 26, desc: "Shared rooftop grill & mountain cheese board! +95 HP, +75 MP, +3 VIT/DEF!", stats: { hp: 95, mp: 75, defense: 3, strength: 2 } },
        { id: "roof_tiramisu_box", name: "🍰 TERRACE PATISSERIE DESSERT BOX (TAKEAWAY +80 HP / +80 MP)", price: 16, takeaway: true, desc: "[TAKEAWAY DESSERT] Press [U] anytime (+80 HP & +80 MP, +2 WILL)!", stats: { hp: 80, mp: 80, will: 2 } }
      ]
    },
    underpass_convenience: {
      id: "underpass_convenience",
      country: null,
      dynamicLocal: true,
      voiceLang: "en-GB",
      voiceGreeting: "Welcome to the Underground Express Mart! Fresh bento, drinks and snacks 24/7!",
      name: "B1 CONCOURSE CONVENIENCE & EXPRESS MART",
      theme: "kiosk",
      wallColor: "#f8fafc",
      floorColor: "#cbd5e1",
      accentColor: "#16a34a",
      keeperName: "CLERK KENJI",
      keeperHair: "#0f172a",
      keeperApron: "#16a34a",
      keeperShirt: "#ffffff",
      greeting: "Welcome to B1 Express Mart! Grab fresh chilled sandwiches, onigiri, iced coffee, and commuter recovery packs!",
      buyQuote: "Thank you! Have a smooth underground commute!",
      poorQuote: "Need a bit more local currency!",
      dineIn: false,
      items: [
        { id: "b1_bento_combo", name: "🍱 FRESH COMMUTER BENTO & GREEN TEA (TAKEAWAY +85 HP / +75 MP)", price: 11, takeaway: true, desc: "[TAKEAWAY B1 MART] Press [U] anytime (+85 HP & +75 MP, +2 AGI)!", stats: { hp: 85, mp: 75, agility: 2 } },
        { id: "b1_energy_tonic", name: "⚡ METRO VITAMIN ENERGY SHOT (+55 HP / +110 MP)", price: 8, desc: "Instant underground stamina boost! +55 HP, +110 MP, +2 WILL!", stats: { hp: 55, mp: 110, will: 2 } },
        { id: "b1_snack_bundle", name: "🍙 CONVENIENCE SNACK & RICE BALL PACK (+70 HP / +60 MP)", price: 9, takeaway: true, desc: "[TAKEAWAY SNACK] Press [U] anytime (+70 HP & +60 MP, +1 DEF)!", stats: { hp: 70, mp: 60, defense: 1 } }
      ]
    },
    underpass_bakery_cafe: {
      id: "underpass_bakery_cafe",
      country: null,
      dynamicLocal: true,
      voiceLang: "en-GB",
      voiceGreeting: "Fresh pastries, bubble tea and hot espresso straight from our underground bakery!",
      name: "B1 UNDERGROUND ARTISAN BAKERY & TEA CAFÉ",
      theme: "pastry",
      wallColor: "#fef3c7",
      floorColor: "#78716c",
      accentColor: "#d97706",
      keeperName: "BARISTA LINA",
      keeperHair: "#7c2d12",
      keeperApron: "#92400e",
      keeperShirt: "#fffbeb",
      greeting: "Smell that fresh butter crust! Warm croissants, signature milk tea, chocolate truffles & artisan espresso right in the underpass!",
      buyQuote: "Fresh out of the oven — enjoy!",
      poorQuote: "Not enough local currency!",
      dineIn: true,
      items: [
        { id: "b1_artisan_pastry", name: "🥐 WARM BUTTER CROISSANT & LATTE COMBO (FULL HP & MP!)", price: 16, desc: "Warm flaky pastry & fresh espresso/milk tea! FULL HP & MP, +3 WILL/AGI!", stats: { hp: 999, mp: 999, will: 3, agility: 3 } },
        { id: "b1_boba_tea", name: "🧋 SIGNATURE BROWN SUGAR BOBA / FLAT WHITE (TAKEAWAY +65 HP / +95 MP)", price: 10, takeaway: true, desc: "[TAKEAWAY DRINK] Press [U] anytime (+65 HP & +95 MP)!", stats: { hp: 65, mp: 95, will: 2 } },
        { id: "b1_truffle_box", name: "🍫 ARTISAN TRUFFLE & MACARON GIFT BOX (TAKEAWAY +90 HP / +90 MP)", price: 20, takeaway: true, desc: "[TAKEAWAY PATISSERIE] Press [U] anytime (+90 HP & +90 MP, +2 DEF)!", stats: { hp: 90, mp: 90, defense: 2 } }
      ]
    },
    underpass_swiss_pretzel_grill: {
      id: "underpass_swiss_pretzel_grill",
      country: "CH",
      dynamicLocal: false,
      voiceLang: "de-CH",
      voiceGreeting: "Grüezi! Fresh Swiss Butterbrezel, Bratwurst and Rivella straight off the ShopVille grill!",
      name: "🥨 BREZELKÖNIG & SWISS GRILL — B1 SHOPVILLE",
      theme: "bakery",
      wallColor: "#3b2c20",
      floorColor: "#5c4430",
      accentColor: "#b91c1c",
      keeperName: "MEISTER HANS",
      keeperHair: "#78350f",
      keeperApron: "#b91c1c",
      keeperShirt: "#f8fafc",
      greeting: "Grüezi! Fresh oven-warm Laugenbrezel, Olma Bratwurst & chilled Rivella Red right at Zürich HB ShopVille!",
      buyQuote: "En Guete! Enjoy your fresh Swiss Brezel & Grill!",
      poorQuote: "Sorry — not enough CHF for a fresh Brezel!",
      dineIn: true,
      items: [
        { id: "ch_b1_butterbrezel", name: "🥨 WARM SWISS BUTTERBREZEL & RIVELLA RED (FULL HP & MP!)", price: 14, desc: "Oven-fresh crispy lye pretzel with Alpine butter & Rivella! FULL HP & MP, +3 STR/WILL!", stats: { hp: 999, mp: 999, strength: 3, will: 3 } },
        { id: "ch_b1_bratwurst", name: "🌭 ST. GALLER OLMA BRATWURST & BÜRLI (TAKEAWAY +90 HP / +65 MP)", price: 12, takeaway: true, desc: "[TAKEAWAY SWISS GRILL] Press [U] anytime (+90 HP & +65 MP, +3 PUNCH)!", stats: { hp: 90, mp: 65, punch: 3 } },
        { id: "ch_b1_kaesekuechlein", name: "🧀 GRUYÈRE KÄSEKÜCHLEIN & ESPRESSO (+10 MAX HP & +3 DEF!)", price: 20, desc: "Warm Swiss cheese tart & espresso! +10 MAX HP, +3 DEF, +85 HP!", stats: { hp: 85, maxHp: 10, defense: 3 } }
      ]
    },
    underpass_noodle_bistro: {
      id: "underpass_noodle_bistro",
      country: null,
      dynamicLocal: true,
      voiceLang: "en-GB",
      voiceGreeting: "Hot broth, dumplings and sizzling station grill ready in 60 seconds!",
      name: "B1 UNDERPASS NOODLE BAR & HOT KITCHEN",
      theme: "grill",
      wallColor: "#292524",
      floorColor: "#44403c",
      accentColor: "#ef4444",
      keeperName: "CHEF TAO",
      keeperHair: "#111827",
      keeperApron: "#b91c1c",
      keeperShirt: "#f8fafc",
      greeting: "Step into our steaming B1 station noodle & dumpling counter! Rich broth, crispy dumplings & quick hot plates!",
      buyQuote: "Piping hot! That'll power you through every tunnel!",
      poorQuote: "Not enough local currency for a hot bowl!",
      dineIn: true,
      items: [
        { id: "b1_signature_ramen", name: "🍜 CHEF'S SIGNATURE HOT BROTH & DUMPLINGS (FULL HP & MP!)", price: 18, desc: "Steaming local noodle & dumpling feast! FULL HP & MP, +4 PUNCH, +3 STR!", stats: { hp: 999, mp: 999, punch: 4, strength: 3 } },
        { id: "b1_dumpling_box", name: "🥟 HOT STATION DUMPLING / GRILL BOX (TAKEAWAY +85 HP / +70 MP)", price: 13, takeaway: true, desc: "[TAKEAWAY HOT MEAL] Press [U] anytime (+85 HP & +70 MP, +2 KICK)!", stats: { hp: 85, mp: 70, kick: 2 } },
        { id: "b1_spiced_broth", name: "🔥 SPICY POWER BROTH (+10 MAX HP & +3 DEFENSE!)", price: 24, desc: "Fortifying subterranean broth! +10 MAX HP, +3 DEF, +90 HP!", stats: { hp: 90, maxHp: 10, defense: 3 } }
      ]
    },
    underpass_lifestyle_store: {
      id: "underpass_lifestyle_store",
      country: null,
      dynamicLocal: true,
      voiceLang: "en-GB",
      voiceGreeting: "Browse books, travel gear, electronics and underground arcade exclusives!",
      name: "B1 UNDERGROUND BOOKSTORE & LIFESTYLE BOUTIQUE",
      theme: "books",
      wallColor: "#1e293b",
      floorColor: "#475569",
      accentColor: "#38bdf8",
      keeperName: "CURATOR CLAIRE",
      keeperHair: "#eab308",
      keeperApron: "#0284c7",
      keeperShirt: "#ffffff",
      greeting: "Welcome to the Underground Shopping Arcade! Rare martial arts manuals, city guides, wellness tonics & stylish transit gear!",
      buyQuote: "Excellent choice! Knowledge and gear win every fight!",
      poorQuote: "Not enough local currency!",
      dineIn: false,
      items: [
        { id: "b1_street_manual", name: "📘 UNDERGROUND STREET-COMBAT MANUAL (+4 PUNCH / +4 KICK / +3 AGI!)", price: 42, desc: "Illustrated martial handbook! +4 PUNCH, +4 KICK, +3 AGILITY, +8 MAX MP!", stats: { punch: 4, kick: 4, agility: 3, maxMp: 8 } },
        { id: "b1_wellness_kit", name: "💊 PHARMACY FIRST-AID & RECOVERY KIT (TAKEAWAY +120 HP / +100 MP)", price: 22, takeaway: true, desc: "[TAKEAWAY MEDKIT] Press [U] anytime (+120 HP & +100 MP, +2 DEF)!", stats: { hp: 120, mp: 100, defense: 2 } },
        { id: "b1_transit_charm", name: "🍀 LUCKY CITY SUBWAY CHARM (+6 MAX HP / +6 MAX MP / +3 WILL!)", price: 30, desc: "Collectible local transit charm! +6 MAX HP, +6 MAX MP, +3 WILL!", stats: { maxHp: 6, maxMp: 6, will: 3 } }
      ]
    }
  };

  // =========================================================================
  // GLOBAL LOCAL CURRENCY ENGINE (ALL 27 COUNTRIES & REGIONS) + REAL LOCAL
  // COST-OF-LIVING SHOP PRICING CALIBRATION!
  // Canonical player wealth is stored in player.chf (1.0 CHF base) so cross-
  // border travel never fragments wallets; every HUD, shop, fare, bounty, and
  // wealth display converts live into the active country's real local currency!
  // =========================================================================
  const WORLD_CURRENCIES = {
    CH: { code: "CHF", symbol: "CHF ", rate: 1.00, decimals: 2, roundStep: 1,   colMult: 1.44, name: "Swiss Franc" },
    US: { code: "USD", symbol: "$",    rate: 1.14, decimals: 2, roundStep: 1,   colMult: 1.30, name: "US Dollar" },
    CN: { code: "CNY", symbol: "CN¥",  rate: 8.20, decimals: 0, roundStep: 1,   colMult: 0.78, name: "Chinese Yuan" },
    HK: { code: "HKD", symbol: "HK$",  rate: 8.90, decimals: 0, roundStep: 5,   colMult: 1.24, name: "Hong Kong Dollar" },
    JP: { code: "JPY", symbol: "JP¥",  rate: 174,  decimals: 0, roundStep: 100, colMult: 0.90, name: "Japanese Yen" },
    KR: { code: "KRW", symbol: "₩",    rate: 1580, decimals: 0, roundStep: 500, colMult: 0.92, name: "South Korean Won" },
    SG: { code: "SGD", symbol: "S$",   rate: 1.52, decimals: 2, roundStep: 1,   colMult: 1.26, name: "Singapore Dollar" },
    AU: { code: "AUD", symbol: "A$",   rate: 1.74, decimals: 2, roundStep: 1,   colMult: 1.14, name: "Australian Dollar" },
    NZ: { code: "NZD", symbol: "NZ$",  rate: 1.92, decimals: 2, roundStep: 1,   colMult: 1.08, name: "New Zealand Dollar" },
    AE: { code: "AED", symbol: "AED ", rate: 4.18, decimals: 0, roundStep: 5,   colMult: 1.28, name: "UAE Dirham" },
    GB: { code: "GBP", symbol: "£",    rate: 0.89, decimals: 2, roundStep: 1,   colMult: 1.24, name: "British Pound" },
    CA: { code: "CAD", symbol: "C$",   rate: 1.58, decimals: 2, roundStep: 1,   colMult: 1.12, name: "Canadian Dollar" },
    FR: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 1.16, name: "Euro" },
    DE: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 1.04, name: "Euro" },
    IT: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 0.98, name: "Euro" },
    ES: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 0.92, name: "Euro" },
    PT: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 0.80, name: "Euro" },
    NL: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 1.14, name: "Euro" },
    BE: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 1.08, name: "Euro" },
    LU: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 1.28, name: "Euro" },
    AT: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 1.06, name: "Euro" },
    IE: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 1.18, name: "Euro" },
    FI: { code: "EUR", symbol: "€",    rate: 1.07, decimals: 2, roundStep: 1,   colMult: 1.12, name: "Euro" },
    NO: { code: "NOK", symbol: "NOK ", rate: 12.4, decimals: 0, roundStep: 5,   colMult: 1.38, name: "Norwegian Krone" },
    SE: { code: "SEK", symbol: "SEK ", rate: 12.1, decimals: 0, roundStep: 5,   colMult: 1.15, name: "Swedish Krona" },
    DK: { code: "DKK", symbol: "DKK ", rate: 8.00, decimals: 0, roundStep: 5,   colMult: 1.28, name: "Danish Krone" },
    IS: { code: "ISK", symbol: "ISK ", rate: 158,  decimals: 0, roundStep: 100, colMult: 1.46, name: "Icelandic Króna" }
  };

  function resolveCurrencyCountry(zoneOrCode) {
    if (!zoneOrCode) return "CH";
    if (typeof zoneOrCode === "string") {
      const up = zoneOrCode.toUpperCase();
      return WORLD_CURRENCIES[up] ? up : "CH";
    }
    if (typeof zoneOrCode === "object") {
      if (zoneOrCode.country && WORLD_CURRENCIES[zoneOrCode.country]) return zoneOrCode.country;
      if (window.ZCR && window.ZCR.getZoneCountryCode) {
        const c = window.ZCR.getZoneCountryCode(zoneOrCode);
        if (c && WORLD_CURRENCIES[c]) return c;
      }
    }
    return "CH";
  }

  function getCurrencyForCountry(countryCode) {
    const code = resolveCurrencyCountry(countryCode);
    return WORLD_CURRENCIES[code] || WORLD_CURRENCIES.CH;
  }

  function getCurrencyForZone(zoneOrCode) {
    return getCurrencyForCountry(resolveCurrencyCountry(zoneOrCode));
  }

  function getCityCostOfLivingMultiplier(zoneOrCode) {
    const cur = getCurrencyForZone(zoneOrCode);
    let mult = cur.colMult || 1.0;
    if (zoneOrCode && typeof zoneOrCode === "object") {
      const zid = zoneOrCode.id;
      if (zid === 131 || zid === 132 || zid === 134) mult = 1.38; // NYC & SF Downtown
      else if (zid === 158) mult = 1.36; // Hawaii Honolulu / Waikiki
      else if (zid === 0 || zid === 1 || zid === 13 || zid === 18) mult = 1.48; // Zürich & Genève
      else if (zid === 130) mult = 1.32; // Dubai
      else if (zid === 120) mult = 1.48; // Reykjavík
      else if (zid === 117) mult = 1.40; // Oslo
      else if (zid === 154) mult = 1.12; // Frankfurt Mainhattan
      else if (zid === 155 || zid === 156) mult = 0.94; // Osaka / Kyoto
      else if (zid === 157) mult = 0.90; // Busan
      else if (zid === 116 || zid === 24 || zid === 124) mult = 0.80; // Lisbon / Shanghai / Beijing
    }
    return mult;
  }

  function convertChfToLocalAmount(chfAmount, zoneOrCode, opts = {}) {
    const cur = getCurrencyForZone(zoneOrCode);
    const num = Number(chfAmount) || 0;
    const raw = num * cur.rate;
    if (opts && opts.prettyPrice && cur.roundStep > 1 && Math.abs(raw) >= cur.roundStep) {
      return Math.round(raw / cur.roundStep) * cur.roundStep;
    }
    if (cur.decimals === 0 || Math.abs(raw) >= 100 || !opts.showCents) {
      return Math.round(raw);
    }
    return Math.round(raw * 100) / 100;
  }

  function formatLocalMoney(chfAmount, zoneOrCode, opts = {}) {
    const cur = getCurrencyForZone(zoneOrCode);
    const num = Number(chfAmount) || 0;
    const sign = num < 0 ? "-" : opts.signed && num > 0 ? "+" : "";
    const absChf = Math.abs(num);
    const val = convertChfToLocalAmount(absChf, zoneOrCode, opts);

    if (opts.compact && val >= 100000) {
      const k = Math.round(val / 1000);
      return `${sign}${cur.symbol}${k.toLocaleString("en-US")}k`;
    }
    if (opts.showCents && cur.decimals > 0 && val < 10000) {
      return `${sign}${cur.symbol}${val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    return `${sign}${cur.symbol}${Math.round(val).toLocaleString("en-US")}`;
  }

  // Authentic Real-World Banknote Denominations & Official Series Colors for ALL 16 Currencies (27 Countries)!
  // Switzerland (CHF) uses authentic 9th-Series Swiss National Bank notes: 10 (yellow), 20 (red), 50 (green), 100 (blue), 200 (brown), 1000 (purple)!
  const WORLD_BANKNOTES = {
    CHF: [
      { denom: 1000, bg: "#9333ea", border: "#e9d5ff", ink: "#ffffff", accent: "#6b21a8", tag: "CHF" },
      { denom: 200,  bg: "#b45309", border: "#fde68a", ink: "#ffffff", accent: "#78350f", tag: "CHF" },
      { denom: 100,  bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "CHF" },
      { denom: 50,   bg: "#16a34a", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "CHF" },
      { denom: 20,   bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "CHF" },
      { denom: 10,   bg: "#eab308", border: "#fef9c3", ink: "#111827", accent: "#a16207", tag: "CHF" }
    ],
    EUR: [
      { denom: 500, bg: "#7e22ce", border: "#e9d5ff", ink: "#ffffff", accent: "#581c87", tag: "€" },
      { denom: 200, bg: "#ca8a04", border: "#fef08a", ink: "#111827", accent: "#854d0e", tag: "€" },
      { denom: 100, bg: "#15803d", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "€" },
      { denom: 50,  bg: "#ea580c", border: "#fed7aa", ink: "#ffffff", accent: "#9a3412", tag: "€" },
      { denom: 20,  bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "€" },
      { denom: 10,  bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "€" },
      { denom: 5,   bg: "#64748b", border: "#e2e8f0", ink: "#ffffff", accent: "#334155", tag: "€" }
    ],
    USD: [
      { denom: 100, bg: "#3f6250", border: "#d1fae5", ink: "#f8fafc", accent: "#0284c7", tag: "$" },
      { denom: 50,  bg: "#4d6b53", border: "#fed7aa", ink: "#f8fafc", accent: "#b45309", tag: "$" },
      { denom: 20,  bg: "#3f6a46", border: "#d9f99d", ink: "#f8fafc", accent: "#166534", tag: "$" },
      { denom: 10,  bg: "#5c6b47", border: "#fef08a", ink: "#f8fafc", accent: "#a16207", tag: "$" },
      { denom: 5,   bg: "#4a6656", border: "#e9d5ff", ink: "#f8fafc", accent: "#6b21a8", tag: "$" },
      { denom: 1,   bg: "#3a5f42", border: "#dcfce7", ink: "#f8fafc", accent: "#14532d", tag: "$" }
    ],
    CNY: [
      { denom: 100, bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "¥" },
      { denom: 50,  bg: "#0f766e", border: "#99f6e4", ink: "#ffffff", accent: "#115e59", tag: "¥" },
      { denom: 20,  bg: "#b45309", border: "#fde68a", ink: "#ffffff", accent: "#78350f", tag: "¥" },
      { denom: 10,  bg: "#1d4ed8", border: "#bfdbfe", ink: "#ffffff", accent: "#1e3a8a", tag: "¥" },
      { denom: 5,   bg: "#7c3aed", border: "#ddd6fe", ink: "#ffffff", accent: "#5b21b6", tag: "¥" },
      { denom: 1,   bg: "#65a30d", border: "#d9f99d", ink: "#111827", accent: "#3f6212", tag: "¥" }
    ],
    JPY: [
      { denom: 10000, bg: "#92400e", border: "#fde68a", ink: "#ffffff", accent: "#78350f", tag: "¥" },
      { denom: 5000,  bg: "#7e22ce", border: "#e9d5ff", ink: "#ffffff", accent: "#581c87", tag: "¥" },
      { denom: 1000,  bg: "#0369a1", border: "#bae6fd", ink: "#ffffff", accent: "#0c4a6e", tag: "¥" }
    ],
    KRW: [
      { denom: 50000, bg: "#d97706", border: "#fef08a", ink: "#111827", accent: "#92400e", tag: "₩" },
      { denom: 10000, bg: "#15803d", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "₩" },
      { denom: 5000,  bg: "#c2410c", border: "#fed7aa", ink: "#ffffff", accent: "#7c2d12", tag: "₩" },
      { denom: 1000,  bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "₩" }
    ],
    GBP: [
      { denom: 50, bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "£" },
      { denom: 20, bg: "#7e22ce", border: "#e9d5ff", ink: "#ffffff", accent: "#581c87", tag: "£" },
      { denom: 10, bg: "#c2410c", border: "#fed7aa", ink: "#ffffff", accent: "#7c2d12", tag: "£" },
      { denom: 5,  bg: "#0d9488", border: "#99f6e4", ink: "#ffffff", accent: "#115e59", tag: "£" }
    ],
    HKD: [
      { denom: 1000, bg: "#ca8a04", border: "#fef08a", ink: "#111827", accent: "#854d0e", tag: "HK$" },
      { denom: 500,  bg: "#92400e", border: "#fde68a", ink: "#ffffff", accent: "#78350f", tag: "HK$" },
      { denom: 100,  bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "HK$" },
      { denom: 50,   bg: "#16a34a", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "HK$" },
      { denom: 20,   bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "HK$" },
      { denom: 10,   bg: "#9333ea", border: "#e9d5ff", ink: "#ffffff", accent: "#6b21a8", tag: "HK$" }
    ],
    SGD: [
      { denom: 1000, bg: "#7e22ce", border: "#e9d5ff", ink: "#ffffff", accent: "#581c87", tag: "S$" },
      { denom: 100,  bg: "#ea580c", border: "#fed7aa", ink: "#ffffff", accent: "#9a3412", tag: "S$" },
      { denom: 50,   bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "S$" },
      { denom: 10,   bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "S$" },
      { denom: 5,    bg: "#16a34a", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "S$" },
      { denom: 2,    bg: "#9333ea", border: "#e9d5ff", ink: "#ffffff", accent: "#6b21a8", tag: "S$" }
    ],
    AUD: [
      { denom: 100, bg: "#15803d", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "A$" },
      { denom: 50,  bg: "#eab308", border: "#fef9c3", ink: "#111827", accent: "#a16207", tag: "A$" },
      { denom: 20,  bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "A$" },
      { denom: 10,  bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "A$" },
      { denom: 5,   bg: "#9333ea", border: "#e9d5ff", ink: "#ffffff", accent: "#6b21a8", tag: "A$" }
    ],
    NZD: [
      { denom: 100, bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "NZ$" },
      { denom: 50,  bg: "#7e22ce", border: "#e9d5ff", ink: "#ffffff", accent: "#581c87", tag: "NZ$" },
      { denom: 20,  bg: "#16a34a", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "NZ$" },
      { denom: 10,  bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "NZ$" },
      { denom: 5,   bg: "#ea580c", border: "#fed7aa", ink: "#ffffff", accent: "#9a3412", tag: "NZ$" }
    ],
    CAD: [
      { denom: 100, bg: "#b45309", border: "#fde68a", ink: "#ffffff", accent: "#78350f", tag: "C$" },
      { denom: 50,  bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "C$" },
      { denom: 20,  bg: "#16a34a", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "C$" },
      { denom: 10,  bg: "#7e22ce", border: "#e9d5ff", ink: "#ffffff", accent: "#581c87", tag: "C$" },
      { denom: 5,   bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "C$" }
    ],
    AED: [
      { denom: 1000, bg: "#b45309", border: "#fde68a", ink: "#ffffff", accent: "#78350f", tag: "AED" },
      { denom: 500,  bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "AED" },
      { denom: 100,  bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "AED" },
      { denom: 50,   bg: "#7e22ce", border: "#e9d5ff", ink: "#ffffff", accent: "#581c87", tag: "AED" },
      { denom: 20,   bg: "#16a34a", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "AED" },
      { denom: 10,   bg: "#0d9488", border: "#99f6e4", ink: "#ffffff", accent: "#115e59", tag: "AED" },
      { denom: 5,    bg: "#ea580c", border: "#fed7aa", ink: "#ffffff", accent: "#9a3412", tag: "AED" }
    ],
    NOK: [
      { denom: 1000, bg: "#9333ea", border: "#e9d5ff", ink: "#ffffff", accent: "#6b21a8", tag: "NOK" },
      { denom: 500,  bg: "#ea580c", border: "#fed7aa", ink: "#ffffff", accent: "#9a3412", tag: "NOK" },
      { denom: 200,  bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "NOK" },
      { denom: 100,  bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "NOK" },
      { denom: 50,   bg: "#16a34a", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "NOK" }
    ],
    SEK: [
      { denom: 1000, bg: "#b45309", border: "#fde68a", ink: "#ffffff", accent: "#78350f", tag: "SEK" },
      { denom: 500,  bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "SEK" },
      { denom: 200,  bg: "#16a34a", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "SEK" },
      { denom: 100,  bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "SEK" },
      { denom: 50,   bg: "#ea580c", border: "#fed7aa", ink: "#ffffff", accent: "#9a3412", tag: "SEK" },
      { denom: 20,   bg: "#9333ea", border: "#e9d5ff", ink: "#ffffff", accent: "#6b21a8", tag: "SEK" }
    ],
    DKK: [
      { denom: 1000, bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "DKK" },
      { denom: 500,  bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "DKK" },
      { denom: 200,  bg: "#16a34a", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "DKK" },
      { denom: 100,  bg: "#ea580c", border: "#fed7aa", ink: "#ffffff", accent: "#9a3412", tag: "DKK" },
      { denom: 50,   bg: "#7e22ce", border: "#e9d5ff", ink: "#ffffff", accent: "#581c87", tag: "DKK" }
    ],
    ISK: [
      { denom: 10000, bg: "#0284c7", border: "#bae6fd", ink: "#ffffff", accent: "#075985", tag: "ISK" },
      { denom: 5000,  bg: "#7e22ce", border: "#e9d5ff", ink: "#ffffff", accent: "#581c87", tag: "ISK" },
      { denom: 2000,  bg: "#ea580c", border: "#fed7aa", ink: "#ffffff", accent: "#9a3412", tag: "ISK" },
      { denom: 1000,  bg: "#dc2626", border: "#fecaca", ink: "#ffffff", accent: "#991b1b", tag: "ISK" },
      { denom: 500,   bg: "#16a34a", border: "#bbf7d0", ink: "#ffffff", accent: "#14532d", tag: "ISK" }
    ]
  };

  function getBanknotesForZone(zoneOrCode) {
    const cur = getCurrencyForZone(zoneOrCode);
    return {
      currency: cur,
      notes: WORLD_BANKNOTES[cur.code] || WORLD_BANKNOTES.CHF
    };
  }

  // Decomposes a canonical CHF enemy loot reward into authentic local-currency banknote bills (e.g. CHF 10, 20, 50, 100, 200, 1000 in Zürich!)
  function decomposeLocalBanknotes(chfAmount, zoneOrCode, maxNotes = 6) {
    const { currency, notes } = getBanknotesForZone(zoneOrCode);
    const rate = currency.rate || 1;
    const smallest = notes[notes.length - 1];
    const minDenom = smallest.denom;
    let remLocal = Math.max(minDenom, Math.round((Number(chfAmount) || 0) * rate / minDenom) * minDenom);
    const out = [];
    for (let i = 0; i < notes.length && remLocal >= minDenom; i++) {
      const n = notes[i];
      while (remLocal >= n.denom && out.length < maxNotes) {
        out.push({
          denom: n.denom,
          chfValue: n.denom / rate,
          currencyCode: currency.code,
          symbol: currency.symbol,
          tag: n.tag,
          bg: n.bg,
          border: n.border,
          ink: n.ink,
          accent: n.accent
        });
        remLocal -= n.denom;
      }
    }
    // If very large boss drop left remainder after maxNotes bills, roll into the highest bill(s) so player gets full value cleanly!
    if (remLocal >= minDenom && out.length > 0) {
      const biggest = notes[0];
      while (remLocal >= biggest.denom && out.length < maxNotes + 4) {
        out.push({
          denom: biggest.denom,
          chfValue: biggest.denom / rate,
          currencyCode: currency.code,
          symbol: currency.symbol,
          tag: biggest.tag,
          bg: biggest.bg,
          border: biggest.border,
          ink: biggest.ink,
          accent: biggest.accent
        });
        remLocal -= biggest.denom;
      }
    }
    if (out.length === 0) {
      out.push({
        denom: smallest.denom,
        chfValue: smallest.denom / rate,
        currencyCode: currency.code,
        symbol: currency.symbol,
        tag: smallest.tag,
        bg: smallest.bg,
        border: smallest.border,
        ink: smallest.ink,
        accent: smallest.accent
      });
    }
    return out;
  }

  // Authentic real-world local shop item costs (in canonical CHF base — displayed in local currency!)
  const REAL_LOCAL_SHOP_PRICES = {
    // --- SWITZERLAND (Zürich / Geneva / Basel / Alps — Authentic Swiss Prices!) ---
    watch_sbb_hb: 220, hb_birchermuesli: 16, ovomaltine: 11,
    fondue_chuchi: 38, luxemburgerli: 24, truffles: 28,
    book_stone_hands: 38, book_dragon_feet: 42, book_acro_circus: 38, book_grand_slam: 36, mana_tome_potion: 32,
    bratwurst: 16, sternen_raclette: 30, rivella: 10,
    masoala_bowl: 28, penguin_pop: 12,
    uto_rosti: 36, punsch: 14,
    oerlikon_box: 75, berner_platte_oerl: 36, momos: 22,
    zsc_check: 68, arena_fries: 14,
    train_google_1: 85, microkitchen: 16,
    gear_hydro_zh: 680, gear_swim_zh: 48, thermal_soak: 42, badi_cervelat: 15,
    clouds_menu: 48, sky_truffle: 22,
    duty_watch_pilot: 760, duty_toblerone: 28, jet_espresso: 12,
    gear_ski_lu: 85, chugelipastete: 36, lu_birnenweggen: 14,
    gear_ski_top: 90, alplermagronen: 32, titlis_nuss: 16,
    gear_para: 165, thermal_tea: 22, para_ovo: 13,
    train_roche: 90, basler_mehlsuppe: 28, laeckerli: 18,
    gear_hydro_ge: 680, leman_swim: 48, fondue_paquis: 36, perche_leman: 32,
    train_cern_lhc: 120, cern_papet: 32,
    train_cscs: 85, risotto_ticino: 34,
    gear_hydro_ti: 680, lido_swim: 48, polenta: 32, vermicelli_ti: 18,
    learn_swiss_course: 65, badi_pommes: 14,
    interlaken_pass: 42, interlaken_para: 165, meiringen_meringue: 16,
    eth_train: 85, power_rosti: 28, eth_mana_flask: 22,
    karlsturm_climb: 75, zuri_geschnetzeltes: 44, zuri_tirggel: 18,
    opera_fencing: 88, boogg_champagne: 42, encore_mana: 24,
    halberd_tactics: 82, platzspitz_flamm: 32, tell_manual: 34,
    honggerberg_quantum: 90, fusion_meal: 28, elink_espresso: 12,
    usz_biomed: 85, irchel_bowl: 26, usz_medkit: 28,
    mech_mana_cell: 38, drone_ai_train: 95,
    gear_hydro_river: 680, gear_swim_river: 48, limmat_egli: 36, river_spray_mana: 18,
    canton_seal_dispatch: 28, canton_fondue: 34, canton_raclette: 32, canton_watch_pilot: 760, canton_biberli: 18,
    // Bahnhofstrasse Flagship Luxury Boutiques (sum of 5 first items = 38+240+320+380+38 = 1,016 <= 1,200)
    boutique_sbb: 240, boutique_federer: 480, boutique_pilot: 780, boutique_tourbillon: 2400, federer_salon_briefing: 45, horology_pralines: 32,
    couture_trench: 320, couture_tuxedo: 540, couture_boots: 420, couture_champagne: 42,
    jewel_sapphire_ring: 380, jewel_edelweiss_brooch: 680, jewel_gold_cufflinks: 520, jewel_velvet_truffles: 38,
    forest_ranger_train: 75, forest_chanterelle: 32, forest_tonic: 22,
    heidi_edelweiss_meal: 28, schwanli_milk: 16,

    // --- SAN FRANCISCO & SILICON VALLEY (USD — Authentic Bay Area Prices!) ---
    sf_chowder: 26, sf_pour_over: 12, sf_bay_hydro: 290,
    sv_ai_audit: 65, sv_ai_drone: 580, sv_matcha: 11,
    sv_demo_pitch: 55, sv_founder_hoodie: 210, sv_cold_brew: 11,
    sv_a16z_series_a: 75, sv_angel_ticket: 480, sv_philz_coffee: 12,
    sv_microkitchen: 18, sv_tpu_training: 95, sv_campus_boba: 11,
    sv_gpu_lockdown: 80, sv_leather_jacket: 850, sv_wafer_cell: 36,
    ai_keynote: 145, boba_sv: 11,
    meta_epic_bowl: 18, meta_llama_sprint: 85, meta_philz_mint: 11,
    tesla_cyber_burger: 22, tesla_fsd_tune: 92, tesla_megapack_brew: 11,
    gc_cafe_brunch: 22, gc_orb_tour: 88, gc_matcha_tonic: 11,

    // --- SHANGHAI (CNY CN¥ — Authentic Shanghai Luxury Mall vs Local Coffee Pricing!) ---
    peace_jazz_tea: 34, sh_wushu: 58, xiaolongbao: 14,
    ifc_arabica: 16, ifc_watch_training: 68, ifc_manner: 5,
    swfc_hyatt_tea: 32, swfc_glass_walk: 72, swfc_cloud_soda: 8,
    pearl_revolving_feast: 36, jinmao_skywalk: 70, pearl_rose_tea: 8,
    roastery_flight: 24, plaza66_couture: 185, seesaw_dirty: 6,
    anfu_croissant: 18, zikawei_manual: 55, wukang_gelato: 6,
    northbund_bistro: 32, huangpu_swim: 42, heytea_grape: 5,
    fudan_seminar: 52, daxue_brunch: 16, chagee_tea: 5,
    zj_ai_overclock: 65, zj_espresso: 15, zj_electrolyte: 8,
    kerry_craft: 22, century_sprint: 56, maglev_energy: 8,
    tsutaya_matcha: 20, qiantan_skytrack: 62, expo_oolong: 5,
    hsr_lounge_meal: 22, luckin_coconut: 4,
    mu_vip_noodle: 42, sunrise_tea_gift: 26,
    cloud9_teaset: 18, zhongshan_running: 50, changning_tea: 5,
    century_atrium_meal: 24, century_transit_guide: 52, century_coffee: 6,
    fudan_danyuan_set: 14, fudan_guanghua_lec: 48, fudan_latte: 6,
    sjtu_canteen_feast: 14, sjtu_robotics_lab: 50, sjtu_milk_tea: 5,
    disney_turkey_leg: 24, disney_tron_pass: 68, disney_pawpsicle: 9,
    lego_brick_burger: 20, lego_monkie_mech: 62, lego_brick_soda: 8,
    yuyuan_crab_bun: 18, yuyuan_nine_bridge: 54, yuyuan_pear_syrup: 6,
    xtd_brunch_set: 28, xtd_fashion_pass: 66, xtd_espresso_tonic: 8,
    nj_shendacheng: 16, nj_wingon_vip: 58, nj_white_rabbit: 6,
    zjj_grandma_zongzi: 15, zjj_watertown_scroll: 52, zjj_smoked_bean_tea: 5,

    // --- DEDICATED GLOBAL CITY SHOPS (Local Real Cost!) ---
    paris_drop: 16, steak_frites: 34,
    munich_brezn: 26, apfelschorle: 9,
    london_mi6: 32, savile_suit: 520,
    toronto_quantum: 82, poutine: 18,
    van_salmon: 28, gear_hydro_van: 640, van_swim: 42,
    chilli_crab: 46, kopi_kaya: 9,
    tokyo_dojo: 72, tonkotsu: 14,
    syd_swim: 42, gear_hydro_syd: 660, meat_pie: 16,
    seoul_kbbq: 26, seoul_tkd: 64, seoul_ginseng: 14
  };

  // =========================================================================
  // AAA GLOBAL CITY SHOP EXPANSION: 210+ AUTHENTIC LOCAL VENUES ACROSS ALL 30
  // NON-SHANGHAI METROPOLISES (PARIS, TOKYO, LONDON, NYC, HK, SEOUL, SINGAPORE,
  // SYDNEY, VANCOUVER, TORONTO, DUBAI, BARCELONA, ROME, MILAN, BERLIN, MUNICH,
  // VIENNA, AMSTERDAM, MADRID, LISBON, OSLO, STOCKHOLM, COPENHAGEN, HELSINKI,
  // REYKJAVÍK, DUBLIN, BRUSSELS, LUXEMBOURG, AUCKLAND & BEIJING!)
  // =========================================================================
  function registerGlobalVenue(id, country, voiceLang, theme, accent, wall, name, keeper, greeting, meal, mealPrice, mealStat, trainName, trainPrice, trainStat, drink, drinkPrice) {
    if (SHOPS[id]) return;
    const items = [
      { id: `${id}_meal`, name: `${meal} (FULL HP & MP!)`, price: mealPrice, desc: `FULL HP & FULL MP, +10 MAX HP, +6 ${mealStat.toUpperCase()}`, stats: { hp: 999, mp: 999, maxHp: 10, [mealStat]: 6 } }
    ];
    if (trainName) {
      items.push({ id: `${id}_train`, name: `${trainName} (+1 SKILL LEVEL!)`, price: trainPrice, trainingId: `tr_${id}`, grantLevels: 1, desc: `+1 SKILL LEVEL! +7 ${trainStat.toUpperCase()}, +5 DEFENSE`, stats: { hp: 999, [trainStat]: 7, defense: 5 } });
    }
    items.push({ id: `${id}_drink`, name: `${drink} (+70 HP / +95 MP)`, price: drinkPrice, takeaway: true, desc: "[TAKEAWAY] +70 HP & +95 MP [U]", stats: { hp: 70, mp: 95 } });
    SHOPS[id] = {
      id,
      country,
      voiceLang,
      voiceGreeting: greeting,
      name,
      theme: theme || "cafe",
      wallColor: wall || "#1e293b",
      floorColor: theme === "luxury" ? "#f8fafc" : "#fffbeb",
      accentColor: accent || "#0284c7",
      keeperName: keeper,
      keeperHair: "#1c1917",
      keeperApron: accent || "#0284c7",
      keeperShirt: "#ffffff",
      greeting,
      buyQuote: "Authentic local power unlocked!",
      poorQuote: "Need more local currency!",
      dineIn: true,
      items
    };
  }

  const GLOBAL_CITY_VENUES = [
    // --- PARIS (FR — 9 new unique venues) ---
    ["paris_laduree", "FR", "fr-FR", "luxury", "#10b981", "#064e3b", "LADURÉE CHAMPS-ÉLYSÉES • MAISON MACARON", "CHEF PIERRE (LADURÉE)", "Bonjour! Bienvenue chez Ladurée Champs-Élysées!", "🥐 ROSE MACARON & CHAMPAGNE BRUNCH", 32, "will", "⚔️ MUSKETEER RAPIER DUEL MANUAL", 68, "agility", "☕ ISPAHAN ROSE LATTE", 9],
    ["paris_flore", "FR", "fr-FR", "cafe", "#991b1b", "#450a0a", "CAFÉ DE FLORE • SAINT-GERMAIN & SORBONNE", "MAÎTRE LUC (FLORE)", "Bonjour! Café de Flore, cœur du Quartier Latin!", "🥖 STEAK TARTARE & ONION SOUP", 28, "will", "📚 SORBONNE PHILOSOPHY & TACTICS", 64, "will", "☕ CAFÉ CRÈME SAINT-GERMAIN", 7],
    ["paris_angelina", "FR", "fr-FR", "luxury", "#ca8a04", "#422006", "ANGELINA RIVOLI • LOUVRE & OPÉRA", "CLAIRE (ANGELINA)", "Bienvenue rue de Rivoli! Goûtez notre Chocolat L'Africain!", "🍫 MONT-BLANC & CHOCOLAT L'AFRICAIN", 29, "will", "🎨 LOUVRE RENAISSANCE FOCUS", 66, "defense", "☕ CHOCOLAT CHAUD TO-GO", 8],
    ["paris_marais", "FR", "fr-FR", "cafe", "#15803d", "#14532d", "L'AS DU FALLAFEL & BOULANGERIE POILÂNE • LE MARAIS", "DAVID (LE MARAIS)", "Salut! Le meilleur falafel et pain Poilâne du Marais!", "🥙 MARAIS FALAFEL & SOURDOUGH FEAST", 22, "strength", "🥋 SAVATE FRENCH BOXING CLINIC", 62, "kick", "🍋 CITRON PRESSÉ FRAIS", 6],
    ["paris_montmartre", "FR", "fr-FR", "cafe", "#dc2626", "#7f1d1d", "CAFÉ DES DEUX MOULINS • MONTMARTRE", "AMÉLIE (MONTMARTRE)", "Bonjour de Montmartre! Crème brûlée fraîche!", "🍮 CRÈME BRÛLÉE & CONFIT DE CANARD", 26, "agility", null, 0, "will", "☕ ESPRESSO SACRÉ-CŒUR", 6],
    ["paris_lafayette", "FR", "fr-FR", "luxury", "#1d4ed8", "#1e1b4b", "GALERIES LAFAYETTE • LA DÉFENSE & HAUSSMANN", "SOPHIE (LAFAYETTE)", "Bienvenue aux Galeries Lafayette Coupole!", "🥂 HAUTE COUTURE GOURMET PLATE", 34, "defense", "💎 PARISIAN COUTURE GUARD DRILL", 70, "defense", "🍵 MARIAGE FRÈRES MARCO POLO TEA", 9],
    ["paris_versailles", "FR", "fr-FR", "luxury", "#d97706", "#78350f", "MAISON ROYALE DE THÉ • VERSAILLES", "MARQUIS HENRI", "Bienvenue au Château de Versailles!", "👑 ROYAL HALL OF MIRRORS BANQUET", 36, "will", "⚜️ SUN KING ROYAL GUARD FORM", 74, "strength", "🫖 VERSAILLES ORANGE BLOSSOM TEA", 9],
    ["paris_cdg_dutyfree", "FR", "fr-FR", "luxury", "#0284c7", "#0f172a", "BUY PARIS DUTY FREE • CDG / ORLY TERMINAL", "CONCIERGE MARC", "Bon voyage depuis Paris Aéroport!", "🥐 AIR FRANCE VIP LOUNGE PLATE", 30, "agility", null, 0, "will", "☕ EXPRESS ROISSY ESPRESSO", 8],

    // --- TOKYO (JP — 10 new unique venues) ---
    ["tokyo_ichiran", "JP", "ja-JP", "cafe", "#dc2626", "#450a0a", "ICHIRAN SHIBUYA 一蘭渋谷 & TSUTAYA SKY", "CHEF KENJI (一蘭)", "いらっしゃいませ！渋谷一蘭の天然とんこつラーメン！", "🍜 SHIBUYA TONKOTSU RAMEN & GYOZA", 18, "strength", "⚡ SHIBUYA SCRAMBLE SPEED STEP", 62, "agility", "🍵 ICED SHIBUYA MATCHA LATTE", 6],
    ["tokyo_shinjuku", "JP", "ja-JP", "cafe", "#b91c1c", "#1c1917", "OMOIDE YOKOCHO IZAKAYA 新宿思い出横丁", "MASTER TAKA (新宿)", "ようこそ新宿へ！炭火焼き鳥とハイボール！", "🍢 CHARCOAL YAKITORI & WGYU SKEWERS", 22, "punch", "🥊 KABUKICHO STREET BRAWL FORM", 64, "punch", "🍋 YUZU HIGHBALL SODA (0%)", 6],
    ["tokyo_ginza", "JP", "ja-JP", "luxury", "#ca8a04", "#0f172a", "GINZA SIX 銀座シックス & SUKIYABASHI OMAKASE", "ITAMAE JIRO (銀座)", "銀座へようこそ。極上おまかせ握りをどうぞ。", "🍣 GINZA BLUEFIN OMAKASE SUSHI SET", 38, "will", "⚔️ BUSHIDO PRECISION BLADE FORM", 72, "agility", "🍵 GYOKURO IMPERIAL GREEN TEA", 9],
    ["tokyo_akiba", "JP", "ja-JP", "tech", "#0284c7", "#0f172a", "AKIHABARA YODOBASHI 秋葉原 & SUPER POTATO", "AKIRA (秋葉原)", "アキバへようこそ！レトロゲームと最新ガジェット！", "🍛 AKIBA KATSU CURRY & MELONPAN", 17, "agility", "🤖 CYBER-SHINOBI COMBO CIRCUIT", 64, "agility", "⚡ AKIBA NEON ENERGY SODA", 6],
    ["tokyo_asakusa", "JP", "ja-JP", "heritage", "#b91c1c", "#7f1d1d", "ASAKUSA NAKAMISE 浅草仲見世 & SENSO-JI TEA", "HANA (浅草)", "浅草寺へようこそ！揚げたて天丼と抹茶をどうぞ。", "🍤 ASAKUSA TEMPURA TENDON & MATCHA", 20, "will", "🥋 EDO SAMURAI IAIJUTSU SCROLL", 66, "strength", "🍡 WARM NINGYO-YAKI & HOJICHA", 6],
    ["tokyo_roppongi", "JP", "ja-JP", "luxury", "#7c3aed", "#1e1b4b", "ROPPONGI HILLS MORI ART CAFÉ 六本木ヒルズ", "YUKI (六本木)", "六本木ヒルズへようこそ！東京タワーを一望！", "🥩 A5 KOBE WAGYU TEPPANYAKI", 36, "strength", null, 0, "will", "☕ ROPPONGI NIGHT POUR-OVER", 8],
    ["tokyo_ueno", "JP", "ja-JP", "cafe", "#ea580c", "#431407", "UENO AMEYOKO MARKET 上野アメ横 & PARK CAFÉ", "SATO (アメ横)", "いらっしゃい！アメ横名物の海鮮丼だ！", "🦀 AMEYOKO KAISENDON SEAFOOD BOWL", 19, "defense", "🥋 KODOKAN JUDO THROW MANUAL", 62, "strength", "🍵 UENO SAKURA SENCHA", 5],
    ["tokyo_utokyo", "JP", "ja-JP", "books", "#1d4ed8", "#172554", "UTOKYO AKAMON CAFÉ 東京大学赤門 & WASEDA BOOKS", "PROF. HARADA (東大)", "東京大学赤門へようこそ！知性と武の融合を！", "🍱 AKAMON SCHOLAR BENTO & SOBA", 16, "will", "📚 IMPERIAL UNIVERSITY TACTICS", 60, "will", "☕ YASUDA HALL DRIP COFFEE", 5],
    ["tokyo_odaiba", "JP", "ja-JP", "tech", "#06b6d4", "#0c4a6e", "ODAIBA GUNDAM BASE お台場 & SHINAGAWA SONY", "KEN (お台場)", "お台場レインボーブリッジへようこそ！", "🍔 TOKYO BAY TERIYAKI WAGYU BURGER", 20, "punch", "🤖 MECHA PILOT REFLEX BOOST", 65, "defense", "🥤 RAMUNE MARBLE SODA", 5],
    ["tokyo_hnd_dutyfree", "JP", "ja-JP", "luxury", "#0284c7", "#0f172a", "HANEDA / NARITA TIAT DUTY FREE 羽田・成田免税", "CONCIERGE AYA", "ご搭乗ありがとうございます！日本のお土産をどうぞ。", "🍱 SHINKANSEN & JAL FIRST BENTO", 24, "agility", null, 0, "will", "🍵 SHIZUOKA BOTANICAL MATCHA", 7],

    // --- LONDON (GB — 9 new unique venues) ---
    ["london_harrods", "GB", "en-GB", "luxury", "#15803d", "#052e16", "HARRODS FOOD HALLS • KNIGHTSBRIDGE & KENSINGTON", "BUTLER ARTHUR", "Good day! Welcome to Harrods Food Halls, Knightsbridge!", "🫖 ROYAL AFTERNOON TEA & SCONES", 34, "will", "🛡️ ROYAL GUARD HALBERD STANCE", 70, "defense", "☕ EARL GREY IMPERIAL FLASK", 9],
    ["london_borough", "GB", "en-GB", "cafe", "#b45309", "#451a03", "BOROUGH MARKET ARTISANS • SOUTH BANK", "CHEF OLIVER", "Cheers mate! Fresh Monmouth coffee and gourmet pies!", "🥧 ARTISAN STEAK & ALE PIE FEAST", 24, "strength", "🥊 THAMES BARE-KNUCKLE BOXING", 64, "punch", "☕ MONMOUTH FLAT WHITE", 7],
    ["london_soho", "GB", "en-GB", "cafe", "#dc2626", "#450a0a", "DISHOOM SOHO & RONNIE SCOTT'S JAZZ BAR", "PRIYA (SOHO)", "Welcome to Soho! House Black Daal and hot chai!", "🍛 DISHOOM RUBY CURRY & BACON NAAN", 25, "punch", "🎷 SOHO JAZZ RHYTHM FOOTWORK", 62, "agility", "☕ HOUSE CHAI MASALA", 6],
    ["london_camden", "GB", "en-GB", "cafe", "#7c3aed", "#2e1065", "CAMDEN LOCK STREET FOOD & ROCK MARKET", "SID (CAMDEN)", "Oi! Welcome to Camden Lock — best street eats in North London!", "🐟 FISH & CHIPS WITH MUSHY PEAS", 20, "strength", "⚡ PUNK ROCK BRAWL DRIVE", 60, "kick", "🍺 GINGER BEER CRAFT BREW (0%)", 6],
    ["london_shoreditch", "GB", "en-GB", "tech", "#0284c7", "#0f172a", "BRICK LANE BEIGEL BAKE & SHOREDITCH ROASTERS", "MIA (SHOREDITCH)", "Morning! Hot salt beef beigels fresh out the oven!", "🥯 SALT BEEF BEIGEL & AVO TOAST", 19, "agility", null, 0, "will", "☕ EAST LONDON OAT CORTADO", 6],
    ["london_canary", "GB", "en-GB", "luxury", "#1e3a8a", "#0f172a", "THE IVY IN THE PARK • CANARY WHARF & CITY", "CONCIERGE JAMES", "Welcome to Canary Wharf! Crisp dining for City legends!", "🥩 BEEF WELLINGTON EXECUTIVE COURSE", 36, "defense", "💼 MI6 CLOSE-QUARTERS COUNTER", 72, "agility", "☕ CITY DOUBLE ESPRESSO", 8],
    ["london_bloomsbury", "GB", "en-GB", "books", "#92400e", "#451a03", "WATERSTONES GOWER ST • UCL & BRITISH MUSEUM", "DR. ELEANOR", "Welcome to Bloomsbury! Ancient lore and fine tea!", "🥪 BRITISH MUSEUM HERITAGE TEA SET", 22, "will", "📚 ROSETTA STONE MARTIAL CODEX", 66, "will", "🍵 ENGLISH BREAKFAST BREW", 6],
    ["london_greenwich", "GB", "en-GB", "heritage", "#0369a1", "#0c4a6e", "ROYAL OBSERVATORY TEA ROOM • GREENWICH 0°", "CAPTAIN HARVEY", "Standing right on the Prime Meridian! Welcome!", "🥧 CUTTY SARK MARITIME ROAST", 24, "defense", null, 0, "will", "🫖 MERIDIAN SPICED TEA", 6],
    ["london_lhr_dutyfree", "GB", "en-GB", "luxury", "#1d4ed8", "#0f172a", "WORLD DUTY FREE • HEATHROW T5 & LCY", "CONCIERGE CLAIRE", "Welcome to London Heathrow! Safe travels!", "🥐 CONCORDE ROOM VIP PLATTER", 30, "will", null, 0, "will", "☕ HEATHROW T5 BARISTA BREW", 8],

    // --- NEW YORK CITY (US — 10 new unique venues) ---
    ["nyc_katz", "US", "en-US", "cafe", "#dc2626", "#7f1d1d", "KATZ'S DELICATESSEN • LOWER EAST & SOHO", "JAKE (KATZ'S)", "Hey! Pastrami on rye, piled sky-high — NYC classic!", "🥪 MILE-HIGH PASTRAMI ON RYE", 29, "strength", "🥊 BRONX BOMBER UPPERCUT DRILL", 66, "punch", "🥤 DR. BROWN'S BLACK CHERRY SODA", 6],
    ["nyc_joes_pizza", "US", "en-US", "cafe", "#ea580c", "#7c2d12", "JOE'S PIZZA GREENWICH VILLAGE & NYU", "TONY (JOE'S)", "Two slices hot out the deck oven! Greenwich Village legend!", "🍕 CLASSIC NY PEPPERONI PIE FEAST", 20, "agility", "🛹 NYC SKATE-PUNK KICKFLIP FORM", 62, "kick", "☕ VILLAGE COLD BREW", 6],
    ["nyc_balthazar", "US", "en-US", "luxury", "#991b1b", "#450a0a", "BALTHAZAR SOHO & CAST-IRON GALLERIES", "CHEF JEAN (SOHO)", "Welcome to Balthazar SoHo! Fresh oysters and brioche!", "🦞 SOHO RAW BAR & STEAK FRITES", 38, "will", null, 0, "will", "☕ SOHO ESPRESSO TONIC", 8],
    ["nyc_delmonicos", "US", "en-US", "luxury", "#1e3a8a", "#0f172a", "DELMONICO'S WALL ST • FINANCIAL DISTRICT", "VICTOR (WALL ST)", "Welcome to Wall Street! Power lunch for market titans!", "🥩 DELMONICO RIBEYE & BAKED ALASKA", 40, "strength", "💼 WALL ST IRON-WILL FOCUS", 74, "defense", "☕ DOUBLE RISTRETTO RESERVE", 8],
    ["nyc_chelsea", "US", "en-US", "cafe", "#0284c7", "#0c4a6e", "CHELSEA MARKET LOBSTER & HUDSON YARDS", "MARIA (CHELSEA)", "Fresh Maine lobster rolls right under the High Line!", "🦞 CHELSEA MARKET LOBSTER ROLL", 32, "agility", "⚡ HIGH LINE PARKOUR VAULT", 66, "agility", "🧋 ARTISAN MATCHA LEMONADE", 7],
    ["nyc_luger", "US", "en-US", "luxury", "#78350f", "#451a03", "PETER LUGER BROOKLYN & DUMBO ROASTERS", "SAM (BROOKLYN)", "Cash only in Williamsburg! Dry-aged porterhouse!", "🥩 BROOKLYN PORTERHOUSE STEAK", 42, "strength", "🥊 BROOKLYN BRIDGE HEAVYWEIGHT", 70, "punch", "☕ DUMBO ROASTERY NITRO BREW", 7],
    ["nyc_sylvias", "US", "en-US", "cafe", "#ca8a04", "#713f12", "SYLVIA'S SOUL FOOD • HARLEM 125TH & APOLLO", "MAMA SYLVIA", "Welcome to Harlem! World-famous soul food and gospel groove!", "🍗 HARLEM CRISPY CHICKEN & WAFFLES", 24, "strength", "🎵 APOLLO GROOVE COUNTERFLOW", 64, "agility", "🍑 SWEET GEORGIA PEACH TEA", 6],
    ["nyc_columbia", "US", "en-US", "books", "#1d4ed8", "#172554", "HUNGARIAN PASTRY SHOP • COLUMBIA UNIV", "PROF. CLAIRE", "Morningside Heights classic! Strong coffee and wisdom!", "🥐 COLUMBIA PASTRY & SCHOLARS PLATE", 20, "will", "🎓 IVY LEAGUE STRATEGY CODEX", 64, "will", "☕ VIENNESE CAMPUS MOCHA", 6],
    ["nyc_grand_central", "US", "en-US", "heritage", "#0f766e", "#134e4a", "GRAND CENTRAL OYSTER BAR & FIFTH AVE", "CHEF LOUIS", "Under the Guastavino tiles since 1913! Welcome!", "🦪 GRAND CENTRAL OYSTER STEW", 30, "defense", null, 0, "will", "☕ MIDTOWN EXPRESS LATTE", 7],
    ["nyc_jfk_dutyfree", "US", "en-US", "luxury", "#0284c7", "#0f172a", "DFS TERMINAL 4 DUTY FREE • JFK & LGA", "AGENT DEREK", "Flying out of New York? Grab your lounge fuel!", "🍔 SHAKE SHACK JFK DOUBLE STACK", 24, "strength", null, 0, "will", "☕ BLUE BOTTLE JET FUEL", 7],
    ["nyc_ewr_dutyfree", "US", "en-US", "cafe", "#1d4ed8", "#0f172a", "NEWARK EWR TERMINAL A • JERSEY DINER", "CHEF TONY (EWR)", "Welcome to Newark Liberty EWR! United hub across the Hudson from Manhattan!", "🥪 JERSEY TAYLOR HAM & BAGEL PLATE", 22, "strength", "⚡ HUDSON EXPRESS DASH", 64, "agility", "☕ NEWARK TERMINAL A COLD BREW", 6],

    // --- HONG KONG (HK — 8 new unique venues) ---
    ["hk_lanfongyuen", "HK", "zh-HK", "cafe", "#15803d", "#14532d", "蘭芳園 LAN FONG YUEN • 中環絲襪奶茶", "UNCLE LAM (蘭芳園)", "唔該！中環老字號絲襪奶茶配豬扒包！", "🥪 PORK CHOP BUN & SILK MILK TEA", 16, "agility", "🥋 WING CHUN CHAIN-PALM SCROLL", 64, "punch", "🧋 ICED SILK-STOCKING MILK TEA", 5],
    ["hk_peninsula", "HK", "zh-HK", "luxury", "#ca8a04", "#422006", "THE PENINSULA TST 半島酒店 & HARBOUR CITY", "CONCIERGE WONG", "歡迎光臨尖沙咀半島酒店！維港頂級下午茶！", "🫖 PENINSULA GOLDEN HIGH TEA", 36, "will", "🐉 KOWLOON DRAGON STRIKE", 72, "strength", "🍵 IRON GODDESS TIEGUANYIN", 9],
    ["hk_mongkok", "HK", "zh-HK", "cafe", "#dc2626", "#7f1d1d", "MONG KOK DAI PAI DONG 旺角廟街煲仔飯", "BOSS CHEN (旺角)", "歡迎嚟到旺角！炭火臘味煲仔飯同雞蛋仔！", "🍲 CHARCOAL CLAYPOT RICE & WAFFLE", 15, "strength", "🥊 KOWLOON STREET KUNG FU", 62, "kick", "🍋 HK ICED LEMON TEA 凍檸茶", 5],
    ["hk_wanchai", "HK", "zh-HK", "heritage", "#b45309", "#78350f", "KAM'S ROAST GOOSE 甘牌燒鵝 • 灣仔", "CHEF KAM (灣仔)", "米芝蓮一星灣仔甘牌燒鵝，新鮮出爐！", "🍖 MICHELIN ROAST GOOSE RICE", 22, "strength", null, 0, "will", "🍵 CHRYSANTHEMUM PU-ERH TEA", 5],
    ["hk_causeway", "HK", "zh-HK", "mall", "#db2777", "#831843", "SOGO CAUSEWAY BAY 銅鑼灣崇光 & 利強記", "MEI (銅鑼灣)", "銅鑼灣最旺購物中心！脆皮雞蛋仔即叫即做！", "🥟 DIM SUM HAR GOW & EGG WAFFLE", 20, "agility", "⚡ CAUSEWAY BAY FLASH COMBO", 64, "agility", "🧋 BROWN SUGAR BOBA MILK", 6],
    ["hk_peak", "HK", "zh-HK", "luxury", "#0284c7", "#0c4a6e", "THE PEAK LOOKOUT 太平山頂餐廳", "CHEF VICTOR", "太平山頂俯瞰維多利亞港全景！", "🥩 VICTORIA HARBOUR SKYLINE GRILL", 32, "will", null, 0, "will", "☕ PEAK TRAM CLOUD LATTE", 8],
    ["hk_uni", "HK", "zh-HK", "books", "#1e3a8a", "#172554", "HKU / CUHK / HKUST CAMPUS BOOKSHOP & DIM SUM", "PROF. LEUNG", "歡迎來到香港大學與中文大學書院！", "🥟 UNIVERSITY CANTEEN DIM SUM SET", 14, "will", "🎓 BAY AREA SCHOLAR MARTIAL ART", 60, "will", "☕ HONG KONG YUENYEUNG 鴛鴦", 5],
    ["hk_hkg_dutyfree", "HK", "zh-HK", "luxury", "#0f766e", "#0f172a", "DUTY ZERO SKYPIER • HONG KONG INT'L (HKG)", "CAPTAIN HO", "歡迎蒞臨香港國際機場！旅途愉快！", "🍜 CATHAY PIER NOODLE BAR DAN DAN", 24, "agility", null, 0, "will", "🍵 SKYPIER OOLONG COLD BREW", 7],

    // --- SEOUL (KR — 8 new unique venues) ---
    ["seoul_gwangjang", "KR", "ko-KR", "cafe", "#ea580c", "#7c2d12", "GWANGJANG MARKET 광장시장 • BINDAETTEOK", "IMO SUN (광장시장)", "어서오세요! 광장시장 바삭한 녹두빈대떡과 마약김밥!", "🥞 CRISPY BINDAETTEOK & GIMBAP", 16, "strength", "🥋 TAEKWONDO SPINNING KICK", 62, "kick", "🥤 SWEET SIKHYE RICE PUNCH", 5],
    ["seoul_gangnam", "KR", "ko-KR", "luxury", "#7c3aed", "#1e1b4b", "COEX STARFIELD LIBRARY 강남 코엑스 & HANWOO", "CHEF MIN (강남)", "강남 코엑스 별마당 도서관에 오신 걸 환영합니다!", "🥩 1++ HANWOO KOREAN BBQ FEAST", 36, "strength", "⚡ GANGNAM CYBER-OPS REFLEX", 70, "agility", "☕ GANGNAM ICED AMERICANO", 7],
    ["seoul_hongdae", "KR", "ko-KR", "cafe", "#db2777", "#831843", "HONGDAE INDIE K-BBQ 홍대 & CHIMAEK", "JI-HOON (홍대)", "홍대 스트릿에 어서와! 바삭한 치맥과 노래방!", "🍗 HONEY-GARLIC KOREAN FRIED CHICKEN", 19, "agility", "🕺 K-POP STREET DANCE DODGE", 62, "agility", "🧋 STRAWBERRY CLOUD LATTE", 6],
    ["seoul_seongsu", "KR", "ko-KR", "cafe", "#0f766e", "#134e4a", "SEONGSU-DONG ROASTERY 성수동 카페거리", "SOO-JIN (성수)", "성수동 감성 카페에 오신 걸 환영해요!", "🥐 SALT BREAD & SPECIALTY BRUNCH", 20, "will", null, 0, "will", "☕ SEONGSU EINSPÄNNER", 6],
    ["seoul_hanok", "KR", "ko-KR", "heritage", "#b45309", "#78350f", "BUKCHON HANOK TEA HOUSE 북촌 한옥찻집", "MASTER KIM", "광화문과 북촌 한옥마을에서 전통차를 즐겨보세요.", "🍲 ROYAL BIBIMBAP & GINSENG SOUP", 24, "will", "🥋 HWARANG ROYAL GUARD FORM", 66, "defense", "🍵 OMIAJA FIVE-FLAVOR TEA", 6],
    ["seoul_yongsan", "KR", "ko-KR", "tech", "#0284c7", "#0f172a", "YONGSAN HYBE & PANGYO TECH LOUNGE 판교", "DEV PARK", "판교 테크노밸리와 용산에 오신 걸 환영합니다!", "🍜 SPICY JJAJANGMYEON & TANGSUYUK", 18, "punch", "🤖 PANGYO AI EXOSUIT BOOST", 66, "defense", "⚡ RED GINSENG VITAMIN SHOT", 6],
    ["seoul_snu", "KR", "ko-KR", "books", "#1d4ed8", "#172554", "SNU & YONSEI SINCHON CAMPUS CAFÉ 서울대/연세대", "PROF. CHOI", "서울대·연세대 캠퍼스에 오신 걸 환영합니다!", "🍲 KIMCHI JJIGAE SCHOLAR SET", 15, "will", "🎓 JOSEON STRATEGIC CODEX", 60, "will", "☕ SINCHON ICED VANILLA LATTE", 5],
    ["seoul_icn_dutyfree", "KR", "ko-KR", "luxury", "#0369a1", "#0f172a", "SHILLA / LOTTE DUTY FREE • INCHEON ICN & GMP", "CONCIERGE HAN", "인천국제공항 면세점에 오신 걸 환영합니다!", "🍱 KOREAN AIR PRESTIGE BIBIMBAP", 24, "agility", null, 0, "will", "🍵 JEJU GREEN TEA LATTE", 7],

    // --- SINGAPORE (SG — 7 new unique venues) ---
    ["sg_maxwell", "SG", "en-SG", "cafe", "#dc2626", "#7f1d1d", "MAXWELL HAWKER • TIAN TIAN CHICKEN RICE", "UNCLE TAN (MAXWELL)", "Welcome lah! Michelin Bib Gourmand Hainanese Chicken Rice!", "🍗 HAINANESE CHICKEN RICE & LAKSA", 14, "agility", "🥋 SILAT LIGHTNING STRIKE", 60, "agility", "🥤 ICED BANDUNG ROSE MILK", 4],
    ["sg_mbs_shoppes", "SG", "en-SG", "luxury", "#ca8a04", "#0f172a", "THE SHOPPES AT MARINA BAY SANDS • TWG TEA", "CONCIERGE WEI", "Welcome to Marina Bay Sands! Luxury dining by the Bay!", "🦀 BLACK PEPPER CRAB & DIM SUM", 42, "strength", "💎 MARINA SKYPARK TITAN STANCE", 72, "defense", "🫖 TWG 1837 BLACK TEA", 9],
    ["sg_orchard", "SG", "en-SG", "luxury", "#7c3aed", "#1e1b4b", "ION ORCHARD & YA KUN KAYA TOAST", "SHARON (ORCHARD)", "Welcome to Orchard Road! Crispy Kaya Toast & Kopi!", "🥪 KAYA BUTTER TOAST & SOFT EGGS", 16, "will", null, 0, "will", "☕ KOPI-O KOSONG PENG", 5],
    ["sg_bugis", "SG", "en-SG", "heritage", "#0f766e", "#134e4a", "KAMPONG GLAM ZAM ZAM & BUGIS PERANAKAN", "HAJI FARID", "Selamat datang to Kampong Glam! Fresh Murtabak & Teh Tarik!", "🍛 PERANAKAN NONGA CURRY & SATAY", 18, "strength", "🔥 KAMPONG WARRIOR SPIRIT", 62, "punch", "🧋 PULLED TEH TARIK", 5],
    ["sg_sentosa", "SG", "en-SG", "cafe", "#06b6d4", "#0c4a6e", "SENTOSA COASTAL BEACH CLUB & RESORTS WORLD", "KAI (SENTOSA)", "Island vibes at Sentosa! Fresh coconut and seafood!", "🦐 SINGAPORE CHILLI CRAB PLATTER", 36, "strength", null, 0, "will", "🥥 FRESH SENTOSA COCONUT", 7],
    ["sg_uni_tech", "SG", "en-SG", "tech", "#1d4ed8", "#172554", "NUS / NTU & ONE-NORTH GRAB/SEA TECH HUB", "DR. LIM", "Welcome to Singapore's Research & Tech Corridor!", "🍜 PRAWN MEE & TECH CAMPUS BOWL", 15, "will", "🤖 ONE-NORTH CYBER MATRIX DRILL", 64, "will", "☕ KOPI C SIU DAI", 5],
    ["sg_jewel", "SG", "en-SG", "luxury", "#10b981", "#064e3b", "JEWEL CHANGI RAIN VORTEX • SIN DUTY FREE", "CAPTAIN GOH", "Welcome to Jewel Changi — world's #1 airport waterfall!", "🥟 RAIN VORTEX ORCHID DINING", 26, "will", null, 0, "will", "🍵 PANDAN WATERFALL COOLER", 7],

    // --- SYDNEY (AU — 7 new unique venues) ---
    ["syd_opera_bar", "AU", "en-AU", "luxury", "#0284c7", "#0c4a6e", "OPERA BAR CIRCULAR QUAY & THE ROCKS", "JACK (SYDNEY)", "G'day mate! Best harbour views right beside the Opera House!", "🦪 SYDNEY ROCK OYSTERS & BARRAMUNDI", 34, "will", "🌊 HARBOUR BRIDGE AGILITY LEAP", 66, "agility", "☕ SYDNEY FLAT WHITE", 7],
    ["syd_bondi", "AU", "en-AU", "cafe", "#06b6d4", "#155e75", "BONDI ICEBERGS CLUB & SURF CAFÉ", "CHLOE (BONDI)", "Fresh off the Bondi surf! Smashed avo and ocean bowls!", "🥑 BONDI SMASHED AVO & ACAI BOWL", 24, "agility", "🏄 PACIFIC WAVE COUNTERFLOW", 62, "kick", "🥤 MANGO PASSION SURF SMOOTHIE", 6],
    ["syd_qvb", "AU", "en-AU", "luxury", "#b45309", "#451a03", "QUEEN VICTORIA BUILDING TEA ROOM & BARANGAROO", "EMMA (QVB)", "Welcome to Sydney's historic QVB! Heritage dining!", "🥩 AUSSIE GRASS-FED SIRLOIN", 32, "strength", null, 0, "will", "🫖 VICTORIA HERITAGE TEA", 7],
    ["syd_surry", "AU", "en-AU", "cafe", "#ea580c", "#7c2d12", "SURRY HILLS SPECIALTY ROASTERS & BOURKE ST BAKERY", "LIAM (SURRY)", "Best sourdough and ginger brûlée tarts in Sydney!", "🥧 BOURKE ST LAMB PIE & TART", 20, "punch", "🥊 AUSSIE OUTBACK HEAVY HIT", 62, "punch", "☕ SINGLE-ORIGIN PICCOLO", 6],
    ["syd_darling", "AU", "en-AU", "cafe", "#0369a1", "#0f172a", "DARLING HARBOUR SEAFOOD & CHINATOWN MARKET", "GRACE (DARLING)", "Fresh harbour prawns and sizzling dumplings!", "🦞 DARLING HARBOUR SEAFOOD BUCKET", 30, "defense", null, 0, "will", "🍋 BUNDABERG GINGER BREW", 6],
    ["syd_uni", "AU", "en-AU", "books", "#1e3a8a", "#172554", "USYD QUADRANGLE & UNSW CAMPUS BOOKCAFÉ", "PROF. REID", "Welcome to Sydney's Sandstone Universities!", "🥪 SANDSTONE SCHOLARS PANINI", 18, "will", "🎓 SOUTHERN CROSS TACTICS", 60, "will", "☕ CAMPUS LONG BLACK", 5],
    ["syd_airport_df", "AU", "en-AU", "luxury", "#dc2626", "#0f172a", "HEINEMANN SYDNEY INT'L DUTY FREE (SYD)", "CAPTAIN BRUCE", "G'day traveller! Qantas lounge fuel ready!", "🥩 KANGAROO & AUSSIE GRILL PLATE", 26, "strength", null, 0, "will", "☕ QANTAS LOUNGE ESPRESSO", 7],

    // --- VANCOUVER (CA — 7 new unique venues) ---
    ["van_granville", "CA", "en-CA", "cafe", "#0d9488", "#134e4a", "GRANVILLE ISLAND PUBLIC MARKET • LEE'S DONUTS", "SARAH (VANCOUVER)", "Welcome to Granville Island! Wild BC salmon and honey dip donuts!", "🐟 CEDAR-PLANK WILD SOCKEYE SALMON", 28, "strength", "🌊 PACIFIC NORTHWEST FLOW", 64, "agility", "🍩 LEE'S HONEY DIP & MAPLE LATTE", 7],
    ["van_coal_harbour", "CA", "en-CA", "luxury", "#0284c7", "#0f172a", "CACTUS CLUB COAL HARBOUR • CONVENTION CENTRE W", "CHEF ALEX", "Views of Burrard Inlet, seaplanes & the North Shore peaks!", "🍣 ABURI TORCHED SALMON OSHI SUSHI", 32, "will", "🏔️ GROUSE GRIND STAMINA DRILL", 66, "defense", "☕ 49TH PARALLEL POUR-OVER", 7],
    ["van_robson", "CA", "en-CA", "luxury", "#059669", "#064e3b", "ROBSON ST PACIFIC CENTRE & LULULEMON FLAGSHIP", "MAYA (ROBSON)", "Welcome to Downtown Vancouver's flagship retail core!", "🍜 JAPADOG & RAMEN DANBO BOWL", 22, "agility", "⚡ VANCOUVERISM SKYLINE SPRINT", 64, "agility", "🍵 MATCHA OAT GREEN SMOOTHIE", 7],
    ["van_yaletown", "CA", "en-CA", "cafe", "#b45309", "#451a03", "YALETOWN BREWHOUSE & FALSE CREEK SEAWALL", "NOAH (YALETOWN)", "Heritage brick lofts along False Creek! Welcome!", "🍔 BC WAGYU & TRUFFLE POUTINE", 26, "punch", null, 0, "will", "🍺 ROOT BEER CRAFT FLOAT", 6],
    ["van_richmond", "CA", "en-CA", "cafe", "#dc2626", "#7f1d1d", "RICHMOND NIGHT MARKET & GOLDEN VILLAGE DIM SUM", "CHEF FONG", "North America's best Cantonese dim sum & night market skewers!", "🥟 IMPERIAL HAR GOW & ROAST DUCK", 22, "strength", "🥋 PACIFIC WING CHUN FORM", 62, "punch", "🧋 MANGO POMELO SAGO", 6],
    ["van_ubc", "CA", "en-CA", "books", "#1d4ed8", "#172554", "UBC POINT GREY & KITSILANO BEACH ROASTERY", "DR. CHEN (UBC)", "Welcome to UBC Point Grey overlooking English Bay!", "🥗 WEST COAST CEDAR HARVEST BOWL", 19, "will", "🎓 PACIFIC SCHOLAR STRATEGY", 60, "will", "☕ KITSILANO COLD BREW", 6],
    ["van_yvr_df", "CA", "en-CA", "luxury", "#0369a1", "#0f172a", "YVR PACIFIC SPIRIT DUTY FREE • TOTEM TERMINAL", "CAPTAIN MARK", "Welcome to Vancouver International Airport!", "🍁 MAPLE GLAZED SALMON LOUNGE SET", 28, "will", null, 0, "will", "☕ TIM HORTONS DOUBLE-DOUBLE", 6],

    // --- TORONTO (CA — 7 new unique venues) ---
    ["to_stlawrence", "CA", "en-CA", "cafe", "#b91c1c", "#450a0a", "ST. LAWRENCE MARKET • PEAMEAL BACON SANDWICH", "DAN (TORONTO)", "World-famous Carousel Bakery peameal bacon on a bun!", "🥪 TORONTO PEAMEAL BACON & POUTINE", 22, "strength", "🥊 MAPLE LEAF HEAVY BRAWL", 62, "punch", "🍁 MAPLE CREAM COLD BREW", 6],
    ["to_kensington", "CA", "en-CA", "cafe", "#ea580c", "#7c2d12", "KENSINGTON MARKET & SPADINA CHINATOWN", "ELENA (KENSINGTON)", "Empanadas, Jamaican patties & vintage vibes in Kensington!", "🥟 KENSINGTON EMPANADA & DIM SUM", 18, "agility", "🛹 QUEEN WEST SKATER DASH", 60, "kick", "🥤 FRESH SORREL SPICE PUNCH", 5],
    ["to_yorkville", "CA", "en-CA", "luxury", "#7c3aed", "#1e1b4b", "YORKVILLE MINK MILE & ROM MUSEUM BISTRO", "SOPHIE (YORKVILLE)", "Bloor-Yorkville luxury dining & Royal Ontario Museum!", "🥩 YORKVILLE TRUFFLE FILET COURSE", 36, "will", "💎 BAY STREET EXECUTIVE GUARD", 70, "defense", "☕ YORKVILLE GOLD CAPPUCCINO", 8],
    ["to_distillery", "CA", "en-CA", "heritage", "#92400e", "#451a03", "DISTILLERY HISTORIC DISTRICT • BALZAC'S", "ARTHUR (DISTILLERY)", "Victorian red-brick cobblestones & artisan chocolate!", "🥐 ARTISAN CHARCUTERIE & BRIOCHE", 24, "defense", null, 0, "will", "☕ BALZAC'S ATWOOD BLEND", 6],
    ["to_liberty", "CA", "en-CA", "tech", "#16a34a", "#14532d", "LIBERTY VILLAGE SHOPIFY HUB & HARBOURFRONT", "DEV RYAN", "Toronto Tech Hub! Power bowls and nitro cold brew!", "🍔 HARBOURFRONT SMASH BURGER", 22, "punch", "⚡ TECH VILLAGE OVERCLOCK", 64, "agility", "☕ NITRO OAT ESPRESSO", 6],
    ["to_uoft", "CA", "en-CA", "books", "#1e3a8a", "#172554", "U OF T HART HOUSE & HOSPITAL ROW CAFÉ", "PROF. PATEL", "University of Toronto St. George Campus — welcome!", "🍲 HART HOUSE SCHOLARS STEW", 19, "will", "🎓 QUANTUM AI MARTIAL LOGIC", 64, "will", "☕ HART HOUSE ESPRESSO", 5],
    ["to_yyz_df", "CA", "en-CA", "luxury", "#dc2626", "#0f172a", "TORONTO PEARSON YYZ / BILLY BISHOP DUTY FREE", "CAPTAIN LISA", "Welcome to Toronto Pearson International!", "🍁 AIR CANADA MAPLE LEAF LOUNGE", 28, "agility", null, 0, "will", "☕ CANADIAN MAPLE ROAST", 6],

    // --- DUBAI (AE — 6 new unique venues) ---
    ["dxb_mall", "AE", "ar-AE", "luxury", "#eab308", "#422006", "THE DUBAI MALL • AT.MOSPHERE BURJ KHALIFA", "SHEIKH TARIQ", "Marhaba! Fine dining beneath the 828m Burj Khalifa!", "🍖 GOLD-LEAF LAMB MACHBOOS FEAST", 44, "strength", "👑 BURJ SKYLINE SOVEREIGN FORM", 76, "will", "☕ ARABIC SAFFRON QAHWA", 10],
    ["dxb_souk", "AE", "ar-AE", "heritage", "#b45309", "#78350f", "DEIRA GOLD SOUK & DUBAI CREEK SPICE BAZAAR", "KHALID (DEIRA)", "Ahlan wa Sahlan! Pure saffron, dates & Abra Creek views!", "🍢 SHAWARMA PLATTER & MEDJOOL DATES", 20, "agility", "⚔️ DESERT SCIMITAR SWEEP", 64, "agility", "🍋 FRESH MINT LEMONANA", 6],
    ["dxb_marina", "AE", "ar-AE", "luxury", "#0284c7", "#0c4a6e", "DUBAI MARINA PIER 7 & JBR BEACH MAJLIS", "LAYLA (MARINA)", "Welcome to Dubai Marina! Yacht views and Levantine grill!", "🐟 CHARGRILLED HAMMOUR & MEZZE", 36, "defense", null, 0, "will", "🍵 MOROCCAN MINT ICED TEA", 8],
    ["dxb_palm", "AE", "ar-AE", "luxury", "#06b6d4", "#155e75", "ATLANTIS THE PALM • PALM JUMEIRAH", "CHEF OMAR", "Welcome to Palm Jumeirah! Royal seafood above the Gulf!", "🦞 ARABIAN GULF ROYAL SEAFOOD", 42, "will", "🌊 PALM CRESCENT TITAN GUARD", 72, "defense", "🥤 ROSEWATER POMEGRANATE COOLER", 9],
    ["dxb_difc", "AE", "ar-AE", "tech", "#d97706", "#0f172a", "DIFC GATE AVENUE & DUBAI INTERNET CITY", "NADIA (DIFC)", "Welcome to Dubai's Finance & Future Tech Corridor!", "🥗 DUBAI FUTURE EXECUTIVE BOWL", 32, "will", "🤖 CYBER-FALCON EXOSUIT SYNC", 70, "agility", "☕ CARDAMOM SPECIALTY LATTE", 8],
    ["dxb_airport_df", "AE", "ar-AE", "luxury", "#dc2626", "#0f172a", "DUBAI DUTY FREE • EMIRATES T3 CONCOURSE", "CAPTAIN RASHID", "Welcome to DXB — crossroads of the entire world!", "🍖 EMIRATES FIRST CLASS MEZZE", 34, "strength", null, 0, "will", "☕ EMIRATES ARABIC COFFEE", 8],

    // --- BARCELONA (ES — 6 new unique venues) ---
    ["bcn_boqueria", "ES", "es-ES", "cafe", "#dc2626", "#7f1d1d", "MERCAT DE LA BOQUERIA • LAS RAMBLAS TAPAS", "JORDI (BOQUERIA)", "Benvinguts a la Boqueria! Fresh jamón & seafood tapas!", "🍤 JAMÓN IBÉRICO & SEAFOOD TAPAS", 24, "strength", "💃 FLAMENCO FOOTWORK COUNTER", 64, "agility", "🍊 FRESH VALENCIA ORANGE JUICE", 6],
    ["bcn_gracia", "ES", "es-ES", "luxury", "#ca8a04", "#422006", "PASSEIG DE GRÀCIA • CASA BATLLÓ & LOEWE CAFÉ", "MARTA (GRÀCIA)", "Benvinguts al Passeig de Gràcia, cor del Modernisme!", "🥘 CATALAN TRUFFLE PAELLA", 30, "will", "🏛️ GAUDÍ GEOMETRY SHIELD", 66, "defense", "☕ CORTADO MODERNISTA", 6],
    ["bcn_barceloneta", "ES", "es-ES", "cafe", "#0284c7", "#0c4a6e", "BARCELONETA CHIRINGUITO & W VELA SEAFOOD", "PAU (BARCELONETA)", "Hola! Fresh Mediterranean paella right on the sand!", "🦞 MEDITERRANEAN LOBSTER PAELLA", 32, "strength", null, 0, "will", "🥤 HORCHATA DE CHUFA", 6],
    ["bcn_born", "ES", "es-ES", "heritage", "#92400e", "#451a03", "EL BORN PINTXOS & BARRI GÒTIC CHURRERÍA", "CARLA (EL BORN)", "Churros con chocolate caliente en el Barri Gòtic!", "🍫 CHURROS CON CHOCOLATE & PINTXOS", 18, "agility", null, 0, "will", "☕ CAFÉ CON LECHE GÒTIC", 5],
    ["bcn_campnou", "ES", "es-ES", "mall", "#1d4ed8", "#7f1d1d", "CAMP NOU FC BARÇA MEGASTORE & TAPAS", "XAVI (CAMP NOU)", "Més que un club! Championship energy!", "🍔 BLAUGRANA STADIUM BOCADILLO", 22, "kick", "⚽ TIKI-TAKA LIGHTNING KICK", 66, "kick", "🥤 BARÇA CITRUS ISOTONIC", 6],
    ["bcn_airport_df", "ES", "es-ES", "luxury", "#ea580c", "#0f172a", "EL PRAT BCN DUTY FREE • TERMINAL 1", "ANA (EL PRAT)", "Bon viatge desde Barcelona El Prat!", "🥪 IBÉRICO & MANCHEGO LOUNGE SET", 24, "defense", null, 0, "will", "☕ MEDITERRANEAN ESPRESSO", 6],

    // --- ROME (IT — 6 new unique venues) ---
    ["rome_trastevere", "IT", "it-IT", "cafe", "#b91c1c", "#7f1d1d", "TRATTORIA DA ENZO • TRASTEVERE", "NONNA LUCIA", "Benvenuti a Trastevere! Cacio e Pepe fatta a mano!", "🍝 CACIO E PEPE & CARBONARA ROMANA", 24, "strength", "🛡️ GLADIATOR COLOSSEUM GUARD", 66, "defense", "☕ ESPRESSO ROMANO", 5],
    ["rome_greco", "IT", "it-IT", "luxury", "#92400e", "#451a03", "ANTICO CAFFÈ GRECO 1760 • PIAZZA DI SPAGNA", "MARCO (SPAGNA)", "Dal 1760 a Via dei Condotti! Benvenuti!", "🍰 TIRAMISÙ REALE & SALTIMBOCCA", 28, "will", null, 0, "will", "☕ CAPPUCCINO PIAZZA DI SPAGNA", 6],
    ["rome_vatican", "IT", "it-IT", "heritage", "#eab308", "#713f12", "BORGO PIO GELATERIA • VATICAN & PANTHEON", "ELENA (VATICAN)", "Gelato artigianale davanti a San Pietro!", "🍕 ROMAN PINSA & PISTACHIO GELATO", 20, "agility", "⚜️ SWISS GUARD HALBERD FORM", 68, "defense", "🍋 GRANITA AL LIMONE", 5],
    ["rome_testaccio", "IT", "it-IT", "cafe", "#ea580c", "#7c2d12", "MERCATO DI TESTACCIO • SUPPLÌ & PORCHETTA", "PAOLO (TESTACCIO)", "Supplì al telefono caldi! Roma autentica!", "🥖 PORCHETTA ROMANA & SUPPLÌ", 18, "punch", null, 0, "will", "🥤 CHINOTTO ARTIGIANALE", 5],
    ["rome_sapienza", "IT", "it-IT", "books", "#7f1d1d", "#1e1b4b", "SAPIENZA UNIVERSITY & TERMINI BISTRO", "PROF. ROSSI", "Benvenuti alla Sapienza di Roma, fondata nel 1303!", "🍝 AMATRICIANA SCHOLARS PLATE", 19, "will", "🎓 IMPERIAL LEGION TACTICS", 64, "will", "☕ MACCHIATO SAPIENZA", 5],
    ["rome_fco_df", "IT", "it-IT", "luxury", "#0284c7", "#0f172a", "FIUMICINO FCO • LEONARDO DA VINCI DUTY FREE", "GIULIA (FCO)", "Buon viaggio da Roma Fiumicino!", "🍕 ARTISAN FOCACCIA & PROSCIUTTO", 24, "agility", null, 0, "will", "☕ ILLY AIRPORT ESPRESSO", 6],

    // --- MILAN (IT — 6 new unique venues) ---
    ["milan_marchesi", "IT", "it-IT", "luxury", "#15803d", "#052e16", "PASTICCERIA MARCHESI 1824 • GALLERIA DUOMO", "MATTEO (DUOMO)", "Benvenuti in Galleria Vittorio Emanuele II!", "🥘 RISOTTO ALLA MILANESE & PANETTONE", 32, "will", "💎 MILAN COUTURE COUNTER", 68, "agility", "☕ MAROCCHINO MILANESE", 7],
    ["milan_navigli", "IT", "it-IT", "cafe", "#0284c7", "#0c4a6e", "NAVIGLI CANAL APERITIVO & BRERA GALLERY", "SOFIA (NAVIGLI)", "Ciao! Aperitivo sui Navigli di Milano!", "🍝 COTOLETTA ALLA MILANESE", 26, "strength", null, 0, "will", "🍊 SANPELLEGRINO ARANCIATA", 6],
    ["milan_portanuova", "IT", "it-IT", "tech", "#10b981", "#064e3b", "PORTA NUOVA BOSCO VERTICALE & EATALY", "LUCA (PORTA NUOVA)", "Benvenuti a Porta Nuova e Bosco Verticale!", "🍕 EATALY TRUFFLE PIZZA & BURRATA", 28, "defense", "⚡ FUTURISMO SPEED DRIVE", 64, "agility", "☕ LAVAZZA VERTICAL BREW", 6],
    ["milan_sansiro", "IT", "it-IT", "mall", "#dc2626", "#111827", "SAN SIRO STADIUM & BOCCONI CAMPUS CAFÉ", "ALESSANDRO", "Forza Milano! Energia da stadio!", "🥪 STADIUM PANINO SALAME & GORGONZOLA", 20, "kick", "⚽ DERBY VOLLEY KICK FORM", 64, "kick", "🥤 CEDRATA TASSANI", 5],
    ["milan_centrale", "IT", "it-IT", "heritage", "#78350f", "#451a03", "MERCATO CENTRALE MILANO • HIGH-SPEED HALL", "CHIARA", "Benvenuti a Milano Centrale! Alta velocità!", "🍝 FRESH TAGLIATELLE AL RAGÙ", 22, "strength", null, 0, "will", "☕ ESPRESSO FRECCIAROSSA", 5],
    ["milan_mxp_df", "IT", "it-IT", "luxury", "#1e3a8a", "#0f172a", "MALPENSA MXP / LINATE FASHION DUTY FREE", "CONCIERGE ENZO", "Buon volo da Milano!", "🥐 MILAN FASHION LOUNGE PLATE", 28, "will", null, 0, "will", "☕ ESPRESSO MILANO RESERVE", 6],

    // --- BERLIN (DE — 6 new unique venues) ---
    ["berlin_curry36", "DE", "de-DE", "cafe", "#dc2626", "#7f1d1d", "CURRY 36 KREUZBERG & MUSTAFA'S GEMÜSE KEBAP", "MEHMET (KREUZBERG)", "Willkommen in Kreuzberg! Beste Currywurst & Döner in Berlin!", "🌭 CURRYWURST & BERLINER DÖNER", 16, "strength", "🥊 KREUZBERG UNDERGROUND BRAWL", 60, "punch", "🥤 CLUB-MATE ORIGINAL", 5],
    ["berlin_kadewe", "DE", "de-DE", "luxury", "#ca8a04", "#422006", "KADEWE 6TH FLOOR FEINKOST • KURFÜRSTENDAMM", "HANS (KADEWE)", "Willkommen im KaDeWe! Kulinarik der Welt!", "🥩 SCHNITZEL & CHAMPAGNER-BRUNCH", 32, "defense", "🛡️ BRANDENBURG GUARD STANCE", 66, "defense", "☕ BERLINER MELANGE", 7],
    ["berlin_mitte", "DE", "de-DE", "heritage", "#1e3a8a", "#0f172a", "UNTER DEN LINDEN CAFÉ • MUSEUMSINSEL & HUMBOLDT", "CLARA (MITTE)", "Willkommen im Herzen Berlins!", "🥨 EISBEIN & BREZEL HERITAGE PLATE", 24, "strength", "🎓 HUMBOLDT STRATEGY CODEX", 62, "will", "☕ RÖSTEREI MITTE FLAT WHITE", 6],
    ["berlin_alex", "DE", "de-DE", "tech", "#0284c7", "#0c4a6e", "FERNSEHTURM SILICON CAFÉ", "LUKAS (ALEX)", "Grüße vom Fernsehturm! Berlin Tech Energy!", "🍔 BERLINER BOULETTE & CRAFT FRIES", 19, "agility", null, 0, "will", "🥤 FRITZ-KOLA SUPERWACH", 5],
    ["berlin_eastside", "DE", "de-DE", "cafe", "#7c3aed", "#2e1065", "EAST SIDE GALLERY & FRIEDRICHSHAIN ROASTERS", "NINA (SPREE)", "Direkt an der Spree! Willkommen!", "🥐 BERLINER PFANNKUCHEN & BRUNCH", 18, "agility", null, 0, "will", "☕ SPREE COLD BREW", 5],
    ["berlin_ber_df", "DE", "de-DE", "luxury", "#0f766e", "#0f172a", "BER BRANDENBURG AIRPORT DUTY FREE", "STEFAN (BER)", "Guten Flug ab Berlin Brandenburg!", "🥨 LUFTHANSA LOUNGE PRETZEL FEAST", 24, "will", null, 0, "will", "☕ BER TERMINAL ESPRESSO", 6],
    ["berlin_potsdamer", "DE", "de-DE", "tech", "#0284c7", "#0f172a", "SONY CENTER POTSDAMER PLATZ • BERLINALE BISTRO", "MARA (POTSDAMER)", "Willkommen am Potsdamer Platz! Kino & Moderne!", "🍽️ BERLINER SENFEIER & SCHNITZEL", 25, "will", "🎬 POTSDAMER CINEMA FOCUS", 64, "agility", "☕ BERLINALE ESPRESSO TONIC", 6],
    ["berlin_charlottenburg", "DE", "de-DE", "heritage", "#b45309", "#451a03", "SCHLOSS CHARLOTTENBURG ORANGERIE CAFÉ", "FRIEDRICH (WEST)", "Willkommen im Königlichen Schloss Charlottenburg!", "🍰 PREUSSISCHE BAUMKUCHEN TORTE", 26, "defense", "👑 PRUSSIAN ROYAL GUARD", 66, "defense", "🍵 CHARLOTTENBURG EARL GREY", 6],

    // --- FRANKFURT AM MAIN (DE — 6 unique venues) ---
    ["fra_wagner_sachsenhausen", "DE", "de-DE", "heritage", "#b45309", "#451a03", "APFELWEIN WAGNER • SACHSENHAUSEN", "WIRT KARL (FFM)", "Gude! Original Frankfurter Grüne Soße & Ebbelwoi!", "🥩 FRANKFURTER GRÜNE SOSSE & SCHNITZEL", 24, "strength", "🛡️ SACHSENHAUSEN IRON STANCE", 64, "defense", "🍎 SÜSSER APFELMOST (ALCOHOL-FREE)", 5],
    ["fra_kleinmarkthalle", "DE", "de-DE", "cafe", "#dc2626", "#7f1d1d", "KLEINMARKTHALLE FRANKFURT • RÖMERBERG", "FRAU SCHREIBER", "Gude am Römerberg! Frische Frankfurter Würstchen!", "🌭 ORIGINAL FRANKFURTER WÜRSTCHEN & BREZEL", 18, "punch", "🥊 MAINHATTAN HEAVY HOOK", 62, "punch", "☕ FRANKFURTER KAFFEEHAUS CUP", 5],
    ["fra_goethestrasse", "DE", "de-DE", "luxury", "#ca8a04", "#422006", "GOETHESTRASSE LUXURY GALLERY & ZEIL", "SOFIA (ZEIL)", "Willkommen auf der Goethestraße! Exklusives Frankfurt!", "🥐 BETHMÄNNCHEN MARZIPAN & BRUNCH", 32, "will", "💎 EUROPA-FINANZ COUNTER", 68, "agility", "☕ GOETHE GOLD CAPPUCCINO", 7],
    ["fra_maintower_lounge", "DE", "de-DE", "tech", "#0284c7", "#0c4a6e", "MAIN TOWER SKY LOUNGE", "BANKER MAX", "Willkommen in Mainhattan! 200 Meter über dem Main!", "🥩 SKYLINE STEAK & RHEINGAU PLATE", 34, "defense", "⚡ BANKENVIERTEL OVERDRIVE", 70, "will", "🥤 TAUNUS QUELLE SPARKLING", 6],
    ["fra_hbf_cafe", "DE", "de-DE", "cafe", "#1e3a8a", "#0f172a", "FRANKFURT HAUPTBAHNHOF ICE CONCOURSE CAFÉ", "LUKAS (DB ICE)", "Nächster Halt: Berlin, München & Zürich per ICE!", "🥪 ICE SPRINTER LAUGEN-SANDWICH", 16, "agility", null, 0, "will", "☕ DB ICE DOUBLE ESPRESSO", 5],
    ["fra_airport_df", "DE", "de-DE", "luxury", "#0f766e", "#0f172a", "FLUGHAFEN FRANKFURT FRA • LUFTHANSA TERMINAL 1", "CAPTAIN HEINZ", "Guten Flug ab Frankfurt International Hub!", "🥨 FIRST CLASS TERMINAL BREZEL PLATTER", 28, "will", null, 0, "will", "☕ FRANKFURT GATE ESPRESSO", 6],

    // --- OSAKA (JP — 7 unique venues) ---
    ["osaka_dotonbori", "JP", "ja-JP", "cafe", "#dc2626", "#7f1d1d", "KUKURU TAKOYAKI 道頓堀", "TAISHO KEN (大阪)", "まいど！おおきに！道頓堀のアツアツたこ焼きやで！", "🐙 DOTONBORI OCTOPUS TAKOYAKI & OKONOMIYAKI", 16, "strength", "🔥 KANSAI IRON PALM", 62, "punch", "🍵 COLD OOLONG TEA", 4],
    ["osaka_kuromon", "JP", "ja-JP", "heritage", "#ea580c", "#7c2d12", "KUROMON ICHIBA MARKET 黒門市場 • OSAKA KITCHEN", "CHEF HARUKA", "いらっしゃい！大阪の台所・黒門市場の新鮮海鮮！", "🦀 KING CRAB & WAGYU SKEWER FEAST", 28, "defense", "⚔️ OSAKA CASTLE SAMURAI CUT", 66, "strength", "🥤 RAMUNE MARBLE SODA", 5],
    ["osaka_abeno_shinsekai", "JP", "ja-JP", "cafe", "#ca8a04", "#422006", "SHINSEKAI KUSHIKATSU & ABENO HARUKAS 300", "MASTER TAKA", "二度漬け禁止やで！新世界の串カツ最高！", "🍢 CRISPY SHINSEKAI KUSHIKATSU SET", 18, "kick", "⚡ TSUTENKAKU FLYING KICK", 64, "kick", "🧃 OSAKA MIX JUICE (ミックスジュース)", 5],
    ["osaka_umeda", "JP", "ja-JP", "mall", "#0284c7", "#0c4a6e", "GRAND FRONT OSAKA & UMEDA SKY FLOATING GARDEN", "YUKI (UMEDA)", "梅田スカイビルへようこそ！絶景とグルメ！", "🍜 UMEDA KITSUNE UDON & TEMPURA", 20, "agility", "🌪️ SKY GARDEN CYCLONE STEP", 66, "agility", "☕ UMEDA ROASTED DRIP", 5],
    ["osaka_namba_denden", "JP", "ja-JP", "tech", "#7c3aed", "#2e1065", "DEN DEN TOWN NIPPONBASHI & NAMBA PARKS", "REN (NAMBA)", "日本橋でんでんタウン！最新ガジェットとラーメン！", "🍛 OSAKA SPICE CURRY & KATSU", 19, "will", "⚡ CYBER NAMBA COMBO TECH", 64, "will", "⚡ KANSAI ENERGY TONIC", 5],
    ["osaka_usj_citywalk", "JP", "ja-JP", "cafe", "#1d4ed8", "#172554", "UNIVERSAL CITYWALK OSAKA • BAYSIDE DINER", "MIKA (USJ)", "ユニバーサル・シティへようこそ！", "🍗 TURKEY LEG & BUTTER-SODA TREAT", 22, "strength", null, 0, "will", "🥤 TROPICAL BAY SODA", 5],
    ["osaka_kix_df", "JP", "ja-JP", "luxury", "#0f766e", "#0f172a", "KANSAI INT'L AIRPORT KIX 関西空港 DUTY FREE", "CONCIERGE SATO", "関西国際空港へようこそ！良い旅を！", "🍱 KIX EXECUTIVE BENTO & MATCHA CAKE", 25, "will", null, 0, "will", "🍵 SENCHA GREEN TEA", 5],

    // --- KYOTO (JP — 7 unique venues) ---
    ["kyoto_nishiki", "JP", "ja-JP", "heritage", "#b45309", "#451a03", "NISHIKI MARKET 錦市場 • KYOTO'S KITCHEN", "OKAMI HANAKO", "おいでやす！四百年の歴史、京の台所・錦市場どすえ！", "🍱 KYO-TSUKEMONO & OBANZAI PLATTER", 22, "defense", "⚔️ HEIAN SWORDMASTERY", 66, "strength", "🍵 UJI GYOKURO COLD TEA", 5],
    ["kyoto_gion_tsujiri", "JP", "ja-JP", "luxury", "#15803d", "#052e16", "GION TSUJIRI 祇園辻利 & HANAMIKOJI KAISEKI", "MAIKO AYAKA", "ようおこし！宇治抹茶パフェと京懐石をどうぞ。", "🍨 UJI MATCHA PARFAIT & KAISEKI BENTO", 28, "will", "🌸 GION PHANTOM STEP", 68, "agility", "🍵 CEREMONIAL MATCHA BOWL", 7],
    ["kyoto_kiyomizu", "JP", "ja-JP", "heritage", "#dc2626", "#7f1d1d", "KIYOMIZU-ZAKA 清水坂 • YATSUHASHI TEA HOUSE", "MASTER GENJI", "清水の舞台から眺める京都は格別どす！", "🍡 CINNAMON YATSUHASHI & SOBA", 19, "agility", "🏯 KIYOMIZU SKY LEAP", 64, "kick", "🍵 ROASTED HOJICHA TEA", 5],
    ["kyoto_arashiyama", "JP", "ja-JP", "cafe", "#047857", "#064e3b", "ARASHIYAMA BAMBOO GROVE 嵐山湯豆腐 & TOGETSUKYO", "CHEF KAEDE", "嵐山の竹林と渡月橋へようこそ！名物湯豆腐どす。", "🍲 ARASHIYAMA SILK YUDOFU (TOFU POT)", 24, "defense", "🎋 BAMBOO WIND PARRY", 64, "defense", "🍵 BAMBOO LEAF TEA", 5],
    ["kyoto_fushimi_sake", "JP", "ja-JP", "heritage", "#b91c1c", "#450a0a", "FUSHIMI INARI 伏見稲荷 • KITSUNE UDON & BREWERY", "PRIESTESS REI", "千本鳥居の伏見稲荷へようこそ！名物きつねうどん！", "🍜 INARI KITSUNE UDON & SUSHI", 18, "will", "🦊 FOX-FIRE SPIRIT STRIKE", 66, "will", "🍶 SWEET AMAZAKE (NON-ALC)", 5],
    ["kyoto_pontocho", "JP", "ja-JP", "cafe", "#7c2d12", "#451a03", "PONTOCHO ALLEY 先斗町 • KAMOGAWA RIVERSIDE", "CHEF SHO", "鴨川の川床、先斗町へおこしやす！", "🍢 KYOTO YAKITORI & WAGYU SKEWERS", 26, "strength", null, 0, "will", "🍊 YUZU SPARKLING SODA", 5],
    ["kyoto_station_ramen", "JP", "ja-JP", "mall", "#1e3a8a", "#0f172a", "KYOTO STATION RAMEN KOJI 京都拉麺小路 & ISETAN", "CHEF DAISUKE", "京都駅拉麺小路！東海道新幹線の発着前に一杯！", "🍜 KYOTO RICH SHOYU RAMEN", 17, "strength", null, 0, "will", "☕ KYOTO INODA COFFEE", 5],

    // --- BUSAN (KR — 6 unique venues) ---
    ["busan_jagalchi", "KR", "ko-KR", "heritage", "#0284c7", "#0c4a6e", "JAGALCHI FISH MARKET 자갈치시장 • NAMPO", "AJUMMA SUN-JA", "오이소! 보이소! 사이소! 자갈치 시장 싱싱한 회 한 접시!", "🐟 BUSAN FRESH HOE SASHIMI & MAEUNTANG", 24, "strength", "🌊 HARBOUR WAVE BREAKER", 64, "punch", "🥤 SIKHYE SWEET RICE DRINK", 5],
    ["busan_haeundae", "KR", "ko-KR", "luxury", "#0ea5e9", "#0f172a", "HAEUNDAE LCT LOUNGE 해운대", "CHEF MIN-HO", "해운대 바다에 오신 걸 환영합니다! 최고급 한우와 국밥!", "🍲 HAEUNDAE BEEF GUKBAP & GRILLED EEL", 28, "defense", "⚡ HAEUNDAE TIDE KICK", 66, "kick", "☕ MARINE CITY ICED AMERICANO", 6],
    ["busan_seomyeon", "KR", "ko-KR", "cafe", "#dc2626", "#7f1d1d", "SEOMYEON DWAEJI-GUKBAP ALLEY 서면 돼지국밥", "MASTER JI-HOON", "부산 오면 서면 돼지국밥이랑 씨앗호떡은 필수지예!", "🍲 BUSAN DWAEJI-GUKBAP & SSIAT HOTTEOK", 16, "strength", "🔥 BUSAN STREET TAEKWONDO", 62, "kick", "🥛 BANANA MILK", 4],
    ["busan_centum", "KR", "ko-KR", "mall", "#7c3aed", "#2e1065", "SHINSEGAE CENTUM CITY 신세계 센텀시티 • BEXCO", "STYLIST YUNA", "세계 최대 백화점 신세계 센텀시티에 오신 걸 환영합니다!", "🥟 CENTUM ROYAL MANDU & MILMYEON", 22, "agility", "💎 CENTUM CYBER REFLEX", 66, "agility", "🍵 HALLABONG CITRUS ADE", 6],
    ["busan_gwangalli", "KR", "ko-KR", "cafe", "#1d4ed8", "#172554", "GWANGALLI DIAMOND BRIDGE 광안리 OCEAN CAFÉ", "BARISTA TAE-YANG", "광안대교 야경 보면서 시원한 밀면과 커피 한 잔!", "🍜 BUSAN COLD MILMYEON & SEAFOOD PAJEON", 19, "will", null, 0, "will", "☕ GWANGALLI SEA SALT LATTE", 5],
    ["busan_pus_df", "KR", "ko-KR", "luxury", "#0f766e", "#0f172a", "GIMHAE INT'L AIRPORT PUS 김해국제공항 DUTY FREE", "CONCIERGE SOO-JIN", "김해국제공항에서 즐거운 비행 되세요!", "🍱 BUSAN EOMUK FISHCAKE GIFT SET", 21, "will", null, 0, "will", "🍵 KOREAN YUZU CITRON TEA", 5],

    // --- HAWAII — HONOLULU / OʻAHU (US — 7 unique venues) ---
    ["hawaii_leonards", "US", "en-US", "cafe", "#ec4899", "#831843", "LEONARD'S BAKERY MALASADAS • KAPAHULU HONOLULU", "AUNTY LEILANI", "Aloha! Hot Portuguese malasadas rolled in li hing mui sugar!", "🍩 HOT MALASADAS & LOCO MOCO PLATE", 18, "agility", "🌺 ALOHA LUAU RHYTHM", 62, "agility", "☕ 100% KONA ESTATE COFFEE", 6],
    ["hawaii_waikiki_dukes", "US", "en-US", "luxury", "#0284c7", "#0c4a6e", "DUKE'S WAIKIKI BEACH & DIAMOND HEAD GRILL", "KAI (WAIKIKI)", "Aloha brah! Fresh Ahi Poke right on Waikiki Beach!", "🍣 FRESH AHI POKE BOWL & KALUA PORK", 28, "strength", "🏄 PIPELINE WAVE BREAKER", 66, "kick", "🍍 POG (PASSION ORANGE GUAVA) JUICE", 6],
    ["hawaii_alamoana", "US", "en-US", "mall", "#0f766e", "#0f172a", "ALA MOANA CENTER • OPEN-AIR ISLAND LUXURY", "MALIA (HONOLULU)", "Welcome to Ala Moana! Open-air shopping by the Pacific!", "🍱 GARLIC AHI KATSU & SPAM MUSUBI", 24, "defense", "🛡️ ISLAND WARRIOR GUARD", 66, "defense", "🥥 FRESH CHILLED KING COCONUT", 7],
    ["hawaii_northshore", "US", "en-US", "cafe", "#f97316", "#7c2d12", "GIOVANNI'S NORTH SHORE SHRIMP TRUCK • HALEʻIWA", "KIMO (PIPELINE)", "Howzit! Famous North Shore garlic butter shrimp scampi!", "🍤 NORTH SHORE GARLIC SHRIMP PLATE", 22, "punch", "🌊 BANZAI PIPELINE SPIN", 64, "agility", "🍧 MATSUMOTO RAINBOW SHAVE ICE", 5],
    ["hawaii_chinatown", "US", "en-US", "heritage", "#dc2626", "#7f1d1d", "HONOLULU CHINATOWN MAUNAKEA LEI & DIM SUM", "UNCLE WONG", "Aloha! Fresh dim sum, char siu bao & fragrant plumeria leis!", "🥟 HONOLULU DIM SUM & CHAR SIU BAO", 19, "will", null, 0, "will", "🧋 LILIKOI BOBA MILK TEA", 5],
    ["hawaii_kailua", "US", "en-US", "cafe", "#10b981", "#064e3b", "KAILUA & LANIKAI BEACH SURF SHACK", "NALU (WINDWARD)", "Aloha from Windward Oʻahu! Macadamia pancakes & acai bowls!", "🥞 MACADAMIA NUT PANCAKES & ACAI BOWL", 21, "will", null, 0, "will", "🍍 PINEAPPLE WHIP SMOOTHIE", 6],
    ["hawaii_hnl_df", "US", "en-US", "luxury", "#1d4ed8", "#0f172a", "DANIEL K. INOUYE INT'L HNL • ALOHA DUTY FREE", "CONCIERGE KEONI", "Mahalo & safe travels across the Pacific from Honolulu!", "🍫 MAUNA LOA MACADAMIA & KONA PACK", 26, "will", null, 0, "will", "☕ KONA GOLD ROAST", 6],

    // --- MUNICH (DE — 6 new unique venues) ---
    ["munich_hofbrau", "DE", "de-DE", "heritage", "#1d4ed8", "#172554", "HOFBRÄUHAUS MÜNCHEN • MARIENPLATZ & VIKTUALIENMARKT", "WIRT SEPP", "Servus! O'zapft is im Hofbräuhaus München!", "🥨 SCHWEINSHAXE & WEISSWURST FEAST", 26, "strength", "🛡️ BAVARIAN IRON GUARD", 66, "defense", "🍺 ALKOHOLFREIES WEISSBIER", 6],
    ["munich_bmw", "DE", "de-DE", "tech", "#0284c7", "#0f172a", "BMW WELT & OLYMPIAPARK BISTRO", "ING. WEBER (BMW)", "Willkommen in der BMW Welt am Olympiapark!", "🥩 BAVARIAN MOTOR-WERK GRILL", 28, "agility", "⚡ TURBO ENGINEERING BOOST", 68, "agility", "☕ M-POWER DOUBLE ESPRESSO", 7],
    ["munich_schwabing", "DE", "de-DE", "books", "#15803d", "#14532d", "SCHWABING LMU & TUM GARCHING BIERGARTEN", "PROF. MAIER", "Servus in Schwabing & am Englischen Garten!", "🥗 OBATZDA & BREZEL BIERGARTEN", 20, "will", "🎓 TUM EXCELLENCE TACTICS", 64, "will", "🍎 APFELSCHORLE NATURTRÜB", 5],
    ["munich_wiesn", "DE", "de-DE", "cafe", "#ca8a04", "#713f12", "THERESIENWIESE OKTOBERFEST FESTZELT", "RESI (WIESN)", "Willkommen auf der Wiesn! Hendln frisch vom Grill!", "🍗 HALF ROAST WIESN HENDL & KNOEDEL", 24, "strength", null, 0, "will", "🥨 GIANT WIESN PRETZEL & SODA", 6],
    ["munich_neuperlach", "DE", "de-DE", "tech", "#0f766e", "#0f172a", "SIEMENS CAMPUS & GROSSHADERN BISTRO", "DR. BAUER", "High-Tech München! Kraft für den Einsatz!", "🥪 LEBERKÄSE SEMMEL DELUXE", 18, "punch", null, 0, "will", "☕ MUNICH ROASTED COFFEE", 5],
    ["munich_muc_df", "DE", "de-DE", "luxury", "#0369a1", "#0f172a", "FLUGHAFEN MÜNCHEN MUC • AIRBRÄU DUTY FREE", "CAPTAIN FRANZ", "Guten Flug ab Flughafen München!", "🥨 AIRBRÄU TERMINAL PLATTER", 26, "defense", null, 0, "will", "☕ DALLMAYR PRODOMO CUP", 6],

    // --- VIENNA (AT — 6 new unique venues) ---
    ["vienna_sacher", "AT", "de-AT", "luxury", "#991b1b", "#450a0a", "CAFÉ SACHER WIEN • STAATSOPER & STEPHANSPLATZ", "HERR OBER KARL", "Grüß Gott! Original Sacher-Torte und Melange!", "🍰 ORIGINAL SACHER-TORTE & SCHNITZEL", 30, "will", "🎻 MOZART TEMPO PRECISION", 66, "agility", "☕ WIENER MELANGE TO-GO", 7],
    ["vienna_naschmarkt", "AT", "de-AT", "cafe", "#d97706", "#78350f", "NASCHMARKT WIEN & MUSEUMSQUARTIER", "ANNA (NASCHMARKT)", "Servus am Naschmarkt! Frische Schmankerl aus aller Welt!", "🥘 KAISERSCHMARRN & GULASCH", 22, "strength", null, 0, "will", "🥤 ALMDUDLER KRÄUTERLIMO", 5],
    ["vienna_schoenbrunn", "AT", "de-AT", "luxury", "#eab308", "#713f12", "CAFÉ GLORIETTE • SCHLOSS SCHÖNBRUNN", "GRÄFIN SOPHIE", "Willkommen im Schloss Schönbrunn!", "🥐 IMPERIAL APFELSTRUDEL BANQUET", 28, "defense", "👑 HABSBURG IMPERIAL GUARD", 68, "defense", "☕ KAISERMELANGE", 7],
    ["vienna_prater", "AT", "de-AT", "cafe", "#15803d", "#14532d", "SCHWEIZERHAUS PRATER • RIESENRAD", "LUKAS (PRATER)", "Servus im Prater! Knusprige Stelze am Riesenrad!", "🍖 PRATER STELZE & POTATO PANCAKE", 25, "strength", "🥊 PRATER RING STRONGMAN", 62, "punch", "🍎 STEIRISCHER APFELSAFT", 5],
    ["vienna_uni", "AT", "de-AT", "books", "#1e3a8a", "#172554", "CAFÉ CENTRAL • UNI WIEN & DONAUCITY", "PROF. FREUD", "Willkommen im legendären Café Central!", "🍰 TOPFENSTRUDEL & TAGESMENÜ", 21, "will", "🎓 VIENNA CIRCLE LOGIC", 62, "will", "☕ EINSPÄNNER MIT SCHLAG", 6],
    ["vienna_vie_df", "AT", "de-AT", "luxury", "#dc2626", "#0f172a", "FLUGHAFEN WIEN VIE • HEINEMANN DUTY FREE", "CONCIERGE MAX", "Guten Flug ab Wien-Schwechat!", "🥐 MOZARTKUGELN & LOUNGE PLATE", 26, "will", null, 0, "will", "☕ JULIUS MEINL ESPRESSO", 6],

    // --- AMSTERDAM (NL — 6 new unique venues) ---
    ["ams_albertcuyp", "NL", "nl-NL", "cafe", "#ea580c", "#7c2d12", "ALBERT CUYP MARKET • DE PIJP STROOPWAFEL", "BRAM (DE PIJP)", "Welkom in De Pijp! Warm caramel stroopwafels right off the iron!", "🧇 WARM STROOPWAFEL & KIBBELING", 18, "agility", "🚲 CANAL CYCLIST SPRINT", 60, "agility", "☕ DUTCH KOFFIE VERKEERD", 5],
    ["ams_jordaan", "NL", "nl-NL", "heritage", "#b45309", "#451a03", "WINKEL 43 JORDAAN • BEST APPLE PIE", "SANNE (JORDAAN)", "Welkom in de Jordaan! Warm Dutch appeltaart met slagroom!", "🥧 WINKEL 43 APPELTAART & BITTERBALLEN", 22, "will", null, 0, "will", "🍵 FRESH MINT TEA", 5],
    ["ams_museum", "NL", "nl-NL", "luxury", "#1d4ed8", "#172554", "RIJKSMUSEUM CAFÉ & VAN GOGH MUSEUMPLEIN", "LOTJE (MUSEUM)", "Welkom op het Museumplein! Rembrandt & Van Gogh!", "🧀 OLD AMSTERDAM CHEESE & POFFERTJES", 25, "defense", "🎨 GOLDEN AGE MASTER FOCUS", 66, "will", "☕ MUSEUMPLEIN CAPPUCCINO", 6],
    ["ams_noord", "NL", "nl-NL", "tech", "#06b6d4", "#0c4a6e", "A'DAM LOOKOUT NOORD & ZUIDAS TECH", "DAAN (NOORD)", "Ferry across the IJ! Welcome to Amsterdam Noord!", "🍔 IJ WATERFRONT CRAFT BURGER", 24, "strength", null, 0, "will", "🥤 GINGER TURMERIC TONIC", 6],
    ["ams_uva", "NL", "nl-NL", "books", "#dc2626", "#7f1d1d", "UVA ROETERS & CENTRAAL CANAL BAKERY", "PROF. DE VRIES", "Welkom bij de Universiteit van Amsterdam!", "🥪 HARING & BROODJE KAAS", 17, "will", "🎓 DUTCH MARITIME TACTICS", 62, "will", "☕ CANAL ROASTERS ESPRESSO", 5],
    ["ams_schiphol_df", "NL", "nl-NL", "luxury", "#0284c7", "#0f172a", "SCHIPHOL AMS SEE BUY FLY • TULIP PLAZA", "CAPTAIN JAN", "Goede reis vanaf Amsterdam Schiphol!", "🧀 GOUDA & KLM LOUNGE PLATTER", 26, "agility", null, 0, "will", "☕ SCHIPHOL BARISTA LATTE", 6],

    // --- MADRID (ES — 6 new unique venues) ---
    ["mad_sanmiguel", "ES", "es-ES", "cafe", "#dc2626", "#7f1d1d", "MERCADO DE SAN MIGUEL • PLAZA MAYOR", "CARLOS (MADRID)", "¡Bienvenidos a Madrid! Tapas, jamón y aceitunas!", "🍤 MERCADO TAPAS & JAMÓN IBÉRICO", 24, "strength", "⚔️ CASTILIAN BLADE GUARD", 64, "defense", "🍊 ZUMO DE NARANJA NATURAL", 5],
    ["mad_sangines", "ES", "es-ES", "heritage", "#78350f", "#451a03", "CHOCOLATERÍA SAN GINÉS 1894 • PUERTA DEL SOL", "ELENA (SOL)", "¡Desde 1894! Churros con chocolate las 24 horas!", "🍫 CHURROS SAN GINÉS & TORTILLA", 17, "agility", null, 0, "will", "☕ CAFÉ BOMBÓN MADRILEÑO", 5],
    ["mad_bernabeu", "ES", "es-ES", "luxury", "#1d4ed8", "#0f172a", "SANTIAGO BERNABÉU & SALAMANCA BOUTIQUE", "RAÚL (BERNABÉU)", "¡Hala Madrid! Champions dining on Castellana!", "🥩 COCHINILLO ASADO ROYAL CUT", 34, "kick", "⚽ GALÁCTICO SUPER VOLLEY", 68, "kick", "🥤 HORCHATA CASTELLANA", 6],
    ["mad_prado", "ES", "es-ES", "books", "#b45309", "#422006", "MUSEO DEL PRADO CAFÉ & RETIRO BOATHOUSE", "ISABEL (PRADO)", "Velázquez, Goya y el Parque del Retiro!", "🥘 COCIDO MADRILEÑO TRADICIONAL", 25, "will", "🎓 GOLDEN CENTURY STRATEGY", 64, "will", "☕ CORTADO DEL RETIRO", 5],
    ["mad_malasana", "ES", "es-ES", "cafe", "#7c3aed", "#2e1065", "MALASAÑA & CHUECA SPECIALTY TAPAS", "DIEGO (MALASAÑA)", "¡Hola! Patatas bravas y café de especialidad!", "🥔 PATATAS BRAVAS & CROQUETAS", 19, "punch", null, 0, "will", "☕ TOMA CAFÉ FLAT WHITE", 5],
    ["mad_barajas_df", "ES", "es-ES", "luxury", "#ea580c", "#0f172a", "MADRID BARAJAS MAD T4 DUTY FREE", "CAPTAIN JAVIER", "¡Buen viaje desde Madrid-Barajas T4!", "🥪 IBERIA VELÁZQUEZ LOUNGE PLATE", 26, "will", null, 0, "will", "☕ T4 ESPRESSO DOBLE", 6],

    // --- LISBON (PT — 6 new unique venues) ---
    ["lis_belem", "PT", "pt-PT", "heritage", "#1d4ed8", "#172554", "PASTÉIS DE BELÉM 1837 • TORRE DE BELÉM", "JOÃO (BELÉM)", "Bem-vindos a Belém! Warm custard tarts dusted with cinnamon!", "🥧 PASTÉIS DE BELÉM & BACALHAU", 19, "will", "⚓ NAVIGATOR EXPLORER FORM", 62, "agility", "☕ BICA PORTUGUESA", 4],
    ["lis_timeout", "PT", "pt-PT", "cafe", "#dc2626", "#7f1d1d", "TIME OUT MARKET LISBOA • CAIS DO SODRÉ", "INÊS (TIME OUT)", "Olá! Lisbon's finest chefs under one roof!", "🐟 GRILLED SARDINES & OCTOPUS", 24, "strength", null, 0, "will", "🍋 LIMONADA DE HORTELÃ", 5],
    ["lis_alfama", "PT", "pt-PT", "heritage", "#ca8a04", "#713f12", "ALFAMA FADO TAVERNA & TRAM 28 CAFÉ", "TIAGO (ALFAMA)", "Bem-vindos a Alfama! Música de Fado e petiscos!", "🍲 CALDO VERDE & BIFANA ALFAMA", 18, "defense", "🎸 FADO SOUL RHYTHM COUNTER", 60, "will", "☕ GALÃO QUENTINHO", 4],
    ["lis_chiado", "PT", "pt-PT", "books", "#92400e", "#451a03", "A BRASILEIRA CHIADO & LIVRARIA BERTRAND 1732", "SOFIA (CHIADO)", "World's oldest bookshop since 1732! Welcome!", "🥐 BOLO DE ARROZ & PREGO NO PÃO", 20, "will", "📚 BERTRAND 1732 CODEX", 62, "will", "☕ CHIADO GAROTO ESPRESSO", 4],
    ["lis_oriente", "PT", "pt-PT", "tech", "#0284c7", "#0c4a6e", "PARQUE DAS NAÇÕES • OCEANÁRIO & ORIENTE", "PEDRO (ORIENTE)", "Modern Lisbon along the Tagus River!", "🦐 TAGUS GARLIC PRAWNS", 25, "agility", null, 0, "will", "🥤 SUMOL ANANÁS", 5],
    ["lis_airport_df", "PT", "pt-PT", "luxury", "#15803d", "#0f172a", "LISBON HUMBERTO DELGADO LIS DUTY FREE", "CAPTAIN MIGUEL", "Boa viagem desde Lisboa!", "🥧 TAP LOUNGE PASTEL & CHEESE", 22, "will", null, 0, "will", "☕ BICA DE AEROPORTO", 5],

    // --- NORDICS: OSLO, STOCKHOLM, COPENHAGEN, HELSINKI, REYKJAVÍK (5-6 unique venues EACH = 27 venues!) ---
    ["oslo_mathallen", "NO", "nb-NO", "cafe", "#dc2626", "#7f1d1d", "MATHALLEN OSLO • VULKAN & GRÜNERLØKKA", "ASTRID (OSLO)", "Hei! Velkommen til Mathallen — fersk norsk laks!", "🐟 ARCTIC FJORD SALMON & WAFFLE", 32, "strength", "🪓 VIKING BERSERKER AXE FORM", 70, "strength", "☕ TIM WENDELBOE POUR-OVER", 8],
    ["oslo_bjorvika", "NO", "nb-NO", "luxury", "#0284c7", "#0c4a6e", "OPERA ROOFTOP CAFÉ • BJØRVIKA & MUNCH", "HENRIK (BJØRVIKA)", "Velkommen til Operahuset og MUNCH i Bjørvika!", "🦐 OSLOFJORD SHRIMP SMØRBRØD", 36, "will", "🛡️ NORDIC FJORD AEGIS", 72, "defense", "☕ NORDIC LIGHT ROAST", 8],
    ["oslo_karljohan", "NO", "nb-NO", "heritage", "#1e3a8a", "#0f172a", "GRAND CAFÉ KARL JOHANS GATE • ROYAL PALACE", "INGRID (OSLO)", "Velkommen til Grand Café — Ibsen's historic table!", "🦌 REINDEER STEAK & LINGONBERRY", 38, "strength", null, 0, "will", "🍵 CLOUD-BERRY HERBAL TEA", 8],
    ["oslo_holmenkollen", "NO", "nb-NO", "cafe", "#0f766e", "#134e4a", "FROGNERSETEREN SKI LODGE • HOLMENKOLLEN", "OLA (SKI JUMP)", "Velkommen til Holmenkollen! Warm apple cake after the jump!", "🥧 FROGNERSETEREN APPLE CAKE & STEW", 30, "agility", "⛷️ HOLMENKOLLEN JUMP LEAP", 68, "agility", "🍫 HOT NORWEGIAN KVIKK LUNSJ COCOA", 8],
    ["oslo_osl_df", "NO", "nb-NO", "luxury", "#0369a1", "#0f172a", "OSLO GARDERMOEN OSL DUTY FREE", "CAPTAIN LARS", "God tur fra Oslo Lufthavn!", "🐟 NORDIC LOUNGE SMOKED SALMON", 32, "will", null, 0, "will", "☕ GARDERMOEN EXPRESS BREW", 8],

    ["sthlm_gamlastan", "SE", "sv-SE", "heritage", "#ca8a04", "#713f12", "CHOKLADKOPPEN GAMLA STAN • STORTORGET", "FREJA (STOCKHOLM)", "Hej! Välkommen till Gamla Stan — dags för Fika!", "🥟 SWEDISH MEATBALLS & KANELBULLE", 28, "strength", "🪓 VIKING SHIELD-WALL STANCE", 68, "defense", "☕ STOCKHOLM FIKA BREW", 7],
    ["sthlm_ostermalm", "SE", "sv-SE", "luxury", "#b91c1c", "#450a0a", "ÖSTERMALMS SALUHALL • ROYAL MARKET", "ERIK (ÖSTERMALM)", "Välkommen till Östermalms Saluhall sedan 1888!", "🦐 TOAST SKAGEN & BALTIC SALMON", 34, "will", null, 0, "will", "🍵 LINGONBERRY SPARKLER", 7],
    ["sthlm_sodermalm", "SE", "sv-SE", "cafe", "#0284c7", "#0c4a6e", "DROP COFFEE SÖDERMALM & SLUSSEN", "MAJA (SÖDERMALM)", "Hej från Södermalm! Kanelbullar och specialkaffe!", "🥐 CARDAMOM BUN & GRAVLAX PLATE", 24, "agility", "⚡ SÖDER INDIE COUNTER-STEP", 64, "agility", "☕ DROP COFFEE FLAT WHITE", 7],
    ["sthlm_kth_tech", "SE", "sv-SE", "tech", "#16a34a", "#14532d", "SPOTIFY / KTH ROYAL TECH & DJURGÅRDEN", "SVEN (KTH)", "Stockholm Tech & Nobel Innovation Hub!", "🥗 NORDIC NOBEL HARVEST BOWL", 24, "will", "🎓 NOBEL PRIZE STRATEGY CODEX", 68, "will", "☕ OATLY BARISTA LATTE", 6],
    ["sthlm_arn_df", "SE", "sv-SE", "luxury", "#1d4ed8", "#0f172a", "ARLANDA ARN SKYCITY DUTY FREE", "CAPTAIN ANDERS", "Trevlig resa från Arlanda!", "🥪 SAS LOUNGE SMÖRGÅS PLATE", 28, "agility", null, 0, "will", "☕ ARLANDA FIKA COFFEE", 7],

    ["cph_torvehallerne", "DK", "da-DK", "cafe", "#dc2626", "#7f1d1d", "TORVEHALLERNE KBH • SMØRREBRØD HALL", "SOFIE (CPH)", "Hej! Velkommen til Torvehallerne — ægte smørrebrød!", "🥪 ROYAL SMØRREBRØD TRIO", 28, "strength", "🪓 DANELAW AXE SWIRL", 68, "strength", "☕ COFFEE COLLECTIVE BREW", 7],
    ["cph_nyhavn", "DK", "da-DK", "heritage", "#0284c7", "#0c4a6e", "NYHAVN WATERFRONT BISTRO & TIVOLI", "MIKKEL (NYHAVN)", "Velkommen til Nyhavn! Hygge langs kanalen!", "🐟 BALTIC PLAICE & DANISH PASTRY", 32, "will", null, 0, "will", "🍫 HYGGE SPICED HOT COCOA", 7],
    ["cph_christiania", "DK", "da-DK", "cafe", "#15803d", "#14532d", "REFFEN STREET FOOD & NORREBRO BAKERY", "EMMA (NØRREBRO)", "Fresh sourdough cardamom buns & harbour street food!", "🥐 JUNO CARDAMOM BUN & PORK ROAST", 24, "agility", "🚲 COPENHAGEN BIKE-LANE BLITZ", 64, "agility", "🥤 ELDERFLOWER HYGGE SODA", 6],
    ["cph_dtu_novo", "DK", "da-DK", "tech", "#1e3a8a", "#172554", "NOVO NORDISK / CARLSBERG CITY & KU CAMPUS", "DR. NIELSEN", "Welcome to Copenhagen Science & Biotech Hub!", "🥗 NEW NORDIC VITALITY BOWL", 26, "defense", "🎓 NEW NORDIC BIO-BOOST", 68, "defense", "☕ NORDIC ESPRESSO", 6],
    ["cph_cph_df", "DK", "da-DK", "luxury", "#b91c1c", "#0f172a", "KASTRUP CPH AIRPORT TAX FREE", "CAPTAIN SØREN", "God rejse fra Københavns Lufthavn!", "🥐 DANISH WIENERBRØD LOUNGE", 28, "will", null, 0, "will", "☕ KASTRUP BARISTA LATTE", 7],

    ["hel_kauppatori", "FI", "fi-FI", "cafe", "#0284c7", "#0c4a6e", "KAUPPATORI MARKET SQUARE • LOHIKEITTO", "AINO (HELSINKI)", "Moi! Tervetuloa Kauppatorille — lämmintä lohikeittoa!", "🍲 CREAMY FINNISH SALMON SOUP", 24, "defense", "❄️ SISU ARCTIC ENDURANCE", 66, "defense", "☕ FINNISH LIGHT-ROAST KAHVI", 6],
    ["hel_fazer", "FI", "fi-FI", "luxury", "#1d4ed8", "#172554", "KARL FAZER CAFÉ 1891 • KAMPPI & ESPLANADI", "MIKKO (FAZER)", "Tervetuloa Fazerille! Korvapuusti ja suklaa!", "🥐 KORVAPUUSTI & FAZER BRUNCH", 26, "will", null, 0, "will", "🍫 FAZER BLUE HOT CHOCOLATE", 6],
    ["hel_nokia_sc", "FI", "fi-FI", "tech", "#7c3aed", "#1e1b4b", "KEILANIEMI NOKIA • SUPERCELL & AALTO OTANIEMI", "DEV ILKKA", "Welcome to Espoo & Ruoholahti — Clash & Telecom Hub!", "🍔 SAUNA-SMOKED REINDEER BURGER", 24, "strength", "🤖 SUPERCELL CLASH POWER-UP", 66, "punch", "🥤 LONKERO GRAPEFRUIT (0%)", 6],
    ["hel_kallio", "FI", "fi-FI", "cafe", "#ea580c", "#7c2d12", "KALLIO SAUNA CAFÉ & SUOMENLINNA FORTRESS", "SANNA (KALLIO)", "Löyly sauna warmth and Karelian pies!", "🥧 KARELIAN PIES & EGG BUTTER", 20, "agility", null, 0, "will", "🍵 ARCTIC BILBERRY TEA", 5],
    ["hel_airport_df", "FI", "fi-FI", "luxury", "#0369a1", "#0f172a", "HELSINKI-VANTAA HEL • MOOMIN & NORDIC DF", "CAPTAIN JARI", "Hyvää matkaa Helsingistä!", "🐟 FINNAIR NORDIC LOUNGE PLATE", 26, "will", null, 0, "will", "☕ VANTAA NORDIC COFFEE", 6],

    ["rek_braud", "IS", "is-IS", "cafe", "#ea580c", "#7c2d12", "BRAUÐ & CO • HALLGRÍMSKIRKJA BAKERY", "SIF (REYKJAVÍK)", "Halló! Velkomin til Reykjavíkur — fresh cinnamon rolls!", "🥐 VOLCANIC CINNAMON ROLL & LAMB SOUP", 32, "strength", "🌋 VIKING SAGA BERSERK", 72, "strength", "☕ REYKJAVÍK ROASTERS LATTE", 8],
    ["rek_harbour", "IS", "is-IS", "cafe", "#0284c7", "#0c4a6e", "BÆJARINS BEZTU PYLSUR & OLD HARBOUR LOBSTER", "BJÖRN (HARBOUR)", "Iceland's legendary hot dog & harbour langoustine soup!", "🦞 ICELANDIC LANGOUSTINE SOUP", 36, "defense", null, 0, "will", "🥤 GLACIAL SPRING SPARKLER", 7],
    ["rek_bluelagoon", "IS", "is-IS", "luxury", "#06b6d4", "#155e75", "BLUE LAGOON LAVA RESTAURANT & PERLAN", "KATRÍN (LAGOON)", "Geothermal silica warmth right on the lava field!", "🐟 ARCTIC CHAR & SKYR MOUSSE", 40, "will", "❄️ GEOTHERMAL HEALING FLOW", 74, "will", "🥤 BLUE LAGOON SILICA SMOOTHIE", 9],
    ["rek_kef_df", "IS", "is-IS", "luxury", "#1d4ed8", "#0f172a", "KEFLAVÍK KEF DUTY FREE • ICELANDAIR", "CAPTAIN LEIF", "Góða ferð frá Íslandi!", "🥪 ICELANDIC SKYR & RYE SALMON", 32, "agility", null, 0, "will", "☕ KEFLAVÍK VOLCANO ROAST", 8],

    // --- DUBLIN, BRUSSELS, LUXEMBOURG, AUCKLAND (5-6 unique venues EACH = 21 venues!) ---
    ["dub_templebar", "IE", "en-IE", "heritage", "#15803d", "#14532d", "TEMPLE BAR TAVERN & GRAFTON ST CAFÉ", "SEÁN (DUBLIN)", "Céad míle fáilte! Hearty Irish stew and live fiddle!", "🍲 DUBLIN IRISH LAMB STEW & SODA BREAD", 24, "strength", "🥊 CELTIC SHILLELAGH COUNTER", 64, "punch", "🍺 NON-ALC STOUT & HONEY BREW", 6],
    ["dub_trinity", "IE", "en-IE", "books", "#1e3a8a", "#172554", "TRINITY COLLEGE LONG ROOM & KILKENNY CAFÉ", "PROF. AOIFE", "Welcome to Trinity College Dublin — Book of Kells!", "🥪 IRISH SMOKED SALMON ON BROWN BREAD", 22, "will", "📚 BOOK OF KELLS WISDOM", 64, "will", "🫖 BARRY'S GOLD BLEND TEA", 5],
    ["dub_docklands", "IE", "en-IE", "tech", "#0284c7", "#0c4a6e", "SILICON DOCKS GOOGLE/META & GRAND CANAL", "CIARAN (DOCKS)", "Welcome to Dublin's Silicon Docks!", "🍔 IRISH GRASS-FED STEAK BURGER", 24, "agility", "⚡ SILICON DOCKS TURBO SYNC", 64, "agility", "☕ 3FE SPECIALTY FLAT WHITE", 6],
    ["dub_howth", "IE", "en-IE", "cafe", "#0f766e", "#134e4a", "HOWTH HARBOUR SEAFOOD CHOWDER & PHOENIX PK", "NIAMH (HOWTH)", "Fresh Dublin Bay prawns straight off the trawler!", "🦞 DUBLIN BAY PRAWN CHOWDER", 26, "defense", null, 0, "will", "☕ HOWTH CLIFF IRISH COFFEE (0%)", 6],
    ["dub_dub_df", "IE", "en-IE", "luxury", "#16a34a", "#0f172a", "THE LOOP DUBLIN AIRPORT (DUB) DUTY FREE", "CAPTAIN CONOR", "Safe flight from Dublin Airport!", "🥐 IRISH BUTTER SHORTBREAD & LOUNGE", 24, "will", null, 0, "will", "☕ DUBLIN TERMINAL BREW", 6],

    ["bru_dandoy", "BE", "fr-BE", "heritage", "#b45309", "#451a03", "MAISON DANDOY 1829 • GRAND-PLACE WAFFLES", "CLAIRE (BRUSSELS)", "Bonjour & Hallo! Authentic Brussels & Liège waffles!", "🧇 BRUSSELS WAFFLE & MOULES-FRITES", 24, "strength", "🛡️ GRAND-PLACE GUILD GUARD", 64, "defense", "🍫 BELGIAN PRALINE HOT COCOA", 6],
    ["bru_sablon", "BE", "fr-BE", "luxury", "#7c3aed", "#2e1065", "PIERRE MARCOLINI SABLON & AVENUE LOUISE", "JEAN (SABLON)", "Haute chocolaterie au Sablon de Bruxelles!", "🍫 GRAND CRU CHOCOLATE & CARBONNADE", 30, "will", null, 0, "will", "☕ SABLON VELVET MOCHA", 7],
    ["bru_eu_quarter", "BE", "fr-BE", "tech", "#1d4ed8", "#172554", "PLACE LUXEMBOURG EU QUARTER & ATOMIUM", "SOPHIE (EU)", "Welcome to the Capital of Europe!", "🍟 MAISON ANTOINE FRITES & STEAK", 22, "agility", "🎓 EUROPEAN DIPLOMAT FOCUS", 64, "will", "☕ SCHUMAN ESPRESSO", 6],
    ["bru_ixelles", "BE", "fr-BE", "books", "#dc2626", "#7f1d1d", "FLAGEY IXELLES & ULB SOLBOSCH CAFÉ", "TOM (IXELLES)", "Welcome to vibrant Ixelles & Flagey!", "🥪 STOEMP & SPECULOOS TART", 20, "punch", null, 0, "will", "🍋 ARTISAN LEMONADE", 5],
    ["bru_bru_df", "BE", "fr-BE", "luxury", "#ca8a04", "#0f172a", "BRUSSELS AIRPORT (BRU) CHOCOLATE DUTY FREE", "CAPTAIN LUC", "Bon voyage de Bruxelles-National!", "🍫 BELGIAN TRUFFLE LOUNGE PLATE", 26, "will", null, 0, "will", "☕ BRU LOUNGE CAPPUCCINO", 6],

    ["lux_choco", "LU", "fr-LU", "luxury", "#0284c7", "#0c4a6e", "CHOCOLATE HOUSE • VILLE HAUTE PALACE", "MME. WEBER", "Moien! Hot chocolate spoons facing the Grand Ducal Palace!", "🥘 JUDD MAT GAARDEBOUNEN & BOUCHÉE", 28, "strength", "🛡️ BOCK CASEMATES FORTRESS", 68, "defense", "🍫 LUXEMBOURG HOTCHOCOSPOON", 7],
    ["lux_grund", "LU", "fr-LU", "heritage", "#15803d", "#14532d", "GRUND VALLEY BISTRO & PFAFFENTHAL LIFT", "PIT (GRUND)", "Moien am Gronn! Historic riverside stone arches!", "🥧 GROMPEREKICHELCHER & SALMON", 25, "agility", null, 0, "will", "🍎 MOSELLE APPLE SPRITZ", 6],
    ["lux_kirchberg", "LU", "fr-LU", "tech", "#1e3a8a", "#0f172a", "KIRCHBERG EU & AMAZON / SES FINANCE LOUNGE", "MARC (KIRCHBERG)", "Welcome to Kirchberg — European finance & space tech!", "🥩 KIRCHBERG EXECUTIVE TARTARE", 34, "will", "💼 EU VAULT PRECISION DRILL", 70, "will", "☕ KIRCHBERG DOUBLE ESPRESSO", 7],
    ["lux_belval", "LU", "fr-LU", "books", "#dc2626", "#7f1d1d", "BELVAL BLAST FURNACE • UNI.LU & ARCELOR", "PROF. KIEFFER", "Steel heritage meets modern University of Luxembourg!", "🍔 BELVAL STEELWORKS BURGER", 22, "strength", null, 0, "will", "☕ BELVAL CAMPUS BREW", 6],
    ["lux_lux_df", "LU", "fr-LU", "luxury", "#0369a1", "#0f172a", "LUXEMBOURG FINDEL (LUX) DUTY FREE", "CAPTAIN PAUL", "Gudd Rees vum Findel!", "🥐 LUXAIR LOUNGE CRÉMANT PLATE", 28, "will", null, 0, "will", "☕ FINDEL BARISTA LATTE", 7],

    ["akl_viaduct", "NZ", "en-NZ", "luxury", "#0284c7", "#0c4a6e", "VIADUCT HARBOUR & SKY TOWER ORBIT DINING", "TAMA (AUCKLAND)", "Kia ora! Fresh green-lipped mussels by the City of Sails!", "🦪 NZ GREEN-LIPPED MUSSELS & LAMB", 30, "strength", "🌊 MAORI HAKA WARRIOR POWER", 68, "strength", "☕ ALLPRESS KIWI FLAT WHITE", 6],
    ["akl_ponsonby", "NZ", "en-NZ", "cafe", "#ea580c", "#7c2d12", "PONSONBY CENTRAL & NEWMARKET ROASTERY", "AROHA (PONSONBY)", "Kia ora! Best brunch & hokey pokey ice cream in Auckland!", "🥧 KIWI STEAK & CHEESE PIE + PAVLOVA", 22, "agility", null, 0, "will", "🍦 HOKEY POKEY SHAKE", 6],
    ["akl_devonport", "NZ", "en-NZ", "heritage", "#0d9488", "#134e4a", "DEVONPORT FERRY WHARF & MISSION BAY", "LIAM (DEVONPORT)", "Across Waitematā Harbour! Fresh snapper fish & chips!", "🐟 WAITEMATĀ SNAPPER FISH & CHIPS", 24, "defense", "⛵ AMERICA'S CUP WIND STEP", 64, "agility", "🥤 L&P KIWI LEMON SODA", 5],
    ["akl_uoa", "NZ", "en-NZ", "books", "#1e3a8a", "#172554", "AUCKLAND UNIV GRAFTON & MT EDEN CAFÉ", "DR. NGATA", "Kia ora from Maungawhau & University of Auckland!", "🥗 MANUKA HONEY ROAST BOWL", 19, "will", "🎓 PACIFIC NAVIGATOR CODEX", 62, "will", "☕ MANUKA HONEY FLAT WHITE", 6],
    ["akl_akl_df", "NZ", "en-NZ", "luxury", "#111827", "#0f172a", "AUCKLAND INT'L (AKL) • AELIA DUTY FREE", "CAPTAIN MATT", "Haere rā! Safe travels from Aotearoa!", "🐑 AIR NZ KORA LOUNGE ROAST", 26, "will", null, 0, "will", "☕ AUCKLAND TERMINAL FLAT WHITE", 6],

    // --- BEIJING EXTRA UNIQUE VENUES (CN — 8 more for Sanlitun, Guomao, Wangjing, ZGC, Shougang, Universal, Olympic, PKX!) ---
    ["bj_guomao_skp", "CN", "zh-CN", "luxury", "#ca8a04", "#0f172a", "国贸商城 & 北京 SKP • 中国尊 528M CBD", "CONCIERGE LI (国贸)", "欢迎来到北京国贸CBD与528米中国尊！", "🦆 国贸米其林黑松露烤鸭宴", 32, "will", "🏙️ 中国尊 528M 摩天体魄训练", 68, "defense", "☕ 国贸蓝瓶子冷萃咖啡", 7],
    ["bj_sanlitun", "CN", "zh-CN", "mall", "#dc2626", "#7f1d1d", "三里屯太古里 SANLITUN TAIKOO LI • 潮牌食坊", "KEVIN (三里屯)", "欢迎来到北京最潮三里屯太古里！", "🍲 铜锅涮羊肉与三里屯潮食", 24, "agility", "⚡ 太古里街头闪避流", 64, "agility", "🧋 三里屯霸王茶姬伯牙绝弦", 6],
    ["bj_zgc_tech", "CN", "zh-CN", "tech", "#0284c7", "#0f172a", "中关村清华北大 • 百度/字节科创咖啡", "DR. ZHANG (中关村)", "欢迎来到中关村与清华北大科创走廊！", "🍜 清华园刀削面与中关村极客套餐", 16, "will", "🤖 清华北大 AI 战略武学", 64, "will", "☕ 中关村创业大街拿铁", 5],
    ["bj_wangjing", "CN", "zh-CN", "tech", "#f59e0b", "#451a03", "望京 SOHO • 美团/阿里北京与望京小腰", "BOSS WANG (望京)", "扎哈望京SOHO地标！夜晚必吃望京小腰烤串！", "🍢 望京小腰炭火烤串大餐", 20, "strength", null, 0, "will", "🥤 北冰洋冰镇桔子汽水", 5],
    ["bj_olympic", "CN", "zh-CN", "heritage", "#dc2626", "#450a0a", "奥林匹克公园 • 鸟巢 & 水立方冠军食府", "COACH LIU (鸟巢)", "双奥之城北京鸟巢！冠军能量补给站！", "🥩 双奥冠军高蛋白能量餐", 22, "strength", "🏅 奥运冠军冲刺爆发训练", 66, "kick", "🥤 冰丝带能量气泡饮", 5],
    ["bj_shougang", "CN", "zh-CN", "tech", "#ea580c", "#1c1917", "首钢园三高炉 • 滑雪大跳台工业风咖啡", "CHEN (首钢园)", "冬奥大跳台与百年炼钢高炉的工业美学！", "🍔 首钢高炉炭烤和牛汉堡", 20, "punch", "⛷️ 大跳台空中凌跃秘籍", 64, "agility", "☕ 三高炉特调工业拿铁", 6],
    ["bj_universal", "CN", "zh-CN", "mall", "#7c3aed", "#1e1b4b", "北京环球城市大道 • 三把扫帚黄油啤酒", "WIZARD LIN (环球)", "欢迎来到北京环球影城！来一杯正宗黄油啤酒！", "🍗 三把扫帚烤鸡肋排大餐", 26, "will", "🪄 霍格沃茨魔法连招卷轴", 66, "will", "🍺 冰镇无醇黄油啤酒", 7],
    ["bj_pkx_starfish", "CN", "zh-CN", "luxury", "#d97706", "#0f172a", "北京大兴国际机场 PKX • 凤凰展翅免税厅", "CAPTAIN ZHAO (PKX)", "欢迎来到扎哈大兴机场凤凰航站楼！", "🍜 大兴航站楼老北京炸酱面VIP餐", 22, "agility", null, 0, "will", "🍵 大兴空中花园茉莉花茶", 6]
  ];

  for (const v of GLOBAL_CITY_VENUES) {
    registerGlobalVenue(...v);
  }

  for (const shop of Object.values(SHOPS)) {
    if (!shop || !Array.isArray(shop.items)) continue;
    for (const item of shop.items) {
      if (Object.prototype.hasOwnProperty.call(REAL_LOCAL_SHOP_PRICES, item.id)) {
        item.price = REAL_LOCAL_SHOP_PRICES[item.id];
      }
    }
  }

  function getEffectiveShopItemPriceChf(shop, item, zone) {
    if (!item || item.isExit) return 0;
    const base = Number(item.price) || 0;
    if (shop && shop.dynamicLocal && zone) {
      return Math.max(6, Math.round(base * getCityCostOfLivingMultiplier(zone)));
    }
    return base;
  }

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
      subtitle: "💎 Luxury Boutiques: Sprüngli • Bucherer Watches • Maison Valois Couture • Maison Aurum Jewelry • Orell Füssli!",
      width: 2700, theme: "bahnhof", kmPos: [0.2, 1.4], walkLeft: 0, walkRight: 40, hasStreetTram: true, tramColor: "#005bbb", tramLabel: "11 OERLIKON", localTram: true,
      skyTop: "#2563eb", skyBottom: "#93c5fd", groundTop: "#9ca3af", groundBottom: "#6b7280", music: "street",
      doors: [
        { x: 620, shopId: "sprungli", label: "CONFISERIE SPRÜNGLI", awning: "#881337" },
        { x: 940, shopId: "bahnhof_couture", label: "👗 MAISON VALOIS COUTURE", awning: "#18181b" },
        { x: 1415, shopId: "swiss_watch_boutique", label: "⌚ BUCHERER HAUTE HORLOGERIE", awning: "#065f46" },
        { x: 1740, shopId: "orell", label: "ORELL FÜSSLI BOOKS", awning: "#0f766e" },
        { x: 2140, shopId: "bahnhof_joaillerie", label: "💎 MAISON AURUM JOAILLERIE", awning: "#1e3a8a" }
      ],
      transitStops: [{ x: 1120, mode: "tram", label: "PARADEPLATZ TRAM 6/11" }],
      props: [{ type: "tree", x: 340 }, { type: "clock", x: 900 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "suit", "biker"]
    },
    {
      id: 2, city: "ZÜRICH", name: "ZÜRICH — EUROPAALLEE & GOOGLE CAMPUS (EUR-A1, B, D, E, F, G, H)", shortName: "GOOGLE EUROPAALLEE",
      subtitle: "🏢 Google EUR-A1/B/D/E/F/G/H alongside Zürich HB SBB Gleisfeld! • Walk East via Europaplatz to HB, West via Langstrasse to Hardbrücke",
      width: 2250, theme: "google", kmPos: [-0.45, 0.05], walkLeft: 18, walkRight: 0, hasStreetTram: true, tramColor: "#005bbb", tramLabel: "3/14 EUROPAALLEE", localTram: true, localBus: true,
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [
        { x: 830, shopId: "google_zh", label: "🏢 GOOGLE EUR-F • EUROPAALLEE 36", awning: "#b45309" },
        { x: 1330, shopId: "zurich_drones", label: "🚁 GOOGLE EUR-G • GUSTAV-GULL-PLATZ", awning: "#92400e" }
      ],
      transitStops: [{ x: 1800, mode: "tram", label: "SIHLPOST / EUROPAALLEE (TRAM 3/14 • BUS 31)" }],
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
      id: 4, city: "KLOTEN", canton: "ZH", name: "FLUGHAFEN ZÜRICH — KLOTEN (ZRH)", shortName: "FLUGHAFEN ZÜRICH", voicePlace: "am Flughafen Zürich in Kloten",
      subtitle: "Kloten (ZH) • SBB S2/S16/IR36 & VBG Glattalbahn Tram 10/12 • Int'l Flights!",
      width: 2300, theme: "airport", airportCode: "ZRH", isIntlAirport: true, kmPos: [2.0, -11.0], isSBBHub: true, isZHSBahn: true, localTram: true, localBus: true,
      skyTop: "#0f172a", skyBottom: "#7dd3fc", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [{ x: 920, shopId: "duty_free", label: "KLOTEN ZRH DUTY FREE & GATES", awning: "#dc2626" }],
      transitStops: [{ x: 420, mode: "flight", label: "INT'L FLIGHTS (UNITED / SWISS)" }, { x: 1540, mode: "sbb", label: "KLOTEN ZRH • SBB S16 & VBG TRAM 10" }],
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
      subtitle: "Walk Left -> Verkehrshaus & SGV Ferry Pier • Walk Right -> Kriens • SBB IR70 & VBL Bus!",
      width: 2150, theme: "luzern", kmPos: [-8, 48], isSBBHub: true, localBus: true, localShip: true, walkLeft: 91, walkRight: 7,
      skyTop: "#1e40af", skyBottom: "#93c5fd", groundTop: "#a89f91", groundBottom: "#78716c", music: "street",
      doors: [{ x: 960, shopId: "sprungli", label: "CONFISERIE LUZERN", awning: "#991b1b" }],
      transitStops: [
        { x: 430, mode: "sbb", label: "LUZERN SBB BAHNHOF" },
        { x: 1180, mode: "ship", label: "SGV VIERWALDSTÄTTERSEE FERRY PIER" },
        { x: 1640, mode: "bus", label: "VBL BUS 1 / 6 (KRIENS & VERKEHRSHAUS)" }
      ],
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
      id: 8, city: "SWISS ALPS", name: "MOUNT TITLIS SKI RESORT (3,020M)", shortName: "⛷️ TITLIS SKI RESORT",
      subtitle: "Ride Titlis Rotair Gondola & Ice Flyer Ski Lift! Carve Slalom Pistes or 🚁 Rega 1414!",
      width: 3400, theme: "alps", isSkiZone: true, isMountainZone: true, carFree: true, kmPos: [-12, 68],
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#f8fafc", groundBottom: "#dbeafe", music: "alps",
      doors: [{ x: 680, shopId: "summit_hutte", label: "GIPFEL-HÜTTE SKI RENTAL", awning: "#b91c1c" }],
      transitStops: [
        { x: 2940, mode: "rega", label: "🚁 REGA HELIPAD 1414 (TO CITIES)" },
        { x: 3260, mode: "gondola", label: "🪂 LIFT TO FIRST PARAGLIDE CLIFF", directTargetZone: 9 }
      ],
      skiRamps: [{ x: 1220, z: 585 }, { x: 1860, z: 615 }, { x: 2580, z: 585 }],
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
      subtitle: "🎾 Meet ROGER FEDERER [E]! • Walk Right -> Basel Münster & Rhine Ferry • BVB Tram 8 & SBB IC3!",
      width: 2700, theme: "basel", kmPos: [-74, -44], isSBBHub: true, hasTGV: true, hasStreetTram: true, tramColor: "#16a34a", tramLabel: "8 ROCHE", localTram: true, localBus: true, localShip: true, hasSwimmableLake: true, isRiver: true, waterZStart: 536, walkLeft: null, walkRight: 98,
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
      subtitle: "Train +1 Skill Level at Roche Biotech Lab! • Walk Left -> Basel Münster & Rhine Ferry",
      width: 2150, theme: "roche", kmPos: [-72, -46], localTram: true, localBus: true, walkLeft: 98, walkRight: null,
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
      id: 13, city: "GENÈVE", name: "GENÈVE CORNAVIN, HAUTE HORLOGERIE & JET D'EAU", shortName: "GENÈVE CORNAVIN",
      subtitle: "⌚ Geneva Watches • Walk Right -> Rade, Jet d'Eau & Mouettes Ferry • TPG Tram 18 & CFF!",
      width: 2700, theme: "geneva", kmPos: [-224, 152], isSBBHub: true, hasTGV: true, hasStreetTram: true, tramColor: "#ea580c", tramLabel: "18 CERN", localTram: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 536, walkLeft: null, walkRight: 107,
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
      subtitle: "Train +2 Skill Levels at CERN Collider! • Walk Left -> Genève Rade & Mouettes Ferry",
      width: 2150, theme: "cern", kmPos: [-232, 149], localTram: true, localBus: true, walkLeft: 107, walkRight: null,
      skyTop: "#090d16", skyBottom: "#1d4ed8", groundTop: "#94a3b8", groundBottom: "#64748b", music: "street",
      doors: [{ x: 1020, shopId: "cern_lab", label: "CERN LHC TRAINING LAB", awning: "#eab308" }],
      transitStops: [{ x: 460, mode: "tram", label: "CERN TPG TRAM 18" }],
      props: [{ type: "flag", x: 740 }], initialWeapons: [{ type: "skipole", x: 1320, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 15, city: "GENÈVE", name: "AÉROPORT DE GENÈVE (GVA)", shortName: "AÉROPORT GENÈVE", voicePlace: "à l'Aéroport de Genève",
      subtitle: "Vols Internationaux • CFF & TPG Bus 5!",
      width: 2200, theme: "airport", airportCode: "GVA", isIntlAirport: true, kmPos: [-228, 147], isSBBHub: true, localBus: true,
      skyTop: "#0f172a", skyBottom: "#60a5fa", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [{ x: 880, shopId: "duty_free", label: "GVA DUTY FREE", awning: "#ea580c" }],
      transitStops: [{ x: 420, mode: "flight", label: "GVA INT'L FLIGHTS & SBB" }, { x: 1480, mode: "taxi", label: "GVA TAXI & MOBILITY" }],
      props: [{ type: "sbb_clock", x: 640 }], initialWeapons: [{ type: "crate", x: 1120, z: 590 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 16, city: "LUGANO", name: "LUGANO STAZIONE & CSCS LAB", shortName: "LUGANO STAZIONE",
      subtitle: "SBB IC2 Gotthard Tunnel • TPL Bus 2 & Battello Lago di Lugano • Train +1 Lv at CSCS!",
      width: 2150, theme: "lugano_staz", kmPos: [28, 198], isSBBHub: true, localBus: true, localShip: true, walkLeft: null, walkRight: 17,
      skyTop: "#0f766e", skyBottom: "#67e8f9", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "cscs_lugano", label: "CSCS SUPERCOMPUTER LAB", awning: "#0d9488" }],
      transitStops: [{ x: 430, mode: "sbb", label: "LUGANO SBB GIRUNO" }, { x: 1580, mode: "bus", label: "TPL BUS 2" }],
      props: [{ type: "palm", x: 740 }], initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 17, city: "LUGANO", name: "LUGANO — PARCO CIANI & LAGO", shortName: "LAGO DI LUGANO",
      subtitle: "Palm Promenade, Swimmable Lake Lugano • TPL Bus 2 & Battello Ferry Pier!",
      width: 2650, theme: "lugano", kmPos: [29, 200.5], localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 536, walkLeft: 16, walkRight: null,
      skyTop: "#0d9488", skyBottom: "#fde68a", groundTop: "#d6ccc2", groundBottom: "#a89f91", music: "street",
      doors: [{ x: 1140, shopId: "lugano_lido", label: "GROTTO & LIDO SWIM", awning: "#15803d" }],
      transitStops: [
        { x: 460, mode: "bus", label: "TPL BUS 2" },
        { x: 1780, mode: "ship", label: "LUGANO CENTRALE BATTELLO FERRY PIER" }
      ],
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
      id: 22, city: "USA", country: "US", name: "SAN FRANCISCO INT'L AIRPORT (SFO)", shortName: "SFO AIRPORT (US)",
      subtitle: "United Airlines Hub! • Board BART to Downtown SF, Caltrain to Silicon Valley, or Waymo!",
      width: 2250, theme: "airport", airportCode: "SFO", isIntlAirport: true, isUnitedHub: true, hasBart: true, hasCaltrain: true, localBus: true, walkRight: 132, kmPos: [-9200, 300],
      skyTop: "#0284c7", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 880, shopId: "duty_free", label: "SFO INT'L TERMINAL MARKET", awning: "#1d4ed8" }],
      transitStops: [
        { x: 380, mode: "united", label: "UNITED INT'L GATES (SFO)" },
        { x: 1180, mode: "bart", label: "SFO BART STATION (TO DOWNTOWN SF & AI LABS)" },
        { x: 1740, mode: "caltrain", label: "MILLBRAE CALTRAIN & WAYMO (TO SILICON VALLEY)" }
      ],
      props: [{ type: "palm", x: 640 }, { type: "flag", x: 1460 }], initialWeapons: [{ type: "crate", x: 1040, z: 590 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 23, city: "USA", country: "US", name: "CUPERTINO — APPLE PARK RING & STEVE JOBS THEATER", shortName: "APPLE PARK CUPERTINO",
      subtitle: "⭕ Apple Park Spaceship Ring, Steve Jobs Theater & Visitor Center! • Walk Left -> Google • Right -> NVIDIA!",
      width: 2350, theme: "silicon_valley", hasCaltrain: true, localBus: true, walkLeft: 137, walkRight: 138, kmPos: [-9198, 344],
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [{ x: 1140, shopId: "sv_ai_conf", label: "⭕ APPLE PARK VISITOR CENTER & SUMMIT", awning: "#0284c7" }],
      transitStops: [
        { x: 400, mode: "caltrain", label: "SUNNYVALE / CUPERTINO CALTRAIN & VTA BUS" },
        { x: 1760, mode: "taxi", label: "WAYMO ROBOTAXI & SFO SHUTTLE" }
      ],
      props: [{ type: "palm", x: 760 }, { type: "flag", x: 1520 }], initialWeapons: [{ type: "skipole", x: 880, z: 585 }], gangTypes: ["suit", "punk", "punk"]
    },
    {
      id: 24, city: "SHANGHAI", country: "CN", region: "APAC", apacBossId: "SHANGHAI",
      name: "SHANGHAI — THE BUND & ORIENTAL PEARL", shortName: "SHANGHAI",
      subtitle: "Defeat the Shanghai Syndicate Chief • Bund Wushu!",
      width: 2250, theme: "shanghai", isIntlAirport: true, kmPos: [9100, 200],
      skyTop: "#1e1b4b", skyBottom: "#f472b6", groundTop: "#94a3b8", groundBottom: "#64748b", music: "boss",
      doors: [
        { x: 960, shopId: "shanghai_shop", label: "PEACE HOTEL & NANJING RD", awning: "#065f46" },
        { x: 960, shopId: "sh_ifc_mall", label: "SHANGHAI TOWER 632M • 上海中心", awning: "#0284c7" },
        { x: 960, shopId: "sh_swfc_skywalk", label: "SWFC 492M • 环球金融中心 100F", awning: "#0369a1" },
        { x: 960, shopId: "sh_jinmao_pearl", label: "JIN MAO 420M & ORIENTAL PEARL", awning: "#ec4899" },
        { x: 960, shopId: "sh_jingan_kerry", label: "PLAZA 66 • KERRY CENTRE", awning: "#b45309" },
        { x: 960, shopId: "sh_xuhui_wukang", label: "WUKANG CAFÉ • ZIKAWEI", awning: "#9a3412" },
        { x: 960, shopId: "sh_north_bund", label: "RAFFLES CITY NORTH BUND", awning: "#0369a1" },
        { x: 960, shopId: "sh_yangpu_fudan", label: "DAXUE RD KIC • FUDAN", awning: "#1d4ed8" },
        { x: 960, shopId: "sh_zhangjiang_lab", label: "ZHANGJIANG AI & CHIP LAB", awning: "#0891b2" },
        { x: 960, shopId: "sh_longyang_plaza", label: "KERRY PARKSIDE • CENTURY PK", awning: "#15803d" },
        { x: 960, shopId: "sh_qiantan_taikooli", label: "QIANTAN TAIKOO LI • TSUTAYA", awning: "#78350f" },
        { x: 960, shopId: "sh_hongqiao_hub", label: "HONGQIAO THE HUB MALL", awning: "#0369a1" },
        { x: 960, shopId: "sh_pvg_dutyfree", label: "SUNRISE DUTY FREE PVG", awning: "#be123c" },
        { x: 960, shopId: "sh_zhongshan_mall", label: "CLOUD NINE MALL 龙之梦", awning: "#a16207" },
        { x: 960, shopId: "sh_century_link", label: "CENTURY LINK 世纪汇", awning: "#db2777" },
        { x: 960, shopId: "sh_fudan_campus", label: "FUDAN DANYUAN & GUANGHUA 复旦", awning: "#2563eb" },
        { x: 960, shopId: "sh_sjtu_campus", label: "SJTU SIYUAN CAFÉ 上海交大", awning: "#b91c1c" },
        { x: 960, shopId: "sh_disneyland_town", label: "DISNEYTOWN 迪士尼小镇", awning: "#ec4899" },
        { x: 960, shopId: "sh_legoland_shop", label: "LEGOLAND BIG SHOP 乐高乐园", awning: "#eab308" },
        { x: 960, shopId: "sh_yuyuan_teahouse", label: "YUYUAN HUXINTING 豫园湖心亭", awning: "#eab308" },
        { x: 960, shopId: "sh_xintiandi_bistro", label: "XINTIANDI SHIKUMEN 新天地石库门", awning: "#d97706" },
        { x: 960, shopId: "sh_nanjing_foodhall", label: "NANJING RD FIRST FOOD 南京路", awning: "#dc2626" },
        { x: 960, shopId: "sh_zhujiajiao_teahouse", label: "ZHUJIAJIAO GRANDMA TEA 朱家角", awning: "#0f766e" }
      ],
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
      width: 2250, theme: "zoo", kmPos: [3.6, -0.4], walkLeft: 5, walkRight: 141,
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
      id: 35, city: "MUNICH", country: "DE", isIntlAirport: true, hasEuroCity: true, hasEuroRail: true, hasTGV: true,
      name: "MUNICH — MARIENPLATZ & HOFBRÄUHAUS", shortName: "MUNICH",
      subtitle: "★ Bavarian Cipher Story! • DB ICE (Frankfurt / Berlin), SBB EC 196 or MUC Flight!",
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
        { x: 1680, mode: "via_rail", label: "UNION STATION (VIA RAIL 'THE CANADIAN')" }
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
        { x: 1680, mode: "via_rail", label: "PACIFIC CENTRAL (VIA RAIL 'THE CANADIAN')" }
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
      subtitle: "🇨🇭 Canton Aargau [AG] • Walk Right -> Baden Thermal Baths & KKW Leibstadt • SBB IC1 & BBA Bus!",
      width: 2250, theme: "canton_sbb", cantonLandmark: "castle", kmPos: [-38, -6], localBus: true, walkRight: 104,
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
      id: 47, city: "SOLOTHURN", canton: "SO", country: "CH", isSBBHub: true, localShip: true, walkRight: 97,
      name: "SOLOTHURN HB — ST. URSEN & AARE (CANTON SO)", shortName: "SOLOTHURN HB (SO)",
      subtitle: "🇨🇭 Canton Solothurn [SO] • Walk Right -> Olten SBB Crossroads • BSU Bus & Aare Ferry Pier!",
      width: 2250, theme: "canton_sbb", cantonLandmark: "abbey", cantonLake: true, kmPos: [-86, -4], localBus: true,
      skyTop: "#7f1d1d", skyBottom: "#fecaca", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "BASLER TOR GUILDHALL (SO)", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "SOLOTHURN HB (SBB IC5 & RBS)" },
        { x: 1380, mode: "bus", label: "ST. URSEN BSU BUS 1 / 4" },
        { x: 1760, mode: "ship", label: "SOLOTHURN BSG AARE FERRY PIER" }
      ],
      props: [{ type: "clock", x: 700 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 48, city: "FRIBOURG", canton: "FR", country: "CH", isSBBHub: true, walkLeft: 96, walkRight: 84,
      name: "FRIBOURG / FREIBURG CFF & SARINE (CANTON FR)", shortName: "FRIBOURG CFF (FR)",
      subtitle: "🇨🇭 Canton Fribourg [FR] • Walk Left -> Murten/Morat Lake Ferry • Walk Right -> Gruyères Castle!",
      width: 2250, theme: "canton_sbb", cantonLandmark: "viaduct", kmPos: [-124, 52], localBus: true,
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
      id: 49, city: "LIESTAL", canton: "BL", country: "CH", isSBBHub: true, localTram: true, walkRight: 99,
      name: "LIESTAL SBB & TÖRLI OLD TOWN (CANTON BL)", shortName: "LIESTAL SBB (BL)",
      subtitle: "🇨🇭 Canton Basel-Landschaft [BL] • Walk Right -> Augusta Raurica Roman Ruins • BLT Tram 19 & SBB!",
      width: 2250, theme: "canton_sbb", cantonLandmark: "clocktower", kmPos: [-64, -36], localBus: true,
      hasStreetTram: true, tramColor: "#eab308", tramLabel: "19 WALDENBURG",
      skyTop: "#1e3a8a", skyBottom: "#fda4af", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "TÖRLI RATHAUS LIESTAL (BL)", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "LIESTAL SBB BAHNHOF (IC3 / IR27)" },
        { x: 1380, mode: "tram", label: "BLT WALDENBURGERBAHN TRAM 19" },
        { x: 1760, mode: "bus", label: "BLT BUS 70 / 81 (TO AUGUSTA RAURICA)" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "crate", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 50, city: "DELÉMONT", canton: "JU", country: "CH", isSBBHub: true,
      name: "DELÉMONT CFF & VIEILLE VILLE (CANTON JU)", shortName: "DELÉMONT CFF (JU)",
      subtitle: "🇨🇭 Canton du Jura [JU] • Walk Right -> St-Ursanne Medieval Bridge & Jura Forest • CFF & CarPostal!",
      width: 2250, theme: "canton_sbb", cantonLandmark: "castle", kmPos: [-102, -26], localBus: true, walkRight: 108,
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
      id: 51, city: "NEUCHÂTEL", canton: "NE", country: "CH", isSBBHub: true, localTram: true, localShip: true, walkRight: 89,
      name: "NEUCHÂTEL CFF — WATCH VALLEY & LAC (CANTON NE)", shortName: "NEUCHÂTEL CFF (NE)",
      subtitle: "🇨🇭 Canton de Neuchâtel [NE] • Walk Right -> Port du Lac, Château & La Chaux-de-Fonds • Littorail Tram!",
      width: 2350, theme: "canton_sbb", cantonLake: true, cantonLandmark: "castle", kmPos: [-138, 24], localBus: true,
      hasStreetTram: true, tramColor: "#15803d", tramLabel: "215 LITTORAIL",
      skyTop: "#065f46", skyBottom: "#bae6fd", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "CHÂTEAU & HORLOGERIE (NE)", awning: "#15803d" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "NEUCHÂTEL CFF GARE (IC5)" },
        { x: 1380, mode: "tram", label: "TRANSN LITTORAIL TRAM 215 & FUNICULAIRE" },
        { x: 1780, mode: "ship", label: "PORT DE NEUCHÂTEL LNM FERRY & BUS 101" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 52, city: "LAUSANNE", canton: "VD", country: "CH", isSBBHub: true, hasTGV: true, localTram: true, localShip: true, walkRight: 106,
      name: "LAUSANNE CFF — CATHÉDRALE & MÉTRO M2 (CANTON VD)", shortName: "LAUSANNE CFF (VD)",
      subtitle: "🇨🇭 Canton de Vaud [VD] • Walk Right or Ride Métro M2 -> Ouchy Olympic Port & Montreux!",
      width: 2350, theme: "canton_sbb", cantonLake: true, cantonLandmark: "abbey", kmPos: [-176, 108], localBus: true,
      hasStreetTram: true, tramColor: "#dc2626", tramLabel: "M2 OUCHY",
      skyTop: "#0284c7", skyBottom: "#bbf7d0", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1000, shopId: "canton_hall", label: "PALAIS DE RUMINE & EPFL (VD)", awning: "#16a34a" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "LAUSANNE CFF / TGV LYRIA" },
        { x: 1380, mode: "tram", label: "LAUSANNE MÉTRO M2 (TO OUCHY-OLYMPIQUE)" },
        { x: 1780, mode: "ship", label: "OUCHY CGN FERRY PIER (TO MONTREUX / GENÈVE)" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1900 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 53, city: "SION", canton: "VS", country: "CH", isSBBHub: true, isMountainZone: true,
      name: "SION CFF — CHÂTEAUX DE VALÈRE & TOURBILLON (CANTON VS)", shortName: "SION CFF (VS)",
      subtitle: "🇨🇭 Canton du Valais [VS] • Walk Left -> Pfynwald • Walk Right -> Brig Palace & Zermatt Matterhorn!",
      width: 2350, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "castle", kmPos: [-112, 148], localBus: true, walkLeft: 68, walkRight: 110,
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
      name: "ZUG BAHNHOF — ZYTTURM & CRYPTO VALLEY (CANTON ZG)", shortName: "ZUG BAHNHOF (ZG)",
      subtitle: "🇨🇭 Canton Zug [ZG] • Walk Right to Baar / Zugersee Ferry Pier • SBB IR70, ZVB Bus & SGZ Ship!",
      width: 2250, theme: "canton_sbb", cantonLake: true, cantonLandmark: "clocktower", kmPos: [2, 26], localBus: true,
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
      id: 56, city: "ALTDORF", canton: "UR", country: "CH", isSBBHub: true, isMountainZone: true, localShip: true,
      name: "ALTDORF SBB & WILHELM TELL MONUMENT (CANTON UR)", shortName: "ALTDORF SBB (UR)",
      subtitle: "🇨🇭 Canton Uri [UR] • Walk Left -> Flüelen SGV Ferry Pier & Andermatt • Walk Right -> 🏔️ Gotthard Bunker!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "clocktower", kmPos: [18, 68], localBus: true, walkLeft: 92, walkRight: 72,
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
      id: 57, city: "STANS", canton: "NW", country: "CH", isSBBHub: true, isMountainZone: true, walkRight: 94,
      name: "STANS BAHNHOF & STANSERHORN CABRIO (CANTON NW)", shortName: "STANS BHF (NW)",
      subtitle: "🇨🇭 Canton Nidwalden [NW] • Walk Right -> Beckenried Lake Ferry & CabriO • Zentralbahn & PostAuto!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "funicular", kmPos: [-2, 58], localBus: true,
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
      id: 58, city: "SARNEN", canton: "OW", country: "CH", isSBBHub: true, isMountainZone: true, walkLeft: 93,
      name: "SARNEN BAHNHOF & SARNERSEE (CANTON OW)", shortName: "SARNEN SBB (OW)",
      subtitle: "🇨🇭 Canton Obwalden [OW] • Walk Left -> Engelberg Abbey • Walk Right -> Meiringen Air Base!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "castle", kmPos: [-12, 64], localBus: true, walkRight: 69,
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
      id: 59, city: "SCHAFFHAUSEN", canton: "SH", country: "CH", isSBBHub: true, localShip: true, walkRight: 82,
      name: "SCHAFFHAUSEN SBB — MUNOT & IWC (CANTON SH)", shortName: "SCHAFFHAUSEN (SH)",
      subtitle: "🇨🇭 Canton Schaffhausen [SH] • Walk Right -> Rheinfall & Stein am Rhein • VBSH Bus 1 & URh Ferry!",
      width: 2250, theme: "canton_sbb", cantonLake: true, cantonLandmark: "castle", kmPos: [6, -38], localBus: true,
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
      id: 60, city: "FRAUENFELD", canton: "TG", country: "CH", isSBBHub: true, walkRight: 103,
      name: "FRAUENFELD SBB & SCHLOSS FRAUENFELD (CANTON TG)", shortName: "FRAUENFELD (TG)",
      subtitle: "🇨🇭 Canton Thurgau [TG] • Walk Right -> Kreuzlingen / Romanshorn Bodensee Ferry Port • SBB IC8!",
      width: 2250, theme: "canton_sbb", cantonLandmark: "castle", kmPos: [34, -22], localBus: true,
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
      id: 61, city: "ST. GALLEN", canton: "SG", country: "CH", isSBBHub: true, localTram: true, walkRight: 87,
      name: "ST. GALLEN HB — BAHNHOFPLATZ & MARKTPLATZ (CANTON SG)", shortName: "ST. GALLEN HB (SG)",
      subtitle: "🇨🇭 Canton St. Gallen [SG] • Walk Right -> UNESCO Stiftsbezirk & Rorschach Bodensee Ferry • VBSG!",
      width: 2350, theme: "canton_sbb", cantonLandmark: "abbey", kmPos: [64, -14], localBus: true,
      hasStreetTram: true, tramColor: "#15803d", tramLabel: "AB S21",
      skyTop: "#14532d", skyBottom: "#bbf7d0", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "canton_hall", label: "OLMA BRATWURST & MARKTPLATZ (SG)", awning: "#15803d" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "ST. GALLEN HB (IC1 / SOB VORALPEN-EXPRESS)" },
        { x: 1380, mode: "tram", label: "APPENZELLER BAHNEN CITY TRAM-TRAIN (S21)" },
        { x: 1780, mode: "bus", label: "VBSG TROLLEYBUS 1 / 2 (TO STIFTSBEZIRK)" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1860 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 62, city: "HERISAU", canton: "AR", country: "CH", isSBBHub: true, isMountainZone: true, walkRight: 101,
      name: "HERISAU BAHNHOF & SÄNTIS VIEW (CANTON AR)", shortName: "HERISAU BHF (AR)",
      subtitle: "🇨🇭 Appenzell Ausserrhoden [AR] • Walk Right -> Schwägalp & Säntis Cableway • SOB & PostAuto!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "funicular", kmPos: [58, -8], localBus: true,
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
      id: 63, city: "APPENZELL", canton: "AI", country: "CH", isSBBHub: true, isMountainZone: true, walkRight: 102,
      name: "APPENZELL BAHNHOF & LANDSGEMEINDEPLATZ (CANTON AI)", shortName: "APPENZELL BHF (AI)",
      subtitle: "🇨🇭 Appenzell Innerrhoden [AI] • Walk Right -> Seealpsee & Ebenalp Aescher Cliff Inn • AB S23!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "abbey", kmPos: [68, -4], localBus: true,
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
      id: 64, city: "GLARUS", canton: "GL", country: "CH", isSBBHub: true, isMountainZone: true, walkRight: 95,
      name: "GLARUS SBB & TÖDI ALPINE RING (CANTON GL)", shortName: "GLARUS SBB (GL)",
      subtitle: "🇨🇭 Canton Glarus [GL] • Walk Right -> Klöntalersee & Braunwald Funicular • SBB S25 & Glarnerbus!",
      width: 2250, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "funicular", kmPos: [44, 38], localBus: true,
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
      subtitle: "🇨🇭 Canton Graubünden [GR] • Walk Left -> Heididorf • Walk Right -> Davos / Landwasser & St. Moritz!",
      width: 2350, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "viaduct", kmPos: [88, 66], localBus: true, walkLeft: 70, walkRight: 109,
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
      width: 2350, theme: "swiss_forest", forestRegion: "JURA & CREUX DU VAN SAGENWALD", kmPos: [-116, -12], walkLeft: 108, localBus: true,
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
      width: 2400, theme: "swiss_forest", forestRegion: "PFYNWALD & ALETSCH-ARVENWALD", kmPos: [-98, 142], walkRight: 53, localBus: true,
      skyTop: "#1e1b4b", skyBottom: "#065f46", groundTop: "#3f6212", groundBottom: "#292524", music: "boss",
      doors: [{ x: 1060, shopId: "swiss_forest_lodge", label: "ALETSCH ARVENHÜTTE & HERBS", awning: "#b91c1c" }],
      transitStops: [{ x: 400, mode: "sbb", label: "SALGESCH / PFYNWALD SBB" }],
      props: [{ type: "pine", x: 700 }, { type: "pine", x: 1520 }, { type: "pine", x: 1960 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }],
      gangTypes: ["tatzelwurm", "berggeist", "bear", "lynx"]
    },
    {
      id: 69, city: "MEIRINGEN", canton: "BE", country: "CH", isSBBHub: true, isMountainZone: true, cantonAlps: true, isAirBaseZone: true, jetLaunchX: 620, noCantonPost: true,
      name: "MEIRINGEN SWISS AIR FORCE BASE — 3-SECTOR ALPINE FIGHTER JET GAUNTLET!",
      nameI18n: {
        en: "MEIRINGEN SWISS AIR FORCE BASE — 3-SECTOR FIGHTER JET GAUNTLET",
        de: "FLUGPLATZ MEIRINGEN — 3-SEKTOREN KAMPFJET-EINSATZ",
        zh: "迈林根瑞士空军基地 — 三大战区战斗机空战长廊"
      },
      shortName: "✈️ MEIRINGEN AIR BASE",
      shortNameI18n: {
        en: "✈️ MEIRINGEN AIR BASE",
        de: "✈️ FLUGPLATZ MEIRINGEN",
        zh: "✈️ 迈林根空军基地"
      },
      subtitle: "✈️ LONG 3-SECTOR ALPINE AIR CORRIDOR! FREE Fighter Jet (CHF 0) • [J] Cannon • [K] Guided Missile • Fly Boost Rings!",
      subtitleI18n: {
        en: "✈️ 3-Sector Alpine Air Corridor! FREE Fighter Jet • [J] Cannon • [K] Guided Missile • Fly Golden Boost Rings!",
        de: "✈️ 3-Sektoren Alpen-Luftkorridor! GRATIS Kampfjet • [J] Bordkanone • [K] Lenkrakete • Goldene Boost-Ringe!",
        zh: "✈️ 超长三大战区阿尔卑斯空战长廊！免费驾驶战斗机 • [J] 航炮 • [K] 制导导弹 • 穿越金色加速环！"
      },
      width: 6800, theme: "air_base", kmPos: [-26, 82], walkLeft: 58, localBus: true,
      airBoostRings: [1480, 2580, 3680, 4780, 5680],
      skyTop: "#090d16", skyBottom: "#0284c7", groundTop: "#475569", groundBottom: "#334155", music: "boss",
      doors: [],
      transitStops: [
        { x: 250, mode: "sbb", label: "MEIRINGEN ZENTRALBAHN / SBB" },
        { x: 430, mode: "rega", label: "🚁 REGA / AIR BASE HELIPAD" }
      ],
      props: [{ type: "flag", x: 540 }],
      initialWeapons: [],
      gangTypes: ["enemy_jet"]
    },
    {
      id: 70, city: "MAIENFELD", canton: "GR", country: "CH", isSBBHub: true, isMountainZone: true, cantonAlps: true, noCantonPost: true,
      name: "HEIDIDORF MAIENFELD — HEIDI'S ALP & ALM-ÖHI HUT (GR)", shortName: "HEIDIDORF (HEIDI)",
      subtitle: "🌼 Meet HEIDI & Goat Schwänli [E]! • Alm-Öhi's Alpine Hut • Walk Left to Chur HB / SBB IC3!",
      width: 2300, theme: "heididorf", kmPos: [80, 52], walkRight: 65, localBus: true,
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
      width: 2860, theme: "nuclear_plant", kmPos: [-28, -32], walkLeft: 104, localBus: true,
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
      width: 2300, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "castle", kmPos: [-74, 54], walkRight: 140,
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
      width: 2450, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "matterhorn", kmPos: [-86, 178], localBus: true, walkLeft: 110,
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
      width: 2600, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "castle", kmPos: [-152, 122], walkLeft: 106,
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
      width: 2450, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "viaduct", kmPos: [112, 118], localBus: true, walkLeft: 109,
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
      width: 2350, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "castle", kmPos: [42, 134], walkRight: 105,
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
      width: 2600, theme: "canton_sbb", cantonLake: true, cantonLandmark: "waterfall", kmPos: [5, -34], walkLeft: 59, walkRight: 100,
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
      width: 2400, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "viaduct", kmPos: [14, 96], walkRight: 92,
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
    },

    // ==================== 87..110: 24 NEW CANTONAL STATIONS, LANDMARK SCENES, TRAMS, BUSES & FERRIES! ====================
    {
      id: 87, city: "ST. GALLEN", canton: "SG", country: "CH", localTram: true, localBus: true, noCantonPost: true,
      name: "ST. GALLEN — STIFTSBEZIRK (UNESCO ABBEY) & DREI WEIEREN (SG)", shortName: "ST. GALLEN ABBEY (SG)", voicePlace: "im Stiftsbezirk St. Gallen",
      subtitle: "🏛️ UNESCO Stiftsbibliothek & Mühleggbahn! • Walk Left -> St. Gallen HB • Walk Right -> Rorschach Ferry!",
      width: 2450, theme: "canton_sbb", cantonLandmark: "abbey", kmPos: [65.5, -14.5], walkLeft: 61, walkRight: 88,
      hasStreetTram: true, tramColor: "#15803d", tramLabel: "AB S21",
      skyTop: "#14532d", skyBottom: "#fef08a", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1040, shopId: "canton_hall", label: "STIFTSBIBLIOTHEK & BAROCKSAAL (SG)", awning: "#15803d" }],
      transitStops: [
        { x: 400, mode: "tram", label: "MARKTPLATZ / SPISERTOR AB TRAM-TRAIN" },
        { x: 1680, mode: "bus", label: "KLOSTERPLATZ VBSG TROLLEYBUS 1 / 2" }
      ],
      props: [{ type: "fountain", x: 720 }, { type: "tree", x: 1420 }, { type: "flag", x: 1960 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 88, city: "RORSCHACH", canton: "SG", country: "CH", isSBBHub: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "RORSCHACH HAFEN — BODENSEE FERRY PORT & KORNHAUS (SG)", shortName: "RORSCHACH BODENSEE (SG)", voicePlace: "am Bodensee in Rorschach",
      subtitle: "⛴️ Lake Constance Ferry Port & Historic Kornhaus! • Walk Left -> St. Gallen Abbey • SBS Ferry & SBB!",
      width: 2600, theme: "canton_sbb", cantonLake: true, cantonLandmark: "harbor", kmPos: [74, -18], walkLeft: 87,
      skyTop: "#0369a1", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [
        { x: 960, shopId: "canton_hall", label: "KORNHAUS & BODENSEE BISTRO (SG)", awning: "#15803d" },
        { x: 1380, shopId: "limmat_hydro_shop", label: "🌊 BODENSEE BADHÜTTE & HYDRO DOCK", awning: "#0284c7" }
      ],
      transitStops: [
        { x: 380, mode: "sbb", label: "RORSCHACH HAFEN SBB (S2 / S4 / RE)" },
        { x: 1840, mode: "ship", label: "RORSCHACH SBS BODENSEE FERRY PIER" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 2140 }],
      initialWeapons: [{ type: "crate", x: 820, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 89, city: "NEUCHÂTEL", canton: "NE", country: "CH", localTram: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "NEUCHÂTEL — PORT DU LAC, CHÂTEAU & LITTORAIL (CANTON NE)", shortName: "PORT NEUCHÂTEL (NE)", voicePlace: "au Port et Château de Neuchâtel",
      subtitle: "🏰 Château de Neuchâtel & LNM Ferry! • Walk Left -> Neuchâtel CFF • Walk Right -> La Chaux-de-Fonds!",
      width: 2600, theme: "canton_sbb", cantonLake: true, cantonLandmark: "castle", kmPos: [-137, 25], walkLeft: 51, walkRight: 90,
      hasStreetTram: true, tramColor: "#15803d", tramLabel: "215 LITTORAIL",
      skyTop: "#065f46", skyBottom: "#fde68a", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [
        { x: 980, shopId: "canton_hall", label: "CHÂTEAU DE NEUCHÂTEL & COLLÉGIALE (NE)", awning: "#15803d" },
        { x: 1380, shopId: "swiss_watch_boutique", label: "⌚ HAUTE HORLOGERIE NEUCHÂTEL", awning: "#b45309" }
      ],
      transitStops: [
        { x: 380, mode: "tram", label: "PLACE PURY — LITTORAIL TRAM 215 & TRANSN BUS" },
        { x: 1840, mode: "ship", label: "PORT DE NEUCHÂTEL — LNM FERRY PIER (TO MORAT)" }
      ],
      props: [{ type: "fountain", x: 680 }, { type: "flag", x: 2120 }],
      initialWeapons: [{ type: "toblerone", x: 820, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },
    {
      id: 90, city: "LA CHAUX-DE-FONDS", canton: "NE", country: "CH", isSBBHub: true, isMountainZone: true, localBus: true, noCantonPost: true,
      name: "LA CHAUX-DE-FONDS — UNESCO HORLOGERIE METROPOLIS (NE)", shortName: "CHAUX-DE-FONDS", voicePlace: "à La Chaux-de-Fonds",
      subtitle: "⌚ UNESCO Watchmaking Town! • Walk Left -> Port de Neuchâtel • CFF & TransN Trolleybus 301!",
      width: 2350, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "clocktower", kmPos: [-144, 14], walkLeft: 89,
      skyTop: "#1e293b", skyBottom: "#bae6fd", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "swiss_watch_boutique", label: "⌚ MUSÉE INTERNATIONAL D'HORLOGERIE (NE)", awning: "#15803d" }],
      transitStops: [
        { x: 400, mode: "sbb", label: "LA CHAUX-DE-FONDS CFF / CJ GARE" },
        { x: 1640, mode: "bus", label: "TRANSN TROLLEYBUS 301 / 302" }
      ],
      props: [{ type: "clock", x: 700 }, { type: "flag", x: 1920 }],
      initialWeapons: [{ type: "crate", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 91, city: "LUZERN", canton: "LU", country: "CH", isSBBHub: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "LUZERN — VERKEHRSHAUS & LIDO SGV FERRY PIER (CANTON LU)", shortName: "LUZERN VERKEHRSHAUS", voicePlace: "beim Verkehrshaus in Luzern",
      subtitle: "⛴️ Swiss Museum of Transport & SGV Paddle Steamers! • Walk Right -> Luzern HB • VBL Bus 6/8 & Ferry!",
      width: 2600, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "harbor", kmPos: [-6, 47], walkRight: 6,
      skyTop: "#1e40af", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [
        { x: 960, shopId: "canton_hall", label: "VERKEHRSHAUS DER SCHWEIZ PAVILION (LU)", awning: "#1d4ed8" },
        { x: 1380, shopId: "limmat_hydro_shop", label: "🌊 LIDO LUZERN HYDROFLY & SWIM PIER", awning: "#0284c7" }
      ],
      transitStops: [
        { x: 380, mode: "bus", label: "VERKEHRSHAUS SBB & VBL TROLLEYBUS 6 / 8" },
        { x: 1840, mode: "ship", label: "VERKEHRSHAUS-LIDO SGV FERRY PIER (TO BRUNNEN / FLÜELEN)" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 2120 }],
      initialWeapons: [{ type: "cowbell", x: 820, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 92, city: "FLÜELEN", canton: "UR", country: "CH", isSBBHub: true, isMountainZone: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "FLÜELEN — LAKE LUCERNE SGV FERRY PORT & TELLSKAPELLE (UR)", shortName: "FLÜELEN PIER (UR)", voicePlace: "in Flüelen am Urnersee",
      subtitle: "⛴️ Historic Urnersee Steamer Port! • Walk Left -> Andermatt • Walk Right -> Altdorf • SGV Ferry!",
      width: 2600, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "harbor", kmPos: [17, 64], walkLeft: 85, walkRight: 56,
      skyTop: "#0369a1", skyBottom: "#fde047", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "TELLSKAPELLE & URNERSEE HAVEN (UR)", awning: "#eab308" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "FLÜELEN SBB BAHNHOF (GOTTHARD)" },
        { x: 1820, mode: "ship", label: "FLÜELEN SGV FERRY PIER (TO BRUNNEN / LUZERN)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 2100 }],
      initialWeapons: [{ type: "skipole", x: 820, z: 520 }], gangTypes: ["rowdy", "punk"], waterEnemyCount: 2
    },
    {
      id: 93, city: "ENGELBERG", canton: "OW", country: "CH", isSBBHub: true, isMountainZone: true, localBus: true, noCantonPost: true,
      name: "ENGELBERG — BENEDICTINE ABBEY & TITLIS VALLEY (CANTON OW)", shortName: "ENGELBERG ABBEY (OW)", voicePlace: "im Klosterdorf Engelberg",
      subtitle: "🏔️ Historic Kloster Engelberg & Titlis Valley! • Walk Right -> Sarnen • Zentralbahn & Local Ski Bus!",
      width: 2400, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "abbey", kmPos: [-4, 72], walkRight: 58,
      skyTop: "#0f172a", skyBottom: "#bae6fd", groundTop: "#f1f5f9", groundBottom: "#cbd5e1", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "KLOSTER ENGELBERG & KÄSEREI (OW)", awning: "#b91c1c" }],
      transitStops: [
        { x: 400, mode: "sbb", label: "ENGELBERG ZENTRALBAHN (LUZERN–ENGELBERG)" },
        { x: 1640, mode: "bus", label: "ENGELBERG LOCAL SKI BUS & TITLIS VALLEY" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 1940 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["skier", "suit"]
    },
    {
      id: 94, city: "BECKENRIED", canton: "NW", country: "CH", isMountainZone: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "BECKENRIED & STANSERHORN — LAKE LUCERNE CAR FERRY (NW)", shortName: "BECKENRIED FERRY (NW)", voicePlace: "in Beckenried am Vierwaldstättersee",
      subtitle: "⛴️ Beckenried–Gersau Lake Ferry & Klewenalp! • Walk Left -> Stans • SGV Ferry & PostAuto NW 311!",
      width: 2600, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "funicular", kmPos: [4, 57], walkLeft: 57,
      skyTop: "#1e3a8a", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "KLEWENALP & SEEPROMENADE BECKENRIED (NW)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "bus", label: "POSTAUTO NIDWALDEN 311 (TO STANS)" },
        { x: 1820, mode: "ship", label: "BECKENRIED SGV & AUTO-FÄHRE PIER (TO BRUNNEN / LUZERN)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 2100 }],
      initialWeapons: [{ type: "cowbell", x: 820, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 95, city: "KLÖNTAL", canton: "GL", country: "CH", isSBBHub: true, isMountainZone: true, localBus: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "KLÖNTALERSEE & BRAUNWALD ALPINE FUNICULAR (CANTON GL)", shortName: "KLÖNTAL / BRAUNWALD (GL)", voicePlace: "am Klöntalersee und in Braunwald",
      subtitle: "🏔️ Emerald Alpine Lake & Car-Free Braunwaldbahn! • Walk Left -> Glarus SBB • Glarnerbus & S25!",
      width: 2600, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "funicular", kmPos: [38, 42], walkLeft: 64,
      skyTop: "#0f766e", skyBottom: "#fde68a", groundTop: "#cbd5e1", groundBottom: "#78716c", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "BRAUNWALDBAHN & KLÖNTAL ALP-BEIZ (GL)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "LINTHAL / BRAUNWALDBAHN S25" },
        { x: 1780, mode: "bus", label: "GLARNERBUS 501 (KLÖNTALERSEE–GLARUS)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 2080 }],
      initialWeapons: [{ type: "skipole", x: 820, z: 520 }], gangTypes: ["rowdy", "wolf"], waterEnemyCount: 2
    },
    {
      id: 96, city: "MURTEN", canton: "FR", country: "CH", isSBBHub: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "MURTEN / MORAT — MEDIEVAL RAMPARTS & LAKE FERRY (FR)", shortName: "MURTEN / MORAT (FR)", voicePlace: "à Morat-Murten",
      subtitle: "🏰 Bilingual Medieval Fortress & Three-Lakes Ferry! • Walk Right -> Fribourg • LNM Ferry & TPF!",
      width: 2600, theme: "canton_sbb", cantonLake: true, cantonLandmark: "castle", kmPos: [-122, 34], walkRight: 48,
      skyTop: "#1e3a8a", skyBottom: "#fde68a", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "BERNTOR & MURTNER NIDELKUCHEN (FR)", awning: "#1e293b" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "MURTEN / MORAT SBB / TPF BAHNHOF" },
        { x: 1820, mode: "ship", label: "PORT DE MORAT — LNM FERRY PIER (TO NEUCHÂTEL)" }
      ],
      props: [{ type: "clock", x: 680 }, { type: "flag", x: 2100 }],
      initialWeapons: [{ type: "cowbell", x: 820, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },
    {
      id: 97, city: "OLTEN", canton: "SO", country: "CH", isSBBHub: true, localBus: true, localShip: true, hasSwimmableLake: true, isRiver: true, waterZStart: 540, noCantonPost: true,
      name: "OLTEN SBB & WOODEN AARE BRIDGE — SWISS RAIL HUB (SO)", shortName: "OLTEN SBB (SO)", voicePlace: "am Bahnknoten Olten an der Aare",
      subtitle: "🚆 Switzerland's Central Rail Crossroads & Wooden Aare Bridge! • Walk Left -> Solothurn • BOGG Bus & Ship!",
      width: 2550, theme: "canton_sbb", cantonLake: true, cantonLandmark: "clocktower", kmPos: [-56, -4], walkLeft: 47,
      skyTop: "#7f1d1d", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1000, shopId: "canton_hall", label: "ALTE HOLZBRÜCKE & BAHNHOFBUFFET OLTEN (SO)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "OLTEN SBB CENTRAL JUNCTION (IC1 / IC5 / IC6)" },
        { x: 1780, mode: "ship", label: "OLTEN AARE RIVER PIER & BOGG BUS 501" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 2060 }],
      initialWeapons: [{ type: "crate", x: 820, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 98, city: "BASEL", canton: "BS", country: "CH", localTram: true, localBus: true, localShip: true, hasSwimmableLake: true, isRiver: true, waterZStart: 540, noCantonPost: true,
      name: "BASEL MÜNSTER, MITTLERE BRÜCKE & RHINE FERRY (BS)", shortName: "BASEL MÜNSTER (BS)", voicePlace: "beim Basler Münster an der Rheinfähre",
      subtitle: "⛴️ Iconic Basler Rheinfähre (No-Engine Reaction Ferry!) • Walk Left -> Basel SBB • Walk Right -> Roche!",
      width: 2650, theme: "canton_sbb", cantonLake: true, cantonLandmark: "abbey", kmPos: [-73, -45], walkLeft: 10, walkRight: 11,
      hasStreetTram: true, tramColor: "#16a34a", tramLabel: "8 MÜNSTER",
      skyTop: "#7f1d1d", skyBottom: "#fda4af", groundTop: "#d6ccc2", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "BASLER LÄCKERLI & MÜNSTERPFALZ (BS)", awning: "#16a34a" }],
      transitStops: [
        { x: 380, mode: "tram", label: "BARFÜSSERPLATZ / MITTLERE BRÜCKE BVB TRAM 8" },
        { x: 1840, mode: "ship", label: "BASLER RHEINFÄHRE 'LEU' & BPG RHINE PIER" }
      ],
      props: [{ type: "fountain", x: 680 }, { type: "flag", x: 2140 }],
      initialWeapons: [{ type: "toblerone", x: 820, z: 520 }], gangTypes: ["biker", "suit"], waterEnemyCount: 2
    },
    {
      id: 99, city: "AUGST", canton: "BL", country: "CH", isSBBHub: true, localTram: true, localBus: true, localShip: true, hasSwimmableLake: true, isRiver: true, waterZStart: 540, noCantonPost: true,
      name: "AUGUSTA RAURICA — ROMAN AMPHITHEATRE & RHINE PORT (BL)", shortName: "AUGUSTA RAURICA (BL)", voicePlace: "im römischen Theater Augusta Raurica",
      subtitle: "🏛️ 2,000-Year-Old Roman Amphitheatre! • Walk Left -> Liestal SBB • BLT Tram 14, Bus 81 & Rhine Ship!",
      width: 2600, theme: "canton_sbb", cantonLake: true, cantonLandmark: "roman", kmPos: [-62, -43], walkLeft: 49,
      hasStreetTram: true, tramColor: "#eab308", tramLabel: "14 PRATTELN",
      skyTop: "#1e3a8a", skyBottom: "#fde68a", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "RÖMERMUSEUM & SILBERSCHATZ (BL)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "tram", label: "PRATTELN / KAISERAUGST SBB & BLT TRAM 14" },
        { x: 1820, mode: "ship", label: "KAISERAUGST RHINE FERRY PIER & BLT BUS 81" }
      ],
      props: [{ type: "tree", x: 680 }, { type: "flag", x: 2100 }],
      initialWeapons: [{ type: "crate", x: 820, z: 520 }], gangTypes: ["rowdy", "punk"], waterEnemyCount: 2
    },
    {
      id: 100, city: "STEIN AM RHEIN", canton: "SH", country: "CH", isSBBHub: true, localBus: true, localShip: true, hasSwimmableLake: true, isRiver: true, waterZStart: 540, noCantonPost: true,
      name: "STEIN AM RHEIN — FRESCO OLD TOWN & URH FERRY (SH)", shortName: "STEIN AM RHEIN (SH)", voicePlace: "in Stein am Rhein",
      subtitle: "🎨 Painted Medieval Town & URh Rhine Boat! • Walk Left -> Rheinfall • SBB S1 & URh Ferry Pier!",
      width: 2600, theme: "canton_sbb", cantonLake: true, cantonLandmark: "castle", kmPos: [22, -36], walkLeft: 82,
      skyTop: "#0369a1", skyBottom: "#fef08a", groundTop: "#d6ccc2", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "RATHAUSPLATZ FRESCO & BURG HOHENKLINGEN (SH)", awning: "#eab308" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "STEIN AM RHEIN SBB BAHNHOF (S1 / S29)" },
        { x: 1820, mode: "ship", label: "URH UNTERSEE-RHEIN FERRY PIER (TO SCHAFFHAUSEN / KREUZLINGEN)" }
      ],
      props: [{ type: "fountain", x: 680 }, { type: "flag", x: 2100 }],
      initialWeapons: [{ type: "cowbell", x: 820, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 101, city: "SCHWÄGALP", canton: "AR", country: "CH", isMountainZone: true, localBus: true, noCantonPost: true,
      name: "SCHWÄGALP & SÄNTIS PEAK CABLEWAY (2,502M) (AR)", shortName: "SÄNTIS / SCHWÄGALP (AR)", voicePlace: "auf der Schwägalp am Säntis",
      subtitle: "🏔️ Iconic Säntis Schwebebahn & Alpine Cheese Dairy! • Walk Left -> Herisau • PostAuto 791 & 🚁 Rega!",
      width: 2450, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "funicular", kmPos: [62, 4], walkLeft: 62,
      skyTop: "#0f172a", skyBottom: "#bae6fd", groundTop: "#f1f5f9", groundBottom: "#cbd5e1", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "SÄNTIS SCHAUKÄSEREI & BERGBAHN (AR)", awning: "#334155" }],
      transitStops: [
        { x: 380, mode: "bus", label: "POSTAUTO SCHWÄGALP–URNÄSCH LINE 791" },
        { x: 1680, mode: "rega", label: "🚁 REGA OSTSCHWEIZ / SÄNTIS HELIPAD" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "pine", x: 1380 }, { type: "flag", x: 1960 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["skier", "wolf"]
    },
    {
      id: 102, city: "WASSERAUEN", canton: "AI", country: "CH", isSBBHub: true, isMountainZone: true, localBus: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "SEEALPSEE & EBENALP AESCHER CLIFF INN (CANTON AI)", shortName: "EBENALP / AESCHER (AI)", voicePlace: "am Seealpsee und auf der Ebenalp",
      subtitle: "🏔️ World-Famous Aescher Cliff Inn & Seealpsee! • Walk Left -> Appenzell • Appenzeller Bahnen S23!",
      width: 2600, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "funicular", kmPos: [70, 2], walkLeft: 63,
      skyTop: "#0c4a6e", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#78716c", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "BERGGASTHAUS AESCHER & APPENZELLER KÄSE (AI)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "WASSERAUEN APPENZELLER BAHNEN (AB S23)" },
        { x: 1780, mode: "bus", label: "EBENALP SEILBAHN & POSTAUTO APPENZELL" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 2080 }],
      initialWeapons: [{ type: "cowbell", x: 820, z: 520 }], gangTypes: ["rowdy", "wolf"], waterEnemyCount: 2
    },
    {
      id: 103, city: "KREUZLINGEN", canton: "TG", country: "CH", isSBBHub: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "KREUZLINGEN / ROMANSHORN — BODENSEE FERRY PORT (TG)", shortName: "BODENSEE PORT (TG)", voicePlace: "am Bodensee in Kreuzlingen und Romanshorn",
      subtitle: "⛴️ Lake Constance Car Ferry & Apple Orchard Quay! • Walk Left -> Frauenfeld • SBB IC8 & SBS Ferry!",
      width: 2600, theme: "canton_sbb", cantonLake: true, cantonLandmark: "harbor", kmPos: [56, -28], walkLeft: 60,
      skyTop: "#15803d", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "THURGAUER MOSTEREI & SEEMUSEUM (TG)", awning: "#16a34a" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "ROMANSHORN / KREUZLINGEN SBB (IC8 / RE)" },
        { x: 1820, mode: "ship", label: "SBS BODENSEE FERRY PIER (TO RORSCHACH / STEIN AM RHEIN)" }
      ],
      props: [{ type: "tree", x: 680 }, { type: "flag", x: 2100 }],
      initialWeapons: [{ type: "cowbell", x: 820, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 104, city: "BADEN", canton: "AG", country: "CH", isSBBHub: true, localBus: true, hasSwimmableLake: true, isRiver: true, waterZStart: 540, noCantonPost: true,
      name: "BADEN SBB — THERMAL BATHS & SCHLOSS HABSBURG (AG)", shortName: "BADEN THERMEN (AG)", voicePlace: "in der Bäderstadt Baden im Aargau",
      subtitle: "♨️ Historic Limmat Thermal Baths & Ruine Stein! • Walk Left -> Aarau • Walk Right -> ☢️ KKW Leibstadt!",
      width: 2550, theme: "canton_sbb", cantonLake: true, cantonLandmark: "castle", kmPos: [-22, -12], walkLeft: 46, walkRight: 71,
      skyTop: "#1d4ed8", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "FORTYSEVEN THERMALBAD & RUINE STEIN (AG)", awning: "#1d4ed8" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "BADEN SBB BAHNHOF (IR36 / S12)" },
        { x: 1760, mode: "bus", label: "RVBW BADEN BUS 1 / 6 (TO SCHLOSS HABSBURG)" }
      ],
      props: [{ type: "fountain", x: 680 }, { type: "flag", x: 2060 }],
      initialWeapons: [{ type: "toblerone", x: 820, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },
    {
      id: 105, city: "LOCARNO", canton: "TI", country: "CH", isSBBHub: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "LOCARNO — PIAZZA GRANDE, ASCONA & LAGO MAGGIORE (TI)", shortName: "LOCARNO LAGO (TI)", voicePlace: "a Locarno in Piazza Grande",
      subtitle: "🌴 Sunny Palm Arcades & Lago Maggiore Ferry! • Walk Left -> Bellinzona • TILO, FART Bus 1 & Ferry!",
      width: 2650, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "harbor", kmPos: [18, 152], walkLeft: 81,
      skyTop: "#0d9488", skyBottom: "#fde68a", groundTop: "#e2e8f0", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "PIAZZA GRANDE FILM GROTTO & ASCONA (TI)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "LOCARNO STAZIONE SBB / TILO / CENTOVALLINA" },
        { x: 1840, mode: "ship", label: "NAVIGAZIONE LAGO MAGGIORE FERRY PIER & FART BUS 1" }
      ],
      props: [{ type: "palm", x: 680 }, { type: "palm", x: 1460 }, { type: "flag", x: 2140 }],
      initialWeapons: [{ type: "toblerone", x: 820, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 106, city: "LAUSANNE", canton: "VD", country: "CH", localTram: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "LAUSANNE OUCHY — MUSÉE OLYMPIQUE & PORT CGN (VD)", shortName: "OUCHY OLYMPIQUE (VD)", voicePlace: "à Ouchy au bord du Lac Léman",
      subtitle: "🏅 Olympic Museum & CGN Belle Époque Ferry! • Walk Left -> Lausanne CFF • Walk Right -> Montreux!",
      width: 2650, theme: "canton_sbb", cantonAlps: true, cantonLake: true, cantonLandmark: "harbor", kmPos: [-175, 111], walkLeft: 52, walkRight: 79,
      hasStreetTram: true, tramColor: "#dc2626", tramLabel: "M2 OUCHY",
      skyTop: "#0284c7", skyBottom: "#fde68a", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [
        { x: 960, shopId: "canton_hall", label: "MUSÉE OLYMPIQUE & CHÂTEAU D'OUCHY (VD)", awning: "#16a34a" },
        { x: 1380, shopId: "limmat_hydro_shop", label: "🌊 LAC LÉMAN HYDROFLY & SWIM PIER", awning: "#0284c7" }
      ],
      transitStops: [
        { x: 380, mode: "tram", label: "OUCHY-OLYMPIQUE MÉTRO M2 & TL BUS 2" },
        { x: 1840, mode: "ship", label: "PORT D'OUCHY — CGN FERRY PIER (TO MONTREUX / GENÈVE)" }
      ],
      props: [{ type: "fountain", x: 680 }, { type: "flag", x: 2140 }],
      initialWeapons: [{ type: "toblerone", x: 820, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },
    {
      id: 107, city: "GENÈVE", canton: "GE", country: "CH", localTram: true, localBus: true, localShip: true, hasSwimmableLake: true, waterZStart: 540, noCantonPost: true,
      name: "GENÈVE RADE — JET D'EAU & MOUETTES FERRY PIER (GE)", shortName: "GENÈVE JET D'EAU (GE)", voicePlace: "au Jet d'Eau et sur la Rade de Genève",
      subtitle: "⛲ 140m Jet d'Eau & Yellow Mouettes Ferry! • Walk Left -> Cornavin • Walk Right -> CERN • TPG Tram!",
      width: 2650, theme: "canton_sbb", cantonLake: true, cantonLandmark: "jetdeau", kmPos: [-222, 153], walkLeft: 13, walkRight: 14,
      hasStreetTram: true, tramColor: "#ea580c", tramLabel: "15 RADE",
      skyTop: "#0284c7", skyBottom: "#e0f2fe", groundTop: "#e2e8f0", groundBottom: "#cbd5e1", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "HORLOGE FLEURIE & JARDIN ANGLAIS (GE)", awning: "#ea580c" }],
      transitStops: [
        { x: 380, mode: "tram", label: "RIVE / MOLARD TPG TRAM 12 / 15 & BUS 6" },
        { x: 1840, mode: "ship", label: "MOUETTES GENEVOISES M1-M4 & CGN FERRY PIER" }
      ],
      props: [{ type: "clock", x: 680 }, { type: "flag", x: 2140 }],
      initialWeapons: [{ type: "toblerone", x: 820, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },
    {
      id: 108, city: "ST-URSANNE", canton: "JU", country: "CH", isSBBHub: true, localBus: true, hasSwimmableLake: true, isRiver: true, waterZStart: 540, noCantonPost: true,
      name: "ST-URSANNE — MEDIEVAL BRIDGE, CLOISTER & DOUBS (JU)", shortName: "ST-URSANNE (JU)", voicePlace: "à Saint-Ursanne au bord du Doubs",
      subtitle: "🏰 Pearl of the Jura on the Doubs River! • Walk Left -> Delémont • Walk Right -> Jura Forest!",
      width: 2550, theme: "canton_sbb", cantonLake: true, cantonLandmark: "castle", kmPos: [-112, -22], walkLeft: 50, walkRight: 67,
      skyTop: "#7f1d1d", skyBottom: "#bae6fd", groundTop: "#d6ccc2", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "canton_hall", label: "COLLÉGIALE & PONT SAINT-JEAN (JU)", awning: "#b91c1c" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "ST-URSANNE CFF / CJ GARE" },
        { x: 1760, mode: "bus", label: "CARPOSTAL JURA (DELÉMONT / PORRENTRUY)" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "flag", x: 2060 }],
      initialWeapons: [{ type: "skipole", x: 820, z: 520 }], gangTypes: ["rowdy", "punk"], waterEnemyCount: 2
    },
    {
      id: 109, city: "DAVOS", canton: "GR", country: "CH", isSBBHub: true, isMountainZone: true, localBus: true, noCantonPost: true,
      name: "DAVOS PLATZ & LANDWASSER VIADUCT — RHB HUB (GR)", shortName: "DAVOS / VIADUCT (GR)", voicePlace: "in Davos und am Landwasserviadukt",
      subtitle: "🚂 UNESCO Landwasser Viaduct & Alpine Davos! • Walk Left -> Chur • Walk Right -> St. Moritz • VBD Bus!",
      width: 2450, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "viaduct", kmPos: [104, 88], walkLeft: 65, walkRight: 80,
      skyTop: "#0f172a", skyBottom: "#7dd3fc", groundTop: "#f1f5f9", groundBottom: "#cbd5e1", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "SCHATZALP & BÜNDNER CAPUNS CHALET (GR)", awning: "#0284c7" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "DAVOS PLATZ / FILISUR RHB BAHNHOF" },
        { x: 1680, mode: "bus", label: "VBD DAVOS LOCAL BUS & SCHATZALP" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "sbb_clock", x: 1340 }, { type: "flag", x: 1960 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["skier", "suit"]
    },
    {
      id: 110, city: "BRIG", canton: "VS", country: "CH", isSBBHub: true, isMountainZone: true, localBus: true, voiceLang: "de-CH", noCantonPost: true,
      name: "BRIG BAHNHOFPLATZ & STOCKALPERSCHLOSS (CANTON VS)", shortName: "BRIG SCHLOSS (VS)", voicePlace: "in Brig beim Stockalperschloss",
      subtitle: "🏰 Upper Valais Rail Gateway & Onion-Dome Palace! • Walk Left -> Sion • Walk Right -> Zermatt!",
      width: 2400, theme: "canton_sbb", cantonAlps: true, cantonLandmark: "castle", kmPos: [-74, 152], walkLeft: 53, walkRight: 78,
      skyTop: "#1e293b", skyBottom: "#fde68a", groundTop: "#d6ccc2", groundBottom: "#94a3b8", music: "alps",
      doors: [{ x: 1020, shopId: "canton_hall", label: "STOCKALPERSCHLOSS & WALLISER RACLETTE (VS)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "sbb", label: "BRIG BAHNHOF (SBB / BLS / MGB GLACIER EXPRESS)" },
        { x: 1640, mode: "bus", label: "POSTAUTO SIMPLONPASS & LOCAL BUS BRIG" }
      ],
      props: [{ type: "sbb_clock", x: 680 }, { type: "flag", x: 1940 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },

    // ==================== 111..131: 21 NEW MAJOR WORLD CITIES & INT'L AIRPORTS (ALL 25 COUNTRIES!) ====================
    {
      id: 111, city: "ROME", country: "IT", isIntlAirport: true, hasEuroRail: true,
      name: "ROME — COLOSSEUM, ROMA TERMINI & FIUMICINO (FCO)", shortName: "ROME (FCO)",
      subtitle: "🇮🇹 Italy • Leonardo da Vinci Airport (FCO) & Frecciarossa High-Speed to Milan!",
      width: 2350, theme: "global_metro", cityLandmark: "colosseum", kmPos: [310, 680], localTram: true, localBus: true,
      skyTop: "#1e3a8a", skyBottom: "#fde68a", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "TRATTORIA DEL COLOSSEO (ROMA)", awning: "#15803d" }],
      transitStops: [
        { x: 380, mode: "flight", label: "ROME FIUMICINO INT'L AIRPORT (FCO)" },
        { x: 1720, mode: "euro_rail", label: "ROMA TERMINI (FRECCIAROSSA 1000)" }
      ],
      props: [{ type: "fountain", x: 700 }, { type: "flag", x: 1440 }],
      initialWeapons: [{ type: "crate", x: 860, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 112, city: "MILAN", country: "IT", isIntlAirport: true, hasEuroRail: true,
      name: "MILAN — DUOMO, MILANO CENTRALE & MALPENSA (MXP)", shortName: "MILAN (MXP)",
      subtitle: "🇮🇹 Italy • Malpensa Airport (MXP), EuroCity to Zürich/Lugano & Frecciarossa to Rome!",
      width: 2350, theme: "global_metro", cityLandmark: "duomo", kmPos: [70, 260], localTram: true, localBus: true,
      hasStreetTram: true, tramColor: "#f59e0b", tramLabel: "1 DUOMO",
      skyTop: "#1e3a8a", skyBottom: "#bae6fd", groundTop: "#d6ccc2", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "GALLERIA VITTORIO EMANUELE (MILANO)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "flight", label: "MILAN MALPENSA INT'L (MXP)" },
        { x: 1720, mode: "euro_rail", label: "MILANO CENTRALE (EC / FRECCIAROSSA)" }
      ],
      props: [{ type: "clock", x: 700 }, { type: "flag", x: 1440 }],
      initialWeapons: [{ type: "toblerone", x: 860, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 113, city: "BERLIN", country: "DE", isIntlAirport: true, hasEuroRail: true,
      name: "BERLIN — BRANDENBURG GATE, BERLIN HBF & BER AIRPORT", shortName: "BERLIN (BER)",
      subtitle: "🇩🇪 Germany • Berlin Brandenburg (BER) & DB ICE Sprinter to Munich / Amsterdam / Vienna!",
      width: 2350, theme: "global_metro", cityLandmark: "brandenburg", kmPos: [420, -680], localTram: true, localBus: true,
      hasStreetTram: true, tramColor: "#facc15", tramLabel: "M10 HBF",
      skyTop: "#1e293b", skyBottom: "#93c5fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "UNTER DEN LINDEN CURRYWURST & GYM", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "flight", label: "BERLIN BRANDENBURG AIRPORT (BER)" },
        { x: 1720, mode: "euro_rail", label: "BERLIN HAUPTBAHNHOF (DB ICE)" }
      ],
      props: [{ type: "lantern", x: 700 }, { type: "flag", x: 1440 }],
      initialWeapons: [{ type: "crate", x: 860, z: 585 }], gangTypes: ["biker", "suit"]
    },
    {
      id: 114, city: "MADRID", country: "ES", isIntlAirport: true, hasEuroRail: true,
      name: "MADRID — PLAZA MAYOR, ATOCHA AVE & BARAJAS (MAD)", shortName: "MADRID (MAD)",
      subtitle: "🇪🇸 Spain • Madrid-Barajas (MAD) & Renfe AVE 310 km/h to Barcelona & Lisbon!",
      width: 2350, theme: "global_metro", cityLandmark: "sagrada", kmPos: [-1120, 740], localBus: true,
      skyTop: "#991b1b", skyBottom: "#fde047", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "MERCADO DE SAN MIGUEL TAPAS (MADRID)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "flight", label: "MADRID-BARAJAS INT'L AIRPORT (MAD)" },
        { x: 1720, mode: "euro_rail", label: "MADRID PUERTA DE ATOCHA (AVE)" }
      ],
      props: [{ type: "fountain", x: 700 }, { type: "flag", x: 1440 }],
      initialWeapons: [{ type: "cowbell", x: 860, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 115, city: "BARCELONA", country: "ES", isIntlAirport: true, hasEuroRail: true, hasSwimmableLake: true, waterZStart: 540,
      name: "BARCELONA — SAGRADA FAMÍLIA, BARCELONETA & EL PRAT (BCN)", shortName: "BARCELONA (BCN)",
      subtitle: "🇪🇸 Spain • El Prat (BCN), Renfe AVE to Madrid & TGV to Paris • Swimmable Mediterranean!",
      width: 2600, theme: "global_metro", cityLandmark: "sagrada", kmPos: [-640, 620], localTram: true, localBus: true,
      skyTop: "#0284c7", skyBottom: "#fde68a", groundTop: "#e2e8f0", groundBottom: "#cbd5e1", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "LA BOQUERIA PAELLA & BARCELONETA", awning: "#ea580c" }],
      transitStops: [
        { x: 380, mode: "flight", label: "BARCELONA EL PRAT INT'L (BCN)" },
        { x: 1800, mode: "euro_rail", label: "BARCELONA SANTS (AVE / TGV)" }
      ],
      props: [{ type: "palm", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },
    {
      id: 116, city: "LISBON", country: "PT", isIntlAirport: true, hasEuroRail: true, hasSwimmableLake: true, waterZStart: 540,
      name: "LISBON — ALFAMA TRAM 28, BELÉM TOWER & LIS AIRPORT", shortName: "LISBON (LIS)",
      subtitle: "🇵🇹 Portugal • Humberto Delgado (LIS), Iconic Yellow Tram 28 & Tagus River Ferry!",
      width: 2600, theme: "global_metro", cityLandmark: "belem", kmPos: [-1640, 860], localTram: true, localBus: true, localShip: true,
      hasStreetTram: true, tramColor: "#facc15", tramLabel: "28 ALFAMA",
      skyTop: "#0369a1", skyBottom: "#fef08a", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "PASTÉIS DE BELÉM & FADO HALL (LISBOA)", awning: "#15803d" }],
      transitStops: [
        { x: 380, mode: "flight", label: "LISBON HUMBERTO DELGADO AIRPORT (LIS)" },
        { x: 1800, mode: "euro_rail", label: "LISBOA ORIENTE (CP ALFA PENDULAR)" }
      ],
      props: [{ type: "palm", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "crate", x: 840, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 117, city: "OSLO", country: "NO", isIntlAirport: true, hasEuroRail: true, hasSwimmableLake: true, waterZStart: 540,
      name: "OSLO — OPERA HOUSE, OSLOFJORD FERRY & GARDERMOEN (OSL)", shortName: "OSLO (OSL)",
      subtitle: "🇳🇴 Norway • Oslo Gardermoen (OSL), Flytoget Rail & Oslofjord Electric Ferry!",
      width: 2600, theme: "global_metro", cityLandmark: "nordic_opera", kmPos: [190, -1380], localTram: true, localBus: true, localShip: true,
      skyTop: "#0f172a", skyBottom: "#7dd3fc", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "AKER BRYGGE FJORD SALMON HALL (OSLO)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "flight", label: "OSLO GARDERMOEN INT'L (OSL)" },
        { x: 1800, mode: "euro_rail", label: "OSLO S (VY RAIL TO STOCKHOLM)" }
      ],
      props: [{ type: "pine", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },
    {
      id: 118, city: "STOCKHOLM", country: "SE", isIntlAirport: true, hasEuroRail: true, hasSwimmableLake: true, waterZStart: 540,
      name: "STOCKHOLM — GAMLA STAN, ARCHIPELAGO & ARLANDA (ARN)", shortName: "STOCKHOLM (ARN)",
      subtitle: "🇸🇪 Sweden • Stockholm Arlanda (ARN), SJ X2000 to Oslo/Copenhagen & Archipelago Ferry!",
      width: 2600, theme: "global_metro", cityLandmark: "nordic_opera", kmPos: [620, -1360], localTram: true, localBus: true, localShip: true,
      skyTop: "#1e3a8a", skyBottom: "#fde047", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "GAMLA STAN FIKA & NOBEL HALL (STOCKHOLM)", awning: "#0284c7" }],
      transitStops: [
        { x: 380, mode: "flight", label: "STOCKHOLM ARLANDA INT'L (ARN)" },
        { x: 1800, mode: "euro_rail", label: "STOCKHOLM CENTRAL (SJ X2000)" }
      ],
      props: [{ type: "pine", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "crate", x: 840, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },
    {
      id: 119, city: "COPENHAGEN", country: "DK", isIntlAirport: true, hasEuroRail: true, hasSwimmableLake: true, waterZStart: 540,
      name: "COPENHAGEN — NYHAVN HARBOUR, ØRESUND & KASTRUP (CPH)", shortName: "COPENHAGEN (CPH)",
      subtitle: "🇩🇰 Denmark • Copenhagen Airport (CPH), Øresund Rail to Sweden & Nyhavn Harbour Bus!",
      width: 2600, theme: "global_metro", cityLandmark: "nordic_opera", kmPos: [280, -960], localBus: true, localShip: true,
      skyTop: "#1e3a8a", skyBottom: "#bae6fd", groundTop: "#d6ccc2", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "NYHAVN SMØRREBRØD & BAKERY (KØBENHAVN)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "flight", label: "COPENHAGEN KASTRUP INT'L (CPH)" },
        { x: 1800, mode: "euro_rail", label: "KØBENHAVN H (ØRESUND / DSB RAIL)" }
      ],
      props: [{ type: "lantern", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 120, city: "REYKJAVÍK", country: "IS", isIntlAirport: true, hasSwimmableLake: true, waterZStart: 540,
      name: "REYKJAVÍK — HALLGRÍMSKIRKJA, AURORA & KEFLAVÍK (KEF)", shortName: "REYKJAVÍK (KEF)",
      subtitle: "🇮🇸 Iceland • Keflavík Int'l (KEF), Northern Lights & Swimmable Geothermal Lagoon!",
      width: 2600, theme: "global_metro", cityLandmark: "aurora", kmPos: [-2100, -1950], localBus: true,
      skyTop: "#052e16", skyBottom: "#22d3ee", groundTop: "#cbd5e1", groundBottom: "#64748b", music: "alps",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "BLUE LAGOON & REYKJAVÍK HARBOUR CAFÉ", awning: "#0284c7" }],
      transitStops: [
        { x: 400, mode: "flight", label: "KEFLAVÍK INT'L AIRPORT (KEF • ICELANDAIR)" }
      ],
      props: [{ type: "flag", x: 1480 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 520 }], gangTypes: ["skier", "wolf"], waterEnemyCount: 2
    },
    {
      id: 121, city: "DUBLIN", country: "IE", isIntlAirport: true,
      name: "DUBLIN — TEMPLE BAR, SILICON DOCKS & DUB AIRPORT", shortName: "DUBLIN (DUB)",
      subtitle: "🇮🇪 Ireland • Dublin Airport (DUB • Aer Lingus), Luas Tram & European Tech Docks!",
      width: 2350, theme: "global_metro", cityLandmark: "dublin_spire", kmPos: [-1120, -680], localTram: true, localBus: true,
      hasStreetTram: true, tramColor: "#16a34a", tramLabel: "LUAS RED",
      skyTop: "#065f46", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "TEMPLE BAR & SILICON DOCKS PUB (DUBLIN)", awning: "#15803d" }],
      transitStops: [
        { x: 400, mode: "flight", label: "DUBLIN INT'L AIRPORT (DUB • AER LINGUS)" }
      ],
      props: [{ type: "lantern", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "crate", x: 860, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 122, city: "HELSINKI", country: "FI", isIntlAirport: true, hasSwimmableLake: true, waterZStart: 540,
      name: "HELSINKI — CATHEDRAL, SUOMENLINNA FERRY & HEL AIRPORT", shortName: "HELSINKI (HEL)",
      subtitle: "🇫🇮 Finland • Helsinki-Vantaa (HEL • Finnair), Green Tram & Baltic Sauna Harbour!",
      width: 2600, theme: "global_metro", cityLandmark: "nordic_opera", kmPos: [1080, -1420], localTram: true, localBus: true, localShip: true,
      hasStreetTram: true, tramColor: "#15803d", tramLabel: "4 KAUPPATORI",
      skyTop: "#1e3a8a", skyBottom: "#e0f2fe", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "KAUPPATORI SALMON & SAUNA PAVILION (HELSINKI)", awning: "#0284c7" }],
      transitStops: [
        { x: 400, mode: "flight", label: "HELSINKI-VANTAA INT'L (HEL • FINNAIR)" }
      ],
      props: [{ type: "pine", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 520 }], gangTypes: ["suit", "punk"], waterEnemyCount: 2
    },
    {
      id: 123, city: "VIENNA", country: "AT", isIntlAirport: true, hasEuroRail: true,
      name: "VIENNA — STEPHANSDOM, SCHÖNBRUNN & WIEN FLUGHAFEN (VIE)", shortName: "VIENNA (VIE)",
      subtitle: "🇦🇹 Austria • Wien-Schwechat (VIE • Austrian) & ÖBB Railjet Direct to Zürich / Munich!",
      width: 2350, theme: "global_metro", cityLandmark: "vienna_palace", kmPos: [610, -110], localTram: true, localBus: true,
      hasStreetTram: true, tramColor: "#dc2626", tramLabel: "1 RINGSTRASSE",
      skyTop: "#7f1d1d", skyBottom: "#fde68a", groundTop: "#e2e8f0", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "CAFÉ CENTRAL SACHERTORTE & WALZER (WIEN)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "flight", label: "VIENNA INT'L AIRPORT (VIE • AUSTRIAN)" },
        { x: 1720, mode: "euro_rail", label: "WIEN HAUPTBAHNHOF (ÖBB RAILJET TO ZÜRICH)" }
      ],
      props: [{ type: "clock", x: 700 }, { type: "flag", x: 1440 }],
      initialWeapons: [{ type: "toblerone", x: 860, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 124, city: "BEIJING", country: "CN", region: "APAC", isIntlAirport: true,
      name: "BEIJING — FORBIDDEN CITY, GREAT WALL & CAPITAL INT'L (PEK)", shortName: "BEIJING (PEK)",
      subtitle: "🇨🇳 China • Beijing Capital / Daxing (PEK/PKX) • Imperial Wushu & Roast Duck!",
      width: 2350, theme: "global_metro", cityLandmark: "forbidden_city", kmPos: [8200, -450], localBus: true,
      skyTop: "#7f1d1d", skyBottom: "#fde047", groundTop: "#d6ccc2", groundBottom: "#a8a29e", music: "boss",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "WANGFUJING PEKING DUCK & WUSHU HALL", awning: "#dc2626" }],
      transitStops: [
        { x: 400, mode: "flight", label: "BEIJING CAPITAL INT'L AIRPORT (PEK)" }
      ],
      props: [{ type: "lantern", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "crate", x: 860, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 125, city: "HONG KONG", country: "HK", region: "APAC", isIntlAirport: true, hasSwimmableLake: true, waterZStart: 540,
      name: "HONG KONG — VICTORIA HARBOUR, STAR FERRY & HKG AIRPORT", shortName: "HONG KONG (HKG)",
      subtitle: "🇭🇰 Hong Kong (China) • Chek Lap Kok (HKG • Cathay Pacific), Ding Ding Tram & Star Ferry!",
      width: 2650, theme: "global_metro", cityLandmark: "hk_victoria", kmPos: [9400, 680], localTram: true, localBus: true, localShip: true,
      hasStreetTram: true, tramColor: "#15803d", tramLabel: "DING DING CENTRAL",
      skyTop: "#1e1b4b", skyBottom: "#fb7185", groundTop: "#94a3b8", groundBottom: "#475569", music: "boss",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "CENTRAL DIM SUM & WING CHUN DOJO (HK)", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "flight", label: "HONG KONG INT'L AIRPORT (HKG • CATHAY)" }
      ],
      props: [{ type: "lantern", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "crate", x: 840, z: 520 }], gangTypes: ["biker", "punk"], waterEnemyCount: 2
    },
    {
      id: 126, city: "AUCKLAND", country: "NZ", region: "APAC", isIntlAirport: true, hasSwimmableLake: true, waterZStart: 540,
      name: "AUCKLAND — SKY TOWER, WAITEMATĀ HARBOUR & AKL AIRPORT", shortName: "AUCKLAND (AKL)",
      subtitle: "🇳🇿 New Zealand • Auckland Int'l (AKL • Air New Zealand) & Swimmable Harbour Ferry!",
      width: 2600, theme: "global_metro", cityLandmark: "sky_tower", kmPos: [18400, 4800], localBus: true, localShip: true,
      skyTop: "#0369a1", skyBottom: "#bae6fd", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "VIADUCT HARBOUR FLAT WHITE & HAKA HALL (NZ)", awning: "#0f172a" }],
      transitStops: [
        { x: 400, mode: "flight", label: "AUCKLAND INT'L AIRPORT (AKL • AIR NZ)" }
      ],
      props: [{ type: "palm", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 127, city: "AMSTERDAM", country: "NL", isIntlAirport: true, hasEuroRail: true, hasSwimmableLake: true, isRiver: true, waterZStart: 540,
      name: "AMSTERDAM — CANAL RING, CENTRAAL & SCHIPHOL (AMS)", shortName: "AMSTERDAM (AMS)",
      subtitle: "🇳🇱 Netherlands • Schiphol (AMS • KLM), Eurostar/ICE to Brussels/Paris/Berlin & Canal Boats!",
      width: 2600, theme: "global_metro", cityLandmark: "amsterdam_canals", kmPos: [-280, -610], localTram: true, localBus: true, localShip: true,
      hasStreetTram: true, tramColor: "#0284c7", tramLabel: "2 CENTRAAL",
      skyTop: "#1e3a8a", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "JORDAAN STROOPWAFEL & CANAL CAFÉ (AMS)", awning: "#ea580c" }],
      transitStops: [
        { x: 380, mode: "flight", label: "AMSTERDAM SCHIPHOL INT'L (AMS • KLM)" },
        { x: 1800, mode: "euro_rail", label: "AMSTERDAM CENTRAAL (EUROSTAR / ICE)" }
      ],
      props: [{ type: "tree", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "crate", x: 840, z: 520 }], gangTypes: ["rowdy", "suit"], waterEnemyCount: 2
    },
    {
      id: 128, city: "LUXEMBOURG", country: "LU", isIntlAirport: true, hasEuroRail: true,
      name: "LUXEMBOURG CITY — BOCK CASEMATES, KIRCHBERG & LUX AIRPORT", shortName: "LUXEMBOURG (LUX)",
      subtitle: "🇱🇺 Luxembourg • Findel Airport (LUX • Luxair), World's First 100% FREE Public Tram & CFL Rail!",
      width: 2350, theme: "global_metro", cityLandmark: "atomium", kmPos: [-210, -260], localTram: true, localBus: true,
      hasStreetTram: true, tramColor: "#0284c7", tramLabel: "T1 FREE TRAM",
      skyTop: "#0284c7", skyBottom: "#e0f2fe", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "PLACE D'ARMES & KIRCHBERG VAULT (LUX)", awning: "#0284c7" }],
      transitStops: [
        { x: 380, mode: "flight", label: "LUXEMBOURG FINDEL AIRPORT (LUX • LUXAIR)" },
        { x: 1720, mode: "euro_rail", label: "GARE DE LUXEMBOURG (CFL / TGV)" }
      ],
      props: [{ type: "clock", x: 700 }, { type: "flag", x: 1440 }],
      initialWeapons: [{ type: "toblerone", x: 860, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 129, city: "BRUSSELS", country: "BE", isIntlAirport: true, hasEuroRail: true,
      name: "BRUSSELS — GRAND-PLACE, ATOMIUM & ZAVENTEM (BRU)", shortName: "BRUSSELS (BRU)",
      subtitle: "🇧🇪 Belgium • Brussels Airport (BRU), Eurostar Midi to Paris/London/Amsterdam & STIB Tram!",
      width: 2350, theme: "global_metro", cityLandmark: "atomium", kmPos: [-320, -450], localTram: true, localBus: true,
      hasStreetTram: true, tramColor: "#facc15", tramLabel: "92 LOUISE",
      skyTop: "#1e293b", skyBottom: "#fde68a", groundTop: "#d6ccc2", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "GRAND-PLACE BELGIAN WAFFLE & CHOCOLAT", awning: "#ca8a04" }],
      transitStops: [
        { x: 380, mode: "flight", label: "BRUSSELS ZAVENTEM INT'L (BRU)" },
        { x: 1720, mode: "euro_rail", label: "BRUXELLES-MIDI (EUROSTAR / ICE)" }
      ],
      props: [{ type: "fountain", x: 700 }, { type: "flag", x: 1440 }],
      initialWeapons: [{ type: "crate", x: 860, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 130, city: "DUBAI", country: "AE", region: "APAC", isIntlAirport: true, hasSwimmableLake: true, waterZStart: 540,
      name: "DUBAI — BURJ KHALIFA, MARINA & EMIRATES HUB (DXB)", shortName: "DUBAI (DXB)",
      subtitle: "🇦🇪 UAE • Dubai Int'l (DXB • Emirates A380 Hub), World's Tallest Tower & Marina Beach!",
      width: 2650, theme: "global_metro", cityLandmark: "burj_khalifa", kmPos: [4700, 1950], localTram: true, localBus: true,
      hasStreetTram: true, tramColor: "#dc2626", tramLabel: "DUBAI METRO",
      skyTop: "#0f172a", skyBottom: "#fbbf24", groundTop: "#fde68a", groundBottom: "#d97706", music: "boss",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "DOWNTOWN DUBAI GOLD SOUK & DATES PAVILION", awning: "#ca8a04" }],
      transitStops: [
        { x: 400, mode: "flight", label: "DUBAI INT'L AIRPORT (DXB • EMIRATES)" }
      ],
      props: [{ type: "palm", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 520 }], gangTypes: ["biker", "suit"], waterEnemyCount: 2
    },
    {
      id: 131, city: "NEW YORK", country: "US", isIntlAirport: true, isUnitedHub: true,
      name: "NEW YORK CITY — MANHATTAN, TIMES SQUARE & JFK AIRPORT", shortName: "NEW YORK (JFK)",
      subtitle: "🇺🇸 United States • JFK Int'l Hub • Direct Flights to SFO, Europe, Asia & Canada!",
      width: 2450, theme: "global_metro", cityLandmark: "nyc_skyline", kmPos: [-6300, 120], localBus: true,
      skyTop: "#0f172a", skyBottom: "#f97316", groundTop: "#64748b", groundBottom: "#334155", music: "boss",
      doors: [{ x: 1060, shopId: "world_metro_bistro", label: "MIDTOWN DELI, WALL ST. & NY PIZZA", awning: "#dc2626" }],
      transitStops: [
        { x: 400, mode: "united", label: "NEW YORK JFK INT'L AIRPORT (JFK)" }
      ],
      props: [{ type: "lantern", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "crate", x: 860, z: 585 }], gangTypes: ["biker", "punk"]
    },

    // ==================== 132..139: 8 NEW SF BAY AREA & SILICON VALLEY HUB ZONES (ZÜRICH-LEVEL DEPTH!) ====================
    {
      id: 132, city: "USA", country: "US", hasBart: true, localTram: true, localBus: true, localShip: true,
      name: "SAN FRANCISCO — PRESIDIO, FORT POINT & GOLDEN GATE SOUTH", shortName: "SF GOLDEN GATE",
      subtitle: "🌉 Walk/Drive NORTH Across the Real Golden Gate Bridge to Marin & Sausalito! • East -> SF Downtown & I-80 Bay Bridge!",
      width: 2700, theme: "sf_golden_gate", kmPos: [-9202, 286], walkLeft: 149, walkRight: 134,
      hasStreetTram: true, tramColor: "#b91c1c", tramLabel: "CABLE CAR",
      skyTop: "#0284c7", skyBottom: "#fed7aa", groundTop: "#d6ccc2", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "sv_sf_ferry_bldg", label: "SF PRESIDIO & GOLDEN GATE MARKET", awning: "#ea580c" }],
      transitStops: [
        { x: 380, mode: "bart", label: "PRESIDIO / EMBARCADERO BART & CABLE CAR" },
        { x: 1860, mode: "ship", label: "SF GOLDEN GATE FERRY (TO SAUSALITO / OAKLAND)" }
      ],
      props: [{ type: "palm", x: 680 }, { type: "flag", x: 1460 }],
      initialWeapons: [{ type: "crate", x: 820, z: 520 }], gangTypes: ["biker", "suit"]
    },
    {
      id: 133, city: "USA", country: "US", hasBart: true, localTram: true, localBus: true,
      name: "SF MISSION & DOGPATCH — FRONTIER AI LABS (CEREBRAL VALLEY)", shortName: "SF FRONTIER AI LABS",
      subtitle: "🧠 Stage 1/4: Protect 100K-GPU Frontier AI Weights! • Walk Left -> Golden Gate • Walk Right -> SoMa Startups!",
      width: 2450, theme: "sf_ai_labs", kmPos: [-9201, 290], walkLeft: 132, walkRight: 134,
      skyTop: "#090d16", skyBottom: "#0284c7", groundTop: "#64748b", groundBottom: "#334155", music: "boss",
      doors: [{ x: 1100, shopId: "sv_frontier_ai", label: "🧠 CEREBRAL VALLEY FRONTIER AI LAB HQ", awning: "#38bdf8" }],
      transitStops: [
        { x: 380, mode: "bart", label: "16TH ST MISSION BART & MUNI METRO" },
        { x: 1780, mode: "taxi", label: "WAYMO ROBOTAXI PICKUP" }
      ],
      props: [{ type: "lantern", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["suit", "punk", "robodog"]
    },
    {
      id: 134, city: "USA", country: "US", hasCaltrain: true, hasBart: true, localTram: true, localBus: true,
      name: "SF SOMA & SOUTH PARK — STARTUP INCUBATOR & DEMO DAY", shortName: "SOMA STARTUPS / YC",
      subtitle: "🚀 Stage 2/4: Pitch at Demo Day (+$600 Seed Round)! • Walk Left -> AI Labs • Walk Right -> Palo Alto!",
      width: 2450, theme: "sf_soma", kmPos: [-9200, 292], walkLeft: 133, walkRight: 136,
      skyTop: "#1e1b4b", skyBottom: "#fb923c", groundTop: "#cbd5e1", groundBottom: "#64748b", music: "street",
      doors: [{ x: 1100, shopId: "sv_yc_incubator", label: "🚀 SOUTH PARK INCUBATOR & DEMO DAY", awning: "#ea580c" }],
      transitStops: [
        { x: 380, mode: "caltrain", label: "SF 4TH & KING CALTRAIN (TO PALO ALTO / SJ)" },
        { x: 1780, mode: "taxi", label: "WAYMO AUTONOMOUS ZONE" }
      ],
      props: [{ type: "tree", x: 700 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "crate", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 135, city: "USA", country: "US", hasCaltrain: true, localBus: true,
      name: "MENLO PARK — SAND HILL ROAD & a16z VENTURE ROW", shortName: "a16z / SAND HILL RD",
      subtitle: "💎 Stage 3/4: Pitch a16z Series A (+$1,200) & Angel Invest! • Walk Left -> Palo Alto • Walk Right -> Big Tech!",
      width: 2450, theme: "sv_sandhill", kmPos: [-9199, 326], walkLeft: 136, walkRight: 137,
      skyTop: "#1e1b4b", skyBottom: "#fde047", groundTop: "#d6ccc2", groundBottom: "#78716c", music: "street",
      doors: [{ x: 1120, shopId: "sv_a16z_vc", label: "💎 a16z • SAND HILL ROAD VENTURE & ANGEL SALON", awning: "#ca8a04" }],
      transitStops: [
        { x: 380, mode: "caltrain", label: "MENLO PARK CALTRAIN (ELECTRIC KISS)" },
        { x: 1780, mode: "taxi", label: "SAND HILL WAYMO & EXEC SHUTTLE" }
      ],
      props: [{ type: "pine", x: 680 }, { type: "palm", x: 1460 }, { type: "flag", x: 1960 }],
      initialWeapons: [{ type: "toblerone", x: 840, z: 585 }], gangTypes: ["suit", "punk", "moto_captain"]
    },
    {
      id: 136, city: "USA", country: "US", hasCaltrain: true, localBus: true,
      name: "PALO ALTO — UNIVERSITY AVE & STANFORD HOOVER TOWER", shortName: "PALO ALTO / STANFORD",
      subtitle: "🎓 Birthplace of Silicon Valley! • Walk Left -> SoMa Startups • Walk Right -> a16z Sand Hill Rd • Caltrain!",
      width: 2400, theme: "sv_palo_alto", kmPos: [-9199, 330], walkLeft: 134, walkRight: 135,
      skyTop: "#0369a1", skyBottom: "#fef08a", groundTop: "#e7e5e4", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1080, shopId: "sv_sf_ferry_bldg", label: "COUPA CAFÉ & STANFORD FOUNDERS HALL", awning: "#b91c1c" }],
      transitStops: [
        { x: 380, mode: "caltrain", label: "PALO ALTO CALTRAIN & MARGUERITE BUS" },
        { x: 1760, mode: "bus", label: "STANFORD RESEARCH PARK SHUTTLE" }
      ],
      props: [{ type: "palm", x: 680 }, { type: "tree", x: 1440 }, { type: "flag", x: 1920 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 585 }], gangTypes: ["rowdy", "suit"]
    },
    {
      id: 137, city: "USA", country: "US", hasCaltrain: true, localTram: true, localBus: true,
      name: "MOUNTAIN VIEW — GOOGLEPLEX, GRADIENT CANOPY & BAY VIEW", shortName: "GOOGLE • MTN VIEW",
      subtitle: "💻 Googleplex Bldg 43, Gradient Canopy Dragonscale Roof & Bay View Campus! • Walk Left -> Meta/a16z • Right -> Apple Park!",
      width: 2450, theme: "sv_bigtech", kmPos: [-9198, 338], walkLeft: 135, walkRight: 23,
      hasStreetTram: true, tramColor: "#0284c7", tramLabel: "VTA ORANGE",
      skyTop: "#0284c7", skyBottom: "#bbf7d0", groundTop: "#e2e8f0", groundBottom: "#94a3b8", music: "street",
      doors: [
        { x: 1100, shopId: "sv_bigtech_campus", label: "💻 GOOGLEPLEX MICRO-KITCHEN & CLOUD TPU LAB", awning: "#16a34a" },
        { x: 1100, shopId: "sv_google_visitor", label: "⚪ GRADIENT CANOPY • GOOGLE VISITOR EXPERIENCE", awning: "#2563eb" }
      ],
      transitStops: [
        { x: 380, mode: "caltrain", label: "MOUNTAIN VIEW CALTRAIN & VTA LIGHT RAIL" },
        { x: 1780, mode: "bus", label: "SHORELINE G-BUS & WAYMO HUB" }
      ],
      props: [{ type: "palm", x: 680 }, { type: "tree", x: 1460 }, { type: "flag", x: 1960 }],
      initialWeapons: [{ type: "crate", x: 840, z: 585 }], gangTypes: ["suit", "robodog", "punk"]
    },
    {
      id: 138, city: "USA", country: "US", hasCaltrain: true, localTram: true, localBus: true,
      name: "SANTA CLARA — NVIDIA ENDEAVOR & VOYAGER HQ", shortName: "NVIDIA HQ SANTA CLARA",
      subtitle: "⚡ NVIDIA Endeavor & Voyager Geodesic Campuses + Exascale GPU Vault! • Walk Left -> Apple Park • Right -> Tesla / San Jose!",
      width: 2500, theme: "sv_gpu_forge", kmPos: [-9197, 349], walkLeft: 23, walkRight: 139,
      skyTop: "#052e16", skyBottom: "#22c55e", groundTop: "#334155", groundBottom: "#0f172a", music: "boss",
      doors: [{ x: 1140, shopId: "sv_gpu_forge", label: "⚡ NVIDIA ENDEAVOR & EXASCALE GPU VAULT", awning: "#16a34a" }],
      transitStops: [
        { x: 380, mode: "caltrain", label: "SANTA CLARA CALTRAIN & VTA LIGHT RAIL" },
        { x: 1820, mode: "taxi", label: "WAYMO & SJC AIRPORT SHUTTLE" }
      ],
      props: [{ type: "palm", x: 680 }, { type: "flag", x: 1540 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 585 }], gangTypes: ["punk", "robodog", "moto_captain"]
    },
    {
      id: 139, city: "USA", country: "US", isIntlAirport: true, hasCaltrain: true, hasBart: true, localTram: true, localBus: true,
      name: "SAN JOSE DIRIDON — SILICON VALLEY TRANSIT HUB & SJC AIRPORT", shortName: "SAN JOSE (SJC)",
      subtitle: "✈️ Mineta San Jose Int'l (SJC) • Caltrain, BART & VTA Light Rail! • Walk Left -> Santa Clara GPU Forge!",
      width: 2400, theme: "silicon_valley", kmPos: [-9196, 354], walkLeft: 138,
      hasStreetTram: true, tramColor: "#0284c7", tramLabel: "VTA BLUE",
      skyTop: "#1e3a8a", skyBottom: "#7dd3fc", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1080, shopId: "duty_free", label: "SAN JOSE DIRIDON & SJC TERMINAL", awning: "#0284c7" }],
      transitStops: [
        { x: 380, mode: "caltrain", label: "SAN JOSE DIRIDON (CALTRAIN / BART / VTA)" },
        { x: 1740, mode: "flight", label: "SAN JOSE MINETA INT'L AIRPORT (SJC)" }
      ],
      props: [{ type: "palm", x: 680 }, { type: "flag", x: 1460 }],
      initialWeapons: [{ type: "crate", x: 840, z: 585 }], gangTypes: ["suit", "punk"]
    },
    {
      id: 140, city: "THUN", canton: "BE", country: "CH", isSBBHub: true, isTankBattleZone: true, tankDepotX: 460, noCantonPost: true,
      name: "THUN BATTLE CITY TANK ARENA (BE)",
      nameI18n: {
        en: "THUN BATTLE CITY TANK ARENA (BE)",
        de: "THUN PANZERSCHLACHT-ARENA (BE)",
        zh: "坦克大战 • 图恩红砖装甲要塞 (BE)"
      },
      shortName: "🛡️ TANK BATTLE ARENA",
      shortNameI18n: {
        en: "🛡️ TANK BATTLE ARENA",
        de: "🛡️ PANZERSCHLACHT-ARENA",
        zh: "🛡️ 坦克大战 • 装甲要塞"
      },
      subtitle: "🛡️ TANK BATTLE! Board Free Battle Tank [E/F] or Roll ► • Blast Red Brick Walls & 12 Enemy Tanks • Protect Eagle HQ!",
      subtitleI18n: {
        en: "🛡️ TANK BATTLE! Board Free Battle Tank [E/F] or Roll ► • Blast Red Brick Walls & 12 Enemy Tanks • Protect Eagle HQ!",
        de: "🛡️ PANZERSCHLACHT! Gratis-Panzer besteigen [E/F] oder vorrollen ► • Ziegelmauern & 12 Feindpanzer sprengen!",
        zh: "🛡️ 坦克大战！按 [E/F] 或向右越线免费驾驶重型坦克 • 轰碎红砖掩体、全歼12辆敌军坦克 • 守卫金鹰基地！"
      },
      width: 3600, theme: "tank_battle", kmPos: [-68, 56], walkLeft: 77, localBus: true,
      skyTop: "#090d16", skyBottom: "#1e293b", groundTop: "#27272a", groundBottom: "#18181b", music: "boss",
      doors: [],
      transitStops: [
        { x: 190, mode: "sbb", label: "THUN ARMOR RAIL SPUR (SBB)" },
        { x: 340, mode: "rega", label: "🚁 REGA TANK ARENA HELIPAD" }
      ],
      props: [{ type: "flag", x: 520 }],
      initialWeapons: [],
      gangTypes: ["terrorist_tank"]
    },
    {
      id: 141, city: "ZÜRICH", canton: "ZH", country: "CH", isSBBHub: true, isZHSBahn: true, localTram: true, isZombieLawnZone: true, noCantonPost: true,
      name: "ZÜRICH BOTANICAL LAWN DEFENSE (ZH)",
      nameI18n: {
        en: "ZÜRICH BOTANICAL LAWN DEFENSE (ZH)",
        de: "ZÜRICH BOTANISCHER GARTEN VS. ZOMBIES (ZH)",
        zh: "植物大战僵尸 • 苏黎世植物园草坪保卫战 (ZH)"
      },
      shortName: "🌻 BOTANICAL LAWN DEFENSE",
      shortNameI18n: {
        en: "🌻 BOTANICAL LAWN DEFENSE",
        de: "🌻 GARTEN-VERTEIDIGUNG",
        zh: "🌻 植物大战僵尸 • 植物园"
      },
      subtitle: "🌻 LAWN DEFENSE VS. ZOMBIES! Fight 18 Zombies • Collect ☀️ Sun Orbs • Plant Peashooters, Frost Peas & Wall-Nuts [E]!",
      subtitleI18n: {
        en: "🌻 LAWN DEFENSE VS. ZOMBIES! Fight 18 Zombies • Collect ☀️ Sun Orbs • Plant Peashooters, Frost Peas & Wall-Nuts [E]!",
        de: "🌻 GARTEN VS. ZOMBIES! 18 Zombies stoppen • ☀️ Sonnen sammeln • Erbsenkanonen, Eis-Erbsen & Walnüsse pflanzen [E]!",
        zh: "🌻 植物大战僵尸！迎战18只草坪僵尸 • 收集 ☀️ 阳光能量 • 按 [E] 种植豌豆射手、寒冰射手与坚果墙！"
      },
      width: 3200, theme: "zombie_lawn", kmPos: [5, -1], walkLeft: 29, localBus: true,
      skyTop: "#0369a1", skyBottom: "#86efac", groundTop: "#22c55e", groundBottom: "#15803d", music: "boss",
      doors: [],
      transitStops: [
        { x: 145, mode: "tram", label: "VBZ TRAM 6 BOTANICAL LAWN" },
        { x: 295, mode: "sbb", label: "ZÜRICH LAWN SBB / 🚁 REGA" }
      ],
      props: [{ type: "flag", x: 420 }],
      initialWeapons: [{ type: "bat", x: 640, z: 545 }],
      gangTypes: ["zombie"]
    },
    {
      id: 142, city: "USA", country: "US", localBus: true, hasSwimmableLake: true, waterZStart: 540,
      name: "HALF MOON BAY — MAVERICKS SURF COAST & PILLAR POINT (CA-1)",
      nameI18n: {
        en: "HALF MOON BAY — MAVERICKS SURF COAST (CA-1)",
        de: "HALF MOON BAY — MAVERICKS SURFKÜSTE (CA-1)",
        zh: "半月湾 — 太平洋1号公路与马弗里克斯冲浪海岸 (CA-1)"
      },
      shortName: "🌊 HALF MOON BAY (CA-1)",
      shortNameI18n: {
        en: "🌊 HALF MOON BAY (CA-1)",
        de: "🌊 HALF MOON BAY (CA-1)",
        zh: "🌊 半月湾 • 1号公路"
      },
      subtitle: "🌊 Pacific Coast Highway 1 & Mavericks Surf! • Clam Chowder, Pillar Point Pier & CA-92 to Silicon Valley!",
      width: 2450, theme: "hmb_coast", kmPos: [-9216, 316], walkRight: 135,
      skyTop: "#0284c7", skyBottom: "#bae6fd", groundTop: "#fef3c7", groundBottom: "#fde68a", music: "street",
      doors: [{ x: 1020, shopId: "hmb_surf_shack", label: "🦀 MAVERICKS SURF & CLAM CHOWDER SHACK", awning: "#0284c7" }],
      transitStops: [
        { x: 380, mode: "bus", label: "SAMTRANS 117 • PACIFIC COAST HWY 1" },
        { x: 1760, mode: "taxi", label: "WAYMO & CA-92 BAY AREA EXPRESS" }
      ],
      props: [{ type: "palm", x: 660 }, { type: "flag", x: 1520 }],
      initialWeapons: [{ type: "bat", x: 860, z: 560 }],
      gangTypes: ["biker", "biker"]
    },
    {
      id: 143, city: "USA", country: "US", hasBart: true, localBus: true, isHikingZone: true, isMountainZone: true,
      name: "MISSION PEAK — FREMONT TRAILHEAD & 2,517 FT SUMMIT POLE",
      nameI18n: {
        en: "MISSION PEAK — FREMONT TRAILHEAD & 2,517 FT SUMMIT",
        de: "MISSION PEAK — FREMONT WANDERWEG & GIPFEL",
        zh: "使命峰 — 弗里蒙特徒步步道与2,517英尺峰顶铁柱"
      },
      shortName: "🥾 MISSION PEAK HIKE",
      shortNameI18n: {
        en: "🥾 MISSION PEAK HIKE",
        de: "🥾 MISSION PEAK WANDERUNG",
        zh: "🥾 使命峰徒步 (FREMONT)"
      },
      subtitle: "🥾 Classic Bay Area Hike! Spot Hillside Cows & Press [E] at the Iconic 2,517 ft Summit Peep-Hole Pole for a Summit Photo!",
      width: 2500, theme: "mission_peak", kmPos: [-9182, 336], walkLeft: 137,
      skyTop: "#0369a1", skyBottom: "#fef08a", groundTop: "#d6b87c", groundBottom: "#a88b52", music: "alps",
      doors: [{ x: 1020, shopId: "mission_peak_cafe", label: "🌮 FREMONT TRAILHEAD BOBA & TACO TRUCK", awning: "#d97706" }],
      transitStops: [
        { x: 380, mode: "bart", label: "BART WARM SPRINGS / SOUTH FREMONT" },
        { x: 1760, mode: "bus", label: "AC TRANSIT & I-80 LAKE TAHOE SKI BUS" }
      ],
      props: [{ type: "tree", x: 660 }, { type: "flag", x: 1560 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 570 }],
      gangTypes: ["gym_bro", "gym_bro"]
    },
    {
      id: 144, city: "USA", country: "US", isSkiZone: true, isTahoeSkiZone: true, isMountainZone: true, carFree: true,
      name: "LAKE TAHOE SKI RESORT — PALISADES & HEAVENLY (2,700M)",
      nameI18n: {
        en: "LAKE TAHOE SKI RESORT — PALISADES & HEAVENLY",
        de: "LAKE TAHOE SKIGEBIET — PALISADES & HEAVENLY",
        zh: "太浩湖滑雪度假村 — 帕利塞兹与天堂雪场 (2,700M)"
      },
      shortName: "⛷️ LAKE TAHOE SKI",
      shortNameI18n: {
        en: "⛷️ LAKE TAHOE SKI",
        de: "⛷️ LAKE TAHOE SKI",
        zh: "⛷️ 太浩湖滑雪度假村"
      },
      subtitle: "⛷️ Ride Heavenly Gondola & KT-22 Chairlift over Emerald Bay Lake Tahoe! Carve Giant Slalom Gates or Ski Bus back to SF Bay!",
      width: 3400, theme: "alps", kmPos: [-8985, 224],
      skyTop: "#0c4a6e", skyBottom: "#38bdf8", groundTop: "#f8fafc", groundBottom: "#dbeafe", music: "alps",
      doors: [{ x: 680, shopId: "tahoe_lodge", label: "🏔️ PALISADES & HEAVENLY SKI LODGE", awning: "#1d4ed8" }],
      transitStops: [
        { x: 2940, mode: "bus", label: "🚌 BAY AREA SKI BUS (I-80 WEST → SF / SILICON VALLEY)" },
        { x: 3260, mode: "gondola", label: "🚡 HEAVENLY VILLAGE → SF BAY EXPRESS", directTargetZone: 132 }
      ],
      skiRamps: [{ x: 1220, z: 585 }, { x: 1860, z: 615 }, { x: 2580, z: 585 }],
      props: [{ type: "pine", x: 470 }],
      initialWeapons: [{ type: "skipole", x: 860, z: 575 }],
      gangTypes: ["skier", "skier"]
    },
    {
      id: 145, city: "USA", country: "US", hasCaltrain: true, localBus: true,
      name: "MENLO PARK — META / FACEBOOK HQ (1 HACKER WAY & MPK 20/21)",
      nameI18n: {
        en: "MENLO PARK — META / FACEBOOK HQ (1 HACKER WAY)",
        de: "MENLO PARK — META / FACEBOOK HQ (1 HACKER WAY)",
        zh: "门洛帕克 — META / FACEBOOK 总部 (1 HACKER WAY)"
      },
      shortName: "👍 META / FACEBOOK HQ",
      shortNameI18n: {
        en: "👍 META / FACEBOOK HQ",
        de: "👍 META / FACEBOOK HQ",
        zh: "👍 META / FACEBOOK 总部"
      },
      subtitle: "👍 1 Hacker Way Monument, Frank Gehry MPK 20 Rooftop Park & MPK 21 Redwood Bowl! • Menlo Park Tech Campus!",
      width: 2450, theme: "sv_bigtech", kmPos: [-9201, 333], walkLeft: 135, walkRight: 23,
      skyTop: "#0369a1", skyBottom: "#bae6fd", groundTop: "#e2e8f0", groundBottom: "#cbd5e1", music: "street",
      doors: [{ x: 1080, shopId: "meta_mpk_cafe", label: "👍 META HACKER SQUARE & MPK 20 CAFÉ", awning: "#0284c7" }],
      transitStops: [
        { x: 380, mode: "caltrain", label: "MENLO PARK CALTRAIN & META SHUTTLE" },
        { x: 1760, mode: "bus", label: "1 HACKER WAY • DUMBARTON EXPRESS" }
      ],
      props: [{ type: "tree", x: 660 }, { type: "palm", x: 1480 }],
      initialWeapons: [{ type: "crate", x: 860, z: 565 }],
      gangTypes: ["enemy_drone", "enemy_drone"]
    },
    {
      id: 146, city: "USA", country: "US", hasBart: true, localBus: true,
      name: "TESLA HQ — PALO ALTO ENGINEERING & FREMONT GIGAFACTORY",
      nameI18n: {
        en: "TESLA HQ — ENGINEERING & FREMONT GIGAFACTORY",
        de: "TESLA HQ — ENGINEERING & FREMONT GIGAFACTORY",
        zh: "特斯拉全球工程总部 & 弗里蒙特超级工厂 (TESLA HQ)"
      },
      shortName: "⚡ TESLA HQ & FACTORY",
      shortNameI18n: {
        en: "⚡ TESLA HQ & FACTORY",
        de: "⚡ TESLA HQ & FABRIK",
        zh: "⚡ 特斯拉总部 & 超级工厂"
      },
      subtitle: "⚡ Tesla Engineering HQ, Fremont Gigafactory, V4 Supercharger Solar Canopy & Cybertruck Plaza! • Warm Springs BART!",
      width: 2500, theme: "sv_gpu_forge", kmPos: [-9186, 344], walkLeft: 138, walkRight: 143,
      skyTop: "#0f172a", skyBottom: "#fca5a5", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "boss",
      doors: [{ x: 1100, shopId: "tesla_super_diner", label: "⚡ TESLA SUPERCHARGER V4 DINER & LAB", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "bart", label: "BART WARM SPRINGS / TESLA FACTORY" },
        { x: 1780, mode: "bus", label: "TESLA SHUTTLE & I-880 EXPRESS" }
      ],
      props: [{ type: "palm", x: 660 }, { type: "flag", x: 1520 }],
      initialWeapons: [{ type: "skipole", x: 860, z: 565 }],
      gangTypes: ["mech_bot", "mech_bot"]
    },
    {
      id: 147, city: "ZÜRICH", canton: "ZH", country: "CH", isZHSBahn: true, isSBBHub: true,
      name: "ZÜRICH — BAHNHOF ENGE & TESSINERPLATZ (S2/S8/S24 • TRAM 5/7/13)",
      nameI18n: {
        en: "ZÜRICH — BAHNHOF ENGE & TESSINERPLATZ",
        de: "ZÜRICH — BAHNHOF ENGE & TESSINERPLATZ",
        zh: "苏黎世恩格火车站 & 提契诺广场 (BAHNHOF ENGE)"
      },
      shortName: "BHF. ENGE",
      shortNameI18n: {
        en: "BHF. ENGE",
        de: "BHF. ENGE",
        zh: "恩格站 ENGE"
      },
      subtitle: "🏛️ Semicircular 1927 Ticino-Granite Station on Tessinerplatz! • Walk West to Google Hürlimann-Areal (Brandschenkestr. 110)!",
      width: 2300, theme: "zurich", kmPos: [-0.75, 1.55], walkLeft: 148, walkRight: 1,
      hasStreetTram: true, tramColor: "#005bbb", tramLabel: "5/7/13 ENGE", localTram: true, localBus: true,
      skyTop: "#1e3a8a", skyBottom: "#93c5fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 960, shopId: "enge_tessiner_cafe", label: "☕ CAFÉ TESSINERPLATZ • ENGE", awning: "#0369a1" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "ZÜRICH ENGE SBB (S2 / S8 / S24)" },
        { x: 1620, mode: "tram", label: "TESSINERPLATZ VBZ TRAM 5 / 7 / 13" }
      ],
      props: [{ type: "sbb_clock", x: 640 }, { type: "tree", x: 1260 }],
      initialWeapons: [{ type: "cowbell", x: 840, z: 580 }],
      gangTypes: ["boxer", "boxer"]
    },
    {
      id: 148, city: "ZÜRICH", canton: "ZH", country: "CH", localBus: true,
      name: "ZÜRICH — GOOGLE HÜRLIMANN-AREAL (BRANDSCHENKESTRASSE 110)",
      nameI18n: {
        en: "ZÜRICH — GOOGLE HÜRLIMANN-AREAL (BRANDSCHENKESTR. 110)",
        de: "ZÜRICH — GOOGLE HÜRLIMANN-AREAL (BRANDSCHENKESTR. 110)",
        zh: "苏黎世谷歌于尔利曼啤酒厂园区 (BRANDSCHENKESTR. 110)"
      },
      shortName: "GOOGLE HÜRLIMANN",
      shortNameI18n: {
        en: "GOOGLE HÜRLIMANN",
        de: "GOOGLE HÜRLIMANN",
        zh: "谷歌啤酒厂园区"
      },
      subtitle: "🧱 Historic 1867 Hürlimann Red-Brick Brewery, Chimney, Thermalbad Rooftop Pool & Google Zürich HQ! • Walk East to Bhf. Enge, West to Uetliberg!",
      width: 2350, theme: "google", kmPos: [-1.25, 1.45], walkLeft: 30, walkRight: 147,
      skyTop: "#0f172a", skyBottom: "#38bdf8", groundTop: "#a8a29e", groundBottom: "#78716c", music: "street",
      doors: [
        { x: 830, shopId: "google_hurlimann", label: "🧱 GOOGLE HÜRLIMANN • BRANDSCHENKESTR. 110", awning: "#9a3412" },
        { x: 1330, shopId: "b2_thermalbad", label: "♨️ THERMALBAD & SPA • B2 BREWERY", awning: "#0f766e" }
      ],
      transitStops: [{ x: 1780, mode: "bus", label: "HÜRLIMANN-AREAL • BHF. ENGE (5 MIN WALK)" }],
      props: [{ type: "tree", x: 520 }, { type: "fountain", x: 1520 }],
      initialWeapons: [{ type: "crate", x: 740, z: 580 }],
      gangTypes: ["mech_bot", "mech_bot"]
    },
    {
      id: 149, city: "USA", country: "US", localBus: true, localShip: true,
      name: "MARIN COUNTY — MARIN HEADLANDS, SAUSALITO & MUIR WOODS",
      nameI18n: {
        en: "MARIN HEADLANDS & SAUSALITO (NORTH GOLDEN GATE)",
        de: "MARIN HEADLANDS & SAUSALITO (NORD-GOLDEN-GATE)",
        zh: "马林岬角 & 索萨利托 (金门大桥北端)"
      },
      shortName: "🌉 MARIN / SAUSALITO",
      shortNameI18n: {
        en: "🌉 MARIN / SAUSALITO",
        de: "🌉 MARIN / SAUSALITO",
        zh: "🌉 马林 / 索萨利托"
      },
      subtitle: "🌉 North Terminus of the Golden Gate Bridge! • Battery Spencer Overlook, Sausalito Ferry & I-580 Richmond-San Rafael Bridge!",
      width: 2400, theme: "sf_golden_gate", kmPos: [-9204, 276], walkLeft: 132, walkRight: 150,
      skyTop: "#0284c7", skyBottom: "#bae6fd", groundTop: "#86efac", groundBottom: "#64748b", music: "street",
      doors: [{ x: 1040, shopId: "marin_sausalito_cafe", label: "⛵ SAUSALITO WATERFRONT CAFÉ & MUIR WOODS", awning: "#0f766e" }],
      transitStops: [
        { x: 380, mode: "ship", label: "GOLDEN GATE FERRY • SAUSALITO PIER" },
        { x: 1760, mode: "bus", label: "GOLDEN GATE TRANSIT 130 (US-101 BRIDGE)" }
      ],
      props: [{ type: "pine", x: 640 }, { type: "flag", x: 1460 }],
      initialWeapons: [{ type: "crate", x: 860, z: 580 }],
      gangTypes: ["biker", "biker"]
    },
    {
      id: 150, city: "USA", country: "US", hasBart: true, localBus: true,
      name: "EAST BAY — UC BERKELEY (SATHER TOWER CAMPANILE) & BERKELEY HILLS",
      nameI18n: {
        en: "EAST BAY — UC BERKELEY & SATHER TOWER",
        de: "EAST BAY — UC BERKELEY & CAMPANILE",
        zh: "东湾 — 加州大学伯克利分校 (UC BERKELEY)"
      },
      shortName: "🎓 UC BERKELEY",
      shortNameI18n: {
        en: "🎓 UC BERKELEY",
        de: "🎓 UC BERKELEY",
        zh: "🎓 伯克利分校"
      },
      subtitle: "🎓 307-ft Granite Sather Tower Campanile, Memorial Glade & Alta Bates Medical Center! • BART Red/Orange & I-80 / I-580!",
      width: 2450, theme: "sf_soma", kmPos: [-9190, 278], walkLeft: 149, walkRight: 151,
      skyTop: "#1e3a8a", skyBottom: "#fde68a", groundTop: "#d6d3d1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1060, shopId: "berkeley_telegraph_books", label: "🐻 TELEGRAPH AVE BOOKS & BERKELEY BOWL", awning: "#1d4ed8" }],
      transitStops: [
        { x: 380, mode: "bart", label: "DOWNTOWN BERKELEY BART (RED / ORANGE)" },
        { x: 1780, mode: "bus", label: "AC TRANSIT F • TRANSBAY EXPRESS" }
      ],
      props: [{ type: "tree", x: 680 }, { type: "flag", x: 1480 }],
      initialWeapons: [{ type: "skipole", x: 860, z: 580 }],
      gangTypes: ["boxer", "boxer"]
    },
    {
      id: 151, city: "USA", country: "US", hasBart: true, localBus: true, localShip: true,
      name: "EAST BAY — OAKLAND DOWNTOWN, LAKE MERRITT & BAY BRIDGE EAST",
      nameI18n: {
        en: "OAKLAND DOWNTOWN, LAKE MERRITT & I-80 BAY BRIDGE",
        de: "OAKLAND DOWNTOWN, LAKE MERRITT & BAY BRIDGE",
        zh: "奥克兰市中心 & 海湾大桥东端 (OAKLAND)"
      },
      shortName: "🌳 OAKLAND • BAY BR.",
      shortNameI18n: {
        en: "🌳 OAKLAND • BAY BR.",
        de: "🌳 OAKLAND • BAY BR.",
        zh: "🌳 奥克兰 • 海湾大桥"
      },
      subtitle: "🌉 East Terminus of the I-80 SF-Oakland Bay Bridge! • Tribune Tower, Lake Merritt, Kaiser HQ & BART Transbay Hub!",
      width: 2500, theme: "sf_soma", kmPos: [-9190, 286], walkLeft: 134, walkRight: 152,
      skyTop: "#0f172a", skyBottom: "#fbbf24", groundTop: "#cbd5e1", groundBottom: "#64748b", music: "street",
      doors: [{ x: 1080, shopId: "oakland_fox_plaza", label: "🌳 OAKLAND FOX THEATER & LAKE MERRITT CAFÉ", awning: "#b45309" }],
      transitStops: [
        { x: 380, mode: "bart", label: "12TH ST OAKLAND CITY CENTER BART HUB" },
        { x: 1800, mode: "ship", label: "JACK LONDON SQUARE • SF BAY FERRY" }
      ],
      props: [{ type: "palm", x: 660 }, { type: "flag", x: 1500 }],
      initialWeapons: [{ type: "crate", x: 860, z: 580 }],
      gangTypes: ["axe_gang", "axe_gang"]
    },
    {
      id: 152, city: "USA", country: "US", airportCode: "OAK", isIntlAirport: true, hasBart: true, localBus: true,
      name: "EAST BAY — OAKLAND INTERNATIONAL AIRPORT (OAK • RWY 12/30)",
      nameI18n: {
        en: "OAKLAND INTERNATIONAL AIRPORT (OAK)",
        de: "FLUGHAFEN OAKLAND INT'L (OAK)",
        zh: "奥克兰国际机场 (OAK)"
      },
      shortName: "✈ OAK AIRPORT",
      shortNameI18n: {
        en: "✈ OAK AIRPORT",
        de: "✈ OAK FLUGHAFEN",
        zh: "✈ 奥克兰机场 OAK"
      },
      subtitle: "✈ East Bay International Airport (OAK) • Terminals 1 & 2, BART Airport Connector & I-880 East Bay Freeway!",
      width: 2250, theme: "airport", kmPos: [-9187, 296], walkLeft: 151, walkRight: 146,
      skyTop: "#0284c7", skyBottom: "#e0f2fe", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 1020, shopId: "oak_terminal_lounge", label: "✈ OAK TERMINAL 2 LOUNGE & BAY COFFEE", awning: "#0369a1" }],
      transitStops: [
        { x: 380, mode: "flight", label: "✈ OAK INT'L FLIGHTS (TERMINAL 1 & 2)" },
        { x: 1740, mode: "bart", label: "BART OAKLAND AIRPORT CONNECTOR" }
      ],
      props: [{ type: "palm", x: 640 }, { type: "flag", x: 1460 }],
      initialWeapons: [{ type: "crate", x: 860, z: 580 }],
      gangTypes: ["enemy_drone", "enemy_drone"]
    },
    {
      id: 153, city: "BEIJING", country: "CN", isGreatWallZone: true, isMountainZone: true, carFree: true,
      name: "THE GREAT WALL OF CHINA — BADALING & MUTIANYU BATTLEMENTS (万里长城)",
      nameI18n: {
        en: "THE GREAT WALL OF CHINA — BADALING & MUTIANYU",
        de: "DIE CHINESISCHE MAUER — BADALING & MUTIANYU",
        zh: "万里长城 — 八达岭与慕田峪城墙之巅 (好汉坡)"
      },
      shortName: "🏯 GREAT WALL 万里长城",
      shortNameI18n: {
        en: "🏯 GREAT WALL",
        de: "🏯 CHINESISCHE MAUER",
        zh: "🏯 万里长城"
      },
      subtitle: "🏯 Fight atop the Ming Dynasty Great Wall Battlements! • 4 Monumental Watchtowers (八达岭/正关台/北八楼好汉坡 888m) & 102m Underground Badaling HSR!",
      width: 4800, theme: "beijing", kmPos: [7910, -820],
      skyTop: "#1e3a8a", skyBottom: "#93c5fd", groundTop: "#d6d3d1", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 1620, shopId: "great_wall_pavilion", label: "🏯 万里长城好汉茶坊 • TEA & JADE PAVILION", awning: "#dc2626" }],
      transitStops: [
        { x: 420, mode: "sbb", label: "🚄 京张高铁 八达岭长城站 (102m UNDERGROUND → BEIJING)" },
        { x: 4380, mode: "bus", label: "🚌 877路长城专线 • MUTIANYU / BADALING → BEIJING" }
      ],
      props: [{ type: "lantern", x: 940 }, { type: "flag", x: 2680 }, { type: "lantern", x: 3920 }],
      initialWeapons: [{ type: "skipole", x: 780, z: 540 }],
      gangTypes: ["karate", "karate"]
    },
    {
      id: 154, city: "FRANKFURT", country: "DE", airportCode: "FRA", isIntlAirport: true, hasEuroRail: true,
      name: "FRANKFURT AM MAIN — MAINHATTAN SKYLINE, RÖMERBERG & FRA HUB",
      nameI18n: {
        en: "FRANKFURT AM MAIN — MAINHATTAN, RÖMERBERG & FRA",
        de: "FRANKFURT AM MAIN — MAINHATTAN, RÖMERBERG & FRA",
        zh: "法兰克福 — 曼哈顿式金融天际线、罗马广场与 FRA 国际枢纽"
      },
      shortName: "FRANKFURT (FRA)",
      shortNameI18n: { en: "FRANKFURT (FRA)", de: "FRANKFURT (FRA)", zh: "法兰克福 (FRA)" },
      subtitle: "🇩🇪 Germany • Europe's Mainhattan Skyline, ECB, Römerberg, Frankfurt Hbf DB ICE & Lufthansa Super-Hub (FRA)!",
      width: 2450, theme: "zurich", kmPos: [5, 315],
      skyTop: "#1e3a8a", skyBottom: "#93c5fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "fra_kleinmarkthalle", label: "KLEINMARKTHALLE FRANKFURT", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "flight", label: "✈ FLUGHAFEN FRANKFURT (FRA • T1/T2/T3)" },
        { x: 1740, mode: "euro_rail", label: "🚄 FRANKFURT HAUPTBAHNHOF (DB ICE)" }
      ],
      props: [{ type: "tree", x: 660 }, { type: "flag", x: 1460 }],
      initialWeapons: [{ type: "crate", x: 860, z: 580 }],
      gangTypes: ["cyber_enforcer", "cyber_enforcer"]
    },
    {
      id: 155, city: "OSAKA", country: "JP", airportCode: "KIX", isIntlAirport: true,
      name: "OSAKA — OSAKA CASTLE, DOTONBORI NEON, UMEDA & KANSAI (KIX)",
      nameI18n: {
        en: "OSAKA — OSAKA CASTLE, DOTONBORI & KANSAI (KIX)",
        de: "OSAKA — BURG OSAKA, DOTONBORI & KANSAI (KIX)",
        zh: "大阪 — 大阪城天守阁、道顿堀霓虹、梅田与关西国际机场 (KIX)"
      },
      shortName: "OSAKA (KIX)",
      shortNameI18n: { en: "OSAKA (KIX)", de: "OSAKA (KIX)", zh: "大阪 (KIX)" },
      subtitle: "🇯🇵 Japan • Osaka Castle, Dotonbori Canal, Abeno Harukas 300m, Shin-Osaka Tokaido Shinkansen & KIX Island Airport!",
      width: 2500, theme: "tokyo", kmPos: [9240, -1120],
      skyTop: "#0f172a", skyBottom: "#f472b6", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "osaka_dotonbori", label: "DOTONBORI TAKOYAKI 道頓堀", awning: "#dc2626" }],
      transitStops: [
        { x: 380, mode: "flight", label: "✈ KANSAI INT'L AIRPORT (KIX • 関西空港)" },
        { x: 1740, mode: "euro_rail", label: "🚅 SHIN-OSAKA TOKAIDO SHINKANSEN (→ KYOTO / TOKYO)" }
      ],
      props: [{ type: "lantern", x: 660 }, { type: "flag", x: 1460 }],
      initialWeapons: [{ type: "crate", x: 860, z: 580 }],
      gangTypes: ["samurai_ronin", "samurai_ronin"]
    },
    {
      id: 156, city: "KYOTO", country: "JP", isIntlAirport: false,
      name: "KYOTO — KIYOMIZU-DERA, FUSHIMI INARI, GION & ARASHIYAMA",
      nameI18n: {
        en: "KYOTO — KIYOMIZU-DERA, FUSHIMI INARI & GION",
        de: "KYOTO — KIYOMIZU-DERA, FUSHIMI INARI & GION",
        zh: "京都 — 清水寺、伏见稻荷千本鸟居、祇园与岚山竹林"
      },
      shortName: "KYOTO 京都",
      shortNameI18n: { en: "KYOTO 京都", de: "KYOTO 京都", zh: "京都 (新干线)" },
      subtitle: "🇯🇵 Japan • Ancient Imperial Capital: Kiyomizu-dera, 1000 Vermilion Torii Gates, Kinkaku-ji, Arashiyama & Tokaido Shinkansen!",
      width: 2450, theme: "tokyo", kmPos: [9282, -1095],
      skyTop: "#1e3a8a", skyBottom: "#fbcfe8", groundTop: "#d6d3d1", groundBottom: "#a8a29e", music: "street",
      doors: [{ x: 980, shopId: "kyoto_gion_tsujiri", label: "GION TSUJIRI 祇園辻利", awning: "#15803d" }],
      transitStops: [
        { x: 420, mode: "euro_rail", label: "🚅 KYOTO STATION TOKAIDO SHINKANSEN (→ TOKYO / OSAKA)" },
        { x: 1720, mode: "euro_rail", label: "🚆 JR HARUKA EXPRESS / HANKYU / KEIHAN (→ OSAKA KIX)" }
      ],
      props: [{ type: "lantern", x: 640 }, { type: "tree", x: 1440 }],
      initialWeapons: [{ type: "skipole", x: 840, z: 580 }],
      gangTypes: ["samurai_ronin", "samurai_ronin"]
    },
    {
      id: 157, city: "BUSAN", country: "KR", airportCode: "PUS", isIntlAirport: true,
      name: "BUSAN — HAEUNDAE LCT, GWANGAN BRIDGE, GAMCHEON & JAGALCHI (PUS)",
      nameI18n: {
        en: "BUSAN — HAEUNDAE, GWANGAN BRIDGE & GAMCHEON (PUS)",
        de: "BUSAN — HAEUNDAE, GWANGAN-BRÜCKE & GAMCHEON (PUS)",
        zh: "釜山 — 海云台 LCT、广安大桥、甘川文化村与札嘎其海鲜市场 (PUS)"
      },
      shortName: "BUSAN (PUS)",
      shortNameI18n: { en: "BUSAN (PUS)", de: "BUSAN (PUS)", zh: "釜山 (PUS)" },
      subtitle: "🇰🇷 South Korea • Haeundae Beach & LCT 411m, Gwangan Diamond Bridge, Gamcheon Village, Korail KTX to Seoul & Gimhae Airport (PUS)!",
      width: 2500, theme: "seoul", kmPos: [8780, -960],
      skyTop: "#0284c7", skyBottom: "#bae6fd", groundTop: "#cbd5e1", groundBottom: "#94a3b8", music: "street",
      doors: [{ x: 980, shopId: "busan_jagalchi", label: "JAGALCHI MARKET 자갈치시장", awning: "#0284c7" }],
      transitStops: [
        { x: 380, mode: "flight", label: "✈ BUSAN GIMHAE INT'L AIRPORT (PUS • 김해공항)" },
        { x: 1740, mode: "euro_rail", label: "🚄 BUSAN STATION KTX 305 km/h (→ SEOUL)" }
      ],
      props: [{ type: "flag", x: 660 }, { type: "tree", x: 1460 }],
      initialWeapons: [{ type: "crate", x: 860, z: 580 }],
      gangTypes: ["street_skater", "street_skater"]
    },
    {
      id: 158, city: "HAWAII", country: "US", airportCode: "HNL", isIntlAirport: true,
      name: "HAWAIʻI — WAIKIKI BEACH, DIAMOND HEAD, PEARL HARBOR & HONOLULU (HNL)",
      nameI18n: {
        en: "HAWAIʻI — WAIKIKI, DIAMOND HEAD & HONOLULU (HNL)",
        de: "HAWAIʻI — WAIKIKI, DIAMOND HEAD & HONOLULU (HNL)",
        zh: "夏威夷 — 威基基海滩、钻石头山、珍珠港与檀香山国际机场 (HNL)"
      },
      shortName: "HAWAIʻI (HNL)",
      shortNameI18n: { en: "HAWAIʻI (HNL)", de: "HAWAIʻI (HNL)", zh: "夏威夷 (HNL)" },
      subtitle: "🇺🇸 Hawaiʻi (Oʻahu) • Waikiki Beach & Diamond Head Crater, Pearl Harbor, ʻIolani Palace, North Shore Pipeline & Honolulu Int'l (HNL)!",
      width: 2500, theme: "hawaii", kmPos: [-12240, -2520],
      skyTop: "#0284c7", skyBottom: "#fef08a", groundTop: "#fde68a", groundBottom: "#cbd5e1", music: "street",
      doors: [{ x: 980, shopId: "hawaii_waikiki_dukes", label: "DUKE'S WAIKIKI BEACH", awning: "#0284c7" }],
      transitStops: [
        { x: 380, mode: "flight", label: "✈ HONOLULU DANIEL K. INOUYE INT'L (HNL)" },
        { x: 1740, mode: "bus", label: "🌺 HONOLULU SKYLINE RAIL & WAIKIKI TROLLEY" }
      ],
      props: [{ type: "palm", x: 640 }, { type: "palm", x: 1480 }],
      initialWeapons: [{ type: "crate", x: 860, z: 580 }],
      gangTypes: ["street_skater", "street_skater"]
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
    // --- NEW DISTINCT ARCHETYPES (ARCADE WORLD-WARRIOR INSPIRED): BOXER, KARATE, SOLDIER, GYM BRO, MATRIX AGENT, AXE GANG, DRONE & MECH! ---
    boxer: { type: "boxer", isBoxer: true, name: "HEAVYWEIGHT BOXER", level: 3, hp: 108, speed: 3.15, damage: 16, xp: 58, coins: [46, 78], shirt: "#1d4ed8", pants: "#1d4ed8", hair: "#111827", skin: "#8d5524", style: "boxer", gloveColor: "#dc2626", trimColor: "#fde047", scale: 1.14 },
    karate: { type: "karate", isKarate: true, name: "SHOTOKAN KARATEKA", level: 3, hp: 82, speed: 3.15, damage: 14, xp: 50, coins: [38, 66], shirt: "#f8fafc", pants: "#f1f5f9", hair: "#111827", skin: "#f4c29f", style: "karate", beltColor: "#111827", bandColor: "#dc2626", gloveColor: "#dc2626" },
    soldier: { type: "soldier", isSoldier: true, name: "COMMANDO FIGHTER", level: 3, hp: 92, speed: 2.75, damage: 14, xp: 54, coins: [42, 72], shirt: "#3f6212", pants: "#365314", hair: "#fde047", skin: "#eab696", style: "soldier", camoAccent: "#65a30d", visorColor: "#38bdf8" },
    gym_bro: { type: "gym_bro", isGymBro: true, superArmor: true, name: "CYCLONE GYM WRESTLER", level: 3, hp: 124, speed: 2.45, damage: 16, xp: 60, coins: [46, 78], shirt: "#dc2626", pants: "#b91c1c", hair: "#78350f", skin: "#f2b895", style: "gym_bro", bandColor: "#facc15", scale: 1.18 },
    matrix_agent: { type: "matrix_agent", isMatrixAgent: true, name: "MATRIX AGENT", level: 4, hp: 96, speed: 3.35, damage: 15, xp: 62, coins: [54, 88], shirt: "#090d16", pants: "#090d16", hair: "#1e293b", skin: "#f6ccb0", style: "matrix_agent", tieColor: "#111827", shadeGlint: "#4ade80" },
    axe_gang: { type: "axe_gang", isAxeGang: true, name: "AXE GANG ENFORCER", level: 3, hp: 86, speed: 2.95, damage: 15, xp: 56, coins: [48, 82], shirt: "#111827", pants: "#090d16", hair: "#111827", skin: "#f4c29f", style: "axe_gang", hatRibbon: "#dc2626" },
    zombie: { type: "zombie", isZombie: true, name: "GARDEN ZOMBIE", level: 3, hp: 92, speed: 1.55, damage: 13, xp: 52, coins: [38, 68], shirt: "#57534e", pants: "#292524", hair: "#3f3f46", skin: "#84cc16", style: "zombie", scale: 1.04 },
    enemy_drone: { type: "enemy_drone", isBeast: true, beastKind: "enemy_drone", isAerial: true, hoverY: 84, name: "HUNTER COMBAT DRONE", level: 3, hp: 72, speed: 3.9, damage: 13, xp: 50, coins: [44, 74], shirt: "#1e293b", pants: "#0f172a", hair: "#ef4444", skin: "#38bdf8", style: "enemy_drone", scale: 1.06 },
    mech_bot: { type: "mech_bot", isMechBot: true, superArmor: true, name: "AUTONOMOUS MECH BOT", level: 4, hp: 136, speed: 2.35, damage: 17, xp: 72, coins: [62, 102], shirt: "#64748b", pants: "#334155", hair: "#38bdf8", skin: "#94a3b8", style: "mech_bot", visorColor: "#38bdf8", scale: 1.16 },
    // --- AAA CULTURAL GLOBAL FACTION ARCHETYPES: SAMURAI RONIN, KUNG FU MASTER, STREET NINJA, CYBER ENFORCER, VIKING BERSERKER, ROYAL KNIGHT & STREET SKATER! ---
    samurai_ronin: { type: "samurai_ronin", isSamurai: true, name: "RONIN KATANA BLADE", level: 4, hp: 102, speed: 3.35, damage: 16, xp: 64, coins: [54, 88], shirt: "#7f1d1d", pants: "#111827", hair: "#1c1917", skin: "#f4c29f", style: "samurai_ronin", trimColor: "#facc15", bladeColor: "#38bdf8", scale: 1.08 },
    kungfu_master: { type: "kungfu_master", isKungFu: true, name: "WING CHUN KUNG FU MASTER", level: 4, hp: 98, speed: 3.45, damage: 15, xp: 62, coins: [52, 86], shirt: "#b91c1c", pants: "#18181b", hair: "#111827", skin: "#f4c29f", style: "kungfu_master", trimColor: "#fde047", sashColor: "#eab308", scale: 1.06 },
    street_ninja: { type: "street_ninja", isNinja: true, name: "CYBER-SHINOBI ASSASSIN", level: 4, hp: 86, speed: 3.85, damage: 15, xp: 60, coins: [50, 84], shirt: "#1e1b4b", pants: "#090d16", hair: "#090d16", skin: "#f4c29f", style: "street_ninja", scarfColor: "#ec4899", bladeColor: "#22d3ee", scale: 1.04 },
    cyber_enforcer: { type: "cyber_enforcer", isCyberEnforcer: true, name: "EXOSUIT CYBER ENFORCER", level: 4, hp: 118, speed: 3.05, damage: 16, xp: 66, coins: [58, 94], shirt: "#0f172a", pants: "#1e293b", hair: "#38bdf8", skin: "#94a3b8", style: "cyber_enforcer", visorColor: "#06b6d4", trimColor: "#38bdf8", scale: 1.12 },
    viking_berserker: { type: "viking_berserker", isViking: true, superArmor: true, name: "NORDIC VIKING BERSERKER", level: 4, hp: 132, speed: 2.75, damage: 18, xp: 70, coins: [58, 96], shirt: "#78350f", pants: "#1c1917", hair: "#f59e0b", skin: "#f6ccb0", style: "viking_berserker", trimColor: "#cbd5e1", furColor: "#d6d3d1", scale: 1.18 },
    knight_sentinel: { type: "knight_sentinel", isKnight: true, superArmor: true, name: "ROYAL HALBERD SENTINEL", level: 4, hp: 128, speed: 2.6, damage: 17, xp: 68, coins: [56, 92], shirt: "#1d4ed8", pants: "#334155", hair: "#cbd5e1", skin: "#f2b895", style: "knight_sentinel", trimColor: "#facc15", plumeColor: "#dc2626", scale: 1.15 },
    street_skater: { type: "street_skater", isSkater: true, name: "URBAN SKATE STRIKER", level: 3, hp: 88, speed: 4.1, damage: 14, xp: 54, coins: [44, 74], shirt: "#ea580c", pants: "#1e293b", hair: "#facc15", skin: "#f4c29f", style: "street_skater", boardColor: "#22d3ee", trimColor: "#fde047", scale: 1.04 },
    fugitive: { type: "fugitive", name: "SYNDICATE STATION CHIEF", level: 4, hp: 130, speed: 3.0, damage: 15, xp: 90, coins: [95, 145], shirt: "#dc2626", pants: "#090d16", hair: "#f8fafc", skin: "#f2b895", style: "boss", scale: 1.15, isAirportCriminal: true },
    boss: { type: "boss", name: "BIG UELI", level: 6, hp: 350, speed: 2.75, damage: 20, xp: 250, coins: [120, 120], shirt: "#b91c1c", pants: "#111827", hair: "#facc15", skin: "#f2b895", style: "boss", scale: 1.3 }
  };

  // --- REGIONAL BEAST ENEMY ROSTER & 2.5D PLATFORMS / LADDERS / CHESTS / CRATES PER ZONE! ---
  function getZoneCantonCode(zone) {
    if (!zone) return null;
    if (zone.canton) return zone.canton;
    if (zone.city === "ZÜRICH" || zone.city === "KLOTEN") return "ZH";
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
    if (["poly", "honggerberg", "google", "cern", "roche", "silicon_valley", "sf_ai_labs", "sf_soma", "sv_bigtech", "sv_gpu_forge", "toronto", "prime_interior"].includes(th)) {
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
    if (["sydney", "vancouver", "singapore", "sf_golden_gate", "global_metro"].includes(zone.theme)) {
      return ["shark", "diver"];
    }
    return ["swan", "diver", "shark"];
  }

  // --- PER-SCENE PURE SINGLE-TYPE ENEMY SQUAD PLANNER & REGIONAL OUTFIT VARIATIONS ACROSS ALL 140 ZONES! ---
  // Strict rule: EVERY scene contains ONLY ONE enemy type (zero mixing!), with distinct outfits per scene!
  const SCENE_ENEMY_PRESETS = {
    // Zürich Core (each adjacent scene has a completely different pure 1-type enemy squad!)
    0: { squadName: "ZÜRICH HB KARATE DOJO", enemyType: "karate" },
    1: { squadName: "PARADEPLATZ MATRIX AGENTS", enemyType: "matrix_agent" },
    2: { squadName: "GOOGLE ZÜRICH SECURITY ROBOTS", enemyType: "mech_bot" },
    3: { squadName: "BÜRKLIPLATZ IRON GYM BROS", enemyType: "gym_bro" },
    4: { squadName: "FLUGHAFEN ZÜRICH MILITARY GARRISON", enemyType: "soldier" },
    5: { squadName: "ETH POLYTERRASSE AUTONOMOUS ROBOTS", enemyType: "mech_bot" },
    6: { squadName: "LUZERN AXE GANG (斧头帮)", enemyType: "axe_gang" },
    7: { squadName: "KRIENS ALPINE SOLDIERS", enemyType: "soldier" },
    8: { squadName: "TITLIS ALPINE SKI SQUAD", enemyType: "skier" },
    9: { squadName: "GRINDELWALD SKY PARAGLIDERS", enemyType: "paraglider" },
    10: { squadName: "BASEL RHINE HEAVYWEIGHT BOXERS", enemyType: "boxer" },
    11: { squadName: "ROCHE BIOTECH HUNTER DRONES", enemyType: "enemy_drone" },
    12: { squadName: "EUROAIRPORT MILITARY PATROL", enemyType: "soldier" },
    13: { squadName: "GENÈVE DIPLOMATIC MATRIX AGENTS", enemyType: "matrix_agent" },
    14: { squadName: "CERN AUTONOMOUS SECURITY ROBOTS", enemyType: "mech_bot" },
    15: { squadName: "GVA AIRSPACE FIGHTER JETS", enemyType: "enemy_jet" },
    16: { squadName: "LUGANO TICINO AXE GANG", enemyType: "axe_gang" },
    17: { squadName: "PARCO CIANI SCUBA SQUAD", enemyType: "diver" },
    18: { squadName: "PRIME TOWER FL.1 MATRIX AGENTS", enemyType: "matrix_agent" },
    19: { squadName: "PRIME TOWER FL.18 SECURITY ROBOTS", enemyType: "mech_bot" },
    20: { squadName: "PRIME TOWER FL.35 AXE GANG", enemyType: "axe_gang" },
    21: { squadName: "PARIS CHAMPS-ÉLYSÉES AXE GANG", enemyType: "axe_gang" },
    22: { squadName: "SFO AIRPORT MILITARY SECURITY", enemyType: "soldier" },
    23: { squadName: "CUPERTINO INFINITE RING ROBOTS", enemyType: "mech_bot" },
    24: { squadName: "SHANGHAI BUND AXE GANG (斧头帮)", enemyType: "axe_gang" },
    25: { squadName: "SINGAPORE MARINA BAY AXE GANG", enemyType: "axe_gang" },
    26: { squadName: "TOKYO SHIBUYA KARATE DOJO", enemyType: "karate" },
    27: { squadName: "SYDNEY HARBOUR MUSCLE GYM BROS", enemyType: "gym_bro" },
    28: { squadName: "STADELHOFEN MOTORCYCLE GANG", enemyType: "biker" },
    29: { squadName: "ZOO ZÜRICH GRIZZLY BEARS", enemyType: "bear" },
    30: { squadName: "UETLIBERG TIMBER WOLVES", enemyType: "wolf" },
    31: { squadName: "OERLIKON CHAMPIONSHIP BOXING CLUB", enemyType: "boxer" },
    32: { squadName: "ALTSTETTEN MOTORCYCLE GANG", enemyType: "biker" },
    33: { squadName: "HALLENBAD OERLIKON IRON GYM BROS", enemyType: "gym_bro" },
    34: { squadName: "INTERLAKEN SKY PARAGLIDERS", enemyType: "paraglider" },
    35: { squadName: "MUNICH AUTOBAHN MOTORCYCLE GANG", enemyType: "biker" },
    36: { squadName: "LONDON WHITEHALL MATRIX AGENTS", enemyType: "matrix_agent" },
    37: { squadName: "TORONTO UNION MOTORCYCLE GANG", enemyType: "biker" },
    38: { squadName: "VANCOUVER STANLEY PARK BEARS", enemyType: "bear" },
    39: { squadName: "SEOUL MYEONGDONG KARATE DOJO", enemyType: "karate" },
    40: { squadName: "GROSSMÜNSTER LIMMAT HYDROFLYERS", enemyType: "hydroflyer" },
    41: { squadName: "OPERNHAUS TUXEDO AXE GANG", enemyType: "axe_gang" },
    42: { squadName: "LANDESMUSEUM MILITARY GUARD", enemyType: "soldier" },
    43: { squadName: "ETH HÖNGGERBERG AUTONOMOUS ROBOTS", enemyType: "mech_bot" },
    44: { squadName: "USZ IRCHEL HUNTER COMBAT DRONES", enemyType: "enemy_drone" },
    66: { squadName: "SIHLWALD WILD BOAR PACK", enemyType: "boar" },
    67: { squadName: "JURA FOREST SHADOW LYNX PACK", enemyType: "lynx" },
    68: { squadName: "PFYNWALD ALPINE WOLF PACK", enemyType: "wolf" },
    69: { squadName: "MEIRINGEN FIGHTER JET SQUADRON", enemyType: "enemy_jet" },
    70: { squadName: "HEIDIDORF ALPINE TIMBER WOLVES", enemyType: "wolf" },
    71: { squadName: "KKW LEIBSTADT ARMORED TANK DIVISION", enemyType: "terrorist_tank" },
    72: { squadName: "GOTTHARD BUNKER MILITARY GARRISON", enemyType: "soldier" },
    76: { squadName: "BERN BÄRENPARK GRIZZLY BEARS", enemyType: "bear" },
    77: { squadName: "THUN ARMORED BATTLE TANKS", enemyType: "terrorist_tank" },
    78: { squadName: "ZERMATT MATTERHORN SKI SQUAD", enemyType: "skier" },
    80: { squadName: "ST. MORITZ ALPINE SKI SQUAD", enemyType: "skier" },
    88: { squadName: "RORSCHACH BODENSEE ANGRY SWANS", enemyType: "swan" },
    111: { squadName: "ROME COLOSSEUM IRON GYM BROS", enemyType: "gym_bro" },
    112: { squadName: "MILAN DUOMO MATRIX AGENTS", enemyType: "matrix_agent" },
    113: { squadName: "BERLIN ARMORED BATTLE TANKS", enemyType: "terrorist_tank" },
    114: { squadName: "MADRID ROYAL MILITARY GARRISON", enemyType: "soldier" },
    115: { squadName: "BARCELONA BARCELONETA GYM BROS", enemyType: "gym_bro" },
    116: { squadName: "LISBON ALFAMA KARATE DOJO", enemyType: "karate" },
    117: { squadName: "OSLO FJORD VIKING GYM BROS", enemyType: "gym_bro" },
    118: { squadName: "STOCKHOLM AUTONOMOUS ROBOTS", enemyType: "mech_bot" },
    119: { squadName: "COPENHAGEN MOTORCYCLE GANG", enemyType: "biker" },
    120: { squadName: "REYKJAVÍK ARCTIC TIMBER WOLVES", enemyType: "wolf" },
    121: { squadName: "DUBLIN CHAMPIONSHIP BOXERS", enemyType: "boxer" },
    122: { squadName: "HELSINKI ARCTIC SOLDIERS", enemyType: "soldier" },
    123: { squadName: "VIENNA IMPERIAL MATRIX AGENTS", enemyType: "matrix_agent" },
    124: { squadName: "BEIJING FORBIDDEN CITY KARATE DOJO", enemyType: "karate" },
    125: { squadName: "HONG KONG VICTORIA AXE GANG (斧头帮)", enemyType: "axe_gang" },
    126: { squadName: "AUCKLAND HARBOUR REEF SHARKS", enemyType: "shark" },
    127: { squadName: "AMSTERDAM CANAL MOTORCYCLE GANG", enemyType: "biker" },
    128: { squadName: "LUXEMBOURG VAULT MATRIX AGENTS", enemyType: "matrix_agent" },
    129: { squadName: "BRUSSELS MILITARY GARRISON", enemyType: "soldier" },
    130: { squadName: "DUBAI AIRSPACE FIGHTER JETS", enemyType: "enemy_jet" },
    131: { squadName: "NYC MADISON SQUARE BOXERS", enemyType: "boxer" },
    // SF Bay Area & Silicon Valley (each scene = 1 pure, unmistakable enemy type!)
    132: { squadName: "SF GOLDEN GATE MOTORCYCLE GANG", enemyType: "biker" },
    133: { squadName: "CEREBRAL VALLEY HUNTER COMBAT DRONES", enemyType: "enemy_drone" },
    134: { squadName: "SOMA STARTUP KARATE DOJO", enemyType: "karate" },
    135: { squadName: "SAND HILL ROAD a16z MATRIX AGENTS", enemyType: "matrix_agent" },
    136: { squadName: "STANFORD HEAVYWEIGHT BOXING CLUB", enemyType: "boxer" },
    137: { squadName: "MOUNTAIN VIEW BIG TECH ROBOTS", enemyType: "mech_bot" },
    138: { squadName: "SANTA CLARA EXASCALE BATTLE TANKS", enemyType: "terrorist_tank" },
    139: { squadName: "SAN JOSE AIRFIELD FIGHTER JETS", enemyType: "enemy_jet" },
    140: { squadName: "ARMORED TANK BRIGADE", enemyType: "terrorist_tank" },
    141: { squadName: "BOTANICAL GRAVEYARD ZOMBIE HORDE", enemyType: "zombie" },
    142: { squadName: "MAVERICKS COAST BIKER CREW", enemyType: "biker" },
    143: { squadName: "MISSION PEAK TRAIL GYM BROS", enemyType: "gym_bro" },
    144: { squadName: "LAKE TAHOE EXTREME SKI SQUAD", enemyType: "skier" },
    145: { squadName: "META SPATIAL VR DRONE SWARM", enemyType: "enemy_drone" },
    146: { squadName: "TESLA OPTIMUS BOT DIVISION", enemyType: "mech_bot" },
    147: { squadName: "TESSINERPLATZ ENGE BOXING CLUB", enemyType: "boxer" },
    148: { squadName: "HÜRLIMANN-AREAL AUTONOMOUS ROBOTS", enemyType: "mech_bot" },
    149: { squadName: "MARIN HEADLANDS COAST BIKERS", enemyType: "biker" },
    150: { squadName: "BERKELEY CAMPUS HEAVYWEIGHT BOXERS", enemyType: "boxer" },
    151: { squadName: "OAKLAND WATERFRONT AXE GANG", enemyType: "axe_gang" },
    152: { squadName: "OAKLAND AIRFIELD DRONE PATROL", enemyType: "enemy_drone" },
    153: { squadName: "GREAT WALL MING SYNDICATE GUARDIANS (长城护卫)", enemyType: "karate" },
    154: { squadName: "FRANKFURT MAINHATTAN CYBER ENFORCERS", enemyType: "cyber_enforcer" },
    155: { squadName: "OSAKA CASTLE RONIN BLADE CLAN", enemyType: "samurai_ronin" },
    156: { squadName: "KYOTO IMPERIAL RONIN SAMURAI", enemyType: "samurai_ronin" },
    157: { squadName: "BUSAN HAEUNDAE STREET SKATERS", enemyType: "street_skater" },
    158: { squadName: "WAIKIKI NORTH SHORE SKATE CREW", enemyType: "street_skater" }
  };

  // Pure single-type rotating themes for all remaining Swiss Canton towns & hubs (each scene = 1 pure type + unique outfit!)
  const CANTON_THEME_ROSTERS = [
    { squadName: "CANTONAL KARATE DOJO", enemyType: "karate" },
    { squadName: "HEAVYWEIGHT BOXING CLUB", enemyType: "boxer" },
    { squadName: "SWISS COMMANDO GARRISON", enemyType: "soldier" },
    { squadName: "CANTONAL CYCLONE GYM BROS", enemyType: "gym_bro" },
    { squadName: "ALPINE AXE GANG", enemyType: "axe_gang" },
    { squadName: "CANTONAL MATRIX AGENTS", enemyType: "matrix_agent" },
    { squadName: "PASS ROAD MOTORCYCLE GANG", enemyType: "biker" },
    { squadName: "AUTONOMOUS SECURITY ROBOTS", enemyType: "mech_bot" },
    { squadName: "HUNTER COMBAT DRONES", enemyType: "enemy_drone" },
    { squadName: "ALPINE TIMBER WOLVES", enemyType: "wolf" },
    { squadName: "BERNESE GRIZZLY BEARS", enemyType: "bear" },
    { squadName: "SWISS WILD BOARS", enemyType: "boar" },
    { squadName: "ARMORED TANK DIVISION", enemyType: "terrorist_tank" }
  ];

  // Non-underground rural, wetland, ancient-town, mountain-peak & theme-park sub-districts inside multi-district cities!
  const NO_UNDERGROUND_SUB_IDS = new Set([
    "nb_hzw_wetland",
    "nb_qianwan_fantawild",
    "zhujiajiao",
    "disneyland",
    "legoland",
    "great_wall",
    "fragrant_hills",
    "summer_palace",
    "universal_bj",
    "stanley_park",
    "kitsilano",
    "north_van",
    "peak",
    "hnl_northshore",
    "hnl_kailua",
    "hnl_hanauma",
    "holmenkollen",
    "bygdoy",
    "sentosa",
    "bondi",
    "manly",
    "taronga",
    "versailles",
    "coney_island",
    "pus_gamcheon",
    "kyo_arashiyama"
  ]);

  function zoneSupportsVerticalScenes(zone, subDistrict = null) {
    if (
      !zone ||
      zone.isParaglideZone ||
      zone.isAirBaseZone ||
      zone.isNuclearPlantZone ||
      zone.isBunkerZone ||
      zone.isTankBattleZone ||
      zone.isZombieLawnZone ||
      zone.isGreatWallZone ||
      zone.isIndoorPool ||
      (zone.towerFloor && zone.towerFloor > 1)
    ) {
      return {
        hasUpper: false,
        hasUnderground: false,
        upperKind: null,
        upperEntryStyle: null,
        underKind: null,
        underEntryStyle: null
      };
    }
    if (zone.isSkiZone) {
      return {
        hasUpper: false,
        hasUnderground: true,
        upperKind: null,
        upperEntryStyle: null,
        underKind: "cavern",
        underEntryStyle: "stairs"
      };
    }
    const th = zone.theme || "street";
    const isTech = [
      "poly",
      "honggerberg",
      "irchel",
      "google",
      "cern",
      "roche",
      "silicon_valley",
      "sf_ai_labs",
      "sf_soma",
      "sv_bigtech",
      "sv_gpu_forge",
      "sv_sandhill",
      "prime_lobby",
      "airport"
    ].includes(th);
    const isAlpine =
      ["swiss_forest", "alps", "heididorf", "uetliberg", "interlaken", "zoo"].includes(th) ||
      Boolean(zone.cantonAlps);
    const isHistoric = [
      "grossmunster",
      "opernhaus",
      "landesmuseum",
      "munich",
      "london",
      "paris",
      "luzern",
      "basel",
      "global_metro"
    ].includes(th);
    const isFinance =
      zone.id === 1 || zone.id === 2 || zone.id === 128 || th === "bahnhof" || th === "sv_sandhill";

    const upperKind = isTech ? "skybridge" : isAlpine ? "cliff_ridge" : "rooftop";
    const upperEntryStyle = isAlpine ? "ladder" : zone.id % 2 === 0 ? "ladder" : "stairs";

    // Authentic Underground / Tunnel Eligibility — NOT every city, town or sub-district has an underground pass!
    // Only major cities with real underground subways/metros/arcades, subterranean Swiss bank vaults,
    // famous historic catacombs, deep underground physics/AI tunnels, or alpine glacier caverns get B1 passes.
    // Cities without underground subways (Reykjavík 120, Dublin 121, Auckland 126, Luxembourg 128, Hawaiʻi 158 — elevated Skyline only!)
    // plus small/rural Swiss towns, lakeside villages, Marin/Silicon Valley suburbs, and bus-only/wetland/ancient-town sub-districts have ZERO underground!
    const VAULT_ZONES = new Set([1]); // Zürich Bahnhofstrasse / Paradeplatz Swiss Bank Gold Vaults
    const CATACOMB_ZONES = new Set([40, 21, 111, 123]); // Zürich Grossmünster Crypt, Paris, Rome, Vienna Catacombs
    const SERVER_TUNNEL_ZONES = new Set([2, 11, 14, 43, 133]); // Google ZH, Roche Basel, CERN LHC Ring, ETH Hönggerberg, SF AI Labs
    const CAVERN_ZONES = new Set([78, 85]); // Zermatt Matterhorn Glacier Cavern, Andermatt Gotthard Alpine Cavern
    const SUBWAY_TUNNEL_ZONES = new Set([
      // Switzerland real underground rail/metro/ShopVille hubs (Zürich HB/Stadelhofen/Oerlikon/ZRH, Basel, Bern, Genève, Lausanne M1/M2)
      0, 4, 10, 13, 28, 31, 45, 52, 106,
      // SF Bay Area real underground BART / Muni Metro hubs (SFO, SF SoMa, Downtown Berkeley, 12th/19th St Oakland — excludes Marin/Silicon Valley suburbs!)
      22, 134, 150, 151,
      // Global cities with real underground Metro / Subway / Underground Shopping Passes (excludes Reykjavík 120, Dublin 121, Auckland 126, Luxembourg 128, Hawaiʻi 158!)
      24, 25, 26, 27, 35, 36, 37, 38, 39,
      112, 113, 114, 115, 116, 117, 118, 119, 122, 124, 125, 127, 129, 130, 131,
      154, 155, 156, 157
    ]);

    const subObj = subDistrict && subDistrict.subDistrict ? subDistrict.subDistrict : subDistrict;
    const subBlocked = Boolean(subObj && (subObj.isBusOnly || NO_UNDERGROUND_SUB_IDS.has(subObj.id)));

    let underKind = null;
    if (!subBlocked) {
      if (VAULT_ZONES.has(zone.id)) underKind = "vault";
      else if (CATACOMB_ZONES.has(zone.id)) underKind = "catacomb";
      else if (SERVER_TUNNEL_ZONES.has(zone.id)) underKind = "server_under";
      else if (CAVERN_ZONES.has(zone.id)) underKind = "cavern";
      else if (SUBWAY_TUNNEL_ZONES.has(zone.id)) underKind = "subway";
    }

    const hasUnderground = underKind !== null;
    const underEntryStyle = hasUnderground
      ? zone.id === 0 || underKind === "server_under"
        ? "manhole"
        : "stairs"
      : null;

    return {
      hasUpper: true,
      hasUnderground,
      upperKind,
      upperEntryStyle,
      underKind,
      underEntryStyle
    };
  }

  // --- 24 AUTHENTIC CITY-SPECIFIC UNDERGROUND PASS ARCHITECTURAL PROFILES ---
  function getUndergroundStyleProfile(zone, subDistrict = null) {
    const baseId = zone && zone.parentZoneId !== undefined ? zone.parentZoneId : zone ? zone.id : 0;
    const subObj = subDistrict && subDistrict.subDistrict ? subDistrict.subDistrict : subDistrict;
    const subId = (subObj && subObj.id) || (zone && zone.subDistrictId) || "";
    const subName = (subObj && (subObj.shortLabel || subObj.enName)) || (zone && zone.subDistrictName) || "";
    const uTheme = (zone && zone.theme) || "";
    const rawShort = subName || ((zone && zone.shortName) || "METRO").replace(/ B1.*$/i, "").trim();

    if (uTheme === "under_vault" || baseId === 1) {
      return {
        archId: "swiss_gold_vault",
        title: "PARADEPLATZ SWISS GOLD VAULT (B1)",
        subtitle: "Armored Granite Bank Bullion Hall • Circular Vault Doors & Laser Grid",
        badgeTag: "B1 GOLD VAULT",
        agency: "SWISS BULLION VAULT",
        signPrefix: "🏦 CH-VAULT",
        portalStyle: "swiss_vault",
        portalColor: "#ca8a04",
        floorColor: "#1e293b",
        floorTileCol: "#334155",
        floorGridStyle: "granite",
        wallBack: "#0f172a",
        wallArchFill: "#1e293b",
        wallTileCol: "#475569",
        pillarCol: "#334155",
        trimCol: "#eab308",
        accentCol: "#fde047",
        ceilingCol: "#090d16",
        lightCol: "#fde047",
        lightRgba: "rgba(250, 204, 21, 0.22)",
        hasTracks: false,
        detailKind: "vault",
        stationLabel: "PARADEPLATZ • BULLION VAULT B1"
      };
    }
    if (uTheme === "under_cavern" || [8, 78, 85, 144].includes(baseId)) {
      const isTahoe = baseId === 144;
      return {
        archId: "alpine_ice_cavern",
        title: isTahoe ? "SIERRA GRANITE ICE CAVERN (B1)" : "GLACIER ICE PALACE & CAVERN (B1)",
        subtitle: isTahoe ? "Subterranean Sierra Crystal Mine & Timber Shaft" : "Carved Glacial Ice Vaults • Glowing Alpine Crystal Grotto",
        badgeTag: "B1 ICE CAVERN",
        agency: isTahoe ? "SIERRA GROTTO" : "GLACIER PALACE",
        signPrefix: "❄️ CAVERN",
        portalStyle: "cavern",
        portalColor: "#0284c7",
        floorColor: "#164e63",
        floorTileCol: "#0e7490",
        floorGridStyle: "ice",
        wallBack: "#082f49",
        wallArchFill: "#0c4a6e",
        wallTileCol: "#38bdf8",
        pillarCol: "#0369a1",
        trimCol: "#7dd3fc",
        accentCol: "#bae6fd",
        ceilingCol: "#02182b",
        lightCol: "#38bdf8",
        lightRgba: "rgba(56, 189, 248, 0.26)",
        hasTracks: false,
        detailKind: "cavern",
        stationLabel: `${rawShort} • ICE PALACE B1`
      };
    }
    if (uTheme === "under_server" || [2, 11, 14, 43, 133].includes(baseId)) {
      const isCern = baseId === 14;
      return {
        archId: isCern ? "cern_lhc" : "tech_server",
        title: isCern ? "CERN LHC SUPERCONDUCTING RING (B1)" : `${rawShort} SUBTERRANEAN AI CONDUIT (B1)`,
        subtitle: isCern ? "27km Large Hadron Collider Dipole Tunnel • 100m Underground" : "Liquid-Cooled Fiber Conduit & Quantum Compute Bunker",
        badgeTag: isCern ? "B1 LHC RING" : "B1 AI TUNNEL",
        agency: isCern ? "CERN LHC-27KM" : "FIBER CORE",
        signPrefix: isCern ? "⚛️ LHC" : "⚡ CORE",
        portalStyle: "tech_hatch",
        portalColor: "#0284c7",
        floorColor: "#0f172a",
        floorTileCol: "#1e293b",
        floorGridStyle: "tech_grid",
        wallBack: "#020617",
        wallArchFill: "#0f172a",
        wallTileCol: isCern ? "#1d4ed8" : "#0e7490",
        pillarCol: "#1e293b",
        trimCol: isCern ? "#facc15" : "#22d3ee",
        accentCol: isCern ? "#38bdf8" : "#4ade80",
        ceilingCol: "#020617",
        lightCol: "#22d3ee",
        lightRgba: "rgba(34, 211, 238, 0.24)",
        hasTracks: false,
        detailKind: isCern ? "cern_lhc" : "server",
        stationLabel: isCern ? "CERN • LHC SECTOR 4–5 (-100M)" : `${rawShort} • AI COMPUTE B1`
      };
    }
    if (uTheme === "under_catacomb" || [21, 40, 111, 123].includes(baseId)) {
      if (baseId === 21) {
        return {
          archId: "paris_catacomb",
          title: "CATACOMBES DE PARIS & MÉTRO PASS (B1)",
          subtitle: "Lutetian Limestone Quarries • Hector Guimard Art Nouveau Entry",
          badgeTag: "B1 CATACOMBES",
          agency: "MÉTROPOLITAIN / CATACOMBES",
          signPrefix: "⚜️ PARIS",
          portalStyle: "paris_guimard",
          portalColor: "#15803d",
          floorColor: "#3f3a34",
          floorTileCol: "#57534e",
          floorGridStyle: "cobble_stone",
          wallBack: "#292524",
          wallArchFill: "#44403c",
          wallTileCol: "#d6c7ae",
          pillarCol: "#78716c",
          trimCol: "#b45309",
          accentCol: "#fb923c",
          ceilingCol: "#1c1917",
          lightCol: "#fb923c",
          lightRgba: "rgba(251, 146, 60, 0.24)",
          hasTracks: false,
          detailKind: "paris_catacomb",
          stationLabel: "ARRÊTE! CATACOMBES DE PARIS"
        };
      }
      if (baseId === 111) {
        return {
          archId: "rome_catacomb",
          title: "ROMA SOTTERRANEA • ROMAN CATACOMBS (B1)",
          subtitle: "Ancient Travertine & Opus Latericium Red-Brick Arches",
          badgeTag: "B1 CATACOMBE",
          agency: "ROMA SOTTERRANEA",
          signPrefix: "🏛️ SPQR",
          portalStyle: "stone_arch",
          portalColor: "#9a3412",
          floorColor: "#44342b",
          floorTileCol: "#6b4f3f",
          floorGridStyle: "roman_mosaic",
          wallBack: "#2d1d16",
          wallArchFill: "#4a2c20",
          wallTileCol: "#b45309",
          pillarCol: "#7c2d12",
          trimCol: "#f59e0b",
          accentCol: "#fde68a",
          ceilingCol: "#1c120d",
          lightCol: "#f59e0b",
          lightRgba: "rgba(245, 158, 11, 0.24)",
          hasTracks: false,
          detailKind: "rome_catacomb",
          stationLabel: "ROMA SOTTERRANEA • VIA APPIA B1"
        };
      }
      if (baseId === 123) {
        return {
          archId: "vienna_catacomb",
          title: "WIEN STEPHANSDOM & HOFBURG VAULTS (B1)",
          subtitle: "Imperial Baroque Vaulted Brick Cellars & Danube Passage",
          badgeTag: "B1 KATAKOMBEN",
          agency: "WIENER KATAKOMBEN",
          signPrefix: "👑 WIEN",
          portalStyle: "stone_arch",
          portalColor: "#92400e",
          floorColor: "#332c27",
          floorTileCol: "#574b42",
          floorGridStyle: "cobble_stone",
          wallBack: "#231e1b",
          wallArchFill: "#3b322b",
          wallTileCol: "#a16207",
          pillarCol: "#57534e",
          trimCol: "#eab308",
          accentCol: "#fef08a",
          ceilingCol: "#14110f",
          lightCol: "#fbbf24",
          lightRgba: "rgba(251, 191, 36, 0.22)",
          hasTracks: false,
          detailKind: "vienna_catacomb",
          stationLabel: "WIEN • STEPHANSDOM GEWÖLBE B1"
        };
      }
      return {
        archId: "zurich_crypt",
        title: "GROSSMÜNSTER ROMANESQUE CRYPT (B1)",
        subtitle: "12th-Century Medieval Sandstone Crypt & Limmat Passage",
        badgeTag: "B1 KRYPTA",
        agency: "ZÜRICH KRYPTA",
        signPrefix: "⛪ ZH",
        portalStyle: "stone_arch",
        portalColor: "#78350f",
        floorColor: "#33302c",
        floorTileCol: "#524c44",
        floorGridStyle: "cobble_stone",
        wallBack: "#1c1917",
        wallArchFill: "#332e29",
        wallTileCol: "#78716c",
        pillarCol: "#57534e",
        trimCol: "#d97706",
        accentCol: "#fed7aa",
        ceilingCol: "#12100e",
        lightCol: "#fb923c",
        lightRgba: "rgba(251, 146, 60, 0.22)",
        hasTracks: false,
        detailKind: "catacomb",
        stationLabel: "GROSSMÜNSTER • KRYPTA B1"
      };
    }

    // --- CITY-SPECIFIC SUBWAY / UNDERGROUND CONCOURSE & SHOPPING PASSES (EACH UNIQUE TO ITS REAL CITY!) ---
    if (baseId === 36) {
      return {
        archId: "london_tube",
        title: "LONDON UNDERGROUND • THE TUBE (B1)",
        subtitle: "Deep-Bore Glazed Cream Ceramic Vaults • Mind The Gap",
        badgeTag: "B1 TUBE",
        agency: "UNDERGROUND",
        signPrefix: "⭕",
        portalStyle: "london_roundel",
        portalColor: "#dc2626",
        floorColor: "#334155",
        floorTileCol: "#475569",
        floorGridStyle: "terrazzo",
        wallBack: "#1e293b",
        wallArchFill: "#f1ebd8",
        wallTileCol: "#e2d9c2",
        pillarCol: "#7f1d1d",
        trimCol: "#dc2626",
        accentCol: "#1d4ed8",
        ceilingCol: "#27272a",
        lightCol: "#fef3c7",
        lightRgba: "rgba(254, 243, 199, 0.20)",
        hasTracks: true,
        trainCol: "#dc2626",
        trainStripe: "#1d4ed8",
        detailKind: "london_tube",
        stationLabel: `${rawShort} • MIND THE GAP`
      };
    }
    if (baseId === 131) {
      return {
        archId: "nyc_mta",
        title: "NYC MTA SUBWAY • EXPRESS CONCOURSE (B1)",
        subtitle: "Riveted Green Steel I-Beams • White Subway Tile & Mosaic Bands",
        badgeTag: "B1 SUBWAY",
        agency: "MTA SUBWAY",
        signPrefix: "Ⓜ️",
        portalStyle: "nyc_globe",
        portalColor: "#15803d",
        floorColor: "#27272a",
        floorTileCol: "#3f3f46",
        floorGridStyle: "concrete",
        wallBack: "#18181b",
        wallArchFill: "#e2e8f0",
        wallTileCol: "#cbd5e1",
        pillarCol: "#14532d",
        trimCol: "#18181b",
        accentCol: "#facc15",
        ceilingCol: "#18181b",
        lightCol: "#fef9c3",
        lightRgba: "rgba(254, 249, 195, 0.18)",
        hasTracks: true,
        trainCol: "#cbd5e1",
        trainStripe: "#2563eb",
        detailKind: "nyc_mta",
        stationLabel: `${rawShort} • A C E / 1 2 3`
      };
    }
    if (baseId === 118) {
      return {
        archId: "stockholm_art",
        title: "STOCKHOLM TUNNELBANA • ART CAVE (B1)",
        subtitle: "World's Longest Art Gallery • Painted Cobalt Bedrock Vaults",
        badgeTag: "B1 T-BANA",
        agency: "SL TUNNELBANA",
        signPrefix: "🔵 T",
        portalStyle: "nordic_t",
        portalColor: "#0284c7",
        floorColor: "#1e293b",
        floorTileCol: "#334155",
        floorGridStyle: "granite",
        wallBack: "#0c2d57",
        wallArchFill: "#1d4ed8",
        wallTileCol: "#38bdf8",
        pillarCol: "#1e3a8a",
        trimCol: "#facc15",
        accentCol: "#93c5fd",
        ceilingCol: "#0a2140",
        lightCol: "#bae6fd",
        lightRgba: "rgba(125, 211, 252, 0.24)",
        hasTracks: true,
        trainCol: "#0284c7",
        trainStripe: "#f8fafc",
        detailKind: "stockholm_art",
        stationLabel: "T-CENTRALEN • TUNNELBANA"
      };
    }
    if (baseId === 26 || baseId === 155) {
      const isOsaka = baseId === 155;
      return {
        archId: isOsaka ? "osaka_namba" : "tokyo_chikagai",
        title: isOsaka ? "OSAKA NAMBA WALK • なんば地下街 (B1)" : "TOKYO CHIKAGAI • 東京地下街 & METRO (B1)",
        subtitle: isOsaka ? "Kansai Neon Underground Shopping Arcade & Midosuji Line" : "Shinjuku/Shibuya Gleaming Terrazzo Arcade, Vending & Metro Gates",
        badgeTag: isOsaka ? "B1 地下街" : "B1 地下街",
        agency: isOsaka ? "OSAKA METRO" : "TOKYO METRO",
        signPrefix: "出口",
        portalStyle: "jp_metro",
        portalColor: isOsaka ? "#dc2626" : "#0284c7",
        floorColor: "#cbd5e1",
        floorTileCol: "#e2e8f0",
        floorGridStyle: "terrazzo",
        wallBack: "#1e293b",
        wallArchFill: isOsaka ? "#fef3c7" : "#f1f5f9",
        wallTileCol: isOsaka ? "#fde68a" : "#e2e8f0",
        pillarCol: isOsaka ? "#b91c1c" : "#0369a1",
        trimCol: "#facc15",
        accentCol: isOsaka ? "#ef4444" : "#38bdf8",
        ceilingCol: "#334155",
        lightCol: "#ffffff",
        lightRgba: "rgba(255, 255, 255, 0.22)",
        hasTracks: true,
        trainCol: "#e2e8f0",
        trainStripe: isOsaka ? "#dc2626" : "#f97316",
        detailKind: isOsaka ? "osaka_namba" : "tokyo_chikagai",
        stationLabel: isOsaka ? "なんばウォーク • NAMBA / UMEDA B1" : `${rawShort} • 出口 EXIT B12`
      };
    }
    if (baseId === 156) {
      return {
        archId: "kyoto_porta",
        title: "KYOTO PORTA • 京都地下街 & KARASUMA (B1)",
        subtitle: "Cedar Timber Lattice, Stone Pavers & Warm Lantern Passage",
        badgeTag: "B1 京都地下",
        agency: "KYOTO SUBWAY",
        signPrefix: "京",
        portalStyle: "jp_metro",
        portalColor: "#15803d",
        floorColor: "#44403c",
        floorTileCol: "#57534e",
        floorGridStyle: "granite",
        wallBack: "#292524",
        wallArchFill: "#e7e5e4",
        wallTileCol: "#78350f",
        pillarCol: "#451a03",
        trimCol: "#15803d",
        accentCol: "#fde68a",
        ceilingCol: "#1c1917",
        lightCol: "#fef08a",
        lightRgba: "rgba(254, 240, 138, 0.22)",
        hasTracks: true,
        trainCol: "#e2e8f0",
        trainStripe: "#16a34a",
        detailKind: "kyoto_porta",
        stationLabel: "京都駅 PORTA • 烏丸線 KARASUMA"
      };
    }
    if (baseId === 24) {
      const yrdK = subObj && subObj.metroRegion === "HZ" ? "HZ" : subObj && subObj.metroRegion === "NB" ? "NB" : "SH";
      const cityCn = yrdK === "HZ" ? "杭州地铁 HANGZHOU" : yrdK === "NB" ? "宁波地铁 NINGBO" : "上海地铁 SHANGHAI";
      const lineAccent = yrdK === "HZ" ? "#e4004f" : yrdK === "NB" ? "#0284c7" : "#16a34a";
      return {
        archId: "shanghai_metro",
        title: `${cityCn} • MODERN METRO CONCOURSE (B1)`,
        subtitle: "Full-Height Glass Platform Screen Doors & Illuminated LED Strip Maps",
        badgeTag: yrdK === "HZ" ? "B1 杭州地铁" : yrdK === "NB" ? "B1 宁波地铁" : "B1 上海地铁",
        agency: cityCn,
        signPrefix: "🚇",
        portalStyle: "cn_metro",
        portalColor: lineAccent,
        floorColor: "#cbd5e1",
        floorTileCol: "#e2e8f0",
        floorGridStyle: "polished_marble",
        wallBack: "#1e293b",
        wallArchFill: "#f8fafc",
        wallTileCol: "#cbd5e1",
        pillarCol: "#475569",
        trimCol: lineAccent,
        accentCol: "#38bdf8",
        ceilingCol: "#1e293b",
        lightCol: "#f0f9ff",
        lightRgba: "rgba(224, 242, 254, 0.24)",
        hasTracks: true,
        trainCol: "#f8fafc",
        trainStripe: lineAccent,
        detailKind: "china_psd",
        stationLabel: `${rawShort} • ${cityCn} B1`
      };
    }
    if (baseId === 124) {
      return {
        archId: "beijing_imperial",
        title: "BEIJING SUBWAY • 北京地铁文化大厅 (B1)",
        subtitle: "Imperial Crimson Columns, Carved Gold Reliefs & Bright Marble Hall",
        badgeTag: "B1 北京地铁",
        agency: "北京地铁 BJSUBWAY",
        signPrefix: "🚇 京",
        portalStyle: "cn_metro",
        portalColor: "#b91c1c",
        floorColor: "#d6d3d1",
        floorTileCol: "#e7e5e4",
        floorGridStyle: "polished_marble",
        wallBack: "#450a0a",
        wallArchFill: "#fef3c7",
        wallTileCol: "#b91c1c",
        pillarCol: "#991b1b",
        trimCol: "#eab308",
        accentCol: "#fde047",
        ceilingCol: "#1c1917",
        lightCol: "#fef3c7",
        lightRgba: "rgba(254, 243, 199, 0.22)",
        hasTracks: true,
        trainCol: "#f8fafc",
        trainStripe: "#dc2626",
        detailKind: "beijing_imperial",
        stationLabel: `${rawShort} • 北京地铁 B1`
      };
    }
    if (baseId === 125) {
      const hkCol = subId === "tsimshatsui" ? "#047857" : subId === "mongkok" ? "#b91c1c" : "#1d4ed8";
      return {
        archId: "hongkong_mtr",
        title: "HONG KONG MTR • 港鐵地下大堂 (B1)",
        subtitle: "Signature Single-Color Mosaic Tiles & Calligraphic Brushstroke Wall",
        badgeTag: "B1 港鐵MTR",
        agency: "港鐵 MTR",
        signPrefix: "Ⓜ️ 港鐵",
        portalStyle: "cn_metro",
        portalColor: "#b91c1c",
        floorColor: "#94a3b8",
        floorTileCol: "#cbd5e1",
        floorGridStyle: "terrazzo",
        wallBack: "#0f172a",
        wallArchFill: hkCol,
        wallTileCol: hkCol,
        pillarCol: "#e2e8f0",
        trimCol: "#ffffff",
        accentCol: "#f8fafc",
        ceilingCol: "#1e293b",
        lightCol: "#ffffff",
        lightRgba: "rgba(255, 255, 255, 0.22)",
        hasTracks: true,
        trainCol: "#e2e8f0",
        trainStripe: "#dc2626",
        detailKind: "hongkong_mtr",
        stationLabel: `中環 / ${rawShort} • 港鐵 MTR`
      };
    }
    if (baseId === 39 || baseId === 157) {
      const isBusan = baseId === 157;
      return {
        archId: isBusan ? "busan_seomyeon" : "seoul_mall",
        title: isBusan ? "BUSAN SEOMYEON • 서면 지하상가 (B1)" : "SEOUL GANGNAM • 강남 지하상가 & METRO (B1)",
        subtitle: "Bright Korean Underground Fashion Arcade, Neon Boutiques & PSD",
        badgeTag: isBusan ? "B1 서면지하" : "B1 지하상가",
        agency: isBusan ? "부산도시철도" : "서울교통공사",
        signPrefix: "출구",
        portalStyle: "kr_metro",
        portalColor: isBusan ? "#f97316" : "#0284c7",
        floorColor: "#cbd5e1",
        floorTileCol: "#e2e8f0",
        floorGridStyle: "polished_marble",
        wallBack: "#1e293b",
        wallArchFill: "#f8fafc",
        wallTileCol: "#bae6fd",
        pillarCol: isBusan ? "#ea580c" : "#0284c7",
        trimCol: "#38bdf8",
        accentCol: "#f472b6",
        ceilingCol: "#1e293b",
        lightCol: "#ffffff",
        lightRgba: "rgba(240, 249, 255, 0.24)",
        hasTracks: true,
        trainCol: "#f1f5f9",
        trainStripe: isBusan ? "#f97316" : "#16a34a",
        detailKind: "korea_mall",
        stationLabel: isBusan ? "서면 지하상가 • SEOMYEON B1" : `${rawShort} • 출구 EXIT B1`
      };
    }
    if (baseId === 25) {
      return {
        archId: "singapore_mrt",
        title: "SINGAPORE MRT • BIOPHILIC CONCOURSE (B1)",
        subtitle: "Spotless White Marble, Living Fern Wall Panels & Glass PSD",
        badgeTag: "B1 MRT",
        agency: "SMRT SINGAPORE",
        signPrefix: "🌿 MRT",
        portalStyle: "cn_metro",
        portalColor: "#15803d",
        floorColor: "#e2e8f0",
        floorTileCol: "#f1f5f9",
        floorGridStyle: "polished_marble",
        wallBack: "#0f172a",
        wallArchFill: "#f8fafc",
        wallTileCol: "#15803d",
        pillarCol: "#334155",
        trimCol: "#22c55e",
        accentCol: "#4ade80",
        ceilingCol: "#1e293b",
        lightCol: "#ffffff",
        lightRgba: "rgba(255, 255, 255, 0.22)",
        hasTracks: true,
        trainCol: "#f8fafc",
        trainStripe: "#16a34a",
        detailKind: "singapore_bio",
        stationLabel: `${rawShort} • SINGAPORE MRT B1`
      };
    }
    if (baseId === 130) {
      return {
        archId: "dubai_metro",
        title: "DUBAI METRO • GOLDEN MASHRABIYA HALL (B1)",
        subtitle: "Champagne-Gold Arabesque Lattice Arches & Travertine Marble",
        badgeTag: "B1 DUBAI METRO",
        agency: "RTA DUBAI METRO",
        signPrefix: "✦ RTA",
        portalStyle: "dubai_gold",
        portalColor: "#ca8a04",
        floorColor: "#e7dbc5",
        floorTileCol: "#f5efe0",
        floorGridStyle: "polished_marble",
        wallBack: "#1e293b",
        wallArchFill: "#f5e6c8",
        wallTileCol: "#ca8a04",
        pillarCol: "#b45309",
        trimCol: "#facc15",
        accentCol: "#06b6d4",
        ceilingCol: "#0c4a6e",
        lightCol: "#fef3c7",
        lightRgba: "rgba(254, 243, 199, 0.24)",
        hasTracks: true,
        trainCol: "#f8fafc",
        trainStripe: "#06b6d4",
        detailKind: "dubai_mashrabiya",
        stationLabel: `${rawShort} • RTA METRO B1`
      };
    }
    if (baseId === 113) {
      return {
        archId: "berlin_ubahn",
        title: "BERLIN U-BAHN • ALEXANDERPLATZ PASSAGE (B1)",
        subtitle: "Iconic Canary-Yellow Glazed Tiles, Iron Pillars & BVG U-Bahn",
        badgeTag: "B1 U-BAHN",
        agency: "BVG U-BAHN",
        signPrefix: "🟦 U",
        portalStyle: "german_ubahn",
        portalColor: "#1d4ed8",
        floorColor: "#334155",
        floorTileCol: "#475569",
        floorGridStyle: "concrete",
        wallBack: "#1e293b",
        wallArchFill: "#facc15",
        wallTileCol: "#eab308",
        pillarCol: "#3f6212",
        trimCol: "#0f172a",
        accentCol: "#fde047",
        ceilingCol: "#1e293b",
        lightCol: "#fef9c3",
        lightRgba: "rgba(254, 249, 195, 0.22)",
        hasTracks: true,
        trainCol: "#facc15",
        trainStripe: "#0f172a",
        detailKind: "berlin_ubahn",
        stationLabel: `${rawShort} • U2 / U5 / U8`
      };
    }
    if (baseId === 35) {
      return {
        archId: "munich_ubahn",
        title: "MÜNCHEN MVG U-BAHN • MARIENPLATZ (B1)",
        subtitle: "Vivid Cobalt-Blue & Signal-Orange Enamel Panels • Giant Dome Lamps",
        badgeTag: "B1 U-BAHN",
        agency: "MVG MÜNCHEN",
        signPrefix: "🟦 U",
        portalStyle: "german_ubahn",
        portalColor: "#1d4ed8",
        floorColor: "#334155",
        floorTileCol: "#475569",
        floorGridStyle: "terrazzo",
        wallBack: "#0f172a",
        wallArchFill: "#ea580c",
        wallTileCol: "#1d4ed8",
        pillarCol: "#1e3a8a",
        trimCol: "#f97316",
        accentCol: "#38bdf8",
        ceilingCol: "#0f172a",
        lightCol: "#fb923c",
        lightRgba: "rgba(251, 146, 60, 0.24)",
        hasTracks: true,
        trainCol: "#1d4ed8",
        trainStripe: "#f8fafc",
        detailKind: "munich_ubahn",
        stationLabel: "MARIENPLATZ • U3 / U6"
      };
    }
    if (baseId === 154) {
      return {
        archId: "frankfurt_bebene",
        title: "FRANKFURT HAUPTWACHE • B-EBENE (B1)",
        subtitle: "Financial Hub Subterranean Shopping Concourse • U-Bahn & S-Bahn",
        badgeTag: "B1 B-EBENE",
        agency: "RMV U/S-BAHN",
        signPrefix: "🟦 U/S",
        portalStyle: "german_ubahn",
        portalColor: "#1d4ed8",
        floorColor: "#94a3b8",
        floorTileCol: "#cbd5e1",
        floorGridStyle: "granite",
        wallBack: "#1e293b",
        wallArchFill: "#e2e8f0",
        wallTileCol: "#64748b",
        pillarCol: "#334155",
        trimCol: "#15803d",
        accentCol: "#38bdf8",
        ceilingCol: "#1e293b",
        lightCol: "#f8fafc",
        lightRgba: "rgba(241, 245, 249, 0.22)",
        hasTracks: true,
        trainCol: "#0d9488",
        trainStripe: "#f8fafc",
        detailKind: "frankfurt_bebene",
        stationLabel: "HAUPTWACHE • B-EBENE U/S"
      };
    }
    if (baseId === 116) {
      return {
        archId: "lisbon_azulejo",
        title: "METRO DE LISBOA • AZULEJO GALLERY (B1)",
        subtitle: "Hand-Painted Cobalt-Blue Ceramic Tile Murals & Vaulted Arches",
        badgeTag: "B1 METRO",
        agency: "METRO LISBOA",
        signPrefix: "Ⓜ️",
        portalStyle: "azulejo",
        portalColor: "#0284c7",
        floorColor: "#cbd5e1",
        floorTileCol: "#e2e8f0",
        floorGridStyle: "granite",
        wallBack: "#1e3a8a",
        wallArchFill: "#eff6ff",
        wallTileCol: "#1d4ed8",
        pillarCol: "#1e40af",
        trimCol: "#38bdf8",
        accentCol: "#facc15",
        ceilingCol: "#1e293b",
        lightCol: "#f0f9ff",
        lightRgba: "rgba(186, 230, 253, 0.22)",
        hasTracks: true,
        trainCol: "#e2e8f0",
        trainStripe: "#dc2626",
        detailKind: "lisbon_azulejo",
        stationLabel: "BAIXA-CHIADO • AZULEJO B1"
      };
    }
    if ([117, 119, 122].includes(baseId)) {
      const isHel = baseId === 122;
      const isCph = baseId === 119;
      return {
        archId: "nordic_metro",
        title: isHel ? "HELSINKI METRO • KAMPPI GRANITE HALL (B1)" : isCph ? "KØBENHAVN METRO • DAYLIGHT PRISM (B1)" : "OSLO T-BANE • NATIONALTHEATRET (B1)",
        subtitle: isHel ? "Deep Carved Finnish Granite & Vivid Orange Metro Accents" : isCph ? "Scandinavian Glass Skylight Shafts & Concrete Minimalism" : "Nordic Birch-Slat Ceilings & Carved Granite Concourse",
        badgeTag: isHel ? "B1 METRO" : isCph ? "B1 METRO" : "B1 T-BANE",
        agency: isHel ? "HSL METRO" : isCph ? "CPH METRO" : "RUTER T-BANE",
        signPrefix: isHel ? "🟧 M" : isCph ? "Ⓜ️" : "🔵 T",
        portalStyle: isHel ? "helsinki_m" : "nordic_t",
        portalColor: isHel ? "#ea580c" : "#0284c7",
        floorColor: "#94a3b8",
        floorTileCol: "#cbd5e1",
        floorGridStyle: "granite",
        wallBack: "#1e293b",
        wallArchFill: isCph ? "#f1f5f9" : "#d6d3d1",
        wallTileCol: isHel ? "#ea580c" : "#64748b",
        pillarCol: "#475569",
        trimCol: isHel ? "#f97316" : "#38bdf8",
        accentCol: isHel ? "#fb923c" : "#bae6fd",
        ceilingCol: isCph ? "#334155" : "#1e293b",
        lightCol: "#f8fafc",
        lightRgba: "rgba(224, 242, 254, 0.26)",
        hasTracks: true,
        trainCol: isHel ? "#f97316" : "#e2e8f0",
        trainStripe: isHel ? "#0f172a" : "#0284c7",
        detailKind: isCph ? "cph_skylight" : "nordic_granite",
        stationLabel: isHel ? "RAUTATIENTORI • HSL METRO" : isCph ? "KONGENS NYTORV • CPH METRO" : "OSLO S / NATIONALTHEATRET T"
      };
    }
    if ([22, 134, 150, 151].includes(baseId)) {
      return {
        archId: "sf_bart",
        title: `SF BAY BART • ${rawShort} UNDERGROUND (B1)`,
        subtitle: "1970s Coffered Brutalist Concrete Ceiling & Travertine Concourse",
        badgeTag: "B1 BART",
        agency: "BART / MUNI",
        signPrefix: "🚆 BART",
        portalStyle: "bart",
        portalColor: "#0284c7",
        floorColor: "#57534e",
        floorTileCol: "#78716c",
        floorGridStyle: "concrete",
        wallBack: "#292524",
        wallArchFill: "#d6c7b2",
        wallTileCol: "#a8a29e",
        pillarCol: "#57534e",
        trimCol: "#0ea5e9",
        accentCol: "#38bdf8",
        ceilingCol: "#1c1917",
        lightCol: "#fde68a",
        lightRgba: "rgba(253, 230, 138, 0.20)",
        hasTracks: true,
        trainCol: "#e2e8f0",
        trainStripe: "#0ea5e9",
        detailKind: "sf_bart",
        stationLabel: `${rawShort} • BART STATION B1`
      };
    }
    if (baseId === 37 || baseId === 38) {
      const isVan = baseId === 38;
      return {
        archId: isVan ? "vancouver_skytrain" : "toronto_path",
        title: isVan ? "VANCOUVER CANADA LINE & PACIFIC CENTRE (B1)" : "TORONTO PATH & TTC SUBWAY (B1)",
        subtitle: isVan ? "Pacific Cedar Acoustic Soffit & Glass Waterfront Concourse" : "Iconic Vitrolite Cream Tiles, TTC Red Chevron & PATH Pedestrian City",
        badgeTag: isVan ? "B1 CANADA LINE" : "B1 PATH / TTC",
        agency: isVan ? "TRANSLINK" : "TTC / PATH",
        signPrefix: isVan ? "🚆" : "🍁 TTC",
        portalStyle: isVan ? "cn_metro" : "ttc_path",
        portalColor: isVan ? "#0284c7" : "#dc2626",
        floorColor: "#cbd5e1",
        floorTileCol: "#e2e8f0",
        floorGridStyle: "terrazzo",
        wallBack: "#1e293b",
        wallArchFill: isVan ? "#e2e8f0" : "#ecfdf5",
        wallTileCol: isVan ? "#92400e" : "#a7f3d0",
        pillarCol: isVan ? "#78350f" : "#991b1b",
        trimCol: isVan ? "#0284c7" : "#dc2626",
        accentCol: isVan ? "#38bdf8" : "#f87171",
        ceilingCol: "#1e293b",
        lightCol: "#ffffff",
        lightRgba: "rgba(241, 245, 249, 0.22)",
        hasTracks: true,
        trainCol: "#e2e8f0",
        trainStripe: isVan ? "#0284c7" : "#dc2626",
        detailKind: isVan ? "nordic_granite" : "toronto_ttc",
        stationLabel: isVan ? "WATERFRONT • CANADA LINE B1" : "UNION • TTC / PATH B1"
      };
    }
    if ([0, 4, 10, 13, 28, 31, 45, 52, 106].includes(baseId)) {
      const isLaus = baseId === 52 || baseId === 106;
      return {
        archId: "zurich_shopville",
        title: baseId === 0 ? "ZÜRICH HB • SHOPVILLE & S-BAHN (B1)" : isLaus ? "LAUSANNE MÉTRO M2 • UNDERGROUND (B1)" : `${rawShort} • SBB UNTERFÜHRUNG (B1)`,
        subtitle: baseId === 0 ? "Swiss Jura Granite Shopping Passage, Mondaine Clocks & S-Bahn Tracks" : "Precision Swiss Railway Underpass, Blue SBB Signage & Boutiques",
        badgeTag: baseId === 0 ? "B1 SHOPVILLE" : isLaus ? "B1 MÉTRO M2" : "B1 SBB PASS",
        agency: isLaus ? "TL MÉTRO M2" : "SBB CFF FFS",
        signPrefix: "🇨🇭 SBB",
        portalStyle: "swiss_sbb",
        portalColor: "#005bbb",
        floorColor: "#94a3b8",
        floorTileCol: "#cbd5e1",
        floorGridStyle: "granite",
        wallBack: "#1e293b",
        wallArchFill: "#e2e8f0",
        wallTileCol: "#cbd5e1",
        pillarCol: "#334155",
        trimCol: "#005bbb",
        accentCol: "#dc2626",
        ceilingCol: "#1e293b",
        lightCol: "#ffffff",
        lightRgba: "rgba(248, 250, 252, 0.22)",
        hasTracks: true,
        trainCol: "#f8fafc",
        trainStripe: "#dc2626",
        detailKind: "swiss_shopville",
        stationLabel: baseId === 0 ? "SHOPVILLE • GLEIS 31–34" : `${rawShort} • SBB B1`
      };
    }

    // Tailored European / Sydney Metro Concourse (Milan, Madrid, Barcelona, Amsterdam, Brussels, Sydney)
    const isSyd = baseId === 27;
    const isMil = baseId === 112;
    const isSpa = baseId === 114 || baseId === 115;
    return {
      archId: isSyd ? "sydney_sandstone" : isMil ? "milan_albini" : "euro_metro",
      title: `${rawShort} • UNDERGROUND METRO PASS (B1)`,
      subtitle: isSyd ? "Warm Sydney Sandstone & Opal Metro Concourse" : isMil ? "Iconic Milanese Red-Handrail Albini Metro Design" : "European Vaulted Ceramic Metro Passage",
      badgeTag: "B1 METRO",
      agency: isSyd ? "SYDNEY METRO" : isMil ? "ATM MILANO" : isSpa ? "METRO" : "METRO",
      signPrefix: "Ⓜ️",
      portalStyle: "euro_metro",
      portalColor: isMil ? "#dc2626" : isSyd ? "#0284c7" : "#1d4ed8",
      floorColor: isSyd ? "#a89274" : "#475569",
      floorTileCol: isSyd ? "#cbb89d" : "#64748b",
      floorGridStyle: "terrazzo",
      wallBack: "#1e293b",
      wallArchFill: isSyd ? "#e8dcc4" : "#e2e8f0",
      wallTileCol: isMil ? "#dc2626" : isSpa ? "#eab308" : "#94a3b8",
      pillarCol: isMil ? "#991b1b" : "#334155",
      trimCol: isMil ? "#ef4444" : "#38bdf8",
      accentCol: "#fde047",
      ceilingCol: "#0f172a",
      lightCol: "#fef9c3",
      lightRgba: "rgba(254, 249, 195, 0.20)",
      hasTracks: true,
      trainCol: "#f1f5f9",
      trainStripe: isMil ? "#dc2626" : "#0284c7",
      detailKind: isMil ? "milan_albini" : "euro_metro",
      stationLabel: `${rawShort} • METRO B1`
    };
  }

  // --- CITY-SPECIFIC ROOFTOP, SKYBRIDGE & ALPINE RIDGE ARCHITECTURAL PROFILES ---
  function getRooftopStyleProfile(zone, subDistrict = null) {
    const baseId = zone && zone.parentZoneId !== undefined ? zone.parentZoneId : zone ? zone.id : 0;
    const uTheme = (zone && zone.theme) || "upper_rooftop";
    const subObj = subDistrict && subDistrict.subDistrict ? subDistrict.subDistrict : subDistrict;
    const subName = (subObj && (subObj.shortLabel || subObj.enName)) || (zone && zone.subDistrictName) || "";
    const cityName = (zone && zone.city) || "CITY";

    if (uTheme === "upper_ridge") {
      return {
        styleId: "alpine_ridge",
        deckColor: "#6b665e",
        deckAccent: "#8c857b",
        deckPattern: "granite_trail",
        parapetCol: "#78350f",
        railCol: "#b45309",
        skylineKind: "alps_peaks",
        featureKind: "alpine_ridge",
        cityTag: subName || cityName
      };
    }
    if (uTheme === "upper_skybridge") {
      return {
        styleId: "tech_skybridge",
        deckColor: "#334155",
        deckAccent: "#38bdf8",
        deckPattern: "glass_steel",
        parapetCol: "#0f172a",
        railCol: "#38bdf8",
        skylineKind: "tech_campus",
        featureKind: "tech_skybridge",
        cityTag: subName || cityName
      };
    }
    if ([131, 37, 38].includes(baseId)) {
      return {
        styleId: "nyc_watertower",
        deckColor: "#475569",
        deckAccent: "#64748b",
        deckPattern: "tar_gravel",
        parapetCol: "#7f1d1d",
        railCol: "#94a3b8",
        skylineKind: baseId === 131 ? "nyc" : baseId === 37 ? "toronto" : "vancouver",
        featureKind: "watertower_brick",
        cityTag: subName || cityName
      };
    }
    if ([25, 130, 27, 158].includes(baseId)) {
      return {
        styleId: "tropical_skygarden",
        deckColor: "#927656",
        deckAccent: "#15803d",
        deckPattern: "teak_garden",
        parapetCol: "#334155",
        railCol: "#7dd3fc",
        skylineKind: baseId === 25 ? "singapore" : baseId === 130 ? "dubai" : baseId === 27 ? "sydney" : "hawaii",
        featureKind: "skygarden_pool",
        cityTag: subName || cityName
      };
    }
    if ([24, 26, 39, 124, 125, 155, 157].includes(baseId)) {
      return {
        styleId: "asian_neon_helipad",
        deckColor: "#4b5563",
        deckAccent: "#10b981",
        deckPattern: "waterproof_concrete",
        parapetCol: "#334155",
        railCol: "#cbd5e1",
        skylineKind: baseId === 24 ? "shanghai" : baseId === 26 || baseId === 155 ? "tokyo" : baseId === 125 ? "hongkong" : baseId === 39 || baseId === 157 ? "seoul" : "beijing",
        featureKind: "neon_helipad",
        cityTag: subName || cityName
      };
    }
    return {
      styleId: "euro_mansard_terrace",
      deckColor: "#64748b",
      deckAccent: "#94a3b8",
      deckPattern: "zinc_terrace",
      parapetCol: "#cbd5e1",
      railCol: "#334155",
      skylineKind: baseId === 21 ? "paris" : baseId === 36 ? "london" : baseId === 156 ? "kyoto" : "swiss_euro",
      featureKind: "euro_terrace",
      cityTag: subName || cityName
    };
  }

  function getZoneVerticalPortalAnchors(baseZone, subDistrict = null) {
    const spec = zoneSupportsVerticalScenes(baseZone, subDistrict);
    if (!baseZone || (!spec.hasUpper && !spec.hasUnderground)) {
      return { spec, upX: null, downX: null, upZ: 458, downZ: 468 };
    }
    const cPostX = getCantonPostX(baseZone);
    const microDockX = getZoneMicromobilityDockX(baseZone);
    const blockedXs = [
      ...(baseZone.doors || []).map((d) => d.x),
      ...(baseZone.transitStops || []).map((s) => s.x),
      ...(baseZone.elevators || []).map((e) => e.x),
      baseZone.foxtrailPost ? baseZone.foxtrailPost.x : -999,
      cPostX !== null ? cPostX : -999,
      microDockX !== null ? microDockX : -999
    ];
    const findPortalX = (preferred, extraBlocked = [], minGap = 135) => {
      const allBlocked = [...blockedXs, ...extraBlocked];
      for (const offset of [0, 125, -125, 240, -240, 360, -360, 480, -480]) {
        const cand = Math.max(250, Math.min(baseZone.width - 250, preferred + offset));
        if (allBlocked.every((bx) => Math.abs(cand - bx) >= minGap)) {
          return cand;
        }
      }
      return Math.max(250, Math.min(baseZone.width - 250, preferred));
    };

    const upX = spec.hasUpper ? findPortalX(Math.round(baseZone.width * 0.56), [], 130) : null;
    const downX = spec.hasUnderground
      ? findPortalX(Math.round(baseZone.width * 0.34), upX !== null ? [upX] : [], 165)
      : null;
    const maxDryZ = baseZone.hasSwimmableLake
      ? Math.min(502, (baseZone.waterZStart || (baseZone.isIndoorPool ? 492 : 536)) - 26)
      : 610;
    const upZ = Math.min(maxDryZ - 14, baseZone.hasSwimmableLake ? 452 : 458);
    const downZ =
      spec.underEntryStyle === "manhole"
        ? Math.min(maxDryZ, baseZone.hasSwimmableLake ? 486 : 546)
        : Math.min(maxDryZ - 8, baseZone.hasSwimmableLake ? 458 : 466);

    return { spec, upX, downX, upZ, downZ };
  }

  function buildRooftopVenueDoors(baseZone, subWidth, retX, subObj = null) {
    const city = String((baseZone && baseZone.city) || "").toLowerCase();
    const country = String((baseZone && baseZone.country) || "CH").toUpperCase();
    const subId = String((subObj && subObj.id) || "").toLowerCase();
    const isHZ = subId.includes("hangzhou") || subId.includes("xihu") || subId.includes("qianjiang") || subId.includes("alibaba");
    const isNB = subId.includes("ningbo") || subId.includes("cixi") || subId.includes("qianwan") || subId.includes("sanjiangkou");
    let barName = "🍸 SKYLINE ROOFTOP BAR";
    let restName = "🍽️ PANORAMIC TERRACE BISTRO";
    let barCol = "#b45309";
    let restCol = "#991b1b";

    if (country === "CH" || !baseZone.country) {
      if (city.includes("zürich") || city.includes("zurich") || baseZone.id <= 16) {
        barName = "🍸 CLOUDS & HILTL SKY BAR";
        restName = "🍽️ LIMMAT TERRACE RESTAURANT";
        barCol = "#0369a1"; restCol = "#991b1b";
      } else if (city.includes("geneva") || city.includes("genève")) {
        barName = "🍸 ROOFTOP°42 GENÈVE BAR";
        restName = "🍽️ LÉMAN TERRACE BISTRO";
      } else if (city.includes("basel")) {
        barName = "🍸 BAR ROUGE 31F SKY BAR";
        restName = "🍽️ RHEINBLICK ROOFTOP GRILL";
      } else {
        barName = "🍸 ALPENGLOW ROOFTOP BAR";
        restName = "🍽️ SWISS TERRACE RESTAURANT";
      }
    } else if (baseZone.id === 24 || city.includes("shanghai")) {
      if (isHZ) {
        barName = "🍸 QIANJIANG SKY LOUNGE (钱江云端酒吧)";
        restName = "🍽️ WEST LAKE TERRACE (西湖观景餐厅)";
        barCol = "#0284c7"; restCol = "#b45309";
      } else if (isNB) {
        barName = "🍸 SANJIANGKOU SKY BAR (三江口高空酒吧)";
        restName = "🍽️ HARBOUR TERRACE (甬江露台餐厅)";
        barCol = "#0369a1"; restCol = "#b91c1c";
      } else {
        barName = "🍸 FLAIR BUND SKY BAR (外滩云端酒吧)";
        restName = "🍽️ LUJIAZUI SKY BISTRO (陆家嘴观景餐厅)";
        barCol = "#be123c"; restCol = "#b45309";
      }
    } else if (baseZone.id === 124 || city.includes("beijing")) {
      barName = "🍸 ATMOSPHERE 80F BAR (国贸云酷酒吧)";
      restName = "🍽️ SANLITUN TERRACE (京城露台餐厅)";
      barCol = "#991b1b"; restCol = "#b45309";
    } else if (baseZone.id === 125 || country === "HK") {
      barName = "🍸 OZONE 118F SKY BAR (维港天际酒吧)";
      restName = "🍽️ HARBOUR TERRACE DINING (香港露台餐厅)";
      barCol = "#7c3aed"; restCol = "#be123c";
    } else if (country === "JP") {
      barName = city.includes("osaka") ? "🍸 NAMBA SKY BAR (難波ルーフトップ)" : "🍸 NEW YORK SKY BAR (東京屋上バー)";
      restName = city.includes("kyoto") ? "🍽️ KAMOGAWA TERRACE (京都テラス)" : "🍽️ SKYLINE TEPPAN GRILL (屋上レストラン)";
      barCol = "#1d4ed8"; restCol = "#b91c1c";
    } else if (country === "KR") {
      barName = "🍸 NAMSAN ROOFTOP BAR (루프탑 바)";
      restName = "🍽️ SEOUL SKY BISTRO (스카이 레스토랑)";
      barCol = "#0284c7"; restCol = "#be123c";
    } else if (country === "FR") {
      barName = "🍸 LE PERCHOIR ROOFTOP BAR";
      restName = "🍽️ TERRASSE PANORAMIQUE";
      barCol = "#7c2d12"; restCol = "#1e3a8a";
    } else if (country === "GB") {
      barName = "🍸 SKY GARDEN COCKTAIL BAR";
      restName = "🍽️ DUCK & WAFFLE TERRACE";
      barCol = "#065f46"; restCol = "#991b1b";
    } else if (country === "US") {
      if (city.includes("new york") || baseZone.id === 131) {
        barName = "🍸 230 FIFTH ROOFTOP BAR";
        restName = "🍽️ MANHATTAN SKYLINE GRILL";
      } else if (city.includes("honolulu") || city.includes("hawaii")) {
        barName = "🍸 WAIKIKI SUNSET TIKI BAR";
        restName = "🍽️ ALOHA OCEAN TERRACE";
        barCol = "#0d9488"; restCol = "#ea580c";
      } else {
        barName = "🍸 BAYVIEW ROOFTOP COCKTAIL BAR";
        restName = "🍽️ CALIFORNIA TERRACE KITCHEN";
        barCol = "#0369a1"; restCol = "#c2410c";
      }
    } else if (country === "SG") {
      barName = "🍸 CÉ LA VI SKYPARK BAR";
      restName = "🍽️ MARINA BAY SKY BISTRO";
      barCol = "#0284c7"; restCol = "#be123c";
    } else if (country === "AE") {
      barName = "🍸 AT.MOSPHERE BURJ SKY BAR";
      restName = "🍽️ PALM VIEW TERRACE GRILL";
      barCol = "#b45309"; restCol = "#0f766e";
    } else if (country === "DE" || country === "AT") {
      barName = "🍸 SKYLINE ROOFTOP BAR";
      restName = "🍽️ DACHTERRASSE RESTAURANT";
      barCol = "#1e40af"; restCol = "#991b1b";
    } else if (country === "CA") {
      barName = "🍸 HARBOURFRONT SKY LOUNGE";
      restName = "🍽️ CANOE ROOFTOP TERRACE";
    } else if (country === "ES" || country === "IT" || country === "PT") {
      barName = "🍸 TERRAZZA APERITIVO BAR";
      restName = "🍽️ RISTORANTE PANORAMICO";
      barCol = "#c2410c"; restCol = "#991b1b";
    }

    const safeSlot = (preferred, otherBlocked = []) => {
      const blocked = [retX, ...otherBlocked].filter((v) => typeof v === "number");
      for (const off of [0, -180, 180, -320, 320, -460, 460]) {
        const cx = Math.max(300, Math.min(subWidth - 300, Math.round(preferred + off)));
        if (blocked.every((bx) => Math.abs(cx - bx) >= 220)) return cx;
      }
      return Math.max(300, Math.min(subWidth - 300, Math.round(preferred)));
    };
    const barX = safeSlot(subWidth * 0.30);
    const restX = safeSlot(subWidth * 0.72, [barX]);
    return [
      {
        x: barX,
        z: 452,
        exitZ: 492,
        label: barName,
        shopId: "rooftop_sky_bar",
        venueKind: "rooftop_bar",
        color: barCol
      },
      {
        x: restX,
        z: 452,
        exitZ: 492,
        label: restName,
        shopId: "rooftop_terrace_dining",
        venueKind: "rooftop_restaurant",
        color: restCol
      }
    ];
  }

  function buildUnderpassStoreDoors(baseZone, subWidth, retX, subObj = null) {
    const city = String((baseZone && baseZone.city) || "").toLowerCase();
    const country = String((baseZone && baseZone.country) || "CH").toUpperCase();
    let specs = [
      { label: "🏪 METRO EXPRESS MART", shopId: "underpass_convenience", storeKind: "convenience", color: "#16a34a" },
      { label: "☕ CONCOURSE BAKERY & CAFÉ", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#d97706" },
      { label: "🍜 UNDERPASS NOODLE BAR", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#dc2626" },
      { label: "🛍️ ARCADE BOOKS & GIFTS", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#0284c7" }
    ];

    if (country === "CH" || !baseZone.country) {
      specs = [
        { label: "🍫 SPRÜNGLI SHOPVILLE", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#003d82" },
        { label: "🛒 MIGROS / COOP PRONTO", shopId: "underpass_convenience", storeKind: "convenience", color: "#ea580c" },
        { label: "🥨 BREZELKÖNIG & GRILL", shopId: "underpass_swiss_pretzel_grill", storeKind: "bakery", color: "#b91c1c" },
        { label: "📚 ORELL FÜSSLI B1", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#0284c7" }
      ];
    } else if (baseZone.id === 24 || city.includes("shanghai")) {
      specs = [
        { label: "🏪 FAMILYMART 全家便利店", shopId: "underpass_convenience", storeKind: "convenience", color: "#16a34a" },
        { label: "🧋 HEYTEA 喜茶地下店", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#0f172a" },
        { label: "🥟 NANXIANG 小笼包馆", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#b91c1c" },
        { label: "🛍️ MINISO 名创优品", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#dc2626" }
      ];
    } else if (baseZone.id === 124 || city.includes("beijing")) {
      specs = [
        { label: "🏪 7-ELEVEN 地铁便利店", shopId: "underpass_convenience", storeKind: "convenience", color: "#ea580c" },
        { label: "🧋 NAYUKI 奈雪的茶", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#15803d" },
        { label: "🍜 OLD BEIJING 炸酱面馆", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#991b1b" },
        { label: "📚 XINHUA 地铁书屋", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#1d4ed8" }
      ];
    } else if (baseZone.id === 125 || country === "HK") {
      specs = [
        { label: "🏪 7-ELEVEN MTR SHOP", shopId: "underpass_convenience", storeKind: "convenience", color: "#ea580c" },
        { label: "🧋 LAN FONG YUEN 丝袜奶茶", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#b45309" },
        { label: "🥟 MAXIM'S 港式点心", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#dc2626" },
        { label: "🛍️ MANNINGS 万宁药妆", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#f97316" }
      ];
    } else if (country === "JP") {
      specs = [
        { label: "🏪 7-ELEVEN 地下街店", shopId: "underpass_convenience", storeKind: "convenience", color: "#16a34a" },
        { label: "☕ DOUTOR COFFEE ドトール", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#ca8a04" },
        { label: "🍜 ICHIRAN RAMEN 一蘭", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#b91c1c" },
        { label: "🛍️ MATSUMOTO KIYOSHI 薬局", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#1d4ed8" }
      ];
    } else if (country === "KR") {
      specs = [
        { label: "🏪 CU CONVENIENCE 편의점", shopId: "underpass_convenience", storeKind: "convenience", color: "#7c3aed" },
        { label: "☕ MEGA COFFEE 메가커피", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#ca8a04" },
        { label: "🍜 MYEONGDONG 떡볶이", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#dc2626" },
        { label: "🛍️ OLIVE YOUNG 올리브영", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#65a30d" }
      ];
    } else if (country === "CA") {
      specs = [
        { label: "☕ TIM HORTONS PATH", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#b91c1c" },
        { label: "🏪 SHOPPERS DRUG MART", shopId: "underpass_convenience", storeKind: "convenience", color: "#dc2626" },
        { label: "🍔 PATH FOOD HALL", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#ea580c" },
        { label: "📚 INDIGO BOOKS PATH", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#1d4ed8" }
      ];
    } else if (country === "GB") {
      specs = [
        { label: "☕ PRET A MANGER", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#7f1d1d" },
        { label: "🏪 M&S SIMPLY FOOD", shopId: "underpass_convenience", storeKind: "convenience", color: "#15803d" },
        { label: "🥧 CORNISH PASTY CO.", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#b45309" },
        { label: "📚 WHSMITH STATION", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#1e40af" }
      ];
    } else if (country === "FR") {
      specs = [
        { label: "🥐 PAUL BOULANGERIE", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#1c1917" },
        { label: "🏪 MONOP' DAILY", shopId: "underpass_convenience", storeKind: "convenience", color: "#dc2626" },
        { label: "🥖 CRÊPERIE DU MÉTRO", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#b45309" },
        { label: "📚 RELAY PRESSE & BOOKS", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#b91c1c" }
      ];
    } else if (country === "US") {
      specs = [
        { label: "☕ DUNKIN' / BLUE BOTTLE", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#ea580c" },
        { label: "🏪 HUDSON NEWSSTAND", shopId: "underpass_convenience", storeKind: "convenience", color: "#0369a1" },
        { label: "🍕 CONCOURSE SLICE & DELI", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#b91c1c" },
        { label: "🛍️ METRO BOOKS & TECH", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#1d4ed8" }
      ];
    } else if (country === "DE" || country === "AT") {
      specs = [
        { label: "🥨 BACKWERK BÄCKEREI", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#b45309" },
        { label: "🏪 REWE TO GO", shopId: "underpass_convenience", storeKind: "convenience", color: "#dc2626" },
        { label: "🌭 CURRYWURST EXPRESS", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#ca8a04" },
        { label: "📚 HUGENDUBEL B-EBENE", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#0369a1" }
      ];
    } else if (country === "SG") {
      specs = [
        { label: "☕ YA KUN KAYA TOAST", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#78350f" },
        { label: "🏪 7-ELEVEN MRT LINK", shopId: "underpass_convenience", storeKind: "convenience", color: "#16a34a" },
        { label: "🥟 OLD CHANG KEE", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#ca8a04" },
        { label: "🛍️ WATSONS LINKWAY", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#0d9488" }
      ];
    } else if (country === "AE") {
      specs = [
        { label: "☕ BATEEL METRO CAFÉ", shopId: "underpass_bakery_cafe", storeKind: "bakery", color: "#92400e" },
        { label: "🏪 ZOOM METRO MART", shopId: "underpass_convenience", storeKind: "convenience", color: "#15803d" },
        { label: "🥙 SHAWARMA STATION", shopId: "underpass_noodle_bistro", storeKind: "noodle", color: "#b91c1c" },
        { label: "🛍️ DUBAI CONCOURSE BOUTIQUE", shopId: "underpass_lifestyle_store", storeKind: "boutique", color: "#ca8a04" }
      ];
    }

    const slots = [];
    // Full-scale 320px-wide architectural anchor stores embedded deeply into the North Mall Wall (z = 294),
    // leaving a spacious Central Atrium Plaza around x = subWidth * 0.50 for the ▲ 1F STREET Skylight Escalator!
    const anchorXs = [
      Math.round(subWidth * 0.16),
      Math.round(subWidth * 0.37),
      Math.round(subWidth * 0.63),
      Math.round(subWidth * 0.84)
    ];
    for (let i = 0; i < specs.length; i++) {
      slots.push({
        x: anchorXs[i],
        z: 294,
        exitZ: 342,
        storeWidth: 320,
        ...specs[i]
      });
    }
    return slots;
  }

  function buildSubLevelZone(baseZone, verticalLevel, subDistrict = null) {
    if (!baseZone || !verticalLevel) return baseZone;
    const spec = zoneSupportsVerticalScenes(baseZone, subDistrict);
    if (verticalLevel > 0 && !spec.hasUpper) return baseZone;
    if (verticalLevel < 0 && !spec.hasUnderground) return baseZone;

    const subObj = subDistrict && subDistrict.subDistrict ? subDistrict.subDistrict : subDistrict;
    const subDistrictId = (subObj && subObj.id) || null;
    const subDistrictName = (subObj && (subObj.shortLabel || subObj.enName)) || null;
    const placeLabel = subDistrictName ? `${subDistrictName}` : baseZone.shortName;

    const subWidth =
      verticalLevel < 0
        ? 2400
        : Math.max(1920, Math.min(2400, Math.round((baseZone.width || 2200) * 0.85)));
    const { upX, downX } = getZoneVerticalPortalAnchors(baseZone, subObj);
    const mapToSubX = (streetX) =>
      typeof streetX === "number"
        ? Math.max(250, Math.min(subWidth - 250, Math.round((streetX / (baseZone.width || 2200)) * subWidth)))
        : Math.round(subWidth * 0.5);
    const checkNeighbor = (nId) => {
      if (nId === null || nId === undefined || !ZONES[nId]) return null;
      const nSpec = zoneSupportsVerticalScenes(ZONES[nId]);
      if (verticalLevel > 0 && nSpec.hasUpper) return nId;
      if (verticalLevel < 0 && nSpec.hasUnderground) return nId;
      return null;
    };

    if (verticalLevel > 0) {
      const upperMeta = {
        rooftop: {
          theme: "upper_rooftop",
          tag: "2F ROOFTOP",
          titleSuffix: "ROOFTOP BAR & TERRACE (2F)",
          subtitle: "Panoramic Rooftop Cocktail Bar & Terrace Restaurant • Stairs / Elevator Access",
          skyTop: "#0c4a6e",
          skyBottom: "#7dd3fc",
          streetColor: "#475569",
          sidewalkColor: "#64748b"
        },
        skybridge: {
          theme: "upper_skybridge",
          tag: "2F TERRACE",
          titleSuffix: "SKYLINE ROOFTOP LOUNGE (2F)",
          subtitle: "Upper Glass Terrace Bar & Bistro • Panoramic City View",
          skyTop: "#0f172a",
          skyBottom: "#38bdf8",
          streetColor: "#334155",
          sidewalkColor: "#475569"
        },
        cliff_ridge: {
          theme: "upper_ridge",
          tag: "UPPER RIDGE",
          titleSuffix: "ALPINE CLIFF RIDGE (UPPER)",
          subtitle: "High Mountain Cliff Ledge • Panoramic Peak Vista",
          skyTop: "#0369a1",
          skyBottom: "#bae6fd",
          streetColor: "#64748b",
          sidewalkColor: "#78716c"
        }
      }[spec.upperKind || "rooftop"];

      const draftUp = {
        ...baseZone,
        verticalLevel: 1,
        parentZoneId: baseZone.id,
        subDistrictId,
        subDistrictName,
        theme: upperMeta.theme
      };
      const roofProfile = getRooftopStyleProfile(draftUp, subObj);
      const isMountainRidge = spec.upperKind === "cliff_ridge";
      const roofDoors = isMountainRidge ? [] : buildRooftopVenueDoors(baseZone, subWidth, mapToSubX(upX), subObj);

      return {
        ...baseZone,
        verticalLevel: 1,
        parentZoneId: baseZone.id,
        subDistrictId,
        subDistrictName,
        roofProfile,
        isSubScene: true,
        isUpperFloor: true,
        isUnderground: false,
        width: subWidth,
        name: `${placeLabel} • ${upperMeta.titleSuffix}`,
        shortName: `${placeLabel} ${upperMeta.tag}`,
        subtitle: upperMeta.subtitle,
        theme: upperMeta.theme,
        parentTheme: baseZone.theme,
        skyTop: upperMeta.skyTop,
        skyBottom: upperMeta.skyBottom,
        streetColor: roofProfile.deckColor || upperMeta.streetColor,
        sidewalkColor: roofProfile.deckAccent || upperMeta.sidewalkColor,
        hasSwimmableLake: false,
        isIndoorPool: false,
        isSkiZone: false,
        hasStreetTram: false,
        doors: roofDoors,
        transitStops: [],
        elevators: [],
        props: [],
        foxtrailPost: null,
        // REALITY CHECK: City rooftops NEVER cross building-to-building! Only alpine cliff ridges connect horizontally.
        walkLeft: isMountainRidge ? checkNeighbor(baseZone.walkLeft) : null,
        walkRight: isMountainRidge ? checkNeighbor(baseZone.walkRight) : null,
        levelBonus: 1,
        initialWeapons: [
          { type: "pipe", x: Math.round(subWidth * 0.28), z: 540 },
          { type: "chain", x: Math.round(subWidth * 0.72), z: 575 }
        ]
      };
    }

    const underMeta = {
      subway: {
        theme: "under_subway",
        tag: "B1 UNDERPASS",
        titleSuffix: "UNDERGROUND PASSAGE & SHOPS (B1)",
        subtitle: "Connected Underground Shopping Arcade • Walk Across Districts & Enter Stores",
        skyTop: "#090d16",
        skyBottom: "#1e293b",
        streetColor: "#1f2937",
        sidewalkColor: "#334155"
      },
      vault: {
        theme: "under_vault",
        tag: "B1 VAULT",
        titleSuffix: "SWISS GOLD VAULT & PASSAGE (B1)",
        subtitle: "Armored Subterranean Bank Vaults & Underground Arcade Passage",
        skyTop: "#090d16",
        skyBottom: "#1e1b4b",
        streetColor: "#1e293b",
        sidewalkColor: "#475569"
      },
      catacomb: {
        theme: "under_catacomb",
        tag: "B1 CATACOMBS",
        titleSuffix: "OLD TOWN CATACOMBS (B1)",
        subtitle: "Vaulted Stone Cellar & Underground Smuggler Passage",
        skyTop: "#0c0a09",
        skyBottom: "#292524",
        streetColor: "#292524",
        sidewalkColor: "#44403c"
      },
      server_under: {
        theme: "under_server",
        tag: "B1 SERVER TUNNEL",
        titleSuffix: "SUBTERRANEAN AI VAULT (B1)",
        subtitle: "Underground Fiber Conduit & Liquid-Cooled Server Bunker",
        skyTop: "#020617",
        skyBottom: "#0f172a",
        streetColor: "#0f172a",
        sidewalkColor: "#1e293b"
      },
      cavern: {
        theme: "under_cavern",
        tag: "B1 CAVERN",
        titleSuffix: "ALPINE CRYSTAL CAVERN (B1)",
        subtitle: "Subterranean Glacial Mine Shaft & Smuggler Grotto",
        skyTop: "#020617",
        skyBottom: "#164e63",
        streetColor: "#1e293b",
        sidewalkColor: "#334155"
      }
    }[spec.underKind || "subway"];

    const draftUnder = {
      ...baseZone,
      verticalLevel: -1,
      parentZoneId: baseZone.id,
      subDistrictId,
      subDistrictName,
      theme: underMeta.theme
    };
    const underProfile = getUndergroundStyleProfile(draftUnder, subObj);
    const hasMallShops = spec.underKind === "subway" || spec.underKind === "vault";
    const underDoors = hasMallShops ? buildUnderpassStoreDoors(baseZone, subWidth, mapToSubX(downX), subObj) : [];

    let walkLeft = checkNeighbor(baseZone.walkLeft);
    let walkRight = checkNeighbor(baseZone.walkRight);
    let walkLeftSub = null;
    let walkRightSub = null;
    if (
      walkLeft === null &&
      walkRight === null &&
      window.ZCR &&
      window.ZCR.getAdjacentUnderpassSubDistricts
    ) {
      const adjSub = window.ZCR.getAdjacentUnderpassSubDistricts(baseZone.id, subDistrictId, baseZone);
      if (adjSub) {
        walkLeftSub = adjSub.left || null;
        walkRightSub = adjSub.right || null;
      }
    }

    return {
      ...baseZone,
      verticalLevel: -1,
      parentZoneId: baseZone.id,
      subDistrictId,
      subDistrictName,
      underProfile,
      isSubScene: true,
      isUpperFloor: false,
      isUnderground: true,
      width: subWidth,
      name: underProfile.title || `${placeLabel} • ${underMeta.titleSuffix}`,
      shortName: `${placeLabel} ${underProfile.badgeTag || underMeta.tag}`,
      subtitle: hasMallShops
        ? `${underProfile.subtitle || underMeta.subtitle} • [E] Enter B1 Shops`
        : underProfile.subtitle || underMeta.subtitle,
      theme: underMeta.theme,
      parentTheme: baseZone.theme,
      skyTop: underProfile.ceilingCol || underMeta.skyTop,
      skyBottom: underProfile.wallBack || underMeta.skyBottom,
      streetColor: underProfile.floorColor || underMeta.streetColor,
      sidewalkColor: underProfile.floorTileCol || underMeta.sidewalkColor,
      hasSwimmableLake: false,
      isIndoorPool: false,
      isSkiZone: false,
      hasStreetTram: false,
      doors: underDoors,
      transitStops: [],
      elevators: [],
      props: [],
      foxtrailPost: null,
      walkLeft,
      walkRight,
      walkLeftSub,
      walkRightSub,
      levelBonus: 1,
      initialWeapons: [
        { type: "bat", x: Math.round(subWidth * 0.28), z: 502 },
        { type: "pipe", x: Math.round(subWidth * 0.72), z: 518 }
      ]
    };
  }

  function getZoneVerticalPortals(zone, subDistrict = null) {
    if (!zone) return [];
    const baseZone = ZONES[zone.parentZoneId !== undefined ? zone.parentZoneId : zone.id] || zone;
    const { spec, upX, downX, upZ, downZ } = getZoneVerticalPortalAnchors(baseZone, subDistrict);
    const vLvl = zone.verticalLevel || 0;
    const portals = [];
    const subWidth =
      vLvl < 0
        ? 2400
        : Math.max(1920, Math.min(2400, Math.round((baseZone.width || 2200) * 0.85)));
    const mapToSubX = (streetX) =>
      Math.max(250, Math.min(subWidth - 250, Math.round((streetX / (baseZone.width || 2200)) * subWidth)));

    if (vLvl === 0) {
      if (spec.hasUpper && upX !== null) {
        const upLabel =
          spec.upperKind === "skybridge"
            ? "2F SKYBRIDGE"
            : spec.upperKind === "cliff_ridge"
            ? "UPPER RIDGE"
            : "2F ROOFTOP";
        portals.push({
          id: `vport_up_${baseZone.id}`,
          dir: "up",
          style: spec.upperEntryStyle || "ladder",
          targetLevel: 1,
          x: upX,
          z: upZ,
          bottomY: 0,
          topY: 168,
          label: `▲ ${upLabel}`,
          prompt: spec.upperEntryStyle === "stairs" ? "▲ UPSTAIRS [W / ↑ or E]" : "▲ CLIMB UP [W / ↑ or E]",
          pairX: mapToSubX(upX)
        });
      }
      if (spec.hasUnderground && downX !== null) {
        const uProf = getUndergroundStyleProfile(baseZone, subDistrict);
        const downLabel =
          (uProf && uProf.badgeTag) ||
          (spec.underKind === "vault"
            ? "B1 VAULT"
            : spec.underKind === "catacomb"
            ? "B1 CATACOMBS"
            : spec.underKind === "server_under"
            ? "B1 AI TUNNEL"
            : spec.underKind === "cavern"
            ? "B1 CAVERN"
            : "B1 SUBWAY");
        portals.push({
          id: `vport_down_${baseZone.id}`,
          dir: "down",
          style: spec.underEntryStyle || "stairs",
          portalStyle: (uProf && uProf.portalStyle) || "euro_metro",
          portalColor: (uProf && uProf.portalColor) || "#92400e",
          signPrefix: (uProf && uProf.signPrefix) || "Ⓜ️",
          targetLevel: -1,
          x: downX,
          z: downZ,
          bottomY: 0,
          topY: 0,
          label: `▼ ${downLabel}`,
          prompt: spec.underEntryStyle === "manhole" ? "▼ CLIMB DOWN [S / ↓ or E]" : "▼ GO DOWN [S / ↓ or E]",
          isSubwayStairs: spec.underEntryStyle !== "manhole",
          pairX: 1200
        });
      }
    } else if (vLvl > 0 && upX !== null) {
      const retX = mapToSubX(upX);
      const isLadder = spec.upperEntryStyle === "ladder";
      const rProf = zone.roofProfile || getRooftopStyleProfile(zone, subDistrict);
      portals.push({
        id: `vport_ret_down_${baseZone.id}`,
        dir: "down",
        style: isLadder ? "manhole" : "stairs",
        isRoofHatch: isLadder,
        isRoofReturn: true,
        fromLevel: 1,
        roofStyleId: (rProf && rProf.styleId) || "euro_mansard_terrace",
        portalColor: (rProf && rProf.accentCol) || "#0284c7",
        targetLevel: 0,
        x: retX,
        z: isLadder ? 506 : 466,
        bottomY: 0,
        topY: 0,
        label: "▼ 1F STREET",
        prompt: isLadder ? "▼ LADDER DOWN [S / ↓ or E]" : "▼ STAIRS DOWN [S / ↓ or E]",
        pairX: upX
      });
    } else if (vLvl < 0 && downX !== null) {
      // Place the ▲ 1F STREET Skylight Escalator Atrium cleanly in the Central Shopping Promenade Plaza (x=1200, z=432),
      // completely clear of the 4 full-scale North Mall stores (x=384, 888, 1512, 2016) and the South Rail Wing!
      const retX = Math.round(subWidth * 0.50);
      const isLadder = spec.underEntryStyle === "manhole";
      const uProf = zone.underProfile || getUndergroundStyleProfile(baseZone, subDistrict);
      const ctry = String(baseZone.country || "CH").toUpperCase();
      const exitSign =
        ctry === "CN" || ctry === "HK" || ctry === "JP"
          ? "出口 EXIT 1F"
          : ctry === "KR"
          ? "출구 EXIT 1F"
          : ctry === "FR"
          ? "SORTIE 1F"
          : ctry === "DE" || ctry === "AT" || ctry === "CH"
          ? "AUSGANG 1F"
          : ctry === "GB"
          ? "WAY OUT 1F"
          : ctry === "IT"
          ? "USCITA 1F"
          : ctry === "ES"
          ? "SALIDA 1F"
          : "EXIT 1F";
      portals.push({
        id: `vport_ret_up_${baseZone.id}`,
        dir: "up",
        style: isLadder ? "ladder" : "stairs",
        isUnderExit: true,
        fromLevel: -1,
        underDetailKind: (uProf && uProf.detailKind) || "euro_metro",
        hasEscalator: Boolean(uProf && uProf.hasTracks),
        portalColor: (uProf && uProf.portalColor) || "#0369a1",
        exitSign,
        targetLevel: 0,
        x: retX,
        z: 432,
        bottomY: 0,
        topY: 168,
        label: "▲ 1F STREET",
        prompt: isLadder ? "▲ CLIMB TO STREET [W / ↑ or E]" : "▲ STAIRS TO STREET [W / ↑ or E]",
        pairX: downX
      });
    }
    return portals;
  }

  // District-specific real-world cultural enemy factions for Multi-District Open-World Metropolises!
  // Keeps EVERY street pure single-type (zero mixed-clutter!) while giving each neighborhood its own iconic local faction!
  const SUB_DISTRICT_FACTION_MAP = {
    // Shanghai + Hangzhou + Qianwan/Cixi + Ningbo (Yangtze River Delta)
    lujiazui: { enemyType: "cyber_enforcer", squadName: "LUJIAZUI CYBER ENFORCERS" },
    zhangjiang: { enemyType: "cyber_enforcer", squadName: "ZHANGJIANG AI EXOSUIT SQUAD" },
    lingang: { enemyType: "mech_bot", squadName: "LINGANG AUTONOMOUS MECHS" },
    yuyuan: { enemyType: "kungfu_master", squadName: "YUYUAN WING CHUN MASTERS" },
    zhujiajiao: { enemyType: "kungfu_master", squadName: "ZHUJIAJIAO WATERTOWN KUNG FU" },
    jingan: { enemyType: "kungfu_master", squadName: "JING'AN TEMPLE SHAOLIN GUARD" },
    xintiandi: { enemyType: "matrix_agent", squadName: "XINTIANDI SYNDICATE AGENTS" },
    hz_westlake: { enemyType: "kungfu_master", squadName: "WEST LAKE WUDANG MASTERS" },
    hz_alibaba: { enemyType: "cyber_enforcer", squadName: "XIXI TECH EXOSUIT GUARD" },
    hz_wulin_deepseek: { enemyType: "enemy_drone", squadName: "DEEPSEEK AUTONOMOUS DRONES" },
    hz_binjiang_netease: { enemyType: "street_ninja", squadName: "BINJIANG CYBER-SHINOBI" },
    hz_qianjiang: { enemyType: "matrix_agent", squadName: "QIANJIANG CBD MATRIX AGENTS" },
    nb_qianwan_fantawild: { enemyType: "kungfu_master", squadName: "东方神画 MYTHIC KUNG FU CLAN" },
    nb_hzw_wetland: { enemyType: "kungfu_master", squadName: "HANGZHOU BAY REED MASTERS" },
    nb_cixi: { enemyType: "cyber_enforcer", squadName: "SHENGLU VIADUCT ENFORCERS" },
    nb_tianyi_bund: { enemyType: "axe_gang", squadName: "SANJIANGKOU OLD BUND AXE GANG" },
    nb_east_cbd: { enemyType: "cyber_enforcer", squadName: "NINGBO 409M CYBER GUARD" },
    nb_beilun: { enemyType: "gym_bro", squadName: "BEILUN DEEP-PORT HEAVYWEIGHTS" },
    // Beijing
    tiantan: { enemyType: "kungfu_master", squadName: "TEMPLE OF HEAVEN KUNG FU CLAN" },
    summer_palace: { enemyType: "kungfu_master", squadName: "IMPERIAL GARDEN MASTERS" },
    great_wall: { enemyType: "kungfu_master", squadName: "GREAT WALL DRAGON DEFENDERS" },
    zhongguancun: { enemyType: "cyber_enforcer", squadName: "ZGC QUANTUM EXOSUIT CORPS" },
    guomao: { enemyType: "matrix_agent", squadName: "GUOMAO CBD MATRIX AGENTS" },
    sanlitun: { enemyType: "street_skater", squadName: "SANLITUN STREET SKATERS" },
    wangjing: { enemyType: "enemy_drone", squadName: "WANGJING SOHO DRONE WING" },
    // Tokyo
    asakusa: { enemyType: "samurai_ronin", squadName: "ASAKUSA EDO RONIN CLAN" },
    ueno: { enemyType: "samurai_ronin", squadName: "UENO SHOGUNATE BLADES" },
    ginza: { enemyType: "samurai_ronin", squadName: "GINZA CRIMSON RONIN" },
    akihabara: { enemyType: "street_ninja", squadName: "AKIHABARA CYBER-SHINOBI" },
    shinjuku: { enemyType: "street_ninja", squadName: "SHINJUKU SHADOW NINJA" },
    roppongi: { enemyType: "matrix_agent", squadName: "ROPPONGI HILLS AGENTS" },
    odaiba: { enemyType: "cyber_enforcer", squadName: "ODAIBA MECHA ENFORCERS" },
    shinagawa: { enemyType: "cyber_enforcer", squadName: "SHINAGAWA CYBER GUARD" },
    shimokitazawa: { enemyType: "street_skater", squadName: "SHIMOKITA STREET SKATERS" },
    // Seoul
    hongdae: { enemyType: "street_ninja", squadName: "HONGDAE NEON SHINOBI" },
    seongsu: { enemyType: "street_skater", squadName: "SEONGSU STREET SKATERS" },
    gwanghwamun: { enemyType: "samurai_ronin", squadName: "JOSEON ROYAL BLADE GUARD" },
    gangnam: { enemyType: "cyber_enforcer", squadName: "GANGNAM CYBER ENFORCERS" },
    pangyo_tech: { enemyType: "mech_bot", squadName: "PANGYO TECH MECH SQUAD" },
    yongsan: { enemyType: "cyber_enforcer", squadName: "YONGSAN EXOSUIT GUARD" },
    // Hong Kong & Singapore
    peak: { enemyType: "kungfu_master", squadName: "VICTORIA PEAK WING CHUN" },
    wan_chai: { enemyType: "kungfu_master", squadName: "WAN CHAI DRAGON MASTERS" },
    mongkok: { enemyType: "street_ninja", squadName: "MONG KOK NIGHT SHINOBI" },
    causeway: { enemyType: "street_skater", squadName: "CAUSEWAY BAY SKATERS" },
    tst: { enemyType: "cyber_enforcer", squadName: "HARBOUR CITY ENFORCERS" },
    marina_bay: { enemyType: "cyber_enforcer", squadName: "MARINA BAY EXOSUIT CORPS" },
    one_north: { enemyType: "mech_bot", squadName: "ONE-NORTH SECURITY MECHS" },
    bugis: { enemyType: "street_ninja", squadName: "KAMPONG GLAM SHINOBI" },
    chinatown: { enemyType: "kungfu_master", squadName: "CHINATOWN SILAT & KUNG FU" },
    // Paris & London & Europe
    louvre: { enemyType: "knight_sentinel", squadName: "LOUVRE ROYAL HALBERDIERS" },
    versailles: { enemyType: "knight_sentinel", squadName: "SUN KING PALACE SENTINELS" },
    eiffel: { enemyType: "knight_sentinel", squadName: "CHAMP DE MARS ROYAL GUARD" },
    bastille: { enemyType: "street_skater", squadName: "BASTILLE STREET SKATERS" },
    montmartre: { enemyType: "boxer", squadName: "MONTMARTRE SAVATE BOXERS" },
    la_defense: { enemyType: "cyber_enforcer", squadName: "LA DÉFENSE CYBER ENFORCERS" },
    westminster: { enemyType: "knight_sentinel", squadName: "WESTMINSTER ROYAL SENTINELS" },
    kensington_ldn: { enemyType: "knight_sentinel", squadName: "KENSINGTON PALACE GUARD" },
    greenwich: { enemyType: "knight_sentinel", squadName: "MERIDIAN ROYAL GUARD" },
    camden: { enemyType: "street_skater", squadName: "CAMDEN LOCK SKATERS" },
    shoreditch: { enemyType: "street_skater", squadName: "SHOREDITCH STREET SKATERS" },
    canary_wharf: { enemyType: "cyber_enforcer", squadName: "CANARY WHARF CYBER GUARD" },
    soho: { enemyType: "boxer", squadName: "SOHO HEAVYWEIGHT BOXERS" },
    colosseo: { enemyType: "knight_sentinel", squadName: "COLOSSEUM GLADIATOR GUARD" },
    vatican: { enemyType: "knight_sentinel", squadName: "VATICAN HALBERD SENTINELS" },
    duomo: { enemyType: "knight_sentinel", squadName: "MILAN DUOMO SENTINELS" },
    porta_nuova: { enemyType: "cyber_enforcer", squadName: "PORTA NUOVA CYBER CORPS" },
    schoenbrunn: { enemyType: "knight_sentinel", squadName: "SCHÖNBRUNN IMPERIAL GUARD" },
    stephansplatz: { enemyType: "knight_sentinel", squadName: "VIENNA ROYAL HALBERDIERS" },
    gotic: { enemyType: "knight_sentinel", squadName: "BARRI GÒTIC SENTINELS" },
    barceloneta: { enemyType: "street_skater", squadName: "BARCELONETA BEACH SKATERS" },
    marienplatz: { enemyType: "knight_sentinel", squadName: "BAVARIAN ROYAL GUARD" },
    bmw_welt: { enemyType: "cyber_enforcer", squadName: "BMW TECH EXOSUIT SQUAD" },
    kreuzberg: { enemyType: "street_skater", squadName: "KREUZBERG STREET SKATERS" },
    belem: { enemyType: "knight_sentinel", squadName: "BELÉM NAVIGATOR GUARD" },
    grand_place: { enemyType: "knight_sentinel", squadName: "GRAND-PLACE GUILD GUARD" },
    ville_haute: { enemyType: "knight_sentinel", squadName: "GRAND DUCAL PALACE GUARD" },
    de_pijp: { enemyType: "street_skater", squadName: "AMSTERDAM CANAL SKATERS" },
    // Nordics (Viking Berserkers + Arctic Cyber!)
    bjorvika: { enemyType: "viking_berserker", squadName: "OSLOFJORD VIKING BERSERKERS" },
    karl_johan: { enemyType: "viking_berserker", squadName: "ROYAL NORDIC BERSERKERS" },
    gamla_stan: { enemyType: "viking_berserker", squadName: "GAMLA STAN VIKING RAIDERS" },
    nyhavn: { enemyType: "viking_berserker", squadName: "NYHAVN DANELAW BERSERKERS" },
    kauppatori: { enemyType: "viking_berserker", squadName: "BALTIC SISU BERSERKERS" },
    hallgrimskirkja: { enemyType: "viking_berserker", squadName: "REYKJAVÍK SAGA BERSERKERS" },
    old_harbour: { enemyType: "viking_berserker", squadName: "NORTH ATLANTIC VIKINGS" },
    keilaniemi: { enemyType: "cyber_enforcer", squadName: "KEILANIEMI NORDIC EXOSUITS" },
    // North America & Oceania (Vancouver, Toronto, NYC, Sydney, Auckland)
    granville: { enemyType: "street_skater", squadName: "GRANVILLE STREET SKATERS" },
    yaletown: { enemyType: "street_skater", squadName: "YALETOWN FALSE CREEK SKATERS" },
    kitsilano: { enemyType: "street_skater", squadName: "KITSILANO BEACH SKATERS" },
    coal_harbour: { enemyType: "cyber_enforcer", squadName: "COAL HARBOUR CYBER GUARD" },
    waterfront_yvr: { enemyType: "cyber_enforcer", squadName: "WATERFRONT EXOSUIT CORPS" },
    richmond: { enemyType: "kungfu_master", squadName: "RICHMOND WING CHUN MASTERS" },
    stanley_park: { enemyType: "bear", squadName: "STANLEY PARK GRIZZLY PACK" },
    soho_nyc: { enemyType: "street_skater", squadName: "SOHO STREET SKATERS" },
    nyu_village: { enemyType: "street_skater", squadName: "GREENWICH VILLAGE SKATERS" },
    brooklyn: { enemyType: "street_skater", squadName: "BROOKLYN BRIDGE SKATERS" },
    hudson_yards: { enemyType: "cyber_enforcer", squadName: "HUDSON YARDS CYBER CORPS" },
    wall_st: { enemyType: "matrix_agent", squadName: "WALL STREET MATRIX AGENTS" },
    kensington_tor: { enemyType: "street_skater", squadName: "KENSINGTON STREET SKATERS" },
    liberty_village: { enemyType: "cyber_enforcer", squadName: "LIBERTY TECH EXOSUITS" },
    bondi: { enemyType: "street_skater", squadName: "BONDI BEACH SKATERS" },
    surry_hills: { enemyType: "street_skater", squadName: "SURRY HILLS SKATERS" },
    difc: { enemyType: "cyber_enforcer", squadName: "DIFC GOLD EXOSUIT GUARD" },
    marina: { enemyType: "cyber_enforcer", squadName: "DUBAI MARINA CYBER CORPS" },
    deira: { enemyType: "samurai_ronin", squadName: "DEIRA DESERT BLADE GUARD" },
    // Berlin Upgraded Cultural Factions
    mitte: { enemyType: "knight_sentinel", squadName: "BRANDENBURG ROYAL GUARD" },
    alexanderplatz: { enemyType: "cyber_enforcer", squadName: "FERNSEHTURM CYBER CORPS" },
    potsdamer: { enemyType: "cyber_enforcer", squadName: "POTSDAMER PLATZ ENFORCERS" },
    friedrichshain: { enemyType: "street_skater", squadName: "EAST SIDE GALLERY SKATERS" },
    charlottenburg: { enemyType: "knight_sentinel", squadName: "CHARLOTTENBURG PALACE GUARD" },
    prenzlauer_berg: { enemyType: "street_skater", squadName: "MAUERPARK STREET SKATERS" },
    // Frankfurt am Main Cultural Factions
    fra_bankenviertel: { enemyType: "cyber_enforcer", squadName: "MAINHATTAN CYBER ENFORCERS" },
    fra_roemerberg: { enemyType: "knight_sentinel", squadName: "RÖMERBERG IMPERIAL GUARD" },
    fra_ecb_ostend: { enemyType: "matrix_agent", squadName: "ECB EURO TOWER AGENTS" },
    fra_sachsenhausen: { enemyType: "boxer", squadName: "SACHSENHAUSEN RINGSIDE BOXERS" },
    fra_messe: { enemyType: "cyber_enforcer", squadName: "MESSETURM EXOSUIT SQUAD" },
    fra_zeil: { enemyType: "street_skater", squadName: "ZEIL HAUPTWACHE SKATERS" },
    // Osaka Cultural Factions
    osa_castle: { enemyType: "samurai_ronin", squadName: "OSAKA-JO SHOGUN RONIN" },
    osa_dotonbori: { enemyType: "street_skater", squadName: "DOTONBORI NEON SKATERS" },
    osa_umeda: { enemyType: "cyber_enforcer", squadName: "UMEDA SKY CYBER GUARD" },
    osa_abeno: { enemyType: "cyber_enforcer", squadName: "ABENO HARUKAS ENFORCERS" },
    osa_shinsekai: { enemyType: "boxer", squadName: "SHINSEKAI HEAVYWEIGHT BOXERS" },
    osa_namba: { enemyType: "street_ninja", squadName: "NAMBA DEN-DEN SHINOBI" },
    osa_usj: { enemyType: "street_skater", squadName: "UNIVERSAL BAYSIDE SKATERS" },
    // Kyoto Cultural Factions
    kyo_kiyomizu: { enemyType: "samurai_ronin", squadName: "KIYOMIZU TEMPLE RONIN" },
    kyo_fushimi: { enemyType: "street_ninja", squadName: "FUSHIMI INARI FOX SHINOBI" },
    kyo_kinkakuji: { enemyType: "samurai_ronin", squadName: "GOLDEN PAVILION SAMURAI" },
    kyo_gion: { enemyType: "street_ninja", squadName: "GION HANAMIKOJI SHINOBI" },
    kyo_arashiyama: { enemyType: "samurai_ronin", squadName: "ARASHIYAMA BAMBOO RONIN" },
    kyo_nijo: { enemyType: "samurai_ronin", squadName: "NIJO CASTLE SHOGUN GUARD" },
    kyo_nintendo: { enemyType: "cyber_enforcer", squadName: "KYOTO TECH LAB ENFORCERS" },
    // Busan Cultural Factions
    pus_haeundae: { enemyType: "street_skater", squadName: "HAEUNDAE BEACH SKATERS" },
    pus_centum: { enemyType: "cyber_enforcer", squadName: "CENTUM CITY CYBER CORPS" },
    pus_gwangalli: { enemyType: "street_skater", squadName: "GWANGALLI BRIDGE SKATERS" },
    pus_gamcheon: { enemyType: "street_ninja", squadName: "GAMCHEON ROOFTOP SHINOBI" },
    pus_jagalchi: { enemyType: "boxer", squadName: "JAGALCHI HARBOUR BOXERS" },
    pus_seomyeon: { enemyType: "karate", squadName: "SEOMYEON TAEKWONDO DOJO" },
    // Hawaii Cultural Factions
    hnl_waikiki: { enemyType: "street_skater", squadName: "WAIKIKI SURF & SKATE CREW" },
    hnl_northshore: { enemyType: "street_skater", squadName: "PIPELINE NORTH SHORE CREW" },
    hnl_pearlharbor: { enemyType: "soldier", squadName: "PEARL HARBOR NAVAL COMMANDOS" },
    hnl_downtown: { enemyType: "knight_sentinel", squadName: "ʻIOLANI ROYAL GUARD" },
    hnl_alamoana: { enemyType: "street_skater", squadName: "ALA MOANA ISLAND SKATERS" },
    hnl_chinatown: { enemyType: "kungfu_master", squadName: "HONOLULU CHINATOWN SIFUS" }
  };

  function getZoneEnemySquadPlan(zone, subDistrict = null) {
    if (!zone) return { squadName: "KARATE SQUAD", enemyType: "karate", roster: ["karate"] };
    const rawSubId = typeof subDistrict === "string" ? subDistrict : subDistrict && subDistrict.id;
    if (rawSubId && (!zone.verticalLevel || zone.verticalLevel === 0)) {
      // Disambiguate shared subId names like "soho" (NYC vs London) and "kensington" (London vs Toronto)
      const disambigKey =
        rawSubId === "soho" && zone.id === 131
          ? "soho_nyc"
          : rawSubId === "kensington" && zone.id === 36
          ? "kensington_ldn"
          : rawSubId === "kensington" && zone.id === 37
          ? "kensington_tor"
          : rawSubId;
      const subFaction = SUB_DISTRICT_FACTION_MAP[disambigKey];
      if (subFaction && ENEMY_TEMPLATES[subFaction.enemyType]) {
        return { squadName: subFaction.squadName, enemyType: subFaction.enemyType, roster: [subFaction.enemyType] };
      }
    }
    if (zone.verticalLevel && zone.verticalLevel !== 0) {
      const baseZone = ZONES[zone.parentZoneId !== undefined ? zone.parentZoneId : zone.id];
      const streetPlan = baseZone ? getZoneEnemySquadPlan(baseZone) : { enemyType: "karate" };
      if (zone.verticalLevel > 0) {
        const upperPool = [
          { enemyType: "boxer", squadName: "ROOFTOP HEAVYWEIGHT BOXERS" },
          { enemyType: "karate", squadName: "SKYLINE SHOTOKAN KARATEKA" },
          { enemyType: "enemy_drone", squadName: "ROOFTOP HUNTER DRONES" },
          { enemyType: "matrix_agent", squadName: "SKYBRIDGE MATRIX AGENTS" },
          { enemyType: "soldier", squadName: "ROOFTOP COMMANDO SQUAD" },
          { enemyType: "gym_bro", squadName: "ROOFTOP CYCLONE WRESTLERS" },
          { enemyType: "axe_gang", squadName: "PENTHOUSE AXE GANG" },
          { enemyType: "mech_bot", squadName: "SKY-DECK SECURITY ROBOTS" }
        ].filter((p) => p.enemyType !== streetPlan.enemyType);
        const pick = upperPool[(zone.id * 3 + 1) % upperPool.length];
        return { squadName: pick.squadName, enemyType: pick.enemyType, roster: [pick.enemyType] };
      }
      const underBasePool =
        zone.theme === "under_cavern"
          ? [
              { enemyType: "wolf", squadName: "CAVERN TIMBER WOLVES" },
              { enemyType: "bear", squadName: "CAVERN GRIZZLY BEARS" },
              { enemyType: "boar", squadName: "MINE TUNNEL WILD BOARS" },
              { enemyType: "axe_gang", squadName: "SMUGGLER AXE GANG" },
              { enemyType: "boxer", squadName: "UNDERGROUND RING BOXERS" },
              { enemyType: "soldier", squadName: "TUNNEL COMMANDO UNIT" }
            ]
          : [
              { enemyType: "axe_gang", squadName: "UNDERGROUND AXE SYNDICATE" },
              { enemyType: "boxer", squadName: "SUBWAY RING BOXERS" },
              { enemyType: "soldier", squadName: "UNDERGROUND COMMANDO UNIT" },
              { enemyType: "gym_bro", squadName: "METRO CYCLONE WRESTLERS" },
              { enemyType: "mech_bot", squadName: "VAULT GUARD ROBOTS" },
              { enemyType: "karate", squadName: "SUBTERRANEAN KARATE CLAN" },
              { enemyType: "matrix_agent", squadName: "VAULT MATRIX AGENTS" }
            ];
      const underPool = underBasePool.filter((p) => p.enemyType !== streetPlan.enemyType);
      const pick = underPool[(zone.id * 5 + 2) % underPool.length];
      return { squadName: pick.squadName, enemyType: pick.enemyType, roster: [pick.enemyType] };
    }
    if (SCENE_ENEMY_PRESETS[zone.id]) {
      const p = SCENE_ENEMY_PRESETS[zone.id];
      return { squadName: p.squadName, enemyType: p.enemyType, roster: [p.enemyType] };
    }
    if (zone.isSkiZone) {
      return { squadName: "ALPINE SKI SQUAD", enemyType: "skier", roster: ["skier"] };
    }
    if (zone.cantonAlps && zone.id % 3 === 0) {
      const beastTypes = ["wolf", "bear", "lynx", "boar"];
      const bt = beastTypes[zone.id % beastTypes.length];
      return { squadName: "HIGH ALPS WILDLIFE PACK", enemyType: bt, roster: [bt] };
    }
    const preset = CANTON_THEME_ROSTERS[(zone.id * 5 + (zone.city ? zone.city.charCodeAt(0) : 0)) % CANTON_THEME_ROSTERS.length];
    return { squadName: preset.squadName, enemyType: preset.enemyType, roster: [preset.enemyType] };
  }

  // Per-Scene Outfit & Uniform Palette Generator: even if 2 scenes share an enemy type, their outfits look visibly distinct!
  function getZoneOutfitVariant(zone, templateKey) {
    const zId = zone ? zone.id : 0;
    const cCode = zone ? getZoneCantonCode(zone) : null;
    const vSeedOff = zone && zone.verticalLevel ? (zone.verticalLevel > 0 ? 19 : 37) : 0;
    const seed = (zId * 7 + vSeedOff + (zone && zone.city ? zone.city.charCodeAt(0) : 13)) >>> 0;

    if (templateKey === "boxer") {
      const rings = [
        { tag: "VEGAS SAPPHIRE", shirt: "#1d4ed8", pants: "#1d4ed8", gloveColor: "#dc2626", trimColor: "#fde047", skin: "#8d5524" },
        { tag: "CRIMSON CHAMP", shirt: "#b91c1c", pants: "#dc2626", gloveColor: "#facc15", trimColor: "#ffffff", skin: "#c68642" },
        { tag: "EMERALD KNOCKOUT", shirt: "#15803d", pants: "#166534", gloveColor: "#ef4444", trimColor: "#fef08a", skin: "#f4c29f" },
        { tag: "OBSIDIAN GOLD", shirt: "#111827", pants: "#090d16", gloveColor: "#eab308", trimColor: "#facc15", skin: "#8d5524" },
        { tag: "SWISS TITLE", shirt: "#dc2626", pants: "#dc2626", gloveColor: "#ffffff", trimColor: "#ffffff", skin: "#f2b895" },
        { tag: "ROYAL VELVET", shirt: "#6b21a8", pants: "#581c87", gloveColor: "#f97316", trimColor: "#fde047", skin: "#a16207" }
      ];
      return rings[seed % rings.length];
    }
    if (templateKey === "karate") {
      const gis = [
        { tag: "WANDERING WHITE", shirt: "#f8fafc", pants: "#f1f5f9", beltColor: "#111827", bandColor: "#dc2626", gloveColor: "#dc2626" },
        { tag: "BLAZING CRIMSON", shirt: "#dc2626", pants: "#b91c1c", beltColor: "#111827", bandColor: "#fde047", gloveColor: "#facc15" },
        { tag: "DARK SHADOW", shirt: "#18181b", pants: "#090d16", beltColor: "#facc15", bandColor: "#ef4444", gloveColor: "#ef4444" },
        { tag: "OKINAWA INDIGO", shirt: "#1e3a8a", pants: "#172554", beltColor: "#ef4444", bandColor: "#ffffff", gloveColor: "#f97316" },
        { tag: "JADE TIGER", shirt: "#065f46", pants: "#064e3b", beltColor: "#facc15", bandColor: "#fef08a", gloveColor: "#dc2626" },
        { tag: "ROYAL GOLD", shirt: "#fef3c7", pants: "#fde68a", beltColor: "#b91c1c", bandColor: "#1e3a8a", gloveColor: "#b91c1c" }
      ];
      return gis[seed % gis.length];
    }
    if (templateKey === "soldier") {
      if (zone && (zone.city === "DUBAI" || zone.city === "MADRID" || zone.city === "ROME")) {
        return { tag: "DESERT COMMANDO", shirt: "#a16207", pants: "#713f12", hair: "#fde047", camoAccent: "#fde047", visorColor: "#f97316" };
      }
      if (zone && (zone.cantonAlps || zone.isSkiZone || ["OSLO", "STOCKHOLM", "HELSINKI", "REYKJAVÍK"].includes(zone.city))) {
        return { tag: "ARCTIC COMMANDO", shirt: "#cbd5e1", pants: "#94a3b8", hair: "#f8fafc", camoAccent: "#f8fafc", visorColor: "#38bdf8" };
      }
      const unis = [
        { tag: "AIR FORCE FLAT-TOP", shirt: "#3f6212", pants: "#365314", hair: "#fde047", camoAccent: "#65a30d", visorColor: "#38bdf8" },
        { tag: "URBAN SWAT", shirt: "#1e293b", pants: "#0f172a", hair: "#e2e8f0", camoAccent: "#475569", visorColor: "#4ade80" },
        { tag: "SWISS GUARD", shirt: "#7f1d1d", pants: "#1e293b", hair: "#fde047", camoAccent: "#dc2626", visorColor: "#fde047" },
        { tag: "NAVY RECON", shirt: "#1e3a8a", pants: "#0f172a", hair: "#f59e0b", camoAccent: "#3b82f6", visorColor: "#22d3ee" }
      ];
      return unis[seed % unis.length];
    }
    if (templateKey === "gym_bro") {
      const tanks = [
        { tag: "NEON ORANGE", shirt: "#ea580c", pants: "#1e293b", bandColor: "#fde047" },
        { tag: "ELECTRIC CYAN", shirt: "#0284c7", pants: "#0f172a", bandColor: "#38bdf8" },
        { tag: "HOT MAGENTA", shirt: "#db2777", pants: "#18181b", bandColor: "#facc15" },
        { tag: "GOLD LIFTER", shirt: "#ca8a04", pants: "#111827", bandColor: "#ffffff" },
        { tag: "CRIMSON IRON", shirt: "#dc2626", pants: "#0f172a", bandColor: "#ffffff" },
        { tag: "LIME PUMP", shirt: "#16a34a", pants: "#1e293b", bandColor: "#bef264" }
      ];
      return tanks[seed % tanks.length];
    }
    if (templateKey === "matrix_agent") {
      const suits = [
        { tag: "OBSIDIAN", shirt: "#090d16", pants: "#090d16", tieColor: "#111827", shadeGlint: "#4ade80" },
        { tag: "CHARCOAL", shirt: "#1e293b", pants: "#0f172a", tieColor: "#dc2626", shadeGlint: "#38bdf8" },
        { tag: "MIDNIGHT NAVY", shirt: "#172554", pants: "#090d16", tieColor: "#eab308", shadeGlint: "#fde047" },
        { tag: "GRAPHITE", shirt: "#27272a", pants: "#18181b", tieColor: "#0f766e", shadeGlint: "#2dd4bf" }
      ];
      return suits[seed % suits.length];
    }
    if (templateKey === "axe_gang") {
      const tuxes = [
        { tag: "SHANGHAI BLACK", shirt: "#111827", pants: "#090d16", hatRibbon: "#dc2626" },
        { tag: "VICTORIA NAVY", shirt: "#1e3a8a", pants: "#0f172a", hatRibbon: "#facc15" },
        { tag: "CRIMSON TRIAD", shirt: "#450a0a", pants: "#090d16", hatRibbon: "#fde047" },
        { tag: "EMERALD TUX", shirt: "#064e3b", pants: "#090d16", hatRibbon: "#34d399" }
      ];
      return tuxes[seed % tuxes.length];
    }
    if (templateKey === "zombie") {
      const coats = [
        { tag: "GRAVEYARD SUIT", shirt: "#57534e", pants: "#292524", tieColor: "#dc2626", skin: "#84cc16" },
        { tag: "MOSSY BLAZER", shirt: "#3f6212", pants: "#1c1917", tieColor: "#facc15", skin: "#a3e635" },
        { tag: "MIDNIGHT COAT", shirt: "#312e81", pants: "#18181b", tieColor: "#ef4444", skin: "#65a30d" }
      ];
      return coats[seed % coats.length];
    }
    if (templateKey === "mech_bot" || templateKey === "enemy_drone") {
      const chassis = [
        { tag: "SILICON CYAN", shirt: "#64748b", pants: "#334155", visorColor: "#38bdf8", skin: "#38bdf8" },
        { tag: "SWISS RED", shirt: "#e2e8f0", pants: "#94a3b8", visorColor: "#ef4444", skin: "#ef4444" },
        { tag: "GOLD DUBAI", shirt: "#b45309", pants: "#78350f", visorColor: "#fde047", skin: "#fde047" },
        { tag: "STEALTH OPS", shirt: "#18181b", pants: "#090d16", visorColor: "#22c55e", skin: "#22c55e" },
        { tag: "NEON TOKYO", shirt: "#312e81", pants: "#1e1b4b", visorColor: "#f472b6", skin: "#f472b6" }
      ];
      return chassis[seed % chassis.length];
    }
    if (templateKey === "biker" || templateKey === "moto_captain") {
      const jackets = [
        { shirt: "#18181b", hair: "#ef4444" },
        { shirt: "#7f1d1d", hair: "#facc15" },
        { shirt: "#1e3a8a", hair: "#38bdf8" },
        { shirt: "#14532d", hair: "#4ade80" },
        { shirt: "#581c87", hair: "#f472b6" }
      ];
      return jackets[seed % jackets.length];
    }
    if (templateKey === "samurai_ronin") {
      const ronins = [
        { tag: "CRIMSON SHOGUN", shirt: "#7f1d1d", pants: "#111827", trimColor: "#facc15", bladeColor: "#38bdf8" },
        { tag: "INDIGO RONIN", shirt: "#1e3a8a", pants: "#0f172a", trimColor: "#e2e8f0", bladeColor: "#22d3ee" },
        { tag: "EMERALD KENDO", shirt: "#064e3b", pants: "#090d16", trimColor: "#fde047", bladeColor: "#4ade80" },
        { tag: "OBSIDIAN BLADE", shirt: "#18181b", pants: "#090d16", trimColor: "#ef4444", bladeColor: "#f97316" }
      ];
      return ronins[seed % ronins.length];
    }
    if (templateKey === "kungfu_master") {
      const sifus = [
        { tag: "SHAOLIN CRIMSON", shirt: "#b91c1c", pants: "#18181b", trimColor: "#fde047", sashColor: "#eab308" },
        { tag: "WUDANG JADE", shirt: "#0f766e", pants: "#0f172a", trimColor: "#ccfbf1", sashColor: "#2dd4bf" },
        { tag: "WING CHUN IVORY", shirt: "#f8fafc", pants: "#111827", trimColor: "#dc2626", sashColor: "#b91c1c" },
        { tag: "IMPERIAL GOLD", shirt: "#ca8a04", pants: "#1c1917", trimColor: "#fef08a", sashColor: "#dc2626" }
      ];
      return sifus[seed % sifus.length];
    }
    if (templateKey === "street_ninja") {
      const shinobi = [
        { tag: "AKIBA NEON", shirt: "#1e1b4b", pants: "#090d16", scarfColor: "#ec4899", bladeColor: "#22d3ee" },
        { tag: "SHADOW CRIMSON", shirt: "#18181b", pants: "#090d16", scarfColor: "#dc2626", bladeColor: "#fde047" },
        { tag: "CYBER VIOLET", shirt: "#2e1065", pants: "#090d16", scarfColor: "#a855f7", bladeColor: "#38bdf8" },
        { tag: "JADE PHANTOM", shirt: "#064e3b", pants: "#090d16", scarfColor: "#34d399", bladeColor: "#fef08a" }
      ];
      return shinobi[seed % shinobi.length];
    }
    if (templateKey === "cyber_enforcer") {
      const exos = [
        { tag: "CYAN EXOSUIT", shirt: "#0f172a", pants: "#1e293b", visorColor: "#06b6d4", trimColor: "#38bdf8" },
        { tag: "GOLD DUBAI OPS", shirt: "#422006", pants: "#1c1917", visorColor: "#facc15", trimColor: "#eab308" },
        { tag: "CRIMSON AEGIS", shirt: "#450a0a", pants: "#18181b", visorColor: "#ef4444", trimColor: "#f97316" },
        { tag: "WHITE TITAN", shirt: "#e2e8f0", pants: "#475569", visorColor: "#2563eb", trimColor: "#38bdf8" }
      ];
      return exos[seed % exos.length];
    }
    if (templateKey === "viking_berserker") {
      const vikings = [
        { tag: "FJORD IRON", shirt: "#78350f", pants: "#1c1917", trimColor: "#cbd5e1", furColor: "#d6d3d1" },
        { tag: "FROST WOLF", shirt: "#1e3a8a", pants: "#0f172a", trimColor: "#38bdf8", furColor: "#f1f5f9" },
        { tag: "BLOOD AXE", shirt: "#7f1d1d", pants: "#18181b", trimColor: "#facc15", furColor: "#a8a29e" },
        { tag: "VALHALLA GOLD", shirt: "#422006", pants: "#1c1917", trimColor: "#fde047", furColor: "#fef3c7" }
      ];
      return vikings[seed % vikings.length];
    }
    if (templateKey === "knight_sentinel") {
      const knights = [
        { tag: "ROYAL FLEUR", shirt: "#1d4ed8", pants: "#334155", trimColor: "#facc15", plumeColor: "#dc2626" },
        { tag: "SCARLET GUARD", shirt: "#b91c1c", pants: "#1e293b", trimColor: "#fde047", plumeColor: "#ffffff" },
        { tag: "IMPERIAL GOLD", shirt: "#ca8a04", pants: "#1c1917", trimColor: "#ffffff", plumeColor: "#b91c1c" },
        { tag: "EMERALD PALADIN", shirt: "#065f46", pants: "#1e293b", trimColor: "#fef08a", plumeColor: "#38bdf8" }
      ];
      return knights[seed % knights.length];
    }
    if (templateKey === "street_skater") {
      const skaters = [
        { tag: "PACIFIC CYAN", shirt: "#ea580c", pants: "#1e293b", boardColor: "#22d3ee", trimColor: "#fde047" },
        { tag: "BROOKLYN NEON", shirt: "#7c3aed", pants: "#111827", boardColor: "#facc15", trimColor: "#ec4899" },
        { tag: "CAMDEN PUNK", shirt: "#dc2626", pants: "#18181b", boardColor: "#4ade80", trimColor: "#ffffff" },
        { tag: "BONDI WAVE", shirt: "#0284c7", pants: "#0f172a", boardColor: "#fb923c", trimColor: "#fef08a" }
      ];
      return skaters[seed % skaters.length];
    }
    if (cCode && ["rowdy", "suit", "punk"].includes(templateKey)) {
      const cInfo = getCantonInfo(cCode);
      if (cInfo && cInfo.colors) {
        return { shirt: cInfo.colors[0] || "#2563eb", hair: cInfo.colors[1] || "#facc15" };
      }
    }
    return null;
  }

  function getZoneVerticalLayout(zone) {
    if (!zone || zone.isParaglideZone || zone.isAirBaseZone) {
      const airBoxes = zone && zone.isAirBaseZone
        ? [
            { id: `mbox_jet_1_${zone.id}`, x: 1180, z: 545, y: 112, floating: true },
            { id: `mbox_jet_2_${zone.id}`, x: 2180, z: 590, y: 122, floating: true },
            { id: `mbox_jet_3_${zone.id}`, x: 3180, z: 530, y: 116, floating: true },
            { id: `mbox_jet_4_${zone.id}`, x: 4180, z: 585, y: 124, floating: true },
            { id: `mbox_jet_5_${zone.id}`, x: 5180, z: 540, y: 118, floating: true },
            { id: `mbox_jet_6_${zone.id}`, x: 5980, z: 570, y: 120, floating: true }
          ]
        : [];
      return { platforms: [], ladders: [], chests: [], crates: [], mysteryBoxes: airBoxes, hazardKind: null };
    }
    if (zone.isTankBattleZone) {
      // Classic 坦克大战 (Battle City) Destructible Red-Brick Fortifications, Armored Cover & Battlefield Power-Ups!
      const brickWalls = [
        { x: 690, z: 485, y: 0, kind: "brick_wall", hp: 50, maxHp: 50 },
        { x: 690, z: 555, y: 0, kind: "brick_wall", hp: 50, maxHp: 50 },
        { x: 690, z: 625, y: 0, kind: "brick_wall", hp: 50, maxHp: 50 },
        { x: 1080, z: 495, y: 0, kind: "brick_wall", hp: 42, maxHp: 42 },
        { x: 1080, z: 605, y: 0, kind: "brick_wall", hp: 42, maxHp: 42 },
        { x: 1460, z: 545, y: 0, kind: "brick_wall", hp: 45, maxHp: 45 },
        { x: 1460, z: 625, y: 0, kind: "brick_wall", hp: 45, maxHp: 45 },
        { x: 1920, z: 480, y: 0, kind: "brick_wall", hp: 48, maxHp: 48 },
        { x: 1920, z: 565, y: 0, kind: "brick_wall", hp: 48, maxHp: 48 },
        { x: 2320, z: 510, y: 0, kind: "brick_wall", hp: 48, maxHp: 48 },
        { x: 2320, z: 615, y: 0, kind: "brick_wall", hp: 48, maxHp: 48 },
        { x: 2780, z: 495, y: 0, kind: "brick_wall", hp: 52, maxHp: 52 },
        { x: 2780, z: 590, y: 0, kind: "brick_wall", hp: 52, maxHp: 52 },
        { x: 3140, z: 540, y: 0, kind: "brick_wall", hp: 52, maxHp: 52 },
        { x: 1260, z: 550, y: 0, kind: "ammo", hp: 28, maxHp: 28 },
        { x: 2120, z: 590, y: 0, kind: "ammo", hp: 28, maxHp: 28 },
        { x: 2960, z: 545, y: 0, kind: "ammo", hp: 28, maxHp: 28 }
      ];
      return {
        platforms: [
          { id: `steel_tb_1_${zone.id}`, x: 1700, z: 515, w: 84, zHalf: 24, height: 54, style: "steel_block" },
          { id: `steel_tb_2_${zone.id}`, x: 2560, z: 575, w: 84, zHalf: 24, height: 54, style: "steel_block" }
        ],
        ladders: [],
        chests: [
          { id: `chest_tb_1_${zone.id}`, x: 1680, z: 628, y: 0, rewardChf: 220, rewardHp: 80, rewardMp: 60 },
          { id: `chest_tb_2_${zone.id}`, x: 3420, z: 550, y: 0, rewardChf: 300, rewardHp: 100, rewardMp: 80 }
        ],
        crates: brickWalls,
        mysteryBoxes: [
          { id: `mbox_tb_1_${zone.id}`, x: 1280, z: 478, y: 0, floating: false },
          { id: `mbox_tb_2_${zone.id}`, x: 2140, z: 486, y: 0, floating: false },
          { id: `mbox_tb_3_${zone.id}`, x: 2980, z: 618, y: 0, floating: false }
        ],
        hazardKind: null
      };
    }
    if (zone.isZombieLawnZone) {
      return {
        platforms: [],
        ladders: [],
        chests: [
          { id: `chest_zmb_1_${zone.id}`, x: 1520, z: 468, y: 0, rewardChf: 180, rewardHp: 75, rewardMp: 65 },
          { id: `chest_zmb_2_${zone.id}`, x: 2960, z: 560, y: 0, rewardChf: 260, rewardHp: 90, rewardMp: 75 }
        ],
        crates: [
          { x: 1220, z: 618, y: 0, kind: "barrel", hp: 18, maxHp: 18 },
          { x: 2160, z: 490, y: 0, kind: "crate", hp: 18, maxHp: 18 }
        ],
        mysteryBoxes: [
          { id: `mbox_zmb_1_${zone.id}`, x: 1120, z: 540, y: 0, floating: false },
          { id: `mbox_zmb_2_${zone.id}`, x: 1880, z: 565, y: 0, floating: false },
          { id: `mbox_zmb_3_${zone.id}`, x: 2560, z: 545, y: 0, floating: false }
        ],
        hazardKind: null
      };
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

    if (zone.isSubScene) {
      const isUp = (zone.verticalLevel || 0) > 0;
      const portals = getZoneVerticalPortals(zone);
      const pBlocked = portals.map((pt) => pt.x);
      const findSubX = (preferred, minGap = 175) => {
        for (const off of [0, 160, -160, 290, -290, 420, -420]) {
          const cand = Math.max(240, Math.min(zone.width - 240, preferred + off));
          if (pBlocked.every((bx) => Math.abs(cand - bx) >= minGap)) return cand;
        }
        return Math.max(240, Math.min(zone.width - 240, preferred));
      };
      const ch1 = findSubX(Math.round(zone.width * 0.84), 175);
      const ch2 = findSubX(Math.round(zone.width * 0.18), 175);
      const mb1 = findSubX(Math.round(zone.width * 0.52), 170);
      const tag = isUp ? "up" : "sub";
      // ZERO random blocky platforms or floating crates cluttering underground metro concourses or rooftop terraces!
      // Keep only clean edge-aligned reward chests & 1 grounded Serendipity (?) box so the real architecture shines.
      return {
        platforms: [],
        ladders: [],
        chests: [
          { id: `chest_${tag}_1_${zone.id}`, x: ch1, z: 488, y: 0, rewardChf: isUp ? 210 : 240, rewardHp: 70, rewardMp: 60 },
          { id: `chest_${tag}_2_${zone.id}`, x: ch2, z: 598, y: 0, rewardChf: isUp ? 175 : 195, rewardHp: 60, rewardMp: 50 }
        ],
        crates: [],
        mysteryBoxes: [
          { id: `mbox_${tag}_1_${zone.id}`, x: mb1, z: 548, y: 0, floating: false }
        ],
        hazardKind: null
      };
    }

    const cPostX = getCantonPostX(zone);
    const microDockX = getZoneMicromobilityDockX(zone);
    const vAnchors = getZoneVerticalPortalAnchors(zone);
    const blockedXs = [
      ...(zone.doors || []).map((d) => d.x),
      ...(zone.transitStops || []).map((s) => s.x),
      ...(zone.elevators || []).map((e) => e.x),
      zone.foxtrailPost ? zone.foxtrailPost.x : -999,
      cPostX !== null ? cPostX : -999,
      microDockX !== null ? microDockX : -999,
      vAnchors.upX !== null ? vAnchors.upX : -999,
      vAnchors.downX !== null ? vAnchors.downX : -999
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
    const isLab = ["poly", "honggerberg", "irchel", "google", "cern", "roche", "silicon_valley", "sf_ai_labs", "sf_soma", "sv_bigtech", "sv_gpu_forge", "prime_lobby", "prime_interior", "prime_top"].includes(th);
    const isHistoric = ["grossmunster", "opernhaus", "landesmuseum", "munich", "london", "paris", "luzern", "basel", "global_metro"].includes(th);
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

    if (!zone.isSkiZone && !vAnchors.spec.hasUpper) {
      // Fallback elevated catwalk + ladder ONLY for special non-vertical-scene zones (e.g. indoor pool / tower upper floors)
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
    } else if (!zone.isSkiZone) {
      // Street-level reward chest perched cleanly on the left side of platform 2 (main 2F chests live upstairs!)
      chests.push({
        id: `chest_${zone.id}`,
        x: p2X - 36,
        z: platforms[1].z,
        y: 54,
        opened: false
      });
    }

    const crates = [
      { x: Math.max(200, p1X + 95), z: Math.min(maxLandZ, zone.hasSwimmableLake ? 500 : 592), y: 0, kind: isHistoric ? "barrel" : "crate" },
      { x: p2X + 36, z: platforms[1].z, y: 54, kind: isLab ? "tech_crate" : "crate" }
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
        y: 0,
        floating: false
      },
      {
        id: `mbox_plat_${zone.id}`,
        x: p1X,
        z: midZ,
        y: 0,
        floating: false
      },
      {
        id: `mbox_late_${zone.id}`,
        x: mb2X,
        z: Math.min(maxLandZ, 584),
        y: 0,
        floating: false
      }
    ];

    const hazardKind = null;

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
    if (["LONDON", "VANCOUVER", "DUBLIN", "AMSTERDAM", "BRUSSELS", "LUXEMBOURG"].includes(city)) {
      // Famous rainy maritime / Benelux / Atlantic cities!
      return { sunny: 0.28, rainy: 0.60, snowy: 0.12, indoor: false };
    }
    if (["OSLO", "STOCKHOLM", "COPENHAGEN", "HELSINKI", "REYKJAVÍK"].includes(city)) {
      // Nordic & Arctic skies: crisp northern sun, snow & rain!
      return { sunny: 0.34, rainy: 0.22, snowy: 0.44, indoor: false };
    }
    if (["TORONTO", "MUNICH", "BERLIN", "FRANKFURT", "VIENNA", "SEOUL", "BEIJING", "NEW YORK"].includes(city) || zone.theme === "uetliberg") {
      // Crisp continental cities with frequent winter snow, sun & rain!
      return { sunny: 0.38, rainy: 0.24, snowy: 0.38, indoor: false };
    }
    if (city === "DUBAI") {
      // Arabian Gulf desert sun (zero snow!)
      return { sunny: 0.94, rainy: 0.06, snowy: 0.0, indoor: false };
    }
    if (city === "HAWAII") {
      // Tropical Pacific trade winds: endless Hawaiian sunshine & light tropical showers (zero snow!)
      return { sunny: 0.82, rainy: 0.18, snowy: 0.0, indoor: false };
    }
    if (city === "SINGAPORE" || city === "HONG KONG") {
      // Subtropical / Equatorial: Bright Sun or Monsoon Rain (never snow!)
      return { sunny: 0.56, rainy: 0.44, snowy: 0.0, indoor: false };
    }
    if (["SYDNEY", "AUCKLAND", "USA", "LUGANO", "ROME", "MILAN", "MADRID", "BARCELONA", "LISBON", "BUSAN"].includes(city)) {
      // Sunny Mediterranean / Californian / Coastal Pacific!
      return { sunny: 0.74, rainy: 0.26, snowy: 0.0, indoor: false };
    }
    if (city === "PARIS" || city === "SHANGHAI" || city === "TOKYO" || city === "OSAKA" || city === "KYOTO" || city === "BASEL" || city === "GENÈVE") {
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

  const MOUNTAIN_REGA_ZONES = new Set([8, 9, 30, 34, 69, 70, 71, 72, 78, 80, 85, 101]);
  const SWISS_CITY_REGA_TARGETS = new Set([0, 1, 4, 5, 6, 10, 13, 16, 18, 33, 34, 44, 45, 51, 52, 53, 55, 61, 65, 69, 70, 71, 72, 73, 75, 78, 80, 81, 83, 85, 87, 88, 91, 92, 93, 98, 101, 105, 106, 107, 109, 110]);

  // --- REAL-LIFE ZÜRICH, SWISS, REGA HELICOPTER, EUROPEAN & GLOBAL ROUTING RULES ---
  // Authentic Real-World Direct Commercial Flight Network:
  // Regional airports (EuroAirport Basel BSL, Geneva GVA, Luxembourg LUX, San Jose SJC, etc.) do NOT operate unrealistic direct intercontinental routes!
  const EUROPE_AIRPORT_IDS = new Set([4, 12, 15, 21, 35, 36, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 127, 128, 129, 154]);
  const AMERICAS_AIRPORT_IDS = new Set([22, 37, 38, 131, 139, 152, 158]);
  const SECONDARY_EU_NO_PVG_OCEANIA = new Set([113, 116, 117, 120, 121, 128]);

  function hasDirectCommercialFlight(fromZoneId, toZoneId) {
    if (fromZoneId === toZoneId) return false;
    const fromZ = ZONES[fromZoneId];
    const toZ = ZONES[toZoneId];
    if (!fromZ || !toZ || !fromZ.isIntlAirport || !toZ.isIntlAirport) return false;
    const a = Math.min(fromZoneId, toZoneId);
    const b = Math.max(fromZoneId, toZoneId);
    const has = (id) => a === id || b === id;
    const other = (id) => (a === id ? b : a);

    // No domestic Swiss commercial flights between ZRH / GVA / BSL (take SBB IC / IR!)
    if (isSwissZone(fromZ) && isSwissZone(toZ)) return false;

    // 1. EuroAirport Basel-Mulhouse (BSL, 12): Strictly European short/medium-haul direct flights ONLY!
    //    NO direct flights to Shanghai (PVG), Asia-Pacific, Middle East, or the Americas!
    if (has(12)) {
      return EUROPE_AIRPORT_IDS.has(other(12));
    }

    // 2. Genève Aéroport (GVA, 15): All Europe + DXB (130), JFK (131), YYZ (37), PEK (124) — NO direct PVG, HKG, HND, ICN, SIN, SYD, AKL, SFO, SJC, YVR!
    if (has(15)) {
      const o = other(15);
      return EUROPE_AIRPORT_IDS.has(o) || o === 130 || o === 131 || o === 37 || o === 124;
    }

    // 3. San Jose Mineta Int'l (SJC, 139): North America + Tokyo HND (26) + London LHR (36) ONLY!
    if (has(139)) {
      const o = other(139);
      return AMERICAS_AIRPORT_IDS.has(o) || o === 26 || o === 36;
    }

    // 4. Secondary European airports (BER, LIS, OSL, KEF, DUB, LUX): No direct Shanghai PVG (24) or Oceania (SYD 27 / AKL 126)!
    if (
      (SECONDARY_EU_NO_PVG_OCEANIA.has(a) && (b === 24 || b === 27 || b === 126)) ||
      (SECONDARY_EU_NO_PVG_OCEANIA.has(b) && (a === 24 || a === 27 || a === 126))
    ) {
      return false;
    }

    return true;
  }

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

    // 3. USA SF BAY AREA & SILICON VALLEY MULTI-MODAL TRANSIT (BART, CALTRAIN, CABLE CAR / VTA, FERRY, WAYMO, TAHOE SKI BUS!)
    if (fromZ.city === "USA" && toZ.city === "USA") {
      if (fromZoneId === 144 || toZoneId === 144) {
        return { validModes: ["bus", "taxi", "mobility"], roadKm, blockedReason: null };
      }
      const bayModes = [];
      if (fromZ.hasBart && toZ.hasBart) bayModes.push("bart");
      if (fromZ.hasCaltrain && toZ.hasCaltrain) bayModes.push("caltrain");
      const bayFerryZones = new Set([132, 134, 22, 149, 151]);
      if (bayFerryZones.has(fromZoneId) && bayFerryZones.has(toZoneId)) {
        bayModes.push("ship");
      }
      if (fromZ.localTram && toZ.localTram) bayModes.push("tram");
      if (fromZ.localBus && toZ.localBus) bayModes.push("bus");
      if (hasMicromobilityStation(fromZ) && hasMicromobilityStation(toZ)) {
        if (roadKm <= 18) bayModes.push("publibike");
        if (roadKm <= 12) bayModes.push("escooter");
      }
      bayModes.push("taxi", "mobility");
      return { validModes: bayModes, roadKm, blockedReason: null };
    }

    // 3b. CANADA: Toronto (37) <-> Vancouver (38) via VIA Rail "The Canadian" or Air Canada Flight (NEVER SBB!)
    if (fromZ.city === "CANADA" && toZ.city === "CANADA") {
      return { validModes: ["via_rail", "flight"], roadKm, blockedReason: null };
    }

    // 3c. CHINA: BEIJING (124) <-> THE GREAT WALL OF CHINA (153) via Jing-Zhang HSR (京张高铁 102m地下八达岭长城站), S2 Rail & Bus 877!
    if ((fromZoneId === 124 && toZoneId === 153) || (fromZoneId === 153 && toZoneId === 124)) {
      return { validModes: ["sbb", "bus", "taxi"], roadKm: 68, blockedReason: null };
    }
    if (fromZoneId === 153 || toZoneId === 153) {
      return {
        validModes: [],
        roadKm,
        blockedReason: "Board 京张高铁 (Jing-Zhang HSR) or Bus 877 at BEIJING (124) to climb THE GREAT WALL (153)!"
      };
    }

    // 3d. JAPAN: TOKYO (26) <-> KYOTO (156) <-> OSAKA (155) via Tokaido Shinkansen NOZOMI 300 km/h (+ HND<->KIX Flights)!
    const jpHsrSet = new Set([26, 155, 156]);
    if (jpHsrSet.has(fromZoneId) && jpHsrSet.has(toZoneId)) {
      const jpModes = ["euro_rail"];
      if (fromZ.isIntlAirport && toZ.isIntlAirport) jpModes.push("flight");
      return { validModes: jpModes, roadKm, blockedReason: null };
    }
    if (fromZoneId === 156 || toZoneId === 156) {
      return {
        validModes: [],
        roadKm,
        blockedReason: "Kyoto has no airport! Fly to OSAKA KANSAI (KIX, 155) or TOKYO (HND, 26), then board Tokaido Shinkansen NOZOMI to KYOTO (156)!"
      };
    }

    // 3e. SOUTH KOREA: SEOUL (39) <-> BUSAN (157) via KORAIL KTX 305 km/h & Domestic/Int'l Flights!
    if ((fromZoneId === 39 && toZoneId === 157) || (fromZoneId === 157 && toZoneId === 39)) {
      return { validModes: ["euro_rail", "flight"], roadKm: 390, blockedReason: null };
    }

    // 4. International (25 Countries: Europe, UK, Nordics, North America, Asia-Pacific, Middle East & NZ)
    if (!isSwissZone(fromZ) || !isSwissZone(toZ)) {
      const isEuroRailHub = (z) => Boolean(z && (z.hasEuroRail || z.id === 35 || z.id === 21 || z.id === 36 || z.id === 154));
      const directSwissEuroRailTargets = new Set([112, 113, 123, 127, 128, 129, 154]); // Milan EC, Berlin/Frankfurt ICE, Vienna Railjet, Amsterdam ICE, Lux/Brussels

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

      // 4d-2. Swiss SBB Hubs <-> Direct European Rail Corridors (Milan EC, Vienna Railjet, Berlin/Amsterdam ICE, Lux/Brussels)!
      if (
        (isSwissZone(fromZ) && directSwissEuroRailTargets.has(toZoneId)) ||
        (isSwissZone(toZ) && directSwissEuroRailTargets.has(fromZoneId))
      ) {
        const swZ = isSwissZone(fromZ) ? fromZ : toZ;
        const euModes = [];
        if (swZ.isSBBHub) euModes.push("euro_rail");
        if (fromZ.isIntlAirport && toZ.isIntlAirport) euModes.push("flight");
        if (euModes.length > 0) return { validModes: euModes, roadKm, blockedReason: null };
        return {
          validModes: [],
          roadKm,
          blockedReason: `Board European High-Speed Rail at a Swiss SBB Hub, or fly from ZRH / GVA / BSL to ${toZ.shortName}!`
        };
      }

      // 4d-3. European High-Speed Rail Network (Frecciarossa, DB ICE, Renfe AVE, ÖBB Railjet, Eurostar, SJ X2000, VY, CP, CFL) + Flights!
      if (isEuroRailHub(fromZ) && isEuroRailHub(toZ)) {
        const euModes = ["euro_rail"];
        if (fromZ.isIntlAirport && toZ.isIntlAirport) euModes.push("flight");
        return { validModes: euModes, roadKm, blockedReason: null };
      }

      // 4e. International Flights between Real-World Connected Int'l Airports (NO fake direct flights like PVG <-> BSL!)
      if (fromZ.isIntlAirport && toZ.isIntlAirport) {
        if (hasDirectCommercialFlight(fromZoneId, toZoneId)) {
          const useUnited = fromZ.id === 22 || toZ.id === 22 || fromZ.id === 131 || toZ.id === 131 || fromZ.id === 139 || toZ.id === 139;
          return { validModes: [useUnited ? "united" : "flight"], roadKm, blockedReason: null };
        }
        const viaHub = fromZoneId === 12 || toZoneId === 12 ? "ZÜRICH (ZRH) + SBB IR36 to Basel" : "a major hub (ZRH / LHR / CDG / SFO)";
        return {
          validModes: [],
          roadKm,
          blockedReason: `No direct flight ${fromZ.shortName} ↔ ${toZ.shortName}! Connect via ${viaHub}.`
        };
      }

      if (toZ.city === "USA") {
        return {
          validModes: [],
          roadKm,
          blockedReason: "Fly to SFO AIRPORT (22) or SAN JOSE SJC (139) first, then ride BART / Caltrain / Waymo!"
        };
      }
      if (fromZ.city === "USA") {
        return {
          validModes: [],
          roadKm,
          blockedReason: "Take BART, Caltrain or Waymo to SFO AIRPORT (22) or SAN JOSE SJC (139) to fly!"
        };
      }
      return {
        validModes: [],
        roadKm,
        blockedReason: "Go to an International Airport (ZRH, GVA, BSL, SFO, SJC, JFK, or any major global hub) to fly!"
      };
    }

    // 5. Car-Free Swiss Alpine Peaks (Mount Titlis Ski Resort 8 & Grindelwald First Cliff 9):
    //    REAL-WORLD GEOGRAPHY: Cable-car Gondolas ONLY depart from actual Alpine valley base towns
    //    (Engelberg 93, Kriens 7, Luzern 6, Interlaken 34, Stans 57, Sarnen 58, Zermatt 78, St. Moritz 80) & between Peaks 8 <-> 9!
    //    You CANNOT board a Titlis Gondola from Zürich Landesmuseum, Bahnhofstrasse, or flatland cities!
    if (toZ.carFree || fromZ.carFree) {
      const alpineBaseIds = new Set([6, 7, 8, 9, 34, 57, 58, 78, 80, 93]);
      const peakModes = [];
      if (alpineBaseIds.has(fromZoneId) && alpineBaseIds.has(toZoneId)) {
        peakModes.push("gondola");
      }
      if (canFlyRega) peakModes.push("rega");
      if (peakModes.length > 0) {
        return { validModes: peakModes, roadKm, blockedReason: null };
      }
      return {
        validModes: [],
        roadKm,
        blockedReason: "Take SBB to Luzern / Engelberg / Interlaken first to board the Alpine Gondola (or deploy via Mission Hub [B])!"
      };
    }

    // 6. Swiss Intercity & Short-Distance PubliBike / E-Scooter Travel!
    const modes = [];
    const microModes = [];
    if (hasMicromobilityStation(fromZ) && hasMicromobilityStation(toZ)) {
      if (roadKm <= 18) microModes.push("publibike");
      if (roadKm <= 12) microModes.push("escooter");
    }

    // All Authentic Swiss Lake & River Ferry Networks (SGV, CGN, Mouettes, LNM, SBS Bodensee, URh Rhine, ZSG, SGZ, BLS, Basler Fähre, BSG Aare, NLM)!
    const ferryNetworks = [
      [6, 91, 94, 75, 92],        // Lake Lucerne (Vierwaldstättersee): Luzern <-> Verkehrshaus <-> Beckenried (NW) <-> Brunnen (SZ) <-> Flüelen (UR)
      [13, 107, 52, 106, 79],     // Lake Geneva (Lac Léman): Genève <-> Rade <-> Lausanne <-> Ouchy <-> Montreux/Chillon
      [88, 103, 100, 82, 59],     // Bodensee & Hochrhein: Rorschach (SG) <-> Kreuzlingen/Romanshorn (TG) <-> Stein am Rhein <-> Rheinfall <-> Schaffhausen (SH)
      [51, 89, 96],               // Three-Lakes (LNM): Neuchâtel <-> Port de Neuchâtel (NE) <-> Murten/Morat (FR)
      [42, 40, 28, 3, 83],        // Lake Zürich & Limmat (ZSG): Landesmuseum <-> Grossmünster <-> Bellevue <-> Bürkliplatz <-> Rapperswil (SG)
      [54, 86],                   // Lake Zug (SGZ): Zug <-> Baar/Zugersee
      [77, 34],                   // Lake Thun (BLS): Thun <-> Interlaken Ost
      [10, 98, 99],               // Basel & Rhine (Basler Rheinfähre / BPG): Basel SBB <-> Basel Münster Ferry <-> Augusta Raurica (BL)
      [47, 97],                   // Aare River (BSG): Solothurn <-> Olten
      [16, 17, 105]               // Ticino Lakes (SNL / NLM): Lugano <-> Parco Ciani <-> Locarno Lago Maggiore
    ];
    const sharesFerryNetwork = ferryNetworks.some((net) => net.includes(fromZoneId) && net.includes(toZoneId));
    const sameCanton = getZoneCantonCode(fromZ) && getZoneCantonCode(fromZ) === getZoneCantonCode(toZ);

    if (fromZ.city !== toZ.city && !sameCanton) {
      if (fromZ.isSBBHub && toZ.isSBBHub) {
        modes.push("sbb");
        if (sharesFerryNetwork) modes.push("ship");
        if (roadKm <= 28 && fromZ.localBus && toZ.localBus) modes.push("bus");
        if (roadKm <= 18 && fromZ.localTram && toZ.localTram) modes.push("tram");
        modes.push(...microModes, "mobility", "taxi");
        if (canFlyRega) modes.push("rega");
        return { validModes: modes, roadKm, blockedReason: null };
      }
      if (sharesFerryNetwork) {
        modes.push("ship");
        if (roadKm <= 28 && fromZ.localBus && toZ.localBus) modes.push("bus");
        if (roadKm <= 18 && fromZ.localTram && toZ.localTram) modes.push("tram");
        modes.push(...microModes, "mobility", "taxi");
        if (canFlyRega) modes.push("rega");
        return { validModes: modes, roadKm, blockedReason: null };
      }
      if (roadKm <= 38) {
        if (fromZ.localTram && toZ.localTram && roadKm <= 18) modes.push("tram");
        if (fromZ.localBus && toZ.localBus) modes.push("bus");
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

    // Intra-Canton Local Swiss Transport (SBB / SOB / MGB / RhB / TPF / Trams / Local Buses / Ferries)!
    const isZurichMetro = (z) => Boolean(z && (z.city === "ZÜRICH" || z.city === "KLOTEN"));
    if (sameCanton && !(isZurichMetro(fromZ) && isZurichMetro(toZ))) {
      if (fromZ.isSBBHub && toZ.isSBBHub) modes.push("sbb");
      if (fromZ.localTram && toZ.localTram) modes.push("tram");
      if (fromZ.localBus && toZ.localBus) modes.push("bus");
      if (sharesFerryNetwork || (fromZ.localShip && toZ.localShip)) modes.push("ship");
      if (modes.length === 0) modes.push("bus");
      modes.push(...microModes, "mobility", "taxi");
      if (canFlyRega) modes.push("rega");
      return { validModes: modes, roadKm, blockedReason: null };
    }

    // 7. Real-Life Zürich / Kloten ZVV Network: SBB S-Bahn + VBZ/VBG Trams (4/6/9/10/11) + VBZ/VBG Buses (31/69/80/ETH Link/768) + ZSG Ships!
    if (isZurichMetro(fromZ) && isZurichMetro(toZ)) {
      // Real Zürich S-Bahn Stations ONLY (HB, Stadelhofen, Oerlikon, Flughafen ZRH, Altstetten, Hardbrücke/Prime Tower, Sihlwald SZU S4!)
      // NOTE: Bürkliplatz (3), Bahnhofstrasse (1), ETH (5), Zoo (29), Grossmünster (40) & Google (2) do NOT have SBB stations!
      const sBahnSet = new Set([0, 28, 31, 4, 32, 18, 66]);
      if (sBahnSet.has(fromZoneId) && sBahnSet.has(toZoneId)) {
        modes.push("sbb");
      }
      // Real VBZ Tram network (Tram 4, 6, 9, 10 Glattalbahn, 11, 15) — connects actual Zürich tram stops!
      if (fromZ.localTram && toZ.localTram) {
        modes.push("tram");
      }
      // Real ZVV Bus Corridors ONLY (NO fake direct bus from Zürich HB -> Flughafen Zürich or HB -> Zoo!)
      // - VBZ Trolleybus 31: Zürich HB (0) <-> Landesmuseum/Central (42) <-> Google/Kanonengasse (2) <-> Hardbrücke (18) <-> Altstetten (32)
      // - ETH Link & VBZ Bus 69/80: Zürich HB (0) <-> ETH Zentrum (5) <-> Irchel (44) <-> ETH Hönggerberg (43) <-> Oerlikon (31/33) <-> Hardbrücke (18) <-> Altstetten (32)
      // - VBG Glattalbus 768: Bhf. Oerlikon (31) <-> Messe/Hallenbad Oerlikon (33) <-> Flughafen Zürich (4)
      // - Zürichberg Bus 39 / 751: ETH (5) <-> Zoo Zürich (29) <-> Irchel (44)
      // - Sihltal Regional Bus: Zürich HB (0) <-> Sihlwald (66)
      const zvvBusLines = [
        [0, 2, 18, 32, 42],
        [0, 5, 43, 44, 42],
        [43, 44, 31, 33, 32, 18],
        [31, 33, 4],
        [5, 29, 44],
        [0, 66]
      ];
      if (fromZ.localBus && toZ.localBus && zvvBusLines.some((line) => line.includes(fromZoneId) && line.includes(toZoneId))) {
        modes.push("bus");
      }
      const limmatShipSet = new Set([42, 40, 28, 3]); // ZSG Limmatschiff & Zürichsee Pier: Landesmuseum, Grossmünster, Bellevue/Stadelhofen, Bürkliplatz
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

    // 0. Hawaiʻi Pacific Hub (HNL <-> SFO / NYC / Tokyo / Osaka / Sydney / Vancouver / Seoul) -> HAWAIIAN AIRLINES
    if (fCity === "HAWAII" || tCity === "HAWAII") {
      return {
        airlineKey: "hawaiian",
        airlineName: "HAWAIIAN AIRLINES • ALOHA PACIFIC",
        lineBadge: "HAWAIIAN HA-11",
        badgeColor: "#7c3aed",
        stops: [fZ.shortName, "Mid-Pacific Ocean FL380", "Diamond Head Approach", tZ.shortName]
      };
    }

    // 1. US Hubs (SFO / San Jose SJC / New York JFK) -> UNITED AIRLINES
    if (mode === "united" || fCity === "USA" || tCity === "USA" || fCity === "NEW YORK" || tCity === "NEW YORK") {
      const isTranscon = (fCity === "USA" && tCity === "NEW YORK") || (fCity === "NEW YORK" && tCity === "USA");
      const fNo = isTranscon
        ? "UA-702"
        : fCity === "CANADA" || tCity === "CANADA"
        ? "UA-1482"
        : fZ.region === "APAC" || tZ.region === "APAC"
        ? "UA-893"
        : "UA-45";
      const stops = isTranscon
        ? [fZ.shortName, "Sierra Nevada / Rockies", "Great Plains Airway", tZ.shortName]
        : fCity === "CANADA" || tCity === "CANADA"
        ? [fZ.shortName, "Cascade Range", "Pacific Northwest", tZ.shortName]
        : fZ.region === "APAC" || tZ.region === "APAC"
        ? [fZ.shortName, "Pacific Jetstream", "International Date Line", tZ.shortName]
        : [fZ.shortName, "North Atlantic Airspace", "Continental Divide", tZ.shortName];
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

    // 3. Match Flagship National Carrier of ALL 25 Countries!
    const hubOrder = [fCity, tCity];
    for (const hub of hubOrder) {
      if (hub === "DUBAI") {
        return {
          airlineKey: "emirates",
          airlineName: "EMIRATES A380 • طيران الإمارات",
          lineBadge: "EMIRATES EK-88 (A380)",
          badgeColor: "#b91c1c",
          stops: [fZ.shortName, "Arabian Gulf / Mediterranean FL400", tZ.shortName]
        };
      }
      if (hub === "HONG KONG") {
        return {
          airlineKey: "cathay",
          airlineName: "CATHAY PACIFIC 國泰航空",
          lineBadge: "CATHAY PACIFIC CX-383",
          badgeColor: "#0f766e",
          stops: [fZ.shortName, "South China Sea / Eurasian Corridor", tZ.shortName]
        };
      }
      if (hub === "AUCKLAND") {
        return {
          airlineKey: "air_nz",
          airlineName: "AIR NEW ZEALAND",
          lineBadge: "AIR NEW ZEALAND NZ-104",
          badgeColor: "#0f172a",
          stops: [fZ.shortName, "Tasman Sea / South Pacific", tZ.shortName]
        };
      }
      if (hub === "ROME" || hub === "MILAN") {
        return {
          airlineKey: "ita",
          airlineName: "ITA AIRWAYS • ITALIA",
          lineBadge: hub === "ROME" ? "ITA AIRWAYS AZ-572" : "ITA AIRWAYS AZ-575",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Alps / Tyrrhenian Airspace", tZ.shortName]
        };
      }
      if (hub === "MADRID" || hub === "BARCELONA") {
        return {
          airlineKey: "iberia",
          airlineName: "IBERIA • ESPAÑA",
          lineBadge: hub === "MADRID" ? "IBERIA IB-3467" : "IBERIA IB-3471",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Pyrenees / Iberian Airspace", tZ.shortName]
        };
      }
      if (hub === "LISBON") {
        return {
          airlineKey: "tap",
          airlineName: "TAP AIR PORTUGAL",
          lineBadge: "TAP PORTUGAL TP-927",
          badgeColor: "#15803d",
          stops: [fZ.shortName, "Atlantic Coast / Tagus Approach", tZ.shortName]
        };
      }
      if (hub === "OSLO" || hub === "STOCKHOLM" || hub === "COPENHAGEN") {
        return {
          airlineKey: "sas",
          airlineName: "SAS SCANDINAVIAN AIRLINES",
          lineBadge: hub === "OSLO" ? "SAS SK-842" : hub === "STOCKHOLM" ? "SAS SK-606" : "SAS SK-602",
          badgeColor: "#1e3a8a",
          stops: [fZ.shortName, "Baltic / North Sea Airway", tZ.shortName]
        };
      }
      if (hub === "REYKJAVÍK") {
        return {
          airlineKey: "icelandair",
          airlineName: "ICELANDAIR • ÍSLAND",
          lineBadge: "ICELANDAIR FI-569",
          badgeColor: "#0369a1",
          stops: [fZ.shortName, "North Atlantic / Aurora Corridor", tZ.shortName]
        };
      }
      if (hub === "DUBLIN") {
        return {
          airlineKey: "aer_lingus",
          airlineName: "AER LINGUS • ÉIRE",
          lineBadge: "AER LINGUS EI-343",
          badgeColor: "#15803d",
          stops: [fZ.shortName, "Irish Sea / Celtic Airway", tZ.shortName]
        };
      }
      if (hub === "HELSINKI") {
        return {
          airlineKey: "finnair",
          airlineName: "FINNAIR • SUOMI",
          lineBadge: "FINNAIR AY-1512",
          badgeColor: "#1e3a8a",
          stops: [fZ.shortName, "Gulf of Finland / Baltic FL370", tZ.shortName]
        };
      }
      if (hub === "VIENNA") {
        return {
          airlineKey: "austrian",
          airlineName: "AUSTRIAN AIRLINES",
          lineBadge: "AUSTRIAN OS-562",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Danube / Eastern Alps Airspace", tZ.shortName]
        };
      }
      if (hub === "AMSTERDAM") {
        return {
          airlineKey: "klm",
          airlineName: "KLM ROYAL DUTCH AIRLINES",
          lineBadge: "KLM KL-1954",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Rhine Delta / North Sea Airway", tZ.shortName]
        };
      }
      if (hub === "LUXEMBOURG") {
        return {
          airlineKey: "luxair",
          airlineName: "LUXAIR • LUXEMBOURG",
          lineBadge: "LUXAIR LG-8514",
          badgeColor: "#0ea5e9",
          stops: [fZ.shortName, "Moselle / Ardennes Airspace", tZ.shortName]
        };
      }
      if (hub === "BRUSSELS") {
        return {
          airlineKey: "brussels",
          airlineName: "BRUSSELS AIRLINES",
          lineBadge: "BRUSSELS AIRLINES SN-2714",
          badgeColor: "#1e3a8a",
          stops: [fZ.shortName, "Benelux / Rhine Corridor", tZ.shortName]
        };
      }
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
      if (hub === "SHANGHAI" || hub === "BEIJING") {
        const isPek = hub === "BEIJING";
        const fNo = isPek ? "CA-874" : tCity === "SEOUL" || fCity === "SEOUL" ? "MU-5042" : "MU-219";
        return {
          airlineKey: "china_eastern",
          airlineName: isPek ? "AIR CHINA 中國國際航空" : "CHINA EASTERN 東方航空",
          lineBadge: isPek ? `AIR CHINA ${fNo}` : `CHINA EASTERN ${fNo}`,
          badgeColor: "#dc2626",
          stops: [fZ.shortName, isPek ? "Eurasian Northern Airway" : "East China Sea", tZ.shortName]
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
      if (hub === "HAWAII") {
        return {
          airlineKey: "hawaiian",
          airlineName: "HAWAIIAN AIRLINES / UNITED PACIFIC",
          lineBadge: "HAWAIIAN HA-11",
          badgeColor: "#7c3aed",
          stops: [fZ.shortName, "Mid-Pacific Ocean FL380", tZ.shortName]
        };
      }
      if (hub === "OSAKA") {
        return {
          airlineKey: "ana",
          airlineName: "ANA / JAL KANSAI INT'L",
          lineBadge: "ANA NH-212",
          badgeColor: "#1d4ed8",
          stops: [fZ.shortName, "Kansai / Pacific Airspace", tZ.shortName]
        };
      }
      if (hub === "BUSAN") {
        return {
          airlineKey: "korean",
          airlineName: "KOREAN AIR / AIR BUSAN",
          lineBadge: "KOREAN AIR KE-716",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Korea Strait / East Asia FL370", tZ.shortName]
        };
      }
      if (hub === "MUNICH" || hub === "BERLIN" || hub === "FRANKFURT") {
        return {
          airlineKey: "lufthansa",
          airlineName: "LUFTHANSA",
          lineBadge: hub === "FRANKFURT" ? "LUFTHANSA LH-454" : hub === "BERLIN" ? "LUFTHANSA LH-194" : "LUFTHANSA LH-1188",
          badgeColor: "#1e3a8a",
          stops: [fZ.shortName, "Frankfurt / Rhine-Main Airspace", tZ.shortName]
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
    if ((fromId === 124 && toId === 153) || (fromId === 153 && toId === 124)) {
      if (mode === "bus") {
        return {
          lineBadge: "🚌 BEIJING BUS 877 • 德胜门 ↔ 八达岭长城",
          badgeColor: "#dc2626",
          stops: orient(["北京德胜门箭楼", "G6 京藏高速 • 居庸关", "八达岭长城前山 (好汉坡)"], fromId === 153)
        };
      }
      if (mode === "taxi") {
        return {
          lineBadge: "🚕 G6 JING-ZANG EXPY • 八达岭长城专车",
          badgeColor: "#eab308",
          stops: orient(["北京清河 / 北六环", "居庸关隧道", "八达岭/慕田峪万里长城"], fromId === 153)
        };
      }
      return {
        lineBadge: "🚄 京张高铁 G8811 • 复兴号智能动车组 (350 km/h)",
        badgeColor: "#dc2626",
        stops: orient(["北京北站 / 清河站", "昌平站 • 燕山隧道", "八达岭长城站 (102m 地下深埋)"], fromId === 153)
      };
    }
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

    // 3. REAL ZÜRICH / KLOTEN VBZ & VBG TRAM LINES (Tram 4, Tram 9, Tram 10 Glattalbahn, Tram 11, Tram 15)!
    const isZvvCity = (z) => Boolean(z && (z.city === "ZÜRICH" || z.city === "KLOTEN"));
    if (mode === "tram" && isZvvCity(fZ) && isZvvCity(tZ)) {
      // Tram 10 Glattalbahn: HB <-> ETH/Unispital <-> USZ/UZH Irchel (44) <-> Oerlikon (31) <-> Kloten Balsberg <-> ZRH Airport (4)
      if (fromId === 4 || toId === 4) {
        const toAir = toId === 4;
        const other = toAir ? fromId : toId;
        const startStops =
          other === 31
            ? ["Bhf. Oerlikon Ost", "Leutschenbach", "Glattpark", "Glattbrugg", "Kloten Balsberg", "Zürich Flughafen (Kloten)"]
            : other === 44
            ? ["Universität Irchel", "Milchbuck", "Bhf. Oerlikon Ost", "Glattbrugg", "Kloten Balsberg", "Zürich Flughafen (Kloten)"]
            : ["Bahnhofplatz / HB", "ETH / Unispital", "Universität Irchel", "Bhf. Oerlikon Ost", "Kloten Balsberg", "Zürich Flughafen (Kloten)"];
        return { lineBadge: "VBG / VBZ TRAM 10 (GLATTALBAHN)", badgeColor: "#db2777", stops: orient(startStops, !toAir) };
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

    // 4. REAL ETH LINK SCIENCE CITY SHUTTLE, BUS 80, BUS 69, VBG GLATTALBUS 768, BUS 39/751 & TROLLEYBUS 31!
    if (mode === "bus" && isZvvCity(fZ) && isZvvCity(tZ)) {
      if (fromId === 4 || toId === 4) {
        const toAir = toId === 4;
        const other = toAir ? fromId : toId;
        return {
          lineBadge: "VBG GLATTALBUS 768 • KLOTEN",
          badgeColor: "#0284c7",
          stops: orient(
            [other === 33 ? "Messe / Hallenbad Oerlikon" : "Bhf. Oerlikon Nord", "Glattpark", "Glattbrugg", "Kloten Balsberg", "Zürich Flughafen (Kloten)"],
            !toAir
          )
        };
      }
      if (fromId === 29 || toId === 29) {
        const toZoo = toId === 29;
        const other = toZoo ? fromId : toId;
        return {
          lineBadge: "VBZ BUS 39 / 751",
          badgeColor: "#0284c7",
          stops: orient(
            [other === 44 ? "Universität Irchel" : "ETH / Universitätsspital", "Toblerplatz", "Kirche Fluntern", "Zoo Zürich"],
            !toZoo
          )
        };
      }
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

    // 5. REAL ZÜRICH / KLOTEN SBB S-BAHN (S2 / S5 / S8 / S11 / S12 / S16 / IR36)!
    if (mode === "sbb" && isZvvCity(fZ) && isZvvCity(tZ)) {
      if ((fromId === 0 && toId === 28) || (fromId === 28 && toId === 0)) {
        return {
          lineBadge: "SBB S16 (HIRSCHENGRABEN)",
          badgeColor: "#dc2626",
          stops: orient(["Zürich HB (Gleis 43)", "Hirschengrabentunnel", "Zürich Stadelhofen"], fromId === 28)
        };
      }
      if ([31, 4].includes(fromId) || [31, 4].includes(toId)) {
        const involvesAir = fromId === 4 || toId === 4;
        const line = involvesAir ? "SBB S2 / S16 / IR36 • KLOTEN ZRH" : "SBB S8 / S14 • OERLIKON";
        const stops = [];
        if (fromId === 32 || toId === 32) stops.push("Zürich Altstetten");
        if (fromId === 18 || toId === 18) stops.push("Zürich Hardbrücke");
        if (fromId === 28 || toId === 28) stops.push("Zürich Stadelhofen");
        if (![31, 4].every((x) => x === fromId || x === toId)) stops.push("Zürich HB (Weinbergtunnel)");
        stops.push("Zürich Oerlikon");
        if (involvesAir) {
          stops.push("Zürich Flughafen (Kloten • ZRH)");
        }
        if (fromId === 4 || (fromId === 31 && toId !== 4)) stops.reverse();
        return { lineBadge: line, badgeColor: "#dc2626", stops };
      }
      if ([18, 32].includes(fromId) || [18, 32].includes(toId)) {
        const stops = [];
        if (fromId === 28 || toId === 28) stops.push("Zürich Stadelhofen");
        stops.push("Zürich HB", "Zürich Hardbrücke (Prime Tower)");
        if (fromId === 32 || toId === 32) stops.push("Zürich Altstetten");
        if (fromId === 32 || (fromId === 18 && (toId === 0 || toId === 28))) stops.reverse();
        return { lineBadge: "SBB S5 / S11 / S12", badgeColor: "#dc2626", stops };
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

    // 6b. CANADA VIA RAIL "THE CANADIAN" (Toronto <-> Vancouver — authentic VIA Rail Canada, NEVER SBB!)
    if (mode === "via_rail") {
      return {
        lineBadge: "VIA RAIL CANADA • THE CANADIAN",
        badgeColor: "#ca8a04",
        stops: orient(
          ["Toronto Union", "Winnipeg", "Saskatoon", "Edmonton", "Jasper Rockies", "Kamloops", "Vancouver Pacific Central"],
          fromId === 38
        )
      };
    }

    // 6c. SF BAY AREA BART RAPID TRANSIT!
    if (mode === "bart") {
      const bartSpine = [
        { id: 132, name: "Embarcadero BART (SF)" },
        { id: 134, name: "Powell / SoMa BART" },
        { id: 133, name: "16th St Mission (Cerebral Valley)" },
        { id: 22, name: "SFO Airport BART" },
        { id: 139, name: "Berryessa / San Jose BART" }
      ];
      const iA = bartSpine.findIndex((x) => x.id === fromId);
      const iB = bartSpine.findIndex((x) => x.id === toId);
      const stops =
        iA !== -1 && iB !== -1
          ? (iA < iB ? bartSpine.slice(iA, iB + 1) : bartSpine.slice(iB, iA + 1).reverse()).map((s) => s.name)
          : [fZ.shortName, "Daly City / Bay Tunnel", tZ.shortName];
      return {
        lineBadge: "BART • BAY AREA RAPID TRANSIT",
        badgeColor: "#0284c7",
        stops
      };
    }

    // 6d. SILICON VALLEY CALTRAIN ELECTRIC (STADLER KISS)!
    if (mode === "caltrain") {
      const calSpine = [
        { id: 134, name: "SF 4th & King (SoMa)" },
        { id: 22, name: "Millbrae / SFO" },
        { id: 135, name: "Menlo Park (Sand Hill / a16z)" },
        { id: 136, name: "Palo Alto (Stanford)" },
        { id: 137, name: "Mountain View (Big Tech)" },
        { id: 23, name: "Sunnyvale / Cupertino Ring" },
        { id: 138, name: "Santa Clara (GPU Forge)" },
        { id: 139, name: "San Jose Diridon (SJC)" }
      ];
      const iA = calSpine.findIndex((x) => x.id === fromId);
      const iB = calSpine.findIndex((x) => x.id === toId);
      const stops =
        iA !== -1 && iB !== -1
          ? (iA < iB ? calSpine.slice(iA, iB + 1) : calSpine.slice(iB, iA + 1).reverse()).map((s) => s.name)
          : [fZ.shortName, "Redwood City / Palo Alto", tZ.shortName];
      return {
        lineBadge: "CALTRAIN ELECTRIC • SILICON VALLEY EXPRESS",
        badgeColor: "#dc2626",
        stops
      };
    }

    // 6e. GLOBAL HIGH-SPEED RAIL (DB ICE, Tokaido Shinkansen, Korail KTX, Frecciarossa, Renfe AVE, ÖBB Railjet, Eurostar, SJ X2000)!
    if (mode === "euro_rail") {
      const cPair = `${fZ.city}->${tZ.city}`;
      // GERMANY DB ICE SPRINTER CORRIDORS (München <-> Frankfurt <-> Berlin!)
      if ((fromId === 35 && toId === 154) || (fromId === 154 && toId === 35)) {
        return {
          lineBadge: "🚄 DB ICE 524 (300 km/h) • MÜNCHEN ↔ FRANKFURT",
          badgeColor: "#dc2626",
          stops: orient(["München Hbf", "Nürnberg Hbf", "Würzburg Hbf", "Frankfurt (Main) Hbf"], fromId === 154)
        };
      }
      if ((fromId === 154 && toId === 113) || (fromId === 113 && toId === 154)) {
        return {
          lineBadge: "🚄 DB ICE SPRINTER 1094 (300 km/h) • FRANKFURT ↔ BERLIN",
          badgeColor: "#dc2626",
          stops: orient(["Frankfurt (Main) Hbf", "Fulda", "Erfurt Hbf", "Berlin Südkreuz", "Berlin Hbf"], fromId === 113)
        };
      }
      if ((fromId === 35 && toId === 113) || (fromId === 113 && toId === 35)) {
        return {
          lineBadge: "🚄 DB ICE SPRINTER 1004 (300 km/h) • MÜNCHEN ↔ BERLIN",
          badgeColor: "#dc2626",
          stops: orient(["München Hbf", "Nürnberg Hbf", "Erfurt Hbf", "Halle (Saale)", "Berlin Hbf"], fromId === 113)
        };
      }
      // JAPAN JR TOKAIDO SHINKANSEN NOZOMI (Tokyo <-> Kyoto <-> Shin-Osaka!)
      if ((fromId === 26 && toId === 155) || (fromId === 155 && toId === 26)) {
        return {
          lineBadge: "🚅 JR TOKAIDO SHINKANSEN NOZOMI • 東京 ↔ 新大阪",
          badgeColor: "#1d4ed8",
          stops: orient(["Tokyo Station 東京駅", "Shinagawa 品川", "Shin-Yokohama 新横浜", "Nagoya 名古屋", "Kyoto 京都", "Shin-Osaka 新大阪"], fromId === 155)
        };
      }
      if ((fromId === 26 && toId === 156) || (fromId === 156 && toId === 26)) {
        return {
          lineBadge: "🚅 JR TOKAIDO SHINKANSEN NOZOMI • 東京 ↔ 京都",
          badgeColor: "#1d4ed8",
          stops: orient(["Tokyo Station 東京駅", "Shinagawa 品川", "Shin-Yokohama 新横浜", "Nagoya 名古屋", "Kyoto Station 京都駅"], fromId === 156)
        };
      }
      if ((fromId === 156 && toId === 155) || (fromId === 155 && toId === 156)) {
        return {
          lineBadge: "🚅 JR TOKAIDO SHINKANSEN • 京都 ↔ 新大阪",
          badgeColor: "#1d4ed8",
          stops: orient(["Kyoto Station 京都駅", "Takatsuki 高槻", "Shin-Osaka 新大阪"], fromId === 155)
        };
      }
      // SOUTH KOREA KORAIL KTX-SANCHEON (Seoul <-> Busan!)
      if ((fromId === 39 && toId === 157) || (fromId === 157 && toId === 39)) {
        return {
          lineBadge: "🚄 KORAIL KTX-SANCHEON 001 (305 km/h) • 서울 ↔ 부산",
          badgeColor: "#0284c7",
          stops: orient(["Seoul Station 서울역", "Gwangmyeong 광명", "Daejeon 대전", "Dongdaegu 동대구", "Busan Station 부산역"], fromId === 157)
        };
      }
      // ITALY FRECCIAROSSA 1000 (Roma <-> Milano!)
      if ((fromId === 111 && toId === 112) || (fromId === 112 && toId === 111)) {
        return {
          lineBadge: "🚄 FRECCIAROSSA 1000 (300 km/h) • MILANO ↔ ROMA",
          badgeColor: "#dc2626",
          stops: orient(["Milano Centrale", "Bologna Centrale", "Firenze S.M.N.", "Roma Termini"], fromId === 111)
        };
      }
      if (cPair.includes("ROME") || cPair.includes("MILAN")) {
        return {
          lineBadge: "EUROCITY / FRECCIAROSSA",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Bologna / Gotthard / Alps", tZ.shortName]
        };
      }
      // SPAIN RENFE AVE (Madrid <-> Barcelona!)
      if ((fromId === 114 && toId === 115) || (fromId === 115 && toId === 114)) {
        return {
          lineBadge: "🚄 RENFE AVE 310 (310 km/h) • MADRID ↔ BARCELONA",
          badgeColor: "#7e22ce",
          stops: orient(["Madrid Atocha", "Zaragoza Delicias", "Camp de Tarragona", "Barcelona Sants"], fromId === 115)
        };
      }
      if (cPair.includes("VIENNA")) {
        return {
          lineBadge: "ÖBB RAILJET EXPRESS • AUSTRIA",
          badgeColor: "#b91c1c",
          stops: [fZ.shortName, "Innsbruck / Salzburg / Linz", tZ.shortName]
        };
      }
      if (cPair.includes("MADRID") || cPair.includes("BARCELONA") || cPair.includes("LISBON")) {
        return {
          lineBadge: cPair.includes("LISBON") ? "CP ALFA PENDULAR / RENFE" : "RENFE AVE 310 • ESPAÑA",
          badgeColor: "#7e22ce",
          stops: [fZ.shortName, "Zaragoza / Iberian High-Speed", tZ.shortName]
        };
      }
      if (cPair.includes("OSLO") || cPair.includes("STOCKHOLM") || cPair.includes("COPENHAGEN")) {
        return {
          lineBadge: "SJ X2000 / VY / ØRESUND RAIL",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Malmö / Gothenburg / Øresund Bridge", tZ.shortName]
        };
      }
      if (cPair.includes("FRANKFURT") || cPair.includes("BERLIN") || cPair.includes("MUNICH")) {
        return {
          lineBadge: "🚄 DB ICE INTERNATIONAL • GERMANY",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Frankfurt / Mannheim / Köln • DB ICE", tZ.shortName]
        };
      }
      if (cPair.includes("AMSTERDAM") || cPair.includes("BRUSSELS") || cPair.includes("LUXEMBOURG")) {
        return {
          lineBadge: "EUROSTAR / THALYS / DB ICE • BENELUX",
          badgeColor: "#1d4ed8",
          stops: [fZ.shortName, "Antwerp / Liège / Cologne", tZ.shortName]
        };
      }
      return {
        lineBadge: "DB ICE SPRINTER • EURO RAIL",
        badgeColor: "#dc2626",
        stops: [fZ.shortName, "Frankfurt / Munich / Euro-Corridor", tZ.shortName]
      };
    }

    // 7. AUTHENTIC REGIONAL SWISS & SF BAY FERRIES, TRAMS & LOCAL BUSES!
    if (mode === "ship" && fZ.city === "USA" && tZ.city === "USA") {
      return {
        lineBadge: "⛴️ SF BAY FERRY • GOLDEN GATE & EMBARCADERO",
        badgeColor: "#0284c7",
        stops: [fZ.shortName, "Bay Bridge / Treasure Island", tZ.shortName]
      };
    }
    if (mode === "tram" && fZ.city === "USA" && tZ.city === "USA") {
      const isSF = [132, 133, 134].includes(fromId) || [132, 133, 134].includes(toId);
      return {
        lineBadge: isSF ? "🚋 SF CABLE CAR & MUNI METRO" : "🚋 VTA LIGHT RAIL • SILICON VALLEY",
        badgeColor: isSF ? "#b91c1c" : "#0284c7",
        stops: [fZ.shortName, isSF ? "Market St / Embarcadero" : "Tasman / Shoreline", tZ.shortName]
      };
    }
    if (mode === "bus" && fZ.city === "USA" && tZ.city === "USA") {
      if (fromId === 144 || toId === 144) {
        return {
          lineBadge: "🚌 BAY AREA SKI BUS • I-80 TO LAKE TAHOE",
          badgeColor: "#1d4ed8",
          stops: [fZ.shortName, "I-80 East • Donner Pass (7,056 ft)", tZ.shortName]
        };
      }
      if (fromId === 142 || toId === 142) {
        return {
          lineBadge: "🚌 SAMTRANS 117 • CA-1 HALF MOON BAY",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "CA-92 Coastal Ridge / Pillar Point", tZ.shortName]
        };
      }
      if (fromId === 143 || toId === 143) {
        return {
          lineBadge: "🚌 AC TRANSIT / BART • MISSION PEAK TRAIL",
          badgeColor: "#d97706",
          stops: [fZ.shortName, "Dumbarton CA-84 / Fremont Stanford Ave", tZ.shortName]
        };
      }
      if (fromId === 145 || toId === 145) {
        return {
          lineBadge: "🚌 META SHUTTLE • 1 HACKER WAY MENLO PARK",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Willow Rd / Bayfront Expy CA-84", tZ.shortName]
        };
      }
      if (fromId === 146 || toId === 146) {
        return {
          lineBadge: "🚌 TESLA EXPRESS • FREMONT GIGAFACTORY",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "I-880 / Kato Rd / Warm Springs BART", tZ.shortName]
        };
      }
      if (fromId === 149 || toId === 149) {
        return {
          lineBadge: "🚌 GOLDEN GATE TRANSIT 130 • US-101 BRIDGE",
          badgeColor: "#ea580c",
          stops: [fZ.shortName, "🌉 Golden Gate Bridge (North/South Towers)", tZ.shortName]
        };
      }
      if (fromId === 150 || toId === 150 || fromId === 151 || toId === 151 || fromId === 152 || toId === 152) {
        return {
          lineBadge: "🚌 AC TRANSIT F / NL • I-80 BAY BRIDGE",
          badgeColor: "#15803d",
          stops: [fZ.shortName, "🌉 I-80 Bay Bridge & Treasure Island", tZ.shortName]
        };
      }
      return {
        lineBadge: "🚌 TECH CAMPUS SHUTTLE / MARGUERITE / SAMTRANS",
        badgeColor: "#16a34a",
        stops: [fZ.shortName, "El Camino Real / US-101 Express", tZ.shortName]
      };
    }
    if (mode === "ship") {
      const ids = [fromId, toId];
      if (ids.some((x) => [6, 91, 94, 75, 92].includes(x))) {
        return {
          lineBadge: "⛴️ SGV • VIERWALDSTÄTTERSEE PADDLE STEAMER & FERRY",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Weggis / Beckenried", "Vitznau (Rigi)", "Treib / Rütli", tZ.shortName]
        };
      }
      if (ids.some((x) => [13, 107, 52, 106, 79].includes(x))) {
        const isMouettes = [13, 107].includes(fromId) && [13, 107].includes(toId);
        return {
          lineBadge: isMouettes ? "⛴️ MOUETTES GENEVOISES M1–M4 (RADE DE GENÈVE)" : "⛴️ CGN • LAC LÉMAN BELLE ÉPOQUE STEAMER",
          badgeColor: "#0284c7",
          stops: isMouettes
            ? [fZ.shortName, "Pâquis", "Molard / Eaux-Vives", tZ.shortName]
            : [fZ.shortName, "Morges / Ouchy", "Vevey-Marché", "Château de Chillon", tZ.shortName]
        };
      }
      if (ids.some((x) => [88, 103].includes(x))) {
        return {
          lineBadge: "⛴️ SBS • BODENSEE LAKE CONSTANCE FERRY",
          badgeColor: "#0d9488",
          stops: [fZ.shortName, "Arbon", "Romanshorn", "Kreuzlingen Hafen", tZ.shortName]
        };
      }
      if (ids.some((x) => [100, 82, 59].includes(x))) {
        return {
          lineBadge: "⛴️ URH • UNTERSEE & RHEIN RIVER BOAT",
          badgeColor: "#0d9488",
          stops: [fZ.shortName, "Diessenhofen", "Büsingen", "Rheinfall / Schaffhausen", tZ.shortName]
        };
      }
      if (ids.some((x) => [51, 89, 96].includes(x))) {
        return {
          lineBadge: "⛴️ LNM • LAC DE NEUCHÂTEL & MORAT THREE-LAKES FERRY",
          badgeColor: "#15803d",
          stops: [fZ.shortName, "Canal de la Broye", "Sugiez / Vully", tZ.shortName]
        };
      }
      if (ids.some((x) => [10, 98, 99].includes(x))) {
        return {
          lineBadge: "⛴️ BASLER RHEINFÄHRE 'LEU' & BPG RHINE BOAT",
          badgeColor: "#16a34a",
          stops: [fZ.shortName, "Mittlere Brücke", "Münsterfähre / St. Alban", tZ.shortName]
        };
      }
      if (ids.some((x) => [47, 97].includes(x))) {
        return {
          lineBadge: "⛴️ BSG • AARE RIVER SCENIC FERRY",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Altreu Stork Village", "Aarwangen", tZ.shortName]
        };
      }
      if (ids.some((x) => [77, 34].includes(x))) {
        return {
          lineBadge: "⛴️ BLS • THUNERSEE ALPINE STEAMER",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Oberhofen Castle", "Spiez Bay", "Beatenbucht", tZ.shortName]
        };
      }
      if (ids.some((x) => [54, 86].includes(x))) {
        return {
          lineBadge: "⛴️ SGZ • ZUGERSEE LAKE FERRY",
          badgeColor: "#0284c7",
          stops: [fZ.shortName, "Zug Bahnhofsteg", "Cham / Walchwil", tZ.shortName]
        };
      }
      if (ids.some((x) => [83, 3].includes(x))) {
        return {
          lineBadge: "⛴️ ZSG • ZÜRICHSEE PADDLE STEAMER (STADT ZÜRICH)",
          badgeColor: "#0d9488",
          stops: [fZ.shortName, "Küsnacht / Meilen", "Insel Ufenau", tZ.shortName]
        };
      }
      if (ids.some((x) => [16, 17, 105].includes(x))) {
        return {
          lineBadge: "⛴️ SNL / NLM • BATTELLO LAGO DI LUGANO & MAGGIORE",
          badgeColor: "#0d9488",
          stops: [fZ.shortName, "Gandria / Ascona", "Isole di Brissago", tZ.shortName]
        };
      }
    }
    if (mode === "tram") {
      const cA = getZoneCantonCode(fZ);
      const cB = getZoneCantonCode(tZ);
      if (cA === "SG" || cB === "SG") {
        return {
          lineBadge: "AB S21 • ST. GALLEN CITY TRAM-TRAIN",
          badgeColor: "#15803d",
          stops: [fZ.shortName, "Marktplatz Bohl", "Spisertor", tZ.shortName]
        };
      }
      if (cA === "NE" || cB === "NE") {
        return {
          lineBadge: "TRANSN LITTORAIL TRAM 215 (NEUCHÂTEL)",
          badgeColor: "#15803d",
          stops: [fZ.shortName, "Place Pury", "Évole / Serrières", tZ.shortName]
        };
      }
      if (cA === "VD" || cB === "VD") {
        return {
          lineBadge: "TL MÉTRO M2 • LAUSANNE–OUCHY",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Lausanne-Flon", "Grancy / Délices", tZ.shortName]
        };
      }
      if (cA === "BL" || cB === "BL") {
        return {
          lineBadge: "BLT TRAM 14 / 19 • BASELBIET",
          badgeColor: "#eab308",
          stops: [fZ.shortName, "Muttenz / Pratteln", "Frenkendorf", tZ.shortName]
        };
      }
      if (cA === "BS" || cB === "BS") {
        return {
          lineBadge: "BVB GREEN TRAM 8 / 3 • BASEL",
          badgeColor: "#16a34a",
          stops: [fZ.shortName, "Aeschenplatz", "Barfüsserplatz / Mittlere Brücke", tZ.shortName]
        };
      }
      if (cA === "GE" || cB === "GE") {
        return {
          lineBadge: "TPG TRAM 15 / 18 • GENÈVE",
          badgeColor: "#ea580c",
          stops: [fZ.shortName, "Bel-Air / Rive", "Servette / Meyrin", tZ.shortName]
        };
      }
      if (cA === "BE" || cB === "BE") {
        return {
          lineBadge: "BERNMOBIL TRAM 9 • ZYTGLOGGE",
          badgeColor: "#dc2626",
          stops: [fZ.shortName, "Bärenplatz", "Zytglogge / Nydegg", tZ.shortName]
        };
      }
    }
    if (mode === "bus") {
      const cA = getZoneCantonCode(fZ);
      const cB = getZoneCantonCode(tZ);
      if (cA === "SG" && cB === "SG") {
        return { lineBadge: "VBSG TROLLEYBUS 1 / 2 • ST. GALLEN", badgeColor: "#15803d", stops: [fZ.shortName, "Marktplatz", "Klosterplatz", tZ.shortName] };
      }
      if (cA === "NE" && cB === "NE") {
        return { lineBadge: "TRANSN TROLLEYBUS 101 / 301 • NEUCHÂTEL", badgeColor: "#15803d", stops: [fZ.shortName, "Place Pury", "Vue-des-Alpes", tZ.shortName] };
      }
      if (cA === "LU" && cB === "LU") {
        return { lineBadge: "VBL TROLLEYBUS 1 / 6 / 8 • LUZERN", badgeColor: "#1d4ed8", stops: [fZ.shortName, "Schwanenplatz", "Seeburg / Kriens", tZ.shortName] };
      }
      if (cA === "SZ" && cB === "SZ") {
        return { lineBadge: "AUTO AG SCHWYZ • BUS 1 / 2 (STOOS & EINSIEDELN)", badgeColor: "#dc2626", stops: [fZ.shortName, "Schwyz Post", "Seewen / Ibach", tZ.shortName] };
      }
      if (cA === "UR" && cB === "UR") {
        return { lineBadge: "AUTO AG URI • BUS 1 (ALTDORF–FLÜELEN–GOTTHARD)", badgeColor: "#eab308", stops: [fZ.shortName, "Altdorf Telldenkmal", "Flüelen Hafen", tZ.shortName] };
      }
      if (cA === "GL" && cB === "GL") {
        return { lineBadge: "GLARNERBUS 501 • KLÖNTALERSEE & BRAUNWALD", badgeColor: "#dc2626", stops: [fZ.shortName, "Riedern", "Vorauen Klöntal", tZ.shortName] };
      }
      if (cA === "TI" && cB === "TI") {
        return { lineBadge: "AUTOPOSTALE / FART / TPL TICINO BUS", badgeColor: "#0d9488", stops: [fZ.shortName, "Monte Ceneri", "Giubiasco / Ascona", tZ.shortName] };
      }
      if (cA === "GR" && cB === "GR") {
        return { lineBadge: "POSTAUTO GRAUBÜNDEN / VBD DAVOS BUS", badgeColor: "#eab308", stops: [fZ.shortName, "Lenzerheide / Klosters", "Tiefencastel", tZ.shortName] };
      }
      if (cA === "VS" && cB === "VS") {
        return { lineBadge: "CARPOSTAL / POSTAUTO VALAIS BUS", badgeColor: "#eab308", stops: [fZ.shortName, "Sierre / Leuk", "Visp", tZ.shortName] };
      }
      if (cA === "JU" && cB === "JU") {
        return { lineBadge: "CARPOSTAL JURA • DELÉMONT–ST-URSANNE", badgeColor: "#b91c1c", stops: [fZ.shortName, "Courfaivre", "Col des Rangiers", tZ.shortName] };
      }
      if (cA === "FR" && cB === "FR") {
        return { lineBadge: "TPF BUS • FRIBOURG–MORAT–GRUYÈRES", badgeColor: "#1e293b", stops: [fZ.shortName, "Bulle / Avenches", tZ.shortName] };
      }
      if (cA === "AG" && cB === "AG") {
        return { lineBadge: "RVBW / BBA AARGAU BUS", badgeColor: "#1d4ed8", stops: [fZ.shortName, "Brugg AG", "Schloss Habsburg", tZ.shortName] };
      }
      if (cA === "BE" && cB === "BE") {
        return { lineBadge: "BERNMOBIL BUS 12 • BÄRENPARK", badgeColor: "#dc2626", stops: [fZ.shortName, "Bärenplatz", "Zytglogge", tZ.shortName] };
      }
      if (cA === "BS" || cB === "BS") {
        return { lineBadge: "BVB BUS 50 / 34 • BASEL", badgeColor: "#16a34a", stops: [fZ.shortName, "Brausebad / Wettsteinplatz", tZ.shortName] };
      }
      return { lineBadge: "POSTAUTO / SWISS LOCAL BUS", badgeColor: "#eab308", stops: [fZ.shortName, "Postplatz / Zentrum", tZ.shortName] };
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
        tZ.id === 4 || tZ.city === "KLOTEN"
          ? "Rega-Center Zürich-Flughafen (Kloten)"
          : tZ.city === "ZÜRICH"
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
        fZ.city === "USA"
          ? "SF Embarcadero / Bay Trail"
          : fZ.city === "ZÜRICH" || fZ.city === "KLOTEN"
          ? "Züri / Glattal Veloweg"
          : fZ.city === "BASEL"
          ? "Rhein-Veloweg Basel"
          : fZ.city === "GENÈVE"
          ? "Voie Verte Genève"
          : "SchweizMobil Veloland";
      return {
        lineBadge:
          fZ.city === "USA"
            ? mode === "publibike"
              ? "🚲 BAY WHEELS E-BIKE"
              : "🛴 SF / SILICON VALLEY E-SCOOTER"
            : mode === "publibike"
            ? "🚲 PUBLIBIKE E-BIKE (SHORT DISTANCE)"
            : "🛴 SWISS E-SCOOTER (SHORT DISTANCE)",
        badgeColor: TRANSIT_MODES[mode].badgeColor,
        stops: [fZ.shortName, cycleVia, tZ.shortName]
      };
    }
    if (mode === "taxi" || mode === "mobility") {
      const via = fZ.city === "USA" ? "US-101 Bayshore / I-280 Fwy" : computeRoadDistanceKm(fromId, toId) > 25 ? "Swiss Autobahn A1" : "City Ring";
      return {
        lineBadge: fZ.city === "USA" && mode === "taxi" ? "🤖 WAYMO AUTONOMOUS ROBOTAXI" : mode === "taxi" ? "METERED TAXI" : "MOBILITY CAR",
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
      return 120;
    }

    // Realistic TGV / Eurostar / VIA Rail / EuroCity & Airline Ticket Prices!
    if (mode === "tgv") {
      if (toZ.city === "LONDON" || fromZ.city === "LONDON") {
        return 115; // Eurostar Channel Tunnel
      }
      if (toZ.city === "MUNICH" || fromZ.city === "MUNICH") {
        return 96; // DB ICE / TGV Munich <-> Paris
      }
      return 88; // TGV Lyria
    }
    if (mode === "via_rail") {
      return 145; // VIA Rail Canada "The Canadian" (Toronto <-> Vancouver)
    }
    if (mode === "bart") {
      return Math.min(11, Math.max(5, Math.round(4 + km * 0.14)));
    }
    if (mode === "caltrain") {
      return Math.min(13, Math.max(6, Math.round(5 + km * 0.14)));
    }
    if (mode === "euro_rail") {
      return Math.min(118, Math.max(46, Math.round(38 + km * 0.08)));
    }
    if (mode === "united") {
      if ((fromZ.city === "USA" && toZ.city === "NEW YORK") || (fromZ.city === "NEW YORK" && toZ.city === "USA")) return 340;
      if (fromZ.city === "CANADA" || toZ.city === "CANADA") return 290; // Vancouver / Toronto <-> SFO
      return 980; // Transatlantic / Transpacific United Airlines
    }
    if (mode === "flight") {
      if (fromZ.city === "CANADA" && toZ.city === "CANADA") return 260; // Toronto <-> Vancouver Air Canada
      const euroCities = new Set([
        "MUNICH", "BERLIN", "PARIS", "LONDON", "ROME", "MILAN", "MADRID", "BARCELONA", "LISBON",
        "OSLO", "STOCKHOLM", "COPENHAGEN", "REYKJAVÍK", "DUBLIN", "HELSINKI", "VIENNA",
        "AMSTERDAM", "LUXEMBOURG", "BRUSSELS"
      ]);
      const fromEuro = isSwissZone(fromZ) || euroCities.has(fromZ.city);
      const toEuro = isSwissZone(toZ) || euroCities.has(toZ.city);
      if (fromEuro && toEuro) {
        if (toZ.city === "REYKJAVÍK" || fromZ.city === "REYKJAVÍK") return 340;
        if (toZ.city === "MUNICH" || fromZ.city === "MUNICH" || toZ.city === "MILAN" || fromZ.city === "MILAN" || toZ.city === "VIENNA" || fromZ.city === "VIENNA") return 210;
        return 240; // Intra-Europe short-haul
      }
      if ((fromEuro && (toZ.city === "CANADA" || toZ.city === "NEW YORK")) || ((fromZ.city === "CANADA" || fromZ.city === "NEW YORK") && toEuro)) {
        return 890; // Transatlantic Europe <-> North America
      }
      if (fromZ.city === "DUBAI" || toZ.city === "DUBAI") {
        return fromEuro || toEuro ? 680 : 790;
      }
      const asianHubs = new Set(["SEOUL", "SHANGHAI", "BEIJING", "HONG KONG", "SINGAPORE", "TOKYO"]);
      if (asianHubs.has(fromZ.city) && asianHubs.has(toZ.city)) return 420;
      if (fromZ.city === "SYDNEY" && toZ.city === "AUCKLAND") return 320;
      if (fromZ.city === "AUCKLAND" && toZ.city === "SYDNEY") return 320;
      const oceania = new Set(["SYDNEY", "AUCKLAND"]);
      if ((asianHubs.has(fromZ.city) && oceania.has(toZ.city)) || (oceania.has(fromZ.city) && asianHubs.has(toZ.city))) {
        return 680;
      }
      if (oceania.has(toZ.city) || oceania.has(fromZ.city)) return 1680;
      return 1180; // Intercontinental long-haul
    }
    if (mode === "publibike") {
      return Math.min(7, 3 + Math.ceil(km * 0.2));
    }
    if (mode === "escooter") {
      return Math.min(7, 2 + Math.ceil(km * 0.35)); // CHF 3..7 short-distance e-scooter hop!
    }
    if (mode === "mobility") {
      return Math.max(10, Math.round(6 + km * 0.55));
    }
    if (mode === "taxi") return Math.max(15, Math.round(8 + km * 1.6)); // e.g. SFO -> Silicon Valley (42 km) = CHF 75
    if (mode === "gondola") return 28;

    // High-Speed Rail authentic regional fares (Shinkansen, Korail KTX, DB ICE, Frecciarossa, AVE)!
    if (mode === "euro_rail") {
      if ((fromZoneId === 156 && toZoneId === 155) || (fromZoneId === 155 && toZoneId === 156)) return 12; // Kyoto <-> Osaka (~¥2,000)
      if ([26, 155, 156].includes(fromZoneId) && [26, 155, 156].includes(toZoneId)) return 78; // Tokyo <-> Kyoto / Osaka (~¥13,000)
      if ((fromZoneId === 39 && toZoneId === 157) || (fromZoneId === 157 && toZoneId === 39)) return 42; // Seoul <-> Busan KTX (~₩60,000)
      if ((fromZoneId === 35 && toZoneId === 154) || (fromZoneId === 154 && toZoneId === 35)) return 62; // Munich <-> Frankfurt ICE (~€64)
      if ([35, 113, 154].includes(fromZoneId) && [35, 113, 154].includes(toZoneId)) return 72; // Frankfurt/Munich <-> Berlin ICE (~€75)
    }

    // Rail SBB EuroCity to Munich
    if (mode === "sbb" && (toZ.city === "MUNICH" || fromZ.city === "MUNICH")) {
      return 68; // SBB EuroCity EC 196
    }

    let full = TRANSIT_MODES[mode] ? TRANSIT_MODES[mode].baseFare : 12;
    if (toZ.isUetliberg || fromZ.isUetliberg) full = 9; // ZVV 3-Zone Uetliberg ticket
    else if (mode === "sbb" && km > 15) full = Math.max(22, Math.round(8 + km * 0.28)); // Realistic SBB InterCity fare
    return full;
  }

  function getStationFilteredModes(fromZoneId, toZoneId, stationMode = null) {
    // Shanghai Metro, Local City Metro & YRD Coach stations ONLY serve local/regional districts — NEVER international flights or Swiss rail!
    if (stationMode === "sh_metro" || stationMode === "city_metro" || stationMode === "yrd_coach") return [];

    const raw = getRouteTransportInfo(fromZoneId, toZoneId).validModes;
    if (!stationMode || raw.length === 0) return raw;

    const fromZ = ZONES[fromZoneId];
    const stopModes = new Set((fromZ.transitStops || []).map((s) => s.mode));

    if (stationMode === "city_rail") {
      return raw.filter((m) => ["euro_rail", "tgv", "via_rail", "sbb"].includes(m));
    }
    // Strictly separated Airport Rail/Tram Station (ZERO flights, ZERO buses!) & Airport Bus Station (ONLY buses!)
    if (stationMode === "sbb_tram") {
      return raw.filter((m) => ["sbb", "tram", "euro_rail", "tgv", "via_rail"].includes(m));
    }
    if (stationMode === "bus") {
      return raw.filter((m) => m === "bus");
    }
    if (stationMode === "tram") {
      return raw.filter((m) => m === "tram");
    }
    if (stationMode === "bart") {
      return raw.filter((m) => m === "bart" || m === "caltrain" || m === "ferry");
    }

    if (stationMode === "micromobility") {
      return raw.filter((m) => m === "publibike" || m === "escooter");
    }
    if (stationMode === "rega") {
      return raw.filter((m) => m === "rega");
    }
    if (stationMode === "gondola") {
      return raw.filter((m) => m === "gondola");
    }
    // Airport Flight Gates strictly return ONLY flights — NEVER trains, trams, buses, or metro!
    if (stationMode === "flight" || stationMode === "united") {
      return raw.filter((m) => m === "flight" || m === "united");
    }

    // If the zone has a dedicated Rega helipad, Gondola terminal, or PubliBike/E-Scooter Dock, other boards stay focused!
    const hasMicroDock = hasMicromobilityStation(fromZ);
    let filtered = raw.filter((m) => {
      if ((m === "publibike" || m === "escooter") && hasMicroDock) return false;
      if (m === "rega" && stopModes.has("rega")) return false;
      if (m === "gondola" && stopModes.has("gondola")) return false;
      return true;
    });

    // Non-flight rail/metro/tram/bus stations NEVER mix in airport flights!
    const hasDedicatedAirGate = stopModes.has("flight") || stopModes.has("united");
    if (hasDedicatedAirGate || fromZ.isIntlAirport) {
      filtered = filtered.filter((m) => m !== "flight" && m !== "united");
    }
    return filtered;
  }

  function buildCityMetroGroup(zoneId) {
    if (!window.ZCR || !window.ZCR.getCitySubDistricts) return null;
    const allSubs = window.ZCR.getCitySubDistricts(zoneId);
    if (!allSubs || allSubs.length <= 1) return null;
    const zObj = ZONES[zoneId];
    const meta = window.ZCR.getCityMetroMeta ? window.ZCR.getCityMetroMeta(zoneId) : null;
    const g = window.ZCR.game;
    const curSub =
      g && g.player && window.ZCR.getExactCityCellAt
        ? window.ZCR.getExactCityCellAt(g.player.x, g.player.z) ||
          (window.ZCR.getDistrictAt && window.ZCR.getDistrictAt(g.player.x, g.player.z))
        : null;
    const curSubId = curSub && curSub.zoneId === zoneId && curSub.subDistrict ? curSub.subDistrict.id : null;
    const cityZones = allSubs
      .filter((d) => d.subDistrict && d.subDistrict.id !== curSubId)
      .map((d) => {
        const sp = d.subDistrict;
        const rawLines = Array.isArray(sp.metroLines) ? sp.metroLines : [sp.metroLineCode || "M1"];
        const lineList = rawLines.join(" / ");
        const compactList = rawLines.length > 5 ? `${rawLines.slice(0, 5).join("/")} +${rawLines.length - 5}` : rawLines.join("/");
        const hsrTag = sp.isHsrStation ? (sp.isAirport ? "✈🚄 " : "🚄 ") : "";
        return {
          id: zoneId,
          shDistrictId: sp.id,
          isHsrStation: Boolean(sp.isHsrStation),
          city: (zObj && zObj.city) || (meta && meta.cityName) || "CITY",
          country: (zObj && zObj.country) || "INTL",
          metroLines: rawLines,
          linePreview: lineList,
          shortLinePreview: compactList,
          shortName: `${hsrTag}${sp.shortLabel}`,
          subtitle: `${sp.ringZone || sp.enName}  •  🚇 ${compactList}${sp.landmarkLabel ? "  •  " + sp.landmarkLabel : ""}`
        };
      });
    if (cityZones.length === 0) return null;
    const isSh = zoneId === 24;
    return {
      id: isSh ? "shanghai_metro" : `city_metro_${zoneId}`,
      isCityMetroGroup: true,
      label: isSh ? "🇨🇳 SHANGHAI METRO & HSR" : (meta && meta.title) || "🚇 LOCAL CITY METRO",
      tramAgency: isSh ? "22线 • 7大高铁站 • 磁浮 • 金山" : (meta && meta.agency) || "METRO • EXPRESS",
      tramColor: isSh ? "#0284c7" : (meta && meta.color) || "#0284c7",
      zones: cityZones
    };
  }

  function buildYangtzeDeltaMetroGroups(stationMode = "sh_metro") {
    if (!window.ZCR || !window.ZCR.getCitySubDistricts) return [];
    const allSubs = window.ZCR.getCitySubDistricts(24);
    if (!allSubs || allSubs.length <= 1) return [];
    const allLines = window.ZCR.getCityMetroLines ? window.ZCR.getCityMetroLines(24) : [];
    const zObj = ZONES[24];
    const g = window.ZCR.game;
    const curSub =
      g && g.player && window.ZCR.getExactCityCellAt
        ? window.ZCR.getExactCityCellAt(g.player.x, g.player.z) ||
          (window.ZCR.getDistrictAt && window.ZCR.getDistrictAt(g.player.x, g.player.z))
        : null;
    const curSp = curSub && curSub.zoneId === 24 && curSub.subDistrict ? curSub.subDistrict : null;
    const curSubId = curSp ? curSp.id : null;
    const curReg = curSp ? curSp.metroRegion || "SH" : "SH";

    const toRow = (d, modeTag = "metro") => {
      const sp = d.subDistrict;
      const rawLines = Array.isArray(sp.metroLines) ? sp.metroLines : [sp.metroLineCode || "M1"];
      const filteredLines =
        modeTag === "coach"
          ? ["长途汽车"]
          : modeTag === "hsr"
          ? rawLines.filter((c) => ["HHG", "HYG", "TSJYG"].includes(c)).concat(rawLines.some((c) => ["HHG", "HYG", "TSJYG"].includes(c)) ? [] : ["高铁"])
          : rawLines.filter((c) => !["COACH_YRD", "COACH_QW"].includes(c));
      const useLines = filteredLines.length > 0 ? filteredLines : rawLines;
      const lineList = useLines.join(" / ");
      const compactList = useLines.length > 5 ? `${useLines.slice(0, 5).join("/")} +${useLines.length - 5}` : useLines.join("/");
      const iconTag =
        modeTag === "coach"
          ? "🚌 "
          : modeTag === "hsr"
          ? "🚄 "
          : sp.isHsrStation
          ? sp.isAirport
            ? "✈🚄 "
            : "🚄 "
          : "";
      const cityLabel =
        sp.metroRegion === "HZ" ? "HANGZHOU" : sp.metroRegion === "NB" ? "NINGBO" : sp.metroRegion === "HSR" ? "沪杭甬高铁" : "SHANGHAI";
      const badgeIcon = modeTag === "coach" ? "🚌" : modeTag === "hsr" ? "🚄" : "🚇";
      return {
        id: 24,
        shDistrictId: sp.id,
        isHsrStation: Boolean(sp.isHsrStation),
        isBusOnly: Boolean(sp.isBusOnly),
        hasCoachTerminal: Boolean(sp.hasCoachTerminal || sp.isBusOnly),
        metroRegion: sp.metroRegion || "SH",
        city: cityLabel,
        country: (zObj && zObj.country) || "CN",
        metroLines: useLines,
        linePreview: lineList,
        shortLinePreview: compactList,
        shortName: `${iconTag}${sp.shortLabel}`,
        subtitle: `${sp.ringZone || sp.enName}  •  ${badgeIcon} ${compactList}${sp.landmarkLabel ? "  •  " + sp.landmarkLabel : ""}`
      };
    };

    // Real Long-Distance Coach Terminals (长途汽车客运站 / 旅游巴士站 — e.g. 上海长途客运南站, 虹桥西站, 杭州东/南客运, 宁波南/北站, 慈溪客运, 前湾东方神画, 杭州湾湿地公园!)
    const coachOrder = [
      "shanghai_south", "hongqiao", "shanghai_station", "pvg",
      "jiaxing_south", "hz_east", "hz_south", "hz_hgh",
      "shaoxing_north", "yuyao_north",
      "nb_qianwan_fantawild", "nb_hzw_wetland", "nb_cixi",
      "zhuangqiao", "nb_station", "nb_lishe_ngb"
    ];
    const coachSubs = coachOrder
      .map((sid) => allSubs.find((d) => d.subDistrict && d.subDistrict.id === sid))
      .filter((d) => d && d.subDistrict && (d.subDistrict.hasCoachTerminal || d.subDistrict.isBusOnly) && d.subDistrict.id !== curSubId)
      .map((d) => toRow(d, "coach"));
    const coachLinesOnly = allLines.filter((l) => l.isCoachLine);
    const makeCoachGroup = () => ({
      id: "yrd_coach",
      isCityMetroGroup: true,
      isCoachGroup: true,
      busOnlyGroup: true,
      forcedMode: "bus",
      metroRegion: "COACH",
      label: "🚌 长途汽车 YRD COACH",
      tramAgency: "上海南站/杭州/前湾湿地/慈溪/宁波",
      tramColor: "#ea580c",
      metroLines: coachLinesOnly,
      zones: coachSubs
    });

    // 1. BUS-ONLY STATIONS (前湾新区•东方神画 / 杭州湾湿地公园) OR AIRPORT BUS BAYS: STRICTLY LONG-DISTANCE COACH / BUS ONLY (ZERO METRO, ZERO HSR!)
    if (stationMode === "bus" || stationMode === "yrd_coach" || (curSp && curSp.isBusOnly)) {
      return coachSubs.length > 0 ? [makeCoachGroup()] : [];
    }

    // 2. STRICT LOCAL CITY METRO ISOLATION:
    //    - Shanghai Metro ONLY serves Shanghai districts (NEVER Hangzhou, NEVER Ningbo, NEVER Cixi/Qianwan!)
    //    - Hangzhou Metro ONLY serves Hangzhou districts (plus 海宁西 via 杭海城际; NEVER Shanghai or Ningbo!)
    //    - Ningbo Metro ONLY serves real Ningbo/Cixi rail districts (NEVER Shanghai, NEVER Hangzhou, NEVER bus-only 前湾/湿地公园!)
    const shSubs = allSubs
      .filter((d) => d.subDistrict && (!d.subDistrict.metroRegion || d.subDistrict.metroRegion === "SH") && !d.subDistrict.isBusOnly && d.subDistrict.id !== curSubId)
      .map((d) => toRow(d, "metro"));
    const hzSubs = allSubs
      .filter((d) => d.subDistrict && (d.subDistrict.metroRegion === "HZ" || d.subDistrict.id === "haining_west") && !d.subDistrict.isBusOnly && d.subDistrict.id !== curSubId)
      .map((d) => toRow(d, "metro"));
    const nbSubs = allSubs
      .filter((d) => d.subDistrict && d.subDistrict.metroRegion === "NB" && !d.subDistrict.isBusOnly && d.subDistrict.id !== curSubId)
      .map((d) => toRow(d, "metro"));

    // 3. STRICT HIGH-SPEED RAIL (🚄 沪杭甬/通苏嘉甬高铁): ONLY AVAILABLE AT REAL HSR STATIONS & ONLY DROPS OFF AT REAL HSR STATIONS!
    //    (ONLY ONE HSR station in Cixi: nb_cixi — ZERO fake HSR at Qianwan or Wetland Park!)
    const hsrOrder = [
      "hongqiao", "shanghai_south", "songjiang_hsr", "jinshan_north", "jiashan_south", "jiaxing_south",
      "tongxiang", "haining_west", "linping_south", "hz_east", "hz_west", "hz_south",
      "shaoxing_north", "shaoxing_east", "yuyao_north", "nb_cixi", "zhuangqiao", "nb_station",
      "shanghai_station", "shanghai_west", "shanghai_east", "baoshan_hsr"
    ];
    const hsrSubs = hsrOrder
      .map((sid) => allSubs.find((d) => d.subDistrict && d.subDistrict.id === sid && d.subDistrict.isHsrStation))
      .filter((d) => d && d.subDistrict && d.subDistrict.isHsrStation && d.subDistrict.id !== curSubId)
      .map((d) => toRow(d, "hsr"));

    const shLinesOnly = allLines.filter((l) => !l.metroRegion || l.metroRegion === "SH");
    const hzLinesOnly = allLines.filter((l) => l.metroRegion === "HZ");
    const nbLinesOnly = allLines.filter((l) => l.metroRegion === "NB");
    const hsrLinesOnly = allLines.filter((l) => l.metroRegion === "HSR");

    const groups = [];
    if (curReg === "SH" && shSubs.length > 0) {
      groups.push({
        id: "shanghai_metro",
        isCityMetroGroup: true,
        metroRegion: "SH",
        label: "🇨🇳 上海 SHANGHAI METRO",
        tramAgency: "22线 • 仅限上海市内地铁",
        tramColor: "#0284c7",
        metroLines: shLinesOnly,
        zones: shSubs
      });
    } else if ((curReg === "HZ" || curSubId === "haining_west") && hzSubs.length > 0) {
      groups.push({
        id: "hangzhou_metro",
        isCityMetroGroup: true,
        metroRegion: "HZ",
        label: "🇨🇳 杭州 HANGZHOU METRO",
        tramAgency: "13线 • 仅限杭州市内地铁",
        tramColor: "#e4004f",
        metroLines: hzLinesOnly,
        zones: hzSubs
      });
    } else if (curReg === "NB" && nbSubs.length > 0) {
      groups.push({
        id: "ningbo_metro",
        isCityMetroGroup: true,
        metroRegion: "NB",
        label: "🇨🇳 宁波 NINGBO METRO",
        tramAgency: "10线(含宁慈线) • 仅限宁波/慈溪",
        tramColor: "#418bc4",
        metroLines: nbLinesOnly,
        zones: nbSubs
      });
    }

    // ONLY real High-Speed Train Stations (isHsrStation === true) allow boarding High-Speed Trains (station-to-station ONLY!)
    if (curSp && curSp.isHsrStation && hsrSubs.length > 0) {
      groups.push({
        id: "yrd_hsr",
        isCityMetroGroup: true,
        isHsrGroup: true,
        forcedMode: "sbb",
        metroRegion: "HSR",
        label: "🚄 沪杭甬高铁 YRD HSR",
        tramAgency: "仅限高铁火车站上下 • 350km/h",
        tramColor: "#b91c1c",
        metroLines: hsrLinesOnly,
        zones: hsrSubs
      });
    }

    // Real Non-Airport Long-Distance Bus Terminals (上海长途客运南站 / 杭州东 / 慈溪客运 / 宁波南站 etc.) also offer direct Intercity Coaches!
    // (Airports PVG/SHA/HGH/NGB keep their Airport Coach/Bus Terminal cleanly separated at their dedicated Bus Bay ox+108!)
    if (curSp && curSp.hasCoachTerminal && !curSp.isAirport && coachSubs.length > 0) {
      groups.push(makeCoachGroup());
    }
    return groups;
  }

  function buildShanghaiMetroGroup() {
    const grps = buildYangtzeDeltaMetroGroups();
    return grps[0] || buildCityMetroGroup(24);
  }

  function buildAirportFlightGroups(fromZoneId, modeFilter = "flight") {
    const airGroups = [];
    for (const ag of AIRPORT_FLIGHT_GROUPS) {
      const reachableAirports = ZONES.filter(
        (z) =>
          ag.filterFn(z) &&
          z.id !== fromZoneId &&
          getStationFilteredModes(fromZoneId, z.id, modeFilter).length > 0
      );
      if (reachableAirports.length > 0) {
        airGroups.push({
          ...ag,
          zones: reachableAirports
        });
      }
    }
    return airGroups;
  }

  function getReachableCityGroups(fromZoneId, stationMode = null) {
    // 1. STRICT INTRA-CITY METRO, HSR HUB & COACH BOARD:
    //    In Yangtze River Delta (Zone 24), Shanghai/Hangzhou/Ningbo Metros are STRICTLY city-isolated;
    //    High-Speed Rail only connects real Train Stations; Long-Distance Coach connects Coach/Bus Terminals!
    if (stationMode === "sh_metro" || stationMode === "city_metro" || stationMode === "yrd_coach") {
      if (fromZoneId === 24) return buildYangtzeDeltaMetroGroups(stationMode);
      const cityGrp = buildCityMetroGroup(fromZoneId);
      return cityGrp ? [cityGrp] : [];
    }

    // 1b. STRICT AIRPORT BUS STATION inside any Multi-District World City: Local Airport Shuttle / Intercity Coach ONLY (ZERO flights, ZERO metro/rail!)
    if (stationMode === "bus" && window.ZCR && window.ZCR.getCitySubDistricts && window.ZCR.getCitySubDistricts(fromZoneId).length > 1) {
      if (fromZoneId === 24) {
        return buildYangtzeDeltaMetroGroups("bus");
      }
      const cityGrp = buildCityMetroGroup(fromZoneId);
      if (cityGrp) {
        return [{ ...cityGrp, id: `${cityGrp.id}_bus`, label: `🚌 ${ZONES[fromZoneId].city} AIRPORT BUS`, tramAgency: "AIRPORT SHUTTLE BUS", tramColor: "#ca8a04", busOnlyGroup: true }];
      }
    }

    // 2. STRICT INTERNATIONAL AIRPORT FLIGHT BOARD: ONLY International Airports (AIRPORT_FLIGHT_GROUPS) —
    //    NEVER mixes local Metro stations or Swiss S-Bahn / BVB / TPG / Bay Area BART rail tabs!
    if (stationMode === "flight" || stationMode === "united") {
      return buildAirportFlightGroups(fromZoneId, stationMode);
    }

    // 2b. MULTI-DISTRICT CENTRAL RAIL HUB (Frankfurt/Berlin/Munich Hbf DB ICE, Tokyo/Kyoto/Osaka Shinkansen, Seoul/Busan KTX, Oslo S, Paris, London, Rome, Milan, Madrid, BCN, Toronto, Beijing HSR, etc.):
    //     Tab 0 = Local City Metro & Express + Tab 1 = Dedicated National HSR (DB ICE / Shinkansen / KTX) + Regional Intercity Rail ONLY (ZERO flights mixed in!).
    const buildIntercityRailGroupsForCity = (zid) => {
      const out = [];
      const skipIds = new Set([153]);
      // Dedicated National High-Speed Rail Tab FIRST for Germany (DB ICE), Japan (Tokaido Shinkansen) & South Korea (Korail KTX)!
      if ([35, 113, 154].includes(zid)) {
        const deTargets = [35, 154, 113].filter((id) => id !== zid && ZONES[id]).map((id) => ZONES[id]);
        if (deTargets.length > 0) {
          deTargets.forEach((z) => skipIds.add(z.id));
          out.push({
            id: "de_db_ice",
            label: "🇩🇪 DB ICE SPRINTER",
            tramAgency: "MÜNCHEN • FRANKFURT • BERLIN 300 KM/H",
            tramColor: "#dc2626",
            zones: deTargets
          });
        }
      } else if ([26, 155, 156].includes(zid)) {
        const jpTargets = [26, 156, 155].filter((id) => id !== zid && ZONES[id]).map((id) => ZONES[id]);
        if (jpTargets.length > 0) {
          jpTargets.forEach((z) => skipIds.add(z.id));
          out.push({
            id: "jp_shinkansen",
            label: "🚅 TOKAIDO SHINKANSEN",
            tramAgency: "NOZOMI 300 KM/H • TOKYO • KYOTO • OSAKA",
            tramColor: "#1d4ed8",
            zones: jpTargets
          });
        }
      } else if ([39, 157].includes(zid)) {
        const krTargets = [39, 157].filter((id) => id !== zid && ZONES[id]).map((id) => ZONES[id]);
        if (krTargets.length > 0) {
          krTargets.forEach((z) => skipIds.add(z.id));
          out.push({
            id: "kr_ktx",
            label: "🚄 KORAIL KTX 고속철",
            tramAgency: "KTX-SANCHEON 305 KM/H • SEOUL ↔ BUSAN",
            tramColor: "#0284c7",
            zones: krTargets
          });
        }
      }
      for (const cg of CITY_GROUPS) {
        const reachableZones = ZONES.filter(
          (z) => cg.filterFn(z) && z.id !== zid && !skipIds.has(z.id) && getStationFilteredModes(zid, z.id, "city_rail").length > 0
        );
        if (reachableZones.length > 0) {
          out.push({ ...cg, zones: reachableZones });
        }
      }
      return out;
    };

    if (stationMode === "city_rail") {
      const groups = [];
      if (fromZoneId === 24) {
        groups.push(...buildYangtzeDeltaMetroGroups());
      } else {
        const cityGrp = buildCityMetroGroup(fromZoneId);
        if (cityGrp) groups.push(cityGrp);
      }
      if (fromZoneId === 124 && ZONES[153]) {
        groups.push({
          id: "cn_great_wall_hsr",
          label: "🏯 万里长城 GREAT WALL",
          tramAgency: "京张高铁 • S2线 • 877路",
          tramColor: "#dc2626",
          zones: [ZONES[153]]
        });
      }
      groups.push(...buildIntercityRailGroupsForCity(fromZoneId));
      return groups;
    }

    // 3. MULTI-DISTRICT WORLD CITY DEFAULT (stationMode === null): NEVER mix Airport Flights & Local Metro!
    //    - Standing at that city's Airport Terminal -> ONLY International Airport Flights!
    //    - Standing at a downtown/neighborhood Metro/Rail station -> Local City Metro (+ Regional Rail / Great Wall HSR)!
    const hasCitySubs = Boolean(
      window.ZCR && window.ZCR.getCitySubDistricts && window.ZCR.getCitySubDistricts(fromZoneId).length > 1
    );
    if (hasCitySubs) {
      const g = window.ZCR && window.ZCR.game;
      const curSub =
        g && g.player && window.ZCR.getExactCityCellAt
          ? window.ZCR.getExactCityCellAt(g.player.x, g.player.z) ||
            (window.ZCR.getDistrictAt && window.ZCR.getDistrictAt(g.player.x, g.player.z))
          : null;
      const atSameZoneSub = Boolean(curSub && curSub.zoneId === fromZoneId && curSub.subDistrict);
      const isAtCityAirport =
        fromZoneId === 24
          ? Boolean(!atSameZoneSub || curSub.subDistrict.isAirport)
          : Boolean(atSameZoneSub && curSub.subDistrict.isAirport);
      if (isAtCityAirport) {
        return buildAirportFlightGroups(fromZoneId, "flight");
      }
      if (fromZoneId === 24) {
        return buildYangtzeDeltaMetroGroups();
      }
      const fromZNow = ZONES[fromZoneId];
      const cityGrp = buildCityMetroGroup(fromZoneId);
      if (fromZoneId === 124 && ZONES[153]) {
        const bjGroups = cityGrp ? [cityGrp] : [];
        bjGroups.push({
          id: "cn_great_wall_hsr",
          label: "🏯 万里长城 GREAT WALL",
          tramAgency: "京张高铁 • S2线 • 877路",
          tramColor: "#dc2626",
          zones: [ZONES[153]]
        });
        return bjGroups;
      }
      const hasIntercityRail = Boolean(
        fromZoneId !== 24 &&
          fromZNow &&
          (fromZNow.hasEuroRail || fromZNow.hasTGV || fromZNow.hasEurostar || fromZNow.city === "CANADA" ||
           fromZoneId === 26 || fromZoneId === 155 || fromZoneId === 156 || fromZoneId === 39 || fromZoneId === 157)
      );
      if (hasIntercityRail) {
        const groups = cityGrp ? [cityGrp] : [];
        groups.push(...buildIntercityRailGroupsForCity(fromZoneId));
        return groups;
      }
      return cityGrp ? [cityGrp] : [];
    }

    // 4. GLOBAL FLIGHT-ONLY AIRPORTS (Tokyo, Beijing, HK, Seoul, Singapore, Sydney, Auckland, Dubai, NYC, Dublin, etc.):
    //    If EVERY reachable destination from this zone is strictly flight/united, use clean AIRPORT_FLIGHT_GROUPS
    //    so foreign airports NEVER display Swiss S-Bahn/BVB/TPG or Bay Area BART rail group headers!
    const fromZ = ZONES[fromZoneId];
    if ((!stationMode || stationMode === "flight" || stationMode === "united") && fromZ && fromZ.isIntlAirport && !isSwissZone(fromZ) && fromZ.city !== "USA") {
      let hasAnyNonFlight = false;
      for (const z of ZONES) {
        if (z.id === fromZoneId) continue;
        const ms = getStationFilteredModes(fromZoneId, z.id, stationMode);
        if (ms.some((m) => m !== "flight" && m !== "united")) {
          hasAnyNonFlight = true;
          break;
        }
      }
      if (!hasAnyNonFlight) {
        return buildAirportFlightGroups(fromZoneId, "flight");
      }
    }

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

  function getUnvisitedEligibleZones(fromZoneId, visitedZones) {
    const seen = visitedZones instanceof Set ? visitedZones : new Set(visitedZones || []);
    return ZONES.filter((z) => z.id !== fromZoneId && !seen.has(z.id) && !(z.towerFloor > 1));
  }

  // Picks a guaranteed-UNVISITED random destination (prefers directly reachable unvisited stops from current station,
  // then falls back to any remaining unvisited world destination; NEVER picks a previously visited zone!).
  function pickRandomUnvisitedDestination(fromZoneId, stationMode = null, visitedZones = new Set(), randFn = Math.random) {
    const seen = visitedZones instanceof Set ? visitedZones : new Set(visitedZones || []);
    const allUnvisited = getUnvisitedEligibleZones(fromZoneId, seen);
    if (allUnvisited.length === 0) return null;

    // Tier 1: Directly reachable unvisited destinations from this station
    const directCandidates = [];
    for (const z of allUnvisited) {
      const modes = getStationFilteredModes(fromZoneId, z.id, stationMode);
      if (modes.length > 0) {
        directCandidates.push({ zone: z, mode: modes[0], isGlobalCharter: false });
      }
    }
    if (directCandidates.length > 0) {
      const pick = directCandidates[Math.floor(randFn() * directCandidates.length)];
      return {
        zoneId: pick.zone.id,
        zone: pick.zone,
        mode: pick.mode,
        isGlobalCharter: false,
        remainingCount: allUnvisited.length
      };
    }

    // Tier 2: Every local stop at this hub was already visited -> Global Mystery Charter to a guaranteed unvisited zone!
    // (Strict Airport Flight Boards & Local City Metro Boards NEVER charter to non-airport Swiss rail stations!)
    if (stationMode === "flight" || stationMode === "united" || stationMode === "sh_metro" || stationMode === "city_metro") {
      return null;
    }
    const target = allUnvisited[Math.floor(randFn() * allUnvisited.length)];
    const fromZ = ZONES[fromZoneId];
    const rInfo = getRouteTransportInfo(fromZoneId, target.id);
    let charterMode = rInfo.validModes && rInfo.validModes.length > 0 ? rInfo.validModes[0] : null;
    if (!charterMode) {
      if (fromZ && isSwissZone(fromZ) && isSwissZone(target)) {
        charterMode = target.carFree ? "gondola" : "sbb";
      } else if (fromZ && fromZ.city === "USA" && target.city === "USA") {
        charterMode = target.hasCaltrain ? "caltrain" : "bart";
      } else if (fromZ && fromZ.city === "CANADA" && target.city === "CANADA") {
        charterMode = "via_rail";
      } else if (fromZ && target.hasEuroRail && (fromZ.hasEuroRail || isSwissZone(fromZ))) {
        charterMode = "euro_rail";
      } else if (target.country === "US" || (fromZ && fromZ.country === "US")) {
        charterMode = "united";
      } else {
        charterMode = "flight";
      }
    }
    return {
      zoneId: target.id,
      zone: target,
      mode: charterMode,
      isGlobalCharter: true,
      remainingCount: allUnvisited.length
    };
  }

  function getZoneLocalizedField(obj, i18nKey, fallbackKey) {
    if (!obj) return "";
    const lang = window.ZCR && window.ZCR.getLang ? window.ZCR.getLang() : "en";
    if (obj[i18nKey]) {
      return obj[i18nKey][lang] || obj[i18nKey].en || obj[fallbackKey] || "";
    }
    return obj[fallbackKey] || "";
  }
  function getZoneShortName(zone) {
    return getZoneLocalizedField(zone, "shortNameI18n", "shortName");
  }
  function getZoneName(zone) {
    return getZoneLocalizedField(zone, "nameI18n", "name");
  }
  function getZoneSubtitle(zone) {
    return getZoneLocalizedField(zone, "subtitleI18n", "subtitle");
  }
  function getGroupLabel(cg) {
    return getZoneLocalizedField(cg, "labelI18n", "label");
  }
  function getGroupAgency(cg) {
    return getZoneLocalizedField(cg, "tramAgencyI18n", "tramAgency");
  }

  // =========================================================================
  // 🤿 SCUBA DIVING REGISTRY, 🚣 RIVER RAFTING, 👔 3D LUXURY OUTFIT CATALOG & 🏀⚽ CULTURAL SPORTS EVENTS!
  // =========================================================================
  const SCUBA_DIVING_COUNTRIES = new Set([
    "US", "AU", "SG", "AE", "ES", "IT", "PT", "JP", "KR", "HK", "CA", "CH", "IS", "NO", "SE", "NZ", "FR", "GB"
  ]);

  function getScubaSiteInfo(zone, dist) {
    if (!zone) return null;
    const ctry = String(zone.country || "CH").toUpperCase();
    if (!SCUBA_DIVING_COUNTRIES.has(ctry)) return null;
    const subId = dist && dist.subDistrict ? String(dist.subDistrict.id || "") : "";
    const city = String(zone.city || "").toUpperCase();
    const hasWaterHere = Boolean(
      zone.hasSwimmableLake || zone.isRiver ||
      (window.ZCR && window.ZCR.getDistrictWaterInfo && window.ZCR.getDistrictWaterInfo(zone, dist)) ||
      zone.id === 158 || zone.id === 28 || zone.id === 25 || zone.id === 29 || zone.id === 115
    );
    if (!hasWaterHere) return null;

    if (zone.id === 158 || /waikiki|honolulu|hawaii/i.test(city + " " + subId)) {
      return { biome: "tropical_coral", name: "🌺 HANAUMA BAY & WAIKIKI CORAL REEF", waterCol: "#06b6d4", fogCol: "#085b73", depthMax: 24, species: ["Clownfish", "Green Sea Turtle", "Manta Ray", "Reef Shark"] };
    }
    if (ctry === "AU" || ctry === "NZ" || /bondi|sydney/i.test(city + " " + subId)) {
      return { biome: "tropical_coral", name: "🐠 SYDNEY BONDI & CORAL SEA REEF", waterCol: "#0284c7", fogCol: "#074d6e", depthMax: 26, species: ["Blue Tang", "Sea Turtle", "Manta Ray", "Grey Nurse Shark"] };
    }
    if (ctry === "SG" || ctry === "AE" || ctry === "HK") {
      return { biome: "tropical_coral", name: ctry === "AE" ? "🏝️ DUBAI JUMEIRAH CORAL SANCTUARY" : ctry === "SG" ? "🏝️ SENTOSA SISTERS' ISLANDS REEF" : "🏝️ HONG KONG SAI KUNG CORAL PARK", waterCol: "#0ea5e9", fogCol: "#0c4a6e", depthMax: 22, species: ["Clownfish", "Butterflyfish", "Manta Ray", "Reef Shark"] };
    }
    if (ctry === "ES" || ctry === "IT" || ctry === "PT" || ctry === "FR") {
      return { biome: "mediterranean", name: "🏛️ MEDITERRANEAN AMPHORA & REEF COVE", waterCol: "#0369a1", fogCol: "#0a3b5c", depthMax: 25, species: ["Sea Bream", "Octopus", "Sea Turtle", "Barracuda"] };
    }
    if (ctry === "CH" || ctry === "IS" || ctry === "NO" || ctry === "SE") {
      return { biome: "alpine_crystal", name: ctry === "IS" ? "❄️ SILFRA TECTONIC FISSURE DIVE" : ctry === "CH" ? "🏔️ CRYSTAL SWISS LAKE & VERZASCA DIVE" : "🌊 NORDIC FJORD KELP DIVE", waterCol: "#0f766e", fogCol: "#0c3c42", depthMax: 22, species: ["Alpine Char", "Lake Perch", "Silver Trout", "Sunken Relic"] };
    }
    return { biome: "pacific_kelp", name: ctry === "US" ? "🌊 MONTEREY & PACIFIC KELP REEF" : ctry === "JP" || ctry === "KR" ? "🌊 PACIFIC CORAL & KELP REEF" : "🌊 PACIFIC COAST KELP FOREST", waterCol: "#0284c7", fogCol: "#083a54", depthMax: 24, species: ["Garibaldi", "Kelp Bass", "Manta Ray", "Leopard Shark"] };
  }

  function getRiverRaftInfo(zone, dist) {
    if (!zone) return null;
    const wInfo = window.ZCR && window.ZCR.getDistrictWaterInfo ? window.ZCR.getDistrictWaterInfo(zone, dist) : null;
    if (!wInfo && !zone.hasSwimmableLake && !zone.isRiver) return null;
    const wName = String((wInfo && wInfo.name) || zone.waterName || zone.name || "").toUpperCase();
    const city = String(zone.city || "").toUpperCase();
    if (zone.id === 40 || zone.id === 41 || /LIMMAT|ZÜRICH/.test(wName + " " + city)) {
      return { title: "🚣 LIMMATBÖÖTLE • LIMMAT RIVER FLOAT", riverName: "LIMMAT", currentX: 2.2, color: "#f97316" };
    }
    if (zone.id === 76 || /AARE|BERN/.test(wName + " " + city)) {
      return { title: "🚣 AAREBÖÖTLE • AARE RIVER DRIFT", riverName: "AARE", currentX: 2.4, color: "#f97316" };
    }
    if (zone.id === 11 || zone.id === 98 || /RHEIN|RHINE|BASEL/.test(wName + " " + city)) {
      return { title: "🚣 RHEINSCHWIMMEN • RHINE RIVER RAFT", riverName: "RHINE", currentX: 2.1, color: "#ef4444" };
    }
    if (zone.id === 21 || /SEINE|PARIS/.test(wName + " " + city)) {
      return { title: "🚣 SEINE RIVER DRIFT • PARIS", riverName: "SEINE", currentX: 1.9, color: "#0ea5e9" };
    }
    if (zone.id === 24 || /HUANGPU|SHANGHAI|黄浦/.test(wName + " " + city)) {
      return { title: "🚣 HUANGPU RIVER RAFT • 黄浦江漂流", riverName: "HUANGPU", currentX: 1.9, color: "#f59e0b" };
    }
    if (zone.id === 158 || /WAIKIKI|HONOLULU|HAWAII/.test(wName + " " + city)) {
      return { title: "🚣 WAIKIKI OUTRIGGER RAFT • OʻAHU", riverName: "PACIFIC", currentX: 1.7, color: "#14b8a6" };
    }
    return { title: `🚣 ${wName || city} RIVER RAFTING & DRIFT`, riverName: wName || city, currentX: 1.95, color: "#f97316" };
  }

  const OUTFIT_CATALOG = {
    lv_monogram_coat: { id: "lv_monogram_coat", brand: "LOUIS VUITTON", name: "LV Monogram Cashmere Trench", shirt: "#4a2c18", pants: "#1c1917", accent: "#eab308", boots: "#291a10", coat: true, scarf: "#d4af37", sunglasses: true },
    gucci_emerald_suit: { id: "gucci_emerald_suit", brand: "GUCCI", name: "Gucci Milano Emerald Suit", shirt: "#065f46", pants: "#064e3b", accent: "#dc2626", boots: "#111827", blazer: true, scarf: "#dc2626", sunglasses: true },
    chanel_tweed: { id: "chanel_tweed", brand: "CHANEL", name: "Chanel Paris Ivory Bouclé", shirt: "#f5f5f4", pants: "#18181b", accent: "#facc15", boots: "#090d16", blazer: true, hat: "#18181b" },
    prada_nylon_tech: { id: "prada_nylon_tech", brand: "PRADA", name: "Prada Linea Rossa Jacket", shirt: "#111827", pants: "#0f172a", accent: "#ef4444", boots: "#18181b", puffer: true, sunglasses: true },
    moncler_alpine: { id: "moncler_alpine", brand: "MONCLER", name: "Moncler Alpine Down Puffer", shirt: "#b91c1c", pants: "#1e293b", accent: "#f8fafc", boots: "#0f172a", puffer: true, hat: "#1e293b" },
    hermes_equestrian: { id: "hermes_equestrian", brand: "HERMÈS", name: "Hermès Camel & Orange Coat", shirt: "#b47b44", pants: "#3f2e21", accent: "#f97316", boots: "#451a03", coat: true, scarf: "#f97316" },
    zegna_bespoke: { id: "zegna_bespoke", brand: "ZEGNA", name: "Zegna Paradeplatz Tuxedo", shirt: "#1e293b", pants: "#0f172a", accent: "#facc15", boots: "#090d16", blazer: true, scarf: "#f8fafc", sunglasses: true },
    burberry_trench: { id: "burberry_trench", brand: "BURBERRY", name: "Burberry Heritage Trench", shirt: "#c69c6d", pants: "#1e293b", accent: "#b91c1c", boots: "#291a10", coat: true, scarf: "#b91c1c" },
    street_tokyo_tech: { id: "street_tokyo_tech", brand: "SHIBUYA TECH", name: "Shibuya Cyber Techwear", shirt: "#0f172a", pants: "#111827", accent: "#22d3ee", boots: "#1e293b", puffer: true, sunglasses: true },
    street_nba_jersey: { id: "street_nba_jersey", brand: "ALL-STAR 23", name: "City All-Star #23 Jersey", shirt: "#1d4ed8", pants: "#1e3a8a", accent: "#facc15", boots: "#f8fafc" },
    street_fc_kit: { id: "street_fc_kit", brand: "EURO FC 10", name: "Euro Champions #10 Kit", shirt: "#f8fafc", pants: "#1d4ed8", accent: "#2563eb", boots: "#ef4444" },
    street_aloha_resort: { id: "street_aloha_resort", brand: "WAIKIKI SILK", name: "Waikiki Aloha Silk Shirt", shirt: "#0d9488", pants: "#f5f5f4", accent: "#f43f5e", boots: "#78350f", sunglasses: true }
  };

  function getSportsEventVenue(zone) {
    const city = String((zone && zone.city) || "ZÜRICH").toUpperCase();
    const zid = zone ? zone.id : 1;
    const ctry = String((zone && zone.country) || "CH").toUpperCase();
    const bballMap = {
      US: { venue: zid >= 132 && zid <= 151 ? "CHASE CENTER • SAN FRANCISCO" : zid === 158 ? "STAN SHERIFF ARENA • HONOLULU" : "MADISON SQUARE GARDEN • NYC", home: "BAY WARRIORS", away: "LA ROYALS", homeCol: "#1d4ed8", awayCol: "#7e22ce" },
      CH: { venue: "HALLENSTADION COURT • ZÜRICH", home: "ZÜRICH LIONS", away: "GENEVA DRAGONS", homeCol: "#0284c7", awayCol: "#dc2626" },
      CN: { venue: "MERCEDES-BENZ ARENA • SHANGHAI", home: "SHANGHAI SHARKS", away: "BEIJING DUCKS", homeCol: "#dc2626", awayCol: "#2563eb" },
      JP: { venue: "YOYOGI NATIONAL ARENA • TOKYO", home: "TOKYO ALVARK", away: "OSAKA EVESSA", homeCol: "#111827", awayCol: "#dc2626" },
      FR: { venue: "ACCOR ARENA BERCY • PARIS", home: "PARIS BASKET", away: "LYON ASVEL", homeCol: "#1e3a8a", awayCol: "#475569" }
    };
    const fballMap = {
      CH: { venue: "LETZIGRUND STADIUM • ZÜRICH", home: "FC ZÜRICH", away: "FC BASEL", homeCol: "#f8fafc", awayCol: "#dc2626" },
      US: { venue: zid >= 132 && zid <= 151 ? "LEVI'S STADIUM • BAY AREA" : "METLIFE STADIUM • NYC", home: "BAY UNITED FC", away: "METRO CITY FC", homeCol: "#0284c7", awayCol: "#ef4444" },
      GB: { venue: "WEMBLEY STADIUM • LONDON", home: "LONDON ROYALS", away: "MANCHESTER RED", homeCol: "#f8fafc", awayCol: "#dc2626" },
      FR: { venue: "PARC DES PRINCES • PARIS", home: "PARIS SG", away: "MARSEILLE OM", homeCol: "#1e3a8a", awayCol: "#38bdf8" },
      DE: { venue: "ALLIANZ ARENA • MUNICH", home: "BAYERN RED", away: "DORTMUND BVB", homeCol: "#dc2626", awayCol: "#facc15" },
      IT: { venue: "SAN SIRO STADIUM • MILAN", home: "MILANO NERO", away: "ROMA GIALLO", homeCol: "#1d4ed8", awayCol: "#b91c1c" },
      ES: { venue: "CAMP NOU / BERNABÉU • SPAIN", home: "CATALUNYA FC", away: "MADRID BLANCO", homeCol: "#1d4ed8", awayCol: "#f8fafc" },
      CN: { venue: "HONGKOU FOOTBALL STADIUM • SHANGHAI", home: "SHANGHAI SHENHUA", away: "SHANGHAI PORT", homeCol: "#1d4ed8", awayCol: "#dc2626" },
      JP: { venue: "JAPAN NATIONAL STADIUM • TOKYO", home: "SAMURAI BLUE", away: "OSAKA GAMBA", homeCol: "#1d4ed8", awayCol: "#0f172a" },
      KR: { venue: "SEOUL WORLD CUP STADIUM", home: "FC SEOUL", away: "BUSAN IPARK", homeCol: "#dc2626", awayCol: "#1d4ed8" }
    };
    return {
      basketball: bballMap[ctry] || { venue: `${city} PRO BASKETBALL ARENA`, home: `${city.slice(0, 6)} STARS`, away: "WORLD ALL-STARS", homeCol: "#1d4ed8", awayCol: "#dc2626" },
      football: fballMap[ctry] || { venue: `${city} NATIONAL STADIUM`, home: `${city.slice(0, 6)} FC`, away: "EURO UNITED", homeCol: "#f8fafc", awayCol: "#dc2626" }
    };
  }

  Object.assign(window.ZCR, {
    SCUBA_DIVING_COUNTRIES,
    getScubaSiteInfo,
    getRiverRaftInfo,
    OUTFIT_CATALOG,
    getSportsEventVenue,
    getZoneShortName,
    getZoneName,
    getZoneSubtitle,
    getGroupLabel,
    getGroupAgency,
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
    AIRPORT_FLIGHT_GROUPS,
    getAirportFlightDisplay,
    TRANSIT_MODES,
    WEAPON_TYPES,
    GUN_LEGAL_COUNTRIES,
    isGunShopLegalCountry,
    CS_WEAPONS,
    HERO_SKILLS,
    SHOPS,
    WORLD_CURRENCIES,
    WORLD_BANKNOTES,
    getCurrencyForCountry,
    getCurrencyForZone,
    getBanknotesForZone,
    decomposeLocalBanknotes,
    getCityCostOfLivingMultiplier,
    convertChfToLocalAmount,
    formatLocalMoney,
    getEffectiveShopItemPriceChf,
    ZONES,
    ENEMY_TEMPLATES,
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
    NO_UNDERGROUND_SUB_IDS,
    zoneSupportsVerticalScenes,
    getUndergroundStyleProfile,
    getRooftopStyleProfile,
    buildSubLevelZone,
    getZoneVerticalPortals,
    getTimeOfDayInfo,
    getCityWeatherWeights,
    rollZoneWeather,
    computeRoadDistanceKm,
    isSwissZone,
    hasDirectCommercialFlight,
    getRouteTransportInfo,
    getStationFilteredModes,
    getReachableCityGroups,
    getUnvisitedEligibleZones,
    pickRandomUnvisitedDestination,
    getRealAirlineInfo,
    getLineRouteDetails,
    computeSwissFare
  });
})();
