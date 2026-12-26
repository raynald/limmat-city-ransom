/* Global City Ransom — Web-AAA 3D Street Culture, Festivals, Commercial Ads & Civic Propaganda Engine
 * Adds unmistakable country- and city-authentic 3D cultural street life across all 27 nations:
 *   1. High-resolution illuminated Sidewalk Commercial Ad & Civic Propaganda Billboards (double-sided)
 *   2. Streetlamp Vertical Pole Banners (灯杆道旗 / Festival Pole Flags) on boulevard lampposts
 *   3. Overhead Catenary Festival Bunting, Paper Lanterns, Lotus Lanterns, Neon Signs & Edison Garlands
 *   4. Open-Sided 3D Street Festival Pavilions / Live Busking Stages / Night-Market Booths with animated ♪ ♫ notes
 *   5. Country-Authentic Civic Monuments, Referendum Pillars, Election Poster Boards & LED Culture Totems
 *
 * Performance & Geometry Discipline:
 *   - All CanvasTextures & Materials are strictly cached by (profileKey, variant, isNight, holFlag).
 *   - Shared unit geometries avoid per-chunk GPU allocations and disposal leaks.
 *   - Animated nodes carry userData._skipChunkOptimize = true so static structures still batch cleanly
 *     into GPU InstancedMeshes while garlands, festival lanterns, and rising music notes animate smoothly.
 */
(function () {
  window.ZCR = window.ZCR || {};

  let sharedGeos = null;
  const flatMatCache = new Map();
  const canvasMatCache = new Map();

  function ensureGeos() {
    if (sharedGeos || !window.THREE) return sharedGeos;
    const T = window.THREE;
    sharedGeos = {
      box: new T.BoxGeometry(1, 1, 1),
      cyl8: new T.CylinderGeometry(0.5, 0.5, 1, 8),
      cyl12: new T.CylinderGeometry(0.5, 0.5, 1, 12),
      sphere: new T.SphereGeometry(0.5, 10, 8),
      cone: new T.ConeGeometry(0.5, 1, 8),
      plane: new T.PlaneGeometry(1, 1),
      octa: new T.OctahedronGeometry(0.5, 0)
    };
    return sharedGeos;
  }

  function getFlatMat(color, opts = {}) {
    const T = window.THREE;
    const key = `${color}|${opts.rough ?? 0.6}|${opts.metal ?? 0.1}|${opts.emissive || ""}|${opts.ei ?? 0}|${opts.op ?? 1}|${opts.ds ? 1 : 0}`;
    if (flatMatCache.has(key)) return flatMatCache.get(key);
    const params = {
      color,
      roughness: opts.rough ?? 0.6,
      metalness: opts.metal ?? 0.1
    };
    if (opts.emissive) {
      params.emissive = new T.Color(opts.emissive);
      params.emissiveIntensity = opts.ei ?? 0.8;
    }
    if (opts.op != null && opts.op < 1) {
      params.transparent = true;
      params.opacity = opts.op;
    }
    if (opts.ds) params.side = T.DoubleSide;
    const mat = new T.MeshStandardMaterial(params);
    flatMatCache.set(key, mat);
    return mat;
  }

  // =========================================================================
  // 1. 27-COUNTRY + CITY-SPECIFIC CULTURAL, FESTIVAL, AD & PROPAGANDA PROFILES
  // =========================================================================
  const CULTURE_PROFILES = {
    // --- SWITZERLAND (CH) ---
    CH_ZURICH: {
      key: "CH_ZURICH",
      festivalTitle: "SECHSELÄUTEN & STREET PARADE",
      festivalSub: "ZÜRICH • BÖÖGG & LIVE BRASS",
      festivalBadge: "🇨🇭 ZÜRCHER FEST",
      garlandStyle: "swiss_pennants",
      garlandColors: ["#dc2626", "#f8fafc", "#1d4ed8", "#f8fafc"],
      poleBanner: { bg: "#dc2626", accent: "#f8fafc", fg: "#ffffff", top: "ZÜRICH", main: "SECHSELÄUTEN", emblem: "swiss_cross" },
      boothStyle: "alpine_market",
      boothRoofA: "#dc2626",
      boothRoofB: "#f8fafc",
      monumentStyle: "swiss_referendum",
      monumentTitle: "VOLKSABSTIMMUNG",
      monumentSub: "JA / NEIN • DIREKTE DEMOKRATIE",
      monumentBadge: "APG|SGA F4",
      monumentColors: ["#dc2626", "#f8fafc", "#0f172a"],
      ads: [
        { kind: "civic", bg: "#dc2626", accent: "#f8fafc", fg: "#ffffff", tag: "ABSTIMMUNG • SONNTAG", headline: "JA ZUR STADTBAHN", sub: "Kanton Zürich • Stimmzettel einwerfen", emblem: "swiss_cross" },
        { kind: "festival", bg: "#0f172a", accent: "#38bdf8", fg: "#ffffff", tag: "AUGUST • ZÜRICHSEE", headline: "STREET PARADE", sub: "Love, Peace, Freedom • 30 Love Mobiles", emblem: "music" },
        { kind: "brand", bg: "#1e3a8a", accent: "#facc15", fg: "#ffffff", tag: "SBB CFF FFS", headline: "GA NIGHT • 19 UHR", sub: "Freie Fahrt durch die ganze Schweiz", emblem: "clock" },
        { kind: "brand", bg: "#111827", accent: "#e5c158", fg: "#fef9c3", tag: "BAHNHOFSTRASSE", headline: "SWISS CHRONOGRAPH", sub: "Genève • Zürich • Handcrafted 1884", emblem: "star" }
      ]
    },
    CH_GENEVA: {
      key: "CH_GENEVA",
      festivalTitle: "FÊTE DE L'ESCALADE & FÊTES DE GENÈVE",
      festivalSub: "GENÈVE • MARMITE & JAZZ DU LAC",
      festivalBadge: "🇨🇭 GENÈVE EN FÊTE",
      garlandStyle: "swiss_pennants",
      garlandColors: ["#dc2626", "#facc15", "#f8fafc"],
      poleBanner: { bg: "#b91c1c", accent: "#facc15", fg: "#ffffff", top: "GENÈVE", main: "L'ESCALADE", emblem: "swiss_cross" },
      boothStyle: "alpine_market",
      boothRoofA: "#b91c1c",
      boothRoofB: "#fef3c7",
      monumentStyle: "swiss_referendum",
      monumentTitle: "VOTATION FÉDÉRALE",
      monumentSub: "OUI / NON • GENÈVE INTERNATIONALE",
      monumentBadge: "APG|SGA",
      monumentColors: ["#b91c1c", "#facc15", "#0f172a"],
      ads: [
        { kind: "civic", bg: "#b91c1c", accent: "#facc15", fg: "#ffffff", tag: "VOTATION • DIMANCHE", headline: "GENÈVE VERTE", sub: "République et Canton de Genève", emblem: "swiss_cross" },
        { kind: "festival", bg: "#0c4a6e", accent: "#38bdf8", fg: "#ffffff", tag: "RADE DE GENÈVE", headline: "FÊTES DE GENÈVE", sub: "Feux d'Artifice & Concerts au Lac", emblem: "music" },
        { kind: "brand", bg: "#18181b", accent: "#eab308", fg: "#fef08a", tag: "HAUTE HORLOGERIE", headline: "CALIBER GENÈVE", sub: "Rue du Rhône • Poinçon de Genève", emblem: "clock" }
      ]
    },
    CH_BASEL: {
      key: "CH_BASEL",
      festivalTitle: "BASLER FASNACHT • MORGENSTREICH",
      festivalSub: "BASEL • ART BASEL & RHEINSCHWIMMEN",
      festivalBadge: "🇨🇭 BASLER FASNACHT",
      garlandStyle: "swiss_pennants",
      garlandColors: ["#111827", "#f8fafc", "#dc2626", "#facc15"],
      poleBanner: { bg: "#111827", accent: "#f8fafc", fg: "#ffffff", top: "BASEL", main: "FASNACHT", emblem: "lantern" },
      boothStyle: "alpine_market",
      boothRoofA: "#111827",
      boothRoofB: "#f8fafc",
      monumentStyle: "swiss_referendum",
      monumentTitle: "ABSTIMMUNG BASEL-STADT",
      monumentSub: "JA / NEIN • ART BASEL & MORGENSTREICH",
      monumentBadge: "APG|SGA BS",
      monumentColors: ["#111827", "#f8fafc", "#dc2626"],
      ads: [
        { kind: "festival", bg: "#111827", accent: "#facc15", fg: "#ffffff", tag: "MORGENSTREICH • 04:00 UHR", headline: "BASLER FASNACHT", sub: "Laternen, Piccolo & Guggenmusik am Rhein", emblem: "lantern" },
        { kind: "festival", bg: "#1e1b4b", accent: "#38bdf8", fg: "#ffffff", tag: "MESSEPLATZ • WORLD ART", headline: "ART BASEL 2026", sub: "280 Galleries • Contemporary Art & Design", emblem: "star" },
        { kind: "civic", bg: "#dc2626", accent: "#ffffff", fg: "#ffffff", tag: "KANTON BASEL-STADT", headline: "RHEINSCHWIMMEN", sub: "Wickelfisch bereit? Sommer im Rhein!", emblem: "swiss_cross" }
      ]
    },
    CH_BERN: {
      key: "CH_BERN",
      festivalTitle: "ZIBELEMÄRIT & GURTENFESTIVAL",
      festivalSub: "BERN • BUNDESPLATZ & AAREBÖÖTLE LIVE",
      festivalBadge: "🇨🇭 BÄRNER FEST",
      garlandStyle: "swiss_pennants",
      garlandColors: ["#dc2626", "#facc15", "#111827", "#f8fafc"],
      poleBanner: { bg: "#b91c1c", accent: "#facc15", fg: "#ffffff", top: "BERN", main: "ZIBELEMÄRIT", emblem: "swiss_cross" },
      boothStyle: "alpine_market",
      boothRoofA: "#dc2626",
      boothRoofB: "#facc15",
      monumentStyle: "swiss_referendum",
      monumentTitle: "BUNDESABSTIMMUNG BERN",
      monumentSub: "JA / NEIN • BUNDESHAUS DIREKTE DEMOKRATIE",
      monumentBadge: "APG|SGA BE",
      monumentColors: ["#dc2626", "#facc15", "#111827"],
      ads: [
        { kind: "festival", bg: "#991b1b", accent: "#fde047", fg: "#ffffff", tag: "4. MONTAG IM NOVEMBER", headline: "BERNER ZIBELEMÄRIT", sub: "Zwiebelzöpfe, Glühwein & Konfettischlacht", emblem: "star" },
        { kind: "festival", bg: "#14532d", accent: "#fde047", fg: "#ffffff", tag: "BERNER HAUSBERG • OPEN AIR", headline: "GURTENFESTIVAL", sub: "4 Tage Live-Musik über der Bundesstadt", emblem: "music" },
        { kind: "civic", bg: "#dc2626", accent: "#f8fafc", fg: "#ffffff", tag: "SCHWEIZERISCHE EIDGENOSSENSCHAFT", headline: "VOLKSABSTIMMUNG", sub: "Bundeshaus Bern • Ihre Stimme zählt!", emblem: "swiss_cross" }
      ]
    },
    CH_LUZERN: {
      key: "CH_LUZERN",
      festivalTitle: "LUZERNER FASNACHT & LUCERNE FEST",
      festivalSub: "VIERWALDSTÄTTERSEE • KKL & KAPELLBRÜCKE",
      festivalBadge: "🇨🇭 LUZERN LIVE",
      garlandStyle: "swiss_pennants",
      garlandColors: ["#0284c7", "#f8fafc", "#dc2626", "#f8fafc"],
      poleBanner: { bg: "#0284c7", accent: "#ffffff", fg: "#ffffff", top: "LUZERN", main: "FASNACHT", emblem: "music" },
      boothStyle: "alpine_market",
      boothRoofA: "#0284c7",
      boothRoofB: "#f8fafc",
      monumentStyle: "swiss_referendum",
      monumentTitle: "ABSTIMMUNG ZENTRALSCHWEIZ",
      monumentSub: "JA / NEIN • KKL LUCERNE FESTIVAL",
      monumentBadge: "APG|SGA LU",
      monumentColors: ["#0284c7", "#f8fafc", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#0369a1", accent: "#fde047", fg: "#ffffff", tag: "SCHMUTZIGER DONNERSTAG", headline: "LOZÄRNER FASNACHT", sub: "Fritschi-Umzug & Guggenmusik am See", emblem: "music" },
        { kind: "festival", bg: "#0f172a", accent: "#38bdf8", fg: "#ffffff", tag: "KKL LUZERN • KLASSIK", headline: "LUCERNE FESTIVAL", sub: "Weltklasse-Orchester am Vierwaldstättersee", emblem: "star" },
        { kind: "civic", bg: "#dc2626", accent: "#ffffff", fg: "#ffffff", tag: "PILATUS • RIGI • TITLIS", headline: "SGV DAMPFSCHIFF", sub: "Gotthard Panorama Express ab Luzern", emblem: "swiss_cross" }
      ]
    },
    CH_TICINO: {
      key: "CH_TICINO",
      festivalTitle: "ESTIVAL JAZZ & LOCARNO FILM FEST",
      festivalSub: "TICINO • PIAZZA GRANDE & RISOTTO IN PIAZZA",
      festivalBadge: "🇨🇭 TICINO VIVA",
      garlandStyle: "edison_festoon",
      garlandColors: ["#dc2626", "#1d4ed8", "#facc15", "#f8fafc"],
      poleBanner: { bg: "#1d4ed8", accent: "#dc2626", fg: "#ffffff", top: "TICINO", main: "ESTIVAL JAZZ", emblem: "music" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#dc2626",
      boothRoofB: "#1d4ed8",
      monumentStyle: "swiss_referendum",
      monumentTitle: "VOTAZIONE CANTONALE",
      monumentSub: "SÌ / NO • LUGANO • LOCARNO • BELLINZONA",
      monumentBadge: "APG|SGA TI",
      monumentColors: ["#dc2626", "#1d4ed8", "#f8fafc"],
      ads: [
        { kind: "festival", bg: "#111827", accent: "#facc15", fg: "#ffffff", tag: "PIAZZA GRANDE • PARDO D'ORO", headline: "LOCARNO FILM FEST", sub: "Cinema Sotto le Stelle • Estate in Ticino", emblem: "star" },
        { kind: "festival", bg: "#1e3a8a", accent: "#fde047", fg: "#ffffff", tag: "LUGANO • PIAZZA RIFORMA", headline: "ESTIVAL JAZZ LIVE", sub: "Concerti Gratuiti sul Lago di Lugano", emblem: "music" },
        { kind: "civic", bg: "#dc2626", accent: "#ffffff", fg: "#ffffff", tag: "CANTONE TICINO", headline: "RABADAN BELLINZONA", sub: "Carnevale, Castelli UNESCO & TILO", emblem: "swiss_cross" }
      ]
    },
    CH_VAUD: {
      key: "CH_VAUD",
      festivalTitle: "MONTREUX JAZZ & FÊTE DES VIGNERONS",
      festivalSub: "LAUSANNE • LAC LÉMAN & CAPITALE OLYMPIQUE",
      festivalBadge: "🇨🇭 LÉMAN JAZZ",
      garlandStyle: "edison_festoon",
      garlandColors: ["#16a34a", "#f8fafc", "#facc15"],
      poleBanner: { bg: "#15803d", accent: "#ffffff", fg: "#ffffff", top: "VAUD • LÉMAN", main: "MONTREUX JAZZ", emblem: "music" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#15803d",
      boothRoofB: "#f8fafc",
      monumentStyle: "swiss_referendum",
      monumentTitle: "VOTATION CANTONALE VAUD",
      monumentSub: "OUI / NON • LIBERTÉ ET PATRIE • LÉMAN",
      monumentBadge: "APG|SGA VD",
      monumentColors: ["#15803d", "#f8fafc", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#1e1b4b", accent: "#facc15", fg: "#ffffff", tag: "LAC LÉMAN • LIVE CONCERT", headline: "MONTREUX JAZZ FEST", sub: "Scènes Gratuites au Bord du Lac & Chillon", emblem: "music" },
        { kind: "festival", bg: "#15803d", accent: "#f8fafc", fg: "#ffffff", tag: "CAPITALE OLYMPIQUE", headline: "LAUSANNE FESTIVAL", sub: "Festival de la Cité & Musée Olympique", emblem: "star" },
        { kind: "civic", bg: "#dc2626", accent: "#ffffff", fg: "#ffffff", tag: "CANTON DE VAUD", headline: "LAVAUX UNESCO", sub: "Vignobles en Terrasses • Bateaux CGN", emblem: "swiss_cross" }
      ]
    },
    CH_ALPS: {
      key: "CH_ALPS",
      festivalTitle: "ALPINE UNPLUGGED & WHITE TURF",
      festivalSub: "SWISS ALPS • GLACIER EXPRESS & RACLETTE",
      festivalBadge: "🏔️ ALPENFEST",
      garlandStyle: "swiss_pennants",
      garlandColors: ["#dc2626", "#f8fafc", "#0284c7", "#f8fafc"],
      poleBanner: { bg: "#dc2626", accent: "#f8fafc", fg: "#ffffff", top: "SWISS ALPS", main: "ALPENFEST", emblem: "swiss_cross" },
      boothStyle: "alpine_market",
      boothRoofA: "#dc2626",
      boothRoofB: "#f8fafc",
      monumentStyle: "swiss_referendum",
      monumentTitle: "ALPEN-ABSTIMMUNG",
      monumentSub: "JA / NEIN • NATURSCHUTZ & BERGBAHNEN",
      monumentBadge: "APG|SGA ALPS",
      monumentColors: ["#dc2626", "#f8fafc", "#0c4a6e"],
      ads: [
        { kind: "festival", bg: "#0c4a6e", accent: "#fde047", fg: "#ffffff", tag: "MATTERHORN • ENGADIN • EIGER", headline: "ALPINE MUSIC FEST", sub: "Zermatt Unplugged, White Turf & Alphorn", emblem: "music" },
        { kind: "brand", bg: "#b91c1c", accent: "#f8fafc", fg: "#ffffff", tag: "RHÄTISCHE BAHN • MGB", headline: "GLACIER & BERNINA", sub: "UNESCO Panoramazug durch die Alpen", emblem: "star" },
        { kind: "civic", bg: "#14532d", accent: "#fde047", fg: "#ffffff", tag: "SCHWEIZER ALPEN-INITIATIVE", headline: "SCHÜTZT DIE GLETSCHER", sub: "Saubere Bergwelt • Autofreies Dorf", emblem: "swiss_cross" }
      ]
    },
    CH_EAST: {
      key: "CH_EAST",
      festivalTitle: "OLMA ST. GALLEN & OSTSCHWEIZ FEST",
      festivalSub: "BODENSEE • LANDSGEMEINDE & BRATWURST",
      festivalBadge: "🇨🇭 OLMA FEST",
      garlandStyle: "swiss_pennants",
      garlandColors: ["#15803d", "#f8fafc", "#dc2626", "#f8fafc"],
      poleBanner: { bg: "#15803d", accent: "#f8fafc", fg: "#ffffff", top: "OSTSCHWEIZ", main: "OLMA FEST", emblem: "swiss_cross" },
      boothStyle: "alpine_market",
      boothRoofA: "#15803d",
      boothRoofB: "#f8fafc",
      monumentStyle: "swiss_referendum",
      monumentTitle: "LANDSGEMEINDE & VOTUM",
      monumentSub: "JA / NEIN • ST. GALLEN • APPENZELL • BODENSEE",
      monumentBadge: "APG|SGA SG",
      monumentColors: ["#15803d", "#f8fafc", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#15803d", accent: "#fde047", fg: "#ffffff", tag: "ST. GALLEN • TRADITION", headline: "OLMA & OPENAIR SG", sub: "Sittertobel Live, Bratwurst & Stiftsbibliothek", emblem: "music" },
        { kind: "festival", bg: "#b91c1c", accent: "#f8fafc", fg: "#ffffff", tag: "APPENZELL • SÄNTIS", headline: "ALPABZUG & JODELFEST", sub: "Brauchtum, Hackbrett & Appenzeller Käse", emblem: "star" },
        { kind: "civic", bg: "#0c4a6e", accent: "#38bdf8", fg: "#ffffff", tag: "SCHAFFHAUSEN • RHEINFALL", headline: "RHEINFALL FEUERWERK", sub: "Grösster Wasserfall Europas • Schifffahrt", emblem: "swiss_cross" }
      ]
    },
    CH_DEFAULT: {
      key: "CH_DEFAULT",
      festivalTitle: "SCHWEIZER VOLKSFEST & ALPHORN",
      festivalSub: "RACLETTE • FAHNENSCHWINGEN • MUSIK",
      festivalBadge: "🇨🇭 SWISS FEST",
      garlandStyle: "swiss_pennants",
      garlandColors: ["#dc2626", "#f8fafc", "#dc2626", "#facc15"],
      poleBanner: { bg: "#dc2626", accent: "#ffffff", fg: "#ffffff", top: "HELVETIA", main: "STADTFEST", emblem: "swiss_cross" },
      boothStyle: "alpine_market",
      boothRoofA: "#dc2626",
      boothRoofB: "#f8fafc",
      monumentStyle: "swiss_referendum",
      monumentTitle: "ABSTIMMUNG / VOTATION",
      monumentSub: "JA • OUI • SÌ — SCHWEIZ",
      monumentBadge: "APG|SGA",
      monumentColors: ["#dc2626", "#ffffff", "#0f172a"],
      ads: [
        { kind: "civic", bg: "#dc2626", accent: "#ffffff", fg: "#ffffff", tag: "VOLKSABSTIMMUNG", headline: "STIMMZETTEL", sub: "Direkte Demokratie • Schweiz", emblem: "swiss_cross" },
        { kind: "festival", bg: "#1e40af", accent: "#fde047", fg: "#ffffff", tag: "SOMMER • OPEN AIR", headline: "STADTFEST LIVE", sub: "Alphorn, Raclette, Käse & Blasmusik", emblem: "music" },
        { kind: "brand", bg: "#78350f", accent: "#fde047", fg: "#fffbeb", tag: "SWISS HERITAGE", headline: "CRYPTO & HORLOGERIE", sub: "Zug • Gruyères • Neuchâtel • Solothurn", emblem: "star" }
      ]
    },

    // --- CHINA (CN — Shanghai, Beijing, Hangzhou, Ningbo) ---
    CN_SHANGHAI: {
      key: "CN_SHANGHAI",
      festivalTitle: "上海新春庙会 · 豫园灯会",
      festivalSub: "SHANGHAI LANTERN FESTIVAL & STREET MARKET",
      festivalBadge: "🏮 豫园灯会",
      garlandStyle: "cn_lanterns",
      garlandColors: ["#dc2626", "#facc15", "#ef4444", "#fde047"],
      poleBanner: { bg: "#b91c1c", accent: "#facc15", fg: "#fef08a", top: "文明上海", main: "人民城市", emblem: "cn_star" },
      boothStyle: "cn_temple_fair",
      boothRoofA: "#b91c1c",
      boothRoofB: "#facc15",
      monumentStyle: "cn_propaganda",
      monumentTitle: "社会主义核心价值观",
      monumentSub: "富强 民主 文明 和谐 · 自由 平等 公正 法治",
      monumentBadge: "人民城市为人民",
      monumentColors: ["#b91c1c", "#facc15", "#fef08a"],
      ads: [
        { kind: "propaganda", bg: "#b91c1c", accent: "#facc15", fg: "#fef08a", tag: "文明城市 · 上海公益", headline: "绿水青山就是金山银山", sub: "人民城市人民建 · 人民城市为人民", emblem: "cn_star" },
        { kind: "festival", bg: "#991b1b", accent: "#fde047", fg: "#ffffff", tag: "新春佳节 · 豫园灯会", headline: "欢度春节 喜迎灯会", sub: "非遗舞龙 · 江南丝竹 · 小笼包夜市", emblem: "lantern" },
        { kind: "brand", bg: "#0f172a", accent: "#38bdf8", fg: "#ffffff", tag: "中国智造 · NEW ENERGY", headline: "BYD 仰望 • 小米 SU7", sub: "绿色智能出行 · 陆家嘴旗舰展厅", emblem: "bolt" },
        { kind: "brand", bg: "#14532d", accent: "#fde047", fg: "#ffffff", tag: "国潮新茶饮", headline: "喜茶 HEYTEA · 霸王茶姬", sub: "东方鲜奶好茶 · 扫码立享第二杯半价", emblem: "star" }
      ]
    },
    CN_BEIJING: {
      key: "CN_BEIJING",
      festivalTitle: "北京地坛庙会 · 京韵民俗节",
      festivalSub: "BEIJING TEMPLE FAIR • PEKING OPERA & LANTERNS",
      festivalBadge: "🏮 京城庙会",
      garlandStyle: "cn_lanterns",
      garlandColors: ["#b91c1c", "#facc15", "#dc2626"],
      poleBanner: { bg: "#991b1b", accent: "#facc15", fg: "#fef08a", top: "首都北京", main: "中国梦", emblem: "cn_star" },
      boothStyle: "cn_temple_fair",
      boothRoofA: "#991b1b",
      boothRoofB: "#facc15",
      monumentStyle: "cn_propaganda",
      monumentTitle: "爱国 敬业 诚信 友善",
      monumentSub: "弘扬中华优秀传统文化 · 建设美丽北京",
      monumentBadge: "中国梦 · 首都风尚",
      monumentColors: ["#991b1b", "#facc15", "#fef08a"],
      ads: [
        { kind: "propaganda", bg: "#991b1b", accent: "#facc15", fg: "#fef08a", tag: "首都文明公益宣传", headline: "不忘初心 · 砥砺前行", sub: "爱国 敬业 诚信 友善 · 绿色低碳出行", emblem: "cn_star" },
        { kind: "festival", bg: "#b91c1c", accent: "#fde047", fg: "#ffffff", tag: "非遗文化 · 地坛庙会", headline: "国粹京剧 · 新春庙会", sub: "冰糖葫芦 · 舞狮锣鼓 · 宫灯长廊", emblem: "lantern" },
        { kind: "brand", bg: "#0c4a6e", accent: "#38bdf8", fg: "#ffffff", tag: "中关村 · AI INNOVATION", headline: "国产大模型 · 智能未来", sub: "科技自立自强 · 赋能千行百业", emblem: "bolt" }
      ]
    },
    CN_HANGZHOU: {
      key: "CN_HANGZHOU",
      festivalTitle: "西湖花灯节 · 宋韵文化市集",
      festivalSub: "WEST LAKE LANTERN & SONG DYNASTY NIGHT MARKET",
      festivalBadge: "🏮 宋韵西湖",
      garlandStyle: "cn_lanterns",
      garlandColors: ["#dc2626", "#facc15", "#0d9488"],
      poleBanner: { bg: "#b91c1c", accent: "#facc15", fg: "#fef08a", top: "人间天堂", main: "韵味杭州", emblem: "cn_star" },
      boothStyle: "cn_temple_fair",
      boothRoofA: "#b91c1c",
      boothRoofB: "#facc15",
      monumentStyle: "cn_propaganda",
      monumentTitle: "社会主义核心价值观",
      monumentSub: "人间天堂 · 数字之城 · 绿水青山",
      monumentBadge: "诗画江南 活力浙江",
      monumentColors: ["#b91c1c", "#facc15", "#fef08a"],
      ads: [
        { kind: "propaganda", bg: "#b91c1c", accent: "#facc15", fg: "#fef08a", tag: "文明杭州 · 绿色出行", headline: "诗画江南 · 活力浙江", sub: "共同富裕示范区 · 斑马线礼让行人", emblem: "cn_star" },
        { kind: "festival", bg: "#0f766e", accent: "#fde047", fg: "#ffffff", tag: "西湖之夜 · 宋韵市集", headline: "龙井茶会 · 西湖灯会", sub: "古筝雅集 · 绸伞手作 · 钱塘江灯光秀", emblem: "lantern" },
        { kind: "brand", bg: "#1e1b4b", accent: "#38bdf8", fg: "#ffffff", tag: "杭州科创 · AI HUB", headline: "DEEPSEEK · 宇树机器人", sub: "数字经济第一城 · 创新驱动未来", emblem: "bolt" }
      ]
    },
    CN_NINGBO: {
      key: "CN_NINGBO",
      festivalTitle: "宁波天一阁文化节 · 东钱湖灯会",
      festivalSub: "NINGBO PORT HERITAGE • LANTERN NIGHT MARKET",
      festivalBadge: "🏮 书香宁波",
      garlandStyle: "cn_lanterns",
      garlandColors: ["#b91c1c", "#facc15", "#0284c7"],
      poleBanner: { bg: "#b91c1c", accent: "#facc15", fg: "#fef08a", top: "文明宁波", main: "港通天下", emblem: "cn_star" },
      boothStyle: "cn_temple_fair",
      boothRoofA: "#b91c1c",
      boothRoofB: "#facc15",
      monumentStyle: "cn_propaganda",
      monumentTitle: "书藏古今 · 港通天下",
      monumentSub: "社会主义核心价值观 · 文明宁波欢迎您",
      monumentBadge: "东方大港 · 宁波",
      monumentColors: ["#b91c1c", "#facc15", "#fef08a"],
      ads: [
        { kind: "propaganda", bg: "#b91c1c", accent: "#facc15", fg: "#fef08a", tag: "宁波文明公益", headline: "书藏古今 · 港通天下", sub: "世界第一货物吞吐大港 · 宁波舟山港", emblem: "cn_star" },
        { kind: "festival", bg: "#991b1b", accent: "#fde047", fg: "#ffffff", tag: "三江口 · 城隍庙夜市", headline: "宁波汤圆 · 东钱湖灯会", sub: "老外滩音乐节 · 缸鸭狗非遗手作", emblem: "lantern" },
        { kind: "brand", bg: "#0f172a", accent: "#38bdf8", fg: "#ffffff", tag: "宁波智造 · SMART EV", headline: "极氪 ZEEKR · 吉利汽车", sub: "杭州湾智慧工厂 · 新能源领航", emblem: "bolt" }
      ]
    },

    // --- HONG KONG (HK) ---
    HK: {
      key: "HK",
      festivalTitle: "維港夜市 · 中秋舞火龍嘉年華",
      festivalSub: "TEMPLE STREET NIGHT MARKET & FIRE DRAGON FEST",
      festivalBadge: "🐉 維港夜市",
      garlandStyle: "hk_neon",
      garlandColors: ["#ec4899", "#22d3ee", "#facc15", "#ef4444"],
      poleBanner: { bg: "#be123c", accent: "#fde047", fg: "#ffffff", top: "香港盛事", main: "維港夜繽紛", emblem: "lantern" },
      boothStyle: "cn_temple_fair",
      boothRoofA: "#be123c",
      boothRoofB: "#22d3ee",
      monumentStyle: "hk_neon_arch",
      monumentTitle: "香港茶餐廳 · 維港夜市",
      monumentSub: "霓虹閃耀 · 魚蛋燒賣 · 粵劇粵語金曲",
      monumentBadge: "HK NIGHT VIBES",
      monumentColors: ["#ec4899", "#22d3ee", "#facc15"],
      ads: [
        { kind: "festival", bg: "#1e1b4b", accent: "#ec4899", fg: "#fef08a", tag: "香港夜繽紛 · NIGHT VIBES", headline: "廟街夜市 舞火龍", sub: "地道港式奶茶 · 雞蛋仔 · 霓虹打卡", emblem: "lantern" },
        { kind: "brand", bg: "#991b1b", accent: "#facc15", fg: "#ffffff", tag: "百年老字號 · CENTRAL", headline: "金龍大酒樓 點心", sub: "一盅兩件 · 蝦餃燒賣 · 維多利亞港", emblem: "star" },
        { kind: "civic", bg: "#0f766e", accent: "#fde047", fg: "#ffffff", tag: "香港旅遊發展局", headline: "HELLO HONG KONG", sub: "亞洲國際都會 · 幻彩詠香江每晚8時", emblem: "music" }
      ]
    },

    // --- JAPAN (JP — Tokyo, Kyoto, Osaka) ---
    JP_TOKYO: {
      key: "JP_TOKYO",
      festivalTitle: "東京夏祭り · 縁日屋台ステージ",
      festivalSub: "TOKYO MATSURI • TAIKO DRUMS & TAKOYAKI",
      festivalBadge: "🏮 東京夏祭り",
      garlandStyle: "jp_chochin",
      garlandColors: ["#ef4444", "#ffffff", "#dc2626", "#fef9c3"],
      poleBanner: { bg: "#1e3a8a", accent: "#ef4444", fg: "#ffffff", top: "渋谷・東京", main: "大祭・縁日", emblem: "jp_sun" },
      boothStyle: "jp_yatai",
      boothRoofA: "#dc2626",
      boothRoofB: "#f8fafc",
      monumentStyle: "jp_election_board",
      monumentTitle: "公営ポスター掲示場",
      monumentSub: "東京都選挙管理委員会 • 交通安全運動実施中",
      monumentBadge: "第1区〜第6区",
      monumentColors: ["#f8fafc", "#1e3a8a", "#dc2626"],
      ads: [
        { kind: "festival", bg: "#991b1b", accent: "#fde047", fg: "#ffffff", tag: "伝統行事 · TOKYO MATSURI", headline: "夏祭り・盆踊り大会", sub: "和太鼓ライブ・焼きそば・金魚すくい", emblem: "lantern" },
        { kind: "brand", bg: "#0f172a", accent: "#ec4899", fg: "#ffffff", tag: "AKIHABARA • SHIBUYA", headline: "新作アニメ・劇場版公開", sub: "TOKYO ANIME EXPO • 期間限定コラボ", emblem: "star" },
        { kind: "civic", bg: "#1e3a8a", accent: "#facc15", fg: "#ffffff", tag: "東京都庁 · CIVIC NOTICE", headline: "交通安全・マナー向上", sub: "歩きスマホ禁止・きれいな街づくり", emblem: "jp_sun" },
        { kind: "brand", bg: "#b45309", accent: "#fef08a", fg: "#ffffff", tag: "極上の一杯 • RAMEN", headline: "特製濃厚豚骨ラーメン", sub: "替玉無料・24時間営業・渋谷駅前", emblem: "star" }
      ]
    },
    JP_KYOTO: {
      key: "JP_KYOTO",
      festivalTitle: "京都祇園祭 · 宵山提灯市",
      festivalSub: "KYOTO GION MATSURI • MATCHA & KOTO LIVE",
      festivalBadge: "🏮 祇園祭",
      garlandStyle: "jp_chochin",
      garlandColors: ["#b91c1c", "#fef3c7", "#7c2d12"],
      poleBanner: { bg: "#4c1d95", accent: "#facc15", fg: "#fef3c7", top: "古都京都", main: "祇園祭", emblem: "jp_sun" },
      boothStyle: "jp_yatai",
      boothRoofA: "#7c2d12",
      boothRoofB: "#fef3c7",
      monumentStyle: "jp_election_board",
      monumentTitle: "京都市・観光マナー掲示板",
      monumentSub: "祇園祭・山鉾巡行 • 文化財を大切に",
      monumentBadge: "KYOTO CIVIC",
      monumentColors: ["#fef3c7", "#7c2d12", "#b91c1c"],
      ads: [
        { kind: "festival", bg: "#7c2d12", accent: "#fde047", fg: "#fffbeb", tag: "千年の都 · GION MATSURI", headline: "京都祇園祭・宵山", sub: "山鉾巡行・宇治抹茶・京菓子屋台", emblem: "lantern" },
        { kind: "brand", bg: "#14532d", accent: "#bbf7d0", fg: "#ffffff", tag: "宇治茶老舗 · UJI MATCHA", headline: "特選 宇治抹茶パフェ", sub: "石臼挽き一番茶・祇園四条本店", emblem: "star" },
        { kind: "civic", bg: "#1e3a8a", accent: "#fde047", fg: "#ffffff", tag: "京都市広報", headline: "美しい古都を次世代へ", sub: "公共交通をご利用ください", emblem: "jp_sun" }
      ]
    },
    JP_OSAKA: {
      key: "JP_OSAKA",
      festivalTitle: "大阪天神祭 · 道頓堀ナイト屋台",
      festivalSub: "OSAKA TENJIN MATSURI • TAKOYAKI & COMEDY LIVE",
      festivalBadge: "🏮 大阪天神祭",
      garlandStyle: "jp_chochin",
      garlandColors: ["#f97316", "#facc15", "#dc2626", "#ffffff"],
      poleBanner: { bg: "#c2410c", accent: "#fde047", fg: "#ffffff", top: "大阪・難波", main: "天神祭", emblem: "jp_sun" },
      boothStyle: "jp_yatai",
      boothRoofA: "#ea580c",
      boothRoofB: "#fef08a",
      monumentStyle: "jp_election_board",
      monumentTitle: "大阪府公営ポスター掲示場",
      monumentSub: "大阪・関西万博レガシー • 食い倒れの街 なんば",
      monumentBadge: "OSAKA CIVIC",
      monumentColors: ["#fff7ed", "#c2410c", "#facc15"],
      ads: [
        { kind: "festival", bg: "#9a3412", accent: "#fde047", fg: "#ffffff", tag: "日本三大祭 · DOTONBORI", headline: "大阪天神祭・花火大会", sub: "道頓堀川船渡御・元祖たこ焼き屋台", emblem: "lantern" },
        { kind: "brand", bg: "#0f172a", accent: "#facc15", fg: "#ffffff", tag: "食い倒れ · OSAKA FOOD", headline: "本場お好み焼き＆串カツ", sub: "二度漬け禁止！なんば・梅田グルメ街", emblem: "star" },
        { kind: "civic", bg: "#0369a1", accent: "#ef4444", fg: "#ffffff", tag: "大阪府・大阪市広報", headline: "未来社会 OSAKA EXPO", sub: "おおきに！笑顔あふれる国際都市・大阪", emblem: "jp_sun" }
      ]
    },

    // --- SOUTH KOREA (KR — Seoul & Busan) ---
    KR_SEOUL: {
      key: "KR_SEOUL",
      festivalTitle: "SEOUL K-POP FESTA & 연등회",
      festivalSub: "MYEONGDONG NIGHT MARKET • LIVE K-POP BUSKING",
      festivalBadge: "🎤 SEOUL FESTA",
      garlandStyle: "kr_lotus",
      garlandColors: ["#ec4899", "#38bdf8", "#facc15", "#22c55e", "#a855f7"],
      poleBanner: { bg: "#1d4ed8", accent: "#ec4899", fg: "#ffffff", top: "SEOUL MY SOUL", main: "K-FESTA", emblem: "music" },
      boothStyle: "modern_stage",
      boothRoofA: "#7c3aed",
      boothRoofB: "#ec4899",
      monumentStyle: "led_totem",
      monumentTitle: "K-POP WORLD LIVE",
      monumentSub: "서울 페스타 • 연등회 LOTUS LANTERN • LCK",
      monumentBadge: "SEOUL LIVE",
      monumentColors: ["#ec4899", "#38bdf8", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#3b0764", accent: "#ec4899", fg: "#ffffff", tag: "K-POP LIVE CONCERT", headline: "SEOUL FESTA 2026", sub: "강남·명동 스트리트 버스킹 & 드론쇼", emblem: "music" },
        { kind: "brand", bg: "#0f172a", accent: "#38bdf8", fg: "#ffffff", tag: "ESPORTS ARENA • LCK", headline: "LCK GRAND FINALS", sub: "LOL PARK SEOUL • LIVE VIEWING PARTY", emblem: "bolt" },
        { kind: "civic", bg: "#1e3a8a", accent: "#ef4444", fg: "#ffffff", tag: "서울특별시 • SEOUL MY SOUL", headline: "연등회 LOTUS FESTIVAL", sub: "유네스코 인류무형문화유산 · 종로 거리행렬", emblem: "lantern" }
      ]
    },
    KR_BUSAN: {
      key: "KR_BUSAN",
      festivalTitle: "BUSAN BIFF FILM FEST & 해운대 불꽃",
      festivalSub: "HAEUNDAE & GWANGANLI DRONE LIGHT FESTIVAL",
      festivalBadge: "🎬 BUSAN BIFF",
      garlandStyle: "kr_lotus",
      garlandColors: ["#0284c7", "#38bdf8", "#facc15", "#ec4899"],
      poleBanner: { bg: "#0369a1", accent: "#fde047", fg: "#ffffff", top: "BUSAN IS GOOD", main: "BIFF 불꽃", emblem: "star" },
      boothStyle: "modern_stage",
      boothRoofA: "#0284c7",
      boothRoofB: "#facc15",
      monumentStyle: "led_totem",
      monumentTitle: "BUSAN FILM & FIREWORKS",
      monumentSub: "부산국제영화제 BIFF • 광안리 드론쇼 • 해운대",
      monumentBadge: "BUSAN IS GOOD",
      monumentColors: ["#0284c7", "#facc15", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#0c4a6e", accent: "#fde047", fg: "#ffffff", tag: "센텀시티 • 아시아 최대 영화제", headline: "부산국제영화제 BIFF", sub: "레드카펫 · 야외상영 · 해운대 버스킹", emblem: "star" },
        { kind: "festival", bg: "#1e1b4b", accent: "#38bdf8", fg: "#ffffff", tag: "광안대교 • GWANGANLI", headline: "부산불꽃축제 & 드론쇼", sub: "매주 토요일 밤 바다 위 2,000대 드론", emblem: "music" },
        { kind: "brand", bg: "#b45309", accent: "#fef08a", fg: "#ffffff", tag: "자갈치·비프광장 야시장", headline: "부산 씨앗호떡 & 어묵", sub: "오이소! 보이소! 사이소! 해양수도 부산", emblem: "star" }
      ]
    },

    // --- FRANCE (FR — Paris) ---
    FR: {
      key: "FR",
      festivalTitle: "FÊTE DE LA MUSIQUE • PARIS",
      festivalSub: "JAZZ MANOUCHE • CRÊPES & 14 JUILLET",
      festivalBadge: "🇫🇷 FÊTE MUSIQUE",
      garlandStyle: "tri_bunting",
      garlandColors: ["#1d4ed8", "#f8fafc", "#dc2626"],
      poleBanner: { bg: "#1e3a8a", accent: "#dc2626", fg: "#ffffff", top: "VILLE DE PARIS", main: "FÊTE MUSIQUE", emblem: "music" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#1d4ed8",
      boothRoofB: "#f8fafc",
      monumentStyle: "paris_kiosk",
      monumentTitle: "SPECTACLES & CULTURE",
      monumentSub: "OPÉRA GARNIER • EXPO LOUVRE • 14 JUILLET",
      monumentBadge: "VILLE DE PARIS",
      monumentColors: ["#1c4034", "#facc15", "#f8fafc"],
      ads: [
        { kind: "festival", bg: "#1e3a8a", accent: "#facc15", fg: "#ffffff", tag: "21 JUIN • CONCERT GRATUIT", headline: "FÊTE DE LA MUSIQUE", sub: "Jazz, Chanson & Électro sur les Boulevards", emblem: "music" },
        { kind: "brand", bg: "#18181b", accent: "#eab308", fg: "#fef9c3", tag: "HAUTE COUTURE • PARIS", headline: "PARIS FASHION WEEK", sub: "Champs-Élysées • Collection Automne-Hiver", emblem: "star" },
        { kind: "civic", bg: "#1c4034", accent: "#f8fafc", fg: "#ffffff", tag: "MAIRIE DE PARIS • EXPO", headline: "MUSÉE DU LOUVRE", sub: "Nocturne Vendredi • Liberté, Égalité, Fraternité", emblem: "star" }
      ]
    },

    // --- UNITED KINGDOM (GB — London) ---
    GB: {
      key: "GB",
      festivalTitle: "NOTTING HILL CARNIVAL & WEST END",
      festivalSub: "LONDON STREET BUSKERS • SOUTHBANK MARKET",
      festivalBadge: "🇬🇧 LONDON LIVE",
      garlandStyle: "tri_bunting",
      garlandColors: ["#1d4ed8", "#f8fafc", "#dc2626"],
      poleBanner: { bg: "#1e3a8a", accent: "#dc2626", fg: "#ffffff", top: "LONDON", main: "WEST END", emblem: "crown" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#dc2626",
      boothRoofB: "#1e3a8a",
      monumentStyle: "euro_totem",
      monumentTitle: "WEST END THEATRE",
      monumentSub: "ROYAL JUBILEE • WIMBLEDON • BBC PROMS",
      monumentBadge: "LONDON CULTURE",
      monumentColors: ["#dc2626", "#1e3a8a", "#facc15"],
      ads: [
        { kind: "festival", bg: "#7f1d1d", accent: "#facc15", fg: "#ffffff", tag: "WEST END • TONIGHT", headline: "PHANTOM & LES MIS", sub: "Soho Theatre District • Matinee Tickets", emblem: "crown" },
        { kind: "festival", bg: "#1e3a8a", accent: "#38bdf8", fg: "#ffffff", tag: "AUGUST BANK HOLIDAY", headline: "NOTTING HILL CARNIVAL", sub: "Steel Bands, Sound Systems & Street Parade", emblem: "music" },
        { kind: "civic", bg: "#0f172a", accent: "#dc2626", fg: "#ffffff", tag: "TRANSPORT FOR LONDON", headline: "MIND THE GAP", sub: "Elizabeth Line • Keep London Moving Green", emblem: "clock" }
      ]
    },

    // --- GERMANY (DE — Munich vs Berlin/Frankfurt) ---
    DE_MUNICH: {
      key: "DE_MUNICH",
      festivalTitle: "OKTOBERFEST MÜNCHEN • O'ZAPFT IS!",
      festivalSub: "WIESN BRASS BAND • BREZN & FESTZELT",
      festivalBadge: "🍺 OKTOBERFEST",
      garlandStyle: "bavarian_bunting",
      garlandColors: ["#0284c7", "#f8fafc", "#0ea5e9", "#f8fafc"],
      poleBanner: { bg: "#0284c7", accent: "#ffffff", fg: "#ffffff", top: "MÜNCHEN", main: "OKTOBERFEST", emblem: "crown" },
      boothStyle: "bavarian_tent",
      boothRoofA: "#0284c7",
      boothRoofB: "#f8fafc",
      monumentStyle: "bavarian_maypole",
      monumentTitle: "O'ZAPFT IS! • WIESN",
      monumentSub: "MÜNCHNER VOLKSFEST • THERESIENWIESE",
      monumentBadge: "BAYERN",
      monumentColors: ["#0284c7", "#f8fafc", "#facc15"],
      ads: [
        { kind: "festival", bg: "#0369a1", accent: "#f8fafc", fg: "#ffffff", tag: "THERESIENWIESE • MÜNCHEN", headline: "OKTOBERFEST LIVE", sub: "O'zapft is! Blasmusik, Brezn & Riesenrad", emblem: "music" },
        { kind: "brand", bg: "#111827", accent: "#38bdf8", fg: "#ffffff", tag: "MÜNCHEN AUTOMOBIL", headline: "BMW NEUE KLASSE EV", sub: "Freude am Fahren • BMW Welt Ausstellung", emblem: "bolt" },
        { kind: "civic", bg: "#b91c1c", accent: "#facc15", fg: "#ffffff", tag: "STADT MÜNCHEN • KULTUR", headline: "FC BAYERN MATCHDAY", sub: "U6 Richtung Fröttmaning • Alle 5 Min.", emblem: "star" }
      ]
    },
    DE_BERLIN: {
      key: "DE_BERLIN",
      festivalTitle: "BERLINALE & KARNEVAL DER KULTUREN",
      festivalSub: "BERLIN STREET ART • TECHNO & CURRYWURST",
      festivalBadge: "🇩🇪 BERLIN LIVE",
      garlandStyle: "edison_festoon",
      garlandColors: ["#111827", "#dc2626", "#facc15"],
      poleBanner: { bg: "#111827", accent: "#facc15", fg: "#ffffff", top: "BERLIN", main: "BERLINALE", emblem: "star" },
      boothStyle: "modern_stage",
      boothRoofA: "#111827",
      boothRoofB: "#facc15",
      monumentStyle: "litfass_pillar",
      monumentTitle: "BERLIN KULTUR",
      monumentSub: "BERLINALE • CLUBNACHT • BAUHAUS EXPO",
      monumentBadge: "LITFASSSÄULE",
      monumentColors: ["#111827", "#dc2626", "#facc15"],
      ads: [
        { kind: "festival", bg: "#111827", accent: "#facc15", fg: "#ffffff", tag: "POTSDAMER PLATZ • FILM", headline: "BERLINALE FILMFEST", sub: "Goldener Bär • Internationale Premieren", emblem: "star" },
        { kind: "festival", bg: "#7c2d12", accent: "#fb923c", fg: "#ffffff", tag: "KREUZBERG • OPEN AIR", headline: "KARNEVAL DER KULTUREN", sub: "Street Parade, Beats & World Food Market", emblem: "music" },
        { kind: "civic", bg: "#0f172a", accent: "#facc15", fg: "#ffffff", tag: "BVG • WEIL WIR DICH LIEBEN", headline: "DEUTSCHLANDTICKET", sub: "U-Bahn & S-Bahn Rund um die Uhr", emblem: "bolt" }
      ]
    },
    DE_FRANKFURT: {
      key: "DE_FRANKFURT",
      festivalTitle: "MUSEUMSUFERFEST & BUCHMESSE",
      festivalSub: "FRANKFURT • MAINHATTAN & EBBELWOI FEST",
      festivalBadge: "🇩🇪 MAINHATTAN",
      garlandStyle: "edison_festoon",
      garlandColors: ["#dc2626", "#f8fafc", "#facc15", "#111827"],
      poleBanner: { bg: "#991b1b", accent: "#f8fafc", fg: "#ffffff", top: "FRANKFURT", main: "MAINUFER FEST", emblem: "star" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#b91c1c",
      boothRoofB: "#f8fafc",
      monumentStyle: "litfass_pillar",
      monumentTitle: "FRANKFURT KULTUR",
      monumentSub: "BUCHMESSE • MUSEUMSUFER • EZB FINANZPLATZ",
      monumentBadge: "MAINHATTAN",
      monumentColors: ["#dc2626", "#f8fafc", "#111827"],
      ads: [
        { kind: "festival", bg: "#7f1d1d", accent: "#fde047", fg: "#ffffff", tag: "MAINUFER • RÖMERBERG", headline: "MUSEUMSUFERFEST", sub: "Live-Bühnen, Apfelwein & 26 Museen", emblem: "music" },
        { kind: "festival", bg: "#1e3a8a", accent: "#38bdf8", fg: "#ffffff", tag: "MESSE FRANKFURT • WORLD EXPO", headline: "FRANKFURTER BUCHMESSE", sub: "Internationale Literatur & FinTech Forum", emblem: "star" },
        { kind: "civic", bg: "#111827", accent: "#dc2626", fg: "#ffffff", tag: "RMV • FRANKFURT AM MAIN", headline: "EINTRACHT MATCHDAY", sub: "S-Bahn & U-Bahn direkt zum Stadtwald", emblem: "bolt" }
      ]
    },

    // --- ITALY (IT — Rome & Milan) ---
    IT_ROME: {
      key: "IT_ROME",
      festivalTitle: "ESTATE ROMANA & NOTTE BIANCA",
      festivalSub: "ROMA • OPERA AL COLOSSEO & GELATO IN PIAZZA",
      festivalBadge: "🇮🇹 ROMA VIVA",
      garlandStyle: "edison_festoon",
      garlandColors: ["#16a34a", "#f8fafc", "#dc2626"],
      poleBanner: { bg: "#7f1d1d", accent: "#facc15", fg: "#fef08a", top: "SPQR • ROMA", main: "ESTATE ROMANA", emblem: "crown" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#991b1b",
      boothRoofB: "#facc15",
      monumentStyle: "euro_totem",
      monumentTitle: "SPQR • ESTATE ROMANA",
      monumentSub: "COLOSSEO • CINECITTÀ • OPERA ALLE TERME",
      monumentBadge: "ROMA CAPITALE",
      monumentColors: ["#991b1b", "#facc15", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#7f1d1d", accent: "#fde047", fg: "#fffbeb", tag: "TERME DI CARACALLA • ROMA", headline: "OPERA & NOTTE BIANCA", sub: "Arie di Verdi & Puccini • Ingresso Libero", emblem: "music" },
        { kind: "civic", bg: "#14532d", accent: "#f8fafc", fg: "#ffffff", tag: "MINISTERO DELLA CULTURA", headline: "DOMENICA AL COLOSSEO", sub: "Foro Romano, Pantheon & Musei Aperti", emblem: "crown" },
        { kind: "brand", bg: "#78350f", accent: "#fde047", fg: "#fffbeb", tag: "TRASTEVERE • ARTIGIANALE", headline: "GELATO & ESPRESSO", sub: "Pistacchio di Bronte • Piazza Navona", emblem: "star" }
      ]
    },
    IT_MILAN: {
      key: "IT_MILAN",
      festivalTitle: "MILANO FASHION WEEK & DESIGN",
      festivalSub: "MILANO • SALONE DEL MOBILE & TEATRO LA SCALA",
      festivalBadge: "🇮🇹 MILANO MODA",
      garlandStyle: "edison_festoon",
      garlandColors: ["#dc2626", "#f8fafc", "#16a34a", "#facc15"],
      poleBanner: { bg: "#18181b", accent: "#facc15", fg: "#fef9c3", top: "MILANO", main: "FASHION WEEK", emblem: "star" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#18181b",
      boothRoofB: "#facc15",
      monumentStyle: "euro_totem",
      monumentTitle: "MILANO MODA & SCALA",
      monumentSub: "FASHION WEEK • SALONE DEL MOBILE • DERBY SAN SIRO",
      monumentBadge: "COMUNE MILANO",
      monumentColors: ["#18181b", "#facc15", "#dc2626"],
      ads: [
        { kind: "brand", bg: "#18181b", accent: "#facc15", fg: "#fef9c3", tag: "QUADRILATERO DELLA MODA", headline: "MILANO FASHION WEEK", sub: "Galleria Vittorio Emanuele • Alta Moda", emblem: "star" },
        { kind: "festival", bg: "#7f1d1d", accent: "#f8fafc", fg: "#ffffff", tag: "PIAZZA DELLA SCALA", headline: "TEATRO ALLA SCALA", sub: "Prima della Stagione & Fuorisalone Design", emblem: "music" },
        { kind: "civic", bg: "#15803d", accent: "#f8fafc", fg: "#ffffff", tag: "ATM MILANO • AREA C", headline: "DERBY DI MILANO", sub: "Metro M5 San Siro • Aperitivo Navigli", emblem: "bolt" }
      ]
    },

    // --- SPAIN (ES — Barcelona & Madrid) ---
    ES_BARCELONA: {
      key: "ES_BARCELONA",
      festivalTitle: "FESTES DE LA MERCÈ & PRIMAVERA",
      festivalSub: "BARCELONA • CASTELLERS, GAUDÍ & TAPAS",
      festivalBadge: "🇪🇸 LA MERCÈ",
      garlandStyle: "tri_bunting",
      garlandColors: ["#dc2626", "#facc15", "#dc2626", "#facc15"],
      poleBanner: { bg: "#b91c1c", accent: "#facc15", fg: "#ffffff", top: "BARCELONA", main: "LA MERCÈ", emblem: "star" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#dc2626",
      boothRoofB: "#facc15",
      monumentStyle: "euro_totem",
      monumentTitle: "FESTES DE LA MERCÈ",
      monumentSub: "CASTELLERS • PRIMAVERA SOUND • GAUDÍ BCN",
      monumentBadge: "AJUNTAMENT BCN",
      monumentColors: ["#dc2626", "#facc15", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#b91c1c", accent: "#facc15", fg: "#ffffff", tag: "PLAÇA SANT JAUME • FESTA MAJOR", headline: "LA MERCÈ & CORREFOC", sub: "Castellers, Gegants & Música al Mediterrani", emblem: "music" },
        { kind: "festival", bg: "#1e1b4b", accent: "#facc15", fg: "#ffffff", tag: "PARC DEL FÒRUM • BARCELONA", headline: "PRIMAVERA SOUND", sub: "Indie & Electronic Festival Frente al Mar", emblem: "star" },
        { kind: "brand", bg: "#1e3a8a", accent: "#dc2626", fg: "#fef08a", tag: "CAMP NOU • BARCELONA", headline: "NOCHE DE EL CLÁSICO", sub: "Més que un Club • Directo en Pantalla", emblem: "bolt" }
      ]
    },
    ES_MADRID: {
      key: "ES_MADRID",
      festivalTitle: "FIESTAS DE SAN ISIDRO • MADRID",
      festivalSub: "PLAZA MAYOR • CHOTIS, FLAMENCO & MUSEO PRADO",
      festivalBadge: "🇪🇸 SAN ISIDRO",
      garlandStyle: "tri_bunting",
      garlandColors: ["#dc2626", "#facc15", "#f8fafc", "#dc2626"],
      poleBanner: { bg: "#991b1b", accent: "#facc15", fg: "#ffffff", top: "MADRID", main: "SAN ISIDRO", emblem: "crown" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#991b1b",
      boothRoofB: "#facc15",
      monumentStyle: "euro_totem",
      monumentTitle: "FIESTAS DE SAN ISIDRO",
      monumentSub: "MUSEO DEL PRADO • GRAN VÍA • NOCHE EN BLANCO",
      monumentBadge: "MADRID CULTURA",
      monumentColors: ["#991b1b", "#facc15", "#f8fafc"],
      ads: [
        { kind: "festival", bg: "#991b1b", accent: "#facc15", fg: "#ffffff", tag: "15 DE MAYO • PLAZA MAYOR", headline: "SAN ISIDRO & FLAMENCO", sub: "Chotis, Rosquillas & Conciertos en Retiro", emblem: "music" },
        { kind: "civic", bg: "#0f172a", accent: "#facc15", fg: "#ffffff", tag: "PASEO DEL ARTE • MADRID", headline: "MUSEO DEL PRADO", sub: "Velázquez & Goya • Noche en Blanco Gratis", emblem: "crown" },
        { kind: "brand", bg: "#1e3a8a", accent: "#f8fafc", fg: "#ffffff", tag: "GRAN VÍA • SANTIAGO BERNABÉU", headline: "MADRID NOCHE DE FÚTBOL", sub: "Musicales en Gran Vía & Champions Live", emblem: "star" }
      ]
    },

    // --- USA (US — NYC, SF/Silicon Valley, Honolulu) ---
    US_NYC: {
      key: "US_NYC",
      festivalTitle: "BROADWAY BLOCK PARTY & JAZZ FEST",
      festivalSub: "MIDTOWN LIVE STAGE • STREET FOOD & HIP-HOP",
      festivalBadge: "🇺🇸 NYC BLOCK PARTY",
      garlandStyle: "edison_festoon",
      garlandColors: ["#1d4ed8", "#f8fafc", "#dc2626", "#facc15"],
      poleBanner: { bg: "#1e3a8a", accent: "#ef4444", fg: "#ffffff", top: "NEW YORK CITY", main: "BROADWAY LIVE", emblem: "star" },
      boothStyle: "modern_stage",
      boothRoofA: "#1d4ed8",
      boothRoofB: "#dc2626",
      monumentStyle: "led_totem",
      monumentTitle: "BROADWAY & CIVIC VOTE",
      monumentSub: "TIMES SQUARE LIVE • REGISTER TO VOTE • NBA",
      monumentBadge: "NYC DIGITAL",
      monumentColors: ["#dc2626", "#2563eb", "#facc15"],
      ads: [
        { kind: "festival", bg: "#0f172a", accent: "#facc15", fg: "#ffffff", tag: "BROADWAY • TONIGHT 8PM", headline: "HAMILTON & JAZZ LIVE", sub: "Times Square TKTS • Live Street Buskers", emblem: "music" },
        { kind: "civic", bg: "#1e3a8a", accent: "#ef4444", fg: "#ffffff", tag: "CIVIC CAMPAIGN • NYC", headline: "YOUR VOTE MATTERS!", sub: "Town Hall & Election Day — Make Your Voice Heard", emblem: "star" },
        { kind: "brand", bg: "#111827", accent: "#22d3ee", fg: "#ffffff", tag: "WALL ST • FINTECH", headline: "AI & FUTURE SUMMIT", sub: "Manhattan Convention Center • Keynotes Live", emblem: "bolt" }
      ]
    },
    US_SF: {
      key: "US_SF",
      festivalTitle: "BAY AREA AI SUMMIT & STREET FAIR",
      festivalSub: "OUTSIDE LANDS INDIE • FOOD TRUCKS & TECH",
      festivalBadge: "🇺🇸 BAY AREA FEST",
      garlandStyle: "edison_festoon",
      garlandColors: ["#f97316", "#38bdf8", "#facc15", "#10b981"],
      poleBanner: { bg: "#0f172a", accent: "#38bdf8", fg: "#ffffff", top: "SAN FRANCISCO", main: "AI & ARTS FEST", emblem: "bolt" },
      boothStyle: "modern_stage",
      boothRoofA: "#ea580c",
      boothRoofB: "#0f172a",
      monumentStyle: "led_totem",
      monumentTitle: "SILICON VALLEY LIVE",
      monumentSub: "AI DEVELOPER SUMMIT • OUTSIDE LANDS • VOTE",
      monumentBadge: "SF BAY LED",
      monumentColors: ["#0ea5e9", "#f97316", "#0f172a"],
      ads: [
        { kind: "brand", bg: "#0f172a", accent: "#10b981", fg: "#ffffff", tag: "HIGHWAY 101 • AI CAPITAL", headline: "AGI DEVELOPER SUMMIT", sub: "Moscone Center • Autonomous Mobility Expo", emblem: "bolt" },
        { kind: "festival", bg: "#7c2d12", accent: "#fde047", fg: "#ffffff", tag: "GOLDEN GATE PARK", headline: "OUTSIDE LANDS FEST", sub: "Indie Music, Craft Coffee & Bay Street Food", emblem: "music" },
        { kind: "civic", bg: "#1e3a8a", accent: "#ef4444", fg: "#ffffff", tag: "CALIFORNIA CIVIC ACTION", headline: "VOTE CLEAN ENERGY", sub: "Register Today • Green Transit Initiative", emblem: "star" }
      ]
    },
    US_SILICON_VALLEY: {
      key: "US_SILICON_VALLEY",
      festivalTitle: "SILICON VALLEY AI & GTC DEMO DAY",
      festivalSub: "PALO ALTO • SANTA CLARA • STANFORD TECH EXPO",
      festivalBadge: "🤖 SILICON VALLEY",
      garlandStyle: "edison_festoon",
      garlandColors: ["#10b981", "#38bdf8", "#facc15", "#ffffff"],
      poleBanner: { bg: "#0f172a", accent: "#10b981", fg: "#ffffff", top: "SILICON VALLEY", main: "AI DEMO DAY", emblem: "bolt" },
      boothStyle: "modern_stage",
      boothRoofA: "#0f172a",
      boothRoofB: "#10b981",
      monumentStyle: "led_totem",
      monumentTitle: "AI & GPU SUMMIT LIVE",
      monumentSub: "PALO ALTO • SAND HILL RD • EXASCALE COMPUTE",
      monumentBadge: "HWY 101 TECH",
      monumentColors: ["#10b981", "#38bdf8", "#0f172a"],
      ads: [
        { kind: "brand", bg: "#0f172a", accent: "#10b981", fg: "#ffffff", tag: "SANTA CLARA • KEYNOTE", headline: "GTC EXASCALE AI EXPO", sub: "Autonomous Robots, Neural Chips & Live Demos", emblem: "bolt" },
        { kind: "festival", bg: "#8c1515", accent: "#fde047", fg: "#ffffff", tag: "UNIVERSITY AVE • PALO ALTO", headline: "FOUNDERS DEMO DAY", sub: "Stanford Jazz, Pitch Stage & Artisan Coffee", emblem: "star" },
        { kind: "civic", bg: "#0c4a6e", accent: "#38bdf8", fg: "#ffffff", tag: "CALTRAIN ELECTRIFICATION", headline: "100% ELECTRIC RAIL", sub: "SF to San Jose Zero-Emission Express", emblem: "bolt" }
      ]
    },
    US_EAST_BAY: {
      key: "US_EAST_BAY",
      festivalTitle: "OAKLAND FIRST FRIDAYS & BERKELEY FEST",
      festivalSub: "EAST BAY • TELEGRAPH AVE & LAKE MERRITT LIVE",
      festivalBadge: "🇺🇸 EAST BAY LIVE",
      garlandStyle: "edison_festoon",
      garlandColors: ["#003262", "#fdb515", "#f97316", "#10b981"],
      poleBanner: { bg: "#003262", accent: "#fdb515", fg: "#ffffff", top: "EAST BAY", main: "FIRST FRIDAYS", emblem: "music" },
      boothStyle: "modern_stage",
      boothRoofA: "#003262",
      boothRoofB: "#fdb515",
      monumentStyle: "led_totem",
      monumentTitle: "OAKLAND & BERKELEY ARTS",
      monumentSub: "FIRST FRIDAYS • CAL BEARS • TELEGRAPH STREET FAIR",
      monumentBadge: "EAST BAY",
      monumentColors: ["#003262", "#fdb515", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#003262", accent: "#fdb515", fg: "#ffffff", tag: "TELEGRAPH AVE • OAKLAND", headline: "FIRST FRIDAYS ART WALK", sub: "Street Murals, Hip-Hop, Food Trucks & Makers", emblem: "music" },
        { kind: "civic", bg: "#14532d", accent: "#fde047", fg: "#ffffff", tag: "UC BERKELEY • SATHER GATE", headline: "FREE SPEECH & SCIENCE", sub: "Campus Lecture Series & Bay Area Climate Action", emblem: "star" }
      ]
    },
    US_COAST_TAHOE: {
      key: "US_COAST_TAHOE",
      festivalTitle: "PACIFIC SURF & SIERRA WINTERFEST",
      festivalSub: "MAVERICKS COAST & LAKE TAHOE ALPINE LIVE",
      festivalBadge: "🌊 CALIFORNIA LIVE",
      garlandStyle: "edison_festoon",
      garlandColors: ["#0284c7", "#facc15", "#f97316", "#f8fafc"],
      poleBanner: { bg: "#0369a1", accent: "#fde047", fg: "#ffffff", top: "CALIFORNIA", main: "COAST & TAHOE", emblem: "star" },
      boothStyle: "alpine_market",
      boothRoofA: "#0284c7",
      boothRoofB: "#fde047",
      monumentStyle: "euro_totem",
      monumentTitle: "CALIFORNIA OUTDOORS",
      monumentSub: "MAVERICKS SURF • TAHOE SKI • HIGHWAY 1",
      monumentBadge: "CA PARKS",
      monumentColors: ["#0284c7", "#fde047", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#0c4a6e", accent: "#fde047", fg: "#ffffff", tag: "HALF MOON BAY • LAKE TAHOE", headline: "MAVERICKS & SNOWFEST", sub: "Big Wave Surf Classic & Palisades Après-Ski", emblem: "music" },
        { kind: "civic", bg: "#14532d", accent: "#86efac", fg: "#ffffff", tag: "KEEP TAHOE BLUE", headline: "PROTECT COAST & SIERRA", sub: "Leave No Trace • Clean Ocean Initiative", emblem: "star" }
      ]
    },
    US_HONOLULU: {
      key: "US_HONOLULU",
      festivalTitle: "ALOHA FESTIVALS • WAIKIKI LUAU",
      festivalSub: "UKULELE & HULA SHOW • TROPICAL NIGHT MARKET",
      festivalBadge: "🌺 ALOHA FEST",
      garlandStyle: "tropical_lei",
      garlandColors: ["#ec4899", "#facc15", "#14b8a6", "#f97316"],
      poleBanner: { bg: "#0d9488", accent: "#facc15", fg: "#ffffff", top: "ALOHA HAWAII", main: "WAIKIKI LUAU", emblem: "star" },
      boothStyle: "tropical_tiki",
      boothRoofA: "#b45309",
      boothRoofB: "#fde047",
      monumentStyle: "euro_totem",
      monumentTitle: "ALOHA FESTIVALS",
      monumentSub: "WAIKIKI HULA • SURF OPEN • SUNSET LUAU",
      monumentBadge: "HONOLULU",
      monumentColors: ["#0d9488", "#ec4899", "#facc15"],
      ads: [
        { kind: "festival", bg: "#0f766e", accent: "#fde047", fg: "#ffffff", tag: "WAIKIKI BEACH • SUNSET", headline: "ALOHA LUAU & HULA", sub: "Live Ukulele, Torch Lighting & Poke Market", emblem: "music" },
        { kind: "brand", bg: "#0284c7", accent: "#fde047", fg: "#ffffff", tag: "NORTH SHORE • PRO TOUR", headline: "HAWAII SURF CLASSIC", sub: "Waikiki Surf Lessons & Reef Diving", emblem: "star" },
        { kind: "civic", bg: "#14532d", accent: "#86efac", fg: "#ffffff", tag: "MALAMA HAWAII", headline: "PROTECT OUR REEFS", sub: "Reef-Safe Sunscreen • Keep Aloha Alive", emblem: "star" }
      ]
    },

    // --- CANADA (CA — Toronto & Vancouver) ---
    CA_TORONTO: {
      key: "CA_TORONTO",
      festivalTitle: "TIFF TORONTO & CARIBANA PARADE",
      festivalSub: "TORONTO • FESTIVAL STREET, CN TOWER & JAZZ",
      festivalBadge: "🇨🇦 TORONTO TIFF",
      garlandStyle: "tri_bunting",
      garlandColors: ["#dc2626", "#f8fafc", "#dc2626"],
      poleBanner: { bg: "#dc2626", accent: "#ffffff", fg: "#ffffff", top: "TORONTO", main: "TIFF LIVE", emblem: "star" },
      boothStyle: "modern_stage",
      boothRoofA: "#dc2626",
      boothRoofB: "#f8fafc",
      monumentStyle: "led_totem",
      monumentTitle: "TIFF & CARIBANA LIVE",
      monumentSub: "KING ST FILM GALA • RAPTORS & LEAFS • LAKE ONTARIO",
      monumentBadge: "TORONTO ON",
      monumentColors: ["#dc2626", "#f8fafc", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#111827", accent: "#facc15", fg: "#ffffff", tag: "KING ST WEST • WORLD CINEMA", headline: "TORONTO FILM FEST TIFF", sub: "Red Carpet Premieres • Live Festival Street", emblem: "star" },
        { kind: "festival", bg: "#b91c1c", accent: "#fde047", fg: "#ffffff", tag: "LAKESHORE • TORONTO", headline: "CARIBANA & CANADA DAY", sub: "Steel Pan Parade, Distillery Market & Fireworks", emblem: "music" },
        { kind: "civic", bg: "#0c4a6e", accent: "#38bdf8", fg: "#ffffff", tag: "TTC • METROLINX", headline: "ELECTRIC STREETCAR", sub: "Ride Green Across Downtown Toronto", emblem: "bolt" }
      ]
    },
    CA_VANCOUVER: {
      key: "CA_VANCOUVER",
      festivalTitle: "CELEBRATION OF LIGHT & VAN JAZZ",
      festivalSub: "VANCOUVER • STANLEY PARK & PACIFIC NIGHT MARKET",
      festivalBadge: "🇨🇦 VANCOUVER",
      garlandStyle: "tri_bunting",
      garlandColors: ["#0d9488", "#f8fafc", "#dc2626", "#38bdf8"],
      poleBanner: { bg: "#0f766e", accent: "#f8fafc", fg: "#ffffff", top: "VANCOUVER", main: "PACIFIC FEST", emblem: "music" },
      boothStyle: "alpine_market",
      boothRoofA: "#0f766e",
      boothRoofB: "#f8fafc",
      monumentStyle: "euro_totem",
      monumentTitle: "VANCOUVER HARBOUR FEST",
      monumentSub: "CELEBRATION OF LIGHT • INT'L JAZZ • SEA-TO-SKY",
      monumentBadge: "VANCOUVER BC",
      monumentColors: ["#0f766e", "#38bdf8", "#f8fafc"],
      ads: [
        { kind: "festival", bg: "#0f766e", accent: "#fde047", fg: "#ffffff", tag: "ENGLISH BAY • SUMMER", headline: "CELEBRATION OF LIGHT", sub: "World Fireworks, Waterfront Jazz & Night Eats", emblem: "music" },
        { kind: "brand", bg: "#14532d", accent: "#86efac", fg: "#ffffff", tag: "STANLEY PARK • WHISTLER", headline: "SUPER NATURAL BC", sub: "Seawall Cycling, Orca Watching & Craft Coffee", emblem: "star" },
        { kind: "civic", bg: "#0369a1", accent: "#f8fafc", fg: "#ffffff", tag: "TRANSLINK • SKYTRAIN", headline: "GREENEST CITY", sub: "Zero-Emission SeaBus & Electric SkyTrain", emblem: "bolt" }
      ]
    },

    // --- AUSTRALIA (AU) & NEW ZEALAND (NZ) ---
    AU: {
      key: "AU",
      festivalTitle: "VIVID SYDNEY • LIGHT, MUSIC & IDEAS",
      festivalSub: "HARBOUR LIGHT PROJECTIONS & LIVE INDIE STAGE",
      festivalBadge: "🇦🇺 VIVID SYDNEY",
      garlandStyle: "kr_lotus",
      garlandColors: ["#06b6d4", "#ec4899", "#facc15", "#8b5cf6"],
      poleBanner: { bg: "#1e1b4b", accent: "#22d3ee", fg: "#ffffff", top: "SYDNEY", main: "VIVID LIGHTS", emblem: "star" },
      boothStyle: "modern_stage",
      boothRoofA: "#0284c7",
      boothRoofB: "#ec4899",
      monumentStyle: "led_totem",
      monumentTitle: "VIVID SYDNEY LIVE",
      monumentSub: "OPERA HOUSE LIGHTS • HARBOUR BUSKERS • SURF",
      monumentBadge: "VIVID 2026",
      monumentColors: ["#06b6d4", "#ec4899", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#1e1b4b", accent: "#22d3ee", fg: "#ffffff", tag: "SYDNEY HARBOUR • NIGHTLY", headline: "VIVID SYDNEY LIGHTS", sub: "3D Opera Projections, Music & Night Eats", emblem: "music" },
        { kind: "brand", bg: "#0369a1", accent: "#fde047", fg: "#ffffff", tag: "BONDI & MANLY", headline: "AUSSIE SURF & DIVE", sub: "Pacific Ferry • Flat White & Beach Market", emblem: "star" },
        { kind: "civic", bg: "#14532d", accent: "#facc15", fg: "#ffffff", tag: "CITY OF SYDNEY", headline: "HARBOUR GREEN WALK", sub: "Circular Quay to Barangaroo Promenade", emblem: "bolt" }
      ]
    },
    NZ: {
      key: "NZ",
      festivalTitle: "MATARIKI & PASIFIKA HARBOUR FEST",
      festivalSub: "AUCKLAND • MAORI KAPA HAKA & NIGHT MARKET",
      festivalBadge: "🇳🇿 MATARIKI",
      garlandStyle: "tropical_lei",
      garlandColors: ["#0ea5e9", "#f8fafc", "#10b981", "#facc15"],
      poleBanner: { bg: "#0f172a", accent: "#38bdf8", fg: "#ffffff", top: "AOTEAROA", main: "MATARIKI", emblem: "star" },
      boothStyle: "modern_stage",
      boothRoofA: "#0f172a",
      boothRoofB: "#38bdf8",
      monumentStyle: "euro_totem",
      monumentTitle: "MATARIKI FESTIVAL",
      monumentSub: "KAPA HAKA • SAILING CITY • LIVE MUSIC",
      monumentBadge: "AUCKLAND",
      monumentColors: ["#0f172a", "#38bdf8", "#f8fafc"],
      ads: [
        { kind: "festival", bg: "#0f172a", accent: "#38bdf8", fg: "#ffffff", tag: "AOTEAROA NEW YEAR", headline: "MATARIKI STAR FEST", sub: "Kapa Haka, Harbour Lights & Street Kai", emblem: "star" },
        { kind: "brand", bg: "#14532d", accent: "#f8fafc", fg: "#ffffff", tag: "CITY OF SAILS", headline: "HAURAKI GULF REGATTA", sub: "America's Cup Fan Zone & Waterfront Live", emblem: "music" }
      ]
    },

    // --- UAE / DUBAI (AE) ---
    AE: {
      key: "AE",
      festivalTitle: "DUBAI SHOPPING FEST & GLOBAL VILLAGE",
      festivalSub: "GOLD SOUK LANTERNS • DRONE LIGHT SHOW",
      festivalBadge: "🇦🇪 DUBAI FEST",
      garlandStyle: "edison_festoon",
      garlandColors: ["#facc15", "#f8fafc", "#16a34a", "#dc2626"],
      poleBanner: { bg: "#0f172a", accent: "#eab308", fg: "#fef08a", top: "DUBAI", main: "DSF FESTIVAL", emblem: "crown" },
      boothStyle: "modern_stage",
      boothRoofA: "#0f172a",
      boothRoofB: "#eab308",
      monumentStyle: "led_totem",
      monumentTitle: "DUBAI SHOPPING FEST",
      monumentSub: "BURJ LASER SHOW • GLOBAL VILLAGE • FUTURE EXPO",
      monumentBadge: "VISIT DUBAI",
      monumentColors: ["#eab308", "#0f172a", "#38bdf8"],
      ads: [
        { kind: "festival", bg: "#18181b", accent: "#eab308", fg: "#fef08a", tag: "DOWNTOWN DUBAI • NIGHTLY", headline: "DUBAI SHOPPING FEST", sub: "Drone Show, Luxury Raffles & Oud Music", emblem: "crown" },
        { kind: "brand", bg: "#0c4a6e", accent: "#38bdf8", fg: "#ffffff", tag: "MUSEUM OF THE FUTURE", headline: "FUTURE AI EXPO DUBAI", sub: "Autonomous Sky-Taxis & Smart City 2030", emblem: "bolt" }
      ]
    },

    // --- SINGAPORE (SG) ---
    SG: {
      key: "SG",
      festivalTitle: "CHINGAY PARADE & F1 NIGHT FEST",
      festivalSub: "MARINA BAY • HAWKER FEAST & ORCHID LIGHTS",
      festivalBadge: "🇸🇬 CHINGAY FEST",
      garlandStyle: "cn_lanterns",
      garlandColors: ["#dc2626", "#f8fafc", "#facc15", "#ec4899"],
      poleBanner: { bg: "#dc2626", accent: "#ffffff", fg: "#ffffff", top: "SINGAPORE", main: "CHINGAY & F1", emblem: "star" },
      boothStyle: "cn_temple_fair",
      boothRoofA: "#dc2626",
      boothRoofB: "#f8fafc",
      monumentStyle: "led_totem",
      monumentTitle: "SINGAPORE NIGHT FEST",
      monumentSub: "MARINA BAY F1 • CHINGAY PARADE • GARDEN CITY",
      monumentBadge: "PASSION MADE",
      monumentColors: ["#dc2626", "#f8fafc", "#facc15"],
      ads: [
        { kind: "festival", bg: "#991b1b", accent: "#fde047", fg: "#ffffff", tag: "MARINA BAY CIRCUIT", headline: "SG NIGHT RACE & CHINGAY", sub: "Street Floats, Satay Hawkers & Laser Show", emblem: "music" },
        { kind: "civic", bg: "#14532d", accent: "#86efac", fg: "#ffffff", tag: "CITY IN NATURE • SG", headline: "GREEN PLAN 2030", sub: "Keep Singapore Clean, Green & Connected", emblem: "star" }
      ]
    },

    // --- NETHERLANDS (NL) ---
    NL: {
      key: "NL",
      festivalTitle: "KONINGSDAG • KING'S DAY ORANJE",
      festivalSub: "AMSTERDAM CANAL PARTY • VRIJMARKT & DJ",
      festivalBadge: "🇳🇱 ORANJE FEST",
      garlandStyle: "tri_bunting",
      garlandColors: ["#f97316", "#f97316", "#f8fafc", "#1d4ed8"],
      poleBanner: { bg: "#ea580c", accent: "#ffffff", fg: "#ffffff", top: "AMSTERDAM", main: "KONINGSDAG", emblem: "crown" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#f97316",
      boothRoofB: "#f8fafc",
      monumentStyle: "euro_totem",
      monumentTitle: "KONINGSDAG ORANJE",
      monumentSub: "AMSTERDAM DANCE EVENT • TULIP FESTIVAL",
      monumentBadge: "I AMSTERDAM",
      monumentColors: ["#f97316", "#1d4ed8", "#f8fafc"],
      ads: [
        { kind: "festival", bg: "#ea580c", accent: "#fef08a", fg: "#ffffff", tag: "27 APRIL • AMSTERDAM", headline: "KONINGSDAG ORANJE", sub: "Vrijmarkt, Canal Boats & Live Dutch DJs", emblem: "crown" },
        { kind: "civic", bg: "#1e3a8a", accent: "#f97316", fg: "#ffffff", tag: "FIETSSTAD AMSTERDAM", headline: "RIJKSMUSEUM EXPO", sub: "Rembrandt & Vermeer • Cycling Capital", emblem: "star" }
      ]
    },

    // --- IRELAND (IE) ---
    IE: {
      key: "IE",
      festivalTitle: "ST. PATRICK'S FESTIVAL • DUBLIN",
      festivalSub: "TEMPLE BAR TRAD FOLK • EMERALD PARADE",
      festivalBadge: "🇮🇪 ST. PATRICK'S",
      garlandStyle: "tri_bunting",
      garlandColors: ["#16a34a", "#f8fafc", "#f97316"],
      poleBanner: { bg: "#15803d", accent: "#facc15", fg: "#ffffff", top: "DUBLIN", main: "ST. PATRICK'S", emblem: "music" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#15803d",
      boothRoofB: "#f8fafc",
      monumentStyle: "euro_totem",
      monumentTitle: "ST. PATRICK'S FEST",
      monumentSub: "TEMPLE BAR LIVE • CEILI DANCE • DUBLIN",
      monumentBadge: "ÉIRE CULTURE",
      monumentColors: ["#16a34a", "#f8fafc", "#f97316"],
      ads: [
        { kind: "festival", bg: "#14532d", accent: "#facc15", fg: "#ffffff", tag: "MARCH 17 • DUBLIN", headline: "ST. PATRICK'S PARADE", sub: "Live Fiddle, Street Theatre & Green Lights", emblem: "music" },
        { kind: "civic", bg: "#15803d", accent: "#f8fafc", fg: "#ffffff", tag: "DUBLIN CITY CULTURE", headline: "BLOOMSDAY & ARTS", sub: "James Joyce Trail • Trinity College", emblem: "star" }
      ]
    },

    // --- PORTUGAL (PT) ---
    PT: {
      key: "PT",
      festivalTitle: "FESTAS DE LISBOA • SANTOS POPULARES",
      festivalSub: "FADO AO VIVO • SARDINHAS & ARRAIAL",
      festivalBadge: "🇵🇹 FESTAS LISBOA",
      garlandStyle: "tri_bunting",
      garlandColors: ["#16a34a", "#dc2626", "#facc15", "#0ea5e9"],
      poleBanner: { bg: "#15803d", accent: "#dc2626", fg: "#ffffff", top: "LISBOA", main: "SANTOS POP.", emblem: "music" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#dc2626",
      boothRoofB: "#facc15",
      monumentStyle: "euro_totem",
      monumentTitle: "FESTAS DE LISBOA",
      monumentSub: "NOITE DE SANTO ANTÓNIO • FADO • AZULEJOS",
      monumentBadge: "LISBOA VIVA",
      monumentColors: ["#16a34a", "#dc2626", "#facc15"],
      ads: [
        { kind: "festival", bg: "#b91c1c", accent: "#facc15", fg: "#ffffff", tag: "JUNHO • ALFAMA & BAIXA", headline: "FESTAS DE LISBOA", sub: "Marchas Populares, Fado & Pastéis de Nata", emblem: "music" },
        { kind: "civic", bg: "#15803d", accent: "#fde047", fg: "#ffffff", tag: "CULTURA PORTUGAL", headline: "ELÉTRICO 28 • PATRIMÓNIO", sub: "Descubra os Miradouros de Lisboa", emblem: "star" }
      ]
    },

    // --- AUSTRIA (AT) ---
    AT: {
      key: "AT",
      festivalTitle: "WIENER OPERNBALL & DONAUINSELFEST",
      festivalSub: "VIENNA WALTZ • PHILHARMONIKER & SACHERTORTE",
      festivalBadge: "🇦🇹 WIEN KLASSIK",
      garlandStyle: "edison_festoon",
      garlandColors: ["#dc2626", "#f8fafc", "#eab308"],
      poleBanner: { bg: "#991b1b", accent: "#facc15", fg: "#ffffff", top: "WIEN", main: "OPER & BALL", emblem: "music" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#991b1b",
      boothRoofB: "#f8fafc",
      monumentStyle: "euro_totem",
      monumentTitle: "WIENER STAATSOPER",
      monumentSub: "MOZART & STRAUSS • DONAUINSELFEST • KAFFEEHAUS",
      monumentBadge: "STADT WIEN",
      monumentColors: ["#dc2626", "#f8fafc", "#eab308"],
      ads: [
        { kind: "festival", bg: "#7f1d1d", accent: "#fde047", fg: "#ffffff", tag: "MUSIKVEREIN • WIEN", headline: "WIENER PHILHARMONIKER", sub: "Sommernachtskonzert & Open-Air Walzer", emblem: "music" },
        { kind: "civic", bg: "#1e293b", accent: "#f8fafc", fg: "#ffffff", tag: "WIENER LINIEN", headline: "JAHRESKARTE 365 €", sub: "Klimafreundlich durch ganz Wien", emblem: "clock" }
      ]
    },

    // --- BELGIUM (BE) & LUXEMBOURG (LU) ---
    BE: {
      key: "BE",
      festivalTitle: "BRUSSELS FLOWER CARPET & TOMORROWLAND",
      festivalSub: "GRAND-PLACE • WAFFLES, JAZZ & COMIC ARTS",
      festivalBadge: "🇧🇪 BRUSSELS FEST",
      garlandStyle: "tri_bunting",
      garlandColors: ["#111827", "#facc15", "#dc2626"],
      poleBanner: { bg: "#111827", accent: "#facc15", fg: "#ffffff", top: "BRUXELLES", main: "FLOWER FEST", emblem: "star" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#dc2626",
      boothRoofB: "#facc15",
      monumentStyle: "euro_totem",
      monumentTitle: "GRAND-PLACE FESTIVAL",
      monumentSub: "FLOWER CARPET • BANDE DESSINÉE • EU QUARTER",
      monumentBadge: "BRUSSELS",
      monumentColors: ["#111827", "#facc15", "#dc2626"],
      ads: [
        { kind: "festival", bg: "#1e1b4b", accent: "#facc15", fg: "#ffffff", tag: "GRAND-PLACE • BRUXELLES", headline: "TAPIS DE FLEURS", sub: "Jazz Marathon, Comic Art & Belgian Waffles", emblem: "music" },
        { kind: "civic", bg: "#1e3a8a", accent: "#facc15", fg: "#ffffff", tag: "EUROPEAN QUARTER", headline: "OPEN EUROPE DAY", sub: "Unity in Diversity • Concerts & Expo", emblem: "star" }
      ]
    },
    LU: {
      key: "LU",
      festivalTitle: "SCHUEBERFOUER & NATIONALFEIERDAG",
      festivalSub: "LUXEMBOURG • FREE PUBLIC TRANSIT CELEBRATION",
      festivalBadge: "🇱🇺 SCHUEBERFOUER",
      garlandStyle: "tri_bunting",
      garlandColors: ["#dc2626", "#f8fafc", "#38bdf8"],
      poleBanner: { bg: "#0284c7", accent: "#dc2626", fg: "#ffffff", top: "LËTZEBUERG", main: "SCHUEBERFOUER", emblem: "crown" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#0284c7",
      boothRoofB: "#f8fafc",
      monumentStyle: "euro_totem",
      monumentTitle: "SCHUEBERFOUER",
      monumentSub: "FREE NATIONWIDE TRANSIT • PHILHARMONIE",
      monumentBadge: "LUXEMBOURG",
      monumentColors: ["#dc2626", "#f8fafc", "#38bdf8"],
      ads: [
        { kind: "festival", bg: "#0369a1", accent: "#fde047", fg: "#ffffff", tag: "GLACIS • LUXEMBOURG", headline: "SCHUEBERFOUER", sub: "Since 1340 • Fairground Lights & Concerts", emblem: "music" },
        { kind: "civic", bg: "#1e3a8a", accent: "#38bdf8", fg: "#ffffff", tag: "MOBILITÉIT.LU", headline: "100% FREE TRANSIT", sub: "All Trams, Trains & Buses Free Nationwide!", emblem: "bolt" }
      ]
    },

    // --- NORDICS (SE, NO, DK, FI, IS) ---
    SE: {
      key: "SE",
      festivalTitle: "MIDSOMMAR & STOCKHOLM KULTURFESTIVAL",
      festivalSub: "SCANDI INDIE • MAYPOLE & FIKA PAVILION",
      festivalBadge: "🇸🇪 MIDSOMMAR",
      garlandStyle: "tri_bunting",
      garlandColors: ["#0284c7", "#facc15", "#0284c7", "#facc15"],
      poleBanner: { bg: "#0369a1", accent: "#facc15", fg: "#ffffff", top: "STOCKHOLM", main: "MIDSOMMAR", emblem: "crown" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#0284c7",
      boothRoofB: "#facc15",
      monumentStyle: "euro_totem",
      monumentTitle: "KULTURFESTIVALEN",
      monumentSub: "NOBEL WEEK LIGHTS • MIDSOMMAR • DESIGN",
      monumentBadge: "STOCKHOLM",
      monumentColors: ["#0284c7", "#facc15", "#f8fafc"],
      ads: [
        { kind: "festival", bg: "#0369a1", accent: "#fde047", fg: "#ffffff", tag: "GAMLA STAN • SUMMER", headline: "MIDSOMMAR & KULTUR", sub: "Live Scandi Pop, Flower Crowns & Kanelbullar", emblem: "music" },
        { kind: "civic", bg: "#0f172a", accent: "#facc15", fg: "#ffffff", tag: "NOBEL WEEK LIGHTS", headline: "SCIENCE & DESIGN", sub: "Free Light Installations Across Stockholm", emblem: "star" }
      ]
    },
    NO: {
      key: "NO",
      festivalTitle: "17. MAI SYTTENDE MAI & ØYAFESTIVALEN",
      festivalSub: "OSLO • FJORD JAZZ & CONSTITUTION PARADE",
      festivalBadge: "🇳🇴 17. MAI FEST",
      garlandStyle: "tri_bunting",
      garlandColors: ["#dc2626", "#f8fafc", "#1d4ed8"],
      poleBanner: { bg: "#b91c1c", accent: "#1d4ed8", fg: "#ffffff", top: "OSLO", main: "17. MAI FEST", emblem: "crown" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#dc2626",
      boothRoofB: "#1d4ed8",
      monumentStyle: "euro_totem",
      monumentTitle: "OSLO FJORD KULTUR",
      monumentSub: "17. MAI PARADE • MUNCH MUSEUM • ØYA LIVE",
      monumentBadge: "OSLO LIVE",
      monumentColors: ["#dc2626", "#f8fafc", "#1d4ed8"],
      ads: [
        { kind: "festival", bg: "#b91c1c", accent: "#f8fafc", fg: "#ffffff", tag: "KARL JOHANS GATE", headline: "HIPP HIPP HURRA! 17. MAI", sub: "Marching Bands, Fjord Jazz & Waffles", emblem: "music" },
        { kind: "civic", bg: "#0f766e", accent: "#86efac", fg: "#ffffff", tag: "GREEN CAPITAL • OSLO", headline: "100% ELECTRIC CITY", sub: "Zero-Emission Ferries & Streetcars", emblem: "bolt" }
      ]
    },
    DK: {
      key: "DK",
      festivalTitle: "COPENHAGEN JAZZ FEST & TIVOLI LIGHTS",
      festivalSub: "NYHAVN LIVE • HYGGE & NORDIC DESIGN",
      festivalBadge: "🇩🇰 CPH JAZZ",
      garlandStyle: "tri_bunting",
      garlandColors: ["#dc2626", "#f8fafc", "#dc2626"],
      poleBanner: { bg: "#dc2626", accent: "#ffffff", fg: "#ffffff", top: "KØBENHAVN", main: "JAZZ FESTIVAL", emblem: "music" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#dc2626",
      boothRoofB: "#f8fafc",
      monumentStyle: "euro_totem",
      monumentTitle: "CPH JAZZ & DESIGN",
      monumentSub: "TIVOLI GARDENS • NYHAVN • 3DAYSOFDESIGN",
      monumentBadge: "KØBENHAVN",
      monumentColors: ["#dc2626", "#f8fafc", "#0f172a"],
      ads: [
        { kind: "festival", bg: "#991b1b", accent: "#fef08a", fg: "#ffffff", tag: "JULY • 1,200 CONCERTS", headline: "COPENHAGEN JAZZ FEST", sub: "Nyhavn Waterfront Stages & Street Hygge", emblem: "music" },
        { kind: "civic", bg: "#1e3a8a", accent: "#38bdf8", fg: "#ffffff", tag: "CITY OF CYCLISTS", headline: "GREEN COPENHAGEN", sub: "Bikes Outnumber Cars • Clean Harbour Swim", emblem: "bolt" }
      ]
    },
    FI: {
      key: "FI",
      festivalTitle: "LUX HELSINKI & FLOW MUSIC FESTIVAL",
      festivalSub: "NORDIC LIGHT ART • SAUNA & DESIGN MARKET",
      festivalBadge: "🇫🇮 LUX HELSINKI",
      garlandStyle: "edison_festoon",
      garlandColors: ["#1d4ed8", "#f8fafc", "#38bdf8"],
      poleBanner: { bg: "#1d4ed8", accent: "#ffffff", fg: "#ffffff", top: "HELSINKI", main: "LUX & FLOW", emblem: "star" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#1d4ed8",
      boothRoofB: "#f8fafc",
      monumentStyle: "euro_totem",
      monumentTitle: "HELSINKI DESIGN",
      monumentSub: "LUX LIGHT ART • FLOW FESTIVAL • JUHANNUS",
      monumentBadge: "HELSINKI",
      monumentColors: ["#1d4ed8", "#f8fafc", "#38bdf8"],
      ads: [
        { kind: "festival", bg: "#1e3a8a", accent: "#38bdf8", fg: "#ffffff", tag: "SENATE SQUARE • LIGHT ART", headline: "LUX HELSINKI & FLOW", sub: "Nordic Light Projections & Indie Live", emblem: "music" },
        { kind: "civic", bg: "#0f172a", accent: "#38bdf8", fg: "#ffffff", tag: "HELSINKI DESIGN DISTRICT", headline: "NORDIC ARCHITECTURE", sub: "Oodi Library & Harbour Sauna Culture", emblem: "star" }
      ]
    },
    IS: {
      key: "IS",
      festivalTitle: "ICELAND AIRWAVES & MENNINGARNÓTT",
      festivalSub: "REYKJAVÍK • AURORA INDIE & GEOTHERMAL ARTS",
      festivalBadge: "🇮🇸 AIRWAVES",
      garlandStyle: "edison_festoon",
      garlandColors: ["#1d4ed8", "#f8fafc", "#dc2626", "#22d3ee"],
      poleBanner: { bg: "#1e3a8a", accent: "#38bdf8", fg: "#ffffff", top: "REYKJAVÍK", main: "AIRWAVES", emblem: "music" },
      boothStyle: "euro_kiosk",
      boothRoofA: "#1d4ed8",
      boothRoofB: "#38bdf8",
      monumentStyle: "euro_totem",
      monumentTitle: "ICELAND AIRWAVES",
      monumentSub: "CULTURE NIGHT • HARPA HALL • AURORA SEASON",
      monumentBadge: "REYKJAVÍK",
      monumentColors: ["#1d4ed8", "#dc2626", "#22d3ee"],
      ads: [
        { kind: "festival", bg: "#0f172a", accent: "#22d3ee", fg: "#ffffff", tag: "LAUGAVEGUR • LIVE INDIE", headline: "ICELAND AIRWAVES", sub: "Downtown Record Shops, Harpa & Aurora Nights", emblem: "music" },
        { kind: "civic", bg: "#1e3a8a", accent: "#86efac", fg: "#ffffff", tag: "100% RENEWABLE ISLAND", headline: "GEOTHERMAL POWER", sub: "Clean Volcanic Energy & Pure Glacial Water", emblem: "bolt" }
      ]
    }
  };

  function resolveCultureProfile(zone, dist, regionId) {
    const ctry = String((zone && zone.country) || "CH").toUpperCase();
    const zid = zone ? zone.id : -1;
    const zName = String((zone && (zone.city || zone.shortName || zone.name)) || "").toUpperCase();
    const subId = String((dist && dist.subDistrict && dist.subDistrict.id) || "").toLowerCase();

    if (ctry === "CH") {
      if ([0, 1, 2, 3, 4, 5, 18, 19, 20, 28, 29, 30, 31, 32, 33, 40, 41, 42, 43, 44, 66, 141, 147, 148].includes(zid) || /ZÜRICH|ZURICH|KLOTEN/.test(zName)) {
        return CULTURE_PROFILES.CH_ZURICH;
      }
      if ([13, 14, 15, 107].includes(zid) || /GENEV|GENÈV|GENF/.test(zName)) return CULTURE_PROFILES.CH_GENEVA;
      if ([10, 11, 12, 49, 98, 99].includes(zid) || /BASEL|LIESTAL|AUGST/.test(zName)) return CULTURE_PROFILES.CH_BASEL;
      if ([45, 76, 77, 140].includes(zid) || /BERN|THUN/.test(zName)) return CULTURE_PROFILES.CH_BERN;
      if ([6, 7, 55, 56, 57, 58, 73, 74, 75, 91, 92, 93, 94].includes(zid) || /LUZERN|LUCERNE|SCHWYZ|ALTDORF|STANS|SARNEN|ENGELBERG|FLÜELEN|BECKENRIED/.test(zName)) {
        return CULTURE_PROFILES.CH_LUZERN;
      }
      if ([16, 17, 81, 105].includes(zid) || /LUGANO|LOCARNO|BELLINZONA|TICINO/.test(zName)) return CULTURE_PROFILES.CH_TICINO;
      if ([52, 79, 106].includes(zid) || /LAUSANNE|MONTREUX|OUCHY/.test(zName)) return CULTURE_PROFILES.CH_VAUD;
      if ([8, 9, 34, 65, 68, 69, 70, 72, 78, 80, 85, 95, 101, 102, 109, 110].includes(zid) || /ZERMATT|MORITZ|DAVOS|INTERLAKEN|CHUR|ANDERMATT|BRIG|MAIENFELD|MEIRINGEN|ALPS/.test(zName)) {
        return CULTURE_PROFILES.CH_ALPS;
      }
      if ([59, 60, 61, 62, 63, 64, 82, 83, 87, 88, 100, 103].includes(zid) || /ST\. GALLEN|APPENZELL|HERISAU|FRAUENFELD|SCHAFFHAUSEN|RORSCHACH|RAPPERSWIL|GLARUS|KREUZLINGEN|STEIN AM RHEIN/.test(zName)) {
        return CULTURE_PROFILES.CH_EAST;
      }
      return CULTURE_PROFILES.CH_DEFAULT;
    }
    if (ctry === "HK" || zid === 125) return CULTURE_PROFILES.HK;
    if (ctry === "CN") {
      if (zid === 124 || zid === 153 || /BEIJING|PEKING/.test(zName)) return CULTURE_PROFILES.CN_BEIJING;
      if (/ningbo|tianyi|dongqian/.test(subId) || /NINGBO/.test(zName)) return CULTURE_PROFILES.CN_NINGBO;
      if (/hangzhou|west_lake|xihu|qiantang/.test(subId) || /HANGZHOU/.test(zName)) return CULTURE_PROFILES.CN_HANGZHOU;
      return CULTURE_PROFILES.CN_SHANGHAI;
    }
    if (ctry === "JP") {
      if (zid === 156 || /KYOTO/.test(zName)) return CULTURE_PROFILES.JP_KYOTO;
      if (zid === 155 || /OSAKA/.test(zName)) return CULTURE_PROFILES.JP_OSAKA;
      return CULTURE_PROFILES.JP_TOKYO;
    }
    if (ctry === "KR") {
      if (zid === 157 || /BUSAN/.test(zName)) return CULTURE_PROFILES.KR_BUSAN;
      return CULTURE_PROFILES.KR_SEOUL;
    }
    if (ctry === "DE") {
      if (zid === 35 || /MUNICH|MÜNCHEN/.test(zName)) return CULTURE_PROFILES.DE_MUNICH;
      if (zid === 154 || /FRANKFURT/.test(zName)) return CULTURE_PROFILES.DE_FRANKFURT;
      return CULTURE_PROFILES.DE_BERLIN;
    }
    if (ctry === "IT") {
      if (zid === 112 || /MILAN|MILANO/.test(zName)) return CULTURE_PROFILES.IT_MILAN;
      return CULTURE_PROFILES.IT_ROME;
    }
    if (ctry === "ES") {
      if (zid === 114 || /MADRID/.test(zName)) return CULTURE_PROFILES.ES_MADRID;
      return CULTURE_PROFILES.ES_BARCELONA;
    }
    if (ctry === "CA") {
      if (zid === 38 || /VANCOUVER/.test(zName)) return CULTURE_PROFILES.CA_VANCOUVER;
      return CULTURE_PROFILES.CA_TORONTO;
    }
    if (ctry === "US") {
      if (zid === 158 || /HONOLULU|WAIKIKI|HAWAII/.test(zName)) return CULTURE_PROFILES.US_HONOLULU;
      if ([135, 136, 137, 138, 139, 146, 149].includes(zid) || /PALO ALTO|STANFORD|SANTA CLARA|MENLO|CUPERTINO|MOUNTAIN VIEW|SAN JOSE|TESLA/.test(zName)) {
        return CULTURE_PROFILES.US_SILICON_VALLEY;
      }
      if ([150, 151, 152].includes(zid) || /BERKELEY|OAKLAND|EAST BAY/.test(zName)) return CULTURE_PROFILES.US_EAST_BAY;
      if ([142, 143, 144, 145].includes(zid) || /HALF MOON|TAHOE|MISSION PEAK|MAVERICKS/.test(zName)) return CULTURE_PROFILES.US_COAST_TAHOE;
      if (regionId === "bay_area" || [22, 23, 132, 133, 134].includes(zid) || /SAN FRANCISCO|SOMA|PRESIDIO|SFO/.test(zName)) return CULTURE_PROFILES.US_SF;
      return CULTURE_PROFILES.US_NYC;
    }
    return CULTURE_PROFILES[ctry] || CULTURE_PROFILES.CH_DEFAULT;
  }

  // =========================================================================
  // 2. HIGH-RES PROCEDURAL CANVAS TEXTURE GENERATORS (STRICTLY CACHED!)
  // =========================================================================
  function drawEmblem(g, type, cx, cy, r, fg, accent) {
    g.save();
    g.translate(cx, cy);
    if (type === "swiss_cross") {
      g.fillStyle = "#dc2626";
      g.fillRect(-r, -r, r * 2, r * 2);
      g.strokeStyle = "#ffffff";
      g.lineWidth = Math.max(2, r * 0.14);
      g.strokeRect(-r, -r, r * 2, r * 2);
      g.fillStyle = "#ffffff";
      g.fillRect(-r * 0.22, -r * 0.64, r * 0.44, r * 1.28);
      g.fillRect(-r * 0.64, -r * 0.22, r * 1.28, r * 0.44);
    } else if (type === "cn_star") {
      g.fillStyle = accent || "#facc15";
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r * 0.92 : r * 0.4;
        const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
        if (i === 0) g.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      g.closePath();
      g.fill();
    } else if (type === "jp_sun") {
      g.fillStyle = "#ffffff";
      g.beginPath(); g.arc(0, 0, r * 0.92, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#dc2626";
      g.beginPath(); g.arc(0, 0, r * 0.56, 0, Math.PI * 2); g.fill();
    } else if (type === "lantern") {
      g.fillStyle = "#ef4444";
      g.beginPath(); g.ellipse(0, 0, r * 0.82, r * 0.66, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#facc15"; g.lineWidth = Math.max(2, r * 0.12);
      g.stroke();
      g.fillStyle = "#facc15";
      g.fillRect(-r * 0.36, -r * 0.82, r * 0.72, r * 0.24);
      g.fillRect(-r * 0.36, r * 0.58, r * 0.72, r * 0.24);
    } else if (type === "music") {
      g.strokeStyle = accent || "#fde047";
      g.fillStyle = accent || "#fde047";
      g.lineWidth = Math.max(3, r * 0.22);
      g.beginPath(); g.moveTo(-r * 0.3, r * 0.45); g.lineTo(-r * 0.3, -r * 0.55); g.lineTo(r * 0.52, -r * 0.75); g.lineTo(r * 0.52, r * 0.28); g.stroke();
      g.beginPath(); g.ellipse(-r * 0.48, r * 0.48, r * 0.28, r * 0.2, -0.3, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(r * 0.34, r * 0.3, r * 0.28, r * 0.2, -0.3, 0, Math.PI * 2); g.fill();
    } else if (type === "crown") {
      g.fillStyle = accent || "#facc15";
      g.beginPath();
      g.moveTo(-r * 0.8, r * 0.55);
      g.lineTo(-r * 0.85, -r * 0.35);
      g.lineTo(-r * 0.3, r * 0.05);
      g.lineTo(0, -r * 0.72);
      g.lineTo(r * 0.3, r * 0.05);
      g.lineTo(r * 0.85, -r * 0.35);
      g.lineTo(r * 0.8, r * 0.55);
      g.closePath();
      g.fill();
    } else if (type === "clock") {
      g.fillStyle = "#ffffff";
      g.beginPath(); g.arc(0, 0, r * 0.88, 0, Math.PI * 2); g.fill();
      g.strokeStyle = "#111827"; g.lineWidth = Math.max(2, r * 0.14); g.stroke();
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r * 0.55); g.moveTo(0, 0); g.lineTo(r * 0.45, 0); g.stroke();
      g.fillStyle = "#dc2626"; g.beginPath(); g.arc(0, r * 0.25, r * 0.16, 0, Math.PI * 2); g.fill();
    } else if (type === "bolt") {
      g.fillStyle = accent || "#38bdf8";
      g.beginPath();
      g.moveTo(r * 0.12, -r * 0.88);
      g.lineTo(-r * 0.55, r * 0.08);
      g.lineTo(r * 0.02, r * 0.08);
      g.lineTo(-r * 0.15, r * 0.88);
      g.lineTo(r * 0.58, -r * 0.1);
      g.lineTo(0, -r * 0.1);
      g.closePath();
      g.fill();
    } else {
      g.fillStyle = accent || fg || "#fde047";
      g.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r * 0.88 : r * 0.38;
        const a = (i * Math.PI) / 4;
        if (i === 0) g.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  function getBillboardPosterMat(profKey, ad, isNight) {
    const T = window.THREE;
    const key = `bb|${profKey}|${ad.headline}|${isNight ? 1 : 0}`;
    if (canvasMatCache.has(key)) return canvasMatCache.get(key);
    const cv = document.createElement("canvas");
    cv.width = 512; cv.height = 384;
    const g = cv.getContext("2d");

    // Rich diagonal poster backdrop gradient
    const grad = g.createLinearGradient(0, 0, 512, 384);
    grad.addColorStop(0, ad.bg);
    grad.addColorStop(1, "#090d16");
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 384);

    // Subtle graphic diagonal stripe & spotlight aura
    g.save();
    g.globalAlpha = 0.14;
    g.fillStyle = ad.accent;
    g.beginPath(); g.moveTo(310, 0); g.lineTo(512, 0); g.lineTo(512, 384); g.lineTo(180, 384); g.closePath(); g.fill();
    g.restore();

    // Bold architectural poster border
    g.strokeStyle = ad.accent;
    g.lineWidth = 10;
    g.strokeRect(12, 12, 488, 360);

    // Top Category Pill Bar (PROPAGANDA / FESTIVAL / AD)
    g.fillStyle = ad.accent;
    g.fillRect(24, 24, 464, 52);
    g.fillStyle = (ad.accent === "#f8fafc" || ad.accent === "#ffffff" || ad.accent === "#facc15" || ad.accent === "#fde047" || ad.accent === "#bbf7d0" || ad.accent === "#86efac") ? "#0f172a" : "#ffffff";
    g.font = "900 24px 'PingFang SC', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif";
    g.textAlign = "left";
    g.textBaseline = "middle";
    g.fillText(ad.tag || "CITY CULTURE", 38, 51, 434);

    // Emblem on left-middle
    drawEmblem(g, ad.emblem || "star", 78, 174, 42, ad.fg, ad.accent);

    // Bold Headline (Auto-scaled cleanly to fit poster!)
    g.fillStyle = ad.fg || "#ffffff";
    g.font = "900 44px 'PingFang SC', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif";
    g.textAlign = "left";
    g.textBaseline = "middle";
    g.fillText(ad.headline, 138, 174, 342);

    // Accent divider line
    g.fillStyle = ad.accent;
    g.fillRect(36, 244, 440, 5);

    // Subtitle / Slogan
    g.fillStyle = "#f1f5f9";
    g.font = "700 24px 'PingFang SC', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif";
    g.textAlign = "left";
    g.fillText(ad.sub || "", 36, 294, 440);

    // Bottom Kind Stamp
    const stamp = ad.kind === "propaganda" ? "★ 公益宣传 · CIVIC" : ad.kind === "civic" ? "● PUBLIC NOTICE" : ad.kind === "festival" ? "★ LIVE STREET EVENT" : "◆ FEATURED AD";
    g.fillStyle = "rgba(255,255,255,0.75)";
    g.font = "800 18px 'Helvetica Neue', Arial, sans-serif";
    g.fillText(stamp, 36, 344, 440);

    const tex = new T.CanvasTexture(cv);
    tex.anisotropy = 4;
    if (T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshStandardMaterial({
      map: tex,
      roughness: 0.34,
      metalness: 0.08,
      emissive: new T.Color("#ffffff"),
      emissiveMap: tex,
      emissiveIntensity: isNight ? 0.92 : 0.20
    });
    canvasMatCache.set(key, mat);
    return mat;
  }

  function getPoleBannerMat(prof, isNight) {
    const T = window.THREE;
    const pb = prof.poleBanner;
    const key = `pb|${prof.key}|${isNight ? 1 : 0}`;
    if (canvasMatCache.has(key)) return canvasMatCache.get(key);
    const cv = document.createElement("canvas");
    cv.width = 128; cv.height = 320;
    const g = cv.getContext("2d");

    g.fillStyle = pb.bg;
    g.fillRect(0, 0, 128, 320);
    g.strokeStyle = pb.accent;
    g.lineWidth = 8;
    g.strokeRect(6, 6, 116, 308);
    g.fillStyle = pb.accent;
    g.fillRect(10, 10, 108, 42);

    g.fillStyle = (pb.accent === "#ffffff" || pb.accent === "#f8fafc" || pb.accent === "#facc15" || pb.accent === "#fde047") ? "#0f172a" : "#ffffff";
    g.font = "900 18px 'PingFang SC', 'Hiragino Sans', Arial, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(pb.top, 64, 31, 100);

    drawEmblem(g, pb.emblem || "star", 64, 118, 34, pb.fg, pb.accent);

    // Vertical or stacked crisp bold title
    g.fillStyle = pb.fg || "#ffffff";
    const isCJK = /[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(pb.main);
    if (isCJK && pb.main.length <= 5) {
      g.font = "900 30px 'PingFang SC', 'Hiragino Sans', sans-serif";
      const chars = Array.from(pb.main);
      const step = Math.min(34, 132 / Math.max(1, chars.length));
      const startY = 178 + (132 - step * chars.length) * 0.4;
      chars.forEach((ch, idx) => g.fillText(ch, 64, startY + idx * step));
    } else {
      g.font = "900 20px 'Helvetica Neue', Arial, sans-serif";
      const parts = pb.main.split(/\s+/);
      if (parts.length > 1) {
        g.fillText(parts[0], 64, 210, 104);
        g.fillText(parts.slice(1).join(" "), 64, 244, 104);
      } else {
        g.fillText(pb.main, 64, 224, 104);
      }
    }

    // Bottom accent tassel stripe
    g.fillStyle = pb.accent;
    g.fillRect(16, 286, 96, 12);

    const tex = new T.CanvasTexture(cv);
    tex.anisotropy = 4;
    if (T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshStandardMaterial({
      map: tex,
      roughness: 0.65,
      metalness: 0.05,
      side: T.DoubleSide,
      emissive: new T.Color("#ffffff"),
      emissiveMap: tex,
      emissiveIntensity: isNight ? 0.55 : 0.14
    });
    canvasMatCache.set(key, mat);
    return mat;
  }

  function getMarqueeMat(prof, isNight) {
    const T = window.THREE;
    const key = `mq|${prof.key}|${isNight ? 1 : 0}`;
    if (canvasMatCache.has(key)) return canvasMatCache.get(key);
    const cv = document.createElement("canvas");
    cv.width = 512; cv.height = 128;
    const g = cv.getContext("2d");

    const grad = g.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, prof.boothRoofA || "#b91c1c");
    grad.addColorStop(0.5, "#111827");
    grad.addColorStop(1, prof.boothRoofA || "#b91c1c");
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 128);

    g.strokeStyle = "#facc15";
    g.lineWidth = 6;
    g.strokeRect(5, 5, 502, 118);

    // Warm marquee light dots along top & bottom trim
    g.fillStyle = "#fef08a";
    for (let x = 22; x < 498; x += 26) {
      g.beginPath(); g.arc(x, 14, 3.5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(x, 114, 3.5, 0, Math.PI * 2); g.fill();
    }

    g.fillStyle = "#fef08a";
    g.font = "900 34px 'PingFang SC', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(prof.festivalTitle, 256, 52, 476);

    g.fillStyle = "#ffffff";
    g.font = "700 18px 'PingFang SC', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif";
    g.fillText(prof.festivalSub, 256, 90, 476);

    const tex = new T.CanvasTexture(cv);
    tex.anisotropy = 4;
    if (T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshStandardMaterial({
      map: tex,
      roughness: 0.35,
      metalness: 0.1,
      emissive: new T.Color("#ffffff"),
      emissiveMap: tex,
      emissiveIntensity: isNight ? 1.05 : 0.28
    });
    canvasMatCache.set(key, mat);
    return mat;
  }

  function getMonumentMat(prof, isNight) {
    const T = window.THREE;
    const key = `mon|${prof.key}|${isNight ? 1 : 0}`;
    if (canvasMatCache.has(key)) return canvasMatCache.get(key);
    const cv = document.createElement("canvas");
    cv.width = 512; cv.height = 320;
    const g = cv.getContext("2d");

    if (prof.monumentStyle === "cn_propaganda") {
      // Iconic Chinese Crimson-and-Gold Civic Core Values Monument ("社会主义核心价值观")
      const gr = g.createLinearGradient(0, 0, 512, 320);
      gr.addColorStop(0, "#b91c1c");
      gr.addColorStop(0.5, "#dc2626");
      gr.addColorStop(1, "#991b1b");
      g.fillStyle = gr;
      g.fillRect(0, 0, 512, 320);
      // Ornate Golden Cloud Scroll Frame
      g.strokeStyle = "#facc15";
      g.lineWidth = 10;
      g.strokeRect(12, 12, 488, 296);
      g.strokeStyle = "#fef08a";
      g.lineWidth = 3;
      g.strokeRect(24, 24, 464, 272);
      // Top Gold Ribbon Badge
      g.fillStyle = "#facc15";
      g.fillRect(110, 26, 292, 44);
      g.fillStyle = "#991b1b";
      g.font = "900 22px 'PingFang SC', 'Hiragino Sans', sans-serif";
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(`★ ${prof.monumentBadge} ★`, 256, 49, 276);
      // Giant Golden Calligraphy Title
      g.fillStyle = "#fef08a";
      g.font = "900 46px 'PingFang SC', 'STKaiti', 'Hiragino Sans', serif";
      g.fillText(prof.monumentTitle, 256, 134, 444);
      // Two crisp rows of core values
      g.fillStyle = "#ffffff";
      g.font = "800 24px 'PingFang SC', 'Hiragino Sans', sans-serif";
      g.fillText(prof.monumentSub, 256, 206, 448);
      // Subtle golden ribbon wave at bottom
      g.strokeStyle = "#facc15";
      g.lineWidth = 6;
      g.beginPath(); g.moveTo(48, 260); g.quadraticCurveTo(256, 232, 464, 260); g.stroke();
    } else if (prof.monumentStyle === "jp_election_board") {
      // Iconic Japanese Municipal Election & Civic Notice Board (公営ポスター掲示場) with numbered grid!
      g.fillStyle = "#f8fafc";
      g.fillRect(0, 0, 512, 320);
      g.fillStyle = "#1e3a8a";
      g.fillRect(0, 0, 512, 62);
      g.fillStyle = "#ffffff";
      g.font = "900 28px 'Hiragino Sans', 'PingFang SC', sans-serif";
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(prof.monumentTitle, 256, 32, 480);
      // 6 Color-Coded Candidate / Civic Poster Tiles (1..6)
      const tileCols = ["#dc2626", "#2563eb", "#16a34a", "#f59e0b", "#7c3aed", "#0284c7"];
      const tileLabels = ["未来改革", "安全都市", "環境推進", "文化振興", "教育充実", "地域活性"];
      for (let i = 0; i < 6; i++) {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const tx = 18 + col * 162;
        const ty = 76 + row * 108;
        g.fillStyle = tileCols[i];
        g.fillRect(tx, ty, 150, 96);
        g.strokeStyle = "#1e293b"; g.lineWidth = 3;
        g.strokeRect(tx, ty, 150, 96);
        // Number badge
        g.fillStyle = "#ffffff";
        g.fillRect(tx + 4, ty + 4, 28, 26);
        g.fillStyle = "#0f172a";
        g.font = "900 18px Arial, sans-serif";
        g.fillText(String(i + 1), tx + 18, ty + 18);
        // Stylized portrait silhouette + slogan
        g.fillStyle = "rgba(255,255,255,0.88)";
        g.beginPath(); g.arc(tx + 114, ty + 34, 15, 0, Math.PI * 2); g.fill();
        g.fillRect(tx + 96, ty + 52, 36, 36);
        g.fillStyle = "#ffffff";
        g.font = "900 20px 'Hiragino Sans', sans-serif";
        g.fillText(tileLabels[i], tx + 52, ty + 62, 86);
      }
      g.fillStyle = "#1e293b";
      g.font = "700 16px 'Hiragino Sans', sans-serif";
      g.fillText(prof.monumentSub, 256, 304, 480);
    } else if (prof.monumentStyle === "swiss_referendum") {
      // Authentic Swiss Direct-Democracy APG|SGA F4 Referendum Split-Board (JA / NEIN)
      g.fillStyle = "#f8fafc";
      g.fillRect(0, 0, 512, 320);
      // Left Half: JA (Green/Red Swiss Civic)
      g.fillStyle = "#15803d";
      g.fillRect(14, 62, 236, 206);
      g.fillStyle = "#ffffff";
      g.font = "900 72px 'Helvetica Neue', Arial, sans-serif";
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("JA", 132, 146);
      g.font = "800 20px Arial, sans-serif";
      g.fillText("OUI • SÌ • KLIMA", 132, 224, 210);
      // Right Half: NEIN (Crimson Swiss Civic)
      g.fillStyle = "#dc2626";
      g.fillRect(262, 62, 236, 206);
      g.fillStyle = "#ffffff";
      g.font = "900 66px 'Helvetica Neue', Arial, sans-serif";
      g.fillText("NEIN", 380, 146);
      g.font = "800 20px Arial, sans-serif";
      g.fillText("NON • NO • BUDGET", 380, 224, 210);
      // Header bar
      g.fillStyle = "#0f172a";
      g.fillRect(0, 0, 512, 52);
      g.fillStyle = "#ffffff";
      g.font = "900 24px 'Helvetica Neue', Arial, sans-serif";
      g.fillText(`🇨🇭 ${prof.monumentTitle} • ${prof.monumentBadge}`, 256, 27, 484);
      g.fillStyle = "#0f172a";
      g.font = "800 18px Arial, sans-serif";
      g.fillText(prof.monumentSub, 256, 294, 484);
    } else {
      // Sleek Illuminated Global Civic / Cultural Totem / Neon Board
      const cols = prof.monumentColors || ["#1e3a8a", "#facc15", "#0f172a"];
      const gr = g.createLinearGradient(0, 0, 0, 320);
      gr.addColorStop(0, cols[0]);
      gr.addColorStop(1, "#090d16");
      g.fillStyle = gr;
      g.fillRect(0, 0, 512, 320);
      g.strokeStyle = cols[1];
      g.lineWidth = 10;
      g.strokeRect(10, 10, 492, 300);
      g.fillStyle = cols[1];
      g.fillRect(24, 24, 464, 48);
      g.fillStyle = (cols[1] === "#ffffff" || cols[1] === "#f8fafc" || cols[1] === "#facc15" || cols[1] === "#fde047" || cols[1] === "#22d3ee" || cols[1] === "#38bdf8") ? "#0f172a" : "#ffffff";
      g.font = "900 24px 'PingFang SC', 'Hiragino Sans', Arial, sans-serif";
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(prof.monumentBadge, 256, 49, 440);
      g.fillStyle = "#ffffff";
      g.font = "900 44px 'PingFang SC', 'Hiragino Sans', Arial, sans-serif";
      g.fillText(prof.monumentTitle, 256, 152, 456);
      g.fillStyle = cols[1];
      g.fillRect(56, 198, 400, 4);
      g.fillStyle = "#f1f5f9";
      g.font = "700 22px 'PingFang SC', 'Hiragino Sans', Arial, sans-serif";
      g.fillText(prof.monumentSub, 256, 244, 456);
    }

    const tex = new T.CanvasTexture(cv);
    tex.anisotropy = 4;
    if (T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshStandardMaterial({
      map: tex,
      roughness: 0.32,
      metalness: 0.1,
      emissive: new T.Color("#ffffff"),
      emissiveMap: tex,
      emissiveIntensity: isNight ? 0.96 : 0.22
    });
    canvasMatCache.set(key, mat);
    return mat;
  }

  function getMusicNoteMat(sym, color) {
    const T = window.THREE;
    const key = `note|${sym}|${color}`;
    if (canvasMatCache.has(key)) return canvasMatCache.get(key);
    const cv = document.createElement("canvas");
    cv.width = 64; cv.height = 64;
    const g = cv.getContext("2d");
    g.clearRect(0, 0, 64, 64);
    g.fillStyle = color;
    g.shadowColor = color;
    g.shadowBlur = 10;
    g.font = "900 46px Arial, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(sym, 32, 34);
    const tex = new T.CanvasTexture(cv);
    if (T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide
    });
    canvasMatCache.set(key, mat);
    return mat;
  }

  // =========================================================================
  // 3. 3D BUILDERS FOR EVERY CULTURAL LAYER (ZERO OVERLAP WITH ROADS OR DOORS!)
  // =========================================================================
  function addBox(parent, w, h, d, x, y, z, mat, cast = false, recv = false) {
    const m = new window.THREE.Mesh(sharedGeos.box, mat);
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = recv;
    parent.add(m);
    return m;
  }

  function addCyl(parent, r, h, x, y, z, mat, cast = false) {
    const m = new window.THREE.Mesh(sharedGeos.cyl8, mat);
    m.scale.set(r * 2, h, r * 2);
    m.position.set(x, y, z);
    m.castShadow = cast;
    parent.add(m);
    return m;
  }

  // Layer 1: Illuminated Double-Sided Sidewalk Ad / Propaganda Billboard (Citylight Vitrine / 户外灯箱)
  function buildSidewalkBillboard3D(parent, x, z, prof, ad, isNight) {
    const T = window.THREE;
    const frameMat = getFlatMat(ad.kind === "propaganda" ? "#991b1b" : "#1e293b", { metal: 0.72, rough: 0.30 });
    const trimMat = getFlatMat(ad.kind === "propaganda" ? "#facc15" : "#64748b", { metal: 0.65, rough: 0.32 });
    const posterMat = getBillboardPosterMat(prof.key, ad, isNight);

    // Twin sleek steel pedestal legs
    addBox(parent, 3.6, 13, 4.2, x - 16, 6.5, z, frameMat, true, false);
    addBox(parent, 3.6, 13, 4.2, x + 16, 6.5, z, frameMat, true, false);
    // Illuminated vitrine housing (crisp 48x34 street-level scale!)
    addBox(parent, 48, 34, 4.6, x, 28, z, frameMat, true, true);
    // Top decorative crown / light hood
    addBox(parent, 50, 2.8, 6.8, x, 46, z, trimMat, false, false);
    // Front (+Z) & Back (-Z) crisp poster faces
    const pF = new T.Mesh(sharedGeos.plane, posterMat);
    pF.scale.set(44.5, 30.5, 1);
    pF.position.set(x, 28, z + 2.5);
    parent.add(pF);
    const pB = new T.Mesh(sharedGeos.plane, posterMat);
    pB.scale.set(44.5, 30.5, 1);
    pB.position.set(x, 28, z - 2.5);
    pB.rotation.y = Math.PI;
    parent.add(pB);
  }

  // Layer 1b: GRAND OVERHEAD BOULEVARD FESTIVAL / CIVIC ARCHWAY BANNER (Dead-Center High Clearance Above Traffic!)
  function getArchBannerMat(prof, isNight) {
    const T = window.THREE;
    const key = `arch|${prof.key}|${isNight ? 1 : 0}`;
    if (canvasMatCache.has(key)) return canvasMatCache.get(key);
    const cv = document.createElement("canvas");
    cv.width = 768; cv.height = 144;
    const g = cv.getContext("2d");

    const cols = prof.monumentColors || [prof.boothRoofA || "#b91c1c", "#facc15", "#0f172a"];
    const bgA = prof.monumentStyle === "cn_propaganda" ? "#b91c1c" : (prof.boothRoofA || cols[0] || "#1e3a8a");
    const bgB = prof.monumentStyle === "cn_propaganda" ? "#991b1b" : "#0f172a";
    const acc = prof.monumentStyle === "cn_propaganda" ? "#facc15" : (cols[1] || "#facc15");

    const grad = g.createLinearGradient(0, 0, 768, 0);
    grad.addColorStop(0, bgA);
    grad.addColorStop(0.5, bgB);
    grad.addColorStop(1, bgA);
    g.fillStyle = grad;
    g.fillRect(0, 0, 768, 144);

    // Bold top & bottom ornamental trim bands
    g.fillStyle = acc;
    g.fillRect(0, 0, 768, 12);
    g.fillRect(0, 132, 768, 12);
    g.strokeStyle = "#ffffff";
    g.lineWidth = 3;
    g.strokeRect(10, 16, 748, 112);

    // Symmetrical left & right cultural emblems
    const emb = (prof.poleBanner && prof.poleBanner.emblem) || "star";
    drawEmblem(g, emb, 64, 72, 34, "#ffffff", acc);
    drawEmblem(g, emb, 704, 72, 34, "#ffffff", acc);

    // Huge high-contrast headline + sub-slogan
    g.fillStyle = prof.monumentStyle === "cn_propaganda" ? "#fef08a" : "#ffffff";
    g.font = "900 40px 'PingFang SC', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    const mainHeadline = prof.monumentStyle === "cn_propaganda"
      ? `${prof.festivalTitle}  •  ${prof.monumentTitle}`
      : prof.festivalTitle;
    g.fillText(mainHeadline, 384, 56, 560);

    g.fillStyle = acc === "#0f172a" ? "#e2e8f0" : (acc === "#1e3a8a" ? "#fde047" : acc);
    g.font = "800 22px 'PingFang SC', 'Hiragino Sans', 'Helvetica Neue', Arial, sans-serif";
    g.fillText(prof.festivalSub, 384, 102, 560);

    const tex = new T.CanvasTexture(cv);
    tex.anisotropy = 4;
    if (T.SRGBColorSpace) tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshStandardMaterial({
      map: tex,
      roughness: 0.32,
      metalness: 0.08,
      emissive: new T.Color("#ffffff"),
      emissiveMap: tex,
      emissiveIntensity: isNight ? 1.05 : 0.28
    });
    canvasMatCache.set(key, mat);
    return mat;
  }

  function buildOverheadFestivalArchway3D(parent, x0, x1, z, prof, isNight, holOn, anims) {
    const T = window.THREE;
    const midX = (x0 + x1) * 0.5;
    const spanW = x1 - x0;
    const poleMat = getFlatMat(prof.monumentStyle === "cn_propaganda" ? "#991b1b" : "#334155", { metal: 0.72, rough: 0.30 });
    const goldMat = getFlatMat("#facc15", { metal: 0.65, rough: 0.28, emissive: isNight ? "#eab308" : null, ei: 0.4 });
    const beamY = 104;

    // Twin vertical extension risers neatly topping the existing boulevard lamp positions (x0, x1) up to y=108!
    addCyl(parent, 2.0, 40, x0, 88, z, poleMat);
    addCyl(parent, 2.0, 40, x1, 88, z, poleMat);
    const finL = new T.Mesh(sharedGeos.sphere, goldMat); finL.scale.set(7, 7, 7); finL.position.set(x0, 109, z); parent.add(finL);
    const finR = new T.Mesh(sharedGeos.sphere, goldMat); finR.scale.set(7, 7, 7); finR.position.set(x1, 109, z); parent.add(finR);

    // High-clearance steel truss cable spanning above all trams, buses & traffic gantries (y=104)
    addBox(parent, spanW + 4, 2.6, 2.6, midX, beamY, z, poleMat);

    // Double-Sided Illuminated Cultural Festival Banner (212x32, gently breathing in wind!)
    const archPivot = new T.Group();
    archPivot.userData._skipChunkOptimize = true;
    archPivot.position.set(midX, beamY - 1, z);

    const bW = Math.min(224, spanW - 26);
    const bH = 34;
    const bMat = getArchBannerMat(prof, isNight);
    addBox(archPivot, bW + 4, bH + 3, 2.6, 0, -bH * 0.5 - 1, 0, poleMat);
    const faceF = new T.Mesh(sharedGeos.plane, bMat);
    faceF.scale.set(bW, bH, 1);
    faceF.position.set(0, -bH * 0.5 - 1, 1.5);
    archPivot.add(faceF);
    const faceB = new T.Mesh(sharedGeos.plane, bMat);
    faceB.scale.set(bW, bH, 1);
    faceB.position.set(0, -bH * 0.5 - 1, -1.5);
    faceB.rotation.y = Math.PI;
    archPivot.add(faceB);

    // Festive under-hung glowing lanterns / fairy bulbs along the bottom edge of the archway banner!
    const cols = prof.garlandColors || ["#dc2626", "#facc15", "#f8fafc"];
    const dropCount = 7;
    for (let i = 0; i < dropCount; i++) {
      const u = (i + 0.5) / dropCount;
      const dx = (u - 0.5) * (bW - 14);
      const col = cols[i % cols.length];
      const dMat = getFlatMat(col, { emissive: col, ei: isNight ? 2.2 : (holOn ? 0.85 : 0.42), rough: 0.3 });
      if (prof.garlandStyle === "cn_lanterns" || prof.garlandStyle === "jp_chochin") {
        const lan = new T.Mesh(sharedGeos.sphere, dMat);
        lan.scale.set(8.5, prof.garlandStyle === "jp_chochin" ? 11 : 7.5, 8.5);
        lan.position.set(dx, -bH - 6.5, 0);
        archPivot.add(lan);
      } else {
        const bulb = new T.Mesh(sharedGeos.sphere, getFlatMat("#fef08a", { emissive: "#fde047", ei: isNight ? 2.4 : (holOn ? 1.0 : 0.45) }));
        bulb.scale.set(4.5, 4.5, 4.5);
        bulb.position.set(dx, -bH - 3.5, 0);
        archPivot.add(bulb);
      }
    }

    parent.add(archPivot);
    anims.push({ kind: "garland", node: archPivot, phase: oxSeed(x0, z) + 0.7 });
  }

  // Layer 2: Streetlamp Pole Banners (灯杆道旗 / Cultural Pole Flags) on all 4 boulevard lampposts!
  function buildStreetlampPoleBanners3D(parent, ox, oz, prof, isNight, anims) {
    const T = window.THREE;
    const armMat = getFlatMat("#334155", { metal: 0.75, rough: 0.3 });
    const bMat = getPoleBannerMat(prof, isNight);
    const lampXs = [ox + 260, ox + 492, ox + 845, ox + 1090];
    const lampZ = oz + 308;

    for (let i = 0; i < lampXs.length; i++) {
      const lx = lampXs[i];
      const side = i % 2 === 0 ? -1 : 1; // Alternating left/right bracket for natural avenue rhythm
      // Top & bottom mounting brackets
      addBox(parent, 15, 1.5, 1.5, lx + side * 8.0, 62, lampZ, armMat, false, false);
      addBox(parent, 15, 1.5, 1.5, lx + side * 8.0, 38, lampZ, armMat, false, false);

      // Gently fluttering vertical fabric banner (crisp 14x24 scale!)
      const pivot = new T.Group();
      pivot.userData._skipChunkOptimize = true;
      pivot.position.set(lx + side * 8.5, 62, lampZ);
      const flag = new T.Mesh(sharedGeos.plane, bMat);
      flag.scale.set(14.0, 23.5, 1);
      flag.position.set(0, -11.8, 0);
      pivot.add(flag);
      parent.add(pivot);
      anims.push({ kind: "flag", node: pivot, phase: i * 1.45 + (ox * 0.003) });
    }
  }

  // Layer 3: High Overhead Festive Catenary Bunting / Paper Lanterns / Lotus Lanterns / Edison Garlands!
  function buildOverheadGarlandSpan3D(parent, x0, x1, z, baseY, prof, isNight, holOn, anims, spanIdx) {
    const T = window.THREE;
    const spanGrp = new T.Group();
    spanGrp.userData._skipChunkOptimize = true;
    const midX = (x0 + x1) * 0.5;
    spanGrp.position.set(midX, baseY, z);

    const len = x1 - x0;
    const sag = 11.5;
    const wireMat = getFlatMat("#1e293b", { metal: 0.7, rough: 0.4 });
    const style = prof.garlandStyle || "tri_bunting";
    const cols = prof.garlandColors || ["#dc2626", "#f8fafc", "#facc15"];
    const count = (style === "cn_lanterns" || style === "jp_chochin" || style === "kr_lotus") ? 7 : 11;

    // Segmented catenary cable
    const segs = 8;
    for (let s = 0; s < segs; s++) {
      const u0 = s / segs, u1 = (s + 1) / segs;
      const ax = (u0 - 0.5) * len, ay = -4 * sag * u0 * (1 - u0);
      const bx = (u1 - 0.5) * len, by = -4 * sag * u1 * (1 - u1);
      const dLen = Math.hypot(bx - ax, by - ay);
      const wire = new T.Mesh(sharedGeos.box, wireMat);
      wire.scale.set(dLen + 0.8, 0.9, 0.9);
      wire.position.set((ax + bx) * 0.5, (ay + by) * 0.5, 0);
      wire.rotation.z = Math.atan2(by - ay, bx - ax);
      spanGrp.add(wire);
    }

    const goldMat = getFlatMat("#facc15", { metal: 0.65, rough: 0.28 });
    const glowBoost = isNight ? 2.1 : (holOn ? 0.85 : 0.45);

    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count;
      const px = (u - 0.5) * len;
      const py = -4 * sag * u * (1 - u);
      const col = cols[i % cols.length];

      if (style === "cn_lanterns") {
        // Traditional Red-Gold Silk Lanterns with golden caps & tassel!
        const lMat = getFlatMat(col, { emissive: col, ei: isNight ? 2.3 : 0.65, rough: 0.35 });
        const body = new T.Mesh(sharedGeos.sphere, lMat);
        body.scale.set(13.5, 10.5, 13.5);
        body.position.set(px, py - 6.2, 0);
        spanGrp.add(body);
        addCyl(spanGrp, 3.4, 2.2, px, py - 1.0, 0, goldMat);
        addCyl(spanGrp, 3.4, 2.2, px, py - 11.4, 0, goldMat);
        addCyl(spanGrp, 1.0, 5.2, px, py - 14.8, 0, getFlatMat("#ef4444", { emissive: "#facc15", ei: 0.35 }));
      } else if (style === "jp_chochin") {
        // Vertical Matsuri Chōchin Paper Lanterns (Red/White striped glow)
        const isRed = i % 2 === 0;
        const cMat = getFlatMat(isRed ? "#ef4444" : "#fffbeb", { emissive: isRed ? "#ef4444" : "#fef08a", ei: isNight ? 2.2 : 0.48, rough: 0.4 });
        const body = new T.Mesh(sharedGeos.sphere, cMat);
        body.scale.set(9.6, 14.0, 9.6);
        body.position.set(px, py - 7.4, 0);
        spanGrp.add(body);
        const capMat = getFlatMat("#111827", { rough: 0.5 });
        addCyl(spanGrp, 3.0, 1.8, px, py - 0.6, 0, capMat);
        addCyl(spanGrp, 3.0, 1.8, px, py - 14.2, 0, capMat);
      } else if (style === "kr_lotus") {
        // Yeondeunghoe Multi-Color Glowing Lotus Lanterns (연등회) / Vivid Lights!
        const lMat = getFlatMat(col, { emissive: col, ei: isNight ? 2.4 : 0.65, rough: 0.3 });
        const lotus = new T.Mesh(sharedGeos.octa, lMat);
        lotus.scale.set(11.5, 12.0, 11.5);
        lotus.position.set(px, py - 6.4, 0);
        spanGrp.add(lotus);
        addCyl(spanGrp, 1.0, 4.4, px, py - 13.0, 0, goldMat);
      } else if (style === "hk_neon") {
        // Hong Kong Vibrant Neon Lantern & Mini-Plaque Garland
        const nMat = getFlatMat(col, { emissive: col, ei: isNight ? 2.6 : 0.80, rough: 0.2 });
        if (i % 2 === 0) {
          addBox(spanGrp, 14.5, 9.0, 2.6, px, py - 5.8, 0, nMat);
        } else {
          const orb = new T.Mesh(sharedGeos.sphere, nMat);
          orb.scale.set(10.5, 10.5, 10.5);
          orb.position.set(px, py - 5.8, 0);
          spanGrp.add(orb);
        }
      } else if (style === "edison_festoon") {
        // Warm Piazza / Broadway / European Evening Bistro Edison Bulb Festoon + Accent Pennants!
        const bMat = getFlatMat("#fef08a", { emissive: "#facc15", ei: isNight ? 2.6 : (holOn ? 1.15 : 0.42), rough: 0.18 });
        const bulb = new T.Mesh(sharedGeos.sphere, bMat);
        bulb.scale.set(5.4, 6.2, 5.4);
        bulb.position.set(px, py - 3.2, 0);
        spanGrp.add(bulb);
        if (i % 2 === 0) {
          const pen = new T.Mesh(sharedGeos.cone, getFlatMat(col, { rough: 0.62, ds: true }));
          pen.scale.set(11.5, 12.0, 2.0);
          pen.rotation.x = Math.PI;
          pen.position.set(px, py - 9.8, 0);
          spanGrp.add(pen);
        }
      } else {
        // Swiss Cross Pennants, Bavarian Blue-White Diamonds, Tropical Lei, or Tricolore Festival Bunting!
        const pMat = getFlatMat(col, { rough: 0.56, emissive: (isNight || holOn) ? col : null, ei: isNight ? 0.65 : 0.26 });
        const pen = new T.Mesh(sharedGeos.cone, pMat);
        pen.scale.set(14.5, 14.5, 2.2);
        pen.rotation.x = Math.PI;
        pen.position.set(px, py - 7.4, 0);
        spanGrp.add(pen);
        // Add tiny sparkling holiday fairy bulb above every pennant when Night or Holiday is active!
        if (isNight || holOn) {
          const dot = new T.Mesh(sharedGeos.sphere, getFlatMat("#fef08a", { emissive: "#fde047", ei: glowBoost }));
          dot.scale.set(3.4, 3.4, 3.4);
          dot.position.set(px, py - 0.4, 0);
          spanGrp.add(dot);
        }
      }
    }

    parent.add(spanGrp);
    anims.push({ kind: "garland", node: spanGrp, phase: spanIdx * 1.9 + oxSeed(x0, z) });
  }

  function oxSeed(x, z) {
    return ((Math.abs(Math.floor(x * 0.013 + z * 0.017)) % 100) * 0.0628);
  }

  // Layer 4: Open-Sided Double-Facing 3D Street Festival Pavilion / Live Busking Stage / Market Booth!
  function buildFestivalPavilion3D(parent, x, z, width, depth, prof, isNight, holOn, anims) {
    const T = window.THREE;
    const w = Math.max(58, Math.min(84, width || 72));
    const d = Math.max(9.5, Math.min(20, depth));
    const h = 36;
    const woodMat = getFlatMat(prof.boothStyle === "modern_stage" ? "#1e293b" : "#78350f", { rough: 0.65, metal: prof.boothStyle === "modern_stage" ? 0.6 : 0.1 });
    const roofAMat = getFlatMat(prof.boothRoofA || "#dc2626", { rough: 0.55 });
    const roofBMat = getFlatMat(prof.boothRoofB || "#f8fafc", { rough: 0.55 });
    const goldMat = getFlatMat("#facc15", { metal: 0.62, rough: 0.3 });
    const counterMat = getFlatMat(prof.boothStyle === "modern_stage" ? "#0f172a" : "#b45309", { rough: 0.55 });

    // Raised wooden/stage deck platform
    addBox(parent, w + 4, 3.2, d + 4, x, 1.6, z, getFlatMat("#334155", { rough: 0.72 }), true, true);

    // 4 Corner Pavilion Pillars (open-sided so BOTH street view & 3rd-person camera see inside!)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addCyl(parent, 1.8, h, x + sx * (w * 0.45), h * 0.5 + 2, z + sz * (d * 0.42), woodMat, true);
      }
    }

    // Striped Festive Awning Canopy Roof (or Curved Pagoda Eaves for CN / JP / HK / SG!)
    const stripes = 6;
    const sw = (w + 8) / stripes;
    for (let si = 0; si < stripes; si++) {
      const sx = x - (w + 8) * 0.5 + (si + 0.5) * sw;
      addBox(parent, sw - 0.3, 4.5, d + 8, sx, h + 4.5, z, si % 2 === 0 ? roofAMat : roofBMat, true, true);
    }
    if (prof.boothStyle === "cn_temple_fair" || prof.boothStyle === "jp_yatai") {
      // Swept gold-trimmed pagoda roof ridge + twin corner hanging glowing lanterns!
      addBox(parent, w + 14, 2.2, 4.2, x, h + 8.5, z, goldMat, false, false);
      const lCol = prof.boothStyle === "cn_temple_fair" ? "#ef4444" : "#fffbeb";
      const lMat = getFlatMat(lCol, { emissive: "#ef4444", ei: isNight ? 2.4 : 0.65, rough: 0.35 });
      for (const sx of [-1, 1]) {
        const lan = new T.Mesh(sharedGeos.sphere, lMat);
        lan.scale.set(7.5, 9.0, 7.5);
        lan.position.set(x + sx * (w * 0.48), h - 4, z + d * 0.48);
        parent.add(lan);
      }
    } else if (prof.boothStyle === "tropical_tiki") {
      // Thatch pitched crown for Honolulu Aloha Luau
      addBox(parent, w + 10, 5.0, d + 6, x, h + 8.0, z, getFlatMat("#ca8a04", { rough: 0.9 }), true, false);
    }

    // Double-Sided Glowing Festival Marquee Header (Readable from BOTH Boulevard -Z and 3rd-Person +Z!)
    const mqMat = getMarqueeMat(prof, isNight);
    const mqF = new T.Mesh(sharedGeos.plane, mqMat);
    mqF.scale.set(w + 2, 11.5, 1);
    mqF.position.set(x, h + 11.5, z + d * 0.42 + 0.6);
    parent.add(mqF);
    const mqB = new T.Mesh(sharedGeos.plane, mqMat);
    mqB.scale.set(w + 2, 11.5, 1);
    mqB.position.set(x, h + 11.5, z - d * 0.42 - 0.6);
    mqB.rotation.y = Math.PI;
    parent.add(mqB);

    // Market Counter / Stage DJ Deck / Festival Centerpiece Props inside the Pavilion
    addBox(parent, w * 0.62, 11, d * 0.46, x, 8.5, z, counterMat, true, true);
    // Warm string lights under roof fascia
    const bulbMat = getFlatMat("#fef08a", { emissive: "#facc15", ei: isNight ? 2.4 : (holOn ? 1.0 : 0.4) });
    for (let bx = -32; bx <= 32; bx += 16) {
      const b1 = new T.Mesh(sharedGeos.sphere, bulbMat);
      b1.scale.set(2.8, 2.8, 2.8); b1.position.set(x + bx, h + 1.2, z + d * 0.46); parent.add(b1);
      const b2 = new T.Mesh(sharedGeos.sphere, bulbMat);
      b2.scale.set(2.8, 2.8, 2.8); b2.position.set(x + bx, h + 1.2, z - d * 0.46); parent.add(b2);
    }

    // Stage Speakers / Taiko Drum / Festival Goods on Counter
    if (prof.boothStyle === "modern_stage" || prof.boothStyle === "euro_kiosk") {
      const spkMat = getFlatMat("#0f172a", { rough: 0.4, metal: 0.5 });
      const coneMat = getFlatMat(prof.boothRoofA || "#38bdf8", { emissive: prof.boothRoofA || "#38bdf8", ei: isNight ? 1.4 : 0.35 });
      for (const sx of [-28, 28]) {
        addBox(parent, 10, 18, 9, x + sx, 12, z, spkMat, true, false);
        const woofer = new T.Mesh(sharedGeos.cyl8, coneMat);
        woofer.scale.set(6, 1.5, 6); woofer.rotation.x = Math.PI * 0.5;
        woofer.position.set(x + sx, 14, z + 4.4); parent.add(woofer);
      }
    } else {
      // Glowing Festival Drum / Lantern Display / Treats Basket on Counter
      const drumMat = getFlatMat("#dc2626", { rough: 0.42 });
      const headMat = getFlatMat("#fef3c7", { rough: 0.7 });
      const drum = new T.Mesh(sharedGeos.cyl12, drumMat);
      drum.scale.set(11, 10, 11); drum.rotation.x = Math.PI * 0.5; drum.position.set(x - 16, 18, z); parent.add(drum);
      const head = new T.Mesh(sharedGeos.cyl12, headMat);
      head.scale.set(9.5, 10.6, 9.5); head.rotation.x = Math.PI * 0.5; head.position.set(x - 16, 18, z); parent.add(head);
      // Warm display goods boxes
      addBox(parent, 14, 7, 7, x + 12, 17.5, z, getFlatMat("#f59e0b", { rough: 0.5 }));
      addBox(parent, 10, 5, 6, x + 24, 16.5, z, getFlatMat("#fef08a", { emissive: "#fde047", ei: 0.35 }));
    }

    // Animated Floating Musical Notes (♪ ♫ ★) Rising Cheerfully Above the Festival Stage!
    const noteSpecs = [
      { sym: "♪", col: "#fde047", dx: -22, dz: 0, phase: 0.0 },
      { sym: "♫", col: "#38bdf8", dx: 4, dz: 2, phase: 2.1 },
      { sym: "★", col: "#fb7185", dx: 24, dz: -2, phase: 4.2 }
    ];
    for (let ni = 0; ni < noteSpecs.length; ni++) {
      const ns = noteSpecs[ni];
      const nMesh = new T.Mesh(sharedGeos.plane, getMusicNoteMat(ns.sym, ns.col));
      nMesh.userData._skipChunkOptimize = true;
      nMesh.scale.set(11, 11, 1);
      nMesh.position.set(x + ns.dx, h + 22, z + ns.dz);
      parent.add(nMesh);
      anims.push({
        kind: "note",
        node: nMesh,
        baseX: x + ns.dx,
        baseY: h + 20,
        phase: ns.phase + oxSeed(x, z)
      });
    }
  }

  // Layer 5: Country-Authentic Civic Propaganda Monument / Referendum Pillar / Election Board / LED Totem!
  function buildCivicMonument3D(parent, x, z, depth, prof, isNight) {
    const T = window.THREE;
    const style = prof.monumentStyle || "euro_totem";
    const mMat = getMonumentMat(prof, isNight);
    const dClamped = Math.max(8, Math.min(16, depth));

    if (style === "cn_propaganda") {
      // Sculpted Monumental Chinese Crimson-Gold Civic Propaganda Arch ("社会主义核心价值观")
      const redMat = getFlatMat("#b91c1c", { rough: 0.32, metal: 0.18 });
      const goldMat = getFlatMat("#facc15", { rough: 0.28, metal: 0.68, emissive: isNight ? "#eab308" : null, ei: 0.45 });
      const baseStone = getFlatMat("#e2e8f0", { rough: 0.65 });
      addBox(parent, 64, 5, dClamped, x, 2.5, z, baseStone, true, true);
      addBox(parent, 58, 34, 6.2, x, 22, z, redMat, true, true);
      // Curved decorative golden ribbon crown & twin golden side pillars
      addBox(parent, 62, 3.6, 8.2, x, 40.5, z, goldMat, true, false);
      addBox(parent, 44, 3.0, 7.6, x, 44.2, z, goldMat, false, false);
      addCyl(parent, 2.6, 38, x - 30, 22, z, goldMat, true);
      addCyl(parent, 2.6, 38, x + 30, 22, z, goldMat, true);
      // Glowing golden five-point star finial at crest!
      const crest = new T.Mesh(sharedGeos.octa, goldMat);
      crest.scale.set(7.5, 7.5, 4.5); crest.position.set(x, 49.5, z); parent.add(crest);
      // Double-sided high-res golden calligraphy slab
      const pF = new T.Mesh(sharedGeos.plane, mMat);
      pF.scale.set(54, 31, 1); pF.position.set(x, 22, z + 3.4); parent.add(pF);
      const pB = new T.Mesh(sharedGeos.plane, mMat);
      pB.scale.set(54, 31, 1); pB.position.set(x, 22, z - 3.4); pB.rotation.y = Math.PI; parent.add(pB);
    } else if (style === "litfass_pillar") {
      // Classic Berlin Litfaßsäule Cylindrical Cultural Poster Pillar!
      const capMat = getFlatMat("#1e293b", { metal: 0.65, rough: 0.35 });
      const drum = new T.Mesh(sharedGeos.cyl12, mMat);
      drum.scale.set(22, 36, 22); drum.position.set(x, 22, z); drum.castShadow = true; parent.add(drum);
      addCyl(parent, 12.5, 6, x, 3, z, capMat, true);
      const roof = new T.Mesh(sharedGeos.cone, capMat);
      roof.scale.set(26, 12, 26); roof.position.set(x, 46, z); roof.castShadow = true; parent.add(roof);
    } else if (style === "bavarian_maypole") {
      // Bavarian Blue-White Spiral Maibaum Crest Pole + Oktoberfest Board!
      const blueMat = getFlatMat("#0284c7", { rough: 0.4 });
      const whiteMat = getFlatMat("#f8fafc", { rough: 0.4 });
      for (let seg = 0; seg < 6; seg++) {
        addCyl(parent, 2.6, 10, x - 28, 5 + seg * 10, z, seg % 2 === 0 ? blueMat : whiteMat, true);
      }
      // Green wreath ring on the Maibaum!
      addBox(parent, 16, 3.2, 3.2, x - 28, 50, z, getFlatMat("#15803d", { rough: 0.7 }));
      addBox(parent, 52, 32, 5.2, x + 6, 22, z, blueMat, true, true);
      const pF = new T.Mesh(sharedGeos.plane, mMat);
      pF.scale.set(49, 29, 1); pF.position.set(x + 6, 22, z + 2.9); parent.add(pF);
      const pB = new T.Mesh(sharedGeos.plane, mMat);
      pB.scale.set(49, 29, 1); pB.position.set(x + 6, 22, z - 2.9); pB.rotation.y = Math.PI; parent.add(pB);
    } else if (style === "hk_neon_arch") {
      // Hong Kong Glowing Double-Post Cantonese Neon Archway Totem!
      const steel = getFlatMat("#1e293b", { metal: 0.72, rough: 0.3 });
      const neonPink = getFlatMat("#ec4899", { emissive: "#ec4899", ei: isNight ? 2.6 : 0.75 });
      const neonCyan = getFlatMat("#22d3ee", { emissive: "#22d3ee", ei: isNight ? 2.6 : 0.75 });
      addCyl(parent, 2.2, 46, x - 28, 23, z, steel, true);
      addCyl(parent, 2.2, 46, x + 28, 23, z, steel, true);
      addBox(parent, 58, 2.2, 5.2, x, 46, z, neonPink);
      addBox(parent, 58, 2.2, 5.2, x, 10, z, neonCyan);
      addBox(parent, 54, 32, 4.8, x, 28, z, steel, true, false);
      const pF = new T.Mesh(sharedGeos.plane, mMat);
      pF.scale.set(51, 29.5, 1); pF.position.set(x, 28, z + 2.7); parent.add(pF);
      const pB = new T.Mesh(sharedGeos.plane, mMat);
      pB.scale.set(51, 29.5, 1); pB.position.set(x, 28, z - 2.7); pB.rotation.y = Math.PI; parent.add(pB);
    } else {
      // Swiss APG|SGA F4 Referendum Stand / Japanese Municipal Election Board / Modern LED City Totem!
      const isWood = style === "jp_election_board";
      const frameCol = isWood ? "#d6d3d1" : (style === "paris_kiosk" ? "#1c4034" : "#1e293b");
      const frameMat = getFlatMat(frameCol, { rough: isWood ? 0.75 : 0.35, metal: isWood ? 0.1 : 0.65 });
      const accCol = (prof.monumentColors && prof.monumentColors[1]) || "#facc15";
      const accMat = getFlatMat(accCol, { emissive: (style === "led_totem" && isNight) ? accCol : null, ei: 1.4, metal: 0.4, rough: 0.3 });

      addBox(parent, 3.6, 14, 4.2, x - 20, 7, z, frameMat, true, false);
      addBox(parent, 3.6, 14, 4.2, x + 20, 7, z, frameMat, true, false);
      addBox(parent, 56, 35, 5.2, x, 26, z, frameMat, true, true);
      addBox(parent, 58, 2.8, 6.8, x, 44.5, z, accMat, false, false);
      const pF = new T.Mesh(sharedGeos.plane, mMat);
      pF.scale.set(52.5, 31.8, 1); pF.position.set(x, 26, z + 2.9); parent.add(pF);
      const pB = new T.Mesh(sharedGeos.plane, mMat);
      pB.scale.set(52.5, 31.8, 1); pB.position.set(x, 26, z - 2.9); pB.rotation.y = Math.PI; parent.add(pB);
    }
  }

  // =========================================================================
  // 4. PUBLIC API: BUILD ALL 5 STREET CULTURE LAYERS PER DISTRICT CHUNK
  // =========================================================================
  function addStreetCulture3D(parent, ox, oz, opts = {}) {
    if (!window.THREE || !parent) return { anims: [], festivalSpots: [] };
    ensureGeos();
    const {
      zone = null,
      dist = null,
      regionId = "",
      isNight = false,
      holOn = true,
      roadSpec = null,
      waterInfo = null,
      col = 0,
      row = 0
    } = opts;

    const prof = resolveCultureProfile(zone, dist, regionId);
    const anims = [];
    const festivalSpots = [];

    const ewZ0 = (roadSpec && roadSpec.ewZ0) || 348;
    const ewZ1 = (roadSpec && roadSpec.ewZ1) || 656;
    const tier = (roadSpec && roadSpec.tier) || "narrow_eu";
    const isZurichHB = Boolean(zone && zone.id === 0);

    // North Sidewalk Safe Front-Facing Z (100% UNOCCLUDED in 3D 45° camera & 1st-person street views!)
    // Tucked cleanly between North Building Front (oz+270) and Road Curb (ewZ0)!
    const northAvail = Math.max(10, ewZ0 - 270);
    const northBillboardZ = oz + Math.max(275.5, Math.min(298, ewZ0 - 12));
    const northPavDepth = Math.min(18, Math.max(10, northAvail - 6));
    const northPavZ = oz + Math.min(ewZ0 - northPavDepth * 0.52 - 2, Math.max(270 + northPavDepth * 0.52 + 1, 286));
    const ads = prof.ads || [];
    const seed = Math.abs(col * 7 + row * 13);

    // 1. NW Prime Illuminated Ad / Propaganda Billboard (Front-facing on NW Promenade, clear of doors & trees!)
    if (ads.length > 0) {
      const adNW = ads[seed % ads.length];
      buildSidewalkBillboard3D(parent, ox + 144, northBillboardZ, prof, adNW, isNight);
    }

    // 1b. GRAND OVERHEAD BOULEVARD FESTIVAL / CIVIC ARCHWAY BANNER (Dead-center across the intersection at y=104!)
    buildOverheadFestivalArchway3D(parent, ox + 492, ox + 845, oz + 308, prof, isNight, holOn, anims);

    // 2. Streetlamp Vertical Pole Banners (灯杆道旗 / Cultural Flags) on all 4 boulevard lampposts!
    buildStreetlampPoleBanners3D(parent, ox, oz, prof, isNight, anims);

    // 3. High Overhead Festive Catenary Bunting / Paper Lanterns / Lotus Lanterns / Edison Garlands!
    buildOverheadGarlandSpan3D(parent, ox + 262, ox + 490, oz + 308, 74, prof, isNight, holOn, anims, 0);
    buildOverheadGarlandSpan3D(parent, ox + 847, ox + 1088, oz + 308, 74, prof, isNight, holOn, anims, 1);

    // 4. PRIME UNOCCLUDED NORTH-PROMENADE CIVIC PROPAGANDA MONUMENT / REFERENDUM BOARD / ELECTION BOARD / MAIBAUM!
    //    - On narrow_eu (Zürich, Munich, Paris, London, Rome, Berlin): right on the wide NW corner plaza (ox+454, oz+278),
    //      facing directly at the player on spawn and 100% clear of PubliBike (372), trees (432,300), and Alfred Escher (1050)!
    //    - On medium_intl & wide_us_cn (Shanghai, Beijing, Tokyo, Seoul, HK, NYC, SF, Sydney): right at the NE corner plaza
    //      (ox+878, oz+276) between intersection (838) and Bus Shelter (920) — 100% sunlit & unoccluded!
    const monX = tier === "narrow_eu" ? (ox + 458) : (ox + 878);
    const monZ = oz + (tier === "wide_us_cn" ? 275.5 : 278.5);
    buildCivicMonument3D(parent, monX, monZ, Math.min(12, northPavDepth), prof, isNight);

    // 5. PRIME UNOCCLUDED 3D STREET FESTIVAL PAVILION / LIVE STAGE / TEMPLE FAIR BOOTH + RISING ♪ ♫ ★ NOTES!
    //    - Placed directly on the sunlit North-East promenade (ox+1056, clear of NE door 976 & Mobility bay 1142),
    //      EXCEPT on Zürich HB (where Alfred Escher monument occupies ox+1050 -> placed cleanly at ox+872 beside Postauto Bus!).
    const pavX = isZurichHB ? (ox + 872) : (ox + 1054);
    const pavW = isZurichHB ? 60 : 72;
    buildFestivalPavilion3D(parent, pavX, northPavZ, pavW, northPavDepth, prof, isNight, holOn, anims);
    festivalSpots.push({
      x: pavX,
      z: northPavZ,
      cellKey: `${col}_${row}`,
      title: prof.festivalTitle,
      badge: prof.festivalBadge,
      sub: prof.festivalSub
    });

    // 6. BONUS WATERFRONT PROMENADE AD BILLBOARD (ONLY on open waterfront districts with zero south buildings!)
    const hasWater = Boolean(waterInfo);
    const waterZStart = hasWater ? (waterInfo.waterZStart || 780) : 9999;
    if (hasWater && waterZStart - (ewZ1 + 8) >= 18 && ads.length > 1) {
      const wfZ = oz + Math.min(waterZStart - 16, Math.max(ewZ1 + 14, 738));
      const adWF = ads[(seed + 1) % ads.length];
      buildSidewalkBillboard3D(parent, ox + 304, wfZ, prof, adWF, isNight);
    }

    return { anims, festivalSpots };
  }

  // =========================================================================
  // 5. PER-FRAME LIVE AMBIENT ANIMATIONS (WIND SWAY + FLOATING MUSIC NOTES!)
  // =========================================================================
  function updateStreetCultureAnimations(activeRecs, timeMs) {
    if (!activeRecs || !activeRecs.length) return;
    const t = (timeMs || 0) * 0.001;
    for (let ri = 0; ri < activeRecs.length; ri++) {
      const anims = activeRecs[ri].cultureAnims;
      if (!anims || !anims.length) continue;
      for (let i = 0; i < anims.length; i++) {
        const a = anims[i];
        if (!a || !a.node) continue;
        if (a.kind === "garland") {
          a.node.rotation.x = Math.sin(t * 1.45 + a.phase) * 0.065;
        } else if (a.kind === "flag") {
          a.node.rotation.y = Math.sin(t * 2.2 + a.phase) * 0.14;
          a.node.rotation.x = Math.cos(t * 1.7 + a.phase) * 0.05;
        } else if (a.kind === "note") {
          const cyc = ((t * 0.42 + a.phase) % 1 + 1) % 1;
          a.node.position.y = a.baseY + cyc * 24;
          a.node.position.x = a.baseX + Math.sin(t * 2.8 + a.phase) * 4.5;
          const fade = cyc < 0.2 ? cyc / 0.2 : (cyc > 0.72 ? (1 - cyc) / 0.28 : 1);
          const sc = 8.5 + fade * 4.0;
          a.node.scale.set(sc, sc, 1);
        }
      }
    }
  }

  window.ZCR.WebAAACulture = {
    resolveCultureProfile,
    addStreetCulture3D,
    updateStreetCultureAnimations
  };
})();
